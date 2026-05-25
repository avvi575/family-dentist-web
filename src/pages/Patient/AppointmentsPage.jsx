import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/ui/Badge'
import { appointmentAPI, doctorAPI } from '../../api'
import toast from 'react-hot-toast'
import { Calendar, Video, MapPin, Plus, X } from 'lucide-react'
import { format } from 'date-fns'

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])
  const [showBook, setShowBook] = useState(false)
  const [booking, setBooking] = useState({ doctor_id: '', type: 'video', scheduled_at: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    appointmentAPI.list().then(r => setAppointments(r.data)).catch(() => {})
    doctorAPI.listDoctors().then(r => setDoctors(r.data)).catch(() => {})
  }, [])

  const book = async () => {
    if (!booking.doctor_id || !booking.scheduled_at) return toast.error('Fill all fields')
    setLoading(true)
    try {
      const { data } = await appointmentAPI.book({ ...booking, doctor_id: +booking.doctor_id })
      setAppointments(prev => [data, ...prev])
      setShowBook(false)
      toast.success('Appointment booked!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Booking failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Appointments</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage your upcoming and past appointments.</p>
        </div>
        <button onClick={() => setShowBook(true)} className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={16} /> Book Appointment
        </button>
      </div>

      {/* Booking modal */}
      {showBook && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-slate-800 text-lg">Book Appointment</h2>
              <button onClick={() => setShowBook(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Select Doctor</label>
                <select className="input" value={booking.doctor_id} onChange={e => setBooking(p => ({ ...p, doctor_id: e.target.value }))}>
                  <option value="">Choose a doctor...</option>
                  {doctors.map(d => <option key={d.user_id} value={d.user_id}>{d.specialization} (ID: {d.user_id})</option>)}
                </select>
              </div>
              <div>
                <label className="label">Appointment Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {[{ val: 'video', icon: Video, label: 'Video Call' }, { val: 'offline', icon: MapPin, label: 'In Clinic' }].map(t => (
                    <button key={t.val} onClick={() => setBooking(p => ({ ...p, type: t.val }))}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${booking.type === t.val ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600 hover:border-primary-200'}`}>
                      <t.icon size={16} /> {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Date & Time</label>
                <input type="datetime-local" className="input" value={booking.scheduled_at}
                  min={new Date().toISOString().slice(0, 16)}
                  onChange={e => setBooking(p => ({ ...p, scheduled_at: e.target.value }))} />
              </div>
              <button onClick={book} disabled={loading} className="btn-primary w-full py-3 mt-2">
                {loading ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* List */}
      {appointments.length === 0 ? (
        <div className="card text-center py-16">
          <Calendar size={40} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400">No appointments yet</p>
          <button onClick={() => setShowBook(true)} className="btn-primary text-sm mt-4">Book your first appointment</button>
        </div>
      ) : (
        <div className="space-y-3">
          {appointments.map(a => (
            <div key={a.id} className="card flex items-center gap-4 p-4 hover:border-primary-200 transition-colors">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${a.type === 'video' ? 'bg-primary-100 text-primary-600' : 'bg-teal-100 text-teal-600'}`}>
                {a.type === 'video' ? <Video size={20} /> : <MapPin size={20} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 capitalize">{a.type} Consultation</p>
                <p className="text-sm text-slate-400 mt-0.5">{format(new Date(a.scheduled_at), 'EEEE, dd MMM yyyy — h:mm a')}</p>
                {a.notes && <p className="text-xs text-slate-400 mt-1 truncate">{a.notes}</p>}
              </div>
              <Badge status={a.status} />
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
