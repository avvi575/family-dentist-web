import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatCard from '../../components/ui/StatCard'
import Badge from '../../components/ui/Badge'
import { assessmentAPI, appointmentAPI } from '../../api'
import { Calendar, ClipboardList, FileText, MessageCircle, ArrowRight, Activity } from 'lucide-react'
import { format } from 'date-fns'

export default function PatientDashboard() {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [assessments, setAssessments] = useState([])

  useEffect(() => {
    appointmentAPI.list().then(r => setAppointments(r.data.slice(0, 5))).catch(() => {})
    assessmentAPI.list().then(r => setAssessments(r.data.slice(0, 3))).catch(() => {})
  }, [])

  const upcoming = appointments.filter(a => a.status === 'scheduled' || a.status === 'confirmed')

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.full_name?.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-500 mt-1">Here's a summary of your dental health activity.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Appointments" value={appointments.length} icon={Calendar} color="primary" />
        <StatCard title="Assessments Done" value={assessments.length} icon={ClipboardList} color="teal" />
        <StatCard title="Upcoming" value={upcoming.length} icon={Activity} color="emerald" />
        <StatCard title="Prescriptions" value="—" icon={FileText} color="amber" subtitle="View in Records" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming appointments */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-800">Upcoming Appointments</h2>
            <Link to="/patient/appointments" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="text-center py-10">
              <Calendar size={36} className="text-slate-200 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">No upcoming appointments</p>
              <Link to="/patient/appointments" className="btn-primary text-sm mt-4 inline-block">Book Now</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map(a => (
                <div key={a.id} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-primary-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600">
                      <Calendar size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 capitalize">{a.type} Consultation</p>
                      <p className="text-xs text-slate-400">{format(new Date(a.scheduled_at), 'dd MMM yyyy, h:mm a')}</p>
                    </div>
                  </div>
                  <Badge status={a.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="space-y-4">
          <div className="card">
            <h2 className="font-bold text-slate-800 mb-4">Quick Actions</h2>
            <div className="space-y-2.5">
              {[
                { to: '/patient/assessment', icon: ClipboardList, label: 'New Assessment', desc: 'Check your dental health', color: 'bg-primary-100 text-primary-600' },
                { to: '/patient/appointments', icon: Calendar, label: 'Book Appointment', desc: 'Video or in-clinic', color: 'bg-teal-100 text-teal-600' },
                { to: '/patient/chat', icon: MessageCircle, label: 'Ask AI Assistant', desc: '24/7 dental advice', color: 'bg-emerald-100 text-emerald-600' },
                { to: '/patient/prescriptions', icon: FileText, label: 'My Prescriptions', desc: 'View health records', color: 'bg-amber-100 text-amber-600' },
              ].map(item => (
                <Link key={item.to} to={item.to} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.color} flex-shrink-0`}>
                    <item.icon size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800 group-hover:text-primary-600">{item.label}</p>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
