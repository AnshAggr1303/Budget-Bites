import ValueBar    from '../ui/ValueBar'
import PlatformBadge from '../ui/PlatformBadge'
import SegmentChip  from '../ui/SegmentChip'

/* Price colour by tier */
function priceColor(price) {
  if (price < 100) return '#4ae183'          /* Budget  — green  */
  if (price < 250) return '#3b82f6'          /* Mid     — blue   */
  if (price < 500) return 'var(--primary-container)' /* Premium — orange */
  return 'var(--secondary)'                  /* Luxury  — red    */
}

/* Grid columns definition — keep in sync with header + row renders */
const GRID = '36px 1fr 150px 68px 68px 120px 88px 86px 106px'

const HEADER_COLS = ['#', 'Restaurant', 'Cuisine', 'Price', 'Rating', 'Value', 'Platform', 'City', 'Segment']

/* ─── Skeleton ──────────────────────────────────────────────────────── */
function SkeletonRow({ idx }) {
  const widths = [24, 120, 90, 44, 44, 80, 64, 56, 72]
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: GRID,
        gap: '12px',
        padding: '13px 16px',
        borderRadius: '8px',
        background: idx % 2 === 0 ? 'var(--surface-container-high)' : 'transparent',
        marginBottom: '2px',
        alignItems: 'center',
      }}
    >
      {widths.map((w, i) => (
        <div
          key={i}
          className="shimmer"
          style={{ width: w, height: 12, borderRadius: 3, flexShrink: 0 }}
        />
      ))}
    </div>
  )
}

/* ─── Empty State ───────────────────────────────────────────────────── */
function EmptyState() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '72px 40px',
        textAlign: 'center',
      }}
    >
      <span style={{ fontSize: '2.5rem', opacity: 0.35, marginBottom: '16px', display: 'block' }}>
        🍽
      </span>
      <p className="headline-sm" style={{ color: 'var(--on-surface-dim)', marginBottom: '10px' }}>
        No restaurants found
      </p>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.875rem',
          color: 'var(--on-surface-dim)',
          maxWidth: '300px',
          lineHeight: 1.65,
        }}
      >
        No restaurants found within your budget. Try increasing your budget or broadening cuisine filters.
      </p>
    </div>
  )
}

/* ─── Main ──────────────────────────────────────────────────────────── */
export default function ResultsTable({ results, loading, maxScore }) {
  if (loading) {
    return (
      <div>
        {Array.from({ length: 5 }, (_, i) => (
          <SkeletonRow key={i} idx={i} />
        ))}
      </div>
    )
  }

  if (!results || results.length === 0) {
    return <EmptyState />
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      {/* Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: GRID,
          gap: '12px',
          padding: '0 16px 10px',
          alignItems: 'center',
        }}
      >
        {HEADER_COLS.map(col => (
          <span key={col} className="label-meta">{col}</span>
        ))}
      </div>

      {/* Rows */}
      {results.map((r, i) => (
        <div
          key={`${r.restaurant_name}-${i}`}
          style={{
            display: 'grid',
            gridTemplateColumns: GRID,
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '8px',
            background: i % 2 === 0 ? 'var(--surface-container-high)' : 'transparent',
            marginBottom: '2px',
            alignItems: 'center',
          }}
        >
          {/* Rank */}
          <span
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 700,
              fontSize: '0.8125rem',
              color: 'var(--primary)',
            }}
          >
            {i + 1}
          </span>

          {/* Restaurant name */}
          <span
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 500,
              fontSize: '0.875rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
            title={r.restaurant_name}
          >
            {r.restaurant_name}
          </span>

          {/* Cuisine — truncated */}
          <span
            className="label-meta"
            style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
            title={r.cuisine}
          >
            {r.cuisine?.length > 24 ? r.cuisine.slice(0, 24) + '…' : r.cuisine}
          </span>

          {/* Price */}
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: priceColor(r.price),
            }}
          >
            ₹{Math.round(r.price)}
          </span>

          {/* Rating */}
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem' }}>
            <span style={{ color: 'var(--primary)' }}>★</span>{' '}
            {Number(r.rating).toFixed(1)}
          </span>

          {/* Value bar */}
          <ValueBar score={r.value_score} maxScore={maxScore} />

          {/* Platform badge */}
          <PlatformBadge platform={r.platform} />

          {/* City */}
          <span className="label-meta">{r.city}</span>

          {/* Segment chip */}
          <SegmentChip segment={r.segment} />
        </div>
      ))}
    </div>
  )
}
