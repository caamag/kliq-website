import { useEffect, useState } from 'react'

/** true depois que a intro começa a sair (body.site-ready). */
export function useSiteReady() {
  const [ready, setReady] = useState(() => document.body.classList.contains('site-ready'))
  useEffect(() => {
    if (ready) return
    const mo = new MutationObserver(() => {
      if (document.body.classList.contains('site-ready')) { setReady(true); mo.disconnect() }
    })
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [ready])
  return ready
}
