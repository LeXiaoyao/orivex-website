export type ProductSlug = 'core-os' | 'voice' | 'maas' | 'desk' | 'connect' | 'custom'

export interface ProductSpotlightMode {
  id: string
  label: string
  metric: string
  status: string
  statusTone: 'emerald' | 'cyan' | 'amber' | 'blue'
  headline: string
  caption: string
}

export interface KeynoteProduct {
  slug: ProductSlug
  tier: 'SaaS 底座' | 'MaaS 引擎' | '企业定制'
  enName: string
  zhTitle: string
  cardLine: string
  heroHeadline: string
  heroSubtitle: string
  deliveryModes: string[]
  highlights: {
    keyword: string
    title: string
    desc: string
  }[]
  spotlightTitle: string
  spotlightSubtitle: string
  spotlightModes: ProductSpotlightMode[]
}

export const BRAND_INFO = {
  shortName: 'ORIVEX',
  trademarkTitle: 'ORIVEX INC.',
  legalNameZh: '上海原点矩力人工智能科技有限公司',
  legalNameEn: 'Shanghai Orivex AI Technology Co., Ltd.',
  location: '上海 · Shanghai',
  focusStatement: '人工智能技术与金融级合规通信基础设施，具备增值电信级合规能力。',
} as const

export const NAV_LINKS = [
  { to: '/', label: '首页' },
  { to: '/products', label: '产品矩阵' },
  { to: '/maas', label: '核心技术' },
  { to: '/solutions', label: '行业方案' },
  { to: '/about', label: '关于我们' },
] as const

export const HOME_KEYNOTE = {
  hero: {
    headline: '原生智能，重塑资产保全',
    subtitle: 'SaaS 作业底座 × MaaS 垂域小模型 · 为金融与资产机构而生',
    primaryCta: '探索产品矩阵',
    secondaryCta: '预约专属演示',
  },
  metrics: [
    { value: 'SaaS + MaaS', label: '双轮驱动原生架构' },
    { value: '0 披露', label: '核身前硬锁防泄密' },
    { value: '< 300ms', label: '高频节点极速响应' },
    { value: '100%', label: '私有化数据零出域' },
  ],
  productsSection: {
    headline: '六大引擎，全栈原生协同',
    subtitle: '从作业底座到垂域模型，每一环皆为确定性而生',
  },
  dualEngine: {
    headline: '超越纯 SaaS 的双核引擎',
    subtitle: '不止交付工具，更交付可进化的垂域智能资产',
    pillars: [
      {
        tag: 'SaaS 基础设施',
        title: 'AI-Native 原生作业与通信底座',
        desc: '作业系统、受控外呼、弹性云坐席与合规线路原生一体。',
      },
      {
        tag: 'MaaS 垂域智能',
        title: '轻量可控的 SLM 专属小模型矩阵',
        desc: '支持标准 API 订阅，亦可私有化蒸馏部署至本地算力。',
      },
    ],
    cta: '走进核心技术',
  },
  closing: {
    headline: '开启 AI-Native 资产保全时代',
    subtitle: '面向金融机构与专业服务商的下一代合规底座',
    cta: '预约专属演示',
  },
} as const

