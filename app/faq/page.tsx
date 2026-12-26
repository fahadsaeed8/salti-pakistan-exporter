import { faqs } from '@/app/lib/content'

export default function FaqPage() {
  return (
    <div className="section-wrap py-12">
      <p className="eyebrow">FAQ</p>
      <h1 className="mt-2 font-display text-5xl">Salty Pakistan questions</h1>
      <div className="mt-8 space-y-3">
        {faqs.map((item) => (
          <details key={item.q} className="rounded-2xl bg-white p-5 shadow-salt">
            <summary className="cursor-pointer font-semibold">{item.q}</summary>
            <p className="mt-3 text-sm leading-7 text-salt-ink/70">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
