import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, Calendar, FileText, MessageCircle, BookOpen,
  Star, Users, BarChart2, Megaphone, LogOut, User, Stethoscope,
  ClipboardList, UserCheck,
} from 'lucide-react'

const patientLinks = [
  { to: '/patient', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/patient/assessment', icon: ClipboardList, label: 'Dental Assessment' },
  { to: '/patient/appointments', icon: Calendar, label: 'Appointments' },
  { to: '/patient/prescriptions', icon: FileText, label: 'Prescriptions' },
  { to: '/patient/chat', icon: MessageCircle, label: 'AI Assistant' },
  { to: '/patient/education', icon: BookOpen, label: 'Education' },
]

const doctorLinks = [
  { to: '/doctor', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/doctor/appointments', icon: Calendar, label: 'Appointments' },
  { to: '/doctor/prescriptions', icon: FileText, label: 'Prescriptions' },
  { to: '/doctor/community', icon: MessageCircle, label: 'Community Chat' },
]

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/patients', icon: Users, label: 'Patients' },
  { to: '/admin/doctors', icon: Stethoscope, label: 'Doctors' },
  { to: '/admin/campaigns', icon: Megaphone, label: 'Campaigns' },
  { to: '/admin/leads', icon: UserCheck, label: 'Leads' },
  { to: '/admin/reports', icon: BarChart2, label: 'Reports' },
]

function SidebarLink({ to, icon: Icon, label, end }) {
  return (
    <NavLink to={to} end={end}
      className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
    >
      <Icon size={18} />
      <span className="text-sm">{label}</span>
    </NavLink>
  )
}

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const links = user?.role === 'admin' ? adminLinks : user?.role === 'doctor' ? doctorLinks : patientLinks
  const roleColors = { patient: 'bg-primary-100 text-primary-700', doctor: 'bg-teal-100 text-teal-700', admin: 'bg-amber-100 text-amber-700' }

  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b border-slate-100">
        <button onClick={() => navigate('/')} className="flex items-center gap-2.5">
          <span className="text-xl">🦷</span>
          <span className="font-bold text-slate-800">Family <span className="text-primary-600">Dentist</span></span>
        </button>
      </div>

      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm">
            {user?.full_name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">{user?.full_name}</p>
            <span className={`badge text-[10px] ${roleColors[user?.role]}`}>{user?.role}</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {links.map(l => <SidebarLink key={l.to} {...l} />)}
      </nav>

      <div className="p-3 border-t border-slate-100">
        <button onClick={logout} className="sidebar-link w-full text-rose-500 hover:bg-rose-50 hover:text-rose-600">
          <LogOut size={17} />
          <span className="text-sm">Sign out</span>
        </button>
      </div>
    </aside>
  )
}
