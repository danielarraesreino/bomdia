'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    // Algumas rotas não precisam ser bloqueadas para quem não está logado
    const rotasPublicas = ['/login', '/']; 
    
    const isLoggedIn = localStorage.getItem('egresso_session') === 'true';
    const hasAcceptedTCLE = localStorage.getItem('egresso_tcle') === 'true';

    if (!isLoggedIn && !rotasPublicas.includes(pathname)) {
      // Se não tem login e tentou acessar tela interna -> Login
      router.replace('/login');
    } else if (isLoggedIn && !hasAcceptedTCLE && pathname !== '/tcle') {
      // Tem login mas não assinou TCLE (primeiro acesso) -> Assinar TCLE
      router.replace('/tcle');
    } else if (isLoggedIn && hasAcceptedTCLE && (pathname === '/login' || pathname === '/tcle' || pathname === '/')) {
      // Se já logou e assinou, e tenta ir pro login/tcle de novo -> Dashboard
      router.replace('/dashboard');
    } else {
      setIsAuthorized(true);
    }
  }, [pathname, router]);

  if (!isAuthorized) {
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--color-navy-900)' }}>
        <p style={{ color: 'var(--color-slate-400)', fontSize: '0.9rem' }}>Autenticando segurança...</p>
      </div>
    );
  }

  return <>{children}</>;
}
