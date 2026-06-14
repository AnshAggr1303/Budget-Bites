import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Dashboard',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.9" />
        <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5" />
        <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5" />
        <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.9" />
      </svg>
    ),
  },
  {
    to: '/recommend',
    label: 'Recommender',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 10L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Sidebar() {
  return (
    <aside
      className="sidebar-aside"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '220px',
        height: '100vh',
        background: 'var(--surface-container-low)',
        borderRight: '0.5px solid var(--outline-variant)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        transition: 'width 0.2s ease',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '24px 20px 20px',
          borderBottom: '0.5px solid var(--outline-variant)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          overflow: 'hidden',
        }}
      >
        <div
          className="sidebar-logo-icon"
          style={{
            width: '36px',
            height: '36px',
            background: 'var(--primary-container)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 800,
            fontSize: '0.875rem',
            color: 'var(--on-primary-fixed)',
            flexShrink: 0,
          }}
        >
          BB
        </div>
        <span
          className="sidebar-logo-text"
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            fontSize: '1rem',
            color: 'var(--on-surface)',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
          }}
        >
          BudgetBites
        </span>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '12px 0' }}>
        {NAV_ITEMS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            title={label}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 20px',
              marginBottom: '2px',
              position: 'relative',
              color: isActive ? 'var(--primary)' : 'var(--on-surface-dim)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.875rem',
              fontWeight: isActive ? 600 : 400,
              background: isActive ? 'rgba(255, 182, 137, 0.08)' : 'transparent',
              transition: 'color 0.15s ease, background 0.15s ease',
              textDecoration: 'none',
              overflow: 'hidden',
            })}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '3px',
                      height: '20px',
                      background: 'var(--primary-container)',
                      borderRadius: '0 2px 2px 0',
                    }}
                  />
                )}
                <span style={{ opacity: isActive ? 1 : 0.7, flexShrink: 0 }}>{icon}</span>
                <span className="sidebar-nav-label" style={{ whiteSpace: 'nowrap' }}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer credit */}
      <div
        className="sidebar-footer"
        style={{
          padding: '16px 20px',
          borderTop: '0.5px solid var(--outline-variant)',
        }}
      >
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.6875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--on-surface-dim)',
            lineHeight: 1.6,
          }}
        >
          Swiggy · Zomato
          <br />
          131k restaurants
        </p>
      </div>
    </aside>
  )
}
