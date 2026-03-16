import { useState } from 'react'

const NAV = [
  { icon: '▦', label: 'Overview',     id: 'overview'   },
  { icon: '◈', label: 'Bookings',     id: 'bookings'   },
  { icon: '⬡', label: 'Routes',       id: 'routes'     },
  { icon: '◎', label: 'GDS Providers',id: 'providers'  },
  { icon: '⌬', label: 'API Monitor',  id: 'api'        },
  { icon: '◇', label: 'Payments',     id: 'payments'   },
]

interface Props { active: string; onChange: (id: string) => void }

export default function Sidebar({ active, onChange }: Props) {
  return (
    <aside style={{
      width: 220, minHeight: '100vh', background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      padding: '0', position: 'sticky', top: 0, flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>
          Travel<span style={{ color: 'var(--accent)' }}>Ops</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
          B2B PLATFORM v2.4
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px' }}>
        <div style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--font-mono)', padding: '0 12px', marginBottom: 8, letterSpacing: '0.1em' }}>
          NAVIGATION
        </div>
        {NAV.map(item => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 'var(--radius-sm)',
              border: 'none', cursor: 'pointer', textAlign: 'left',
              background: active === item.id ? 'var(--accent-dim)' : 'transparent',
              color: active === item.id ? 'var(--accent)' : 'var(--text-2)',
              fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: active === item.id ? 500 : 400,
              transition: 'all 0.15s',
              marginBottom: 2,
            }}
          >
            <span style={{ fontSize: 14, opacity: 0.8 }}>{item.icon}</span>
            {item.label}
            {active === item.id && (
              <span style={{ marginLeft: 'auto', width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)' }} />
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent), var(--green))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#000',
          }}>ZA</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Zeeshan</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Senior Engineer</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
