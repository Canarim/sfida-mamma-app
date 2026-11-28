/*
  Allenamento guidato: converte un giorno del programma (data/programma.js, versione 3) in una sequenza
  e la passa al player riutilizzabile (guided.js). Regole del player_rules del program.json:
  conteggio iniziale -> riscaldamento -> "Preparati" (transizione) -> circuito (giri, riposi) -> defaticamento.
*/
(function () {
  "use strict";
  function durEs(e) { return e.tipo === "reps" ? e.secondi_target : e.secondi; }

  function flatten(giorno, regole) {
    var R = regole || (window.SMF_PROGRAMMA && window.SMF_PROGRAMMA.regole) || { conteggioIniziale: 5, transizioneDopoRiscaldamento: 10 };
    var steps = [], eserc = [];
    var blocchi = giorno.blocchi || [];
    blocchi.forEach(function (b) { (b.esercizi || []).forEach(function (e) { eserc.push(e); }); });
    var primo = eserc[0] || null;
    steps.push({ kind: "conteggio", secondi: R.conteggioIniziale, titolo: "Si parte", chip: "Giorno " + giorno.giorno + " · " + giorno.titolo });
    blocchi.forEach(function (b) {
      var rounds = Math.max(1, b.ripetizioni || 1);
      if (b.tipo === "circuito") {
        steps.push({ kind: "preparati", secondi: R.transizioneDopoRiscaldamento, titolo: "Preparati", chip: "Circuito" });
      }
      for (var r = 1; r <= rounds; r++) {
        (b.esercizi || []).forEach(function (e, i) {
          var chip = b.titolo + (rounds > 1 ? " · giro " + r + " di " + rounds : "");
          steps.push({
            kind: "esercizio", secondi: durEs(e), chip: chip, sub: "Esercizio " + (i + 1) + " di " + b.esercizi.length,
            nome: e.nome, tipo: e.tipo, reps: e.reps, video: e.video, poster: e.poster, verticale: true,
            cue: e.cue, facile: e.facile, variante: e.variante, varianteSoloUltimoGiro: !!e.varianteSoloUltimoGiro,
            cambiaLato: !!e.cambiaLato, giro: r, giri: rounds, blocco: b.tipo, id: e.id
          });
          if (i < b.esercizi.length - 1 && (b.riposoTraEsercizi || 0) > 0)
            steps.push({ kind: "riposo", secondi: b.riposoTraEsercizi, titolo: "Riposo", chip: chip });
        });
        if (r < rounds && (b.riposoTraRound || 0) > 0) steps.push({ kind: "riposo", secondi: b.riposoTraRound, titolo: "Riposo tra i giri", chip: b.titolo + " · giro " + r + " di " + rounds });
      }
    });
    return steps;
  }

  function avvia(giorno, opts) {
    opts = opts || {};
    var seq = {
      id: "giorno-" + giorno.giorno,
      titolo: "Giorno " + giorno.giorno + ": " + giorno.titolo,
      // Ultimo giorno: nessun "giorno successivo". Testo provvisorio (frase gia' usata nell'app per i 28 giorni), da rivedere dal Copywriter.
      msgFine: giorno.giorno >= (window.SMF_PROGRAMMA.giorni || []).length ?
        "Hai completato la Sfida: " + giorno.giorno + " giorni su " + giorno.giorno + "! Puoi rivedere ogni allenamento quando vuoi." :
        "Hai completato il Giorno " + giorno.giorno + ". Il giorno successivo si sblocca.",
      msgEsci: "Se esci ora, il Giorno " + giorno.giorno + " non verrà segnato come completato.",
      steps: flatten(giorno)
    };
    return window.SMFGuided.avvia(seq, {
      onComplete: function () { if (opts.onComplete) opts.onComplete(giorno.giorno); },
      onExit: function () { if (opts.onExit) opts.onExit(giorno.giorno); }
    });
  }

  window.SMFTrainer = {
    avvia: avvia, flatten: flatten,
    tick: function () { window.SMFGuided.tick(); },
    stato: function () { return window.SMFGuided.stato(); },
    pausa: function () { window.SMFGuided.pausa(); },
    salta: function () { window.SMFGuided.salta(); },
    esci: function () { window.SMFGuided.esci(); }
  };
})();
