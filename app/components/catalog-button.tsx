'use client'

export default function CatalogButton({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event('salti-open-catalog'))}
    >
      {children}
    </button>
  )
}
