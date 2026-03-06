export function Input({ label, error, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label className="form-label">{label}</label>}
      <input
        className="app-input"
        style={error ? { borderColor: 'var(--danger)' } : {}}
        {...props}
      />
      {error && <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 4 }}>{error}</p>}
    </div>
  )
}

export function Textarea({ label, error, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label className="form-label">{label}</label>}
      <textarea
        className="app-textarea"
        style={error ? { borderColor: 'var(--danger)' } : {}}
        {...props}
      />
      {error && <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 4 }}>{error}</p>}
    </div>
  )
}

export function Select({ label, children, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label className="form-label">{label}</label>}
      <select className="app-input" {...props}>{children}</select>
    </div>
  )
}
