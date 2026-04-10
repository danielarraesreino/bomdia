'use client';

import { useState } from 'react';
import Link from 'next/link';
import AppShell from '@/components/ui/AppShell';

const ESCALAS = [
  {
    id: 'beck',
    nome: 'Beck (BDI-II)',
    descricao: 'Inventário de Depressão',
    frequencia: 'Mensal',
    icon: '🧠',
    status: 'disponivel',
    proxima: 'Disponível agora',
    urgente: false,
  },
  {
    id: 'idate',
    nome: 'IDATE',
    descricao: 'Inventário de Ansiedade Traço-Estado',
    frequencia: 'Mensal',
    icon: '💭',
    status: 'disponivel',
    proxima: 'Disponível agora',
    urgente: false,
  },
  {
    id: 'acsp',
    nome: 'ACSP',
    descricao: 'Avaliação de Craving de Substâncias Psicoativas',
    frequencia: 'Semanal',
    icon: '⚡',
    status: 'urgente',
    proxima: 'Atrasado — 3 dias',
    urgente: true,
  },
  {
    id: 'qaex',
    nome: 'QAEX',
    descricao: 'Questionário de Acompanhamento de Egressos',
    frequencia: '3, 6, 9, 12 meses',
    icon: '📊',
    status: 'aguardando',
    proxima: 'Disponível em 6 meses',
    urgente: false,
  },
];

export default function InstrumentosPage() {
  const [selecionado, setSelecionado] = useState<string | null>(null);

  return (
    <AppShell>
      <div className="section-header">
        <h1 className="section-title">📋 Escalas Clínicas</h1>
        <p className="section-subtitle">Instrumentos de avaliação do seu progresso</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {ESCALAS.map(escala => (
          <div
            key={escala.id}
            className={`card ${escala.urgente ? 'card-danger' : ''}`}
            style={{ cursor: escala.status !== 'aguardando' ? 'pointer' : 'default' }}
            id={`escala-card-${escala.id}`}
            onClick={() => escala.status !== 'aguardando' && setSelecionado(escala.id)}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{
                width: '44px', height: '44px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 'var(--radius-md)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', flexShrink: 0,
              }}>
                {escala.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: '700', fontSize: '0.95rem' }}>{escala.nome}</span>
                  {escala.urgente && <span className="badge badge-danger">Atrasado</span>}
                  {escala.status === 'disponivel' && !escala.urgente && <span className="badge badge-success">Disponível</span>}
                  {escala.status === 'aguardando' && <span className="badge badge-muted">Aguardando</span>}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginBottom: '0.5rem' }}>{escala.descricao}</p>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.7rem', color: 'var(--color-slate-400)' }}>
                  <span>🔁 {escala.frequencia}</span>
                  <span>⏰ {escala.proxima}</span>
                </div>
              </div>
            </div>
            {escala.status !== 'aguardando' && (
              <button
                className={`btn btn-sm btn-full ${escala.urgente ? 'btn-danger' : 'btn-primary'}`}
                style={{ marginTop: '1rem' }}
                id={`escala-btn-iniciar-${escala.id}`}
                onClick={(e) => { e.stopPropagation(); setSelecionado(escala.id); }}
              >
                {escala.urgente ? '⚡ Responder agora' : '▶️ Iniciar avaliação'}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Modal de escala selecionada */}
      {selecionado && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'flex-end',
          }}
          onClick={() => setSelecionado(null)}
        >
          <div
            style={{
              width: '100%', maxWidth: '480px', margin: '0 auto',
              background: 'var(--color-navy-800)',
              borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
              padding: '1.5rem',
              border: '1px solid var(--glass-border)',
            }}
            onClick={e => e.stopPropagation()}
          >
            {selecionado === 'beck' && <EscalaBeck onClose={() => setSelecionado(null)} />}
            {selecionado === 'idate' && <EscalaIDATE onClose={() => setSelecionado(null)} />}
            {selecionado === 'acsp' && <EscalaACSP onClose={() => setSelecionado(null)} />}
          </div>
        </div>
      )}
    </AppShell>
  );
}

