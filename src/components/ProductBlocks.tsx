import { useState, type ReactNode } from 'react'
import { Reveal } from './Reveal'
import { Check } from './Icons'
import { spotlight } from '../hooks/usePointer'

export type FeatureTab = { id: string; label: string; title: string; text: string; points: string[]; mock: ReactNode }

/** Abas "por dentro do painel": texto de um lado, miniatura da tela do outro. */
export function FeatureTabs({ tabs }: { tabs: FeatureTab[] }) {
  const [active, setActive] = useState(0)
  const tab = tabs[active]
  return (
    <Reveal variant="scale" className="glass mt-12 overflow-hidden rounded-4xl p-3 sm:p-4">
      <div className="flex gap-1 overflow-x-auto rounded-3xl bg-white/60 p-1.5 [scrollbar-width:none]">
        {tabs.map((t, i) => (
          <button key={t.id} onClick={() => setActive(i)} aria-pressed={active === i}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${active === i ? 'bg-noite text-lima shadow-soft' : 'text-ardosia hover:bg-white hover:text-noite'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div key={tab.id} className="grid items-center gap-8 p-4 sm:p-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h3 className="mgr-rise text-[clamp(24px,3vw,34px)] font-bold leading-tight tracking-[-.03em]">{tab.title}</h3>
          <p className="mgr-rise mt-4 leading-relaxed text-ardosia" style={{ animationDelay: '.06s' }}>{tab.text}</p>
          <ul className="mt-6 space-y-3">
            {tab.points.map((p, i) => (
              <li key={p} className="mgr-rise flex items-center gap-3 font-medium" style={{ animationDelay: `${.12 + i * .07}s` }}>
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lima text-noite"><Check className="h-3.5 w-3.5" /></span>{p}
              </li>
            ))}
          </ul>
        </div>
        <div className="mgr-rise relative rounded-3xl bg-gradient-to-br from-lima/25 via-nevoa to-folha/15 p-5 sm:p-7" style={{ animationDelay: '.1s' }}>
          <div className="absolute inset-0 rounded-3xl bg-dots opacity-30" />
          <div className="relative">{tab.mock}</div>
        </div>
      </div>
    </Reveal>
  )
}

/** Passo a passo numerado de um dos lados do produto. */
export function Steps({ title, tag, steps, dark = false }: { title: string; tag: string; steps: { t: string; d: string }[]; dark?: boolean }) {
  return (
    <div onPointerMove={spotlight} className={`spot h-full rounded-4xl p-7 sm:p-9 ${dark ? 'bg-noite text-white' : 'glass'}`}>
      <span className={`text-xs font-semibold uppercase tracking-[.18em] ${dark ? 'text-lima' : 'text-folha-simbolo'}`}>{tag}</span>
      <h3 className="mt-2 text-2xl font-bold tracking-[-.03em]">{title}</h3>
      <ol className="mt-7 space-y-5">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.t} variant="left" delay={0.1 + i * 0.1} className="flex gap-4">
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${dark ? 'bg-lima text-noite' : 'bg-noite text-lima'}`}>{i + 1}</span>
            <span><b className="block font-display">{s.t}</b><span className={`text-[15px] ${dark ? 'text-salvia-clara' : 'text-ardosia'}`}>{s.d}</span></span>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
