import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Particles } from '../components/Particles'
import { Reveal } from '../components/Reveal'
import { SplitWords } from '../components/SplitWords'
import { SectionHead } from '../components/SectionHead'
import { Logo } from '../components/Brand'
import { Arrow, ArrowUpRight, Calendar, Chart, Check, Lock, Phone, Sparkles, Users } from '../components/Icons'
import { MANAGER_URL, PhoneMock } from '../sections/ProductTeaser'
import { ContactCTA } from '../sections/ContactCTA'
import { useSiteReady } from '../hooks/useSiteReady'
import { spotlight, tiltLeave, tiltMove } from '../hooks/usePointer'
import { waLink } from '../lib/links'

const d = (s: number) => ({ ['--d' as string]: `${s}s` }) as CSSProperties

/* ---------- dados (do projeto kliq-manager) ---------- */
const highlights = [
  { icon: Calendar, t: 'Agenda do dia', d: 'Agendamentos, cancelados e receita prevista, com a equipe na escala.' },
  { icon: Users, t: 'Equipe com escala', d: 'Até 5 profissionais, cada um com o seu turno da semana.' },
  { icon: Phone, t: 'Link e QR code', d: 'O cliente aponta a câmera e cai direto na sua página.' },
  { icon: Chart, t: 'Resultados', d: 'Faturamento, ticket médio e atendimentos de até 6 meses.' },
]

const clientSteps = [
  { t: 'Abre o link ou o QR code', d: 'Sem baixar nada, sem criar conta.' },
  { t: 'Escolhe o serviço e o profissional', d: 'Ou "Qualquer um": o sistema sorteia entre os livres.' },
  { t: 'Escolhe o dia e o horário', d: 'Só aparecem horários livres, até 60 dias à frente.' },
  { t: 'Confirma e baixa o comprovante', d: 'Comprovante em PDF. Pagamento no local.' },
]

const adminSteps = [
  { t: 'Cadastra o estabelecimento', d: 'Horário de funcionamento e serviços com duração e preço.' },
  { t: 'Monta a equipe', d: 'Até 5 profissionais, cada um com a escala da semana.' },
  { t: 'Compartilha o link', d: 'Pelo WhatsApp, nas redes ou com o QR code no balcão.' },
  { t: 'Acompanha tudo', d: 'Agenda, estoque, vendas e resultados num só painel.' },
]

const audience = ['Barbearias', 'Clínicas de estética', 'Salões de beleza', 'Studios', 'Negócios de serviço']

const rules = [
  { icon: Lock, t: 'Sem horário duplicado', d: 'Dois clientes nunca pegam o mesmo profissional no mesmo horário.' },
  { icon: Calendar, t: 'Duração respeitada', d: 'Um serviço de 1h15 bloqueia o profissional das 9:00 às 10:15.' },
  { icon: Phone, t: 'Instala como app', d: 'Funciona no navegador e pode ser instalado no celular (PWA).' },
  { icon: Check, t: 'Testado de verdade', d: 'Mínimo de 80% de cobertura de testes na API e nas telas.' },
]

/* ---------- mini telas do painel ---------- */
function AgendaMock() {
  const items = [['09:00', 'Corte', 'Rafael', 'bg-lima'], ['10:30', 'Barba', 'Qualquer um', 'bg-folha'], ['11:00', 'Combo', 'Rafael', 'bg-folha-simbolo'], ['14:00', 'Corte', 'Bruno', 'bg-salvia-clara']]
  return (
    <div className="space-y-2">
      {items.map(([h, s, p, c], i) => (
        <div key={h} className="mgr-rise flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm" style={{ animationDelay: `${i * .08}s` }}>
          <span className={`h-8 w-1 rounded-full ${c}`} />
          <b className="font-display text-sm">{h}</b>
          <span className="text-xs text-ardosia">{s} · {p}</span>
        </div>
      ))}
    </div>
  )
}
function QrMock() {
  // padrão fixo que lembra um QR code
  const cells = '1111111010111111100000101001000001101110111010111011011101000101110110111011101011101100000100101000001111111010101111111000000000100000000110101111011010111'.split('')
  return (
    <div className="flex items-center gap-4">
      <div className="grid shrink-0 grid-cols-[repeat(13,8px)] gap-px rounded-xl bg-white p-2.5 shadow-sm">
        {cells.slice(0, 169).map((c, i) => <span key={i} className={`h-2 w-2 rounded-[1px] ${c === '1' ? 'bg-noite' : 'bg-transparent'}`} />)}
      </div>
      <div className="min-w-0 space-y-2">
        <p className="truncate rounded-lg bg-white px-2.5 py-1.5 font-mono text-[10px] text-ardosia shadow-sm">/b/barbearia-centro</p>
        <span className="flex items-center justify-center gap-1.5 rounded-full bg-floresta px-3 py-1.5 text-[10px] font-semibold text-white">Enviar pelo WhatsApp</span>
      </div>
    </div>
  )
}
function StockMock() {
  return (
    <div className="space-y-2">
      {[['Pomada modeladora', 18, 80], ['Óleo para barba', 4, 18], ['Shampoo', 11, 50]].map(([n, q, w], i) => (
        <div key={n as string} className="mgr-rise rounded-xl bg-white p-2.5 shadow-sm" style={{ animationDelay: `${i * .08}s` }}>
          <div className="flex justify-between text-xs"><span className="font-medium">{n}</span><b className={Number(q) < 5 ? 'text-floresta' : ''}>{q} un.</b></div>
          <div className="mt-1.5 h-1.5 rounded-full bg-borda"><div className="h-full rounded-full bg-folha-simbolo" style={{ width: `${w}%` }} /></div>
        </div>
      ))}
    </div>
  )
}
function ResultsMock() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {['Faturamento', 'Ticket médio'].map((t) => (
          <div key={t} className="rounded-xl bg-white p-2.5 shadow-sm"><p className="text-[10px] text-salvia">{t}</p><i className="mt-1.5 block h-3 w-3/4 rounded bg-noite" /></div>
        ))}
      </div>
      <div className="mt-2 flex h-20 items-end gap-1.5 rounded-xl bg-white p-2.5 shadow-sm">
        {[35, 50, 44, 62, 70, 88].map((h, i) => <span key={i} className="mgr-bar flex-1 rounded-t" style={{ height: `${h}%`, animationDelay: `${i * .08}s`, background: i === 5 ? '#B2E32A' : i % 2 ? '#87C53A' : '#4E9A3A' }} />)}
      </div>
    </div>
  )
}

