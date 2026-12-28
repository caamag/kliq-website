import { useEffect, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Particles } from '../components/Particles'
import { Reveal } from '../components/Reveal'
import { SplitWords } from '../components/SplitWords'
import { SectionHead } from '../components/SectionHead'
import { FeatureTabs, Steps, type FeatureTab } from '../components/ProductBlocks'
import { SenseLogo } from '../components/Brand'
import { ArrowUpRight, Chart, Check, Globe, Layers, Message, Phone, Shield, Users } from '../components/Icons'
import { CommentsMock, EditorMock, ReportMock, ScoreDemo, ShareMock, SurveyPhone } from '../sections/SenseMocks'
import { ContactCTA } from '../sections/ContactCTA'
import { useSiteReady } from '../hooks/useSiteReady'
import { tiltLeave, tiltMove } from '../hooks/usePointer'
import { waLink } from '../lib/links'

const d = (s: number) => ({ ['--d' as string]: `${s}s` }) as CSSProperties
const SENSE_WA = waLink('Olá, Kliq! Quero conhecer o kliq sense.')

/* ---------- dados (do projeto kliq-sense) ---------- */
const highlights = [
  { icon: Layers, t: 'Modelos de pesquisa', d: 'Crie, edite, ative ou pause cada formulário quando quiser.' },
  { icon: Phone, t: 'Link e QR code', d: 'O cliente responde pelo celular, sem baixar app nem criar conta.' },
  { icon: Chart, t: 'Relatórios', d: 'Nota, evolução e distribuição de até 12 meses.' },
  { icon: Message, t: 'Comentários', d: 'Leia o que promotores e detratores escreveram.' },
]

const companySteps = [
  { t: 'Cria o modelo', d: 'Escolhe NPS ou CSAT e monta até 10 perguntas, com prévia ao vivo.' },
  { t: 'Compartilha', d: 'Por WhatsApp, e-mail, link ou um cartaz com QR code para imprimir.' },
  { t: 'Acompanha as respostas', d: 'Cada resposta entra na hora nos relatórios, com o canal de origem.' },
  { t: 'Decide o que melhorar', d: 'Vê a nota de cada pergunta e exporta tudo em CSV.' },
]

const customerSteps = [
  { t: 'Abre o link ou o QR code', d: 'A pesquisa aparece com o nome e a logo da sua empresa.' },
  { t: 'Informa nome e e-mail', d: 'Assim você sabe quem respondeu e pode dar retorno.' },
  { t: 'Responde', d: 'Notas com estrelas, carinhas, corações ou números, sim ou não e texto aberto.' },
  { t: 'Recebe o seu agradecimento', d: 'Com a mensagem que você escreveu para aquela pesquisa.' },
]

const tabs: FeatureTab[] = [
  { id: 'modelos', label: 'Modelos', title: 'Um formulário para cada momento', text: 'Monte uma pesquisa para a loja, outra para o delivery, outra para o pós-venda. Cada modelo tem as próprias perguntas, a própria nota e pode ser pausado a qualquer hora.', points: ['Até 10 perguntas por modelo', 'Escala, sim ou não e texto aberto', 'Prévia ao vivo enquanto você edita'], mock: <EditorMock /> },
  { id: 'compartilhar', label: 'Compartilhar', title: 'A pesquisa chega até o cliente', text: 'Envie o link com uma mensagem pronta ou baixe um cartaz com QR code para o balcão, a mesa ou a vitrine.', points: ['Cartaz com a sua logo', 'Mensagem que você pode editar', 'Canal de origem registrado'], mock: <ShareMock /> },
  { id: 'relatorios', label: 'Relatórios', title: 'A sua nota, explicada', text: 'Veja a nota do período, compare com o anterior e descubra quem promove e quem critica a sua empresa.', points: ['Períodos de 7 dias a 12 meses', 'Resultado pergunta a pergunta', 'Exportação em CSV'], mock: <ReportMock /> },
  { id: 'comentarios', label: 'Comentários', title: 'O motivo por trás da nota', text: 'Leia os comentários do mais recente ao mais antigo e filtre por quem gostou ou por quem não gostou.', points: ['Filtro por promotores e detratores', 'Nome do cliente junto do comentário', 'Ordem do mais recente ao mais antigo'], mock: <CommentsMock /> },
]

const audience = ['Cafés e restaurantes', 'Lojas', 'Clínicas', 'Delivery', 'Prestadores de serviço']

const rules = [
  { icon: Globe, t: 'Três idiomas', d: 'O painel e a pesquisa funcionam em português, inglês e espanhol.' },
  { icon: Users, t: 'Dados separados', d: 'Cada empresa tem a própria conta e vê só as próprias respostas.' },
  { icon: Shield, t: 'Proteção contra abuso', d: 'O envio de respostas e o login têm limite de tentativas.' },
  { icon: Check, t: 'Testado de verdade', d: 'Mínimo de 80% de cobertura de testes na API e nas telas.' },
]

