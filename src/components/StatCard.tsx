interface Props {
  label: string
  value: string
  sub?: string
  change?: number
  accent?: string
  delay?: number
}

export default function StatCard({ label, value, sub, change, accent = 'var(--accent)', delay = 0 }: Props) {
  const up = (change ?? 0) >= 0
  return (
    <div className={`fade-up fade-up-${delay}`} style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: '20px 24px',
      transition: 'border-color 0.2s',
    }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', marginBottom: 12 }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: accent, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
        {change !== undefined && (
          <span style={{
            fontSize: 11, fontFamily: 'var(--font-mono)',
            color: up ? 'var(--green)' : 'var(--red)',
            background: up ? 'var(--green-dim)' : 'var(--red-dim)',
            padding: '2px 6px', borderRadius: 4,
          }}>
            {up ? '↑' : '↓'} {Math.abs(change)}%
          </span>
        )}
        {sub && <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{sub}</span>}
      </div>
    </div>
  )
}
