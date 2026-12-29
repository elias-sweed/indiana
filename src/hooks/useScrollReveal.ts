import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type RevealVariant = 'up' | 'fade' | 'left' | 'right' | 'scale'

// Todas las variantes parten con un leve zoom, a juego con el zoom de la portada
const INITIAL: Record<RevealVariant, gsap.TweenVars> = {
  up: { opacity: 0, y: 36, scale: 0.97 },
  fade: { opacity: 0 },
  left: { opacity: 0, x: -36, scale: 0.97 },
  right: { opacity: 0, x: 36, scale: 0.97 },
  scale: { opacity: 0, y: 30, scale: 0.92 },
}

const FINAL: gsap.TweenVars = { opacity: 1, x: 0, y: 0, scale: 1 }

const isVariant = (value: string | undefined): value is RevealVariant =>
  value !== undefined && value in INITIAL

// Posición vertical del elemento en el documento, sin verse afectada por transforms de GSAP
const documentTop = (element: HTMLElement) => {
  let top = 0
  let node: HTMLElement | null = element
  while (node) {
    top += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return top
}

/**
 * Animaciones con GSAP + ScrollTrigger.
 * - `data-hero`: intro del hero al cargar.
 * - `data-hero-bg`: parallax suave del fondo del hero.
 * - `data-reveal`: "up" (por defecto) | "fade" | "left" | "right" | "scale".
 *   El contenido aparece de forma progresiva a medida que se baja (scrub) y se
 *   revierte con la misma suavidad al subir, como el zoom de la portada.
 * Respeta `prefers-reduced-motion`: sin animaciones, el contenido queda visible.
 */
export const useScrollReveal = (scopeRef: RefObject<HTMLElement | null>) => {
  useLayoutEffect(() => {
    const root = scopeRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    ScrollTrigger.config({ ignoreMobileResize: true })
    // Las animaciones ligadas al scroll no deben quedar atrasadas tras un tirón
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      // Intro del hero al cargar la página
      const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero]', root)
      if (heroItems.length) {
        gsap.set(heroItems, { opacity: 0, y: 28 })
        gsap.to(heroItems, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.12,
          delay: 0.15,
        })
      }

      // Parallax muy leve de la portada
      const heroBg = root.querySelector<HTMLElement>('[data-hero-bg]')
      const heroSection = heroBg?.closest('section')
      if (heroBg && heroSection) {
        gsap.fromTo(
          heroBg,
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        )
      }

      // Revelado progresivo del contenido ligado a la posición del scroll
      const isTouch = ScrollTrigger.isTouch === 1
      const startLine = isTouch ? 0.95 : 0.92
      const travelRatio = isTouch ? 0.32 : 0.28

      gsap.utils.toArray<HTMLElement>('[data-reveal]', root).forEach((item) => {
        const variant: RevealVariant = isVariant(item.dataset.reveal) ? item.dataset.reveal : 'up'

        const range = () => {
          const viewport = window.innerHeight
          const maxScroll = ScrollTrigger.maxScroll(window)
          const travel = Math.max(140, viewport * travelRatio)
          let start = documentTop(item) - viewport * startLine
          let end = start + travel
          // Los últimos elementos de la página (pie de página) completan su
          // animación justo al llegar al final del documento
          if (end > maxScroll) {
            end = maxScroll
            start = Math.max(0, end - travel)
          }
          return { start: Math.max(0, start), end: Math.max(0, end) }
        }

        gsap.fromTo(item, INITIAL[variant], {
          ...FINAL,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: () => range().start,
            end: () => range().end,
            scrub: 0.5,
          },
        })
      })
    }, root)

    let cancelled = false
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh()
    }
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      cancelled = true
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [scopeRef])
}
