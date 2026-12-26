'use client'

import { useEffect, useRef, useState } from 'react'

const CLIP_MS = 8000

const clips = [
  {
    src: '/videos/karachi-market-loading.mp4',
    poster: '/images/export/karachi-market-loading.jpg',
    label: 'Workers loading cargo in Karachi',
  },
  {
    src: '/videos/pakistan-truck-highway.mp4',
    poster: '/images/export/pakistan-truck.jpg',
    label: 'Pakistani truck on the highway',
  },
  {
    src: '/videos/pakistan-truck.mp4',
    poster: '/images/export/pakistan-truck.jpg',
    label: 'Decorated Pakistani truck on the road',
  },
  {
    src: '/videos/karachi-port-traffic.mp4',
    poster: '/images/export/karachi-container-port.jpg',
    label: 'Traffic toward Karachi Port',
  },
  {
    src: '/videos/karachi-port-qasim.mp4',
    poster: '/images/export/port-qasim.jpg',
    label: 'Container loading at Port Qasim, Karachi',
  },
]

export default function ExportReel({ variant = 'panel' }: { variant?: 'panel' | 'hero' }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [index, setIndex] = useState(0)
  const clip = clips[index]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.load()
    const play = video.play()
    if (play) play.catch(() => undefined)

    const next = clips[(index + 1) % clips.length]
    const preload = document.createElement('video')
    preload.preload = 'auto'
    preload.muted = true
    preload.src = next.src

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % clips.length)
    }, CLIP_MS)

    return () => {
      window.clearTimeout(timer)
      preload.removeAttribute('src')
      preload.load()
    }
  }, [index])

  const hero = variant === 'hero'

  return (
    <div
      className={`relative overflow-hidden bg-black bg-cover bg-center ${
        hero ? 'rounded-[1.75rem] shadow-2xl' : 'rounded-2xl'
      }`}
      style={{ backgroundImage: `url(${clip.poster})` }}
    >
      {hero && (
        <p className="absolute right-3 top-3 z-10 rounded-full bg-salt-rose px-3 py-1 text-[11px] font-semibold text-white">
          Our recent shipment
        </p>
      )}
      <video
        ref={videoRef}
        className={hero ? 'h-[420px] w-full object-cover object-center md:h-[480px]' : 'h-52 w-full object-cover object-center md:h-64'}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={clip.poster}
        aria-label={clip.label}
        onError={() => setIndex((current) => (current + 1) % clips.length)}
      >
        <source src={clip.src} type="video/mp4" />
      </video>
      <p
        className={
          hero
            ? 'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-10 text-center text-sm text-white'
            : 'absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-1 text-[11px] text-white'
        }
      >
        {hero ? 'At the port, ready for export' : clip.label}
      </p>
    </div>
  )
}
