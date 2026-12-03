import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { Particles } from '../components/Particles'
import { SplitWords } from '../components/SplitWords'
import { KliqSymbol } from '../components/Brand'
import { Arrow, Check, Shield, Sparkles, Zap } from '../components/Icons'
import { useSiteReady } from '../hooks/useSiteReady'
import { CTA_LABEL, waLink } from '../lib/links'

const d = (s: number) => ({ ['--d' as string]: `${s}s` }) as CSSProperties

/** Peça 3D (pílula) usada como objeto flutuante. */
function Pill({ color, className = '', style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <div
        className="h-full w-full rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,.7), transparent 35%), ${color}`,
          boxShadow: `inset -6px -10px 18px rgba(3,28,4,.25), 0 24px 40px -14px ${color}`,
        }}
      />
    </div>
  )
}

export function Hero() {
  const ready = useSiteReady()
  const stage = useRef<HTMLDivElement>(null)

  const parallax = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !stage.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    stage.current.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
      const k = Number(el.dataset.depth)
      el.style.translate = `${x * k}px ${y * k}px`
    })
  }

  return (
    <section onPointerMove={parallax} className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:min-h-[100svh] lg:pb-10 lg:pt-40">
      {/* fundo */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade" />
        <div className="absolute -left-32 top-10 h-[480px] w-[480px] animate-blob rounded-full bg-lima/30 blur-[110px]" />
        <div className="absolute right-[-10%] top-[-10%] h-[620px] w-[620px] animate-blob rounded-full bg-folha/30 blur-[120px] [animation-delay:-6s]" />
        <div className="absolute bottom-[-20%] left-[35%] h-[420px] w-[420px] animate-blob rounded-full bg-salvia-clara/30 blur-[110px] [animation-delay:-12s]" />
        <Particles />
      </div>

      <div className="container-k grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-6">
        {/* texto */}
        <div>
          <span className="hero-anim eyebrow glass text-floresta" style={d(.15)}>
            <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-folha" /><span className="relative h-2 w-2 rounded-full bg-folha-simbolo" /></span>
            Startup de software · movida a IA
          </span>

          <SplitWords
            as="h1"
            trigger={ready}
            start={0.25}
            step={0.07}
            className="mt-7 text-[clamp(44px,7.2vw,92px)] font-bold leading-[.98] tracking-[-.045em]"
            parts={['Software sob medida, na', { text: 'velocidade da IA.', className: 'text-gradient' }]}
          />

          <p className="hero-anim mt-7 max-w-xl text-[clamp(17px,1.5vw,19px)] leading-relaxed text-ardosia" style={d(.75)}>
            Sistemas, sites e aplicativos móveis feitos para o seu negócio. A inteligência artificial acelera cada etapa; nosso time garante a qualidade, a segurança e a entrega no prazo.
          </p>

          <div className="hero-anim mt-9 flex flex-wrap gap-3" style={d(.9)}>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-primary !py-3 !pl-6 !pr-2.5 text-base">
              {CTA_LABEL}
              <span className="arrow h-9 w-9 bg-lima text-noite"><Arrow className="h-4 w-4" /></span>
            </a>
            <a href="#servicos" className="btn btn-ghost text-base">Ver o que fazemos</a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ardosia">
            {['Entregas semanais', 'Código revisado por IA e por gente', 'Segurança desde o dia 1'].map((t, i) => (
              <li key={t} className="hero-anim flex items-center gap-2" style={d(1.05 + i * .1)}>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-folha/20 text-floresta"><Check className="h-3 w-3" /></span>{t}
              </li>
            ))}
          </ul>
        </div>

        {/* visual */}
        <div ref={stage} className="relative mx-auto aspect-square w-full max-w-[560px]">
          {/* anel orbital */}
          <div className="hero-pop absolute inset-[6%] rounded-full border border-dashed border-folha-simbolo/30" style={d(.5)}>
            <div className="absolute inset-0 animate-spin-slow">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-lima shadow-glow" />
              <span className="absolute -bottom-1.5 left-1/3 h-2.5 w-2.5 rounded-full bg-folha-simbolo" />
            </div>
          </div>
          <div className="hero-pop absolute inset-[18%] rounded-full bg-gradient-to-br from-white via-white/60 to-lima/30 shadow-soft" style={d(.4)} />

          {/* janela principal */}
          <div data-depth="-18" className="absolute left-[8%] top-[18%] w-[78%] transition-[translate] duration-300 ease-out">
            <div className="hero-pop" style={d(.6)}><div className="animate-float-slow">
              <div className="glass overflow-hidden rounded-3xl [transform:perspective(1200px)_rotateY(-14deg)_rotateX(8deg)]">
                <div className="flex items-center gap-1.5 border-b border-white/70 px-4 py-3">
                  <i className="h-2.5 w-2.5 rounded-full bg-lima" /><i className="h-2.5 w-2.5 rounded-full bg-folha" /><i className="h-2.5 w-2.5 rounded-full bg-folha-simbolo" />
                  <span className="ml-3 h-5 flex-1 rounded-full bg-white/70 px-3 text-[10px] leading-5 text-salvia">app.seunegocio.com.br</span>
                </div>
                <div className="grid grid-cols-[52px_1fr] gap-3 p-4">
                  <div className="flex flex-col items-center gap-3 rounded-2xl bg-noite py-3">
                    <KliqSymbol tone="dark" className="h-6 w-6" />
                    {[0, 1, 2, 3].map((i) => <span key={i} className={`h-2 w-6 rounded-full ${i === 0 ? 'bg-lima' : 'bg-white/15'}`} />)}
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2">
                      {['#B2E32A', '#87C53A', '#4E9A3A'].map((c, i) => (
                        <div key={c} className="rounded-xl bg-white/80 p-2.5">
                          <span className="block h-1.5 w-8 rounded bg-salvia-clara/50" />
                          <span className="mt-2 block h-3 rounded" style={{ background: c, width: `${70 - i * 12}%` }} />
                        </div>
                      ))}
                    </div>
                    <div className="flex h-28 items-end gap-1.5 rounded-xl bg-white/80 p-3">
                      {[38, 55, 42, 70, 52, 84, 66, 96, 78].map((h, i) => (
                        <span key={i} className={`flex-1 origin-bottom rounded-t-md ${ready ? 'animate-[bar-grow_1s_cubic-bezier(.16,1,.3,1)_both]' : 'scale-y-0'}`}
                          style={{ height: `${h}%`, background: i === 7 ? '#B2E32A' : i % 2 ? '#87C53A' : '#4E9A3A', animationDelay: `${.9 + i * .07}s` }} />
                      ))}
                    </div>
                    <div className="space-y-1.5 rounded-xl bg-white/80 p-3 font-mono text-[10px] text-ardosia">
                      <p><span className="text-folha-simbolo">const</span> entrega = <span className="text-floresta">await</span> kliq.ship()</p>
                      <p className="text-salvia">// testes ✓ segurança ✓ deploy ✓<span className="ml-0.5 inline-block h-2.5 w-1.5 animate-blink bg-folha align-middle" /></p>
                    </div>
                  </div>
                </div>
              </div>
            </div></div>
          </div>

          {/* celular */}
          <div data-depth="26" className="absolute bottom-[6%] right-[2%] w-[30%] transition-[translate] duration-300 ease-out">
            <div className="hero-pop" style={d(.85)}><div className="animate-float [animation-delay:-2s]">
              <div className="rounded-[26px] bg-noite p-1.5 shadow-soft [transform:rotate(6deg)]">
                <div className="overflow-hidden rounded-[21px] bg-gradient-to-b from-noite-2 to-musgo p-3">
                  <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/20" />
                  <KliqSymbol tone="dark" className="mx-auto h-8 w-8" />
                  <p className="mt-2 text-center font-display text-[10px] text-white/80">Bom dia!</p>
                  <div className="mt-3 space-y-1.5">
                    {[80, 60, 70].map((w, i) => <span key={i} className="block h-6 rounded-lg bg-white/10" style={{ width: `${w + 20}%` }} />)}
                  </div>
                  <span className="mt-3 block h-6 rounded-full bg-lima" />
                </div>
              </div>
            </div></div>
          </div>

          {/* chips flutuantes */}
          <div data-depth="34" className="animate-float absolute left-[-4%] top-[8%] transition-[translate] duration-300 ease-out sm:left-[-8%]">
            <div className="hero-pop glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold" style={{ ...d(1.1) }}>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-noite text-lima"><Sparkles className="h-4 w-4" /></span>
              <span>IA revisando o código<span className="ml-1 inline-flex gap-0.5 align-middle">{[0, 1, 2].map((i) => <i key={i} className="h-1 w-1 animate-bounce rounded-full bg-folha-simbolo" style={{ animationDelay: `${i * .15}s` }} />)}</span></span>
            </div>
          </div>
          <div data-depth="-30" className="animate-float-x absolute right-[-2%] top-[4%] transition-[translate] duration-300 ease-out">
            <div className="hero-pop glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold" style={d(1.25)}>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-lima text-noite"><Zap className="h-4 w-4" /></span>Deploy em 2m 41s
            </div>
          </div>
          <div data-depth="22" className="animate-float-slow absolute bottom-[14%] left-[-2%] transition-[translate] duration-300 ease-out">
            <div className="hero-pop glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold" style={d(1.4)}>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-floresta text-white"><Shield className="h-4 w-4" /></span>
              <span>0 vulnerabilidades<br /><span className="font-normal text-salvia">críticas</span></span>
            </div>
          </div>

          {/* peças 3D que se encaixam */}
          <div data-depth="40" className="absolute inset-0 transition-[translate] duration-300 ease-out">
            <Pill color="#B2E32A" className="snap-piece left-[64%] top-[14%] h-9 w-20" style={{ ['--tx' as string]: '80px', ['--ty' as string]: '-60px', ['--rot' as string]: '40deg', ['--d' as string]: '.7s' }} />
            <Pill color="#87C53A" className="snap-piece left-[88%] top-[40%] h-20 w-9" style={{ ['--tx' as string]: '60px', ['--ty' as string]: '0px', ['--rot' as string]: '-30deg', ['--d' as string]: '.85s' }} />
            <Pill color="#4E9A3A" className="snap-piece left-[30%] top-[86%] h-9 w-20" style={{ ['--tx' as string]: '0px', ['--ty' as string]: '70px', ['--rot' as string]: '30deg', ['--d' as string]: '1s' }} />
            <Pill color="#8FA5A5" className="snap-piece left-[2%] top-[46%] h-16 w-8" style={{ ['--tx' as string]: '-70px', ['--ty' as string]: '0px', ['--rot' as string]: '-40deg', ['--d' as string]: '1.15s' }} />
          </div>
        </div>
      </div>

      {/* indicador de rolagem */}
      <a href="#servicos" aria-label="Rolar para os serviços" className="hero-anim absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block" style={d(1.6)}>
        <span className="flex h-11 w-7 justify-center rounded-full border-2 border-noite/20 pt-2">
          <span className="h-2 w-1 animate-bounce rounded-full bg-floresta" />
        </span>
      </a>
    </section>
  )
}
