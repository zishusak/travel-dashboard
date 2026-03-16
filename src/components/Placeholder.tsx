interface Props { title: string; description: string }

export default function Placeholder({ title, description }: Props) {
  return (
    <div style={{ padding: '32px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{
        width: 64, height: 64, borderRadius: '50%',
        background: 'var(--accent-dim)', border: '1px solid rgba(232,255,71,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 24, marginBottom: 20,
      }}>◈</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{title}</h2>
      <p style={{ color: 'var(--text-2)', fontSize: 14, maxWidth: 360 }}>{description}</p>
      <div style={{
        marginTop: 20, padding: '8px 16px', borderRadius: 8,
        background: 'var(--accent-dim2)', border: '1px solid var(--border)',
        fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-3)',
      }}>Coming in next sprint</div>
    </div>
  )
}
