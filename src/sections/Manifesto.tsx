import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Reveal } from '../components/Reveal'
import { KliqSymbol } from '../components/Brand'
import { Check } from '../components/Icons'

const quote = 'Força de vontade para juntar tudo o que o seu negócio precisa.'
const why = ['Startup enxuta: você fala direto com quem constrói', 'IA para entregar mais rápido e com menos custo', 'Tecnologia moderna, sem legado para carregar', 'Parceria de longo prazo, não um projeto avulso']

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const [n, setN] = useState(0)
  const words = quote.split(' ')
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (innerHeight * 0.5)))
      setN(Math.round(p * words.length))
    }
    addEventListener('scroll', on, { passive: true }); on()
    return () => removeEventListener('scroll', on)
  }, [words.length])

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-k">
        <Reveal variant="blur" className="text-center">
          <span className="eyebrow glass text-floresta"><span className="h-1.5 w-1.5 rounded-full bg-folha-simbolo" />Somos uma startup</span>
        </Reveal>
        <p ref={ref} className="mx-auto mt-8 max-w-5xl text-center font-display text-[clamp(32px,5.6vw,72px)] font-bold leading-[1.05] tracking-[-.045em]">
          {words.map((w, i) => (
            <span key={i} className={`inline-block transition-all duration-500 ${i < n ? 'opacity-100 blur-0' : 'opacity-[.12] blur-[2px]'} ${i >= words.length - 3 && i < n ? 'text-gradient' : ''}`}>{w}&nbsp;</span>
          ))}
        </p>

        <div className="mt-20 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal><h3 className="text-[clamp(28px,3.4vw,40px)] font-bold leading-tight tracking-[-.03em]">Por que a <span className="text-gradient">Kliq</span>?</h3></Reveal>
            <Reveal delay={0.1}><p className="mt-4 max-w-lg leading-relaxed text-ardosia">Kliq é o som de duas peças se encaixando, e é isso que queremos entre a tecnologia e o seu negócio. Nascemos para quem faz acontecer: sem medo, com muita vontade, todos os dias.</p></Reveal>
            <ul className="mt-8 space-y-4">
              {why.map((w, i) => (
                <Reveal as="li" key={w} variant="left" delay={0.15 + i * 0.08} className="flex items-center gap-3 font-medium">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-noite text-lima"><Check className="h-3.5 w-3.5" /></span>{w}
                </Reveal>
              ))}
            </ul>
          </div>

          {/* símbolo gigante que se monta */}
          <Reveal variant="scale" className="relative mx-auto aspect-square w-full max-w-[460px]">
            <div className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-folha-simbolo/30" />
            <div className="absolute inset-[10%] rounded-full bg-gradient-to-br from-lima/30 via-white/40 to-folha/20 blur-xl" />
            <div className="glass absolute inset-[14%] grid place-items-center rounded-[3rem]">
              <KliqSymbol className="w-[62%] drop-shadow-[0_20px_30px_rgba(3,28,4,.2)]"
                pieceClass="assemble" pieceStyle={(i) => ({ ['--i' as string]: i } as CSSProperties)} coreClass="assemble-core" />
            </div>
            {[['Energia', 'Lima', 'left-0 top-[12%]'], ['Movimento', 'Folha', 'right-0 top-[22%]'], ['Crescimento', 'Floresta', 'bottom-[10%] right-[4%]'], ['Consistência', 'Ardósia', 'bottom-[16%] left-[-2%]']].map(([a, b, pos], i) => (
              <span key={a} className={`glass absolute ${pos} animate-float rounded-2xl px-3.5 py-2 text-xs`} style={{ animationDelay: `${-i * 1.5}s` }}>
                <b className="font-display">{b}</b> <span className="text-ardosia">· {a}</span>
              </span>
            ))}
          </Reveal>
        </div>
      </div>
      <style>{`
        .assemble{opacity:0}
        .is-in .assemble{animation:assemble 1s cubic-bezier(.34,1.56,.64,1) forwards;animation-delay:calc(.3s + var(--i) * .15s)}
        @keyframes assemble{0%{opacity:0;transform:translate(var(--sx,0),var(--sy,0)) scale(.6)}100%{opacity:1;transform:none}}
        .assemble:nth-of-type(1){--sx:-30px}.assemble:nth-of-type(2){--sy:-30px}.assemble:nth-of-type(3){--sx:30px}.assemble:nth-of-type(4){--sy:30px}
        .assemble-core{opacity:0;transform-box:fill-box;transform-origin:center}
        .is-in .assemble-core{animation:pop-in .7s cubic-bezier(.3,1.6,.5,1) 1.05s forwards}
      `}</style>
    </section>
  )
}
