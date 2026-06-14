import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const PLATFORM_COLORS = {
  Zomato: '#b1021e',
  Swiggy: '#fc8019',
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value, percent } = payload[0]
  return (
    <div
      style={{
        background: 'var(--surface-container-highest)',
        border: '0.5px solid var(--outline-variant)',
        borderRadius: '8px',
        padding: '10px 14px',
      }}
    >
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: PLATFORM_COLORS[name], fontWeight: 600, marginBottom: '4px' }}>
        {name}
      </p>
      <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, color: 'var(--on-surface)' }}>
        {value.toLocaleString()} <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', fontWeight: 400, color: 'var(--on-surface-dim)' }}>({(percent * 100).toFixed(1)}%)</span>
      </p>
    </div>
  )
}

export default function PlatformDonut({ stats }) {
  if (!stats) return null

  const zomatoCount = stats.zomato_count ?? 0
  const swiggyCount = stats.swiggy_count ?? 0
  const total = zomatoCount + swiggyCount

  const data = [
    { name: 'Zomato', value: zomatoCount },
    { name: 'Swiggy', value: swiggyCount },
  ]

  return (
    <div className="card" style={{ padding: '28px', height: '100%' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="headline-sm" style={{ color: 'var(--on-surface)', marginBottom: '4px' }}>
          Platform Distribution
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.8125rem',
            color: 'var(--on-surface-dim)',
          }}
        >
          Swiggy vs Zomato dataset share
        </p>
      </div>

      {/* Donut chart with center label */}
      <div style={{ position: 'relative', height: '220px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={PLATFORM_COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label — absolutely centered over the SVG */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <span
            className="display-lg"
            style={{ fontSize: '1.75rem', lineHeight: 1, color: 'var(--on-surface)' }}
          >
            {total >= 1000
              ? `${(total / 1000).toFixed(0)}k`
              : total.toLocaleString()}
          </span>
          <span className="label-meta" style={{ marginTop: '4px' }}>
            restaurants
          </span>
        </div>
      </div>

      {/* Custom legend */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          marginTop: '20px',
        }}
      >
        {data.map(({ name, value }) => {
          const pct = total > 0 ? ((value / total) * 100).toFixed(1) : '0'
          const color = PLATFORM_COLORS[name]
          return (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '2px',
                  background: color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.8125rem',
                  color,
                  fontWeight: 600,
                  minWidth: '56px',
                }}
              >
                {name}
              </span>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.8125rem',
                  color: 'var(--on-surface)',
                  flex: 1,
                }}
              >
                {value.toLocaleString()}
              </span>
              <span className="label-meta">{pct}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
