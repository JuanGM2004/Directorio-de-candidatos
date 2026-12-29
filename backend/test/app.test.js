import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

let server;
let url;

beforeEach(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  url = `http://localhost:${server.address().port}/candidates`;
});

afterEach(() => server.close());

const post = (body) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

test('GET devuelve los candidatos iniciales', async () => {
  const data = await (await fetch(url)).json();
  assert.deepEqual(data, [{ id: 1, name: 'Ana' }, { id: 2, name: 'Luis' }]);
});

test('POST agrega un candidato', async () => {
  const response = await post({ name: '  Marta ' });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: 3, name: 'Marta' });
});

test('POST rechaza un nombre vacío', async () => {
  assert.equal((await post({ name: '   ' })).status, 400);
});
