import { useEffect, useState, type CSSProperties } from 'react'
import { Menu, X } from 'lucide-react'
import GooeyNav, { type GooeyNavItem } from './GooeyNav'

const NAV_LINKS: GooeyNavItem[] = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#propiedad', label: 'La propiedad' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
]

const DESKTOP_FRAME = {
  '--gn-frame': 'rgba(245, 243, 237, 0.86)',
  '--gn-frame-edge': 'rgba(20, 37, 29, 0.08)',
  '--gn-frame-highlight': 'rgba(255, 255, 255, 0.9)',
  '--gn-ink': '#14251D',
  '--gn-muted': 'rgba(20, 37, 29, 0.64)',
} as CSSProperties

const HERO_FRAME = {
  '--gn-frame': 'rgba(20, 37, 29, 0.5)',
  '--gn-ink': '#F5F3ED',
  '--gn-muted': 'rgba(245, 243, 237, 0.78)',
} as CSSProperties

const OVERLAY_FRAME = {
  '--gn-frame': 'rgba(255, 255, 255, 0.05)',
  '--gn-frame-edge': 'rgba(255, 255, 255, 0.12)',
  '--gn-frame-highlight': 'rgba(255, 255, 255, 0.08)',
  '--gn-ink': '#F5F3ED',
  '--gn-muted': 'rgba(245, 243, 237, 0.72)',
} as CSSProperties

// En el menú móvil los enlaces necesitan un área táctil de ~44 px de alto
const OVERLAY_FRAME_TAP = {
  ...OVERLAY_FRAME,
  '--gn-x': '15px',
  '--gn-y': '14px',
  '--gn-font': '13px',
  // Fuerza una distribución 3 + 2 en lugar de 4 + 1 en pantallas de ~390 px
  maxWidth: '300px',
} as CSSProperties

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[var(--blanco-calido)]/95 shadow-sm backdrop-blur-md'
            : 'bg-gradient-to-b from-[var(--bosque)]/60 to-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 sm:px-6 sm:py-4">
          <a
            href="#inicio"
            onClick={() => setActiveIndex(0)}
            className={`-my-2 shrink-0 py-2 leading-none transition-colors ${
              isScrolled ? 'text-[var(--bosque)]' : 'text-white'
            }`}
          >
            <span className="block text-[15px] font-semibold tracking-[0.2em]">INDIANA</span>
            <span
              className={`mt-1 block text-[9px] tracking-[0.35em] ${
                isScrolled ? 'text-[var(--oliva)]' : 'text-white/70'
              }`}
            >
              REAL ESTATE
            </span>
          </a>

          <div className="hidden min-w-0 lg:flex">
            <GooeyNav
              items={NAV_LINKS}
              activeIndex={activeIndex}
              onChange={(index) => setActiveIndex(index)}
              theme={isScrolled ? 'light' : 'dark'}
              color="#D4A853"
              size="md"
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              style={isScrolled ? DESKTOP_FRAME : HERO_FRAME}
            />
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="#contacto"
              onClick={() => setActiveIndex(NAV_LINKS.length - 1)}
              className="hidden min-h-11 items-center rounded-full bg-[var(--dorado-champan)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--bosque)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Solicitar información
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors lg:hidden ${
                isScrolled
                  ? 'text-[var(--bosque)] hover:bg-[var(--bosque)]/5'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Menú móvil */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[var(--bosque)] px-5 py-5 sm:px-6 sm:py-6 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold leading-none tracking-[0.2em] text-white">
              INDIANA
              <span className="mt-1 block text-[9px] font-normal tracking-[0.35em] text-white/60">
                REAL ESTATE
              </span>
            </span>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Cerrar menú"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div
            className="menu-body flex flex-1 flex-col items-center justify-center py-10"
            onClick={(event) => {
              if ((event.target as Element).closest('a')) setIsMenuOpen(false)
            }}
          >
            <p className="mb-5 text-[10px] uppercase tracking-[0.32em] text-[var(--dorado-champan)]">
              Navegación
            </p>
            <GooeyNav
              items={NAV_LINKS}
              activeIndex={activeIndex}
              onChange={(index) => setActiveIndex(index)}
              theme="dark"
              color="#D4A853"
              size="sm"
              frame
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              className="menu-nav max-w-full justify-center"
              style={OVERLAY_FRAME_TAP}
            />
            <p className="menu-note mt-8 max-w-[17rem] text-center text-[13px] leading-relaxed text-white/55">
              Terreno de 1 000 m² en Indiana, Loreto. Atención directa con el propietario.
            </p>
          </div>

          <a
            href="#contacto"
            onClick={() => {
              setActiveIndex(NAV_LINKS.length - 1)
              setIsMenuOpen(false)
            }}
            className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-[var(--dorado-champan)] px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--bosque)]"
          >
            Solicitar información
          </a>
        </div>
      )}
    </>
  )
}
