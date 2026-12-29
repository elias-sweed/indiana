import { useRef } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Property } from './components/Property'
import { Gallery } from './components/Gallery'
import { Location } from './components/Location'
import { Conectividad } from './components/Conectividad'
import { Video } from './components/Video'
import { Documentation } from './components/Documentation'
import { Contacto } from './components/Contacto'
import { Footer } from './components/Footer'
import { useScrollReveal } from './hooks/useScrollReveal'

export const App = () => {
  const rootRef = useRef<HTMLDivElement>(null)
  useScrollReveal(rootRef)

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip bg-[var(--blanco-calido)]">
      <Navbar />
      <main>
        <Hero />
        <Property />
        <Gallery />
        <Location />
        <Conectividad />
        <Video />
        <Documentation />
        <Contacto />
      </main>
      <Footer />
    </div>
  )
}

export default App
