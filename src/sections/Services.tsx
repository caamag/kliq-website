import type { ReactNode } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { ArrowUpRight, Code, Globe, Monitor, Phone, Plug, Rocket, Sparkles } from '../components/Icons'
import { KliqSymbol } from '../components/Brand'
import { tiltLeave, tiltMove } from '../hooks/usePointer'
import { waLink } from '../lib/links'

/* ---------- mini ilustrações (só CSS) ---------- */
const IlluSystem = () => (
  <div className="relative h-full w-full">
    <div className="absolute left-1/2 top-6 w-[78%] -translate-x-1/2 rounded-xl bg-white p-2.5 shadow-soft transition-transform duration-700 group-hover:-translate-y-2">
      <div className="mb-2 flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-lima" /><i className="h-1.5 w-1.5 rounded-full bg-folha" /><i className="h-1.5 w-1.5 rounded-full bg-folha-simbolo" /></div>
      <div className="grid grid-cols-[24px_1fr] gap-2">
        <div className="space-y-1.5 rounded-md bg-noite p-1.5">{[0, 1, 2].map((i) => <i key={i} className={`block h-1 rounded ${i ? 'bg-white/20' : 'bg-lima'}`} />)}</div>
        <div className="flex h-16 items-end gap-1">
          {[40, 65, 50, 80, 60, 95].map((h, i) => <span key={i} className="flex-1 origin-bottom rounded-t bg-folha-simbolo transition-transform duration-700 group-hover:scale-y-110" style={{ height: `${h}%`, transitionDelay: `${i * 50}ms`, background: i === 5 ? '#B2E32A' : undefined }} />)}
        </div>
      </div>
    </div>
    <div className="absolute bottom-4 right-6 rounded-lg bg-noite px-2.5 py-1.5 text-[10px] font-semibold text-lima shadow-soft transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-3">Relatório pronto ✓</div>
  </div>
)
const IlluApp = () => (
  <div className="relative h-full w-full">
    <div className="absolute left-1/2 top-4 h-[150%] w-24 -translate-x-1/2 rounded-[22px] bg-noite p-1.5 shadow-soft transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-[-4deg]">
      <div className="h-full rounded-[17px] bg-gradient-to-b from-noite-2 to-musgo p-2">
        <KliqSymbol tone="dark" className="mx-auto mt-2 h-7 w-7 transition-transform duration-700 group-hover:rotate-90" />
        <div className="mt-3 space-y-1.5">{[90, 70, 80].map((w, i) => <i key={i} className="block h-4 rounded-md bg-white/10" style={{ width: `${w}%` }} />)}</div>
      </div>
    </div>
    <div className="absolute left-5 top-10 grid h-10 w-10 place-items-center rounded-xl bg-white shadow-soft transition-transform duration-700 group-hover:-translate-x-2"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="#031C04"><path d="M16.4 12.6c0-2.4 2-3.6 2-3.6a4.4 4.4 0 0 0-3.4-1.9c-1.5-.1-2.8.9-3.5.9s-1.9-.9-3.1-.8A4.6 4.6 0 0 0 4.5 9.6c-1.7 2.9-.4 7.2 1.2 9.5.8 1.1 1.7 2.4 3 2.4 1.2-.1 1.6-.8 3.1-.8s1.8.8 3.1.8 2.1-1.2 2.9-2.3a10 10 0 0 0 1.3-2.7s-2.6-1-2.7-3.9ZM14 5.5A4.2 4.2 0 0 0 15 2.4a4.3 4.3 0 0 0-2.8 1.5 4 4 0 0 0-1 2.9A3.6 3.6 0 0 0 14 5.5Z" /></svg></div>
    <div className="absolute bottom-6 right-5 grid h-10 w-10 place-items-center rounded-xl bg-lima shadow-soft transition-transform duration-700 group-hover:translate-x-2"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="#031C04"><path d="M17.5 9.5 19 7l-.5-.3-1.6 2.6A8.5 8.5 0 0 0 12 8a8.5 8.5 0 0 0-4.9 1.3L5.5 6.7 5 7l1.5 2.5A7.4 7.4 0 0 0 3 15.5h18a7.4 7.4 0 0 0-3.5-6ZM8 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" /></svg></div>
  </div>
)
const IlluSite = () => (
  <div className="relative h-full w-full">
    <div className="absolute left-6 top-6 w-[62%] rounded-xl bg-white p-2.5 shadow-soft transition-transform duration-700 group-hover:-translate-y-2 group-hover:-rotate-2">
      <i className="block h-2 w-10 rounded bg-noite" />
      <i className="mt-2 block h-3 w-[85%] rounded bg-folha-simbolo/70" />
      <i className="mt-1 block h-3 w-[60%] rounded bg-folha-simbolo/40" />
      <i className="mt-3 block h-4 w-14 rounded-full bg-lima" />
    </div>
    <div className="absolute bottom-5 right-6 flex items-center gap-2 rounded-xl bg-noite px-3 py-2 text-white shadow-soft transition-transform duration-700 group-hover:-translate-y-2">
      <span className="relative grid h-9 w-9 place-items-center rounded-full border-[3px] border-lima font-display text-[11px] font-bold">100</span>
      <span className="text-[10px] leading-tight text-salvia-clara">Performance<br /><b className="text-lima">Lighthouse</b></span>
    </div>
  </div>
)
const IlluAI = () => (
  <div className="relative h-full w-full">
    <div className="absolute left-5 top-6 max-w-[62%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-[11px] shadow-soft transition-transform duration-700 group-hover:-translate-y-1">Preciso do relatório de vendas</div>
    <div className="absolute right-5 top-[4.6rem] max-w-[66%] rounded-2xl rounded-br-sm bg-noite px-3 py-2 text-[11px] text-white shadow-soft transition-transform duration-700 group-hover:-translate-y-1 [transition-delay:100ms]">
      <span className="text-lima">✦</span> Pronto! Enviei no seu e-mail.
    </div>
    <div className="absolute bottom-4 left-5 flex gap-1 rounded-full bg-white px-3 py-2 shadow-soft">{[0, 1, 2].map((i) => <i key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-folha-simbolo" style={{ animationDelay: `${i * .15}s` }} />)}</div>
  </div>
)
const IlluApi = () => (
  <div className="relative grid h-full w-full place-items-center">
    <div className="absolute h-28 w-28 animate-spin-slow rounded-full border border-dashed border-folha-simbolo/50" />
    <div className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-noite shadow-soft"><KliqSymbol tone="dark" className="h-8 w-8" /></div>
    {[['#B2E32A', '-translate-x-24 -translate-y-6'], ['#87C53A', 'translate-x-24 -translate-y-8'], ['#8FA5A5', '-translate-x-20 translate-y-10'], ['#4E9A3A', 'translate-x-20 translate-y-10']].map(([c, t], i) => (
      <span key={i} className={`absolute h-9 w-9 rounded-xl shadow-soft transition-transform duration-700 group-hover:scale-110 ${t}`} style={{ background: c as string }} />
    ))}
  </div>
)
const IlluMvp = () => (
  <div className="relative h-full w-full overflow-hidden">
    <Rocket className="absolute bottom-4 left-1/2 h-16 w-16 -translate-x-1/2 text-floresta transition-transform duration-700 group-hover:-translate-y-6 group-hover:translate-x-2" />
    {[0, 1, 2].map((i) => <span key={i} className="absolute bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-lima/70 opacity-0 group-hover:animate-ping2" style={{ animationDelay: `${i * .2}s`, marginLeft: (i - 1) * 14 }} />)}
    <div className="absolute right-5 top-5 rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-semibold shadow-soft">Semana 1 → <span className="text-floresta">no ar</span></div>
  </div>
)

const services: { icon: typeof Monitor; title: string; text: string; tags: string[]; illu: ReactNode; tint: string }[] = [
  { icon: Monitor, title: 'Sistemas sob medida', text: 'ERPs, CRMs, portais e painéis que organizam a operação e aposentam as planilhas.', tags: ['Web', 'Cloud', 'Dashboards'], illu: <IlluSystem />, tint: 'from-lima/30 to-white/60' },
  { icon: Phone, title: 'Aplicativos móveis', text: 'Apps iOS e Android rápidos e bonitos, publicados nas lojas e prontos para escalar.', tags: ['iOS', 'Android', 'React Native'], illu: <IlluApp />, tint: 'from-salvia-clara/40 to-white/60' },
  { icon: Globe, title: 'Sites e landing pages', text: 'Sites institucionais e páginas de venda ultra-rápidos, com SEO e foco em conversão.', tags: ['SEO', 'Performance', 'CMS'], illu: <IlluSite />, tint: 'from-folha/30 to-white/60' },
  { icon: Sparkles, title: 'Agentes e automação com IA', text: 'Assistentes, chatbots e fluxos inteligentes que atendem e executam tarefas por você.', tags: ['LLMs', 'Agentes', 'WhatsApp'], illu: <IlluAI />, tint: 'from-lima/25 to-folha/10' },
  { icon: Plug, title: 'Integrações e APIs', text: 'Conectamos o seu software a pagamentos, ERPs, marketplaces e ao que você já usa.', tags: ['REST', 'Webhooks', 'Pagamentos'], illu: <IlluApi />, tint: 'from-folha-simbolo/25 to-white/60' },
  { icon: Code, title: 'MVPs para startups', text: 'Tire a ideia do papel em semanas, valide com usuários reais e evolua com segurança.', tags: ['Discovery', 'Protótipo', 'Lançamento'], illu: <IlluMvp />, tint: 'from-salvia-clara/30 to-lima/20' },
]

export function Services() {
  return (
    <section id="servicos" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute right-0 top-40 -z-10 h-[500px] w-[500px] animate-blob rounded-full bg-lima/20 blur-[120px]" />
      <div className="container-k">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead eyebrow="O que fazemos" title="Cada projeto é uma peça feita para" highlight="encaixar no seu negócio." />
          <Reveal variant="left" delay={0.2} className="max-w-sm text-[16px] leading-relaxed text-ardosia lg:pb-3">
            Nada de solução genérica. Entendemos como a sua operação funciona e construímos o software que ela precisa, do zero.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} variant={i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'up'} delay={(i % 3) * 0.12}>
              <a
                href={waLink(`Olá, Kliq! Quero falar sobre ${s.title.toLowerCase()}.`)} target="_blank" rel="noopener"
                onPointerMove={(e) => tiltMove(e, 6)} onPointerLeave={tiltLeave}
                className="tilt spot glass group flex h-full flex-col overflow-hidden rounded-4xl p-3 hover:shadow-soft"
              >
                <div className={`relative h-48 overflow-hidden rounded-[1.5rem] bg-gradient-to-br ${s.tint}`}>
                  <div className="absolute inset-0 bg-dots opacity-40" />
                  {s.illu}
                </div>
                <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-[22px] font-semibold leading-tight tracking-[-.02em]">{s.title}</h3>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-noite text-lima transition-all duration-500 group-hover:rotate-45 group-hover:bg-lima group-hover:text-noite">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-ardosia">{s.text}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {s.tags.map((t) => <span key={t} className="rounded-full border border-borda bg-white/70 px-3 py-1 text-xs font-medium text-ardosia">{t}</span>)}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
