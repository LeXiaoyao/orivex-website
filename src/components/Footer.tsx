import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Palette, X } from 'lucide-react'
import { BRAND_INFO, PRODUCTS } from '../data/keynoteContent'
import { OrivexLogo } from './OrivexLogo'

interface FooterProps {
  viModalOpen: boolean
  onSetViModalOpen: (open: boolean) => void
}

const ASSET_BASE = import.meta.env.BASE_URL

const BRAND_SWATCHES = [
  { name: 'Obsidian', zh: '深邃黑曜', hex: '#04070F', borderClass: 'border-white/20' },
  { name: 'Origin Cobalt', zh: '原点钴蓝', hex: '#2563EB', borderClass: 'border-[#3B82F6]/40' },
  { name: 'Kinetic Cyan', zh: '矩力青光', hex: '#06B6D4', borderClass: 'border-[#22D3EE]/40' },
  { name: 'Pure White', zh: '极净瓷白', hex: '#FFFFFF', borderClass: 'border-slate-300' },
] as const

export function Footer({ viModalOpen, onSetViModalOpen }: FooterProps) {
  useEffect(() => {
    if (!viModalOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSetViModalOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [viModalOpen, onSetViModalOpen])

  const officialLockupUrl = `${ASSET_BASE}brand/orivex-logo-v2-matrix-monogram.png`

  return (
    <>
      <footer className="bg-[#04070F] text-slate-400 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            {/* Brand Presence */}
            <div className="lg:col-span-5 space-y-5">
              <Link to="/" className="inline-block">
                <OrivexLogo theme="dark" size="md" showSubline />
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
                      品牌 VI 规范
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
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer shrink-0"
            >
              <Palette className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>品牌 VI 规范</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Official Brand Guidelines / Press Kit Modal */}
      {viModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vi-guidelines-title"
          onClick={() => onSetViModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto modal-scroll rounded-3xl border border-white/15 bg-[#090F1E] text-white shadow-[0_36px_100px_-20px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#090F1E]/95 backdrop-blur-xl px-6 py-4">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-wider text-[#22D3EE] uppercase">
                  ORIVEX OFFICIAL BRAND GUIDELINES
                </div>
                <h3 id="vi-guidelines-title" className="mt-0.5 text-lg font-bold text-white">
                  ORIVEX INC. 品牌视觉识别规范
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSetViModalOpen(false)}
                className="rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="关闭品牌 VI 规范"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-7">
              {/* Official Dark Studio Brand Lockup */}
              <div className="rounded-2xl border border-white/10 bg-[#04070F] overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 p-6 flex items-center justify-center bg-[#020514] border-b md:border-b-0 md:border-r border-white/10">
                  <img
                    src={officialLockupUrl}
                    alt="ORIVEX INC. 八角矩力官方主标"
                    className="max-h-40 w-auto object-contain"
                  />
                </div>
                <div className="md:col-span-6 p-6 flex flex-col justify-center space-y-3">
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-[#22D3EE] uppercase">
                    OFFICIAL PRIMARY MARK
                  </div>
                  <h4 className="text-xl font-bold text-white">ORIVEX INC. · 八角矩力主标</h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
                    几何八角形 O 框架构筑确定性边界，内部钴蓝与青光双调 V 矢量汇聚于居中原点，诠释「以原点为界，以矩力成势」的金融级 AI 工程哲学。
                  </p>
                </div>
              </div>

              {/* Dual-Surface Vector SVG Lockup Preview */}
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  标准矢量应用规范（SVG）
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-[#04070F] p-6 flex items-center justify-between">
                    <OrivexLogo theme="dark" size="md" showSubline />
                    <span className="font-mono text-[11px] text-slate-500">DARK SURFACE</span>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 flex items-center justify-between">
                    <OrivexLogo theme="light" size="md" showSubline />
                    <span className="font-mono text-[11px] text-slate-500">LIGHT SURFACE</span>
                  </div>
                </div>
              </div>

              {/* Official Brand Color Swatches */}
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  官方品牌标准色板
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {BRAND_SWATCHES.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="rounded-2xl border border-white/10 bg-[#04070F]/90 p-3.5 space-y-3"
                    >
                      <div
                        className={`h-14 w-full rounded-xl border ${swatch.borderClass}`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div>
                        <div className="text-xs font-semibold text-white">{swatch.name}</div>
                        <div className="mt-0.5 flex items-center justify-between text-[11px] text-slate-400">
                          <span>{swatch.zh}</span>
                          <span className="font-mono">{swatch.hex}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
