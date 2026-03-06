export default function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        className="logo-gradient"
        style={{
          width: 36, height: 36, borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 900, fontSize: 17, flexShrink: 0,
          letterSpacing: '-0.5px',
        }}
      >
        M
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.4px' }}>
          MAVRIQ AI
        </div>
        <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 1 }}>Dashboard</div>
      </div>
    </div>
  )
}
