'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import BrandLogo from '@/app/components/brand-logo'
import { useInquiry } from '@/app/components/inquiry-provider'
import { brand, navLinks } from '@/app/lib/brand'
import { gmailComposeUrl } from '@/app/lib/gmail'
import { productNavColumns, productNavLinks } from '@/app/lib/products'

export default function SiteHeader() {
  const router = useRouter()
  const pathname = usePathname()
  const { items } = useInquiry()
  const menuRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    setOpen(false)
    setProductsOpen(false)
  }, [pathname])

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setProductsOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  function onSearch(event: FormEvent) {
    event.preventDefault()
    const value = query.trim()
    router.push(value ? `/products?q=${encodeURIComponent(value)}` : '/products')
    setOpen(false)
    setProductsOpen(false)
  }

  function isActive(href: string) {
    return pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
  }

  const productsActive = isActive('/products') || pathname === '/quotation'

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-salt-deep text-[11px] text-white/80">
        <div className="section-wrap flex items-center justify-between gap-4 py-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={gmailComposeUrl()} target="_blank" rel="noreferrer" className="hover:text-white">
              {brand.email}
            </a>
            <a href={brand.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-white">
              WhatsApp {brand.whatsappDisplay}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-white/55 sm:inline">Export desk · Pakistan</span>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-salt-blush/80 bg-white/95 shadow-[0_10px_30px_rgba(58,28,36,0.05)] backdrop-blur">
        <div className="section-wrap flex items-center justify-between gap-4 py-3.5">
          <BrandLogo />

          <nav className="hidden items-center gap-1 lg:flex">
            <div
              ref={menuRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <div
                className={`inline-flex items-center rounded-full ${
                  productsActive ? 'bg-salt-cream text-salt-wine' : 'text-salt-ink'
                }`}
              >
                <Link
                  href="/products"
                  className="rounded-full py-2 pl-3 pr-1 text-sm font-medium hover:text-salt-rose"
                >
                  Products
                </Link>
                <button
                  type="button"
                  className="rounded-full py-2 pl-1 pr-3 text-salt-wine"
                  aria-expanded={productsOpen}
                  aria-label="Open product families"
                  onClick={() => setProductsOpen((value) => !value)}
                >
                  <svg viewBox="0 0 12 12" className={`h-3 w-3 transition ${productsOpen ? 'rotate-180' : ''}`} aria-hidden="true">
                    <path d="M2.2 4.2 6 8l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              {productsOpen && (
                <div className="absolute left-0 top-full z-50 w-[min(46rem,calc(100vw-2rem))] pt-2">
                  <div className="grid gap-8 rounded-2xl border border-salt-blush bg-white p-6 shadow-salt md:grid-cols-3">
                    {productNavColumns.map((column) => (
                      <div key={column.title}>
                        <Link href={column.href} className="text-sm font-semibold text-salt-ink hover:text-salt-rose">
                          {column.title}
                        </Link>
                        <div className="mt-3 grid gap-2">
                          {'allLabel' in column && (
                            <Link href={column.href} className="text-sm text-salt-ink/70 hover:text-salt-rose">
                              {column.allLabel} →
                            </Link>
                          )}
                          {column.items.map((item) => (
                            <Link key={item.href} href={item.href} className="text-sm text-salt-ink/70 hover:text-salt-rose">
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="grid content-start gap-3">
                      {productNavLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="text-sm font-semibold text-salt-ink hover:text-salt-rose">
                          {link.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            {navLinks
              .filter((link) => link.href !== '/products')
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-2 text-sm font-medium ${
                    isActive(link.href)
                      ? 'bg-salt-cream text-salt-wine'
                      : 'text-salt-ink hover:bg-salt-cream hover:text-salt-rose'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <form onSubmit={onSearch} className="relative">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                className="w-40 rounded-full border border-salt-blush bg-salt-cream py-2 pl-4 pr-10 text-sm outline-none focus:border-salt-rose xl:w-48"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-salt-wine hover:bg-white"
                aria-label="Search products"
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
                  <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M12.8 12.8 17 17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </form>
            <Link
              href="/inquiry"
              className="relative inline-flex items-center rounded-full border border-salt-blush px-3 py-2 text-sm font-medium text-salt-wine hover:border-salt-rose"
            >
              Inquiry list
              {items.length > 0 && (
                <span className="ml-2 rounded-full bg-salt-rose px-2 py-0.5 text-xs text-white">{items.length}</span>
              )}
            </Link>
            <Link href={items.length > 0 ? '/inquiry' : '/quotation'} className="btn-primary px-4 py-2">
              {items.length > 0 ? `Send inquiry (${items.length})` : 'Request a Quote'}
            </Link>
          </div>

          <button
            type="button"
            className="rounded-full border border-salt-blush px-3 py-2 text-sm font-medium text-salt-wine lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>

        {open && (
          <div className="section-wrap space-y-3 border-t border-salt-blush py-4 lg:hidden">
            <Link href="/products" className="block text-sm font-semibold">
              All products
            </Link>
            {productNavColumns.map((column) => (
              <div key={column.title} className="space-y-2">
                <Link href={column.href} className="block text-sm font-semibold text-salt-ink">
                  {column.title}
                </Link>
                {'allLabel' in column && (
                  <Link href={column.href} className="block pl-3 text-sm text-salt-ink/80">
                    {column.allLabel}
                  </Link>
                )}
                {column.items.map((item) => (
                  <Link key={item.href} href={item.href} className="block pl-3 text-sm text-salt-ink/80">
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
            {productNavLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block text-sm font-semibold text-salt-ink">
                {link.title}
              </Link>
            ))}
            {navLinks
              .filter((link) => link.href !== '/products')
              .map((link) => (
                <Link key={link.href} href={link.href} className="block text-sm font-medium">
                  {link.label}
                </Link>
              ))}
            <form onSubmit={onSearch} className="flex gap-2">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                className="w-full rounded-full border border-salt-blush bg-salt-cream px-3 py-2 text-sm"
              />
              <button type="submit" className="btn-primary px-4 py-2">
                Search
              </button>
            </form>
            <Link href="/inquiry" className="block text-sm">
              Inquiry list ({items.length})
            </Link>
            <Link href={items.length > 0 ? '/inquiry' : '/quotation'} className="btn-primary">
              {items.length > 0 ? `Send inquiry (${items.length})` : 'Request a Quote'}
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
