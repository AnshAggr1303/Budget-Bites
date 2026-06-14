import { useState } from 'react'
import SearchForm   from '../components/Recommender/SearchForm'
import ResultsTable from '../components/Recommender/ResultsTable'

/* ─── Default right-panel editorial state ───────────────────────────── */
function DefaultState() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '80px 48px',
        textAlign: 'center',
        background: 'var(--surface-container-high)',
        borderRadius: '12px',
        border: '0.5px solid var(--outline-variant)',
        minHeight: '420px',
      }}
    >
      <span style={{ fontSize: '3rem', opacity: 0.3, marginBottom: '20px', display: 'block' }}>
        🔍
      </span>
      <p className="headline-sm" style={{ color: 'var(--on-surface-dim)', marginBottom: '10px' }}>
        Set your parameters
      </p>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.875rem',
          color: 'var(--on-surface-dim)',
          maxWidth: '280px',
          lineHeight: 1.7,
        }}
      >
        Dial in your budget, pick a cuisine, and let the algorithm surface
        the best-value restaurants across India.
      </p>
    </div>
  )
}

/* ─── Main page ─────────────────────────────────────────────────────── */
export default function Recommender() {
  const [results,    setResults]    = useState(null)   /* null = no search yet */
  const [loading,    setLoading]    = useState(false)
  const [lastSearch, setLastSearch] = useState(null)
  const [maxScore,   setMaxScore]   = useState(1)
  const [apiError,   setApiError]   = useState(null)

  async function handleSearch(params) {
    setLoading(true)

    const qs = new URLSearchParams()
    qs.set('budget', params.budget)
    if (params.cuisine)           qs.set('cuisine',    params.cuisine)
    if (params.minRating > 0)     qs.set('min_rating', params.minRating)
    if (params.platform !== 'All') qs.set('platform',  params.platform)
    qs.set('top_n', 50)

    try {
      setApiError(null)
      const res  = await fetch(`/api/recommend?${qs}`)
      const data = await res.json()
      setResults(data)
      if (data.length > 0) {
        setMaxScore(Math.max(...data.map(r => r.value_score)))
      }
      setLastSearch(params)
    } catch (err) {
      console.error('Recommend fetch failed:', err)
      setApiError('Could not connect to data API. Make sure the FastAPI server is running on port 8000.')
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  const hasSearched = results !== null

  return (
    <div style={{ padding: '40px', minHeight: '100vh' }}>

      {/* ── Page header ──────────────────────────────────────────────── */}
      <div style={{ marginBottom: '32px' }}>
        <h1 className="headline" style={{ marginBottom: '6px' }}>
          Restaurant Finder
        </h1>
        <p className="label-meta">
          Precision search across Swiggy &amp; Zomato — by budget, cuisine, and rating
        </p>
      </div>

      {/* ── API error banner ─────────────────────────────────────────── */}
      {apiError && (
        <div
          style={{
            marginBottom: '20px',
            padding: '14px 20px',
            background: 'rgba(177, 2, 30, 0.1)',
            border: '0.5px solid rgba(177, 2, 30, 0.3)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              color: 'var(--on-surface)',
              flex: 1,
              lineHeight: 1.5,
            }}
          >
            {apiError}
          </span>
          <button
            className="btn-primary"
            onClick={() => setApiError(null)}
            style={{ flexShrink: 0, padding: '6px 14px', fontSize: '0.8125rem' }}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ── Two-panel layout ─────────────────────────────────────────── */}
      <div className="recommender-layout">

        {/* Left — form, 380px fixed */}
        <div className="recommender-form-panel">
          <SearchForm onSearch={handleSearch} loading={loading} />
        </div>

        {/* Right — results, flex-1 */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {!hasSearched ? (
            <DefaultState />
          ) : (
            <div>
              {/* Result count meta label */}
              {!loading && (
                <p className="label-meta" style={{ marginBottom: '14px' }}>
                  {results.length > 0
                    ? `Showing ${results.length} restaurant${results.length !== 1 ? 's' : ''} within ₹${lastSearch?.budget}`
                    : 'No results — adjust your filters and try again'}
                </p>
              )}

              {/* Results card */}
              <div
                style={{
                  background: 'var(--surface-container-low)',
                  borderRadius: '12px',
                  border: '0.5px solid var(--outline-variant)',
                  padding: '16px',
                  overflowX: 'auto',
                }}
              >
                <ResultsTable
                  results={results}
                  loading={loading}
                  maxScore={maxScore}
                />
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
