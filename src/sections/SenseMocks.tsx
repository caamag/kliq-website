import { useState } from 'react'
import { KliqSymbol } from '../components/Brand'
import { Reveal } from '../components/Reveal'
import { Send } from '../components/Icons'

/* Miniaturas ilustrativas das telas do kliq sense, com a empresa fictícia "Café Aurora". */

/** Celular mostrando a pesquisa pública que o cliente final responde. */
export function SurveyPhone({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative w-[260px] rounded-[44px] bg-noite p-2.5 text-left text-noite shadow-[0_50px_100px_-30px_rgba(3,28,4,.6)] ${className}`}>
      <div className="absolute left-1/2 top-4 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-noite" />
      <div className="relative h-[520px] overflow-hidden rounded-[36px] bg-gradient-to-b from-white to-nevoa px-4 pt-11">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-floresta font-display text-sm font-bold text-white">C</span>
          <span className="font-display text-sm font-bold leading-tight">Café Aurora</span>
        </div>
        <div className="mt-3 h-1 rounded-full bg-borda"><div className="h-full w-2/3 rounded-full bg-folha" /></div>

        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[.12em] text-folha-simbolo">Pesquisa de satisfação</p>
        <p className="font-display text-lg font-bold leading-tight">Experiência na loja</p>

        <div className="mt-2 rounded-2xl bg-white p-2.5 shadow-sm">
          <p className="text-[11px] font-semibold leading-snug">De 0 a 10, quanto você recomendaria o Café Aurora a um amigo?</p>
          <div className="mt-2.5 grid grid-cols-6 gap-1">
            {Array.from({ length: 11 }, (_, n) => (
              <span key={n} className={`rounded-lg py-1.5 text-center text-[10px] font-semibold ${n === 9 ? 'bg-lima' : 'bg-nevoa text-ardosia'}`}>{n}</span>
            ))}
          </div>
        </div>

        <div className="mt-2 rounded-2xl bg-white p-2.5 shadow-sm">
          <p className="text-[11px] font-semibold">Você voltaria a nos visitar?</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-center text-[10px] font-semibold">
            <span className="rounded-lg bg-noite py-1.5 text-lima">Sim</span><span className="rounded-lg bg-nevoa py-1.5 text-ardosia">Não</span>
          </div>
        </div>

        <div className="mt-2 rounded-2xl bg-white p-2.5 shadow-sm">
          <p className="text-[11px] font-semibold">O que podemos melhorar?</p>
          <p className="mt-1.5 rounded-lg bg-nevoa px-2 py-2 text-[10px] text-ardosia">Equipe muito atenciosa.</p>
        </div>

        <span className="mt-2.5 flex items-center justify-center gap-1.5 rounded-full bg-noite py-2.5 text-[11px] font-semibold text-lima">Enviar respostas<Send className="h-3 w-3" /></span>
      </div>
    </div>
  )
}

export function EditorMock() {
  const qs = [['Escala', 'Quão satisfeito você ficou com o atendimento?'], ['Escala', 'Como você avalia o tempo de entrega?'], ['Sim ou não', 'O pedido chegou completo?'], ['Texto aberto', 'Quer deixar um comentário?']]
  return (
    <div className="space-y-2">
      {qs.map(([type, text], i) => (
        <div key={text} className="mgr-rise flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm" style={{ animationDelay: `${i * .08}s` }}>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-noite font-display text-xs font-bold text-lima">{i + 1}</span>
          <span className="min-w-0"><span className="block text-sm font-medium leading-snug">{text}</span><span className="text-xs text-ardosia">{type}</span></span>
        </div>
      ))}
    </div>
  )
}

export function ShareMock() {
  return (
    <div className="space-y-2">
      <div className="mgr-rise flex items-center gap-3 rounded-xl bg-noite p-4 text-white shadow-sm">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-white"><KliqSymbol className="h-11 w-11" /></span>
        <span><b className="block font-display">Cartaz para imprimir</b><span className="text-sm text-salvia-clara">Com o seu nome, a sua logo e o QR code</span></span>
      </div>
      {[['WhatsApp', 'Mensagem pronta com o link'], ['E-mail', 'Abre no seu app de e-mail'], ['Outros canais', 'Copie e cole onde quiser']].map(([t, d], i) => (
        <div key={t} className="mgr-rise flex items-center justify-between rounded-xl bg-white p-3 shadow-sm" style={{ animationDelay: `${(i + 1) * .08}s` }}>
          <span><b className="block text-sm">{t}</b><span className="text-xs text-ardosia">{d}</span></span>
          <Send className="h-4 w-4 text-folha-simbolo" />
        </div>
      ))}
    </div>
  )
}

export function ReportMock() {
  const seg = [['Promotores', 62, 'bg-lima'], ['Neutros', 24, 'bg-salvia-clara'], ['Detratores', 14, 'bg-ardosia']] as const
  return (
    <div>
      <div className="mgr-rise rounded-xl bg-noite p-4 text-white shadow-sm">
        <div className="flex items-end justify-between"><span className="text-sm text-salvia-clara">NPS do período</span><b className="font-display text-4xl leading-none text-lima">+48</b></div>
        <div className="mt-4 flex h-2.5 gap-1">{seg.map(([t, n, c]) => <span key={t} className={`rounded-full ${c}`} style={{ width: `${n}%` }} />)}</div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-salvia-clara">{seg.map(([t, n, c]) => <span key={t} className="flex items-center gap-1.5"><i className={`h-2 w-2 rounded-full ${c}`} />{t} {n}%</span>)}</div>
      </div>
      <div className="mt-2 rounded-xl bg-white p-3 shadow-sm">
        <p className="text-xs text-ardosia">Evolução da nota</p>
        <div className="mt-2 flex h-20 items-end gap-1.5">
          {[38, 46, 42, 58, 64, 72, 86].map((h, i) => <span key={i} className={`mgr-bar flex-1 rounded-t ${i === 6 ? 'bg-lima' : i % 2 ? 'bg-folha' : 'bg-folha-simbolo'}`} style={{ height: `${h}%`, animationDelay: `${i * .06}s` }} />)}
        </div>
      </div>
      <p className="mt-2 text-xs text-ardosia">Dados de exemplo.</p>
    </div>
  )
}

export function CommentsMock() {
  const list = [['Atendimento excelente, super rápido!', 'Promotor', '10', 'bg-lima'], ['Foi ok, mas demorou um pouco.', 'Neutro', '7', 'bg-borda'], ['Esperei muito para ser atendido.', 'Detrator', '4', 'bg-ardosia text-white']]
  return (
    <div className="space-y-2">
      {list.map(([t, c, n, color], i) => (
        <div key={t} className="mgr-rise rounded-xl bg-white p-3.5 shadow-sm" style={{ animationDelay: `${i * .08}s` }}>
          <p className="text-sm font-medium">“{t}”</p>
          <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${color}`}>{c} · {n}</span>
        </div>
      ))}
    </div>
  )
}

