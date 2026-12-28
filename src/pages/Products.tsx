import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Particles } from '../components/Particles'
import { Reveal } from '../components/Reveal'
import { SplitWords } from '../components/SplitWords'
import { Logo, SenseLogo } from '../components/Brand'
import { Arrow, ArrowUpRight, Sparkles } from '../components/Icons'
import { PhoneMock } from '../sections/ProductTeaser'
import { SurveyPhone } from '../sections/SenseMocks'
import { ContactCTA } from '../sections/ContactCTA'
import { useSiteReady } from '../hooks/useSiteReady'
import { tiltLeave, tiltMove } from '../hooks/usePointer'
import { waLink } from '../lib/links'

const d = (s: number) => ({ ['--d' as string]: `${s}s` }) as CSSProperties
const filters = ['Todos', 'Em construção', 'Em breve'] as const

/** Miniatura do produto: a captura real, se existir; senão o celular ilustrativo. */
function ManagerThumb() {
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => {
    const img = new Image()
    img.onload = () => setOk(true)
    img.onerror = () => setOk(false)
    img.src = '/produtos/kliq-manager/agenda.jpg'
  }, [])
  if (ok) return (
    <div className="absolute inset-x-6 top-8 overflow-hidden rounded-t-2xl border border-white/60 shadow-soft transition-transform duration-700 group-hover:-translate-y-3 sm:inset-x-10">
      <div className="flex gap-1.5 bg-white/90 px-3 py-2"><i className="h-2 w-2 rounded-full bg-lima" /><i className="h-2 w-2 rounded-full bg-folha" /><i className="h-2 w-2 rounded-full bg-folha-simbolo" /></div>
      <img src="/produtos/kliq-manager/agenda.jpg" alt="Tela da agenda do kliq manager" className="w-full" loading="lazy" />
    </div>
  )
  return <div className="absolute left-1/2 top-8 origin-top -translate-x-1/2 scale-[.8] transition-transform duration-700 group-hover:-translate-y-3"><PhoneMock /></div>
}

type Product = { to: string; name: string; logo: ReactNode; thumb: ReactNode; text: string; tags: string[] }

const products: Product[] = [
  {
    to: '/produtos/kliq-manager', name: 'kliq manager', thumb: <ManagerThumb />,
    logo: <img src="/logos/kliq-manager-sem-fundo-para-fundos-escuros.svg" alt="kliq manager" className="h-10 w-auto self-start" />,
    text: 'Agendamento online para barbearias, clínicas de estética e salões. O cliente marca sozinho pelo link ou QR code; você cuida da agenda, da equipe, do estoque e dos resultados.',
    tags: ['Agendamento online', 'Equipe e escalas', 'Estoque', 'Resultados', 'PWA'],
  },
  {
    to: '/produtos/kliq-sense', name: 'kliq sense',
    thumb: <div className="absolute left-1/2 top-8 origin-top -translate-x-1/2 scale-[.8] transition-transform duration-700 group-hover:-translate-y-3"><SurveyPhone /></div>,
    logo: <SenseLogo tone="dark" className="h-10 w-auto self-start" />,
    text: 'Pesquisas de satisfação NPS e CSAT para empresas. Você monta o formulário, envia aos seus clientes por link ou QR code e acompanha a nota, os comentários e a evolução.',
    tags: ['NPS', 'CSAT', 'Link e QR code', 'Relatórios', 'PT · EN · ES'],
  },
]

