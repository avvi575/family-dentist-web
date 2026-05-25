import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/ui/Badge'
import { adminAPI } from '../../api'
import { Stethoscope, CheckCircle, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([])

  useEffect(() => {
    adminAPI.doctors().then(r => setDoctors(r.data)).catch(() => {})
  }, [])

  const approve = async (id) => {
    try {
      await adminAPI.approveDoctor(id)
      toast.success('Doctor approved')
      setDoctors(prev => prev.map(d => d.id === id ? { ...d, _status: 'approved' } : d))
    } catch { toast.error('Failed') }
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Doctors</h1>
        <p className="text-slate-500 text-sm mt-0.5">Manage doctor onboarding and approvals.</p>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>{['Doctor', 'Email', 'Status', 'Actions'].map(h => <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {doctors.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-12 text-slate-300">No doctors found</td></tr>
            ) : doctors.map(d => (
              <tr key={d.id} className="hover:bg-slate-50">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs">{d.full_name?.[0]}</div>
                    <span className="font-medium text-slate-800">{d.full_name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-500">{d.email || '—'}</td>
                <td className="px-5 py-3.5"><span className="badge bg-amber-100 text-amber-700">Pending</span></td>
                <td className="px-5 py-3.5">
                  <div className="flex gap-2">
                    <button onClick={() => approve(d.id)} className="flex items-center gap-1 text-xs text-emerald-600 hover:underline font-medium">
                      <CheckCircle size={13} /> Approve
                    </button>
                    <button className="flex items-center gap-1 text-xs text-red-500 hover:underline font-medium">
                      <XCircle size={13} /> Suspend
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
