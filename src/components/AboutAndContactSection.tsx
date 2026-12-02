import { useEffect, useState, type FormEvent } from 'react'
import {
  Building2,
  MapPin,
  Calendar,
  BadgeCheck,
  ShieldCheck,
  CheckCircle2,
  Send,
  Lock,
  ArrowLeft,
} from 'lucide-react'
import { SITE_CONTENT } from '../data/siteContent'

interface AboutAndContactSectionProps {
  preselectedProductId?: string | null
  onReturnToDemos: () => void
}

interface FormValues {
  organizationName: string
  organizationType: string
  contactName: string
  jobTitle: string
  contactChannel: string
  interestedProducts: string[]
  deliveryMode: string
  requirementsNote: string
}

const INITIAL_FORM: FormValues = {
  organizationName: '',
  organizationType: '',
  contactName: '',
  jobTitle: '',
  contactChannel: '',
  interestedProducts: ['core-os', 'voice'],
  deliveryMode: 'on-premise',
  requirementsNote: '',
}

export function AboutAndContactSection({
  preselectedProductId,
  onReturnToDemos,
}: AboutAndContactSectionProps) {
  const { about, demoForm } = SITE_CONTENT
  const [values, setValues] = useState<FormValues>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!preselectedProductId) return
    setValues((prev) => ({
      ...prev,
      interestedProducts: prev.interestedProducts.includes(preselectedProductId)
        ? prev.interestedProducts
        : [...prev.interestedProducts, preselectedProductId],
    }))
  }, [preselectedProductId])

  const toggleProduct = (val: string) => {
    setValues((prev) => {
      const exists = prev.interestedProducts.includes(val)
      const next = exists
        ? prev.interestedProducts.filter((item) => item !== val)
        : [...prev.interestedProducts, val]
      return { ...prev, interestedProducts: next }
    })
    setErrors((prev) => ({ ...prev, interestedProducts: undefined }))
  }

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {}
    if (!values.organizationName.trim()) {
      nextErrors.organizationName = '请输入有效的机构名称'
    }
    if (!values.organizationType) {
      nextErrors.organizationType = '请选择所属机构类型'
    }
    if (!values.contactName.trim()) {
      nextErrors.contactName = '请输入联系人姓名'
    }
    if (!values.jobTitle.trim()) {
      nextErrors.jobTitle = '请输入您的职务或所在部门'
    }
    const channel = values.contactChannel.trim()
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(channel)
    const isCnPhone = /^1[3-9]\d{9}$/.test(channel.replace(/[\s-]/g, ''))
    if (!isEmail && !isCnPhone) {
      nextErrors.contactChannel = '请输入有效的企业邮箱或 11 位手机号码'
    }
    if (values.interestedProducts.length === 0) {
      nextErrors.interestedProducts = '请至少选择一项关注的产品或服务模块'
    }
    if (!values.deliveryMode) {
      nextErrors.deliveryMode = '请选择偏好的合作与交付形态'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 650)
  }

  const profile = about.corporateProfile

  return (
    <section id="company" className="bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: About Us + Verified Corporate Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                {about.eyebrow}
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 leading-snug">
                {about.headline}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.8] text-slate-600">
              {about.narrative.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Verified Enterprise Registration Dossier Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_36px_-24px_rgba(15,23,42,0.16)] space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <BadgeCheck className="h-5 w-5 text-[#2563EB]" />
                  <span>工商核验企业档案</span>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {profile.trademarkTitle} / {profile.enterpriseTitle}
                </span>
              </div>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">法定中文全称</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{profile.legalNameZh}</dd>
                  <dd className="font-mono text-xs text-slate-500">{profile.legalNameEn}</dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                    <dt className="text-xs text-slate-500">统一社会信用代码</dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-slate-900">
                      {profile.unifiedSocialCreditCode}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                    <dt className="text-xs text-slate-500">注册资本</dt>
                    <dd className="mt-1 font-semibold text-slate-900 tabular-nums">
                      {profile.registeredCapital}
                    </dd>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2 text-xs text-slate-600">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <div>
                      <span className="block text-slate-500">成立日期</span>
                      <span className="font-medium text-slate-900 tabular-nums">
                        {profile.establishedDate}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <div>
                      <span className="block text-slate-500">注册地址</span>
                      <span className="font-medium text-slate-900">{profile.address}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Building2 className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>核心经营与许可范围</span>
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {profile.businessScopeSummary}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Enterprise Architecture Briefing & Demo Booking Form */}
          <div
            id="demo-request"
            className="lg:col-span-7 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.18)]"
          >
            <div id="contact" className="scroll-mt-24" />

            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {demoForm.successState.title}
                </h3>
                <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-600">
                  {demoForm.successState.body}
                </p>

                <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-600 space-y-1.5">
                  <div>
                    <strong className="text-slate-900">预约机构：</strong>
                    {values.organizationName}（{values.organizationType}）
                  </div>
                  <div>
                    <strong className="text-slate-900">对接联系人：</strong>
                    {values.contactName} · {values.jobTitle}
                  </div>
                  <div>
                    <strong className="text-slate-900">已选模块：</strong>
                    {values.interestedProducts.length} 项 · 交付偏好：
                    {demoForm.deliveryModes.find((d) => d.value === values.deliveryMode)?.label}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onReturnToDemos}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{demoForm.successState.secondaryAction}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setValues(INITIAL_FORM)
                    }}
                    className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    提交新的评估需求
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <div className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                    {demoForm.eyebrow}
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                    {demoForm.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {demoForm.subtitle}
                  </p>
                </div>

                {/* Org Name & Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="orgName"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      机构名称 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="orgName"
                      type="text"
                      value={values.organizationName}
                      onChange={(e) => {
                        setValues((p) => ({ ...p, organizationName: e.target.value }))
                        setErrors((p) => ({ ...p, organizationName: undefined }))
                      }}
                      placeholder="请输入您所在的金融机构或服务机构全称"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.organizationName
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-slate-300 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.organizationName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.organizationName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="orgType"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      机构类型 <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="orgType"
                      value={values.organizationType}
                      onChange={(e) => {
                        setValues((p) => ({ ...p, organizationType: e.target.value }))
                        setErrors((p) => ({ ...p, organizationType: undefined }))
                      }}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.organizationType
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-slate-300 focus:border-[#2563EB]'
                      }`}
                    >
                      <option value="">请选择所属机构类型</option>
                      {demoForm.organizationTypes.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.organizationType && (
                      <p className="mt-1 text-xs text-rose-600">{errors.organizationType}</p>
                    )}
                  </div>
                </div>

                {/* Contact Name, Job Title & Contact Channel */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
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
                      placeholder="请输入您的姓名"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.contactName ? 'border-rose-400' : 'border-slate-300 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.contactName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="jobTitle"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      职务 / 部门 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="jobTitle"
                      type="text"
                      value={values.jobTitle}
                      onChange={(e) => {
                        setValues((p) => ({ ...p, jobTitle: e.target.value }))
                        setErrors((p) => ({ ...p, jobTitle: undefined }))
                      }}
                      placeholder="如：CTO / 贷后中心负责人"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.jobTitle ? 'border-rose-400' : 'border-slate-300 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.jobTitle && (
                      <p className="mt-1 text-xs text-rose-600">{errors.jobTitle}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactChannel"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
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
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 ${
                        errors.contactChannel
                          ? 'border-rose-400'
                          : 'border-slate-300 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.contactChannel && (
                      <p className="mt-1 text-xs text-rose-600">{errors.contactChannel}</p>
                    )}
                  </div>
                </div>

                {/* Multi-select 6 Product Modules */}
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-2">
                    关注产品与服务模块（多选） <span className="text-rose-500">*</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {demoForm.productOptions.map((opt) => {
                      const checked = values.interestedProducts.includes(opt.value)
                      return (
                        <label
                          key={opt.value}
                          className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs leading-snug cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#2563EB] bg-[#2563EB]/[0.05] text-slate-900 font-medium'
                              : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleProduct(opt.value)}
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                          />
                          <span>{opt.label}</span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.interestedProducts && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.interestedProducts}</p>
                  )}
                </div>

                {/* 4 Delivery Mode Radio Cards */}
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-2">
                    期望合作与交付形态 <span className="text-rose-500">*</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {demoForm.deliveryModes.map((mode) => {
                      const selected = values.deliveryMode === mode.value
                      return (
                        <label
                          key={mode.value}
                          className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition-colors ${
                            selected
                              ? 'border-[#2563EB] bg-[#2563EB]/[0.05]'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="deliveryMode"
                            value={mode.value}
                            checked={selected}
                            onChange={() => setValues((p) => ({ ...p, deliveryMode: mode.value }))}
                            className="mt-0.5 h-4 w-4 text-[#2563EB] focus:ring-[#2563EB]"
                          />
                          <div>
                            <div className="text-xs font-semibold text-slate-900">{mode.label}</div>
                            <div className="mt-0.5 text-[11px] text-slate-500">{mode.hint}</div>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>

                {/* Optional Requirements Note */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="requirementsNote" className="font-semibold text-slate-700">
                      业务场景与合规诉求简述（选填）
                    </label>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {values.requirementsNote.length} / 500
                    </span>
                  </div>
                  <textarea
                    id="requirementsNote"
                    rows={3}
                    maxLength={500}
                    value={values.requirementsNote}
                    onChange={(e) =>
                      setValues((p) => ({ ...p, requirementsNote: e.target.value }))
                    }
                    placeholder="可简述并发规模、多委托方隔离要求、通信线路与弹性坐席需求或定制研发目标（请勿输入任何真实客户隐私信息）"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25"
                  />
                </div>

                {/* Submit & Privacy Commitment */}
                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(37,99,235,0.65)] transition-colors hover:bg-[#1D4ED8] disabled:opacity-70 cursor-pointer"
                  >
                    {submitting ? <Lock className="h-4 w-4 animate-pulse" /> : <Send className="h-4 w-4" />}
                    <span>{submitting ? demoForm.submittingLabel : demoForm.submitLabel}</span>
                  </button>

                  <div className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{demoForm.privacyCommitment}</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
