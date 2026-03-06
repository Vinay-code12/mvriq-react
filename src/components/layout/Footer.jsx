export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '14px 28px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        2026 © Mavriq AI ·{' '}
        <a href="https://mavriq.co.in" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
          Mavriq.co.in
        </a>
      </span>
      <div style={{ display: 'flex', gap: 18 }}>
        {['About', 'Support', 'Contact Us'].map((l) => (
          <span key={l} style={{ fontSize: 12, color: 'var(--text-muted)', cursor: 'pointer' }}>
            {l}
          </span>
        ))}
      </div>
    </footer>
  )
}
