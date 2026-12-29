import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { SectionTitle } from './SectionTitle'

const VIDEO_SRC = '/videos/terreno.mp4'
const VIDEO_POSTER = '/images/portada.jpg'

export const Video = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    const video = videoRef.current
    if (!video) return
    video.play().catch(() => {
      // Si el navegador bloquea la reproducción automática, el usuario
      // puede usar los controles nativos del elemento <video>.
    })
  }

  return (
    <section id="video" className="relative overflow-hidden bg-[var(--blanco-calido)] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <p
            data-reveal="fade"
            className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--oliva)]"
          >
            RECORRIDO VISUAL
          </p>
          <SectionTitle>CONOCE EL TERRENO</SectionTitle>
        </div>

        <div
          data-reveal="scale"
          className="relative overflow-hidden rounded-2xl bg-[var(--bosque)] shadow-xl"
        >
          <video
            ref={videoRef}
            className="aspect-video h-full w-full object-cover"
            src={VIDEO_SRC}
            poster={VIDEO_POSTER}
            controls
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          >
            Tu navegador no soporta la reproducción de video HTML5.
          </video>

          {!isPlaying && (
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Reproducir video del terreno"
              className="group absolute inset-0 flex items-center justify-center bg-[var(--bosque)]/30 transition-colors hover:bg-[var(--bosque)]/15"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-[var(--bosque)] shadow-lg transition-transform duration-300 group-hover:scale-105">
                <Play className="ml-1 h-8 w-8" fill="currentColor" />
              </span>
            </button>
          )}
        </div>

        <div className="mt-10 text-center" data-reveal>
          <h3 className="mb-3 font-serif text-2xl font-bold text-[var(--bosque)] md:text-3xl">
            Recorrido visual por la propiedad
          </h3>
          <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-[var(--oliva)]">
            Explora las características principales del terreno en este video producido para
            la propiedad.
          </p>
        </div>
      </div>
    </section>
  )
}
