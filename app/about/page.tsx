import Image from 'next/image'
import Link from 'next/link'
import { BrandName, BrandText } from '@/app/components/brand-name'
import { exportRegions, qualityPoints } from '@/app/lib/content'

export default function AboutPage() {
  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">About</p>
      <h1 className="mt-2 max-w-3xl font-display text-5xl"><BrandName /> packs pink salt for world buyers</h1>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
        <div className="relative min-h-[340px] overflow-hidden rounded-3xl">
          <Image src="/images/export/salt-packing.jpg" alt="Workers packing pink salt slabs in Pakistan" fill className="object-cover" />
        </div>
        <div className="space-y-4 text-sm leading-7 text-salt-ink/75">
          <p>
            <BrandName /> is a pink salt export desk working from Pakistan. The range
            covers edible pink and black salt, rock lumps, lamps, tiles, bricks, cooking slabs,
            candle holders, bath and wellness items, and animal lick salt.
          </p>
          <p>
            Buyers usually come for wholesale lots, private-label packing, or a mixed export order.
            Grade and packing are confirmed first, then a written quotation is issued.
          </p>
          <p>
            The website is built for importers, distributors, spa brands, and retail packers who want
            one place to review products and send an inquiry.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          ['Why Salti Pakistan salt', 'Salti Pakistan supplies natural rock salt from Pakistan’s Salt Range, used for cooking, decor, spa, and farm supply.'],
          ['How orders are handled', 'Each inquiry is matched to grade, packing, and destination before production and loading are planned.'],
          ['Who we supply', 'Importers, wholesalers, distributors, spa brands, and private-label retailers.'],
        ].map(([title, text]) => (
          <div key={title} className="rounded-3xl bg-white p-6 shadow-salt">
            <h2 className="font-display text-2xl"><BrandText text={title} /></h2>
            <p className="mt-3 text-sm leading-7 text-salt-ink/70"><BrandText text={text} /></p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Quality and packing checks</h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-salt-ink/75">
            {qualityPoints.map((point) => (
              <li key={point}>• {point}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl">Markets we supply</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {exportRegions.map((region) => (
              <span key={region} className="rounded-full bg-white px-4 py-2 text-sm shadow-salt">
                {region}
              </span>
            ))}
          </div>
          <Link href="/contact" className="btn-primary mt-8">
            Contact the export desk
          </Link>
        </div>
      </div>
    </div>
  )
}
