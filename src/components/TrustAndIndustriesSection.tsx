import {
  Radio,
  Lock,
  Database,
  FileCheck2,
  ShieldCheck,
  Building2,
  Landmark,
  Briefcase,
  Users,
  ArrowRight,
} from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'

interface TrustAndIndustriesSectionProps {
  onJumpToContact: () => void
}

export function TrustAndIndustriesSection({ onJumpToContact }: TrustAndIndustriesSectionProps) {
  const { trustCenter, industries, brand } = SITE_CONTENT
  const trustIcons = [Radio, Lock, Database, FileCheck2]
  const industryIcons = [Building2, Landmark, Briefcase, Users]

  return (
    <>
      {/* Section 9: Trust, Compliance & Security Center (Deep Obsidian Authority Band) */}
      <section
        id="trust-center"
        className="relative bg-[#0B1220] py-20 lg:py-24 text-white border-y border-white/10"
      >
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              {trustCenter.eyebrow}
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white">
              {trustCenter.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {trustCenter.subtitle}
            </p>
          </div>

          {/* 4 Authoritative Security Pillars */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {trustCenter.pillars.map((pillar, idx) => {
              const Icon = trustIcons[idx]
              return (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-white/10 bg-[#070B14]/85 p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/15 text-[#60A5FA]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] font-medium text-slate-400">
                        {pillar.enTitle}
                      </div>
                      <h3 className="mt-1 text-lg font-bold text-white">{pillar.title}</h3>
                      <p className="mt-3 text-sm leading-[1.75] text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Regulatory Alignment & Telecom Business Scope Strip */}
          <div className="mt-8 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-300">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                <span>监管合规对齐与工商资质范围声明</span>
              </div>
              <span className="font-mono text-xs text-slate-300">
                {brand.legalNameZh} · 统一社会信用代码 {brand.unifiedSocialCreditCode}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
              {trustCenter.regulatoryAlignments.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-200"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-slate-300">
              <strong className="text-white">增值电信经营范围说明：</strong>
              {brand.telecomComplianceNote}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Target Industries (ORIVEX CORP., Ceramic White) */}
      <section id="industries" className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                {industries.eyebrow}
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-slate-900">
                {industries.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onJumpToContact}
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
            >
              <span>获取对应行业交付蓝图</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.segments.map((seg, idx) => {
              const Icon = industryIcons[idx]
              return (
                <div
                  key={seg.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shrink-0">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-mono text-[11px] font-medium text-slate-500">
                          {seg.enTitle}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">{seg.title}</h3>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div>
                        <div className="text-xs font-semibold text-slate-500">核心业务与合规挑战</div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {seg.painPoint}
                        </p>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="text-xs font-semibold text-[#2563EB]">
                          ORIVEX 推荐交付蓝图
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {seg.deploymentBlueprint}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80">
                    <div className="text-xs font-semibold text-slate-500 mb-2">推荐产品组合</div>
                    <div className="flex flex-wrap gap-2">
                      {seg.recommendedStack.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-[#2563EB]/20 bg-[#2563EB]/[0.06] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
