# KÍNETIC · Partitura

L’accademia dimostrativa usa una sequenza originale già presente nel progetto, in due risoluzioni. La regia collega i 288 fotogrammi ai sei atti e consente di trascinare una traccia, avviare e fermare la coreografia oppure usare il consueto scorrimento. La traccia è un controllo visivo della posizione, senza suono. La riproduzione guidata è facoltativa, dura 32 secondi e si ferma appena si interviene sulla pagina. L’introduzione può essere rivista con `?intro=1`. Con movimento ridotto i capitoli sono leggibili in verticale.

- `components/film/Partitura.tsx` contiene comandi, cronologia e gestione delle interruzioni.
- `components/film/Experience.tsx` e `Director.tsx` compongono i sei capitoli. `app/partitura.css` contiene l’ultima direzione artistica.
- `lib/data.ts` contiene i corsi, le lezioni e i docenti di fantasia. `components/JoinForm.tsx` convalida i dati di esempio senza inviarli.
- `components/Link.tsx` usa collegamenti HTML con il prefisso corretto per il contenitore del portfolio. Gli URL e i frammenti di pagina restano condivisibili.
- Per ricostruire dalla versione archiviata, ripristinare in `public` le cartelle `media`, `fonts`, `images`, `project-docs` e il file `ASSETS.md` copiandoli da `public/demos/kinetic/` del portfolio. Eseguire `npm ci`, `npm run typecheck`, `npm run lint` e `npm run build`. Per provare l’export eseguire `PORT=4212 npm start` e aprire <http://localhost:4212/demos/kinetic>.
