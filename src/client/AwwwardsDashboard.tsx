/**
 * Awwwards-grade Bento Dashboard & Interactive Motion Showcase for DeepSeek Harness.
 *
 * Implements:
 * - 2 Hero cards lit from inside by the shared single-canvas WebGL 2 5-layer shader
 *   plus exterior formula dot field (radius 32px, padding 8px, acrylic sheet 24px).
 * - 01 Data Awakening: ease-out KPI count-up from 0 + left-to-right SVG trend drawing.
 * - 02 Free Module Drag: pointer drag across rows/columns with FLIP sibling reflow & snap.
 * - 03 3D Card Hover & Flip: frosted spotlight + <=4deg 3D tilt + 180deg Y-axis flip.
 * - 04 Sliding Highlight: [role="tablist"] category filter with liquid capsule glide.
 * - 05 Spatial Card Expansion: Hero 2 (with #3 Border Beam) expands via FLIP into a
 *   full Today's Tasks panel (4 cards/row horizontal grid, wrapping past 4, surrounding
 *   modules recede & dim, staggered reveal, smooth path retraction).
 * - 06 One-Click Aggregation: FLIP + 3D perspective deck stacking all Bento cards at
 *   center; clicking again springs them elastically back into the grid.
 * - #4 Click-to-Expand In-Place: Hero 1 expands telemetry details via FLIP and retracts.
 * - Always-visible ShaderStudioControls right beside the Hero cards.
 */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import clsx from 'clsx'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import type { AwwwardsThemeLocaleKey } from './locales.ts'
import type { AwwwardsThemeController, AwwwardsThemeState } from './shader-config.ts'
import type { WebGlLightEngine } from './webgl-light-engine.ts'
import { ShaderStudioControls } from './ShaderStudioControls.tsx'
import css from './AwwwardsDashboard.module.css'

/** Registered `main` / `sidebar.panellist` identifier for the Awwwards Dashboard. */
export const DASHBOARD_PANEL_ID = 'theme-awwwards' as MainPanelId

/** Injected face passed to {@link AwwwardsDashboard}. */
export interface AwwwardsDashboardFace {
  readonly hooks: {
    readonly themeState: SnapshotStore<AwwwardsThemeState>
  }
  readonly controller: AwwwardsThemeController
  readonly engine: WebGlLightEngine
  readonly toggleColorScheme: () => void
}

/** Component props when mounted in DSH's `main` slot. */
export type AwwwardsDashboardProps =
  PropsRuntime<'main'>
  & PropsLocale<'theme.awwwards'>
  & InjectFace<AwwwardsDashboardFace>

/** Sidebar panel icon rendered in `sidebar.panellist`. */
export function StudioPanelIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="9" rx="2.5" />
      <rect x="14" y="3" width="7" height="5" rx="2" />
      <rect x="14" y="12" width="7" height="9" rx="2.5" />
      <rect x="3" y="16" width="7" height="5" rx="2" />
    </svg>
  )
}

type CategoryTab = 'all' | 'metrics' | 'tasks' | 'system'

interface BentoCardItem {
  readonly id: string
  readonly titleKey: AwwwardsThemeLocaleKey
  readonly subKey: AwwwardsThemeLocaleKey
  readonly valueTarget: number
  readonly suffix: string
  readonly decimals: number
  readonly delta: string
  readonly span2?: boolean
  readonly bars: readonly number[]
}

