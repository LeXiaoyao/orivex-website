import { useState } from 'react'
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Cloud,
  Server,
  Headphones,
  Users,
  Network,
} from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'

export function ComparisonAndFlywheelSection() {
  const { comparisonMatrix, slmFlywheel, workbenchOverview } = SITE_CONTENT
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0)
  const activeScenario = comparisonMatrix.scenarioTabs[activeScenarioIdx]

  const workbenchIcons = [Headphones, Users, Network]

  return (
    <>
      {/* Section 6: Technical Comparison Matrix (Ceramic White) */}
      <section id="comparison-matrix" className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
              {comparisonMatrix.eyebrow}
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-slate-900">
              {comparisonMatrix.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {comparisonMatrix.subtitle}
            </p>
          </div>

          {/* Responsive Comparison Table */}
          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 shadow-[0_12px_36px_-22px_rgba(15,23,42,0.16)]">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="w-[18%] py-4 px-5 text-xs font-semibold text-slate-500">
                    核心工程评估维度
                  </th>
                  {comparisonMatrix.columns.map((col) => (
                    <th
                      key={col.id}
                      className={`w-[27.3%] py-4 px-5 ${
                        col.highlight
                          ? 'bg-[#2563EB]/[0.06] border-x border-t-2 border-x-[#2563EB]/20 border-t-[#2563EB]'
                          : ''
                      }`}
                    >
                      <div
                        className={`text-sm font-bold ${
                          col.highlight ? 'text-[#1D4ED8]' : 'text-slate-800'
                        }`}
                      >
                        {col.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] font-medium text-slate-500">
                        {col.enTitle}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {comparisonMatrix.rows.map((row) => (
                  <tr key={row.dimension} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5 font-semibold text-slate-900 align-top">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-[13px] leading-relaxed text-slate-600 align-top">
                      {row.legacyTree}
                    </td>
                    <td className="py-4 px-5 text-[13px] leading-relaxed text-slate-600 align-top">
                      {row.rawLlm}
                    </td>
                    <td className="py-4 px-5 text-[13px] leading-relaxed font-medium text-slate-900 bg-[#2563EB]/[0.035] border-x border-[#2563EB]/15 align-top">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{row.orivexHybrid}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 3 Interactive Scenario Comparison Tabs */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">高频极限场景响应对比</h3>
                <p className="mt-1 text-sm text-slate-600">
                  切换不同高敏感金融外呼场景，直观对比三类架构的真实边界行为。
                </p>
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="高频极限场景对比"
              >
                {comparisonMatrix.scenarioTabs.map((tab, idx) => {
                  const active = idx === activeScenarioIdx
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveScenarioIdx(idx)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800">
              {activeScenario.prompt}
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <XCircle className="h-4 w-4 text-rose-500" />
                  <span>传统静态模板树</span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600">
                  {activeScenario.legacyBehavior}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <span>纯通用大模型裸跑</span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600">
                  {activeScenario.rawLlmBehavior}
                </p>
              </div>

              <div className="rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                  <span>ORIVEX 受控混合式智能体</span>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed font-medium text-slate-900">
                  {activeScenario.orivexBehavior}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Vertical SLM & MaaS Flywheel + Workbench Pillars (Slate Mist) */}
      <section id="slm-flywheel" className="bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* SLM & MaaS Flywheel */}
          <div>
            <div className="max-w-3xl">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                {slmFlywheel.eyebrow}
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-slate-900">
                {slmFlywheel.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {slmFlywheel.subtitle}
              </p>
            </div>

            {/* Dual Delivery Channels */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {slmFlywheel.dualDeliveryModes.map((mode, idx) => {
                const Icon = idx === 0 ? Cloud : Server
                return (
                  <div
                    key={mode.id}
                    className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.14)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                          idx === 0 ? 'bg-[#2563EB] text-white' : 'bg-slate-900 text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        {mode.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-slate-900">{mode.title}</h3>
                    <p className="mt-2.5 text-sm leading-[1.75] text-slate-600">
                      {mode.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                      {mode.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB]" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* 5-Stage Horizontal Engineering Pipeline */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {slmFlywheel.stages.map((st, idx) => (
                <div
                  key={st.stage}
                  className="relative rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#2563EB]">
                        {st.stage}
                      </span>
                      {idx < slmFlywheel.stages.length - 1 && (
                        <ArrowRight className="hidden lg:block h-4 w-4 text-slate-300" />
                      )}
                    </div>
                    <h4 className="mt-3 text-[15px] font-bold text-slate-900">{st.title}</h4>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-400">{st.enTitle}</div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">{st.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Workbench & Routing 3-Pillar Overview */}
          <div className="border-t border-slate-200 pt-16">
            <div className="max-w-3xl">
              <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                {workbenchOverview.eyebrow}
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900">
                {workbenchOverview.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {workbenchOverview.subtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {workbenchOverview.pillars.map((pillar, idx) => {
                const Icon = workbenchIcons[idx]
                return (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                        <div className="font-mono text-[11px] text-slate-500">{pillar.enTitle}</div>
                      </div>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {pillar.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
