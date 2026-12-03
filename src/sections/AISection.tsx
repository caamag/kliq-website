import { useEffect, useRef, useState } from 'react'
import { Particles } from '../components/Particles'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { useInView } from '../hooks/useInView'
import { Check, Code, Rocket, Shield, Sparkles } from '../components/Icons'

const steps = [
  { icon: Sparkles, t: 'Descoberta acelerada', d: 'Requisitos, fluxos e protótipos navegáveis gerados em dias, não semanas.' },
  { icon: Code, t: 'Código com copiloto', d: 'Desenvolvimento assistido por IA, com padrões e boas práticas desde a primeira linha.' },
  { icon: Shield, t: 'Testes e segurança automáticos', d: 'Cada mudança passa por testes, varredura de vulnerabilidades e revisão dupla: IA e pessoa.' },
  { icon: Rocket, t: 'Entrega contínua', d: 'Deploys frequentes e monitoramento para você ver o produto no ar toda semana.' },
]

const lines: [string, string][] = [
  ['cmd', '$ kliq ship --projeto=seu-negocio'],
  ['muted', '› analisando requisitos com IA…'],
  ['ok', '✓ 24 histórias de usuário mapeadas'],
  ['muted', '› gerando testes automatizados…'],
  ['ok', '✓ 312 testes passando'],
  ['muted', '› varredura de segurança (OWASP)…'],
  ['ok', '✓ 0 vulnerabilidades críticas'],
  ['muted', '› revisão de código: IA + time Kliq'],
  ['ok', '✓ aprovado'],
  ['lima', '● deploy em produção concluído · 2m 41s'],
]

function Terminal() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [shown, setShown] = useState<string[]>([])
  useEffect(() => {
    if (!inView) return
    let li = 0, ci = 0, t = 0
    const out: string[] = []
    const type = () => {
      if (li >= lines.length) return
      const full = lines[li][1]
      out[li] = full.slice(0, ++ci)
      setShown([...out])
      if (ci >= full.length) { li++; ci = 0; t = window.setTimeout(type, lines[li - 1][0] === 'muted' ? 260 : 110) }
      else t = window.setTimeout(type, lines[li][0] === 'cmd' ? 38 : 12)
    }
    t = window.setTimeout(type, 400)
    return () => clearTimeout(t)
  }, [inView])
  const color = { cmd: 'text-white', muted: 'text-salvia-clara', ok: 'text-folha', lima: 'text-lima' } as const
  return (
    <div ref={ref} className="glass-dark relative overflow-hidden rounded-3xl shadow-[0_40px_100px_-30px_rgba(0,0,0,.8)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-lima/0 via-lima/[.06] to-lima/0" />
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
        <i className="h-3 w-3 rounded-full bg-lima" /><i className="h-3 w-3 rounded-full bg-folha" /><i className="h-3 w-3 rounded-full bg-folha-simbolo" />
        <span className="ml-auto font-mono text-xs text-salvia-clara">kliq · pipeline</span>
      </div>
      <div className="min-h-[360px] p-6 font-mono text-[13px] leading-[1.95] sm:text-sm">
        {shown.map((s, i) => <p key={i} className={color[lines[i][0] as keyof typeof color]}>{s}</p>)}
        <p className="text-lima">$ <span className="inline-block h-4 w-2 animate-blink bg-lima align-middle" /></p>
      </div>
    </div>
  )
}

export function AISection() {
  const list = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const on = () => {
      const el = list.current; if (!el) return
      const r = el.getBoundingClientRect()
      setProgress(Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height)))
    }
    addEventListener('scroll', on, { passive: true }); on()
    return () => removeEventListener('scroll', on)
  }, [])

  return (
    <section id="ia" className="relative scroll-mt-20 overflow-hidden bg-noite py-24 text-white sm:py-32">
      <div className="absolute inset-0 bg-grid-dark" />
      <div className="absolute -left-40 top-20 h-[520px] w-[520px] animate-blob rounded-full bg-floresta/50 blur-[140px]" />
      <div className="absolute -right-20 bottom-0 h-[420px] w-[420px] animate-blob rounded-full bg-lima/15 blur-[120px] [animation-delay:-8s]" />
      <Particles dark density={0.00006} />

      <div className="container-k relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHead dark eyebrow="IA em cada etapa" title="Inteligência artificial no processo." highlight="Gente experiente no comando."
            text="Somos uma empresa nascida na era da IA. Ela acelera o trabalho repetitivo; nosso time cuida das decisões, da arquitetura e da qualidade final." />

          <ol ref={list} className="relative mt-12 space-y-2 pl-14">
            <span className="absolute bottom-6 left-[19px] top-6 w-0.5 rounded bg-white/10" />
            <span className="absolute left-[19px] top-6 w-0.5 origin-top rounded bg-gradient-to-b from-lima to-folha transition-transform duration-200" style={{ height: 'calc(100% - 3rem)', transform: `scaleY(${progress})` }} />
            {steps.map(({ icon: Icon, t, d }, i) => {
              const on = progress > (i + 0.2) / steps.length
              return (
                <Reveal as="li" key={t} variant="left" delay={i * 0.1} className="relative py-4">
                  <span className={`absolute -left-14 top-4 grid h-10 w-10 place-items-center rounded-full border transition-all duration-500 ${on ? 'scale-110 border-lima bg-lima text-noite shadow-glow' : 'border-white/15 bg-noite-2 text-salvia-clara'}`}>
                    {on ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </span>
                  <h3 className={`text-lg font-semibold transition-colors duration-500 ${on ? 'text-white' : 'text-white/60'}`}>{t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-salvia-clara">{d}</p>
                </Reveal>
              )
            })}
          </ol>
        </div>

        <Reveal variant="flip" className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-lima/20 via-transparent to-folha/20 blur-2xl" />
          <Terminal />
          <div className="glass-dark absolute -bottom-8 -left-4 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-lima text-noite"><Sparkles className="h-5 w-5" /></span>
            <span className="text-sm"><b className="block font-display">Revisão dupla</b><span className="text-salvia-clara">IA + pessoa em todo PR</span></span>
          </div>
          <p className="mt-16 text-right text-xs text-salvia">Exemplo ilustrativo de um pipeline de entrega.</p>
        </Reveal>
      </div>
    </section>
  )
}
