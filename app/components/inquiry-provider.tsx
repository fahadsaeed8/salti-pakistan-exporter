'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type InquiryItem = {
  slug: string
  name: string
}

type InquiryContextValue = {
  items: InquiryItem[]
  addItem: (item: InquiryItem) => void
  removeItem: (slug: string) => void
  clear: () => void
}

const InquiryContext = createContext<InquiryContextValue | null>(null)
const STORAGE_KEY = 'salty-pakistan-inquiry'

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw) as InquiryItem[])
    } catch {
      setItems([])
    } finally {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, ready])

  const value = useMemo<InquiryContextValue>(
    () => ({
      items,
      addItem: (item) => {
        setItems((current) =>
          current.some((entry) => entry.slug === item.slug) ? current : [...current, item],
        )
      },
      removeItem: (slug) => {
        setItems((current) => current.filter((entry) => entry.slug !== slug))
      },
      clear: () => setItems([]),
    }),
    [items],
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
