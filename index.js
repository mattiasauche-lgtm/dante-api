// Dante API - file index.js
// Piccola API in Express che restituisce versi/citazioni di Dante.
// Commenti in italiano per facilitare la comprensione.

const express = require('express');
const cors = require('cors');

const app = express();
// porta: usa PORT dall'ambiente (necessario per hosting come Render) oppure 3000 in locale
const port = process.env.PORT || 3000;

// carico i versi dal file JSON
const verses = require('./verses.json');

// middleware
app.use(cors()); // abilita CORS in modo che la API sia richiamabile dal browser
app.use(express.json()); // supporto JSON nel body (non strettamente necessario qui)

// semplice middleware opzionale per controllare API key:
// se imposti la variabile d'ambiente API_KEY la middleware la richiederà nelle richieste
const API_KEY = process.env.API_KEY || '';
function requireApiKey(req, res, next) {
  if (!API_KEY) return next(); // se non è impostata, non richiedo la chiave (utile per sviluppo)
  const key = req.header('x-api-key') || req.query.api_key;
  if (key && key === API_KEY) return next();
  return res.status(401).json({ success: false, error: 'API key mancante o invalida' });
}
app.use(requireApiKey);

// Endpoint: /api/verso/random -> restituisce un verso casuale
app.get('/api/verso/random', (req, res) => {
  const v = verses[Math.floor(Math.random() * verses.length)];
  res.json({ success: true, verso: v });
});

// Endpoint: /api/verso/:id -> restituisce il verso con id numerico
app.get('/api/verso/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const v = verses.find(x => x.id === id);
  if (!v) return res.status(404).json({ success: false, error: 'Verso non trovato' });
  res.json({ success: true, verso: v });
});

// Endpoint: /api/verso -> ricerca per querystring (es: ?canto=Inferno&numero=1)
app.get('/api/verso', (req, res) => {
  const canto = req.query.canto;
  const numero = req.query.numero ? parseInt(req.query.numero) : null;
  let results = verses;
  if (canto) results = results.filter(v => v.canto.toLowerCase().includes(canto.toLowerCase()));
  if (numero) results = results.filter(v => v.riga === numero);
  if (results.length === 0) return res.status(404).json({ success: false, error: 'Nessun verso trovato' });
  res.json({ success: true, count: results.length, risultati: results.slice(0, 50) });
});

// Endpoint: /api/canti -> lista dei canti presenti (con conteggio)
app.get('/api/canti', (req, res) => {
  const map = {};
  verses.forEach(v => {
    if (!map[v.canto]) map[v.canto] = { canto: v.canto, titolo: v.titolo || '', count: 0 };
    map[v.canto].count++;
  });
  res.json({ success: true, canti: Object.values(map) });
});

// avvio server
app.listen(port, () => {
  console.log(`Dante API in ascolto sulla porta ${port}`);
});
