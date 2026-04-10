'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncStatus } from '@/hooks';

const NAV_ITEMS = [
  { href: '/dashboard',    icon: '🏠', label: 'Início'     },
  { href: '/checkin',      icon: '✅', label: 'Check-in'   },
  { href: '/instrumentos', icon: '📋', label: 'Escalas'    },
  { href: '/telemetria',   icon: '📡', label: 'EDA'        },
  { href: '/cci',          icon: '💬', label: 'CC&I'       },
  { href: '/admin',        icon: '🏛️', label: 'Admin'      },
];

function SyncBadge() {
  const status = useSyncStatus();
  const labels = { online: 'Online', offline: 'Offline', syncing: 'Sincronizando', error: 'Erro' };
  return (
    <div className={`sync-badge ${status}`}>
      <span className={`sync-dot ${status === 'syncing' ? 'pulse' : ''}`} />
      {labels[status]}
    </div>
  );
}

export default function AppShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      {/* Topbar */}
      <header className="topbar">
        <div className="topbar-logo">
          <div className="topbar-logo-icon">🏛️</div>
          <div>
            <div className="topbar-logo-text">IPH Egresso</div>
            <div className="topbar-logo-sub">Gov Challenge SP</div>
          </div>
        </div>
        <SyncBadge />
      </header>

      {/* Conteúdo */}
      <main className="main-content">
        {children}
      </main>

      {/* Navegação Inferior */}
      <nav className="bottom-nav">
        {NAV_ITEMS.map(({ href, icon, label }) => (
          <Link
            key={href}
            href={href}
            className={`nav-item ${pathname.startsWith(href) ? 'active' : ''}`}
            id={`nav-${label.toLowerCase().replace(/[^a-z]/g, '')}`}
          >
            <span className="nav-icon">{icon}</span>
            <span className="nav-label">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
