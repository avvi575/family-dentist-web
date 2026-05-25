import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { prescriptionAPI } from '../../api'
import { FileText, Pill, Calendar, ChevronDown, ChevronUp } from 'lucide-react'
import { format } from 'date-fns'

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState([])
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    prescriptionAPI.myPrescriptions().then(r => setPrescriptions(r.data)).catch(() => {})
  }, [])

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Prescriptions & Records</h1>
        <p className="text-slate-500 text-sm mt-0.5">Your prescription history from all consultations.</p>
      </div>

      {prescriptions.length === 0 ? (
        <div className="card text-center py-16">
          <FileText size={40} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400">No prescriptions yet</p>
          <p className="text-slate-300 text-sm mt-1">Prescriptions will appear here after your consultations.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {prescriptions.map(p => (
            <div key={p.id} className="card border hover:border-primary-200 transition-all">
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">Prescription #{p.id}</p>
                    <p className="text-xs text-slate-400">{format(new Date(p.created_at), 'dd MMM yyyy')}</p>
                  </div>
                </div>
                {expanded === p.id ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
              </div>

              {expanded === p.id && (
                <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">
                  {p.medications && (
                    <div className="flex gap-3">
                      <Pill size={16} className="text-primary-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-400 font-medium mb-1">MEDICATIONS</p>
                        <p className="text-sm text-slate-700 whitespace-pre-line">{p.medications}</p>
                      </div>
                    </div>
                  )}
                  {p.dosage_instructions && (
                    <div className="flex gap-3">
                      <Calendar size={16} className="text-teal-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-400 font-medium mb-1">DOSAGE INSTRUCTIONS</p>
                        <p className="text-sm text-slate-700 whitespace-pre-line">{p.dosage_instructions}</p>
                      </div>
                    </div>
                  )}
                  {p.notes && (
                    <div className="bg-primary-50 rounded-xl p-3 text-sm text-primary-700">
                      <span className="font-medium">Doctor's Notes: </span>{p.notes}
                    </div>
                  )}
                  {p.diagnosis_report && (
                    <div className="bg-teal-50 rounded-xl p-3 border border-teal-100">
                      <p className="text-xs font-semibold text-teal-700 mb-2">DIAGNOSIS REPORT</p>
                      <p className="text-sm text-teal-800">{p.diagnosis_report.findings}</p>
                      {p.diagnosis_report.recommendations && (
                        <p className="text-xs text-teal-600 mt-2">{p.diagnosis_report.recommendations}</p>
                      )}
                    </div>
                  )}
                  {p.follow_up_date && (
                    <p className="text-xs text-slate-400">
                      Follow-up: <span className="text-primary-600 font-medium">{format(new Date(p.follow_up_date), 'dd MMM yyyy')}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
