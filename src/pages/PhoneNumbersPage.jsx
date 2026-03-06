import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function PhoneNumbersPage() {
  const [agentId, setAgentId] = useState('')
  const [phone, setPhone] = useState('')

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 20 }}>
        <Card style={{ padding: 36, maxWidth: 480, width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>📞</div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', margin: 0 }}>
              Assign Phone Number to Agent
            </h2>
          </div>

          <Select label="Select Agent" value={agentId} onChange={(e) => setAgentId(e.target.value)}>
            <option value="">— Select Agent —</option>
            {SEED_AGENTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </Select>

          <Select label="Select Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)}>
            <option value="">— Select Number —</option>
            <option value="+91 7989288566">+91 7989288566</option>
            <option value="+91 9876543210">+91 9876543210</option>
            <option value="+1 415 555 0100">+1 415 555 0100</option>
          </Select>

          <Button variant="primary" full>
            Assign Number
          </Button>
        </Card>
      </div>
    </div>
  )
}
