'use client';

import AppShell from '@/components/ui/AppShell';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// Mock Aggregated Data for the Shared Dashboard
const EMploymentData = [
  { mes: 'Jan', em_trabalho: 45, desempregado: 55 },
  { mes: 'Fev', em_trabalho: 52, desempregado: 48 },
  { mes: 'Mar', em_trabalho: 68, desempregado: 32 },
  { mes: 'Abr', em_trabalho: 74, desempregado: 26 },
];

const AbstinenceData = [
  { name: 'Abstinência Contínua', value: 82 },
  { name: 'Em Recuperação de Recaída', value: 18 },
];
const COLORS = ['rgba(46, 160, 67, 0.8)', 'rgba(218, 54, 51, 0.8)'];

const CommunityHappiness = [
  { semana: 'Sem 1', humorDaTurma: 3.2 },
  { semana: 'Sem 2', humorDaTurma: 3.5 },
  { semana: 'Sem 3', humorDaTurma: 4.1 },
  { semana: 'Sem 4', humorDaTurma: 4.0 },
];

export default function DashboardColetivoPage() {
  return (
    <AppShell>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--color-slate-100)' }}>
          Panorama da Comunidade
        </h1>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginTop: '0.2rem' }}>
          Distribuição Equitativa de Informação — Você faz parte do Todo.
        </p>
      </div>

      <div className="alert-box info" style={{ marginBottom: '1.5rem', background: 'rgba(201,168,76,0.1)', borderColor: 'rgba(201,168,76,0.3)' }}>
        <span className="alert-icon">📢</span>
        <div className="alert-content">
          <div className="alert-title" style={{ color: 'var(--color-gold-400)' }}>Por que este painel é público?</div>
          <div className="alert-desc">
            A justiça metodológica exige que todos tenham acesso à mesma informação. 
            Aqui você acompanha os resultados reais da nossa comunidade. Se algo não reflete a realidade que você vive, 
            conteste no Feed! O sucesso do grupo é definido em conjunto.
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
           <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--color-gold-400)', lineHeight: '1' }}>142</div>
           <div style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)', marginTop: '0.5rem' }}>Egressos Ativos na Plataforma</div>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
           <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#58a6ff', lineHeight: '1' }}>89%</div>
           <div style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)', marginTop: '0.5rem' }}>Engajamento Comunitário</div>
        </div>
      </div>

      {/* Empregabilidade */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', color: 'var(--color-slate-200)', marginBottom: '1rem' }}>📈 Reinserção: Empregabilidade Coletiva</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-slate-400)', marginBottom: '1rem' }}>
          Evolução dos residentes reportando atividades remuneradas ao longo dos meses.
        </p>
        <div style={{ height: '220px', width: '100%' }}>
          <ResponsiveContainer>
            <BarChart data={EMploymentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="mes" stroke="var(--color-slate-500)" fontSize={12} />
              <YAxis stroke="var(--color-slate-500)" fontSize={12} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px' }} />
              <Bar dataKey="em_trabalho" name="Trabalhando (%)" fill="var(--color-gold-500)" stackId="a" radius={[0, 0, 4, 4]} />
              <Bar dataKey="desempregado" name="Desempregado (%)" fill="var(--color-slate-700)" stackId="a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Abstinência */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--color-slate-200)', marginBottom: '1rem' }}>🛡️ Taxas de Abstinência Declarada</h3>
           <div style={{ height: '200px', width: '100%' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={AbstinenceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {AbstinenceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.75rem', marginTop: '0.5rem' }}>
             <span style={{ color: COLORS[0], fontWeight: 'bold' }}>82% Abstinentes</span>
             <span style={{ color: COLORS[1], fontWeight: 'bold' }}>18% Em Recaída Oportunizada</span>
          </div>
        </div>

        {/* Humor */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--color-slate-200)', marginBottom: '1rem' }}>😊 Sensação de Bem-Estar Geral</h3>
          <div style={{ height: '200px', width: '100%' }}>
            <ResponsiveContainer>
              <LineChart data={CommunityHappiness}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="semana" stroke="var(--color-slate-500)" fontSize={12} />
                <YAxis domain={[0, 5]} stroke="var(--color-slate-500)" fontSize={12} />
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="humorDaTurma" name="Humor (1 a 5)" stroke="#58a6ff" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </AppShell>
  );
}
