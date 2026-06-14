import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  const swiggy = payload.find((p) => p.dataKey === 'swiggy_avg_price')
  const zomato = payload.find((p) => p.dataKey === 'zomato_avg_price')
  const d = payload[0]?.payload

  return (
    <div
      style={{
        background: 'var(--surface-container-highest)',
        border: '0.5px solid var(--outline-variant)',
        borderRadius: '8px',
        padding: '12px 16px',
        minWidth: '180px',
      }}
    >
      <p
        style={{
          fontFamily: 'Manrope, sans-serif',
          fontSize: '0.875rem',
          color: 'var(--on-surface)',
          fontWeight: 700,
          marginBottom: '10px',
          letterSpacing: '-0.01em',
        }}
      >
        {label}
      </p>
      {swiggy && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '4px',
          }}
        >
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: '#fc8019' }}>Swiggy avg</span>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface)', fontWeight: 600 }}>
            ₹{Math.round(swiggy.value)}
          </span>
        </div>
      )}
      {zomato && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '4px',
          }}
        >
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: '#e05a6e' }}>Zomato avg</span>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface)', fontWeight: 600 }}>
            ₹{Math.round(zomato.value)}
          </span>
        </div>
      )}
      {d?.total_restaurants != null && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
            marginTop: '8px',
            paddingTop: '8px',
            borderTop: '0.5px solid var(--outline-variant)',
          }}
        >
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface-dim)' }}>Restaurants</span>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface)', fontWeight: 600 }}>
            {d.total_restaurants.toLocaleString()}
          </span>
        </div>
      )}
    </div>
  )
}

export default function CityHeatmap({ cities }) {
  if (!cities?.length) return null

  const data = [...cities].sort(
    (a, b) => (b.total_restaurants ?? 0) - (a.total_restaurants ?? 0),
  )

  return (
    <div className="card" style={{ padding: '28px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="headline-sm" style={{ color: 'var(--on-surface)', marginBottom: '4px' }}>
          Avg Price by City &amp; Platform
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.8125rem',
            color: 'var(--on-surface-dim)',
          }}
        >
          Average price per person/item across metro cities
        </p>
      </div>

      <div style={{ height: '320px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 16, bottom: 48, left: 0 }}
            barCategoryGap="25%"
            barGap={3}
          >
            <CartesianGrid
              strokeDasharray="0"
              stroke="rgba(166,139,124,0.08)"
              vertical={false}
              horizontal={true}
            />
            <XAxis
              dataKey="city"
              tick={{ fill: '#a68b7c', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
              axisLine={{ stroke: 'rgba(166,139,124,0.2)' }}
              tickLine={false}
              angle={-35}
              textAnchor="end"
              interval={0}
            />
            <YAxis
              tick={{ fill: '#a68b7c', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
              axisLine={false}
              tickLine={false}
              width={42}
              tickFormatter={(v) => `₹${v}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(166,139,124,0.05)' }} />
            <Bar dataKey="swiggy_avg_price" name="Swiggy" fill="#fc8019" radius={[4, 4, 0, 0]} />
            <Bar dataKey="zomato_avg_price" name="Zomato" fill="#b1021e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '24px',
          marginTop: '12px',
        }}
      >
        {[
          { color: '#fc8019', label: 'Swiggy' },
          { color: '#b1021e', label: 'Zomato' },
        ].map(({ color, label }) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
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
                borderRadius: '2px',
                background: color,
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            <span style={{ color }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
