import contentSchema from './content-schema.json'

export interface NavDropdownLink {
  id: string
  title: string
  subtitle: string
  href: string
}

export interface NavDropdownGroup {
  groupLabel: string
  links: NavDropdownLink[]
}

export interface ProductPillar {
  id: string
  index: string
  enTitle: string
  zhTitle: string
  layerTag: string
  oneLiner: string
  targetBuyers: string[]
  painPoints: string[]
  breakthrough: string
  productionProof: string
  features: { title: string; detail: string }[]
  demoTab: 'voice' | 'slm' | 'desk' | 'coreos' | 'contact'
  demoCtaLabel: string
}

export interface FsmTraceStep {
  step: number
  state: string
  speaker: 'SYSTEM' | 'AGENT' | 'CALLEE'
  executionMode: string
  latencyMs: number
  disclosureLocked: boolean
  blockedFields: string[]
  utterance: string
  guardrailDecision: string
  intentDetected?: string
  emotionTag?: string
  riskScore?: number
  bargeInDetected?: boolean
  policyCheck?: {
    maxGraceDaysAllowed: number
    requestedGraceDays: number
    complianceVerifierResult: string
  }
}

export interface VoiceFsmScenario {
  id: string
  name: string
  shortLabel: string
  badge: string
  summary: string
  syntheticContext: {
    sessionId: string
    routePool: string
    sensitiveDisclosureCount: number
    identityVerified: boolean
  }
  trace: FsmTraceStep[]
}

const PRODUCT_DEMO_META: Record<
  string,
  { demoTab: ProductPillar['demoTab']; demoCtaLabel: string }
> = {
  'core-os': { demoTab: 'coreos', demoCtaLabel: '进入 Core OS 隔离拓扑演练' },
  desk: { demoTab: 'desk', demoCtaLabel: '体验调解与策略路由工作台' },
  voice: { demoTab: 'voice', demoCtaLabel: '演练 SOP 受控状态机沙箱' },
  'maas-slm': { demoTab: 'slm', demoCtaLabel: '打开 MaaS / SLM 评测看板' },
  connect: { demoTab: 'desk', demoCtaLabel: '调节多线路路由权重沙箱' },
  'solutions-custom': { demoTab: 'contact', demoCtaLabel: '预约定制化方案评估' },
}

const SLM_SAMPLE_OUTPUTS: Record<string, string> = {
  'orivex-intent-slm-1.5b': `{
  "intent": "GRACE_OR_INSTALLMENT_REQUEST",
  "slots": { "grace_days": 5, "installment_periods": 2 },
  "schema_valid": true,
  "latency_ms": 42
}`,
  'orivex-risk-guard-0.6b': `{
  "emotion": "ANXIOUS_COOPERATIVE",
  "complaint_risk_score": 0.24,
  "escalate_to_desk": false,
  "latency_ms": 18
}`,
  'orivex-compliance-verifier-3b': `{
  "disclosure_violation": false,
  "unauthorized_waiver": false,
  "verdict": "PASS_PRE_EMISSION",
  "latency_ms": 64
}`,
  'orivex-asr-noise-adapter-v2': `{
  "transcript": "尾号六四二九，宽限五天处理",
  "snr_db": 6.4,
  "barge_in_ms": 110,
  "latency_ms": 75
}`,
}

const DUAL_DELIVERY_EXTRA: Record<string, { badge: string; highlights: string[] }> = {
  'maas-api': {
    badge: 'CHANNEL A · CLOUD MAAS',
    highlights: ['免 GPU 采购与算法运维', '四大垂域模型开箱即用', '弹性并发按调用量计费'],
  },
  'private-slm': {
    badge: 'CHANNEL B · PRIVATE SLM',
    highlights: ['100% 私有安全域权重归属', 'FP8 / INT4 单卡轻量化加速', '离线红队合规门禁一票否决'],
  },
}

const SCENARIO_SHORT_LABELS: Record<string, string> = {
  non_self_disclosure_lock: '场景 A · 非本人试探（零披露硬锁）',
  verified_negotiation_routing: '场景 B · 核身解锁 & 受控协商（120h 停拨）',
}

const productsNavItem = contentSchema.navigation.items.find((i) => i.id === 'products')
const orgTypeField = contentSchema.demoForm.fields.find((f) => f.name === 'organizationType')
const productOptionsField = contentSchema.demoForm.fields.find(
  (f) => f.name === 'interestedProducts'
)
const deliveryModeField = contentSchema.demoForm.fields.find((f) => f.name === 'deliveryMode')

