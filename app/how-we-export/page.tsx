import Image from 'next/image'
import Link from 'next/link'
import { exportRegions, exportSteps, qualityPoints, shipmentSteps } from '@/app/lib/content'

export default function HowWeExportPage() {
  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">How we export</p>
      <h1 className="mt-2 max-w-3xl font-display text-5xl">A clear path from inquiry to shipment</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-salt-ink/75">
        Every order follows the same desk process so packing, documents, and dispatch stay aligned
        with the confirmed quotation.
      </p>
      <div className="mt-10 space-y-4">
        {exportSteps.map((item) => (
          <div key={item.step} className="grid gap-4 rounded-3xl bg-white p-6 shadow-salt md:grid-cols-[80px_1fr]">
            <p className="font-display text-3xl text-salt-rose">{item.step}</p>
            <div>
              <h2 className="font-display text-2xl">{item.title}</h2>
              <p className="mt-2 text-sm leading-7 text-salt-ink/70">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12">
        <p className="eyebrow">From packing in Pakistan to your port</p>
        <h2 className="mt-2 font-display text-4xl">Salt packed, loaded, and shipped from Pakistan</h2>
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
      <div className="mt-12 rounded-3xl bg-white p-8 shadow-salt">
        <h2 className="font-display text-3xl">What is confirmed before loading</h2>
        <ul className="mt-4 space-y-2 text-sm leading-7 text-salt-ink/75">
          {qualityPoints.map((point) => (
            <li key={point}>• {point}</li>
          ))}
        </ul>
      </div>
      <div id="export-regions" className="mt-12 scroll-mt-28 rounded-3xl bg-salt-wine p-8 text-white">
        <p className="eyebrow text-salt-petal">Export regions</p>
        <h2 className="mt-2 font-display text-3xl">Supplying buyers across key markets</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {exportRegions.map((region) => (
            <span key={region} className="rounded-full bg-white/10 px-4 py-2 text-sm">
              {region}
            </span>
          ))}
        </div>
      </div>
      <Link href="/quotation" className="btn-primary mt-10">
        Start an export inquiry
      </Link>
    </div>
  )
}
