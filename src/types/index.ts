import type { LucideIcon } from 'lucide-react'

export interface Skill {
  id: string
  title: string
  description: string
  icon: LucideIcon
  items: string[]
}

export interface FlowStep {
  label: string
  icon: LucideIcon
}

export interface Project {
  id: string
  name: string
  problem: string
  description: string
  method: string
  technologies: string[]
  steps: FlowStep[]
  accentStep: number
  repositories: { label: string; href: string }[]
  status?: string
}

export interface Resume {
  language: 'tr' | 'en'
  label: string
  filename: string
  href: string | null
}
