import type { ReactNode } from 'react'
import ElectricBorder from './ElectricBorder'

// Borde eléctrico sutil en dorado champán.
// - `light`: se usa sobre fondos claros (el trazo es tinta dorada, nítido sobre blanco).
// - `dark`: se usa sobre fondos oscuros (el trazo es luz aditiva con halo cálido).
const LIGHT_BORDER = {
  color: '#B8842C',
  glowColor: '#D4A853',
  speed: 1.05,
  chaos: 0.72,
  spread: 0.75,
  thickness: 1.25,
  strands: 4,
  glow: 0.45,
  intensity: 2.3,
  arcs: 2,
  flicker: 0.55,
  interactive: true,
  cursorRadius: 110,
  borderRadius: 16,
  offset: 3,
} as const

const DARK_BORDER = {
  color: '#F5C96B',
  glowColor: '#D4A853',
  speed: 1.1,
  chaos: 0.75,
  spread: 0.8,
  thickness: 1.35,
  strands: 4,
  glow: 1.15,
  intensity: 1.15,
  arcs: 2,
  flicker: 0.6,
  interactive: true,
  cursorRadius: 110,
  borderRadius: 16,
  offset: 3,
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
