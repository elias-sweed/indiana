import type { ReactNode } from 'react'
import ScrollFloat from './ScrollFloat'

type TitleTone = 'forest' | 'light'
type TitleSize = 'xl' | 'sub'

interface SectionTitleProps {
  children: ReactNode
  tone?: TitleTone
  size?: TitleSize
  as?: 'h2' | 'h3'
  className?: string
}

const TONE: Record<TitleTone, string> = {
  forest: 'text-[var(--bosque)]',
  light: 'text-white',
}

const SIZE: Record<TitleSize, string> = {
  // En móvil se ajusta al ancho para que palabras largas (p. ej. TRANSPARENCIA) no se recorten
  xl: 'text-[clamp(1.5rem,8.6vw,2.25rem)] leading-[1.14] md:text-5xl',
  sub: 'text-2xl leading-[1.16] md:text-3xl',
}

/**
 * Título de sección con letras que flotan (React Bits ScrollFloat).
 * La animación se reproduce completa apenas el título asoma por el borde
 * inferior de la pantalla, para que se vea bien aunque se scrollee despacio.
 */
export const SectionTitle = ({
  children,
  tone = 'forest',
  size = 'xl',
  as = 'h2',
  className = '',
}: SectionTitleProps) => (
  <ScrollFloat
    as={as}
    effect="float"
    splitBy="chars"
    direction="up"
    order="start"
    fromColor="currentColor"
    animationDuration={0.9}
    ease="back.inOut(2)"
    scrollStart="top 95%"
    scrollEnd="bottom top"
    stagger={0.028}
    distance={120}
    stretch={2.3}
    scrub={false}
    containerClassName={`font-serif font-bold ${SIZE[size]} ${TONE[tone]} ${className}`.trim()}
  >
    {children}
  </ScrollFloat>
)
