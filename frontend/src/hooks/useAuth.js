import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function useAuth() {
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem('setorminyak-session')) || null; } catch { return null; }
  });
  const [checkingSession, setCheckingSession] = useState(() => {
    try { return Boolean(JSON.parse(localStorage.getItem('setorminyak-session'))); } catch { return false; }
  });

  useEffect(() => {
    let active = true;
    if (!session) {
      setCheckingSession(false);
      return () => { active = false; };
    }
    api.me(session.token)
      .then(({ user }) => {
        if (!active) return;
        const refreshed = { ...session, user };
        localStorage.setItem('setorminyak-session', JSON.stringify(refreshed));
        setSession(refreshed);
      })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem('setorminyak-session');
        setSession(null);
      })
      .finally(() => { if (active) setCheckingSession(false); });
    return () => { active = false; };
  }, []);

  async function signIn(email, password) {
    const result = await api.login({ email, password });
    localStorage.setItem('setorminyak-session', JSON.stringify(result));
    setSession(result);
    return result;
  }

  async function signUp(details) {
    const result = await api.register(details);
    localStorage.setItem('setorminyak-session', JSON.stringify(result));
    setSession(result);
    return result;
  }

  function signOut() {
    localStorage.removeItem('setorminyak-session');
    setSession(null);
  }

  return { session, signIn, signUp, signOut, setSession, checkingSession };
}
