import { useState } from 'react';

export default function CandidateForm({ onAdd, disabled }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSaving(true);
    try {
      await onAdd(name.trim());
      setName('');
    } catch (err) {
      setError(err.message); // El texto se conserva para reintentar.
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Nombre del candidato</label>
      <div className="row">
        <input id="name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />
        <button disabled={disabled || isSaving || !name.trim()}>
          {isSaving ? 'Agregando…' : 'Agregar'}
        </button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
