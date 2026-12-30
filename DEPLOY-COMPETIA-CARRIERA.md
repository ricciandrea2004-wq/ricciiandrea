# Cutover: Competia carriera su www.competia.work

Il sito pubblico Competia è di nuovo la **root** del repo (`ricciiandrea`), riposizionato su orientamento carriera / finanza / economia con personal branding di Andrea Ricci.

## Produzione Competia

1. Progetto Vercel `competia-work`
2. **Settings → General → Root Directory** → lascia **vuoto / `.`** (non `bari-open`)
3. Framework: Next.js
4. Build: `npm run build` · Install: `npm install`
5. Variabili già usate dal funnel email: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `RESEND_API_KEY`, `RESEND_FROM`
6. Deploy del branch di produzione dopo il merge della PR carriera

Verifica: `https://www.competia.work` mostra hero **Competia** (“Non sai da dove iniziare la carriera?”), non Vista Bari né il pitch B2B competitor.

## Vista Bari (disaccoppiata)

[`bari-open/`](bari-open/) resta nel repo ma **non** deve usare `www.competia.work`.

Opzione consigliata:

1. Crea (o riusa) un progetto Vercel dedicato, Root Directory = `bari-open`
2. Collega il sottodominio `bari.competia.work`

Vedi anche [`DEPLOY-VISTA-BARI.md`](DEPLOY-VISTA-BARI.md) per il percorso inverso (solo se serve di nuovo Bari sul dominio principale — sconsigliato mentre Competia carriera è il brand).

## Redirect legacy

In `next.config.mjs`:

- `/richiedi-accesso` → `/inizia`
- `/prodotto` e sotto-path → home / guide
