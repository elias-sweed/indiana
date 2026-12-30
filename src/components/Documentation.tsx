import { ShieldCheck } from 'lucide-react'
import { ElectricCard } from './ElectricCard'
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

        <div
          data-reveal="scale"
          className="group mx-auto max-w-2xl transition-[translate] duration-300 hover:-translate-y-1"
        >
          <ElectricCard theme="dark">
            <div className="rounded-2xl border-l-4 border-[var(--dorado-champan)] bg-white p-6 shadow-sm transition-shadow duration-300 group-hover:shadow-lg sm:p-8">
              <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--dorado-champan)]">
                  <ShieldCheck className="h-7 w-7 text-[var(--bosque)]" strokeWidth={1.75} />
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--bosque)]">
                    Título de propiedad inscrito
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--oliva)]">
                    Respaldado en Registros Públicos. Esto garantiza la legalidad y seguridad de la
                    inversión.
                  </p>
                </div>
              </div>
            </div>
          </ElectricCard>
        </div>
      </div>
    </section>
  )
}
