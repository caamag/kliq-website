import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Variant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur' | 'rotate' | 'flip' | 'clip'

interface Props {
  children?: ReactNode
  as?: ElementType
  variant?: Variant
  delay?: number
  duration?: number
  className?: string
  style?: CSSProperties
  [key: string]: unknown
}

export function Reveal({ children, as: Tag = 'div', variant = 'up', delay = 0, duration, className = '', style, ...rest }: Props) {
  const { ref, inView } = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`rv rv-${variant} ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s`, ...(duration ? { transitionDuration: `${duration}s` } : {}), ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
