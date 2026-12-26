import Image from 'next/image'
import Link from 'next/link'
import CatalogButton from '@/app/components/catalog-button'
import ExportReel from '@/app/components/export-reel'
import ProductCard from '@/app/components/product-card'
import QuoteForm from '@/app/components/quote-form'
import { exportRegions, exportSteps, faqs, qualityPoints, shipmentSteps } from '@/app/lib/content'
import { productCategories, products } from '@/app/lib/products'

const stats = [
  ['60', 'Catalog products'],
  ['6', 'Product families'],
  ['6', 'Export regions'],
  ['OEM', 'Private label'],
]

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#1a1214] text-white">
        <Image
          src="/images/hero-salt-wall.jpg"
          alt="Dark pink salt rock wall"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/35" />
        <div className="section-wrap relative grid items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-salt-petal">
              Looking for a pink salt manufacturer or exporter?
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-6xl">
              Pink Salt Exporter From Pakistan
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/85">
              Salty Pakistan supplies bulk, private-label, and full-container loads of pink salt,
              salt lamps, and salt products for importers and distributors in the Middle East, Far
              East, UK, Europe, and Canada.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quotation"
                className="inline-flex items-center justify-center rounded-md bg-salt-rose px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-salt-wine"
              >
                Request a quotation
              </Link>
              <CatalogButton className="inline-flex items-center justify-center rounded-md border border-white/80 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/10">
                Get our catalog
              </CatalogButton>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm lg:ml-auto lg:mr-0">
            <ExportReel variant="hero" />
          </div>
        </div>
      </section>

      <section className="section-wrap grid items-center gap-10 py-16 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative h-48 overflow-hidden rounded-3xl md:h-64">
            <Image src="/images/categories/edible-salt.jpg" alt="Edible pink salt" fill className="object-cover" />
          </div>
          <div className="relative mt-8 h-48 overflow-hidden rounded-3xl md:h-64">
            <Image src="/images/categories/salt-lamp.jpg" alt="Salt lamp" fill className="object-cover" />
          </div>
          <div className="relative h-48 overflow-hidden rounded-3xl md:h-64">
            <Image src="/images/categories/animal-lick.jpg" alt="Animal lick salt" fill className="object-cover" />
          </div>
          <div className="relative mt-8 h-48 overflow-hidden rounded-3xl md:h-64">
            <Image src="/images/export/salt-packing.jpg" alt="Pink salt slabs packed in Pakistan" fill className="object-cover" />
          </div>
        </div>
        <div>
          <p className="eyebrow">About Salty Pakistan</p>
          <h2 className="mt-3 font-display text-4xl">Packed in Pakistan for importers and private-label brands</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-salt-ink/75">
            <p>
              Salty Pakistan is a pink salt export desk supplying edible pink salt, black
              salt, rock lumps, lamps, tiles, bricks, candle holders, animal lick salt, and bath and
              wellness products.
            </p>
            <p>
              Orders can be bulk, private label, or full-container loads. Grade, size, and packing
              are confirmed against the buyer specification before a written quotation is issued.
            </p>
            <p>
              The desk works with importers, wholesalers, distributors, and retail brands that need
              one contact from inquiry through packing and shipping documents.
            </p>
          </div>
          <Link href="/about" className="btn-outline mt-6">
            Read our story
          </Link>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="section-wrap grid gap-4 md:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-3xl bg-salt-cream p-6 text-center">
              <p className="font-display text-4xl text-salt-wine">{value}</p>
              <p className="mt-2 text-sm text-salt-ink/70">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-salt-cream py-16">
        <div className="section-wrap">
          <p className="eyebrow">Product range</p>
          <h2 className="mt-2 max-w-3xl font-display text-4xl">
            Salty Pakistan products for importers and private-label brands
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-salt-ink/70">
            Natural rock salt from Pakistan’s Salt Range, processed, graded, and packed to the buyer
            specification, from bulk bags to retail-ready packs carrying your brand.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {productCategories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="overflow-hidden rounded-xl border border-[#eadfdc] bg-white transition hover:-translate-y-0.5 hover:shadow-salt"
              >
                <div className="relative h-80 bg-white">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className={
                      category.title === 'Tea Light Candle Holders' ||
                      category.title === 'Salt Tiles, Bricks and Cooking Slabs' ||
                      category.title === 'Bath and Wellness'
                        ? 'object-contain'
                        : 'object-cover'
                    }
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="px-4 py-3">
                  <h3 className="text-lg font-semibold leading-6 text-salt-ink">{category.title}</h3>
                  <p className="mt-1 text-sm leading-5 text-salt-ink/65">{category.text}</p>
                  <p className="mt-2 inline-flex rounded-full bg-[#f8e8e6] px-2.5 py-0.5 text-[11px] font-medium text-salt-wine">
                    {category.badge}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-salt-rose">View specifications →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Catalog highlights</p>
            <h2 className="mt-2 font-display text-4xl">Featured products for quotation</h2>
          </div>
          <Link href="/products" className="hidden text-sm font-semibold text-salt-rose md:block">
            See all products
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products
            .filter((product) =>
              [
                'pink-table-salt-fine',
                'pink-table-salt-granule',
                'salt-lamp-natural',
                'salt-lamp-pyramid',
                'tealight-heart',
                'salt-bricks-and-tiles',
                'animal-salt-lick',
                'salt-foot-detox',
                'salt-shot-glass',
              ].includes(product.slug),
            )
            .map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-wrap">
          <p className="eyebrow">From packing in Pakistan to your port</p>
          <h2 className="mt-2 font-display text-4xl">Salt packed, loaded, and shipped from Pakistan</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-salt-ink/70">
            Orders leave Pakistan through the same export path buyers expect: packing to the
            specification, truck movement, container loading, and port handover at Karachi.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {shipmentSteps.map((item) => (
              <article key={item.step} className="overflow-hidden rounded-xl border border-[#eadfdc] bg-white">
                <div className="relative h-72">
                  <Image src={item.image} alt={item.alt} fill className={item.imageClass || 'object-cover'} sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <div className="px-3 py-3">
                  <div className="flex items-start gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-salt-rose text-xs font-semibold text-white">
                      {item.step}
                    </span>
                    <h3 className="text-base font-semibold leading-6">{item.title}</h3>
                  </div>
                  <p className="mt-1 text-sm leading-5 text-salt-ink/65">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-wrap">
          <p className="eyebrow">From inquiry to shipment</p>
          <h2 className="mt-2 font-display text-4xl">One export desk from first message to documents</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {exportSteps.map((item) => (
              <div key={item.step} className="rounded-3xl bg-salt-cream p-6">
                <p className="font-display text-3xl text-salt-rose">{item.step}</p>
                <h3 className="mt-2 font-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-salt-ink/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">Processing and checking</p>
            <h2 className="mt-3 font-display text-4xl">Processed, packed, and checked in Pakistan</h2>
            <p className="mt-4 text-sm leading-7 text-salt-ink/75">
              Salty Pakistan sources rock salt from mines in Pakistan’s Salt Range and packs each
              order under export-desk supervision. Every lot is checked against the buyer
              specification before it is loaded.
            </p>
            <ul className="mt-6 space-y-3">
              {qualityPoints.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-7 text-salt-ink/75">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-salt-rose" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] shadow-salt lg:min-h-[460px]">
            <Image
              src="/images/export/salt-packing.jpg"
              alt="Workers packing pink salt slabs in Pakistan"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-salt-deep/80 to-transparent p-5 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-salt-petal">Salty Pakistan packing</p>
              <p className="mt-1 text-sm">Pink salt slabs checked and wrapped before export</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-salt-wine py-16 text-white">
        <div className="section-wrap grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-salt-petal">Private label</p>
            <h2 className="mt-3 font-display text-4xl">Your brand, packed to your specification</h2>
            <p className="mt-4 text-sm leading-7 text-white/80">
              Importers, distributors, and retail brands can order under their own label. Choose the
              grade, size, and packing, then send artwork for printing, filling, and cartons.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/85">
              <li>• Stand-up pouches, jars, shakers, and grinder bottles</li>
              <li>• 25 kg bags, jumbo bags, and palletised loads</li>
              <li>• Labelled cartons and sleeves for lamps and gift items</li>
            </ul>
            <Link href="/private-label" className="btn-secondary mt-6">
              Private label details
            </Link>
          </div>
          <div>
            <p className="eyebrow text-salt-petal">Export regions</p>
            <h2 className="mt-3 font-display text-4xl">Supplying buyers across key markets</h2>
            <p className="mt-4 text-sm leading-7 text-white/80">
              We work with importers, wholesalers, distributors, and private-label brands.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {exportRegions.map((region) => (
                <span key={region} className="rounded-full bg-white/10 px-4 py-2 text-sm">
                  {region}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap grid gap-8 py-16 md:grid-cols-2">
        <div>
          <p className="eyebrow">Free product catalog</p>
          <h2 className="mt-3 font-display text-4xl">Get the Salty Pakistan product catalog</h2>
          <p className="mt-4 text-sm leading-7 text-salt-ink/75">
            Product families with photos, options, packing notes, and how to request a quotation,
            sent to your business email.
          </p>
          <ul className="mt-5 space-y-2 text-sm leading-7 text-salt-ink/75">
            <li>• Photos and options for the main product groups</li>
            <li>• Packing styles, bag sizes, and retail formats</li>
            <li>• How to request a written quotation</li>
          </ul>
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-salt">
          <p className="text-sm leading-7 text-salt-ink/70">
            Share your company details and the product groups you buy. The export desk replies from
            tervionglobalexports@gmail.com.
          </p>
          <CatalogButton className="btn-primary mt-6">Email me the catalog</CatalogButton>
        </div>
      </section>

      <section className="section-wrap py-8">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-2 font-display text-4xl">Buying pink salt from Salty Pakistan</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((item) => (
            <details key={item.q} className="rounded-2xl bg-white p-5 shadow-salt">
              <summary className="cursor-pointer font-semibold">{item.q}</summary>
              <p className="mt-3 text-sm leading-7 text-salt-ink/70">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-wrap grid gap-8 py-16 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Ready to import</p>
          <h2 className="mt-3 font-display text-4xl">Tell us the product, quantity, packing, and port</h2>
          <p className="mt-4 text-sm leading-7 text-salt-ink/75">
            The export desk replies with the next quotation step by email or WhatsApp.
          </p>
        </div>
        <QuoteForm compact />
      </section>
    </>
  )
}
