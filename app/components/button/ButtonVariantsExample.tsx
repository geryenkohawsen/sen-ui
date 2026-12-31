import { SenButton } from '@/src'

export default function ButtonVariantsExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <SenButton>Primary</SenButton>
      <SenButton variant="secondary">Secondary</SenButton>
      <SenButton variant="danger">Danger</SenButton>
      <SenButton variant="success">Success</SenButton>
    </div>
  )
}
