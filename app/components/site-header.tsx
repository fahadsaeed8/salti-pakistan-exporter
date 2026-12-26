'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { brand, navLinks } from '@/app/lib/brand'
import { useInquiry } from '@/app/components/inquiry-provider'

export default function SiteHeader() {
  const router = useRouter()
  const { items } = useInquiry()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  function onSearch(event: FormEvent) {
    event.preventDefault()
    const value = query.trim()
    router.push(value ? `/products?q=${encodeURIComponent(value)}` : '/products')
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-salt-deep text-xs text-white/80">
        <div className="section-wrap flex items-center justify-between py-2">
          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a href={brand.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp {brand.whatsappDisplay}
            </a>
          </div>
          <Link href="/blog" className="hover:text-white">
            Blog
          </Link>
        </div>
      </div>
      <div className="border-b border-salt-blush/80 bg-white/95 backdrop-blur">
        <div className="section-wrap flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-salt-blush font-display text-lg text-salt-wine">
              SP
            </span>
            <span>
              <span className="block font-display text-xl leading-none text-salt-wine">Salty</span>
              <span className="text-[11px] uppercase tracking-[0.24em] text-salt-rose">Pakistan</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium text-salt-ink xl:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-salt-rose">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <form onSubmit={onSearch} className="hidden xl:block">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                className="w-36 rounded-full border border-salt-blush bg-salt-cream px-3 py-2 text-sm outline-none focus:border-salt-rose"
              />
            </form>
            <Link href="/inquiry" className="relative text-sm font-medium text-salt-wine">
              Inquiry list
              {items.length > 0 && (
                <span className="ml-1 rounded-full bg-salt-rose px-2 py-0.5 text-xs text-white">
                  {items.length}
                </span>
              )}
            </Link>
            <Link href={items.length > 0 ? '/inquiry' : '/quotation'} className="btn-primary py-2">
              {items.length > 0 ? `Send inquiry (${items.length})` : 'Request a Quote'}
            </Link>
          </div>
          <button
            type="button"
            className="rounded-full border border-salt-blush px-3 py-2 text-sm xl:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
        </div>
        {open && (
          <div className="section-wrap space-y-3 border-t border-salt-blush py-4 xl:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <form onSubmit={onSearch}>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                className="w-full rounded-full border border-salt-blush bg-salt-cream px-3 py-2 text-sm"
              />
            </form>
            <Link href="/inquiry" className="block text-sm" onClick={() => setOpen(false)}>
              Inquiry list ({items.length})
            </Link>
            <Link
              href={items.length > 0 ? '/inquiry' : '/quotation'}
              className="btn-primary"
              onClick={() => setOpen(false)}
            >
              {items.length > 0 ? `Send inquiry (${items.length})` : 'Request a Quote'}
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
