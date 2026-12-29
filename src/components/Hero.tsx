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
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--bosque)]"
    >
      {/* Portada: imagen final + video con zoom de entrada */}
      <div data-hero-bg className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${propertyData.heroImage}")` }}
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

      {/* Contenido */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-24 pt-32 text-center">
        <p
          data-hero
          className="mb-6 text-[11px] uppercase tracking-[0.3em] text-white/70 md:text-xs"
        >
          UNA OPORTUNIDAD EN EL CORAZÓN DE LORETO
        </p>

        <h1
          data-hero
          className="mb-6 font-serif text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          TU PRÓXIMA INVERSIÓN ESTÁ EN INDIANA
        </h1>

        <p data-hero className="mx-auto mb-10 max-w-2xl text-base text-white/70 md:text-lg">
          Terreno ubicado en Calle Malecón San José, Indiana – Loreto.
        </p>

        <div data-hero className="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#propiedad"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-[13px] font-semibold tracking-[0.15em] text-[var(--bosque)] transition-colors hover:bg-[var(--blanco-calido)]"
          >
            DESCUBRIR LA PROPIEDAD
          </a>
          <a
            href="#galeria"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/40 px-8 py-4 text-[13px] font-semibold tracking-[0.15em] text-white transition-colors hover:bg-white/10"
          >
            VER GALERÍA
          </a>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        data-hero
        href="#propiedad"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-colors hover:text-white"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Desplázate</span>
        <span className="flex h-10 w-10 animate-bounce items-center justify-center rounded-full border border-white/30">
          <ArrowDown className="h-4 w-4" />
        </span>
      </a>
    </section>
  )
}
