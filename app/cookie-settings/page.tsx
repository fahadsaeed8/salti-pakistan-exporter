'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CookieSettingsPage() {
  const [cleared, setCleared] = useState(false)

  function clearStoredData() {
    window.localStorage.removeItem('salti-pakistan-inquiry')
    window.localStorage.removeItem('salty-pakistan-inquiry')
    window.sessionStorage.removeItem('salti-catalog-dismissed')
    window.sessionStorage.removeItem('salty-catalog-dismissed')
    setCleared(true)
  }

  return (
    <div className="section-wrap max-w-3xl py-12">
      <p className="eyebrow">Cookie settings</p>
      <h1 className="mt-2 font-display text-5xl">Manage stored website data</h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-salt-ink/75">
        <p>
          This website stores the inquiry list in your browser and can remember that you closed the
          catalog form during the current visit.
        </p>
        <p>
          Clearing this data removes the saved inquiry list and allows the catalog form to open again
          on the next visit.
        </p>
      </div>
      <button type="button" className="btn-primary mt-6" onClick={clearStoredData}>
        Clear stored inquiry and catalog data
      </button>
      {cleared && (
        <p className="mt-4 text-sm text-salt-ink/70">Stored inquiry and catalog data have been cleared.</p>
      )}
      <p className="mt-6 text-sm">
        <Link href="/cookies" className="font-semibold text-salt-rose">
          Read the cookie policy
        </Link>
      </p>
    </div>
  )
}
