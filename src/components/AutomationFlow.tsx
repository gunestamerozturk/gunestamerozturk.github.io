import { ArrowRight } from 'lucide-react'
import type { FlowStep } from '../types'

export function AutomationFlow({ steps, accentStep }: { steps: FlowStep[]; accentStep: number }) {
  return (
    <ol className="automation-flow" role="list" aria-label="Otomasyon iş akışı">
      {steps.map(({ label, icon: Icon }, index) => (
        <li key={label} className={index === accentStep ? 'flow-step flow-accent' : 'flow-step'}>
          <span className="flow-icon"><Icon size={22} aria-hidden="true" /></span>
          <span className="flow-label">{label}</span>
          {index < steps.length - 1 && <ArrowRight className="flow-arrow" size={12} aria-hidden="true" />}
        </li>
      ))}
    </ol>
  )
}
