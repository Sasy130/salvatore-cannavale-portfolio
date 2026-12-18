# VÉRA — Dimore italiane

La versione servita da [salvatorecannavale.it/demos/vera](https://www.salvatorecannavale.it/demos/vera) deriva dal progetto Sites `vera-luxury-residenze` al commit `e8c8429a00f7ea53c72cc97cd610b7a5b18a89df`. Questa edizione del portfolio viene mantenuta separatamente. La pubblicazione qui lascia invariati accesso e contenuti del Site di partenza.

## Ricostruzione dalla radice del portfolio

```sh
WORK=$(mktemp -d)
tar xzf demo-sources/vera/source.tar.gz -C "$WORK"
mkdir -p "$WORK/public"
cp -R public/demos/vera/images public/demos/vera/fonts "$WORK/public/"
(cd "$WORK" && npm ci && npm run typecheck && npm run build && npm test)
cp -R "$WORK/out/." public/demos/vera/
```

Per lavorare in locale, eseguire `npm run dev` nella directory estratta e aprire `http://localhost:3000/demos/vera/?intro=1`. I collegamenti interni all'export usano il prefisso una sola volta e rispettano le riscritture del portfolio. Controllare anche il percorso dalla copertina alla scheda di Villa Orizzonte, i preferiti, la mappa, il ritorno alla collezione e la ricerca su mobile.

Le otto schede sono dimostrative. La vista iniziale di Villa Orizzonte è generata con IA. Fonti e crediti in `public/demos/vera/images/credits.json`. Le mappe usano OpenStreetMap. I moduli simulano l’invio senza trasmettere dati.
