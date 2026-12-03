import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { KliqSymbol } from '../components/Brand'
import { Check } from '../components/Icons'

const tabs = [
  {
    id: 'sistemas', label: 'Sistemas', title: 'Painel de gestão', kind: 'dash',
    text: 'Um só lugar para pedidos, estoque, clientes e indicadores, com permissões por equipe e relatórios automáticos.',
    bullets: ['Dashboards em tempo real', 'Controle de acesso por perfil', 'Relatórios gerados por IA'],
  },
  {
    id: 'apps', label: 'Aplicativos', title: 'App de agendamento', kind: 'app',
    text: 'Seu cliente agenda, paga e recebe lembretes pelo celular. Você acompanha tudo pelo painel.',
    bullets: ['iOS e Android', 'Pagamento no app', 'Notificações push'],
  },
  {
    id: 'sites', label: 'Sites', title: 'Site que converte', kind: 'site',
    text: 'Página rápida, bonita e otimizada para o Google, com formulários ligados ao seu WhatsApp e CRM.',
    bullets: ['Nota máxima de performance', 'SEO técnico', 'Integração com WhatsApp'],
  },
  {
    id: 'ia', label: 'IA', title: 'Atendente inteligente', kind: 'chat',
    text: 'Um agente treinado com as informações do seu negócio que responde clientes 24h e passa para a equipe quando precisa.',
    bullets: ['Treinado com seus dados', 'Atende no WhatsApp', 'Transfere para humano'],
  },
] as const

function Mock({ kind }: { kind: (typeof tabs)[number]['kind'] }) {
  if (kind === 'dash') return (
    <div className="grid h-full grid-cols-[64px_1fr] gap-4 p-5">
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-noite py-4"><KliqSymbol tone="dark" className="h-7 w-7" />{[0, 1, 2, 3, 4].map((i) => <i key={i} className={`h-2 w-7 rounded ${i === 1 ? 'bg-lima' : 'bg-white/15'}`} />)}</div>
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">{['Pedidos', 'Receita', 'Clientes'].map((t, i) => (
          <div key={t} className="rise rounded-2xl bg-white p-3.5 shadow-sm" style={{ animationDelay: `${i * .08}s` }}><p className="text-[11px] text-salvia">{t}</p><p className="mt-1 font-display text-lg font-bold">{['1.284', 'R$ 86k', '642'][i]}</p><i className="mt-2 block h-1.5 rounded bg-folha" style={{ width: `${60 + i * 12}%` }} /></div>
        ))}</div>
        <div className="flex h-40 items-end gap-2 rounded-2xl bg-white p-4 shadow-sm">{[30, 48, 40, 62, 55, 74, 66, 88, 80, 96].map((h, i) => <span key={i} className="bar flex-1 rounded-t-md" style={{ height: `${h}%`, animationDelay: `${i * .05}s`, background: i === 9 ? '#B2E32A' : i % 2 ? '#87C53A' : '#4E9A3A' }} />)}</div>
        <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm">{[85, 70, 92].map((w, i) => <div key={i} className="rise flex items-center gap-3" style={{ animationDelay: `${.3 + i * .08}s` }}><i className="h-6 w-6 rounded-full bg-salvia-clara/40" /><i className="h-2 rounded bg-borda" style={{ width: `${w}%` }} /></div>)}</div>
      </div>
    </div>
  )
  if (kind === 'app') return (
    <div className="flex h-full items-center justify-center gap-6 p-5">
      {[0, 1].map((p) => (
        <div key={p} className={`rise w-44 rounded-[28px] bg-noite p-2 shadow-soft ${p ? 'translate-y-6 rotate-3' : '-rotate-3'}`} style={{ animationDelay: `${p * .12}s` }}>
          <div className="h-[330px] rounded-[22px] bg-gradient-to-b from-white to-nevoa p-3">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-noite/15" />
            <p className="font-display text-sm font-bold">{p ? 'Confirmado!' : 'Escolha o horário'}</p>
            {p ? (
              <div className="mt-6 grid place-items-center"><span className="grid h-20 w-20 place-items-center rounded-full bg-lima"><Check className="h-9 w-9 text-noite" /></span><i className="mt-4 h-2 w-24 rounded bg-borda" /><i className="mt-2 h-2 w-16 rounded bg-borda" /></div>
            ) : (
              <div className="mt-3 grid grid-cols-3 gap-1.5">{Array.from({ length: 12 }).map((_, i) => <span key={i} className={`rounded-lg py-2 text-center text-[10px] font-semibold ${i === 4 ? 'bg-floresta text-white' : 'bg-white text-ardosia'}`}>{9 + Math.floor(i / 2)}:{i % 2 ? '30' : '00'}</span>)}</div>
            )}
            <span className="mt-4 block rounded-full bg-noite py-2.5 text-center text-[11px] font-semibold text-lima">{p ? 'Adicionar à agenda' : 'Continuar'}</span>
          </div>
        </div>
      ))}
    </div>
  )
  if (kind === 'site') return (
    <div className="h-full p-5">
      <div className="h-full overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-borda px-5 py-3"><i className="h-3 w-14 rounded bg-noite" /><div className="flex gap-3">{[0, 1, 2].map((i) => <i key={i} className="h-2 w-10 rounded bg-borda" />)}</div><i className="h-6 w-20 rounded-full bg-floresta" /></div>
        <div className="grid grid-cols-2 items-center gap-6 p-8">
          <div className="space-y-3"><i className="rise block h-6 w-[90%] rounded bg-noite" /><i className="rise block h-6 w-[70%] rounded bg-folha-simbolo" style={{ animationDelay: '.08s' }} /><i className="rise block h-2.5 w-full rounded bg-borda" style={{ animationDelay: '.16s' }} /><i className="rise block h-2.5 w-[80%] rounded bg-borda" style={{ animationDelay: '.2s' }} /><i className="rise mt-4 block h-9 w-32 rounded-full bg-lima" style={{ animationDelay: '.28s' }} /></div>
          <div className="rise relative aspect-square rounded-3xl bg-gradient-to-br from-lima/50 to-folha/30" style={{ animationDelay: '.2s' }}><KliqSymbol className="absolute inset-[22%] animate-float" /></div>
        </div>
      </div>
    </div>
  )
  return (
    <div className="flex h-full flex-col justify-end gap-3 p-6">
      {[
        ['me', 'Oi! Vocês abrem no sábado?'],
        ['bot', 'Olá! Abrimos sábado das 9h às 14h. Quer que eu reserve um horário para você?'],
        ['me', 'Quero, às 10h'],
        ['bot', 'Prontinho ✓ Reservado para sábado às 10h. Te mando um lembrete um dia antes.'],
      ].map(([who, t], i) => (
        <div key={i} className={`rise max-w-[78%] rounded-2xl px-4 py-3 text-sm shadow-sm ${who === 'me' ? 'self-end rounded-br-sm bg-floresta text-white' : 'rounded-bl-sm bg-white'}`} style={{ animationDelay: `${i * .25}s` }}>
          {who === 'bot' && <span className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-folha-simbolo"><KliqSymbol className="h-3.5 w-3.5" />Assistente</span>}{t}
        </div>
      ))}
    </div>
  )
}

