import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export default function Reveal({ children, className = '', onClick }: RevealProps) {
  const [ref, inView] = useReveal<HTMLDivElement>()

  return (
    <div ref={ref} className={`reveal ${inView ? 'in-view' : ''} ${className}`.trim()} onClick={onClick}>
      {children}
    </div>
  )
}
