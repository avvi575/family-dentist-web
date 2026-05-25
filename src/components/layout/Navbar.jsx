import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LogOut, User, LayoutDashboard } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const dashboardPath = user?.role === 'doctor' ? '/doctor' : user?.role === 'admin' ? '/admin' : '/patient'

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="text-2xl">🦷</span>
          <span className="font-bold text-lg text-slate-800">
            The <span className="text-primary-600">Family</span> Dentist
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <a href="#features" className="btn-ghost text-sm">Features</a>
          <a href="#how-it-works" className="btn-ghost text-sm">How it works</a>
          <a href="#education" className="btn-ghost text-sm">Education</a>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <button onClick={() => navigate(dashboardPath)} className="btn-secondary flex items-center gap-2 text-sm py-2">
                <LayoutDashboard size={15} /> Dashboard
              </button>
              <button onClick={logout} className="btn-ghost flex items-center gap-2 text-sm">
                <LogOut size={15} /> Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm">Sign in</Link>
              <Link to="/register" className="btn-primary text-sm">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
