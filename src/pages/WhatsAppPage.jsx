import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const SOLUTIONS = [
  {
    title: 'WhatsApp Bulk Message Sender', emoji: '🌐', variant: 'success', cta: 'View Steps',
    desc: 'Send bulk WhatsApp messages safely using WhatsApp Web and a Chrome extension.',
    features: ['No API required', 'Works on WhatsApp Web', 'Interval-based safe sending'],
  },
  {
    title: 'WhatsApp AI Agent', emoji: '🤖', variant: 'primary', cta: 'Get Started',
    desc: 'Automate WhatsApp conversations using official Meta APIs and AI.',
    features: ['Official Meta WhatsApp API', 'AI-powered auto replies', 'Scalable & business ready'],
  },
]

export default function WhatsAppPage() {
  return (
    <div className="content-inner animate-fade-in">
      <h1 className="page-title">🚀 WhatsApp Solutions</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 28 }}>
        Choose the WhatsApp service that best fits your business needs.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20, maxWidth: 800 }}>
        {SOLUTIONS.map((s) => (
          <Card key={s.title} hover style={{ padding: 26 }}>
            <div style={{ fontSize: 30, marginBottom: 12 }}>{s.emoji}</div>
            <div className="section-title" style={{ marginBottom: 8 }}>{s.title}</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>{s.desc}</p>
            <ul style={{ paddingLeft: 18, marginBottom: 20 }}>
              {s.features.map((f) => (
                <li key={f} style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 5 }}>{f}</li>
              ))}
            </ul>
            <Button variant={s.variant}>{s.cta}</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