const INITIAL_BENTO_CARDS: readonly BentoCardItem[] = [
  {
    id: 'throughput',
    titleKey: 'cardThroughputTitle',
    subKey: 'cardThroughputSub',
    valueTarget: 148.6,
    suffix: ' t/s',
    decimals: 1,
    delta: '+18.4%',
    span2: true,
    bars: [36, 48, 52, 61, 58, 74, 69, 82, 79, 91, 88, 96],
  },
  {
    id: 'cache',
    titleKey: 'cardCacheTitle',
    subKey: 'cardCacheSub',
    valueTarget: 92.4,
    suffix: '%',
    decimals: 1,
    delta: '+6.2%',
    bars: [64, 71, 75, 81, 86, 89, 92],
  },
  {
    id: 'failover',
    titleKey: 'cardFailoverTitle',
    subKey: 'cardFailoverSub',
    valueTarget: 99.94,
    suffix: '%',
    decimals: 2,
    delta: '0 drops',
    bars: [98, 99, 100, 99, 100, 100, 100],
  },
  {
    id: 'frame-budget',
    titleKey: 'cardLatencyTitle',
    subKey: 'cardLatencySub',
    valueTarget: 1.8,
    suffix: ' ms',
    decimals: 1,
    delta: '60 fps',
    span2: true,
    bars: [28, 32, 26, 24, 29, 25, 22, 24, 21, 23, 20, 22],
  },
]

interface TaskCardItem {
  readonly id: string
  readonly title: string
  readonly tag: string
  readonly eta: string
  readonly status: 'done' | 'active' | 'queued'
}

const TODAY_TASKS: readonly TaskCardItem[] = [
  { id: 't1', title: 'Audit multi-provider failover queue', tag: 'Routing', eta: '09:30', status: 'done' },
  { id: 't2', title: 'Calibrate WebGL 2 Aurora hue blend', tag: 'Shader', eta: '10:15', status: 'done' },
  { id: 't3', title: 'Verify superellipse corner parity', tag: 'Surface', eta: '11:00', status: 'active' },
  { id: 't4', title: 'Benchmark 8×8 Bayer dither at 2× DPR', tag: 'GPU', eta: '13:30', status: 'active' },
  { id: 't5', title: 'Tune FLIP spring physics for Bento drag', tag: 'Motion', eta: '14:45', status: 'active' },
  { id: 't6', title: 'Review refusal-fallback one-shot logs', tag: 'Safety', eta: '15:20', status: 'queued' },
  { id: 't7', title: 'Validate light-mode paper tint contrast', tag: 'Theme', eta: '16:10', status: 'queued' },
  { id: 't8', title: 'Ship standalone plugin release bundle', tag: 'Release', eta: '17:00', status: 'queued' },
]

function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * 01 Data Awakening: animates numeric KPI values from 0 to target with cubic Ease-Out.
 */
function useEaseOutNumber(target: number, durationMs: number, runKey: number): number {
  const [value, setValue] = useState<number>(() => (prefersReducedMotion() ? target : 0))

  useEffect(() => {
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
      setValue(target)
      return
    }
    let raf = 0
    const start = performance.now()
    setValue(0)
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) {
        raf = requestAnimationFrame(step)
      }
    }
    raf = requestAnimationFrame(step)
    return () => { cancelAnimationFrame(raf) }
  }, [target, durationMs, runKey])

  return value
}

/**
 * FLIP overlay helper: animates expanded panel from/to the clicked card's exact rect.
 */
function animatePanelFromRect(panel: HTMLElement, originRect: DOMRect | null, reverse = false): Animation | null {
  if (originRect === null || prefersReducedMotion() || typeof panel.animate !== 'function') {
    return null
  }
  const dest = panel.getBoundingClientRect()
  if (dest.width <= 0 || dest.height <= 0) return null
  const dx = (originRect.left + originRect.width * 0.5) - (dest.left + dest.width * 0.5)
  const dy = (originRect.top + originRect.height * 0.5) - (dest.top + dest.height * 0.5)
  const sx = Math.max(0.2, originRect.width / dest.width)
  const sy = Math.max(0.2, originRect.height / dest.height)

  const fromFrame: Keyframe = {
    transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
    opacity: 0.45,
  }
  const toFrame: Keyframe = {
    transform: 'translate3d(0px, 0px, 0) scale(1, 1)',
    opacity: 1,
  }
  return panel.animate(reverse ? [toFrame, fromFrame] : [fromFrame, toFrame], {
    duration: reverse ? 280 : 420,
    easing: reverse ? 'cubic-bezier(0.4, 0, 0.2, 1)' : 'cubic-bezier(0.22, 1, 0.36, 1)',
    fill: 'none',
  })
}

