'use client';

import { useEffect, useMemo, useState } from 'react';
import AppShell from '@/components/AppShell';
import Hero from '@/components/Hero';
import {
  computeMaterialCost, getDB, getProductSku, moneyBR, newId, removeById, resetDB,
  saveDB, sortCreated, touchCreatedAt, upsertById,
} from '@/lib/store';

const emptyForm = { id:'', name:'', category:'', materialId:'mat_pla', weightG:'', timeH:'', manualMaterialCost:'', priceBase:'', status:'Ativo' };

export default function ProdutosPage() {
  const [db, setDb] = useState(getDB());
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState('');
  const [newMaterialName, setNewMaterialName] = useState('');
  const [newMaterialPrice, setNewMaterialPrice] = useState('');

  useEffect(() => setDb(getDB()), []);
  const products = useMemo(() => sortCreated(db.products), [db.products]);
  const materials = db.materials.filter((m) => m.active !== false);
  const selectedMaterial = materials.find((m) => m.id === form.materialId);
  const currentCost = computeMaterialCost(form, db.materials);
  const filtered = useMemo(() => products.filter((item) => [item.name, item.category, db.materials.find((m) => m.id === item.materialId)?.name || ''].join(' ').toLowerCase().includes(search.toLowerCase())), [products, db.materials, search]);

  const sync = (next) => { setDb(next); saveDB(next); };
  function saveProduct(e) {
    e.preventDefault();
    const item = touchCreatedAt({
      ...form,
      id: form.id || newId('prod'),
      weightG: Number(form.weightG || 0),
      timeH: Number(form.timeH || 0),
      manualMaterialCost: selectedMaterial?.variable ? Number(form.manualMaterialCost || 0) : '',
      priceBase: Number(form.priceBase || 0),
    });
    sync({ ...db, products: upsertById(db.products, item) });
    setForm(emptyForm);
  }
  function editItem(item) { setForm({ ...item, weightG:item.weightG ?? '', timeH:item.timeH ?? '', manualMaterialCost:item.manualMaterialCost ?? '', priceBase:item.priceBase ?? '' }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function deleteItem(id) { sync({ ...db, products: removeById(db.products, id) }); if (form.id === id) setForm(emptyForm); }
  function restoreBase() { const restored = resetDB(); setDb(restored); setForm(emptyForm); }
  function addMaterial() {
    if (!newMaterialName.trim()) return;
    const material = { id: newId('mat'), name: newMaterialName.trim(), pricePerKg: Number(newMaterialPrice || 0), variable: false, active: true };
    sync({ ...db, materials: [...db.materials, material] });
    setForm((prev) => ({ ...prev, materialId: material.id }));
    setNewMaterialName(''); setNewMaterialPrice('');
  }
  function updateMaterial(id, field, value) {
    sync({ ...db, materials: db.materials.map((m) => m.id === id ? { ...m, [field]: field === 'pricePerKg' ? Number(value || 0) : value } : m) });
  }

  return (
    <AppShell>
      <Hero kicker="CRUD Real" title="Produtos" description="Cadastro mestre do operacional com SKU visual, materiais editáveis e cálculo automático de custo." />
      <section className="section split-grid">
        <div className="surface">
          <div className="panel-header">
            <div><div className="panel-title">Gerenciamento</div><div className="panel-subtitle">SKU automático, material com lista suspensa e custo calculado pelo peso.</div></div>
            <div className="inline-actions"><button className="btn" onClick={() => setForm(emptyForm)}>Novo registro</button><button className="btn-secondary long-btn" onClick={restoreBase}>Restaurar dados iniciais</button></div>
          </div>
          <div className="panel">
            <form onSubmit={saveProduct}>
              <div className="row">
                <div className="field col-2"><label>SKU</label><input value={form.id ? getProductSku(products.findIndex((p) => p.id === form.id)) : getProductSku(products.length)} disabled /></div>
                <div className="field col-4"><label>Produto</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
                <div className="field col-3"><label>Categoria</label><input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required /></div>
                <div className="field col-3"><label>Material</label><div className="material-row"><div style={{ flex: 1 }}><select value={form.materialId} onChange={(e) => setForm({ ...form, materialId: e.target.value })}>{materials.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div><button className="btn-secondary" type="button" onClick={addMaterial}>+</button></div></div>
                <div className="field col-2"><label>Peso (g)</label><input type="number" step="0.01" value={form.weightG} onChange={(e) => setForm({ ...form, weightG: e.target.value })} required /></div>
                <div className="field col-2"><label>Tempo (h)</label><input type="number" step="0.01" value={form.timeH} onChange={(e) => setForm({ ...form, timeH: e.target.value })} required /></div>
                <div className="field col-3"><label>Custo Material {selectedMaterial?.variable ? '(manual)' : '(automático)'}</label><input type="number" step="0.01" value={selectedMaterial?.variable ? form.manualMaterialCost : currentCost.toFixed(2)} onChange={(e) => setForm({ ...form, manualMaterialCost: e.target.value })} disabled={!selectedMaterial?.variable} /></div>
                <div className="field col-2"><label>Preço Base</label><input type="number" step="0.01" value={form.priceBase} onChange={(e) => setForm({ ...form, priceBase: e.target.value })} required /></div>
                <div className="field col-3"><label>Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Ativo</option><option>Inativo</option></select></div>
              </div>
              <div className="actions-row"><button className="btn" type="submit">Salvar</button><button className="btn-secondary" type="button" onClick={() => setForm(emptyForm)}>Cancelar</button></div>
            </form>
          </div>
        </div>
        <div className="surface panel">
          <h3 className="section-title">Base de materiais</h3>
          <div className="note">Valores por kg ficam editáveis aqui. Variável permanece manual.</div>
          <div className="divider" />
          <div className="stack">
            {db.materials.map((m) => (
              <div className="material-card" key={m.id}>
                <div className="mini-row"><strong style={{ flex:1 }}>{m.name}</strong><span className={`badge ${m.variable ? 'info' : 'success'}`}>{m.variable ? 'Manual' : 'Automático'}</span></div>
                <div className="row" style={{ marginTop: 10 }}>
                  <div className="field col-7"><label>Nome</label><input value={m.name} disabled={m.id === 'mat_var'} onChange={(e) => updateMaterial(m.id, 'name', e.target.value)} /></div>
                  <div className="field col-5"><label>Valor por kg</label><input type="number" step="0.01" value={m.pricePerKg} disabled={m.variable} onChange={(e) => updateMaterial(m.id, 'pricePerKg', e.target.value)} /></div>
                </div>
              </div>
            ))}
            <div className="material-card">
              <strong>Adicionar material</strong>
              <div className="row" style={{ marginTop: 10 }}>
                <div className="field col-7"><label>Nome</label><input value={newMaterialName} onChange={(e) => setNewMaterialName(e.target.value)} /></div>
                <div className="field col-5"><label>Valor por kg</label><input type="number" step="0.01" value={newMaterialPrice} onChange={(e) => setNewMaterialPrice(e.target.value)} /></div>
              </div>
              <div className="actions-row"><button className="btn-secondary" type="button" onClick={addMaterial}>Adicionar na lista</button></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface">
        <div className="table-tools"><input placeholder="Buscar na tabela..." value={search} onChange={(e) => setSearch(e.target.value)} /><div className="subtle">{filtered.length} registro(s)</div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>SKU</th><th>Produto</th><th>Categoria</th><th>Material</th><th>Peso (g)</th><th>Tempo (h)</th><th>Custo Material</th><th>Preço Base</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {filtered.map((item, index) => {
                const material = db.materials.find((m) => m.id === item.materialId);
                return (
                  <tr key={item.id}>
                    <td>{getProductSku(index)}</td><td>{item.name}</td><td>{item.category}</td><td>{material?.name || '-'}</td><td>{item.weightG}</td><td>{item.timeH}</td><td>{moneyBR(computeMaterialCost(item, db.materials))}</td><td>{moneyBR(item.priceBase)}</td><td><span className={`badge ${item.status === 'Ativo' ? 'success' : 'warning'} dot`}>{item.status}</span></td>
                    <td><div className="inline-actions"><button className="btn-secondary" type="button" onClick={() => editItem(item)}>Editar</button><button className="btn-danger" type="button" onClick={() => deleteItem(item.id)}>Excluir</button></div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
