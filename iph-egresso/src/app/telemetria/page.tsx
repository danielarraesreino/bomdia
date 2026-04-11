'use client';

import { useState, useEffect, useRef } from 'react';
import AppShell from '@/components/ui/AppShell';
import { useBLESimulado } from '@/hooks';
import { salvarLeituraBLE, EGRESSO_MOCK } from '@/lib/db';

export default function TelemetriaPage() {
  const [monitorando, setMonitorando] = useState(false);
  const [registros, setRegistros] = useState(0);
  const { leituras, pico } = useBLESimulado(monitorando);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Salvar leituras periodicamente
  useEffect(() => {
    if (!monitorando || leituras.length === 0) return;
    const ultimo = leituras[leituras.length - 1];
    setRegistros(r => r + 1);
    salvarLeituraBLE({
      tipo: 'leitura_ble',
      egresso_id: EGRESSO_MOCK._id,
      timestamp: new Date().toISOString(),
      eda_micros: ultimo,
      pico_detectado: pico,
      raw_values: leituras.slice(-10),
    }).catch(() => {}); // silencioso no MVP
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leituras.length]);

  // Desenhar gráfico no canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || leituras.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const max = Math.max(...leituras, 8);
    const min = 0;

    ctx.clearRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = (i / 4) * H;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Linha EDA
    const gradient = ctx.createLinearGradient(0, 0, 0, H);
    gradient.addColorStop(0, pico ? 'rgba(239,68,68,0.9)' : 'rgba(201,168,76,0.9)');
    gradient.addColorStop(1, pico ? 'rgba(239,68,68,0.2)' : 'rgba(201,168,76,0.2)');

    ctx.beginPath();
    ctx.strokeStyle = pico ? '#ef4444' : '#c9a84c';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';

    leituras.forEach((v, i) => {
      const x = (i / (leituras.length - 1)) * W;
      const y = H - ((v - min) / (max - min)) * H;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Área fill
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fillStyle = pico ? 'rgba(239,68,68,0.08)' : 'rgba(201,168,76,0.06)';
    ctx.fill();
  }, [leituras, pico]);

  const ultimaLeitura = leituras[leituras.length - 1] ?? 0;

  return (
    <AppShell>
      <div className="section-header">
        <h1 className="section-title">📡 Telemetria EDA</h1>
        <p className="section-subtitle">Monitoramento de condutância eletrodérmica (simulado)</p>
      </div>

      {/* Status do sensor */}
      <div className="eda-status">
        <div className={`eda-indicator ${monitorando ? (pico ? 'pico' : 'connected') : ''}`}>
          {monitorando ? '📡' : '🔌'}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: '700', marginBottom: '0.2rem' }}>
            {monitorando ? (pico ? '⚠️ Pico de estresse detectado!' : '✅ Monitorando...') : 'Sensor desconectado'}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)' }}>
            {monitorando
              ? `EDA: ${ultimaLeitura.toFixed(3)} µS • ${registros} leituras salvas`
              : 'Pressione iniciar para monitoramento simulado'}
          </div>
        </div>
        {monitorando && <span className={`badge ${pico ? 'badge-danger' : 'badge-success'}`}>{pico ? 'PICO' : 'NORMAL'}</span>}
      </div>

      {pico && (
        <div className="alert-box danger fade-in" style={{ marginBottom: '1.25rem', padding: '1.5rem', borderLeft: '4px solid #ef4444' }}>
          <div className="alert-content" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div className="alert-title" style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Gatilho Emocional Identificado</div>
              <div className="alert-desc">Detectamos um pico intenso de estresse. Você quer registrar o que está sentindo no seu Diário ou na Comunidade?</div>
            </div>
            <div>
              <a href="/cci" className="btn btn-primary btn-sm" style={{ background: '#ef4444', color: '#fff', border: 'none' }}>
                ✏️ Registrar Sentimento no CC&I
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Gráfico */}
      <div className="card" style={{ marginBottom: '1rem', padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-slate-400)' }}>
            Condutância Eletrodérmica (µS) — tempo real
          </span>
          <span style={{ fontSize: '0.75rem', color: pico ? 'var(--color-danger)' : 'var(--color-gold-400)', fontWeight: '700' }}>
            {ultimaLeitura.toFixed(3)} µS
          </span>
        </div>
        <canvas
          ref={canvasRef}
          width={440}
          height={140}
          style={{
            width: '100%',
            height: '140px',
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(0,0,0,0.2)',
          }}
        />
        {!monitorando && (
          <div style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-slate-400)' }}>
            Inicie o monitoramento para ver dados em tempo real
          </div>
        )}
      </div>

      {/* Controles */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <button
          className={`btn btn-full ${monitorando ? 'btn-danger' : 'btn-primary'}`}
          id="eda-btn-toggle"
          onClick={() => setMonitorando(m => !m)}
        >
          {monitorando ? '⏹ Parar monitoramento' : '▶️ Iniciar monitoramento'}
        </button>
      </div>

      {/* Legenda */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ fontWeight: '600', fontSize: '0.85rem', marginBottom: '0.75rem' }}>ℹ️ Sobre a telemetria EDA</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[
            { cor: 'var(--color-success)', label: 'Normal (0–5 µS)', desc: 'Resposta fisiológica esperada' },
            { cor: 'var(--color-warning)', label: 'Elevado (5–8 µS)', desc: 'Leve ativação autonômica' },
            { cor: 'var(--color-danger)', label: 'Pico (> 8 µS)', desc: 'Estresse intenso — alertas ativados' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: item.cor, flexShrink: 0 }} />
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: '600', color: item.cor }}>{item.label}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)', marginLeft: '0.5rem' }}>{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="alert-box info">
        <span className="alert-icon">🔬</span>
        <div className="alert-content">
          <div className="alert-title">Modo demonstração</div>
          <div className="alert-desc">Os dados são simulados para o MVP. No produto final, a integração será via Web Bluetooth com sensores EDA certificados (ex: Shimmer3 GSR+).</div>
        </div>
      </div>
    </AppShell>
  );
}
