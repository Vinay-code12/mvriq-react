import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { LEAD_GROUPS } from '../lib/data'

export default function LeadsPage() {
  const [groups, setGroups] = useState(LEAD_GROUPS)

  const remove = (id) => setGroups((p) => p.filter((g) => g.id !== id))

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 26, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Your Groups</h1>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{groups.length} contact groups</p>
        </div>
        <Button variant="primary">
          <Icon name="plus" size={14} />+ Add New Group
        </Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 16 }}>
        {groups.map((g) => (
          <Card key={g.id} hover style={{ padding: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>{g.name}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 3 }}>
              {g.contacts.toLocaleString()} Contacts
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.5 }}>{g.preview}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="ghost" style={{ flex: 1, justifyContent: 'center' }}>View</Button>
              <Button variant="danger" style={{ flex: 1, justifyContent: 'center' }} onClick={() => remove(g.id)}>Delete</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
