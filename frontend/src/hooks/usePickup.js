import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export function usePickup(token, enabled) {
  const [pickups, setPickups] = useState([]);
  const [error, setError] = useState('');
  const refresh = useCallback(async () => {
    if (!enabled || !token) return;
    try { setPickups((await api.pickups(token)).requests); setError(''); } catch (err) { setError(err.message); }
  }, [token, enabled]);

  useEffect(() => { refresh(); }, [refresh]);
  return { pickups, setPickups, refresh, error };
}
