import { useRestaurantData } from '../hooks/useRestaurantData'
import StatCards from '../components/Dashboard/StatCards'
import ClusterScatter from '../components/Dashboard/ClusterScatter'
import CuisineBar from '../components/Dashboard/CuisineBar'
import CityHeatmap from '../components/Dashboard/CityHeatmap'
import PlatformDonut from '../components/Dashboard/PlatformDonut'

/* ─── Skeleton shimmer ─────────────────────────────────────────────── */
const shimmerKeyframes = `
@keyframes shimmer {
  0%   { background-position: -600px 0; }
  100% { background-position:  600px 0; }
}
`

function Shimmer({ style }) {
  return (
    <div
      style={{
        background:
          'linear-gradient(90deg, var(--surface-container-high) 25%, var(--surface-container-highest) 50%, var(--surface-container-high) 75%)',
        backgroundSize: '600px 100%',
        animation: 'shimmer 1.4s infinite linear',
        borderRadius: '12px',
        border: '0.5px solid var(--outline-variant)',
        ...style,
      }}
    />
  )
}

function LoadingSkeleton() {
  return (
    <div style={{ padding: '40px', minHeight: '100vh' }}>
      <Shimmer style={{ width: '220px', height: '28px', marginBottom: '8px' }} />
      <Shimmer style={{ width: '320px', height: '12px', marginTop: '8px' }} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginTop: '32px',
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <Shimmer key={i} style={{ height: '112px' }} />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '24px', marginTop: '32px' }}>
        <Shimmer style={{ height: '480px' }} />
        <Shimmer style={{ height: '480px' }} />
      </div>

      <Shimmer style={{ height: '400px', marginTop: '24px' }} />
      <Shimmer style={{ height: '360px', marginTop: '24px' }} />
    </div>
  )
}

/* ─── Error state ──────────────────────────────────────────────────── */
function ErrorState({ message, onRetry }) {
  return (
    <div style={{ padding: '40px', minHeight: '100vh' }}>
      <div
        className="card"
        style={{
          padding: '40px',
          textAlign: 'center',
          maxWidth: '480px',
          margin: '80px auto',
        }}
      >
        <p
          className="label-meta"
          style={{ color: 'var(--secondary)', marginBottom: '12px' }}
        >
          API Unreachable
        </p>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            color: 'var(--on-surface-dim)',
            lineHeight: 1.6,
          }}
        >
          Could not connect to the data API. Make sure the FastAPI server is running on port 8000.
          <br />
          <br />
          Start it with{' '}
          <code
            style={{
              fontFamily: 'monospace',
              background: 'var(--surface-container-highest)',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '0.8125rem',
              color: 'var(--primary)',
            }}
          >
            uvicorn main:app --reload
          </code>
        </p>
        {message && (
          <p
            style={{
              marginTop: '12px',
              fontFamily: 'monospace',
              fontSize: '0.75rem',
              color: 'var(--on-surface-dim)',
              opacity: 0.6,
            }}
          >
            {message}
          </p>
        )}
        {onRetry && (
          <button
            className="btn-primary"
            onClick={onRetry}
            style={{ marginTop: '24px' }}
          >
            Retry connection
          </button>
        )}
      </div>
    </div>
  )
}

/* ─── Section header ───────────────────────────────────────────────── */
function SectionHeader({ label }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <p className="label-meta" style={{ marginBottom: '10px' }}>
        {label}
      </p>
      <div style={{ borderBottom: '0.5px solid var(--outline-variant)' }} />
    </div>
  )
}

/* ─── Dashboard ────────────────────────────────────────────────────── */
export default function Dashboard() {
  const { stats, clusters, cuisines, cities, loading, error, refetch } = useRestaurantData()

  if (loading) return (
    <>
      <style>{shimmerKeyframes}</style>
      <LoadingSkeleton />
    </>
  )

  if (error) return <ErrorState message={error} onRetry={refetch} />

  return (
    <div style={{ padding: '40px', minHeight: '100vh' }}>
      {/* Page header */}
      <h1 className="headline" style={{ marginBottom: '6px' }}>
        Food Intelligence
      </h1>
      <p className="label-meta">Dashboard · 131k restaurants across India</p>

      {/* Row 1 — KPI stat cards */}
      <div style={{ marginTop: '32px' }}>
        <StatCards stats={stats} />
      </div>

      {/* Section divider */}
      <div style={{ marginTop: '40px' }}>
        <SectionHeader label="Data Insights" />
      </div>

      {/* Row 2 — Scatter (7/12) + Donut (5/12) */}
      <div className="chart-grid">
        <ClusterScatter clusters={clusters} />
        <PlatformDonut stats={stats} />
      </div>

      {/* Row 3 — CuisineBar full width */}
      <div style={{ marginTop: '24px' }}>
        <CuisineBar cuisines={cuisines} />
      </div>

      {/* Row 4 — CityHeatmap full width */}
      <div style={{ marginTop: '24px' }}>
        <CityHeatmap cities={cities} />
      </div>
    </div>
  )
}
