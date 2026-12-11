import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Industries from './components/Industries'
import Services from './components/Services'
import Work from './components/Work'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import { useCopy } from './i18n'

export default function App() {
  const copy = useCopy()

  // Sections mount after the browser has already tried to resolve the hash,
  // so re-run the jump once they exist.
  useEffect(() => {
    if (!window.location.hash) return
    const target = document.querySelector(window.location.hash)
    target?.scrollIntoView({ behavior: 'auto' })
  }, [])

  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-aqua px-4 py-2 font-medium text-carbon focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {copy.skip}
      </a>
      <Header />
      <main id="contenido" className="min-h-screen w-full">
        <Hero />
        <Industries />
        <Services />
        <Work />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
