import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatCard from '../../components/ui/StatCard'
import { adminAPI } from '../../api'
import { Users, Calendar, DollarSign, TrendingUp, Star, UserCheck } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const COLORS = ['#0891b2', '#0d9488', '#10b981', '#f59e0b', '#ef4444']

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    adminAPI.dashboard().then(r => setStats(r.data)).catch(() => {})
  }, [])

  const appointmentData = stats ? Object.entries(stats.appointments.by_status).map(([name, value]) => ({ name, value })) : []
  const userRoleData = stats ? Object.entries(stats.users.by_role).map(([name, value]) => ({ name, value })) : []
  const leadData = stats ? Object.entries(stats.leads).map(([name, value]) => ({ name, value })) : []

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-500 mt-1">Platform overview and key metrics.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Users" value={stats?.users.total_users ?? '—'} icon={Users} color="primary" />
        <StatCard title="Total Appointments" value={stats?.appointments.total ?? '—'} icon={Calendar} color="teal" />
        <StatCard title="Total Revenue" value={stats ? `$${stats.revenue.total_revenue}` : '—'} icon={DollarSign} color="emerald" />
        <StatCard title="Avg. Rating" value={stats ? `${stats.ratings.average_rating}/5` : '—'} icon={Star} color="amber" subtitle={`${stats?.ratings.total_reviews ?? 0} reviews`} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="card lg:col-span-2">
          <h2 className="font-bold text-slate-800 mb-4">Appointments by Status</h2>
          {appointmentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={appointmentData} margin={{ top: 0, right: 0, bottom: 0, left: -10 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }} />
                <Bar dataKey="value" fill="#0891b2" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-300 text-sm">No data yet</div>
          )}
        </div>

        <div className="card">
          <h2 className="font-bold text-slate-800 mb-4">Users by Role</h2>
          {userRoleData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={userRoleData} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius={70} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                  {userRoleData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-300 text-sm">No data yet</div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-bold text-slate-800 mb-4">Lead Funnel</h2>
          {leadData.length > 0 ? (
            <div className="space-y-3">
              {leadData.map((item, i) => {
                const maxVal = Math.max(...leadData.map(d => d.value), 1)
                return (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 capitalize font-medium">{item.name}</span>
                      <span className="text-slate-400">{item.value}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${(item.value / maxVal) * 100}%`, backgroundColor: COLORS[i % COLORS.length] }} />
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center text-slate-300 text-sm py-8">No lead data</div>
          )}
        </div>

        <div className="card">
          <h2 className="font-bold text-slate-800 mb-4">Appointment Types</h2>
          {stats?.appointments.by_type ? (
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(stats.appointments.by_type).map(([type, count], i) => (
                <div key={type} className={`p-4 rounded-xl text-center ${i === 0 ? 'bg-primary-50' : 'bg-teal-50'}`}>
                  <p className={`text-3xl font-bold ${i === 0 ? 'text-primary-600' : 'text-teal-600'}`}>{count}</p>
                  <p className={`text-sm font-medium capitalize mt-1 ${i === 0 ? 'text-primary-500' : 'text-teal-500'}`}>{type}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-300 text-sm py-8">No data</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
