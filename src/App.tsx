import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Overview from './components/Overview'
import Routes from './components/Routes'
import Placeholder from './components/Placeholder'

const PAGES: Record<string, JSX.Element> = {
  overview:  <Overview />,
  routes:    <Routes />,
  bookings:  <Placeholder title="Bookings" description="Full booking management with search, filters, and status updates. Integrates with Amadeus/Sabre/TBO booking APIs." />,
  providers: <Placeholder title="GDS Providers" description="Provider health monitoring, response time tracking, and failover status for Amadeus, Sabre, TBO and Webbeds." />,
  api:       <Placeholder title="API Monitor" description="Real-time endpoint monitoring, error rates, cache hit ratios per route, and Redis memory usage." />,
  payments:  <Placeholder title="Payments" description="Stripe + Tabby transaction log, reconciliation reports, refund management and PCI-DSS compliance status." />,
}

export default function App() {
  const [page, setPage] = useState('overview')

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar active={page} onChange={setPage} />
      <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}>
        {PAGES[page]}
      </main>
    </div>
  )
}
