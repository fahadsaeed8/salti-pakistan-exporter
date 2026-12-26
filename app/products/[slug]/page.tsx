import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProductCard from '@/app/components/product-card'
import ProductInquiryPanel from '@/app/components/product-inquiry-panel'
import { getProduct, products } from '@/app/lib/products'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug)
  if (!product) notFound()

  const related = products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .slice(0, 4)
  const fallback = products.filter((item) => item.slug !== product.slug).slice(0, 4)
  const cards = related.length > 0 ? related : fallback

  return (
    <div>
      <ProductInquiryPanel product={product} />
      <div className="section-wrap pb-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl">Related products</h2>
          <Link href="/quotation" className="text-sm font-semibold text-salt-rose">
            See full catalog
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </div>
    </div>
  )
}
