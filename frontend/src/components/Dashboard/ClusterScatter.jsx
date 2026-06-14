import { useMemo } from 'react'
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const SEGMENT_CONFIG = {
  Budget: { fill: '#4ae183', label: 'Budget' },
  'Mid-Range': { fill: '#3b82f6', label: 'Mid-Range' },
  Premium: { fill: '#ffb3af', label: 'Premium' },
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0]?.payload
  if (!d) return null

  const cfg = SEGMENT_CONFIG[d.segment] || { fill: '#a68b7c', label: d.segment }

  return (
    <div
      style={{
        background: 'var(--surface-container-highest)',
        border: '0.5px solid var(--outline-variant)',
        borderRadius: '8px',
        padding: '12px 16px',
        minWidth: '160px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '8px',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: cfg.fill,
            display: 'inline-block',
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            color: cfg.fill,
            fontWeight: 600,
            textTransform: 'uppercase',
            fontSize: '0.6875rem',
            letterSpacing: '0.04em',
          }}
        >
          {cfg.label}
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface-dim)' }}>Price</span>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface)', fontWeight: 600 }}>₹{d.price}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface-dim)' }}>Rating</span>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface)', fontWeight: 600 }}>{d.rating?.toFixed(1)}</span>
        </div>
        {d.platform && (
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface-dim)' }}>Platform</span>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.8125rem',
                color: d.platform === 'Swiggy' ? 'var(--color-swiggy)' : 'var(--color-zomato)',
                fontWeight: 500,
              }}
            >
              {d.platform}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

function SegmentLegend() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '24px',
        marginTop: '20px',
      }}
    >
      {Object.entries(SEGMENT_CONFIG).map(([key, { fill, label }]) => (
        <div
          key={key}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.6875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--on-surface-dim)',
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: fill,
              display: 'inline-block',
              opacity: 0.85,
              flexShrink: 0,
            }}
          />
          <span style={{ color: fill }}>{label}</span>
        </div>
      ))}
    </div>
  )
}

export default function ClusterScatter({ clusters }) {
  const bySegment = useMemo(() => {
    const map = { Budget: [], 'Mid-Range': [], Premium: [] }
    if (!clusters?.length) return map
    for (const pt of clusters) {
      const seg = pt.segment
      if (map[seg]) map[seg].push(pt)
    }
    return map
  }, [clusters])

  return (
    <div
      className="card"
      style={{ padding: '28px', height: '100%' }}
    >
      {/* Header */}
      <div style={{ marginBottom: '6px' }}>
        <h2
          className="headline-sm"
          style={{ color: 'var(--on-surface)', marginBottom: '6px' }}
        >
          Price vs Rating — KMeans Clusters
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.8125rem',
            color: 'var(--on-surface-dim)',
            lineHeight: 1.5,
          }}
        >
          K=3 KMeans clustering on 131,048 restaurants. Each point is a restaurant colored by value segment.
        </p>
      </div>

      {/* Chart */}
      <div style={{ marginTop: '24px', height: '340px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 8, right: 16, bottom: 24, left: 0 }}>
            <CartesianGrid
              strokeDasharray="0"
              stroke="rgba(166,139,124,0.08)"
              vertical={true}
              horizontal={true}
            />
            <XAxis
              type="number"
              dataKey="price"
              name="Price"
              domain={[0, 1000]}
              tickCount={6}
              tick={{ fill: '#a68b7c', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
              axisLine={{ stroke: 'rgba(166,139,124,0.2)' }}
              tickLine={false}
              label={{
                value: 'Price (₹)',
                position: 'insideBottom',
                offset: -12,
                fill: '#a68b7c',
                fontSize: 11,
                fontFamily: 'Inter, sans-serif',
              }}
            />
            <YAxis
              type="number"
              dataKey="rating"
              name="Rating"
              domain={[2.0, 5.0]}
              tickCount={7}
              tick={{ fill: '#a68b7c', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
              axisLine={{ stroke: 'rgba(166,139,124,0.2)' }}
              tickLine={false}
              width={36}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: 'rgba(166,139,124,0.3)', strokeWidth: 1 }}
            />

            {Object.entries(bySegment).map(([seg, data]) => (
              <Scatter
                key={seg}
                name={seg}
                data={data}
                fill={SEGMENT_CONFIG[seg]?.fill || '#a68b7c'}
                fillOpacity={0.5}
                r={2.5}
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <SegmentLegend />
    </div>
  )
}
