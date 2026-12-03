import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Palette } from 'lucide-react'
import { ABOUT_CONTENT, BRAND_INFO } from '../data/keynoteContent'

interface AboutPageProps {
  onOpenViModal: () => void
}

export function AboutPage({ onOpenViModal }: AboutPageProps) {
  const monogramSrc = `${import.meta.env.BASE_URL}brand/orivex-logo-v2-matrix-monogram.png`

  return (
    <div className="keynote-page-enter">
      {/* Dark Brand Hero featuring Official ORIVEX Monogram */}
      <section className="relative overflow-hidden bg-[#04070F] pt-36 pb-24 lg:pt-44 lg:pb-32 text-white">
        <div className="pointer-events-none absolute inset-0 studio-grid-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-[#020514] p-8 sm:p-10 shadow-[0_28px_80px_-28px_rgba(37,99,235,0.4)]">
            <img
              src={monogramSrc}
              alt="ORIVEX INC. 八角矩力官方主标"
              className="mx-auto max-h-44 sm:max-h-52 w-auto object-contain"
            />
          </div>

          <h1 className="mt-12 text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-white">
            {ABOUT_CONTENT.hero.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-xl text-slate-400 leading-relaxed">
            {ABOUT_CONTENT.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Origin × Matrix Force Philosophy (Ceramic White) */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {ABOUT_CONTENT.philosophy.map((item) => (
              <div key={item.tag} className="space-y-4">
                <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB]">
                  {item.tag}
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-slate-950">
                  {item.title}
                </h2>
                <p className="text-base leading-[1.85] text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Restrained, Prestigious Corporate Presence Card (Cool Mist — ZERO Raw License Details) */}
      <section className="bg-[#F6F8FB] py-24 lg:py-32 border-t border-slate-200/80">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="space-y-4 max-w-xl">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                {BRAND_INFO.trademarkTitle}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                {BRAND_INFO.legalNameZh}
              </h2>
              <div className="font-mono text-xs text-slate-500">{BRAND_INFO.legalNameEn}</div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                {BRAND_INFO.focusStatement}
              </p>
              <div className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-slate-700">
                <MapPin className="h-4 w-4 text-[#2563EB]" />
                <span>{BRAND_INFO.location}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>预约商务对接</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={onOpenViModal}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer"
              >
                <Palette className="h-4 w-4 text-[#2563EB]" />
                <span>查看品牌 VI 规范</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
