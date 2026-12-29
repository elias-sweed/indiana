import type { ReactNode } from 'react'
import ElectricBorder from './ElectricBorder'

// Borde eléctrico sutil en dorado champán.
// - `light`: se usa sobre fondos claros (el trazo es tinta dorada, nítido sobre blanco).
// - `dark`: se usa sobre fondos oscuros (el trazo es luz aditiva con halo cálido).
const LIGHT_BORDER = {
  color: '#B8842C',
  glowColor: '#C9963A',
  speed: 0.6,
  chaos: 0.25,
  spread: 0.12,
  thickness: 1.0,
  strands: 2,
  glow: 0.25,
  intensity: 2.4,
  // Sin arcos sueltos alrededor de la tarjeta: contorno limpio (al hacer clic sí salta una chispa)
  arcs: 0,
  flicker: 0.2,
  interactive: true,
  cursorRadius: 100,
  borderRadius: 16,
  offset: 2,
} as const

const DARK_BORDER = {
  color: '#F0C469',
  glowColor: '#D9A84A',
  speed: 0.6,
  chaos: 0.3,
  spread: 0.2,
  thickness: 1.2,
  strands: 2,
  glow: 0.85,
  intensity: 1.05,
  arcs: 0,
  flicker: 0.25,
  interactive: true,
  cursorRadius: 100,
  borderRadius: 16,
  offset: 2,
} as const

interface ElectricCardProps {
  children: ReactNode
  /** `light` para tarjetas sobre fondo claro; `dark` para tarjetas sobre fondo oscuro */
  theme?: 'light' | 'dark'
  className?: string
}

/** Envuelve una tarjeta con el borde eléctrico de React Bits en su versión sutil */
export const ElectricCard = ({ children, theme = 'light', className = '' }: ElectricCardProps) => (
  <ElectricBorder
    {...(theme === 'dark' ? DARK_BORDER : LIGHT_BORDER)}
    theme={theme}
    staticOnCoarse={theme === 'light'}
    className={`h-full ${className}`.trim()}
  >
    {children}
  </ElectricBorder>
)
