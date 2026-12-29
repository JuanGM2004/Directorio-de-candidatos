import CandidateForm from './CandidateForm.jsx';
import { useCandidates } from './useCandidates.js';

export default function App() {
  const { candidates, isLoading, loadError, refresh, addCandidate } = useCandidates();

  return (
    <main>
      <header>
        <h1>Directorio de candidatos</h1>
        {!isLoading && <p>{candidates.length} en la lista</p>}
      </header>

      <CandidateForm onAdd={addCandidate} disabled={isLoading} />

      {loadError && (
        <div className="error" role="alert">
          <span>{loadError}</span>
          <button type="button" onClick={refresh}>Reintentar</button>
        </div>
      )}

      {isLoading ? (
        <p>Cargando candidatos…</p>
      ) : (
        <ul>
          {candidates.map(({ id, name }) => (
            <li key={id}>{name}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
