'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/inicio', label: 'Início', icon: '🏠' },
  { href: '/dashboard-geral', label: 'Dashboard Geral', icon: '🌐' },
  { title: 'Operacional' },
  { href: '/operacional/dashboard-operacional', label: 'Dashboard Operacional', icon: '📊' },
  { href: '/operacional/produtos', label: 'Produtos', icon: '📦' },
  { href: '/operacional/maquinas', label: 'Máquinas', icon: '🖨️' },
  { href: '/operacional/estoque', label: 'Estoque', icon: '🧴' },
  { href: '/operacional/mov-estoque', label: 'Mov. Estoque', icon: '🔁' },
  { href: '/operacional/ordens-producao', label: 'Ordens Produção', icon: '🏭' },
  { href: '/operacional/projetos', label: 'Projetos', icon: '🧩' },
  { href: '/operacional/precificacao', label: 'Precificação', icon: '💰' },
  { title: 'Comercial' },
  { href: '/comercial/dashboard-comercial', label: 'Dashboard Comercial', icon: '📈' },
  { href: '/comercial/clientes', label: 'Clientes', icon: '👥' },
  { href: '/comercial/pedidos', label: 'Pedidos', icon: '🧾' },
  { href: '/comercial/prospeccoes', label: 'Prospecções', icon: '🎯' },
  { href: '/comercial/cartilha-clientes', label: 'Cartilha Clientes', icon: '📁' },
  { href: '/comercial/rentabilidade-clientes', label: 'Rentabilidade Clientes', icon: '💎' },
  { href: '/comercial/financeiro', label: 'Financeiro', icon: '💳' },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-badge" />
        <div>
          <h1>Mundo 3D<br/>Gestão</h1>
          <div className="brand-subtitle">V3.2 integrada • CRUD local</div>
        </div>
      </div>

      <div className="sidebar-card">
        Central operacional e comercial com abas interligadas e lógica funcional entre produção, vendas, clientes e financeiro.
      </div>

      <nav>
        {links.map((item, index) => {
          if (item.title) return <div className="sidebar-title" key={`${item.title}-${index}`}>{item.title}</div>;
          return (
            <div className="nav-list" key={item.href}>
              <Link href={item.href} className={`nav-item ${pathname === item.href ? 'active' : ''}`}>
                <span className="nav-emoji">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-card">
        <strong>Como funciona:</strong><br/>
        Tudo fica salvo no navegador via localStorage. As páginas compartilham os mesmos dados e atualizam os dashboards.
      </div>
    </aside>
  );
}
