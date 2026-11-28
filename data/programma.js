/*
  PROGRAMMA DEI 28 GIORNI (versione 3). Generato da fonte/program.json con tools/converti-programma.mjs.
  Non modificare a mano: rigenerare dal file sorgente. Formato: data/README-programma.md
*/
window.SMF_PROGRAMMA = {
 "versione": 3,
 "regole": {
  "conteggioIniziale": 5,
  "transizioneDopoRiscaldamento": 10
 },
 "notaSicurezza": "Programma di allenamento generale, non sostituisce il parere del medico. Dopo il parto chiedi l'ok al tuo medico o all'ostetrica prima di iniziare. Se senti dolore, pressione verso il basso o vedi la pancia formare una 'cresta' al centro, usa la versione facilitata o fermati.",
 "giorni": [
  {
   "giorno": 1,
   "settimana": 1,
   "titolo": "Total body",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g01-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g01-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g01-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g01-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g01-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g01-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 20,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g01-circ-1",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "reps",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "reps": 12,
       "secondi_target": 30,
       "ritmo": 2.5
      },
      {
       "id": "g01-circ-2",
       "esercizioId": "plank",
       "nome": "Plank sugli avambracci",
       "tipo": "tempo",
       "video": "media/treino/plank.mp4?v=c91a511d",
       "poster": "media/treino/posters/plank.jpg?v=6d8f8dba",
       "cue": "Gomiti sotto le spalle, corpo in linea dalla testa ai talloni. Pancia attiva, respira senza trattenere il fiato.",
       "facile": "Ginocchia a terra, sempre con il corpo in linea.",
       "secondi": 30
      },
      {
       "id": "g01-circ-3",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 15,
       "secondi_target": 30,
       "ritmo": 2
      },
      {
       "id": "g01-circ-4",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g01-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g01-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g01-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 2,
   "settimana": 1,
   "titolo": "Pancia e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g02-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g02-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g02-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g02-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g02-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g02-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 20,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g02-circ-1",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 10,
       "secondi_target": 30,
       "ritmo": 3
      },
      {
       "id": "g02-circ-2",
       "esercizioId": "heel_taps",
       "nome": "Tocchi di tallone",
       "tipo": "tempo",
       "video": "media/treino/heel_taps.mp4?v=66c14cf8",
       "poster": "media/treino/posters/heel_taps.jpg?v=cde93ca8",
       "cue": "Sdraiata, ginocchia a 90 gradi. Scendi lenta e tocca terra con un tallone alla volta, schiena ferma a terra.",
       "facile": "Piedi a terra: solleva e appoggia una gamba alla volta.",
       "secondi": 30
      },
      {
       "id": "g02-circ-3",
       "esercizioId": "bird_dog",
       "nome": "Bird dog",
       "tipo": "reps",
       "video": "media/treino/bird_dog.mp4?v=45380001",
       "poster": "media/treino/posters/bird_dog.jpg?v=1c469522",
       "cue": "A quattro zampe, allunga braccio e gamba opposti, tieni 1 secondo, torna e alterna. Schiena piatta.",
       "facile": "Allunga solo la gamba, mani a terra.",
       "reps": 9,
       "secondi_target": 30,
       "ritmo": 3.5
      },
      {
       "id": "g02-circ-4",
       "esercizioId": "plank",
       "nome": "Plank sugli avambracci",
       "tipo": "tempo",
       "video": "media/treino/plank.mp4?v=c91a511d",
       "poster": "media/treino/posters/plank.jpg?v=6d8f8dba",
       "cue": "Gomiti sotto le spalle, corpo in linea dalla testa ai talloni. Pancia attiva, respira senza trattenere il fiato.",
       "facile": "Ginocchia a terra, sempre con il corpo in linea.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g02-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g02-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g02-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 3,
   "settimana": 1,
   "titolo": "Gambe e glutei",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g03-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g03-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g03-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g03-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g03-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g03-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 20,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g03-circ-1",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "reps",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "reps": 12,
       "secondi_target": 30,
       "ritmo": 2.5
      },
      {
       "id": "g03-circ-2",
       "esercizioId": "reverse_lunge",
       "nome": "Affondo indietro",
       "tipo": "reps",
       "video": "media/treino/reverse_lunge.mp4?v=08c4a3a9",
       "poster": "media/treino/posters/reverse_lunge.jpg?v=cfecccb8",
       "cue": "Fai un passo indietro e piega entrambe le ginocchia a 90 gradi. Spingi sul tallone davanti e torna su. Alterna le gambe.",
       "facile": "Passo più corto e scendi meno, tenendoti a una sedia se serve.",
       "reps": 12,
       "secondi_target": 30,
       "ritmo": 2.5
      },
      {
       "id": "g03-circ-3",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 15,
       "secondi_target": 30,
       "ritmo": 2
      },
      {
       "id": "g03-circ-4",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g03-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g03-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g03-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 4,
   "settimana": 1,
   "titolo": "Cardio e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g04-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g04-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g04-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g04-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g04-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g04-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 20,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g04-circ-1",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g04-circ-2",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 30
      },
      {
       "id": "g04-circ-3",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g04-circ-4",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 10,
       "secondi_target": 30,
       "ritmo": 3
      }
     ]
    },
    {
     "id": "g04-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g04-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g04-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 5,
   "settimana": 1,
   "titolo": "Glutei e interno coscia",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g05-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g05-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g05-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g05-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g05-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g05-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 20,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g05-circ-1",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 10,
       "secondi_target": 30,
       "ritmo": 3
      },
      {
       "id": "g05-circ-2",
       "esercizioId": "donkey_kick",
       "nome": "Calcio indietro a quattro zampe",
       "tipo": "tempo",
       "video": "media/treino/donkey_kick.mp4?v=efcb0f97",
       "poster": "media/treino/posters/donkey_kick.jpg?v=8cad569c",
       "cue": "A quattro zampe, ginocchio piegato a 90 gradi, spingi il tallone verso il soffitto senza inarcare la schiena. Metà tempo per lato.",
       "facile": "Movimento più piccolo, senza alzare troppo la gamba.",
       "secondi": 30,
       "cambiaLato": true
      },
      {
       "id": "g05-circ-3",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 15,
       "secondi_target": 30,
       "ritmo": 2
      },
      {
       "id": "g05-circ-4",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g05-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g05-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g05-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 6,
   "settimana": 1,
   "titolo": "Total body",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g06-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g06-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g06-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g06-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g06-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g06-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 20,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g06-circ-1",
       "esercizioId": "burpee_step",
       "nome": "Burpee senza salto",
       "tipo": "reps",
       "video": "media/treino/burpee_step.mp4?v=cd4e8f8a",
       "poster": "media/treino/posters/burpee_step.jpg?v=9784ebd2",
       "cue": "Mani a terra, porta indietro un piede alla volta in plank, poi torna avanti e alzati allungando le braccia.",
       "facile": "Mani su una sedia o sul divano.",
       "reps": 6,
       "secondi_target": 30,
       "ritmo": 5
      },
      {
       "id": "g06-circ-2",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "reps",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "reps": 12,
       "secondi_target": 30,
       "ritmo": 2.5
      },
      {
       "id": "g06-circ-3",
       "esercizioId": "plank",
       "nome": "Plank sugli avambracci",
       "tipo": "tempo",
       "video": "media/treino/plank.mp4?v=c91a511d",
       "poster": "media/treino/posters/plank.jpg?v=6d8f8dba",
       "cue": "Gomiti sotto le spalle, corpo in linea dalla testa ai talloni. Pancia attiva, respira senza trattenere il fiato.",
       "facile": "Ginocchia a terra, sempre con il corpo in linea.",
       "secondi": 30
      },
      {
       "id": "g06-circ-4",
       "esercizioId": "side_plank",
       "nome": "Plank laterale",
       "tipo": "tempo",
       "video": "media/treino/side_plank.mp4?v=b9981506",
       "poster": "media/treino/posters/side_plank.jpg?v=3ee6bbdd",
       "cue": "Avambraccio a terra, gomito sotto la spalla, piedi uno sopra l'altro, bacino alto e corpo in linea. Metà tempo per lato.",
       "facile": "Ginocchio di sotto appoggiato a terra.",
       "secondi": 30,
       "cambiaLato": true
      }
     ]
    },
    {
     "id": "g06-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g06-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g06-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 7,
   "settimana": 1,
   "titolo": "Recupero attivo",
   "tipo": "recovery",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 550,
    "defaticamento": 60,
    "totale": 740,
    "etichetta": "12:20"
   },
   "blocchi": [
    {
     "id": "g07-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g07-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g07-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g07-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g07-risc-4",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g07-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 2,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g07-circ-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 40
      },
      {
       "id": "g07-circ-2",
       "esercizioId": "bird_dog",
       "nome": "Bird dog",
       "tipo": "reps",
       "video": "media/treino/bird_dog.mp4?v=45380001",
       "poster": "media/treino/posters/bird_dog.jpg?v=1c469522",
       "cue": "A quattro zampe, allunga braccio e gamba opposti, tieni 1 secondo, torna e alterna. Schiena piatta.",
       "facile": "Allunga solo la gamba, mani a terra.",
       "reps": 11,
       "secondi_target": 40,
       "ritmo": 3.5
      },
      {
       "id": "g07-circ-3",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 20,
       "secondi_target": 40,
       "ritmo": 2
      },
      {
       "id": "g07-circ-4",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 13,
       "secondi_target": 40,
       "ritmo": 3
      },
      {
       "id": "g07-circ-5",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 13,
       "secondi_target": 40,
       "ritmo": 3
      }
     ]
    },
    {
     "id": "g07-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g07-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g07-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 8,
   "settimana": 2,
   "titolo": "Total body",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 615,
    "defaticamento": 60,
    "totale": 805,
    "etichetta": "13:25"
   },
   "blocchi": [
    {
     "id": "g08-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g08-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g08-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g08-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g08-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g08-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g08-circ-1",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "reps",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "reps": 14,
       "secondi_target": 35,
       "ritmo": 2.5
      },
      {
       "id": "g08-circ-2",
       "esercizioId": "plank_shoulder_tap",
       "nome": "Plank con tocco spalla",
       "tipo": "reps",
       "video": "media/treino/plank_shoulder_tap.mp4?v=5f914a70",
       "poster": "media/treino/posters/plank_shoulder_tap.jpg?v=56ec183a",
       "cue": "Plank sulle mani, piedi un po' larghi. Tocca la spalla opposta senza far ruotare il bacino. Alterna.",
       "facile": "Ginocchia a terra.",
       "reps": 23,
       "secondi_target": 35,
       "ritmo": 1.5
      },
      {
       "id": "g08-circ-3",
       "esercizioId": "reverse_lunge",
       "nome": "Affondo indietro",
       "tipo": "reps",
       "video": "media/treino/reverse_lunge.mp4?v=08c4a3a9",
       "poster": "media/treino/posters/reverse_lunge.jpg?v=cfecccb8",
       "cue": "Fai un passo indietro e piega entrambe le ginocchia a 90 gradi. Spingi sul tallone davanti e torna su. Alterna le gambe.",
       "facile": "Passo più corto e scendi meno, tenendoti a una sedia se serve.",
       "reps": 14,
       "secondi_target": 35,
       "ritmo": 2.5
      },
      {
       "id": "g08-circ-4",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 35
      }
     ]
    },
    {
     "id": "g08-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g08-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g08-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 9,
   "settimana": 2,
   "titolo": "Pancia e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 615,
    "defaticamento": 60,
    "totale": 805,
    "etichetta": "13:25"
   },
   "blocchi": [
    {
     "id": "g09-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g09-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g09-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g09-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g09-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g09-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g09-circ-1",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 12,
       "secondi_target": 35,
       "ritmo": 3
      },
      {
       "id": "g09-circ-2",
       "esercizioId": "side_plank",
       "nome": "Plank laterale",
       "tipo": "tempo",
       "video": "media/treino/side_plank.mp4?v=b9981506",
       "poster": "media/treino/posters/side_plank.jpg?v=3ee6bbdd",
       "cue": "Avambraccio a terra, gomito sotto la spalla, piedi uno sopra l'altro, bacino alto e corpo in linea. Metà tempo per lato.",
       "facile": "Ginocchio di sotto appoggiato a terra.",
       "secondi": 35,
       "cambiaLato": true
      },
      {
       "id": "g09-circ-3",
       "esercizioId": "heel_taps",
       "nome": "Tocchi di tallone",
       "tipo": "tempo",
       "video": "media/treino/heel_taps.mp4?v=66c14cf8",
       "poster": "media/treino/posters/heel_taps.jpg?v=cde93ca8",
       "cue": "Sdraiata, ginocchia a 90 gradi. Scendi lenta e tocca terra con un tallone alla volta, schiena ferma a terra.",
       "facile": "Piedi a terra: solleva e appoggia una gamba alla volta.",
       "secondi": 35
      },
      {
       "id": "g09-circ-4",
       "esercizioId": "plank",
       "nome": "Plank sugli avambracci",
       "tipo": "tempo",
       "video": "media/treino/plank.mp4?v=c91a511d",
       "poster": "media/treino/posters/plank.jpg?v=6d8f8dba",
       "cue": "Gomiti sotto le spalle, corpo in linea dalla testa ai talloni. Pancia attiva, respira senza trattenere il fiato.",
       "facile": "Ginocchia a terra, sempre con il corpo in linea.",
       "secondi": 35
      }
     ]
    },
    {
     "id": "g09-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g09-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g09-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 10,
   "settimana": 2,
   "titolo": "Gambe e glutei",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 615,
    "defaticamento": 60,
    "totale": 805,
    "etichetta": "13:25"
   },
   "blocchi": [
    {
     "id": "g10-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g10-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g10-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g10-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g10-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g10-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g10-circ-1",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "reps",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "reps": 14,
       "secondi_target": 35,
       "ritmo": 2.5
      },
      {
       "id": "g10-circ-2",
       "esercizioId": "reverse_lunge",
       "nome": "Affondo indietro",
       "tipo": "reps",
       "video": "media/treino/reverse_lunge.mp4?v=08c4a3a9",
       "poster": "media/treino/posters/reverse_lunge.jpg?v=cfecccb8",
       "cue": "Fai un passo indietro e piega entrambe le ginocchia a 90 gradi. Spingi sul tallone davanti e torna su. Alterna le gambe.",
       "facile": "Passo più corto e scendi meno, tenendoti a una sedia se serve.",
       "reps": 14,
       "secondi_target": 35,
       "ritmo": 2.5
      },
      {
       "id": "g10-circ-3",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 35
      },
      {
       "id": "g10-circ-4",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 18,
       "secondi_target": 35,
       "ritmo": 2,
       "variante": "Tieni 2 secondi in alto a ogni ripetizione."
      }
     ]
    },
    {
     "id": "g10-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g10-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g10-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 11,
   "settimana": 2,
   "titolo": "Cardio e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 615,
    "defaticamento": 60,
    "totale": 805,
    "etichetta": "13:25"
   },
   "blocchi": [
    {
     "id": "g11-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g11-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g11-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g11-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g11-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g11-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g11-circ-1",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 35
      },
      {
       "id": "g11-circ-2",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 35
      },
      {
       "id": "g11-circ-3",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 35
      },
      {
       "id": "g11-circ-4",
       "esercizioId": "bird_dog",
       "nome": "Bird dog",
       "tipo": "reps",
       "video": "media/treino/bird_dog.mp4?v=45380001",
       "poster": "media/treino/posters/bird_dog.jpg?v=1c469522",
       "cue": "A quattro zampe, allunga braccio e gamba opposti, tieni 1 secondo, torna e alterna. Schiena piatta.",
       "facile": "Allunga solo la gamba, mani a terra.",
       "reps": 10,
       "secondi_target": 35,
       "ritmo": 3.5
      }
     ]
    },
    {
     "id": "g11-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g11-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g11-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 12,
   "settimana": 2,
   "titolo": "Glutei e interno coscia",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 615,
    "defaticamento": 60,
    "totale": 805,
    "etichetta": "13:25"
   },
   "blocchi": [
    {
     "id": "g12-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g12-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g12-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g12-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g12-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g12-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g12-circ-1",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 12,
       "secondi_target": 35,
       "ritmo": 3
      },
      {
       "id": "g12-circ-2",
       "esercizioId": "donkey_kick",
       "nome": "Calcio indietro a quattro zampe",
       "tipo": "tempo",
       "video": "media/treino/donkey_kick.mp4?v=efcb0f97",
       "poster": "media/treino/posters/donkey_kick.jpg?v=8cad569c",
       "cue": "A quattro zampe, ginocchio piegato a 90 gradi, spingi il tallone verso il soffitto senza inarcare la schiena. Metà tempo per lato.",
       "facile": "Movimento più piccolo, senza alzare troppo la gamba.",
       "secondi": 35,
       "cambiaLato": true
      },
      {
       "id": "g12-circ-3",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 35
      },
      {
       "id": "g12-circ-4",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 18,
       "secondi_target": 35,
       "ritmo": 2
      }
     ]
    },
    {
     "id": "g12-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g12-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g12-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 13,
   "settimana": 2,
   "titolo": "Total body",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 615,
    "defaticamento": 60,
    "totale": 805,
    "etichetta": "13:25"
   },
   "blocchi": [
    {
     "id": "g13-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g13-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g13-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g13-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g13-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g13-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g13-circ-1",
       "esercizioId": "burpee_step",
       "nome": "Burpee senza salto",
       "tipo": "reps",
       "video": "media/treino/burpee_step.mp4?v=cd4e8f8a",
       "poster": "media/treino/posters/burpee_step.jpg?v=9784ebd2",
       "cue": "Mani a terra, porta indietro un piede alla volta in plank, poi torna avanti e alzati allungando le braccia.",
       "facile": "Mani su una sedia o sul divano.",
       "reps": 7,
       "secondi_target": 35,
       "ritmo": 5
      },
      {
       "id": "g13-circ-2",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "reps",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "reps": 14,
       "secondi_target": 35,
       "ritmo": 2.5
      },
      {
       "id": "g13-circ-3",
       "esercizioId": "plank_shoulder_tap",
       "nome": "Plank con tocco spalla",
       "tipo": "reps",
       "video": "media/treino/plank_shoulder_tap.mp4?v=5f914a70",
       "poster": "media/treino/posters/plank_shoulder_tap.jpg?v=56ec183a",
       "cue": "Plank sulle mani, piedi un po' larghi. Tocca la spalla opposta senza far ruotare il bacino. Alterna.",
       "facile": "Ginocchia a terra.",
       "reps": 23,
       "secondi_target": 35,
       "ritmo": 1.5
      },
      {
       "id": "g13-circ-4",
       "esercizioId": "side_plank",
       "nome": "Plank laterale",
       "tipo": "tempo",
       "video": "media/treino/side_plank.mp4?v=b9981506",
       "poster": "media/treino/posters/side_plank.jpg?v=3ee6bbdd",
       "cue": "Avambraccio a terra, gomito sotto la spalla, piedi uno sopra l'altro, bacino alto e corpo in linea. Metà tempo per lato.",
       "facile": "Ginocchio di sotto appoggiato a terra.",
       "secondi": 35,
       "cambiaLato": true
      }
     ]
    },
    {
     "id": "g13-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g13-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g13-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 14,
   "settimana": 2,
   "titolo": "Recupero attivo",
   "tipo": "recovery",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 550,
    "defaticamento": 60,
    "totale": 740,
    "etichetta": "12:20"
   },
   "blocchi": [
    {
     "id": "g14-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g14-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g14-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g14-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g14-risc-4",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g14-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 2,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g14-circ-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 40
      },
      {
       "id": "g14-circ-2",
       "esercizioId": "bird_dog",
       "nome": "Bird dog",
       "tipo": "reps",
       "video": "media/treino/bird_dog.mp4?v=45380001",
       "poster": "media/treino/posters/bird_dog.jpg?v=1c469522",
       "cue": "A quattro zampe, allunga braccio e gamba opposti, tieni 1 secondo, torna e alterna. Schiena piatta.",
       "facile": "Allunga solo la gamba, mani a terra.",
       "reps": 11,
       "secondi_target": 40,
       "ritmo": 3.5
      },
      {
       "id": "g14-circ-3",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 20,
       "secondi_target": 40,
       "ritmo": 2
      },
      {
       "id": "g14-circ-4",
       "esercizioId": "heel_taps",
       "nome": "Tocchi di tallone",
       "tipo": "tempo",
       "video": "media/treino/heel_taps.mp4?v=66c14cf8",
       "poster": "media/treino/posters/heel_taps.jpg?v=cde93ca8",
       "cue": "Sdraiata, ginocchia a 90 gradi. Scendi lenta e tocca terra con un tallone alla volta, schiena ferma a terra.",
       "facile": "Piedi a terra: solleva e appoggia una gamba alla volta.",
       "secondi": 40
      },
      {
       "id": "g14-circ-5",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 13,
       "secondi_target": 40,
       "ritmo": 3
      }
     ]
    },
    {
     "id": "g14-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g14-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g14-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 15,
   "settimana": 3,
   "titolo": "Total body",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 638,
    "defaticamento": 60,
    "totale": 828,
    "etichetta": "13:48"
   },
   "blocchi": [
    {
     "id": "g15-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g15-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g15-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g15-risc-3",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 20
      },
      {
       "id": "g15-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g15-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 12,
     "riposoTraRound": 25,
     "esercizi": [
      {
       "id": "g15-circ-1",
       "esercizioId": "squat_jump",
       "nome": "Squat con salto",
       "tipo": "reps",
       "video": "media/treino/squat_jump.mp4?v=185b6ee2",
       "poster": "media/treino/posters/squat_jump.jpg?v=2cb5f6cb",
       "cue": "Scendi in squat e risali con un salto esplosivo. Atterra morbida e torna subito in squat.",
       "facile": "Squat veloce salendo sulle punte, senza salto.",
       "reps": 16,
       "secondi_target": 40,
       "ritmo": 2.5
      },
      {
       "id": "g15-circ-2",
       "esercizioId": "plank_shoulder_tap",
       "nome": "Plank con tocco spalla",
       "tipo": "reps",
       "video": "media/treino/plank_shoulder_tap.mp4?v=5f914a70",
       "poster": "media/treino/posters/plank_shoulder_tap.jpg?v=56ec183a",
       "cue": "Plank sulle mani, piedi un po' larghi. Tocca la spalla opposta senza far ruotare il bacino. Alterna.",
       "facile": "Ginocchia a terra.",
       "reps": 27,
       "secondi_target": 40,
       "ritmo": 1.5
      },
      {
       "id": "g15-circ-3",
       "esercizioId": "reverse_lunge",
       "nome": "Affondo indietro",
       "tipo": "reps",
       "video": "media/treino/reverse_lunge.mp4?v=08c4a3a9",
       "poster": "media/treino/posters/reverse_lunge.jpg?v=cfecccb8",
       "cue": "Fai un passo indietro e piega entrambe le ginocchia a 90 gradi. Spingi sul tallone davanti e torna su. Alterna le gambe.",
       "facile": "Passo più corto e scendi meno, tenendoti a una sedia se serve.",
       "reps": 16,
       "secondi_target": 40,
       "ritmo": 2.5
      },
      {
       "id": "g15-circ-4",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 40
      }
     ]
    },
    {
     "id": "g15-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g15-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g15-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 16,
   "settimana": 3,
   "titolo": "Pancia e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 638,
    "defaticamento": 60,
    "totale": 828,
    "etichetta": "13:48"
   },
   "blocchi": [
    {
     "id": "g16-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g16-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g16-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g16-risc-3",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 20
      },
      {
       "id": "g16-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g16-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 12,
     "riposoTraRound": 25,
     "esercizi": [
      {
       "id": "g16-circ-1",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 13,
       "secondi_target": 40,
       "ritmo": 3
      },
      {
       "id": "g16-circ-2",
       "esercizioId": "reverse_crunch",
       "nome": "Ginocchia al petto da sdraiata",
       "tipo": "reps",
       "video": "media/treino/reverse_crunch.mp4?v=32b3c1dd",
       "poster": "media/treino/posters/reverse_crunch.jpg?v=d57d0181",
       "cue": "Sdraiata, ginocchia piegate. Espira e porta lentamente le ginocchia verso il petto, poi riabbassa controllando. Testa e spalle restano a terra.",
       "facile": "Movimento più piccolo, appoggia i piedi a terra ogni volta.",
       "reps": 13,
       "secondi_target": 40,
       "ritmo": 3
      },
      {
       "id": "g16-circ-3",
       "esercizioId": "side_plank",
       "nome": "Plank laterale",
       "tipo": "tempo",
       "video": "media/treino/side_plank.mp4?v=b9981506",
       "poster": "media/treino/posters/side_plank.jpg?v=3ee6bbdd",
       "cue": "Avambraccio a terra, gomito sotto la spalla, piedi uno sopra l'altro, bacino alto e corpo in linea. Metà tempo per lato.",
       "facile": "Ginocchio di sotto appoggiato a terra.",
       "secondi": 40,
       "cambiaLato": true
      },
      {
       "id": "g16-circ-4",
       "esercizioId": "plank_shoulder_tap",
       "nome": "Plank con tocco spalla",
       "tipo": "reps",
       "video": "media/treino/plank_shoulder_tap.mp4?v=5f914a70",
       "poster": "media/treino/posters/plank_shoulder_tap.jpg?v=56ec183a",
       "cue": "Plank sulle mani, piedi un po' larghi. Tocca la spalla opposta senza far ruotare il bacino. Alterna.",
       "facile": "Ginocchia a terra.",
       "reps": 27,
       "secondi_target": 40,
       "ritmo": 1.5
      }
     ]
    },
    {
     "id": "g16-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g16-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g16-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 17,
   "settimana": 3,
   "titolo": "Gambe e glutei",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 638,
    "defaticamento": 60,
    "totale": 828,
    "etichetta": "13:48"
   },
   "blocchi": [
    {
     "id": "g17-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g17-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g17-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g17-risc-3",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 20
      },
      {
       "id": "g17-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g17-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 12,
     "riposoTraRound": 25,
     "esercizi": [
      {
       "id": "g17-circ-1",
       "esercizioId": "squat_jump",
       "nome": "Squat con salto",
       "tipo": "reps",
       "video": "media/treino/squat_jump.mp4?v=185b6ee2",
       "poster": "media/treino/posters/squat_jump.jpg?v=2cb5f6cb",
       "cue": "Scendi in squat e risali con un salto esplosivo. Atterra morbida e torna subito in squat.",
       "facile": "Squat veloce salendo sulle punte, senza salto.",
       "reps": 16,
       "secondi_target": 40,
       "ritmo": 2.5
      },
      {
       "id": "g17-circ-2",
       "esercizioId": "reverse_lunge",
       "nome": "Affondo indietro",
       "tipo": "reps",
       "video": "media/treino/reverse_lunge.mp4?v=08c4a3a9",
       "poster": "media/treino/posters/reverse_lunge.jpg?v=cfecccb8",
       "cue": "Fai un passo indietro e piega entrambe le ginocchia a 90 gradi. Spingi sul tallone davanti e torna su. Alterna le gambe.",
       "facile": "Passo più corto e scendi meno, tenendoti a una sedia se serve.",
       "reps": 16,
       "secondi_target": 40,
       "ritmo": 2.5
      },
      {
       "id": "g17-circ-3",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 40
      },
      {
       "id": "g17-circ-4",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 20,
       "secondi_target": 40,
       "ritmo": 2,
       "variante": "Versione avanzata: piedi più lontani dal bacino."
      }
     ]
    },
    {
     "id": "g17-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g17-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g17-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 18,
   "settimana": 3,
   "titolo": "Cardio e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 638,
    "defaticamento": 60,
    "totale": 828,
    "etichetta": "13:48"
   },
   "blocchi": [
    {
     "id": "g18-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g18-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g18-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g18-risc-3",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 20
      },
      {
       "id": "g18-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g18-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 12,
     "riposoTraRound": 25,
     "esercizi": [
      {
       "id": "g18-circ-1",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 40
      },
      {
       "id": "g18-circ-2",
       "esercizioId": "burpee_step",
       "nome": "Burpee senza salto",
       "tipo": "reps",
       "video": "media/treino/burpee_step.mp4?v=cd4e8f8a",
       "poster": "media/treino/posters/burpee_step.jpg?v=9784ebd2",
       "cue": "Mani a terra, porta indietro un piede alla volta in plank, poi torna avanti e alzati allungando le braccia.",
       "facile": "Mani su una sedia o sul divano.",
       "reps": 8,
       "secondi_target": 40,
       "ritmo": 5
      },
      {
       "id": "g18-circ-3",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 40
      },
      {
       "id": "g18-circ-4",
       "esercizioId": "heel_taps",
       "nome": "Tocchi di tallone",
       "tipo": "tempo",
       "video": "media/treino/heel_taps.mp4?v=66c14cf8",
       "poster": "media/treino/posters/heel_taps.jpg?v=cde93ca8",
       "cue": "Sdraiata, ginocchia a 90 gradi. Scendi lenta e tocca terra con un tallone alla volta, schiena ferma a terra.",
       "facile": "Piedi a terra: solleva e appoggia una gamba alla volta.",
       "secondi": 40
      }
     ]
    },
    {
     "id": "g18-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g18-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g18-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 19,
   "settimana": 3,
   "titolo": "Glutei e interno coscia",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 638,
    "defaticamento": 60,
    "totale": 828,
    "etichetta": "13:48"
   },
   "blocchi": [
    {
     "id": "g19-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g19-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g19-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g19-risc-3",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 20
      },
      {
       "id": "g19-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g19-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 12,
     "riposoTraRound": 25,
     "esercizi": [
      {
       "id": "g19-circ-1",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 13,
       "secondi_target": 40,
       "ritmo": 3
      },
      {
       "id": "g19-circ-2",
       "esercizioId": "donkey_kick",
       "nome": "Calcio indietro a quattro zampe",
       "tipo": "tempo",
       "video": "media/treino/donkey_kick.mp4?v=efcb0f97",
       "poster": "media/treino/posters/donkey_kick.jpg?v=8cad569c",
       "cue": "A quattro zampe, ginocchio piegato a 90 gradi, spingi il tallone verso il soffitto senza inarcare la schiena. Metà tempo per lato.",
       "facile": "Movimento più piccolo, senza alzare troppo la gamba.",
       "secondi": 40,
       "cambiaLato": true
      },
      {
       "id": "g19-circ-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "reps",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "reps": 16,
       "secondi_target": 40,
       "ritmo": 2.5,
       "variante": "Scendi in 3 secondi, risali in 1."
      },
      {
       "id": "g19-circ-4",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 40
      }
     ]
    },
    {
     "id": "g19-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g19-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g19-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 20,
   "settimana": 3,
   "titolo": "Total body",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 638,
    "defaticamento": 60,
    "totale": 828,
    "etichetta": "13:48"
   },
   "blocchi": [
    {
     "id": "g20-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g20-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g20-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      },
      {
       "id": "g20-risc-3",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 20
      },
      {
       "id": "g20-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g20-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 12,
     "riposoTraRound": 25,
     "esercizi": [
      {
       "id": "g20-circ-1",
       "esercizioId": "burpee_step",
       "nome": "Burpee senza salto",
       "tipo": "reps",
       "video": "media/treino/burpee_step.mp4?v=cd4e8f8a",
       "poster": "media/treino/posters/burpee_step.jpg?v=9784ebd2",
       "cue": "Mani a terra, porta indietro un piede alla volta in plank, poi torna avanti e alzati allungando le braccia.",
       "facile": "Mani su una sedia o sul divano.",
       "reps": 8,
       "secondi_target": 40,
       "ritmo": 5
      },
      {
       "id": "g20-circ-2",
       "esercizioId": "squat_jump",
       "nome": "Squat con salto",
       "tipo": "reps",
       "video": "media/treino/squat_jump.mp4?v=185b6ee2",
       "poster": "media/treino/posters/squat_jump.jpg?v=2cb5f6cb",
       "cue": "Scendi in squat e risali con un salto esplosivo. Atterra morbida e torna subito in squat.",
       "facile": "Squat veloce salendo sulle punte, senza salto.",
       "reps": 16,
       "secondi_target": 40,
       "ritmo": 2.5
      },
      {
       "id": "g20-circ-3",
       "esercizioId": "plank",
       "nome": "Plank sugli avambracci",
       "tipo": "tempo",
       "video": "media/treino/plank.mp4?v=c91a511d",
       "poster": "media/treino/posters/plank.jpg?v=6d8f8dba",
       "cue": "Gomiti sotto le spalle, corpo in linea dalla testa ai talloni. Pancia attiva, respira senza trattenere il fiato.",
       "facile": "Ginocchia a terra, sempre con il corpo in linea.",
       "secondi": 40,
       "variante": "Versione avanzata: sposta il peso avanti e indietro di pochi centimetri."
      },
      {
       "id": "g20-circ-4",
       "esercizioId": "side_plank",
       "nome": "Plank laterale",
       "tipo": "tempo",
       "video": "media/treino/side_plank.mp4?v=b9981506",
       "poster": "media/treino/posters/side_plank.jpg?v=3ee6bbdd",
       "cue": "Avambraccio a terra, gomito sotto la spalla, piedi uno sopra l'altro, bacino alto e corpo in linea. Metà tempo per lato.",
       "facile": "Ginocchio di sotto appoggiato a terra.",
       "secondi": 40,
       "cambiaLato": true
      }
     ]
    },
    {
     "id": "g20-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g20-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g20-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 21,
   "settimana": 3,
   "titolo": "Recupero attivo",
   "tipo": "recovery",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g21-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g21-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g21-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g21-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g21-risc-4",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g21-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 2,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g21-circ-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 45
      },
      {
       "id": "g21-circ-2",
       "esercizioId": "bird_dog",
       "nome": "Bird dog",
       "tipo": "reps",
       "video": "media/treino/bird_dog.mp4?v=45380001",
       "poster": "media/treino/posters/bird_dog.jpg?v=1c469522",
       "cue": "A quattro zampe, allunga braccio e gamba opposti, tieni 1 secondo, torna e alterna. Schiena piatta.",
       "facile": "Allunga solo la gamba, mani a terra.",
       "reps": 13,
       "secondi_target": 45,
       "ritmo": 3.5
      },
      {
       "id": "g21-circ-3",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 22,
       "secondi_target": 45,
       "ritmo": 2
      },
      {
       "id": "g21-circ-4",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 15,
       "secondi_target": 45,
       "ritmo": 3
      },
      {
       "id": "g21-circ-5",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 15,
       "secondi_target": 45,
       "ritmo": 3
      }
     ]
    },
    {
     "id": "g21-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g21-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g21-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 22,
   "settimana": 4,
   "titolo": "Total body",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 660,
    "defaticamento": 60,
    "totale": 850,
    "etichetta": "14:10"
   },
   "blocchi": [
    {
     "id": "g22-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g22-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g22-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 40
      },
      {
       "id": "g22-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 20
      },
      {
       "id": "g22-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 20
      }
     ]
    },
    {
     "id": "g22-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 10,
     "riposoTraRound": 15,
     "esercizi": [
      {
       "id": "g22-circ-1",
       "esercizioId": "squat_jump",
       "nome": "Squat con salto",
       "tipo": "reps",
       "video": "media/treino/squat_jump.mp4?v=185b6ee2",
       "poster": "media/treino/posters/squat_jump.jpg?v=2cb5f6cb",
       "cue": "Scendi in squat e risali con un salto esplosivo. Atterra morbida e torna subito in squat.",
       "facile": "Squat veloce salendo sulle punte, senza salto.",
       "reps": 18,
       "secondi_target": 45,
       "ritmo": 2.5
      },
      {
       "id": "g22-circ-2",
       "esercizioId": "plank_shoulder_tap",
       "nome": "Plank con tocco spalla",
       "tipo": "reps",
       "video": "media/treino/plank_shoulder_tap.mp4?v=5f914a70",
       "poster": "media/treino/posters/plank_shoulder_tap.jpg?v=56ec183a",
       "cue": "Plank sulle mani, piedi un po' larghi. Tocca la spalla opposta senza far ruotare il bacino. Alterna.",
       "facile": "Ginocchia a terra.",
       "reps": 30,
       "secondi_target": 45,
       "ritmo": 1.5
      },
      {
       "id": "g22-circ-3",
       "esercizioId": "reverse_lunge",
       "nome": "Affondo indietro",
       "tipo": "reps",
       "video": "media/treino/reverse_lunge.mp4?v=08c4a3a9",
       "poster": "media/treino/posters/reverse_lunge.jpg?v=cfecccb8",
       "cue": "Fai un passo indietro e piega entrambe le ginocchia a 90 gradi. Spingi sul tallone davanti e torna su. Alterna le gambe.",
       "facile": "Passo più corto e scendi meno, tenendoti a una sedia se serve.",
       "reps": 18,
       "secondi_target": 45,
       "ritmo": 2.5
      },
      {
       "id": "g22-circ-4",
       "esercizioId": "burpee_step",
       "nome": "Burpee senza salto",
       "tipo": "reps",
       "video": "media/treino/burpee_step.mp4?v=cd4e8f8a",
       "poster": "media/treino/posters/burpee_step.jpg?v=9784ebd2",
       "cue": "Mani a terra, porta indietro un piede alla volta in plank, poi torna avanti e alzati allungando le braccia.",
       "facile": "Mani su una sedia o sul divano.",
       "reps": 9,
       "secondi_target": 45,
       "ritmo": 5
      }
     ]
    },
    {
     "id": "g22-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g22-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g22-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 23,
   "settimana": 4,
   "titolo": "Pancia e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 660,
    "defaticamento": 60,
    "totale": 850,
    "etichetta": "14:10"
   },
   "blocchi": [
    {
     "id": "g23-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g23-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g23-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 40
      },
      {
       "id": "g23-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 20
      },
      {
       "id": "g23-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 20
      }
     ]
    },
    {
     "id": "g23-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 10,
     "riposoTraRound": 15,
     "esercizi": [
      {
       "id": "g23-circ-1",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 15,
       "secondi_target": 45,
       "ritmo": 3,
       "variante": "Versione avanzata: allunga più lontano e scendi più lenta."
      },
      {
       "id": "g23-circ-2",
       "esercizioId": "reverse_crunch",
       "nome": "Ginocchia al petto da sdraiata",
       "tipo": "reps",
       "video": "media/treino/reverse_crunch.mp4?v=32b3c1dd",
       "poster": "media/treino/posters/reverse_crunch.jpg?v=d57d0181",
       "cue": "Sdraiata, ginocchia piegate. Espira e porta lentamente le ginocchia verso il petto, poi riabbassa controllando. Testa e spalle restano a terra.",
       "facile": "Movimento più piccolo, appoggia i piedi a terra ogni volta.",
       "reps": 15,
       "secondi_target": 45,
       "ritmo": 3
      },
      {
       "id": "g23-circ-3",
       "esercizioId": "side_plank",
       "nome": "Plank laterale",
       "tipo": "tempo",
       "video": "media/treino/side_plank.mp4?v=b9981506",
       "poster": "media/treino/posters/side_plank.jpg?v=3ee6bbdd",
       "cue": "Avambraccio a terra, gomito sotto la spalla, piedi uno sopra l'altro, bacino alto e corpo in linea. Metà tempo per lato.",
       "facile": "Ginocchio di sotto appoggiato a terra.",
       "secondi": 45,
       "cambiaLato": true
      },
      {
       "id": "g23-circ-4",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 45
      }
     ]
    },
    {
     "id": "g23-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g23-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g23-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 24,
   "settimana": 4,
   "titolo": "Gambe e glutei",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 660,
    "defaticamento": 60,
    "totale": 850,
    "etichetta": "14:10"
   },
   "blocchi": [
    {
     "id": "g24-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g24-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g24-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 40
      },
      {
       "id": "g24-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 20
      },
      {
       "id": "g24-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 20
      }
     ]
    },
    {
     "id": "g24-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 10,
     "riposoTraRound": 15,
     "esercizi": [
      {
       "id": "g24-circ-1",
       "esercizioId": "squat_jump",
       "nome": "Squat con salto",
       "tipo": "reps",
       "video": "media/treino/squat_jump.mp4?v=185b6ee2",
       "poster": "media/treino/posters/squat_jump.jpg?v=2cb5f6cb",
       "cue": "Scendi in squat e risali con un salto esplosivo. Atterra morbida e torna subito in squat.",
       "facile": "Squat veloce salendo sulle punte, senza salto.",
       "reps": 18,
       "secondi_target": 45,
       "ritmo": 2.5
      },
      {
       "id": "g24-circ-2",
       "esercizioId": "reverse_lunge",
       "nome": "Affondo indietro",
       "tipo": "reps",
       "video": "media/treino/reverse_lunge.mp4?v=08c4a3a9",
       "poster": "media/treino/posters/reverse_lunge.jpg?v=cfecccb8",
       "cue": "Fai un passo indietro e piega entrambe le ginocchia a 90 gradi. Spingi sul tallone davanti e torna su. Alterna le gambe.",
       "facile": "Passo più corto e scendi meno, tenendoti a una sedia se serve.",
       "reps": 18,
       "secondi_target": 45,
       "ritmo": 2.5
      },
      {
       "id": "g24-circ-3",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 45,
       "variante": "Versione avanzata: braccia tese in avanti."
      },
      {
       "id": "g24-circ-4",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 22,
       "secondi_target": 45,
       "ritmo": 2,
       "variante": "Versione avanzata: ponte su una gamba, metà ripetizioni per lato."
      }
     ]
    },
    {
     "id": "g24-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g24-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g24-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 25,
   "settimana": 4,
   "titolo": "Cardio e core",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 660,
    "defaticamento": 60,
    "totale": 850,
    "etichetta": "14:10"
   },
   "blocchi": [
    {
     "id": "g25-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g25-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g25-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 40
      },
      {
       "id": "g25-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 20
      },
      {
       "id": "g25-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 20
      }
     ]
    },
    {
     "id": "g25-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 10,
     "riposoTraRound": 15,
     "esercizi": [
      {
       "id": "g25-circ-1",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 45
      },
      {
       "id": "g25-circ-2",
       "esercizioId": "burpee_step",
       "nome": "Burpee senza salto",
       "tipo": "reps",
       "video": "media/treino/burpee_step.mp4?v=cd4e8f8a",
       "poster": "media/treino/posters/burpee_step.jpg?v=9784ebd2",
       "cue": "Mani a terra, porta indietro un piede alla volta in plank, poi torna avanti e alzati allungando le braccia.",
       "facile": "Mani su una sedia o sul divano.",
       "reps": 9,
       "secondi_target": 45,
       "ritmo": 5
      },
      {
       "id": "g25-circ-3",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 45
      },
      {
       "id": "g25-circ-4",
       "esercizioId": "plank_shoulder_tap",
       "nome": "Plank con tocco spalla",
       "tipo": "reps",
       "video": "media/treino/plank_shoulder_tap.mp4?v=5f914a70",
       "poster": "media/treino/posters/plank_shoulder_tap.jpg?v=56ec183a",
       "cue": "Plank sulle mani, piedi un po' larghi. Tocca la spalla opposta senza far ruotare il bacino. Alterna.",
       "facile": "Ginocchia a terra.",
       "reps": 30,
       "secondi_target": 45,
       "ritmo": 1.5
      }
     ]
    },
    {
     "id": "g25-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g25-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g25-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 26,
   "settimana": 4,
   "titolo": "Glutei e interno coscia",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 660,
    "defaticamento": 60,
    "totale": 850,
    "etichetta": "14:10"
   },
   "blocchi": [
    {
     "id": "g26-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g26-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g26-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 40
      },
      {
       "id": "g26-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 20
      },
      {
       "id": "g26-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 20
      }
     ]
    },
    {
     "id": "g26-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 10,
     "riposoTraRound": 15,
     "esercizi": [
      {
       "id": "g26-circ-1",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 15,
       "secondi_target": 45,
       "ritmo": 3
      },
      {
       "id": "g26-circ-2",
       "esercizioId": "donkey_kick",
       "nome": "Calcio indietro a quattro zampe",
       "tipo": "tempo",
       "video": "media/treino/donkey_kick.mp4?v=efcb0f97",
       "poster": "media/treino/posters/donkey_kick.jpg?v=8cad569c",
       "cue": "A quattro zampe, ginocchio piegato a 90 gradi, spingi il tallone verso il soffitto senza inarcare la schiena. Metà tempo per lato.",
       "facile": "Movimento più piccolo, senza alzare troppo la gamba.",
       "secondi": 45,
       "cambiaLato": true
      },
      {
       "id": "g26-circ-3",
       "esercizioId": "squat_jump",
       "nome": "Squat con salto",
       "tipo": "reps",
       "video": "media/treino/squat_jump.mp4?v=185b6ee2",
       "poster": "media/treino/posters/squat_jump.jpg?v=2cb5f6cb",
       "cue": "Scendi in squat e risali con un salto esplosivo. Atterra morbida e torna subito in squat.",
       "facile": "Squat veloce salendo sulle punte, senza salto.",
       "reps": 18,
       "secondi_target": 45,
       "ritmo": 2.5
      },
      {
       "id": "g26-circ-4",
       "esercizioId": "wall_sit",
       "nome": "Squat al muro",
       "tipo": "tempo",
       "video": "media/treino/wall_sit.mp4?v=23c3e7b8",
       "poster": "media/treino/posters/wall_sit.jpg?v=446569c0",
       "cue": "Schiena appoggiata al muro, cosce parallele al pavimento, ginocchia sopra le caviglie. Respira.",
       "facile": "Sali un po' più in alto, con le ginocchia meno piegate.",
       "secondi": 45,
       "variante": "Versione avanzata: braccia tese in avanti."
      }
     ]
    },
    {
     "id": "g26-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g26-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g26-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 27,
   "settimana": 4,
   "titolo": "Recupero attivo",
   "tipo": "recovery",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 600,
    "defaticamento": 60,
    "totale": 790,
    "etichetta": "13:10"
   },
   "blocchi": [
    {
     "id": "g27-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g27-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 30
      },
      {
       "id": "g27-risc-2",
       "esercizioId": "butt_kicks",
       "nome": "Calciata dietro",
       "tipo": "tempo",
       "video": "media/treino/butt_kicks.mp4?v=14d233f6",
       "poster": "media/treino/posters/butt_kicks.jpg?v=0c33f592",
       "cue": "Corsa sul posto portando i talloni verso i glutei, busto dritto.",
       "facile": "Calcia un tallone alla volta camminando sul posto.",
       "secondi": 30
      },
      {
       "id": "g27-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 30
      },
      {
       "id": "g27-risc-4",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 30
      }
     ]
    },
    {
     "id": "g27-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 2,
     "riposoTraEsercizi": 15,
     "riposoTraRound": 30,
     "esercizi": [
      {
       "id": "g27-circ-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 45
      },
      {
       "id": "g27-circ-2",
       "esercizioId": "bird_dog",
       "nome": "Bird dog",
       "tipo": "reps",
       "video": "media/treino/bird_dog.mp4?v=45380001",
       "poster": "media/treino/posters/bird_dog.jpg?v=1c469522",
       "cue": "A quattro zampe, allunga braccio e gamba opposti, tieni 1 secondo, torna e alterna. Schiena piatta.",
       "facile": "Allunga solo la gamba, mani a terra.",
       "reps": 13,
       "secondi_target": 45,
       "ritmo": 3.5
      },
      {
       "id": "g27-circ-3",
       "esercizioId": "glute_bridge",
       "nome": "Ponte per glutei",
       "tipo": "reps",
       "video": "media/treino/glute_bridge.mp4?v=f7fc806d",
       "poster": "media/treino/posters/glute_bridge.jpg?v=8a56a4de",
       "cue": "Sdraiata, piedi a terra vicino ai glutei. Spingi sui talloni e solleva il bacino, stringi i glutei in alto, scendi lenta.",
       "facile": "Movimento più piccolo, con una pausa a terra tra una ripetizione e l'altra.",
       "reps": 22,
       "secondi_target": 45,
       "ritmo": 2
      },
      {
       "id": "g27-circ-4",
       "esercizioId": "dead_bug",
       "nome": "Dead bug",
       "tipo": "reps",
       "video": "media/treino/dead_bug.mp4?v=5e91225b",
       "poster": "media/treino/posters/dead_bug.jpg?v=07304e4a",
       "cue": "Sdraiata, braccia verso il soffitto, ginocchia a 90 gradi. Allunga braccio e gamba opposti tenendo la zona lombare a terra. Espira mentre allunghi.",
       "facile": "Muovi solo le gambe, braccia ferme verso il soffitto.",
       "reps": 15,
       "secondi_target": 45,
       "ritmo": 3
      },
      {
       "id": "g27-circ-5",
       "esercizioId": "side_lunge",
       "nome": "Affondo laterale",
       "tipo": "reps",
       "video": "media/treino/side_lunge.mp4?v=30887a64",
       "poster": "media/treino/posters/side_lunge.jpg?v=5164335b",
       "cue": "Passo largo di lato, piega la gamba che si muove e spingi il bacino indietro. L'altra gamba resta tesa. Alterna.",
       "facile": "Passo più piccolo e scendi solo a metà.",
       "reps": 15,
       "secondi_target": 45,
       "ritmo": 3
      }
     ]
    },
    {
     "id": "g27-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g27-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g27-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  },
  {
   "giorno": 28,
   "settimana": 4,
   "titolo": "Sfida finale",
   "tipo": "workout",
   "durata": {
    "riscaldamento": 120,
    "transizione": 10,
    "circuito": 660,
    "defaticamento": 60,
    "totale": 850,
    "etichetta": "14:10"
   },
   "blocchi": [
    {
     "id": "g28-risc",
     "tipo": "riscaldamento",
     "titolo": "Riscaldamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g28-risc-1",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 40
      },
      {
       "id": "g28-risc-2",
       "esercizioId": "high_knees",
       "nome": "Ginocchia alte",
       "tipo": "tempo",
       "video": "media/treino/high_knees.mp4?v=2d8196d6",
       "poster": "media/treino/posters/high_knees.jpg?v=ae4bca93",
       "cue": "Corsa sul posto portando le ginocchia all'altezza del bacino, braccia attive.",
       "facile": "Marcia sul posto veloce, senza saltare.",
       "secondi": 40
      },
      {
       "id": "g28-risc-3",
       "esercizioId": "squat",
       "nome": "Squat",
       "tipo": "tempo",
       "video": "media/treino/squat.mp4?v=aa7e701a",
       "poster": "media/treino/posters/squat.jpg?v=d3802d3f",
       "cue": "Piedi alla larghezza delle spalle, spingi il bacino indietro e scendi con il petto alto. Talloni a terra.",
       "facile": "Scendi meno in basso, oppure siediti e alzati da una sedia.",
       "secondi": 20
      },
      {
       "id": "g28-risc-4",
       "esercizioId": "jumping_jack",
       "nome": "Saltelli a gambe divaricate (jumping jack)",
       "tipo": "tempo",
       "video": "media/treino/jumping_jack.mp4?v=cbf2aaee",
       "poster": "media/treino/posters/jumping_jack.jpg?v=a5602aa7",
       "cue": "Salta aprendo gambe e braccia sopra la testa, poi richiudi. Atterra morbida sulle punte.",
       "facile": "Senza salto: apri una gamba alla volta e alza le braccia.",
       "secondi": 20
      }
     ]
    },
    {
     "id": "g28-circ",
     "tipo": "circuito",
     "titolo": "Circuito",
     "ripetizioni": 3,
     "riposoTraEsercizi": 10,
     "riposoTraRound": 15,
     "esercizi": [
      {
       "id": "g28-circ-1",
       "esercizioId": "burpee_step",
       "nome": "Burpee senza salto",
       "tipo": "reps",
       "video": "media/treino/burpee_step.mp4?v=cd4e8f8a",
       "poster": "media/treino/posters/burpee_step.jpg?v=9784ebd2",
       "cue": "Mani a terra, porta indietro un piede alla volta in plank, poi torna avanti e alzati allungando le braccia.",
       "facile": "Mani su una sedia o sul divano.",
       "reps": 9,
       "secondi_target": 45,
       "ritmo": 5
      },
      {
       "id": "g28-circ-2",
       "esercizioId": "squat_jump",
       "nome": "Squat con salto",
       "tipo": "reps",
       "video": "media/treino/squat_jump.mp4?v=185b6ee2",
       "poster": "media/treino/posters/squat_jump.jpg?v=2cb5f6cb",
       "cue": "Scendi in squat e risali con un salto esplosivo. Atterra morbida e torna subito in squat.",
       "facile": "Squat veloce salendo sulle punte, senza salto.",
       "reps": 18,
       "secondi_target": 45,
       "ritmo": 2.5
      },
      {
       "id": "g28-circ-3",
       "esercizioId": "plank",
       "nome": "Plank sugli avambracci",
       "tipo": "tempo",
       "video": "media/treino/plank.mp4?v=c91a511d",
       "poster": "media/treino/posters/plank.jpg?v=6d8f8dba",
       "cue": "Gomiti sotto le spalle, corpo in linea dalla testa ai talloni. Pancia attiva, respira senza trattenere il fiato.",
       "facile": "Ginocchia a terra, sempre con il corpo in linea.",
       "secondi": 45,
       "variante": "Ultimo giro: resisti fino alla fine, ce l'hai fatta.",
       "varianteSoloUltimoGiro": true
      },
      {
       "id": "g28-circ-4",
       "esercizioId": "mountain_climber",
       "nome": "Mountain climber",
       "tipo": "tempo",
       "video": "media/treino/mountain_climber.mp4?v=3a2aa094",
       "poster": "media/treino/posters/mountain_climber.jpg?v=8057a180",
       "cue": "Plank sulle mani, porta le ginocchia verso il petto alternando, bacino basso e fermo.",
       "facile": "Lento, appoggiando un piede alla volta in avanti.",
       "secondi": 45
      }
     ]
    },
    {
     "id": "g28-defa",
     "tipo": "defaticamento",
     "titolo": "Defaticamento",
     "ripetizioni": 1,
     "riposoTraEsercizi": 0,
     "riposoTraRound": 0,
     "esercizi": [
      {
       "id": "g28-defa-1",
       "esercizioId": "cat_cow",
       "nome": "Gatto e mucca",
       "tipo": "tempo",
       "video": "media/treino/cat_cow.mp4?v=97ac9fc3",
       "poster": "media/treino/posters/cat_cow.jpg?v=42386454",
       "cue": "A quattro zampe, inspira e apri il petto, espira e arrotonda la schiena. Lento e con il respiro.",
       "facile": "Movimento più piccolo.",
       "secondi": 30
      },
      {
       "id": "g28-defa-2",
       "esercizioId": "child_pose",
       "nome": "Posizione del bambino",
       "tipo": "tempo",
       "video": "media/treino/child_pose.mp4?v=be919a44",
       "poster": "media/treino/posters/child_pose.jpg?v=77cd0377",
       "cue": "Ginocchia larghe, glutei sui talloni, braccia avanti. Respira lenta e rilassa la schiena.",
       "facile": "Un cuscino sotto i glutei o sotto la fronte.",
       "secondi": 30
      }
     ]
    }
   ]
  }
 ]
};
