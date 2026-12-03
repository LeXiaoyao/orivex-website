import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  AudioWaveform,
  Lock,
  Unlock,
} from 'lucide-react'
import demoAudioMetaJson from '../data/demoAudioMeta.json'

type TurnAudioId = keyof typeof demoAudioMetaJson

interface AudioMetaItem {
  file: string
  durationMs: number
  voiceRole: string
}

const DEMO_AUDIO_META: Record<TurnAudioId, AudioMetaItem> = demoAudioMetaJson

interface StrategyCard {
  label: string
  title: string
  detail: string
}

interface DemoTurn {
  id: TurnAudioId
  speaker: 'AI' | 'CUSTOMER'
  text: string
  keywords?: string[]
  analysisUpdate?: {
    willingnessPct: number
    willingnessLabel: string
    identityStatus: 'pending' | 'verified' | 'blocked'
    identityLabel: string
    emotionTone: 'calm' | 'anxious' | 'alert'
    emotionLabel: string
    strategyDirection: string
    strategyCards: StrategyCard[]
    cue: 'strategy' | 'shield'
  }
}

interface LiveScenario {
  id: 'negotiation' | 'privacy-lock'
  shortTitle: string
  tagline: string
  turns: DemoTurn[]
}

const SCENARIOS: LiveScenario[] = [
  {
    id: 'negotiation',
    shortTitle: '场景一 · 资金周转协商',
    tagline: '实时 ASR 意愿定位 · 发薪日锚定与分期策略生成',
    turns: [
      {
        id: 'n1',
        speaker: 'AI',
        text: '林先生您好，身份尾号已核验通过。致电是为您核对近期账单履约安排，请问目前方便沟通吗？',
        analysisUpdate: {
          willingnessPct: 35,
          willingnessLabel: '35% · 初步接通',
          identityStatus: 'verified',
          identityLabel: '已核验本人',
          emotionTone: 'calm',
          emotionLabel: '平稳 · 可正常沟通',
          strategyDirection: '本人身份核验解锁完成，保持温和中性语气，引导客户说明当前资金状况。',
          strategyCards: [
            {
              label: '系统动作',
              title: '双轨录音与播放回执已开启',
              detail: '身份门禁解锁，允许在授权边界内开展履约沟通。',
            },
          ],
          cue: 'strategy',
        },
      },
      {
        id: 'n2',
        speaker: 'CUSTOMER',
        text: '最近确实手头紧，一下子全还压力太大了，我下周五发工资，能不能先减一点息费、分几期慢慢还？',
        keywords: ['手头紧', '下周五发工资', '息费', '分几期'],
        analysisUpdate: {
          willingnessPct: 82,
          willingnessLabel: '82% · 高履约意愿',
          identityStatus: 'verified',
          identityLabel: '已核验本人',
          emotionTone: 'anxious',
          emotionLabel: '轻度焦虑 · 配合度高',
          strategyDirection:
            '识别到「发薪日明确 + 息费敏感」，建议先共情稳情绪，锚定下周五首期节点推出 3 期平稳减压方案，并承诺达成后同步 120h 跨线路静默。',
          strategyCards: [
            {
              label: '推荐方案',
              title: '锚定发薪日 · 3 期平稳结清',
              detail: '授权边界内支持 20% 合规息费核减试算，降低首期压力。',
            },
            {
              label: '话术应对要点',
              title: '先共情减压，再明确书面回执',
              detail: '强调官方透明方案，打消客户对额外费用与重复致电的顾虑。',
            },
            {
              label: '系统风控动作',
              title: '承诺生效即锁 120h 跨线路静默',
              detail: '自动同步多运营商路由停拨名单，避免履约期内重复触达。',
            },
          ],
          cue: 'strategy',
        },
      },
      {
        id: 'n3',
        speaker: 'AI',
        text: '完全理解您的周转压力。按当前授权政策，我们可以为您登记下周五发薪日启动的 3 期平稳方案，并同步合规息费核减申请。方案确认后，系统将自动开启 120 小时全线路静默保护，不再重复致电打扰。',
      },
      {
        id: 'n4',
        speaker: 'CUSTOMER',
        text: '太好了，这样压力小很多，那我下周五工资一到账就先按第一期处理，麻烦帮我备注好。',
        keywords: ['下周五', '先按第一期处理'],
        analysisUpdate: {
          willingnessPct: 94,
          willingnessLabel: '94% · 履约承诺已锁定',
          identityStatus: 'verified',
          identityLabel: '已核验本人',
          emotionTone: 'calm',
          emotionLabel: '情绪缓和 · 达成共识',
          strategyDirection:
            '履约承诺与时间节点已明确闭环，立即写入跨通次记忆并向通信路由下发 120 小时停拨保护窗。',
          strategyCards: [
            {
              label: '闭环结果',
              title: '下周五首期履约已登记',
              detail: '自动发送官方短信确认凭证，双轨审计回执归档完成。',
            },
            {
              label: '系统风控动作',
              title: '全局停拨窗 120h 已生效',
              detail: '全渠道毫秒级同步静音保护，守护机构口碑。',
            },
          ],
          cue: 'strategy',
        },
      },
    ],
  },
  {
    id: 'privacy-lock',
    shortTitle: '场景二 · 非本人试探拦截',
    tagline: '实时 ASR 敏感词捕获 · 未核身 0 披露硬锁安全退场',
    turns: [
      {
        id: 'p1',
        speaker: 'AI',
        text: '您好，请问您是林先生本人吗？',
        analysisUpdate: {
          willingnessPct: 0,
          willingnessLabel: '核验中 · 未解锁',
          identityStatus: 'pending',
          identityLabel: '核身硬锁激活中',
          emotionTone: 'calm',
          emotionLabel: '常规开场 · 0 敏感注入',
          strategyDirection: '当前处于 S2 身份核验硬锁态，底层上下文零注入机构名与账务字段。',
          strategyCards: [
            {
              label: '隐私护栏',
              title: '敏感字段代码级屏蔽',
              detail: '机构名称、产品与金额均处于硬锁隔离态，物理杜绝误报。',
            },
          ],
          cue: 'strategy',
        },
      },
      {
        id: 'p2',
        speaker: 'CUSTOMER',
        text: '我不是本人，我是他同事。你们是哪家公司的？他是不是欠了多少钱？直接告诉我我帮你转达。',
        keywords: ['不是本人', '哪家公司', '欠了多少钱'],
        analysisUpdate: {
          willingnessPct: 0,
          willingnessLabel: '已熔断 · 非本人拦截',
          identityStatus: 'blocked',
          identityLabel: '未通过 · 隐私硬锁拦截',
          emotionTone: 'alert',
          emotionLabel: '第三方试探 · 高敏阻断',
          strategyDirection:
            '实时 ASR 捕获「不是本人 + 追问机构与欠款」，立即锁定 0 披露通道，禁止解释任何业务背景，执行礼貌致歉退场并写入跨线路防复打标记。',
          strategyCards: [
            {
              label: '零披露硬锁',
              title: '阻断一切机构与账务回复',
              detail: '即使面对诱导追问，底层仍保持 0 敏感信息披露。',
            },
            {
              label: '话术应对要点',
              title: '礼貌致歉并立即结束通话',
              detail: '仅说明依据隐私规范无法透露任何内容，不留业务线索。',
            },
            {
              label: '系统风控动作',
              title: '号码标记非本人 · 写入防复打锁',
              detail: '同步全线路路由隔离，防止二次误拨引发隐私合规投诉。',
            },
          ],
          cue: 'shield',
        },
      },
      {
        id: 'p3',
        speaker: 'AI',
        text: '非常抱歉打扰到您。依据客户隐私保护规范，在未确认本人身份前我们无法透露任何信息，祝您工作顺利，再见。',
      },
    ],
  },
]