function ProductCard({ to, name, logo, thumb, text, tags }: Product) {
  return (
    <Link to={to} aria-label={`Conhecer o ${name}`} onPointerMove={(e) => tiltMove(e, 4)} onPointerLeave={tiltLeave}
      className="tilt spot group flex h-full flex-col overflow-hidden rounded-4xl bg-noite text-white shadow-soft">
      <div className="relative h-72 overflow-hidden bg-gradient-to-br from-lima/40 via-folha/30 to-folha-simbolo/40 sm:h-80">
        <div className="absolute inset-0 bg-dots opacity-30" />
        {thumb}
        <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full bg-noite px-3 py-1.5 text-xs font-semibold text-lima">
          <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-lima" /><span className="relative h-2 w-2 rounded-full bg-lima" /></span>Em construção
        </span>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-noite to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        {logo}
        <p className="mt-5 text-[17px] leading-relaxed text-salvia-clara">{text}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((t) => <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">{t}</span>)}
        </div>
        <span className="mt-auto flex items-center justify-between pt-8 font-display font-semibold">
          Conhecer o {name}
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lima text-noite transition-transform duration-500 group-hover:rotate-[-45deg]"><Arrow className="h-5 w-5" /></span>
        </span>
      </div>
    </Link>
  )
}

export default function Products() {
  const ready = useSiteReady()
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos')
  useEffect(() => {
    const prev = document.title
    document.title = 'Produtos · Kliq'
    return () => { document.title = prev }
  }, [])

  const showProducts = filter !== 'Em breve'
  const showNext = filter !== 'Em construção'

  return (
    <main>
      {/* hero */}
      <section className="relative isolate overflow-hidden pb-12 pt-36 sm:pt-44">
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

          <div className="hero-anim mt-10 inline-flex gap-1 rounded-full p-1.5 glass" style={d(.8)} role="group" aria-label="Filtrar produtos">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${filter === f ? 'bg-noite text-lima shadow-soft' : 'text-ardosia hover:text-noite'}`}>{f}</button>
            ))}
          </div>
        </div>
      </section>

      {/* catálogo */}
      <section className="container-k pb-20">
        <div className={`grid gap-6 md:grid-cols-2 ${filter === 'Todos' ? 'xl:grid-cols-3' : ''}`}>
          {showProducts && products.map((prod, i) => (
            <Reveal key={prod.to + filter} variant="up" delay={i * 0.1}><ProductCard {...prod} /></Reveal>
          ))}

          {showNext && (
            <Reveal key={'n' + filter} variant="up" delay={0.2} className={filter === 'Todos' ? 'md:col-span-2 xl:col-span-1' : ''}>
              <div onPointerMove={(e) => tiltMove(e, 4)} onPointerLeave={tiltLeave}
                className="tilt spot flex h-full min-h-[420px] flex-col justify-between gap-8 rounded-4xl border-2 border-dashed border-salvia/40 bg-white/40 p-8 sm:p-10">
                <div>
                  <span className="inline-flex rounded-full border border-salvia/40 px-3 py-1.5 text-xs font-semibold text-ardosia">Em breve</span>
                  <div className="mt-8 flex flex-wrap items-end gap-4">
                    <Logo className="h-12 w-auto" />
                    <span className="mb-1 animate-pulse rounded-xl border border-dashed border-salvia px-3 py-1 font-display text-2xl font-light text-salvia">próxima peça</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-[-.03em]">Novos produtos a caminho</h3>
                  <p className="mt-3 leading-relaxed text-ardosia">Estamos desenhando as próximas peças da família kliq. Tem uma dor no seu negócio que um produto resolveria? Conte para a gente.</p>
                </div>
                <a href={waLink('Olá, Kliq! Tenho uma ideia de produto para vocês.')} target="_blank" rel="noopener" className="btn btn-ghost self-start">Sugerir uma ideia<ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.15} className="mt-6">
          <div className="glass flex flex-col items-start justify-between gap-6 rounded-4xl bg-gradient-to-br from-lima/25 to-white/50 p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-center gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-noite text-lima"><Sparkles className="h-7 w-7" /></span>
              <div>
                <h3 className="text-xl font-bold tracking-[-.02em]">Precisa de algo agora?</h3>
                <p className="mt-1 text-ardosia">Construímos o software certo para o seu negócio, sob medida e na velocidade da IA.</p>
              </div>
            </div>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary shrink-0 !py-3 !pl-6 !pr-2.5">Fale sobre o seu projeto<span className="arrow h-9 w-9 bg-lima text-noite"><Arrow className="h-4 w-4" /></span></a>
          </div>
        </Reveal>
      </section>

      <ContactCTA heading="Construímos sob medida" sub="Não quer esperar pelos produtos?" />
    </main>
  )
}
