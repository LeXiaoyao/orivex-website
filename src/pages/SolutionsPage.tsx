import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS, SOLUTIONS_CONTENT } from '../data/keynoteContent'

export function SolutionsPage() {
  const { hero, verticals, deliveries } = SOLUTIONS_CONTENT

  const productNameBySlug = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p.enName]))

  return (
    <div className="keynote-page-enter">
      {/* Dark Keynote Hero */}
      <section className="relative overflow-hidden bg-[#04070F] pt-36 pb-24 lg:pt-44 lg:pb-32 text-white">
        <div className="pointer-events-none absolute inset-0 studio-grid-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            ORIVEX INDUSTRY SOLUTIONS
          </p>
          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.1] tracking-[-0.03em] text-white max-w-4xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-xl text-slate-300 leading-relaxed">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* 4 Institutional Verticals (Ceramic White) */}
      <section className="bg-white py-28 lg:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {verticals.map((v) => (
              <div
                key={v.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-[#F8FAFC] p-8 sm:p-10"
              >
                <div>
                  <div className="font-mono text-xs font-medium text-slate-400">{v.en}</div>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                    {v.title}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                    {v.pain}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/80">
                  <div className="text-xs font-semibold text-slate-400 mb-3">推荐组合模块</div>
                  <div className="flex flex-wrap gap-2">
                    {v.stack.map((slug) => (
                      <Link
                        key={slug}
                        to={`/products/${slug}`}
                        className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        {productNameBySlug[slug]}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Delivery Paradigms (Cool Mist) */}
      <section className="bg-[#F6F8FB] py-28 lg:py-36 border-t border-slate-200/80">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-slate-950">
              三种交付形态，按需演进
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500">
              匹配不同监管等级与数字化底座，平滑落地无负担。
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliveries.map((d) => (
              <div
                key={d.title}
                className="rounded-3xl border border-slate-200/85 bg-white p-8 sm:p-9 space-y-4"
              >
                <div className="font-mono text-xs font-semibold text-[#2563EB]">{d.tag}</div>
                <h3 className="text-2xl font-bold text-slate-950">{d.title}</h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">{d.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-8 py-4 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>预约解决方案架构师评估</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
