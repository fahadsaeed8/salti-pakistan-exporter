'use client'

import Link from 'next/link'
import QuoteForm from '@/app/components/quote-form'
import { useInquiry } from '@/app/components/inquiry-provider'

export default function InquiryPage() {
  const { items, removeItem, clear } = useInquiry()

  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">Inquiry list</p>
      <h1 className="mt-2 font-display text-5xl">Products ready for quotation</h1>
      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-salt">
          <p className="text-sm text-salt-ink/70">Your inquiry list is empty.</p>
          <Link href="/products" className="btn-primary mt-5">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-salt">
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.slug} className="flex items-center justify-between gap-3 border-b border-salt-blush pb-3">
                  <Link href={`/products/${item.slug}`} className="font-medium hover:text-salt-rose">
                    {item.name}
                  </Link>
                  <button type="button" className="text-sm text-salt-rose" onClick={() => removeItem(item.slug)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="mt-4 text-sm text-salt-ink/60" onClick={clear}>
              Clear list
            </button>
          </div>
          <QuoteForm />
        </div>
      )}
    </div>
  )
}
