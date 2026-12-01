import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export function useDevices(token, enabled) {
  const [devices, setDevices] = useState([]);
  const [error, setError] = useState('');
  const refresh = useCallback(async () => {
    if (!enabled || !token) return;
    try {
      const result = await api.devices(token);
      setDevices(result.devices);
      setError('');
    } catch (err) { setError(err.message); }
  }, [token, enabled]);

  useEffect(() => {
    refresh();
    if (!enabled) return undefined;
    const timer = window.setInterval(refresh, 10000);
    return () => window.clearInterval(timer);
  }, [refresh, enabled]);
  return { devices, error, refresh };
}
