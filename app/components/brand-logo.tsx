import Link from 'next/link'
import { brand } from '@/app/lib/brand'

export function SaltMark({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <polygon points="14,40 26,33 38,40 38,54 26,61 14,54" fill="#F4CDD2" />
      <polygon points="14,40 26,33 26,47 14,54" fill="#FFF6F5" />
      <polygon points="26,33 38,40 26,47" fill="#E8A8B0" />
      <polygon points="26,47 38,40 38,54 26,61" fill="#C45C6C" />
      <polygon points="14,54 26,47 26,61" fill="#D98996" />

      <polygon points="42,8 56,1 70,8 70,24 56,31 42,24" fill="#F6D5D8" />
      <polygon points="42,8 56,1 56,16 42,24" fill="#FFF8F7" />
      <polygon points="56,1 70,8 56,16" fill="#E8A8B0" />
      <polygon points="56,16 70,8 70,24 56,31" fill="#C45C6C" />
      <polygon points="42,24 56,16 56,31" fill="#D98996" />

      <polygon points="24,28 42,17 60,28 60,50 42,61 24,50" fill="#F8D7DA" />
      <polygon points="24,28 42,17 42,39 24,50" fill="#FFFFFF" />
      <polygon points="42,17 60,28 42,39" fill="#E8A8B0" />
      <polygon points="42,39 60,28 60,50 42,61" fill="#C45C6C" />
      <polygon points="24,50 42,39 42,61" fill="#B85A68" />
      <polygon points="34,32 42,27 50,32 42,37" fill="#FFFDFC" />

      <polygon points="48,48 60,41 72,48 72,62 60,69 48,62" fill="#F3C4C9" />
      <polygon points="48,48 60,41 60,55 48,62" fill="#FBECEE" />
      <polygon points="60,41 72,48 60,55" fill="#E8A8B0" />
      <polygon points="60,55 72,48 72,62 60,69" fill="#A84858" />
      <polygon points="48,62 60,55 60,69" fill="#C45C6C" />
    </svg>
  )
}

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${brand.name}, ${brand.descriptor} home`}>
      <SaltMark className={compact ? 'h-10 w-10' : 'h-12 w-12'} />
      <span className="min-w-0 leading-none">
        <span className="block font-display text-[1.45rem] font-bold uppercase tracking-[0.06em] text-salt-rose">
          {brand.short}
        </span>
        <span className="mt-1 block font-display text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-salt-wine">
          Pakistan
        </span>
        <span className="mt-1.5 block whitespace-nowrap text-[0.52rem] font-semibold uppercase tracking-[0.12em] text-salt-ink/55">
          {brand.descriptor}
        </span>
      </span>
    </Link>
  )
}
