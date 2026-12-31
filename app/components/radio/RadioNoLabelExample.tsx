import { SenRadio } from '@/src'

export default function RadioNoLabelExample() {
  return (
    <div className="flex items-center gap-4">
      <SenRadio id="bare-1" name="bare" value="1" aria-label="Option 1" />
      <SenRadio id="bare-2" name="bare" value="2" aria-label="Option 2" />
      <SenRadio id="bare-3" name="bare" value="3" aria-label="Option 3" />
    </div>
  )
}
