import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { SplitWords } from '../components/SplitWords'
import { KliqSymbol } from '../components/Brand'
import { Arrow, Bell, Calendar, Chart, Users, Wallet } from '../components/Icons'

export function PhoneMock({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-[260px] rounded-[44px] bg-noite p-2.5 shadow-[0_50px_100px_-30px_rgba(3,28,4,.6)] ${className}`}>
      <div className="absolute left-1/2 top-4 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-noite" />
      <div className="relative h-[520px] overflow-hidden rounded-[36px] bg-gradient-to-b from-white to-nevoa px-4 pt-12">
        <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 font-display text-sm font-bold"><KliqSymbol className="h-5 w-5" />kliq <span className="font-light text-salvia">manager</span></span><Bell className="h-4 w-4 text-ardosia" /></div>
        <p className="mt-5 text-xs text-salvia">Bom dia,</p>
        <p className="font-display text-xl font-bold">Seu negócio hoje</p>
        <div className="mt-4 rounded-2xl bg-noite p-4 text-white">
          <p className="text-[11px] text-salvia-clara">Vendas da semana</p>
          <div className="mt-3 flex h-16 items-end gap-1.5">{[40, 55, 45, 70, 62, 85, 96].map((h, i) => <span key={i} className="flex-1 animate-[bar-grow_1.2s_cubic-bezier(.16,1,.3,1)_both] rounded-t origin-bottom" style={{ height: `${h}%`, animationDelay: `${i * .08}s`, background: i === 6 ? '#B2E32A' : '#4E9A3A' }} />)}</div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {[[Users, 'Clientes'], [Calendar, 'Agenda'], [Wallet, 'Financeiro'], [Chart, 'Relatórios']].map(([Icon, t], i) => {
            const I = Icon as typeof Users
            return <div key={i} className="rounded-2xl bg-white p-3 shadow-sm"><span className="grid h-8 w-8 place-items-center rounded-xl bg-lima/30 text-floresta"><I className="h-4 w-4" /></span><p className="mt-2 text-xs font-semibold">{t as string}</p></div>
          })}
        </div>
        <div className="absolute inset-0 grid place-items-center bg-white/30 backdrop-blur-[2px]">
          <span className="rounded-full bg-noite px-4 py-2 font-display text-sm font-semibold text-lima shadow-glow">Em construção</span>
        </div>
      </div>
    </div>
  )
}

export function ProductTeaser() {
  return (
    <section className="container-k py-12">
      <Reveal variant="rotate" className="relative overflow-hidden rounded-5xl bg-gradient-to-br from-white via-white/70 to-lima/30 p-8 shadow-soft sm:p-14">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -right-20 -top-20 h-[420px] w-[420px] animate-blob rounded-full bg-folha/40 blur-[100px]" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="eyebrow border border-floresta/30 bg-white text-floresta">
              <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-lima" /><span className="relative h-2 w-2 rounded-full bg-folha-simbolo" /></span>Em breve
            </span>
            <Reveal delay={0.1}><img src="/logos/kliq-manager-sem-fundo-colorido.svg" alt="kliq manager" className="mt-6 h-12 w-auto sm:h-14" /></Reveal>
            <SplitWords as="h3" className="mt-6 text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.05] tracking-[-.035em]" parts={['O seu negócio', { text: 'na palma da mão.', className: 'text-gradient' }]} />
            <Reveal delay={0.25}><p className="mt-5 max-w-lg leading-relaxed text-ardosia">Nosso primeiro produto está a caminho: clientes, vendas, agenda e financeiro num só lugar, com IA para cuidar do trabalho repetitivo.</p></Reveal>
            <Reveal delay={0.35}><Link to="/produtos" className="btn btn-primary mt-8 !py-3 !pl-6 !pr-2.5">Conhecer produtos<span className="arrow h-9 w-9 bg-lima text-noite"><Arrow className="h-4 w-4" /></span></Link></Reveal>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute top-1/2 h-72 w-72 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-dashed border-folha-simbolo/30" />
            <Reveal variant="up" delay={0.2}><PhoneMock className="animate-float" /></Reveal>
            <div className="glass absolute left-0 top-16 hidden animate-float-x rounded-2xl px-4 py-3 text-sm sm:block"><b className="font-display">Agenda</b><br /><span className="text-xs text-ardosia">3 horários hoje</span></div>
            <div className="glass absolute bottom-20 right-0 hidden animate-float rounded-2xl px-4 py-3 text-sm [animation-delay:-3s] sm:block"><b className="font-display text-floresta">✦ IA</b><br /><span className="text-xs text-ardosia">Relatório pronto</span></div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
