import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { assessmentAPI } from '../../api'
import { ChevronLeft, X, ArrowRight, Calendar, RefreshCw, RotateCcw, Camera, Upload, Trash2 } from 'lucide-react'

// ─────────────────────────────────────────────────────────────────
// QUESTIONS
// ─────────────────────────────────────────────────────────────────
const QUESTIONS = [
  {
    id: 'concern',
    title: "What's your main dental concern?",
    subtitle: 'Select all that apply — we\'ll tailor your assessment',
    category: 'Your Concern',
    categoryEmoji: '🦷',
    type: 'multi',
    required: true,
    options: [
      { value: 'pain',        label: 'Tooth Pain',          emoji: '😣', desc: 'Ache or sharp pain' },
      { value: 'bleeding',    label: 'Bleeding Gums',        emoji: '🩸', desc: 'While brushing or eating' },
      { value: 'sensitivity', label: 'Sensitivity',          emoji: '🌡️', desc: 'To hot, cold or sweet' },
      { value: 'breath',      label: 'Bad Breath',           emoji: '💨', desc: 'Persistent halitosis' },
      { value: 'staining',    label: 'Yellowing / Stains',   emoji: '🌕', desc: 'Tooth discoloration' },
      { value: 'cavity',      label: 'Cavity / Decay',       emoji: '🦠', desc: 'Visible holes or damage' },
      { value: 'gum',         label: 'Gum Problems',         emoji: '😬', desc: 'Swollen or receding gums' },
      { value: 'missing',     label: 'Missing Teeth',        emoji: '😶', desc: 'Lost or extracted teeth' },
      { value: 'grinding',    label: 'Teeth Grinding',       emoji: '😤', desc: 'During sleep or stress' },
      { value: 'general',     label: 'General Checkup',      emoji: '✅', desc: 'Routine examination' },
    ],
  },
  {
    id: 'duration',
    title: 'How long have you been experiencing this?',
    category: 'Timeline',
    categoryEmoji: '📅',
    type: 'single',
    options: [
      { value: 'days',   label: 'Just started',       emoji: '🆕', desc: 'Less than a week' },
      { value: 'weeks',  label: 'A few weeks',         emoji: '📅', desc: '1 to 4 weeks' },
      { value: 'months', label: '1 – 6 months',        emoji: '🗓️', desc: 'A few months' },
      { value: 'long',   label: 'Over 6 months',       emoji: '⚠️', desc: 'Ongoing concern' },
      { value: 'years',  label: 'More than a year',    emoji: '🚨', desc: 'Long-standing issue' },
    ],
  },
  {
    id: 'pain_level',
    title: 'How would you rate your pain or discomfort?',
    subtitle: '0 = No discomfort at all   ·   10 = Unbearable pain',
    category: 'Pain Scale',
    categoryEmoji: '🌡️',
    type: 'slider',
  },
  {
    id: 'location',
    title: 'Where in your mouth is the issue?',
    subtitle: 'Select all affected areas',
    category: 'Location',
    categoryEmoji: '📍',
    type: 'multi',
    showIf: (a) => (a.concern || []).some(v => ['pain','cavity','bleeding','sensitivity','gum','missing','general'].includes(v)),
    options: [
      { value: 'upper_front', label: 'Upper Front',   emoji: '⬆️',  desc: 'Top central teeth' },
      { value: 'upper_left',  label: 'Upper Left',    emoji: '↖️',  desc: 'Top left back' },
      { value: 'upper_right', label: 'Upper Right',   emoji: '↗️',  desc: 'Top right back' },
      { value: 'lower_front', label: 'Lower Front',   emoji: '⬇️',  desc: 'Bottom central teeth' },
      { value: 'lower_left',  label: 'Lower Left',    emoji: '↙️',  desc: 'Bottom left back' },
      { value: 'lower_right', label: 'Lower Right',   emoji: '↘️',  desc: 'Bottom right back' },
      { value: 'all',         label: 'Entire Mouth',  emoji: '🔄',  desc: 'Widespread issue' },
      { value: 'unsure',      label: 'Not Sure',      emoji: '🤷',  desc: 'Hard to pinpoint' },
    ],
  },
  {
    id: 'triggers',
    title: 'What triggers your symptoms?',
    subtitle: 'Select everything that applies to you',
    category: 'Triggers',
    categoryEmoji: '⚡',
    type: 'multi',
    showIf: (a) => (a.concern || []).some(v => ['pain','sensitivity','general'].includes(v)),
    options: [
      { value: 'hot',         label: 'Hot Foods / Drinks',    emoji: '☕', desc: 'Tea, warm soup' },
      { value: 'cold',        label: 'Cold Foods / Drinks',   emoji: '🧊', desc: 'Ice cream, cold water' },
      { value: 'sweet',       label: 'Sweets / Sugar',        emoji: '🍬', desc: 'Candy, desserts' },
      { value: 'chewing',     label: 'Chewing / Biting',      emoji: '🍎', desc: 'During meals' },
      { value: 'spontaneous', label: 'No Specific Trigger',   emoji: '❓', desc: 'Comes on its own' },
      { value: 'morning',     label: 'Morning / Waking',      emoji: '🌅', desc: 'Worse after sleeping' },
    ],
  },
  {
    id: 'brushing',
    title: 'How often do you brush your teeth?',
    category: 'Oral Hygiene',
    categoryEmoji: '🪥',
    type: 'single',
    options: [
      { value: 'twice',     label: 'Twice Daily',       emoji: '✅', desc: 'Morning and night' },
      { value: 'multiple',  label: 'After Every Meal',  emoji: '⭐', desc: '3 or more times a day' },
      { value: 'once',      label: 'Once a Day',        emoji: '🟡', desc: 'Morning or night only' },
      { value: 'irregular', label: 'Occasionally',      emoji: '🔶', desc: 'Not consistent' },
      { value: 'rare',      label: 'Rarely',            emoji: '❌', desc: 'A few times a week' },
    ],
  },
  {
    id: 'flossing',
    title: 'Do you floss or use interdental aids?',
    subtitle: 'Flossing removes plaque from 40% of tooth surfaces',
    category: 'Oral Hygiene',
    categoryEmoji: '🧵',
    type: 'single',
    options: [
      { value: 'daily',     label: 'Daily',            emoji: '✅', desc: 'Every day' },
      { value: 'sometimes', label: 'Sometimes',        emoji: '🟡', desc: 'A few times a week' },
      { value: 'rarely',    label: 'Rarely',           emoji: '🔶', desc: 'Once in a while' },
      { value: 'never',     label: 'Never',            emoji: '❌', desc: 'I don\'t floss' },
    ],
  },
  {
    id: 'lifestyle',
    title: 'Which of these apply to your lifestyle?',
    subtitle: 'These significantly impact your dental health',
    category: 'Lifestyle',
    categoryEmoji: '🌿',
    type: 'multi',
    options: [
      { value: 'sugar',    label: 'High Sugar Diet',      emoji: '🍭', desc: 'Sweets, sodas, candy' },
      { value: 'coffee',   label: 'Coffee / Tea Daily',   emoji: '☕', desc: 'Multiple cups daily' },
      { value: 'soda',     label: 'Carbonated Drinks',    emoji: '🥤', desc: 'Colas, fizzy drinks' },
      { value: 'smoking',  label: 'Tobacco / Smoking',    emoji: '🚬', desc: 'Cigarettes or chewing' },
      { value: 'alcohol',  label: 'Regular Alcohol',      emoji: '🍺', desc: 'More than twice a week' },
      { value: 'grinding', label: 'Teeth Grinding',       emoji: '😤', desc: 'Bruxism at night' },
      { value: 'healthy',  label: 'Balanced Diet',        emoji: '🥦', desc: 'Low sugar, nutritious' },
    ],
  },
  {
    id: 'dental_work',
    title: 'Any existing dental work?',
    subtitle: 'Select all that apply',
    category: 'Dental History',
    categoryEmoji: '🔧',
    type: 'multi',
    options: [
      { value: 'fillings',  label: 'Fillings',             emoji: '🦷', desc: 'Metal or composite' },
      { value: 'crowns',    label: 'Crowns / Caps',        emoji: '👑', desc: 'On one or more teeth' },
      { value: 'rct',       label: 'Root Canal',           emoji: '🔩', desc: 'Previous RCT done' },
      { value: 'braces',    label: 'Braces / Aligners',    emoji: '⚙️', desc: 'Current or previous' },
      { value: 'implants',  label: 'Implants / Dentures',  emoji: '🏅', desc: 'Replacement teeth' },
      { value: 'none',      label: 'None',                 emoji: '✅', desc: 'No prior dental work' },
    ],
  },
  {
    id: 'medical',
    title: 'Any relevant medical conditions?',
    subtitle: 'These can significantly affect your dental health',
    category: 'Medical History',
    categoryEmoji: '🏥',
    type: 'multi',
    options: [
      { value: 'diabetes',    label: 'Diabetes',            emoji: '💉', desc: 'Type 1 or Type 2' },
      { value: 'heart',       label: 'Heart Disease',       emoji: '❤️', desc: 'Or hypertension' },
      { value: 'osteo',       label: 'Osteoporosis',        emoji: '🦴', desc: 'Bone density condition' },
      { value: 'pregnancy',   label: 'Pregnant',            emoji: '🤰', desc: 'Currently or recently' },
      { value: 'meds',        label: 'On Medications',      emoji: '💊', desc: 'Blood thinners or steroids' },
      { value: 'none',        label: 'None of these',       emoji: '✅', desc: 'No known conditions' },
    ],
  },
  {
    id: 'last_visit',
    title: 'When did you last visit a dentist?',
    category: 'Dental Visits',
    categoryEmoji: '🗓️',
    type: 'single',
    options: [
      { value: 'recent',     label: 'Within 6 months',     emoji: '✅', desc: 'Up to date' },
      { value: 'year',       label: '6 – 12 months ago',   emoji: '🟡', desc: 'Slightly overdue' },
      { value: 'two_years',  label: '1 – 2 years ago',     emoji: '🔶', desc: 'Overdue' },
      { value: 'long',       label: 'More than 2 years',   emoji: '❌', desc: 'Long overdue' },
      { value: 'never',      label: 'Never visited',       emoji: '😬', desc: 'First time' },
    ],
  },
  {
    id: 'photos',
    title: 'Help us see what you\'re experiencing',
    subtitle: 'Upload photos of your upper and lower jaw for a more accurate visual analysis (optional — you can skip this step)',
    category: 'Photo Analysis',
    categoryEmoji: '📸',
    type: 'photo',
    optional: true,
  },
]

