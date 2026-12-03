import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { HOME_KEYNOTE, PRODUCTS } from '../data/keynoteContent'
import { KeynoteVisual } from '../components/KeynoteVisual'

export function HomePage() {
  const heroBgSrc = `${import.meta.env.BASE_URL}visuals/hero-keynote-matrix.jpg`

  return (
    <div className="keynote-page-enter">
      {/* Screen 1: Full-Bleed Dark-Studio Keynote Hero (Left Negative-Space Typography + Right Titanium Octagon) */}
      <section className="relative overflow-hidden bg-[#04070F] text-white min-h-[88dvh] flex items-center pt-28 pb-16 lg:pt-24 lg:pb-20">
        {/* Desktop Full-Bleed Sculptural Hero Artwork — seamlessly blended into #04070F */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          <img
            src={heroBgSrc}
            alt=""
            className="h-full w-full object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #04070F 0%, rgba(4,7,15,0.92) 34%, rgba(4,7,15,0.35) 56%, rgba(4,7,15,0.08) 82%, rgba(4,7,15,0.55) 100%)',
            }}
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#04070F] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04070F] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs sm:text-[13px] font-medium tracking-[0.22em] text-[#60A5FA] uppercase">
              ORIVEX INC. · AI-NATIVE INFRASTRUCTURE
            </p>

            <h1 className="mt-6 text-[42px] sm:text-6xl lg:text-[68px] font-bold leading-[1.12] tracking-[-0.03em] text-white">
              <span className="block whitespace-nowrap">原生智能，</span>
              <span className="mt-1.5 block whitespace-nowrap bg-gradient-to-r from-white via-[#93C5FD] to-[#22D3EE] bg-clip-text text-transparent">
                重塑资产保全
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-xl font-normal text-slate-300 leading-relaxed max-w-xl">
              {HOME_KEYNOTE.hero.subtitle}
            </p>

            {/* Clean Pill CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-8 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-[0_14px_38px_-12px_rgba(37,99,235,0.85)] transition-colors duration-150 hover:bg-[#1D4ED8]"
              >
                <span>{HOME_KEYNOTE.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm sm:text-[15px] font-medium text-white transition-colors duration-150 hover:border-white/35 hover:bg-white/10"
              >
                <span>{HOME_KEYNOTE.hero.secondaryCta}</span>
              </Link>
            </div>

            {/* Direct Link to Live 6-Scenario Audio Showcase */}
            <div className="mt-8">
              <Link
                to="/products/voice"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 transition-colors hover:text-[#22D3EE]"
              >
                <Play className="h-3.5 w-3.5 text-[#22D3EE] fill-current shrink-0" />
                <span>体验 6 大复杂外呼实战 · 24kHz 真人音色克隆与 AI 实时策略演练</span>
              </Link>
            </div>
          </div>

          {/* Mobile & Tablet Clean Visual Stage below Hero Copy */}
          <div className="mt-12 lg:hidden">
            <KeynoteVisual
              filename="hero-keynote-matrix.jpg"
              alt="ORIVEX 光学八角矩阵主视觉"
              variant="hero"
              objectPosition="object-[72%_50%]"
              className="aspect-[16/10] w-full rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* Screen 2: 4-Metric Keynote Big-Number Strip */}
      <section className="bg-[#04070F] border-t border-white/10 py-24 lg:py-32 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {HOME_KEYNOTE.metrics.map((m) => (
              <div key={m.value} className="text-center lg:text-left">
                <div className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent tabular-nums">
                  {m.value}
                </div>
                <div className="mt-3 text-sm sm:text-[15px] font-medium text-slate-400">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 3: Six-Product Bento Showcase (Ceramic White) */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-slate-950 leading-[1.18]">
              <span className="inline-block">六大引擎，</span>
              <span className="inline-block">全栈原生协同</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500">
              {HOME_KEYNOTE.productsSection.subtitle}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-8 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:bg-white"
              >
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#2563EB]">
                    {product.tier}
                  </div>
                  <div className="mt-5 text-2xl font-bold tracking-tight text-slate-950">
                    {product.enName}
                  </div>
                  <div className="mt-1 text-base font-semibold text-slate-700">
                    {product.zhTitle}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500">
                    {product.cardLine}
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 group-hover:text-[#2563EB] transition-colors">
                  <span>了解详情</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 4: SaaS × MaaS Dual-Engine Keynote Screen (Obsidian Dark) */}
      <section className="bg-[#04070F] py-28 lg:py-36 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-10">
              <div>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.16] text-white">
                  <span className="block whitespace-nowrap">超越纯 SaaS，</span>
                  <span className="mt-1.5 block whitespace-nowrap bg-gradient-to-r from-white to-[#93C5FD] bg-clip-text text-transparent">
                    双核引擎驱动
                  </span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-400">
                  {HOME_KEYNOTE.dualEngine.subtitle}
                </p>
              </div>

              <div className="space-y-7 border-t border-white/10 pt-8">
                {HOME_KEYNOTE.dualEngine.pillars.map((pillar) => (
                  <div key={pillar.tag} className="space-y-1.5">
                    <div className="font-mono text-xs font-semibold tracking-wider text-[#22D3EE]">
                      {pillar.tag}
                    </div>
                    <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/maas"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                >
                  <span>{HOME_KEYNOTE.dualEngine.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <KeynoteVisual
                filename="maas-neural-core.jpg"
                alt="ORIVEX MaaS 垂域小模型计算核心"
                variant="maas"
                className="aspect-[16/10] w-full rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Screen 5: Clean Full-Width Closing CTA */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-slate-950 leading-[1.18]">
            <span className="inline-block">开启 AI-Native&nbsp;</span>
            <span className="inline-block">资产保全时代</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-500">
            {HOME_KEYNOTE.closing.subtitle}
          </p>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-9 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_16px_40px_-14px_rgba(37,99,235,0.75)] transition-colors duration-150 hover:bg-[#1D4ED8]"
            >
              <span>{HOME_KEYNOTE.closing.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
