import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Badge from '../../components/ui/Badge'
import { adminAPI } from '../../api'
import { Megaphone, Plus, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState([])
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ name: '', type: 'email', target_segment: '', description: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    adminAPI.campaigns().then(r => setCampaigns(r.data)).catch(() => {})
  }, [])

  const create = async () => {
    if (!form.name) return toast.error('Campaign name required')
    setLoading(true)
    try {
      const { data } = await adminAPI.createCampaign(form)
      setCampaigns(prev => [data, ...prev])
      setShowCreate(false)
      toast.success('Campaign created!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Campaigns</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage marketing and outreach campaigns.</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={16} /> New Campaign
        </button>
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-slate-800">New Campaign</h2>
              <button onClick={() => setShowCreate(false)}><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Campaign Name</label>
                <input className="input" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Free Dental Check-up Drive" />
              </div>
              <div>
                <label className="label">Type</label>
                <select className="input" value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                  {['email', 'sms', 'push', 'social'].map(t => <option key={t} value={t} className="capitalize">{t}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Target Segment</label>
                <input className="input" value={form.target_segment} onChange={e => setForm(p => ({ ...p, target_segment: e.target.value }))} placeholder="e.g. New patients, 18-35 age group..." />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input h-20 resize-none" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Campaign goals and details..." />
              </div>
              <button onClick={create} disabled={loading} className="btn-primary w-full py-3">{loading ? 'Creating...' : 'Create Campaign'}</button>
            </div>
          </div>
        </div>
      )}

      {campaigns.length === 0 ? (
        <div className="card text-center py-14">
          <Megaphone size={36} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400">No campaigns yet</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {campaigns.map(c => (
            <div key={c.id} className="card hover:border-primary-200 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Megaphone size={18} />
                </div>
                <div className="flex gap-2">
                  <Badge status={c.status} />
                  <span className="badge bg-sky-100 text-sky-700 capitalize">{c.type}</span>
                </div>
              </div>
              <h3 className="font-bold text-slate-800 mb-1">{c.name}</h3>
              {c.target_segment && <p className="text-xs text-primary-600 font-medium mb-1">Target: {c.target_segment}</p>}
              {c.description && <p className="text-sm text-slate-500 line-clamp-2">{c.description}</p>}
              <p className="text-xs text-slate-300 mt-3">{format(new Date(c.created_at), 'dd MMM yyyy')}</p>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
