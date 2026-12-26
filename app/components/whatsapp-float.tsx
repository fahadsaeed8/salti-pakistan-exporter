import { brand } from '@/app/lib/brand'

export default function WhatsAppFloat() {
  return (
    <a
      href={brand.whatsappHref}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-sm font-bold text-white shadow-lg"
      aria-label="Chat on WhatsApp"
    >
      WA
    </a>
  )
}
