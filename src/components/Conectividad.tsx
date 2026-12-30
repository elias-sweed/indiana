import { Route, Ship } from 'lucide-react'
import { propertyData } from '../data/property'
import { ElectricCard } from './ElectricCard'
import { SectionTitle } from './SectionTitle'

export const Conectividad = () => {
  const { connectivity } = propertyData

  const routes = [
    {
      minutes: connectivity.toIquitosMinutes,
      label: 'Iquitos – Indiana',
      note: 'Aproximadamente, en deslizador',
    },
    {
      minutes: connectivity.toMazanMinutes,
      label: 'Iquitos – Mazán',
      note: 'Aproximadamente, según información referencial',
    },
  ]

  return (
    <section id="conectividad" className="bg-[var(--blanco-calido)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p
            data-reveal="fade"
            className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--oliva)]"
          >
            CONECTIVIDAD
          </p>
          <SectionTitle>CONEXIONES ESTRATÉGICAS</SectionTitle>
          <div
            data-reveal="scale"
            className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-[var(--dorado-champan)]/25 bg-gradient-to-br from-[#1D3529] to-[#14251D] text-left shadow-xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr]">
              <div className="flex items-start gap-4 p-6 md:p-8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--dorado-champan)]/15 ring-1 ring-[var(--dorado-champan)]/25">
                  <Route className="h-6 w-6 text-[var(--dorado-champan)]" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--dorado-champan)]">
                    Proyecto futuro anunciado
                  </p>
                  <h3 className="mb-2 font-serif text-lg font-bold leading-snug text-white">
                    {connectivity.roadProject}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-white/70">
                    Proyecto de infraestructura anunciado que, de concretarse, mejoraría la conexión
                    y accesibilidad a la zona. No constituye una obra terminada.
                  </p>
                </div>
              </div>

              <figure className="relative h-56 md:h-auto">
                <img
                  src="/videos/puente-nanay.jpg"
                  alt="Puente Nanay, imagen referencial del proyecto vial anunciado"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--bosque)]/90 via-[var(--bosque)]/45 to-transparent px-4 pb-3 pt-10 text-[11px] font-medium uppercase tracking-[0.18em] text-white">
                  Puente Nanay · imagen referencial
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {routes.map((route) => (
            <div
              key={route.label}
              data-reveal
              className="group h-full transition-[translate] duration-300 hover:-translate-y-1"
            >
              <ElectricCard>
                <div className="flex h-full flex-col items-center rounded-2xl border border-[var(--dorado-champan)]/15 bg-gradient-to-b from-[#1D3529] to-[#162920] p-8 text-center shadow-lg shadow-black/15 transition-colors duration-300 group-hover:from-[#213D2F] group-hover:to-[#182E23]">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--dorado-champan)]/15 ring-1 ring-[var(--dorado-champan)]/30">
                    <Ship className="h-8 w-8 text-[var(--dorado-champan)]" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-serif text-4xl font-bold text-white">
                    {route.minutes} min
                  </h3>

                  <p className="mt-2 text-[15px] font-semibold text-[var(--dorado-champan)]">
                    {route.label}
                  </p>
                  <p className="mt-2 text-[13px] text-white/65">{route.note}</p>
                </div>
              </ElectricCard>
            </div>
          ))}
        </div>

        {/* Vistas de la zona */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2">
          <figure className="group relative h-64 w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-[var(--bosque)]/10 md:h-[400px]">
            <img
              src="/images/frente_grifoo.png"
              alt="Referencia del frente del terreno en venta: vista del grifo César"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--bosque)]/90 via-[var(--bosque)]/45 to-transparent px-5 pb-4 pt-12 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-white">
              Frente del terreno en venta · grifo César
            </figcaption>
          </figure>
          <figure className="group relative h-64 w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-[var(--bosque)]/10 md:h-[400px]">
            <img
              src="/images/grifoo.png"
              alt="Vista al río Amazonas desde el terreno: ubicación frontal"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--bosque)]/90 via-[var(--bosque)]/45 to-transparent px-5 pb-4 pt-12 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-white">
              Vista al río Amazonas · ubicación frontal
            </figcaption>
          </figure>
        </div>
        {/* Ruta carretera */}
        <figure className="group relative mt-7 h-64 w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-[var(--bosque)]/10 md:h-[400px]">
          <img
            src="/images/carretera.jpg"
            alt="Ruta Mazán a Indiana por carretera"
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--bosque)]/90 via-[var(--bosque)]/45 to-transparent px-5 pb-4 pt-12 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-white">
            Mazán a Indiana por carretera 15 min
          </figcaption>
        </figure>
      </div>
    </section>
  )
}