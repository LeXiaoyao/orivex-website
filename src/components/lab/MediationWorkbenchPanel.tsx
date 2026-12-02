import { useMemo, useState } from 'react'
import {
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Calculator,
  Users,
  Network,
  FileCheck2,
  Send,
  Zap,
} from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'

const formatRmb = (amount: number) =>
  `¥${amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`

export function MediationWorkbenchPanel() {
  const demo = SITE_CONTENT.interactiveDemos.mediationStrategyWorkbench
  const [transcript, setTranscript] = useState<
    { time: string; speaker: 'AI_SUMMARY' | 'CUSTOMER' | 'MEDIATOR'; text: string }[]
  >(demo.liveTranscript)
  const [adoptedIds, setAdoptedIds] = useState<string[]>([])

  // Installment & Waiver Calculator state
  const [periods, setPeriods] = useState(demo.installmentCalculator.defaultPeriods)
  const [waiverPct, setWaiverPct] = useState(
    Math.round(demo.installmentCalculator.defaultWaiverRate * 100)
  )

  // Elastic Cloud Seat burst simulation
  const [burstMode, setBurstMode] = useState(false)

  // Interactive Multi-Carrier Route Weights
  const [routeWeights, setRouteWeights] = useState<Record<string, number>>(() =>
    Object.fromEntries(demo.strategyOrchestrator.routes.map((r) => [r.routeId, r.trafficWeightPct]))
  )

  // Compliance pacing controls
  const [dailyCap, setDailyCap] = useState(2)
  const [cooldownHours, setCooldownHours] = useState(48)

  const calc = useMemo(() => {
    const principal = demo.installmentCalculator.principalCny
    const fee = demo.installmentCalculator.accruedFeeCny
    const waiverRate = waiverPct / 100
    const waivedFee = fee * waiverRate
    const netPayable = principal + (fee - waivedFee)
    const perPeriod = netPayable / periods
    const requiresApproval = waiverRate > demo.installmentCalculator.maxSelfApproveWaiverRate
    return { waivedFee, netPayable, perPeriod, requiresApproval }
  }, [demo.installmentCalculator, periods, waiverPct])

  const routeMetrics = useMemo(() => {
    const routes = demo.strategyOrchestrator.routes
    const total = routes.reduce((acc, r) => acc + (routeWeights[r.routeId] ?? 0), 0) || 1
    const weightedAnswerRate = routes.reduce(
      (acc, r) => acc + r.simulatedAnswerRatePct * ((routeWeights[r.routeId] ?? 0) / total),
      0
    )
    const weightedCost = routes.reduce(
      (acc, r) => acc + r.costPerMinIndex * ((routeWeights[r.routeId] ?? 0) / total),
      0
    )
    return {
      total,
      weightedAnswerRate: weightedAnswerRate.toFixed(1),
      weightedCost: weightedCost.toFixed(2),
    }
  }, [demo.strategyOrchestrator.routes, routeWeights])

  const adoptScript = (id: string, script: string) => {
    if (adoptedIds.includes(id)) return
    setAdoptedIds((prev) => [...prev, id])
    setTranscript((prev) => [
      ...prev,
      {
        time: '14:21:42',
        speaker: 'MEDIATOR',
        text: script,
      },
    ])
  }

  const activeSeats = burstMode ? 96 : demo.elasticSeatPool.activeCloudSeats
  const totalPool = demo.elasticSeatPool.activeCloudSeats + demo.elasticSeatPool.standbyElasticCapacity

  return (
    <div id="demo-mediation-workbench" className="space-y-5">
      {/* Top Case Context & 5 Live Compliance Guardrail Badges */}
      <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-[#2563EB]/25 border border-[#3B82F6]/40 px-2.5 py-1 font-mono font-semibold text-[#93C5FD]">
              #{demo.activeCase.caseId}
            </span>
            <span className="font-semibold text-white">{demo.activeCase.customerAlias}</span>
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-slate-300 tabular-nums">
              {demo.activeCase.maskedPhone}
            </span>
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-slate-300">
              {demo.activeCase.tenantDisplayLabel}
            </span>
            <span className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 text-cyan-300">
              {demo.activeCase.stage} · 逾期 {demo.activeCase.overdueDays} 天
            </span>
          </div>
          <div className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
            待履约总额：<strong className="text-white">{formatRmb(demo.activeCase.totalDueCny)}</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {demo.complianceGuardrailBadges.map((b) => {
            const dotColor =
              b.status === 'safe'
                ? 'bg-emerald-400'
                : b.status === 'watch'
                  ? 'bg-amber-400'
                  : 'bg-cyan-400'
            return (
              <div
                key={b.id}
                className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                  <span>{b.label}</span>
                </div>
                <div className="mt-0.5 font-medium text-slate-100 truncate">{b.value}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 3-Column Interactive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Column 1: Live Transcript + Co-Pilot + Signed Audit Receipt */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-white">AI-人工热接管双声道实录</span>
              <span className="font-mono text-[11px] text-cyan-300">COPILOT ACTIVE</span>
            </div>

            <div className="space-y-2.5 max-h-[250px] overflow-y-auto console-scroll pr-1">
              {transcript.map((item, idx) => (
                <div
                  key={`${item.time}-${idx}`}
                  className={`rounded-lg border p-2.5 text-xs leading-relaxed ${
                    item.speaker === 'AI_SUMMARY'
                      ? 'border-cyan-500/25 bg-cyan-500/[0.07] text-cyan-100'
                      : item.speaker === 'CUSTOMER'
                        ? 'border-white/10 bg-white/[0.03] text-slate-200'
                        : 'border-[#3B82F6]/30 bg-[#2563EB]/12 text-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1">
                    <span>
                      {item.speaker === 'AI_SUMMARY'
                        ? 'AI HANDOFF BRIEF'
                        : item.speaker === 'CUSTOMER'
                          ? 'CUSTOMER'
                          : 'MEDIATOR'}
                    </span>
                    <span>{item.time}</span>
                  </div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>

            {/* Co-Pilot Recommended Compliant Scripts */}
            <div className="mt-4 pt-3 border-t border-white/10 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#60A5FA]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>合规话术实时推荐（点击采纳模拟发送）</span>
              </div>
              {demo.copilotRecommendations.map((rec) => {
                const adopted = adoptedIds.includes(rec.id)
                return (
                  <div
                    key={rec.id}
                    className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5 space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-emerald-300">{rec.tag}</span>
                      <button
                        type="button"
                        onClick={() => adoptScript(rec.id, rec.script)}
                        disabled={adopted}
                        className="inline-flex items-center gap-1 rounded bg-[#2563EB]/25 px-2 py-0.5 text-[11px] font-medium text-[#93C5FD] hover:bg-[#2563EB]/40 disabled:opacity-50 cursor-pointer disabled:cursor-default"
                      >
                        <Send className="h-3 w-3" />
                        <span>{adopted ? '已采纳' : '采纳'}</span>
                      </button>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300">{rec.script}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Dual-Track Signed Audit Receipt */}
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5 font-mono text-[11px] space-y-1.5">
            <div className="flex items-center justify-between text-emerald-300 font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="h-3.5 w-3.5" />
                双轨审计存证回执
              </span>
              <span>{demo.auditReceiptPreview.complianceGateResult}</span>
            </div>
            <div className="text-slate-300">ID: {demo.auditReceiptPreview.receiptId}</div>
            <div className="text-slate-400 tabular-nums">
              TTS 回执: {demo.auditReceiptPreview.ttsPlaybackCompletionPct}% · 状态跃迁:{' '}
              {demo.auditReceiptPreview.sopTransitionsCount} 次 · 计费时长:{' '}
              {demo.auditReceiptPreview.billedDurationSec}s
            </div>
            <div className="truncate text-[10px] text-slate-500">
              {demo.auditReceiptPreview.integrityDigest}
            </div>
          </div>
        </div>

        {/* Column 2: Interactive Policy-Constrained Installment & Waiver Calculator */}
        <div className="lg:col-span-4 rounded-xl border border-white/10 bg-[#070B14]/85 p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <Calculator className="h-4 w-4 text-[#38BDF8]" />
                <span>权限受控分期与费用核减测算器</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400">自审上限 25%</span>
            </div>

            {/* Quick Presets */}
            <div className="grid grid-cols-3 gap-1.5">
              {demo.installmentCalculator.presets.map((preset) => {
                const isSelected =
                  periods === preset.periods && waiverPct === Math.round(preset.waiverRate * 100)
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setPeriods(preset.periods)
                      setWaiverPct(Math.round(preset.waiverRate * 100))
                    }}
                    className={`rounded-lg border px-2 py-2 text-[11px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#3B82F6] bg-[#2563EB]/20 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
                    }`}
                  >
                    {preset.name}
                  </button>
                )
              })}
            </div>

            {/* Period Selector */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>分期期数</span>
                <span className="font-mono text-white tabular-nums">{periods} 期</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {demo.installmentCalculator.periodsOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPeriods(opt)}
                    className={`rounded-lg border py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                      periods === opt
                        ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]'
                    }`}
                  >
                    {opt} 期
                  </button>
                ))}
              </div>
            </div>

            {/* Waiver Percentage Slider */}
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-400">息费核减申请比例（政策最高 40%）</span>
                <span
                  className={`font-mono font-semibold tabular-nums ${
                    calc.requiresApproval ? 'text-amber-300' : 'text-emerald-300'
                  }`}
                >
                  {waiverPct}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                step={5}
                value={waiverPct}
                onChange={(e) => setWaiverPct(Number(e.target.value))}
                aria-label="息费核减申请比例"
                className="w-full orivex-slider"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                <span>0%</span>
                <span className="text-emerald-400/90">坐席自审线 25%</span>
                <span>40% 上限</span>
              </div>
            </div>

            {/* Live Computed Breakdown */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2.5 font-mono text-xs tabular-nums">
              <div className="flex justify-between text-slate-400">
                <span>本金余额</span>
                <span className="text-slate-200">{formatRmb(demo.installmentCalculator.principalCny)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>核减费用金额</span>
                <span className="text-emerald-300">-{formatRmb(calc.waivedFee)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 text-slate-300">
                <span>协商总履约额</span>
                <span className="font-semibold text-white">{formatRmb(calc.netPayable)}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-cyan-300">每期应还估算</span>
                <span className="text-lg font-bold text-white">
                  {formatRmb(calc.perPeriod)}
                </span>
              </div>
            </div>
          </div>

          {/* Real-Time Policy Approval Gate Feedback */}
          {calc.requiresApproval ? (
            <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
              <span>
                <strong>越权拦截生效：</strong>当前核减比例（{waiverPct}%）超过坐席自审上限
                25%，系统已阻断直接口头承诺，需一键提交二级线上审批流。
              </span>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-start gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
              <span>
                <strong>授权边界校验通过：</strong>当前方案处于坐席自审权限内，确认登记后将自动同步全线路履约停拨保护窗。
              </span>
            </div>
          )}
        </div>

        {/* Column 3: Elastic Cloud Seats + Interactive Multi-Carrier Route Weights */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Elastic Cloud Seat Pool */}
          <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <Users className="h-4 w-4 text-[#38BDF8]" />
                <span>ORIVEX Desk 弹性云坐席池</span>
              </span>
              <button
                type="button"
                onClick={() => setBurstMode((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  burstMode
                    ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                    : 'border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                }`}
              >
                <Zap className="h-3 w-3" />
                <span>{burstMode ? '波峰扩容中 (2x)' : '模拟季末波峰扩容'}</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] text-slate-300 tabular-nums">
                <span>在线活跃坐席：{activeSeats} 席</span>
                <span>弹性热备池：{totalPool} 席</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-[width] duration-300"
                  style={{ width: `${Math.round((activeSeats / totalPool) * 100)}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] tabular-nums">
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1.5">
                <span className="text-slate-500 block">AI : 人工配比</span>
                <span className="text-slate-100 font-semibold">
                  {burstMode ? '12 : 1 (波峰)' : demo.elasticSeatPool.aiToHumanConcurrencyRatio}
                </span>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1.5">
                <span className="text-slate-500 block">热转平均等待</span>
                <span className="text-emerald-300 font-semibold">
                  {burstMode ? '3s (弹性扩容)' : `${demo.elasticSeatPool.queueAvgWaitSec}s`}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Multi-Carrier Route Weight Sliders */}
          <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 space-y-3.5 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <Network className="h-4 w-4 text-[#38BDF8]" />
                <span>ORIVEX Connect 多线路路由权重</span>
              </span>
              <span className="font-mono text-[11px] text-emerald-300 tabular-nums">
                加权接通 {routeMetrics.weightedAnswerRate}%
              </span>
            </div>

            <div className="space-y-3">
              {demo.strategyOrchestrator.routes.map((route) => {
                const rawVal = routeWeights[route.routeId] ?? route.trafficWeightPct
                const normalizedPct = Math.round((rawVal / routeMetrics.total) * 100)
                return (
                  <div key={route.routeId} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono font-semibold text-slate-200">{route.routeId}</span>
                      <span className="font-mono text-cyan-300 tabular-nums">
                        占比 {normalizedPct}% · 模拟接通 {route.simulatedAnswerRatePct}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={rawVal}
                      onChange={(e) =>
                        setRouteWeights((prev) => ({
                          ...prev,
                          [route.routeId]: Number(e.target.value),
                        }))
                      }
                      aria-label={`${route.routeId} 路由权重`}
                      className="w-full orivex-slider"
                    />
                  </div>
                )
              })}
            </div>

            {/* Pacing Compliance Guardrail Micro-Sliders */}
            <div className="border-t border-white/10 pt-3 grid grid-cols-2 gap-3 text-[11px]">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>日触达上限</span>
                  <span className="font-mono text-white tabular-nums">{dailyCap} 次</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={dailyCap}
                  onChange={(e) => setDailyCap(Number(e.target.value))}
                  aria-label="单客每日有效触达上限"
                  className="w-full orivex-slider"
                />
              </div>
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>跨线路冷静期</span>
                  <span className="font-mono text-white tabular-nums">{cooldownHours}h</span>
                </div>
                <input
                  type="range"
                  min={24}
                  max={72}
                  step={12}
                  value={cooldownHours}
                  onChange={(e) => setCooldownHours(Number(e.target.value))}
                  aria-label="有效接触后跨线路冷静期"
                  className="w-full orivex-slider"
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-slate-300 tabular-nums">
              <span>综合成本指数：{routeMetrics.weightedCost}x</span>
              <span className="text-emerald-400">GLOBAL DNC: SYNCED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