const tabs: { id: string; label: string; title: string; text: string; points: string[]; mock: ReactNode }[] = [
  { id: 'agenda', label: 'Agenda', title: 'A agenda do dia, organizada', text: 'Veja quem vem, com quem e a receita prevista do dia. Crie agendamentos pelo painel e cancele com um toque: o horário volta a ficar livre na hora.', points: ['Agendamentos e cancelados do dia', 'Receita prevista', 'Profissionais na escala'], mock: <AgendaMock /> },
  { id: 'link', label: 'Link e QR code', title: 'Seu cliente agenda sozinho', text: 'Cada estabelecimento tem a sua página de agendamento. Compartilhe o link pelo WhatsApp ou imprima o QR code para o balcão.', points: ['Página própria do seu negócio', 'QR code pronto para imprimir', 'Envio direto pelo WhatsApp'], mock: <QrMock /> },
  { id: 'estoque', label: 'Estoque e vendas', title: 'Produtos sob controle', text: 'Cadastre os produtos que você vende, registre cada venda e reponha o estoque. O painel avisa quando algum item está acabando.', points: ['Vendas e faturamento do mês', 'Valor em estoque', 'Aviso de estoque baixo'], mock: <StockMock /> },
  { id: 'resultados', label: 'Resultados', title: 'Como o seu negócio está indo', text: 'Gráficos de serviços e produtos com faturamento total, ticket médio, clientes atendidos e cancelamentos, de 1 a 6 meses.', points: ['Faturamento e ticket médio', 'Atendimentos e cancelamentos', 'Período de 1 a 6 meses'], mock: <ResultsMock /> },
]

