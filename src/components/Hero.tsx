import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { propertyData } from '../data/property'

// Video de entrada: la portada con un zoom suave que termina en portada-zoom.jpg.
// Se reproduce al cargar la página y se repite al volver a subir hasta la portada.
const HERO_VIDEO_DESKTOP = '/videos/hero-zoom-1080.mp4'
const HERO_VIDEO_MOBILE = '/videos/hero-zoom-720.mp4'
// Ligeramente más lento para que el zoom acompañe la entrada del texto
const HERO_VIDEO_RATE = 0.7

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const armedRef = useRef(false)

  const [showVideo] = useState(() => !prefersReducedMotion())
  // Activo mientras el video está montado (cargando, reproduciendo o desvaneciéndose)
  const activeRef = useRef(showVideo)
  const [videoSrc] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
      ? HERO_VIDEO_MOBILE
      : HERO_VIDEO_DESKTOP,
  )
  const [runId, setRunId] = useState(0)
  const [videoMounted, setVideoMounted] = useState(showVideo)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [videoFading, setVideoFading] = useState(false)

  // Reproduce el zoom al montar y cada vez que se repite
  useEffect(() => {
    if (!showVideo || !videoMounted) return
    const video = videoRef.current
    if (!video) return
    let cancelled = false

    video.muted = true
    video.defaultMuted = true
    video.defaultPlaybackRate = HERO_VIDEO_RATE
    video.playbackRate = HERO_VIDEO_RATE

    const played = video.play()
    if (played) {
      played.catch(() => {
        // Si el navegador bloquea la reproducción, queda la imagen de portada
        if (cancelled) return
        activeRef.current = false
        setVideoMounted(false)
        setVideoPlaying(false)
        setVideoFading(false)
      })
    }

    return () => {
      cancelled = true
    }
  }, [showVideo, videoMounted, runId])

  const finishFade = useCallback(() => {
    if (!activeRef.current || !videoFading) return
    activeRef.current = false
    setVideoMounted(false)
    setVideoPlaying(false)
    setVideoFading(false)
  }, [videoFading])

  // Al terminar el zoom, el video se desvanece sobre la imagen idéntica (su último fotograma)
  useEffect(() => {
    if (!videoFading) return
    const timer = window.setTimeout(finishFade, 900)
    return () => window.clearTimeout(timer)
  }, [videoFading, finishFade])

  // Repetir el zoom al bajar hasta salir de la portada y luego volver a subir
  useEffect(() => {
    if (!showVideo) return
    const section = sectionRef.current
    if (!section) return

    const replay = () => {
      if (activeRef.current) return
      activeRef.current = true
      setVideoPlaying(false)
      setVideoFading(false)
      setVideoMounted(true)
      setRunId((id) => id + 1)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio <= 0) {
            // La portada salió de pantalla: queda lista para repetir al volver
            armedRef.current = true
          } else if (armedRef.current && entry.intersectionRatio >= 0.5) {
            armedRef.current = false
            replay()
          }
        }
      },
      { threshold: [0, 0.5] },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [showVideo])

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="hero-viewport relative flex flex-col overflow-hidden bg-[var(--bosque)]"
    >
      {/* Portada: imagen final + video con zoom de entrada */}
      <div data-hero-bg className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("/images/carretera.jpg")` }}
        />
        {videoMounted && (
          <video
            key={runId}
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity ease-out ${
              videoFading
                ? 'opacity-0 duration-700'
                : videoPlaying
                  ? 'opacity-100 duration-300'
                  : 'opacity-0 duration-300'
            }`}
            src={videoSrc}
            autoPlay
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            onPlaying={() => setVideoPlaying(true)}
            onEnded={() => {
              setVideoPlaying(false)
              setVideoFading(true)
            }}
            onError={() => {
              activeRef.current = false
              setVideoMounted(false)
              setVideoPlaying(false)
              setVideoFading(false)
            }}
            onTransitionEnd={(event) => {
              if (event.propertyName === 'opacity' && videoFading) finishFade()
            }}
          />
        )}
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-[var(--bosque)]/70 via-[var(--bosque)]/45 to-[var(--bosque)]/85"
        aria-hidden="true"
      />

      {/* Contenido: se centra en el espacio libre y el indicador va en flujo, sin superponerse */}
      <div className="hero-content relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pb-1 pt-24 text-center sm:px-6 sm:pb-5 sm:pt-32">
        <div className="hero-badge absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[var(--dorado-champan)] text-[var(--bosque)] text-xs uppercase rounded-full px-4 py-1 shadow-lg">
          <span className="font-semibold">ES IMPORTANTE</span>
        </div>
        <p
          data-hero
          className="hero-eyebrow mb-4 text-[10px] uppercase tracking-[0.24em] text-white/75 sm:mb-6 sm:text-[11px] sm:tracking-[0.3em] md:text-xs"
        >
          UNA OPORTUNIDAD EN EL CORAZÓN DE LORETO
        </p>

        <h1
          data-hero
          className="hero-title mb-4 font-serif text-[clamp(1.95rem,10vw,2.25rem)] font-bold leading-[1.06] text-white sm:mb-6 sm:text-5xl sm:leading-[1.05] md:text-6xl lg:text-7xl"
        >
          TU PRÓXIMA INVERSIÓN ESTÁ EN INDIANA
        </h1>

        <p
          data-hero
          className="hero-subtitle mx-auto mb-6 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:mb-10 sm:text-base md:text-lg"
        >
          Casa en venta en Indiana, Loreto · Frente al río Amazonas
        </p>
        <p className="hero-subtitle mx-auto mb-6 max-w-2xl text-[13px] leading-relaxed text-white/75 sm:mb-10 sm:text-base md:text-lg">
          Mazán a Indiana por carretera 15 min
        </p>

        <div data-hero className="hero-actions flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <a
            href="#propiedad"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[var(--bosque)] transition-[background-color,scale] duration-200 hover:bg-[var(--blanco-calido)] active:scale-[0.98] sm:w-auto sm:px-8 sm:py-4 sm:text-[13px] sm:tracking-[0.15em]"
          >
            DESCUBRIR LA PROPIEDAD
          </a>
          <a
            href="#galeria"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-white/40 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white transition-[background-color,scale] duration-200 hover:bg-white/10 active:scale-[0.98] sm:w-auto sm:px-8 sm:py-4 sm:text-[13px] sm:tracking-[0.15em]"
          >
            VER GALERÍA
          </a>
        </div>
      </div>

      {/* Indicador de scroll (siempre debajo de los botones, también en pantallas bajas) */}
      <a
        data-hero
        href="#propiedad"
        aria-label="Bajar a la siguiente sección"
        className="hero-indicator relative z-10 mx-auto flex shrink-0 flex-col items-center gap-1.5 px-4 pb-4 pt-2 text-white/70 transition-colors hover:text-white sm:gap-2 sm:pb-8 sm:pt-3"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] sm:text-[10px]">Desplázate</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 motion-safe:animate-bounce sm:h-10 sm:w-10">
          <ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
      </a>
    </section>
  )
}
