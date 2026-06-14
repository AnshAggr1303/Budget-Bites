import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div
      style={{
        background: 'var(--surface-container-highest)',
        border: '0.5px solid var(--outline-variant)',
        borderRadius: '8px',
        padding: '10px 14px',
      }}
    >
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: 'var(--on-surface-dim)', marginBottom: '4px' }}>
        {label}
      </p>
      <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 600, color: '#fc8019' }}>
        {payload[0].value.toLocaleString()} <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '0.75rem' }}>restaurants</span>
      </p>
    </div>
  )
}

export default function CuisineBar({ cuisines }) {
  if (!cuisines?.length) return null

  const data = [...cuisines]
    .sort((a, b) => b.count - a.count)
    .slice(0, 15)
    .reverse() // reverse so largest is at top in horizontal chart

  return (
    <div className="card" style={{ padding: '28px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="headline-sm" style={{ color: 'var(--on-surface)', marginBottom: '4px' }}>
          Top Cuisines by Restaurant Count
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.8125rem',
            color: 'var(--on-surface-dim)',
          }}
        >
          Across Swiggy + Zomato combined dataset
        </p>
      </div>

      <div style={{ height: `${data.length * 36 + 20}px`, minHeight: '320px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 0, right: 60, bottom: 0, left: 0 }}
            barCategoryGap="30%"
          >
            <CartesianGrid
              strokeDasharray="0"
              stroke="rgba(166,139,124,0.08)"
              vertical={true}
              horizontal={false}
            />
            <XAxis
              type="number"
              tick={{ fill: '#a68b7c', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
              axisLine={{ stroke: 'rgba(166,139,124,0.2)' }}
              tickLine={false}
              tickFormatter={(v) => v.toLocaleString()}
            />
            <YAxis
              type="category"
              dataKey="cuisine"
              width={110}
              tick={{ fill: '#a68b7c', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(166,139,124,0.05)' }} />
            <Bar dataKey="count" fill="#fc8019" radius={[0, 4, 4, 0]}>
              <LabelList
                dataKey="count"
                position="right"
                style={{
                  fill: '#a68b7c',
                  fontSize: 11,
                  fontFamily: 'Inter, sans-serif',
                }}
                formatter={(v) => v.toLocaleString()}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
