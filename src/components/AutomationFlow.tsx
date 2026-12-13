import { ArrowRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { FlowStep } from '../types'

export function AutomationFlow({ steps, accentStep }: { steps: FlowStep[]; accentStep: number }) {
  return (
    <ol className="automation-flow" aria-label="Otomasyon iş akışı">
      {steps.map(({ label, icon: Icon }, index) => {
        const row = Math.floor(index / 3)
        const column = index % 3
        const compactPosition = {
          '--flow-row': row + 1,
          '--flow-column': row % 2 === 0 ? column + 1 : 3 - column,
        } as CSSProperties

        return (
          <li key={label} style={compactPosition} className={index === accentStep ? 'flow-step flow-accent' : 'flow-step'}>
            <span className="flow-icon"><Icon size={22} aria-hidden="true" /></span>
            <span>{label}</span>
            {index < steps.length - 1 && <ArrowRight className="flow-arrow" size={12} aria-hidden="true" />}
          </li>
        )
      })}
    </ol>
  )
}
