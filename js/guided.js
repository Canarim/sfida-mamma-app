/*
  Player guidato riutilizzabile (SMFGuided).
  Una sequenza di passi con video/poster/diagramma, tempo o ripetizioni, riposi, giri, avvisi (Cambia lato)
  e callback di completamento. Usato dall'allenamento (trainer.js) e dal bump 2 (massaggi ed esercizi).

  seq = { id, titolo, msgFine, msgEsci, steps: [step...] }
  step.kind: "conteggio" | "preparati" | "riposo" | "esercizio"
    comune:     secondi (numero), chip (etichetta in alto)
    esercizio:  nome, sub, tipo ("tempo"|"reps"|"respiro"), reps, testoReps, video, poster, diagram,
                istruzione, cue, variante, campi [[etichetta, testo]...], cambiaLato, ciclo {inspira, espira}
    preparati:  titolo, posizione (testo opzionale)
  opts = { onComplete(seq), onExit(seq) }
  Il relogio usa timestamp (SMF_CLOCK.now() se esiste, altrimenti Date.now()).
*/
(function () {
  "use strict";
  var ic = function (n, c) { return window.icon(n, c); };
  var clockNow = function () { return (window.SMF_CLOCK && typeof window.SMF_CLOCK.now === "function") ? window.SMF_CLOCK.now() : Date.now(); };
  var LATO_MS = 4000;
  var audioCtx = null, wake = null, visHandler = null, ticking = false, iv = 0;
  var stato = null, popHandler = null;

  function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function pulisci(s) { return String(s == null ? "" : s).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF]|[\uFE0F\u200D]/g, ""); }
  function tx(s) { return esc(pulisci(s)); }

  function dur(step) { return step ? Number(step.secondi) || 0 : 0; }
  function peso(step) { return step && step.kind === "conteggio" ? 0 : dur(step); }
  function collega(steps) {
    var next = null;
    for (var i = steps.length - 1; i >= 0; i--) {
      steps[i].prossimo = next;
      if (steps[i].kind === "esercizio") next = steps[i];
    }
    return steps;
  }
  function totale(steps) { return steps.reduce(function (s, x) { return s + peso(x); }, 0); }

  /* ---------- audio / vibrazione / wake / fullscreen ---------- */
  function unlockAudio() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.resume) audioCtx.resume();
      var b = audioCtx.createBuffer(1, 1, 22050), s = audioCtx.createBufferSource();
      s.buffer = b; s.connect(audioCtx.destination); s.start(0);
    } catch (e) {}
  }
  var SUONI = { tick: [660], pass: [880], fine: [784, 1046, 1318], lato: [1175, 1480, 1175] };
  function beep(kind) {
    try { if (typeof window.__beeps === "object" && window.__beeps) window.__beeps.push(kind); } catch (e) {}
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var t0 = audioCtx.currentTime, notes = SUONI[kind] || SUONI.pass;
      notes.forEach(function (f, i) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.frequency.value = f; o.type = "sine";
        g.gain.setValueAtTime(0.0001, t0 + i * 0.12);
        g.gain.exponentialRampToValueAtTime(kind === "tick" ? 0.12 : 0.22, t0 + i * 0.12 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.12 + 0.16);
        o.connect(g).connect(audioCtx.destination);
        o.start(t0 + i * 0.12); o.stop(t0 + i * 0.12 + 0.18);
      });
    } catch (e) {}
    if (navigator.vibrate) navigator.vibrate(kind === "fine" ? [120, 60, 180] : kind === "lato" ? [90, 70, 90] : kind === "pass" ? 80 : 30);
  }
  function wakeOn() {
    try {
      if (!navigator.wakeLock) return Promise.resolve(null);
      return navigator.wakeLock.request("screen").then(function (w) {
        wake = w; w.addEventListener("release", function () { if (wake === w) wake = null; });
        return w;
      }).catch(function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }
  function wakeOff() { if (wake) { try { wake.release(); } catch (e) {} wake = null; } }
  function enterFS(el) {
    var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (fn) {
      try { var p = fn.call(el); if (p && p.catch) p.catch(function () { el.classList.add("trn-ios"); }); }
      catch (e) { el.classList.add("trn-ios"); }
    } else el.classList.add("trn-ios");
  }
  function exitFS(el) {
    el.classList.remove("trn-ios");
    var fn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (fn && (document.fullscreenElement || document.webkitFullscreenElement)) { try { fn.call(document); } catch (e) {} }
  }

  /* ---------- tempo ---------- */
  function trascorso() {
    if (!stato || stato.fase === "fine") return 0;
    var spent = stato.paused ? (stato.pausedAt - stato.startedAt) : (clockNow() - stato.startedAt);
    return Math.min(stato.durataMs, Math.max(0, spent)) / 1000;
  }
  function rimanente() { return stato && stato.fase !== "fine" ? Math.max(0, stato.durataMs / 1000 - trascorso()) : 0; }
  function fattoPrima() { var s = 0; for (var i = 0; i < stato.i; i++) s += peso(stato.steps[i]); return s; }
  function pct() {
    var tot = stato.totaleS; if (!tot) return 0;
    var step = stato.steps[stato.i];
    var done = fattoPrima() + (step && step.kind !== "conteggio" ? trascorso() : 0);
    return Math.min(100, 100 * done / tot);
  }

  /* ---------- render ---------- */
  function mediaHtml(s, anteprima) {
    var vid = s.video, pos = s.poster, dg = s.diagram;
    if (!vid && !pos && !dg) return "";
    var tiles = "";
    if (vid) {
      tiles += '<div class="trn-tile trn-vid"><video muted loop playsinline webkit-playsinline autoplay disablepictureinpicture disableremoteplayback preload="auto"' +
        (pos ? ' poster="' + esc(pos) + '"' : "") + ' src="' + esc(vid) + '" aria-label="' + (anteprima ? "Anteprima: " : "Video dimostrativo: ") + tx(s.nome) + '"></video></div>';
    } else if (pos) {
      tiles += '<div class="trn-tile trn-vid"><img src="' + esc(pos) + '" alt="' + tx(s.nome) + '"></div>';
    }
    if (dg) tiles += '<div class="trn-tile trn-diag"><img src="' + esc(dg) + '" alt="Schema: ' + tx(s.nome) + '"></div>';
    return '<div class="trn-media' + (dg ? " has-diag" : "") + (vid && s.verticale ? " is-vert" : "") + '" id="trn-media">' + tiles + '<div class="trn-lato" id="trn-lato" role="status" aria-live="assertive" hidden>Cambia lato</div></div>';
  }
  function campiHtml(campi) {
    if (!campi || !campi.length) return "";
    return '<dl class="trn-fields">' + campi.map(function (c) { return "<div><dt>" + tx(c[0]) + "</dt><dd>" + tx(c[1]) + "</dd></div>"; }).join("") + "</dl>";
  }
  function dettagliPross(p) {
    if (!p) return "";
    var h = "";
    if (p.cue) h += '<p class="trn-cue">' + tx(p.cue) + "</p>";
    if (p.facile) h += '<p class="trn-easy"><b>Versione facilitata.</b> ' + tx(p.facile) + "</p>";
    return h;
  }

  function render() {
    if (!stato) return;
    var root = stato.root, s = stato.steps[stato.i];
    if (stato.fase === "fine") {
      root.innerHTML = '<div class="trn-end"><div class="trn-end-ic">' + ic("trophy", "lg") + '</div>' +
        '<h2 tabindex="-1" id="trn-h">Congratulazioni</h2><p>' + tx(stato.msgFine) + '</p>' +
        '<button class="btn btn-primary" id="trn-ok" type="button">Continua</button></div>';
      root.querySelector("#trn-ok").addEventListener("click", function () { chiudi(true); });
      var h = root.querySelector("#trn-h"); if (h && h.focus) h.focus({ preventScroll: true });
      return;
    }
    if (!s) return;
    var left = rimanente();
    var pross = s.prossimo;
    var nextHtml = pross ?
      '<div class="trn-next"><span>Prossimo</span><b>' + tx(pross.nome) + "</b>" + (pross.sub && /^Serie/.test(pross.sub) ? '<small>' + tx(pross.sub) + "</small>" : "") + "</div>" :
      (s.kind === "esercizio" ? '<div class="trn-next trn-next-end"><span>Ultimo esercizio</span></div>' : "");
    var media = "", corpo = "";
    if (s.kind === "esercizio") {
      media = mediaHtml(s, false);
      var meta = "";
      if (s.sub) meta += '<div class="trn-sub">' + tx(s.sub) + "</div>";
      if (s.tipo === "reps" && s.reps) meta += '<div class="trn-reps"><b>' + esc(s.reps) + "</b> ripetizioni</div>";
      else if (s.testoReps) meta += '<div class="trn-reps">' + tx(s.testoReps) + "</div>";
      if (s.ciclo) meta += '<div class="trn-fase" id="trn-fase" aria-live="off"></div>';
      var det = "";
      if (s.istruzione) det += '<p class="trn-istr">' + tx(s.istruzione) + "</p>";
      if (s.cue) det += '<p class="trn-cue">' + tx(s.cue) + "</p>";
      if (s.variante && !(s.varianteSoloUltimoGiro && s.giro !== s.giri)) det += '<p class="trn-var">' + tx(s.variante) + "</p>";
      det += campiHtml(s.campi);
      corpo = '<h2 class="trn-nome" tabindex="-1" id="trn-h">' + tx(s.nome) + "</h2>" + meta +
        '<div class="trn-count" id="trn-count" aria-live="off">' + mmss(left) + "</div>" +
        (det ? '<div class="trn-det" id="trn-det">' + det + "</div>" : "") + nextHtml;
    } else if (s.kind === "conteggio") {
      media = pross ? mediaHtml(pross, true) : "";
      corpo = '<h2 class="trn-nome" tabindex="-1" id="trn-h">' + tx(s.titolo || "Si parte") + "</h2>" +
        '<div class="trn-count trn-count-xl" id="trn-count" aria-live="off">' + Math.ceil(left) + "</div>" + nextHtml +
        '<div class="trn-det">' + dettagliPross(pross) + "</div>";
    } else if (s.kind === "preparati") {
      media = pross ? mediaHtml(pross, true) : "";
      corpo = '<h2 class="trn-nome trn-nome-xl" tabindex="-1" id="trn-h">' + tx(s.titolo || "Preparati") + "</h2>" +
        (s.posizione ? '<p class="trn-istr">' + tx(s.posizione) + "</p>" : "") +
        (s.note && s.note.length ? '<div class="trn-notes">' + s.note.map(function (n) { return "<p>" + tx(n) + "</p>"; }).join("") + "</div>" : "") +
        '<div class="trn-count" id="trn-count" aria-live="off">' + mmss(left) + "</div>" + nextHtml +
        '<div class="trn-det">' + dettagliPross(pross) + "</div>";
    } else { // riposo
      media = pross ? mediaHtml(pross, true) : "";
      corpo = '<h2 class="trn-nome trn-nome-xl" tabindex="-1" id="trn-h">' + tx(s.titolo || "Riposo") + "</h2>" +
        '<div class="trn-count" id="trn-count" aria-live="off">' + mmss(left) + "</div>" + nextHtml +
        '<div class="trn-det">' + dettagliPross(pross) + "</div>";
    }

    root.innerHTML =
      '<div class="trn-bar" aria-hidden="true"><span style="width:' + pct().toFixed(1) + '%"></span></div>' +
      '<div class="trn-top"><div class="trn-chip">' + tx(s.chip || "") + '</div><button class="trn-exit" id="trn-exit" type="button">' + ic("x", "sm") + " Esci</button></div>" + media +
      '<div class="trn-body' + (s.campi ? ' dense' : '') + '">' + corpo + "</div>" +
      '<div class="trn-acts">' +
      '<button class="btn trn-btn" id="trn-pause" type="button">' + ic(stato.paused ? "play" : "pause") + (stato.paused ? "Riprendi" : "Pausa") + "</button>" +
      '<button class="btn trn-btn trn-btn-light" id="trn-skip" type="button">' + ic("skip-forward") + "Salta</button>" +
      "</div>";

    bind();
    var h1 = root.querySelector("#trn-h"); if (h1 && h1.focus) { try { h1.focus({ preventScroll: true }); } catch (e) {} }
    var v = root.querySelector("video");
    if (v) {
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      if (stato.paused) v.pause();
      var tent = 0, src0 = v.getAttribute("src");
      v.addEventListener("error", function () {
        // rete/SW instabile: riprova 2 volte prima di rinunciare al video (resta il poster)
        if (tent < 2 && src0) { tent++; setTimeout(function () { if (v.isConnected) { v.setAttribute("src", src0); v.load(); var q = v.play(); if (q && q.catch) q.catch(function () {}); } }, 500 * tent); return; }
        v.removeAttribute("src"); v.load(); v.classList.add("is-err");
      });
    }
    aggiornaFasi();
  }

  function bind() {
    var root = stato.root;
    root.querySelector("#trn-pause").addEventListener("click", togglePausa);
    root.querySelector("#trn-skip").addEventListener("click", function () { avanza("skip"); });
    root.querySelector("#trn-exit").addEventListener("click", chiediEsci);
  }

  function aggiornaFasi() {
    var s = stato && stato.steps[stato.i]; if (!s || stato.fase === "fine") return;
    var el, el2, e = trascorso();
    el = stato.root.querySelector("#trn-fase");
    if (el && s.ciclo) {
      var tot = s.ciclo.inspira + s.ciclo.espira, k = Math.min(s.ciclo.n, Math.floor(e / tot) + 1), r = e % tot;
      el.innerHTML = '<b>' + (r < s.ciclo.inspira ? "Inspira" : "Espira") + "</b> · ciclo " + k + " di " + s.ciclo.n;
    }
    // Cambia lato: a meta' del tempo
    if (s.cambiaLato) {
      var half = dur(s) / 2;
      if (e >= half && !stato.latoFatto) { stato.latoFatto = true; stato.latoAt = clockNow(); beep("lato"); }
      el2 = stato.root.querySelector("#trn-lato");
      if (el2) {
        var show = stato.latoFatto && (stato.paused ? stato.pausedAt : clockNow()) - stato.latoAt < LATO_MS;
        if (show && el2.hidden) el2.hidden = false; else if (!show && !el2.hidden) el2.hidden = true;
      }
    }
  }

  function aggiornaCount() {
    if (!stato || stato.fase === "fine") return;
    var el = stato.root.querySelector("#trn-count"), s = stato.steps[stato.i], left = rimanente();
    if (el) el.textContent = s.kind === "conteggio" ? String(Math.ceil(left)) : mmss(left);
    var bar = stato.root.querySelector(".trn-bar span");
    if (bar) bar.style.width = pct().toFixed(1) + "%";
    aggiornaFasi();
  }

  function iniziaStep(i, origine) {
    if (!stato) return;
    if (i >= stato.steps.length) return termina();
    stato.i = i;
    stato.durataMs = dur(stato.steps[i]) * 1000;
    stato.startedAt = clockNow();
    stato.paused = false; stato.pausedAt = 0; stato.beeped = {}; stato.latoFatto = false; stato.latoAt = 0;
    stato.fase = stato.steps[i].kind;
    if (origine !== "start") beep("pass");
    render();
  }

  function termina() {
    stato.fase = "fine"; stato.paused = false;
    beep("fine"); wakeOff();
    render();
  }
  function avanza(origine) { if (!stato || stato.fase === "fine") return; iniziaStep(stato.i + 1, origine || "auto"); }

  function tick() {
    if (!stato || stato.fase === "fine") return;
    if (stato.paused) { aggiornaCount(); return; }
    var left = rimanente(), sec = Math.ceil(left);
    if (sec <= 3 && sec >= 1 && !stato.beeped[sec]) { stato.beeped[sec] = true; beep("tick"); }
    aggiornaCount();
    if (left <= 0) avanza("auto");
  }
  function loopOn() { loopOff(); ticking = true; iv = setInterval(function () { if (ticking) tick(); }, 100); }
  function loopOff() { ticking = false; if (iv) { clearInterval(iv); iv = 0; } }

  function togglePausa() {
    if (!stato || stato.fase === "fine") return;
    var v = stato.root.querySelector("video");
    if (stato.paused) {
      stato.startedAt += clockNow() - stato.pausedAt;
      if (stato.latoAt) stato.latoAt += clockNow() - stato.pausedAt;
      stato.paused = false; stato.pausedAt = 0;
      if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    } else {
      stato.paused = true; stato.pausedAt = clockNow();
      if (v) v.pause();
    }
    var btn = stato.root.querySelector("#trn-pause");
    if (btn) btn.innerHTML = ic(stato.paused ? "play" : "pause") + (stato.paused ? "Riprendi" : "Pausa");
  }

  function chiediEsci() {
    if (!stato || stato.fase === "fine") return chiudi(false);
    if (stato.root.querySelector(".trn-confirm")) return;
    if (!stato.paused) togglePausa();
    var box = document.createElement("div");
    box.className = "trn-confirm"; box.setAttribute("role", "alertdialog"); box.setAttribute("aria-label", "Uscire");
    box.innerHTML = '<div class="trn-confirm-card"><h3>Vuoi uscire?</h3><p>' + tx(stato.msgEsci) + "</p>" +
      '<button class="btn btn-primary" id="trn-annulla" type="button">Annulla</button>' +
      '<button class="btn btn-light" id="trn-esci" type="button">Esci</button></div>';
    stato.root.appendChild(box);
    box.querySelector("#trn-annulla").addEventListener("click", function () { box.remove(); if (stato && stato.paused) togglePausa(); });
    box.querySelector("#trn-esci").addEventListener("click", function () { chiudi(false); });
    box.querySelector("#trn-annulla").focus();
  }

  function chiudi(completo) {
    loopOff(); wakeOff();
    if (visHandler) { document.removeEventListener("visibilitychange", visHandler); visHandler = null; }
    if (popHandler) { window.removeEventListener("popstate", popHandler); popHandler = null; try { history.back(); } catch (e) {} } // toglie la voce di cronologia aggiunta all'avvio
    var s = stato, root = s && s.root;
    if (root) { exitFS(root); root.remove(); }
    stato = null;
    document.body.classList.remove("trn-open");
    if (s && completo && s.onComplete) s.onComplete(s.seq);
    else if (s && s.onExit) s.onExit(s.seq);
  }

  function avvia(seq, opts) {
    if (stato) chiudi(false);
    opts = opts || {};
    var steps = collega(seq.steps || []);
    if (!steps.length) return false;
    unlockAudio();
    var root = document.createElement("div");
    root.id = "trainer"; root.className = "trn";
    root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", seq.titolo || "Sequenza guidata");
    document.body.appendChild(root);
    document.body.classList.add("trn-open");
    stato = {
      seq: seq, steps: steps, totaleS: totale(steps), i: 0, fase: steps[0].kind, durataMs: 0, startedAt: 0,
      paused: false, pausedAt: 0, beeped: {}, latoFatto: false, latoAt: 0, root: root,
      onComplete: opts.onComplete, onExit: opts.onExit,
      msgFine: seq.msgFine || "", msgEsci: seq.msgEsci || "Se esci ora, il progresso non verrà segnato come completato."
    };
    visHandler = function () { if (stato && document.visibilityState === "visible" && !stato.paused && stato.fase !== "fine") wakeOn(); };
    document.addEventListener("visibilitychange", visHandler);
    // Tasto/gesto "indietro" del telefono durante l'allenamento: non esce di colpo, chiede conferma.
    try {
      history.pushState({ smfTrn: 1 }, "", location.href);
      popHandler = function () { try { history.pushState({ smfTrn: 1 }, "", location.href); } catch (e) {} if (stato) chiediEsci(); };
      window.addEventListener("popstate", popHandler);
    } catch (e) {}
    wakeOn(); enterFS(root);
    // salva i media della sequenza per l'uso offline (richiesta al service worker, se attivo)
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        var urls = [], seen = {};
        steps.forEach(function (x) { if (x.video && !seen[x.video]) { seen[x.video] = 1; urls.push(x.video); } });
        navigator.serviceWorker.controller.postMessage({ tipo: "cacheMedia", urls: urls });
      }
    } catch (e) {}
    iniziaStep(0, "start");
    loopOn();
    return true;
  }

  window.SMFGuided = {
    avvia: avvia, tick: tick, collega: collega, totale: totale, mmss: mmss,
    stato: function () {
      if (!stato) return null;
      var s = stato.steps[stato.i] || {};
      return {
        fase: stato.fase, i: stato.i, tot: stato.steps.length, paused: !!stato.paused, remaining: rimanente(),
        nome: s.nome || s.titolo || stato.fase, prossimo: s.prossimo ? s.prossimo.nome : null,
        lato: !!(s.cambiaLato && stato.latoFatto), latoVisibile: !!(stato.root.querySelector("#trn-lato") && !stato.root.querySelector("#trn-lato").hidden),
        kind: s.kind, chip: s.chip || "", pct: stato.fase === "fine" ? 100 : pct()
      };
    },
    pausa: togglePausa,
    salta: function () { avanza("skip"); },
    esci: function () { chiudi(false); }
  };
})();
