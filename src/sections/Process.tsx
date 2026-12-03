import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { Arrow } from '../components/Icons'
import { CTA_LABEL, waLink } from '../lib/links'

const steps = [
  { n: '01', t: 'Conversa', d: 'Você conta o desafio. Entendemos o negócio, os usuários e os objetivos.', tag: 'Sem custo' },
  { n: '02', t: 'Proposta', d: 'Escopo, protótipo navegável, prazo e investimento claros. Sem letras miúdas.', tag: 'Em poucos dias' },
  { n: '03', t: 'Construção', d: 'Ciclos curtos com entregas semanais. Você testa e ajusta durante o caminho.', tag: 'Sprints semanais' },
  { n: '04', t: 'Lançamento', d: 'Publicamos, monitoramos e seguimos evoluindo o produto com você.', tag: 'Suporte contínuo' },
]

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return
      const r = el.getBoundingClientRect()
      setP(Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.25))))
    }
    addEventListener('scroll', on, { passive: true }); on()
    return () => removeEventListener('scroll', on)
  }, [])

  return (
    <section id="processo" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-grid mask-fade opacity-70" />
      <div className="container-k">
        <SectionHead center eyebrow="Como trabalhamos" title="Do primeiro clique ao" highlight="software no ar."
          text="Um processo simples e transparente. Você acompanha tudo e decide junto com a gente." />

        <div ref={ref} className="relative mt-16">
          {/* trilho que se preenche com a rolagem */}
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-1 rounded-full bg-borda lg:block">
            <div className="h-full origin-left rounded-full bg-gradient-to-r from-floresta via-folha to-lima" style={{ transform: `scaleX(${p})` }} />
          </div>
          <div className="absolute bottom-8 left-8 top-8 w-1 rounded-full bg-borda lg:hidden">
            <div className="w-full origin-top rounded-full bg-gradient-to-b from-floresta via-folha to-lima" style={{ height: '100%', transform: `scaleY(${p})` }} />
          </div>

          <div className="grid gap-6 lg:grid-cols-4">
            {steps.map((s, i) => {
              const on = p >= (i + 0.35) / steps.length
              return (
                <Reveal key={s.n} delay={i * 0.12} className="relative pl-20 lg:pl-0 lg:text-center">
                  <span className={`absolute left-0 top-0 grid h-16 w-16 place-items-center rounded-full font-display text-lg font-bold transition-all duration-700 lg:relative lg:mx-auto ${on ? 'rotate-[360deg] bg-noite text-lima shadow-glow' : 'glass text-salvia'}`}>
                    {s.n}
                  </span>
                  <div className={`glass mt-0 rounded-3xl p-6 transition-all duration-700 lg:mt-6 ${on ? 'lg:-translate-y-1' : 'opacity-80'}`}>
                    <h3 className="text-xl font-semibold">{s.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ardosia">{s.d}</p>
                    <span className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-500 ${on ? 'bg-lima text-noite' : 'bg-white text-salvia'}`}>{s.tag}</span>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal variant="scale" delay={0.2} className="mt-14 text-center">
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary !py-3 !pl-6 !pr-2.5 text-base">
            {CTA_LABEL}<span className="arrow h-9 w-9 bg-lima text-noite"><Arrow className="h-4 w-4" /></span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
