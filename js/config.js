/* CONFIGURAZIONE — PRODUZIONE (gerado por tools/build-produzione.mjs a partir de js/config.js). Nessun elenco di e-mail. */
window.SMF_CONFIG = {
  "versione": "0.4.4",
  "storagePrefix": "smf28app:",
  "accesso": {
    "modalita": "painel",
    "giorniCacheOffline": 5,
    "adminHash": [
      "ba8b208f709b379fa87dba92ab44d626fc4e639fd8a43cbe9e195458ae726428"
    ]
  },
  "painel": {
    "apiBase": "https://painel.labofertas.com/api/app/acesso",
    "chaveLp": "1dc94027e6556594bb5636aa638f7d74",
    "prodotti": {
      "principale": {
        "chave": "base",
        "hotmartId": "9096409",
        "casa": "^sfida mamma in forma(?:\\s*[-–—:]?\\s*28 giorni)?$"
      },
      "bump1": {
        "chave": "bump1",
        "hotmartId": "9096476",
        "casa": "mangia con gusto"
      },
      "bump2": {
        "chave": "bump2",
        "hotmartId": "9096478",
        "casa": "addio smagliature"
      }
    }
  },
  "prodottoPrincipale": "9096409",
  "prodotti": {
    "principale": "9096409",
    "bump1": "9096476",
    "bump2": "9096478"
  },
  "offerte": {
    "principale": "f0boynso",
    "bump1": "c4rzryde",
    "bump2": "m3hnrpu1"
  },
  "assistenza": {
    "email": "contatto@sfidamammainforma.com",
    "attiva": false
  },
  "menu": [
    {
      "id": "allenamenti",
      "titolo": "Allenamenti",
      "sottotitolo": "Il percorso dei 28 giorni",
      "icona": "dumbbell",
      "rotta": "#/allenamenti",
      "principale": true
    },
    {
      "id": "bump1",
      "titolo": "Mangia con Gusto, Dimagrisci",
      "sottotitolo": "Ricette gustose e veloci, senza fame né voglie",
      "descrizione": "Ricette gustose e veloci, senza fame né voglie, dolci leggeri e piatti per tutta la famiglia.",
      "icona": "chef-hat",
      "rotta": "#/extra/bump1",
      "prodotto": "bump1",
      "checkout": "https://pay.hotmart.com/L108705252N?off=c4rzryde"
    },
    {
      "id": "bump2",
      "titolo": "Addio Smagliature e Pelle Molle",
      "sottotitolo": "Cure a casa per smagliature e pelle molle",
      "descrizione": "Cure a casa per smagliature e pelle molle della pancia dopo il parto.",
      "icona": "sparkles",
      "rotta": "#/extra/bump2",
      "prodotto": "bump2",
      "checkout": "https://pay.hotmart.com/M108705261K?off=m3hnrpu1"
    }
  ]
};
