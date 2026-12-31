'use client'

import { SenCheckbox } from '@/src'
import { useState } from 'react'

export default function CheckboxToggleExample() {
  const [checked, setChecked] = useState(false)

  return (
    <div className="space-y-2">
      <SenCheckbox
        label="Enable notifications"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      <p className="text-sm">
        Current value: <code>{checked.toString()}</code>
      </p>
    </div>
  )
}
