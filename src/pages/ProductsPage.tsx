import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS, type KeynoteProduct } from '../data/keynoteContent'

const TIER_GROUPS: { tier: KeynoteProduct['tier']; title: string; subtitle: string }[] = [
  {
    tier: 'SaaS 底座',
    title: 'SaaS 作业与通信底座',
    subtitle: 'AI-Native 原生构建，打通作业、外呼、坐席与合规线路',
  },
  {
    tier: 'MaaS 引擎',
    title: 'MaaS 垂域模型与算力',
    subtitle: '专精金融语音语境的 0.6B–3B 轻量级小模型矩阵',
  },
  {
    tier: '企业定制',
    title: '企业级定制与行业交付',
    subtitle: '围绕机构基因提供存量 AI 改造与私有驻场研发',
  },
]

export function ProductsPage() {
  return (
    <div className="keynote-page-enter">
      {/* Dark Keynote Header */}
      <section className="relative overflow-hidden bg-[#04070F] pt-36 pb-24 lg:pt-44 lg:pb-28 text-white">
        <div className="pointer-events-none absolute inset-0 studio-grid-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            ORIVEX PRODUCT GALLERY
          </p>
          <h1 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-white">
            六大核心产品矩阵
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-xl text-slate-400">
            SaaS 底座、MaaS 垂域模型与全栈定制自由组合，按需接入。
          </p>
        </div>
      </section>

      {/* 3-Tier Airy Product Gallery on Ceramic White */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-24">
          {TIER_GROUPS.map((group) => {
            const items = PRODUCTS.filter((p) => p.tier === group.tier)
            return (
              <div key={group.tier} className="space-y-10">
                <div className="border-b border-slate-200 pb-6">
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-slate-950">
                    {group.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-500">{group.subtitle}</p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-6 ${
                    items.length === 1 ? 'lg:grid-cols-1' : 'md:grid-cols-2'
                  }`}
                >
                  {items.map((product) => (
                    <Link
                      key={product.slug}
                      to={`/products/${product.slug}`}
                      className="group flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-8 sm:p-10 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:bg-white"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#2563EB]">
                            {product.tier}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {product.deliveryModes.map((mode) => (
                              <span
                                key={mode}
                                className="rounded-full bg-white border border-slate-200 px-3 py-0.5 text-xs font-medium text-slate-600"
                              >
                                {mode}
                              </span>
                            ))}
                          </div>
                        </div>

                        <h3 className="mt-6 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                          {product.enName}
                        </h3>
                        <div className="mt-1.5 text-base sm:text-lg font-semibold text-slate-700">
                          {product.zhTitle}
                        </div>
                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-500 max-w-xl">
                          {product.heroSubtitle}
                        </p>
                      </div>

                      <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 group-hover:text-[#2563EB] transition-colors">
                        <span>进入产品详情</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
