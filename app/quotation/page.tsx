import QuotationBrowser from '@/app/quotation/quotation-browser'
import { brand } from '@/app/lib/brand'

export const metadata = {
  title: `Request a quotation | ${brand.name}`,
  description:
    `Browse the full ${brand.name} catalog and send one quotation request for edible salt, lamps, candle holders, tiles, wellness items, and animal lick salt.`,
}

export default function QuotationPage() {
  return <QuotationBrowser />
}