/**
 * Full Awwwards Bento Dashboard with 2 WebGL 2 Hero cards, 6 kinetic interactions,
 * and the always-visible Shader Studio control panel.
 */
export function AwwwardsDashboard(props: AwwwardsDashboardProps) {
  const { t, useThemeState, useTheme, controller, engine, toggleColorScheme } = props

  const state = useThemeState(s => s)
  const isDark = useTheme(s => s.active.colorScheme === 'dark')

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const hero1Ref = useRef<HTMLDivElement | null>(null)
  const hero1GuardRef = useRef<HTMLDivElement | null>(null)
  const hero2Ref = useRef<HTMLDivElement | null>(null)
  const hero2GuardRef = useRef<HTMLDivElement | null>(null)

  const [activeTab, setActiveTab] = useState<CategoryTab>('all')
  const [awakeningRun, setAwakeningRun] = useState(0)

  // #4 Click-to-Expand (Hero 1 telemetry detail)
  const [detailOpen, setDetailOpen] = useState(false)
  const [detailOrigin, setDetailOrigin] = useState<DOMRect | null>(null)
  const detailPanelRef = useRef<HTMLDivElement | null>(null)

  // 05 Spatial Card Expansion (Hero 2 Today's Tasks 4-col board)
  const [tasksOpen, setTasksOpen] = useState(false)
  const [tasksOrigin, setTasksOrigin] = useState<DOMRect | null>(null)
  const tasksPanelRef = useRef<HTMLDivElement | null>(null)

  // 02 Free Module Drag + 03 3D Flip + 06 One-Click Aggregation
  const [cards, setCards] = useState<readonly BentoCardItem[]>(INITIAL_BENTO_CARDS)
  const [flippedIds, setFlippedIds] = useState<ReadonlySet<string>>(() => new Set())
  const [aggregated, setAggregated] = useState(false)

  const bentoGridRef = useRef<HTMLDivElement | null>(null)
  const cellRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const prevRectsRef = useRef<Map<string, DOMRect>>(new Map())

  const [dragState, setDragState] = useState<{
    readonly id: string
    readonly dx: number
    readonly dy: number
  } | null>(null)
  const dragSessionRef = useRef<{
    id: string
    pointerId: number
    startX: number
    startY: number
    moved: boolean
  } | null>(null)

  // Register the 2 core Hero cards with the shared single-canvas WebGL 2 engine.
  useEffect(() => {
    const cleanups: Array<() => void> = []
    if (hero1Ref.current !== null) {
      cleanups.push(engine.registerCard({
        id: 'dashboard-hero-1',
        element: hero1Ref.current,
        radius: 32,
        clipElement: () => scrollRef.current,
        guardElements: () => (hero1GuardRef.current ? [hero1GuardRef.current] : []),
      }))
    }
    if (hero2Ref.current !== null) {
      cleanups.push(engine.registerCard({
        id: 'dashboard-hero-2',
        element: hero2Ref.current,
        radius: 32,
        clipElement: () => scrollRef.current,
        guardElements: () => (hero2GuardRef.current ? [hero2GuardRef.current] : []),
      }))
    }
    return () => {
      for (const off of cleanups) off()
    }
  }, [engine, activeTab])

  useEffect(() => {
    engine.notifyLayoutChange()
  }, [engine, activeTab, aggregated, detailOpen, tasksOpen])

  // Animate #4 Click-to-Expand panel open
  useLayoutEffect(() => {
    if (detailOpen && detailPanelRef.current !== null) {
      animatePanelFromRect(detailPanelRef.current, detailOrigin, false)
    }
  }, [detailOpen, detailOrigin])

  // Animate 05 Spatial Card Expansion panel open
  useLayoutEffect(() => {
    if (tasksOpen && tasksPanelRef.current !== null) {
      animatePanelFromRect(tasksPanelRef.current, tasksOrigin, false)
    }
  }, [tasksOpen, tasksOrigin])

  const openHero1Detail = useCallback(() => {
    setDetailOrigin(hero1Ref.current?.getBoundingClientRect() ?? null)
    setDetailOpen(true)
  }, [])

  const closeHero1Detail = useCallback(() => {
    const panel = detailPanelRef.current
    const origin = hero1Ref.current?.getBoundingClientRect() ?? detailOrigin
    const anim = panel ? animatePanelFromRect(panel, origin, true) : null
    if (anim !== null) {
      anim.onfinish = () => { setDetailOpen(false) }
    } else {
      setDetailOpen(false)
    }
  }, [detailOrigin])

  const openTasksSpatial = useCallback(() => {
    setTasksOrigin(hero2Ref.current?.getBoundingClientRect() ?? null)
    setTasksOpen(true)
  }, [])

  const closeTasksSpatial = useCallback(() => {
    const panel = tasksPanelRef.current
    const origin = hero2Ref.current?.getBoundingClientRect() ?? tasksOrigin
    const anim = panel ? animatePanelFromRect(panel, origin, true) : null
    if (anim !== null) {
      anim.onfinish = () => { setTasksOpen(false) }
    } else {
      setTasksOpen(false)
    }
  }, [tasksOrigin])

  // Snapshot card rects before order or aggregation changes for FLIP animation.
  const captureBentoRects = useCallback(() => {
    const map = new Map<string, DOMRect>()
    for (const card of cards) {
      const node = cellRefs.current[card.id]
      if (node !== null && node !== undefined) {
        map.set(card.id, node.getBoundingClientRect())
      }
    }
    prevRectsRef.current = map
  }, [cards])

  // Play FLIP transitions whenever cards reorder (02 Free Module Drag) or scatter/aggregate (06).
  useLayoutEffect(() => {
    const prev = prevRectsRef.current
    if (prev.size === 0 || prefersReducedMotion()) {
      prevRectsRef.current = new Map()
      return
    }
    for (const card of cards) {
      if (dragState?.id === card.id) continue
      const node = cellRefs.current[card.id]
      const before = prev.get(card.id)
      if (node === null || node === undefined || before === undefined) continue
      const after = node.getBoundingClientRect()
      const dx = before.left - after.left
      const dy = before.top - after.top
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue
      if (typeof node.animate === 'function') {
        node.animate(
          [
            { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)` },
            { transform: 'translate3d(0px, 0px, 0)' },
          ],
          {
            duration: 460,
            easing: 'cubic-bezier(0.22, 1.18, 0.36, 1)',
          },
        )
      }
    }
    prevRectsRef.current = new Map()
  }, [cards, aggregated, dragState?.id])

  // 06 One-Click Aggregation toggle
  const toggleAggregate = useCallback(() => {
    captureBentoRects()
    setAggregated(prev => !prev)
  }, [captureBentoRects])

  // 02 Free Module Drag + 03 Click-to-Flip pointer handlers
  const handleCellPointerDown = useCallback((id: string, event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || aggregated) return
    dragSessionRef.current = {
      id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    }
    if (typeof event.currentTarget.setPointerCapture === 'function') {
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Ignore capture failure in synthetic environments.
      }
    }
  }, [aggregated])

  const handleCellPointerMove = useCallback((id: string, event: ReactPointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current
    if (session === null || session.id !== id) return
    const dx = event.clientX - session.startX
    const dy = event.clientY - session.startY
    if (!session.moved && Math.hypot(dx, dy) >= 6) {
      session.moved = true
    }
    if (!session.moved) return

    setDragState({ id, dx, dy })

    // Check if pointer crossed over another card's bounding box -> reorder smoothly.
    for (const candidate of cards) {
      if (candidate.id === id) continue
      const node = cellRefs.current[candidate.id]
      if (node === null || node === undefined) continue
      const rect = node.getBoundingClientRect()
      if (
        event.clientX >= rect.left
        && event.clientX <= rect.right
        && event.clientY >= rect.top
        && event.clientY <= rect.bottom
      ) {
        captureBentoRects()
        setCards((prev) => {
          const fromIdx = prev.findIndex(item => item.id === id)
          const toIdx = prev.findIndex(item => item.id === candidate.id)
          if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return prev
          const copy = [...prev]
          const [movedItem] = copy.splice(fromIdx, 1)
          copy.splice(toIdx, 0, movedItem!)
          return copy
        })
        session.startX = event.clientX
        session.startY = event.clientY
        setDragState({ id, dx: 0, dy: 0 })
        break
      }
    }
  }, [cards, captureBentoRects])

  const finishDragOrFlip = useCallback((id: string) => {
    const session = dragSessionRef.current
    if (session === null || session.id !== id) return
    const wasDrag = session.moved
    dragSessionRef.current = null
    setDragState(null)
    if (!wasDrag) {
      // Short click -> 03 3D Card Flip (180deg around Y axis)
      setFlippedIds((prev) => {
        const next = new Set(prev)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      })
    }
  }, [])

  // 01 Data Awakening KPI counters
  const tokensPerMin = useEaseOutNumber(48_920, 1100, awakeningRun)
  const latencyMs = useEaseOutNumber(142, 950, awakeningRun)
  const uptimePct = useEaseOutNumber(99.98, 1200, awakeningRun)

  const gridCenterTransform = useCallback((index: number, total: number): string | undefined => {
    if (!aggregated) return undefined
    const stackOffsetY = index * 10
    const stackOffsetX = (index - (total - 1) * 0.5) * 14
    const stackRot = (index - (total - 1) * 0.5) * 3.8
    const stackScale = 0.94 - index * 0.03
    return `translate3d(${stackOffsetX.toFixed(1)}px, ${stackOffsetY.toFixed(1)}px, ${(-index * 32).toFixed(0)}px) scale(${stackScale.toFixed(3)}) rotateZ(${stackRot.toFixed(2)}deg)`
  }, [aggregated])

  const showHeroes = activeTab === 'all' || activeTab === 'metrics' || activeTab === 'tasks'
  const showBento = activeTab === 'all' || activeTab === 'metrics'
  const showStudio = activeTab === 'all' || activeTab === 'system'

  const tabs = useMemo<readonly { readonly id: CategoryTab; readonly label: string }[]>(() => [
    { id: 'all', label: t('tabAll') },
    { id: 'metrics', label: t('tabMetrics') },
    { id: 'tasks', label: t('tabTasks') },
    { id: 'system', label: t('tabSystem') },
  ], [t])

  const receded = detailOpen || tasksOpen

  return (
    <div ref={scrollRef} className={css.pageScroll} data-awwwards-dashboard="true">
      <div className={clsx(css.container, receded && css.containerReceded)}>
        {/* Top Header + 04 Sliding Highlight Tab Bar + 06 Aggregation + 01 Replay */}
        <header className={css.header}>
          <div className={css.headerTitles}>
            <span className={css.eyebrowPill}>
              <span className={css.eyebrowDot} aria-hidden="true" />
              {t('studioBadge')}
            </span>
            <h1 className={css.pageTitle}>{t('panelTitle')}</h1>
            <p className={css.pageSubtitle}>{t('studioSubtitle')}</p>
          </div>

          <div className={css.headerControls}>
            <div className={css.tabBar} role="tablist" aria-label={t('panelTitle')}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={clsx(css.tabBtn, activeTab === tab.id && css.tabBtnActive)}
                  onClick={() => { setActiveTab(tab.id) }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={css.actionBtn}
              onClick={() => { setAwakeningRun(prev => prev + 1) }}
            >
              {t('replayAwakening')}
            </button>

            <button
              type="button"
              data-testid="aggregate-toggle-btn"
              className={clsx(css.actionBtn, aggregated && css.actionBtnPrimary)}
              onClick={toggleAggregate}
            >
              {aggregated ? t('scatterAction') : t('aggregateAction')}
            </button>
          </div>
        </header>

        {/* 2 Core Hero Cards — Full WebGL 2 5-Layer Hover Light + Exterior Formula Dot Field */}
        {showHeroes ? (
          <div className={css.heroGrid}>
            {/* Hero 1: 01 Data Awakening + #4 Click-to-Expand In-Place */}
            <article
              ref={hero1Ref}
              className={css.heroCard}
              data-awwwards-hero="true"
              data-awwwards-dashboard-hero="true"
              data-testid="hero-card-1"
            >
              <div className={css.heroSheet}>
                <div className={css.heroTopRow}>
                  <div ref={hero1GuardRef}>
                    <div className={css.heroEyebrow}>{t('hero1Eyebrow')}</div>
                    <h2 className={css.heroTitle}>{t('hero1Title')}</h2>
                    <p className={css.heroSubtitle}>{t('hero1Subtitle')}</p>
                  </div>
                  <button
                    type="button"
                    className={css.cornerAcrylicBtn}
                    data-testid="hero1-expand-btn"
                    onClick={openHero1Detail}
                  >
                    {t('hero1ExpandBtn')}
                  </button>
                </div>

                <div className={css.kpiRow}>
                  <div className={css.kpiBox}>
                    <span className={css.kpiValue}>{Math.round(tokensPerMin).toLocaleString()}</span>
                    <span className={css.kpiLabel}>{t('hero1MetricLabel')}</span>
                  </div>
                  <div className={css.kpiBox}>
                    <span className={css.kpiValue}>{Math.round(latencyMs)} ms</span>
                    <span className={css.kpiLabel}>{t('hero1LatencyLabel')}</span>
                  </div>
                  <div className={css.kpiBox}>
                    <span className={css.kpiValue}>{uptimePct.toFixed(2)}%</span>
                    <span className={css.kpiLabel}>{t('hero1UptimeLabel')}</span>
                  </div>
                </div>

                <div className={css.sparklineWrap}>
                  <svg
                    key={`spark-${String(awakeningRun)}`}
                    className={css.sparklineSvg}
                    viewBox="0 0 360 56"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="awwSparkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#508cff" />
                        <stop offset="55%" stopColor="#ff6eb4" />
                        <stop offset="100%" stopColor="#ffbe8c" />
                      </linearGradient>
                      <linearGradient id="awwSparkFill" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#508cff" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#508cff" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      className={css.sparklineArea}
                      d="M4 46 C38 42, 58 26, 94 31 C132 36, 152 15, 194 20 C236 25, 258 9, 298 14 C324 17, 342 8, 356 6 L356 54 L4 54 Z"
                    />
                    <path
                      className={css.sparklinePath}
                      d="M4 46 C38 42, 58 26, 94 31 C132 36, 152 15, 194 20 C236 25, 258 9, 298 14 C324 17, 342 8, 356 6"
                    />
                  </svg>
                </div>
              </div>
            </article>

            {/* Hero 2: #3 Border Beam + 05 Spatial Card Expansion (Today's Tasks, 4 per row) */}
            <article
              ref={hero2Ref}
              className={css.heroCard}
              data-awwwards-hero="true"
              data-awwwards-dashboard-hero="true"
              data-awwwards-beam="true"
              data-testid="hero-card-2"
            >
              <div className={css.heroSheet}>
                <div className={css.heroTopRow}>
                  <div ref={hero2GuardRef}>
                    <div className={css.heroEyebrow}>{t('hero2Eyebrow')}</div>
                    <h2 className={css.heroTitle}>{t('hero2Title')}</h2>
                    <p className={css.heroSubtitle}>{t('hero2Subtitle')}</p>
                  </div>
                  <button
                    type="button"
                    className={css.cornerAcrylicBtn}
                    data-testid="hero2-expand-tasks-btn"
                    onClick={openTasksSpatial}
                  >
                    {t('hero2OpenTasksBtn')}
                  </button>
                </div>

                <div className={css.heroTaskPreviewGrid}>
                  {TODAY_TASKS.slice(0, 4).map(task => (
                    <div key={task.id} className={css.heroTaskChip}>
                      <span className={css.heroTaskChipTitle}>{task.title}</span>
                      <span className={css.heroTaskChipMeta}>{task.tag} · {task.eta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        ) : null}

        {/* Bento Grid: 02 Free Module Drag + 03 3D Hover & Flip + 06 One-Click Aggregation */}
        {showBento ? (
          <section aria-label={t('tabMetrics')}>
            <div className={css.bentoSectionHeader}>
              <span className={css.dragHintText}>{t('dragHint')}</span>
            </div>
            <div
              ref={bentoGridRef}
              className={clsx(css.bentoGrid, aggregated && css.bentoGridAggregated)}
              data-aggregated={aggregated ? 'true' : 'false'}
              style={{ marginTop: 10 }}
            >
              {cards.map((card, index) => {
                const isDragging = dragState?.id === card.id
                const isFlipped = flippedIds.has(card.id)
                const aggTransform = gridCenterTransform(index, cards.length)
                const cellStyle: React.CSSProperties = {
                  animationDelay: `${String(index * 70)}ms`,
                  transform: isDragging
                    ? `translate3d(${dragState.dx.toFixed(1)}px, ${dragState.dy.toFixed(1)}px, 40px) scale(1.045)`
                    : aggTransform,
                  transition: isDragging
                    ? 'none'
                    : 'transform 520ms cubic-bezier(0.22, 1.2, 0.36, 1)',
                  zIndex: isDragging ? 40 : aggregated ? cards.length - index : undefined,
                }
                return (
                  <div
                    key={card.id}
                    ref={(node) => { cellRefs.current[card.id] = node }}
                    className={clsx(
                      css.bentoCell,
                      card.span2 && !aggregated && css.bentoCellSpan2,
                      aggregated && css.bentoCellAggregated,
                      isDragging && css.bentoCellDragging,
                    )}
                    style={cellStyle}
                    data-testid={`bento-card-${card.id}`}
                    data-flipped={isFlipped ? 'true' : 'false'}
                    onPointerDown={(e) => { handleCellPointerDown(card.id, e) }}
                    onPointerMove={(e) => { handleCellPointerMove(card.id, e) }}
                    onPointerUp={() => { finishDragOrFlip(card.id) }}
                    onPointerCancel={() => { finishDragOrFlip(card.id) }}
                  >
                    <div className={css.bentoTiltWrap} data-awwwards-spotlight-card="true">
                      <div className={clsx(css.flipStage, isFlipped && css.flipStageFlipped)}>
                        {/* Front Face — Core KPI */}
                        <div className={css.flipFace}>
                          <div className={css.bentoCardTop}>
                            <div>
                              <div className={css.bentoCardTitle}>{t(card.titleKey)}</div>
                              <div className={css.bentoCardSub}>{t(card.subKey)}</div>
                            </div>
                            <span className={css.bentoDelta}>{card.delta}</span>
                          </div>
                          <div className={css.bentoBigMetric}>
                            {card.valueTarget.toFixed(card.decimals)}{card.suffix}
                          </div>
                          <div className={css.bentoFooterRow}>
                            <span>#{String(index + 1)}</span>
                            <span>{t('flipHint')} ↻</span>
                          </div>
                        </div>

                        {/* Back Face — Detailed Bar Chart after 180deg Y-Axis Flip */}
                        <div className={clsx(css.flipFace, css.flipFaceBack)}>
                          <div className={css.bentoCardTop}>
                            <div>
                              <div className={css.bentoCardTitle}>{t(card.titleKey)}</div>
                              <div className={css.bentoCardSub}>{t(card.subKey)}</div>
                            </div>
                            <span className={css.bentoDelta}>{card.delta}</span>
                          </div>
                          <div className={css.miniBars} aria-hidden="true">
                            {card.bars.map((heightPct, barIdx) => (
                              <span
                                key={`${card.id}-bar-${String(barIdx)}`}
                                className={css.miniBar}
                                style={{ height: `${String(heightPct)}%` }}
                              />
                            ))}
                          </div>
                          <div className={css.bentoFooterRow}>
                            <span>{card.valueTarget.toFixed(card.decimals)}{card.suffix}</span>
                            <span>{t('flipBackHint')} ↺</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ) : null}

        {/* Always-Visible WebGL 2 Shader Studio Controls */}
        {showStudio ? (
          <ShaderStudioControls
            t={t}
            state={state}
            controller={controller}
            isDark={isDark}
            onToggleColorScheme={toggleColorScheme}
          />
        ) : null}
      </div>

      {/* #4 Click-to-Expand In-Place Telemetry Detail Overlay */}
      {detailOpen ? (
        <div
          className={css.expansionBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={t('hero1DetailTitle')}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeHero1Detail()
          }}
        >
          <div ref={detailPanelRef} className={css.expansionPanel} data-testid="hero1-detail-modal">
            <div className={css.expansionHeader}>
              <div>
                <div className={css.heroEyebrow}>{t('hero1Eyebrow')}</div>
                <h2 className={css.heroTitle}>{t('hero1DetailTitle')}</h2>
                <p className={css.heroSubtitle}>{t('hero1DetailNote')}</p>
              </div>
              <button
                type="button"
                className={css.cornerAcrylicBtn}
                onClick={closeHero1Detail}
              >
                {t('hero1CollapseBtn')}
              </button>
            </div>
            <div className={css.detailMetricsGrid}>
              <div className={css.kpiBox}>
                <span className={css.kpiValue}>{Math.round(tokensPerMin).toLocaleString()}</span>
                <span className={css.kpiLabel}>{t('hero1MetricLabel')}</span>
              </div>
              <div className={css.kpiBox}>
                <span className={css.kpiValue}>{Math.round(latencyMs)} ms</span>
                <span className={css.kpiLabel}>{t('hero1LatencyLabel')}</span>
              </div>
              <div className={css.kpiBox}>
                <span className={css.kpiValue}>{uptimePct.toFixed(2)}%</span>
                <span className={css.kpiLabel}>{t('hero1UptimeLabel')}</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* 05 Spatial Card Expansion — Full Today's Tasks Panel (4 Cards per Row) */}
      {tasksOpen ? (
        <div
          className={css.expansionBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={t('tasksModalTitle')}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeTasksSpatial()
          }}
        >
          <div ref={tasksPanelRef} className={css.expansionPanel} data-testid="tasks-spatial-modal">
            <div className={css.expansionHeader}>
              <div>
                <div className={css.heroEyebrow}>{t('hero2Eyebrow')}</div>
                <h2 className={css.heroTitle}>{t('tasksModalTitle')}</h2>
                <p className={css.heroSubtitle}>{t('tasksModalSubtitle')}</p>
              </div>
              <button
                type="button"
                className={css.cornerAcrylicBtn}
                data-testid="tasks-close-btn"
                onClick={closeTasksSpatial}
              >
                {t('tasksCloseBtn')}
              </button>
            </div>

            <div className={css.tasksGridFourCol} data-testid="tasks-four-col-grid">
              {TODAY_TASKS.map((task, idx) => {
                const statusClass = task.status === 'done'
                  ? css.taskStatusDone
                  : task.status === 'active'
                    ? css.taskStatusActive
                    : css.taskStatusQueued
                const statusLabel = task.status === 'done'
                  ? t('taskStatusDone')
                  : task.status === 'active'
                    ? t('taskStatusActive')
                    : t('taskStatusQueued')
                return (
                  <div
                    key={task.id}
                    className={css.taskCard}
                    style={{ animationDelay: `${String(60 + idx * 45)}ms` }}
                    data-awwwards-spotlight-card="true"
                    data-testid={`spatial-task-card-${task.id}`}
                  >
                    <span className={clsx(css.taskStatusBadge, statusClass)}>
                      {statusLabel}
                    </span>
                    <div className={css.taskCardTitle}>{task.title}</div>
                    <div className={css.taskCardMeta}>{task.tag} · {task.eta}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
