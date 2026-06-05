'use client';

import { useEffect, useMemo, useState } from 'react';
import AppShell from '@/components/AppShell';
import Hero from '@/components/Hero';
import StatCard from '@/components/StatCard';
import BarPanel from '@/components/BarPanel';
import { dashboardMetrics, getDB, moneyBR } from '@/lib/store';

export default function DashboardGeralPage() {
  const [db, setDb] = useState(getDB());
  useEffect(() => setDb(getDB()), []);
  const metrics = dashboardMetrics(db);

  const pedidos = useMemo(() => ({
    Aprovado: db.orders.filter((o) => o.status === 'Aprovado').length,
    'Em produção': db.orders.filter((o) => o.status === 'Em produção').length,
    Entregue: db.orders.filter((o) => o.status === 'Entregue').length,
    Cancelado: db.orders.filter((o) => o.status === 'Cancelado').length,
  }), [db]);

  const pipeline = useMemo(() => ({
    'Novo contato': db.leads.filter((l) => l.stage === 'Novo contato').length,
    Qualificado: db.leads.filter((l) => l.stage === 'Qualificado').length,
    'Orçamento enviado': db.leads.filter((l) => l.stage === 'Orçamento enviado').length,
    Negociação: db.leads.filter((l) => l.stage === 'Negociação').length,
  }), [db]);

  const operacao = useMemo(() => ({
    Planejada: db.productionOrders.filter((o) => o.status === 'Planejada').length,
    'Em andamento': db.productionOrders.filter((o) => o.status === 'Em andamento').length,
    Aguardando: db.productionOrders.filter((o) => o.status === 'Aguardando').length,
    Concluída: db.productionOrders.filter((o) => o.status === 'Concluída').length,
  }), [db]);

  return (
    <AppShell>
      <Hero kicker="Visão Executiva" title="Dashboard Geral" description="Aqui os indicadores reagem ao que você cadastrar, editar ou excluir nas abas do sistema." />

      <section className="section">
        <div className="cards-grid">
          <StatCard title="Receita" value={moneyBR(metrics.receita)} description="Total vendido" icon="R$" iconBg="#e7f7ea" iconColor="#12743b" toneClass="green" />
          <StatCard title="Lucro" value={moneyBR(metrics.lucro)} description="Resultado estimado" icon="↗" iconBg="#fff2d7" iconColor="#a16207" toneClass="orange" />
          <StatCard title="OPs Abertas" value={metrics.opsAbertas} description="Backlog operacional" icon="OP" iconBg="#e8f0ff" iconColor="#1d4ed8" toneClass="blue" />
          <StatCard title="Leads Abertos" value={metrics.leadsAbertos} description="Pipeline comercial" icon="L" iconBg="#fdeaea" iconColor="#c03535" toneClass="red" />
        </div>
      </section>

      <section className="section split-even">
        <BarPanel title="Pedidos" subtitle="Fluxo comercial" data={pedidos} />
        <BarPanel title="Pipeline Comercial" subtitle="Leads por etapa" data={pipeline} />
      </section>

      <section className="section split-even">
        <BarPanel title="Operação" subtitle="Status da produção" data={operacao} />
        <div className="surface panel">
          <h3 className="section-title">Resumo cruzado</h3>
          <div className="kpi-list">
            <div className="kpi-item"><span>Clientes ativos</span><span className="small-value">{db.customers.filter((c) => c.status === 'Ativo').length}</span></div>
            <div className="kpi-item"><span>Projetos ativos</span><span className="small-value">{db.projects.filter((p) => p.status !== 'Arquivado').length}</span></div>
            <div className="kpi-item"><span>Produtos ativos</span><span className="small-value">{db.products.filter((p) => p.status === 'Ativo').length}</span></div>
            <div className="kpi-item"><span>Lançamentos financeiros</span><span className="small-value">{db.financialEntries.length}</span></div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
