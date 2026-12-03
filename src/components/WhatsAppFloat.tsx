import { useEffect, useState } from 'react'
import { CTA_LABEL, waLink } from '../lib/links'

export function WhatsAppFloat() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(scrollY > innerHeight * 0.7)
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <a
      href={waLink()} target="_blank" rel="noopener" aria-label={`${CTA_LABEL} pelo WhatsApp`}
      className={`group fixed bottom-5 right-5 z-[60] flex h-14 items-center gap-3 rounded-full bg-noite pl-2 pr-2 text-white shadow-soft transition-all duration-500 sm:pr-5 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'}`}
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-full bg-lima text-noite">
        <span className="absolute inset-0 animate-ping2 rounded-full bg-lima" />
        <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.3-.3.6-.3.7-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.4Z" /></svg>
      </span>
      <span className="hidden text-sm font-semibold sm:inline">{CTA_LABEL}</span>
    </a>
  )
}
