import { useEffect, type CSSProperties } from 'react'
import { Particles } from '../components/Particles'
import { Reveal } from '../components/Reveal'
import { SplitWords } from '../components/SplitWords'
import { Logo } from '../components/Brand'
import { Arrow, Bell, Calendar, Chart, Check, Sparkles, Users, Wallet } from '../components/Icons'
import { PhoneMock } from '../sections/ProductTeaser'
import { ContactCTA } from '../sections/ContactCTA'
import { useSiteReady } from '../hooks/useSiteReady'
import { tiltLeave, tiltMove } from '../hooks/usePointer'
import { waLink } from '../lib/links'

const d = (s: number) => ({ ['--d' as string]: `${s}s` }) as CSSProperties

const features = [
  { icon: Users, t: 'Clientes e vendas', d: 'Histórico, funil e pedidos de cada cliente.' },
  { icon: Calendar, t: 'Agenda e tarefas', d: 'Horários, lembretes e a rotina da equipe.' },
  { icon: Wallet, t: 'Financeiro simples', d: 'Entradas, saídas e o caixa do dia, sem planilha.' },
  { icon: Sparkles, t: 'Assistente com IA', d: 'Resumos, relatórios e respostas em segundos.' },
]

export default function Products() {
  const ready = useSiteReady()
  useEffect(() => {
    const prev = document.title
    document.title = 'Produtos · Kliq'
    return () => { document.title = prev }
  }, [])
  return (
    <main>
      {/* hero */}
      <section className="relative isolate overflow-hidden pb-16 pt-36 sm:pt-44">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid mask-fade" />
          <div className="absolute -left-20 top-0 h-[460px] w-[460px] animate-blob rounded-full bg-lima/30 blur-[110px]" />
          <div className="absolute right-0 top-20 h-[520px] w-[520px] animate-blob rounded-full bg-folha/25 blur-[120px] [animation-delay:-9s]" />
          <Particles />
        </div>
        <div className="container-k text-center">
          <span className="hero-anim eyebrow glass text-floresta" style={d(.1)}><span className="h-1.5 w-1.5 rounded-full bg-folha-simbolo" />Produtos Kliq</span>
          <SplitWords as="h1" trigger={ready} start={0.2} className="mx-auto mt-7 max-w-4xl text-[clamp(44px,7vw,88px)] font-bold leading-[.98] tracking-[-.045em]"
            parts={['Uma marca,', { text: 'muitas peças.', className: 'text-gradient' }]} />
          <p className="hero-anim mx-auto mt-7 max-w-2xl text-[18px] leading-relaxed text-ardosia" style={d(.6)}>
            Além do software sob medida, estamos construindo produtos prontos para pequenos e médios negócios. Cada um é uma peça que se encaixa nas outras.
          </p>
        </div>
      </section>

      {/* kliq manager */}
      <section className="container-k pb-12">
        <Reveal variant="rotate" className="relative overflow-hidden rounded-5xl bg-noite p-8 text-white sm:p-14">
          <div className="absolute inset-0 bg-grid-dark" />
          <div className="absolute -right-24 -top-24 h-[480px] w-[480px] animate-blob rounded-full bg-floresta/60 blur-[120px]" />
          <div className="absolute -bottom-40 left-0 h-[380px] w-[380px] animate-blob rounded-full bg-lima/15 blur-[110px] [animation-delay:-6s]" />
          <Particles dark density={0.00005} />

          <div className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <span className="eyebrow border border-lima/40 bg-lima/10 text-lima">
                <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-lima" /><span className="relative h-2 w-2 rounded-full bg-lima" /></span>Em breve
              </span>
              <Reveal delay={0.1}><img src="/logos/kliq-manager-sem-fundo-para-fundos-escuros.svg" alt="kliq manager" className="mt-7 h-12 w-auto sm:h-16" /></Reveal>
              <Reveal delay={0.2}><p className="mt-6 max-w-xl text-[18px] leading-relaxed text-salvia-clara">A gestão do seu negócio num só lugar. Clientes, vendas, agenda e financeiro conectados, com IA para cuidar do trabalho repetitivo e mostrar o que importa.</p></Reveal>

              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {features.map(({ icon: Icon, t, d: desc }, i) => (
                  <Reveal key={t} delay={0.25 + i * 0.08} variant="up">
                    <div className="glass-dark group flex h-full gap-3 rounded-2xl p-4 transition-all duration-500 hover:-translate-y-1 hover:border-lima/40">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lima/15 text-lima transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110"><Icon className="h-5 w-5" /></span>
                      <span><b className="block font-display text-[15px]">{t}</b><span className="text-sm text-salvia-clara">{desc}</span></span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.5} className="mt-9 flex flex-wrap gap-3">
                <a href={waLink('Olá, Kliq! Quero ser avisado quando o kliq manager for lançado.')} target="_blank" rel="noopener" className="btn btn-lima !py-3 !pl-6 !pr-2.5">
                  Quero ser avisado<span className="arrow h-9 w-9 bg-noite text-lima"><Bell className="h-4 w-4" /></span>
                </a>
              </Reveal>
            </div>

            <div className="relative flex justify-center py-6">
              <div className="absolute top-1/2 h-80 w-80 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-dashed border-lima/20" />
              <div className="absolute top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 animate-spin-slower rounded-full border border-white/5" />
              <Reveal variant="up" delay={0.2}><PhoneMock className="animate-float" /></Reveal>
              <div className="glass-dark absolute left-0 top-20 hidden animate-float-x items-center gap-2 rounded-2xl px-4 py-3 text-sm sm:flex"><Chart className="h-5 w-5 text-lima" /><span>Relatórios<br /><span className="text-xs text-salvia-clara">gerados por IA</span></span></div>
              <div className="glass-dark absolute bottom-16 right-0 hidden animate-float items-center gap-2 rounded-2xl px-4 py-3 text-sm [animation-delay:-3s] sm:flex"><Check className="h-5 w-5 text-lima" /><span>Tudo conectado</span></div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* próxima peça */}
      <section className="container-k grid gap-5 pb-8 md:grid-cols-2">
        <Reveal variant="left">
          <div onPointerMove={(e) => tiltMove(e, 5)} onPointerLeave={tiltLeave}
            className="tilt spot flex h-full flex-col justify-between gap-8 rounded-4xl border-2 border-dashed border-salvia/40 bg-white/40 p-8 sm:p-10">
            <div className="flex items-end gap-4">
              <Logo className="h-12 w-auto" />
              <span className="mb-1 animate-pulse rounded-xl border border-dashed border-salvia px-3 py-1 font-display text-2xl font-light text-salvia">próxima peça</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-[-.03em]">Novos produtos a caminho</h3>
              <p className="mt-3 leading-relaxed text-ardosia">Estamos desenhando as próximas peças da família kliq. Tem uma dor no seu negócio que um produto resolveria? Conte para a gente.</p>
            </div>
            <a href={waLink('Olá, Kliq! Tenho uma ideia de produto para vocês.')} target="_blank" rel="noopener" className="btn btn-ghost self-start">Sugerir uma ideia<Arrow className="h-4 w-4" /></a>
          </div>
        </Reveal>
        <Reveal variant="right" delay={0.1}>
          <div onPointerMove={(e) => tiltMove(e, 5)} onPointerLeave={tiltLeave}
            className="tilt spot glass flex h-full flex-col justify-between gap-8 rounded-4xl bg-gradient-to-br from-lima/30 to-white/50 p-8 sm:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-noite text-lima"><Sparkles className="h-7 w-7" /></span>
            <div>
              <h3 className="text-2xl font-bold tracking-[-.03em]">Precisa de algo agora?</h3>
              <p className="mt-3 leading-relaxed text-ardosia">Enquanto os produtos não chegam, construímos o software certo para o seu negócio, sob medida e na velocidade da IA.</p>
            </div>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary self-start !py-3 !pl-6 !pr-2.5">Fale sobre o seu projeto<span className="arrow h-9 w-9 bg-lima text-noite"><Arrow className="h-4 w-4" /></span></a>
          </div>
        </Reveal>
      </section>

      <ContactCTA heading="Construímos sob medida" sub="Não quer esperar pelos produtos?" />
    </main>
  )
}
