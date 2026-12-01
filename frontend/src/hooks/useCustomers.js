import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export function useCustomers(token, enabled) {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState('');
  const refresh = useCallback(async () => {
    if (!enabled || !token) return;
    try {
      setCustomers((await api.customers(token)).customers);
      setError('');
    } catch (err) { setError(err.message); }
  }, [token, enabled]);

  useEffect(() => { refresh(); }, [refresh]);
  return { customers, error, refresh };
}
