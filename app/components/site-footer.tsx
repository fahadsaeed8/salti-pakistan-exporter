import Link from 'next/link'
import BrandLogo from '@/app/components/brand-logo'
import { brand } from '@/app/lib/brand'
import { gmailComposeUrl } from '@/app/lib/gmail'

const quickLinks = [
  { href: '/products', label: 'Products' },
  { href: '/quotation', label: 'Start Your Inquiry' },
  { href: '/private-label', label: 'Private Label' },
  { href: '/how-we-export', label: 'How We Export' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.7 9.2H4V20h2.7V9.2ZM5.3 4C4.4 4 3.7 4.7 3.7 5.6S4.4 7.2 5.3 7.2 7 6.5 7 5.6 6.3 4 5.3 4ZM20 20h-2.7v-5.6c0-1.5-.5-2.5-1.8-2.5-1 0-1.5.7-1.8 1.3-.1.2-.1.6-.1.9V20H11V9.2h2.6v1.5c.4-.7 1.3-1.8 3.2-1.8 2.3 0 4.2 1.5 4.2 4.8V20Z"
      />
    </svg>
  )
}

export default function SiteFooter() {
  return (
    <footer className="mt-10 bg-salt-deep font-sans text-white">
      <div className="section-wrap py-12 md:py-14">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex rounded-2xl bg-white px-3 py-2">
              <BrandLogo />
            </div>
            <p className="mt-3 text-sm text-white/65">
              {brand.descriptor} · {brand.tagline}
            </p>
          </div>
          <Link href="/quotation" className="btn-primary w-fit">
            Request a quotation
          </Link>
        </div>

        <div className="grid gap-10 py-10 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-salt-petal">Head Office</p>
            <div className="mt-4 space-y-2 text-sm leading-6 text-white/75">
              <p>{`${brand.address}, ${brand.city}`}</p>
              <p>
                Email:{' '}
                <a href={gmailComposeUrl()} target="_blank" rel="noreferrer" className="text-white hover:text-salt-petal">
                  {brand.email}
                </a>
              </p>
              <p>
                Phone:{' '}
                <a href={`tel:${brand.phoneTel}`} className="text-white hover:text-salt-petal">
                  {brand.whatsappDisplay}
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a href={brand.whatsappHref} className="text-white hover:text-salt-petal">
                  {brand.whatsappDisplay}
                </a>
              </p>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <Link
                href="/contact"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-salt-rose"
              >
                <LinkedInIcon />
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-salt-petal">Quick Links</p>
            <div className="mt-4 grid gap-2 text-sm text-white/75">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href} className="w-fit hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-salt-petal">Export Inquiries</p>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Pink salt exporter – bulk, private label and full-container supply.
            </p>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Markets: Middle East, Far East, UK, Europe, Canada.
            </p>
            <Link href="/quotation" className="mt-5 inline-flex text-sm font-semibold text-salt-petal hover:text-white">
              Request a quotation →
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-wrap py-5 pb-24 text-center text-xs text-white/55 md:pb-5">
          <p>
            <strong className="font-semibold text-white">{brand.name}</strong> · {brand.descriptor} © {new Date().getFullYear()} · Lahore,
            Pakistan ·{' '}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>{' '}
            ·{' '}
            <Link href="/cookies" className="underline underline-offset-2 hover:text-white">
              Cookie Policy
            </Link>{' '}
            ·{' '}
            <Link href="/cookie-settings" className="underline underline-offset-2 hover:text-white">
              Cookie settings
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
