import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/keynoteContent'
import { OrivexLogo, type LogoVariant } from './OrivexLogo'

interface NavbarProps {
  logoVariant: LogoVariant
}

export function Navbar({ logoVariant }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(window.scrollY, document.documentElement.scrollTop || 0)
      setScrolled(y > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onEsc)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onEsc)
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
          mobileOpen
            ? 'bg-[#04070F] border-b border-white/10'
            : scrolled
              ? 'bg-[#04070F]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_32px_-14px_rgba(0,0,0,0.85)]'
              : 'bg-[#04070F]/90 backdrop-blur-xl border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex h-[72px] items-center justify-between gap-6">
            {/* Brand Logo — V2 Locked Primary */}
            <Link
              to="/"
              className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
              aria-label="ORIVEX 首页"
            >
              <OrivexLogo variant={logoVariant} theme="dark" size="md" showTrademarkPill />
            </Link>

            {/* Minimal Center Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="主导航">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                      isActive
                        ? 'text-white bg-white/10'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Single Crisp Pill CTA */}
            <div className="hidden md:flex items-center shrink-0">
              <Link
                to="/contact"
                className="rounded-full bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D4ED8]"
              >
                预约演示
              </Link>
            </div>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-slate-200 hover:bg-white/10 cursor-pointer"
              aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Opaque Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-x-0 top-[72px] bottom-0 z-50 md:hidden bg-[#04070F] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="移动端导航菜单"
        >
          <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col justify-between min-h-full">
            <nav className="space-y-2" aria-label="移动端导航">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-4 text-lg font-semibold transition-colors ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-8 pb-6 border-t border-white/10">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-[#2563EB] px-6 py-4 text-base font-semibold text-white hover:bg-[#1D4ED8]"
              >
                预约专属演示
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
