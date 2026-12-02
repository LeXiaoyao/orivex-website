import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Palette, X, CheckCircle2, Sparkles } from 'lucide-react'
import { BRAND_INFO, PRODUCTS } from '../data/keynoteContent'
import { OrivexLogo, type LogoVariant } from './OrivexLogo'

interface FooterProps {
  logoVariant: LogoVariant
  onChangeLogoVariant: (v: LogoVariant) => void
  viModalOpen: boolean
  onSetViModalOpen: (open: boolean) => void
}

const ASSET_BASE = import.meta.env.BASE_URL

const CODEX_ORIGINALS = [
  {
    id: 'v2',
    badge: 'PRIMARY · 已选定主标',
    frameLabel: '已选定主标 · 暗底规范稿 · #020514',
    title: 'V2 · Octagonal Matrix Monogram（八角矩力徽标）',
    subtitle: '几何八角形 O 框架包裹钴蓝/青色双调 V 矢量与居中原点，全站正式锁定主标。',
    image: `${ASSET_BASE}brand/orivex-logo-v2-matrix-monogram.png`,
    isDarkArtwork: true,
    switchableVariant: 'v2' as LogoVariant,
  },
  {
    id: 'v3',
    badge: 'CONCEPT ARCHIVE · 备选归档',
    frameLabel: '亮底概念稿 · #FFFFFF',
    title: 'V3 · Hexagonal Origin Matrix（原点六边形徽标）',
    subtitle: '六切面建筑几何收敛于中央原点蓝点，作为备选视觉概念归档。',
    image: `${ASSET_BASE}brand/orivex-logo-v3-shield-origin.png`,
    isDarkArtwork: false,
    switchableVariant: 'v3' as LogoVariant,
  },
  {
    id: 'v1',
    badge: 'CONCEPT ARCHIVE · 概念归档',
    frameLabel: '亮底概念稿 · #FFFFFF',
    title: 'V1 · Torque Ring Origin（矩力闭环概念）',
    subtitle: '双弧矩力向量环绕中心原点，诠释 AI 飞轮演进理念。',
    image: `${ASSET_BASE}brand/orivex-logo-v1-torque-ring.png`,
    isDarkArtwork: false,
    switchableVariant: null,
  },
]

