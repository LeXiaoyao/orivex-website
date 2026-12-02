import { useState } from 'react'

interface KeynoteVisualProps {
  filename: 'hero-keynote-matrix.jpg' | 'maas-neural-core.jpg'
  alt: string
  variant: 'hero' | 'maas'
  className?: string
  objectPosition?: string
}

export function KeynoteVisual({
  filename,
  alt,
  variant,
  className = '',
  objectPosition = 'object-center',
}: KeynoteVisualProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const src = `${import.meta.env.BASE_URL}visuals/${filename}`

  return (
    <div
      className={`relative overflow-hidden select-none bg-[#04070F] ${className}`}
      aria-label={alt}
    >
      {imgFailed ? (
        <div className="relative z-10 flex h-full w-full items-center justify-center p-8">
          <div
            className="h-64 w-64 rounded-full opacity-55 blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.65) 0%, rgba(6,182,212,0.3) 50%, rgba(4,7,15,0) 75%)',
            }}
          />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onError={() => setImgFailed(true)}
          className={`relative z-10 h-full w-full object-cover ${objectPosition}`}
        />
      )}

      {/* Seamless edge vignette blending dark studio image into #04070F */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            variant === 'hero'
              ? 'radial-gradient(ellipse 80% 78% at 64% 50%, rgba(4,7,15,0) 44%, rgba(4,7,15,0.68) 84%, #04070F 100%)'
              : 'radial-gradient(ellipse 76% 74% at 50% 50%, rgba(4,7,15,0) 46%, rgba(4,7,15,0.72) 84%, #04070F 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#04070F] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-[#04070F] to-transparent"
        aria-hidden="true"
      />
    </div>
  )
}
