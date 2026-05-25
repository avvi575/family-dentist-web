import { useState, useEffect } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { assessmentAPI } from '../../api'
import toast from 'react-hot-toast'
import { CheckCircle, ChevronRight, ChevronLeft, Brain, AlertCircle } from 'lucide-react'

const QUESTIONS = [
  { id: 'q1', text: 'Where is the pain or discomfort?', type: 'text', placeholder: 'e.g. upper right molar, gums, jaw...' },
  { id: 'q2', text: 'How long have you had this issue?', type: 'select', options: ['Less than a day', '1-3 days', '1 week', 'More than a week', 'Ongoing for months'] },
  { id: 'q3', text: 'Rate the severity (1 = mild, 10 = severe)', type: 'slider' },
  { id: 'q4', text: 'Is the pain constant or intermittent?', type: 'select', options: ['Constant', 'Intermittent', 'Only when eating/drinking', 'Only at night'] },
  { id: 'q5', text: 'Are you sensitive to hot or cold foods?', type: 'boolean' },
  { id: 'q6', text: 'Do you notice any swelling or bleeding?', type: 'boolean' },
  { id: 'q7', text: 'Any known allergies to dental materials?', type: 'text', placeholder: 'e.g. latex, specific medications...' },
]

const urgencyColors = { high: 'bg-red-50 border-red-200 text-red-700', moderate: 'bg-amber-50 border-amber-200 text-amber-700', low: 'bg-emerald-50 border-emerald-200 text-emerald-700' }

