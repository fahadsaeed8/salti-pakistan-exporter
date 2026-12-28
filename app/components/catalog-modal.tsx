'use client'

import { FormEvent, useEffect, useState } from 'react'
import { BrandName } from '@/app/components/brand-name'
import { brand } from '@/app/lib/brand'
import { openGmailCompose } from '@/app/lib/gmail'

const INTERESTS = [
  'Edible salt',
  'Salt lamps',
  'Candle holders',
  'Tiles, bricks & cooking slabs',
  'Bath & wellness',
  'Animal lick salt',
]

export default function CatalogModal() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [gmailUrl, setGmailUrl] = useState('')

  useEffect(() => {
    const dismissed =
      window.sessionStorage.getItem('salti-catalog-dismissed') ??
      window.sessionStorage.getItem('salty-catalog-dismissed')
    if (!dismissed) {
      const timer = window.setTimeout(() => setOpen(true), 900)
      const openCatalog = () => setOpen(true)
      window.addEventListener('salti-open-catalog', openCatalog)
      return () => {
        window.clearTimeout(timer)
        window.removeEventListener('salti-open-catalog', openCatalog)
      }
    }
    const openCatalog = () => setOpen(true)
    window.addEventListener('salti-open-catalog', openCatalog)
    return () => window.removeEventListener('salti-open-catalog', openCatalog)
  }, [])

  function close() {
    window.sessionStorage.setItem('salti-catalog-dismissed', '1')
    window.sessionStorage.removeItem('salty-catalog-dismissed')
    setOpen(false)
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const interests = form.getAll('interest').join(', ') || 'Not specified'
    const body = [
      `Name: ${form.get('name')}`,
      `Company: ${form.get('company')}`,
      `Email: ${form.get('email')}`,
      `Country: ${form.get('country')}`,
      `Phone / WhatsApp: ${form.get('phone') || 'Not specified'}`,
      `Interested in: ${interests}`,
      `Price-list updates: ${form.get('updates') ? 'Yes' : 'No'}`,
    ].join('\n')
    setGmailUrl(openGmailCompose(`${brand.name} catalog request`, body))
    setSent(true)
    window.sessionStorage.setItem('salti-catalog-dismissed', '1')
    window.sessionStorage.removeItem('salty-catalog-dismissed')
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-salt-deep/70 p-4 backdrop-blur-sm">
      <div className="grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-salt md:grid-cols-[0.9fr_1.1fr]">
        <div className="hidden bg-salt-deep p-8 text-white md:block">
          <p className="eyebrow text-salt-petal">Free product catalog</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">
            Request the <BrandName /> product sheet
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/75">
            Grades, packing options, and private-label notes for edible salt, lamps, candle holders,
            tiles, bath and wellness items, and animal lick salt. Sent to your business email as a PDF.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/85">
            <li>Photos, grades, and packing for the main product families</li>
            <li>Bulk, private label, and container-load notes</li>
            <li>How to request a written quotation</li>
          </ul>
        </div>
        <div className="relative overflow-y-auto p-6 md:p-8">
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 text-2xl leading-none text-salt-wine/60"
            aria-label="Close catalog form"
          >
            ×
          </button>
          {sent ? (
            <div className="py-10">
              <h3 className="font-display text-3xl text-salt-ink">Thank you</h3>
              <p className="mt-3 text-sm leading-7 text-salt-ink/70">
                Gmail should open with the catalog request addressed to {brand.email}. Send the email from Gmail to complete the request.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={gmailUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  Open Gmail
                </a>
                <button type="button" onClick={close} className="btn-outline">
                  Continue browsing
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm">
                  Your name *
                  <input required name="name" className="mt-1 w-full rounded-xl border border-salt-blush bg-salt-cream px-3 py-2 outline-none focus:border-salt-rose" />
                </label>
                <label className="text-sm">
                  Company *
                  <input required name="company" className="mt-1 w-full rounded-xl border border-salt-blush bg-salt-cream px-3 py-2 outline-none focus:border-salt-rose" />
                </label>
                <label className="text-sm">
                  Business email *
                  <input required type="email" name="email" className="mt-1 w-full rounded-xl border border-salt-blush bg-salt-cream px-3 py-2 outline-none focus:border-salt-rose" />
                </label>
                <label className="text-sm">
                  Country *
                  <input required name="country" className="mt-1 w-full rounded-xl border border-salt-blush bg-salt-cream px-3 py-2 outline-none focus:border-salt-rose" />
                </label>
              </div>
              <label className="block text-sm">
                Phone / WhatsApp (optional)
                <input name="phone" className="mt-1 w-full rounded-xl border border-salt-blush bg-salt-cream px-3 py-2 outline-none focus:border-salt-rose" />
              </label>
              <fieldset>
                <legend className="text-sm font-medium">Interested in (optional)</legend>
                <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                  {INTERESTS.map((item) => (
                    <label key={item} className="flex items-center gap-2">
                      <input type="checkbox" name="interest" value={item} />
                      {item}
                    </label>
                  ))}
                </div>
                <label className="mt-2 flex items-center gap-2 text-sm">
                  <input type="checkbox" name="updates" value="price-list" />
                  Send me occasional product and price-list updates
                </label>
              </fieldset>
              <button type="submit" className="btn-primary w-full">
                Email me the catalog
              </button>
              <p className="text-center text-xs text-salt-ink/55">
                We use your details only to send the catalog and reply to your inquiry.
              </p>
              <button type="button" onClick={close} className="mx-auto block text-xs uppercase tracking-[0.18em] text-salt-ink/45">
                No thanks, maybe later
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
