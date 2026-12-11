# AttiviTaxi 6.0 Lab

Versione laboratorio riscritta da zero per testare il modello evolutivo di AttiviTaxi.

## Avvio

- **Versione standalone:** aprire `AttiviTaxi-Standalone-v6.0.0-lab.1.html` direttamente nel browser.
- **PWA/GitHub Pages:** caricare tutti i file della cartella nella root del sito e aprire `index.html`.
- Per una prova locale con service worker: `python3 -m http.server 8080` e poi aprire `http://localhost:8080`.

## Dati demo

Il profilo fittizio Luca Bianchi, licenza 4578, contiene movimenti, turni, veicolo, seconda guida, scadenze, riconciliazione e parametri fiscali dimostrativi. PIN demo: `2468`.

## Note importanti

- I dati restano nel browser (`localStorage`) e sono ripristinabili/esportabili in JSON.
- Le stime fiscali sono esplicitamente indicate come simulazioni da verificare con il commercialista.
- Il motore turni incluso serve a testare il flusso UX e il modello dati: prima dell'uso reale le regole vanno validate contro i provvedimenti ufficiali.
- Le funzioni che richiedono servizi esterni (cloud, OCR, traffico, eventi, AI) sono isolate nella sezione **Labs** e disattivate per default.

Vedere `docs/COVERAGE.md` per il dettaglio di ciò che è operativo e di ciò che richiede un'integrazione esterna.
