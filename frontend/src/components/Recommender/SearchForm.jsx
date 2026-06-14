import { useState } from 'react'

const RATING_OPTIONS = [
  { label: 'Any',  value: 0   },
  { label: '3.0+', value: 3.0 },
  { label: '3.5+', value: 3.5 },
  { label: '4.0+', value: 4.0 },
  { label: '4.5+', value: 4.5 },
]

const PLATFORM_OPTIONS = ['All', 'Swiggy', 'Zomato']

function pillActiveColor(p) {
  if (p === 'Swiggy') return { border: 'var(--color-swiggy)', bg: 'rgba(252,128,25,0.15)', text: '#fc8019' }
  if (p === 'Zomato') return { border: 'var(--color-zomato)', bg: 'rgba(177,2,30,0.15)',   text: '#ffb3af' }
  return { border: 'var(--primary)', bg: 'rgba(255,182,137,0.15)', text: 'var(--primary)' }
}

export default function SearchForm({ onSearch, loading }) {
  const [budget,    setBudget]    = useState(500)
  const [cuisine,   setCuisine]   = useState('')
  const [minRating, setMinRating] = useState(0)
  const [platform,  setPlatform]  = useState('All')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch({ budget, cuisine: cuisine.trim(), minRating, platform })
  }

  return (
    <div className="card" style={{ padding: '28px' }}>
      <p className="headline-sm" style={{ marginBottom: '4px' }}>Find Your Meal</p>
      <p className="label-meta" style={{ marginBottom: '28px' }}>
        Search across 131,048 restaurants on Swiggy &amp; Zomato
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* ── Budget Slider ─────────────────────────────────────────── */}
        <div>
          <p className="label-meta" style={{ marginBottom: '10px' }}>Maximum Budget</p>
          <p
            className="display-lg"
            style={{ color: 'var(--primary)', lineHeight: 1, marginBottom: '4px' }}
          >
            ₹{budget}
          </p>
          <p className="label-meta" style={{ marginBottom: '14px' }}>maximum budget per item</p>
          <input
            type="range"
            min={50}
            max={1500}
            step={10}
            value={budget}
            onChange={e => setBudget(Number(e.target.value))}
            className="budget-slider"
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
            <span className="label-meta">₹50</span>
            <span className="label-meta">₹1,500</span>
          </div>
        </div>

        {/* ── Cuisine Input ─────────────────────────────────────────── */}
        <div>
          <p className="label-meta" style={{ marginBottom: '8px' }}>Cuisine</p>
          <input
            type="text"
            placeholder="e.g. Biryani, Chinese, North Indian"
            value={cuisine}
            onChange={e => setCuisine(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              background: 'var(--surface-container-highest)',
              border: '0.5px solid transparent',
              borderRadius: '8px',
              color: 'var(--on-surface)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              outline: 'none',
              transition: 'border-color 0.15s ease',
            }}
            onFocus={e  => (e.target.style.borderColor = 'var(--primary)')}
            onBlur={e   => (e.target.style.borderColor = 'transparent')}
          />
        </div>

        {/* ── Min Rating Pills ──────────────────────────────────────── */}
        <div>
          <p className="label-meta" style={{ marginBottom: '8px' }}>Minimum Rating</p>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {RATING_OPTIONS.map(opt => {
              const active = minRating === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setMinRating(opt.value)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    border: `0.5px solid ${active ? 'var(--primary)' : 'var(--outline-variant)'}`,
                    background: active ? 'rgba(255,182,137,0.15)' : 'transparent',
                    color: active ? 'var(--primary)' : 'var(--on-surface-dim)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Platform Toggle ───────────────────────────────────────── */}
        <div>
          <p className="label-meta" style={{ marginBottom: '8px' }}>Platform</p>
          <div style={{ display: 'flex', gap: '6px' }}>
            {PLATFORM_OPTIONS.map(p => {
              const active = platform === p
              const colors = pillActiveColor(p)
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  style={{
                    padding: '6px 16px',
                    borderRadius: '9999px',
                    border: `0.5px solid ${active ? colors.border : 'var(--outline-variant)'}`,
                    background: active ? colors.bg : 'transparent',
                    color: active ? colors.text : 'var(--on-surface-dim)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {p}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '13px 24px',
            background: loading ? 'rgba(252,128,25,0.45)' : 'var(--primary-container)',
            color: 'var(--on-primary-fixed)',
            border: 'none',
            borderRadius: '9999px',
            fontFamily: 'Manrope, sans-serif',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'opacity 0.15s ease, background 0.15s ease',
            letterSpacing: '-0.01em',
          }}
        >
          {loading ? 'Searching…' : 'Find Restaurants'}
        </button>

      </form>
    </div>
  )
}