export default function KliqSense() {
  const ready = useSiteReady()
  useEffect(() => {
    const prev = document.title
    document.title = 'kliq sense · Kliq'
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
          <nav aria-label="Você está em" className="hero-anim mb-6 flex items-center justify-center gap-2 text-sm text-ardosia" style={d(.05)}>
            <Link to="/produtos" className="transition-colors hover:text-floresta">Produtos</Link>
            <span className="text-salvia">/</span>
            <span className="font-semibold text-noite">kliq sense</span>
          </nav>
          <span className="hero-anim eyebrow glass text-floresta" style={d(.1)}>
            <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-lima" /><span className="relative h-2 w-2 rounded-full bg-folha-simbolo" /></span>Em construção
          </span>
          <SplitWords as="h1" trigger={ready} start={0.2} className="mx-auto mt-7 max-w-4xl text-[clamp(44px,7vw,88px)] font-bold leading-[.98] tracking-[-.045em]"
            parts={['Opiniões que fazem', { text: 'sentido.', className: 'text-gradient' }]} />
          <p className="hero-anim mx-auto mt-7 max-w-2xl text-[18px] leading-relaxed text-ardosia" style={d(.6)}>
            O kliq sense é a plataforma de pesquisa de satisfação da Kliq. Crie formulários, envie aos seus clientes e veja num só lugar o que eles acham da sua empresa.
          </p>
        </div>
      </section>

      {/* o que é */}
      <section className="container-k pb-16">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <SectionHead eyebrow="O que é" title="Pergunte ao cliente." highlight="Melhore com a resposta." />
          <div className="space-y-5 text-[17px] leading-relaxed text-ardosia lg:pt-12">
            <Reveal delay={0.1}><p>Com o kliq sense, a sua empresa cria e gerencia os próprios formulários de pesquisa de satisfação. Você escolhe o tipo, NPS ou CSAT, escreve as perguntas e compartilha com o cliente final por link, WhatsApp, e-mail ou QR code.</p></Reveal>
            <Reveal delay={0.2}><p>As respostas caem direto no painel. Lá você acompanha a nota ao longo do tempo, vê o resultado de cada pergunta, lê os comentários e descobre por qual canal os clientes mais respondem.</p></Reveal>
            <Reveal delay={0.3}><p>O kliq sense ainda está em construção: estamos refinando as telas antes de abrir para as primeiras empresas.</p></Reveal>
          </div>
        </div>
      </section>

      {/* destaque */}
      <section className="container-k pb-12">
        <Reveal variant="scale" className="relative overflow-hidden rounded-5xl bg-noite p-8 text-white sm:p-14">
          <div className="absolute inset-0 bg-grid-dark" />
          <div className="absolute -right-24 -top-24 h-[480px] w-[480px] animate-blob rounded-full bg-floresta/60 blur-[120px]" />
          <div className="absolute -bottom-40 left-0 h-[380px] w-[380px] animate-blob rounded-full bg-lima/15 blur-[110px] [animation-delay:-6s]" />
          <Particles dark density={0.00005} />

          <div className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <Reveal delay={0.1}><SenseLogo tone="dark" className="h-12 w-auto sm:h-16" /></Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-xl font-display text-[clamp(22px,2.4vw,28px)] font-semibold leading-snug tracking-[-.02em]">Pesquisas de satisfação, do envio ao resultado.</p>
                <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-salvia-clara">O cliente responde pelo celular em poucos toques. Você recebe a nota, os comentários e a evolução num só painel.</p>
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

              <Reveal delay={0.5} className="mt-9">
                <a href={SENSE_WA} target="_blank" rel="noopener" className="btn btn-lima !py-3 !pl-6 !pr-2.5">
                  Falar sobre o kliq sense<span className="arrow h-9 w-9 bg-noite text-lima"><ArrowUpRight className="h-4 w-4" /></span>
                </a>
              </Reveal>
            </div>

            <div className="relative flex justify-center py-6">
              <div className="absolute top-1/2 h-80 w-80 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-dashed border-lima/20" />
              <Reveal variant="up" delay={0.2}><SurveyPhone className="animate-float" /></Reveal>
              <div className="absolute bottom-28 right-0 border border-white/15 bg-noite hidden animate-float items-center gap-2 rounded-2xl px-4 py-3 text-sm [animation-delay:-3s] sm:flex"><Check className="h-5 w-5 text-lima" /><span>Resposta enviada<br /><span className="text-xs text-salvia-clara">já está no relatório</span></span></div>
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

      {/* NPS e CSAT */}
      <section className="container-k py-16 sm:py-24">
        <SectionHead center eyebrow="NPS e CSAT" title="Dê uma nota" highlight="e veja o que ela significa." text="São os dois tipos de pesquisa do kliq sense. Toque numa nota para ver como o sistema classifica o cliente." />
        <ScoreDemo />
      </section>

      {/* como funciona: dois lados */}
      <section className="container-k pb-16 sm:pb-24">
        <SectionHead center eyebrow="Como funciona" title="Você pergunta," highlight="o cliente responde." />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal variant="left"><Steps dark tag="Para você" title="Da pergunta ao resultado" steps={companySteps} /></Reveal>
          <Reveal variant="right" delay={0.1}><Steps tag="Para o seu cliente" title="Responder é simples" steps={customerSteps} /></Reveal>
        </div>
      </section>

      {/* por dentro do painel */}
      <section className="container-k py-10 sm:py-16">
        <SectionHead center eyebrow="Por dentro do painel" title="Do formulário" highlight="ao relatório." />
        <FeatureTabs tabs={tabs} />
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
      </section>

      <ContactCTA heading="Vamos conversar" sub="Quer o kliq sense na sua empresa, ou algo sob medida?" />
    </main>
  )
}
