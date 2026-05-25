import clsx from 'clsx'

const variants = {
  primary: 'bg-primary-100 text-primary-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger:  'bg-red-100 text-red-700',
  info:    'bg-sky-100 text-sky-700',
  neutral: 'bg-slate-100 text-slate-600',
}

const statusMap = {
  scheduled: 'primary',
  confirmed: 'success',
  completed: 'success',
  cancelled: 'danger',
  in_progress: 'warning',
  no_show: 'neutral',
  pending: 'warning',
  approved: 'success',
  video: 'primary',
  offline: 'info',
  new: 'neutral',
  contacted: 'primary',
  converted: 'success',
  lost: 'danger',
}

export default function Badge({ label, variant, status, className = '' }) {
  const v = variant || statusMap[status] || 'neutral'
  return (
    <span className={clsx('badge', variants[v], className)}>
      {label || status}
    </span>
  )
}
