export default function Toggle({ on, onChange }) {
  return (
    <button
      type="button"
      className="toggle-track"
      style={{ background: on ? 'var(--accent)' : 'var(--border)' }}
      onClick={() => onChange(!on)}
      aria-checked={on}
      role="switch"
    >
      <div className="toggle-thumb" style={{ left: on ? 19 : 3 }} />
    </button>
  )
}