export default function AssessmentPage() {
  const [step, setStep] = useState(0) // 0=intro, 1..n=questions, n+1=result
  const [answers, setAnswers] = useState({})
  const [complaint, setComplaint] = useState('')
  const [painLevel, setPainLevel] = useState(5)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])

  useEffect(() => {
    assessmentAPI.list().then(r => setHistory(r.data)).catch(() => {})
  }, [])

  const totalSteps = QUESTIONS.length
  const currentQ = QUESTIONS[step - 1]

  const handleAnswer = (val) => setAnswers(prev => ({ ...prev, [currentQ.id]: val }))

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const { data: assessment } = await assessmentAPI.create({
        chief_complaint: complaint,
        pain_level: painLevel,
      })
      const answersList = QUESTIONS.map(q => ({ question: q.text, answer: String(answers[q.id] || '') }))
      const { data } = await assessmentAPI.submit(assessment.id, { answers: answersList, chief_complaint: complaint, pain_level: painLevel })
      setResult(data)
      setStep(totalSteps + 1)
      toast.success('Assessment complete!')
    } catch (e) {
      toast.error('Assessment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Dental Assessment</h1>
        <p className="text-slate-500 text-sm mb-8">Answer a few questions and receive an AI-backed preliminary diagnosis.</p>

        {/* Intro */}
        {step === 0 && (
          <div className="space-y-6">
            <div className="card border-primary-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 flex-shrink-0">
                  <Brain size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-800 text-lg">AI-Backed Preliminary Assessment</h2>
                  <p className="text-slate-500 text-sm mt-1">Our clinical AI will analyse your symptoms and provide a preliminary diagnosis with specialist recommendations.</p>
                </div>
              </div>
              <div>
                <label className="label">Describe your main dental concern</label>
                <textarea
                  className="input h-24 resize-none"
                  placeholder="e.g. I have a sharp pain in my upper right tooth when eating cold food..."
                  value={complaint}
                  onChange={e => setComplaint(e.target.value)}
                />
              </div>
              <div className="mt-4">
                <label className="label">Pain level: <span className="text-primary-600 font-bold">{painLevel}/10</span></label>
                <input type="range" min={1} max={10} value={painLevel} onChange={e => setPainLevel(+e.target.value)}
                  className="w-full accent-primary-600" />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>No pain</span><span>Severe</span>
                </div>
              </div>
              <button onClick={() => setStep(1)} disabled={!complaint.trim()} className="btn-primary w-full mt-6 py-3">
                Start Assessment <ChevronRight size={16} className="inline" />
              </button>
            </div>

            {history.length > 0 && (
              <div className="card">
                <h3 className="font-semibold text-slate-700 mb-3 text-sm">Previous Assessments</h3>
                <div className="space-y-2">
                  {history.slice(0, 3).map(a => (
                    <div key={a.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-sm">
                      <span className="text-slate-600 truncate flex-1">{a.chief_complaint || 'No description'}</span>
                      <span className={`badge ml-3 ${a.status === 'analysed' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{a.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Questions */}
        {step >= 1 && step <= totalSteps && (
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-slate-400">Question {step} of {totalSteps}</span>
              <div className="flex gap-1">
                {QUESTIONS.map((_, i) => (
                  <div key={i} className={`h-1.5 w-8 rounded-full transition-all ${i < step ? 'bg-primary-500' : 'bg-slate-200'}`} />
                ))}
              </div>
            </div>

            <h2 className="text-lg font-semibold text-slate-800 mb-6">{currentQ.text}</h2>

            {currentQ.type === 'text' && (
              <input className="input" placeholder={currentQ.placeholder} value={answers[currentQ.id] || ''}
                onChange={e => handleAnswer(e.target.value)} />
            )}
            {currentQ.type === 'select' && (
              <div className="space-y-2">
                {currentQ.options.map(opt => (
                  <button key={opt} onClick={() => handleAnswer(opt)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${answers[currentQ.id] === opt ? 'border-primary-500 bg-primary-50 text-primary-700 font-medium' : 'border-slate-200 hover:border-primary-200 text-slate-600'}`}>
                    {opt}
                  </button>
                ))}
              </div>
            )}
            {currentQ.type === 'boolean' && (
              <div className="flex gap-4">
                {['Yes', 'No'].map(opt => (
                  <button key={opt} onClick={() => handleAnswer(opt)}
                    className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all ${answers[currentQ.id] === opt ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 hover:border-primary-200 text-slate-600'}`}>
                    {opt}
                  </button>
                ))}
              </div>
            )}

            <div className="flex gap-3 mt-8">
              <button onClick={() => setStep(s => s - 1)} className="btn-secondary flex items-center gap-2">
                <ChevronLeft size={16} /> Back
              </button>
              {step < totalSteps ? (
                <button onClick={() => setStep(s => s + 1)} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={loading} className="btn-primary flex-1">
                  {loading ? 'Analysing...' : 'Get AI Diagnosis'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Result */}
        {step === totalSteps + 1 && result && (
          <div className="space-y-5">
            <div className="card border-2 border-primary-100 bg-primary-50/30">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle size={24} className="text-primary-600" />
                <h2 className="font-bold text-slate-800 text-lg">Assessment Complete</h2>
              </div>
              <div className={`p-4 rounded-xl border mb-4 ${urgencyColors[result.ai_confidence_score > 0.85 ? 'high' : 'moderate']}`}>
                <p className="font-semibold text-sm mb-1">Preliminary Diagnosis</p>
                <p className="text-xl font-bold">{result.ai_diagnosis}</p>
                <p className="text-sm mt-1 opacity-75">Confidence: {Math.round((result.ai_confidence_score || 0) * 100)}%</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-slate-400 text-xs mb-1">Recommended Specialist</p>
                  <p className="font-semibold text-slate-800">{result.ai_recommended_specialist || 'General Dentist'}</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-slate-100">
                  <p className="text-slate-400 text-xs mb-1">Referral Needed</p>
                  <p className={`font-semibold ${result.referral_needed ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {result.referral_needed ? 'Yes' : 'Not immediately'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { setStep(0); setResult(null); setAnswers({}); }} className="btn-secondary flex-1">New Assessment</button>
              <a href="/patient/appointments" className="btn-primary flex-1 text-center">Book Appointment</a>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
