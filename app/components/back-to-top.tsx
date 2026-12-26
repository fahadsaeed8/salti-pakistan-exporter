'use client'

export default function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      className="fixed bottom-24 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-salt-blush bg-white text-lg text-salt-wine shadow-md"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  )
}
