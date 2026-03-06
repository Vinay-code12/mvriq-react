import Card from '../components/ui/Card'
import { INTEGRATIONS } from '../lib/data'

export default function IntegrationsPage() {
  return (
    <div className="content-inner animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--accent)', margin: '0 0 8px' }}>
          Powerful Integrations
        </h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
          Connect MAVRIQ with your existing tools and automate everything.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(175px,1fr))', gap: 16, maxWidth: 920, margin: '0 auto' }}>
        {INTEGRATIONS.map((int) => (
          <Card key={int.name} hover style={{ padding: 26, textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>{int.emoji}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 5 }}>{int.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{int.desc}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}
