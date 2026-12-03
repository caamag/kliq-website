import { Hero } from '../sections/Hero'
import { TechMarquee } from '../sections/TechMarquee'
import { Services } from '../sections/Services'
import { AISection } from '../sections/AISection'
import { Showcase } from '../sections/Showcase'
import { Process } from '../sections/Process'
import { Manifesto } from '../sections/Manifesto'
import { ProductTeaser } from '../sections/ProductTeaser'
import { FAQ } from '../sections/FAQ'
import { ContactCTA } from '../sections/ContactCTA'

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <Services />
      <AISection />
      <Showcase />
      <Process />
      <Manifesto />
      <ProductTeaser />
      <FAQ />
      <ContactCTA />
    </main>
  )
}