export const PRODUCTS: KeynoteProduct[] = [
  {
    slug: 'core-os',
    tier: 'SaaS 底座',
    enName: 'ORIVEX Core OS',
    zhTitle: '原生作业操作系统',
    cardLine: '多委托方强隔离，历经真实生产验证',
    heroHeadline: '为 AI 时代重构的作业内核',
    heroSubtitle: '多委托方密钥强隔离 · 跨渠道实时停拨 · 支持纯内网私有化交付',
    deliveryModes: ['云端 SaaS', '纯内网私有化', '深度定制研发'],
    highlights: [
      {
        keyword: '多委托方隔离',
        title: '租户级独立密钥域',
        desc: '库表、密钥与权限物理级边界隔离。',
      },
      {
        keyword: 'AI-Native 总线',
        title: '入账瞬间全局停拨',
        desc: '案件流转、短信与入账回调毫秒协同。',
      },
      {
        keyword: '单客净值核算',
        title: '全成本透明归因',
        desc: '精细核算通信、算力与坐席真实净效。',
      },
    ],
    spotlightTitle: '多委托方强隔离架构',
    spotlightSubtitle: '切换不同资产池，查看零串库隔离边界',
    spotlightModes: [
      {
        id: 'tenant-a',
        label: '消金隔离域 A',
        metric: '0 BYTES',
        status: '独立 KMS · 零公网出域',
        statusTone: 'emerald',
        headline: '独立加密库表与专属话术资产',
        caption: '高并发零售案件独立调度，严格隔绝跨委案访问。',
      },
      {
        id: 'tenant-b',
        label: 'AMC 隔离域 B',
        metric: '100%',
        status: '独立停拨库 · 独立台账',
        statusTone: 'cyan',
        headline: '多资产包全周期证据链归档',
        caption: '按资产包独立核算回收成本，双轨证据不可篡改。',
      },
      {
        id: 'tenant-c',
        label: '银行隔离域 C',
        metric: 'AIR-GAPPED',
        status: '纯物理内网 · 国密加密',
        statusTone: 'blue',
        headline: '零外部流量，通过行内安全稽核',
        caption: '全栈落座行内安全域，案件与录音全程不出边界。',
      },
    ],
  },
  {
    slug: 'voice',
    tier: 'SaaS 底座',
    enName: 'ORIVEX Voice',
    zhTitle: '受控混合智能外呼',
    cardLine: '核身硬锁零披露，毫秒级流式自然打断',
    heroHeadline: '以状态机硬锁，定义合规外呼',
    heroSubtitle: '未核身零敏感披露 · 高频缓存亚秒直出 · 垂域小模型受控协商',
    deliveryModes: ['云端并发订阅', '私有化实时引擎'],
    highlights: [
      {
        keyword: '零披露核身硬锁',
        title: '代码级防泄密闸门',
        desc: '未确认本人前彻底阻断账务信息注入。',
      },
      {
        keyword: '毫秒级流式打断',
        title: '全双工自然交互',
        desc: '任意节点平滑插话，精准记录停播回执。',
      },
      {
        keyword: '信箱秒级识别',
        title: '最大化有效并发',
        desc: '声学联合首帧判定信箱助理并秒级挂断。',
      },
    ],
    spotlightTitle: '受控混合智能体双态演示',
    spotlightSubtitle: '切换通话关键节点，直观感受硬锁边界',
    spotlightModes: [
      {
        id: 'unverified-lock',
        label: '未核身拦截态',
        metric: '0 披露',
        status: 'HARD-LOCK · 敏感字段零注入',
        statusTone: 'emerald',
        headline: '第三方追问套话，零泄密礼貌退出',
        caption: '状态机代码层锁死机构名与金额，并写入全线路防重名单。',
      },
      {
        id: 'verified-hybrid',
        label: '核身受控协商态',
        metric: '< 300ms',
        status: 'SLM 政策槽位 · 生成前复核',
        statusTone: 'cyan',
        headline: '本人核验解锁，在授权边界内自然协商',
        caption: '垂域小模型解析宽限与分期诉求，达成承诺即锁 120h 停拨窗。',
      },
    ],
  },
  {
    slug: 'maas',
    tier: 'MaaS 引擎',
    enName: 'ORIVEX MaaS',
    zhTitle: '垂域小模型平台',
    cardLine: '0.6B–3B 专精小模型，API 与私有蒸馏双交付',
    heroHeadline: '轻量垂域智能，重塑算力经济',
    heroSubtitle: '标准化 MaaS API 按需调用 · 专属 SLM 私有蒸馏与红队门禁',
    deliveryModes: ['MaaS API 订阅', '专属蒸馏微调', '私有 GPU 量化'],
    highlights: [
      {
        keyword: '单卡轻量部署',
        title: '10× 推理延迟优化',
        desc: '0.6B–3B 量化矩阵，显著压降单分钟算力成本。',
      },
      {
        keyword: '红队合规门禁',
        title: '发版前自动回归校验',
        desc: '防泄密与越权对抗集一票否决，严守合规底线。',
      },
      {
        keyword: '高噪方言鲁棒',
        title: '专精金融语音语境',
        desc: '精准捕捉复杂口音、街头噪声与隐性投诉前兆。',
      },
    ],
    spotlightTitle: '四大垂域小模型矩阵',
    spotlightSubtitle: '点击切换模型规格（离线评测沙箱参考基准）',
    spotlightModes: [
      {
        id: 'intent',
        label: 'Intent 1.5B',
        metric: '42 ms',
        status: '2.4 GB VRAM · 48 类意图',
        statusTone: 'cyan',
        headline: '多轮意图与日期金额槽位精准提取',
        caption: '受限解码 100% 结构化输出，稳控协商分支走向。',
      },
      {
        id: 'risk',
        label: 'Risk Guard 0.6B',
        metric: '18 ms',
        status: '1.1 GB VRAM · 流式预警',
        statusTone: 'amber',
        headline: '情绪波动与投诉倾向实时秒级捕获',
        caption: '高敏前兆即时降温并触发热转资深调解坐席。',
      },
      {
        id: 'verifier',
        label: 'Compliance 3B',
        metric: '64 ms',
        status: '4.2 GB VRAM · 独立校验',
        statusTone: 'emerald',
        headline: '生成前防泄密、防禁语、防越权复核',
        caption: '每一句动态长尾回复送入语音前强制门禁审查。',
      },
      {
        id: 'asr',
        label: 'ASR LoRA 0.8B',
        metric: '75 ms',
        status: '1.8 GB VRAM · 高噪适配',
        statusTone: 'blue',
        headline: '复杂噪声、连读与多地方言鲁棒识别',
        caption: '专为真实移动外呼声学环境定向精调。',
      },
    ],
  },
  {
    slug: 'desk',
    tier: 'SaaS 底座',
    enName: 'ORIVEX Desk',
    zhTitle: '智能调解与云坐席',
    cardLine: 'AI 实时辅助热接管，弹性云坐席按需扩容',
    heroHeadline: '人机协同，定义高定调解体验',
    heroSubtitle: '实时 Co-Pilot 话术辅助 · 授权边界测算 · 弹性云坐席波峰即开',
    deliveryModes: ['云端坐席即开即用', '混合人机协同'],
    highlights: [
      {
        keyword: 'AI-人工热接管',
        title: '上下文零断层交接',
        desc: '核身凭证与对话摘要一键带入坐席视窗。',
      },
      {
        keyword: '权限受控测算',
        title: '自动拦截越权承诺',
        desc: '分期与核减实时试算，超限自动转二级审批。',
      },
      {
        keyword: '弹性云坐席矩阵',
        title: '季末波峰秒级扩容',
        desc: '免重型硬件投入，按业务节奏动态配比人力。',
      },
    ],
    spotlightTitle: '智能调解策略一键切换',
    spotlightSubtitle: '合成案件示意：直连授权边界，杜绝口头越权',
    spotlightModes: [
      {
        id: 'plan-3m',
        label: '3 期快速结清',
        metric: '25% 核减',
        status: '自审授权通过 · 自动同步停拨',
        statusTone: 'emerald',
        headline: '高频标准方案，一键生成合规履约协议',
        caption: '处于坐席自审上限内，确认即触发全线路履约保护窗。',
      },
      {
        id: 'plan-6m',
        label: '6 期平稳减压',
        metric: '20% 核减',
        status: '自审授权通过 · Co-Pilot 护航',
        statusTone: 'cyan',
        headline: '降低每期还款压力，温和提升长期履约率',
        caption: '同步推送合规共情话术与书面短信确认回执。',
      },
      {
        id: 'plan-over',
        label: '超限核减拦截',
        metric: '35% 申请',
        status: '越权拦截生效 · 触发二级审批',
        statusTone: 'amber',
        headline: '超过 25% 自审红线，系统自动阻断直批',
        caption: '杜绝高压沟通中越权口头承诺引发的合规敞口。',
      },
    ],
  },
  {
    slug: 'connect',
    tier: 'SaaS 底座',
    enName: 'ORIVEX Connect',
    zhTitle: '合规通信聚合路由',
    cardLine: '多运营商智能路由，多通道热备秒级容灾',
    heroHeadline: '电信级通信底座，稳护高接通',
    heroSubtitle: '多运营商合规线路聚合 · 动态择优分发 · 分钟级透明话单对账',
    deliveryModes: ['一站式合规线路接入', '全渠道统一频控'],
    highlights: [
      {
        keyword: '多运营商聚合路由',
        title: '接通率驱动智能调度',
        desc: '屏蔽异构信令差异，按区域健康度动态择优。',
      },
      {
        keyword: '多通道热备容灾',
        title: '抖动拥塞秒级切换',
        desc: '信令心跳实时巡检，单路异常无感切至热备池。',
      },
      {
        keyword: '出口层频控兜底',
        title: '跨线路全局停拨熔断',
        desc: '在网关层强制守住合规时段、频控与停拨边界。',
      },
    ],
    spotlightTitle: '多区域合规线路池状态',
    spotlightSubtitle: '模拟路由调度视图：实时热备与成本均衡',
    spotlightModes: [
      {
        id: 'east',
        label: '华东主路由池',
        metric: '主承载',
        status: 'HEALTHY · 多运营商聚合直连',
        statusTone: 'emerald',
        headline: '高稳定低时延核心外呼主通道',
        caption: '与 Core OS 全局停拨总线直连，分钟级清晰出账。',
      },
      {
        id: 'south',
        label: '华南均衡路由池',
        metric: '智能均衡',
        status: 'HEALTHY · 费率择优分发',
        statusTone: 'cyan',
        headline: '兼顾区域接通表现与最优分钟成本',
        caption: '自动感知高峰期并发水位，动态分摊外呼流量。',
      },
      {
        id: 'north',
        label: '华北热备容灾池',
        metric: '< 1s 切换',
        status: 'HOT-STANDBY · 秒级自动接管',
        statusTone: 'blue',
        headline: '全天候热备待命，保障规模作业零中断',
        caption: '主通道异常瞬间无感接管，守住外呼连续性。',
      },
    ],
  },
  {
    slug: 'custom',
    tier: '企业定制',
    enName: 'ORIVEX Custom',
    zhTitle: '全栈定制与集成',
    cardLine: '分层保全方案、存量 AI 改造与私有驻场交付',
    heroHeadline: '贴合机构基因，深度定制演进',
    heroSubtitle: '全生命周期资产保全方案 · 存量核心 AI 化升级 · 源码级合规交付',
    deliveryModes: ['定制系统研发', '存量 AI 改造', '安全合规集成'],
    highlights: [
      {
        keyword: 'T-1 至 M3+ 治理',
        title: '全周期分层触达',
        desc: '早期温和提醒、中期智能协商、后期深度调解。',
      },
      {
        keyword: '低侵入式改造',
        title: '平滑赋能既有核心',
        desc: '标准加密接口嵌入行内系统，零推倒重来。',
      },
      {
        keyword: '全栈私有化交付',
        title: '驻场研发与安全集成',
        desc: '深度贴合机构内控流程与信息安全稽核规范。',
      },
    ],
    spotlightTitle: '三大企业级交付范式',
    spotlightSubtitle: '根据安全等级与数字化阶段，灵活选择演进路径',
    spotlightModes: [
      {
        id: 'saas',
        label: '云端 SaaS 快启',
        metric: '数日上线',
        status: '零硬件投入 · 一站式开通',
        statusTone: 'cyan',
        headline: '作业系统、合规线路与弹性坐席开箱即用',
        caption: '适配快速起量与敏捷试点的专业运营团队。',
      },
      {
        id: 'private',
        label: '纯内网私有化',
        metric: '0 出域',
        status: '本地 GPU 闭环 · 数据主权',
        statusTone: 'emerald',
        headline: '全套平台与小模型权重落座机构自有安全域',
        caption: '全面契合商业银行与持牌消金严苛内控标准。',
      },
      {
        id: 'custom-dev',
        label: '全栈定制研发',
        metric: '专属内核',
        status: '定制架构 · 驻场交付托管',
        statusTone: 'blue',
        headline: '围绕机构专属分案、核算与风控深度研发',
        caption: '助力头部服务商与 AMC 构建自有长期科技护城河。',
      },
    ],
  },
]

