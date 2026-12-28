import { brand } from '@/app/lib/brand'
import { gmailComposeUrl } from '@/app/lib/gmail'

export default function CookiesPage() {
  return (
    <div className="section-wrap max-w-3xl py-12">
      <p className="eyebrow">Cookie Policy</p>
      <h1 className="mt-2 font-display text-5xl">What this website stores</h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-salt-ink/75">
        <p>
          The inquiry list is saved in your browser so selected products stay available while you
          prepare a quotation request.
        </p>
        <p>
          The catalog form can remember that you closed it during the current visit, so it does not
          open again on every page.
        </p>
        <p>
          You can clear this stored data from your browser settings. Questions can be sent to{' '}
          <a className="font-semibold text-salt-rose" href={gmailComposeUrl()} target="_blank" rel="noreferrer">
            {brand.email}
          </a>
          .
        </p>
      </div>
    </div>
  )
}
