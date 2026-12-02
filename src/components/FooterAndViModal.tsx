import { useEffect } from 'react'
import { MapPin, Palette, X, CheckCircle2, Sparkles } from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'
import { OrivexLogo, type LogoVariant } from './OrivexLogo'

interface FooterAndViModalProps {
  logoVariant: LogoVariant
  onChangeLogoVariant: (v: LogoVariant) => void
  viModalOpen: boolean
  onSetViModalOpen: (open: boolean) => void
  onSelectProduct: (id: string) => void
}

const ASSET_BASE = import.meta.env.BASE_URL

const CODEX_ORIGINALS = [
  {
    id: 'v2',
    badge: 'PRIMARY · 已选定主标',
    frameLabel: '已选定主标 · 暗底规范稿 · #020514',
    title: 'V2 · Octagonal Matrix Monogram（八角矩力字母徽标）',
    subtitle: '锐利八角形 O 框架包裹钴蓝/青色双调 V 矢量尖角与居中原点，适配深色算力终端与硬件丝印。',
    image: `${ASSET_BASE}brand/orivex-logo-v2-matrix-monogram.png`,
    isDarkArtwork: true,
    switchableVariant: 'v2' as LogoVariant,
  },
  {
    id: 'v3',
    badge: 'CONCEPT ARCHIVE · 备选归档',
    frameLabel: '亮底概念稿 · #FFFFFF',
    title: 'V3 · Hexagonal Origin Matrix（原点六边形矩阵徽标）',
    subtitle: '六个精密分离的几何切面汇聚于中央原点蓝圆点，象征确定性工程边界与高安全信任底座。',
    image: `${ASSET_BASE}brand/orivex-logo-v3-shield-origin.png`,
    isDarkArtwork: false,
    switchableVariant: 'v3' as LogoVariant,
  },
  {
    id: 'v1',
    badge: 'CONCEPT ARCHIVE · 概念归档',
    frameLabel: '亮底概念稿 · #FFFFFF',
    title: 'V1 · Torque Ring Origin（矩力闭环原点概念）',
    subtitle: '双弧矩力向量环绕中心原点，诠释受控闭环与 AI 飞轮持续演化理念。',
    image: `${ASSET_BASE}brand/orivex-logo-v1-torque-ring.png`,
    isDarkArtwork: false,
    switchableVariant: null,
  },
]

