import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export function useDashboard(token, enabled) {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const refresh = useCallback(async () => {
    if (!enabled || !token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try { setDashboard(await api.dashboard(token)); setError(''); } catch (err) { setError(err.message); } finally { setLoading(false); }
  }, [token, enabled]);

  useEffect(() => { refresh(); }, [refresh]);
  return {
    dashboard,
    setDashboard,
    refresh,
    error,
    loading: loading || Boolean(enabled && token && !dashboard && !error),
  };
}
