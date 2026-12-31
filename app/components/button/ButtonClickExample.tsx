'use client'

import { SenButton } from '@/src'

export default function ButtonClickExample() {
  function handleClick() {
    alert('Button clicked from Client Component!')
  }

  return (
    <SenButton variant="primary" onClick={handleClick}>
      Click Me
    </SenButton>
  )
}
