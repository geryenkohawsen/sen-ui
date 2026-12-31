import { SenButton } from '@/src'

export default function ButtonSizesExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <SenButton size="sm">Small</SenButton>
      <SenButton size="md">Medium</SenButton>
      <SenButton size="lg">Large</SenButton>
    </div>
  )
}
