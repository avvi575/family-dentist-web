import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { prescriptionAPI } from '../../api'
import toast from 'react-hot-toast'
import { FileText, Send, CheckCircle } from 'lucide-react'

export default function PrescriptionFormPage() {
  const [params] = useSearchParams()
  const appointmentId = params.get('appointment') || ''
  const patientId = params.get('patient') || ''

  const [form, setForm] = useState({
    appointment_id: appointmentId,
    patient_id: patientId,
    medications: '',
    dosage_instructions: '',
    notes: '',
    findings: '',
    recommendations: '',
    severity: 'moderate',
  })
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState(null)
  const [pushing, setPushing] = useState(false)

  const save = async () => {
    if (!form.appointment_id || !form.patient_id) return toast.error('Appointment and Patient ID required')
    setLoading(true)
    try {
      const { data } = await prescriptionAPI.create({
        appointment_id: +form.appointment_id,
        patient_id: +form.patient_id,
        medications: form.medications,
        dosage_instructions: form.dosage_instructions,
        notes: form.notes,
        diagnosis: form.findings ? { findings: form.findings, recommendations: form.recommendations, severity: form.severity } : undefined,
      })
      setCreated(data)
      toast.success('Prescription saved!')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Failed to save')
    } finally {
      setLoading(false)
    }
  }

  const push = async () => {
    setPushing(true)
    try {
      await prescriptionAPI.push(created.id)
      toast.success('Prescription pushed to patient!')
      setCreated(p => ({ ...p, is_pushed_to_patient: true }))
    } catch (e) {
      toast.error('Push failed')
    } finally {
      setPushing(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Write Prescription</h1>
          <p className="text-slate-500 text-sm mt-0.5">Create and send a prescription to your patient.</p>
        </div>

        <div className="card space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Appointment ID</label>
              <input className="input" value={form.appointment_id} onChange={e => setForm(p => ({ ...p, appointment_id: e.target.value }))} placeholder="e.g. 12" />
            </div>
            <div>
              <label className="label">Patient ID</label>
              <input className="input" value={form.patient_id} onChange={e => setForm(p => ({ ...p, patient_id: e.target.value }))} placeholder="e.g. 5" />
            </div>
          </div>

          <div>
            <label className="label">Medications</label>
            <textarea className="input h-24 resize-none" placeholder="e.g. Amoxicillin 500mg, Ibuprofen 400mg..." value={form.medications} onChange={e => setForm(p => ({ ...p, medications: e.target.value }))} />
          </div>
          <div>
            <label className="label">Dosage Instructions</label>
            <textarea className="input h-20 resize-none" placeholder="e.g. Take Amoxicillin 3x daily after meals for 5 days..." value={form.dosage_instructions} onChange={e => setForm(p => ({ ...p, dosage_instructions: e.target.value }))} />
          </div>
          <div>
            <label className="label">Doctor's Notes (optional)</label>
            <input className="input" placeholder="Any additional instructions for the patient..." value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} />
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="font-semibold text-slate-700 text-sm mb-3">Diagnosis Report (optional)</h3>
            <div className="space-y-3">
              <div>
                <label className="label">Clinical Findings</label>
                <textarea className="input h-20 resize-none" placeholder="e.g. Deep caries in tooth #16 with periapical involvement..." value={form.findings} onChange={e => setForm(p => ({ ...p, findings: e.target.value }))} />
              </div>
              <div>
                <label className="label">Recommendations</label>
                <input className="input" placeholder="e.g. Root canal treatment recommended within 2 weeks..." value={form.recommendations} onChange={e => setForm(p => ({ ...p, recommendations: e.target.value }))} />
              </div>
              <div>
                <label className="label">Severity</label>
                <select className="input" value={form.severity} onChange={e => setForm(p => ({ ...p, severity: e.target.value }))}>
                  {['low', 'moderate', 'high', 'urgent'].map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            {!created ? (
              <button onClick={save} disabled={loading} className="btn-primary flex-1 py-3 flex items-center justify-center gap-2">
                <FileText size={16} /> {loading ? 'Saving...' : 'Save Prescription'}
              </button>
            ) : (
              <>
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                  <CheckCircle size={16} /> Saved #{created.id}
                </div>
                <button onClick={push} disabled={pushing || created.is_pushed_to_patient} className="btn-primary flex-1 py-3 flex items-center justify-center gap-2">
                  <Send size={16} />
                  {created.is_pushed_to_patient ? 'Sent to Patient' : pushing ? 'Sending...' : 'Push to Patient'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
