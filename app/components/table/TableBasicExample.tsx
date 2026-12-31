'use client'

import SenTable from '@/src/components/SenTable/SenTable'
import type { SenTableColumn } from '@/src/components/SenTable/props'

type User = {
  id: number
  name: string
  email: string
  isActive: boolean
}

const userColumns: SenTableColumn<User>[] = [
  { key: 'name', header: 'Name', align: 'left' },
  { key: 'email', header: 'Email', align: 'left' },
  {
    key: 'isActive',
    header: 'Status',
    align: 'center',
    render: (value) =>
      value ? (
        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
          Active
        </span>
      ) : (
        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-800">
          Inactive
        </span>
      ),
  },
]

const users: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', isActive: true },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', isActive: false },
  { id: 3, name: 'Carol Lee', email: 'carol@example.com', isActive: true },
]

export function TableBasicExample({ zebra }: { zebra?: boolean }) {
  return <SenTable columns={userColumns} data={users} zebra={zebra} />
}
