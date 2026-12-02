import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Lock, MapPin, Send, ShieldCheck, Sparkles, ArrowLeft } from 'lucide-react'
import { BRAND_INFO, PRODUCTS, type ProductSlug } from '../data/keynoteContent'

const ORG_TYPES = [
  '持牌消费金融公司',
  '商业银行贷后中心',
  '地方资产管理公司（AMC）',
  '专业合规贷后与调解服务商',
  '金融科技及生态伙伴',
]

const DELIVERY_MODES = [
  { value: 'saas', label: '云端 SaaS 快启' },
  { value: 'maas-api', label: 'MaaS 模型 API 接入' },
  { value: 'private', label: '纯内网私有化部署' },
  { value: 'custom', label: '全栈定制研发' },
]

interface FormState {
  orgName: string
  orgType: string
  contactName: string
  contactChannel: string
  selectedProducts: ProductSlug[]
  deliveryMode: string
  note: string
}

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const queryProduct = searchParams.get('product') as ProductSlug | null

  const [values, setValues] = useState<FormState>({
    orgName: '',
    orgType: '',
    contactName: '',
    contactChannel: '',
    selectedProducts:
      queryProduct && PRODUCTS.some((p) => p.slug === queryProduct)
        ? [queryProduct]
        : ['core-os', 'voice'],
    deliveryMode: 'private',
    note: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (queryProduct && PRODUCTS.some((p) => p.slug === queryProduct)) {
      setValues((prev) => ({
        ...prev,
        selectedProducts: prev.selectedProducts.includes(queryProduct)
          ? prev.selectedProducts
          : [queryProduct, ...prev.selectedProducts],
      }))
    }
  }, [queryProduct])

  const toggleProduct = (slug: ProductSlug) => {
    setValues((prev) => ({
      ...prev,
      selectedProducts: prev.selectedProducts.includes(slug)
        ? prev.selectedProducts.filter((item) => item !== slug)
        : [...prev.selectedProducts, slug],
    }))
    setErrors((p) => ({ ...p, selectedProducts: undefined }))
  }

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!values.orgName.trim()) next.orgName = '请输入机构名称'
    if (!values.orgType) next.orgType = '请选择机构类型'
    if (!values.contactName.trim()) next.contactName = '请输入您的姓名'
    const ch = values.contactChannel.trim()
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ch)
    const isPhone = /^1[3-9]\d{9}$/.test(ch.replace(/[\s-]/g, ''))
    if (!isEmail && !isPhone) next.contactChannel = '请输入有效的企业邮箱或 11 位手机号'
    if (values.selectedProducts.length === 0) next.selectedProducts = '请至少选择一项产品'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 550)
  }

  return (
    <div className="keynote-page-enter">
      {/* Dark Keynote Top Header */}
      <section className="relative overflow-hidden bg-[#04070F] pt-36 pb-20 lg:pt-44 lg:pb-24 text-white">
        <div className="pointer-events-none absolute inset-0 studio-grid-dark" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            SCHEDULE A BRIEFING
          </p>
          <h1 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-white">
            预约专属架构演示
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-xl text-slate-400">
            1 个工作日内，由金融解决方案架构师与您一对一沟通。
          </p>
        </div>
      </section>

      {/* Spacious 2-Column Booking Section */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: 3 Crisp Commitments + Shanghai Location */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-6">
                {[
                  {
                    icon: Sparkles,
                    title: '专属受控沙箱演练',
                    desc: '围绕您的真实业务阶段，现场呈现受控混合外呼与策略闭环。',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'SaaS + MaaS 选型评估',
                    desc: '提供私有化算力测算、多委托方隔离与定制化落地路径。',
                  },
                  {
                    icon: Lock,
                    title: '严格商业保密承诺',
                    desc: '您的联系信息仅用于技术演示排期，绝不向第三方共享。',
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F6F8FB] border border-slate-200 text-[#2563EB]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="text-base font-bold text-slate-950">{item.title}</h2>
                        <p className="mt-1 text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="border-t border-slate-200 pt-8 space-y-2 text-sm text-slate-600">
                <div className="font-semibold text-slate-950">{BRAND_INFO.legalNameZh}</div>
                <div className="inline-flex items-center gap-2 text-slate-500">
                  <MapPin className="h-4 w-4 text-[#2563EB]" />
                  <span>{BRAND_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Right: Sleek Minimalist Booking Form */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                    预约申请已受理
                  </h2>
                  <p className="mx-auto max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
                    感谢关注 ORIVEX。解决方案架构师将在 1 个工作日内通过您预留的联系方式与您对接。
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      to="/products/voice"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                      <span>体验有声实时演练</span>
                    </Link>
                    <Link
                      to="/"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>返回首页</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="orgName" className="block text-xs font-semibold text-slate-700 mb-2">
                        机构名称 <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="orgName"
                        type="text"
                        value={values.orgName}
                        onChange={(e) => {
                          setValues((p) => ({ ...p, orgName: e.target.value }))
                          setErrors((p) => ({ ...p, orgName: undefined }))
                        }}
                        placeholder="请输入机构全称"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.orgName && <p className="mt-1 text-xs text-rose-600">{errors.orgName}</p>}
                    </div>

                    <div>
                      <label htmlFor="orgType" className="block text-xs font-semibold text-slate-700 mb-2">
                        机构类型 <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="orgType"
                        value={values.orgType}
                        onChange={(e) => {
                          setValues((p) => ({ ...p, orgType: e.target.value }))
                          setErrors((p) => ({ ...p, orgType: undefined }))
                        }}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        <option value="">请选择机构类型</option>
                        {ORG_TYPES.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.orgType && <p className="mt-1 text-xs text-rose-600">{errors.orgType}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contactName" className="block text-xs font-semibold text-slate-700 mb-2">
                        联系人姓名 <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        value={values.contactName}
                        onChange={(e) => {
                          setValues((p) => ({ ...p, contactName: e.target.value }))
                          setErrors((p) => ({ ...p, contactName: undefined }))
                        }}
                        placeholder="您的姓名与称呼"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.contactName && (
                        <p className="mt-1 text-xs text-rose-600">{errors.contactName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contactChannel" className="block text-xs font-semibold text-slate-700 mb-2">
                        企业邮箱或手机号 <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contactChannel"
                        type="text"
                        value={values.contactChannel}
                        onChange={(e) => {
                          setValues((p) => ({ ...p, contactChannel: e.target.value }))
                          setErrors((p) => ({ ...p, contactChannel: undefined }))
                        }}
                        placeholder="name@institution.com 或手机号"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.contactChannel && (
                        <p className="mt-1 text-xs text-rose-600">{errors.contactChannel}</p>
                      )}
                    </div>
                  </div>

                  {/* Product Interest Pills */}
                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-2.5">
                      关注产品（可多选） <span className="text-rose-500">*</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {PRODUCTS.map((p) => {
                        const checked = values.selectedProducts.includes(p.slug)
                        return (
                          <button
                            key={p.slug}
                            type="button"
                            onClick={() => toggleProduct(p.slug)}
                            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                              checked
                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                            }`}
                          >
                            {p.enName}
                          </button>
                        )
                      })}
                    </div>
                    {errors.selectedProducts && (
                      <p className="mt-1.5 text-xs text-rose-600">{errors.selectedProducts}</p>
                    )}
                  </div>

                  {/* Delivery Mode */}
                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-2.5">期望合作形态</div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {DELIVERY_MODES.map((m) => {
                        const active = values.deliveryMode === m.value
                        return (
                          <button
                            key={m.value}
                            type="button"
                            onClick={() => setValues((p) => ({ ...p, deliveryMode: m.value }))}
                            className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'border-[#2563EB] bg-[#2563EB]/[0.07] text-[#1D4ED8]'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {m.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Optional Note */}
                  <div>
                    <label htmlFor="note" className="block text-xs font-semibold text-slate-700 mb-2">
                      需求简述（选填）
                    </label>
                    <textarea
                      id="note"
                      rows={3}
                      maxLength={300}
                      value={values.note}
                      onChange={(e) => setValues((p) => ({ ...p, note: e.target.value }))}
                      placeholder="简述您的并发规模或私有化诉求（请勿输入真实客户隐私数据）"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(37,99,235,0.75)] transition-colors hover:bg-[#1D4ED8] disabled:opacity-70 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? '正在提交预约...' : '提交预约申请'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
