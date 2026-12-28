import Link from 'next/link'
import QuoteForm from '@/app/components/quote-form'
import { BrandName } from '@/app/components/brand-name'

const packs = [
  ['Edible salt', 'Stand-up pouches, pillow pouches, jars, shakers, and grinder bottles in buyer fill weights.'],
  ['Salt lamps', 'Gift boxes, sleeves, and carton marks for natural, USB, basket, and fancy-shape lamps.'],
  ['Bath and wellness', 'Jars, pouches, and amenity packs for bath salt, massage stones, and spa sets.'],
  ['Bulk private packing', '25 kg bags, jumbo bags, and palletised loads with buyer bag marks.'],
]

export default function PrivateLabelPage() {
  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">Private label</p>
      <h1 className="mt-2 max-w-3xl font-display text-5xl">Pack <BrandName /> pink salt under your brand</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-salt-ink/75">
        <BrandName /> prepares private-label lots for importers and brand owners. Share the pack
        style, fill weight, and artwork, then receive a written quotation before production.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {packs.map(([title, text]) => (
          <div key={title} className="rounded-3xl bg-white p-6 shadow-salt">
            <h2 className="font-display text-2xl">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-salt-ink/70">{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">What to send with the brief</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-salt-ink/75">
            <li>Product, grade, and grain or size</li>
            <li>Pack type and fill weight</li>
            <li>Artwork, language, and barcode</li>
            <li>Target quantity and destination port</li>
            <li>Carton marks and pallet preference</li>
          </ul>
          <Link href="/how-we-export" className="btn-outline mt-6">
            See export steps
          </Link>
        </div>
        <QuoteForm />
      </div>
    </div>
  )
}
