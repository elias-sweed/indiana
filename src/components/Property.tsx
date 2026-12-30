import { FileCheck2, Grid2x2, MapPin, Milestone } from 'lucide-react'
import { propertyData } from '../data/property'
import { ElectricCard } from './ElectricCard'
import { SectionTitle } from './SectionTitle'

const FEATURES = [
  { label: 'Distrito', value: propertyData.district, icon: MapPin },
  { label: 'Calle', value: propertyData.street, icon: Milestone },
  { label: 'Propiedad', value: propertyData.lot, icon: Grid2x2 },
  { label: 'Legal', value: propertyData.registry, icon: FileCheck2 },
]

export const Property = () => {
  return (
    <section id="propiedad" className="bg-[var(--blanco-calido)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p
            data-reveal="fade"
            className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--oliva)]"
          >
            UN ESPACIO. MÚLTIPLES POSIBILIDADES
          </p>
          <SectionTitle>TU PRÓXIMA INVERSIÓN ESTÁ EN INDIANA</SectionTitle>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              data-reveal
              className="group h-full transition-[translate] duration-300 hover:-translate-y-1"
            >
              <ElectricCard>
                <div className="flex h-full flex-col rounded-2xl border border-[var(--dorado-champan)]/15 bg-gradient-to-b from-[#1D3529] to-[#162920] p-6 shadow-lg shadow-black/15 transition-colors duration-300 group-hover:from-[#213D2F] group-hover:to-[#182E23]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--dorado-champan)]/15 ring-1 ring-[var(--dorado-champan)]/25">
                    <Icon className="h-6 w-6 text-[var(--dorado-champan)]" strokeWidth={1.75} />
                  </div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--dorado-champan)]">
                    {label}
                  </p>
                  <p className="text-[15px] font-medium leading-snug text-white">{value}</p>
                </div>
              </ElectricCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
