'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import QuantityStepper from '@/app/components/quantity-stepper'
import { useInquiry } from '@/app/components/inquiry-provider'
import {
  bagCount,
  formatKg,
  netWeightKg,
  optionLine,
} from '@/app/lib/inquiry-options'
import { products } from '@/app/lib/products'

export default function InquiryDrawer() {
  const { items, drawerOpen, lastAddedId, closeDrawer, updateQuantity } = useInquiry()
  const pathname = usePathname()
  const closeDrawerRef = useRef(closeDrawer)
  closeDrawerRef.current = closeDrawer

  useEffect(() => {
    closeDrawerRef.current()
  }, [pathname])

  if (!drawerOpen) return null

  const focus = items.find((item) => item.id === lastAddedId) ?? items[items.length - 1]
  const suggestions = products
    .filter((product) => !items.some((item) => item.slug === product.slug))
    .slice(0, 3)

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        className="absolute inset-0 bg-black/35"
        aria-label="Close inquiry panel"
        onClick={closeDrawer}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-salt">
        <div className="flex items-start justify-between border-b border-salt-blush px-5 py-4">
          <div>
            <p className="text-lg font-semibold text-salt-wine">Added to your inquiry</p>
            <p className="text-sm text-salt-ink/60">
              {items.length} product{items.length === 1 ? '' : 's'} in your inquiry list
            </p>
          </div>
          <button type="button" className="text-2xl leading-none text-salt-ink/50" onClick={closeDrawer}>
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {focus && (
            <div className="rounded-2xl border border-salt-blush p-4">
              <div className="flex gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-salt-cream">
                  <Image src={focus.image} alt={focus.name} fill className="object-contain" />
                </div>
                <div>
                  <p className="font-semibold text-salt-ink">{focus.name}</p>
                  <p className="mt-1 text-xs text-salt-ink/60">{optionLine(focus.options)}</p>
                </div>
              </div>
              <div className="mt-4">
                <QuantityStepper
                  value={focus.quantity}
                  unit={focus.unit}
                  onChange={(quantity) => updateQuantity(focus.id, quantity)}
                />
              </div>
              {netWeightKg(focus.quantity, focus.unit) != null && (
                <p className="mt-3 text-sm text-salt-ink/70">
                  Total net weight: {formatKg(netWeightKg(focus.quantity, focus.unit) ?? 0)}
                  {bagCount(focus.quantity, focus.unit, focus.options) != null &&
                    ` · ${bagCount(focus.quantity, focus.unit, focus.options)?.toLocaleString('en-US')} bags`}
                </p>
              )}
            </div>
          )}

          <p className="mt-4 text-sm leading-6 text-salt-ink/65">
            Next, review packing and quantities, then add destination and send. We will reply with a quotation.
          </p>

          {suggestions.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-semibold">Buyers often also ask about</p>
              <ul className="mt-3 space-y-3">
                {suggestions.map((product) => (
                  <li key={product.slug} className="flex items-center justify-between gap-3">
                    <Link href={`/products/${product.slug}`} className="flex items-center gap-3">
                      <span className="relative h-12 w-12 overflow-hidden rounded-md bg-salt-cream">
                        <Image src={product.image} alt={product.name} fill className="object-contain" />
                      </span>
                      <span className="text-sm font-medium">{product.name}</span>
                    </Link>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-xs font-semibold text-salt-rose"
                    >
                      Add to inquiry →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-salt-blush p-4">
          <button type="button" className="btn-outline" onClick={closeDrawer}>
            Keep browsing
          </button>
          <Link href="/inquiry" className="btn-primary">
            Review & send
          </Link>
        </div>
      </aside>
    </div>
  )
}
