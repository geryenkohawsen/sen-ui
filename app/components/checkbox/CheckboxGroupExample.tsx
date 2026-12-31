import { SenCheckbox } from '@/src'

export default function CheckboxGroupExample() {
  return (
    <div className="space-y-2">
      <SenCheckbox label="Email" defaultChecked />
      <SenCheckbox label="SMS" />
      <SenCheckbox label="Push" defaultChecked />
    </div>
  )
}
