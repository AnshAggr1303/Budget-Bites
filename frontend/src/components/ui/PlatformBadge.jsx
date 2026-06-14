const STYLES = {
  Swiggy: { background: 'rgba(252,128,25,0.15)', color: '#fc8019' },
  Zomato: { background: 'rgba(177,2,30,0.15)',   color: '#ffb3af' },
}

const BASE = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '0.375rem 0.75rem',
  borderRadius: '9999px',
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.6875rem',
  fontWeight: 500,
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
}

export default function PlatformBadge({ platform }) {
  const style = STYLES[platform] || STYLES.Zomato
  return (
    <span style={{ ...BASE, ...style }}>
      {platform}
    </span>
  )
}
