import { SenCheckbox } from '@/src'

export default function CheckboxDisabledExample() {
  return (
    <div className="space-y-3">
      <SenCheckbox label="Locked option" disabled defaultChecked />
      <SenCheckbox label="Another locked one" disabled />
    </div>
  )
}
