import { Link } from 'react-router-dom'
import { Logo } from './Brand'
import { Reveal } from './Reveal'
import { Arrow } from './Icons'
import { CTA_LABEL, waLink } from '../lib/links'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-noite text-white">
      <div className="absolute inset-0 bg-grid-dark opacity-60" />
      <div className="absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-floresta/40 blur-[140px]" />
      <div className="container-k relative pb-28 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <Reveal>
            <Logo tone="dark" className="h-10 w-auto" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-salvia-clara">Startup de software sob medida, movida a inteligência artificial. Aqui, todas as suas peças se encaixam.</p>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-lima mt-7 !py-3">{CTA_LABEL}<Arrow className="h-4 w-4" /></a>
          </Reveal>
          {[
            { t: 'Empresa', l: [['Serviços', '/#servicos'], ['IA no processo', '/#ia'], ['Como trabalhamos', '/#processo'], ['Dúvidas', '/#faq']] },
            { t: 'Produtos', l: [['kliq manager · em construção', '/produtos/kliq-manager'], ['kliq sense · em construção', '/produtos/kliq-sense'], ['Todos os produtos', '/produtos']] },
            { t: 'Contato', l: [['WhatsApp', waLink()], [CTA_LABEL, waLink()]] },
          ].map((c, i) => (
            <Reveal key={c.t} delay={0.1 * (i + 1)}>
              <h4 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[.18em] text-salvia-clara">{c.t}</h4>
              <ul className="space-y-3">
                {c.l.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith('http')
                      ? <a href={href} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 text-[15px] text-white/85 transition-colors hover:text-lima"><span className="h-px w-0 bg-lima transition-all duration-300 group-hover:w-3" />{label}</a>
                      : <Link to={href} className="group inline-flex items-center gap-2 text-[15px] text-white/85 transition-colors hover:text-lima"><span className="h-px w-0 bg-lima transition-all duration-300 group-hover:w-3" />{label}</Link>}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal variant="blur" className="mt-20 select-none overflow-hidden">
          <Logo tone="dark" className="mx-auto w-full max-w-[1100px] opacity-[.07]" />
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13.5px] text-salvia-clara">
          <div className="space-y-1.5">
            <p>
              A Kliq é propriedade da{' '}
              <a href="https://redlotus.com.br/pt/" target="_blank" rel="noopener" className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-lima hover:decoration-lima">Red Lotus Tecnologia</a>.
            </p>
            <p>© {new Date().getFullYear()} Red Lotus Tecnologia. Todos os direitos reservados.</p>
          </div>
          <span className="font-display font-semibold text-lima">Força de vontade, tudo junto.</span>
        </div>
      </div>
    </footer>
  )
}
