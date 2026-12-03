import { useEffect, useRef } from 'react'

/** Rede de partículas leve (canvas) nas cores da marca. */
export function Particles({ className = '', dark = false, density = 0.00009 }: { className?: string; dark?: boolean; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    if (document.documentElement.classList.contains('reduce-motion')) return
    let w = 0, h = 0, raf = 0, visible = true
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const mouse = { x: -999, y: -999 }
    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string }
    let ps: P[] = []
    const cols = dark ? ['#B2E32A', '#87C53A', '#8FA5A5'] : ['#4E9A3A', '#87C53A', '#6B8383']
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.max(18, Math.min(90, Math.round(w * h * density)))
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: Math.random() * 1.8 + .8, c: cols[(Math.random() * cols.length) | 0],
      }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy)
        if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2 }
      }
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i], b = ps[j], d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < 130) {
          ctx.strokeStyle = dark ? `rgba(178,227,42,${(1 - d / 130) * .22})` : `rgba(78,154,58,${(1 - d / 130) * .25})`
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        }
      }
      for (const p of ps) { ctx.fillStyle = p.c; ctx.globalAlpha = .7; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); ctx.globalAlpha = 1 }
      raf = visible ? requestAnimationFrame(draw) : 0
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw) })
    io.observe(c)
    const mm = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    addEventListener('pointermove', mm, { passive: true })
    addEventListener('resize', resize)
    resize(); raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('pointermove', mm); removeEventListener('resize', resize) }
  }, [dark, density])
  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />
}
