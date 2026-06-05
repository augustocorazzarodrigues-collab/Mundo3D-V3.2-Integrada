export default function BarPanel({ title, subtitle, data = {} }) {
  const values = Object.values(data);
  const max = Math.max(1, ...values);
  return (
    <div className="surface panel">
      <div className="mini-row" style={{ justifyContent: 'space-between' }}>
        <h3 className="section-title" style={{ marginBottom: 0 }}>{title}</h3>
        <div className="subtle">{subtitle}</div>
      </div>
      <div style={{ marginTop: 10 }}>
        {Object.entries(data).map(([label, value]) => (
          <div className="bar-row" key={label}>
            <div>{label}</div>
            <div className="bar"><span style={{ width: `${(Number(value || 0) / max) * 100}%` }} /></div>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
