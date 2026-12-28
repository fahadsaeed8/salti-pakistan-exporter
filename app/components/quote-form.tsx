'use client'

import { FormEvent, useState } from 'react'
import { brand } from '@/app/lib/brand'
import { openGmailCompose } from '@/app/lib/gmail'

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false)
  const [gmailUrl, setGmailUrl] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = [
      `Name: ${form.get('name')}`,
      `Company: ${form.get('company')}`,
      `Email: ${form.get('email')}`,
      `Country: ${form.get('country')}`,
      '',
      String(form.get('message') ?? ''),
    ].join('\n')
    setGmailUrl(openGmailCompose('Salty Pakistan quotation request', body))
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-salt">
        <h3 className="font-display text-3xl">Inquiry ready to send</h3>
        <p className="mt-3 text-sm leading-7 text-salt-ink/70">
          Gmail should open with the quotation details addressed to {brand.email}. Send the email from
          Gmail, or message the desk on WhatsApp.
        </p>
        <a href={gmailUrl} target="_blank" rel="noreferrer" className="btn-primary mt-6">
          Open Gmail
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 shadow-salt md:p-8">
      {!compact && (
        <>
          <p className="eyebrow">Request a quotation</p>
          <h2 className="mt-2 font-display text-3xl">Tell us what you need to import</h2>
        </>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <input required name="name" placeholder="Your name" className="rounded-xl border border-salt-blush bg-salt-cream px-3 py-3 text-sm outline-none focus:border-salt-rose" />
        <input required name="company" placeholder="Company" className="rounded-xl border border-salt-blush bg-salt-cream px-3 py-3 text-sm outline-none focus:border-salt-rose" />
        <input required type="email" name="email" placeholder="Business email" className="rounded-xl border border-salt-blush bg-salt-cream px-3 py-3 text-sm outline-none focus:border-salt-rose" />
        <input required name="country" placeholder="Country" className="rounded-xl border border-salt-blush bg-salt-cream px-3 py-3 text-sm outline-none focus:border-salt-rose" />
      </div>
      <textarea
        required
        name="message"
        rows={5}
        placeholder="Product, grade, packing, quantity, and destination"
        className="mt-4 w-full rounded-xl border border-salt-blush bg-salt-cream px-3 py-3 text-sm outline-none focus:border-salt-rose"
      />
      <button type="submit" className="btn-primary mt-4">
        Send inquiry
      </button>
    </form>
  )
}
