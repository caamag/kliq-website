import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { SplitWords } from '../components/SplitWords'
import { KliqSymbol } from '../components/Brand'
import { Arrow, Check } from '../components/Icons'

export const MANAGER_URL = 'https://kliq-manager.vercel.app/'

/** Celular mostrando a página de agendamento do cliente (fluxo real do kliq manager). */
export function PhoneMock({ className = '' }: { className?: string }) {
  const slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00']
  return (
    <div className={`relative w-[260px] rounded-[44px] bg-noite p-2.5 text-left text-noite shadow-[0_50px_100px_-30px_rgba(3,28,4,.6)] ${className}`}>
      <div className="absolute left-1/2 top-4 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-noite" />
      <div className="relative h-[520px] overflow-hidden rounded-[36px] bg-gradient-to-b from-white to-nevoa px-4 pt-12">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-display text-sm font-bold"><KliqSymbol className="h-5 w-5" />kliq <span className="font-light text-salvia">manager</span></span>
          <span className="rounded-full bg-noite px-2 py-0.5 text-[9px] font-semibold text-lima">Em construção</span>
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[.14em] text-folha-simbolo">Agendamento online</p>
        <p className="font-display text-lg font-bold leading-tight">Barbearia Centro</p>

        <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-salvia">Serviço</p>
        <div className="mt-1.5 flex gap-1.5">
          {['Corte', 'Barba', 'Combo'].map((s, i) => (
            <span key={s} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${i === 2 ? 'bg-floresta text-white' : 'bg-white text-ardosia shadow-sm'}`}>{s}</span>
          ))}
        </div>

        <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-salvia">Data</p>
        <div className="mt-1.5 grid grid-cols-5 gap-1">
          {[['Seg', 15], ['Ter', 16], ['Qua', 17], ['Qui', 18], ['Sex', 19]].map(([d, n], i) => (
            <span key={d} className={`rounded-xl py-1.5 text-center text-[9px] ${i === 2 ? 'bg-noite text-white' : 'bg-white text-ardosia shadow-sm'}`}>{d}<b className="block font-display text-xs">{n}</b></span>
          ))}
        </div>

        <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-salvia">Horário</p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {slots.map((s, i) => (
            <span key={s} className={`rounded-lg py-1.5 text-center text-[10px] font-semibold ${i === 4 ? 'bg-lima text-noite' : i === 1 || i === 6 ? 'bg-white/50 text-salvia/50 line-through' : 'bg-white text-ardosia shadow-sm'}`}>{s}</span>
          ))}
        </div>

        <span className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-noite py-2.5 text-[11px] font-semibold text-lima"><Check className="h-3 w-3" />Confirmar horário</span>
        <p className="mt-2 text-center text-[9px] text-salvia">Pagamento no local · comprovante em PDF</p>
      </div>
    </div>
  )
}

export function ProductTeaser() {
  return (
    <section className="container-k py-12">
      <Reveal variant="scale" className="relative overflow-hidden rounded-5xl bg-gradient-to-br from-white via-white/70 to-lima/30 p-8 shadow-soft sm:p-14">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -right-20 -top-20 h-[420px] w-[420px] animate-blob rounded-full bg-folha/40 blur-[100px]" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="eyebrow border border-floresta/30 bg-white text-floresta">
              <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-lima" /><span className="relative h-2 w-2 rounded-full bg-folha-simbolo" /></span>Em construção
            </span>
            <Reveal delay={0.1}><img src="/logos/kliq-manager-sem-fundo-colorido.svg" alt="kliq manager" className="mt-6 h-12 w-auto sm:h-14" /></Reveal>
            <SplitWords as="h3" className="mt-6 text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.05] tracking-[-.035em]" parts={['A sua agenda', { text: 'sempre cheia.', className: 'text-gradient' }]} />
            <Reveal delay={0.25}><p className="mt-5 max-w-lg leading-relaxed text-ardosia">Nosso primeiro produto: agendamento online para barbearias, clínicas de estética e salões. O cliente marca sozinho pelo link ou QR code; você cuida da agenda, da equipe, do estoque e dos resultados num só lugar.</p></Reveal>
            <Reveal delay={0.35}><Link to="/produtos/kliq-manager" className="btn btn-primary mt-8 !py-3 !pl-6 !pr-2.5">Conhecer o kliq manager<span className="arrow h-9 w-9 bg-lima text-noite"><Arrow className="h-4 w-4" /></span></Link></Reveal>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute top-1/2 h-72 w-72 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-dashed border-folha-simbolo/30" />
            <Reveal variant="up" delay={0.2}><PhoneMock className="animate-float" /></Reveal>
            <div className="glass absolute left-0 top-16 hidden animate-float-x rounded-2xl px-4 py-3 text-sm sm:block"><b className="font-display">Horário reservado</b><br /><span className="text-xs text-ardosia">Qua, 17 · 11:00</span></div>
            <div className="glass absolute bottom-20 right-0 hidden animate-float rounded-2xl px-4 py-3 text-sm [animation-delay:-3s] sm:block"><b className="font-display text-floresta">QR code</b><br /><span className="text-xs text-ardosia">Link pronto para enviar</span></div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
