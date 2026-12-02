import { Layers, Cpu, Wrench, ArrowDownUp } from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'

export function TrustStripAndArchitecture() {
  const { trustStrip, businessArchitecture } = SITE_CONTENT
  const layerIcons = [Layers, Cpu, Wrench]

  return (
    <>
      {/* Section 2: Architecture Trust Strip (Ceramic White) */}
      <section className="bg-white border-y border-slate-200" aria-label="核心架构指标">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-slate-200">
            {trustStrip.map((item) => (
              <div key={item.id} className="py-7 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <div className="font-mono text-2xl sm:text-[26px] font-bold tracking-tight text-[#2563EB] tabular-nums">
                  {item.metric}
                </div>
                <div className="mt-2 text-[15px] font-semibold text-slate-900">{item.title}</div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: 3-Layer SaaS + MaaS + Custom Services Business Architecture (Slate Mist) */}
      <section
        id="architecture"
        className="relative bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
              {businessArchitecture.eyebrow}
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-slate-900">
              {businessArchitecture.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {businessArchitecture.subtitle}
            </p>
          </div>

          {/* 3-Tier Interlocking Architectural Blueprint */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {businessArchitecture.layers.map((layer, index) => {
              const Icon = layerIcons[index]
              const isMaaS = index === 1
              return (
                <div
                  key={layer.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-shadow duration-200 ${
                    isMaaS
                      ? 'border-[#2563EB]/35 bg-white shadow-[0_18px_46px_-22px_rgba(37,99,235,0.28)]'
                      : 'border-slate-200/90 bg-white shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                          isMaaS
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-wide text-slate-500">
                        {layer.tier} · {layer.enTag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-slate-900">{layer.title}</h3>
                    <p className="mt-3 text-sm leading-[1.75] text-slate-600">{layer.summary}</p>
                  </div>

                  {/* Contained Modules List */}
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <div className="text-xs font-semibold text-slate-500 mb-2.5">核心承载模块</div>
                    <div className="flex flex-wrap gap-2">
                      {layer.modules.map((mod) => (
                        <span
                          key={mod}
                          className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium ${
                            isMaaS
                              ? 'bg-[#2563EB]/8 text-[#1D4ED8] border border-[#2563EB]/20'
                              : 'bg-slate-100 text-slate-800 border border-slate-200/80'
                          }`}
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Architectural Synergy Strip */}
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <ArrowDownUp className="h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>
                <strong className="font-semibold text-slate-900">三层双向解耦协同：</strong>
                可独立订阅单层模块（如仅接入 MaaS 垂直模型 API 或合规线路），亦可整套落地私有化全栈底座并承接深度定制开发。
              </span>
            </div>
            <span className="font-mono text-xs font-medium text-slate-500 shrink-0">
              CLOUD · VPC · AIR-GAPPED
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
