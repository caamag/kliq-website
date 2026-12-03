import type { PointerEvent } from 'react'

/** Atualiza --mx/--my para o brilho que segue o mouse. */
export const spotlight = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/** Inclinação 3D leve seguindo o mouse. */
export const tiltMove = (e: PointerEvent<HTMLElement>, max = 8) => {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(1000px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateY(-4px)`
  spotlight(e)
}
export const tiltLeave = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = '' }
