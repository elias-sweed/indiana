import { Camera, MapPin, MessageCircle, Phone } from 'lucide-react'
import { propertyData } from '../data/property'

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#propiedad', label: 'La propiedad' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#galeria', label: 'Galería' },
]

export const Footer = () => {
  const { contacts, street, district } = propertyData

  return (
    <footer className="border-t border-[var(--dorado-champan)]/20 bg-[#0F1D16] pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4" data-reveal>
          <div>
            <h3 className="leading-none text-white">
              <span className="block font-serif text-xl font-bold tracking-[0.2em]">INDIANA</span>
              <span className="mt-1.5 block font-sans text-[10px] font-normal tracking-[0.35em] text-[var(--dorado-champan)]">
                REAL ESTATE
              </span>
            </h3>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/60">
              Una oportunidad de inversión en el corazón de Loreto.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--dorado-champan)]">
              Navegación
            </h4>
            <nav>
              <ul className="grid grid-cols-2 gap-x-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-[13px] text-white/65 transition-colors hover:text-[var(--dorado-champan)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--dorado-champan)]">
              Contactos
            </h4>
            <ul className="space-y-0 text-[13px] text-white/75">
              {contacts.map((item) => (
                <li key={item.whatsapp}>
                  <a
                    href={`https://wa.me/${item.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap transition-colors hover:text-[var(--dorado-champan)]"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-[var(--dorado-champan)]/70 transition-colors group-hover:text-[var(--dorado-champan)]"
                      strokeWidth={1.75}
                    />
                    {item.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--dorado-champan)]">
              Ubicación
            </h4>
            <div className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/65">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dorado-champan)]/80"
                strokeWidth={1.75}
              />
              <div>
                <p className="font-medium text-white/85">{district} – Loreto, Perú</p>
                <p className="mt-0.5 text-white/55">{street}</p>
              </div>
            </div>
          </div>
        </div>

        <div
          data-reveal="fade"
          className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row"
        >
          <p className="text-[12px] text-white/45">
            © {new Date().getFullYear()} Indiana Real Estate. Todos los derechos reservados.
          </p>

          <div className="flex gap-2.5">
            <a
              href={`https://wa.me/${contacts[0].whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/65 transition-colors hover:border-[var(--dorado-champan)]/50 hover:bg-[var(--dorado-champan)]/10 hover:text-[var(--dorado-champan)]"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/65 transition-colors hover:border-[var(--dorado-champan)]/50 hover:bg-[var(--dorado-champan)]/10 hover:text-[var(--dorado-champan)]"
            >
              <Camera className="h-5 w-5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
