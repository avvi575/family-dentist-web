import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import { User, Mail, Lock, Phone } from 'lucide-react'

export default function RegisterPage() {
  const { register: authRegister, login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ defaultValues: { role: 'patient' } })
  const role = watch('role')

  const onSubmit = async (data) => {
    if (!data.email && !data.phone) return toast.error('Provide email or phone')
    setLoading(true)
    try {
      await authRegister({ full_name: data.full_name, email: data.email || undefined, phone: data.phone || undefined, password: data.password, role: data.role })
      await login(data.email, data.password)
      toast.success('Account created! Welcome.')
      if (data.role === 'doctor') navigate('/doctor')
      else if (data.role === 'admin') navigate('/admin')
      else navigate('/patient')
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const roles = [
    { value: 'patient', label: 'Patient', emoji: '🧑‍⚕️', desc: 'Book consultations, get assessments' },
    { value: 'doctor', label: 'Doctor', emoji: '👨‍⚕️', desc: 'Manage patients, write prescriptions' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-3xl">🦷</span>
            <span className="font-bold text-xl text-slate-800">The <span className="text-primary-600">Family</span> Dentist</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
          <p className="text-slate-500 mt-1 text-sm">Start your dental health journey today</p>
        </div>

        <div className="card shadow-soft">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Role selector */}
            <div className="grid grid-cols-2 gap-3">
              {roles.map(r => (
                <label key={r.value} className={`relative cursor-pointer rounded-xl border-2 p-3 transition-all ${role === r.value ? 'border-primary-500 bg-primary-50' : 'border-slate-200 hover:border-primary-200'}`}>
                  <input type="radio" value={r.value} className="sr-only" {...register('role')} />
                  <div className="text-center">
                    <span className="text-2xl">{r.emoji}</span>
                    <p className="font-semibold text-sm text-slate-800 mt-1">{r.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{r.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            <div>
              <label className="label">Full name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Your full name" className={`input pl-10 ${errors.full_name ? 'border-red-300' : ''}`}
                  {...register('full_name', { required: 'Name is required' })} />
              </div>
              {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name.message}</p>}
            </div>

            <div>
              <label className="label">Email address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" placeholder="you@example.com" className="input pl-10" {...register('email')} />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="password" placeholder="Min. 8 characters" className={`input pl-10 ${errors.password ? 'border-red-300' : ''}`}
                  {...register('password', { required: true, minLength: { value: 8, message: 'Min. 8 characters' } })} />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
