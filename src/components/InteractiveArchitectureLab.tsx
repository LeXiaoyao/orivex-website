import { AudioWaveform, Cpu, Headphones, Server, ShieldCheck } from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'
import { VoiceFsmPanel } from './lab/VoiceFsmPanel'
import { SlmStudioPanel } from './lab/SlmStudioPanel'
import { MediationWorkbenchPanel } from './lab/MediationWorkbenchPanel'
import { CoreOsTopologyPanel } from './lab/CoreOsTopologyPanel'

export type LabTabId = 'voice' | 'slm' | 'desk' | 'coreos'

interface InteractiveArchitectureLabProps {
  activeTab: LabTabId
  onChangeTab: (tab: LabTabId) => void
}

const LAB_TABS: { id: LabTabId; title: string; subtitle: string; icon: typeof AudioWaveform }[] = [
  {
    id: 'voice',
    title: 'ORIVEX Voice',
    subtitle: '受控混合外呼状态机',
    icon: AudioWaveform,
  },
  {
    id: 'slm',
    title: 'ORIVEX MaaS / SLM',
    subtitle: '垂直小模型评测看板',
    icon: Cpu,
  },
  {
    id: 'desk',
    title: 'ORIVEX Desk × Connect',
    subtitle: '调解工作台与路由调度',
    icon: Headphones,
  },
  {
    id: 'coreos',
    title: 'ORIVEX Core OS',
    subtitle: '多委托方私有隔离拓扑',
    icon: Server,
  },
]

export function InteractiveArchitectureLab({
  activeTab,
  onChangeTab,
}: InteractiveArchitectureLabProps) {
  return (
    <section
      id="interactive-demos"
      className="relative bg-[#070B14] py-20 lg:py-24 text-white border-y border-white/10"
    >
      <div id="workbench" className="scroll-mt-24" />
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Mandatory Synthetic Data Disclaimer */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              INTERACTIVE ARCHITECTURE LAB · 在线交互式架构沙箱
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white">
              零黑盒验证：亲手操作 ORIVEX 四大核心引擎
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              从身份核验硬锁状态机、垂直小模型合规门禁，到坐席减免审批拦截、多线路动态路由权重与租户密钥隔离，全链路透明可交互。
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 shrink-0">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{SITE_CONTENT.interactiveDemos.globalDisclaimer}</span>
          </div>
        </div>

        {/* 4-Tab Architecture Sandbox Selector */}
        <div
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          role="tablist"
          aria-label="交互式架构演练模块"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChangeTab(tab.id)}
                className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-[border-color,background-color] duration-150 cursor-pointer ${
                  selected
                    ? 'border-[#3B82F6] bg-[#2563EB]/20 text-white shadow-[0_12px_32px_-16px_rgba(37,99,235,0.6)]'
                    : 'border-white/10 bg-[#0B1220]/90 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    selected ? 'bg-[#2563EB] text-white' : 'bg-white/[0.06] text-slate-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate">{tab.title}</div>
                  <div className="mt-0.5 text-xs opacity-80 truncate">{tab.subtitle}</div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Sandbox Viewport */}
        <div className="mt-6 rounded-2xl border border-white/12 bg-[#0B1220]/95 p-5 sm:p-6 lg:p-7 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.95)]">
          {activeTab === 'voice' && <VoiceFsmPanel />}
          {activeTab === 'slm' && <SlmStudioPanel />}
          {activeTab === 'desk' && <MediationWorkbenchPanel />}
          {activeTab === 'coreos' && <CoreOsTopologyPanel />}
        </div>
      </div>
    </section>
  )
}
