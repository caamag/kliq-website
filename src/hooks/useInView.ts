import { useEffect, useRef, useState } from 'react'

/** Marca o elemento como visível na primeira vez que entra na tela. */
export function useInView<T extends Element>(options: IntersectionObserverInit = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    // dispara com 15% do elemento visível OU quando ele ocupa 1/4 da tela (blocos muito altos)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (e.intersectionRatio >= 0.15 || e.intersectionRect.height > innerHeight * 0.25)) {
        setInView(true); io.disconnect()
      }
    }, { threshold: [0, 0.05, 0.1, 0.15, 0.25, 0.5], rootMargin: '0px 0px -8% 0px', ...options })
    io.observe(el)
    return () => io.disconnect()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps
  return { ref, inView }
}
