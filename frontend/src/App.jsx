import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import Dashboard from './pages/Dashboard'
import Recommender from './pages/Recommender'

/* Wrap routes so we can read location inside BrowserRouter */
function AnimatedRoutes() {
  const location = useLocation()
  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/recommend" element={<Recommender />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <main className="main-content" style={{ flex: 1, marginLeft: '220px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <AnimatedRoutes />
        </main>
      </div>
    </BrowserRouter>
  )
}
