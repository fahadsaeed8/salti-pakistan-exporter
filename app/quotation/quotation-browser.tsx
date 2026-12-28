'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import QuoteForm from '@/app/components/quote-form'
import { BrandName } from '@/app/components/brand-name'
import { useInquiry } from '@/app/components/inquiry-provider'
import { productMatchesQuery, products, quotationGroups } from '@/app/lib/products'
import { brand } from '@/app/lib/brand'
import { gmailComposeUrl } from '@/app/lib/gmail'

export default function QuotationBrowser() {
  const { items } = useInquiry()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (!value) return products
    return products.filter((product) => productMatchesQuery(product, value))
  }, [query])

  return (
    <div>
      <section className="bg-salt-deep text-white">
        <div className="section-wrap py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-salt-petal">Request a quotation</p>
          <h1 className="mt-3 font-display text-5xl">Start your inquiry</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/80">
            Choose products from the full <BrandName /> range, add them to the inquiry list, then send
            destination and packing details. The export desk replies by email with a written quotation.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ['1. Choose a product', 'Browse every group below and open the item you need.'],
              ['2. Add quantity details', 'Add items to the inquiry list, then note grade, packing, and quantity.'],
              ['3. Send the inquiry', 'Share the destination port. We reply with price, MOQ, packing, and lead time.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="font-semibold">{title}</p>
                <p className="mt-2 text-sm leading-6 text-white/75">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/70">
            Lamps, candle holders, bath items, and decor pieces can be combined in one shipment. Inquiry list:{' '}
            <Link href="/inquiry" className="font-semibold text-white underline">
              {items.length} selected
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="section-wrap py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the quotation catalog"
            className="w-full max-w-md rounded-full border border-salt-blush bg-white px-4 py-3 text-sm outline-none focus:border-salt-rose"
          />
          <p className="text-sm text-salt-ink/70">{filtered.length} products</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {quotationGroups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-full border border-salt-blush bg-white px-3 py-1.5 text-xs font-semibold text-salt-wine hover:border-salt-rose"
            >
              {group.title}
            </a>
          ))}
        </div>

        {quotationGroups.map((group) => {
          const groupProducts = filtered.filter((product) => product.category === group.category)
          if (groupProducts.length === 0) return null
          return (
            <section key={group.id} id={group.id} className="scroll-mt-28 pt-10">
              <h2 className="font-display text-3xl">{group.title}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-salt-ink/70">{group.text}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {groupProducts.map((product) => {
                  const added = items.some((item) => item.slug === product.slug)
                  return (
                    <article key={product.slug} className="overflow-hidden rounded-xl border border-[#eadfdc] bg-white">
                      <Link href={`/products/${product.slug}`} className="block">
                        <div className="relative h-52 bg-white">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 50vw, 25vw"
                          />
                        </div>
                        <h3 className="min-h-[3.5rem] px-3 pt-3 text-sm font-semibold leading-5 text-salt-ink">
                          {product.name}
                        </h3>
                      </Link>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-2 block w-full bg-salt-deep px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-salt-wine"
                      >
                        {added ? 'Added to inquiry' : 'Add to inquiry'}
                      </Link>
                    </article>
                  )
                })}
              </div>
            </section>
          )
        })}

        {filtered.length === 0 && (
          <p className="mt-8 text-sm text-salt-ink/70">No products match that search.</p>
        )}

        <section className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Send the inquiry</p>
            <h2 className="mt-2 font-display text-3xl">Need a written quotation?</h2>
            <p className="mt-3 text-sm leading-7 text-salt-ink/70">
              Add the selected products, destination port, and packing notes. You can also email{' '}
              <a className="font-semibold text-salt-rose" href={gmailComposeUrl()} target="_blank" rel="noreferrer">
                {brand.email}
              </a>
              .
            </p>
            <Link href="/inquiry" className="btn-outline mt-5">
              Open inquiry list
            </Link>
          </div>
          <QuoteForm />
        </section>
      </div>
    </div>
  )
}
