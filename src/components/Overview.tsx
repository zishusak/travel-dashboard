import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts'
import StatCard from './StatCard'
import { revenueData, providerData, recentBookings, apiMetrics } from '../data/mockData'

const STATUS_COLOR: Record<string, string> = {
  confirmed: 'var(--green)',
  pending:   'var(--orange)',
  failed:    'var(--red)',
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg3)', border: '1px solid var(--border)',
      borderRadius: 8, padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: 12,
    }}>
      <div style={{ color: 'var(--text-3)', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ color: p.color, display: 'flex', gap: 8 }}>
          <span>{p.name}:</span>
          <span style={{ color: 'var(--text)' }}>
            {p.name === 'revenue' || p.name === 'target' ? `$${p.value.toLocaleString()}` : p.value}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Overview() {
  return (
    <div style={{ padding: '32px 36px', maxWidth: 1200 }}>
      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>
          Operations Overview
        </h1>
        <p style={{ color: 'var(--text-2)', marginTop: 4, fontSize: 13 }}>
          Real-time metrics — Smart Travel LLC · Dubai, UAE
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        <StatCard label="TOTAL REVENUE" value="$759.1K" change={18.4} sub="vs last year" delay={1} />
        <StatCard label="BOOKINGS (YTD)" value="6,638" change={22.1} sub="total trips" accent="var(--blue)" delay={2} />
        <StatCard label="AVG RESPONSE TIME" value="47ms" change={-52.3} sub="with Redis cache" accent="var(--green)" delay={3} />
        <StatCard label="PAYMENT SUCCESS" value="97.4%" change={2.1} sub="Stripe + Tabby" accent="var(--orange)" delay={4} />
      </div>

      {/* Revenue chart */}
      <div className="fade-up fade-up-2" style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', padding: '24px', marginBottom: 20,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700 }}>Revenue vs Target</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>Monthly performance · 2024</div>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 12 }}>
            {[{ color: 'var(--accent)', label: 'Revenue' }, { color: 'var(--text-3)', label: 'Target' }].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)' }}>
                <span style={{ width: 8, height: 2, background: l.color, display: 'inline-block', borderRadius: 1 }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#e8ff47" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#e8ff47" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="target" stroke="rgba(255,255,255,0.15)" strokeWidth={1} fill="none" strokeDasharray="4 4" name="target" />
            <Area type="monotone" dataKey="revenue" stroke="#e8ff47" strokeWidth={2} fill="url(#revGrad)" name="revenue" dot={false} activeDot={{ r: 4, fill: '#e8ff47', strokeWidth: 0 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Recent bookings */}
        <div className="fade-up fade-up-3" style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '24px',
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>
            Recent Bookings
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {recentBookings.map(b => (
              <div key={b.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 8,
                transition: 'background 0.15s',
              }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-3)', width: 80, flexShrink: 0 }}>{b.id}</span>
                <span style={{ flex: 1, fontSize: 13 }}>{b.route}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)' }}>${b.amount}</span>
                <span style={{
                  fontSize: 10, fontFamily: 'var(--font-mono)', padding: '2px 8px',
                  borderRadius: 4, background: `rgba(${b.status === 'confirmed' ? '77,255,180' : b.status === 'pending' ? '255,159,77' : '255,94,94'},0.1)`,
                  color: STATUS_COLOR[b.status], flexShrink: 0,
                }}>{b.status}</span>
                <span style={{ fontSize: 11, color: 'var(--text-3)', flexShrink: 0, width: 60, textAlign: 'right' }}>{b.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Provider split */}
        <div className="fade-up fade-up-4" style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '24px',
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>
            GDS Provider Split
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <PieChart width={180} height={180}>
              <Pie data={providerData} cx={85} cy={85} innerRadius={52} outerRadius={82} paddingAngle={3} dataKey="value" strokeWidth={0}>
                {providerData.map((entry, i) => <Cell key={i} fill={entry.color} opacity={0.9} />)}
              </Pie>
            </PieChart>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {providerData.map(p => (
              <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>{p.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{p.value}%</span>
                <div style={{ width: 60, height: 4, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ width: `${p.value}%`, height: '100%', background: p.color, borderRadius: 2 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* API response time chart */}
      <div className="fade-up fade-up-5" style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', padding: '24px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700 }}>API Response Time + Cache Hit Rate</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>Today · Redis caching impact visible post-08:00</div>
          </div>
          <div style={{
            fontSize: 11, fontFamily: 'var(--font-mono)',
            color: 'var(--green)', background: 'var(--green-dim)',
            padding: '4px 10px', borderRadius: 6,
          }}>● LIVE</div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={apiMetrics}>
            <defs>
              <linearGradient id="apiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#4d9fff" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#4d9fff" stopOpacity={0}   />
              </linearGradient>
              <linearGradient id="cacheGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#4dffb4" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#4dffb4" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left"  tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}ms`} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill: 'var(--text-3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Area yAxisId="left"  type="monotone" dataKey="responseMs" stroke="#4d9fff" strokeWidth={1.5} fill="url(#apiGrad)"   name="responseMs" dot={false} />
            <Area yAxisId="right" type="monotone" dataKey="cacheHit"   stroke="#4dffb4" strokeWidth={1.5} fill="url(#cacheGrad)" name="cacheHit"   dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
