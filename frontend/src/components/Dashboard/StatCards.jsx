import { useEffect, useRef } from 'react'

const CARD_STYLES = {
  card: {
    background: 'var(--surface-container-high)',
    borderRadius: '12px',
    border: '0.5px solid var(--outline-variant)',
    padding: '24px',
    opacity: 0,
    transform: 'translateY(12px)',
    transition: 'opacity 0.4s ease, transform 0.4s ease',
  },
}

function StatCard({ label, value, sub, accentColor, delay, innerRef }) {
  return (
    <div
      ref={innerRef}
      data-delay={delay}
      style={{
        ...CARD_STYLES.card,
        transitionDelay: `${delay}ms`,
      }}
    >
      <p className="label-meta" style={{ marginBottom: '12px' }}>
        {label}
      </p>
      <p
        className="display-lg"
        style={{
          color: accentColor || 'var(--on-surface)',
          marginBottom: '8px',
          lineHeight: 1,
        }}
      >
        {value}
      </p>
      <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-dim)', fontFamily: 'Inter, sans-serif' }}>
        {sub}
      </p>
    </div>
  )
}

export default function StatCards({ stats }) {
  const cardRefs = useRef([])

  useEffect(() => {
    if (!stats) return
    cardRefs.current.forEach((el) => {
      if (!el) return
      requestAnimationFrame(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    })
  }, [stats])

  const zomatoCount = stats?.zomato_count ?? 0
  const swiggyCount = stats?.swiggy_count ?? 0
  const total = zomatoCount + swiggyCount || 1
  const zomatoPct = Math.round((zomatoCount / total) * 100)
  const swiggyPct = 100 - zomatoPct

  const cards = [
    {
      label: 'Total Restaurants',
      value: stats ? Number(stats.total).toLocaleString('en-IN') : '—',
      sub: 'across Swiggy + Zomato India',
      accentColor: 'var(--on-surface)',
    },
    {
      label: 'Avg Price',
      value: stats ? `₹${Math.round(stats.avg_price)}` : '—',
      sub: 'across both platforms',
      accentColor: 'var(--primary)',
    },
    {
      label: 'Avg Rating',
      value: stats ? (
        <span style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <StarIcon />
          {Number(stats.avg_rating).toFixed(2)}
        </span>
      ) : '—',
      sub: 'out of 4.6 max',
      accentColor: '#fbbf24',
    },
    {
      label: 'Platform Split',
      value: stats ? (
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-zomato)', display: 'inline-block', flexShrink: 0 }} />
            <span style={{ fontSize: '1.5rem', fontFamily: 'Manrope', fontWeight: 800, color: 'var(--secondary)', letterSpacing: '-0.02em' }}>{zomatoPct}%</span>
          </span>
          <span style={{ color: 'var(--on-surface-dim)', fontSize: '1rem', fontFamily: 'Inter' }}>·</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-swiggy)', display: 'inline-block', flexShrink: 0 }} />
            <span style={{ fontSize: '1.5rem', fontFamily: 'Manrope', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.02em' }}>{swiggyPct}%</span>
          </span>
        </span>
      ) : '—',
      sub: 'Zomato · Swiggy',
      accentColor: null,
    },
  ]

  return (
    <div className="stat-grid">
      {cards.map((card, i) => (
        <StatCard
          key={card.label}
          label={card.label}
          value={card.value}
          sub={card.sub}
          accentColor={card.accentColor}
          delay={i * 100}
          innerRef={(el) => (cardRefs.current[i] = el)}
        />
      ))}
    </div>
  )
}

function StarIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="#fbbf24"
      style={{ display: 'inline', flexShrink: 0, marginBottom: '-2px' }}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
