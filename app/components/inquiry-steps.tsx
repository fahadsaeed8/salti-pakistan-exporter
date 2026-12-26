import { inquirySteps } from '@/app/lib/inquiry-options'

export default function InquirySteps({ current }: { current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 text-sm">
      {inquirySteps.map((step, index) => {
        const number = index + 1
        const done = number < current
        const active = number === current
        return (
          <li key={step} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                done || active ? 'bg-salt-wine text-white' : 'bg-white text-salt-ink/50'
              }`}
            >
              {done ? '✓' : number}
            </span>
            <span className={active ? 'font-semibold text-salt-ink' : 'text-salt-ink/55'}>{step}</span>
            {number < inquirySteps.length && <span className="hidden text-salt-ink/30 sm:inline">→</span>}
          </li>
        )
      })}
    </ol>
  )
}
