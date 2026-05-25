import { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { educationAPI } from '../../api'
import { BookOpen, HelpCircle, ChevronDown, ChevronUp, Tag } from 'lucide-react'

const CATEGORIES = ['All', 'Preventive Care', 'Orthodontics', 'Gum Health', 'Cosmetic Dentistry', 'Children', 'Emergencies']

export default function EducationPage() {
  const [articles, setArticles] = useState([])
  const [faqs, setFaqs] = useState([])
  const [tab, setTab] = useState('articles')
  const [openFaq, setOpenFaq] = useState(null)
  const [category, setCategory] = useState('All')

  useEffect(() => {
    educationAPI.articles().then(r => setArticles(r.data)).catch(() => {})
    educationAPI.faqs().then(r => setFaqs(r.data)).catch(() => {})
  }, [])

  const demoArticles = articles.length > 0 ? articles : [
    { id: 1, title: 'How to Brush Your Teeth Correctly', category: 'Preventive Care', summary: 'Learn the proper technique for brushing that removes plaque effectively without damaging your enamel.', author: 'Dr. Priya Sharma', view_count: 1240, tags: 'hygiene,basics' },
    { id: 2, title: 'Understanding Gum Disease: Causes and Prevention', category: 'Gum Health', summary: 'Gum disease affects millions globally. Discover the warning signs, risk factors, and how to prevent it.', author: 'Dr. Rajesh Kumar', view_count: 876, tags: 'gum,periodontology' },
    { id: 3, title: 'Foods That Strengthen Your Teeth', category: 'Preventive Care', summary: 'Your diet plays a major role in dental health. These foods naturally protect and strengthen your enamel.', author: 'Dr. Anita Mehta', view_count: 654, tags: 'diet,nutrition' },
    { id: 4, title: 'When Should Children See a Dentist First?', category: 'Children', summary: 'Early dental visits set the stage for a lifetime of good oral health. Here is what parents need to know.', author: 'Dr. Suresh Patel', view_count: 432, tags: 'children,pediatric' },
  ]

  const demoFaqs = faqs.length > 0 ? faqs : [
    { id: 1, question: 'How often should I visit the dentist?', answer: 'Most dentists recommend visiting every 6 months for a routine check-up and professional cleaning. Some patients may need more frequent visits depending on their oral health condition.' },
    { id: 2, question: 'Is teeth whitening safe?', answer: 'Professional teeth whitening is generally safe when done by a qualified dentist. Over-the-counter products may cause sensitivity if overused. Always consult a dentist before starting any whitening regimen.' },
    { id: 3, question: 'What causes bad breath?', answer: 'Bad breath (halitosis) is commonly caused by poor oral hygiene, dry mouth, gum disease, or certain foods. Persistent bad breath should be evaluated by a dentist as it can indicate underlying conditions.' },
    { id: 4, question: 'At what age should children start flossing?', answer: 'Children should start flossing as soon as two teeth touch, usually around age 2-3. Parents should help with flossing until the child is about 10 years old.' },
    { id: 5, question: 'How do I know if I need a root canal?', answer: 'Symptoms that may indicate a root canal is needed include severe toothache, prolonged sensitivity to heat or cold, darkening of the tooth, and swelling in the gums near a tooth. See your dentist promptly for diagnosis.' },
  ]

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Education & Resources</h1>
        <p className="text-slate-500 text-sm mt-0.5">Expert-written articles and answers to your dental questions.</p>
      </div>

      <div className="flex gap-2 mb-6 border-b border-slate-200 pb-1">
        {[{ key: 'articles', icon: BookOpen, label: 'Articles' }, { key: 'faqs', icon: HelpCircle, label: 'FAQs' }].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-all ${tab === t.key ? 'border-primary-500 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'articles' && (
        <div>
          <div className="flex gap-2 flex-wrap mb-5">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`px-3 py-1.5 text-xs rounded-full border transition-all font-medium ${category === c ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-200 text-slate-500 hover:border-primary-300'}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {demoArticles.map(a => (
              <div key={a.id} className="card hover:border-primary-200 hover:shadow-card transition-all cursor-pointer group">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge bg-primary-100 text-primary-700 text-[11px]">{a.category}</span>
                  <span className="text-xs text-slate-300">•</span>
                  <span className="text-xs text-slate-400">{a.view_count} views</span>
                </div>
                <h3 className="font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">{a.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{a.summary}</p>
                <p className="text-xs text-slate-400 mt-3">By {a.author}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'faqs' && (
        <div className="space-y-2">
          {demoFaqs.map(f => (
            <div key={f.id} className="card border hover:border-primary-200 transition-all">
              <button className="w-full flex items-start justify-between gap-4 text-left" onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}>
                <p className="font-semibold text-slate-800 text-sm pr-2">{f.question}</p>
                {openFaq === f.id ? <ChevronUp size={16} className="text-primary-500 flex-shrink-0 mt-0.5" /> : <ChevronDown size={16} className="text-slate-400 flex-shrink-0 mt-0.5" />}
              </button>
              {openFaq === f.id && (
                <div className="mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                  {f.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
