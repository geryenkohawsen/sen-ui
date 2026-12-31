import { SenSpinner } from '@/src'

const colors = [
  { label: 'blue', className: 'text-blue-500' },
  { label: 'lime', className: 'text-lime-300' },
  { label: 'rose', className: 'text-rose-400' },
  { label: 'white', className: 'text-white' },
]

export default function SpinnerColorsExample() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {colors.map(({ label, className }) => (
        <div
          key={label}
          className="flex flex-col items-center gap-3 rounded-xl bg-neutral-900 p-5"
        >
          <SenSpinner size={32} className={className} />
          <span className="font-mono text-[10px] tracking-[0.16em] text-white/75 uppercase">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}
