import { Camera, MessageCircle } from 'lucide-react'
import { propertyData } from '../data/property'

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#propiedad', label: 'La propiedad' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#galeria', label: 'Galería' },
]

export const Footer = () => {
  const { contact } = propertyData

  return (
    <footer className="bg-[var(--bosque)] py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4" data-reveal>
          <div>
            <h3 className="mb-4 font-serif text-xl font-bold text-white">INDIANA REAL ESTATE</h3>
            <p className="text-[14px] leading-relaxed text-white/60">
              Una oportunidad de inversión en el corazón de Loreto.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[13px] font-medium uppercase tracking-[0.2em] text-white/60">
              Navegación
            </h4>
            <nav>
              <ul className="grid grid-cols-2 gap-x-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-[13px] text-white/50 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="mb-4 text-[13px] font-medium uppercase tracking-[0.2em] text-white/60">
              Contactos
            </h4>
            <ul className="space-y-0 text-[13px] text-white/50">
              <li>
                <a
                  href={`https://wa.me/${contact.phone1}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-white"
                >
                  {contact.phone1}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contact.whatsapp1}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-white"
                >
                  {contact.whatsapp1}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contact.whatsapp2}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-white"
                >
                  {contact.whatsapp2}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[13px] font-medium uppercase tracking-[0.2em] text-white/60">
              Ubicación
            </h4>
            <p className="text-[13px] text-white/50">Indiana – Loreto, Perú</p>
          </div>
        </div>

        <div
          data-reveal="fade"
          className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row"
        >
          <p className="text-[12px] text-white/40">
            © {new Date().getFullYear()} Indiana Real Estate. Todos los derechos reservados.
          </p>

          <div className="flex gap-1">
            <a
              href={`https://wa.me/${contact.whatsapp1}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/5 hover:text-white"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Camera className="h-5 w-5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
