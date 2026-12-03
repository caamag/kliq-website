import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { Plus } from '../components/Icons'

const faq = [
  ['Quanto custa desenvolver um software sob medida?', 'Depende do escopo. Depois da primeira conversa enviamos uma proposta com escopo, prazo e investimento fechados. Com a IA no processo, conseguimos preços mais competitivos do que o desenvolvimento tradicional.'],
  ['Em quanto tempo o meu projeto fica pronto?', 'Sites costumam levar poucas semanas; sistemas e aplicativos, de um a poucos meses. Trabalhamos com entregas semanais, então você vê o produto funcionando desde cedo.'],
  ['Usar IA não compromete a qualidade?', 'Pelo contrário. A IA cuida do trabalho repetitivo e de verificações automáticas; todo código é revisado por pessoas experientes antes de ir para produção.'],
  ['O código e os dados ficam com quem?', 'Com você. O código-fonte é seu, e seguimos a LGPD no tratamento de dados.'],
  ['Vocês dão suporte depois da entrega?', 'Sim. Oferecemos planos de suporte, monitoramento e evolução contínua para o seu software crescer junto com o negócio.'],
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="container-k grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead eyebrow="Dúvidas frequentes" title="Perguntas que" highlight="sempre aparecem." text="Não achou a sua? Mande no WhatsApp, a gente responde rapidinho." />
        </div>
        <div className="space-y-3">
          {faq.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.07} variant="right">
              <div className={`glass rounded-3xl transition-all duration-500 ${open === i ? 'acc-open shadow-soft' : ''}`}>
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-[17px] font-semibold sm:text-lg">
                  {q}
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-500 ${open === i ? 'rotate-[135deg] bg-noite text-lima' : 'bg-white text-floresta'}`}><Plus className="h-4 w-4" /></span>
                </button>
                <div className="acc-body"><div className="overflow-hidden"><p className="px-6 pb-6 leading-relaxed text-ardosia">{a}</p></div></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