function FeatureTabs() {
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

function Steps({ title, tag, steps, dark = false }: { title: string; tag: string; steps: { t: string; d: string }[]; dark?: boolean }) {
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

export default function Products() {
  const ready = useSiteReady()
  useEffect(() => {
    const prev = document.title
    document.title = 'Produtos · Kliq'
    return () => { document.title = prev }
  }, [])

  return (
    <main>
      <style>{`.mgr-rise{animation:fade-up .7s cubic-bezier(.16,1,.3,1) both}.mgr-bar{transform-origin:bottom;animation:bar-grow 1s cubic-bezier(.16,1,.3,1) both}`}</style>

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

      {/* kliq manager: destaque */}
      <section className="container-k pb-12">
        <Reveal variant="scale" className="relative overflow-hidden rounded-5xl bg-noite p-8 text-white sm:p-14">
          <div className="absolute inset-0 bg-grid-dark" />
          <div className="absolute -right-24 -top-24 h-[480px] w-[480px] animate-blob rounded-full bg-floresta/60 blur-[120px]" />
          <div className="absolute -bottom-40 left-0 h-[380px] w-[380px] animate-blob rounded-full bg-lima/15 blur-[110px] [animation-delay:-6s]" />
          <Particles dark density={0.00005} />

          <div className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <span className="eyebrow border border-lima/40 bg-lima/10 text-lima">
                <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-lima" /><span className="relative h-2 w-2 rounded-full bg-lima" /></span>Em construção
              </span>
              <Reveal delay={0.1}><img src="/logos/kliq-manager-sem-fundo-para-fundos-escuros.svg" alt="kliq manager" className="mt-7 h-12 w-auto sm:h-16" /></Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-xl font-display text-[clamp(22px,2.4vw,28px)] font-semibold leading-snug tracking-[-.02em]">Agendamento online para negócios de serviço.</p>
                <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-salvia-clara">O cliente marca o horário sozinho, pelo link ou QR code do seu estabelecimento. Você acompanha a agenda, a equipe, o estoque e os resultados num só painel.</p>
              </Reveal>

              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, t, d: desc }, i) => (
                  <Reveal key={t} delay={0.25 + i * 0.08} variant="up">
                    <div className="glass-dark group flex h-full gap-3 rounded-2xl p-4 transition-all duration-500 hover:-translate-y-1 hover:border-lima/40">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lima/15 text-lima transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110"><Icon className="h-5 w-5" /></span>
                      <span><b className="block font-display text-[15px]">{t}</b><span className="text-sm text-salvia-clara">{desc}</span></span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.5} className="mt-9 flex flex-wrap items-center gap-4">
                <a href={MANAGER_URL} target="_blank" rel="noopener" className="btn btn-lima !py-3 !pl-6 !pr-2.5">
                  Ver a prévia<span className="arrow h-9 w-9 bg-noite text-lima"><ArrowUpRight className="h-4 w-4" /></span>
                </a>
                <span className="text-sm text-salvia-clara">Versão em construção: novidades toda semana.</span>
              </Reveal>
            </div>

            <div className="relative flex justify-center py-6">
              <div className="absolute top-1/2 h-80 w-80 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-dashed border-lima/20" />
              <div className="absolute top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 animate-spin-slower rounded-full border border-white/5" />
              <Reveal variant="up" delay={0.2}><PhoneMock className="animate-float" /></Reveal>
              <div className="glass-dark absolute left-0 top-20 hidden animate-float-x items-center gap-2 rounded-2xl px-4 py-3 text-sm sm:flex"><Check className="h-5 w-5 text-lima" /><span>Horário reservado<br /><span className="text-xs text-salvia-clara">comprovante em PDF</span></span></div>
              <div className="glass-dark absolute bottom-16 right-0 hidden animate-float items-center gap-2 rounded-2xl px-4 py-3 text-sm [animation-delay:-3s] sm:flex"><Users className="h-5 w-5 text-lima" /><span>"Qualquer um"<br /><span className="text-xs text-salvia-clara">sorteia quem está livre</span></span></div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* para quem é */}
      <section className="container-k py-10">
        <Reveal variant="blur" className="flex flex-wrap items-center justify-center gap-3">
          <span className="mr-2 text-sm font-semibold text-ardosia">Feito para</span>
          {audience.map((a, i) => (
            <span key={a} className="glass animate-float rounded-full px-4 py-2 font-display text-sm font-semibold" style={{ animationDelay: `${-i * 1.2}s` }}>{a}</span>
          ))}
        </Reveal>
      </section>

      {/* como funciona: dois lados */}
      <section className="container-k py-16 sm:py-24">
        <SectionHead center eyebrow="Como funciona" title="Dois lados," highlight="um só encaixe." text="De um lado, o seu cliente marca o horário em segundos. Do outro, você controla tudo pelo painel." />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal variant="left"><Steps tag="Para o seu cliente" title="Agendar leva menos de um minuto" steps={clientSteps} /></Reveal>
          <Reveal variant="right" delay={0.1}><Steps dark tag="Para você" title="O negócio inteiro num painel" steps={adminSteps} /></Reveal>
        </div>
      </section>

      {/* por dentro do painel */}
      <section className="container-k py-10 sm:py-16">
        <SectionHead center eyebrow="Por dentro do painel" title="Tudo o que o seu negócio" highlight="precisa no dia a dia." />
        <FeatureTabs />
      </section>

      {/* regras e qualidade */}
      <section className="container-k py-16 sm:py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map(({ icon: Icon, t, d: desc }, i) => (
            <Reveal key={t} delay={i * 0.08} variant="scale">
              <div onPointerMove={(e) => tiltMove(e, 6)} onPointerLeave={tiltLeave} className="tilt spot glass h-full rounded-3xl p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-noite text-lima"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-5 text-lg font-semibold">{t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ardosia">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3} className="mt-10 text-center">
          <a href={MANAGER_URL} target="_blank" rel="noopener" className="btn btn-primary !py-3 !pl-6 !pr-2.5">
            Ver a prévia do kliq manager<span className="arrow h-9 w-9 bg-lima text-noite"><ArrowUpRight className="h-4 w-4" /></span>
          </a>
        </Reveal>
      </section>

      {/* próxima peça */}
      <section className="container-k grid gap-5 pb-8 md:grid-cols-2">
        <Reveal variant="left">
          <div onPointerMove={(e) => tiltMove(e, 5)} onPointerLeave={tiltLeave}
            className="tilt spot flex h-full flex-col justify-between gap-8 rounded-4xl border-2 border-dashed border-salvia/40 bg-white/40 p-8 sm:p-10">
            <div className="flex flex-wrap items-end gap-4">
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
