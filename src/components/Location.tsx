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
    <section id="ubicacion" className="bg-(--blanco-calido) py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p
            data-reveal="fade"
            className="mb-4 text-xs uppercase tracking-[0.2em] text-(--oliva)"
          >
            EN EL CENTRO DE TODO
          </p>
          <SectionTitle>UBICACIÓN PRIVILEGIADA</SectionTitle>
        </div>

        {/* Referencias cercanas */}
        <div className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {REFERENCES.map(({ name, detail, icon: Icon }) => (
            <div key={name} data-reveal className="group h-full transition-[translate] duration-300 hover:-translate-y-1">
              <ElectricCard>
                <div className="flex h-full flex-col rounded-2xl border border-(--dorado-champan)/15 bg-gradient-to-b from-[#1D3529] to-[#162920] p-6 shadow-lg shadow-black/15 transition-colors duration-300 group-hover:from-[#213D2F] group-hover:to-[#182E23]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-(--dorado-champan)/15 ring-1 ring-(--dorado-champan)/25">
                    <Icon className="h-6 w-6 text-(--dorado-champan)" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-[15px] font-semibold leading-snug text-white">{name}</h3>
                  <p className="mt-1 text-[13px] text-(--dorado-champan)/85">{detail}</p>
                </div>
              </ElectricCard>
            </div>
          ))}
        </div>

        {/* Mapa interactivo + fotos reales */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div data-reveal="left">
            <div className="mb-6 overflow-hidden rounded-2xl border border-(--bosque)/15 bg-white shadow-md">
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
                    className="h-95 w-full object-cover md:h-110"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-black/50 via-black/15 to-transparent p-3 pt-14">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-(--bosque) px-4 py-2.5 text-[12px] font-semibold uppercase tracking-widest text-white shadow-lg transition-transform duration-300 group-active:scale-95">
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
                  className="h-95 w-full md:h-110"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>

            <a
              href={location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-(--bosque) px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.15em] text-white shadow-sm transition-all hover:bg-[#1D3529] hover:shadow-md"
            >
              Ver mapa más grande
              <ExternalLink className="h-4 w-4 text-(--dorado-champan)" strokeWidth={2} />
            </a>
          </div>

          <div data-reveal="right" className="flex flex-col justify-between">
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-(--dorado-champan)">
                Indiana, Loreto
              </h3>

              <p className="mb-6 text-[15px] leading-relaxed text-(--text-secondary)">
                Indiana es un distrito de la provincia de Maynas, departamento de Loreto, en la
                región amazónica del Perú. Su entorno natural, el río y la vida local forman parte
                de la identidad de la zona.
              </p>

              <ul className="mb-8 grid grid-cols-2 gap-3 text-[14px]">
                {[
                  { label: 'Provincia', value: 'Maynas' },
                  { label: 'Departamento', value: 'Loreto' },
                  { label: 'Región', value: 'Amazónica' },
                  { label: 'País', value: 'Perú' },
                ].map(({ label, value }) => (
                  <li
                    key={label}
                    className="rounded-xl border border-(--bosque)/10 bg-white/80 px-4 py-3 shadow-xs"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-(--oliva)">
                      {label}
                    </span>
                    <span className="mt-0.5 block font-medium text-(--bosque)">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {districtPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="group overflow-hidden rounded-2xl shadow-md ring-1 ring-(--bosque)/10"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-60"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
