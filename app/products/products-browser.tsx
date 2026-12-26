'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from '@/app/components/product-card'
import { products } from '@/app/lib/products'

export default function ProductsBrowser() {
  const searchParams = useSearchParams()
  const initial = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(initial)

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (!value) return products
    return products.filter((product) =>
      [product.name, product.category, product.summary, product.description, ...product.grades]
        .join(' ')
        .toLowerCase()
        .includes(value),
    )
  }, [query])

  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">Products</p>
      <h1 className="mt-2 font-display text-5xl">Salty Pakistan product range</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-salt-ink/70">
        Browse edible pink and black salt, rock lumps, lamps, candle holders, tiles, cooking slabs,
        bath items, lick salt, bulk lots, and private-label packs. Add items to the inquiry list,
        then send one quotation request.
      </p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products"
        className="mt-6 w-full max-w-md rounded-full border border-salt-blush bg-white px-4 py-3 text-sm outline-none focus:border-salt-rose"
      />
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-8 text-sm text-salt-ink/70">No products match that search.</p>
      )}
    </div>
  )
}