const kinds = {
  nps: {
    name: 'NPS', long: 'Net Promoter Score', measures: 'Mede a lealdade: o quanto o cliente recomendaria a sua empresa.',
    when: 'Use de tempos em tempos, para medir a relação com a marca.', question: 'De 0 a 10, quanto você recomendaria a nossa empresa a um amigo?',
    min: 0, max: 10, start: 9, formula: '% de promotores (9 e 10) − % de detratores (0 a 6)',
    classify: (n: number) => (n >= 9 ? ['Promotor', 'Recomenda a sua empresa e soma pontos na nota.'] : n >= 7 ? ['Neutro', 'Está satisfeito, mas não conta a favor nem contra.'] : ['Detrator', 'Teve uma experiência ruim e tira pontos da nota.']),
  },
  csat: {
    name: 'CSAT', long: 'Customer Satisfaction Score', measures: 'Mede a satisfação com um atendimento, uma compra ou uma entrega.',
    when: 'Use logo depois do contato, com a experiência ainda fresca.', question: 'De 1 a 5, quão satisfeito você ficou com o atendimento?',
    min: 1, max: 5, start: 5, formula: '% de clientes satisfeitos (notas 4 e 5)',
    classify: (n: number) => (n >= 4 ? ['Satisfeito', 'Entra na conta e aumenta a sua nota.'] : n === 3 ? ['Neutro', 'Não conta como satisfeito.'] : ['Insatisfeito', 'Vale ler o comentário e procurar o cliente.']),
  },
}
type Kind = keyof typeof kinds

/** Demonstração: a pessoa dá uma nota e vê como o kliq sense a classifica. */
export function ScoreDemo() {
  const [kind, setKind] = useState<Kind>('nps')
  const [score, setScore] = useState(kinds.nps.start)
  const k = kinds[kind]
  const [label, desc] = k.classify(score)
  const pick = (next: Kind) => { setKind(next); setScore(kinds[next].start) }
  const scale = Array.from({ length: k.max - k.min + 1 }, (_, i) => k.min + i)

  return (
    <Reveal variant="scale" className="glass mt-12 grid overflow-hidden rounded-4xl lg:grid-cols-[.9fr_1.1fr]">
      <div className="p-6 sm:p-10">
        <div className="inline-flex gap-1 rounded-full bg-white/70 p-1.5" role="group" aria-label="Tipo de pesquisa">
          {(Object.keys(kinds) as Kind[]).map((id) => (
            <button key={id} onClick={() => pick(id)} aria-pressed={kind === id}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-300 ${kind === id ? 'bg-noite text-lima' : 'text-ardosia hover:text-noite'}`}>{kinds[id].name}</button>
          ))}
        </div>
        <div key={kind} className="mgr-rise">
          <h3 className="mt-7 text-2xl font-bold tracking-[-.03em]">{k.long}</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ardosia">{k.measures}</p>
          <p className="mt-3 text-[17px] leading-relaxed text-ardosia">{k.when}</p>
          <p className="mt-6 text-sm text-ardosia">Como a nota é calculada</p>
          <p className="mt-1 font-display font-semibold">{k.formula}</p>
        </div>
      </div>

      <div className="flex flex-col justify-center bg-noite p-6 text-white sm:p-10">
        <p id="demo-q" className="font-display text-xl font-semibold leading-snug">{k.question}</p>
        <div className={`mt-6 grid gap-2 ${kind === 'nps' ? 'grid-cols-6 sm:grid-cols-11' : 'grid-cols-5'}`} role="group" aria-labelledby="demo-q">
          {scale.map((n) => (
            <button key={n} onClick={() => setScore(n)} aria-pressed={score === n}
              className={`h-12 rounded-xl font-display font-semibold transition-colors duration-200 ${score === n ? 'bg-lima text-noite' : 'bg-white/10 text-white hover:bg-white/20'}`}>{n}</button>
          ))}
        </div>
        <div aria-live="polite" className="mt-8 flex min-h-[76px] items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lima font-display text-lg font-bold text-noite">{score}</span>
          <span><b className="block font-display text-2xl leading-tight text-lima">{label}</b><span className="mt-1 block text-salvia-clara">{desc}</span></span>
        </div>
      </div>
    </Reveal>
  )
}
