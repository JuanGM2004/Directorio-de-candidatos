import { useCallback, useEffect, useState } from 'react';
import { createCandidate, getCandidates } from './api.js';

export function useCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const refresh = useCallback(async () => {
    setLoadError('');
    try {
      setCandidates(await getCandidates());
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addCandidate = async (name) => {
    const candidate = await createCandidate(name);
    setCandidates((previous) => [...previous, candidate]);
  };

  return { candidates, isLoading, loadError, refresh, addCandidate };
}
