'use client';

import { useState } from 'react';
import AppShell from '@/components/ui/AppShell';
import { salvarCheckin, EGRESSO_MOCK } from '@/lib/db';

const HUMOR_OPCOES = [
  { valor: 1, emoji: '😔', label: 'Muito ruim' },
  { valor: 2, emoji: '😕', label: 'Ruim'       },
  { valor: 3, emoji: '😐', label: 'Regular'    },
  { valor: 4, emoji: '🙂', label: 'Bom'        },
  { valor: 5, emoji: '😄', label: 'Ótimo'      },
];

type EstadoForm = 'formulario' | 'salvando' | 'sucesso' | 'erro';

export default function ChecinPage() {
  const [humor, setHumor] = useState<1|2|3|4|5 | null>(null);
  const [craving, setCraving] = useState(0);
  const [durmiu, setDurmiu] = useState<boolean | null>(null);
  const [atividade, setAtividade] = useState<boolean | null>(null);
  const [notas, setNotas] = useState('');
  const [estado, setEstado] = useState<EstadoForm>('formulario');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (humor === null) return;

    setEstado('salvando');
    try {
      await salvarCheckin({
        tipo: 'checkin_ema',
        egresso_id: EGRESSO_MOCK._id,
        timestamp: new Date().toISOString(),
        humor,
        craving,
        dormiu_bem: durmiu ?? false,
        atividade_fisica: atividade ?? false,
        notas: notas || undefined,
      });
      setEstado('sucesso');
    } catch {
      setEstado('erro');
    }
  }

  function resetar() {
    setHumor(null);
    setCraving(0);
    setDurmiu(null);
    setAtividade(null);
    setNotas('');
    setEstado('formulario');
  }

  if (estado === 'sucesso') {
    return (
      <AppShell>
        <div className="score-result">
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '0.5rem' }}>
            Check-in registrado!
          </h1>
          <p style={{ color: 'var(--color-slate-400)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Obrigado por registrar seu dia. Continue assim! 💪
          </p>
          <div className="card card-success" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-around' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem' }}>{HUMOR_OPCOES.find(h => h.valor === humor)?.emoji}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-slate-400)', marginTop: '0.2rem' }}>Humor</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: craving > 7 ? 'var(--color-danger)' : 'var(--color-gold-400)' }}>{craving}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-slate-400)', marginTop: '0.2rem' }}>Craving</div>
              </div>
            </div>
          </div>
          <button className="btn btn-secondary btn-full" onClick={resetar} id="checkin-btn-novo">
            Fazer outro check-in
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="section-header">
        <h1 className="section-title">✅ Check-in Diário</h1>
        <p className="section-subtitle">Como você está hoje?</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Humor */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label className="input-label">Como você está se sentindo?</label>
          <div className="humor-grid">
            {HUMOR_OPCOES.map(op => (
              <button
                key={op.valor}
                type="button"
                className={`humor-btn ${humor === op.valor ? 'selected' : ''}`}
                onClick={() => setHumor(op.valor as 1|2|3|4|5)}
                id={`humor-${op.valor}`}
              >
                <span className="humor-emoji">{op.emoji}</span>
                <span className="humor-label">{op.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Craving */}
        <div className="input-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <label className="input-label" style={{ marginBottom: 0 }}>Nível de craving (fissura)</label>
            <span style={{
              fontSize: '1.2rem',
              fontWeight: '800',
              color: craving > 7 ? 'var(--color-danger)' : craving > 4 ? 'var(--color-warning)' : 'var(--color-success)',
            }}>
              {craving}/10
            </span>
          </div>
          <input
            type="range"
            min={0} max={10} step={1}
            value={craving}
            onChange={e => setCraving(Number(e.target.value))}
            className="slider"
            id="slider-craving"
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--color-slate-400)', marginTop: '0.25rem' }}>
            <span>Nenhum</span>
            <span>Moderado</span>
            <span>Intenso</span>
          </div>
        </div>

        {/* Dormiu bem? */}
        <div className="input-group">
          <label className="input-label">Dormiu bem essa noite?</label>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[{ val: true, label: '😴 Sim', id: 'dormiu-sim' }, { val: false, label: '🥱 Não', id: 'dormiu-nao' }].map(op => (
              <button
                key={String(op.val)}
                type="button"
                id={op.id}
                onClick={() => setDurmiu(op.val)}
                className={`btn btn-secondary btn-sm`}
                style={{
                  flex: 1,
                  ...(durmiu === op.val ? {
                    borderColor: 'var(--color-gold-500)',
                    background: 'rgba(201,168,76,0.12)',
                    color: 'var(--color-gold-400)',
                  } : {}),
                }}
              >
                {op.label}
              </button>
            ))}
          </div>
        </div>

        {/* Atividade física */}
        <div className="input-group">
          <label className="input-label">Fez atividade física hoje?</label>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[{ val: true, label: '🏃 Sim', id: 'atv-sim' }, { val: false, label: '🛋️ Não', id: 'atv-nao' }].map(op => (
              <button
                key={String(op.val)}
                type="button"
                id={op.id}
                onClick={() => setAtividade(op.val)}
                className="btn btn-secondary btn-sm"
                style={{
                  flex: 1,
                  ...(atividade === op.val ? {
                    borderColor: 'var(--color-gold-500)',
                    background: 'rgba(201,168,76,0.12)',
                    color: 'var(--color-gold-400)',
                  } : {}),
                }}
              >
                {op.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notas */}
        <div className="input-group">
          <label className="input-label" htmlFor="notas-textarea">Observações (opcional)</label>
          <textarea
            id="notas-textarea"
            className="input"
            placeholder="Como foi seu dia? Algo que queira registrar..."
            value={notas}
            onChange={e => setNotas(e.target.value)}
            rows={3}
          />
        </div>

        {craving >= 8 && (
          <div className="alert-box danger" style={{ marginBottom: '1rem' }}>
            <span className="alert-icon">🚨</span>
            <div className="alert-content">
              <div className="alert-title">Craving intenso detectado</div>
              <div className="alert-desc">Sua equipe clínica será notificada. Ligue para seu responsável se precisar de apoio.</div>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-full"
          id="checkin-btn-enviar"
          disabled={humor === null || estado === 'salvando'}
        >
          {estado === 'salvando' ? (
            <><span className="spinner" style={{ width: '16px', height: '16px' }} /> Salvando...</>
          ) : '✅ Registrar check-in'}
        </button>
      </form>
    </AppShell>
  );
}
