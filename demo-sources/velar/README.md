# Navigazione fluida nel contenitore Next e fotografia condivisa

Le richieste Flight dell’export statico venivano interpretate dal contenitore Next come sue route e generavano 404. Il nuovo Script beforeInteractive normalizza esclusivamente i fetch GET same-origin ai file .txt di /demos/velar: elimina i soli header di negoziazione Next e preserva il nonce con un parametro non riservato. Gli altri fetch e gli altri siti restano invariati. Nessuna modifica al backend o alla configurazione globale del contenitore.

La fotografia dello showroom è condivisa con la scheda attraverso un confine ViewTransition dedicato studio-car-[slug], separato dai confini già presenti per Key Vault e catalogo.

Build, TypeScript, lint e test:studio passati. Verificata anche l’installazione del ponte prima delle richieste di navigazione (13 richieste normalizzate senza header RSC). La normalizzazione è stata prima provata sul dominio pubblico con desktop e mobile animato, senza errori di risorse. Guida completa docs/driving-studio.md nel sorgente aggiornato.

---

# Ripristino dello showroom dopo navigazione e refresh

La scelta della vettura ora viene recuperata anche quando il server normalizza l’URL ed esegue un caricamento completo. Si memorizza esclusivamente lo slug in sessionStorage, con fallback se lo storage non è disponibile. Aggiornati sorgente e test: coperti ritorno, ricaricamento e URL con o senza barra finale.

TypeScript, lint senza warning e build superati. Il comando npm run test:studio è passato sul server nativo: desktop, touch mobile emulato, motion/reduced motion, sei modelli, visite, focus, tastiera, richieste rapide, URL, refresh, risorse, intro originale ed errore di rete/recupero.

---

# VELAR — Driving Studio · 2 dicembre 2026

Apertura originale conservata. Nuovo showroom fotografico in homepage e Collection: sei modelli, selezione sticky, immagini predecodificate con transizioni laterali/diagonali/a iride, zoom di dettaglio, viste posteriori e abitacoli solo dove esistono foto autorizzate. Swipe orizzontale, tastiera, dati coerenti con il modello e ritorno dalle schede con selezione conservata. Nessun nuovo canvas, simulazione 360°, audio automatico o asset inventato.

Sorgente completo aggiornato in source.tar.gz (src, scripts, docs, manifesti). Gli asset pubblici esistenti in public/demos/velar vanno copiati nella cartella public del sorgente isolato. Nuova guida docs/driving-studio.md. Comandi: npm ci; npm run build; npm start; npm run test:studio. Il server locale supporta il prefisso /demos/velar.

Verifiche: TypeScript, lint e produzione superati. Test Playwright ripetibile del nuovo studio passato su desktop e touch mobile emulato, reduced motion, sei modelli, interni, zoom, tastiera, richieste rapide, URL/ritorno, cinque formati e risorse; introduzione originale e recupero dopo errore di rete passati. Nessun test su telefono fisico dichiarato. Portfolio principale, altri demo e backend preservati.

---

# VELAR — copia statica sul portfolio

Sorgente Sites: `velar-exotic-rental`, commit `7919fde97298b3ba04f1ffe814913ffabb7c5c33`. Esportazione del 16 novembre 2026.

`source.tar.gz` contiene il sorgente adattato a `/demos/velar` (basePath e percorsi degli asset), senza dipendenze, credenziali o dati runtime. Gli asset originali e i crediti sono conservati nella demo pubblica.

Per ricostruire: estrarre l’archivio in una directory vuota, creare `public/` copiandovi gli asset da `../../public/demos/velar/` (escludendo `_next` e i file HTML/TXT generati), eseguire `npm ci --cache /tmp/npm-cache` e `npm run build`. Copiare il contenuto di `out/` in `public/demos/velar/` del portfolio.

Le demo non inviano richieste né pagamenti. Il Site originale mantiene il suo accesso.

Ottimizzazioni della copia del 16 novembre 2026: KÍNETIC riduce la decodifica a 960/480 px, sospende il rendering quando non visibile e limita gli aggiornamenti diagnostici; VÉRA usa lo scroll nativo senza Lenis; VELAR elimina blur e filtri sulle chiavi per dispositivi touch. I sorgenti adattati sono inclusi nell’archivio.