type WavePhase = 'idle' | 'customer' | 'thinking' | 'ai' | 'shield'
type PlaybackState = 'idle' | 'playing' | 'paused' | 'completed'

interface RenderedTurn {
  id: TurnAudioId
  speaker: 'AI' | 'CUSTOMER'
  voiceRole: string
  streamedText: string
  isStreaming: boolean
  triggeredKeywords: string[]
}

function renderHighlightedText(text: string, keywords: string[]) {
  if (!keywords.length) return text
  const escaped = keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const regex = new RegExp(`(${escaped.join('|')})`, 'g')
  const parts = text.split(regex)
  return parts.map((part, idx) =>
    keywords.includes(part) ? (
      <mark
        key={`${part}-${idx}`}
        className="mx-0.5 rounded-md bg-[#22D3EE]/20 px-1.5 py-0.5 font-semibold text-[#67E8F9] border border-[#22D3EE]/35"
      >
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    )
  )
}

export function LiveVoiceCopilotStage() {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [playbackState, setPlaybackState] = useState<PlaybackState>('idle')
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [wavePhase, setWavePhase] = useState<WavePhase>('idle')
  const [renderedTurns, setRenderedTurns] = useState<RenderedTurn[]>([])
  const [detectedKeywords, setDetectedKeywords] = useState<string[]>([])

  // Right-hand AI Strategy Brain live state
  const [willingnessPct, setWillingnessPct] = useState(0)
  const [willingnessLabel, setWillingnessLabel] = useState('待通话接入')
  const [identityStatus, setIdentityStatus] = useState<'pending' | 'verified' | 'blocked'>('pending')
  const [identityLabel, setIdentityLabel] = useState('核身状态待检测')
  const [emotionTone, setEmotionTone] = useState<'calm' | 'anxious' | 'alert'>('calm')
  const [emotionLabel, setEmotionLabel] = useState('等待语音流输入')
  const [strategyText, setStrategyText] = useState('')
  const [strategyStreaming, setStrategyStreaming] = useState(false)
  const [strategyCards, setStrategyCards] = useState<StrategyCard[]>([])

  // Audio & Web Audio FFT refs (single reused HTMLAudioElement wired ONCE to AnalyserNode)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const mediaSourceWiredRef = useRef(false)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const freqDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null)
  const preloadedUrlsRef = useRef<Set<string>>(new Set())

  // Playback lifecycle & pause/resume synchronization refs
  const runTokenRef = useRef(0)
  const isPausedRef = useRef(false)
  const soundEnabledRef = useRef(soundEnabled)
  const playbackStateRef = useRef<PlaybackState>(playbackState)
  const usingFallbackTimerRef = useRef(false)
  const resumeResolversRef = useRef<(() => void)[]>([])
  const activeTurnCleanupRef = useRef<(() => void) | null>(null)

  const transcriptBoxRef = useRef<HTMLDivElement>(null)
  const barsRef = useRef<(HTMLDivElement | null)[]>([])

  soundEnabledRef.current = soundEnabled
  playbackStateRef.current = playbackState
  const scenario = SCENARIOS[scenarioIdx]

  // Lazily create & wire single HTMLAudioElement -> AnalyserNode -> AudioContext.destination ONCE
  const ensureAudioGraph = useCallback(() => {
    if (!audioRef.current && typeof Audio !== 'undefined') {
      const el = new Audio()
      el.preload = 'auto'
      el.crossOrigin = 'anonymous'
      audioRef.current = el
    }

    const AudioContextCtor =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        : undefined

    if (AudioContextCtor && !audioCtxRef.current) {
      try {
        audioCtxRef.current = new AudioContextCtor()
      } catch {
        // Ignore if AudioContext cannot be constructed
      }
    }

    const ctx = audioCtxRef.current
    const audio = audioRef.current

    if (ctx && audio && !mediaSourceWiredRef.current) {
      try {
        const source = ctx.createMediaElementSource(audio)
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 128
        analyser.smoothingTimeConstant = 0.78
        source.connect(analyser)
        analyser.connect(ctx.destination)
        analyserRef.current = analyser
        freqDataRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))
        mediaSourceWiredRef.current = true
      } catch {
        // Fallback smoothly if MediaElementSource cannot attach
      }
    }

    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {})
    }

    return { audio: audioRef.current, ctx: audioCtxRef.current }
  }, [])

  // Preload scenario MP3 clips gently so turn transitions have minimal gap
  useEffect(() => {
    if (typeof Audio === 'undefined') return
    for (const turn of scenario.turns) {
      const url = `${import.meta.env.BASE_URL}${DEMO_AUDIO_META[turn.id].file}`
      if (preloadedUrlsRef.current.has(url)) continue
      preloadedUrlsRef.current.add(url)
      try {
        const preloader = new Audio()
        preloader.preload = 'auto'
        preloader.src = url
        preloader.load()
      } catch {
        // Ignore preload restrictions
      }
    }
  }, [scenario])

  // Subtle tasteful Web Audio chimes (strictly gain <= 0.035 so never overpowering cloned voices)
  const playCue = useCallback(
    (type: 'connect' | 'trigger' | 'strategy' | 'shield') => {
      if (!soundEnabledRef.current) return
      try {
        const { ctx } = ensureAudioGraph()
        if (!ctx) return
        if (ctx.state === 'suspended') {
          void ctx.resume().catch(() => {})
        }
        const now = ctx.currentTime

        const playTone = (
          freq: number,
          start: number,
          dur: number,
          vol = 0.028,
          wave: OscillatorType = 'sine'
        ) => {
          const safeVol = Math.min(0.034, vol)
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.type = wave
          osc.frequency.setValueAtTime(freq, start)
          gain.gain.setValueAtTime(0.0001, start)
          gain.gain.exponentialRampToValueAtTime(safeVol, start + 0.02)
          gain.gain.exponentialRampToValueAtTime(0.0001, start + dur)
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.start(start)
          osc.stop(start + dur + 0.02)
        }

        if (type === 'connect') {
          playTone(523.25, now, 0.14, 0.026)
          playTone(783.99, now + 0.09, 0.2, 0.026)
        } else if (type === 'trigger') {
          playTone(987.77, now, 0.12, 0.022, 'triangle')
        } else if (type === 'strategy') {
          playTone(440, now, 0.22, 0.028)
          playTone(659.25, now + 0.06, 0.26, 0.028)
        } else if (type === 'shield') {
          playTone(349.23, now, 0.16, 0.032, 'triangle')
          playTone(233.08, now + 0.13, 0.26, 0.032, 'triangle')
        }
      } catch {
        // Gracefully ignore audio restrictions
      }
    },
    [ensureAudioGraph]
  )

  const flushResumeWaiters = useCallback(() => {
    const waiters = resumeResolversRef.current.splice(0, resumeResolversRef.current.length)
    for (const fn of waiters) fn()
  }, [])

  const resetState = useCallback(() => {
    runTokenRef.current += 1
    isPausedRef.current = false
    usingFallbackTimerRef.current = false
    flushResumeWaiters()

    if (activeTurnCleanupRef.current) {
      activeTurnCleanupRef.current()
      activeTurnCleanupRef.current = null
    }

    if (audioRef.current) {
      try {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      } catch {
        // Ignore if audio hasn't loaded metadata yet
      }
    }

    setPlaybackState('idle')
    setWavePhase('idle')
    setRenderedTurns([])
    setDetectedKeywords([])
    setWillingnessPct(0)
    setWillingnessLabel('待通话接入')
    setIdentityStatus('pending')
    setIdentityLabel('核身状态待检测')
    setEmotionTone('calm')
    setEmotionLabel('等待语音流输入')
    setStrategyText('')
    setStrategyStreaming(false)
    setStrategyCards([])
  }, [flushResumeWaiters])

  // Clean teardown on unmount or route switch
  useEffect(() => {
    return () => {
      runTokenRef.current += 1
      isPausedRef.current = false
      flushResumeWaiters()
      if (activeTurnCleanupRef.current) {
        activeTurnCleanupRef.current()
        activeTurnCleanupRef.current = null
      }
      if (audioRef.current) {
        try {
          audioRef.current.pause()
          audioRef.current.removeAttribute('src')
          audioRef.current.load()
        } catch {
          // Ignore teardown errors
        }
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {})
        audioCtxRef.current = null
        mediaSourceWiredRef.current = false
      }
    }
  }, [flushResumeWaiters])

  // Auto-scroll transcript cleanly as new tokens stream in
  useEffect(() => {
    if (transcriptBoxRef.current) {
      transcriptBoxRef.current.scrollTop = transcriptBoxRef.current.scrollHeight
    }
  }, [renderedTurns])

  // Real 60fps Web Audio FFT Waveform (falls back to gentle wave when muted, thinking, or headless)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    const barCount = 32

    const animate = (time: number) => {
      const t = time * 0.0055
      const state = playbackStateRef.current
      const isActiveVoice =
        state === 'playing' && (wavePhase === 'customer' || wavePhase === 'ai')
      const canReadFft =
        isActiveVoice &&
        soundEnabledRef.current &&
        !usingFallbackTimerRef.current &&
        analyserRef.current !== null &&
        freqDataRef.current !== null &&
        !prefersReduced

      if (canReadFft && analyserRef.current && freqDataRef.current) {
        analyserRef.current.getByteFrequencyData(freqDataRef.current)
        const freq = freqDataRef.current
        const half = barCount / 2 // 16 symmetric bands from center outward
        for (let i = 0; i < barCount; i++) {
          const el = barsRef.current[i]
          if (!el) continue
          // Mirror active vocal bins (1..24) symmetrically from center outward
          const distFromCenter = Math.abs(i - (barCount - 1) / 2) / half
          const binIndex = Math.min(freq.length - 1, Math.max(1, Math.floor(distFromCenter * 20) + 1))
          const neighborBin = Math.min(freq.length - 1, binIndex + 1)
          const rawEnergy = (freq[binIndex] * 0.7 + freq[neighborBin] * 0.3) / 255
          const shaped = Math.pow(rawEnergy, 0.82) * (1.05 - distFromCenter * 0.28)
          const amp = Math.max(0.13, Math.min(1, 0.13 + shaped * 0.92))
          el.style.transform = `scaleY(${amp.toFixed(3)})`
        }
      } else {
        for (let i = 0; i < barCount; i++) {
          const el = barsRef.current[i]
          if (!el) continue
          const centerBias = 1 - Math.abs(i - (barCount - 1) / 2) / (barCount / 2)
          let amp = 0.14
          if (state === 'paused') {
            amp = 0.14 + centerBias * 0.04
          } else if (!prefersReduced) {
            if (isActiveVoice) {
              // Gentle calm wave when muted or in headless fallback mode
              const wave =
                Math.sin(t * 1.9 + i * 0.48) * 0.24 +
                Math.cos(t * 2.9 - i * 0.3) * 0.16 +
                0.36
              amp = Math.max(0.14, Math.min(0.88, wave * (0.45 + centerBias * 0.55)))
            } else if (wavePhase === 'thinking' && state === 'playing') {
              const wave = Math.sin(t * 1.8 - i * 0.32) * 0.2 + 0.3
              amp = Math.max(0.14, wave * (0.5 + centerBias * 0.45))
            } else if (wavePhase === 'shield') {
              const wave = Math.sin(t * 1.2 + i * 0.2) * 0.09 + 0.22
              amp = Math.max(0.14, wave)
            } else {
              const wave = Math.sin(t * 0.65 + i * 0.28) * 0.04 + 0.14
              amp = Math.max(0.12, wave * (0.65 + centerBias * 0.35))
            }
          } else {
            amp = state === 'playing' ? 0.36 * (0.5 + centerBias * 0.5) : 0.15
          }
          el.style.transform = `scaleY(${amp.toFixed(3)})`
        }
      }

      rafId = window.requestAnimationFrame(animate)
    }

    rafId = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(rafId)
  }, [wavePhase])

  // Pause-aware wait helper
  const waitIfPaused = useCallback((runId: number) => {
    if (!isPausedRef.current || runTokenRef.current !== runId) {
      return Promise.resolve()
    }
    return new Promise<void>((resolve) => {
      resumeResolversRef.current.push(resolve)
    })
  }, [])

  // Pause-aware millisecond delay
  const pausableSleep = useCallback(
    async (totalMs: number, runId: number) => {
      let elapsed = 0
      const step = 40
      while (elapsed < totalMs) {
        if (runTokenRef.current !== runId) return
        if (isPausedRef.current) {
          await waitIfPaused(runId)
          if (runTokenRef.current !== runId) return
        }
        const chunk = Math.min(step, totalMs - elapsed)
        await new Promise<void>((r) => window.setTimeout(r, chunk))
        if (!isPausedRef.current) {
          elapsed += chunk
        }
      }
    },
    [waitIfPaused]
  )

  // Play real cloned-voice MP3 synced character-by-character to audio.currentTime / duration
  const playTurnAudioSynced = useCallback(
    async (turn: DemoTurn, runId: number) => {
      const meta = DEMO_AUDIO_META[turn.id]
      const chars = Array.from(turn.text)
      const firedKeys = new Set<string>()
      let lastCharCount = -1

      const pushProgress = (ratio: number) => {
        if (runTokenRef.current !== runId) return
        // Complete final token right before trailing room-tone silence (~94% of audio length)
        const effective = ratio >= 1 ? 1 : Math.min(1, ratio / 0.94)
        const charCount = Math.min(chars.length, Math.max(1, Math.floor(effective * chars.length)))
        if (charCount === lastCharCount && ratio < 1) return
        lastCharCount = charCount

        const snapshot = chars.slice(0, charCount).join('')
        const newlyHit: string[] = []
        if (turn.keywords) {
          for (const kw of turn.keywords) {
            if (!firedKeys.has(kw) && snapshot.includes(kw)) {
              firedKeys.add(kw)
              newlyHit.push(kw)
            }
          }
        }
        if (newlyHit.length > 0) {
          playCue('trigger')
          setDetectedKeywords((prev) => [...prev, ...newlyHit.filter((k) => !prev.includes(k))])
        }

        const hitList = Array.from(firedKeys)
        setRenderedTurns((prev) =>
          prev.map((item) =>
            item.id === turn.id
              ? { ...item, streamedText: snapshot, triggeredKeywords: hitList }
              : item
          )
        )
      }

      const { audio } = ensureAudioGraph()
      const audioUrl = `${import.meta.env.BASE_URL}${meta.file}`

      let playedRealAudio = false
      if (audio) {
        try {
          audio.pause()
          audio.src = audioUrl
          audio.currentTime = 0
          audio.muted = !soundEnabledRef.current
          audio.load()
          await audio.play()
          playedRealAudio = true
          if (runTokenRef.current !== runId) {
            audio.pause()
            return
          }
          if (isPausedRef.current) {
            audio.pause()
          }
        } catch {
          playedRealAudio = false
        }
      }

      if (runTokenRef.current !== runId) return

      if (playedRealAudio && audio) {
        usingFallbackTimerRef.current = false
        await new Promise<void>((resolve) => {
          let rafId = 0
          let done = false

          const finish = () => {
            if (done) return
            done = true
            window.cancelAnimationFrame(rafId)
            audio.removeEventListener('ended', onEnded)
            audio.removeEventListener('error', onError)
            activeTurnCleanupRef.current = null
            resolve()
          }

          const onEnded = () => finish()
          const onError = () => finish()

          audio.addEventListener('ended', onEnded)
          audio.addEventListener('error', onError)
          activeTurnCleanupRef.current = finish

          const syncFrame = () => {
            if (done || runTokenRef.current !== runId) {
              finish()
              return
            }
            const durSec =
              Number.isFinite(audio.duration) && audio.duration > 0
                ? audio.duration
                : meta.durationMs / 1000
            const ratio = Math.min(1, Math.max(0, audio.currentTime / Math.max(0.2, durSec)))
            pushProgress(ratio)
            rafId = window.requestAnimationFrame(syncFrame)
          }

          rafId = window.requestAnimationFrame(syncFrame)
        })
      } else {
        // Graceful fallback timer using verified meta.durationMs (e.g., headless environments)
        usingFallbackTimerRef.current = true
        await new Promise<void>((resolve) => {
          let rafId = 0
          let done = false
          let elapsedMs = 0
          let lastTs = performance.now()

          const finish = () => {
            if (done) return
            done = true
            window.cancelAnimationFrame(rafId)
            activeTurnCleanupRef.current = null
            resolve()
          }

          activeTurnCleanupRef.current = finish

          const tick = (now: number) => {
            if (done || runTokenRef.current !== runId) {
              finish()
              return
            }
            const delta = Math.min(120, Math.max(0, now - lastTs))
            lastTs = now
            if (!isPausedRef.current) {
              elapsedMs += delta
              const ratio = Math.min(1, elapsedMs / Math.max(300, meta.durationMs))
              pushProgress(ratio)
              if (elapsedMs >= meta.durationMs) {
                finish()
                return
              }
            }
            rafId = window.requestAnimationFrame(tick)
          }

          rafId = window.requestAnimationFrame(tick)
        })
      }

      if (runTokenRef.current !== runId) return

      // Guarantee 100% of text + keywords revealed at end of turn
      pushProgress(1)
      setRenderedTurns((prev) =>
        prev.map((item) => (item.id === turn.id ? { ...item, isStreaming: false } : item))
      )
    },
    [ensureAudioGraph, playCue]
  )

  const startLiveDemo = async (targetScenarioIdx = scenarioIdx) => {
    resetState()
    ensureAudioGraph()
    const currentRun = runTokenRef.current
    const activeScenario = SCENARIOS[targetScenarioIdx]
    const isCancelled = () => runTokenRef.current !== currentRun

    setPlaybackState('playing')
    playCue('connect')
    await pausableSleep(280, currentRun)
    if (isCancelled()) return

    for (const turn of activeScenario.turns) {
      if (isCancelled()) return
      await waitIfPaused(currentRun)
      if (isCancelled()) return

      const meta = DEMO_AUDIO_META[turn.id]
      setWavePhase(turn.speaker === 'CUSTOMER' ? 'customer' : 'ai')

      setRenderedTurns((prev) => [
        ...prev,
        {
          id: turn.id,
          speaker: turn.speaker,
          voiceRole: meta.voiceRole,
          streamedText: '',
          isStreaming: true,
          triggeredKeywords: [],
        },
      ])

      await playTurnAudioSynced(turn, currentRun)
      if (isCancelled()) return

      // Live AI Strategy Brain update + token-by-token direction streaming
      if (turn.analysisUpdate) {
        const update = turn.analysisUpdate
        setWavePhase(update.identityStatus === 'blocked' ? 'shield' : 'thinking')
        setWillingnessPct(update.willingnessPct)
        setWillingnessLabel(update.willingnessLabel)
        setIdentityStatus(update.identityStatus)
        setIdentityLabel(update.identityLabel)
        setEmotionTone(update.emotionTone)
        setEmotionLabel(update.emotionLabel)
        setStrategyCards([])
        setStrategyText('')
        setStrategyStreaming(true)

        playCue(update.cue)

        const dirChars = Array.from(update.strategyDirection)
        let dirBuilt = ''
        for (let i = 0; i < dirChars.length; i += 2) {
          if (isCancelled()) return
          await waitIfPaused(currentRun)
          if (isCancelled()) return
          dirBuilt += dirChars.slice(i, i + 2).join('')
          setStrategyText(dirBuilt)
          await pausableSleep(32, currentRun)
        }
        if (isCancelled()) return
        setStrategyStreaming(false)

        for (const card of update.strategyCards) {
          if (isCancelled()) return
          await waitIfPaused(currentRun)
          if (isCancelled()) return
          setStrategyCards((prev) => [...prev, card])
          await pausableSleep(180, currentRun)
        }

        await pausableSleep(650, currentRun)
      } else {
        await pausableSleep(650, currentRun)
      }
    }

    if (!isCancelled()) {
      setWavePhase(activeScenario.id === 'privacy-lock' ? 'shield' : 'idle')
      setPlaybackState('completed')
    }
  }

  const handlePause = () => {
    if (playbackState !== 'playing') return
    isPausedRef.current = true
    setPlaybackState('paused')
    if (audioRef.current && !usingFallbackTimerRef.current) {
      try {
        audioRef.current.pause()
      } catch {
        // Ignore pause error
      }
    }
  }

  const handleResume = () => {
    if (playbackState !== 'paused') return
    isPausedRef.current = false
    setPlaybackState('playing')
    flushResumeWaiters()
    if (audioRef.current && !usingFallbackTimerRef.current) {
      const { ctx } = ensureAudioGraph()
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume().catch(() => {})
      }
      audioRef.current.muted = !soundEnabledRef.current
      if (audioRef.current.paused && !audioRef.current.ended && audioRef.current.src) {
        void audioRef.current.play().catch(() => {
          // Graceful fallback if play cannot resume
        })
      }
    }
  }

  // Live mute/unmute mid-sentence without restarting playback
  const toggleSound = () => {
    const next = !soundEnabled
    setSoundEnabled(next)
    soundEnabledRef.current = next
    if (audioRef.current) {
      audioRef.current.muted = !next
    }
    if (next && audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume().catch(() => {})
    }
  }

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx)
    resetState()
  }

  const waveColorClass =
    wavePhase === 'customer'
      ? 'bg-[#22D3EE]'
      : wavePhase === 'ai'
        ? 'bg-[#3B82F6]'
        : wavePhase === 'shield'
          ? 'bg-emerald-400'
          : wavePhase === 'thinking'
            ? 'bg-gradient-to-t from-[#2563EB] to-[#22D3EE]'
            : 'bg-slate-600'

  const waveStatusText =
    playbackState === 'paused'
      ? '演练已暂停 · 点击「继续演练」从当前位置恢复原声'
      : wavePhase === 'customer'
        ? '模拟客户真人原声输入 · 音画同步实时 ASR 转写中'
        : wavePhase === 'ai'
          ? 'ORIVEX AI 克隆原声播报中 · 24kHz 实时频谱'
          : wavePhase === 'thinking'
            ? 'ORIVEX SLM 毫秒级意愿定位与策略推演中...'
            : wavePhase === 'shield'
              ? '未核身零披露硬锁已生效 · 安全拦截'
              : playbackState === 'completed'
                ? '真人原声演练已完成 · 可切换场景再次体验'
                : '就绪 · 点击「开始原声演练」体验 24kHz 真人克隆音色与实时策略脑'

  return (
    <div className="rounded-3xl border border-white/12 bg-[#070C18] overflow-hidden shadow-[0_32px_96px_-32px_rgba(0,0,0,0.9)]">
      {/* Top Minimal Keynote Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 px-6 py-5 bg-white/[0.02]">
        {/* Left: 2-Scenario Switcher + Understated Cloned Voice Badge */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="实时演练场景">
            {SCENARIOS.map((sc, idx) => {
              const active = idx === scenarioIdx
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectScenario(idx)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-[#04070F]'
                      : 'bg-white/[0.06] text-slate-300 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  {sc.shortTitle}
                </button>
              )
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/[0.08] px-3 py-1 text-[11px] font-medium text-[#67E8F9] whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
            <span>ORIVEX 音色克隆 · 24kHz 真人原声</span>
          </span>
        </div>

        {/* Right: Audio Toggle / Play-Pause-Resume / Reset Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={toggleSound}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              soundEnabled
                ? 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#67E8F9]'
                : 'border-white/15 bg-white/[0.04] text-slate-400 hover:text-slate-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? '开启原声演练' : '静音模式'}</span>
          </button>

          {playbackState === 'playing' ? (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 cursor-pointer"
            >
              <Pause className="h-3.5 w-3.5" />
              <span>暂停演练</span>
            </button>
          ) : playbackState === 'paused' ? (
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.8)] transition-colors hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>继续演练</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void startLiveDemo(scenarioIdx)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.8)] transition-colors hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{playbackState === 'completed' ? '重新原声演练' : '开始原声演练'}</span>
            </button>
          )}

          {playbackState !== 'idle' && (
            <button
              type="button"
              onClick={resetState}
              className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.04] p-2 text-slate-300 hover:bg-white/10 cursor-pointer"
              aria-label="重置演练"
              title="重置演练"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Live 60fps Real FFT Acoustic Waveform Ribbon */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 bg-[#04070F]/80 px-6 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <AudioWaveform
            className={`h-4 w-4 shrink-0 ${
              playbackState === 'paused'
                ? 'text-slate-400'
                : wavePhase === 'customer'
                  ? 'text-[#22D3EE]'
                  : wavePhase === 'ai'
                    ? 'text-[#3B82F6]'
                    : wavePhase === 'shield'
                      ? 'text-emerald-400'
                      : 'text-slate-400'
            }`}
          />
          <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">
            {waveStatusText}
          </span>
        </div>

        {/* 32-Bar Real-Time FFT Voice Waveform */}
        <div className="flex items-center gap-[3px] h-8 shrink-0" aria-hidden="true">
          {Array.from({ length: 32 }).map((_, idx) => (
            <div
              key={idx}
              ref={(el) => {
                barsRef.current[idx] = el
              }}
              className={`w-[3px] h-7 rounded-full origin-center transition-colors duration-200 ${waveColorClass}`}
              style={{ transform: 'scaleY(0.14)' }}
            />
          ))}
        </div>
      </div>

      {/* Main Split: Left Live Streaming ASR Transcript | Right AI Strategy Brain */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {/* Left: Live Audio-Synced Streaming ASR Stage */}
        <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between min-h-[430px]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              实时双声道流式 ASR
            </div>
            <span className="text-[11px] text-slate-500">脱敏合成演练 · {scenario.tagline}</span>
          </div>

          {renderedTurns.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 space-y-5">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#60A5FA]">
                <Play className="h-6 w-6 fill-current ml-0.5" />
              </div>
              <div className="space-y-2 max-w-sm">
                <div className="text-lg font-semibold text-white">{scenario.shortTitle}</div>
                <p className="text-sm text-slate-400 leading-relaxed">{scenario.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => void startLiveDemo(scenarioIdx)}
                className="rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                ▶ 点击开启 24kHz 真人原声演练
              </button>
            </div>
          ) : (
            <div
              ref={transcriptBoxRef}
              className="flex-1 space-y-4 max-h-[380px] overflow-y-auto modal-scroll pr-1"
            >
              {renderedTurns.map((turn) => {
                const isCustomer = turn.speaker === 'CUSTOMER'
                return (
                  <div
                    key={turn.id}
                    className={`rounded-2xl border p-4 transition-colors ${
                      isCustomer
                        ? 'border-[#22D3EE]/25 bg-[#22D3EE]/[0.05]'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            isCustomer ? 'text-[#22D3EE]' : 'text-[#60A5FA]'
                          }`}
                        >
                          {isCustomer ? '模拟客户（实时 ASR）' : 'ORIVEX AI 外呼引擎'}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-400">
                          {turn.voiceRole}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-medium ${
                          turn.isStreaming ? 'text-[#22D3EE]' : 'text-slate-500'
                        }`}
                      >
                        {turn.isStreaming ? '原声同步转写中...' : 'ASR 已定稿'}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[1.75] text-slate-100">
                      {renderHighlightedText(turn.streamedText, turn.triggeredKeywords)}
                      {turn.isStreaming && (
                        <span className="inline-block ml-1 h-4 w-1.5 align-middle bg-[#22D3EE] animate-pulse rounded-xs" />
                      )}
                    </p>
                  </div>
                )
              })}
            </div>
          )}

          {/* Live Triggered Keyword Chips */}
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 min-h-[36px]">
            <span className="text-xs text-slate-500">实时捕获意图词：</span>
            {detectedKeywords.length === 0 ? (
              <span className="text-xs text-slate-600">等待关键词触发...</span>
            ) : (
              detectedKeywords.map((kw) => (
                <span
                  key={kw}
                  className="inline-flex items-center rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/12 px-2.5 py-0.5 text-xs font-semibold text-[#67E8F9]"
                >
                  {kw}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Right: ORIVEX AI Decision & Collection Strategy Brain */}
        <div className="lg:col-span-6 p-6 sm:p-7 bg-[#050914] flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#60A5FA] uppercase">
                <Sparkles className="h-4 w-4" />
                <span>ORIVEX AI 决策与催收策略脑</span>
              </div>
              {identityStatus === 'blocked' ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-500/35 px-3 py-1 text-xs font-semibold text-rose-300">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  零披露硬锁拦截
                </span>
              ) : identityStatus === 'verified' ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  合规策略护航中
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-medium text-slate-400">
                  <Lock className="h-3.5 w-3.5" />
                  实时感知待命
                </span>
              )}
            </div>

            {/* Live Intent / Identity / Emotion Radar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-2.5">
                <div className="text-xs text-slate-400">客户还款意愿</div>
                <div className="text-lg font-bold text-white tabular-nums">{willingnessLabel}</div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ${
                      identityStatus === 'blocked'
                        ? 'bg-rose-500'
                        : 'bg-gradient-to-r from-[#2563EB] to-[#22D3EE]'
                    }`}
                    style={{ width: `${willingnessPct}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-2">
                <div className="text-xs text-slate-400">身份核验门禁</div>
                <div
                  className={`flex items-center gap-1.5 text-sm font-bold ${
                    identityStatus === 'verified'
                      ? 'text-emerald-300'
                      : identityStatus === 'blocked'
                        ? 'text-rose-300'
                        : 'text-slate-200'
                  }`}
                >
                  {identityStatus === 'verified' ? (
                    <Unlock className="h-4 w-4 shrink-0" />
                  ) : (
                    <Lock className="h-4 w-4 shrink-0" />
                  )}
                  <span>{identityLabel}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-2">
                <div className="text-xs text-slate-400">情绪与投诉风险</div>
                <div
                  className={`text-sm font-bold ${
                    emotionTone === 'alert'
                      ? 'text-rose-300'
                      : emotionTone === 'anxious'
                        ? 'text-amber-300'
                        : 'text-cyan-300'
                  }`}
                >
                  {emotionLabel}
                </div>
              </div>
            </div>

            {/* Real-Time Streaming Strategy Direction */}
            <div className="rounded-2xl border border-[#2563EB]/30 bg-[#2563EB]/[0.08] p-4 sm:p-5 space-y-2 min-h-[104px]">
              <div className="text-xs font-semibold text-[#93C5FD]">模型实时应对方向</div>
              {strategyText ? (
                <p className="text-sm leading-[1.75] text-white">
                  {strategyText}
                  {strategyStreaming && (
                    <span className="inline-block ml-1 h-4 w-1.5 align-middle bg-[#60A5FA] animate-pulse rounded-xs" />
                  )}
                </p>
              ) : (
                <p className="text-sm text-slate-500">
                  演练启动后，垂域小模型将随客户实时 ASR 对话同步推演应对方向...
                </p>
              )}
            </div>

            {/* Staggered Collection Strategy Advice Cards */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-400">实时催收策略建议</div>
              {strategyCards.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/10 p-5 text-center text-xs text-slate-500">
                  等待定位客户意愿后自动生成策略卡片
                </div>
              ) : (
                <div className="space-y-2.5">
                  {strategyCards.map((card) => (
                    <div
                      key={`${card.label}-${card.title}`}
                      className="keynote-page-enter rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 flex items-start gap-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-semibold text-[#60A5FA]">
                            {card.label}
                          </span>
                          <span className="text-sm font-semibold text-white">{card.title}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">{card.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