// ─── Beck (BDI-II) ─────────────────────────────────────────────────────
const BECK_ITENS_AMOSTRA = [
  { label: 'Tristeza', opcoes: ['Não me sinto triste', 'Sinto-me triste', 'Estou sempre triste', 'Me sinto tão triste que é insuportável'] },
  { label: 'Pessimismo', opcoes: ['Não estou pessimista', 'Estou mais pessimista que o usual', 'Não espero nada de bom', 'O futuro é totalmente sem esperança'] },
  { label: 'Sentimento de fracasso', opcoes: ['Não me sinto fracassado', 'Fracassei mais do que devia', 'Ao olhar para trás, vejo muitos fracassos', 'Sou um fracasso total'] },
  { label: 'Perda de prazer', opcoes: ['Tenho prazer nas coisas', 'Tenho menos prazer', 'Tenho muito pouco prazer', 'Não tenho nenhum prazer'] },
  { label: 'Sentimentos de culpa', opcoes: ['Não me sinto culpado', 'Sinto-me culpado algumas vezes', 'Sinto-me culpado muitas vezes', 'Sinto-me culpado o tempo todo'] },
];

function EscalaBeck({ onClose }: { onClose: () => void }) {
  const [passo, setPasso] = useState(0);
  const [respostas, setRespostas] = useState<number[]>([]);
  const [concluido, setConcluido] = useState(false);

  function selecionar(val: number) {
    const novas = [...respostas];
    novas[passo] = val;
    setRespostas(novas);
    if (passo < BECK_ITENS_AMOSTRA.length - 1) {
      setTimeout(() => setPasso(p => p + 1), 300);
    } else {
      setTimeout(() => setConcluido(true), 300);
    }
  }

  const score = respostas.reduce((a, b) => a + b, 0);
  const nivel = score <= 13 ? 'Mínimo' : score <= 19 ? 'Leve' : score <= 28 ? 'Moderado' : 'Grave';
  const cor = score <= 13 ? 'var(--color-success)' : score <= 19 ? 'var(--color-warning)' : 'var(--color-danger)';

  if (concluido) {
    return (
      <div className="score-result">
        <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginBottom: '0.5rem' }}>Beck (BDI-II) — Resultado</div>
        <div className="score-value-big" style={{ color: cor }}>{score}</div>
        <div className="score-nivel" style={{ color: cor }}>Depressão {nivel}</div>
        <div className="score-bar-wrap">
          <div className="score-bar" style={{ width: `${(score / 63) * 100}%`, background: cor }} />
        </div>
        {score > 19 && (
          <div className="alert-box warning">
            <span className="alert-icon">⚠️</span>
            <div className="alert-content">
              <div className="alert-title">Atenção clínica recomendada</div>
              <div className="alert-desc">Seu score indica sintomas que merecem atenção. Sua equipe será notificada.</div>
            </div>
          </div>
        )}
        <button className="btn btn-secondary btn-full" onClick={onClose} id="beck-btn-fechar">Fechar</button>
      </div>
    );
  }

  const item = BECK_ITENS_AMOSTRA[passo];
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ fontWeight: '700' }}>🧠 Beck (BDI-II)</span>
        <button onClick={onClose} className="btn btn-secondary btn-sm" id="beck-btn-cancelar">✕</button>
      </div>
      <div className="scale-progress">
        {BECK_ITENS_AMOSTRA.map((_, i) => (
          <div key={i} className={`scale-step ${i < passo ? 'done' : i === passo ? 'active' : ''}`} />
        ))}
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)', marginBottom: '1rem' }}>
        {passo + 1} de {BECK_ITENS_AMOSTRA.length}
      </p>
      <div className="scale-item-card">
        <div className="scale-item-text">{item.label}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {item.opcoes.map((op, i) => (
            <button
              key={i}
              onClick={() => selecionar(i)}
              className={`btn btn-secondary btn-sm ${respostas[passo] === i ? 'btn-primary' : ''}`}
              style={{ textAlign: 'left', justifyContent: 'flex-start', height: 'auto', whiteSpace: 'normal', padding: '0.75rem' }}
              id={`beck-opcao-${passo}-${i}`}
            >
              <span style={{ marginRight: '0.5rem', fontWeight: '700', color: 'var(--color-gold-400)' }}>{i}</span> {op}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function EscalaIDATE({ onClose }: { onClose: () => void }) {
  const ITENS = ['Sinto-me calmo(a)', 'Sinto-me seguro(a)', 'Estou tenso(a)', 'Sinto-me perturbado(a)', 'Sinto-me à vontade'];
  const [passo, setPasso] = useState(0);
  const [respostas, setRespostas] = useState<number[]>([]);
  const [concluido, setConcluido] = useState(false);

  function selecionar(val: number) {
    const novas = [...respostas]; novas[passo] = val; setRespostas(novas);
    if (passo < ITENS.length - 1) { setTimeout(() => setPasso(p => p + 1), 300); }
    else { setTimeout(() => setConcluido(true), 300); }
  }

  const score = respostas.reduce((a,b)=>a+b,0);
  if (concluido) {
    return (
      <div className="score-result">
        <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginBottom: '0.5rem' }}>IDATE-Estado</div>
        <div className="score-value-big" style={{ color: score > 15 ? 'var(--color-warning)' : 'var(--color-success)' }}>{score}</div>
        <div className="score-nivel">{score > 15 ? 'Ansiedade elevada' : 'Ansiedade normal'}</div>
        <div className="score-bar-wrap"><div className="score-bar" style={{ width: `${(score/20)*100}%`, background: 'var(--color-info)' }} /></div>
        <button className="btn btn-secondary btn-full" onClick={onClose} id="idate-btn-fechar">Fechar</button>
      </div>
    );
  }
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ fontWeight: '700' }}>💭 IDATE — Estado</span>
        <button onClick={onClose} className="btn btn-secondary btn-sm" id="idate-btn-cancelar">✕</button>
      </div>
      <div className="scale-progress">
        {ITENS.map((_, i) => <div key={i} className={`scale-step ${i < passo ? 'done' : i === passo ? 'active' : ''}`} />)}
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)', marginBottom: '1rem' }}>{passo + 1} de {ITENS.length}</p>
      <div className="scale-item-card">
        <div className="scale-item-text">{ITENS[passo]}</div>
        <div className="scale-options">
          {['1\nNada', '2\nUm pouco', '3\nBastante', '4\nMuito'].map((op, i) => (
            <button key={i} onClick={() => selecionar(i+1)} className={`scale-option ${respostas[passo] === i+1 ? 'selected' : ''}`} id={`idate-opcao-${passo}-${i}`}>
              {op.split('\n').map((line, j) => <span key={j} style={{ display: 'block', fontSize: j === 0 ? '1rem' : '0.6rem' }}>{line}</span>)}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function EscalaACSP({ onClose }: { onClose: () => void }) {
  const ITENS = ['Sinto vontade de usar a substância', 'Tenho dificuldade de parar de pensar nisso', 'Meu corpo pede a substância', 'Fico irritado quando não uso'];
  const [passo, setPasso] = useState(0);
  const [respostas, setRespostas] = useState<number[]>([]);
  const [concluido, setConcluido] = useState(false);

  function selecionar(val: number) {
    const novas = [...respostas]; novas[passo] = val; setRespostas(novas);
    if (passo < ITENS.length - 1) { setTimeout(() => setPasso(p => p + 1), 300); }
    else { setTimeout(() => setConcluido(true), 300); }
  }

  const score = respostas.reduce((a,b)=>a+b,0);
  const flagRisco = score > (ITENS.length * 2);
  if (concluido) {
    return (
      <div className="score-result">
        <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginBottom: '0.5rem' }}>ACSP — Craving</div>
        <div className="score-value-big" style={{ color: flagRisco ? 'var(--color-danger)' : 'var(--color-success)' }}>{score}</div>
        <div className="score-nivel">{flagRisco ? '⚠️ Craving de alto risco' : '✅ Craving controlado'}</div>
        {flagRisco && <div className="alert-box danger"><span className="alert-icon">🚨</span><div className="alert-content"><div className="alert-title">Atenção clínica</div><div className="alert-desc">Score indica risco elevado. Equipe será notificada.</div></div></div>}
        <button className="btn btn-secondary btn-full" onClick={onClose} id="acsp-btn-fechar">Fechar</button>
      </div>
    );
  }
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ fontWeight: '700' }}>⚡ ACSP — Craving</span>
        <button onClick={onClose} className="btn btn-secondary btn-sm" id="acsp-btn-cancelar">✕</button>
      </div>
      <div className="scale-progress">
        {ITENS.map((_, i) => <div key={i} className={`scale-step ${i < passo ? 'done' : i === passo ? 'active' : ''}`} />)}
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)', marginBottom: '1rem' }}>{passo + 1} de {ITENS.length}</p>
      <div className="scale-item-card">
        <div className="scale-item-text">{ITENS[passo]}</div>
        <div className="scale-options">
          {['0\nNunca', '1\nRaro', '2\nÀs vezes', '3\nFreq.'].map((op, i) => (
            <button key={i} onClick={() => selecionar(i)} className={`scale-option ${respostas[passo] === i ? 'selected' : ''}`} id={`acsp-opcao-${passo}-${i}`}>
              {op.split('\n').map((line, j) => <span key={j} style={{ display: 'block', fontSize: j === 0 ? '1rem' : '0.6rem' }}>{line}</span>)}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
