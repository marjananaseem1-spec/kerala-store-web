import { getWhatsAppNumber, getWhatsAppOrderUrl } from '../utils/whatsapp'

export function ContactPage() {
  const phone = getWhatsAppNumber()
  const displayPhone = phone.replace(/^(\d{2})(\d{5})(\d{5})$/, '+$1 $2 $3') || phone
  const waUrl = getWhatsAppOrderUrl(
    'Hello! I have a question about Kerala Heritage Boutique products.',
  )

  return (
    <main className="mx-auto max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold text-ink">Contact</h1>
      <p className="mt-3 text-muted">
        We are happy to help with sizing, hamper customisation, and bulk orders.
      </p>

      <div className="mt-10 space-y-6 rounded-3xl border border-cream-dark bg-white p-8 shadow-sm">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">WhatsApp</h2>
          <p className="mt-2 text-lg text-ink">{displayPhone}</p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            Chat on WhatsApp
          </a>
        </div>
        <div className="border-t border-cream-dark pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Visit</h2>
          <p className="mt-2 leading-relaxed text-muted">
            Sample showroom address — update this block for your business.
            <br />
            Kochi, Kerala, India
          </p>
        </div>
        <div className="border-t border-cream-dark pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Hours</h2>
          <p className="mt-2 text-muted">Mon–Sat, 10:00 – 19:00 IST</p>
        </div>
      </div>
    </main>
  )
}