// ─────────────────────────────────────────────────────────────────
// SCORING & ANALYSIS
// ─────────────────────────────────────────────────────────────────
function getActiveQuestions(answers) {
  return QUESTIONS.filter(q => !q.showIf || q.showIf(answers))
}

function calcRiskScore(answers) {
  let score = 20
  const concerns = answers.concern || []
  const lifestyle = answers.lifestyle || []
  const medical = answers.medical || []

  const urgentConcerns = ['pain', 'bleeding', 'cavity', 'missing', 'gum']
  score += Math.min(20, urgentConcerns.filter(c => concerns.includes(c)).length * 6)

  const durationMap = { days: 0, weeks: 5, months: 10, long: 16, years: 22 }
  score += durationMap[answers.duration] || 0

  const pain = answers.pain_level ?? 0
  if (pain >= 8) score += 20
  else if (pain >= 5) score += 12
  else if (pain >= 3) score += 6

  const brushMap = { twice: -5, multiple: -3, once: 5, irregular: 12, rare: 18 }
  score += brushMap[answers.brushing] || 0

  const flossMap = { daily: -5, sometimes: 2, rarely: 10, never: 16 }
  score += flossMap[answers.flossing] || 0

  if (lifestyle.includes('smoking')) score += 18
  if (lifestyle.includes('sugar'))   score += 10
  if (lifestyle.includes('soda'))    score += 6
  if (lifestyle.includes('grinding')) score += 8
  if (lifestyle.includes('healthy')) score -= 10
  if (lifestyle.includes('coffee'))  score += 4

  if (medical.includes('diabetes'))  score += 14
  if (medical.includes('heart'))     score += 8
  if (medical.includes('pregnancy')) score += 5

  const visitMap = { recent: -8, year: 0, two_years: 8, long: 16, never: 22 }
  score += visitMap[answers.last_visit] || 0

  return Math.min(100, Math.max(0, Math.round(score)))
}