export function Showcase() {
  const [active, setActive] = useState(0)
  const tab = tabs[active]
  return (
    <section className="relative py-24 sm:py-32">
      <style>{`.rise{animation:fade-up .7s cubic-bezier(.16,1,.3,1) both}.bar{transform-origin:bottom;animation:bar-grow 1s cubic-bezier(.16,1,.3,1) both}@keyframes bar-grow{from{transform:scaleY(.05)}to{transform:none}}`}</style>
      <div className="container-k">
        <SectionHead center eyebrow="O que podemos construir" title="Ideias que viram" highlight="software de verdade."
          text="Alguns exemplos do tipo de solução que desenvolvemos. Clique e explore." />

        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <div role="tablist" className="glass relative grid grid-cols-4 rounded-full p-1.5">
            <span className="absolute bottom-1.5 top-1.5 rounded-full bg-noite shadow-soft transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ left: `calc(6px + ${active} * (100% - 12px) / 4)`, width: 'calc((100% - 12px) / 4)' }} />
            {tabs.map((t, i) => (
              <button key={t.id} role="tab" aria-selected={active === i} onClick={() => setActive(i)}
                className={`relative z-10 w-24 rounded-full py-2.5 text-sm font-semibold transition-colors duration-300 sm:w-32 ${active === i ? 'text-lima' : 'text-ardosia hover:text-noite'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal variant="scale" delay={0.1} className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="glass relative h-[460px] overflow-hidden rounded-4xl bg-gradient-to-br from-white/70 to-lima/10">
            <div className="absolute inset-0 bg-dots opacity-30" />
            <div key={tab.id} className="relative h-full"><Mock kind={tab.kind} /></div>
          </div>
          <div key={tab.id + 't'} className="glass flex flex-col rounded-4xl p-8">
            <span className="rise text-xs font-semibold uppercase tracking-[.18em] text-folha-simbolo">Exemplo · {tab.label}</span>
            <h3 className="rise mt-3 text-3xl font-bold tracking-[-.03em]" style={{ animationDelay: '.06s' }}>{tab.title}</h3>
            <p className="rise mt-4 leading-relaxed text-ardosia" style={{ animationDelay: '.12s' }}>{tab.text}</p>
            <ul className="mt-6 space-y-3">
              {tab.bullets.map((b, i) => (
                <li key={b} className="rise flex items-center gap-3 font-medium" style={{ animationDelay: `${.18 + i * .07}s` }}>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-lima text-noite"><Check className="h-3.5 w-3.5" /></span>{b}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-1.5 pt-8">{tabs.map((_, i) => <button key={i} aria-label={`Ver ${tabs[i].label}`} onClick={() => setActive(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-10 bg-floresta' : 'w-4 bg-borda'}`} />)}</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
