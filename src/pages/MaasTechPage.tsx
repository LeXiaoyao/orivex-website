import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShieldCheck, Lock, Radio, Database } from 'lucide-react'
import { MAAS_TECH_CONTENT } from '../data/keynoteContent'
import { KeynoteVisual } from '../components/KeynoteVisual'

export function MaasTechPage() {
  const { hero, comparison, flywheel, zeroTrust } = MAAS_TECH_CONTENT
  const zeroTrustIcons = [Lock, ShieldCheck, Database, Radio]

  return (
    <div className="keynote-page-enter">
      {/* Dark Tech Keynote Hero */}
      <section className="relative overflow-hidden bg-[#04070F] pt-36 pb-24 lg:pt-44 lg:pb-32 text-white">
        <div className="pointer-events-none absolute inset-0 studio-grid-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            ORIVEX TECHNOLOGY &amp; MAAS
          </p>
          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.1] tracking-[-0.03em] text-white max-w-4xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-xl text-slate-300 leading-relaxed">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* Screen 1: 受控混合智能体 (3 Clean Side-by-Side Keynote Cards, Zero Dense Table) */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-slate-950">
              {comparison.headline}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500">{comparison.subtitle}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {comparison.cards.map((card) => (
              <div
                key={card.title}
                className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between ${
                  card.highlight
                    ? 'bg-[#04070F] text-white border border-[#2563EB]/50 shadow-[0_24px_64px_-24px_rgba(37,99,235,0.45)]'
                    : 'bg-[#F8FAFC] text-slate-900 border border-slate-200'
                }`}
              >
                <div>
                  <div
                    className={`font-mono text-xs font-semibold tracking-wide ${
                      card.highlight ? 'text-[#22D3EE]' : 'text-slate-400'
                    }`}
                  >
                    {card.tag}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight">{card.title}</h3>

                  <ul className="mt-8 space-y-4">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            card.highlight ? 'text-[#22D3EE]' : 'text-slate-400'
                          }`}
                        />
                        <span className={card.highlight ? 'text-slate-200' : 'text-slate-600'}>
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 2: SLM 垂域小模型工场 (Dark Studio + 4-Step Flywheel) */}
      <section className="bg-[#04070F] py-28 lg:py-36 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
                SLM STUDIO · MODEL AS A SERVICE
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white">
                {flywheel.headline}
              </h2>
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
                {flywheel.subtitle}
              </p>
              <div className="pt-3">
                <Link
                  to="/products/maas"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#60A5FA] hover:text-[#93C5FD]"
                >
                  <span>查看四大垂域小模型规格</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <KeynoteVisual
                filename="maas-neural-core.jpg"
                alt="ORIVEX SLM 垂域小模型工场"
                variant="maas"
                className="aspect-[16/10] w-full rounded-3xl"
              />
            </div>
          </div>

          {/* 4-Step Clean Horizontal Flywheel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/10 pt-14">
            {flywheel.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 space-y-3"
              >
                <div className="font-mono text-xs font-semibold text-[#22D3EE]">{step.num}</div>
                <div className="text-xl font-bold text-white">{step.title}</div>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 3: 零信任合规底座 (Ceramic White) */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-slate-950">
              {zeroTrust.headline}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500">{zeroTrust.subtitle}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {zeroTrust.pillars.map((pillar, idx) => {
              const Icon = zeroTrustIcons[idx]
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-8 sm:p-10 flex items-start gap-5"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#04070F] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-950">{pillar.title}</h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
