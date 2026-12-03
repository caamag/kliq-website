const row1 = ['React', 'TypeScript', 'Node.js', 'Next.js', 'React Native', 'PostgreSQL', 'Tailwind', 'AWS', 'Firebase', 'Docker']
const row2 = ['Claude', 'OpenAI', 'Agentes de IA', 'Automações', 'WhatsApp API', 'Stripe', 'Mercado Pago', 'Figma', 'Vercel', 'GitHub Actions']

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="mask-x flex overflow-hidden">
      <div className={`flex w-max gap-3 pr-3 hover:[animation-play-state:paused] ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="glass flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-2.5 font-display text-[15px] font-semibold text-ardosia transition-colors hover:text-floresta">
            <span className="h-2 w-2 rounded-full" style={{ background: ['#B2E32A', '#87C53A', '#4E9A3A', '#8FA5A5'][i % 4] }} />{t}
          </span>
        ))}
      </div>
    </div>
  )
}

export function TechMarquee() {
  return (
    <section aria-label="Tecnologias que usamos" className="relative space-y-3 py-10">
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[.2em] text-salvia">Tecnologias e IA que usamos no dia a dia</p>
      <Row items={row1} />
      <Row items={row2} reverse />
    </section>
  )
}
