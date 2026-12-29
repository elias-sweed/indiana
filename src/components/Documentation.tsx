import { ShieldCheck } from 'lucide-react'
import { propertyData } from '../data/property'
import { SectionTitle } from './SectionTitle'

export const Documentation = () => {
  return (
    <section id="documentacion" className="bg-[var(--bosque)] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p
            data-reveal="fade"
            className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--dorado-champan)]"
          >
            TRANSPARENCIA
          </p>
          <SectionTitle tone="light">TRANSPARENCIA Y RESPALDO</SectionTitle>
        </div>

        <div data-reveal="scale" className="mx-auto max-w-2xl rounded-2xl bg-white p-8">
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--dorado-champan)]">
              <ShieldCheck className="h-7 w-7 text-[var(--bosque)]" strokeWidth={1.75} />
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold text-[var(--bosque)]">
                Título de propiedad inscrito
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--oliva)]">
                {propertyData.registry}. Esto garantiza la legalidad y seguridad de la
                inversión.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
