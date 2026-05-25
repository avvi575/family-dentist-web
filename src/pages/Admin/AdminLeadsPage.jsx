import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/ui/Badge'
import { adminAPI } from '../../api'
import { UserCheck } from 'lucide-react'
import { format } from 'date-fns'

const STAGES = ['new', 'contacted', 'interested', 'converted', 'lost']

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState([])

  useEffect(() => {
    adminAPI.leads().then(r => setLeads(r.data)).catch(() => {})
  }, [])

  const updateStage = async (id, stage) => {
    try {
      await adminAPI.updateLead(id, { stage })
      setLeads(prev => prev.map(l => l.id === id ? { ...l, stage } : l))
    } catch {}
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
        <p className="text-slate-500 text-sm mt-0.5">Track and manage lead conversions.</p>
      </div>

      {leads.length === 0 ? (
        <div className="card text-center py-14">
          <UserCheck size={36} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400">No leads yet</p>
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>{['Lead', 'Contact', 'Source', 'Stage', 'Date'].map(h => <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {leads.map(l => (
                <tr key={l.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{l.name}</td>
                  <td className="px-5 py-3.5 text-slate-500">{l.email || l.phone || '—'}</td>
                  <td className="px-5 py-3.5 text-slate-400 capitalize">{l.source || '—'}</td>
                  <td className="px-5 py-3.5">
                    <select value={l.stage} onChange={e => updateStage(l.id, e.target.value)}
                      className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white capitalize focus:outline-none focus:border-primary-400">
                      {STAGES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400 text-xs">{format(new Date(l.created_at), 'dd MMM yyyy')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  )
}
