// Biljettkollen: en liten tjänst som säljer biljetter till en föreställning.
// Övningsprojekt för lektion 8. Bokningarna ligger i minnet och försvinner när tjänsten startas om.

const express = require('express');
const _ = require('lodash');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

const BILJETTPRIS = 350;
const bokningar = [];

// Används för att kontrollera att tjänsten lever.
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Räknar ut vad ett antal biljetter kostar.
app.get('/api/pris', (req, res) => {
  const antal = Number(req.query.antal);
  if (!Number.isInteger(antal) || antal < 1 || antal > 20) {
    return res.status(400).json({ fel: 'antal måste vara ett heltal mellan 1 och 20' });
  }
  res.json({ antal, summa: BILJETTPRIS * antal });
});

app.get('/api/bokningar', (req, res) => res.json({ bokningar }));

app.post('/api/bokningar', (req, res) => {
  const { namn, antal } = _.pick(req.body, ['namn', 'antal']);
  const namnOk = typeof namn === 'string' && namn.trim().length > 0 && namn.length <= 60;
  const antalOk = Number.isInteger(antal) && antal >= 1 && antal <= 20;
  if (!namnOk || !antalOk) {
    return res.status(400).json({ fel: 'namn måste vara text och antal ett heltal mellan 1 och 20' });
  }
  const bokning = { id: bokningar.length + 1, namn: namn.trim(), antal, summa: BILJETTPRIS * antal };
  bokningar.push(bokning);
  res.status(201).json({ bokning });
});

module.exports = app;
