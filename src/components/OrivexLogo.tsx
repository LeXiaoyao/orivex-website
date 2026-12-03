interface OrivexLogoProps {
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
  theme = 'dark',
  size = 34,
  className = '',
}: {
  theme?: 'dark' | 'light'
  size?: number
  className?: string
}) {
  // Official ORIVEX Octagonal Matrix Monogram: crisp octagon O-frame + dual-tone Cobalt/Cyan V + Origin dot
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

export function OrivexLogo({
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
      <OrivexEmblem theme={theme} size={s.icon} className="shrink-0" />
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
