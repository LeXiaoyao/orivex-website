import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { PRODUCTS, type ProductSlug } from '../data/keynoteContent'
import { LiveVoiceCopilotStage } from '../components/LiveVoiceCopilotStage'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const productIndex = PRODUCTS.findIndex((p) => p.slug === (slug as ProductSlug))
  const [activeModeIdx, setActiveModeIdx] = useState(0)

  useEffect(() => {
    setActiveModeIdx(0)
  }, [slug])

  if (productIndex === -1) {
    return <Navigate to="/products" replace />
  }

  const product = PRODUCTS[productIndex]
  const nextProduct = PRODUCTS[(productIndex + 1) % PRODUCTS.length]
  const activeMode = product.spotlightModes[activeModeIdx] ?? product.spotlightModes[0]
  const showLiveAudioStage = product.slug === 'voice' || product.slug === 'desk'

  const toneBadgeClass =
    activeMode.statusTone === 'emerald'
      ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300'
      : activeMode.statusTone === 'amber'
        ? 'border-amber-500/35 bg-amber-500/12 text-amber-300'
        : activeMode.statusTone === 'cyan'
          ? 'border-[#22D3EE]/35 bg-[#22D3EE]/12 text-[#67E8F9]'
          : 'border-[#3B82F6]/35 bg-[#2563EB]/18 text-[#93C5FD]'

  return (
    <div key={product.slug} className="keynote-page-enter">
      {/* Screen 1: Dedicated Product Keynote Hero */}
      <section className="relative overflow-hidden bg-[#04070F] pt-36 pb-24 lg:pt-44 lg:pb-32 text-white">
        <div className="pointer-events-none absolute inset-0 studio-grid-dark" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 right-[-10%] h-[480px] w-[520px] rounded-full opacity-35 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(37,99,235,0.6) 0%, rgba(6,182,212,0.22) 52%, rgba(4,7,15,0) 76%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>产品矩阵 / {product.enName}</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
              {product.tier} · {product.enName}
            </span>
          </div>

          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.1] tracking-[-0.03em] text-white max-w-4xl">
            {product.heroHeadline}
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-xl text-slate-300 leading-relaxed">
            {product.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {product.deliveryModes.map((mode) => (
              <span
                key={mode}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300"
              >
                {mode}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to={`/contact?product=${product.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-8 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-[0_14px_38px_-12px_rgba(37,99,235,0.85)] transition-colors hover:bg-[#1D4ED8]"
            >
              <span>预约 {product.enName} 专属演示</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Screen 2: 3-Card Bento Core Highlights (Ceramic White) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {product.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-8 sm:p-9 space-y-4"
              >
                <div className="font-mono text-xs font-semibold tracking-wide text-[#2563EB]">
                  {item.keyword}
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950">{item.title}</h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 3: Interactive Keynote Spotlight (Dark) */}
      <section className="bg-[#04070F] py-24 lg:py-32 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white">
              {showLiveAudioStage ? '有声实时 ASR 与 AI 决策演练' : product.spotlightTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-400">
              {showLiveAudioStage
                ? '实时流式语音转写、关键词瞬间捕获、客户意愿定位与催收策略动态生成。'
                : product.spotlightSubtitle}
            </p>
          </div>

          {showLiveAudioStage ? (
            <LiveVoiceCopilotStage />
          ) : (
            <div className="space-y-8">
              {/* Sleek Apple/NIO-Style Mode Selector Pills */}
              <div
                className="flex flex-wrap gap-2.5"
                role="tablist"
                aria-label={product.spotlightTitle}
              >
                {product.spotlightModes.map((mode, idx) => {
                  const selected = idx === activeModeIdx
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveModeIdx(idx)}
                      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-white text-[#04070F]'
                          : 'bg-white/[0.06] text-slate-300 hover:bg-white/12 hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  )
                })}
              </div>

              {/* Clean Keynote Feature Stage Card */}
              <div className="rounded-3xl border border-white/12 bg-[#070D1C] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] bg-gradient-to-r from-white via-[#93C5FD] to-[#22D3EE] bg-clip-text text-transparent tabular-nums">
                    {activeMode.metric}
                  </div>
                  <div
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${toneBadgeClass}`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{activeMode.status}</span>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10">
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {activeMode.headline}
                  </h3>
                  <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                    {activeMode.caption}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Screen 4: Clean Next-Product Navigation Bar */}
      <section className="bg-white py-20 lg:py-24 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              继续探索下一款引擎
            </div>
            <Link
              to={`/products/${nextProduct.slug}`}
              className="group mt-2 inline-flex items-center gap-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 hover:text-[#2563EB] transition-colors"
            >
              <span>
                {nextProduct.enName} · {nextProduct.zhTitle}
              </span>
              <ArrowRight className="h-6 w-6 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </div>

          <Link
            to={`/contact?product=${product.slug}`}
            className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] shrink-0"
          >
            <span>预约该产品演示</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
