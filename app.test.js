// Enhetstester för Biljettkollen. De körs med kommandot: npm test

const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./app');

let server;
let adress;

test.before(async () => {
  server = app.listen(0);
  await new Promise((klar) => server.once('listening', klar));
  adress = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => server.close());

test('tjänsten svarar på /health', async () => {
  const svar = await fetch(`${adress}/health`);
  assert.equal(svar.status, 200);
  assert.deepEqual(await svar.json(), { status: 'ok' });
});

test('två biljetter kostar 700 kronor', async () => {
  const svar = await fetch(`${adress}/api/pris?antal=2`);
  assert.equal(svar.status, 200);
  assert.equal((await svar.json()).summa, 700);
});

test('en bokning sparas och får en summa', async () => {
  const svar = await fetch(`${adress}/api/bokningar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ namn: 'Sara', antal: 3 }),
  });
  assert.equal(svar.status, 201);
  assert.equal((await svar.json()).bokning.summa, 1050);
});

test('en bokning utan namn avvisas', async () => {
  const svar = await fetch(`${adress}/api/bokningar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ antal: 3 }),
  });
  assert.equal(svar.status, 400);
});
