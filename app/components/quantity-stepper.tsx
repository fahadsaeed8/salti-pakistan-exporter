'use client'

export default function QuantityStepper({
  value,
  unit,
  onChange,
}: {
  value: number
  unit: string
  onChange: (value: number) => void
}) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-md border border-salt-blush bg-white">
      <button
        type="button"
        className="px-3 py-2 text-lg leading-none text-salt-wine"
        onClick={() => onChange(Math.max(1, value - 1))}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <input
        type="number"
        min={1}
        value={value}
        onChange={(event) => onChange(Math.max(1, Number(event.target.value) || 1))}
        className="w-16 border-x border-salt-blush py-2 text-center text-sm outline-none"
      />
      <button
        type="button"
        className="px-3 py-2 text-lg leading-none text-salt-wine"
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        +
      </button>
      <span className="px-3 text-sm text-salt-ink/70">{unit}</span>
    </div>
  )
}
