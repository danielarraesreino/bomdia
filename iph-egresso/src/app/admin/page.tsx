'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/ui/AppShell';

// Mock de egressos para o painel admin
const EGRESSOS_MOCK = [
  {
    id: 'egresso_001', nome: 'João Silva', ct: 'CT Esperança Viva',
    dias_abstinente: 87, humor_medio: 3.8, checkins_90d: 72,
    beck_score: 11, beck_nivel: 'Mínimo',
    ultimo_checkin: new Date(Date.now() - 1 * 86400000).toISOString(),
    alerta: false,
  },
  {
    id: 'egresso_002', nome: 'Maria Souza', ct: 'CT Luz do Caminho',
    dias_abstinente: 34, humor_medio: 2.4, checkins_90d: 28,
    beck_score: 24, beck_nivel: 'Moderado',
    ultimo_checkin: new Date(Date.now() - 5 * 86400000).toISOString(),
    alerta: true,
  },
  {
    id: 'egresso_003', nome: 'Carlos Mendes', ct: 'CT Nova Vida',
    dias_abstinente: 156, humor_medio: 4.2, checkins_90d: 85,
    beck_score: 8, beck_nivel: 'Mínimo',
    ultimo_checkin: new Date(Date.now() - 6 * 3600000).toISOString(),
    alerta: false,
  },
  {
    id: 'egresso_004', nome: 'Ana Ferreira', ct: 'CT Esperança Viva',
    dias_abstinente: 12, humor_medio: 2.1, checkins_90d: 10,
    beck_score: 31, beck_nivel: 'Grave',
    ultimo_checkin: new Date(Date.now() - 8 * 86400000).toISOString(),
    alerta: true,
  },
];

const ISSUES_MOCK = [
  {
    id: 'cci_001', egresso: 'João Silva',
    timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
    categoria: 'reivindicacao',
    texto: 'Solicito acesso ao curso de capacitação profissional.',
    status: 'em_analise',
  },
  {
    id: 'cci_003', egresso: 'Maria Souza',
    timestamp: new Date(Date.now() - 1 * 86400000).toISOString(),
    categoria: 'preocupacao',
    texto: 'Estou com dificuldades de encontrar emprego na minha área. Peço orientação.',
    status: 'novo',
  },
];

const KPI_GERAL = {
  total_egressos: 42,
  ativos: 38,
  engajamento_90d: '68%',
  readmissoes: 3,
  reinseridos: 19,
  alertas_criticos: 2,
  issues_pendentes: 2,
};

function formatarUltimoCheckin(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const horas = Math.floor(diff / 3600000);
  if (horas < 24) return `${horas}h atrás`;
  const dias = Math.floor(horas / 24);
  if (dias === 1) return '1 dia atrás';
  return `${dias} dias atrás`;
}

