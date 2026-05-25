import { useState, useRef, useEffect } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { useAuth } from '../../context/AuthContext'
import { chatbotAPI } from '../../api'
import { Send, Bot, User, Stethoscope } from 'lucide-react'
import LoadingSpinner from '../../components/ui/LoadingSpinner'

export default function DoctorCommunityPage() {
  const { user } = useAuth()
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Welcome to the Doctor Community Hub! Ask clinical questions, discuss treatment protocols, or seek second opinions. Our AI assistant is here to provide evidence-based insights alongside peer responses." }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [roomId, setRoomId] = useState(null)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    setMessages(prev => [...prev, { role: 'doctor', content: text, name: user?.full_name }])
    setLoading(true)
    try {
      const { data } = await chatbotAPI.doctorChat({ message: text, room_id: roomId, history: messages.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.content })) })
      setRoomId(data.room_id)
      setMessages(prev => [...prev, { role: 'ai', content: data.reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: 'Unable to get a response. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  const prompts = ['How to differentiate reversible vs irreversible pulpitis?', 'Best management for dental abscess in pregnancy?', 'When to refer for orthognathic surgery?', 'Evidence for silver diamine fluoride in caries arrest?']

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <Stethoscope size={20} className="text-primary-600" />
            <h1 className="text-2xl font-bold text-slate-900">Doctor Community</h1>
          </div>
          <p className="text-slate-500 text-sm">Clinical discussions and AI-backed dental insights for practitioners.</p>
        </div>

        <div className="card flex-1 flex flex-col overflow-hidden p-0">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === 'doctor' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'ai' ? 'bg-teal-100 text-teal-600' : 'bg-primary-100 text-primary-600'}`}>
                  {m.role === 'ai' ? <Bot size={15} /> : <User size={15} />}
                </div>
                <div>
                  {m.role === 'doctor' && <p className="text-xs text-slate-400 mb-1 text-right">Dr. {m.name || 'You'}</p>}
                  {m.role === 'ai' && <p className="text-xs text-teal-600 font-medium mb-1">AI Clinical Assistant</p>}
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === 'ai' ? 'bg-slate-100 text-slate-700 rounded-tl-sm' : 'bg-primary-600 text-white rounded-tr-sm'}`}>
                    {m.content}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
                  <Bot size={15} className="text-teal-600" />
                </div>
                <div className="bg-slate-100 px-4 py-3 rounded-2xl flex items-center gap-2">
                  <LoadingSpinner size="sm" />
                  <span className="text-xs text-slate-400">Consulting clinical AI...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {messages.length <= 1 && (
            <div className="px-5 pb-3 flex flex-wrap gap-2">
              {prompts.map(q => (
                <button key={q} onClick={() => setInput(q)} className="text-xs bg-teal-50 text-teal-700 border border-teal-100 px-3 py-1.5 rounded-full hover:bg-teal-100 transition-colors">{q}</button>
              ))}
            </div>
          )}

          <div className="p-4 border-t border-slate-100 flex gap-3">
            <input className="input flex-1 text-sm" placeholder="Ask a clinical question or discuss a case..."
              value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} />
            <button onClick={send} disabled={!input.trim() || loading} className="btn-primary px-4 py-2.5">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