function getRiskLevel(score) {
  if (score >= 72) return {
    level: 'critical', label: 'Urgent Care Needed',
    color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200',
    barColor: 'bg-red-500', icon: '🚨',
    message: 'Your dental health requires immediate professional attention.',
  }
  if (score >= 52) return {
    level: 'high', label: 'Needs Attention',
    color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200',
    barColor: 'bg-orange-500', icon: '⚠️',
    message: 'Several concerns require prompt treatment before they worsen.',
  }
  if (score >= 32) return {
    level: 'moderate', label: 'Moderate Risk',
    color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200',
    barColor: 'bg-yellow-500', icon: '📋',
    message: 'Some areas need attention to prevent future complications.',
  }
  return {
    level: 'low', label: 'Good Dental Health',
    color: 'text-teal-700', bg: 'bg-teal-50', border: 'border-teal-200',
    barColor: 'bg-teal-500', icon: '😊',
    message: 'Your oral health is in good shape. Keep up the great work!',
  }
}

function getKeyFindings(answers) {
  const findings = []
  const concerns = answers.concern || []
  const lifestyle = answers.lifestyle || []
  const medical = answers.medical || []
  const pain = answers.pain_level ?? 0

  if (concerns.includes('pain') && pain >= 5)
    findings.push({ sev: 'high', text: `Significant tooth pain (${pain}/10) — may indicate pulpitis, cavity, or abscess` })
  if (concerns.includes('bleeding'))
    findings.push({ sev: 'high', text: 'Bleeding gums detected — possible gingivitis or early periodontitis' })
  if (concerns.includes('sensitivity'))
    findings.push({ sev: 'moderate', text: 'Tooth sensitivity reported — enamel erosion or exposed dentin may be present' })
  if (concerns.includes('gum'))
    findings.push({ sev: 'high', text: 'Gum problems noted — professional scaling and examination recommended' })
  if (answers.brushing === 'rare' || answers.brushing === 'irregular')
    findings.push({ sev: 'moderate', text: 'Irregular brushing increases plaque buildup and risk of cavities significantly' })
  if (answers.flossing === 'never')
    findings.push({ sev: 'moderate', text: 'No flossing leaves ~40% of tooth surfaces uncleaned every day' })
  if (lifestyle.includes('smoking'))
    findings.push({ sev: 'high', text: 'Tobacco use greatly increases gum disease, staining, and oral cancer risk' })
  if (medical.includes('diabetes'))
    findings.push({ sev: 'high', text: 'Diabetes raises susceptibility to gum disease and slows oral healing' })
  if (['long', 'years'].includes(answers.duration))
    findings.push({ sev: 'high', text: 'Untreated dental concern for over 6 months increases complication risk' })
  if (['never', 'long'].includes(answers.last_visit))
    findings.push({ sev: 'moderate', text: 'No recent dental checkup — undetected conditions may have progressed' })
  if (lifestyle.includes('sugar') && lifestyle.includes('soda'))
    findings.push({ sev: 'moderate', text: 'High sugar + acidic drinks combo accelerates enamel erosion and decay' })
  if (concerns.includes('grinding') || lifestyle.includes('grinding'))
    findings.push({ sev: 'moderate', text: 'Teeth grinding (bruxism) wears enamel and can cause jaw pain over time' })
  if (answers.brushing === 'twice' && answers.flossing === 'daily')
    findings.push({ sev: 'good', text: 'Excellent hygiene habits — brushing twice and flossing daily protects your teeth' })
  if (answers.last_visit === 'recent')
    findings.push({ sev: 'good', text: 'Regular dental visits — great for early detection and long-term prevention' })

  return findings.slice(0, 5)
}

