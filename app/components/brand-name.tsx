import { brand } from '@/app/lib/brand'

export function BrandName({ className = '' }: { className?: string }) {
  return <strong className={`font-bold ${className}`.trim()}>{brand.name}</strong>
}

export function BrandText({ text }: { text: string }) {
  const parts = text.split(brand.name)
  if (parts.length === 1) return <>{text}</>

  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 ? <BrandName /> : null}
        </span>
      ))}
    </>
  )
}
