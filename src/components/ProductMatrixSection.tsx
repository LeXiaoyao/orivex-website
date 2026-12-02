import { useState } from 'react'
import {
  Server,
  Headphones,
  AudioWaveform,
  Cpu,
  Network,
  Wrench,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  LayoutGrid,
  Focus,
  ShieldCheck,
} from 'lucide-react'
import { SITE_CONTENT, type ProductPillar } from '../data/siteContent'

interface ProductMatrixSectionProps {
  selectedProductId: string
  onSelectProduct: (id: string) => void
  onOpenLabTab: (tab: 'voice' | 'slm' | 'desk' | 'coreos') => void
  onJumpToContact: (productId: string) => void
}

const PRODUCT_ICONS: Record<string, typeof Server> = {
  'core-os': Server,
  desk: Headphones,
  voice: AudioWaveform,
  'maas-slm': Cpu,
  connect: Network,
  'solutions-custom': Wrench,
}

export function ProductMatrixSection({
  selectedProductId,
  onSelectProduct,
  onOpenLabTab,
  onJumpToContact,
}: ProductMatrixSectionProps) {
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused')
  const { products } = SITE_CONTENT
  const activeProduct = products.find((p) => p.id === selectedProductId) ?? products[0]

  const handleDemoAction = (product: ProductPillar) => {
    if (product.demoTab === 'contact') {
      onJumpToContact(product.id)
      return
    }
    onOpenLabTab(product.demoTab)
    const el = document.getElementById('interactive-demos')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="products" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hidden anchor hooks for direct hash links */}
        {products.map((p) => (
          <div key={`anchor-${p.id}`} id={`product-${p.id}`} className="scroll-mt-24" />
        ))}

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
              SIX-PILLAR PRODUCT &amp; SERVICE MATRIX · 六大核心产品与服务模块
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-slate-900">
              全栈覆盖作业系统、调解坐席、受控外呼、垂直模型、合规路由与定制研发
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              点击任一模块查看其针对性痛点突破、架构能力与适用交付形态，并可直接跳转至下方在线架构沙箱体验。
            </p>
          </div>

          {/* Segmented View Toggle */}
          <div
            className="inline-flex self-start lg:self-auto rounded-xl border border-slate-200 bg-slate-100/80 p-1"
            role="tablist"
            aria-label="产品矩阵展示模式"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'focused'}
              onClick={() => setViewMode('focused')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                viewMode === 'focused'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Focus className="h-3.5 w-3.5" />
              <span>聚焦精览</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'all'}
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>六大模块全景</span>
            </button>
          </div>
        </div>

        {/* Focused Interactive Selector + Expanded Dossier */}
        {viewMode === 'focused' ? (
          <div className="mt-10 space-y-8">
            {/* 6-Pillar Selector Grid */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              role="tablist"
              aria-label="六大产品模块选择"
            >
              {products.map((product) => {
                const Icon = PRODUCT_ICONS[product.id] ?? Server
                const isSelected = product.id === activeProduct.id
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectProduct(product.id)}
                    className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-[border-color,background-color,box-shadow] duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB]/[0.035] shadow-[0_12px_32px_-16px_rgba(37,99,235,0.35)]'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-150 ${
                            isSelected
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {product.index}
                        </span>
                      </div>
                      <div className="mt-4 text-base font-bold text-slate-900">
                        {product.enTitle}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-slate-700">
                        {product.zhTitle}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-2">
                        {product.oneLiner}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#2563EB] truncate">
                        {product.layerTag}
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                          isSelected
                            ? 'text-[#2563EB] translate-x-0.5'
                            : 'text-slate-400 group-hover:translate-x-0.5'
                        }`}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Active Product Architectural Dossier */}
            <ProductDossierCard
              product={activeProduct}
              onDemoAction={() => handleDemoAction(activeProduct)}
              onJumpToContact={() => onJumpToContact(activeProduct.id)}
            />
          </div>
        ) : (
          /* All 6 Pillars Expanded Stack */
          <div className="mt-10 space-y-6">
            {products.map((product) => (
              <ProductDossierCard
                key={product.id}
                product={product}
                onDemoAction={() => handleDemoAction(product)}
                onJumpToContact={() => onJumpToContact(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function ProductDossierCard({
  product,
  onDemoAction,
  onJumpToContact,
}: {
  product: ProductPillar
  onDemoAction: () => void
  onJumpToContact: () => void
}) {
  const Icon = PRODUCT_ICONS[product.id] ?? Server

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
      {/* Top Bar */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 border-b border-slate-200/90 pb-7">
        <div className="space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  MODULE {product.index}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-xs font-medium text-slate-600">{product.layerTag}</span>
              </div>
              <h3 className="mt-0.5 text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
                {product.enTitle}{' '}
                <span className="font-semibold text-slate-600 text-lg sm:text-xl">
                  · {product.zhTitle}
                </span>
              </h3>
            </div>
          </div>
          <p className="text-[15px] leading-relaxed text-slate-700">{product.oneLiner}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDemoAction}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer"
          >
            <span>{product.demoCtaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          {product.demoTab !== 'contact' && (
            <button
              type="button"
              onClick={onJumpToContact}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:text-slate-900 cursor-pointer"
            >
              <span>咨询此模块方案</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Split */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Pain Points + Breakthrough + Target Buyers */}
        <div className="lg:col-span-5 space-y-6">
          {/* Pain Points */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <span>典型行业痛点</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {product.painPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architectural Breakthrough */}
          <div className="rounded-xl border border-[#2563EB]/20 bg-white p-4.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
              <Sparkles className="h-4 w-4" />
              <span>ORIVEX 架构级突破</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">{product.breakthrough}</p>
          </div>

          {/* Production Proof */}
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/70 px-4 py-3 text-xs leading-relaxed text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>{product.productionProof}</span>
          </div>

          {/* Target Buyers */}
          <div>
            <div className="text-xs font-semibold text-slate-500">适配机构与团队</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.targetBuyers.map((buyer) => (
                <span
                  key={buyer}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {buyer}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: 5 Capability Modules */}
        <div className="lg:col-span-7">
          <div className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-3.5">
            核心工程能力模块
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {product.features.map((feat, idx) => (
              <div
                key={feat.title}
                className={`rounded-xl border border-slate-200/90 bg-white p-4.5 ${
                  idx === product.features.length - 1 && product.features.length % 2 === 1
                    ? 'sm:col-span-2'
                    : ''
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{feat.title}</div>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{feat.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
