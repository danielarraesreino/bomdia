'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const formatarCPF = (v: string) => {
    v = v.replace(/\D/g, '');
    if (v.length <= 11) {
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }
    return v;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCpf = cpf.replace(/\D/g, '');

    // Para o MVP: Autoriza qualquer CPF de 11 dígitos e uma senha alfanumérica genérica
    if (cleanCpf.length === 11 && senha) {
      // Salva no LocalStorage simulando um token PouchDB auth / JWT offline
      localStorage.setItem('egresso_session', 'true');
      router.replace('/tcle');
    } else {
      setErro('CPF inválido ou senha vazia.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '2rem', background: 'var(--color-navy-900)' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        
        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <h1 style={{ color: 'var(--color-slate-100)', fontSize: '1.8rem', marginBottom: '0.25rem', fontWeight: 800 }}>
            IPH Egresso
          </h1>
          <p style={{ color: 'var(--color-gold-500)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.5px' }}>
            Gov Challenge SP • PRODESP
          </p>
        </div>

        <div className="card" style={{ width: '100%', maxWidth: '380px', padding: '2rem' }}>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-slate-100)', textAlign: 'center' }}>
              Acesso ao Sistema
            </h3>
            
            {erro && <div style={{ color: '#ef4444', fontSize: '0.8rem', textAlign: 'center', backgroundColor: '#ef444420', padding: '0.5rem', borderRadius: '4px' }}>{erro}</div>}

            <div className="form-group">
              <label>Seu CPF</label>
              <input
                type="tel"
                placeholder="000.000.000-00"
                value={cpf}
                onChange={(e) => setCpf(formatarCPF(e.target.value))}
                maxLength={14}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Senha</label>
              <input
                type="password"
                placeholder="Insira sua senha alfanumérica"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.8rem', fontSize: '1rem' }}>
              Entrar
            </button>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--color-slate-400)', textAlign: 'center', marginTop: '1rem', lineHeight: 1.4 }}>
              Esqueceu sua senha? Entre em contato com a assistência social do <strong>Instituto Padre Haroldo</strong>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
