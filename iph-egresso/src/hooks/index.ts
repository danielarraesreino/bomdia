'use client';

import { useState, useEffect, useRef } from 'react';
import type { SyncStatus } from '@/types';

// ─── Hook de Status de Sync ───────────────────────────────────────────────────
export function useSyncStatus(): SyncStatus {
  const [status, setStatus] = useState<SyncStatus>('offline');

  useEffect(() => {
    const checkOnline = () => setStatus(navigator.onLine ? 'online' : 'offline');
    checkOnline();
    window.addEventListener('online', checkOnline);
    window.addEventListener('offline', checkOnline);
    return () => {
      window.removeEventListener('online', checkOnline);
      window.removeEventListener('offline', checkOnline);
    };
  }, []);

  return status;
}

// ─── Hook de EMA Local ────────────────────────────────────────────────────────
export function useLocalDB() {
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    import('@/lib/db').then(({ getDB }) => {
      getDB().then(() => setPronto(true));
    });
  }, []);

  return { pronto };
}

// ─── Hook de Simulação BLE ────────────────────────────────────────────────────
export function useBLESimulado(ativo: boolean) {
  const [leituras, setLeituras] = useState<number[]>([]);
  const [pico, setPico] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!ativo) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      const base = 2 + Math.random() * 3;
      const spike = Math.random() > 0.9 ? base * 2.5 : base;
      const valor = Math.round(spike * 1000) / 1000;
      const ehPico = spike > 6;
      setPico(ehPico);
      setLeituras(prev => [...prev.slice(-59), valor]);
    }, 500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [ativo]);

  return { leituras, pico };
}

// ─── Hook de Auth Mock ────────────────────────────────────────────────────────
export function useAuth() {
  const EGRESSO_ID = 'egresso_001';
  const EGRESSO_NOME = 'João Silva';

  function logout() {
    // No MVP: apenas limpa sessão local
    if (typeof window !== 'undefined') {
      localStorage.removeItem('iph_session');
      window.location.href = '/';
    }
  }

  return {
    egressoId: EGRESSO_ID,
    nome: EGRESSO_NOME,
    papel: 'egresso' as const,
    logout,
  };
}
