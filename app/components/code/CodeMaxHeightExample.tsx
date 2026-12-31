import { SenCode } from '@/src'

const code = `import { useEffect, useState } from 'react'

type User = { id: number; name: string }

export function UserList() {
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => setUsers(data))
  }, [])

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  )
}`

export default function CodeMaxHeightExample() {
  return <SenCode code={code} language="tsx" maxHeight="220px" />
}
