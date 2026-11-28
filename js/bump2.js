/*
  Area del bump 2 "Addio Smagliature e Pelle Molle": percorso di 28 giorni, massaggi guidati, esercizi con progressione,
  guide (creme e oli, fasce, come monitorare), tecniche, prodotti, FAQ. Testi letterali dal JSON, zero emoji in vista.
  I massaggi e gli esercizi girano nel player guidato (guided.js); al termine segnano la voce della checklist del giorno.
  Chiavi di progresso: smf28app:bump2:<email> = { "d01-mattina": true, "d01-esercizi": true, "d01-sera": true, "d01-abitudine": true, ... }
  (le chiavi dXX-mattina/sera/abitudine sono quelle della versione precedente: nessuna migrazione necessaria; dXX-esercizi e' nuova).
*/
(function () {
  "use strict";
  var U = window.SMFBumpsUtil, ic = U.ic, esc = U.esc, tx = U.tx, topbar = U.topbar, img = U.img, load = U.load, save = U.save,
    blocks = U.blocks, voceMenu = U.voceMenu, notFound = U.notFound, pagina = U.pagina;
  var BASE = "#/extra/bump2";
  var PREPARATI_S = 10;   // stessa transizione "Preparati" del treno (player_rules)

  function B() { return window.SMF_BUMP2; }
  function by(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function massaggio(id) { return by(B().guided_massages, id); }
  function esercizio(id) { return by(B().exercises, id); }
  function tecnica(id) { return by(B().techniques, id); }
  function routine(id) { return by(B().routines, id); }
  function ingrediente(id) { return by(B().ingredients.items, id); }
  function enc(s) { return encodeURIComponent(s); }

  function giorno2(n) {
    n = +n;
    var W = B().program.weeks, i, j;
    for (i = 0; i < W.length; i++) for (j = 0; j < W[i].days.length; j++) if (W[i].days[j].day === n) return { day: W[i].days[j], week: W[i] };
    return null;
  }
  function check2() { return load("bump2", {}); }
  function dayDone(day, stato) {
    var tasks = day.tasks || [], need = 0, ok = 0, i, t;
    for (i = 0; i < tasks.length; i++) {
      t = tasks[i];
      if (/facoltativ/i.test(t.label || "")) continue;
      need++; if (stato[t.id]) ok++;
    }
    return need > 0 && ok === need;
  }
  function giorniFatti() {
    var st = check2(), n = 0, W = B().program.weeks, i, j;
    for (i = 0; i < W.length; i++) for (j = 0; j < W[i].days.length; j++) if (dayDone(W[i].days[j], st)) n++;
    return n;
  }
  function secLabel(s) { var m = Math.round(s); return m >= 60 ? Math.floor(m / 60) + " min" + (m % 60 ? " " + (m % 60) + " s" : "") : m + " s"; }

  /* ---------- sequenze per il player guidato ---------- */
  function contInizio(titolo) {
    var R = (window.SMF_PROGRAMMA && SMF_PROGRAMMA.regole) || { conteggioIniziale: 5 };
    return { kind: "conteggio", secondi: R.conteggioIniziale, titolo: "Si parte", chip: titolo };
  }
  function seqMassaggio(g, taskId) {
    var steps = [contInizio(g.title)], n = g.steps.length;
    g.steps.forEach(function (s, i) {
      steps.push({
        kind: "esercizio", secondi: s.seconds, chip: g.title, sub: "Passo " + (i + 1) + " di " + n,
        nome: s.title, tipo: "tempo", video: s.video || null, poster: s.poster || s.image || null, diagram: s.diagram || null,
        istruzione: s.instruction, cue: s.cue,
        campi: [["Mani", s.hands], ["Direzione", s.direction], ["Pressione", s.pressure], ["Ripetizioni", s.reps], ["Sensazione", s.feel]],
        id: s.id
      });
    });
    return { id: g.id, titolo: g.title, task: taskId || null, steps: steps,
      msgFine: "Hai completato: " + g.title + ".", msgEsci: "Se esci ora, " + g.title.toLowerCase() + " non verrà segnato come completato." };
  }
  function holdSecondi(v) { var n = parseInt(String(v), 10); return isNaN(n) ? 5 : n; } // "5-8" -> 5 (il minimo; il testo mostra l'intervallo letterale)
  function campiEs(ex) {
    var h = ex.how_to || {};
    return [["Mani", h.hands], ["Direzione", h.direction], ["Pressione", h.pressure], ["Sensazione", h.feel]];
  }
  function seqSessione(sessId, items, taskId) {
    var S = null, k, titolo;
    for (k in B().exercise_sessions) if (B().exercise_sessions[k].id === sessId) S = B().exercise_sessions[k];
    titolo = S ? S.title : "Esercizi";
    var steps = [contInizio(titolo)];
    items.forEach(function (it) {
      var ex = esercizio(it.exercise); if (!ex) return;
      var base = { kind: "esercizio", chip: titolo, nome: ex.title, video: ex.video || null, poster: ex.poster || ex.image || null, diagram: ex.diagram || null, campi: campiEs(ex), istruzione: it.note, id: ex.id };
      var note = (ex.warnings || []).slice();
      steps.push({ kind: "preparati", secondi: PREPARATI_S, titolo: "Preparati", chip: titolo, posizione: it.position || ex.position, note: note });
      var s, r;
      for (s = 1; s <= it.sets; s++) {
        var sub = "Serie " + s + " di " + it.sets;
        if (it.inhale_seconds) { // respirazione: una serie = N cicli
          steps.push(Object.assign({}, base, { secondi: it.reps * (it.inhale_seconds + it.exhale_seconds), tipo: "respiro", sub: sub,
            testoReps: it.reps + " cicli: " + it.inhale_seconds + " secondi per inspirare, " + it.exhale_seconds + " per espirare",
            ciclo: { inspira: it.inhale_seconds, espira: it.exhale_seconds, n: it.reps } }));
        } else {
          for (r = 1; r <= it.reps; r++) {
            steps.push(Object.assign({}, base, { secondi: holdSecondi(it.hold_seconds), tipo: "tempo",
              sub: sub + " · ripetizione " + r + " di " + it.reps, testoReps: "Tieni " + it.hold_seconds + " secondi" }));
            if (r < it.reps && it.rest_between_reps_seconds) steps.push({ kind: "riposo", secondi: it.rest_between_reps_seconds, titolo: "Riposo", chip: titolo });
          }
        }
        if (s < it.sets && it.rest_between_sets_seconds) steps.push({ kind: "riposo", secondi: it.rest_between_sets_seconds, titolo: "Riposo tra le serie", chip: titolo });
      }
    });
    return { id: sessId, titolo: titolo, task: taskId || null, steps: steps,
      msgFine: "Hai completato: " + titolo + ".", msgEsci: "Se esci ora, " + titolo.toLowerCase() + " non verrà segnato come completato." };
  }
  function itemsSessione(sessId) {
    var W = B().program.weeks, i, j;
    for (i = 0; i < W.length; i++) for (j = 0; j < W[i].days.length; j++) { var d = W[i].days[j]; if (d.exercises && d.exercises.session === sessId) return d.exercises.items; }
    return [];
  }
  function durataSeq(seq) { return seq.steps.reduce(function (s, x) { return s + (x.kind === "conteggio" ? 0 : x.secondi); }, 0); }

  function avviaSeq(seq) {
    window.SMFGuided.avvia(seq, {
      onComplete: function () {
        if (seq.task) {
          var box = check2(); box[seq.task] = true; save("bump2", box);
          var el = document.querySelector('.chk-task[data-task="' + seq.task + '"]');
          if (el) { el.checked = true; var l = el.closest(".bump-chk"); if (l) l.classList.add("is-on"); }
          aggiornaRiepilogo();
        }
        if (window.SMF_TOAST) window.SMF_TOAST("Completato");
      }
    });
  }
  function aggiornaRiepilogo() {
    var el = document.getElementById("b2-prog"), d = document.getElementById("giorno-bump2");
    if (el) el.textContent = giorniFatti() + " di " + B().program.total_days + " giorni completati";
    if (d) {
      var f = giorno2(d.getAttribute("data-day")), pill = document.getElementById("b2-daystate");
      if (f && pill) pill.hidden = !dayDone(f.day, check2());
    }
  }

  /* ---------- home ---------- */
  function home() {
    var m = B().meta, fatti = giorniFatti(), tot = B().program.total_days;
    var h = topbar(m.title, "#/") + '<div class="wrap bump-home" id="bump-home">';
    h += '<div class="bump-cover">' + img(m.cover, m.title, "bump-cover-img") + "</div>";
    h += '<div class="dayhead"><span class="pill">' + ic("sparkles", "sm") + " Contenuto extra</span>";
    h += "<h2>" + tx(m.title) + "</h2><p>" + tx(m.subtitle) + "</p>";
    h += '<p class="bump-meta" id="b2-prog">' + fatti + " di " + tot + " giorni completati</p></div>";
    h += '<div class="bump-callout is-warning">' + ic("circle-alert", "sm") + "<p>" + tx(B().disclaimer_short) + "</p></div>";
    h += '<h2 class="sec-title">Il tuo percorso</h2><nav class="menu" aria-label="Il tuo percorso">';
    h += voceMenu(BASE + "/percorso", "calendar-days", "Percorso di 28 giorni", fatti + " di " + tot + " giorni");
    h += voceMenu(BASE + "/massaggi", "hand", "Massaggi guidati", B().guided_massages.length + " sequenze con timer e video");
    h += voceMenu(BASE + "/esercizi", "activity", "Esercizi per la pancia", B().exercises.map(function (e) { return e.title; }).join(", "));
    h += '</nav><h2 class="sec-title">Guide</h2><nav class="menu" aria-label="Guide">';
    h += voceMenu(BASE + "/ingredienti", "flask-conical", "Creme e oli", B().ingredients.items.length + " schede per ingrediente");
    h += voceMenu(BASE + "/fasce", "layers", "Fasce post-parto", "Quando, quanto e come sceglierle");
    h += voceMenu(BASE + "/monitorare", "ruler", "Come monitorare", "Foto, misure e sensazioni");
    h += voceMenu(BASE + "/prodotti", "droplet", "Cosa ti serve", B().products.length + " prodotti");
    h += voceMenu(BASE + "/tecniche", "sparkles", "Tecniche", B().techniques.length + " tecniche");
    h += voceMenu(BASE + "/routine", "timer", "Routine", B().routines.length + " routine");
    h += '</nav><h2 class="sec-title">Per iniziare</h2><nav class="menu" aria-label="Per iniziare">';
    h += voceMenu(BASE + "/pagina/benvenuta", "info", "Come funziona", "");
    h += voceMenu(BASE + "/pagina/prima-di-iniziare", "circle-alert", "Prima di iniziare", "");
    h += voceMenu(BASE + "/pagina/cosa-evitare", "x", "Cosa evitare", "");
    h += voceMenu(BASE + "/pagina/dopo-28", "repeat", "Dopo i 28 giorni", "");
    h += voceMenu(BASE + "/faq", "circle-help", "Domande frequenti", B().faq.length + " domande");
    h += "</nav></div>";
    return h;
  }

  /* ---------- percorso e giorno ---------- */
  function percorso() {
    var fatti = giorniFatti(), tot = B().program.total_days, st = check2();
    var h = topbar("Percorso di 28 giorni", BASE) + '<div class="wrap" id="percorso-28">';
    h += '<div class="card summary"><div><div class="t" id="b2-prog">' + fatti + " di " + tot + " giorni completati</div>" +
      '<div class="s">Ogni giorno: massaggio del mattino, esercizi, massaggio della sera e una piccola abitudine.</div></div></div>';
    B().program.weeks.forEach(function (w) {
      h += '<h2 class="sec-title">' + tx(w.title) + "</h2>";
      if (w.goal) h += '<p class="lead">' + tx(w.goal) + "</p>";
      h += '<div class="days bump-days">';
      w.days.forEach(function (d) {
        var done = dayDone(d, st);
        h += '<a class="day' + (done ? " done" : "") + '" href="' + BASE + "/giorno/" + d.day + '" aria-label="' + tx(d.title + (done ? ", completato" : "")) + '">' +
          (done ? '<span class="mark">' + ic("check") + "</span>" : "") + "<small>Giorno</small><b>" + d.day + "</b></a>";
      });
      h += "</div>";
    });
    return h + "</div>";
  }

  function playBtn(kind, id, task, label) {
    return '<button class="btn btn-primary b2-play" type="button" data-kind="' + kind + '" data-id="' + esc(id) + '" data-task="' + esc(task || "") + '">' + ic("play") + tx(label) + "</button>";
  }
  function taskPer(d, when) { var t = (d.tasks || []).filter(function (x) { return x.when === when && x.player; })[0]; return t ? t.id : ""; }
  function itemDesc(it) {
    var ex = esercizio(it.exercise), p = [it.sets + " serie", it.reps + (it.inhale_seconds ? " cicli" : " ripetizioni")];
    if (it.hold_seconds) p.push("tenuta " + it.hold_seconds + " s");
    return (ex ? ex.title : it.exercise) + ": " + p.join(", ");
  }

  function giorno(n) {
    var f = giorno2(n);
    if (!f) return notFound("Giorno", BASE + "/percorso");
    var d = f.day, st = check2(), h;
    h = topbar(d.title, BASE + "/percorso") + '<div class="wrap" id="giorno-bump2" data-day="' + d.day + '">';
    h += '<div class="dayhead"><span class="pill">' + tx(f.week.title) + '</span> <span class="pill is-done" id="b2-daystate"' + (dayDone(d, st) ? "" : " hidden") + ">" + ic("circle-check-big", "sm") + " Completato</span><h2>" + tx(d.title) + "</h2></div>";

    function blocco(icona, when, sess, titolo) {
      if (!sess) return "";
      var g = massaggio(sess.massage_id), r = routine(sess.routine), task = taskPer(d, when);
      var x = '<section class="card bump-block"><h3>' + ic(icona, "sm") + " " + tx(r ? r.title : titolo) + (sess.minutes ? " <small>(" + tx(sess.minutes) + " min)</small>" : "") + "</h3>";
      if (g) x += '<p class="muted">' + tx(g.title) + ". " + tx(g.intro) + "</p>" + playBtn("massaggio", g.id, task, "Avvia il massaggio") +
        '<a class="link-btn b2-link" href="' + BASE + "/massaggio/" + enc(g.id) + '">Vedi i passi</a>';
      return x + "</section>";
    }
    h += blocco("sun", "mattina", d.morning, "Mattina");
    if (d.exercises) {
      var S = d.exercises, task = (d.tasks || []).filter(function (t) { return t.session; })[0];
      h += '<section class="card bump-block"><h3>' + ic("activity", "sm") + " " + tx((task && task.label) || "Esercizi") +
        (S.approx_minutes ? " <small>(" + tx(S.approx_minutes) + " min)</small>" : "") + '</h3><ul class="bump-ul">' +
        S.items.map(function (it) { return "<li>" + tx(itemDesc(it)) + "</li>"; }).join("") + "</ul>" +
        playBtn("sessione", S.session, task ? task.id : "", "Avvia gli esercizi") + "</section>";
    }
    h += blocco("moon", "sera", d.evening, "Sera");
    if (d.habit) h += '<section class="card bump-block"><h3>' + ic("star", "sm") + " " + tx(d.habit.title) + "</h3><p>" + tx(d.habit.text) + "</p></section>";
    h += '<section class="card bump-block" id="checklist-bump2"><h3>' + ic("list-checks", "sm") + ' Checklist del giorno</h3><ul class="bump-check">';
    (d.tasks || []).forEach(function (t) {
      var on = !!st[t.id];
      h += '<li><label class="bump-chk' + (on ? " is-on" : "") + '"><input type="checkbox" class="chk-task" data-task="' + esc(t.id) + '"' + (on ? " checked" : "") +
        "><span><b>" + tx(t.label) + "</b><small>" + tx(t.when) + "</small></span></label></li>";
    });
    h += "</ul></section>";
    h += '<div class="daynav">' + (n > 1 ? '<a class="btn btn-light" href="' + BASE + "/giorno/" + (d.day - 1) + '">' + ic("arrow-left", "sm") + "Giorno " + (d.day - 1) + "</a>" : "") +
      (d.day < B().program.total_days ? '<a class="btn btn-light" href="' + BASE + "/giorno/" + (d.day + 1) + '">Giorno ' + (d.day + 1) + ic("chevron-right", "sm") + "</a>" : "") + "</div>";
    return h + "</div>";
  }

  /* ---------- massaggi ---------- */
  function listaMassaggi() {
    var h = topbar("Massaggi guidati", BASE) + '<div class="wrap" id="lista-massaggi"><p class="lead">Avvia la sequenza una sola volta: il timer passa da un gesto all\'altro, con il video in loop.</p>';
    B().guided_massages.forEach(function (g) {
      h += '<a class="card bump-card" href="' + BASE + "/massaggio/" + enc(g.id) + '"><span class="bump-card-ic">' + ic(g.moment === "sera" ? "moon" : g.moment === "mattina" ? "sun" : "droplet") + "</span>" +
        '<span class="bump-card-tx"><b>' + tx(g.title) + "</b><small>" + secLabel(g.total_seconds) + " · " + g.steps.length + " passi</small></span>" +
        '<span class="chev">' + ic("chevron-right") + "</span></a>";
    });
    return h + "</div>";
  }
  function dettaglioMassaggio(id) {
    var g = massaggio(id);
    if (!g) return notFound("Massaggio", BASE + "/massaggi");
    var h = topbar(g.title, BASE + "/massaggi") + '<div class="wrap" id="massaggio-detail">';
    h += '<div class="dayhead"><span class="pill">' + ic("timer", "sm") + " " + secLabel(g.total_seconds) + "</span><h2>" + tx(g.title) + "</h2><p>" + tx(g.intro) + "</p></div>";
    h += playBtn("massaggio", g.id, "", "Avvia il massaggio");
    h += '<ol class="b2-steps">';
    g.steps.forEach(function (s, i) {
      h += '<li class="card bump-block"><h3>' + (i + 1) + ". " + tx(s.title) + " <small>(" + secLabel(s.seconds) + ")</small></h3>";
      var media = s.poster || s.image;
      if (media) h += img(media, s.title, "bump-prod-img");
      h += "<p>" + tx(s.instruction) + "</p>" + campiDl([["Mani", s.hands], ["Direzione", s.direction], ["Pressione", s.pressure], ["Ripetizioni", s.reps], ["Sensazione", s.feel]]) + "</li>";
    });
    return h + "</ol></div>";
  }
  function campiDl(c) {
    return '<dl class="b2-dl">' + c.filter(function (x) { return x[1]; }).map(function (x) { return "<div><dt>" + tx(x[0]) + "</dt><dd>" + tx(x[1]) + "</dd></div>"; }).join("") + "</dl>";
  }

  /* ---------- esercizi ---------- */
  function listaEsercizi() {
    var h = topbar("Esercizi per la pancia", BASE) + '<div class="wrap" id="lista-esercizi">';
    h += '<div class="bump-callout is-warning">' + ic("circle-alert", "sm") + "<p>" + tx(B().exercise_warnings[0]) + "</p></div>";
    h += '<h2 class="sec-title">Sessioni guidate</h2><div class="menu">';
    Object.keys(B().exercise_sessions).forEach(function (k) {
      var S = B().exercise_sessions[k];
      h += '<a class="mi" href="' + BASE + "/sessione/" + enc(S.id) + '"><span class="ico">' + ic("activity") + '</span><span class="tx"><b>' + tx(S.title) + "</b><small>circa " + tx(S.approx_minutes) + ' minuti</small></span><span class="chev">' + ic("chevron-right") + "</span></a>";
    });
    h += '</div><h2 class="sec-title">I tre esercizi</h2><div class="menu">';
    B().exercises.forEach(function (e) {
      h += '<a class="mi" href="' + BASE + "/esercizio/" + enc(e.id) + '"><span class="ico">' + ic("hand-heart") + '</span><span class="tx"><b>' + tx(e.title) + "</b><small>" + tx(e.goal) + '</small></span><span class="chev">' + ic("chevron-right") + "</span></a>";
    });
    return h + "</div></div>";
  }
  function dettaglioSessione(id) {
    var S = null; Object.keys(B().exercise_sessions).forEach(function (k) { if (B().exercise_sessions[k].id === id) S = B().exercise_sessions[k]; });
    if (!S) return notFound("Esercizi", BASE + "/esercizi");
    var items = itemsSessione(id);
    var h = topbar(S.title, BASE + "/esercizi") + '<div class="wrap" id="sessione-detail">';
    h += '<div class="dayhead"><span class="pill">' + ic("timer", "sm") + " circa " + tx(S.approx_minutes) + " minuti</span><h2>" + tx(S.title) + "</h2></div>";
    h += '<div class="bump-callout is-warning">' + ic("circle-alert", "sm") + "<p>" + tx(B().exercise_warnings[0]) + "</p></div>";
    h += playBtn("sessione", id, "", "Avvia la sessione");
    h += '<section class="card bump-block"><ul class="bump-ul">' + items.map(function (it) { return "<li>" + tx(itemDesc(it)) + "</li>"; }).join("") + "</ul></section>";
    return h + "</div>";
  }
  var PROG_LAB = [["sets", "serie"], ["reps", "ripetizioni"], ["hold_seconds", "tenuta (secondi)"], ["inhale_seconds", "inspira (secondi)"], ["exhale_seconds", "espira (secondi)"], ["rest_between_reps_seconds", "riposo tra le ripetizioni (secondi)"], ["rest_between_sets_seconds", "riposo tra le serie (secondi)"]];
  function dettaglioEsercizio(id) {
    var e = esercizio(id);
    if (!e) return notFound("Esercizio", BASE + "/esercizi");
    var hw = e.how_to || {};
    var h = topbar(e.title, BASE + "/esercizi") + '<div class="wrap" id="esercizio-detail">';
    if (e.video) h += '<div class="bump-cover"><video class="bump-video" muted loop playsinline webkit-playsinline autoplay preload="metadata" poster="' + esc(e.poster || e.image || "") + '" src="' + esc(e.video) + '" aria-label="Video: ' + tx(e.title) + '"></video></div>';
    else if (e.image) h += '<div class="bump-cover">' + img(e.image, e.title, "bump-cover-img") + "</div>";
    h += '<div class="dayhead"><h2>' + tx(e.title) + "</h2><p>" + tx(e.goal) + "</p></div>";
    h += '<section class="card bump-block"><h3>Posizione</h3><p>' + tx(e.position) + "</p>" + (e.image_hold ? img(e.image_hold, e.title, "bump-prod-img") : "") + (e.diagram ? img(e.diagram, "Schema: " + e.title, "bump-prod-img") : "") + "</section>";
    (e.warnings || []).forEach(function (w) { h += '<div class="bump-callout is-warning">' + ic("circle-alert", "sm") + "<p>" + tx(w) + "</p></div>"; });
    h += '<section class="card bump-block"><h3>Come si fa</h3>' + campiDl([["Mani", hw.hands], ["Direzione", hw.direction], ["Pressione", hw.pressure], ["Ripetizioni", hw.reps], ["Sensazione", hw.feel]]);
    if (hw.steps) h += '<ol class="bump-ol">' + hw.steps.map(function (s) { return "<li>" + tx(s) + "</li>"; }).join("") + "</ol>";
    h += "</section>";
    if (hw.common_errors) h += '<section class="card bump-block"><h3>Errori comuni</h3><ul class="bump-ul">' + hw.common_errors.map(function (s) { return "<li>" + tx(s) + "</li>"; }).join("") + "</ul></section>";
    h += '<section class="card bump-block"><h3>Progressione</h3>';
    (e.progression || []).forEach(function (p) {
      var parts = PROG_LAB.filter(function (l) { return p[l[0]] != null; }).map(function (l) { return l[1] + ": " + p[l[0]]; });
      h += '<div class="b2-prog"><b>Settimana ' + p.week + "</b><p>" + tx(parts.join(" · ")) + "</p>" + (p.note ? '<p class="muted">' + tx(p.note) + "</p>" : "") + "</div>";
    });
    return h + "</section></div>";
  }

  /* ---------- guide ---------- */
  function listaIngredienti() {
    var I = B().ingredients, h = topbar("Creme e oli", BASE) + '<div class="wrap" id="lista-ingredienti"><p class="lead">' + tx(I.intro) + "</p>";
    h += '<div class="menu">';
    I.items.forEach(function (it) {
      h += '<a class="mi" href="' + BASE + "/ingrediente/" + enc(it.id) + '"><span class="ico">' + ic("droplet") + '</span><span class="tx"><b>' + tx(it.name) + "</b></span>" + '<span class="chev">' + ic("chevron-right") + "</span></a>";
    });
    h += "</div>";
    var T = I.choice_table;
    h += '<h2 class="sec-title">' + tx(T.title) + "</h2>" + (T.image ? '<div class="bump-cover">' + img(T.image, T.title, "bump-cover-img") + "</div>" : "");
    T.rows.forEach(function (r) {
      h += '<section class="card bump-block"><h3>' + tx(r.case) + "</h3><p><b>Cosa fare.</b> " + tx(r.do) + "</p><p><b>Cosa evitare.</b> " + tx(r.dont) + "</p></section>";
    });
    return h + "</div>";
  }
  function schedaIngrediente(id) {
    var it = ingrediente(id);
    if (!it) return notFound("Scheda", BASE + "/ingredienti");
    var h = topbar(it.name, BASE + "/ingredienti") + '<div class="wrap" id="ingrediente-detail"><div class="dayhead"><span class="pill">' + ic("flask-conical", "sm") + " Scheda</span><h2>" + tx(it.name) + "</h2></div>";
    h += '<section class="card bump-block">' + campiDl([["A cosa serve", it.serves], ["Quando usarlo", it.when], ["Se allatti", it.breastfeeding], ["Da evitare", it.avoid]]) + "</section>";
    h += '<div class="bump-callout is-warning">' + ic("circle-alert", "sm") + "<p>" + tx(B().disclaimer_short) + "</p></div>";
    return h + "</div>";
  }
  function fasce() {
    var b = B().belts, h = topbar("Fasce post-parto", BASE) + '<div class="wrap" id="guida-fasce"><div class="dayhead"><h2>Fasce post-parto</h2><p>' + tx(b.intro) + "</p></div>";
    if (b.image_types) h += '<div class="bump-cover">' + img(b.image_types, "Tipi di fascia", "bump-cover-img") + "</div>";
    h += '<h2 class="sec-title">I tipi</h2>';
    b.types.forEach(function (t) { h += '<section class="card bump-block"><h3>' + tx(t.name) + "</h3><p>" + tx(t.what) + "</p><p><b>Quando.</b> " + tx(t.when) + "</p></section>"; });
    function lista(titolo, v) { return Array.isArray(v) ? '<section class="card bump-block"><h3>' + titolo + '</h3><ul class="bump-ul">' + v.map(function (s) { return "<li>" + tx(s) + "</li>"; }).join("") + "</ul></section>" : '<section class="card bump-block"><h3>' + titolo + "</h3><p>" + tx(v) + "</p></section>"; }
    h += lista("Quando iniziare", b.when_to_start) + lista("Quante ore", b.hours);
    if (b.image_worn) h += '<div class="bump-cover">' + img(b.image_worn, "Fascia indossata", "bump-cover-img") + "</div>";
    h += lista("Come scegliere la taglia", b.sizing) + lista("Errori da evitare", b.errors);
    return h + "</div>";
  }
  function monitorare() {
    var t = B().tracking, h = topbar(t.title, BASE) + '<div class="wrap" id="guida-monitorare"><div class="dayhead"><h2>' + tx(t.title) + "</h2><p>" + tx(t.intro) + "</p></div>";
    if (t.image) h += '<div class="bump-cover">' + img(t.image, t.title, "bump-cover-img") + "</div>";
    if (t.days && t.days.length) h += '<section class="card bump-block"><h3>Quando</h3><p>' + t.days.map(function (d) { return "Giorno " + d; }).join(", ") + "</p></section>";
    ["photo", "measure", "feel"].forEach(function (k) {
      if (t[k]) h += '<section class="card bump-block"><h3>' + tx(t[k].title) + '</h3><ol class="bump-ol">' + t[k].steps.map(function (s) { return "<li>" + tx(s) + "</li>"; }).join("") + "</ol></section>";
    });
    return h + "</div>";
  }
  function listaTecniche() {
    var h = topbar("Tecniche", BASE) + '<div class="wrap" id="lista-tecniche">';
    B().techniques.forEach(function (t) {
      h += '<a class="card bump-card" href="' + BASE + "/tecnica/" + enc(t.id) + '">' + img(t.image, t.title, "bump-card-img") + '<span class="bump-card-tx"><b>' + tx(t.title) + "</b><small>" + tx(t.minutes) + "</small></span>" + '<span class="chev">' + ic("chevron-right") + "</span></a>";
    });
    return h + "</div>";
  }
  function vistaTecnica(id) {
    var t = tecnica(id);
    if (!t) return notFound("Tecnica", BASE + "/tecniche");
    var h = topbar(t.title, BASE + "/tecniche") + '<div class="wrap" id="tecnica-detail"><div class="bump-cover">' + img(t.image, t.title, "bump-cover-img") + "</div>";
    h += '<div class="dayhead"><span class="pill">' + tx(t.minutes) + "</span><h2>" + tx(t.title) + "</h2>" + (t.intro ? "<p>" + tx(t.intro) + "</p>" : "") + "</div>";
    h += '<section class="card bump-block"><h3>Passi</h3><ol class="bump-ol">' + (t.steps || []).map(function (s) { return "<li>" + tx(s) + "</li>"; }).join("") + "</ol></section>";
    if (t.hands || t.direction || t.pressure) h += '<section class="card bump-block">' + campiDl([["Mani", t.hands], ["Direzione", t.direction], ["Pressione", t.pressure], ["Ripetizioni", t.reps], ["Sensazione", t.feel]]) + "</section>";
    if (t.tip) h += '<div class="bump-callout is-info">' + ic("sparkles", "sm") + "<p>" + tx(t.tip) + "</p></div>";
    return h + "</div>";
  }
  function prodotti() {
    var h = topbar("Cosa ti serve", BASE) + '<div class="wrap" id="lista-prodotti">';
    B().products.forEach(function (p) {
      h += '<article class="card bump-block bump-prod">' + (p.image ? img(p.image, p.name, "bump-prod-img") : "") + "<h3>" + tx(p.name) + "</h3>";
      if (p.where) h += "<p><b>Dove:</b> " + tx(p.where) + "</p>";
      if (p.what_to_look_for) h += "<p><b>Cosa cercare:</b> " + tx(p.what_to_look_for) + "</p>";
      if (p.use) h += "<p><b>Uso:</b> " + tx(p.use) + "</p>";
      if (p.note) h += '<div class="bump-callout is-info"><p>' + tx(p.note) + "</p></div>";
      h += "</article>";
    });
    return h + "</div>";
  }
  function listaRoutine() {
    var h = topbar("Routine", BASE) + '<div class="wrap" id="lista-routine">';
    B().routines.forEach(function (r) {
      h += '<a class="card bump-card" href="' + BASE + "/routine/" + enc(r.id) + '">' + img(r.image, r.title, "bump-card-img") + '<span class="bump-card-tx"><b>' + tx(r.title) + "</b><small>" + tx(r.minutes) + "</small></span>" + '<span class="chev">' + ic("chevron-right") + "</span></a>";
    });
    return h + "</div>";
  }
  function vistaRoutine(id) {
    var r = routine(id);
    if (!r) return notFound("Routine", BASE + "/routine");
    var g = r.massage_id ? massaggio(r.massage_id) : null;
    var h = topbar(r.title, BASE + "/routine") + '<div class="wrap" id="routine-detail">' + (r.image ? '<div class="bump-cover">' + img(r.image, r.title, "bump-cover-img") + "</div>" : "");
    h += '<div class="dayhead"><span class="pill">' + tx(r.minutes) + "</span><h2>" + tx(r.title) + "</h2></div>";
    h += '<section class="card bump-block"><ol class="bump-ol">' + (r.steps || []).map(function (s) { return "<li>" + tx(s) + "</li>"; }).join("") + "</ol></section>";
    if (g) h += playBtn("massaggio", g.id, "", "Avvia il massaggio guidato");
    return h + "</div>";
  }
  function faq() {
    var h = topbar("Domande frequenti", BASE) + '<div class="wrap" id="faq-bump2">';
    B().faq.forEach(function (f, i) { h += '<details class="card bump-faq"' + (i === 0 ? " open" : "") + "><summary>" + tx(f.q) + "</summary><p>" + tx(f.a) + "</p></details>"; });
    return h + "</div>";
  }

  function vista(m, a2, a3) {
    if (!a2) return home();
    if (a2 === "pagina") return U.pagina(B(), a3) ? paginaVista(a3, m) : notFound(m.titolo, BASE);
    if (a2 === "percorso") return percorso();
    if (a2 === "giorno") return giorno(a3);
    if (a2 === "massaggi") return listaMassaggi();
    if (a2 === "massaggio") return dettaglioMassaggio(a3);
    if (a2 === "esercizi") return listaEsercizi();
    if (a2 === "sessione") return dettaglioSessione(a3);
    if (a2 === "esercizio") return dettaglioEsercizio(a3);
    if (a2 === "ingredienti") return listaIngredienti();
    if (a2 === "ingrediente") return schedaIngrediente(a3);
    if (a2 === "fasce") return fasce();
    if (a2 === "monitorare") return monitorare();
    if (a2 === "tecniche") return listaTecniche();
    if (a2 === "tecnica") return vistaTecnica(a3);
    if (a2 === "prodotti") return prodotti();
    if (a2 === "routine") return a3 ? vistaRoutine(a3) : listaRoutine();
    if (a2 === "faq") return faq();
    return notFound(m.titolo, BASE);
  }
  function paginaVista(id) {
    var p = pagina(B(), id);
    var h = topbar(p.title, BASE) + '<div class="wrap bump-page" id="bump-pagina">';
    if (p.image) h += '<div class="bump-cover">' + img(p.image, p.title, "bump-cover-img") + "</div>";
    return h + '<article class="card article bump-article"><h2>' + tx(p.title) + "</h2>" + blocks(p.blocks) + "</article></div>";
  }

  function after() {
    var i, lista = document.querySelectorAll(".chk-task");
    for (i = 0; i < lista.length; i++) {
      lista[i].addEventListener("change", function (e) {
        var box = check2();
        if (e.target.checked) box[e.target.getAttribute("data-task")] = true; else delete box[e.target.getAttribute("data-task")];
        save("bump2", box);
        e.target.closest(".bump-chk").classList.toggle("is-on", e.target.checked);
        aggiornaRiepilogo();
      });
    }
    lista = document.querySelectorAll(".b2-play");
    for (i = 0; i < lista.length; i++) {
      lista[i].addEventListener("click", function (e) {
        var b = e.currentTarget, kind = b.getAttribute("data-kind"), id = b.getAttribute("data-id"), task = b.getAttribute("data-task");
        var seq = kind === "massaggio" ? (massaggio(id) && seqMassaggio(massaggio(id), task)) : seqSessione(id, itemsSessione(id), task);
        if (seq) avviaSeq(seq);
      });
    }
    // video degli esercizi: riproduci solo se visibili e liberali all'uscita
    var vids = document.querySelectorAll("video.bump-video");
    if (vids.length && window.SMF_CLEANUP) window.SMF_CLEANUP(function () { for (var k = 0; k < vids.length; k++) { vids[k].pause(); vids[k].removeAttribute("src"); vids[k].load(); } });
  }
  window.SMFBump2 = { vista: vista, after: after, seqMassaggio: seqMassaggio, seqSessione: seqSessione, itemsSessione: itemsSessione, durataSeq: durataSeq, massaggio: massaggio, giorniFatti: giorniFatti, giorno2: giorno2 };
})();
