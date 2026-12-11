import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from './Brand'
import { Arrow } from './Icons'
import { CTA_LABEL, waLink } from '../lib/links'

const links = [
  { to: '/#servicos', label: 'Serviços' },
  { to: '/#ia', label: 'IA' },
  { to: '/#processo', label: 'Processo' },
  { to: '/produtos', label: 'Produtos' },
  { to: '/#faq', label: 'Dúvidas' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let last = 0
    const on = () => {
      const y = scrollY
      setScrolled(y > 20)
      setHidden(y > 500 && y > last && !open)
      last = y
    }
    addEventListener('scroll', on, { passive: true })
    on()
    return () => removeEventListener('scroll', on)
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden ? '-translate-y-full' : ''}`}>
      <div className="hero-anim container-k pt-3 sm:pt-4" style={{ ['--d' as string]: '.1s' }}>
        <nav
          className={`flex h-16 items-center justify-between rounded-full pl-5 pr-2 transition-all duration-500 ${open ? 'border border-borda bg-white shadow-soft' : scrolled ? 'glass' : 'border border-transparent'}`}
          aria-label="Principal"
        >
          <Link to="/" aria-label="Kliq, página inicial" className="group">
            <Logo className="h-8 w-auto transition-transform duration-500 group-hover:scale-105" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={() => {
                    const active = l.to === '/produtos' && pathname.startsWith('/produtos')
                    return `group relative rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors ${active ? 'text-noite' : 'text-ardosia hover:text-noite'}`
                  }}
                >
                  {l.label}
                  <span className={`absolute bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-folha transition-all duration-300 ${l.to === '/produtos' && pathname.startsWith('/produtos') ? 'scale-100' : 'scale-0 group-hover:scale-100'}`} />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary hidden !py-2.5 !pl-5 !pr-2 sm:inline-flex">
              {CTA_LABEL}
              <span className="arrow bg-lima text-noite"><Arrow className="h-4 w-4" /></span>
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              className="grid h-12 w-12 place-items-center rounded-full bg-noite text-white lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 top-[6px] h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[6px]'}`} />
                <span className={`absolute left-0 top-[6px] h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? 'scale-x-0 opacity-0' : ''}`} />
                <span className={`absolute left-0 top-[6px] h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[6px]'}`} />
              </span>
            </button>
          </div>
        </nav>

        <div className={`mt-2 overflow-hidden rounded-3xl border border-borda bg-white shadow-soft transition-all duration-500 lg:hidden ${open ? 'max-h-[520px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-3">
            {links.map((l, i) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-2xl px-4 py-4 font-display text-xl font-semibold transition-all duration-500 hover:bg-nevoa ${open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}
                style={{ transitionDelay: open ? `${0.05 * i + 0.1}s` : '0s' }}>
                {l.label}<Arrow className="h-5 w-5 text-folha-simbolo" />
              </Link>
            ))}
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary mt-2 w-full">{CTA_LABEL}<Arrow className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </header>
  )
}
