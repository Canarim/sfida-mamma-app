/* Sfida Mamma in Forma — app (router a hash, viste, progresso, timer). */
(function () {
  "use strict";
  var C = window.SMF_CONFIG, P = window.SMF_PROGRAMMA, T = window.SMF_CONTENUTI, AC = window.SMFAccesso;
  var root = document.getElementById("app");
  var TOT = P.giorni.length;
  var stack = [], cleanup = [], flash = null, avvioFatto = false;

  /* ---------- utilita' ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(s, el) { return (el || root).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || root).querySelectorAll(s)); }
  function ic(n, c) { return window.icon(n, c); }
  // Só para o link eventual na tela de erro. O rodapé nunca mostra Assistenza (só Esci e a versão).
  function assistenzaAttiva() { return !!(C.assistenza && C.assistenza.attiva && C.assistenza.email); }
  // email= è parametro ufficiale del checkout Hotmart (Help Center, "Checkout Parameters").
  function checkoutHref(base) {
    if (!base) return "";
    try {
      var u = new URL(base);
      u.searchParams.set("utm_source", "app");
      u.searchParams.set("utm_medium", "bump");
      var sess = AC.sessione();
      if (sess && sess.email) u.searchParams.set("email", sess.email);
      return u.toString();
    } catch (e) { return base; }
  }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600);
  }
  function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  /* ---------- progresso (per e-mail) ---------- */
  function pKey() { var s = AC.sessione(); return C.storagePrefix + "progresso:" + (s ? s.email : "anon"); }
  function prog() { try { return JSON.parse(localStorage.getItem(pKey())) || { completati: {} }; } catch (e) { return { completati: {} }; } }
  function setProg(p) { localStorage.setItem(pKey(), JSON.stringify(p)); }
  function fatto(n) { return !!prog().completati[n]; }
  function nFatti() { return Object.keys(prog().completati).length; }
  // Liberazione per conclusione: Giorno 1 sempre aperto; completare N apre N+1; i giorni già fatti restano aperti;
  // dopo il Giorno 28 tutto è aperto per rivedere. L'admin (sessione.admin, dalla API o dal mock) vede tutto aperto.
  function aperto(n) {
    n = Number(n);
    if (!n || n < 1 || n > TOT) return false;
    if (AC.eAdmin()) return true;
    if (n === 1 || fatto(n) || fatto(n - 1) || fatto(TOT)) return true;
    return false;
  }
  function oggi() { var c = prog().completati; for (var i = 1; i <= TOT; i++) if (!c[i] && aperto(i)) return i; return fatto(TOT) ? null : 1; }
  function segna(n, si) { var p = prog(); if (si) { if (!p.completati[n]) p.completati[n] = Date.now(); } else delete p.completati[n]; setProg(p); }
  function testoBlocco(n) { return "Completa il giorno " + (n - 1) + " per sbloccare"; }

  function ring(done, light) {
    var r = 30, L = 2 * Math.PI * r, f = L * done / TOT;
    var bg = light ? "rgba(255,255,255,.3)" : "#f6d7ea", fg = light ? "#fff" : "url(#rg)";
    return '<div class="ring" aria-hidden="true"><svg viewBox="0 0 70 70"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b5179e"/><stop offset="1" stop-color="#e03a8c"/></linearGradient></defs>' +
      '<circle class="bg" cx="35" cy="35" r="' + r + '" fill="none" stroke="' + bg + '" stroke-width="7"/>' +
      '<circle cx="35" cy="35" r="' + r + '" fill="none" stroke="' + fg + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + f.toFixed(1) + ' ' + L.toFixed(1) + '"/></svg><b>' + done + '</b></div>';
  }

  /* ---------- navigazione ---------- */
  function topbar(titolo, padre) {
    return '<header class="topbar"><button class="back" data-back="' + esc(padre) + '" aria-label="Indietro">' + ic("arrow-left", "sm") + '<span>Indietro</span></button>' +
      '<h1>' + esc(titolo) + '</h1><span class="spacer"></span></header>';
  }
  window.SMF_TOPBAR = topbar;
  window.SMF_TOAST = function (m) { toast(m); };
  window.SMF_CLEANUP = function (f) { cleanup.push(f); };
  function sostituisci(h) { stack.pop(); location.replace(h); }
  function indietro(padre) {
    if (stack.length > 1) history.back(); else sostituisci(padre || "#/");
  }
  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-back]");
    if (b) { e.preventDefault(); indietro(b.getAttribute("data-back")); }
  });

  function parse() {
    var h = (location.hash || "#/").replace(/^#/, "");
    var parts = h.split("/").filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    return { nome: parts[0] || "home", arg: parts[1] || null, arg2: parts[2] || null, arg3: parts[3] || null, hash: "#" + (h || "/") };
  }

  function render() {
    cleanup.forEach(function (f) { try { f(); } catch (e) {} }); cleanup = [];
    var r = parse();
    if (stack.length > 1 && stack[stack.length - 2] === r.hash) stack.pop(); else if (stack[stack.length - 1] !== r.hash) stack.push(r.hash);
    var loggato = !!AC.sessione();
    if (!loggato && r.nome !== "accesso" && r.nome !== "assistenza") { sostituisci("#/accesso"); return; }
    if (loggato && r.nome === "accesso") { sostituisci("#/"); return; }
    var ok = VISTE[r.nome] && r.nome.charAt(0) !== "_" && (r.nome !== "assistenza" || assistenzaAttiva() || !loggato) && (r.nome !== "home" || (!r.arg && !r.arg2));
    if (!ok) { sostituisci(loggato ? "#/" : "#/accesso"); return; }
    var v = VISTE[r.nome];
    var html = v(r.arg, r.arg2, r.arg3);
    if (html == null) { sostituisci(loggato ? "#/" : "#/accesso"); return; } // rotta non valida -> home
    root.innerHTML = '<main class="view" id="v">' + html + '</main>';
    window.scrollTo(0, 0);
    var h1 = $("h1, h2"); if (h1) { h1.setAttribute("tabindex", "-1"); }
    if (AFTER[r.nome]) AFTER[r.nome](r.arg, r.arg2, r.arg3);
    if (flash) { toast(flash); flash = null; }
  }

  /* ---------- viste ---------- */
  var VISTE = {}, AFTER = {};

  VISTE.accesso = function () {
    return '<section class="login">' +
      '<div class="brand"><img src="icons/icon-192.png" alt="" width="84" height="84"><span class="pill">' + ic("calendar-days", "sm") + ' 28 giorni</span>' +
      '<h1>Sfida Mamma<span>in Forma</span></h1></div>' +
      '<form class="card" id="f" novalidate><label for="em">La tua e-mail di acquisto</label>' +
      '<div class="field">' + ic("mail") + '<input id="em" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="nome@email.it" required></div>' +
      '<p class="hint">Usa lo stesso indirizzo con cui hai fatto l\'acquisto. Non serve nessuna password.</p>' +
      '<button class="btn btn-primary" id="go" type="submit">Accedi ' + ic("chevron-right") + '</button>' +
      '<div id="msg" aria-live="polite"></div></form>' +
      (C.accesso.modalita === "mock" ? '<p class="badge-preview">Anteprima · accesso simulato</p>' : '') +
      '</section>';
  };
  var MSG = {
    formato: "Controlla l'indirizzo e-mail: sembra incompleto.",
    nao_trovato: "Non troviamo un acquisto con questa e-mail. Controlla di aver scritto lo stesso indirizzo usato per l'acquisto.",
    bloqueado: "L'accesso per questa e-mail non è attivo. Se pensi che sia un errore, contatta l'assistenza.",
    rete: "Sembra che tu sia offline. Collegati a internet e riprova.",
    troppi: "Troppi tentativi in poco tempo. Attendi un minuto e riprova.",
    offline_scaduto: "Per sicurezza dobbiamo verificare di nuovo il tuo accesso. Collegati a internet e accedi."
  };
  function alertHtml(k) {
    var sup = (k === "nao_trovato" || k === "bloqueado" || k === "offline_scaduto") && assistenzaAttiva() ?
      '<div class="acts"><a href="#/assistenza">Contatta l\'assistenza</a></div>' : "";
    return '<div class="alert" role="alert">' + ic("circle-alert") + '<div>' + esc(MSG[k] || MSG.rete) + sup + '</div></div>';
  }
  AFTER.accesso = function () {
    var f = $("#f"), em = $("#em"), go = $("#go"), msg = $("#msg");
    if (VISTE._motivo) { msg.innerHTML = alertHtml(VISTE._motivo); VISTE._motivo = null; }
    f.addEventListener("submit", function (e) {
      e.preventDefault(); msg.innerHTML = ""; go.disabled = true; go.innerHTML = "Verifica in corso…";
      AC.entra(em.value).then(function (r) {
        go.disabled = false; go.innerHTML = "Accedi " + ic("chevron-right");
        if (r.esito === "ok") { flash = "Accesso confermato. Benvenuta!"; sostituisci("#/"); }
        else { msg.innerHTML = alertHtml(r.esito); em.focus(); }
      });
    });
  };

  function voce(m) {
    var bloccata = m.prodotto && !AC.haProdotto(m.prodotto);
    var presto = m.stato === "presto";
    return '<a class="mi' + (m.principale ? " main" : "") + (bloccata ? " locked" : "") + '" href="' + esc(m.rotta) + '">' +
      '<span class="ico">' + ic(bloccata ? "lock" : m.icona || "chevron-right") + '</span>' +
      '<span class="tx"><b>' + esc(m.titolo) + '</b><small>' + esc(m.sottotitolo || "") + '</small>' +
      (bloccata ? '<span class="tag">' + ic("lock", "sm") + ' Da sbloccare</span>' : presto ? '<span class="tag">Presto disponibile</span>' : '') +
      '</span><span class="chev">' + ic("chevron-right") + '</span></a>';
  }

  VISTE.home = function () {
    var n = nFatti(), g = oggi();
    var cta = g ? (n === 0 ? "Inizia il Giorno 1" : "Continua con il Giorno " + g) : "Rivedi il percorso";
    var href = g ? "#/giorno/" + g : "#/allenamenti";
    var stato = g ? (n === 0 ? "Pronta per iniziare" : "Oggi: Giorno " + g) : "Percorso completato";
    var extra = (C.menu || []).filter(function (m) { return m.prodotto; });
    var base = (C.menu || []).filter(function (m) { return !m.prodotto; });
    return '<section class="hero"><div class="hero-top"><div class="hero-brand"><img src="icons/icon-192.png" alt="" width="40" height="40"><b>SFIDA 28</b></div>' +
      '<span class="pill">' + ic("calendar-days", "sm") + ' 28 giorni</span></div>' +
      '<h1>Sfida Mamma<br>in Forma</h1><p>Il tuo allenamento a casa, un giorno alla volta.</p>' +
      '<div class="prog">' + ring(n, true) + '<div><div class="t">' + esc(stato) + '</div><div class="s">' + n + ' di ' + TOT + ' giorni completati</div></div></div>' +
      '<a class="btn" href="' + href + '">' + ic(g ? "play" : "repeat") + esc(cta) + '</a></section>' +
      '<div class="wrap"><h2 class="sec-title">Il tuo programma</h2><nav class="menu" aria-label="Menu principale">' + base.map(voce).join("") + '</nav>' +
      (extra.length ? '<h2 class="sec-title">Contenuti extra</h2><nav class="menu" aria-label="Contenuti extra">' + extra.map(voce).join("") + '</nav>' : '') +
      '<div class="foot"><div class="row">' +
      '<button class="chip" id="out" type="button">' + ic("log-out", "sm") + ' Esci</button></div>' +
      '<div class="ver">' + esc((AC.sessione() || {}).email || "") + ' · v' + esc(C.versione) + '</div></div></div>';
  };
  AFTER.home = function () {
    $("#out").addEventListener("click", function () {
      if (confirm("Vuoi uscire? I tuoi progressi restano salvati su questo dispositivo.")) { AC.esci(); sostituisci("#/accesso"); }
    });
  };

  VISTE.allenamenti = function () {
    var n = nFatti(), g = oggi(), html = "";
    for (var i = 1; i <= TOT; i++) {
      var d = fatto(i), t = i === g, bl = !aperto(i);
      var lab = "Giorno " + i + (d ? ", completato" : t ? ", oggi" : bl ? ", bloccato. " + testoBlocco(i) : "");
      html += '<a class="day' + (d ? " done" : "") + (t ? " today" : "") + (bl ? " locked" : "") + '" href="#/giorno/' + i + '" aria-label="' + esc(lab) + '">' +
        (d ? '<span class="mark">' + ic("check") + '</span>' : '') +
        '<small>' + (t ? "Oggi" : bl ? ic("lock", "sm") : "Giorno") + '</small><b>' + i + '</b></a>';
    }
    return topbar("Allenamenti", "#/") + '<div class="wrap">' +
      '<div class="card summary">' + ring(n) + '<div><div class="t">' + (g ? "Oggi: Giorno " + g : "Hai completato i 28 giorni") + '</div>' +
      '<div class="s">' + n + ' di ' + TOT + ' giorni completati' + (g ? "" : ". Puoi rivedere ogni giorno quando vuoi.") + '</div></div></div>' +
      '<div class="days">' + html + '</div>' +
      '<div class="legend"><span><i style="background:linear-gradient(135deg,#b5179e,#e03a8c)"></i>Oggi</span><span><i style="background:#ecfdf3;border:1px solid #bbf7d0"></i>Completato</span><span><i style="background:#fff;border:1px solid #f1e9ee"></i>Aperto</span><span><i style="background:#f3f0f4;border:1px solid #e5dfe8"></i>Bloccato</span></div></div>';
  };

  function esCard(e, i) {
    var tempo = e.tipo === "tempo";
    var nReps = e.reps || e.ripetizioni || 0;
    var meta = tempo ? ic("timer", "sm") + (e.secondi || 0) + " secondi" : ic("repeat", "sm") + nReps + " ripetizioni";
    var media = e.video ?
      '<video muted loop playsinline webkit-playsinline preload="metadata" disablepictureinpicture disableremoteplayback' + (e.poster ? ' poster="' + esc(e.poster) + '"' : '') + ' src="' + esc(e.video) + '" aria-label="Video dimostrativo: ' + esc(e.nome) + '"></video>' :
      (e.poster ? '<img src="' + esc(e.poster) + '" alt="">' : '');
    var tm = tempo ?
      '<div class="tm" data-tm="tempo" data-s="' + (e.secondi || 0) + '"><div class="tm-val"><span>' + mmss(e.secondi || 0) + '</span><small>Timer</small></div>' +
      '<button class="tm-btn" data-a="reset" aria-label="Ricomincia il timer">' + ic("rotate-ccw") + '</button>' +
      '<button class="tm-btn go" data-a="play" aria-label="Avvia il timer">' + ic("play") + '</button></div>' :
      '<div class="tm" data-tm="rip" data-n="' + nReps + '"><div class="tm-val"><span>0 / ' + nReps + '</span><small>Ripetizioni</small></div>' +
      '<button class="tm-btn" data-a="reset" aria-label="Azzera le ripetizioni">' + ic("rotate-ccw") + '</button>' +
      '<button class="tm-btn" data-a="meno" aria-label="Una ripetizione in meno">' + ic("minus") + '</button>' +
      '<button class="tm-btn go" data-a="piu" aria-label="Una ripetizione in più">' + ic("plus") + '</button></div>';
    return '<article class="card ex"><div class="ex-media">' + media + '<span class="ex-num">' + (i + 1) + '</span></div>' +
      '<div class="ex-body"><h3>' + esc(e.nome) + '</h3><div class="ex-meta">' + meta + (e.cambiaLato ? ' <span class="ex-tag">Cambia lato a metà</span>' : '') + '</div>' +
      (e.cue ? '<p class="ex-note">' + esc(e.cue) + '</p>' : (e.nota ? '<p class="ex-note">' + esc(e.nota) + '</p>' : '')) +
      (e.variante ? '<p class="ex-note ex-var">' + esc(e.variante) + '</p>' : '') +
      (e.facile ? '<p class="ex-note ex-easy"><b>Versione facilitata.</b> ' + esc(e.facile) + '</p>' : '') + tm + '</div></article>';
  }
  function giornoDi(arg) { var n = parseInt(arg, 10); return (n >= 1 && n <= TOT) ? P.giorni[n - 1] : null; }
  function eserciziDel(g) {
    if (Array.isArray(g.esercizi) && g.esercizi.length) return g.esercizi;
    var out = [];
    (g.blocchi || []).forEach(function (b) { (b.esercizi || []).forEach(function (e) { out.push(e); }); });
    return out;
  }
  function listaGiorno(g) {
    if (Array.isArray(g.blocchi) && g.blocchi.length) {
      return g.blocchi.map(function (b) {
        return '<h3 class="blk-title">' + esc(b.titolo || "") + (b.ripetizioni > 1 ? " · " + b.ripetizioni + " giri" : "") + "</h3>" +
          (b.esercizi || []).map(esCard).join("");
      }).join("");
    }
    return eserciziDel(g).map(esCard).join("");
  }


  function dayNav(n) {
    return '<div class="daynav" id="dnav">' +
      (n > 1 && aperto(n - 1) ? '<a class="btn btn-light" href="#/giorno/' + (n - 1) + '">' + ic("arrow-left", "sm") + 'Giorno ' + (n - 1) + '</a>' : '') +
      (n < TOT && aperto(n + 1) ? '<a class="btn btn-light" href="#/giorno/' + (n + 1) + '">Giorno ' + (n + 1) + ic("chevron-right", "sm") + '</a>' : '') +
      '</div>';
  }
  function schermoBlocco(n) {
    return topbar("Giorno " + n + " di " + TOT, "#/allenamenti") +
      '<div class="wrap"><div class="card center" style="margin-top:16px"><div class="ico-big">' + ic("lock", "lg") + '</div>' +
      '<h2>Giorno ' + n + '</h2><p>' + esc(testoBlocco(n)) + '</p>' +
      '<a class="btn btn-primary" href="#/giorno/' + (n - 1) + '">' + ic("play") + 'Vai al Giorno ' + (n - 1) + '</a>' +
      '<a class="btn btn-light" style="margin-top:10px" href="#/allenamenti" data-back="#/allenamenti">Indietro</a></div></div>';
  }
  VISTE.giorno = function (arg) {
    var g = giornoDi(arg);
    if (!g) return null;
    var n = g.giorno;
    if (!aperto(n)) return schermoBlocco(n);
    var d = fatto(n);
    return topbar("Giorno " + n + " di " + TOT, "#/allenamenti") + '<div class="wrap"><div class="dayhead">' +
      '<span class="pill">' + ic(d ? "circle-check-big" : "calendar-days", "sm") + (d ? " Completato" : " Giorno " + n) + '</span>' +
      '<h2>' + esc(g.titolo) + '</h2>' + (g.durata ? '<p>Durata dell\'allenamento: ' + esc(g.durata.etichetta) + ' min</p>' : (g.descrizione ? '<p>' + esc(g.descrizione) + '</p>' : '')) + '</div>' +
      '<button class="btn btn-primary" id="play-guiato" type="button">' + ic("play") + (d ? "Ripeti l'allenamento" : "Inizia l'allenamento") + '</button>' +
      (P.notaSicurezza && C.mostraNotaSicurezza !== false ? '<details class="safety"><summary>' + ic("shield-check", "sm") + ' Prima di iniziare</summary><p>' + esc(P.notaSicurezza) + '</p></details>' : '') +
      '<div class="ex-list">' + listaGiorno(g) + '</div>' +
      '<div class="daydone" id="dd"></div>' + dayNav(n) + '</div>';
  };
  function boxFatto(n) {
    var el = $("#dd"); if (!el) return;
    if (fatto(n)) {
      var next = n < TOT && aperto(n + 1) ? '<a class="btn btn-primary" href="#/giorno/' + (n + 1) + '">Vai al Giorno ' + (n + 1) + ic("chevron-right") + '</a>' :
        '<a class="btn btn-primary" href="#/allenamenti">' + ic("trophy") + 'Vedi il tuo percorso</a>';
      el.innerHTML = '<div class="donebox">' + ic("circle-check-big") + '<h3>Giorno ' + n + ' completato</h3>' +
        '<p>' + (nFatti() >= TOT || fatto(TOT) ? "Hai completato tutti i 28 giorni. Puoi rivedere ogni allenamento quando vuoi." : "Ottimo lavoro. Il tuo progresso è salvato.") + '</p>' + next +
        '<button class="link-btn" id="undo" type="button">Segna come non completato</button></div>';
      $("#undo").addEventListener("click", function () { segna(n, false); boxFatto(n); toast("Giorno " + n + " segnato come da fare"); });
    } else {
      el.innerHTML = '<button class="btn btn-green" id="mk" type="button">' + ic("check") + 'Segna il Giorno ' + n + ' come completato</button>';
      $("#mk").addEventListener("click", function () { segna(n, true); boxFatto(n); toast("Giorno " + n + " completato"); });
    }
    var nav = $("#dnav"); if (nav) nav.outerHTML = dayNav(n);
  }

  /* timer e contatore */
  var audioCtx = null, wake = null;
  function beep() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      [0, .22, .44].forEach(function (d, i) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = i === 2 ? 1046 : 784;
        g.gain.setValueAtTime(.0001, audioCtx.currentTime + d); g.gain.exponentialRampToValueAtTime(.25, audioCtx.currentTime + d + .02);
        g.gain.exponentialRampToValueAtTime(.0001, audioCtx.currentTime + d + .18); o.connect(g).connect(audioCtx.destination); o.start(audioCtx.currentTime + d); o.stop(audioCtx.currentTime + d + .2);
      });
    } catch (e) {}
    if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
  }
  function wakeOn() { try { if (navigator.wakeLock && !wake) navigator.wakeLock.request("screen").then(function (w) { wake = w; w.addEventListener("release", function () { wake = null; }); }).catch(function () {}); } catch (e) {} }
  function wakeOff() { if (wake) { try { wake.release(); } catch (e) {} wake = null; } }

  function initTimer(box) {
    var val = $(".tm-val span", box);
    if (box.dataset.tm === "tempo") {
      var tot = +box.dataset.s, rest = tot, run = false, fine = 0, iv = null, btn = $('[data-a="play"]', box);
      var setBtn = function () { btn.innerHTML = ic(run ? "pause" : "play"); btn.setAttribute("aria-label", run ? "Pausa" : "Avvia"); };
      var tick = function () {
        rest = (fine - Date.now()) / 1000;
        if (rest <= 0) { rest = 0; stop(); box.classList.add("fin"); beep(); }
        val.textContent = mmss(rest);
      };
      var stop = function () { run = false; clearInterval(iv); iv = null; setBtn(); wakeOff(); };
      btn.addEventListener("click", function () {
        if (audioCtx === null) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
        if (run) { tick(); stop(); return; }
        if (rest <= 0) { rest = tot; box.classList.remove("fin"); }
        run = true; fine = Date.now() + rest * 1000; iv = setInterval(tick, 200); setBtn(); wakeOn();
      });
      $('[data-a="reset"]', box).addEventListener("click", function () { stop(); rest = tot; box.classList.remove("fin"); val.textContent = mmss(tot); });
      cleanup.push(function () { clearInterval(iv); wakeOff(); });
    } else {
      var max = +box.dataset.n, c = 0;
      var upd = function () { val.textContent = c + " / " + max; box.classList.toggle("fin", c >= max); };
      $('[data-a="piu"]', box).addEventListener("click", function () { if (c < max) { c++; upd(); if (c === max && navigator.vibrate) navigator.vibrate(120); } });
      $('[data-a="meno"]', box).addEventListener("click", function () { if (c > 0) { c--; upd(); } });
      $('[data-a="reset"]', box).addEventListener("click", function () { c = 0; upd(); });
    }
  }
  AFTER.giorno = function (arg) {
    var g = giornoDi(arg); if (!g) return;
    if (!aperto(g.giorno)) return;
    boxFatto(g.giorno);
    var play = $("#play-guiato");
    if (play && window.SMFTrainer) {
      play.addEventListener("click", function () {
        window.SMFTrainer.avvia(g, {
          onComplete: function (n) { segna(n, true); render(); toast("Giorno " + n + " completato"); }
        });
      });
    }
    $$(".tm").forEach(initTimer);
    // video in loop: riproduci solo quelli visibili
    var vids = $$("video");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { var p = x.target.play(); if (p && p.catch) p.catch(function () {}); } else x.target.pause(); });
      }, { threshold: .35 });
      vids.forEach(function (v) { io.observe(v); });
      cleanup.push(function () { io.disconnect(); vids.forEach(function (v) { v.pause(); v.removeAttribute("src"); v.load(); }); });
    } else vids.forEach(function (v) { v.play().catch(function () {}); });
    // chiedi al service worker di salvare i video del giorno per l'uso offline
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      var urls = eserciziDel(g).map(function (e) { return e.video; }).filter(Boolean);
      navigator.serviceWorker.controller.postMessage({ tipo: "cacheMedia", urls: urls });
    }
  };

  function schermoBloccato(m) {
    var an = window.SMFBumps && window.SMFBumps.anteprima ? window.SMFBumps.anteprima(m.id) : null;
    var acq = m.checkout ?
      '<a class="btn btn-primary" id="buy-bump" href="' + esc(checkoutHref(m.checkout)) + '" target="_blank" rel="noopener">' + ic("lock-open") + 'Sblocca questo contenuto</a>' :
      '<a class="btn btn-light is-disabled" aria-disabled="true" tabindex="-1">' + ic("lock") + 'Acquisto disponibile a breve</a>';
    return topbar(m.titolo, "#/") + '<div class="wrap" id="bump-bloccato"><div class="card lockcard">' +
      (an && an.cover ? '<div class="lock-cover"><img src="' + esc(an.cover) + '" alt="" loading="lazy"><span class="lock-badge" aria-hidden="true">' + ic("lock") + '</span></div>' :
        '<div class="ico-big">' + ic("lock", "lg") + '</div>') +
      '<span class="pill">' + ic("lock", "sm") + ' Contenuto extra bloccato</span><h2>' + esc(m.titolo) + '</h2>' +
      '<p class="lock-desc">' + esc(an && an.sottotitolo || m.descrizione || m.sottotitolo || "") + '</p>' +
      (an && an.voci && an.voci.length ? '<h3 class="lock-h">Cosa trovi dentro</h3><ul class="lock-list">' + an.voci.map(function (v) { return '<li>' + ic("check", "sm") + '<span>' + esc(v) + '</span></li>'; }).join("") + '</ul>' : '') +
      '<p class="lock-note">Non è incluso nel tuo acquisto attuale. Puoi aggiungerlo quando vuoi.</p>' + acq +
      '<button class="btn btn-light" id="ricontrolla" type="button">' + ic("rotate-ccw", "sm") + 'Ho già acquistato: controlla di nuovo</button>' +
      '<div id="ricontrolla-msg" class="lock-msg" role="status" aria-live="polite"></div>' +
      '<a class="btn btn-light" href="#/" data-back="#/">Torna al menu</a></div></div>';
  }
  VISTE.extra = function (arg, arg2, arg3) {
    var m = (C.menu || []).filter(function (x) { return x.id === arg && x.prodotto; })[0];
    if (!m) return null;
    if (!AC.haProdotto(m.prodotto)) return schermoBloccato(m);
    if (window.SMFBumps) return window.SMFBumps.vista(m, arg2, arg3);
    return topbar(m.titolo, "#/") + '<div class="wrap center"><h2>Contenuto non disponibile</h2></div>';
  };
  AFTER.extra = function () {
    var bb = $("#buy-bump");
    if (bb) bb.addEventListener("click", function () { if (AC.segnaAcquisto) AC.segnaAcquisto(); });
    var rc = $("#ricontrolla");
    if (rc) rc.addEventListener("click", function () {
      var msg = $("#ricontrolla-msg"); rc.disabled = true; msg.textContent = "Controllo in corso…";
      riconferma(true).then(function (cambiato) {
        rc.disabled = false;
        if (!cambiato && $("#ricontrolla-msg")) $("#ricontrolla-msg").textContent = "Non risulta ancora l'acquisto. Può servire qualche istante: riprova tra poco.";
      });
    });
    if (window.SMFBumps) window.SMFBumps.after(parse());
  };

  VISTE.assistenza = function () {
    var padre = AC.sessione() ? "#/" : "#/accesso";
    var mail = assistenzaAttiva() ?
      '<a class="btn btn-primary" href="mailto:' + esc(C.assistenza.email) + '?subject=' + encodeURIComponent("Sfida Mamma in Forma - assistenza") + '">' + ic("mail") + "Scrivi all'assistenza</a>" : "";
    return topbar("Assistenza", padre) + '<div class="wrap"><div class="card center" style="margin-top:16px"><div class="ico-big">' + ic("life-buoy", "lg") + '</div>' +
      "<h2>Hai bisogno di aiuto?</h2><p>Se non riesci ad accedere, controlla di usare la stessa e-mail dell'acquisto: la trovi nell'e-mail di conferma che hai ricevuto dopo il pagamento.</p>" +
      mail + '</div></div>';
  };


  /* ---------- avvio ---------- */
  window.addEventListener("hashchange", render);
  function avvia() {
    if (!location.hash) history.replaceState(null, "", "#/");
    if (!AC.sessione()) { render(); return; }
    render();
    AC.riverifica().then(function (r) {
      if (r.esito === "ok") return;
      if (r.esito === "offline_scaduto") AC.esci();
      VISTE._motivo = r.esito === "offline_scaduto" ? "offline_scaduto" : (r.esito === "bloqueado" ? "bloqueado" : "nao_trovato");
      if (parse().nome === "accesso") render(); else sostituisci("#/accesso");
    });
  }
  /* Riconferma dell'accesso: al ritorno sull'app (visibilitychange/focus), p.es. dopo il checkout nell'altra scheda.
     Se i prodotti cambiano ridisegna la schermata; se l'accesso e' stato revocato esce. Mai durante un allenamento guidato. */
  var ultimaRiconferma = 0, inCorso = null;
  function riconferma(forza) {
    if (!AC.sessione()) return Promise.resolve(false);
    if (inCorso) return inCorso;
    if (!forza && Date.now() - ultimaRiconferma < 1500) return Promise.resolve(false);
    ultimaRiconferma = Date.now();
    var prima = JSON.stringify(((AC.sessione() || {}).prodotti || []).slice().sort());
    inCorso = AC.riverifica(forza === true).then(function (r) {
      inCorso = null;
      if (r.esito === "ok") {
        var dopo = JSON.stringify(((AC.sessione() || {}).prodotti || []).slice().sort());
        if (dopo !== prima && !document.body.classList.contains("trn-open")) { flash = "Accesso aggiornato"; render(); return true; }
        return dopo !== prima;
      }
      if (r.esito === "offline_scaduto") return false;
      VISTE._motivo = r.esito === "bloqueado" ? "bloqueado" : "nao_trovato"; sostituisci("#/accesso"); return true;
    }, function () { inCorso = null; return false; });
    return inCorso;
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") riconferma(false); });
  window.addEventListener("focus", function () { riconferma(false); });
  window.SMF_RICONFERMA = riconferma;
  avvia();

  /* ---------- service worker ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    var ricaricato = false, aveva = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").catch(function () {});
    navigator.serviceWorker.addEventListener("controllerchange", function () { if (aveva && !ricaricato) { ricaricato = true; location.reload(); } });
  }
})();
