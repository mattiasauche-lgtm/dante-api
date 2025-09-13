# Dante API - Progetto di esempio

Piccola API in Node.js (Express) che restituisce alcuni versi di Dante.
Utile come progetto di prova da pubblicare su RapidAPI.

## File principali
- index.js -> server Express con gli endpoint
- verses.json -> dataset di esempio
- package.json -> dipendenze e script

## Requisiti
- Node.js (>= 14)
- npm

## Esecuzione in locale
1. Estrarre i file e aprire una shell nella cartella del progetto.
2. Eseguire:
   ```
   npm install
   npm start
   ```
3. L'API sarà disponibile su http://localhost:3000 (se non è impostata la variabile PORT)

## Endpoint utili (esempi)
- `GET /api/verso/random` -> verso casuale
- `GET /api/verso/:id` -> verso per id numerico
- `GET /api/verso?canto=Inferno` -> ricerca per canto
- `GET /api/canti` -> lista dei canti presenti

## Esempi con curl
```
curl http://localhost:3000/api/verso/random
curl http://localhost:3000/api/verso/1
curl "http://localhost:3000/api/verso?canto=Inferno"
```

## Deployment (consigliato)
- Crea un repository Git (GitHub, GitLab).
- Collega il repo a Render, Railway o Vercel.
- Imposta il comando di start: `npm start`.
- Assicurati che il server usi `process.env.PORT` (il codice già lo fa).

## Pubblicare su RapidAPI
1. Crea un account provider su https://rapidapi.com/provider
2. Aggiungi una nuova API e imposta come base URL l'URL pubblico ottenuto dopo il deploy (es: https://dante-api.onrender.com)
3. Inserisci la documentazione degli endpoint e testa le chiamate dal portale.
4. Scegli piani di prezzo (free/freemium/paid).

## Note
- RapidAPI NON ospita il tuo codice: funge da marketplace/proxy. Devi avere la tua API pubblica su internet.
- Per produzione aggiungi logging, rate-limiting, e protezione (API key, cors selettivo, ecc).
