/*
  Modulo di accesso. Unico punto che decide se un'e-mail puo' entrare.
  - modalita "painel" (produzione): come il lettore della Riconquista. L'e-mail diventa sha256 sul dispositivo e si chiede al pannello
      GET {apiBase}?k={chaveLp}&e={sha256}[&novo=1]  ->  { s: "ok" | "reembolsado" | "nao_achei", p: [nomi dei prodotti pagati] }
      (errori 400/429/503 o rete = "erro"). I nomi in p si associano ai prodotti con config.painel.prodotti (regex "casa" o ID Hotmart).
      Reembolsado = accesso bloccato. L'e-mail in chiaro non viaggia mai.
  - modalita "mock": solo preview/test, usa l'elenco in config.js (non esiste in produzione).
  La sessione viene riverificata a ogni apertura/ritorno in primo piano; senza rete vale per N giorni dall'ultima verifica.
*/
(function () {
  var C = window.SMF_CONFIG, A = C.accesso, KEY = C.storagePrefix + "sessione";
  var DAY = 86400000;

  function normalizza(email) { return String(email || "").trim().toLowerCase(); }
  function valida(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); }

  function leggi() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
  function salva(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
  function esci() { localStorage.removeItem(KEY); }

  function verificaMock(email) {
    return new Promise(function (res) {
      setTimeout(function () {
        var m = A.mock || {};
        var extra = []; // SOLO ANTEPRIMA/TEST: acquisti simulati dopo il login (localStorage), per provare la riconferma
        try { extra = (JSON.parse(localStorage.getItem(C.storagePrefix + "mock-acquisti")) || {})[email] || []; } catch (e) {}
        var admin = (m.admin || []).indexOf(email) >= 0;
        if ((m.bloqueado || []).indexOf(email) >= 0) return res({ stato: "bloqueado", prodotti: [], admin: false });
        if (admin || (m.ok || []).indexOf(email) >= 0) return res({ stato: "ok", prodotti: ((m.prodotti && m.prodotti[email]) || (admin ? ["*"] : [C.prodottoPrincipale])).concat(extra), admin: admin });
        res({ stato: "nao_trovato", prodotti: [], admin: false });
      }, 450);
    });
  }

  // ---- modalita "painel" ----
  function norm(s) {
    s = String(s || "").toLowerCase();
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {}
    return s.replace(/\s+/g, " ").trim();
  }
  function sha256(text) {
    if (!(window.crypto && window.crypto.subtle && window.TextEncoder)) return Promise.reject({ rete: true });
    return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join("");
    });
  }
  function chiaveAcquisto() { return C.storagePrefix + "acquisto-atteso"; }
  // Chiamata quando l'utente tocca il pulsante di acquisto: al ritorno la riverifica usa &novo=1 (il prodotto nuovo compare subito).
  function segnaAcquisto() { try { localStorage.setItem(chiaveAcquisto(), String(Date.now())); } catch (e) {} }
  function acquistoAtteso() { try { return Date.now() - Number(localStorage.getItem(chiaveAcquisto()) || 0) < 3 * 3600 * 1000; } catch (e) { return false; } }
  function acquistoFatto() { try { localStorage.removeItem(chiaveAcquisto()); } catch (e) {} }

  // "chave" (base/bump1/bump2), ID Hotmart o nome dei prodotti pagati (risposta del pannello) -> chiavi interne ("principale", "bump1", "bump2")
  function chiaviDa(p) {
    var cfg = (C.painel && C.painel.prodotti) || {}, out = [];
    (p || []).forEach(function (nome) {
      var n = norm(nome);
      Object.keys(cfg).forEach(function (k) {
        var m = cfg[k], re = null;
        if (out.indexOf(k) >= 0) return;
        if ((m.chave && n === String(m.chave).toLowerCase()) || (m.hotmartId && n === String(m.hotmartId))) { out.push(k); return; }
        try { re = new RegExp(m.casa, "i"); } catch (e) { return; }
        if (re.test(n)) out.push(k);
      });
    });
    return out;
  }
  function inAttesaDiChiave() {
    var pn = C.painel || {};
    return !pn.apiBase || !pn.chaveLp || /^PENDENTE/i.test(pn.chaveLp);
  }
  // -> Promise<{ stato, prodotti, admin }> | rifiuta con { rete: true } / { troppi: true }
  function verificaPainel(email, novo) {
    var pn = C.painel || {};
    if (inAttesaDiChiave()) return Promise.reject({ rete: true, config: true });
    return sha256(email).then(function (hash) {
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
      var url = pn.apiBase + "?k=" + encodeURIComponent(pn.chaveLp) + "&e=" + encodeURIComponent(hash) + (novo ? "&novo=1" : "");
      return fetch(url, { method: "GET", mode: "cors", credentials: "omit", cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) {
          clearTimeout(t);
          if (r.status === 429) throw { troppi: true };
          return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; });
        }, function () { clearTimeout(t); throw { rete: true }; })
        .then(function (x) {
          var s = x.j.s;
          if (x.status !== 200) throw { rete: true };
          if (s === "reembolsado") return { stato: "bloqueado", prodotti: [], admin: false };
          if (s === "nao_achei") return { stato: "nao_trovato", prodotti: [], admin: false };
          if (s === "ok" && Array.isArray(x.j.p)) {
            var chiavi = chiaviDa(x.j.p);
            // come il lettore della Riconquista: senza il prodotto principale non si entra (solo un bump = non trovato)
            if (chiavi.indexOf("principale") < 0) return { stato: "nao_trovato", prodotti: [], admin: false };
            var admin = (A.adminHash || []).indexOf(hash) >= 0;
            if (novo && (chiavi.length > 1 || admin)) acquistoFatto();
            return { stato: "ok", prodotti: admin ? ["*"] : chiavi, admin: admin };
          }
          throw { rete: true };
        }, function (e) { throw e && (e.troppi || e.rete) ? e : { rete: true }; });
    });
  }

  function verifica(email, novo) {
    email = normalizza(email);
    return A.modalita === "mock" ? verificaMock(email) : verificaPainel(email, novo);
  }

  // Login dalla schermata di accesso.
  function entra(emailGrezza) {
    var email = normalizza(emailGrezza);
    if (!valida(email)) return Promise.resolve({ esito: "formato" });
    return verifica(email).then(function (r) {
      if (r.stato === "ok") { salva({ email: email, prodotti: r.prodotti, admin: !!r.admin, verificatoIl: Date.now() }); return { esito: "ok" }; }
      return { esito: r.stato };
    }, function (e) { return { esito: e && e.troppi ? "troppi" : "rete" }; });
  }

  // All'apertura: riverifica la sessione salvata.
  // -> { esito: "ok" } | { esito: "nessuna" } | { esito: "bloqueado" | "nao_trovato" } | { esito: "offline_scaduto" }
  function riverifica(forzaNovo) {
    var s = leggi();
    if (!s || !s.email) return Promise.resolve({ esito: "nessuna" });
    return verifica(s.email, forzaNovo === true || acquistoAtteso()).then(function (r) {
      if (r.stato === "ok") { s.prodotti = r.prodotti; s.admin = !!r.admin; s.verificatoIl = Date.now(); salva(s); return { esito: "ok" }; }
      esci(); return { esito: r.stato };
    }, function () {
      var valido = Date.now() - (s.verificatoIl || 0) < (A.giorniCacheOffline || 5) * DAY;
      return valido ? { esito: "ok", offline: true } : { esito: "offline_scaduto" };
    });
  }

  // chiave = chiave interna del config (es. "bump1"); vale anche l'ID Hotmart corrispondente, se definito.
  function haProdotto(chiave) {
    var s = leggi(); if (!s) return false;
    var p = s.prodotti || [], id = C.prodotti && C.prodotti[chiave];
    return p.indexOf("*") >= 0 || p.indexOf(String(chiave)) >= 0 || (id != null && p.indexOf(String(id)) >= 0);
  }

  function eAdmin() { var s = leggi(); return !!(s && s.admin); }

  window.SMFAccesso = { entra: entra, riverifica: riverifica, sessione: leggi, segnaAcquisto: segnaAcquisto, esci: esci, haProdotto: haProdotto, eAdmin: eAdmin, normalizza: normalizza };
})();
