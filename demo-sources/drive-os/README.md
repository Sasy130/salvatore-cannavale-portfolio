# DRIVE OS · Demo pubblica

L’anteprima è nella home, in /#gestionali. Il collegamento /gestionali/drive-os apre la copia statica di public/demos/drive-os/index.html. Gli indirizzi con #calendar e #fleet aprono direttamente le due viste.

Estrarre source.tar.gz in una cartella separata e usare Node 24, npm ci, poi npm run build:demo. Copiare il contenuto di dist-demo in public/demos/drive-os. Usare esclusivamente questa modalità di compilazione per il portfolio. La versione privata e il suo archivio restano separati. La demo conserva dati fittizi, foto e firme nella scheda corrente, si azzera alla ricarica e non usa API o service worker. Il modello 3D è una sagoma indicativa caricata su richiesta. I crediti delle immagini sono in cars/crediti.txt e car3d/crediti.txt.
