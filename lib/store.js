'use client';

const DB_KEY = 'mundo3d_v32_db';
const genId = (prefix = 'id') => `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;

export const INITIAL_DB = {
  materials: [
    { id: 'mat_pla', name: 'PLA', pricePerKg: 100, variable: false, active: true },
    { id: 'mat_petg', name: 'PETG', pricePerKg: 90, variable: false, active: true },
    { id: 'mat_abs', name: 'ABS', pricePerKg: 110, variable: false, active: true },
    { id: 'mat_tpu', name: 'TPU', pricePerKg: 150, variable: false, active: true },
    { id: 'mat_var', name: 'Variável', pricePerKg: 0, variable: true, active: true },
  ],
  products: [
    { id: 'prod_01', createdAt: '2026-06-05T08:00:00.000Z', name: 'Chaveiro Bola Giratória FIFA', category: 'Chaveiro', materialId: 'mat_pla', weightG: 17.5, timeH: 1.61, manualMaterialCost: '', priceBase: 9, status: 'Ativo' },
    { id: 'prod_02', createdAt: '2026-06-05T08:03:00.000Z', name: 'Caixinha da Copa', category: 'Porta figurinhas', materialId: 'mat_pla', weightG: 103.7, timeH: 4.08, manualMaterialCost: '', priceBase: 45, status: 'Ativo' },
    { id: 'prod_03', createdAt: '2026-06-05T08:06:00.000Z', name: 'Quadro (P)', category: 'Personalizado', materialId: 'mat_var', weightG: 150, timeH: 10, manualMaterialCost: 15, priceBase: 170, status: 'Ativo' },
  ],
  machineModels: [
    { id: 'mdl_a1mini', name: 'Bambu Lab A1 Mini', areaUtil: '180x180x180', materialCompativel: 'PLA/PETG', potenciaW: 80, custoHora: 6.8 },
    { id: 'mdl_a1combo', name: 'Bambu Lab A1 Combo', areaUtil: '256x256x256', materialCompativel: 'PLA/PETG', potenciaW: 100, custoHora: 8.4 },
    { id: 'mdl_ender3', name: 'Creality Ender 3', areaUtil: '220x220x250', materialCompativel: 'PLA/PETG/TPU', potenciaW: 160, custoHora: 10.5 },
  ],
  machines: [
    { id: 'maq_01', createdAt: '2026-06-05T08:10:00.000Z', modelId: 'mdl_a1mini', status: 'Disponível', horasUso: 120, proxManutencao: 300, ultimaManutencao: '2026-05-15', observacao: '' },
    { id: 'maq_02', createdAt: '2026-06-05T08:12:00.000Z', modelId: 'mdl_a1combo', status: 'Disponível', horasUso: 260, proxManutencao: 300, ultimaManutencao: '2026-05-03', observacao: '' },
    { id: 'maq_03', createdAt: '2026-06-05T08:14:00.000Z', modelId: 'mdl_ender3', status: 'Disponível', horasUso: 180, proxManutencao: 300, ultimaManutencao: '2026-04-18', observacao: '' },
  ],
  stockItems: [
    { id: 'stk_01', createdAt: '2026-06-05T08:20:00.000Z', itemName: 'PLA Branco', unidade: 'KG', saldoAtual: 5, estoqueMinimo: 2, custoUnit: 100 },
    { id: 'stk_02', createdAt: '2026-06-05T08:22:00.000Z', itemName: 'PETG Branco', unidade: 'KG', saldoAtual: 3, estoqueMinimo: 2, custoUnit: 90 },
    { id: 'stk_03', createdAt: '2026-06-05T08:24:00.000Z', itemName: 'TPU Preto', unidade: 'KG', saldoAtual: 1, estoqueMinimo: 2, custoUnit: 150 },
  ],
  movementItems: [
    { id: 'mov_01', date: '2026-06-05', type: 'Entrada', stockItemId: 'stk_01', document: '-', qtyKg: 15, costUnit: 100, value: 1500 },
    { id: 'mov_02', date: '2026-06-05', type: 'Saída', stockItemId: 'stk_01', document: 'OP-001', qtyKg: 2, costUnit: 100, value: 200 },
  ],
  customers: [
    { id: 'cli_01', createdAt: '2026-06-05T08:50:00.000Z', code: 'CLI-001', name: 'Cliente Exemplo', category: 'Revenda', email: 'cliente@exemplo.com', phone: '(11) 99999-0001', city: 'Itupeva', status: 'Ativo' },
    { id: 'cli_02', createdAt: '2026-06-05T08:52:00.000Z', code: 'CLI-002', name: 'Cliente Personalizado', category: 'Projeto especial', email: 'personalizado@exemplo.com', phone: '(11) 99999-0002', city: 'Jundiaí', status: 'Ativo' },
    { id: 'cli_03', createdAt: '2026-06-05T08:53:00.000Z', code: 'CLI-003', name: 'Loja Parceira', category: 'B2B', email: 'loja@exemplo.com', phone: '(11) 99999-0003', city: 'Campinas', status: 'Ativo' },
  ],
  projects: [
    { id: 'prj_01', createdAt: '2026-06-05T08:27:00.000Z', code: 'PRJ-001', name: 'Kit Copa 2026', clientId: 'cli_01', productId: 'prod_02', type: 'Padrão', status: 'Ativo', description: 'Linha promocional', targetPrice: 45 },
    { id: 'prj_02', createdAt: '2026-06-05T08:29:00.000Z', code: 'PRJ-002', name: 'Quadro Personalizado', clientId: 'cli_02', productId: 'prod_03', type: 'Personalizado', status: 'Em desenvolvimento', description: 'Projeto sob encomenda', targetPrice: 170 },
  ],
  productionOrders: [
    { id: 'op_01', createdAt: '2026-06-05T08:31:00.000Z', number: 'OP-001', productId: 'prod_01', projectId: '', clientId: 'cli_01', machineId: 'maq_01', quantity: 50, dueDate: '2026-06-12', status: 'Planejada', materialStockId: 'stk_01', consumoKg: 2 },
    { id: 'op_02', createdAt: '2026-06-05T08:33:00.000Z', number: 'OP-002', productId: 'prod_02', projectId: 'prj_01', clientId: 'cli_01', machineId: 'maq_02', quantity: 20, dueDate: '2026-06-15', status: 'Em andamento', materialStockId: 'stk_02', consumoKg: 1 },
    { id: 'op_03', createdAt: '2026-06-05T08:35:00.000Z', number: 'OP-003', productId: 'prod_03', projectId: 'prj_02', clientId: 'cli_02', machineId: 'maq_03', quantity: 5, dueDate: '2026-06-18', status: 'Planejada', materialStockId: 'stk_03', consumoKg: 0.7 },
    { id: 'op_04', createdAt: '2026-06-05T08:36:00.000Z', number: 'OP-004', productId: 'prod_02', projectId: 'prj_01', clientId: 'cli_03', machineId: 'maq_02', quantity: 15, dueDate: '2026-06-20', status: 'Planejada', materialStockId: 'stk_01', consumoKg: 0.8 },
  ],
  priceQuotes: [
    { id: 'pq_01', createdAt: '2026-06-05T08:40:00.000Z', productId: 'prod_01', machineId: 'maq_01', extraCost: 1.5, overhead: 2, targetMargin: 30, salePrice: 9 },
    { id: 'pq_02', createdAt: '2026-06-05T08:41:00.000Z', productId: 'prod_02', machineId: 'maq_02', extraCost: 4, overhead: 5, targetMargin: 40, salePrice: 45 },
    { id: 'pq_03', createdAt: '2026-06-05T08:42:00.000Z', productId: 'prod_03', machineId: 'maq_03', extraCost: 8, overhead: 10, targetMargin: 55, salePrice: 170 },
  ],
  leads: [
    { id: 'lead_01', createdAt: '2026-06-05T09:00:00.000Z', code: 'LED-001', name: 'Lead Copa', source: 'Instagram', stage: 'Novo contato', expectedValue: 450, nextAction: 'Enviar catálogo' },
    { id: 'lead_02', createdAt: '2026-06-05T09:02:00.000Z', code: 'LED-002', name: 'Lead Revenda', source: 'Feira', stage: 'Qualificado', expectedValue: 900, nextAction: 'Montar proposta' },
    { id: 'lead_03', createdAt: '2026-06-05T09:03:00.000Z', code: 'LED-003', name: 'Lead Quadro', source: 'Indicação', stage: 'Orçamento enviado', expectedValue: 170, nextAction: 'Follow-up' },
  ],
  orders: [
    { id: 'ped_01', createdAt: '2026-06-05T09:10:00.000Z', number: 'PED-001', clientId: 'cli_01', productId: 'prod_02', projectId: 'prj_01', quantity: 10, unitPrice: 45, total: 450, status: 'Aprovado', orderDate: '2026-06-05', dueDate: '2026-06-15' },
    { id: 'ped_02', createdAt: '2026-06-05T09:11:00.000Z', number: 'PED-002', clientId: 'cli_02', productId: 'prod_03', projectId: 'prj_02', quantity: 1, unitPrice: 170, total: 170, status: 'Em produção', orderDate: '2026-06-05', dueDate: '2026-06-18' },
    { id: 'ped_03', createdAt: '2026-06-05T09:12:00.000Z', number: 'PED-003', clientId: 'cli_03', productId: 'prod_01', projectId: '', quantity: 30, unitPrice: 9, total: 270, status: 'Aprovado', orderDate: '2026-06-05', dueDate: '2026-06-17' },
  ],
  customerGuides: [
    { id: 'guide_01', clientId: 'cli_01', script: 'Manter contato quinzenal e oferecer kits sazonais.', stage: 'Relacionamento', notes: 'Cliente com boa recorrência.' },
    { id: 'guide_02', clientId: 'cli_02', script: 'Confirmar aprovação do layout antes da produção.', stage: 'Projeto Especial', notes: 'Produto personalizado.' },
  ],
  financialEntries: [
    { id: 'fin_01', createdAt: '2026-06-05T09:20:00.000Z', code: 'FIN-001', date: '2026-06-05', type: 'Receita', category: 'Pedido', clientId: 'cli_01', orderId: 'ped_01', description: 'Pedido PED-001', value: 450, status: 'Previsto' },
    { id: 'fin_02', createdAt: '2026-06-05T09:21:00.000Z', code: 'FIN-002', date: '2026-06-05', type: 'Receita', category: 'Pedido', clientId: 'cli_02', orderId: 'ped_02', description: 'Pedido PED-002', value: 170, status: 'Previsto' },
    { id: 'fin_03', createdAt: '2026-06-05T09:22:00.000Z', code: 'FIN-003', date: '2026-06-05', type: 'Despesa', category: 'Matéria-prima', clientId: '', orderId: '', description: 'Compra PLA', value: 180, status: 'Pago' },
  ],
};

export function getDB() {
  if (typeof window === 'undefined') return INITIAL_DB;
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_DB));
    return INITIAL_DB;
  }
  try {
    return { ...INITIAL_DB, ...JSON.parse(raw) };
  } catch {
    localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_DB));
    return INITIAL_DB;
  }
}

export function saveDB(db) { if (typeof window !== 'undefined') localStorage.setItem(DB_KEY, JSON.stringify(db)); }
export function resetDB() {
  if (typeof window === 'undefined') return INITIAL_DB;
  localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_DB));
  return INITIAL_DB;
}

export function moneyBR(v) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(v || 0)); }
export function pctBR(v) { return `${Number(v || 0).toFixed(1)}%`; }
export function computeMaterialCost(product, materials) {
  const material = materials.find((m) => m.id === product?.materialId);
  if (!material) return 0;
  if (material.variable) return Number(product.manualMaterialCost || 0);
  return (Number(product.weightG || 0) / 1000) * Number(material.pricePerKg || 0);
}
export function getVisualCode(index, prefix, digits = 3) { return `${prefix}-${String(index + 1).padStart(digits, '0')}`; }
export function getProductSku(index) { return getVisualCode(index, 'SKU'); }
export function getStockCode(index) { return getVisualCode(index, 'MAT'); }
export function getMachineName(index) { return `Impressora - ${String(index + 1).padStart(2, '0')}`; }
export function getClientCode(index) { return getVisualCode(index, 'CLI'); }
export function getProjectCode(index) { return getVisualCode(index, 'PRJ'); }
export function getOrderCode(index) { return getVisualCode(index, 'PED'); }
export function getLeadCode(index) { return getVisualCode(index, 'LED'); }
export function getFinanceCode(index) { return getVisualCode(index, 'FIN'); }
export function getOPNumber(index) { return getVisualCode(index, 'OP'); }
export function sortCreated(items = []) { return [...items].sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0)); }
export function getStockStatus(item) {
  const saldo = Number(item.saldoAtual || 0);
  const minimo = Number(item.estoqueMinimo || 0);
  if (saldo <= 0) return { label: 'Sem estoque', tone: 'danger' };
  if (saldo <= minimo) return { label: 'Repor', tone: 'warning' };
  return { label: 'Disponível', tone: 'success' };
}
export function getMaintenanceStatus(machine) {
  const ratio = Number(machine.horasUso || 0) / Math.max(1, Number(machine.proxManutencao || 0));
  if (machine.status === 'Em manutenção') return { label: 'Em manutenção', tone: 'info', progress: 100 };
  if (ratio >= 1) return { label: 'Vencida', tone: 'danger', progress: 100 };
  if (ratio >= 0.8) return { label: 'Próxima', tone: 'warning', progress: Math.round(ratio * 100) };
  return { label: 'Em dia', tone: 'success', progress: Math.round(ratio * 100) };
}
export function upsertById(list, item) { return list.some((r) => r.id === item.id) ? list.map((r) => r.id === item.id ? item : r) : [...list, item]; }
export function removeById(list, id) { return list.filter((r) => r.id !== id); }
export function newId(prefix) { return genId(prefix); }
export function touchCreatedAt(item) { return item.createdAt ? item : { ...item, createdAt: new Date().toISOString() }; }
export function byId(items, id) { return (items || []).find((item) => item.id === id); }
export function nameById(items, id, field = 'name') { return byId(items, id)?.[field] || '-'; }
export function getProductSalePrice(db, productId) {
  const quote = (db.priceQuotes || []).find((q) => q.productId === productId);
  if (quote) return Number(quote.salePrice || 0);
  return Number(byId(db.products, productId)?.priceBase || 0);
}
export function getProductCostTotal(db, productId, machineId) {
  const product = byId(db.products, productId);
  if (!product) return 0;
  const matCost = computeMaterialCost(product, db.materials);
  const machine = byId(db.machines, machineId);
  const model = machine ? byId(db.machineModels, machine.modelId) : null;
  const machineCost = Number(product.timeH || 0) * Number(model?.custoHora || 0);
  const quote = (db.priceQuotes || []).find((q) => q.productId === productId);
  const extra = Number(quote?.extraCost || 0) + Number(quote?.overhead || 0);
  return matCost + machineCost + extra;
}
export function getOrderStatusTone(status) {
  if (['Aprovado', 'Faturado', 'Pago', 'Entregue'].includes(status)) return 'success';
  if (['Em produção', 'Em negociação'].includes(status)) return 'info';
  if (['Cancelado', 'Perdido'].includes(status)) return 'danger';
  return 'warning';
}
export function dashboardMetrics(db) {
  const receita = (db.orders || []).filter((o) => o.status !== 'Cancelado').reduce((acc, row) => acc + Number(row.total || 0), 0);
  const despesas = (db.financialEntries || []).filter((f) => f.type === 'Despesa').reduce((acc, row) => acc + Number(row.value || 0), 0);
  const lucro = receita - despesas;
  const opsAbertas = (db.productionOrders || []).filter((op) => !['Concluída', 'Cancelada'].includes(op.status)).length;
  const leadsAbertos = (db.leads || []).filter((lead) => !['Fechado', 'Perdido'].includes(lead.stage)).length;
  return { receita, despesas, lucro, opsAbertas, leadsAbertos };
}
