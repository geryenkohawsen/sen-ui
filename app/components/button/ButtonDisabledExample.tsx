import { SenButton } from '@/src'

export default function ButtonDisabledExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <SenButton disabled>Primary</SenButton>
      <SenButton variant="secondary" disabled>
        Secondary
      </SenButton>
      <SenButton variant="danger" disabled>
        Danger
      </SenButton>
      <SenButton variant="success" disabled>
        Success
      </SenButton>
    </div>
  )
}