function getRecommendations(answers, score) {
  const recs = []
  const concerns = answers.concern || []
  const lifestyle = answers.lifestyle || []

  if (score >= 52)
    recs.push({ p: 'urgent',    text: 'Book a dental consultation within 1–2 weeks for professional examination' })
  else if (score >= 32)
    recs.push({ p: 'soon',      text: 'Schedule a dental checkup within the next month to stay ahead of issues' })
  else
    recs.push({ p: 'routine',   text: 'Keep your routine checkup within 6 months to maintain good dental health' })

  if (answers.flossing !== 'daily')
    recs.push({ p: 'important', text: 'Start flossing daily — use waxed floss or a water flosser for ease' })
  if (!['twice', 'multiple'].includes(answers.brushing))
    recs.push({ p: 'important', text: 'Brush twice a day with a fluoride toothpaste for 2 minutes each time' })
  if (concerns.includes('sensitivity'))
    recs.push({ p: 'helpful',   text: 'Use a desensitizing toothpaste (e.g., Sensodyne) — results in 2 weeks' })
  if (lifestyle.includes('smoking'))
    recs.push({ p: 'important', text: 'Reducing tobacco use is the single most impactful step for your gum health' })
  if (lifestyle.includes('sugar') || lifestyle.includes('soda'))
    recs.push({ p: 'helpful',   text: 'Reduce sugary and acidic drinks — rinse your mouth with water afterwards' })
  if (concerns.includes('bleeding'))
    recs.push({ p: 'important', text: 'Use an antibacterial mouthwash daily and massage gums gently while brushing' })
  if (lifestyle.includes('grinding') || (concerns || []).includes('grinding'))
    recs.push({ p: 'important', text: 'Ask your dentist about a custom night guard to prevent grinding damage' })
  if (concerns.includes('staining'))
    recs.push({ p: 'helpful',   text: 'A professional cleaning can remove surface stains safely and effectively' })

  return recs.slice(0, 5)
}

function getRiskBars(answers) {
  const concerns = answers.concern || []
  const lifestyle = answers.lifestyle || []

  let gum = 20
  if (concerns.includes('bleeding')) gum += 30
  if (concerns.includes('gum'))      gum += 25
  if (answers.flossing === 'never')  gum += 20
  if (answers.brushing === 'rare')   gum += 15
  if (lifestyle.includes('smoking')) gum += 20

  let cavity = 15
  if (concerns.includes('cavity'))   cavity += 35
  if (concerns.includes('pain'))     cavity += 12
  if (lifestyle.includes('sugar'))   cavity += 20
  if (lifestyle.includes('soda'))    cavity += 15
  if (answers.brushing === 'rare')   cavity += 20

  let sensitivity = 10
  if (concerns.includes('sensitivity')) sensitivity += 45
  sensitivity += (answers.pain_level ?? 0) * 4

  let hygiene = 40
  const bm = { twice: -25, multiple: -20, once: 0, irregular: 20, rare: 35 }
  const fm = { daily: -20, sometimes: 0, rarely: 15, never: 28 }
  hygiene += (bm[answers.brushing] || 0) + (fm[answers.flossing] || 0)

  const cap = v => Math.min(100, Math.max(0, Math.round(v)))
  const barColor = v => v >= 65 ? 'bg-red-500' : v >= 45 ? 'bg-orange-400' : v >= 25 ? 'bg-yellow-400' : 'bg-teal-500'

  return [
    { label: 'Gum Disease Risk',   value: cap(gum),         color: barColor(cap(gum)) },
    { label: 'Cavity Risk',        value: cap(cavity),      color: barColor(cap(cavity)) },
    { label: 'Sensitivity Risk',   value: cap(sensitivity), color: barColor(cap(sensitivity)) },
    { label: 'Hygiene Risk',       value: cap(hygiene),     color: barColor(cap(hygiene)) },
  ]
}

// ─────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────
const LOADING_MSGS = [
  'Analyzing your dental symptoms…',
  'Checking risk factors…',
  'Mapping your oral health profile…',
  'Generating personalized insights…',
  'Preparing your recommendations…',
]

