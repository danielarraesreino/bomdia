'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/ui/AppShell';
import { salvarItemCCI, listarItensCCI, EGRESSO_MOCK } from '@/lib/db';
import type { ItemCCI } from '@/types';

const CATEGORIAS = [
  { valor: 'reivindicacao', label: 'Reivindicação', icon: '✊', desc: 'Direitos e melhorias' },
  { valor: 'preocupacao',   label: 'Preocupação',   icon: '💡', desc: 'Algo que me preocupa' },
  { valor: 'questao',       label: 'Questão',        icon: '❓', desc: 'Dúvida ou pergunta'  },
] as const;

const STATUS_BADGE: Record<ItemCCI['status'], { label: string; classe: string }> = {
  novo:       { label: 'Novo',       classe: 'badge-info'    },
  em_analise: { label: 'Em análise', classe: 'badge-gold'    },
  respondido: { label: 'Respondido', classe: 'badge-success' },
};

// Dados mock para demonstração
const ITENS_MOCK: ItemCCI[] = [
  {
    _id: 'cci_001', tipo: 'item_cci', egresso_id: EGRESSO_MOCK._id,
    timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
    categoria: 'reivindicacao',
    texto: 'Solicito acesso ao curso de capacitação profissional mencionado no programa de reinserção.',
    status: 'em_analise',
  },
  {
    _id: 'cci_002', tipo: 'item_cci', egresso_id: EGRESSO_MOCK._id,
    timestamp: new Date(Date.now() - 7 * 86400000).toISOString(),
    categoria: 'questao',
    texto: 'Quando ocorre a próxima avaliação presencial com o psicólogo?',
    status: 'respondido',
    resposta: 'Sua próxima avaliação está agendada para 15/05. Você receberá um lembrete.',
    respondido_em: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    _id: 'cci_003', tipo: 'item_cci', egresso_id: EGRESSO_MOCK._id,
    timestamp: new Date(Date.now() - 1 * 86400000).toISOString(),
    categoria: 'preocupacao',
    texto: 'Estou com dificuldades de encontrar emprego na minha área. Peço orientação.',
    status: 'novo',
  },
];

export default function CCIPage() {
  const [itens, setItens] = useState<ItemCCI[]>(ITENS_MOCK);
  const [mostrando, setMostrando] = useState<'lista' | 'form'>('lista');
  const [categoria, setCategoria] = useState<'reivindicacao' | 'preocupacao' | 'questao'>('questao');
  const [texto, setTexto] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  useEffect(() => {
    listarItensCCI(EGRESSO_MOCK._id)
      .then(docs => { if (docs.length > 0) setItens(docs); })
      .catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    setSalvando(true);
    try {
      const novo = await salvarItemCCI({
        tipo: 'item_cci',
        egresso_id: EGRESSO_MOCK._id,
        timestamp: new Date().toISOString(),
        categoria,
        texto: texto.trim(),
        status: 'novo',
      });
      setItens(prev => [novo, ...prev]);
      setTexto('');
      setSucesso(true);
      setTimeout(() => { setSucesso(false); setMostrando('lista'); }, 2000);
    } catch { /* silencioso */ }
    finally { setSalvando(false); }
  }

  function formatarData(iso: string) {
    return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  return (
    <AppShell>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <h1 className="section-title">💬 CC&I</h1>
          <p className="section-subtitle">Canal de Comunicação &amp; Incidências</p>
        </div>
        {mostrando === 'lista' && (
          <button
            className="btn btn-primary btn-sm"
            id="cci-btn-novo"
            onClick={() => setMostrando('form')}
          >
            + Novo
          </button>
        )}
      </div>

      {mostrando === 'form' ? (
        <div>
          {sucesso ? (
            <div className="card card-success" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✅</div>
              <div style={{ fontWeight: '700', marginBottom: '0.25rem' }}>Enviado com sucesso!</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)' }}>Sua mensagem foi registrada e será analisada.</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Tipo de comunicação</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {CATEGORIAS.map(cat => (
                    <button
                      key={cat.valor}
                      type="button"
                      id={`cci-cat-${cat.valor}`}
                      onClick={() => setCategoria(cat.valor)}
                      className="btn btn-secondary btn-sm"
                      style={{
                        justifyContent: 'flex-start', gap: '0.75rem', height: 'auto', padding: '0.85rem',
                        ...(categoria === cat.valor ? {
                          borderColor: 'var(--color-gold-500)',
                          background: 'rgba(201,168,76,0.12)',
                          color: 'var(--color-gold-400)',
                        } : {}),
                      }}
                    >
                      <span style={{ fontSize: '1.2rem' }}>{cat.icon}</span>
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ fontWeight: '700', fontSize: '0.85rem' }}>{cat.label}</div>
                        <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>{cat.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="cci-textarea">Descreva sua {categoria}</label>
                <textarea
                  id="cci-textarea"
                  className="input"
                  rows={5}
                  placeholder={`Escreva sua ${categoria} aqui com o máximo de detalhes possível...`}
                  value={texto}
                  onChange={e => setTexto(e.target.value)}
                  required
                />
                <div style={{ fontSize: '0.7rem', color: 'var(--color-slate-400)', marginTop: '0.25rem' }}>
                  {texto.length}/500 caracteres
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  id="cci-btn-cancelar"
                  onClick={() => setMostrando('lista')}
                  style={{ flex: 1 }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  id="cci-btn-enviar"
                  disabled={!texto.trim() || salvando}
                  style={{ flex: 2 }}
                >
                  {salvando ? <><span className="spinner" style={{ width: '14px', height: '14px' }} /> Enviando...</> : '📤 Enviar'}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        <div>
          {itens.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--color-slate-400)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>📭</div>
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Nenhum item ainda</div>
              <div style={{ fontSize: '0.8rem' }}>Use o botão + Novo para enviar uma comunicação</div>
            </div>
          ) : (
            itens.map(item => {
              const badgeInfo = STATUS_BADGE[item.status];
              const catInfo = CATEGORIAS.find(c => c.valor === item.categoria);
              return (
                <div key={item._id} className="cci-item" id={`cci-item-${item._id}`}>
                  <div className="cci-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span>{catInfo?.icon}</span>
                      <span style={{ fontWeight: '700', fontSize: '0.85rem' }}>{catInfo?.label}</span>
                    </div>
                    <span className={`badge ${badgeInfo.classe}`}>{badgeInfo.label}</span>
                  </div>
                  <p className="cci-texto">{item.texto}</p>
                  {item.resposta && (
                    <div style={{
                      marginTop: '0.75rem', padding: '0.75rem',
                      background: 'rgba(45,212,160,0.08)',
                      border: '1px solid rgba(45,212,160,0.2)',
                      borderRadius: 'var(--radius-sm)',
                    }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--color-success)', marginBottom: '0.3rem' }}>
                        ✅ Resposta da equipe
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-slate-200)' }}>{item.resposta}</p>
                    </div>
                  )}
                  <div className="cci-meta">
                    Enviado em {formatarData(item.timestamp)}
                    {item.respondido_em && ` • Respondido em ${formatarData(item.respondido_em)}`}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </AppShell>
  );
}
