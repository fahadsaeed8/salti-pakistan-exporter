import { Suspense } from 'react'
import ProductsBrowser from '@/app/products/products-browser'

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="section-wrap py-12">Loading products...</div>}>
      <ProductsBrowser />
    </Suspense>
  )
}
