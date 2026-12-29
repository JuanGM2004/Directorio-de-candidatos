import express from 'express';
import { fileURLToPath } from 'node:url';

const MAX_NAME_LENGTH = 30;
const frontendDist = fileURLToPath(new URL('../../frontend/dist', import.meta.url));

// Cada instancia tiene su propio array: los tests no comparten estado.
export function createApp() {
  const candidates = [
    { id: 1, name: 'Ana' },
    { id: 2, name: 'Luis' },
  ];
  let nextId = 3;

  const app = express();
  app.use(express.json());

  app.get('/candidates', (req, res) => {
    res.json(candidates);
  });

  app.post('/candidates', (req, res) => {
    const { name } = req.body ?? {};
    const cleanName = typeof name === 'string' ? name.trim() : '';

    if (!cleanName || cleanName.length > MAX_NAME_LENGTH) {
      return res
        .status(400)
        .json({ error: `El nombre es obligatorio (máximo ${MAX_NAME_LENGTH} caracteres).` });
    }

    const candidate = { id: nextId++, name: cleanName };
    candidates.push(candidate);
    res.status(201).json(candidate);
  });

  // En producción, Express sirve también el frontend compilado.
  app.use(express.static(frontendDist));

  app.use((err, req, res, next) => {
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Error interno.' : 'Solicitud no válida.' });
  });

  return app;
}
