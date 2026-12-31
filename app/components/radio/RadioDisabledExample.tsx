import { SenRadio } from '@/src'

export default function RadioDisabledExample() {
  return (
    <div className="space-y-2">
      <SenRadio
        id="locked-a"
        name="locked"
        value="a"
        label="Available"
        defaultChecked
      />
      <SenRadio id="locked-b" name="locked" value="b" label="Locked" disabled />
    </div>
  )
}
