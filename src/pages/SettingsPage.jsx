import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { Input, Select } from '../components/ui/Input'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: 'Suhasini',
      email: 'suhasini@mavriq.co.in',
      org: 'MAVRIQ AI',
      timezone: 'Asia/Kolkata',
    },
  })

  const onSubmit = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="content-inner animate-fade-in">
      <h1 className="page-title">Settings</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 26 }}>
        Manage your account preferences and plan details.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 24, maxWidth: 860 }}>
        {/* Profile */}
        <Card style={{ padding: 24 }}>
          <div className="section-title" style={{ marginBottom: 20 }}>Profile Settings</div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input label="Full Name" {...register('name')} />
            <Input label="Email Address" type="email" {...register('email')} />
            <Input label="Organization" {...register('org')} />
            <Select label="Timezone" {...register('timezone')}>
              <option>Asia/Kolkata</option>
              <option>America/New_York</option>
              <option>Europe/London</option>
              <option>Asia/Singapore</option>
            </Select>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Button type="submit" variant="primary">
                <Icon name="save" size={13} />Save Changes
              </Button>
              {saved && (
                <span style={{ fontSize: 13, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Icon name="check" size={13} />Saved!
                </span>
              )}
            </div>
          </form>
        </Card>

        {/* Credits */}
        <Card style={{ padding: 24 }}>
          <div className="section-title" style={{ marginBottom: 20 }}>Credits & Plan</div>
          <div style={{ background: 'var(--accent-light)', borderRadius: 10, padding: '16px 18px', marginBottom: 18 }}>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginBottom: 3 }}>Current Plan</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent)' }}>Pro Plan</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>10,000 credits / month</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
            {[['Total Credits','10,000'], ['Used Credits','198,437'], ['Remaining','0'], ['Active Agents','5']].map(([l,v]) => (
              <div key={l} style={{ padding: '12px 14px', background: 'var(--surface-hover)', borderRadius: 8 }}>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 3 }}>{l}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>{v}</div>
              </div>
            ))}
          </div>
          <Button variant="primary" full>Upgrade Plan</Button>
        </Card>
      </div>
    </div>
  )
}
