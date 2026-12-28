'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from '@/app/components/product-card'
import { BrandName } from '@/app/components/brand-name'
import { getProductLine, productMatchesLine, productMatchesQuery, products, quotationGroups } from '@/app/lib/products'

export default function ProductsBrowser() {
  const searchParams = useSearchParams()
  const line = searchParams.get('line') ?? ''
  const activeLine = getProductLine(line)
  const category = activeLine?.category ?? searchParams.get('category') ?? ''
  const [query, setQuery] = useState(searchParams.get('q') ?? '')

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '')
  }, [searchParams])

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesLine = productMatchesLine(product.slug, line)
      const matchesCategory = !category || product.category === category
      const matchesQuery = productMatchesQuery(product, value)
      return matchesLine && matchesCategory && matchesQuery
    })
  }, [category, line, query])

  const activeGroup = quotationGroups.find((group) => group.category === category)

  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">Products</p>
      <h1 className="mt-2 font-display text-5xl">
        {activeLine ? activeLine.label : activeGroup ? activeGroup.title : <><BrandName /> product range</>}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-salt-ink/70">
        Browse edible pink and black salt, rock lumps, lamps, candle holders, tiles, cooking tiles,
        bath items, and lick salt. Add items to the inquiry list, then send one quotation request.
      </p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products"
        className="mt-6 w-full max-w-md rounded-full border border-salt-blush bg-white px-4 py-3 text-sm outline-none focus:border-salt-rose"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href="/products"
          className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
            !category ? 'border-salt-rose bg-salt-rose text-white' : 'border-salt-blush bg-white text-salt-wine'
          }`}
        >
          All products
        </Link>
        {quotationGroups.map((group) => (
          <Link
            key={group.id}
            href={`/products?category=${encodeURIComponent(group.category)}`}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
              category === group.category
                ? 'border-salt-rose bg-salt-rose text-white'
                : 'border-salt-blush bg-white text-salt-wine'
            }`}
          >
            {group.title}
          </Link>
        ))}
      </div>
      <p className="mt-4 text-sm text-salt-ink/65">
        {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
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
