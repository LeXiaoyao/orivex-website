import { useId } from 'react'

export type LogoVariant = 'v3' | 'v2'

interface OrivexLogoProps {
  variant?: LogoVariant
  theme?: 'dark' | 'light'
  size?: 'sm' | 'md' | 'lg'
  showWordmark?: boolean
  showTrademarkPill?: boolean
  showSubline?: boolean
  className?: string
}

const SIZE_MAP = {
  sm: { icon: 28, word: 'text-[17px]', sub: 'text-[10px]', gap: 'gap-2.5' },
  md: { icon: 34, word: 'text-[20px]', sub: 'text-[10.5px]', gap: 'gap-3' },
  lg: { icon: 44, word: 'text-[26px]', sub: 'text-[12px]', gap: 'gap-3.5' },
} as const

export function OrivexEmblem({
  variant = 'v2',
  theme = 'dark',
  size = 34,
  className = '',
}: {
  variant?: LogoVariant
  theme?: 'dark' | 'light'
  size?: number
  className?: string
}) {
  const uid = useId().replace(/:/g, '')

  if (variant === 'v2') {
    // Precision SVG reconstruction of Codex V2: Octagonal Matrix Monogram + dual-tone Cobalt/Cyan V + Origin dot
    const frameFill = theme === 'dark' ? '#F8FAFC' : '#0B1220'
    const dotFill = theme === 'dark' ? '#FFFFFF' : '#0B1220'

    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Crisp architectural octagon O-frame */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M31.5 6H68.5L94 31.5V68.5L68.5 94H31.5L6 68.5V31.5L31.5 6ZM36.2 17.5L17.5 36.2V63.8L36.2 82.5H63.8L82.5 63.8V36.2L63.8 17.5H36.2Z"
          fill={frameFill}
        />
        {/* Left Cobalt wing of geometric V chevron */}
        <polygon points="24,41 37.8,41 50,57.4 50,76.5" fill="#2563EB" />
        {/* Right Kinetic Cyan wing of geometric V chevron */}
        <polygon points="76,41 62.2,41 50,57.4 50,76.5" fill="#06B6D4" />
        {/* Centered Origin node */}
        <circle cx="50" cy="41.5" r="4.8" fill={dotFill} />
      </svg>
    )
  }

  // Default V3: Precision SVG reconstruction of Codex V3 Hexagonal Origin Matrix Emblem
  // 6 separated architectural facets forming a pointy-top hexagon + lower isometric cobalt chevron + centered Origin Cobalt dot
  const structuralFacet = theme === 'dark' ? '#E2E8F0' : '#0B1220'
  const secondaryDarkFacet = theme === 'dark' ? '#CBD5E1' : '#071124'
  const cobaltFacet = theme === 'dark' ? '#3B82F6' : '#2563EB'
  const lowerCobaltFacet = '#2563EB'
  const originDot = theme === 'dark' ? '#3B82F6' : '#2563EB'
  const maskId = `orivex-v3-mask-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect width="100" height="100" fill="white" />
          {/* Three exact radial separation channels */}
          <line x1="50" y1="0" x2="50" y2="100" stroke="black" strokeWidth="4.6" />
          <line x1="6" y1="24.6" x2="94" y2="75.4" stroke="black" strokeWidth="4.6" />
          <line x1="94" y1="24.6" x2="6" y2="75.4" stroke="black" strokeWidth="4.6" />
          {/* Clean circular origin gap */}
          <circle cx="50" cy="50" r="13.2" fill="black" />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        {/* Top-left & Top-right architectural facets */}
        <polygon points="50,50 10.16,27 50,4" fill={structuralFacet} />
        <polygon points="50,50 50,4 89.84,27" fill={structuralFacet} />
        {/* Left & Right middle Origin Cobalt facets */}
        <polygon points="50,50 10.16,73 10.16,27" fill={cobaltFacet} />
        <polygon points="50,50 89.84,27 89.84,73" fill={cobaltFacet} />
        {/* Bottom-left & Bottom-right structural facets */}
        <polygon points="50,50 50,96 10.16,73" fill={secondaryDarkFacet} />
        <polygon points="50,50 89.84,73 50,96" fill={secondaryDarkFacet} />
        {/* Lower isometric Origin Cobalt chevron highlight */}
        <polygon points="50,72 70.78,84 50,96 29.22,84" fill={lowerCobaltFacet} />
      </g>

      {/* Crisp centered Origin Cobalt dot */}
      <circle cx="50" cy="50" r="7.0" fill={originDot} />
    </svg>
  )
}

export function OrivexLogo({
  variant = 'v2',
  theme = 'dark',
  size = 'md',
  showWordmark = true,
  showTrademarkPill = false,
  showSubline = false,
  className = '',
}: OrivexLogoProps) {
  const s = SIZE_MAP[size]
  const wordColor = theme === 'dark' ? 'text-white' : 'text-[#0B1220]'
  const subColor = theme === 'dark' ? 'text-slate-400' : 'text-slate-500'

  return (
    <span className={`inline-flex items-center ${s.gap} select-none ${className}`}>
      <OrivexEmblem variant={variant} theme={theme} size={s.icon} className="shrink-0" />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="inline-flex items-center gap-2">
            <span
              className={`font-extrabold tracking-[0.14em] uppercase ${s.word} ${wordColor}`}
              style={{
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "PingFang SC", sans-serif',
              }}
            >
              ORIVEX
            </span>
            {showTrademarkPill && (
              <span
                className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase rounded border ${
                  theme === 'dark'
                    ? 'border-white/15 bg-white/[0.06] text-slate-300'
                    : 'border-slate-200 bg-slate-100 text-slate-600'
                }`}
              >
                INC.
              </span>
            )}
          </span>
          {showSubline && (
            <span
              className={`mt-1 font-semibold tracking-[0.18em] uppercase ${s.sub} ${subColor}`}
              style={{
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "PingFang SC", sans-serif',
              }}
            >
              ORIVEX INC.
            </span>
          )}
        </span>
      )}
    </span>
  )
}
