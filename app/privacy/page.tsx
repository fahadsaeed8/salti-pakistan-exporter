import { BrandName } from '@/app/components/brand-name'
import { brand } from '@/app/lib/brand'
import { gmailComposeUrl } from '@/app/lib/gmail'

export default function PrivacyPage() {
  return (
    <div className="section-wrap max-w-3xl py-12">
      <p className="eyebrow">Privacy Policy</p>
      <h1 className="mt-2 font-display text-5xl">How inquiry details are used</h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-salt-ink/75">
        <p>
          <BrandName /> uses the name, company, email, country, phone, and product details you send
          only to reply to your inquiry, prepare a quotation, or send the catalog you requested.
        </p>
        <p>
          Inquiry list items stay in your browser until you clear them. We do not sell inquiry
          details to other companies.
        </p>
        <p>
          For a privacy question, email{' '}
          <a className="font-semibold text-salt-rose" href={gmailComposeUrl()} target="_blank" rel="noreferrer">
            {brand.email}
          </a>
          .
        </p>
      </div>
    </div>
  )
}
