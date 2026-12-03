import { Fragment, useState, type FormEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { Logo } from '../components/Brand'
import { Send } from '../components/Icons'
import { useInView } from '../hooks/useInView'
import { waLink } from '../lib/links'

const types = ['Sistema', 'Aplicativo', 'Site', 'IA / automação', 'Ainda não sei']

/** Traçado abstrato de "ruas/circuitos" ao fundo, como um mapa. */
function MapLines() {
  return (
    <svg className="map-lines pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="rgba(143,165,165,.13)" strokeWidth="1.5" strokeLinecap="round">
        {[60, 150, 230, 330, 420, 510, 590].map((y, i) => <path key={'h' + i} d={`M0 ${y} C 300 ${y + (i % 2 ? 30 : -25)}, 700 ${y + (i % 2 ? -20 : 35)}, 1200 ${y + 10}`} />)}
        {[120, 260, 400, 560, 700, 830, 980, 1110].map((x, i) => <path key={'v' + i} d={`M${x} 0 L ${x + (i % 2 ? 60 : -40)} 640`} />)}
        <path d="M0 400 Q 300 300 600 380 T 1200 260" stroke="rgba(143,165,165,.2)" strokeWidth="3" />
      </g>
      <g fill="none" stroke="#B2E32A" strokeWidth="2" strokeLinecap="round" className="map-route">
        <path d="M150 560 L 260 470 Q 330 420 400 430 L 560 400 Q 640 390 700 330 L 830 250" />
      </g>
      <circle cx="830" cy="250" r="7" fill="#B2E32A" className="map-pin" />
      <circle cx="830" cy="250" r="7" fill="none" stroke="#B2E32A" className="map-pin-ring" />
    </svg>
  )
}

export function ContactCTA({
  heading = 'Fale com a gente',
  sub = 'Vamos encaixar as peças do seu projeto?',
}: { heading?: string; sub?: string }) {
  const [type, setType] = useState(types[0])
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const { ref, inView } = useInView<HTMLDivElement>()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const text = `Olá, Kliq! Meu nome é ${name || '(sem nome)'}.\nTipo de projeto: ${type}.\n${msg ? `\n${msg}` : 'Quero falar sobre o meu projeto.'}`
    window.open(waLink(text), '_blank', 'noopener')
  }

  const input = 'mt-1 w-full border-0 border-b border-white/15 bg-transparent pb-2.5 pt-1 font-display text-lg font-semibold text-white placeholder:font-sans placeholder:text-[15px] placeholder:font-normal placeholder:text-white/25 outline-none transition-colors focus:border-lima'

  return (
    <section id="contato" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      {/* fundo listrado em diagonal */}
      <div className="absolute inset-0 -z-10 opacity-70 [background:repeating-linear-gradient(135deg,transparent_0_9px,rgba(3,28,4,.05)_9px_10px)]" />

      <div ref={ref} className={`contact-stage container-k relative ${inView ? 'is-in' : ''}`}>
        {/* blocos decorativos ao redor do card */}
        <span className="deco deco-1 absolute -top-8 left-4 h-16 w-28 rounded-xl bg-salvia/40 sm:left-8 sm:h-20 sm:w-40" />
        <span className="deco deco-2 absolute -top-10 right-6 h-20 w-32 rounded-xl bg-lima sm:right-16 sm:h-28 sm:w-48" />
        <span className="deco deco-3 absolute -bottom-10 left-0 h-20 w-36 rounded-xl bg-folha-simbolo sm:-left-2 sm:h-28 sm:w-52" />
        <span className="deco deco-4 absolute -bottom-12 right-10 h-24 w-24 rounded-xl bg-white shadow-soft sm:right-24 sm:h-32 sm:w-36" />

        {/* card principal */}
        <div className="contact-card relative overflow-hidden rounded-[2rem] bg-[#06210a] text-white shadow-[0_60px_120px_-40px_rgba(3,28,4,.7)]">
          <MapLines />
          <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-[#06210a] via-[#06210a]/85 to-transparent" />
          <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-floresta/40 blur-[110px]" />

          <div className="relative px-6 py-8 sm:px-12 sm:py-10 lg:px-16">
            {/* topo */}
            <div className="flex items-center justify-between">
              <Logo tone="dark" className="h-7 w-auto" />
              <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-salvia-clara sm:flex">
                <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping2 rounded-full bg-lima" /><span className="relative h-2 w-2 rounded-full bg-lima" /></span>
                Disponíveis para novos projetos
              </span>
            </div>

            <div className="mt-14 grid items-center gap-14 lg:mt-16 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-20">
              {/* esquerda */}
              <div>
                <p className="contact-sub font-display text-lg font-light text-salvia-clara sm:text-xl">{sub}</p>
                <div className="mt-3 font-display text-[clamp(44px,6.4vw,84px)] font-bold leading-[.95] tracking-[-.05em]">
                  <h2 className="inline">
                    {heading.split(' ').map((w, i, arr) => (
                      <Fragment key={i}>
                        <span className="word-mask">
                          <span className={`word ${inView ? 'is-in' : ''}`} style={{ transitionDelay: `${0.35 + i * 0.07}s` }}>
                            {w}{i === arr.length - 1 && <span className={`contact-dot inline-block text-lima ${inView ? 'is-in' : ''}`}>.</span>}
                          </span>
                        </span>{i < arr.length - 1 ? ' ' : ''}
                      </Fragment>
                    ))}
                  </h2>
                </div>

                <div className="contact-info relative mt-12 space-y-8 pl-7">
                  <span className="contact-bar absolute left-0 top-0 h-full w-[3px] rounded-full bg-gradient-to-b from-lima via-folha to-folha-simbolo" />
                  <Reveal delay={0.55} variant="left">
                    <p className="text-sm font-semibold text-salvia">WhatsApp</p>
                    <a href={waLink()} target="_blank" rel="noopener" className="group mt-2 inline-flex items-center gap-2 font-display text-xl font-semibold transition-colors hover:text-lima">
                      +55 11 96619-7683
                      <Send className="h-4 w-4 text-lima transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                    </a>
                  </Reveal>
                  <Reveal delay={0.65} variant="left">
                    <p className="text-sm font-semibold text-salvia">Como funciona</p>
                    <p className="mt-2 leading-relaxed text-white/90">Primeira conversa sem custo.<br />Proposta clara, sem letras miúdas.</p>
                  </Reveal>
                  <Reveal delay={0.75} variant="left">
                    <p className="text-sm font-semibold text-salvia">O que fazemos</p>
                    <p className="mt-2 text-white/90">Sistemas · Aplicativos · Sites · IA</p>
                  </Reveal>
                </div>
              </div>

              {/* formulário com cantoneiras */}
              <div className="form-wrap relative">
                <span className="corner c-tl" /><span className="corner c-tr" /><span className="corner c-bl" /><span className="corner c-br" />
                <form onSubmit={submit} className="contact-form relative space-y-6 bg-musgo/90 p-7 backdrop-blur-md sm:p-9">
                  <h3 className="text-center text-xl font-semibold tracking-[-.02em]">Monte a sua mensagem</h3>

                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[.16em] text-salvia-clara">Nome</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Como podemos te chamar?" className={input} />
                  </label>

                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[.16em] text-salvia-clara">Tipo de projeto</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {types.map((t) => (
                        <button type="button" key={t} onClick={() => setType(t)}
                          className={`rounded-full border px-3 py-1.5 text-[13px] transition-all duration-300 ${type === t ? 'border-lima bg-lima font-semibold text-noite' : 'border-white/15 text-white/75 hover:border-lima/60 hover:text-white'}`}>{t}</button>
                      ))}
                    </div>
                  </div>

                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[.16em] text-salvia-clara">Mensagem</span>
                    <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={2} placeholder="Conte em poucas linhas o que você precisa" className={`${input} resize-none`} />
                  </label>

                  <button type="submit" className="btn btn-lima w-full !rounded-xl !py-4 text-[13px] uppercase tracking-[.14em]">
                    Enviar mensagem<Send className="h-4 w-4" />
                  </button>
                  <p className="text-center text-xs text-salvia-clara/80">Abre o WhatsApp com a mensagem pronta. Nada é salvo aqui.</p>
                </form>
              </div>
            </div>

            {/* rodapé do card */}
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-salvia-clara">
              <a href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-colors hover:border-lima hover:text-lima">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.3-.3.6-.3.7-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.4Z" /></svg>
              </a>
              <span className="font-display font-semibold text-lima">Força de vontade, tudo junto.</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-stage .deco{opacity:0;transition:opacity .8s ease, transform 1.1s cubic-bezier(.16,1,.3,1)}
        .contact-stage .deco-1{transform:translate(-40px,-30px)} .contact-stage .deco-2{transform:translate(50px,-40px)}
        .contact-stage .deco-3{transform:translate(-50px,40px)} .contact-stage .deco-4{transform:translate(40px,50px)}
        .contact-stage.is-in .deco{opacity:1;transform:none}
        .contact-stage.is-in .deco-1{transition-delay:.15s} .contact-stage.is-in .deco-2{transition-delay:.05s}
        .contact-stage.is-in .deco-3{transition-delay:.25s} .contact-stage.is-in .deco-4{transition-delay:.35s}
        .contact-stage.is-in .deco-2{animation:deco-float 7s ease-in-out 1.2s infinite}
        .contact-stage.is-in .deco-3{animation:deco-float 9s ease-in-out 1.4s infinite reverse}
        @keyframes deco-float{50%{translate:0 -10px}}

        .contact-card{opacity:0;transform:translateY(60px) scale(.97);transition:opacity .9s ease, transform 1.1s cubic-bezier(.16,1,.3,1)}
        .contact-stage.is-in .contact-card{opacity:1;transform:none}

        .map-route path{stroke-dasharray:1200;stroke-dashoffset:1200}
        .contact-stage.is-in .map-route path{animation:route 2.6s cubic-bezier(.65,0,.35,1) .6s forwards}
        @keyframes route{to{stroke-dashoffset:0}}
        .map-pin{opacity:0;transform-box:fill-box;transform-origin:center}
        .contact-stage.is-in .map-pin{animation:pop-in .6s cubic-bezier(.3,1.7,.5,1) 3s forwards}
        .map-pin-ring{opacity:0;transform-box:fill-box;transform-origin:center}
        .contact-stage.is-in .map-pin-ring{animation:pin-ring 2s ease-out 3.2s infinite}
        @keyframes pin-ring{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(4)}}
        .map-lines g:first-child{animation:map-drift 30s linear infinite alternate}
        @keyframes map-drift{to{transform:translate(-40px,-10px)}}

        .contact-dot{opacity:0;transform:translateY(-60px) scale(.4)}
        .contact-dot.is-in{animation:dot-drop .8s cubic-bezier(.3,1.6,.5,1) .85s forwards}
        @keyframes dot-drop{to{opacity:1;transform:none}}

        .contact-bar{transform-origin:top;transform:scaleY(0);transition:transform 1.2s cubic-bezier(.16,1,.3,1) .45s}
        .contact-stage.is-in .contact-bar{transform:scaleY(1)}

        .form-wrap .corner{position:absolute;width:56px;height:56px;border-color:#B2E32A;border-style:solid;border-width:0;opacity:0;
          transition:opacity .5s ease .7s, transform .9s cubic-bezier(.34,1.56,.64,1) .7s, width .5s ease, height .5s ease}
        .c-tl{top:-18px;left:-18px;border-top-width:3px!important;border-left-width:3px!important;transform:translate(24px,24px)}
        .c-tr{top:-18px;right:-18px;border-top-width:3px!important;border-right-width:3px!important;transform:translate(-24px,24px)}
        .c-bl{bottom:-18px;left:-18px;border-bottom-width:3px!important;border-left-width:3px!important;transform:translate(24px,-24px)}
        .c-br{bottom:-18px;right:-18px;border-bottom-width:3px!important;border-right-width:3px!important;transform:translate(-24px,-24px)}
        .contact-stage.is-in .corner{opacity:1;transform:none}
        .form-wrap:hover .corner,.form-wrap:focus-within .corner{width:80px;height:80px}
        .contact-form{opacity:0;transform:translateX(40px);transition:opacity .8s ease .45s, transform 1s cubic-bezier(.16,1,.3,1) .45s}
        .contact-stage.is-in .contact-form{opacity:1;transform:none}
        @media (max-width:640px){.form-wrap .corner{width:36px;height:36px}.c-tl,.c-tr{top:-10px}.c-bl,.c-br{bottom:-10px}.c-tl,.c-bl{left:-10px}.c-tr,.c-br{right:-10px}}
      `}</style>
    </section>
  )
}
