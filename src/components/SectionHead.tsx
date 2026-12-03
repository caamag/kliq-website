import { Reveal } from './Reveal'
import { SplitWords } from './SplitWords'

export function SectionHead({
  eyebrow, title, highlight, text, center = false, dark = false, className = '',
}: { eyebrow: string; title: string; highlight?: string; text?: string; center?: boolean; dark?: boolean; className?: string }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal variant="blur">
        <span className={`eyebrow ${dark ? 'border border-white/10 bg-white/5 text-lima' : 'glass text-floresta'}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-lima' : 'bg-folha-simbolo'}`} />{eyebrow}
        </span>
      </Reveal>
      <SplitWords
        className={`mt-5 text-[clamp(34px,5vw,60px)] font-bold leading-[1.02] tracking-[-.04em] ${dark ? 'text-white' : ''}`}
        parts={highlight ? [title, { text: highlight, className: dark ? 'text-gradient-lima' : 'text-gradient' }] : [title]}
      />
      {text && (
        <Reveal delay={0.25}>
          <p className={`mt-5 text-[17px] leading-relaxed ${center ? 'mx-auto' : ''} max-w-2xl ${dark ? 'text-salvia-clara' : 'text-ardosia'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}
