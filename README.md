# NutraIntel — landing narrativa

Landing React + Vite in italiano. Le animazioni GSAP accompagnano il percorso dalla sfida iniziale all'ecosistema NutraIntel, ai casi d'uso, al video e al modulo early adopter.

## Avvio locale

```bash
npm ci
npm run dev
```

`npm run dev` compila il sito e lo rende disponibile su `http://127.0.0.1:5173/`, aggiornando la build quando cambiano i file.

## Verifica di produzione

```bash
npm run build
npm run preview
```

La build viene generata in `dist/`. In produzione il foglio di stile viene incorporato nell'HTML per evitare una richiesta bloccante aggiuntiva sui dispositivi mobili.

## Struttura principale

- `src/App.jsx`: inizializzazione dello scroll e ordine delle sezioni.
- `src/components/`: sezioni e componenti attivi della landing.
- `src/lib/`: gestione di swipe, snap e pausa di attenzione del video.
- `src/i18n.jsx`: testi italiani mostrati nella pagina.
- `src/styles.optimized.css`: stile responsive e stati delle animazioni.
- `public/images/cutouts/`: immagini delle persone usate nelle sezioni narrative.
- `public/video/`: video locale di presentazione.
- `public-site/images/`: logo, immagini dell'ecosistema, casi d'uso e copertina video.
- `scripts/`: configurazione condivisa per sviluppo, build e anteprima.

## Integrazioni

- Il video usa il file locale indicato in `src/config.js`; può essere sostituito tramite `VITE_VIDEO_URL`.
- Il modulo GoHighLevel è integrato in `src/components/Prelaunch.jsx`. Su mobile viene caricato in prossimità della sezione per ridurre il lavoro iniziale.
- Lo script Iubenda è configurato direttamente all'inizio dell'`head` in `index.html`, così il banner e l'eventuale blocco preventivo sono attivi prima dei servizi esterni.

## Contenuti

La landing pubblica esclusivamente la versione italiana. I testi si aggiornano in `src/i18n.jsx`; immagini e video mantengono URL pubblici stabili dalle cartelle indicate sopra.
