export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className={`${sizes[size]} border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin ${className}`} />
  )
}

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 border-3 border-primary-100 border-t-primary-600 rounded-full animate-spin" style={{ borderWidth: 3 }} />
        <p className="text-primary-600 font-medium text-sm">Loading...</p>
      </div>
    </div>
  )
}
