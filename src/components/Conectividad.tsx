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
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
          {routes.map((route) => (
            <div
              key={route.label}
              data-reveal
              className="group h-full transition-[translate] duration-300 hover:-translate-y-1"
            >
              <ElectricCard>
                <div className="h-full rounded-2xl border-l-4 border-[var(--dorado-champan)] bg-white p-8 text-center shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bosque)]">
                    <Ship className="h-8 w-8 text-white" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-serif text-3xl font-bold text-[var(--bosque)]">
                    {route.minutes} min
                  </h3>

                  <p className="mt-1 text-[15px] font-medium text-[var(--bosque)]">{route.label}</p>
                  <p className="mt-2 text-[13px] text-[var(--oliva)]">{route.note}</p>
                </div>
              </ElectricCard>
            </div>
          ))}
        </div>

        {/* Proyecto futuro anunciado */}
        <div
          data-reveal="scale"
          className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-dashed border-[var(--bosque)]/25 bg-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr]">
            <div className="flex items-start gap-4 p-6 md:p-8">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--blanco-calido)]">
                <Route className="h-6 w-6 text-[var(--bosque)]" strokeWidth={1.75} />
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--dorado-champan)]">
                  Proyecto futuro anunciado
                </p>
                <h3 className="mb-2 text-[16px] font-medium text-[var(--bosque)]">
                  {connectivity.roadProject}
                </h3>
                <p className="text-[14px] leading-relaxed text-[var(--oliva)]">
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
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--bosque)]/85 to-transparent px-4 pb-3 pt-10 text-[11px] uppercase tracking-[0.18em] text-white">
                Puente Nanay · imagen referencial
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Vistas de la zona */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <figure className="relative h-56 md:h-auto">
            <img
              src="/images/frente_grifoo.jpg"
              alt="Esa pinta que ve ahí es del grifo César justo da al terreno"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--bosque)]/85 to-transparent px-4 pb-3 pt-10 text-[11px] uppercase tracking-[0.18em] text-white">
              Grifo César · área del terreno
            </figcaption>
          </figure>
          <figure className="relative h-56 md:h-auto">
            <img
              src="/images/grifoo.jpg"
              alt="La imagen grifoo es la que da al rio Porque ahí podrás decir que tiene vista al río Amazonas por estás ubicada frente a ella"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--bosque)]/85 to-transparent px-4 pb-3 pt-10 text-[11px] uppercase tracking-[0.18em] text-white">
              Río Amazonas · vista
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
