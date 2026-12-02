import { useState } from 'react'
import {
  ArrowRight,
  ShieldCheck,
  Lock,
  Unlock,
  Terminal,
  Activity,
  CheckCircle2,
  Play,
} from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'

interface HeroSectionProps {
  onJumpToVoiceDemo: () => void
  onJumpToContact: () => void
}

export function HeroSection({ onJumpToVoiceDemo, onJumpToContact }: HeroSectionProps) {
  const { hero } = SITE_CONTENT
  const [activeModeIdx, setActiveModeIdx] = useState(0)
  const activeMode = hero.consolePreview.modes[activeModeIdx]

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#070B14] pt-28 pb-20 lg:pt-36 lg:pb-24 text-white"
    >
      {/* Precision architectural coordinate grid + restrained cobalt atmospheric glow */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 right-[-8%] h-[560px] w-[620px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.58) 0%, rgba(6,182,212,0.22) 52%, rgba(7,11,20,0) 75%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#070B14] to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Brand Architecture Value Proposition */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[#60A5FA]">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4]" aria-hidden="true" />
              <span className="tracking-wide">{hero.eyebrow}</span>
            </div>

            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold leading-[1.14] tracking-[-0.025em] text-white">
              <span className="block">{hero.headlineLine1}</span>
              <span className="mt-1.5 block bg-gradient-to-r from-[#60A5FA] via-[#38BDF8] to-[#06B6D4] bg-clip-text text-transparent">
                {hero.headlineLine2}
              </span>
            </h1>

            <p className="max-w-2xl text-[15px] sm:text-base leading-[1.78] text-slate-300">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onJumpToContact}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-[0_14px_34px_-10px_rgba(37,99,235,0.75)] transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onJumpToVoiceDemo}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm sm:text-[15px] font-medium text-slate-100 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.08] cursor-pointer"
              >
                <Play className="h-4 w-4 text-[#38BDF8]" />
                <span>{hero.secondaryCta.label}</span>
              </button>
            </div>

            {/* 4 Engineering Footnotes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6">
              {hero.engineeringFootnotes.map((item) => (
                <div key={item.tag} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <div>
                    <div className="text-sm font-semibold text-white">{item.tag}</div>
                    <div className="mt-0.5 text-[13px] leading-relaxed text-slate-400">
                      {item.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Live Interactive Mini-Console (ORIVEX HYBRID RUNTIME) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/12 bg-[#0B1220]/95 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)] overflow-hidden">
              {/* Console Header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.025] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#38BDF8]" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-200">
                    {hero.consolePreview.headerTitle}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  SaaS + MaaS v2.4
                </span>
              </div>

              {/* Status Telemetry Strip */}
              <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#070B14]/60 px-4 py-3">
                {hero.consolePreview.statusBadges.map((badge) => {
                  const toneStyle =
                    badge.tone === 'emerald'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : badge.tone === 'cyan'
                        ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                        : 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                  return (
                    <span
                      key={badge.label}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] font-medium ${toneStyle}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          badge.tone === 'emerald'
                            ? 'bg-emerald-400'
                            : badge.tone === 'cyan'
                              ? 'bg-cyan-400'
                              : 'bg-blue-400'
                        }`}
                      />
                      {badge.label}
                    </span>
                  )
                })}
              </div>

              {/* Interactive Runtime Mode Switcher */}
              <div className="p-4 sm:p-5 space-y-4">
                <div
                  className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#070B14]/80 p-1"
                  role="tablist"
                  aria-label="运行态节点预览"
                >
                  {hero.consolePreview.modes.map((mode, idx) => {
                    const selected = idx === activeModeIdx
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveModeIdx(idx)}
                        className={`rounded-lg px-1.5 sm:px-2.5 py-2 text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'bg-[#2563EB] text-white'
                            : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
                        }`}
                      >
                        {mode.label}
                      </button>
                    )
                  })}
                </div>

                {/* Active State-Machine Telemetry Card */}
                <div className="rounded-xl border border-white/10 bg-[#070B14]/90 p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {activeMode.id === 'hard-lock' ? (
                        <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Unlock className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                      )}
                      <span className="truncate font-mono text-xs font-semibold text-white">
                        {activeMode.node}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-xs text-[#38BDF8] tabular-nums shrink-0">
                      <Activity className="h-3 w-3" />
                      {activeMode.latency}
                    </span>
                  </div>

                  {/* Lock & Engine Metadata — stacked on mobile to avoid mid-phrase truncation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[11px]">
                    <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2">
                      <div className="text-slate-500">EXECUTION</div>
                      <div className="mt-0.5 text-slate-200 break-words">{activeMode.engine}</div>
                    </div>
                    <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2">
                      <div className="text-slate-500">PRIVACY GATE</div>
                      <div
                        className={`mt-0.5 break-words ${
                          activeMode.id === 'hard-lock' ? 'text-emerald-300' : 'text-cyan-300'
                        }`}
                      >
                        {activeMode.lockState}
                      </div>
                    </div>
                  </div>

                  {/* Blocked Sensitive Fields Visual Proof */}
                  {activeMode.blocked.length > 0 && (
                    <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.07] px-3 py-2">
                      <div className="font-mono text-[11px] font-medium text-emerald-300">
                        BLOCKED CONTEXT FIELDS (0 INJECTED):
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {activeMode.blocked.map((field) => (
                          <span
                            key={field}
                            className="rounded bg-[#070B14] px-2 py-0.5 font-mono text-[11px] text-emerald-200 border border-emerald-500/20"
                          >
                            {field}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Synthesized Utterance Preview */}
                  <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-3">
                    <div className="text-[11px] font-medium text-slate-400">受控输出预览（合成演练）</div>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-100">
                      {activeMode.utterance}
                    </p>
                  </div>

                  {/* Guardrail Decision Footer */}
                  <div className="flex items-center justify-between pt-1 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {activeMode.decision}
                    </span>
                    <button
                      type="button"
                      onClick={onJumpToVoiceDemo}
                      className="text-[#60A5FA] hover:text-[#93C5FD] underline-offset-4 hover:underline cursor-pointer"
                    >
                      完整演练 →
                    </button>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-400">
                  {hero.consolePreview.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
