import { useEffect, useState } from 'react'
import {
  Lock,
  Unlock,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  Activity,
  Radio,
} from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'

export function VoiceFsmPanel() {
  const demo = SITE_CONTENT.interactiveDemos.voiceAgentStateMachine
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const scenario = demo.scenarios[scenarioIdx]
  const currentStep = scenario.trace[stepIdx] ?? scenario.trace[0]
  const visibleTrace = scenario.trace.slice(0, stepIdx + 1)

  useEffect(() => {
    if (!isPlaying) return
    if (stepIdx >= scenario.trace.length - 1) {
      setIsPlaying(false)
      return
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, scenario.trace.length - 1))
    }, 1700)
    return () => window.clearTimeout(timer)
  }, [isPlaying, stepIdx, scenario.trace.length])

  const switchScenario = (idx: number) => {
    setIsPlaying(false)
    setScenarioIdx(idx)
    setStepIdx(0)
  }

  return (
    <div id="demo-voice-fsm" className="space-y-6">
      {/* Top Scenario Switcher & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="外呼状态机场景切换">
          {demo.scenarios.map((sc, idx) => {
            const active = idx === scenarioIdx
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchScenario(idx)}
                className={`rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'border-[#3B82F6] bg-[#2563EB]/20 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {sc.shortLabel}
              </button>
            )
          })}
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false)
              setStepIdx((prev) => Math.max(0, prev - 1))
            }}
            disabled={stepIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>上一步</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= scenario.trace.length - 1) {
                setStepIdx(0)
                setIsPlaying(true)
              } else {
                setIsPlaying((prev) => !prev)
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? '暂停演练' : stepIdx === scenario.trace.length - 1 ? '重新演练' : '自动演练'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false)
              setStepIdx((prev) => Math.min(scenario.trace.length - 1, prev + 1))
            }}
            disabled={stepIdx >= scenario.trace.length - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>下一步</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false)
              setStepIdx(0)
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 cursor-pointer"
            title="重置"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>重置</span>
          </button>
        </div>
      </div>

      {/* Scenario Summary + Session Telemetry */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-xs">
        <p className="text-slate-300 leading-relaxed">{scenario.summary}</p>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
          <span>SESSION: {scenario.syntheticContext.sessionId}</span>
          <span>ROUTE: {scenario.syntheticContext.routePool}</span>
          <span className="text-emerald-400 font-semibold">
            SENSITIVE LEAKS: {scenario.syntheticContext.sensitiveDisclosureCount}
          </span>
        </div>
      </div>

      {/* Main Split: Left FSM Graph + Guardrail Inspector, Right Live Dialogue Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 9-Node FSM Topology + Active Guardrail Telemetry */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/10 bg-[#070B14]/80 p-4">
            <div className="flex items-center justify-between mb-3.5">
              <div className="text-xs font-semibold text-slate-200">SOP 有限状态机节点拓扑</div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                  currentStep.disclosureLocked
                    ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300'
                    : 'border-cyan-500/35 bg-cyan-500/12 text-cyan-300'
                }`}
              >
                {currentStep.disclosureLocked ? (
                  <Lock className="h-3 w-3" />
                ) : (
                  <Unlock className="h-3 w-3" />
                )}
                {currentStep.disclosureLocked ? 'HARD-LOCK: 零披露锁态' : 'VERIFIED: 核验已解锁'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {demo.fsmNodes.map((node) => {
                const isCurrent = node.id === currentStep.state
                const isVisited = visibleTrace.some((t) => t.state === node.id)
                return (
                  <div
                    key={node.id}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs transition-colors duration-150 ${
                      isCurrent
                        ? 'border-[#3B82F6] bg-[#2563EB]/20 text-white shadow-[0_0_0_1px_rgba(59,130,246,0.35)]'
                        : isVisited
                          ? 'border-emerald-500/25 bg-emerald-500/[0.06] text-slate-200'
                          : 'border-white/[0.07] bg-white/[0.02] text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          isCurrent
                            ? 'bg-[#38BDF8]'
                            : isVisited
                              ? 'bg-emerald-400'
                              : 'bg-slate-600'
                        }`}
                      />
                      <span className="truncate font-medium">{node.label}</span>
                    </div>
                    <span className="font-mono text-[10px] opacity-80 shrink-0">{node.layer}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Current Step Guardrail Telemetry Inspector */}
          <div className="rounded-xl border border-white/10 bg-[#070B14]/80 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">当前节点护栏遥测（Step {currentStep.step}/{scenario.trace.length}）</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#38BDF8] tabular-nums">
                <Activity className="h-3.5 w-3.5" />
                {currentStep.latencyMs} ms
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                <div className="text-slate-500">EXECUTION MODE</div>
                <div className="mt-0.5 text-slate-200 truncate">{currentStep.executionMode}</div>
              </div>
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                <div className="text-slate-500">GUARDRAIL DECISION</div>
                <div className="mt-0.5 text-emerald-300 truncate">{currentStep.guardrailDecision}</div>
              </div>
            </div>

            {currentStep.intentDetected && (
              <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 font-mono text-[11px]">
                <span className="text-slate-400">INTENT: <strong className="text-cyan-300">{currentStep.intentDetected}</strong></span>
                {typeof currentStep.riskScore === 'number' && (
                  <span
                    className={`font-semibold tabular-nums ${
                      currentStep.riskScore >= 0.7 ? 'text-amber-300' : 'text-emerald-300'
                    }`}
                  >
                    RISK: {currentStep.riskScore.toFixed(2)}
                  </span>
                )}
              </div>
            )}

            {currentStep.blockedFields.length > 0 ? (
              <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.07] p-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>敏感字段代码级硬锁（上下文 0 注入）</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {currentStep.blockedFields.map((f) => (
                    <span
                      key={f}
                      className="rounded border border-emerald-500/25 bg-[#070B14] px-2 py-0.5 font-mono text-[11px] text-emerald-200"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ) : currentStep.policyCheck ? (
              <div className="rounded-lg border border-cyan-500/25 bg-cyan-500/[0.07] p-3 font-mono text-[11px] text-cyan-200 space-y-1">
                <div className="font-semibold text-cyan-300">POLICY SLOT BOUNDARY CHECK:</div>
                <div>
                  ALLOWED GRACE: &lt;= {currentStep.policyCheck.maxGraceDaysAllowed}d · REQUESTED:{' '}
                  {currentStep.policyCheck.requestedGraceDays}d · VERIFIER:{' '}
                  <strong className="text-emerald-300">
                    {currentStep.policyCheck.complianceVerifierResult}
                  </strong>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Right: Step-by-Step Interactive Dialogue Trace */}
        <div className="lg:col-span-7 flex flex-col rounded-xl border border-white/10 bg-[#070B14]/80 overflow-hidden">
          {/* Stepper Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.025] px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Radio className="h-4 w-4 text-[#38BDF8]" />
              <span>双轨交互流与合规护栏轨迹（点击步骤可回溯）</span>
            </div>
            <div className="flex items-center gap-1">
              {scenario.trace.map((t, idx) => (
                <button
                  key={t.step}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false)
                    setStepIdx(idx)
                  }}
                  aria-label={`跳至第 ${t.step} 步`}
                  className={`h-6 w-6 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer tabular-nums ${
                    idx === stepIdx
                      ? 'bg-[#2563EB] text-white'
                      : idx < stepIdx
                        ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                        : 'bg-white/[0.06] text-slate-400 hover:bg-white/12'
                  }`}
                >
                  {t.step}
                </button>
              ))}
            </div>
          </div>

          {/* Dialogue Messages */}
          <div className="flex-1 p-4 sm:p-5 space-y-3.5 max-h-[540px] overflow-y-auto console-scroll">
            {visibleTrace.map((item) => {
              const isCurrent = item.step === currentStep.step
              const isAgent = item.speaker === 'AGENT'
              const isSystem = item.speaker === 'SYSTEM'
              return (
                <div
                  key={item.step}
                  onClick={() => {
                    setIsPlaying(false)
                    setStepIdx(item.step - 1)
                  }}
                  className={`rounded-xl border p-3.5 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-[#3B82F6]/70 bg-[#2563EB]/12'
                      : 'border-white/[0.08] bg-white/[0.025] hover:border-white/15'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 font-semibold ${
                          isSystem
                            ? 'bg-slate-700/80 text-slate-200'
                            : isAgent
                              ? 'bg-[#2563EB]/30 text-[#93C5FD]'
                              : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {isSystem ? 'ORIVEX RUNTIME' : isAgent ? 'ORIVEX VOICE AGENT' : 'CALLEE (合成被叫)'}
                      </span>
                      <span className="text-slate-400">{item.state}</span>
                    </div>
                    <span className="text-slate-400 tabular-nums">{item.latencyMs} ms</span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-100">{item.utterance}</p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-0.5 text-emerald-300">
                      <ShieldCheck className="h-3 w-3" />
                      {item.guardrailDecision}
                    </span>
                    {item.bargeInDetected && (
                      <span className="inline-flex items-center gap-1 rounded bg-cyan-500/15 px-2 py-0.5 text-cyan-300">
                        <ShieldAlert className="h-3 w-3" />
                        BARGE-IN 停播回执 @ 68%
                      </span>
                    )}
                    {item.intentDetected && (
                      <span className="rounded bg-white/[0.05] px-2 py-0.5 text-slate-300">
                        INTENT: {item.intentDetected}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