export function FooterAndViModal({
  logoVariant,
  onChangeLogoVariant,
  viModalOpen,
  onSetViModalOpen,
  onSelectProduct,
}: FooterAndViModalProps) {
  const { footer, brand } = SITE_CONTENT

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
      <footer className="bg-[#070B14] text-slate-300 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Entity Column */}
            <div className="lg:col-span-5 space-y-4">
              <OrivexLogo variant={logoVariant} theme="dark" size="md" showSubline />
              <p className="max-w-md text-sm leading-relaxed text-slate-400">
                {footer.brandSummary}
              </p>
              <div className="space-y-1 text-xs text-slate-400 pt-1">
                <div className="font-semibold text-slate-200">{brand.legalNameZh}</div>
                <div className="font-mono text-[11px] text-slate-500">{brand.legalNameEn}</div>
                <div className="flex items-center gap-1.5 pt-1 text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                  <span>{footer.address}</span>
                </div>
              </div>
            </div>

            {/* 3 Structured Navigation Columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {footer.columns.map((col) => (
                <div key={col.title}>
                  <div className="text-sm font-semibold text-white">{col.title}</div>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault()
                            if ('productId' in link && link.productId) {
                              onSelectProduct(link.productId)
                              document
                                .getElementById('products')
                                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                            } else {
                              const id = link.href.replace('#', '')
                              document
                                .getElementById(id)
                                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                            }
                          }}
                          className="text-slate-400 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Legal Bar — Zero bracketed placeholders, verified corporate identifiers only */}
          <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-slate-400">
            <div className="space-y-1.5">
              <div className="text-slate-300">{footer.legalBar.copyright}</div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-slate-500">
                <span>{footer.legalBar.creditCode}</span>
                <span className="hidden sm:inline text-slate-700">|</span>
                <span className="font-sans text-slate-400">
                  {footer.legalBar.telecomScopeStatement}
                </span>
              </div>
            </div>

            {/* Subtle Brand VI Archive Trigger */}
            <button
              type="button"
              onClick={() => onSetViModalOpen(true)}
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#2563EB]/15 hover:text-white cursor-pointer shrink-0"
            >
              <Palette className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>品牌 VI 档案</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Brand VI Archive Modal (Codex Originals + Live SVG Switcher) */}
      {viModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vi-archive-title"
          onClick={() => onSetViModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto console-scroll rounded-2xl border border-white/15 bg-[#0B1220] text-white shadow-[0_32px_96px_-20px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0B1220]/95 backdrop-blur-xl px-6 py-4">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-wider text-[#38BDF8] uppercase">
                  ORIVEX BRAND VI ARCHIVE · 品牌视觉识别档案
                </div>
                <h3 id="vi-archive-title" className="mt-0.5 text-lg font-bold text-white">
                  ORIVEX INC. 品牌主标原稿与实时矢量切换
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSetViModalOpen(false)}
                className="rounded-lg border border-white/12 bg-white/[0.05] p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="关闭品牌 VI 档案弹窗"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Live SVG Logo Switcher Bar */}
              <div className="rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                    <Sparkles className="h-4 w-4" />
                    <span>实时切换全站顶部与页脚矢量 Logo</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    全站默认已锁定 V2 八角矩力主标（高精手写矢量 SVG），亦可在下方实时预览 V3 归档方案。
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
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#38BDF8] bg-[#2563EB] text-white'
                            : 'border-white/15 bg-[#070B14] text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <OrivexLogo variant={variant} theme="dark" size="sm" showWordmark={false} />
                        <span>{variant === 'v2' ? '启用 V2 主标' : '预览 V3 归档'}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Dual-Theme Live SVG Render Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-[#070B14] p-5 flex items-center justify-between">
                  <OrivexLogo variant={logoVariant} theme="dark" size="md" showSubline />
                  <span className="font-mono text-[11px] text-slate-400">DARK SURFACE SVG</span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 flex items-center justify-between">
                  <OrivexLogo variant={logoVariant} theme="light" size="md" showSubline />
                  <span className="font-mono text-[11px] text-slate-500">LIGHT SURFACE SVG</span>
                </div>
              </div>

              {/* Authentic Codex PNG Originals Gallery */}
              <div className="space-y-4">
                <div className="text-xs font-semibold tracking-wide text-slate-300">
                  品牌原稿档案（3 套高定视觉提案）
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {CODEX_ORIGINALS.map((item) => {
                    const isCurrent = item.switchableVariant === logoVariant
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-white/10 bg-[#070B14]/85 overflow-hidden grid grid-cols-1 md:grid-cols-12"
                      >
                        <div className="md:col-span-5 p-4 flex items-center justify-center bg-[#090E1A]">
                          <div
                            className={`relative w-full min-h-[168px] rounded-xl border flex flex-col items-center justify-center p-6 pt-9 ${
                              item.isDarkArtwork
                                ? 'bg-[#020514] border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                                : 'bg-[#FFFFFF] border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]'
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
                              <span className="font-mono text-[11px] font-semibold text-[#38BDF8]">
                                {item.badge}
                              </span>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                                  <CheckCircle2 className="h-3 w-3" />
                                  当前全站生效中
                                </span>
                              )}
                            </div>
                            <h4 className="mt-1.5 text-base font-bold text-white">{item.title}</h4>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                              {item.subtitle}
                            </p>
                          </div>

                          {item.switchableVariant && (
                            <div>
                              <button
                                type="button"
                                onClick={() => onChangeLogoVariant(item.switchableVariant!)}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                  isCurrent
                                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                                    : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white'
                                }`}
                              >
                                {isCurrent ? '已选为当前全站矢量标' : '应用此矢量徽标到全站'}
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
        </div>
      )}
    </>
  )
}
