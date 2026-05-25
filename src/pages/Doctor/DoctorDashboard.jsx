import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatCard from '../../components/ui/StatCard'
import Badge from '../../components/ui/Badge'
import { appointmentAPI } from '../../api'
import { Calendar, Users, FileText, MessageCircle, ArrowRight, Clock } from 'lucide-react'
import { format, isToday, isTomorrow } from 'date-fns'

export default function DoctorDashboard() {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    appointmentAPI.list().then(r => setAppointments(r.data)).catch(() => {})
  }, [])

  const today = appointments.filter(a => isToday(new Date(a.scheduled_at)))
  const upcoming = appointments.filter(a => a.status === 'scheduled' || a.status === 'confirmed')
  const completed = appointments.filter(a => a.status === 'completed')

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome, Dr. {user?.full_name?.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-500 mt-1">Here's your practice overview for today.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Appointments" value={appointments.length} icon={Calendar} color="primary" />
        <StatCard title="Today's Schedule" value={today.length} icon={Clock} color="teal" subtitle="Appointments today" />
        <StatCard title="Upcoming" value={upcoming.length} icon={Users} color="emerald" />
        <StatCard title="Completed" value={completed.length} icon={FileText} color="amber" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-800">Today's Appointments</h2>
            <Link to="/doctor/appointments" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
              All appointments <ArrowRight size={14} />
            </Link>
          </div>
          {today.length === 0 ? (
            <div className="text-center py-10">
              <Calendar size={36} className="text-slate-200 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">No appointments scheduled for today</p>
            </div>
          ) : (
            <div className="space-y-3">
              {today.map(a => (
                <div key={a.id} className="flex items-center gap-4 p-3.5 rounded-xl bg-primary-50 border border-primary-100">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {format(new Date(a.scheduled_at), 'HH')}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-800">Patient #{a.patient_id}</p>
                    <p className="text-xs text-slate-500">{format(new Date(a.scheduled_at), 'h:mm a')} — {a.type} consultation</p>
                  </div>
                  <Badge status={a.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="card">
            <h2 className="font-bold text-slate-800 mb-4">Quick Actions</h2>
            <div className="space-y-2.5">
              {[
                { to: '/doctor/appointments', icon: Calendar, label: 'View Appointments', color: 'bg-primary-100 text-primary-600' },
                { to: '/doctor/prescriptions', icon: FileText, label: 'Write Prescription', color: 'bg-teal-100 text-teal-600' },
                { to: '/doctor/community', icon: MessageCircle, label: 'Doctor Community', color: 'bg-emerald-100 text-emerald-600' },
              ].map(item => (
                <Link key={item.to} to={item.to} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 group">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.color} flex-shrink-0`}>
                    <item.icon size={16} />
                  </div>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-primary-600">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary-600 to-teal-600 text-white border-0">
            <h3 className="font-bold mb-2">Community Chat</h3>
            <p className="text-primary-100 text-sm mb-4">Discuss clinical cases with fellow dentists and get AI-backed insights.</p>
            <Link to="/doctor/community" className="inline-block bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Open Chat
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
