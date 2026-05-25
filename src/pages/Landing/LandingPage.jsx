import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import {
  Video, Calendar, Brain, FileText, MessageCircle, BookOpen,
  Star, Shield, Clock, ChevronRight, CheckCircle, ArrowRight,
} from 'lucide-react'

const features = [
  { icon: Brain, title: 'AI Dental Assessment', desc: 'Answer a few questions and get an instant preliminary diagnosis powered by clinical AI algorithms.', color: 'primary' },
  { icon: Video, title: 'Video Consultations', desc: 'Connect with our specialist dentists face-to-face from the comfort of your home.', color: 'teal' },
  { icon: Calendar, title: 'Easy Appointment Booking', desc: 'Book video or in-clinic appointments in seconds. Automated reminders keep you on track.', color: 'emerald' },
  { icon: FileText, title: 'Digital Prescriptions', desc: 'Receive your prescriptions and diagnosis reports digitally, securely stored in your health record.', color: 'amber' },
  { icon: MessageCircle, title: 'AI Chat Assistant', desc: '24/7 dental advice chatbot to answer your questions any time of the day.', color: 'rose' },
  { icon: BookOpen, title: 'Patient Education', desc: 'Access a rich library of articles, FAQs, and preventive care tips tailored to your needs.', color: 'violet' },
]

const steps = [
  { num: '01', title: 'Create your account', desc: 'Sign up in seconds using your email or phone number.' },
  { num: '02', title: 'Complete an assessment', desc: 'Answer guided dental questions and optionally upload images.' },
  { num: '03', title: 'Get AI diagnosis', desc: 'Our clinical AI analyses your responses and identifies the likely condition.' },
  { num: '04', title: 'Book & consult', desc: 'Connect with the right specialist via video or visit a clinic near you.' },
]

const educationTips = [
  { emoji: '🪥', title: 'The Right Way to Brush', category: 'Hygiene', time: '3 min read', desc: 'Most people brush too hard or too fast. Learn the 2-minute technique dentists recommend for maximum plaque removal.' },
  { emoji: '🦷', title: 'Understanding Cavities', category: 'Prevention', time: '4 min read', desc: 'Cavities form in stages — and early stages are completely reversible. Know the signs before they become painful.' },
  { emoji: '🍎', title: 'Foods That Harm Your Teeth', category: 'Nutrition', time: '3 min read', desc: 'Acidic drinks, sticky sweets, and even some "healthy" foods can erode enamel. Here\'s what to watch out for.' },
  { emoji: '😴', title: 'Teeth Grinding & Sleep', category: 'Bruxism', time: '5 min read', desc: 'Bruxism affects 1 in 3 adults and most don\'t know they have it. Discover the warning signs and how to protect your teeth.' },
  { emoji: '🧵', title: 'Why Flossing Still Matters', category: 'Hygiene', time: '3 min read', desc: 'Your toothbrush misses 40% of each tooth\'s surface. Flossing once a day prevents gum disease and bad breath effectively.' },
  { emoji: '👶', title: 'Children\'s Dental Health', category: 'Family', time: '4 min read', desc: 'The habits formed before age 10 determine dental health for life. A paediatric dentist explains what parents need to know.' },
]

const testimonials = [
  { name: 'Priya S.', role: 'Patient', rating: 5, text: 'The AI assessment caught my early-stage cavity before it became a painful problem. Quick, accurate, and so convenient!' },
  { name: 'Dr. Rajesh M.', role: 'Dentist', rating: 5, text: "The platform streamlines my workflow completely. Patient histories, prescriptions, and community chat — all in one place." },
  { name: 'Anita K.', role: 'Patient', rating: 5, text: 'I live 40 km from the nearest dentist. This service has been a lifesaver. Video consultation quality is excellent.' },
]

const stats = [
  { value: '15,000+', label: 'Patients Served' },
  { value: '500+', label: 'Specialist Dentists' },
  { value: '94%', label: 'Satisfaction Rate' },
  { value: '24/7', label: 'AI Support' },
]

const iconColors = {
  primary: 'bg-primary-100 text-primary-600',
  teal:    'bg-teal-100 text-teal-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  amber:   'bg-amber-100 text-amber-600',
  rose:    'bg-rose-100 text-rose-600',
  violet:  'bg-violet-100 text-violet-600',
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-teal-50 pt-20 pb-28">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-100/40 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-100/40 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-8">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full">
            <Shield size={14} /> Trusted by 15,000+ patients across India
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight max-w-3xl">
            Dental care that fits{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-500">
              your life
            </span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
            Get expert dental assessments, video consultations, and prescriptions — all from the comfort of your home.
            Timely care turns costly treatments into simple fixes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/assessment" className="btn-primary text-base px-8 py-3.5 flex items-center gap-2">
              Start Free Assessment <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-3.5">
              Sign In
            </Link>
          </div>
          <div className="flex items-center gap-6 pt-2">
            {['No appointment needed', 'AI-backed results', 'Specialist referrals'].map(t => (
              <div key={t} className="flex items-center gap-1.5 text-sm text-slate-500">
                <CheckCircle size={14} className="text-primary-500" /> {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary-600 py-12">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map(s => (
            <div key={s.label}>
              <p className="text-4xl font-extrabold">{s.value}</p>
              <p className="text-primary-100 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything you need for your dental health</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">A complete digital platform connecting patients with the right dental care at the right time.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="group p-7 rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-card transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${iconColors[f.color]}`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-gradient-to-br from-slate-50 to-primary-50/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How it works</h2>
            <p className="text-slate-500 text-lg">From symptom to solution in 4 simple steps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-primary-100 z-0 translate-x-3" />
                )}
                <div className="card relative z-10 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary-600 text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">{s.num}</div>
                  <h3 className="font-bold text-slate-800 mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block bg-violet-100 text-violet-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Patient Education</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Knowledge is the best prevention</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Evidence-based dental health articles written and reviewed by our specialist dentists.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {educationTips.map(tip => (
              <div key={tip.title} className="card hover:shadow-card transition-all duration-200 hover:-translate-y-1 cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{tip.emoji}</span>
                  <span className="text-xs bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-medium">{tip.category}</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{tip.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{tip.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={11} /> {tip.time}</span>
                  <Link to="/patient/education" className="text-xs text-primary-600 font-semibold hover:underline flex items-center gap-1">
                    Read more <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/patient/education" className="btn-secondary inline-flex items-center gap-2 px-8 py-3">
              <BookOpen size={16} /> Browse All Articles & FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Loved by patients & doctors</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="card">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-teal-600">
        <div className="max-w-3xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-extrabold mb-4">Ready to take care of your smile?</h2>
          <p className="text-primary-100 text-lg mb-8">Join thousands of patients who trust The Family Dentist for timely, expert dental guidance.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-2xl hover:bg-primary-50 transition-all duration-200 shadow-lg hover:shadow-xl text-base">
            Get Started — It's Free <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-white">
            <span className="text-xl">🦷</span>
            <span className="font-bold">The Family Dentist</span>
          </div>
          <p className="text-sm">© 2025 The Family Dentist. Timely dental care turns costly treatments into simple fixes.</p>
          <div className="flex gap-4 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
