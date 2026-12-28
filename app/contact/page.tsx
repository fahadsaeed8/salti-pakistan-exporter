import QuoteForm from '@/app/components/quote-form'
import { BrandName } from '@/app/components/brand-name'
import { brand } from '@/app/lib/brand'
import { gmailComposeUrl } from '@/app/lib/gmail'

export default function ContactPage() {
  return (
    <div className="section-wrap grid gap-10 py-12 md:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-2 font-display text-5xl">Request a <BrandName /> quotation</h1>
        <p className="mt-4 text-sm leading-7 text-salt-ink/75">
          Send product, packing, quantity, and destination port. The export desk replies by email or
          WhatsApp.
        </p>
        <div className="mt-8 space-y-3 text-sm">
          <p>
            Email:{' '}
            <a className="font-semibold text-salt-rose" href={gmailComposeUrl()} target="_blank" rel="noreferrer">
              {brand.email}
            </a>
          </p>
          <p>
            WhatsApp:{' '}
            <a className="font-semibold text-salt-rose" href={brand.whatsappHref}>
              {brand.whatsappDisplay}
            </a>
          </p>
          <p>Head Office: {`${brand.address}, ${brand.city}`}</p>
          <p>Supply: bulk, private label, and container loads</p>
          <p>Documents: prepared against the confirmed order</p>
        </div>
      </div>
      <QuoteForm />
    </div>
  )
}
