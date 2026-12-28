'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { InquiryOption, InquiryUnit } from '@/app/lib/inquiry-options'
import { getProduct } from '@/app/lib/products'

export type InquiryItem = {
  id: string
  slug: string
  name: string
  image: string
  options: InquiryOption[]
  quantity: number
  unit: InquiryUnit
}

type InquiryContextValue = {
  items: InquiryItem[]
  ready: boolean
  drawerOpen: boolean
  lastAddedId: string | null
  addItem: (item: Omit<InquiryItem, 'id'> & { id?: string }) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clear: () => void
  openDrawer: () => void
  closeDrawer: () => void
}

const InquiryContext = createContext<InquiryContextValue | null>(null)
const STORAGE_KEY = 'salti-pakistan-inquiry'
const LEGACY_STORAGE_KEY = 'salty-pakistan-inquiry'

function itemId(slug: string, options: InquiryOption[]) {
  return `${slug}::${options.map((option) => `${option.label}=${option.value}`).join('|')}`
}

function normalizeItem(raw: Partial<InquiryItem> & { slug?: string; name?: string }): InquiryItem | null {
  if (!raw.slug) return null
  const product = getProduct(raw.slug)
  const options = raw.options ?? []
  return {
    id: raw.id ?? itemId(raw.slug, options),
    slug: raw.slug,
    name: raw.name ?? product?.name ?? raw.slug,
    image: raw.image ?? product?.image ?? '',
    options,
    quantity: raw.quantity && raw.quantity > 0 ? raw.quantity : 1,
    unit: raw.unit ?? 'Pcs',
  }
}

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>([])
  const [ready, setReady] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [lastAddedId, setLastAddedId] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Array<Partial<InquiryItem> & { slug?: string; name?: string }>
        setItems(parsed.map(normalizeItem).filter((item): item is InquiryItem => item !== null))
      }
    } catch {
      setItems([])
    } finally {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    window.localStorage.removeItem(LEGACY_STORAGE_KEY)
  }, [items, ready])

  const value = useMemo<InquiryContextValue>(
    () => ({
      items,
      ready,
      drawerOpen,
      lastAddedId,
      addItem: (item) => {
        const options = item.options ?? []
        const id = item.id ?? itemId(item.slug, options)
        setItems((current) => {
          const existing = current.find((entry) => entry.id === id)
          if (existing) {
            return current.map((entry) =>
              entry.id === id ? { ...entry, quantity: entry.quantity + item.quantity } : entry,
            )
          }
          return [...current, { ...item, id, options }]
        })
        setLastAddedId(id)
        setDrawerOpen(true)
      },
      updateQuantity: (id, quantity) => {
        setItems((current) =>
          current.map((entry) => (entry.id === id ? { ...entry, quantity: Math.max(1, quantity) } : entry)),
        )
      },
      removeItem: (id) => {
        setItems((current) => current.filter((entry) => entry.id !== id))
      },
      clear: () => setItems([]),
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
    }),
    [drawerOpen, items, lastAddedId, ready],
  )

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
}

export function useInquiry() {
  const context = useContext(InquiryContext)
  if (!context) {
    throw new Error('useInquiry must be used within InquiryProvider')
  }
  return context
}
