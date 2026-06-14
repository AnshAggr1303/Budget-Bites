import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/recommend': 'Recommender',
}

export default function Header() {
  const { pathname } = useLocation()
  const title = PAGE_TITLES[pathname] ?? 'BudgetBites'

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        background: 'rgba(19, 19, 18, 0.8)',
        borderBottom: '0.5px solid var(--outline-variant)',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: 'Manrope, sans-serif',
          fontWeight: 600,
          fontSize: '0.9375rem',
          color: 'var(--on-surface)',
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </span>
      <span className="label-meta">
        131,048 restaurants · Swiggy + Zomato · Indian Metros
      </span>
    </header>
  )
}
