import { MessageCircle, Phone } from 'lucide-react'
import { propertyData } from '../data/property'
import { ElectricCard } from './ElectricCard'
import { SectionTitle } from './SectionTitle'

export const Contacto = () => {
  const { contact } = propertyData

  const contacts = [
    {
      phone: contact.phone1,
      whatsapp: contact.whatsapp1,
      action: 'CONTACTAR POR WHATSAPP',
    },
    {
      phone: contact.phone2,
      whatsapp: contact.whatsapp2,
      action: 'SOLICITAR INFORMACIÓN',
    },
  ]

  return (
    <section id="contacto" className="bg-[var(--bosque)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative z-10">
          <div className="mb-16 text-center">
            <p
              data-reveal="fade"
              className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--dorado-champan)]"
            >
              EL SIGUIENTE PASO
            </p>
            <SectionTitle tone="light">EL SIGUIENTE PASO ES CONOCERLO</SectionTitle>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/60">
              Solicita más información sobre esta propiedad y coordina una visita.
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
            {contacts.map((item, index) => (
              <div
                key={item.whatsapp}
                data-reveal
                className="group h-full transition-[translate] duration-300 hover:-translate-y-1"
              >
                <ElectricCard theme="dark">
                  <div className="flex h-full flex-col rounded-2xl border-l-4 border-[var(--dorado-champan)] bg-white p-6 shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                    <div className="mb-5 flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--blanco-calido)]">
                        <MessageCircle className="h-5 w-5 text-[var(--bosque)]" strokeWidth={1.75} />
                      </div>
                      <div>
                        <p className="text-[14px] font-medium text-[var(--bosque)]">WhatsApp</p>
                        <p className="text-[12px] uppercase tracking-wider text-[var(--oliva)]">
                          {item.phone}
                        </p>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${item.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        index === 0
                          ? 'mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--dorado-champan)] px-6 py-3.5 text-[13px] font-semibold tracking-[0.12em] text-[var(--bosque)] transition-opacity hover:opacity-90'
                          : 'mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-full border-2 border-[var(--dorado-champan)] px-6 py-3.5 text-[13px] font-semibold tracking-[0.12em] text-[var(--bosque)] transition-colors hover:bg-[var(--dorado-champan)]/10'
                      }
                    >
                      {item.action}
                    </a>
                  </div>
                </ElectricCard>
              </div>
            ))}
          </div>

          {/* Un solo título para ambos números */}
          <div className="mt-12 border-t border-white/10 pt-12 text-center" data-reveal>
            <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-[var(--dorado-champan)]">
              Atención directa
            </p>
            <SectionTitle as="h3" size="sub" tone="light">
              Contáctate con estos números
            </SectionTitle>

            <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
              {contacts.map((item) => (
                <a
                  key={item.phone}
                  href={`tel:+${item.whatsapp}`}
                  className="group inline-flex min-h-11 items-center gap-3 py-1.5 text-white transition-colors hover:text-[var(--dorado-champan)]"
                >
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--dorado-champan)] transition-colors group-hover:border-[var(--dorado-champan)]">
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="font-serif text-2xl font-bold tracking-wide md:text-3xl">
                    {item.phone}
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-5 text-[13px] text-white/45">
              Llámanos o escríbenos por WhatsApp; te atenderemos con gusto.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