export default function DentalAssessmentPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [phase, setPhase]       = useState('intro')   // intro | questions | loading | result
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers]   = useState({})
  const [photos, setPhotos]     = useState({ upper: null, lower: null })
  const [photoPreviews, setPhotoPreviews] = useState({ upper: null, lower: null })
  const [result, setResult]     = useState(null)
  const [animKey, setAnimKey]   = useState(0)
  const [dir, setDir]           = useState('forward')
  const [loadingMsg, setLoadingMsg] = useState(0)
  const [loadingProgress, setLoadingProgress] = useState(0)

  const activeQs = getActiveQuestions(answers)
  const question = activeQs[currentQ]
  const progress  = activeQs.length > 0 ? (currentQ / activeQs.length) * 100 : 0

  // Loading animation
  useEffect(() => {
    if (phase !== 'loading') return
    setLoadingMsg(0)
    setLoadingProgress(0)
    let step = 0
    const timer = setInterval(() => {
      step++
      setLoadingMsg(Math.min(step, LOADING_MSGS.length - 1))
      setLoadingProgress(Math.min(100, (step / (LOADING_MSGS.length + 1)) * 100))
    }, 650)
    return () => clearInterval(timer)
  }, [phase])

  const handlePhotoUpload = (jaw, file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = e => setPhotoPreviews(prev => ({ ...prev, [jaw]: e.target.result }))
    reader.readAsDataURL(file)
    setPhotos(prev => ({ ...prev, [jaw]: file }))
  }

  const removePhoto = (jaw) => {
    setPhotos(prev => ({ ...prev, [jaw]: null }))
    setPhotoPreviews(prev => ({ ...prev, [jaw]: null }))
  }

  const handleAnswer = (qId, value) => {
    if (question.type === 'multi') {
      setAnswers(prev => {
        const cur = prev[qId] || []
        return cur.includes(value)
          ? { ...prev, [qId]: cur.filter(v => v !== value) }
          : { ...prev, [qId]: [...cur, value] }
      })
    } else {
      setAnswers(prev => ({ ...prev, [qId]: value }))
    }
  }

  const canContinue = () => {
    if (!question) return false
    if (question.type === 'photo')  return true  // always optional
    if (question.type === 'slider') return true
    if (question.type === 'multi')  return !question.required || (answers[question.id] || []).length > 0
    return !!answers[question.id]
  }

  const goNext = () => {
    if (currentQ < activeQs.length - 1) {
      setDir('forward')
      setAnimKey(k => k + 1)
      setCurrentQ(q => q + 1)
    } else {
      submitAssessment()
    }
  }

  const goBack = () => {
    if (currentQ > 0) {
      setDir('back')
      setAnimKey(k => k + 1)
      setCurrentQ(q => q - 1)
    } else {
      setPhase('intro')
    }
  }

  const retake = () => {
    setPhase('intro')
    setCurrentQ(0)
    setAnswers({})
    setPhotos({ upper: null, lower: null })
    setPhotoPreviews({ upper: null, lower: null })
    setResult(null)
    setAnimKey(0)
  }

  const submitAssessment = async () => {
    setPhase('loading')
    const minDelay = new Promise(r => setTimeout(r, 3600))
    try {
      let apiResult = null
      if (user) {
        const symptoms = answers.concern || []
        const answerList = Object.entries(answers)
          .filter(([k]) => k !== 'concern')
          .map(([k, v]) => ({ question: k, answer: Array.isArray(v) ? v.join(', ') : String(v ?? '') }))
        const imageLabels = Object.entries(photos)
          .filter(([, f]) => f !== null)
          .map(([jaw]) => `${jaw}_jaw_photo`)
        const { data: ass } = await assessmentAPI.create({ symptoms, images: imageLabels })
        const { data: sub } = await assessmentAPI.submit(ass.id, { answers: answerList })
        apiResult = sub
      }
      await minDelay
      const score = calcRiskScore(answers)
      setResult({ ...apiResult, localScore: score })
    } catch {
      await minDelay
      setResult({ localScore: calcRiskScore(answers) })
    } finally {
      setPhase('result')
    }
  }

  // ─── INTRO ───────────────────────────────────────────────────
  if (phase === 'intro') return (
    <div className="min-h-screen assessment-bg flex flex-col">
      <nav className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-700 text-lg">
          <span className="text-2xl">🦷</span>
          <span>The <span className="text-primary-600">Family</span> Dentist</span>
        </Link>
        <Link to="/" className="text-sm text-slate-400 hover:text-slate-600 flex items-center gap-1.5 transition-colors">
          <X size={15} /> Exit
        </Link>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 text-center">
        <div className="relative mb-8">
          <div className="w-28 h-28 bg-white rounded-[2rem] shadow-card flex items-center justify-center text-6xl animate-float mx-auto">
            🦷
          </div>
          <div className="absolute -top-3 -right-4 bg-teal-100 rounded-2xl px-2 py-1 text-xl rotate-12 shadow-sm">✨</div>
          <div className="absolute -bottom-2 -left-4 bg-sky-100 rounded-2xl px-2 py-1 text-xl -rotate-6 shadow-sm">💎</div>
        </div>

        <div className="max-w-md">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
            🏆 Trusted by 15,000+ patients across India
          </div>
          <h1 className="text-4xl font-bold text-slate-900 leading-tight mb-4">
            Understand Your<br />
            <span className="text-primary-600">Dental Health</span><br />
            in Under 4 Minutes
          </h1>
          <p className="text-slate-500 text-base mb-8 leading-relaxed">
            Answer {QUESTIONS.length} personalized questions and receive an expert-backed dental assessment with actionable recommendations — completely free.
          </p>

          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {['🆓 Free', '🎯 Personalized', '🔬 Evidence-Based', '🔒 Private'].map(b => (
              <span key={b} className="bg-white border border-slate-200 text-slate-600 text-xs font-medium px-4 py-2 rounded-full shadow-sm">
                {b}
              </span>
            ))}
          </div>

          <button
            onClick={() => setPhase('questions')}
            className="btn-primary text-base px-10 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all w-full sm:w-auto"
          >
            Start Your Free Assessment →
          </button>

          <p className="text-slate-400 text-sm mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:underline font-medium">Sign in to save results</Link>
          </p>
        </div>
      </div>
    </div>
  )

  // ─── LOADING ─────────────────────────────────────────────────
  if (phase === 'loading') return (
    <div className="min-h-screen assessment-bg flex items-center justify-center">
      <div className="text-center px-6">
        <div className="relative mx-auto mb-8 w-28 h-28">
          <div className="absolute inset-0 rounded-full border-4 border-teal-100" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-teal-500 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center text-4xl">🦷</div>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-3">Analyzing Your Profile</h2>
        <p className="text-primary-600 font-medium text-base mb-6 min-h-[1.5rem] transition-all">
          {LOADING_MSGS[loadingMsg]}
        </p>
        <div className="w-72 mx-auto bg-slate-200 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-2.5 bg-gradient-to-r from-teal-400 to-primary-600 rounded-full transition-all duration-700"
            style={{ width: `${loadingProgress}%` }}
          />
        </div>
        <p className="text-slate-400 text-xs mt-3">{Math.round(loadingProgress)}% complete</p>
      </div>
    </div>
  )

  // ─── RESULT ──────────────────────────────────────────────────
  if (phase === 'result') {
    const score       = result?.localScore ?? calcRiskScore(answers)
    const risk        = getRiskLevel(score)
    const findings    = getKeyFindings(answers)
    const recs        = getRecommendations(answers, score)
    const bars        = getRiskBars(answers)
    const todayStr    = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

    return (
      <div className="min-h-screen assessment-bg">
        <nav className="flex items-center justify-between px-6 py-4 bg-white/60 backdrop-blur-sm border-b border-white/60 sticky top-0 z-10">
          <Link to="/" className="flex items-center gap-2 font-bold text-slate-700">
            <span className="text-xl">🦷</span>
            <span>The <span className="text-primary-600">Family</span> Dentist</span>
          </Link>
          <button onClick={retake} className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1.5 transition-colors">
            <RotateCcw size={13} /> Retake
          </button>
        </nav>

        <div className="max-w-2xl mx-auto px-4 py-8 space-y-5">
          {/* Header */}
          <div className="text-center animate-fade-up">
            <p className="text-xs text-slate-400 mb-1">Dental Health Report · {todayStr}</p>
            <h1 className="text-2xl font-bold text-slate-900">Your Assessment is Ready</h1>
          </div>

          {/* Score */}
          <div className={`card p-8 text-center ${risk.bg} border ${risk.border} animate-scale-in`}>
            <div className="text-5xl mb-4">{risk.icon}</div>
            <div className="relative inline-block mb-3">
              <div className={`text-7xl font-black ${risk.color}`}>{score}</div>
              <div className="absolute -top-1 -right-6 text-slate-400 text-lg font-bold">/100</div>
            </div>
            <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold border ${risk.color} ${risk.bg} ${risk.border} mb-4`}>
              {risk.label}
            </div>
            <p className={`text-sm font-medium ${risk.color} max-w-xs mx-auto leading-relaxed`}>{risk.message}</p>
            {/* Score bar */}
            <div className="mt-5 bg-slate-200/60 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 ${risk.barColor} rounded-full transition-all duration-1000`}
                style={{ width: `${score}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1.5">
              <span>Excellent</span><span>Moderate</span><span>Critical</span>
            </div>
          </div>

          {/* Risk Profile Bars */}
          <div className="card p-6 animate-fade-up" style={{ animationDelay: '0.05s' }}>
            <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span>📊</span> Dental Risk Profile
            </h2>
            <div className="space-y-4">
              {bars.map(bar => (
                <div key={bar.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700">{bar.label}</span>
                    <span className="text-slate-500 font-medium">{bar.value}%</span>
                  </div>
                  <div className="bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 ${bar.color} rounded-full transition-all duration-700`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Findings */}
          {findings.length > 0 && (
            <div className="card p-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span>🔍</span> Key Findings
              </h2>
              <div className="space-y-3">
                {findings.map((f, i) => (
                  <div key={i} className={`flex gap-3 p-3.5 rounded-xl ${
                    f.sev === 'high'     ? 'bg-red-50 border border-red-100' :
                    f.sev === 'moderate' ? 'bg-orange-50 border border-orange-100' :
                                          'bg-teal-50 border border-teal-100'
                  }`}>
                    <span className="text-base flex-shrink-0 mt-0.5">
                      {f.sev === 'high' ? '🔴' : f.sev === 'moderate' ? '🟠' : '🟢'}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">{f.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          <div className="card p-6 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span>💡</span> Personalized Recommendations
            </h2>
            <div className="space-y-3">
              {recs.map((r, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold mt-0.5 ${
                    r.p === 'urgent'    ? 'bg-red-500' :
                    r.p === 'important' ? 'bg-orange-500' :
                    r.p === 'soon'      ? 'bg-yellow-500' : 'bg-teal-500'
                  }`}>{i + 1}</div>
                  <div>
                    <p className="text-sm text-slate-700 leading-relaxed">{r.text}</p>
                    {r.p === 'urgent' && (
                      <span className="inline-block mt-1 text-xs bg-red-100 text-red-600 font-semibold px-2 py-0.5 rounded-full">Urgent</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="card p-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">🩺</div>
              <div>
                <h2 className="font-bold text-slate-900 mb-1">Ready to take action?</h2>
                <p className="text-slate-500 text-sm">Book a consultation with our expert dentists and get a proper diagnosis.</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              {user ? (
                <button onClick={() => navigate('/patient/appointments')}
                  className="btn-primary flex-1 py-3.5 flex items-center justify-center gap-2 text-base">
                  <Calendar size={17} /> Book Consultation
                </button>
              ) : (
                <>
                  <button onClick={() => navigate('/register')}
                    className="btn-primary flex-1 py-3.5 flex items-center justify-center gap-2 text-base">
                    <Calendar size={17} /> Book Consultation
                  </button>
                  <button onClick={() => navigate('/login')}
                    className="btn-secondary flex-1 py-3.5 text-base">
                    Sign In to Save Results
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Photos submitted */}
          {(photoPreviews.upper || photoPreviews.lower) && (
            <div className="card p-5 animate-fade-up" style={{ animationDelay: '0.25s' }}>
              <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2 text-sm">
                <Camera size={15} className="text-primary-600" /> Photos Submitted for Analysis
              </h2>
              <div className="flex gap-3">
                {[
                  { jaw: 'upper', label: 'Upper Jaw', preview: photoPreviews.upper },
                  { jaw: 'lower', label: 'Lower Jaw', preview: photoPreviews.lower },
                ].filter(p => p.preview).map(({ jaw, label, preview }) => (
                  <div key={jaw} className="flex-1 relative rounded-xl overflow-hidden border border-slate-100 shadow-sm">
                    <img src={preview} alt={label} className="w-full h-28 object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-1.5 left-2 text-white text-xs font-semibold drop-shadow">{label}</span>
                    <div className="absolute top-1.5 right-1.5 bg-teal-500 rounded-full w-5 h-5 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-3">Your photos will be reviewed by the dentist during consultation for a more accurate visual diagnosis.</p>
            </div>
          )}

          <p className="text-center text-xs text-slate-400 pb-6">
            This assessment is for informational purposes only and does not replace professional dental advice.
          </p>
        </div>
      </div>
    )
  }

  // ─── QUESTION ────────────────────────────────────────────────
  if (!question) return null

  const curAnswer   = answers[question.id]
  const isMulti     = question.type === 'multi'
  const isSelected  = v => isMulti ? (curAnswer || []).includes(v) : curAnswer === v
  const isLast      = currentQ === activeQs.length - 1

  return (
    <div className="min-h-screen assessment-bg flex flex-col">
      {/* Top bar */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-white/60 px-6 py-3.5 sticky top-0 z-10">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <button onClick={goBack} className="flex items-center gap-1 text-slate-500 hover:text-slate-700 text-sm font-medium transition-colors">
              <ChevronLeft size={16} /> Back
            </button>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {currentQ + 1} / {activeQs.length}
            </span>
            <Link to="/" className="text-slate-400 hover:text-slate-600 transition-colors">
              <X size={17} />
            </Link>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-1.5 bg-gradient-to-r from-teal-400 to-primary-600 rounded-full transition-all duration-500"
              style={{ width: `${Math.max(4, progress)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-4 py-8 pb-6">
        <div
          key={animKey}
          className={`w-full max-w-xl ${dir === 'forward' ? 'animate-slide-right' : 'animate-slide-left'}`}
        >
          {/* Category */}
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-bold px-3 py-1.5 rounded-full mb-4">
            {question.categoryEmoji} {question.category}
          </div>

          {/* Question */}
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-2">{question.title}</h2>
          {question.subtitle && (
            <p className="text-slate-400 text-sm mb-5">{question.subtitle}</p>
          )}
          {!question.subtitle && <div className="mb-5" />}

          {/* Photo Upload */}
          {question.type === 'photo' && (
            <div className="space-y-4 mb-4">
              {/* Tip card */}
              <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4">
                <div className="flex gap-3">
                  <span className="text-2xl flex-shrink-0">💡</span>
                  <div>
                    <p className="text-sm font-semibold text-sky-800 mb-1.5">How to take a clear dental photo</p>
                    <ul className="text-xs text-sky-700 space-y-1 leading-relaxed">
                      <li>• Stand near a window or bright light for best clarity</li>
                      <li>• Open your mouth wide and face the camera straight-on</li>
                      <li>• Upper jaw — tilt your head slightly back, camera pointing down</li>
                      <li>• Lower jaw — tilt your head slightly forward, camera pointing up</li>
                      <li>• Keep the phone steady; avoid blurry photos</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Upload cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { jaw: 'upper', label: 'Upper Jaw', emoji: '⬆️', guide: 'Top teeth & gums' },
                  { jaw: 'lower', label: 'Lower Jaw', emoji: '⬇️', guide: 'Bottom teeth & gums' },
                ].map(({ jaw, label, emoji, guide }) => (
                  <div key={jaw}>
                    {photoPreviews[jaw] ? (
                      <div className="relative rounded-2xl overflow-hidden border-2 border-primary-400 shadow-md h-48">
                        <img src={photoPreviews[jaw]} alt={label} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute top-2 right-2 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center shadow">
                          <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center justify-between">
                          <span className="text-white text-xs font-semibold drop-shadow">{emoji} {label}</span>
                          <button
                            onClick={() => removePhoto(jaw)}
                            className="bg-white/20 hover:bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center transition-colors backdrop-blur-sm"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-slate-300 rounded-2xl h-48 flex flex-col items-center justify-center gap-2 bg-white hover:border-primary-300 hover:bg-primary-50/20 transition-all">
                        <span className="text-3xl">{emoji}</span>
                        <p className="font-semibold text-sm text-slate-700">{label}</p>
                        <p className="text-xs text-slate-400 mb-1">{guide}</p>
                        <div className="flex gap-2">
                          {/* Take photo via camera */}
                          <label className="cursor-pointer">
                            <span className="flex items-center gap-1 text-xs bg-primary-600 text-white px-3 py-1.5 rounded-full font-medium hover:bg-primary-700 transition-colors">
                              <Camera size={11} /> Camera
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              capture="environment"
                              className="hidden"
                              onChange={e => e.target.files?.[0] && handlePhotoUpload(jaw, e.target.files[0])}
                            />
                          </label>
                          {/* Upload from gallery / file */}
                          <label className="cursor-pointer">
                            <span className="flex items-center gap-1 text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full font-medium hover:bg-slate-200 transition-colors">
                              <Upload size={11} /> Gallery
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={e => e.target.files?.[0] && handlePhotoUpload(jaw, e.target.files[0])}
                            />
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Upload status summary */}
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span>
                  {[photos.upper, photos.lower].filter(Boolean).length === 0
                    ? 'No photos uploaded yet'
                    : `${[photos.upper, photos.lower].filter(Boolean).length} of 2 photos uploaded`}
                </span>
                <span className="text-teal-600 font-medium">Optional — you can skip</span>
              </div>
            </div>
          )}

          {/* Slider */}
          {question.type === 'slider' && (
            <div className="card p-6 mb-4">
              <div className="text-center mb-5">
                <div className="text-6xl mb-2">
                  {(curAnswer ?? 0) === 0 ? '😊' : (curAnswer ?? 0) <= 3 ? '🙂' : (curAnswer ?? 0) <= 5 ? '😐' : (curAnswer ?? 0) <= 7 ? '😟' : '😣'}
                </div>
                <div className="text-5xl font-black text-primary-600">{curAnswer ?? 0}</div>
                <div className="text-slate-400 text-sm mt-1">
                  {(curAnswer ?? 0) === 0 ? 'No pain at all' : (curAnswer ?? 0) <= 3 ? 'Mild discomfort' : (curAnswer ?? 0) <= 5 ? 'Moderate pain' : (curAnswer ?? 0) <= 7 ? 'Significant pain' : 'Severe / unbearable'}
                </div>
              </div>
              <input
                type="range" min={0} max={10} step={1}
                value={curAnswer ?? 0}
                onChange={e => handleAnswer(question.id, Number(e.target.value))}
                className="w-full accent-teal-600 h-2 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>0 — No pain</span>
                <span>10 — Unbearable</span>
              </div>
            </div>
          )}

          {/* Option Cards */}
          {(question.type === 'single' || question.type === 'multi') && (
            <div className={`grid gap-3 mb-4 ${
              question.options.length >= 7 ? 'grid-cols-2 sm:grid-cols-3' :
              question.options.length >= 5 ? 'grid-cols-2' :
              'grid-cols-1 sm:grid-cols-2'
            }`}>
              {question.options.map(opt => {
                const sel = isSelected(opt.value)
                return (
                  <button
                    key={opt.value}
                    onClick={() => handleAnswer(question.id, opt.value)}
                    className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]
                      ${sel
                        ? 'border-primary-400 bg-primary-50 shadow-md'
                        : 'border-slate-200 bg-white hover:border-primary-200 hover:bg-primary-50/20'
                      }`}
                  >
                    {sel && (
                      <div className="absolute top-2.5 right-2.5 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                    <div className="text-2xl mb-2 leading-none">{opt.emoji}</div>
                    <div className={`font-semibold text-sm leading-tight ${sel ? 'text-primary-700' : 'text-slate-800'}`}>
                      {opt.label}
                    </div>
                    {opt.desc && (
                      <div className="text-xs text-slate-400 mt-0.5 leading-tight">{opt.desc}</div>
                    )}
                  </button>
                )
              })}
            </div>
          )}

          {isMulti && (
            <p className="text-xs text-slate-400 text-center mb-4">✓ You can select multiple options</p>
          )}

          {/* Continue */}
          <button
            onClick={goNext}
            disabled={!canContinue()}
            className={`w-full py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200
              ${canContinue()
                ? 'btn-primary shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
          >
            {isLast ? 'Get My Results' : 'Continue'}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
