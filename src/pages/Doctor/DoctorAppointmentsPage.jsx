import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/ui/Badge'
import { appointmentAPI } from '../../api'
import { Calendar, Video, MapPin, Search } from 'lucide-react'
import { format } from 'date-fns'
import { Link } from 'react-router-dom'

export default function DoctorAppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    appointmentAPI.list().then(r => setAppointments(r.data)).catch(() => {})
  }, [])

  const filtered = appointments.filter(a => {
    if (filter !== 'all' && a.status !== filter) return false
    if (search && !String(a.patient_id).includes(search)) return false
    return true
  })

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Appointments</h1>
        <p className="text-slate-500 text-sm mt-0.5">All your patient appointments.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input pl-9 text-sm" placeholder="Search by patient ID..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'scheduled', 'confirmed', 'completed', 'cancelled'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 text-xs rounded-full border font-medium capitalize transition-all ${filter === s ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-200 text-slate-500 hover:border-primary-300'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-14">
          <Calendar size={36} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400">No appointments found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(a => (
            <div key={a.id} className="card flex items-center gap-4 p-4 hover:border-primary-200 transition-all">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${a.type === 'video' ? 'bg-primary-100 text-primary-600' : 'bg-teal-100 text-teal-600'}`}>
                {a.type === 'video' ? <Video size={18} /> : <MapPin size={18} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm">Patient #{a.patient_id}</p>
                <p className="text-xs text-slate-400">{format(new Date(a.scheduled_at), 'EEEE dd MMM yyyy, h:mm a')}</p>
                <p className="text-xs text-slate-300 capitalize mt-0.5">{a.type} consultation</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge status={a.status} />
                <Link to={`/doctor/prescriptions?appointment=${a.id}&patient=${a.patient_id}`}
                  className="text-xs text-primary-600 hover:underline font-medium">
                  Prescribe
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
