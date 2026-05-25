import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { adminAPI } from '../../api'
import { Users, Search, Eye } from 'lucide-react'

export default function AdminPatientsPage() {
  const [patients, setPatients] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    adminAPI.patients(search || undefined).then(r => setPatients(r.data)).catch(() => {})
  }, [search])

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Patients</h1>
        <p className="text-slate-500 text-sm mt-0.5">All registered patients on the platform.</p>
      </div>
      <div className="relative mb-4">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input className="input pl-9 text-sm" placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>{['Name', 'Email / Phone', 'Status', 'Role', ''].map(h => <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {patients.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-12 text-slate-300">No patients found</td></tr>
            ) : patients.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {p.full_name?.[0]}
                    </div>
                    <span className="font-medium text-slate-800">{p.full_name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-500">{p.email || p.phone || '—'}</td>
                <td className="px-5 py-3.5">
                  <span className={`badge ${p.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                    {p.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-5 py-3.5"><span className="badge bg-primary-100 text-primary-700 capitalize">{p.role}</span></td>
                <td className="px-5 py-3.5 text-right">
                  <button className="text-xs text-primary-600 hover:underline flex items-center gap-1 ml-auto">
                    <Eye size={13} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