export const MAAS_TECH_CONTENT = {
  hero: {
    headline: '确定性工程，驯服生成式智能',
    subtitle: '以 SOP 状态机锁死红线，以垂域小模型释放自然交互',
  },
  comparison: {
    headline: '为什么必须选择受控混合智能体',
    subtitle: '在强监管金融场景中，兼得零合规风险与自然协商体感',
    cards: [
      {
        title: '传统静态模板树',
        tag: '僵化受限',
        highlight: false,
        points: [
          '机械复读，无法承接复杂复合异议',
          '关键词脆弱匹配，易误跳泄密节点',
          '维护海量分支人力成本极高',
        ],
      },
      {
        title: '裸跑通用大模型',
        tag: '幻觉高耗',
        highlight: false,
        points: [
          '多轮诱导下存在越权承诺与泄密隐患',
          '大参数推理首字延迟高，通话顿挫',
          '私有化多卡集群算力成本难以承受',
        ],
      },
      {
        title: 'ORIVEX 受控混合引擎',
        tag: '金融级终局架构',
        highlight: true,
        points: [
          'SOP 硬锁核身与动作权限，未核身 0 披露',
          '高频缓存 < 300ms 直出 + 垂域小模型精准协商',
          '0.6B–3B 单卡轻量部署，全链路双轨可审计',
        ],
      },
    ],
  },
  flywheel: {
    headline: 'SLM 垂域小模型工场',
    subtitle: '从脱敏实战数据到私有 GPU 量化发布，四步闭环持续进化',
    steps: [
      { num: '01', title: '脱敏语料', desc: '全自动 PII 清洗剥离敏感实体' },
      { num: '02', title: '垂域蒸馏', desc: '定向精调 0.6B–3B 专属小模型' },
      { num: '03', title: '对抗演练', desc: '离线红队合规门禁一票否决' },
      { num: '04', title: '私有部署', desc: 'FP8 / INT4 量化签名灰度上线' },
    ],
  },
  zeroTrust: {
    headline: '将合规编译进每一行代码',
    subtitle: '零信任安全底座，让合规成为系统的默认状态',
    pillars: [
      { title: '核身零披露硬锁', desc: '状态机代码级拦截，本人核验前零敏感字段注入。' },
      { title: '全链路双轨审计', desc: '双声道录音、播报完成回执与状态跃迁实时留痕。' },
      { title: '私有化数据零出域', desc: '纯内网与本地算力闭环，多委托方独立密钥隔离。' },
      { title: '增值电信级合规接入', desc: '遵循电信级实名码号、热备容灾与全局频控规范。' },
    ],
  },
} as const

