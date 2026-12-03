import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Intro } from './components/Intro'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { ScrollProgress } from './components/ScrollProgress'
import Home from './pages/Home'
import Products from './pages/Products'

export default function App() {
  const [intro, setIntro] = useState(true)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.body.classList.toggle('intro-lock', intro)
  }, [intro])

  // rola para o topo (ou para a âncora) ao trocar de página
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60); return }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return (
    <>
      {intro && (
        <Intro
          onReveal={() => document.body.classList.add('site-ready')}
          onDone={() => setIntro(false)}
        />
      )}
      <ScrollProgress />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Products />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
