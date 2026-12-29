const TIMEOUT_MS = 8000;

async function request(options) {
  let response;
  try {
    response = await fetch('/candidates', { ...options, signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw new Error('No se pudo conectar con el servidor.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new Error(data?.error ?? `El servidor respondió con un error (${response.status}).`);
  }
  return data;
}

export const getCandidates = () => request();

export const createCandidate = (name) =>
  request({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