export const SOLUTIONS_CONTENT = {
  hero: {
    headline: '为金融与资产机构量身定制',
    subtitle: '匹配四类核心主体的差异化 SaaS + MaaS 落地蓝图',
  },
  verticals: [
    {
      title: '持牌消费金融',
      en: 'Consumer Finance',
      pain: '小额案件海量并发，需稳控高敏感客诉与单通算力成本。',
      stack: ['voice', 'maas', 'desk', 'connect'] as ProductSlug[],
    },
    {
      title: '商业银行贷后中心',
      en: 'Commercial Banks',
      pain: '数据绝对不出内网，亟需低侵入式完成存量系统 AI 升级。',
      stack: ['voice', 'maas', 'custom'] as ProductSlug[],
    },
    {
      title: '地方资产管理公司',
      en: 'Regional AMCs',
      pain: '多元个贷资产包跨期长，需构建自有作业底座与调解产能。',
      stack: ['core-os', 'desk', 'connect'] as ProductSlug[],
    },
    {
      title: '专业合规贷后与调解服务商',
      en: 'Compliant Service Providers',
      pain: '同时承接多家持牌委案，面临严苛隔离审查与波峰扩容需求。',
      stack: ['core-os', 'voice', 'desk', 'connect'] as ProductSlug[],
    },
  ],
  deliveries: [
    {
      title: '云端 SaaS 订阅',
      tag: '敏捷快启',
      desc: '开箱即用，一站式集成作业系统、合规线路与弹性云坐席。',
    },
    {
      title: '纯内网私有化',
      tag: '数据主权',
      desc: '100% 零公网出域，完整落座机构自有云或本地 GPU 集群。',
    },
    {
      title: '全栈定制研发',
      tag: '深度专属',
      desc: '围绕机构核心规则与安全规范，定制研发与长期驻场演进。',
    },
  ],
} as const

export const ABOUT_CONTENT = {
  hero: {
    headline: '以原点为界，以矩力成势',
    subtitle: 'ORIVEX INC. · 为金融行业构建确定、可控、可审计的 AI-Native 科技底座',
  },
  philosophy: [
    {
      tag: 'ORIGIN · 原点',
      title: '回归工程确定性',
      desc: '金融科技的底线从不靠概率碰运气。我们将合规边界编译进系统原点，让每一次触达都有据可查、有界可循。',
    },
    {
      tag: 'MATRIX FORCE · 矩力',
      title: '双轮释放垂域势能',
      desc: '以 SaaS 原生底座串联作业与通信，以 MaaS 垂域小模型沉淀垂直智能，助推机构在安全框架内实现指数级提效。',
    },
  ],
} as const
