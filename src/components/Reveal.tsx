import type { HTMLAttributes, ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
}

export default function Reveal({ children, className = '', ...props }: RevealProps) {
  const [ref, inView] = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'in-view' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}
