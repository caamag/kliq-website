import { useEffect, useRef } from 'react'

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`
      raf = 0
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    addEventListener('scroll', on, { passive: true })
    update()
    return () => removeEventListener('scroll', on)
  }, [])
  return <div ref={bar} className="scroll-bar fixed inset-x-0 top-0 z-[70] h-[3px] bg-gradient-to-r from-floresta via-folha to-lima" style={{ transform: 'scaleX(0)' }} />
}
