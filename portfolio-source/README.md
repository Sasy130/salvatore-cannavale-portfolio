# ONE MAN · Gestionali

La sezione [Gestionali](https://www.salvatorecannavale.it/#gestionali) segue i progetti. Per cambiare le immagini o i collegamenti modifica `components/vice/ManagementShowcase.tsx` nel sorgente della home. Le sei schermate in `public/assets/gestionali` mostrano dati dimostrativi. La selezione Panoramica, Calendario o Flotta decide anche la pagina di ingresso nella demo.

Il percorso `/gestionali/drive-os` apre la versione pubblica statica di DRIVE OS senza account. Le modifiche restano nella scheda e si azzerano alla ricarica. Per ricostruire la demo consulta `demo-sources/drive-os/README.md`. Usa questa versione per il portfolio e mantieni separato il gestionale privato.

---

# ONE MAN · Il vinile

Il tramonto si trasforma in notte toccando il sole o trascinandolo in orizzontale. Il selettore «Scena notturna» permette di fare la stessa cosa da tastiera. La palette accompagna il visitatore fino ai contatti. L’apertura, il menu fotografico, l’indice dei dodici progetti e la cartolina restano parte dello stesso percorso.

## Dove intervenire

- `components/vice/Coast.tsx` e `vice.css` gestiscono il gesto, le luci e il movimento nel cielo. `VicePortfolio.tsx` collega lo stato alle sezioni e alle animazioni di scorrimento.
- `Record.tsx` e `record.css` contengono il disco e il comando nell’intestazione. Il sintetizzatore in `soundtrack.ts` viene caricato solo al primo avvio volontario della musica. Il brano originale ha 16 battute a 92 BPM. Quando cambiano le luci cambiano anche i timbri. Aprendo il menu, un progetto o l’introduzione la riproduzione si sospende.
- `EditorialProjects.tsx` gestisce le anteprime e i gesti. `MenuPrint.tsx` gestisce le immagini del menu. Per modificare i progetti usa `lib/restored-projects.ts`. Da computer, «Formato telefono» ridimensiona il riquadro di una demo locale a 390 pixel. Il negozio esterno Urban33 si apre sul suo dominio.

I test della homepage sono in `tests/vice.spec.ts`. Le istruzioni per la build e l’export sul dominio restano quelle riportate sotto, inclusa la conservazione di `public/one-man/proposte.html`.

---

# ONE MAN · Cartolina dal lungomare

Il nuovo finale comincia da [Chi sono](https://www.salvatorecannavale.it/#chi-sono). Tocca la cartolina o attiva «I miei servizi» con Invio o Spazio per leggere il retro. «Lavoriamo insieme» porta ai [contatti](https://www.salvatorecannavale.it/#contatti). L’indirizzo apre la posta e il pulsante a fianco lo copia. Quando il browser nega l’accesso agli appunti, il sito seleziona l’indirizzo per la copia manuale.

I testi, la lista dei servizi e i controlli si trovano in `components/vice/FinalContact.tsx`. Per cambiare l’email modifica `identity.email` in `lib/portfolio-data.ts`. Stili e animazioni del finale sono in `components/vice/final-contact.css` e `components/vice/VicePortfolio.tsx`. Le illustrazioni originali in `public/assets/finale` vengono caricate in prossimità delle sezioni e hanno versioni dedicate agli schermi piccoli e verticali.

Per avvio, build e pubblicazione restano valide le istruzioni della versione precedente qui sotto.

---

# ONE MAN · Tramonto e notte

Il portfolio usa la firma SC e un paesaggio illustrato con due luci. Il comando nella prima schermata passa alla notte e torna al tramonto. La seconda immagine viene richiesta al primo utilizzo. Le illustrazioni sono state generate appositamente per questo sito e sono disponibili in WebP a due risoluzioni. I caratteri sono ospitati sul dominio con licenze in `public/assets/licenses`.

La home è in `components/vice/VicePortfolio.tsx`. Atmosfera, controlli della luce e parallasse sono in `Coast.tsx`, `TypographicBackdrop.tsx` e `vice.css`. Le schede si sfogliano anche con le frecce e il gesto laterale. Restano le anteprime interattive dei siti locali e il collegamento al negozio Urban33. I dodici progetti sono in `lib/restored-projects.ts`, i testi personali e l'email in `lib/portfolio-data.ts`.

Le voci dei due menu sono in `components/vice/Masthead.tsx`. Proposte è ora nel sorgente, quindi lo script storico `apply-proposte.mjs` non va più applicato a questa versione. La pagina `/proposte`, le demo e le loro risorse vivono nel repository principale. Non cancellare i file esterni all'export, incluso `public/one-man/proposte.html`.

## Avvio dal sorgente

Estrarre `portfolio-source/one-man-source.zip` ed eseguire `npm ci`, poi `npm run dev`. Per controllare una versione destinata al dominio attuale usare i seguenti comandi nella cartella estratta.

```sh
npm run typecheck
npm run lint
NEXT_PUBLIC_ASSET_BASE=/one-man NEXT_PUBLIC_SITE_URL=https://www.salvatorecannavale.it npm run build:static
npx playwright install chromium
STATIC_ASSET_BASE=/one-man npm run test:static -- --grep vice
```

Per aggiornare il sito copiare il contenuto di `out/` in `public/one-man/` del repository principale, conservare i file indipendenti e aggiornare lo ZIP insieme all'export. Le note successive descrivono le revisioni precedenti.

Verifiche locali della revisione del 17 dicembre 2026 superate. TypeScript, lint, build con prefisso /one-man e 18 scenari della suite vice in Chromium di sistema. Controllati i 12 URL e /proposte. Verifiche mobili in emulazione.

---

# Proposte — 17 dicembre 2026

La navigazione editoriale della home ha una sola nuova voce, «Proposte», che apre la pagina esistente `/proposte` con un normale link HTML. RE:BORN è aggiunto come concept indipendente; quello e i suoi asset risiedono sul Site pubblico originale, non vengono duplicati qui. I due redesign esistenti sono preservati.

L'export statico è stato aggiornato con un chunk di navigazione versionato e i relativi riferimenti. L'archivio sorgente originale non è stato riscritto: prima del prossimo export, dopo aver estratto l'archivio, applicare `node /percorso/portfolio-source/apply-proposte.mjs /percorso/sorgente-estratto`. Lo script controlla e applica esclusivamente le due modifiche di navigazione, ed è idempotente. Preservare il file `public/one-man/proposte.html` quando si copia il nuovo export.

---

# Rimozione della serie dal portfolio — 10 dicembre 2026

Eliminate dalla homepage la sezione Dalla mappa al sito e la voce La serie nel menu. A&J Rent Car e Rent Car Station sono rimossi dai dati del portfolio e non vengono trasferiti nell’indice principale. Rimangono dodici progetti, inclusi Urban33 e VELAR. Rimossi componente, CSS, configurazione e guida della serie dal sorgente attivo.

TypeScript, lint e build statica di produzione passati. La verifica di rimozione è passata nella suite; un test precedente del puntatore è stato adattato al Chromium di sistema simulando un movimento reale, poi ripetuto insieme alla verifica di rimozione: 2/2 passati (gli altri quattordici scenari della suite erano passati). Navigazione, anteprima OG e Urban33 ricontrollati. Il sorgente aggiornato è in one-man-source.zip.

Modifiche limitate al portfolio e al suo archivio sorgente. Applicazioni demo autonome, VELAR e backend non sono modificati.

---

# Urban33 e anteprima di condivisione — 1 dicembre 2026

Aggiunto Urban33.it come e-commerce Shopify realizzato dal titolare, con schermata della homepage pubblica e collegamento diretto al negozio. Il negozio esterno non è incorporato in iframe. Quattordici lavori complessivi: dodici nell’indice e due nella serie. Dati in lib/restored-projects.ts.

Nuova immagine Open Graph e Twitter 1200×630, og-one-man-20261201.png, con sorgente SVG. Aggiornati titolo, descrizione e dominio canonico. Le piattaforme social possono mantenere anteprime precedenti nella propria cache. Corretta la selezione desktop: il clic conserva il progetto attivo e lo scroll sotto un puntatore fermo non cambia più l’anteprima; il toggle mobile è preservato.

TypeScript, lint e build statica di produzione superati. Nella suite di quindici scenari, quattordici erano passati; il caso restante ha evidenziato la selezione desktop durante lo scroll, ora corretta. Ripetuti i tre scenari pertinenti (selezione/apertura, indice/tastiera/mobile, Urban33/OG): 3/3 passati sul build finale. Guida docs/URBAN33-E-CONDIVISIONE.md nell’archivio sorgente. Altre app e backend preservati.

---

# Dalla mappa al sito — 23 novembre 2026

Nuova sezione dedicata alla serie personale di redesign del territorio, pensata per Instagram. A&J Rent Car e Rent Car Station sono spostati qui dall’indice principale: undici progetti personali e due proposte nella serie, senza duplicati. Menu «La serie», ancora #dalla-mappa-al-sito, copertine e dialoghi/demo esistenti riutilizzati. Proposte indipendenti, nessuna collaborazione o pubblicazione Instagram inventata.

Configurazione: lib/local-series.ts (testi, ordine degli slug, eventuale URL Instagram futuro). Componente LocalRedesignSeries.tsx, stile local-redesign-series.css; guida docs/SERIE-TERRITORIO.md nell’archivio sorgente. Nessuna nuova dipendenza o API Maps.

Verifiche: TypeScript, lint e build statica di produzione superati; suite Playwright 14/14 passati, inclusi i due casi della serie con apertura/chiusura e focus, menu, axe e formati 320/390/768/1440, oltre alle regressioni intro e portfolio. Mobile verificato in emulazione Chromium. Le altre applicazioni e i backend nel repository sono preservati.

---

# Copertine dei siti e finale tipografico — 21 novembre 2026

La sezione «I miei progetti» chiarisce l’autorialità personale richiesta dal titolare. Dodici nuove schermate delle pagine effettive sostituiscono le precedenti copertine; per VELMORA è conservata la schermata completa già disponibile, ricodificata WebP, perché la nuova cattura 3D in questo ambiente non è risultata affidabile. Nuova resa contain per preservare la composizione. Descrizioni dimostrative e indicazione dei redesign indipendenti preservate.

Metodo rimosso dalla homepage e dal menu; vecchio #indice punta ai progetti. Nuovo finale «Facciamo il prossimo segno»: SVG originale, tipografia, firma ONE MAN, email/copia e replay. Nessuna nuova dipendenza. Dati in lib/restored-projects.ts; componente FinalContact.tsx e final-contact.css. Vedere docs/COPERTINE-E-FINALE.md nell’archivio sorgente.

Verifiche: TypeScript, lint e build statica di produzione superati. Suite Playwright 13/13 passati; test finale/navigation ripetuto dopo correzione dell’offset sotto header, passato. Inclusi axe, cinque viewport, tutte le immagini HTTP 200, progetti, menu, intro/replay, touch, clipboard e fallback. Mobile verificato in emulazione Chromium.

---

# Metodo creativo al posto dell’elenco duplicato — 21 novembre 2026

Rimosso il blocco «Scegli dove entrare» che ripeteva i progetti. Inserita la sezione «Prima l’idea. Poi il segno.»: Identità, Interazione, Sviluppo, un segno vettoriale su desktop e CTA reale ai contatti. Menu Metodo → #metodo; vecchio #indice compatibile. Sezione progetti e copertine preservate.

Componenti: components/vice/CreativeMethod.tsx e creative-method.css. Documentazione: docs/METODO-CREATIVO.md nell’archivio sorgente. Nessuna nuova dipendenza.

Verifiche: TypeScript, lint e build statica di produzione superati; 13/13 scenari Playwright passati, inclusi axe, menu Metodo, CTA contatti, formati 320/390/768/1440, regressioni intro/progetti e touch. Mobile verificato in emulazione Chromium.

---

# Progetti: selezione editoriale — 21 novembre 2026

Sostituita soltanto la galleria di copertine con un indice numerato e anteprima sticky su desktop, dettagli espandibili su mobile/tablet. Selezione mouse/tastiera/tocco, rivelazione tramite clip-path, reduced motion e dettagli HTML utilizzabili senza script. Conservati tredici lavori, copertine, demo, dialogo progetto, intro SC, hero tipografica, menu e sezioni successive. Nessuna nuova dipendenza.

Componenti: components/vice/EditorialProjects.tsx, editorial-projects.css. Dati: lib/restored-projects.ts. Documentazione: docs/PROGETTI-EDITORIALI.md nell’archivio sorgente.

Verifiche: TypeScript, lint e build statica di produzione superati. Suite finale Playwright: 12/12 passati, inclusi cinque viewport, axe, selezione da tastiera/mobile, fallback senza script, intro/replay, menu, anteprime e copia email. Smartphone verificato in emulazione Chromium; non è una certificazione su dispositivi fisici.

---

# Sfondo tipografico — 21 novembre 2026

Sostituito esclusivamente lo sfondo a nastri della hero con lettere vettoriali astratte, parallasse a tre livelli mouse/touch e reduced motion. Intro SC e resto del portfolio preservati. Nessuna nuova dipendenza. Documentazione: docs/SFONDO-TIPOGRAFICO.md nell’archivio sorgente.

Verifiche: TypeScript, lint e build statica di produzione superati. Dieci scenari Playwright superati nella suite completa; scenario touch/scroll corretto nel simulatore e ripetuto con esito positivo (undici scenari verificati complessivamente). Inclusi cinque viewport, axe, intro/replay, menu, progetti, clipboard e fallback script/WebGL.

---

## Firma SC — 21 novembre 2026

Modifica limitata all'apertura. Nuovo SignatureOpening.tsx: iniziali SC ritagliate con una maschera SVG su superficie color carta, con lo sfondo esistente visibile nelle lettere. Espansione della geometria e apertura circolare fino alla homepage. Nessun video o nuovo canvas. Hero, progetti, indice, biografia e contatti conservano lo stesso blocco sorgente, verificato tramite SHA-256; menu, 13 lavori, immagini, demo e backend mantenuti.

Automatico, tocco, Entra subito, salto, Escape, replay, focus e timeout di sicurezza. Memoria one-man-signature; ?intro=1 forza l'apertura. Con reduced motion il replay richiesto mostra la versione statica senza animazioni. Con script bloccati l'overlay resta nascosto. Cleanup completo della timeline anche interrompendo l'uscita e riaprendo subito.

TypeScript, lint, build statica /one-man e nove scenari Chromium superati. Movimento ridotto e axe ricontrollati sull'ultima build. Schermata mobile ispezionata. Safari e telefoni fisici non collaudati. Sorgente aggiornato in one-man-source.zip.

---

## Apertura automatica e sfondo originale — 20 novembre 2026

Modifica circoscritta all'intro e allo sfondo della hero. Nuova opera generata appositamente per ONE MAN: one-man-vice-art.webp, 210860 byte, rosa/magenta/turchese e texture pittoriche. La precedente fotografia non è più utilizzata. Il resto del sito, la parete dei 13 lavori, le demo e il backend sono conservati.

L'apertura non richiede più trascinamenti: parte automaticamente, oppure con un tocco sullo schermo o Entra subito. Nome animato, tre tagli diagonali, progresso visibile, skip, Escape, replay, reduced motion e timer di sicurezza. L'overlay diventa visibile solo quando il codice interattivo è pronto; con script bloccati il sito resta accessibile. Memoria one-man-vice-art; ?intro=1 forza il replay.

TypeScript, lint e build /one-man superati. Otto scenari Chromium superati complessivamente, incluso automatico, tocco immediato, pulsante, skip/replay, script bloccati e regressioni del sito. Il test del pulsante è stato ripetuto dopo l'adattamento all'apertura automatica. Schermata mobile ispezionata. Safari e dispositivi fisici non collaudati. Sorgente aggiornato in one-man-source.zip.

---

## Vice Cut — 20 novembre 2026

Nuova homepage VicePortfolio: fotografia locale di Miami, nome SALVATORE CANNAVALE composto da 18 lettere animate e apertura interattiva con cinque tagli rosa/turchese. Il nome si può trascinare realmente con mouse o dito; pulsante e tastiera alternativi. Skip, Escape, replay, reduced motion e timeout all'uscita. L'animazione è HTML/CSS/GSAP, non un filmato. Fonte e licenza della foto in docs/FOTOGRAFIA-VICE.md e nel footer.

Rimossa dalla homepage la galleria con pannello fisso: 13 lavori in una parete continua di immagini, grande immagine alternata a due mezze pagine su desktop, colonna su mobile. Scroll nativo con maschere, parallasse e tipografia; menu fisso e indice testuale. Schede e demo originali riutilizzate. Copia email reale con gestione del fallimento. Precedenti componenti conservati nel sorgente; nessuna modifica ai backend o alle altre demo.

TypeScript, lint, build statica /one-man e sette scenari Chromium superati: intro/replay, progetti/demo/focus, menu e touch, reduced motion/audit axe, cinque viewport e asset, fallback senza WebGL e clipboard, trascinamento CDP sul nome. Apertura e mobile verificati nuovamente dopo il controllo delle icone. Telefoni fisici e Safari non collaudati. Sorgente aggiornato in one-man-source.zip.

---

## Tensione — ridisegno editoriale completo, 20 novembre 2026

Nuova direzione originale dopo il riferimento ad Awwwards: carta chiara, nero e vermiglio, tipografia monumentale e opera generativa. Sistema CSS riscritto per intro, hero, ingresso, galleria, archivio, menu, schede, biografia, contatti e mobile. Rimossa l'estetica neon. Theme color e schema colore aggiornati.

BrandArtwork genera 64 tracciati SVG: il pulsante Riscrivi la forma modifica realmente la geometria tramite GSAP ed è utilizzabile con touch e tastiera. Puntatore e reduced motion gestiti. È grafica vettoriale, non una simulazione fisica. Motore Next/React, renderer delle anteprime, 13 progetti, miniature, demo e backend originali conservati.

TypeScript, lint, build statica con /one-man e nove scenari Chromium superati. Nuovo test touch/tastiera sul cambiamento dei tracciati; controllo dedicato della maschera d'ingresso. Audit axe negli scenari controllati, cinque viewport, fallback WebGL e intro/replay inclusi. Schermate desktop e mobile ispezionate. Safari e dispositivi fisici non collaudati. Sorgente completo aggiornato in one-man-source.zip.

---

## Entrata in scena — 20 novembre 2026

Nuova apertura: linea di luce, ingresso prospettico di ONE MAN e apertura di due sipari sulla homepage. Rimossa la composizione illustrata ad anello. Hero viola scuro con rosa e turchese, tipografia CREA / OSA, cornici prospettiche e taglio luminoso. Effetti realizzati con HTML/CSS e GSAP, senza filmati né nuovi canvas. Nessuna copertina di progetto in intro, hero o ingresso. Progetti, miniature, schede e demo conservati.

TypeScript, lint, build con /one-man e otto test Chromium superati: sette di regressione e un test dell'entrata in scena con titolo, sipari e termine automatico. Skip, Escape, replay e reduced motion mantenuti. Schermate desktop/mobile ispezionate. Safari e telefoni fisici non collaudati. Sorgente aggiornato in one-man-source.zip.

---

## Anteprima del marchio — 20 novembre 2026

Rimossi copertine e nomi dei lavori da hero, intro e ingresso. Nuovo BrandArtwork.tsx: composizione SVG originale con sole rosa, gradiente turchese e anello cromato vettoriale. Tre varianti nella sequenza iniziale, oscillazione CSS disattivata con reduced motion e animazioni GSAP adattate al disegno. L'anello è grafica vettoriale, non una simulazione WebGL. I progetti iniziano nella sezione Progetti; tutti i 13 lavori, galleria, miniature, iframe e backend conservati.

TypeScript, lint, build con /one-man e sette test Chromium superati, comprese nuove asserzioni che intro, hero e ingresso non mostrino immagini dei progetti. Schermata mobile ispezionata. Safari e dispositivi fisici non collaudati. Sorgente aggiornato in one-man-source.zip.

---

## Studio delle anteprime — 20 novembre 2026

Nuova composizione: copertina completa affiancata da titolo, descrizione originale e CTA su desktop; immagine e informazioni separate su telefono. Selettore di 13 miniature con stato attivo e scorrimento locale automatico. Il movimento laterale dei pannelli è sostituito da rivelazione verticale GLSL fra due superfici sovrapposte, con profondità contenuta e copertine adattate senza ritaglio. Conservati ingresso solare, hero, indice, schede, demo, navigazione touch e fallback.

TypeScript, lint, build statica con prefisso /one-man e sette test Chromium superati (sei di regressione e un test touch del selettore e della separazione fra immagine e informazioni). Schermate desktop e mobile ispezionate. Safari e telefoni fisici non collaudati. Sorgente aggiornato in one-man-source.zip. Tutti i 13 progetti e il backend esistente conservati.

---

## Regia dei progetti — 20 novembre 2026

Hero e stile Costa conservati. Nuovo ProjectEntrance: il disegno solare condiviso con la hero si espande e apre una maschera circolare sul primo lavoro. Nuovo renderer: due pannelli tridimensionali con camera prospettica, rotazione e profondità, senza passaggio fra texture o dissolvenza. Un solo canvas, geometria condivisa, due materiali riutilizzati. Titoli HTML separati dalla scena. Comandi precedente/successivo con stato agli estremi, scroll nativo e controllo touch conservati. Vista essenziale e fallback HTML indipendenti da WebGL.

TypeScript, lint, build statica con /one-man e sei scenari Chromium superati (cinque di regressione e uno dedicato a ingresso, pannelli, percorso inverso e nuovi comandi). Tutti i 13 progetti, demo e backend originali conservati. Safari e telefoni fisici non collaudati. Sorgente aggiornato in one-man-source.zip.

---

## Direzione Costa — 20 novembre 2026

Palette avorio, rosa, turchese e viola scuro ispirata all’immaginario Vice City. Hero a due colonne su desktop e blocchi in sequenza su mobile: titolo, presentazione e anteprima non si sovrappongono. Grafica tropicale SVG locale, menu chiaro, passaggio tipografico allo scroll, anteprime WebGL con curvatura più marcata e passaggi direzionali. Titoli e didascalie rimangono separati dalle immagini. I 13 progetti e le demo originali sono conservati.

Build statica /one-man, TypeScript, lint e cinque test Chromium superati: navigazione, renderer, touch CDP, iframe controllato, reduced motion, axe, intro/skip/replay, fallback senza WebGL e cinque viewport. Nuovo controllo geometrico contro la sovrapposizione tra titolo e immagine della hero. Safari e telefoni fisici non collaudati. Memoria sessione one-man-cinema-coast; ?intro=1 forza l’apertura. Sorgente completo aggiornato in one-man-source.zip.

---

## Revisione superficie WebGL — 19 novembre 2026

Apertura fotografica con progetti originali, hero VÉRA e marchio senza asterischi. Rimossi scenografia tropicale generata e bagliori dalla nuova apertura. Nuovo WarpPreview.tsx: singola superficie WebGL deformata con GLSL, passaggi tra texture allo scroll e trascinamento con ripristino. Caricamento differito, DPR limitato, sospensione fuori vista, fallback HTML e movimento ridotto. Tutti i 13 progetti, demo e backend esistenti conservati.

Build statica con /one-man e cinque test Chromium superati, incluso renderer WebGL, touch CDP, menu, iframe controllato, audit axe, intro/skip/replay, cinque viewport e WebGL negato. Safari e dispositivi fisici non collaudati. Memoria sessione one-man-cinema-surface; ?intro=1 per rivedere l’apertura. Sorgente aggiornato in one-man-source.zip.

---

## Aggiornamento neon tropicale — 19 novembre 2026

Nuova scena originale in /one-man/assets/one-man-neon.webp (circa 208 KiB), condivisa da intro e hero. Tipografia inclinata, rosa/turchese, dettagli Art Déco e palme; cornici delle anteprime aggiornate. Tutti i 13 progetti correnti sono preservati, incluso il progetto ospitalità aggiunto successivamente, con iframe relativi allo stesso dominio. Gli altri siti e backend non vengono modificati.

?intro=1 forza la riproduzione dell’apertura, salvo reduced motion. Nuova chiave sessione one-man-cinema-neon. Script per registrare una presentazione verticale senza audio: node scripts/capture-opening.mjs (richiede Playwright e ffmpeg).

TypeScript, lint, build statica e quattro scenari Chromium superati sull’export con prefisso /one-man: progetti/menu/dettaglio, touch, accessibilità, intro/replay e cinque viewport. Telefoni fisici e Safari non collaudati. Nessuna garanzia di viralità. Il sorgente aggiornato è in one-man-source.zip.

---

# ONE MAN — Portfolio cinematografico

Pubblicazione: https://www.salvatorecannavale.it/ — repository Sasy130/salvatore-cannavale-portfolio.

La homepage in public/one-man/index.html conserva il rewrite esistente. Le altre demo non sono state sostituite. Il sorgente Next.js modificabile è in one-man-source.zip. Dopo estrazione: npm ci, npm run dev.

## Contenuti e build

I 13 progetti originali sono configurati in lib/restored-projects.ts; email e biografia in lib/portfolio-data.ts. La precedente galleria rimane su /one-man/mostra.html. Per costruire l’export del dominio:

NEXT_PUBLIC_ASSET_BASE=/one-man NEXT_PUBLIC_SITE_URL=https://www.salvatorecannavale.it npm run build:static

Copiare out/ in public/one-man/ preservando gli altri file. Non copiare .next o credenziali.

## Esperienza

Scroll nativo con composizione CSS 3D animata da GSAP, 13 copertine originali, indice completo, vista essenziale, controllo touch elastico, menu editoriale a pieno schermo, scheda progetto con copertina e un iframe interattivo alla volta. Riduzione del movimento, focus nativo del dialogo e chiusura Esc.

## Verifica

TypeScript, lint e build superati. Quattro scenari Playwright superati anche sull’export con prefisso /one-man: progetti/menu/dettaglio, touch mobile, movimento ridotto/audit axe, intro/replay/cinque viewport. Il test touch è stato ripetuto due volte. Nessuna violazione axe negli scenari controllati. I test dell’iframe usano una risposta simulata per verificarne il collegamento; i 12 siti originali sono stati verificati separatamente via HTTP. Safari e telefoni fisici ancora da collaudare. Le schermate mobile sono state ispezionate.

CASA MIA aggiunta alla raccolta: apertura e iframe puntano a `/demos/dimora-mia/`, sullo stesso dominio. La copia è una simulazione locale, con font e asset locali; sorgenti e limiti in `demo-sources/dimora-mia/PORTFOLIO.md`.
