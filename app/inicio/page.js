'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import AppShell from '@/components/AppShell';
import Hero from '@/components/Hero';
import StatCard from '@/components/StatCard';
import { dashboardMetrics, getDB, getMaintenanceStatus, getStockStatus, moneyBR } from '@/lib/store';

export default function InicioPage() {
  const [db, setDb] = useState(getDB());
  useEffect(() => setDb(getDB()), []);
  const metrics = dashboardMetrics(db);

  return (
    <AppShell>
      <Hero
        kicker="Versão V3.2"
        title="Início"
        description="Tela de entrada com visão executiva e conexão lógica entre as áreas operacional e comercial."
        actions={
          <>
            <Link href="/operacional/produtos" className="btn">Novo Produto</Link>
            <Link href="/operacional/ordens-producao" className="btn-ghost">Nova O.P.</Link>
            <Link href="/operacional/mov-estoque" className="btn-ghost">Movimentar Estoque</Link>
            <Link href="/comercial/pedidos" className="btn-ghost">Novo Pedido</Link>
          </>
        }
      />

      <section className="section">
        <h3 className="section-title">Dashboard Geral</h3>
        <div className="cards-grid">
          <StatCard title="Receita" value={moneyBR(metrics.receita)} description="Total vendido" icon="R$" iconBg="#e7f7ea" iconColor="#12743b" toneClass="green" />
          <StatCard title="Lucro" value={moneyBR(metrics.lucro)} description="Resultado estimado" icon="↗" iconBg="#fff2d7" iconColor="#a16207" toneClass="orange" />
          <StatCard title="OPs Abertas" value={metrics.opsAbertas} description="Backlog operacional" icon="OP" iconBg="#e8f0ff" iconColor="#1d4ed8" toneClass="blue" />
          <StatCard title="Leads Abertos" value={metrics.leadsAbertos} description="Pipeline comercial" icon="L" iconBg="#fdeaea" iconColor="#c03535" toneClass="red" />
        </div>
      </section>

      <section className="section split-grid">
        <div className="surface panel">
          <h3 className="section-title">Ações rápidas</h3>
          <div className="quick-grid">
            <Link href="/operacional/ordens-producao" className="quick-link"><div className="mini-icon" style={{ background:'#eef7ec', color:'#17803d' }}>🏭</div><h3>Ordens Produção</h3><p>Controle de O.P., máquinas, material e prazo.</p></Link>
            <Link href="/comercial/pedidos" className="quick-link"><div className="mini-icon" style={{ background:'#fff2d7', color:'#a16207' }}>🧾</div><h3>Pedidos</h3><p>Pedidos conectados a clientes, projetos e financeiro.</p></Link>
            <Link href="/operacional/precificacao" className="quick-link"><div className="mini-icon" style={{ background:'#e8f0ff', color:'#1d4ed8' }}>💰</div><h3>Precificação</h3><p>Custo total, preço sugerido e margem real.</p></Link>
          </div>
        </div>

        <div className="stack">
          <div className="surface panel">
            <h3 className="section-title">Alertas rápidos</h3>
            <div className="kpi-list">
              <div className="kpi-item"><span>Estoque em atenção</span><span className="small-value">{db.stockItems.filter((i) => getStockStatus(i).tone !== 'success').length}</span></div>
              <div className="kpi-item"><span>Máquinas em atenção</span><span className="small-value">{db.machines.filter((i) => getMaintenanceStatus(i).tone !== 'success').length}</span></div>
              <div className="kpi-item"><span>Pedidos em produção</span><span className="small-value">{db.orders.filter((o) => o.status === 'Em produção').length}</span></div>
              <div className="kpi-item"><span>Projetos ativos</span><span className="small-value">{db.projects.filter((p) => p.status !== 'Arquivado').length}</span></div>
            </div>
          </div>
          <div className="surface panel">
            <h3 className="section-title">Divisões</h3>
            <div className="note"><strong>Operacional</strong> alimenta produção, estoque, O.P. e custos. <strong>Comercial</strong> usa a mesma base para clientes, pedidos, pipeline e financeiro.</div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
