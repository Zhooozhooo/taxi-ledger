# Copertura funzionale — AttiviTaxi 6.0 Lab

## Operativo nel prototipo

- Home orientata alle azioni, KPI economici e movimenti unificati.
- Incassi con metodo di pagamento, origine, natura e trattamento fiscale separati.
- Lordo, fee, netto atteso/accreditato e stato di riconciliazione.
- Spese pagate/pianificate e ricorrenze.
- Sessioni di turno con conducente, orari, pause, chilometri e produttività.
- Calendario unificato; ferie, riposi, turni e workflow delle eccezioni.
- Seconda guida: profilo, autorizzazione, fascia, costo maturato/pagato/residuo.
- Veicolo, scadenze, costi e costo chilometrico.
- Riconciliazione manuale/CSV e differenze di accredito.
- Stima fiscale spiegabile, parametri versionati, F24 e scenari.
- Chiusura/riapertura mensile con audit.
- CSV, backup JSON e pacchetto commercialista JSON con checksum SHA-256.
- Privacy center, PIN demo, consensi separati e audit locale.
- Diagnostica interna e controlli di coerenza.
- PWA offline e interfaccia iPhone safe-area/anti-zoom.

## Flussi predisposti, da completare dopo test UX

- Editor completo di profilo, seconda guida, veicolo, scadenze, versioni normative e parametri fiscali.
- Mappatura interattiva delle colonne CSV di ogni piattaforma.
- Gestione binaria degli allegati e ricevute.
- Migrazione automatica dei backup storici 3.x–5.x: il laboratorio definisce lo schema 6, ma serve un campione reale per ogni versione.
- Motore regolamentare completo per tutte le tabelle ufficiali: il calendario attuale è dimostrativo, non certificato.

## Richiede servizi, credenziali o dispositivi esterni

- Cloud, account reali, multi-dispositivo e risoluzione conflitti.
- OCR di scontrini/fatture.
- Traffico ed eventi cittadini in tempo reale.
- AI generativa.
- GPS e analisi posteggi con test di consenso e consumo batteria.
- Dati regolamentari di altre città.
- Invio automatico del pacchetto al commercialista.

Queste funzioni sono visibili in **Labs**, isolate dal nucleo e disattivate per impostazione predefinita.
