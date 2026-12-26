import { Product } from '@/app/lib/products'

export type InquiryOption = {
  label: string
  value: string
}

export type InquiryUnit = 'Tons' | 'Pcs'

export function optionGroups(product: Product) {
  if (product.category === 'Edible salt') {
    const groups = [
      { label: 'Grain', values: product.grades },
      { label: 'Packing', values: product.packing },
    ]
    if (product.name.toLowerCase().includes('pink')) {
      groups.push({ label: 'Color', values: ['Light', 'Dark'] })
    }
    return groups
  }

  return [
    { label: 'Size', values: product.grades },
    { label: 'Packing', values: product.packing },
  ]
}

export function defaultQuantity(product: Product): { quantity: number; unit: InquiryUnit } {
  if (product.category === 'Edible salt') return { quantity: 25, unit: 'Tons' }
  if (product.category === 'Animal lick') return { quantity: 5, unit: 'Tons' }
  if (product.category === 'Tiles and slabs') return { quantity: 1000, unit: 'Pcs' }
  return { quantity: 100, unit: 'Pcs' }
}

export function moqLabel(product: Product) {
  if (product.category === 'Edible salt') return 'MOQ: 25 tons for bulk bags'
  if (product.category === 'Animal lick') return 'MOQ: 5 tons'
  if (product.category === 'Tiles and slabs') return 'MOQ: 1,000 pcs'
  if (product.category === 'Salt lamps') return 'MOQ: 100 pcs per design'
  return 'MOQ: 100 pcs'
}

export function optionLine(options: InquiryOption[]) {
  return options.map((option) => option.value).join(' · ')
}

export function netWeightKg(quantity: number, unit: InquiryUnit) {
  return unit === 'Tons' ? quantity * 1000 : null
}

export function bagCount(quantity: number, unit: InquiryUnit, options: InquiryOption[]) {
  const packing = options.find((option) => option.label === 'Packing')?.value ?? ''
  const match = packing.match(/(\d+)\s*kg/i)
  const kg = netWeightKg(quantity, unit)
  if (!match || kg == null) return null
  return Math.round(kg / Number(match[1]))
}

export function formatKg(value: number) {
  return `${value.toLocaleString('en-US')} kg`
}

export const inquirySteps = [
  'Choose products',
  'Packing & quantity',
  'Destination & details',
  'Send inquiry',
] as const