export default function AdminPage() {
  const [tab, setTab] = useState<'egressos' | 'issues'>('egressos');
  const [filtro, setFiltro] = useState<'todos' | 'alertas'>('todos');
  const [egressoSel, setEgressoSel] = useState<typeof EGRESSOS_MOCK[0] | null>(null);

  const listaFiltrada = filtro === 'alertas'
    ? EGRESSOS_MOCK.filter(e => e.alerta)
    : EGRESSOS_MOCK;

  return (
    <AppShell>
      <div className="section-header">
        <h1 className="section-title">🏛️ Painel do Coordenador</h1>
        <p className="section-subtitle">Visão geral de egressos — Gov Challenge SP</p>
      </div>

      {/* Navegação principal do Admin */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <button 
          className={`btn btn-sm ${tab === 'egressos' ? 'btn-primary' : 'btn-secondary'}`} 
          style={{flex: 1}} 
          onClick={() => setTab('egressos')}
        >
          👥 Egressos
        </button>
        <button 
          className={`btn btn-sm ${tab === 'issues' ? 'btn-primary' : 'btn-secondary'}`} 
          style={{flex: 1}} 
          onClick={() => setTab('issues')}
        >
          💬 Issues Pendentes ({KPI_GERAL.issues_pendentes})
        </button>
      </div>

      {tab === 'egressos' && (
        <>
          {/* KPIs gerais */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem', marginBottom: '1.25rem' }}>
            {[
              { label: 'Egressos', valor: KPI_GERAL.total_egressos, cor: 'var(--color-gold-400)' },
              { label: 'Engajamento', valor: KPI_GERAL.engajamento_90d, cor: 'var(--color-info)' },
              { label: 'Alertas', valor: KPI_GERAL.alertas_criticos, cor: 'var(--color-danger)' },
              { label: 'Reinseridos', valor: KPI_GERAL.reinseridos, cor: 'var(--color-success)' },
              { label: 'Readmissões', valor: KPI_GERAL.readmissoes, cor: 'var(--color-warning)' },
              { label: 'Ativos', valor: KPI_GERAL.ativos, cor: 'var(--color-slate-200)' },
            ].map((k, i) => (
              <div key={i} className="kpi-card" style={{ padding: '0.75rem' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: k.cor, lineHeight: 1 }}>{k.valor}</div>
                <div style={{ fontSize: '0.6rem', color: 'var(--color-slate-400)', marginTop: '0.2rem', fontWeight: '600', textTransform: 'uppercase' }}>{k.label}</div>
              </div>
            ))}
          </div>

          {/* Filtros */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            {(['todos', 'alertas'] as const).map(f => (
              <button
                key={f}
                id={`admin-filtro-${f}`}
                className={`btn btn-sm ${filtro === f ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFiltro(f)}
              >
                {f === 'todos' ? '👥 Todos' : `🚨 Alertas (${KPI_GERAL.alertas_criticos})`}
              </button>
            ))}
            <button className="btn btn-secondary btn-sm" id="admin-btn-exportar" style={{ marginLeft: 'auto' }}>
              📥 CSV
            </button>
          </div>

          {/* Lista de egressos */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
            {listaFiltrada.map(eg => (
              <div
                key={eg.id}
                className={`card ${eg.alerta ? 'card-danger' : ''}`}
                style={{ cursor: 'pointer' }}
                id={`admin-egresso-${eg.id}`}
                onClick={() => setEgressoSel(eg)}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  {/* Avatar */}
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
                    background: eg.alerta
                      ? 'linear-gradient(135deg, rgba(239,68,68,0.3), rgba(239,68,68,0.1))'
                      : 'linear-gradient(135deg, rgba(201,168,76,0.3), rgba(201,168,76,0.1))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1rem', fontWeight: '700',
                    color: eg.alerta ? 'var(--color-danger)' : 'var(--color-gold-400)',
                    border: `1px solid ${eg.alerta ? 'rgba(239,68,68,0.3)' : 'rgba(201,168,76,0.3)'}`,
                  }}>
                    {eg.nome.split(' ').map(n => n[0]).join('').slice(0,2)}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>{eg.nome}</span>
                      {eg.alerta && <span className="badge badge-danger">⚠️ Alerta</span>}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-slate-400)', marginBottom: '0.5rem' }}>{eg.ct}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.25rem' }}>
                      {[
                        { label: 'Dias', valor: eg.dias_abstinente, cor: 'var(--color-gold-400)' },
                        { label: 'Humor', valor: `${eg.humor_medio}/5`, cor: eg.humor_medio >= 3 ? 'var(--color-success)' : 'var(--color-warning)' },
                        { label: 'Beck', valor: eg.beck_score, cor: eg.beck_score > 28 ? 'var(--color-danger)' : eg.beck_score > 19 ? 'var(--color-warning)' : 'var(--color-success)' },
                      ].map((m, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '0.35rem', background: 'rgba(255,255,255,0.04)', borderRadius: '6px' }}>
                          <div style={{ fontWeight: '700', fontSize: '0.85rem', color: m.cor }}>{m.valor}</div>
                          <div style={{ fontSize: '0.55rem', color: 'var(--color-slate-400)', textTransform: 'uppercase' }}>{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: 'var(--color-slate-400)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>✅ {eg.checkins_90d} check-ins (90d)</span>
                  <span>Último: {formatarUltimoCheckin(eg.ultimo_checkin)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Modal de detalhe do egresso */}
          {egressoSel && (
            <div
              style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-end' }}
              onClick={() => setEgressoSel(null)}
            >
              <div
                style={{ width: '100%', maxWidth: '480px', margin: '0 auto', background: 'var(--color-navy-800)', borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0', padding: '1.5rem', border: '1px solid var(--glass-border)' }}
                onClick={e => e.stopPropagation()}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>{egressoSel.nome}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)' }}>{egressoSel.ct}</div>
                  </div>
                  <button className="btn btn-secondary btn-sm" id="admin-modal-fechar" onClick={() => setEgressoSel(null)}>✕</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  {[
                    { label: 'Dias abstinente', valor: egressoSel.dias_abstinente, cor: 'var(--color-gold-400)' },
                    { label: 'Humor médio 7d', valor: `${egressoSel.humor_medio}/5`, cor: 'var(--color-info)' },
                    { label: 'Check-ins (90d)', valor: egressoSel.checkins_90d, cor: 'var(--color-success)' },
                    { label: `Beck: ${egressoSel.beck_nivel}`, valor: egressoSel.beck_score, cor: egressoSel.beck_score > 28 ? 'var(--color-danger)' : egressoSel.beck_score > 19 ? 'var(--color-warning)' : 'var(--color-success)' },
                  ].map((m, i) => (
                    <div key={i} className="kpi-card">
                      <div className="kpi-value" style={{ color: m.cor, fontSize: '1.6rem' }}>{m.valor}</div>
                      <div className="kpi-label">{m.label}</div>
                    </div>
                  ))}
                </div>

                {egressoSel.alerta && (
                  <div className="alert-box danger" style={{ marginBottom: '1rem' }}>
                    <span className="alert-icon">🚨</span>
                    <div className="alert-content">
                      <div className="alert-title">Ação clínica necessária</div>
                      <div className="alert-desc">Score Beck {egressoSel.beck_nivel === 'Grave' ? 'grave' : 'moderado'} detectado. Contato recomendado nas próximas 24h.</div>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-secondary btn-sm" id="admin-btn-historico" style={{ flex: 1 }}>📊 Histórico</button>
                  <button className="btn btn-primary btn-sm" id="admin-btn-contatar" style={{ flex: 1 }}>📞 Contatar</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {tab === 'issues' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
          {ISSUES_MOCK.map((issue) => (
            <div key={issue.id} className="card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--color-slate-100)' }}>
                  {issue.egresso}
                </span>
                <span className={`badge ${issue.status === 'novo' ? 'badge-info' : 'badge-warning'}`}>
                  {issue.status === 'novo' ? 'Novo' : 'Em Análise'}
                </span>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--color-slate-400)', marginBottom: '0.5rem' }}>
                Categoria: <strong style={{ textTransform: 'capitalize' }}>{issue.categoria}</strong> • Enviado em {new Date(issue.timestamp).toLocaleDateString('pt-BR')}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-slate-200)', marginBottom: '0.75rem', whiteSpace: 'pre-wrap' }}>
                {issue.texto}
              </p>
              <button className="btn btn-sm btn-secondary w-full" style={{ width: '100%' }}>
                ↪️ Responder Issue
              </button>
            </div>
          ))}
          {ISSUES_MOCK.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--color-slate-400)', padding: '2rem' }}>
              Nenhuma issue pendente no momento.
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}

