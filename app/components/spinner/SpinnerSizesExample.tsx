import { SenSpinner } from '@/src'

const sizes = [16, 24, 32, 48, 72]

export default function SpinnerSizesExample() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <SenSpinner size={size} className="text-slate-800" />
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
            {size}px
          </span>
        </div>
      ))}
    </div>
  )
}
