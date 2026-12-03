import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

/** Título em que cada palavra sobe de dentro de uma máscara. */
export function SplitWords({
  parts, as: Tag = 'h2', className = '', step = 0.06, start = 0, trigger,
}: {
  parts: (string | { text: string; className?: string })[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  step?: number
  start?: number
  trigger?: boolean
}) {
  const { ref, inView } = useInView<HTMLHeadingElement>()
  const on = trigger ?? inView
  let i = 0
  const nodes: ReactNode[] = []
  parts.forEach((p, pi) => {
    const text = typeof p === 'string' ? p : p.text
    const cls = typeof p === 'string' ? '' : p.className ?? ''
    text.split(' ').filter(Boolean).forEach((w, wi) => {
      const d = start + i++ * step
      nodes.push(
        <span key={`${pi}-${wi}`} className="word-mask">
          <span className={`word ${cls} ${on ? 'is-in' : ''}`} style={{ transitionDelay: `${d}s` }}>{w}</span>
        </span>,
        ' ',
      )
    })
  })
  return <Tag ref={ref} className={className}>{nodes}</Tag>
}
