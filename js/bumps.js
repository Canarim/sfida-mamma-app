/* Aree dei bump: navigazione interna, testi letterali dal JSON, zero emoji in vista. */
(function () {
  function ic(n, c) { return window.icon(n, c); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Rimuove eventuali emoji in visualizzazione; il resto del testo resta letterale.
  function pulisci(s) {
    return String(s == null ? "" : s).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF]|[\uFE0F\u200D]/g, "").replace(/\s+/g, " ").trim();
  }
  function tx(s) { return esc(pulisci(s)); }

  function topbar(titolo, padre) { return window.SMF_TOPBAR(titolo, padre); }

  function img(path, alt, cls) {
    if (!path) return "";
    return '<img class="' + (cls || "bump-img") + '" src="' + esc(path) + '" alt="' + tx(alt || "") + '" loading="lazy">';
  }

  function email() {
    var s = window.SMFAccesso && window.SMFAccesso.sessione();
    return s && s.email ? s.email : "";
  }
  function pref() { return (window.SMF_CONFIG && SMF_CONFIG.storagePrefix) || "smf28app:"; }
  function load(k, fallback) {
    try {
      var v = localStorage.getItem(pref() + k + ":" + email());
      if (!v && email()) { // migrazione: versioni di anteprima precedenti salvavano senza e-mail (chiave "<k>:")
        var old = localStorage.getItem(pref() + k + ":");
        if (old) { localStorage.setItem(pref() + k + ":" + email(), old); localStorage.removeItem(pref() + k + ":"); v = old; }
      }
      return v ? JSON.parse(v) : (fallback || {});
    } catch (e) { return fallback || {}; }
  }
  function save(k, v) { localStorage.setItem(pref() + k + ":" + email(), JSON.stringify(v)); }

  function B1() { return window.SMF_BUMP1; }
  function B2() { return window.SMF_BUMP2; }

  function ricetta(id) {
    var L = B1().recipes, i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i];
    return null;
  }
  function catLabel(id) {
    var L = B1().categories, i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i].label;
    return id;
  }
  function pagina(data, id) {
    var L = data.pages || [], i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i];
    return null;
  }
  function tecnica(id) {
    var L = B2().techniques, i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i];
    return null;
  }
  function routine(id) {
    var L = B2().routines, i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i];
    return null;
  }
  function giorno2(n) {
    n = +n;
    var W = B2().program.weeks, i, j, d;
    for (i = 0; i < W.length; i++) {
      for (j = 0; j < W[i].days.length; j++) {
        d = W[i].days[j];
        if (d.day === n) return { day: d, week: W[i] };
      }
    }
    return null;
  }

  function blocks(list) {
    return (list || []).map(function (b) {
      if (b.type === "h") return "<h3>" + tx(b.text) + "</h3>";
      if (b.type === "p") return "<p>" + tx(b.text) + "</p>";
      if (b.type === "list") return "<ul class=\"bump-ul\">" + (b.items || []).map(function (it) { return "<li>" + tx(it) + "</li>"; }).join("") + "</ul>";
      if (b.type === "steps") return "<ol class=\"bump-ol\">" + (b.items || []).map(function (it) { return "<li>" + tx(it) + "</li>"; }).join("") + "</ol>";
      if (b.type === "callout") {
        return '<div class="bump-callout is-' + esc(b.tone || "info") + '">' + ic(b.tone === "warning" ? "circle-alert" : "file-text", "sm") + "<p>" + tx(b.text) + "</p></div>";
      }
      return "";
    }).join("");
  }

  function voceMenu(href, icona, titolo, sotto) {
    return '<a class="mi" href="' + esc(href) + '"><span class="ico">' + ic(icona) + "</span>" +
      '<span class="tx"><b>' + tx(titolo) + "</b>" + (sotto ? "<small>" + tx(sotto) + "</small>" : "") + "</span>" +
      '<span class="chev">' + ic("chevron-right") + "</span></a>";
  }

  // contenuto inesistente: l'app riporta alla home (rotta non valida)
  function notFound() { return null; }

  /* ---------- bump 1 ---------- */
  function home1() {
    var m = B1().meta;
    var n = B1().recipes.length;
    var html = topbar(m.title, "#/") + '<div class="wrap bump-home" id="bump-home">';
    html += '<div class="bump-cover">' + img(m.cover, m.title, "bump-cover-img") + "</div>";
    html += '<div class="dayhead"><span class="pill">' + ic("chef-hat", "sm") + " Contenuto extra</span>";
    html += "<h2>" + tx(m.title) + "</h2><p>" + tx(m.subtitle) + "</p></div>";
    html += '<nav class="menu" aria-label="' + tx(m.title) + '">';
    html += voceMenu("#/extra/bump1/pagina/come-usare", "file-text", "Come usare Mangia con Gusto", "Come iniziare");
    html += voceMenu("#/extra/bump1/ricette", "chef-hat", "Ricette", n + " ricette");
    html += voceMenu("#/extra/bump1/piano", "calendar-days", "Piano settimanale", "Una settimana tipo");
    html += voceMenu("#/extra/bump1/spesa", "shopping-bag", "Lista della spesa", "Spesa settimanale");
    html += voceMenu("#/extra/bump1/pagina/organizzazione", "timer", "Come organizzarti in 20 minuti a settimana", "");
    html += voceMenu("#/extra/bump1/pagina/sostituzioni", "repeat", "Sostituzioni utili", "");
    html += voceMenu("#/extra/bump1/pagina/avvertenze", "circle-alert", "Prima di iniziare", "");
    html += "</nav></div>";
    return html;
  }

  function vistaPagina(data, id, padre, titoloBar) {
    var p = pagina(data, id);
    if (!p) return notFound(titoloBar, padre);
    var html = topbar(p.title, padre) + '<div class="wrap bump-page" id="bump-pagina">';
    if (p.image) html += '<div class="bump-cover">' + img(p.image, p.title, "bump-cover-img") + "</div>";
    html += '<article class="card article bump-article"><h2>' + tx(p.title) + "</h2>" + blocks(p.blocks) + "</article></div>";
    return html;
  }

  function listaRicette() {
    var cats = B1().categories, rec = B1().recipes;
    var html = topbar("Ricette", "#/extra/bump1") + '<div class="wrap" id="bump-ricette">';
    html += '<div class="bump-filters" id="ric-filtri" role="group" aria-label="Filtra per categoria">';
    html += '<button type="button" class="chip is-on" data-cat="" aria-pressed="true">Tutte</button>';
    cats.forEach(function (c) {
      html += '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="false">' + tx(c.label) + "</button>";
    });
    html += '</div><div id="ric-lista">';
    rec.forEach(function (r) {
      html += '<a class="card bump-card" data-cat="' + esc(r.category) + '" href="#/extra/bump1/ricetta/' + esc(r.id) + '">' +
        img(r.image, r.title, "bump-card-img") +
        '<span class="bump-card-tx"><b>' + tx(r.title) + "</b><small>" +
        tx(catLabel(r.category)) + " · " + esc(String(r.total_minutes)) + " min</small></span>" +
        '<span class="chev">' + ic("chevron-right") + "</span></a>";
    });
    html += "</div></div>";
    return html;
  }

  function vistaRicetta(id) {
    var r = ricetta(id);
    if (!r) return notFound("Ricetta", "#/extra/bump1/ricette");
    var html = topbar(r.title, "#/extra/bump1/ricette") + '<div class="wrap bump-ricetta" id="ricetta-detail">';
    html += '<div class="bump-cover">' + img(r.image, r.title, "bump-cover-img") + "</div>";
    html += '<div class="dayhead"><span class="pill">' + tx(catLabel(r.category)) + "</span>";
    html += "<h2>" + tx(r.title) + "</h2>";
    html += '<p class="bump-meta">' + esc(String(r.prep_minutes)) + " min di preparazione · " +
      esc(String(r.total_minutes)) + " min in totale · " + tx(r.servings) + "</p>";
    if (r.tags && r.tags.length) {
      html += '<div class="bump-tags">' + r.tags.map(function (t) { return '<span class="pill">' + tx(t) + "</span>"; }).join("") + "</div>";
    }
    html += "</div>";
    html += '<section class="card bump-block"><h3>Ingredienti</h3><ul class="bump-ing">';
    (r.ingredients || []).forEach(function (it) {
      html += "<li><span>" + tx(it.item) + "</span><b>" + tx(it.qty) + "</b></li>";
    });
    html += "</ul></section>";
    html += '<section class="card bump-block"><h3>Preparazione</h3><ol class="bump-ol">';
    (r.steps || []).forEach(function (s) { html += "<li>" + tx(s) + "</li>"; });
    html += "</ol></section>";
    if (r.tip) html += '<div class="bump-callout is-info">' + ic("sparkles", "sm") + "<p>" + tx(r.tip) + "</p></div>";
    html += "</div>";
    return html;
  }

  function vistaPiano() {
    var plan = B1().week_plan, slots = ["colazione", "pranzo", "cena", "spuntino", "dolce"];
    var html = topbar("Piano settimanale", "#/extra/bump1") + '<div class="wrap" id="piano-settimanale">';
    if (plan.note) html += '<div class="bump-callout is-info">' + ic("file-text", "sm") + "<p>" + tx(plan.note) + "</p></div>";
    plan.days.forEach(function (d) {
      html += '<section class="card bump-block bump-dayplan"><h3>' + tx(d.day) + '</h3><ul class="bump-plan">';
      slots.forEach(function (k) {
        var id = d[k], r = id ? ricetta(id) : null;
        html += "<li><span class=\"k\">" + tx(catLabel(k)) + "</span>";
        if (r) html += '<a href="#/extra/bump1/ricetta/' + esc(r.id) + '">' + tx(r.title) + "</a>";
        else html += "<span class=\"muted\">—</span>";
        html += "</li>";
      });
      html += "</ul></section>";
    });
    html += "</div>";
    return html;
  }

  function vistaSpesa() {
    var done = load("spesa", {});
    var html = topbar("Lista della spesa", "#/extra/bump1") + '<div class="wrap" id="lista-spesa">';
    B1().shopping_list.forEach(function (sec, si) {
      html += '<section class="card bump-block"><h3>' + tx(sec.section) + '</h3><ul class="bump-check">';
      (sec.items || []).forEach(function (it, ii) {
        var key = si + ":" + ii, on = !!done[key];
        html += '<li><label class="bump-chk' + (on ? " is-on" : "") + '"><input type="checkbox" class="chk-spesa" data-key="' + esc(key) + '"' +
          (on ? " checked" : "") + "><span><b>" + tx(it.item) + "</b>" + (it.qty ? "<small>" + tx(it.qty) + "</small>" : "") +
          "</span></label></li>";
      });
      html += "</ul></section>";
    });
    html += "</div>";
    return html;
  }

  function vista(m, a2, a3) {
    if (m.id === "bump1") {
      if (!a2) return home1();
      if (a2 === "pagina") return vistaPagina(B1(), a3, "#/extra/bump1", m.titolo);
      if (a2 === "ricette") return listaRicette();
      if (a2 === "ricetta") return vistaRicetta(a3);
      if (a2 === "piano") return vistaPiano();
      if (a2 === "spesa") return vistaSpesa();
      return notFound(m.titolo, "#/extra/bump1");
    }
    if (m.id === "bump2" && window.SMFBump2) return window.SMFBump2.vista(m, a2, a3);
    return notFound(m.titolo || "Contenuto", "#/");
  }

  function after(r) {
    var lista, i, el;
    lista = document.querySelectorAll(".chk-spesa");
    for (i = 0; i < lista.length; i++) {
      lista[i].addEventListener("change", function (e) {
        var box = load("spesa", {});
        if (e.target.checked) box[e.target.getAttribute("data-key")] = true;
        else delete box[e.target.getAttribute("data-key")];
        save("spesa", box);
        e.target.closest(".bump-chk").classList.toggle("is-on", e.target.checked);
      });
    }
    if (window.SMFBump2) window.SMFBump2.after(r);
    el = document.getElementById("ric-filtri");
    if (el) {
      el.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]"), cat, cards, on, j;
        if (!b) return;
        cat = b.getAttribute("data-cat") || "";
        el.querySelectorAll("[data-cat]").forEach(function (x) {
          var yes = x === b;
          x.classList.toggle("is-on", yes);
          x.setAttribute("aria-pressed", yes ? "true" : "false");
        });
        cards = document.querySelectorAll("#ric-lista .bump-card");
        for (j = 0; j < cards.length; j++) {
          on = !cat || cards[j].getAttribute("data-cat") === cat;
          cards[j].style.display = on ? "" : "none";
        }
      });
    }
  }

  // Anteprima per la scheda "bloccato": testi letterali dal JSON (sottotitolo) e conteggi reali dai dati.
  function anteprima(id) {
    var d, voci = [];
    if (id === "bump1" && B1()) {
      d = B1();
      voci = [d.recipes.length + " ricette con passi e foto", "Piano settimanale", "Lista della spesa"];
      d.pages.forEach(function (p) { if (p.id === "come-usare" || p.id === "sostituzioni") voci.push(p.title); });
      return { sottotitolo: d.meta.subtitle, cover: d.meta.cover, voci: voci };
    }
    if (id === "bump2" && B2()) {
      d = B2();
      voci = [d.guided_massages.length + " massaggi guidati con timer e video", "Percorso di " + d.program.total_days + " giorni, con checklist",
        d.exercises.map(function (e) { return e.title; }).join(", ") + ", con progressione",
        d.ingredients.items.length + " schede su creme e oli", "Guida alle fasce post-parto", "Come monitorare i progressi"];
      return { sottotitolo: d.meta.subtitle, cover: d.meta.cover, voci: voci };
    }
    return null;
  }
  window.SMFBumpsUtil = { ic: ic, esc: esc, tx: tx, topbar: topbar, img: img, load: load, save: save, blocks: blocks, voceMenu: voceMenu, notFound: notFound, pagina: pagina };
  window.SMFBumps = { vista: vista, after: after, anteprima: anteprima };
})();
