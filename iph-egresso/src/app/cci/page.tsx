'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/ui/AppShell';
import { salvarItemCCI, listarItensCCI, comentarItemCCI, salvar, EGRESSO_MOCK } from '@/lib/db';
import type { ItemCCI } from '@/types';

const CATEGORIAS = [
  { valor: 'reivindicacao', label: 'Reivindicação', icon: '✊', desc: 'Direitos e melhorias' },
  { valor: 'preocupacao',   label: 'Preocupação',   icon: '💡', desc: 'Algo que me preocupa' },
  { valor: 'questao',       label: 'Questão',        icon: '❓', desc: 'Dúvida ou pergunta'  },
] as const;

export default function CCIPage() {
  const [itens, setItens] = useState<ItemCCI[]>([]);
  const [mostrando, setMostrando] = useState<'lista' | 'form'>('lista');
  const [abaFeed, setAbaFeed] = useState<'comunidade' | 'forum' | 'minhas'>('comunidade');
  
  // States do form
  const [categoria, setCategoria] = useState<'reivindicacao' | 'preocupacao' | 'questao'>('questao');
  const [texto, setTexto] = useState('');
  const [anonimo, setAnonimo] = useState(false);
  const [isForum, setIsForum] = useState(false);
  
  // States Auxiliares
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [etapaContraste, setEtapaContraste] = useState(false);
  const [indicacao, setIndicacao] = useState('');
  const [ultimoItem, setUltimoItem] = useState<ItemCCI | null>(null);
  const [comentarioInput, setComentarioInput] = useState<Record<string, string>>({});

  useEffect(() => {
    listarItensCCI()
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
        anonimo,
        tags: isForum ? ['debate_publico'] : [],
      });
      setItens(prev => [novo, ...prev]);
      setUltimoItem(novo);
      setEtapaContraste(true);
    } catch { /* silencioso */ }
    finally { setSalvando(false); }
  }

  async function handleSalvarContraste(e: React.FormEvent) {
    e.preventDefault();
    if (!ultimoItem) return;
    
    setSalvando(true);
    try {
      const atualizado = { ...ultimoItem, indicacao_contraste: indicacao || 'Sem indicacao' };
      await salvar(atualizado);
      
      setItens(prev => prev.map(i => i._id === atualizado._id ? atualizado as ItemCCI : i));
      setEtapaContraste(false);
      setSucesso(true);
      setTexto('');
      setIndicacao('');
      setAnonimo(false);
      setIsForum(false);
      setTimeout(() => { setSucesso(false); setMostrando('lista'); }, 2000);
    } catch { /* silencioso */ }
    finally { setSalvando(false); }
  }

  async function handleComentar(item_id: string) {
    const txt = comentarioInput[item_id];
    if (!txt?.trim()) return;

    try {
      const comentario = {
        _id: `com_${Date.now()}`,
        autor_id: EGRESSO_MOCK._id,
        autor_nome: EGRESSO_MOCK.nome,
        papel_autor: 'egresso' as const,
        texto: txt.trim(),
        timestamp: new Date().toISOString()
      };
      const atualizado = await comentarItemCCI(item_id, comentario);
      setItens(prev => prev.map(i => i._id === item_id ? atualizado : i));
      setComentarioInput(prev => ({ ...prev, [item_id]: '' }));
    } catch {}
  }

  function formatarData(iso: string) {
    return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  const itensFiltrados = itens.filter(item => {
    if (abaFeed === 'minhas') return item.egresso_id === EGRESSO_MOCK._id;
    if (abaFeed === 'forum') return item.tags?.includes('debate_publico');
    return true; // Comunidade mostra tudo (menos as que devem ser censuradas se fosse app real, aqui mockamos a ideia do Feed Livre)
  });

  return (
    <AppShell>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <h1 className="section-title">💬 Comunidade Digital</h1>
          <p className="section-subtitle">Construção Dialética e Participativa (4G)</p>
        </div>
        {mostrando === 'lista' && (
          <button className="btn btn-primary btn-sm" onClick={() => setMostrando('form')}>
            + Escrever
          </button>
        )}
      </div>

      {mostrando === 'form' ? (
        <div>
          {etapaContraste ? (
            <form onSubmit={handleSalvarContraste} className="card card-gold" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>⚖️</div>
              <div style={{ fontWeight: '800', marginBottom: '0.5rem', color: 'var(--color-gold-400)' }}>
                Motor de Indicação por Contraste
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-slate-300)', marginBottom: '1.5rem', lineHeight: '1.4' }}>
                Para construirmos um consenso justo, precisamos de perspectivas variadas (<strong style={{color: '#fff'}}>R<sub>n</sub> → R<sub>n+1</sub></strong>).<br/>
                Indique alguém da comunidade ou do IPH que pode ter uma <strong>visão oposta</strong> à sua:
              </div>
              
              <input
                type="text"
                className="input"
                required
                value={indicacao}
                onChange={e => setIndicacao(e.target.value)}
                placeholder="Ex: Ana (Psicóloga), Marcos..."
                style={{ marginBottom: '1rem' }}
              />
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => {
                  setIndicacao('Prefiro não indicar');
                  handleSalvarContraste(new Event('submit') as unknown as React.FormEvent);
                }}>
                  Pular
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {salvando ? 'Salvando...' : 'Salvar Indicação'}
                </button>
              </div>
            </form>
          ) : sucesso ? (
            <div className="card card-success" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✅</div>
              <div style={{ fontWeight: '700', marginBottom: '0.25rem' }}>Enviado com sucesso!</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)' }}>Seu card de perspectiva foi para o Feed da Comunidade.</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Qual é a sua construção/perspectiva hoje?</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {CATEGORIAS.map(cat => (
                    <button
                      key={cat.valor}
                      type="button"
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
                <textarea
                  className="input"
                  rows={5}
                  placeholder="Escreva sua ótica em detalhes para que a comunidade possa refletir e comentar..."
                  value={texto}
                  onChange={e => setTexto(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.2rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-slate-200)', cursor: 'pointer' }}>
                  <input type="checkbox" checked={anonimo} onChange={e => setAnonimo(e.target.checked)} />
                  🛡️ Postar Anonimamente
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-slate-200)', cursor: 'pointer' }}>
                  <input type="checkbox" checked={isForum} onChange={e => setIsForum(e.target.checked)} />
                  🏛️ Marcar como Debate de Regras
                </label>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setMostrando('lista')} style={{ flex: 1 }}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary" disabled={!texto.trim() || salvando} style={{ flex: 2 }}>
                  {salvando ? 'Processando...' : '📤 Publicar Construção'}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        <div>
          {/* Abas do Feed */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--color-slate-700)', paddingBottom: '0.5rem' }}>
            <button 
              onClick={() => setAbaFeed('comunidade')}
              style={{ padding: '0.4rem 0.8rem', background: 'none', border: 'none', fontSize: '0.85rem', fontWeight: abaFeed === 'comunidade' ? 'bold' : 'normal', color: abaFeed === 'comunidade' ? 'var(--color-gold-400)' : 'var(--color-slate-400)', borderBottom: abaFeed === 'comunidade' ? '2px solid var(--color-gold-400)' : '2px solid transparent' }}
            >🌐 Feed Aberto</button>
            <button 
              onClick={() => setAbaFeed('forum')}
              style={{ padding: '0.4rem 0.8rem', background: 'none', border: 'none', fontSize: '0.85rem', fontWeight: abaFeed === 'forum' ? 'bold' : 'normal', color: abaFeed === 'forum' ? 'var(--color-gold-400)' : 'var(--color-slate-400)', borderBottom: abaFeed === 'forum' ? '2px solid var(--color-gold-400)' : '2px solid transparent' }}
            >🏛️ Fórum e Negociação</button>
            <button 
              onClick={() => setAbaFeed('minhas')}
              style={{ padding: '0.4rem 0.8rem', background: 'none', border: 'none', fontSize: '0.85rem', fontWeight: abaFeed === 'minhas' ? 'bold' : 'normal', color: abaFeed === 'minhas' ? 'var(--color-gold-400)' : 'var(--color-slate-400)', borderBottom: abaFeed === 'minhas' ? '2px solid var(--color-gold-400)' : '2px solid transparent' }}
            >👤 Meus Posts</button>
          </div>

          {itensFiltrados.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--color-slate-400)' }}>
               <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>📭</div>
               <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Nada neste feed!</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {itensFiltrados.map(item => {
                const catInfo = CATEGORIAS.find(c => c.valor === item.categoria);
                const isMyPost = item.egresso_id === EGRESSO_MOCK._id;
                const authorDisplay = item.anonimo ? (isMyPost ? 'Você (Anônimo)' : 'Usuário Anônimo') : (isMyPost ? EGRESSO_MOCK.nome : 'Membro da Comunidade');

                return (
                  <div key={item._id} className="card" style={{ padding: '1rem', borderLeft: item.tags?.includes('debate_publico') ? '2px solid #58a6ff' : 'none' }}>
                    
                    {/* Header do Post */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ 
                          width: '32px', height: '32px', borderRadius: '50%', 
                          background: item.anonimo ? 'var(--color-slate-700)' : 'var(--color-gold-600)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.9rem', color: '#fff', fontWeight: 'bold'
                        }}>
                          {item.anonimo ? '?' : authorDisplay[0]}
                        </div>
                        <div>
                           <div style={{ fontWeight: 'bold', fontSize: '0.85rem', color: 'var(--color-slate-200)' }}>
                             {authorDisplay}
                           </div>
                           <div style={{ fontSize: '0.7rem', color: 'var(--color-slate-500)' }}>
                             {formatarData(item.timestamp)} • {catInfo?.label} {catInfo?.icon}
                           </div>
                        </div>
                      </div>
                      {item.tags?.includes('debate_publico') && (
                        <span style={{ fontSize: '0.65rem', background: '#58a6ff33', color: '#58a6ff', padding: '0.2rem 0.5rem', borderRadius: '12px' }}>DEBATE</span>
                      )}
                    </div>

                    {/* Conteúdo */}
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-slate-300)', lineHeight: '1.5', marginTop: '0.8rem', paddingBottom: '0.8rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      {item.texto}
                    </p>

                    {/* Resposta Oficial (se houver) */}
                    {item.resposta && (
                      <div style={{ marginTop: '0.75rem', padding: '0.75rem', background: 'rgba(45,212,160,0.08)', borderRadius: '4px', borderLeft: '2px solid var(--color-success)' }}>
                         <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--color-success)', marginBottom: '0.3rem' }}>✅ Posicionamento Institucional</div>
                         <p style={{ fontSize: '0.8rem', color: 'var(--color-slate-200)' }}>{item.resposta}</p>
                      </div>
                    )}
                    
                    {/* Validações por Contraste */}
                    {item.indicacao_contraste && (
                      <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--color-gold-400)' }}>
                        ⚖️ Solicitada visão oposta de: <strong>{item.indicacao_contraste}</strong>
                      </div>
                    )}

                    {/* Comentários da Base */}
                    <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {item.comentarios?.map(c => (
                        <div key={c._id} style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.6rem', borderRadius: '6px' }}>
                           <div style={{ fontWeight: 'bold', fontSize: '0.75rem', color: c.papel_autor === 'clinico' ? '#58a6ff' : 'var(--color-slate-400)' }}>
                             {c.autor_nome}:
                           </div>
                           <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-300)' }}>{c.texto}</div>
                        </div>
                      ))}
                    </div>

                    {/* Input de Comentário Restrito A4G */}
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexDirection: 'column' }}>
                      {item.indicacao_contraste && (
                        <div style={{ fontSize: '0.7rem', color: 'var(--color-warning)' }}>
                          🔒 <strong>Paridade Conceitual (A4G):</strong> Apenas a visão indicada ('{item.indicacao_contraste}') pode inserir comentários neste Círculo Hermenêutico.
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input 
                          type="text" 
                          placeholder={item.indicacao_contraste ? "Você é essa pessoa? Digite sua visão..." : "Adicione sua visão a este círculo hermenêutico..."}
                          className="input"
                          style={{ padding: '0.5rem', fontSize: '0.8rem' }}
                          value={comentarioInput[item._id] || ''}
                          onChange={e => setComentarioInput(prev => ({...prev, [item._id]: e.target.value}))}
                        />
                        <button 
                          className="btn btn-primary btn-sm" 
                          onClick={() => handleComentar(item._id)}
                          disabled={!comentarioInput[item._id]?.trim()}
                        >
                          Enviar
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
