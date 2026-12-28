import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { InquiryProvider } from '@/app/components/inquiry-provider'
import SiteHeader from '@/app/components/site-header'
import SiteFooter from '@/app/components/site-footer'
import WhatsAppFloat from '@/app/components/whatsapp-float'
import BackToTop from '@/app/components/back-to-top'
import CatalogModal from '@/app/components/catalog-modal'
import InquiryDrawer from '@/app/components/inquiry-drawer'
import HashScroll from '@/app/components/hash-scroll'
import { brand } from '@/app/lib/brand'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: `${brand.name} | ${brand.descriptor}`,
  description:
    `${brand.name} supplies pink salt from Pakistan for importers, private-label brands, and wholesale buyers. Edible salt, lamps, tiles, bath salt, lick salt, and export packing.`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans`}>
        <InquiryProvider>
          <SiteHeader />
          <HashScroll />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
          <BackToTop />
          <CatalogModal />
          <InquiryDrawer />
        </InquiryProvider>
      </body>
    </html>
  )
}