export const SITE_CONTENT = {
  brand: {
    ...contentSchema.brand,
    establishedDate: contentSchema.about.corporateProfile.establishedDate,
  },

  navigation: {
    productGroups: (productsNavItem?.groups ?? []) as NavDropdownGroup[],
    directLinks: contentSchema.navigation.items
      .filter((i) => !i.hasDropdown)
      .map((i) => ({ id: i.id, label: i.label, href: i.href })),
    actions: contentSchema.navigation.actions,
  },

  hero: {
    eyebrow: 'ORIVEX INC. · SaaS + MaaS 双轮驱动',
    headlineLine1: contentSchema.hero.headlineLine1,
    headlineLine2: contentSchema.hero.headlineLine2,
    subheadline: contentSchema.hero.subheadline,
    primaryCta: contentSchema.hero.primaryCta,
    secondaryCta: {
      label: contentSchema.hero.secondaryCta.label,
      href: '#interactive-demos',
    },
    engineeringFootnotes: contentSchema.hero.engineeringFootnotes,
    consolePreview: {
      headerTitle: 'ORIVEX HYBRID RUNTIME',
      statusBadges: contentSchema.hero.consolePreview.statusBadges as {
        label: string
        tone: 'emerald' | 'cyan' | 'blue'
      }[],
      caption: contentSchema.hero.consolePreview.caption,
      modes: [
        {
          id: 'hard-lock',
          label: 'S2 核身硬锁',
          node: 'S2_IDENTITY_GATE',
          latency: '135 ms',
          engine: 'SOP_CACHED_AUDIO',
          lockState: 'LOCKED · 0 敏感字段注入',
          blocked: ['institution_name', 'overdue_amount', 'product_name'],
          utterance: '「依据客户隐私保护规定，在确认机主本人身份前无法透露任何业务信息。」',
          decision: 'HARD_BLOCK_SENSITIVE_DISCLOSURE',
        },
        {
          id: 'cached-fast',
          label: 'S3 缓存直出',
          node: 'S3_VERIFIED_NOTIFY',
          latency: '162 ms',
          engine: 'FULL_DUPLEX_VAD',
          lockState: 'UNLOCKED · 本人核验通过',
          blocked: [],
          utterance: '「核验尾号通过，支持任意毫秒自然打断并记录停播完成回执（68%）。」',
          decision: 'BARGE_IN_GRACEFUL_STOP',
        },
        {
          id: 'slm-negotiate',
          label: 'S4 小模型协商',
          node: 'S4_HYBRID_NEGOTIATION',
          latency: '276 ms',
          engine: 'MAAS_SLM_CONSTRAINED_SLOT',
          lockState: 'POLICY_BOUND · 授权宽限 <= 7d',
          blocked: [],
          utterance: '「为您登记 5 天履约宽限备忘，并立即同步全线路 120h 停拨保护窗。」',
          decision: 'PRE_EMISSION_COMPLIANCE_PASS',
        },
      ],
    },
  },

  trustStrip: contentSchema.trustStrip,

  businessArchitecture: {
    eyebrow: contentSchema.businessArchitecture.eyebrow,
    title: contentSchema.businessArchitecture.title,
    subtitle: contentSchema.businessArchitecture.subtitle,
    layers: contentSchema.businessArchitecture.layers.map((layer) => {
      const [tier, enTag] = layer.badge.split(' · ')
      return {
        id: layer.id,
        tier: tier ?? layer.badge,
        enTag: enTag ?? '',
        title: layer.title,
        modules: layer.modules,
        summary: layer.summary,
      }
    }),
  },

  products: contentSchema.products.map((p) => ({
    ...p,
    demoTab: PRODUCT_DEMO_META[p.id]?.demoTab ?? 'contact',
    demoCtaLabel: PRODUCT_DEMO_META[p.id]?.demoCtaLabel ?? '预约架构演示',
  })) as ProductPillar[],

  comparisonMatrix: contentSchema.comparisonMatrix,

  slmFlywheel: {
    eyebrow: contentSchema.slmFlywheel.eyebrow,
    title: contentSchema.slmFlywheel.title,
    subtitle: contentSchema.slmFlywheel.subtitle,
    dualDeliveryModes: contentSchema.slmFlywheel.dualDeliveryModes.map((mode) => ({
      ...mode,
      badge: DUAL_DELIVERY_EXTRA[mode.id]?.badge ?? mode.id.toUpperCase(),
      highlights: DUAL_DELIVERY_EXTRA[mode.id]?.highlights ?? [],
    })),
    stages: contentSchema.slmFlywheel.stages,
  },

  workbenchOverview: contentSchema.workbenchOverview,

  trustCenter: contentSchema.trustCenter,

  industries: contentSchema.industries,

  about: contentSchema.about,

  demoForm: {
    eyebrow: contentSchema.demoForm.eyebrow,
    title: contentSchema.demoForm.title,
    subtitle: contentSchema.demoForm.subtitle,
    organizationTypes: (orgTypeField?.options ?? []) as string[],
    productOptions: (productOptionsField?.options ?? []) as { value: string; label: string }[],
    deliveryModes: (deliveryModeField?.options ?? []) as {
      value: string
      label: string
      hint: string
    }[],
    submitLabel: contentSchema.demoForm.submitLabel,
    submittingLabel: contentSchema.demoForm.submittingLabel,
    privacyCommitment: contentSchema.demoForm.privacyCommitment,
    successState: contentSchema.demoForm.successState,
  },

  footer: {
    brandSummary: contentSchema.footer.brandSummary,
    address: contentSchema.footer.address,
    columns: contentSchema.footer.columns.map((col, idx) => ({
      title: col.title,
      links: col.links.map((link) => {
        if (idx === 0 && link.href.startsWith('#product-')) {
          return {
            ...link,
            productId: link.href.replace('#product-', ''),
          }
        }
        return link
      }),
    })),
    legalBar: {
      copyright:
        '© 2026 ORIVEX INC. · 上海原点矩力人工智能科技有限公司 (Shanghai Orivex AI Technology Co., Ltd.) 版权所有',
      creditCode: contentSchema.footer.legalBar.creditCode,
      telecomScopeStatement: '经营范围覆盖第一类/第二类增值电信业务，遵循电信级合规接入标准',
    },
  },

  interactiveDemos: {
    globalDisclaimer: '脱敏合成演练数据 · 架构能力交互示意',

    voiceAgentStateMachine: {
      ...contentSchema.interactiveDemos.voiceAgentStateMachine,
      scenarios: contentSchema.interactiveDemos.voiceAgentStateMachine.scenarios.map((sc) => ({
        ...sc,
        shortLabel: SCENARIO_SHORT_LABELS[sc.id] ?? sc.name,
        trace: sc.trace as FsmTraceStep[],
      })) as VoiceFsmScenario[],
    },

    slmStudioDashboard: {
      ...contentSchema.interactiveDemos.slmStudioDashboard,
      modelCatalog: contentSchema.interactiveDemos.slmStudioDashboard.modelCatalog.map((m) => ({
        ...m,
        sampleOutput: SLM_SAMPLE_OUTPUTS[m.modelId] ?? '{}',
      })),
      sandboxComparison: {
        disclaimer: contentSchema.interactiveDemos.slmStudioDashboard.sandboxComparison.disclaimer,
        bars: [
          {
            label: '意图 + 合规联合推理 P95 延迟',
            genericLabel: '~1,180 ms',
            genericPct: 100,
            orivexLabel: '~106 ms',
            orivexPct: 9,
          },
          {
            label: '单节点私有 GPU 显存占用',
            genericLabel: '> 140 GB (多卡高端集群)',
            genericPct: 100,
            orivexLabel: '< 12 GB (单卡全栈轻量)',
            orivexPct: 9,
          },
        ],
        rows: contentSchema.interactiveDemos.slmStudioDashboard.sandboxComparison.rows.slice(2),
      },
    },

    mediationStrategyWorkbench: {
      ...contentSchema.interactiveDemos.mediationStrategyWorkbench,
      complianceGuardrailBadges:
        contentSchema.interactiveDemos.mediationStrategyWorkbench.complianceGuardrailBadges as {
          id: string
          label: string
          value: string
          status: 'safe' | 'watch' | 'active'
        }[],
      liveTranscript: contentSchema.interactiveDemos.mediationStrategyWorkbench.liveTranscript as {
        time: string
        speaker: 'AI_SUMMARY' | 'CUSTOMER' | 'MEDIATOR'
        text: string
      }[],
      strategyOrchestrator: {
        ...contentSchema.interactiveDemos.mediationStrategyWorkbench.strategyOrchestrator,
        routes: contentSchema.interactiveDemos.mediationStrategyWorkbench.strategyOrchestrator.routes.map(
          (r) => ({
            ...r,
            costPerMinIndex: parseFloat(String(r.costPerMinIndex).replace('x', '')) || 1.0,
          })
        ),
      },
    },

    coreOsTopology: contentSchema.interactiveDemos.coreOsTopology,
  },
}
