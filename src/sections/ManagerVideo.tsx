import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'

const SRC = '/produtos/kliq-manager/comercial.mp4'

/** Vídeo comercial do kliq manager: toca mudo quando aparece na tela e pausa quando sai. */
export function ManagerVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const userPaused = useRef(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= 0.4) {
          if (!userPaused.current) v.play().catch(() => {})
        } else if (!v.paused) v.pause()
      },
      { threshold: [0, 0.4] },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}) }
    else { userPaused.current = true; v.pause() }
  }

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted && v.paused) { userPaused.current = false; v.play().catch(() => {}) }
  }

  const restart = () => {
    const v = ref.current
    if (!v) return
    v.currentTime = 0
    userPaused.current = false
    v.play().catch(() => {})
  }

  return (
    <section className="container-k pb-16 sm:pb-24">
      <SectionHead eyebrow="Assista" title="O kliq manager" highlight="em um minuto." center />
      <Reveal variant="scale" delay={0.1} className="relative mx-auto mt-12 max-w-5xl">
        <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] bg-gradient-to-br from-lima/40 via-folha/20 to-transparent blur-3xl" />
        <div className="glass overflow-hidden rounded-4xl p-2 shadow-[0_40px_120px_-40px_rgba(3,28,4,.45)] sm:p-3">
          <div className="group relative overflow-hidden rounded-[22px] bg-noite">
            <video
              ref={ref}
              src={SRC}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Vídeo comercial do kliq manager"
              onClick={toggle}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(e) => {
                const v = e.currentTarget
                if (v.duration) setProgress(v.currentTime / v.duration)
              }}
              className="block h-auto w-full cursor-pointer"
            />

            {/* botão central quando pausado */}
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
              className={`absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lima text-noite shadow-[0_0_0_10px_rgba(178,227,42,.25)] transition-all duration-300 hover:scale-105 ${playing ? 'pointer-events-none scale-75 opacity-0' : 'opacity-100'}`}
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" fill="currentColor" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
            </button>

            {/* controles */}
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-noite/80 to-transparent p-3 pt-10 sm:gap-3 sm:p-4 sm:pt-12">
              <button type="button" onClick={toggle} aria-label={playing ? 'Pausar' : 'Reproduzir'}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25">
                {playing
                  ? <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                  : <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>}
              </button>
              <button type="button" onClick={restart} aria-label="Assistir do começo"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
              </button>
              <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                <div className="absolute inset-y-0 left-0 rounded-full bg-lima" style={{ width: `${progress * 100}%` }} />
              </div>
              <button type="button" onClick={toggleSound}
                className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${muted ? 'bg-lima text-noite hover:brightness-105' : 'bg-white/15 text-white backdrop-blur hover:bg-white/25'}`}>
                {muted
                  ? <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="m22 9-6 6M16 9l6 6" /></svg>
                  : <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>}
                <span className="hidden sm:inline">{muted ? 'Ativar som' : 'Som ligado'}</span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
