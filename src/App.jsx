import { useState } from 'react'
import { useTheme } from './hooks/useTheme'
import Sidebar from './components/layout/Sidebar'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Pages
import DashboardPage     from './pages/DashboardPage'
import MyAgentsPage      from './pages/MyAgentsPage'
import AnalyticsPage     from './pages/AnalyticsPage'
import PhoneNumbersPage  from './pages/PhoneNumbersPage'
import LeadsPage         from './pages/LeadsPage'
import CallHistoryPage   from './pages/CallHistoryPage'
import MeetingsPage      from './pages/MeetingsPage'
import EmailsPage        from './pages/EmailsPage'
import WhatsAppPage      from './pages/WhatsAppPage'
import WidgetsPage       from './pages/WidgetsPage'
import AgentLeadsPage    from './pages/AgentLeadsPage'
import IntegrationsPage  from './pages/IntegrationsPage'
import SettingsPage      from './pages/SettingsPage'

const PAGE_MAP = {
  dashboard:    <DashboardPage />,
  agents:       <MyAgentsPage />,
  analytics:    <AnalyticsPage />,
  phone:        <PhoneNumbersPage />,
  leads:        <LeadsPage />,
  calls:        <CallHistoryPage />,
  meetings:     <MeetingsPage />,
  emails:       <EmailsPage />,
  whatsapp:     <WhatsAppPage />,
  widgets:      <WidgetsPage />,
  agentleads:   <AgentLeadsPage />,
  integrations: <IntegrationsPage />,
  settings:     <SettingsPage />,
}

export default function App() {
  const { dark, toggle } = useTheme()
  const [page, setPage] = useState('dashboard')
  const [sideOpen, setSideOpen] = useState(true)

  return (
    <div className="app-bg" style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <Sidebar page={page} setPage={setPage} open={sideOpen} />

      {/* Navbar */}
      <Navbar
        dark={dark}
        toggleTheme={toggle}
        sideOpen={sideOpen}
        setSideOpen={setSideOpen}
      />

      {/* Main content area */}
      <main
        className="main-content"
        style={{ marginLeft: sideOpen ? 'var(--sidebar-width)' : 0 }}
      >
        {PAGE_MAP[page] ?? <DashboardPage />}
        <Footer />
      </main>
    </div>
  )
}
