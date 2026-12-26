import Link from 'next/link'
import { brand } from '@/app/lib/brand'

const quickLinks = [
  { href: '/products', label: 'Products' },
  { href: '/quotation', label: 'Start Your Inquiry' },
  { href: '/private-label', label: 'Private Label' },
  { href: '/how-we-export', label: 'How We Export' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-salt-blush/80 bg-white text-salt-ink">
      <div className="section-wrap grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">Head Office</p>
          <div className="mt-4 space-y-1.5 text-sm leading-6 text-salt-ink/70">
            <p>{brand.name}</p>
            <p>{brand.origin}</p>
            <p>Pakistan</p>
            <p>
              Email:{' '}
              <a href={`mailto:${brand.email}`} className="hover:text-salt-rose">
                {brand.email}
              </a>
            </p>
            <p>
              Phone:{' '}
              <a href={`tel:${brand.phoneTel}`} className="hover:text-salt-rose">
                {brand.whatsappDisplay}
              </a>
            </p>
            <p>
              WhatsApp:{' '}
              <a href={brand.whatsappHref} className="hover:text-salt-rose">
                {brand.whatsappDisplay}
              </a>
            </p>
          </div>
        </div>
        <div>
          <p className="text-lg font-semibold">Quick Links</p>
          <div className="mt-4 space-y-1.5 text-sm leading-6 text-salt-ink/70">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block hover:text-salt-rose">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-lg font-semibold">Export Inquiries</p>
          <div className="mt-4 space-y-1.5 text-sm leading-6 text-salt-ink/70">
            <p>Pink salt exporter · bulk, private label</p>
            <p>and full-container supply.</p>
            <p>Markets: Middle East, Far East, UK, Europe,</p>
            <p>Canada.</p>
            <Link href="/quotation" className="mt-2 inline-block font-semibold text-salt-ink hover:text-salt-rose">
              Request a quotation →
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-salt-blush/80 py-4 text-center text-xs text-salt-ink/55">
        <p>
          {brand.name} © {new Date().getFullYear()} · Pakistan ·{' '}
          <Link href="/privacy" className="hover:text-salt-rose">
            Privacy Policy
          </Link>{' '}
          ·{' '}
          <Link href="/cookies" className="hover:text-salt-rose">
            Cookie Policy
          </Link>
        </p>
        <p className="mx-auto mt-2 max-w-5xl px-3">
          Product photos include Wikimedia Commons images by Olga Ernst, Danishmaqbool, Edoderoo,
          A.Savin, Poyraz 72, Miansari66, Sushant savla, Dawoodmajoka, Cantons-de-l&apos;Est,
          Khsalinas, and Nainblueblue under Creative Commons or public-domain terms, plus free stock
          photos from Pexels, Pixabay, and picjumbo, original Salty Pakistan catalog visuals, and
          Pakistan port, truck, and loading footage from Pexels.
        </p>
      </div>
    </footer>
  )
}
