'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/app/lib/products'
import { useInquiry } from '@/app/components/inquiry-provider'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useInquiry()
  const added = items.some((item) => item.slug === product.slug)

  return (
    <article className="overflow-hidden rounded-xl border border-[#eadfdc] bg-white">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative h-80 bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={
              product.slug === 'tealight-holder' ||
              product.slug === 'salt-bricks' ||
              product.slug === 'salt-tiles' ||
              product.slug === 'massage-stone'
                ? 'object-contain'
                : 'object-cover'
            }
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="px-4 pt-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-salt-rose">{product.category}</p>
          <h3 className="mt-1 text-lg font-semibold leading-6 text-salt-ink">{product.name}</h3>
          <p className="mt-1 text-sm leading-5 text-salt-ink/65">{product.summary}</p>
        </div>
      </Link>
      <div className="flex gap-2 px-4 pb-3 pt-2">
        <Link href={`/products/${product.slug}`} className="btn-outline px-4 py-1.5 text-sm">
          Details
        </Link>
        <button
          type="button"
          className="btn-primary px-4 py-1.5 text-sm"
          onClick={() => addItem({ slug: product.slug, name: product.name })}
        >
          {added ? 'Added' : 'Add to inquiry'}
        </button>
      </div>
    </article>
  )
}
