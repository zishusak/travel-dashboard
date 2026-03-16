import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { routeData } from '../data/mockData'

export default function Routes() {
  return (
    <div style={{ padding: '32px 36px', maxWidth: 1200 }}>
      <div className="fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Top Routes</h1>
        <p style={{ color: 'var(--text-2)', marginTop: 4, fontSize: 13 }}>Performance by origin–destination pair · YTD</p>
      </div>

      <div className="fade-up fade-up-1" style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', padding: '24px', marginBottom: 20,
      }}>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={routeData} layout="vertical" barCategoryGap="25%">
            <CartesianGrid stroke="rgba(255,255,255,0.04)" horizontal={false} />
            <XAxis type="number" tick={{ fill: 'var(--text-3)', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="route" tick={{ fill: 'var(--text-2)', fontSize: 12 }} axisLine={false} tickLine={false} width={100} />
            <Tooltip
              contentStyle={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 12 }}
              labelStyle={{ color: 'var(--text)' }} itemStyle={{ color: 'var(--accent)' }}
              formatter={(v: any) => [`$${v.toLocaleString()}`, 'Revenue']}
            />
            <Bar dataKey="revenue" fill="var(--accent)" radius={[0, 4, 4, 0]} opacity={0.85} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="fade-up fade-up-2" style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', overflow: 'hidden',
      }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr 100px 120px 100px', fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>
          <span>ROUTE</span><span style={{ textAlign: 'right' }}>BOOKINGS</span><span style={{ textAlign: 'right' }}>REVENUE</span><span style={{ textAlign: 'right' }}>GROWTH</span>
        </div>
        {routeData.map((r, i) => (
          <div key={r.route} className={`fade-up fade-up-${i + 2}`} style={{
            display: 'grid', gridTemplateColumns: '1fr 100px 120px 100px',
            padding: '14px 24px', borderBottom: '1px solid var(--border)',
            transition: 'background 0.15s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600 }}>{r.route}</span>
            <span style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-2)' }}>{r.bookings.toLocaleString()}</span>
            <span style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 13 }}>${r.revenue.toLocaleString()}</span>
            <span style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: r.growth >= 0 ? 'var(--green)' : 'var(--red)' }}>
              {r.growth >= 0 ? '↑' : '↓'} {Math.abs(r.growth)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
