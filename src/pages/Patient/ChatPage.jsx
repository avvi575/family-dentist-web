import { useState, useRef, useEffect } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { chatbotAPI } from '../../api'
import { Send, Bot, User } from 'lucide-react'
import LoadingSpinner from '../../components/ui/LoadingSpinner'

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hi! I'm your dental AI assistant. Ask me anything about your dental health — symptoms, care tips, or appointment advice. How can I help you today?" }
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
    setMessages(prev => [...prev, { role: 'user', content: text }])
    setLoading(true)
    try {
      const { data } = await chatbotAPI.patientChat({ message: text, room_id: roomId, history: messages.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.content })) })
      setRoomId(data.room_id)
      setMessages(prev => [...prev, { role: 'ai', content: data.reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble responding right now. Please try again shortly." }])
    } finally {
      setLoading(false)
    }
  }

  const suggestedQuestions = ['What causes tooth sensitivity?', 'How often should I floss?', 'Signs I need a root canal?', 'Best foods for strong teeth?']

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-slate-900">AI Dental Assistant</h1>
          <p className="text-slate-500 text-sm">24/7 dental advice powered by AI. Not a substitute for professional diagnosis.</p>
        </div>

        <div className="card flex-1 flex flex-col overflow-hidden p-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'ai' ? 'bg-primary-100 text-primary-600' : 'bg-teal-100 text-teal-600'}`}>
                  {m.role === 'ai' ? <Bot size={15} /> : <User size={15} />}
                </div>
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === 'ai' ? 'bg-slate-100 text-slate-700 rounded-tl-sm' : 'bg-primary-600 text-white rounded-tr-sm'}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <Bot size={15} className="text-primary-600" />
                </div>
                <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-2">
                  <LoadingSpinner size="sm" />
                  <span className="text-xs text-slate-400">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggested questions */}
          {messages.length <= 1 && (
            <div className="px-5 pb-3 flex flex-wrap gap-2">
              {suggestedQuestions.map(q => (
                <button key={q} onClick={() => { setInput(q) }} className="text-xs bg-primary-50 text-primary-700 border border-primary-100 px-3 py-1.5 rounded-full hover:bg-primary-100 transition-colors">{q}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-slate-100 flex gap-3">
            <input
              className="input flex-1"
              placeholder="Ask about your dental health..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button onClick={send} disabled={!input.trim() || loading} className="btn-primary px-4 py-2.5 flex items-center gap-1.5 text-sm">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
