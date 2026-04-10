'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { EGRESSO_MOCK } from '@/lib/db';

export default function TCLEPage() {
  const router = useRouter();
  const [aceitou, setAceitou] = useState(false);

  const handleAssinar = () => {
    if (aceitou) {
      localStorage.setItem('egresso_tcle', 'true');
      router.replace('/dashboard');
    }
  };

  const handleRecusar = () => {
    localStorage.removeItem('egresso_session');
    router.replace('/login');
  };

  return (
    <div style={{ minHeight: '100vh', padding: '1.5rem', background: 'var(--color-navy-900)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '1.5rem', color: 'var(--color-slate-100)', marginBottom: '1.5rem', fontWeight: 800 }}>
          Termo de Consentimento Livre e Esclarecido (TCLE)
        </h1>
        
        <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-slate-400)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Olá, <strong>{EGRESSO_MOCK.nome}</strong>. Antes de iniciarmos seu acompanhamento remoto, precisamos da sua leitura e concordância com os termos de privacidade do Instituto Padre Haroldo (IPH) no âmbito do Gov Challenge SP.
          </p>
          
          <div style={{ background: 'var(--color-navy-800)', padding: '1rem', borderRadius: '4px', height: '250px', overflowY: 'auto', fontSize: '0.8rem', color: 'var(--color-slate-300)', lineHeight: 1.6 }}>
            <h4 style={{ color: 'var(--color-gold-400)', marginBottom: '0.5rem', fontSize: '0.9rem'}}>1. Objetivo do Monitoramento</h4>
            <p style={{ marginBottom: '1rem' }}>
              Este aplicativo visa auxiliar a sua reinserção social e prevenir recaídas após a sua alta da unidade do IPH. Utilizaremos questionários diários (EMA) e sensores de atividade eletrodérmica (EDA) para entender seu estado emocional.
            </p>
            
            <h4 style={{ color: 'var(--color-gold-400)', marginBottom: '0.5rem', fontSize: '0.9rem'}}>2. Abordagem Não-Punitiva (4ª Geração)</h4>
            <p style={{ marginBottom: '1rem' }}>
              Os dados coletados (incluindo relatos de fissura ou recaída) <strong>não têm fins punitivos</strong>. Eles servirão exclusivamente para a equipe técnica de acompanhamento entrar em contato para ofertar ajuda imediata. Suas Reivindicações, Preocupações e Questões (CC&I) serão garantidas e discutidas construtivamente.
            </p>

            <h4 style={{ color: 'var(--color-gold-400)', marginBottom: '0.5rem', fontSize: '0.9rem'}}>3. Sigilo e Proteção de Dados (LGPD)</h4>
            <p>
              Em conformidade com a Lei Geral de Proteção de Dados, seus registros biométricos, comportamentais e sociodemográficos serão criptografados e mantidos sob sigilo (salvos offline no seu PouchDB e sincronizados anonimamente).
            </p>
          </div>
        </div>

        <div className="card" style={{ padding: '1.5rem' }}>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer', marginBottom: '1.5rem' }}>
            <input 
              type="checkbox" 
              checked={aceitou} 
              onChange={(e) => setAceitou(e.target.checked)} 
              style={{ marginTop: '0.2rem', width: '1.2rem', height: '1.2rem', accentColor: 'var(--color-gold-500)' }}
            />
            <span style={{ fontSize: '0.85rem', color: 'var(--color-slate-100)', lineHeight: 1.4 }}>
              <strong>Eu compreendo os objetivos do programa</strong> e autorizo a coleta de dados de saúde mental, emoções e telemetria por parte do Instituto Padre Haroldo para o acompanhamento do meu Capital de Recuperação.
            </span>
          </label>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className="btn btn-secondary" 
              style={{ flex: 1 }}
              onClick={handleRecusar}
            >
              Não Aceito
            </button>
            <button 
              className="btn btn-primary" 
              style={{ flex: 1, opacity: aceitou ? 1 : 0.5, pointerEvents: aceitou ? 'auto' : 'none' }}
              onClick={handleAssinar}
              disabled={!aceitou}
            >
              Assinar Digitalmente
            </button>
          </div>
        </div>
        
        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.7rem', color: 'var(--color-slate-400)'}}>
          Documento válido conforme diretrizes do FAPESP/PRODESP Fase 2.
        </p>
      </div>
    </div>
  );
}
