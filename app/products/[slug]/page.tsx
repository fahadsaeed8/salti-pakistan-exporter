import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProductCard from '@/app/components/product-card'
import { getProduct, products } from '@/app/lib/products'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug)
  if (!product) notFound()

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3)

  return (
    <div className="section-wrap py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-white">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div>
          <p className="eyebrow">{product.category}</p>
          <h1 className="mt-2 font-display text-5xl">{product.name}</h1>
          <p className="mt-4 text-sm leading-7 text-salt-ink/75">{product.description}</p>
          <ul className="mt-4 space-y-1 text-sm text-salt-ink/70">
            {product.specs.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold">Grades</p>
              <ul className="mt-2 space-y-1 text-sm text-salt-ink/70">
                {product.grades.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold">Packing</p>
              <ul className="mt-2 space-y-1 text-sm text-salt-ink/70">
                {product.packing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold">Uses</p>
              <ul className="mt-2 space-y-1 text-sm text-salt-ink/70">
                {product.uses.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Request a quote
            </Link>
            <Link href="/inquiry" className="btn-outline">
              Open inquiry list
            </Link>
          </div>
        </div>
      </div>
      <h2 className="mt-16 font-display text-3xl">More products</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {related.map((item) => (
          <ProductCard key={item.slug} product={item} />
        ))}
      </div>
    </div>
  )
}