export function Footer({
  logoVariant,
  onChangeLogoVariant,
  viModalOpen,
  onSetViModalOpen,
}: FooterProps) {
  useEffect(() => {
    if (!viModalOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSetViModalOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [viModalOpen, onSetViModalOpen])

  return (
    <>
      <footer className="bg-[#04070F] text-slate-400 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            {/* Brand Presence */}
            <div className="lg:col-span-5 space-y-5">
              <Link to="/" className="inline-block">
                <OrivexLogo variant={logoVariant} theme="dark" size="md" showSubline />
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                SaaS + MaaS 双轮驱动的 AI-Native 金融资产保全科技基础设施。
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <div className="text-slate-300 font-medium">{BRAND_INFO.legalNameZh}</div>
                <div>{BRAND_INFO.legalNameEn}</div>
              </div>
            </div>

            {/* Clean Navigation Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <div className="text-xs font-semibold tracking-wider text-white uppercase">
                  产品矩阵
                </div>
                <ul className="mt-4 space-y-3 text-sm">
                  {PRODUCTS.map((p) => (
                    <li key={p.slug}>
                      <Link
                        to={`/products/${p.slug}`}
                        className="text-slate-400 transition-colors hover:text-white"
                      >
                        {p.enName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold tracking-wider text-white uppercase">
                  技术与方案
                </div>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <Link to="/maas" className="text-slate-400 transition-colors hover:text-white">
                      受控混合智能体
                    </Link>
                  </li>
                  <li>
                    <Link to="/maas" className="text-slate-400 transition-colors hover:text-white">
                      SLM 垂域小模型
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solutions"
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      行业落地方案
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products"
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      产品全景展厅
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold tracking-wider text-white uppercase">
                  关于原点矩力
                </div>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <Link to="/about" className="text-slate-400 transition-colors hover:text-white">
                      品牌理念
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      预约专属演示
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onSetViModalOpen(true)}
                      className="text-slate-400 transition-colors hover:text-white cursor-pointer"
                    >
                      品牌 VI 档案
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Ultra-Clean Single-Line Legal Bar */}
          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="text-slate-400">
                © 2026 {BRAND_INFO.trademarkTitle} · {BRAND_INFO.legalNameZh}
              </span>
              <span className="text-slate-700">·</span>
              <span>{BRAND_INFO.location}</span>
            </div>

            <button
              type="button"
              onClick={() => onSetViModalOpen(true)}
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer shrink-0"
            >
              <Palette className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>品牌 VI 档案</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Brand VI Archive Modal */}
      {viModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vi-archive-title"
          onClick={() => onSetViModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto modal-scroll rounded-3xl border border-white/15 bg-[#090F1E] text-white shadow-[0_36px_100px_-20px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#090F1E]/95 backdrop-blur-xl px-6 py-4">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-wider text-[#22D3EE] uppercase">
                  ORIVEX BRAND VI ARCHIVE
                </div>
                <h3 id="vi-archive-title" className="mt-0.5 text-lg font-bold text-white">
                  ORIVEX INC. 品牌主标原稿与矢量规范
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSetViModalOpen(false)}
                className="rounded-full border border-white/12 bg-white/[0.05] p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="关闭品牌 VI 档案"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Live SVG Logo Switcher */}
              <div className="rounded-2xl border border-[#2563EB]/35 bg-[#2563EB]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                    <Sparkles className="h-4 w-4" />
                    <span>全站矢量徽标实时预览</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    全站已正式锁定 V2 八角矩力主标，亦支持实时切换预览 V3 归档方案。
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {(['v2', 'v3'] as LogoVariant[]).map((variant) => {
                    const active = logoVariant === variant
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => onChangeLogoVariant(variant)}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#38BDF8] bg-[#2563EB] text-white'
                            : 'border-white/15 bg-[#04070F] text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <OrivexLogo variant={variant} theme="dark" size="sm" showWordmark={false} />
                        <span>{variant === 'v2' ? 'V2 正式主标' : 'V3 备选预览'}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Dual-Surface SVG Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-[#04070F] p-5 flex items-center justify-between">
                  <OrivexLogo variant={logoVariant} theme="dark" size="md" showSubline />
                  <span className="font-mono text-[11px] text-slate-500">DARK SVG</span>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-center justify-between">
                  <OrivexLogo variant={logoVariant} theme="light" size="md" showSubline />
                  <span className="font-mono text-[11px] text-slate-500">LIGHT SVG</span>
                </div>
              </div>

              {/* Codex Brand Originals Gallery */}
              <div className="space-y-4">
                {CODEX_ORIGINALS.map((item) => {
                  const isCurrent = item.switchableVariant === logoVariant
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-[#04070F]/85 overflow-hidden grid grid-cols-1 md:grid-cols-12"
                    >
                      <div className="md:col-span-5 p-4 flex items-center justify-center bg-[#070C17]">
                        <div
                          className={`relative w-full min-h-[168px] rounded-xl border flex flex-col items-center justify-center p-6 pt-9 ${
                            item.isDarkArtwork
                              ? 'bg-[#020514] border-white/12'
                              : 'bg-[#FFFFFF] border-slate-200/90'
                          }`}
                        >
                          <span
                            className={`absolute top-2.5 left-3 inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide ${
                              item.isDarkArtwork
                                ? 'border-white/15 bg-white/[0.06] text-slate-300'
                                : 'border-slate-200 bg-slate-50 text-slate-600'
                            }`}
                          >
                            {item.frameLabel}
                          </span>
                          <img
                            src={item.image}
                            alt={item.title}
                            className="max-h-28 w-auto object-contain"
                            loading="lazy"
                          />
                        </div>
                      </div>
                      <div className="md:col-span-7 p-5 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-[#22D3EE]">
                              {item.badge}
                            </span>
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" />
                                当前生效
                              </span>
                            )}
                          </div>
                          <h4 className="mt-2 text-base font-bold text-white">{item.title}</h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                            {item.subtitle}
                          </p>
                        </div>

                        {item.switchableVariant && (
                          <div>
                            <button
                              type="button"
                              onClick={() => onChangeLogoVariant(item.switchableVariant!)}
                              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                                  : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white'
                              }`}
                            >
                              {isCurrent ? '已启用为当前主标' : '预览此矢量徽标'}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
