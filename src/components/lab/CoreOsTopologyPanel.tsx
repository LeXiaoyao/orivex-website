import { useState } from 'react'
import { Lock, KeyRound, Database, ShieldCheck, Layers, RefreshCw, CheckCircle2 } from 'lucide-react'
import { SITE_CONTENT } from '../../data/siteContent'

export function CoreOsTopologyPanel() {
  const demo = SITE_CONTENT.interactiveDemos.coreOsTopology
  const [selectedModeIdx, setSelectedModeIdx] = useState(0)
  const [selectedTenantIdx, setSelectedTenantIdx] = useState(0)
  const [probing, setProbing] = useState(false)
  const [probeCycle, setProbeCycle] = useState(1)

  const activeTenant = demo.isolatedTenants[selectedTenantIdx]

  const runProbes = () => {
    setProbing(true)
    window.setTimeout(() => {
      setProbing(false)
      setProbeCycle((c) => c + 1)
    }, 600)
  }

  return (
    <div id="demo-core-os-topology" className="space-y-6">
      {/* Deployment Mode Selector */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Core OS 部署形态">
        {demo.deploymentModesSupported.map((mode, idx) => {
          const active = idx === selectedModeIdx
          return (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedModeIdx(idx)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'border-[#3B82F6] bg-[#2563EB]/20 text-white'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
              }`}
            >
              {mode}
            </button>
          )
        })}
      </div>

      {/* Security Perimeter Header Banner */}
      <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
            <Lock className="h-4 w-4" />
          </span>
          <div>
            <div className="font-mono text-xs font-semibold text-emerald-300">
              {demo.securityPerimeter.name}
            </div>
            <div className="mt-0.5 text-xs text-slate-300">
              加密标准：{demo.securityPerimeter.encryptionStandard}
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-[#070B14] px-3 py-1.5 font-mono text-xs font-semibold text-emerald-300 shrink-0">
          EGRESS: {demo.securityPerimeter.externalDataEgress}
        </div>
      </div>

      {/* Tenant KMS Vault Selector + Active Isolation Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-semibold text-slate-300">
            多委托方租户密钥隔离域（点击切换审查隔离边界）
          </div>
          {demo.isolatedTenants.map((tenant, idx) => {
            const active = idx === selectedTenantIdx
            return (
              <button
                key={tenant.tenantId}
                type="button"
                onClick={() => setSelectedTenantIdx(idx)}
                className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#3B82F6] bg-[#2563EB]/16'
                    : 'border-white/10 bg-[#070B14]/80 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                    {tenant.tenantId}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                    <KeyRound className="h-3 w-3" />
                    INDEPENDENT KMS
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-semibold text-white">{tenant.label}</div>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1 truncate">
                    <Database className="h-3 w-3 shrink-0 text-slate-500" />
                    {tenant.dbSchema}
                  </span>
                  <span className="truncate text-cyan-300/90">{tenant.kmsKeyAlias}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right: 4 AI-Native Workflow Zones */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">
              AI-Native 作业事件总线（当前隔离域：{activeTenant.tenantId} · {activeTenant.rbacScope}）
            </span>
            <span className="font-mono text-[11px] text-emerald-400">
              独立停拨库 · 独立成本台账
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {demo.workflowZones.map((zone) => (
              <div
                key={zone.zoneId}
                className="rounded-xl border border-white/10 bg-[#070B14]/80 p-4 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Layers className="h-4 w-4 text-[#38BDF8] shrink-0" />
                  <span>{zone.title}</span>
                </div>
                <ul className="space-y-2">
                  {zone.nodes.map((node) => (
                    <li
                      key={node}
                      className="flex items-start gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-xs text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#2563EB] shrink-0" />
                      <span>{node}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Isolation & Zero-Egress Verification Probes */}
      <div className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-semibold text-white">
              安全隔离与零出域探针断言（Verify Pass #{probeCycle}）
            </span>
          </div>
          <button
            type="button"
            onClick={runProbes}
            disabled={probing}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${probing ? 'animate-spin' : ''}`} />
            <span>{probing ? '正在执行隔离探针...' : '运行隔离探针校验'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {demo.isolationVerificationChecks.map((chk) => (
            <div
              key={chk.checkId}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#60A5FA] font-semibold">
                  {chk.checkId} · {chk.name}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {probing ? 'PROBING' : chk.status}
                </span>
              </div>
              <div className="text-xs text-slate-400">探针：{chk.probe}</div>
              <div className="font-mono text-[11px] text-emerald-300">
                RESULT: {chk.expectedResult}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
