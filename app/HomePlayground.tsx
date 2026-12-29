'use client'

import { useState } from 'react'
import { SenButton } from '@/src/components/SenButton'
import SenCheckbox from '@/src/components/SenCheckbox/SenCheckbox'
import SenRadio from '@/src/components/SenRadio/SenRadio'
import SenTable from '@/src/components/SenTable/SenTable'
import type { SenTableColumn } from '@/src/components/SenTable/props'
import styles from './home.module.css'

const rows = [
  { project: 'Onboarding', status: 'In progress' },
  { project: 'Release notes', status: 'Ready' },
  { project: 'Billing', status: 'Draft' },
]

const projectColumn: SenTableColumn<(typeof rows)[number]> = {
  key: 'project',
  header: 'Project',
}

const statusColumn: SenTableColumn<(typeof rows)[number]> = {
  key: 'status',
  header: 'Status',
  render: (status) => (
    <span className={styles.status} data-status={status}>
      {status}
    </span>
  ),
}

const densities = [
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
] as const

export default function HomePlayground() {
  const [density, setDensity] = useState<'comfortable' | 'compact'>(
    'comfortable'
  )
  const [showStatus, setShowStatus] = useState(true)

  return (
    <section className={styles.stage} aria-labelledby="playground-title">
      <div className={styles.frameBar}>
        <h2 id="playground-title">Component Playground</h2>
        <span className={styles.live}>Interactive</span>
      </div>
      <div className={styles.workspace}>
        <div className={styles.controls}>
          <h3>Table Settings</h3>
          <fieldset className={styles.density}>
            <legend>Row Spacing</legend>
            {densities.map(({ value, label }) => (
              <SenRadio
                key={value}
                id={`home-density-${value}`}
                name="home-density"
                value={value}
                label={label}
                checked={density === value}
                onChange={() => setDensity(value)}
                className={styles.choice}
              />
            ))}
          </fieldset>
          <div className={styles.preferenceActions}>
            <SenCheckbox
              id="home-show-status"
              label="Show status"
              className={styles.choice}
              checked={showStatus}
              onChange={(event) => setShowStatus(event.target.checked)}
            />
            <SenButton
              type="button"
              className={styles.reset}
              disabled={density === 'comfortable' && showStatus}
              onClick={() => {
                setDensity('comfortable')
                setShowStatus(true)
              }}
            >
              Reset Preview
            </SenButton>
          </div>
        </div>
        <div className={styles.example}>
          <h3 id="home-project-table">Projects</h3>
          <div className={styles.table} data-density={density}>
            <SenTable
              aria-labelledby="home-project-table"
              columns={
                showStatus ? [projectColumn, statusColumn] : [projectColumn]
              }
              data={rows}
              zebra={false}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
