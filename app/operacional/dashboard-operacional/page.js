'use client';

import { useEffect, useState } from 'react';
import AppShell from '@/components/AppShell';
import Hero from '@/components/Hero';
import StatCard from '@/components/StatCard';
import { getDB, getMaintenanceStatus, getStockStatus } from '@/lib/store';

export default function DashboardOperacionalPage() {
  const [db, setDb] = useState(getDB());
  useEffect(() => setDb(getDB()), []);

  return (
    <AppShell>
      <Hero kicker="Operacional" title="Dashboard Operacional" description="Leitura direta da produção, máquinas, estoque e fila de ordens." />
      <section className="section">
        <div className="cards-grid">
          <StatCard title="Produtos Ativos" value={db.products.filter((p) => p.status === 'Ativo').length} description="Cadastro mestre" icon="📦" />
          <StatCard title="Máquinas" value={db.machines.length} description="Parque produtivo" icon="🖨️" iconBg="#eef7ec" iconColor="#17803d" />
          <StatCard title="Estoque em atenção" value={db.stockItems.filter((i) => getStockStatus(i).tone !== 'success').length} description="Reposição ou falta" icon="⚠️" iconBg="#fff2d7" iconColor="#a16207" />
          <StatCard title="OPs abertas" value={db.productionOrders.filter((o) => !['Concluída', 'Cancelada'].includes(o.status)).length} description="Produção pendente" icon="🏭" iconBg="#e8f0ff" iconColor="#1d4ed8" />
        </div>
      </section>
      <section className="section split-grid">
        <div className="surface panel">
          <h3 className="section-title">Ordens recentes</h3>
          <div className="kpi-list">
            {db.productionOrders.slice(0, 4).map((op) => (
              <div key={op.id} className="kpi-item"><span>{op.number}</span><span className="small-value">{op.status}</span></div>
            ))}
          </div>
        </div>
        <div className="surface panel">
          <h3 className="section-title">Manutenção</h3>
          <div className="kpi-list">
            {db.machines.map((machine, index) => {
              const st = getMaintenanceStatus(machine);
              return <div key={machine.id} className="kpi-item"><span>Impressora - {String(index + 1).padStart(2, '0')}</span><span className={`badge ${st.tone} dot`}>{st.label}</span></div>;
            })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
