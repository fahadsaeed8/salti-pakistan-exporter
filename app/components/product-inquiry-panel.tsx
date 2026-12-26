'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import InquirySteps from '@/app/components/inquiry-steps'
import QuantityStepper from '@/app/components/quantity-stepper'
import { useInquiry } from '@/app/components/inquiry-provider'
import {
  bagCount,
  defaultQuantity,
  formatKg,
  moqLabel,
  netWeightKg,
  optionGroups,
} from '@/app/lib/inquiry-options'
import { Product } from '@/app/lib/products'

export default function ProductInquiryPanel({ product }: { product: Product }) {
  const { addItem } = useInquiry()
  const groups = useMemo(() => optionGroups(product), [product])
  const defaults = defaultQuantity(product)
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(groups.map((group) => [group.label, group.values[0]])),
  )
  const [quantity, setQuantity] = useState(defaults.quantity)

  const options = groups.map((group) => ({ label: group.label, value: selected[group.label] }))
  const weight = netWeightKg(quantity, defaults.unit)
  const bags = bagCount(quantity, defaults.unit, options)

  function add() {
    addItem({
      slug: product.slug,
      name: product.name,
      image: product.image,
      options,
      quantity,
      unit: defaults.unit,
    })
  }

  return (
    <div className="section-wrap py-8">
      <Link href="/quotation" className="text-sm font-semibold text-salt-rose">
        ← Back to products
      </Link>
      <div className="mt-4">
        <InquirySteps current={1} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-white">
            <Image src={product.image} alt={product.name} fill className="object-contain" priority />
          </div>
          <div className="mt-3 flex gap-3">
            <div className="relative h-20 w-20 overflow-hidden rounded-lg border border-salt-rose bg-white">
              <Image src={product.image} alt="" fill className="object-contain" />
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-sm leading-7 text-salt-ink/75">{product.summary}</p>

          <div className="mt-6 space-y-4">
            {groups.map((group) => (
              <label key={group.label} className="block text-sm font-semibold">
                Select {group.label}
                <select
                  value={selected[group.label]}
                  onChange={(event) =>
                    setSelected((current) => ({ ...current, [group.label]: event.target.value }))
                  }
                  className="mt-2 w-full rounded-md border border-salt-blush bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-salt-rose"
                >
                  {group.values.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-white px-4 py-3 text-sm text-salt-ink/75">
            <p>
              {options.map((option) => `${option.label}: ${option.value}`).join(' · ')}
            </p>
            <p className="mt-1">
              Unit: {defaults.unit}
              {weight != null && ` · Total net: ${formatKg(weight)}`}
              {bags != null && ` · Bags: ${bags.toLocaleString('en-US')}`}
            </p>
            <p className="mt-1">{moqLabel(product)}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} unit={defaults.unit} onChange={setQuantity} />
            <button type="button" className="btn-primary" onClick={add}>
              Add to inquiry
            </button>
          </div>
        </div>
      </div>

      <section className="mt-12 rounded-2xl bg-white p-6 md:p-8">
        <h2 className="font-display text-3xl">Product details</h2>
        <p className="mt-4 max-w-4xl text-sm leading-7 text-salt-ink/75">{product.description}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold">Grades and sizes</p>
            <ul className="mt-2 space-y-1 text-sm text-salt-ink/70">
              {product.grades.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Packing</p>
            <ul className="mt-2 space-y-1 text-sm text-salt-ink/70">
              {product.packing.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Uses</p>
            <ul className="mt-2 space-y-1 text-sm text-salt-ink/70">
              {product.uses.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="mt-6 space-y-1 text-sm text-salt-ink/70">
          {product.specs.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
