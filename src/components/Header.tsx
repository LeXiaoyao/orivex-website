import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X, ArrowUpRight, Layers, Cpu, Wrench } from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'
import { OrivexLogo, type LogoVariant } from './OrivexLogo'

interface HeaderProps {
  logoVariant: LogoVariant
  onSelectProduct: (productId: string) => void
  onOpenLabTab: (tab: 'voice' | 'slm' | 'desk' | 'coreos') => void
}

export function Header({ logoVariant, onSelectProduct, onOpenLabTab }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMegaOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleProductClick = (productId: string) => {
    setMegaOpen(false)
    setMobileOpen(false)
    onSelectProduct(productId)
    const el = document.getElementById('products')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleNavClick = (href: string, id?: string) => {
    setMegaOpen(false)
    setMobileOpen(false)
    if (id === 'workbench') {
      onOpenLabTab('desk')
      const el = document.getElementById('interactive-demos')
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const targetId = href.replace('#', '')
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const groupIcons = [Layers, Cpu, Wrench]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled || megaOpen || mobileOpen
          ? 'bg-[#070B14]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_36px_-18px_rgba(2,6,23,0.85)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-4">
          {/* Brand Lockup — unmistakably bold & prominent */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              setMobileOpen(false)
            }}
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
            aria-label="ORIVEX 首页"
          >
            <OrivexLogo variant={logoVariant} theme="dark" size="md" showTrademarkPill />
          </a>

          {/* Single-Line Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
            {/* Products 3-Layer Mega Menu Trigger */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  megaOpen
                    ? 'bg-white/[0.08] text-white'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span>产品与服务</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
                    megaOpen ? 'rotate-180 text-[#3B82F6]' : ''
                  }`}
                />
              </button>

              {/* Structured 3-Layer Mega Menu — left-anchored to trigger so it never clips viewport edges */}
              {megaOpen && (
                <div className="absolute left-0 top-full pt-3 w-[680px] xl:w-[740px] max-w-[calc(100vw-2rem)]">
                  <div className="rounded-2xl border border-white/12 bg-[#0B1220]/98 p-6 shadow-[0_28px_70px_-18px_rgba(2,6,23,0.95)] backdrop-blur-2xl">
                    <div className="grid grid-cols-12 gap-6">
                      {/* Layer 1: SaaS & Telecom (wider col) */}
                      <div className="col-span-7 border-r border-white/10 pr-5">
                        <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#38BDF8]">
                          <Layers className="h-3.5 w-3.5" />
                          <span>{SITE_CONTENT.navigation.productGroups[0].groupLabel}</span>
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {SITE_CONTENT.navigation.productGroups[0].links.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleProductClick(item.id)}
                              className="group w-full rounded-xl p-3 text-left transition-colors duration-150 hover:bg-white/[0.06]"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-white group-hover:text-[#60A5FA] transition-colors">
                                  {item.title}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 opacity-0 group-hover:opacity-100 group-hover:text-[#60A5FA] transition-opacity" />
                              </div>
                              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                                {item.subtitle}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Layer 2 & Layer 3 */}
                      <div className="col-span-5 flex flex-col justify-between gap-5">
                        {SITE_CONTENT.navigation.productGroups.slice(1).map((group, idx) => {
                          const Icon = groupIcons[idx + 1]
                          return (
                            <div key={group.groupLabel}>
                              <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#60A5FA]">
                                <Icon className="h-3.5 w-3.5" />
                                <span>{group.groupLabel}</span>
                              </div>
                              <div className="space-y-1.5">
                                {group.links.map((item) => (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleProductClick(item.id)}
                                    className="group w-full rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 text-left transition-colors duration-150 hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10"
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="text-sm font-semibold text-white group-hover:text-[#93C5FD] transition-colors">
                                        {item.title}
                                      </span>
                                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#93C5FD]" />
                                    </div>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                      {item.subtitle}
                                    </p>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )
                        })}

                        <div className="rounded-xl border border-white/10 bg-gradient-to-r from-[#2563EB]/15 to-[#06B6D4]/10 p-3.5">
                          <div className="text-xs font-medium text-white">
                            SaaS + MaaS 双轮驱动 · 按需交付
                          </div>
                          <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                            支持云端订阅、金融云 VPC、纯内网私有化与深度定制开发。
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {SITE_CONTENT.navigation.directLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.href, item.id)
                }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 whitespace-nowrap transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Dual Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={SITE_CONTENT.navigation.actions.secondary.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(SITE_CONTENT.navigation.actions.secondary.href)
              }}
              className="rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-slate-200 whitespace-nowrap transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
            >
              {SITE_CONTENT.navigation.actions.secondary.label}
            </a>
            <a
              href={SITE_CONTENT.navigation.actions.primary.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(SITE_CONTENT.navigation.actions.primary.href)
              }}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shadow-[0_8px_24px_-8px_rgba(37,99,235,0.75)] transition-colors duration-150 hover:bg-[#1D4ED8]"
            >
              {SITE_CONTENT.navigation.actions.primary.label}
            </a>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] p-2 text-slate-200 hover:bg-white/10"
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#070B14]/98 backdrop-blur-2xl max-h-[calc(100dvh-72px)] overflow-y-auto">
          <div className="mx-auto max-w-7xl px-4 py-5 space-y-5">
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wider text-slate-400">
                产品与服务矩阵（三层架构）
              </div>
              <div className="space-y-4">
                {SITE_CONTENT.navigation.productGroups.map((group) => (
                  <div key={group.groupLabel} className="space-y-1.5">
                    <div className="text-xs font-semibold text-[#38BDF8]">{group.groupLabel}</div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {group.links.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleProductClick(item.id)}
                          className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-left"
                        >
                          <div className="text-sm font-semibold text-white">{item.title}</div>
                          <div className="mt-0.5 text-xs text-slate-400">{item.subtitle}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="grid grid-cols-2 gap-2">
                {SITE_CONTENT.navigation.directLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.href, item.id)
                    }}
                    className="rounded-lg bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.08]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
              <a
                href={SITE_CONTENT.navigation.actions.secondary.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(SITE_CONTENT.navigation.actions.secondary.href)
                }}
                className="flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white"
              >
                {SITE_CONTENT.navigation.actions.secondary.label}
              </a>
              <a
                href={SITE_CONTENT.navigation.actions.primary.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(SITE_CONTENT.navigation.actions.primary.href)
                }}
                className="flex items-center justify-center rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white"
              >
                {SITE_CONTENT.navigation.actions.primary.label}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
