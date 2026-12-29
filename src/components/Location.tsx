import { useEffect, useState } from 'react'
import { Church, ExternalLink, Fuel, Hotel, Landmark, Store } from 'lucide-react'
import { propertyData } from '../data/property'
import { ElectricCard } from './ElectricCard'
import { SectionTitle } from './SectionTitle'

// En teléfonos y pantallas estrechas se muestra una vista previa estática del mapa:
// el iframe de OpenStreetMap no se adapta bien a móvil y además ahorra peticiones externas
const STATIC_MAP_QUERY = '(pointer: coarse), (max-width: 767px)'

const REFERENCES = [
  { name: 'Iglesia Pentecostés', detail: 'Referencia religiosa', icon: Church },
  { name: 'Municipalidad y plaza', detail: 'Centro administrativo', icon: Landmark },
  { name: 'Mercado Municipal', detail: 'Centro de abastos', icon: Store },
  { name: 'Hotel Municipal', detail: 'Alojamiento local', icon: Hotel },
  { name: 'Grifo flotante César', detail: 'Servicio de combustible', icon: Fuel },
]

export const Location = () => {
  const { location, districtPhotos } = propertyData
  const [staticMap, setStaticMap] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(STATIC_MAP_QUERY).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(STATIC_MAP_QUERY)
    const sync = () => setStaticMap(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return (
    <section id="ubicacion" className="bg-[var(--blanco-calido)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p
            data-reveal="fade"
            className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--oliva)]"
          >
            EN EL CENTRO DE TODO
          </p>
          <SectionTitle>UBICACIÓN PRIVILEGIADA</SectionTitle>
        </div>

        {/* Referencias cercanas */}
        <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {REFERENCES.map(({ name, detail, icon: Icon }) => (
            <div key={name} data-reveal className="group h-full transition-[translate] duration-300 hover:-translate-y-1">
              <ElectricCard>
                <div className="h-full rounded-2xl border-l-4 border-[var(--dorado-champan)] bg-white p-6 shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--blanco-calido)]">
                    <Icon className="h-6 w-6 text-[var(--bosque)]" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-[15px] font-medium leading-snug text-[var(--bosque)]">{name}</h3>
                  <p className="mt-1 text-sm text-[var(--oliva)]">{detail}</p>
                </div>
              </ElectricCard>
            </div>
          ))}
        </div>

        {/* Mapa interactivo + fotos reales */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div data-reveal="left">
            <div className="mb-6 overflow-hidden rounded-2xl border border-[var(--bosque)]/10 bg-white shadow-sm">
              {staticMap ? (
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir la ubicación de Indiana, Loreto en el mapa"
                  className="group relative block"
                >
                  <img
                    src="/images/mapa-indiana.jpg"
                    alt="Mapa de Indiana, Loreto, Perú, con la ubicación del terreno junto al río Amazonas"
                    width={1020}
                    height={1140}
                    loading="lazy"
                    decoding="async"
                    className="h-[380px] w-full object-cover md:h-[440px]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/50 via-black/15 to-transparent p-3 pt-14">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--bosque)] px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-white shadow-lg transition-transform duration-300 group-active:scale-95">
                      Abrir mapa
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    <span className="whitespace-nowrap pb-1 text-[10px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                      © OpenStreetMap
                    </span>
                  </span>
                </a>
              ) : (
                <iframe
                  title="Ubicación de Indiana, Loreto en el mapa"
                  src={location.embedUrl}
                  className="h-[380px] w-full md:h-[440px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>

            <a
              href={location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--bosque)] px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
            >
              Ver mapa más grande
            </a>
          </div>

          <div data-reveal="right">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--oliva)]">
              Indiana, Loreto
            </h3>

            <p className="mb-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Indiana es un distrito de la provincia de Maynas, departamento de Loreto, en la
              región amazónica del Perú. Su entorno natural, el río y la vida local forman parte
              de la identidad de la zona.
            </p>

            <ul className="mb-8 grid grid-cols-2 gap-x-6 gap-y-3 text-[14px] text-[var(--oliva)]">
              <li>
                <strong className="text-[var(--bosque)]">Provincia:</strong> Maynas
              </li>
              <li>
                <strong className="text-[var(--bosque)]">Departamento:</strong> Loreto
              </li>
              <li>
                <strong className="text-[var(--bosque)]">Región:</strong> Amazónica
              </li>
              <li>
                <strong className="text-[var(--bosque)]">País:</strong> Perú
              </li>
            </ul>

            <div className="grid grid-cols-2 gap-4">
              {districtPhotos.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-52 w-full rounded-2xl object-cover md:h-60"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
