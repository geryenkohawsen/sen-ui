import { SenSpinner } from '@/src'

export default function SpinnerLabelExample() {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-900 p-6">
      <SenSpinner size={20} className="text-lime-300" />
      <span className="text-sm text-slate-100">Fetching the latest data…</span>
    </div>
  )
}
