'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FormEvent, useMemo, useState } from 'react'
import InquirySteps from '@/app/components/inquiry-steps'
import QuantityStepper from '@/app/components/quantity-stepper'
import { useInquiry } from '@/app/components/inquiry-provider'
import { BrandName } from '@/app/components/brand-name'
import { brand } from '@/app/lib/brand'
import { openGmailCompose } from '@/app/lib/gmail'
import {
  bagCount,
  formatKg,
  moqLabel,
  netWeightKg,
  optionLine,
} from '@/app/lib/inquiry-options'
import { getProduct, products, quotationGroups } from '@/app/lib/products'

const countries = [
  'United Arab Emirates',
  'Saudi Arabia',
  'United Kingdom',
  'Germany',
  'Canada',
  'United States',
  'China',
  'Malaysia',
  'Other',
]

export default function InquiryPage() {
  const { items, ready, updateQuantity, removeItem, clear } = useInquiry()
  const [step, setStep] = useState(2)
  const [sent, setSent] = useState(false)
  const [gmailUrl, setGmailUrl] = useState('')

  const totalKg = useMemo(
    () => items.reduce((sum, item) => sum + (netWeightKg(item.quantity, item.unit) ?? 0), 0),
    [items],
  )

  const suggestions = products.filter((product) => !items.some((item) => item.slug === product.slug)).slice(0, 3)

  function onSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const lines = [
      `Name: ${form.get('name')}`,
      `Company: ${form.get('company')}`,
      `Email: ${form.get('email')}`,
      `Phone / WhatsApp: ${form.get('phone')}`,
      `Shipping terms: ${form.get('terms')}`,
      `Destination: ${form.get('country')}`,
      `Target price: ${form.get('price') || 'Not specified'}`,
      `Notes: ${form.get('notes') || 'None'}`,
      '',
      'Products:',
      ...items.map((item) => {
        const options = item.options.map((option) => `${option.label}: ${option.value}`).join(', ')
        return `- ${item.name} · ${item.quantity} ${item.unit}${options ? ` · ${options}` : ''}`
      }),
    ]
    setGmailUrl(openGmailCompose('Salty Pakistan inquiry', lines.join('\n')))
    setSent(true)
    setStep(4)
    clear()
  }

  if (!ready) {
    return (
      <div className="section-wrap py-12">
        <InquirySteps current={2} />
        <p className="mt-8 text-sm text-salt-ink/70">Loading your inquiry…</p>
      </div>
    )
  }

  if (sent) {
    return (
      <div className="section-wrap py-12">
        <InquirySteps current={4} />
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-salt">
          <h1 className="font-display text-4xl">Inquiry ready in Gmail</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-salt-ink/70">
            Gmail should open with your inquiry addressed to {brand.email}. Send that email so the{' '}
            <BrandName /> export desk can reply with price, packing, lead time, and the shipping term
            discussed for your order.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={gmailUrl} target="_blank" rel="noreferrer" className="btn-primary">
              Open Gmail
            </a>
            <Link href="/quotation" className="btn-outline">
              Browse products
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="section-wrap py-12">
        <InquirySteps current={1} />
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-salt">
          <h1 className="font-display text-4xl">Your inquiry is empty</h1>
          <p className="mt-3 text-sm text-salt-ink/70">Choose a product, set packing and quantity, then add it here.</p>
          <Link href="/quotation" className="btn-primary mt-5">
            Choose products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="section-wrap py-10">
      <p className="eyebrow">Your inquiry</p>
      <h1 className="mt-2 font-display text-4xl">
        {step === 2 ? 'Check packing and quantities, then send' : 'Destination and details'}
      </h1>
      <p className="mt-2 text-sm text-salt-ink/65">We will reply with a written quotation.</p>
      <div className="mt-5">
        <InquirySteps current={step} />
      </div>

      {step === 2 && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.7fr]">
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl bg-white shadow-salt">
              <div className="hidden grid-cols-[1.4fr_0.8fr] border-b border-salt-blush px-5 py-3 text-xs font-semibold uppercase tracking-wide text-salt-ink/50 md:grid">
                <span>Product</span>
                <span>Quantity</span>
              </div>
              {items.map((item) => {
                const product = getProduct(item.slug)
                const weight = netWeightKg(item.quantity, item.unit)
                const bags = bagCount(item.quantity, item.unit, item.options)
                return (
                  <div key={item.id} className="grid gap-4 border-b border-salt-blush px-5 py-5 md:grid-cols-[1.4fr_0.8fr]">
                    <div className="flex gap-4">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-salt-cream">
                        <Image src={item.image} alt={item.name} fill className="object-contain" />
                      </div>
                      <div>
                        <Link href={`/products/${item.slug}`} className="font-semibold hover:text-salt-rose">
                          {item.name}
                        </Link>
                        <p className="mt-1 text-sm text-salt-ink/65">Unit: {item.unit}</p>
                        {weight != null && <p className="text-sm text-salt-ink/65">Total net weight: {formatKg(weight)}</p>}
                        <p className="text-sm text-salt-ink/65">{optionLine(item.options)}</p>
                        {product && <p className="text-sm text-salt-ink/65">{moqLabel(product)}</p>}
                        {item.options.map((option) => (
                          <p key={option.label} className="text-sm text-salt-ink/65">
                            {option.label}: {option.value}
                          </p>
                        ))}
                      </div>
                    </div>
                    <div>
                      <QuantityStepper
                        value={item.quantity}
                        unit={item.unit}
                        onChange={(quantity) => updateQuantity(item.id, quantity)}
                      />
                      {weight != null && (
                        <p className="mt-2 text-xs text-salt-ink/55">
                          {formatKg(weight)}
                          {bags != null && ` · ${bags.toLocaleString('en-US')} bags`}
                        </p>
                      )}
                      <button
                        type="button"
                        className="mt-3 text-sm text-salt-rose"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-salt">
              <Link href="/quotation" className="text-sm font-semibold text-salt-rose">
                ← Continue browsing
              </Link>
              <p className="mt-4 text-sm font-semibold">Add more to this inquiry</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {quotationGroups.map((group) => (
                  <Link
                    key={group.id}
                    href={`/quotation#${group.id}`}
                    className="rounded-full border border-salt-blush px-3 py-1.5 text-xs font-semibold text-salt-wine"
                  >
                    {group.title} →
                  </Link>
                ))}
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {suggestions.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="flex items-center gap-3 rounded-xl border border-salt-blush p-3"
                  >
                    <span className="relative h-12 w-12 overflow-hidden rounded-md bg-salt-cream">
                      <Image src={product.image} alt={product.name} fill className="object-contain" />
                    </span>
                    <span className="text-sm font-medium">{product.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-2xl bg-white p-5 shadow-salt">
            <p className="font-semibold">
              {items.length} product{items.length === 1 ? '' : 's'}
              {totalKg > 0 && ` · ${formatKg(totalKg)} total net weight`}
            </p>
            <p className="mt-4 text-sm font-semibold">What happens next</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-salt-ink/70">
              <li>Send your inquiry</li>
              <li>We confirm the details and reply with a quotation</li>
              <li>FOB, CFR, or CIF can be discussed for the destination</li>
              <li>Samples are available; sample and courier cost are paid by the buyer</li>
            </ol>
            <button type="button" className="btn-primary mt-5 w-full" onClick={() => setStep(3)}>
              Proceed to inquiry
            </button>
            <p className="mt-4 text-sm text-salt-ink/65">
              Questions?{' '}
              <a className="font-semibold text-salt-rose" href={brand.whatsappHref}>
                WhatsApp {brand.whatsappDisplay}
              </a>
            </p>
          </aside>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={onSend} className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl bg-white p-6 shadow-salt">
            <h2 className="font-display text-3xl">Your details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Email address *
                <input required type="email" name="email" className="mt-2 w-full rounded-md border border-salt-blush px-3 py-2.5 font-normal outline-none focus:border-salt-rose" />
              </label>
              <label className="text-sm font-semibold">
                Phone / WhatsApp *
                <input required name="phone" placeholder="With country code" className="mt-2 w-full rounded-md border border-salt-blush px-3 py-2.5 font-normal outline-none focus:border-salt-rose" />
              </label>
              <label className="text-sm font-semibold">
                Your name *
                <input required name="name" className="mt-2 w-full rounded-md border border-salt-blush px-3 py-2.5 font-normal outline-none focus:border-salt-rose" />
              </label>
              <label className="text-sm font-semibold">
                Company name *
                <input required name="company" className="mt-2 w-full rounded-md border border-salt-blush px-3 py-2.5 font-normal outline-none focus:border-salt-rose" />
              </label>
            </div>

            <h2 className="mt-8 font-display text-3xl">Shipment details</h2>
            <p className="mt-4 text-sm font-semibold">Shipping terms *</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {['FOB', 'CFR', 'CIF', 'Not sure — please advise'].map((term) => (
                <label key={term} className="rounded-md border border-salt-blush px-3 py-2 text-sm">
                  <input required type="radio" name="terms" value={term} className="mr-2" />
                  {term}
                </label>
              ))}
            </div>
            <label className="mt-4 block text-sm font-semibold">
              Destination country *
              <select required name="country" defaultValue="" className="mt-2 w-full rounded-md border border-salt-blush px-3 py-2.5 font-normal outline-none focus:border-salt-rose">
                <option value="" disabled>
                  Select a country / region
                </option>
                {countries.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-sm font-semibold">
              Target price (optional)
              <input name="price" placeholder="e.g. USD per ton or per piece" className="mt-2 w-full rounded-md border border-salt-blush px-3 py-2.5 font-normal outline-none focus:border-salt-rose" />
            </label>
            <label className="mt-4 block text-sm font-semibold">
              Additional requirements (optional)
              <textarea
                name="notes"
                rows={4}
                placeholder="Private label, packing, delivery timing, documents, or certificates needed."
                className="mt-2 w-full rounded-md border border-salt-blush px-3 py-2.5 font-normal outline-none focus:border-salt-rose"
              />
            </label>
            <button type="button" className="mt-4 text-sm text-salt-rose" onClick={() => setStep(2)}>
              ← Back to packing and quantity
            </button>
          </div>

          <aside className="h-fit rounded-2xl bg-white p-5 shadow-salt">
            <h2 className="font-display text-3xl">Your order</h2>
            <div className="mt-4 space-y-4">
              {items.map((item) => {
                const weight = netWeightKg(item.quantity, item.unit)
                return (
                  <div key={item.id} className="border-b border-salt-blush pb-3 text-sm">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-salt-ink/65">Unit: {item.unit}</p>
                    {weight != null && <p className="text-salt-ink/65">Total net weight: {formatKg(weight)}</p>}
                    <p className="text-salt-ink/65">
                      {item.quantity} {item.unit}
                    </p>
                    {item.options.map((option) => (
                      <p key={option.label} className="text-salt-ink/65">
                        {option.label}: {option.value}
                      </p>
                    ))}
                  </div>
                )
              })}
            </div>
            <p className="mt-4 text-xs leading-5 text-salt-ink/55">
              The details you provide are used only to respond to this inquiry.
            </p>
            <button type="submit" className="btn-primary mt-4 w-full">
              Send inquiry
            </button>
          </aside>
        </form>
      )}
    </div>
  )
}
