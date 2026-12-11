import { useEffect, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { Plus } from '../components/Icons'

const BASE = '/produtos/kliq-manager/'

export const desktopScreens = [
  { src: 'agenda.jpg', t: 'Agenda do dia', d: 'Agendamentos, cancelados e receita prevista, com a equipe na escala.' },
  { src: 'agendamento.jpg', t: 'Página de agendamento', d: 'O que o cliente vê: serviço, profissional, dia e horário.' },
  { src: 'equipe.jpg', t: 'Equipe e serviços', d: 'Profissionais, escalas da semana e o catálogo de serviços.' },
  { src: 'produtos.jpg', t: 'Estoque e vendas', d: 'Produtos, vendas do mês e aviso de estoque baixo.' },
  { src: 'resultados.jpg', t: 'Resultados', d: 'Faturamento, ticket médio, atendimentos e cancelamentos.' },
  { src: 'funcionamento.jpg', t: 'Horário de funcionamento', d: 'Dias e horários em que o estabelecimento atende.' },
  { src: 'estabelecimento.jpg', t: 'Link e QR code', d: 'Dados do estabelecimento e a página para compartilhar.' },
]
const mobileScreens = [
  { src: 'agendamento-mobile.jpg', t: 'Agendamento pelo celular' },
  { src: 'agenda-mobile.jpg', t: 'Painel no celular' },
]

/** Pré-carrega e devolve só as imagens que existem. */
function useAvailable<T extends { src: string }>(list: T[]) {
  const [ok, setOk] = useState<T[]>([])
  useEffect(() => {
    let alive = true
    Promise.all(list.map((s) => new Promise<T | null>((res) => {
      const img = new Image()
      img.onload = () => res(s)
      img.onerror = () => res(null)
      img.src = BASE + s.src
    }))).then((r) => { if (alive) setOk(r.filter(Boolean) as T[]) })
    return () => { alive = false }
  }, [list])
  return ok
}

export function ScreensGallery() {
  const screens = useAvailable(desktopScreens)
  const phones = useAvailable(mobileScreens)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [zoom, setZoom] = useState<string | null>(null)

  useEffect(() => {
    if (paused || zoom || screens.length < 2) return
    const t = setInterval(() => setI((v) => (v + 1) % screens.length), 5000)
    return () => clearInterval(t)
  }, [paused, zoom, screens.length])

  useEffect(() => {
    if (!zoom) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [zoom])

  if (!screens.length && !phones.length) return null
  const cur = screens[Math.min(i, screens.length - 1)]

  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="absolute left-1/2 top-40 -z-10 h-[520px] w-[820px] -translate-x-1/2 animate-blob rounded-full bg-lima/20 blur-[130px]" />
      <div className="container-k">
        <SectionHead center eyebrow="Telas em funcionamento" title="O kliq manager" highlight="por dentro." text="Capturas da versão em construção, rodando de verdade." />

        {screens.length > 0 && (
          <Reveal variant="scale" className="mt-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {/* janela de navegador */}
            <div className="glass overflow-hidden rounded-[1.75rem] p-2 shadow-soft sm:p-3">
              <div className="flex items-center gap-2 px-3 pb-2.5 pt-1 sm:pb-3">
                <i className="h-3 w-3 rounded-full bg-lima" /><i className="h-3 w-3 rounded-full bg-folha" /><i className="h-3 w-3 rounded-full bg-folha-simbolo" />
                <span className="ml-3 hidden flex-1 truncate rounded-full bg-white/80 px-4 py-1 text-xs text-salvia sm:block">kliq-manager.vercel.app</span>
              </div>
              <button type="button" onClick={() => setZoom(BASE + cur.src)} aria-label={`Ampliar: ${cur.t}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-noite">
                {screens.map((s, k) => (
                  <img key={s.src} src={BASE + s.src} alt={s.t} loading={k === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${k === i ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'}`} />
                ))}
                <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-noite/80 text-lima opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                  <Plus className="h-5 w-5" />
                </span>
              </button>
            </div>

            {/* legenda + miniaturas */}
            <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div key={cur.src} className="gal-rise">
                <h3 className="text-xl font-bold tracking-[-.02em]">{cur.t}</h3>
                <p className="mt-1 text-[15px] text-ardosia">{cur.d}</p>
              </div>
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
                {screens.map((s, k) => (
                  <button key={s.src} onClick={() => setI(k)} aria-label={s.t} aria-pressed={k === i}
                    className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${k === i ? 'border-floresta shadow-glow-green' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                    <img src={BASE + s.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                    {k === i && !paused && <span key={i} className="gal-progress absolute inset-x-0 bottom-0 h-1 origin-left bg-lima" />}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {phones.length > 0 && (
          <div className="mt-20 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHead eyebrow="No celular" title="Feito para o dia a dia," highlight="na palma da mão." text="O cliente agenda pelo celular em menos de um minuto, e você acompanha a agenda de qualquer lugar. Dá até para instalar como app." />
            </div>
            <div className="flex justify-center gap-5 sm:gap-8">
              {phones.map((p, k) => (
                <Reveal key={p.src} variant="up" delay={k * 0.15} className={k % 2 ? 'mt-14' : ''}>
                  <button type="button" onClick={() => setZoom(BASE + p.src)} aria-label={`Ampliar: ${p.t}`}
                    className={`block w-[150px] rounded-[30px] bg-noite p-1.5 shadow-soft transition-transform duration-500 hover:-translate-y-2 sm:w-[220px] sm:rounded-[40px] sm:p-2 ${k % 2 ? 'animate-float-slow' : 'animate-float'}`}>
                    <img src={BASE + p.src} alt={p.t} loading="lazy" className="w-full rounded-[24px] sm:rounded-[32px]" />
                  </button>
                  <p className="mt-4 text-center text-sm font-semibold text-ardosia">{p.t}</p>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label="Imagem ampliada" onClick={() => setZoom(null)}
          className="gal-fade fixed inset-0 z-[90] grid cursor-zoom-out place-items-center bg-noite/85 p-4 backdrop-blur-md sm:p-10">
          <img src={zoom} alt="" className="gal-zoom max-h-full max-w-full rounded-2xl shadow-2xl" />
          <button onClick={() => setZoom(null)} aria-label="Fechar" className="absolute right-5 top-5 grid h-11 w-11 rotate-45 place-items-center rounded-full bg-white text-noite"><Plus className="h-5 w-5" /></button>
        </div>
      )}

      <style>{`
        .gal-rise{animation:fade-up .6s cubic-bezier(.16,1,.3,1) both}
        .gal-progress{animation:gal-prog 5s linear forwards}
        @keyframes gal-prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        .gal-fade{animation:gal-fade .3s ease both}
        @keyframes gal-fade{from{opacity:0}to{opacity:1}}
        .gal-zoom{animation:pop-in .45s cubic-bezier(.3,1.4,.5,1) both}
      `}</style>
    </section>
  )
}
