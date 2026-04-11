'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/ui/AppShell';
import { EGRESSO_MOCK } from '@/lib/db';
import type { KPIDashboard, EMAHistoricoItem } from '@/types';

// Mock de dados para o dashboard
const MOCK_KPI: KPIDashboard = {
  dias_abstinente: 87,
  media_humor_7d: 3.8,
  checkins_realizados: 72,
  proxima_escala: 'Beck (BDI-II) — daqui 3 dias',
  alertas: [
    {
      tipo: 'escala',
      mensagem: 'Beck (BDI-II) disponível em breve',
      nivel: 'atencao',
      timestamp: new Date().toISOString(),
    },
  ],
};

// Array estático e determinístico para evitar Hydration Error (SSR vs Client mismatch)
const MOCK_HISTORICO_STATIC: EMAHistoricoItem[] = [
  { data: 'dom.', humor: 2, craving: 4 },
  { data: 'seg.', humor: 3, craving: 1 },
  { data: 'ter.', humor: 4, craving: 2 },
  { data: 'qua.', humor: 4, craving: 0 },
  { data: 'qui.', humor: 3, craving: 3 },
  { data: 'sex.', humor: 5, craving: 1 },
  { data: 'sáb.', humor: 5, craving: 0 },
];

const HUMOR_EMOJIS = ['', '😔', '😕', '😐', '🙂', '😄'];

function SparklineHumor({ dados }: { dados: EMAHistoricoItem[] }) {
  const max = 5;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '48px', marginTop: '0.75rem' }}>
      {dados.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div
            style={{
              width: '100%',
              height: `${(d.humor / max) * 40}px`,
              background: `rgba(201,168,76,${0.3 + (d.humor / max) * 0.7})`,
              borderRadius: '3px 3px 0 0',
              transition: 'height 0.5s ease',
            }}
          />
          <span style={{ fontSize: '0.55rem', color: 'var(--color-slate-400)' }}>{d.data}</span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const [kpi] = useState<KPIDashboard>(MOCK_KPI);
  const [historico] = useState<EMAHistoricoItem[]>(MOCK_HISTORICO_STATIC);
  const [horaAtual, setHoraAtual] = useState('');

  useEffect(() => {
    const atualizar = () => {
      const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      setHoraAtual(hora);
    };
    atualizar();
    const interval = setInterval(atualizar, 60000);
    return () => clearInterval(interval);
  }, []);

  const diasDesdeAlta = Math.floor(
    (Date.now() - new Date(EGRESSO_MOCK.alta_date).getTime()) / 86400000
  );
  const progressoPrograma = Math.min(100, Math.round((diasDesdeAlta / 365) * 100));

  return (
    <AppShell>
      {/* Saudação */}
      <div style={{ marginBottom: '1.25rem' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginBottom: '0.2rem' }}>
          {horaAtual} • Bom dia!
        </p>
        <h1 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--color-slate-100)' }}>
          Olá, {EGRESSO_MOCK.nome.split(' ')[0]} 👋
        </h1>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginTop: '0.1rem' }}>
          {EGRESSO_MOCK.ct_nome}
        </p>
      </div>

      {/* Destaque — Dias Abstinente */}
      <div className="card card-gold" style={{ textAlign: 'center', marginBottom: '1rem', padding: '1.5rem' }}>
        <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--color-gold-400)', lineHeight: 1 }}>
          {kpi.dias_abstinente}
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginTop: '0.3rem', fontWeight: '600', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
          Dias em abstinência 🏆
        </div>
        {/* barra de progresso */}
        <div style={{ marginTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--color-slate-400)', marginBottom: '0.3rem' }}>
            <span>Progresso do programa</span>
            <span>{progressoPrograma}%</span>
          </div>
          <div className="score-bar-wrap">
            <div
              className="score-bar"
              style={{
                width: `${progressoPrograma}%`,
                background: 'linear-gradient(90deg, var(--color-gold-600), var(--color-gold-400))',
              }}
            />
          </div>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-slate-400)' }}>
            Alta em {new Date(EGRESSO_MOCK.alta_date).toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-value">{HUMOR_EMOJIS[Math.round(kpi.media_humor_7d)]}</div>
          <div className="kpi-label">Humor médio 7 dias</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--color-slate-400)', marginTop: '0.25rem' }}>{kpi.media_humor_7d.toFixed(1)}/5</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-value">{kpi.checkins_realizados}</div>
          <div className="kpi-label">Check-ins realizados</div>
        </div>
      </div>

      {/* Humor dos últimos 7 dias */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="section-header">
          <div className="section-title">📊 Humor — últimos 7 dias</div>
        </div>
        <SparklineHumor dados={historico} />
      </div>

      {/* Próxima escala */}
      <div className="alert-box info" style={{ marginBottom: '1rem' }}>
        <span className="alert-icon">📋</span>
        <div className="alert-content">
          <div className="alert-title">Próxima avaliação clínica</div>
          <div className="alert-desc">{kpi.proxima_escala}</div>
        </div>
      </div>

      {/* Alertas */}
      {kpi.alertas.length > 0 && kpi.alertas.map((alerta, i) => (
        <div key={i} className={`alert-box ${alerta.nivel === 'critico' ? 'danger' : 'warning'}`}>
          <span className="alert-icon">{alerta.nivel === 'critico' ? '🚨' : '⚠️'}</span>
          <div className="alert-content">
            <div className="alert-title">{alerta.mensagem}</div>
          </div>
        </div>
      ))}

      {/* Atalhos rápidos */}
      <div style={{ marginTop: '1rem' }}>
        <div className="section-header">
          <div className="section-title">Atalhos rápidos</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <a href="/checkin" className="btn btn-primary btn-sm" id="dash-btn-checkin">
            ✅ Fazer check-in
          </a>
          <a href="/cci" className="btn btn-primary btn-sm" id="dash-btn-cci" style={{ background: 'rgba(201,168,76,0.2)', borderColor: 'var(--color-gold-500)', color: 'var(--color-gold-400)' }}>
            🌐 Comunidade
          </a>
          <a href="/instrumentos" className="btn btn-secondary btn-sm" id="dash-btn-escalas">
            📋 Ver escalas
          </a>
          <a href="/telemetria" className="btn btn-secondary btn-sm" id="dash-btn-telemetria">
            📡 Telemetria EDA
          </a>
          <a href="/dashboard-coletivo" className="btn btn-secondary btn-sm" id="dash-btn-coletivo" style={{ gridColumn: 'span 2' }}>
            📊 Panorama Coletivo
          </a>
        </div>
      </div>
    </AppShell>
  );
}
