import { useState } from 'react'
import { Cpu, ShieldCheck, RefreshCw, CheckCircle2, Gauge, HardDrive, Code2 } from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'

export function SlmStudioPanel() {
  const demo = SITE_CONTENT.interactiveDemos.slmStudioDashboard
  const [selectedModelIdx, setSelectedModelIdx] = useState(0)
  const [verifying, setVerifying] = useState(false)
  const [verifiedRunCount, setVerifiedRunCount] = useState(1)

  const activeModel = demo.modelCatalog[selectedModelIdx]

  const triggerRegressionRun = () => {
    setVerifying(true)
    window.setTimeout(() => {
      setVerifying(false)
      setVerifiedRunCount((c) => c + 1)
    }, 650)
  }

  return (
    <div id="demo-slm-studio" className="space-y-6">
      {/* Sandbox Benchmark Notice */}
      <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.06] px-4 py-3 text-xs leading-relaxed text-cyan-100">
        {demo.benchmarkNotice}
      </div>

      {/* 5-Stage Flywheel Telemetry Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {demo.flywheelTelemetry.map((stage) => (
          <div
            key={stage.stage}
            className="rounded-xl border border-white/10 bg-[#070B14]/80 p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white">{stage.stage}</span>
              <span className="font-mono text-[10px] font-semibold text-emerald-400">
                {stage.status}
              </span>
            </div>
            <div className="mt-2 text-[11px] text-slate-400">{stage.metricLabel}</div>
            <div className="mt-0.5 font-mono text-xs font-medium text-cyan-300 tabular-nums">
              {stage.metricValue}
            </div>
          </div>
        ))}
      </div>

      {/* Model Catalog + Live Endpoint Payload Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          <div className="text-xs font-semibold tracking-wide text-slate-300">
            ORIVEX MaaS 垂直小模型矩阵（点击模型查看接口契约与推理规格）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {demo.modelCatalog.map((model, idx) => {
              const selected = idx === selectedModelIdx
              return (
                <button
                  key={model.modelId}
                  type="button"
                  onClick={() => setSelectedModelIdx(idx)}
                  className={`rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'border-[#3B82F6] bg-[#2563EB]/16'
                      : 'border-white/10 bg-[#070B14]/75 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#60A5FA]">
                      <Cpu className="h-3.5 w-3.5" />
                      {model.params}
                    </span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                      GATE {model.gateStatus}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">{model.displayName}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-400 truncate">
                    {model.modelId}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-2">
                    {model.taskCoverage}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between font-mono text-[11px] tabular-nums">
                    <span className="inline-flex items-center gap-1 text-cyan-300">
                      <Gauge className="h-3 w-3" />
                      P95 {model.sandboxP95LatencyMs} ms
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <HardDrive className="h-3 w-3" />
                      {model.sandboxVramGb} GB VRAM
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Active Model API Inspector + Latency/VRAM Benchmark Bars */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Code2 className="h-4 w-4 text-[#38BDF8]" />
                <span>受限解码输出示例（MaaS / 私有节点）</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-400">100% Schema Valid</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-[#60A5FA] break-all">
              {activeModel.maasEndpoint}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeModel.deploymentModes.map((mode) => (
                <span
                  key={mode}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300"
                >
                  {mode}
                </span>
              ))}
            </div>
            <pre className="rounded-lg border border-white/10 bg-[#030712] p-3.5 font-mono text-xs leading-relaxed text-cyan-200 overflow-x-auto">
              {activeModel.sampleOutput}
            </pre>
          </div>

          {/* Latency & VRAM Visual Comparison Bars */}
          <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 space-y-4">
            <div className="text-xs font-semibold text-slate-200">
              {demo.sandboxComparison.disclaimer}
            </div>
            {demo.sandboxComparison.bars.map((bar) => (
              <div key={bar.label} className="space-y-2">
                <div className="text-xs font-medium text-slate-300">{bar.label}</div>
                <div className="space-y-1.5 font-mono text-[11px] tabular-nums">
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>通用大模型裸跑</span>
                      <span>{bar.genericLabel}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-slate-500"
                        style={{ width: `${bar.genericPct}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-cyan-300 mb-1">
                      <span>ORIVEX SLM 量化栈</span>
                      <span className="font-semibold">{bar.orivexLabel}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                        style={{ width: `${bar.orivexPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Red-Team Compliance Regression Gate */}
      <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-semibold text-white">
              发版前离线红队合规回归门禁（Run #{verifiedRunCount}）
            </span>
          </div>
          <button
            type="button"
            onClick={triggerRegressionRun}
            disabled={verifying}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${verifying ? 'animate-spin' : ''}`} />
            <span>{verifying ? '正在运行 4,610 条红队用例...' : '重新执行沙箱回归检验'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {demo.redTeamSuites.map((suite) => (
            <div
              key={suite.suiteId}
              className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-3.5"
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-slate-400">{suite.suiteId}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {verifying ? 'RUNNING' : suite.status}
                </span>
              </div>
              <div className="mt-2 text-xs font-semibold text-white leading-snug">
                {suite.name}
              </div>
              <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[11px] tabular-nums">
                <span className="text-slate-400">{suite.casesCount} 用例</span>
                <span className="text-emerald-300 font-semibold">{suite.sandboxResult}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
