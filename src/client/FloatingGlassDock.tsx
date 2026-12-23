/**
 * Bottom-centered floating glass magnification dock (icon-only).
 * Sweeping the pointer across the dock enlarges the hovered icon with a smooth
 * Gaussian falloff while neighboring icons fluidly shift left/right.
 */

import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import clsx from 'clsx'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { AwwwardsThemeLocaleKey } from './locales.ts'
import type { AwwwardsThemeState, PaletteId } from './shader-config.ts'
import { LIGHT_PALETTES } from './shader-config.ts'
import css from './FloatingGlassDock.module.css'

/** Injected face passed via `ctx.slots.register` to {@link FloatingGlassDock}. */
export interface FloatingDockInjected {
  readonly hooks: {
    readonly themeState: SnapshotStore<AwwwardsThemeState>
  }
  readonly selectPanel: (panelId: string | null) => void
  readonly toggleSidebar: () => void
  readonly toggleColorScheme: () => void
  readonly cyclePalette: () => void
  readonly hasPanel: (panelId: string) => boolean
  readonly dashboardPanelId: string
}

/** Props for {@link FloatingGlassDock} mounted into `shell.overlay`. */
export type FloatingGlassDockProps =
  PropsRuntime<'shell.overlay'>
  & PropsLocale<'theme.awwwards'>
  & InjectFace<FloatingDockInjected>

interface DockAction {
  readonly id: string
  readonly labelKey: AwwwardsThemeLocaleKey
  readonly active?: boolean
  readonly dividerBefore?: boolean
  readonly icon: ReactNode
  readonly onClick: () => void
}

const SIGMA_PX = 82
const MAX_SCALE_BOOST = 0.48
const MAX_LIFT_PX = 10
const MAX_SPREAD_PX = 12

/**
 * Compute Gaussian magnification and neighbor displacement for one dock icon.
 * Exported for deterministic unit tests.
 */
export function computeDockItemTransform(
  mouseX: number | null,
  itemCenterX: number,
  reducedMotion: boolean,
): { readonly scale: number; readonly shiftX: number; readonly liftY: number } {
  if (mouseX === null || reducedMotion) {
    return { scale: 1, shiftX: 0, liftY: 0 }
  }
  const dx = itemCenterX - mouseX
  const weight = Math.exp(-(dx * dx) / (2 * SIGMA_PX * SIGMA_PX))
  const scale = 1 + MAX_SCALE_BOOST * weight
  const liftY = -MAX_LIFT_PX * weight
  // Push neighbors gently outward proportional to directional Gaussian derivative.
  const neighborPush = Math.sin(Math.max(-1, Math.min(1, dx / (SIGMA_PX * 1.4))) * Math.PI * 0.5)
  const shiftX = neighborPush * MAX_SPREAD_PX * Math.exp(-(dx * dx) / (2 * (SIGMA_PX * 1.6) * (SIGMA_PX * 1.6)))
  return { scale, shiftX, liftY }
}

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.4A8.5 8.5 0 1 1 21 12Z" />
    </svg>
  )
}

function StudioIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="9" rx="2.5" />
      <rect x="14" y="3" width="7" height="5" rx="2" />
      <rect x="14" y="12" width="7" height="9" rx="2.5" />
      <rect x="3" y="16" width="7" height="5" rx="2" />
    </svg>
  )
}

function PluginsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      <circle cx="12" cy="12" r="3.2" />
    </svg>
  )
}

function StatsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19h16M7 16v-5M12 16V7M17 16v-8" />
    </svg>
  )
}

function PaletteIcon({ paletteId }: { readonly paletteId: PaletteId }) {
  const palette = LIGHT_PALETTES.find(item => item.id === paletteId) ?? LIGHT_PALETTES[1]!
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="9.2" cy="10.2" r="2.3" fill={palette.hueAHex} />
      <circle cx="14.8" cy="10.5" r="2.3" fill={palette.hueBHex} />
      <circle cx="12" cy="14.8" r="2.0" fill={palette.brightHex} />
    </svg>
  )
}

function ThemeModeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function SidebarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16" />
    </svg>
  )
}

/**
 * Floating bottom glass dock with smooth magnification and neighbor motion.
 */
export function FloatingGlassDock(props: FloatingGlassDockProps) {
  const {
    t,
    useThemeState,
    usePanelInfo,
    selectPanel,
    toggleSidebar,
    toggleColorScheme,
    cyclePalette,
    hasPanel,
    dashboardPanelId,
  } = props

  const enabled = useThemeState(s => s.enabled)
  const dockVisible = useThemeState(s => s.dockVisible)
  const paletteId = useThemeState(s => s.paletteId)
  const activePanelId = usePanelInfo(info => info.activePanelId)

  const [mouseX, setMouseX] = useState<number | null>(null)
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    setMouseX(event.clientX)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setMouseX(null)
  }, [])

  if (!enabled || !dockVisible) return null

  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

  const actions: DockAction[] = [
    {
      id: 'conversation',
      labelKey: 'dockConversation',
      active: activePanelId === null,
      icon: <ChatIcon />,
      onClick: () => { selectPanel(null) },
    },
    {
      id: dashboardPanelId,
      labelKey: 'dockStudio',
      active: String(activePanelId) === dashboardPanelId,
      icon: <StudioIcon />,
      onClick: () => { selectPanel(dashboardPanelId) },
    },
  ]

  if (hasPanel('plugins')) {
    actions.push({
      id: 'plugins',
      labelKey: 'dockPlugins',
      active: String(activePanelId) === 'plugins',
      icon: <PluginsIcon />,
      onClick: () => { selectPanel('plugins') },
    })
  }

  if (hasPanel('llm-failover-stats')) {
    actions.push({
      id: 'llm-failover-stats',
      labelKey: 'dockStats',
      active: String(activePanelId) === 'llm-failover-stats',
      icon: <StatsIcon />,
      onClick: () => { selectPanel('llm-failover-stats') },
    })
  }

  actions.push(
    {
      id: 'palette',
      labelKey: 'dockCyclePalette',
      dividerBefore: true,
      icon: <PaletteIcon paletteId={paletteId} />,
      onClick: cyclePalette,
    },
    {
      id: 'color-scheme',
      labelKey: 'dockToggleMode',
      icon: <ThemeModeIcon />,
      onClick: toggleColorScheme,
    },
    {
      id: 'sidebar',
      labelKey: 'dockToggleSidebar',
      icon: <SidebarIcon />,
      onClick: toggleSidebar,
    },
  )

  return (
    <div className={css.dockShell} data-awwwards-dock="true">
      <div
        className={css.dockBar}
        role="toolbar"
        aria-label={t('dockAriaLabel')}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {actions.map((action) => {
          const el = itemRefs.current[action.id] ?? null
          let transform = 'translate3d(0px, 0px, 0) scale(1)'
          if (el !== null && mouseX !== null) {
            const rect = el.getBoundingClientRect()
            const center = rect.left + rect.width * 0.5
            const { scale, shiftX, liftY } = computeDockItemTransform(mouseX, center, reduced)
            transform = `translate3d(${shiftX.toFixed(2)}px, ${liftY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`
          }
          return (
            <div key={action.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              {action.dividerBefore ? <span className={css.dockDivider} aria-hidden="true" /> : null}
              <div
                ref={(node) => { itemRefs.current[action.id] = node }}
                className={css.dockItemWrap}
                style={{ transform }}
              >
                <span className={css.dockTooltip}>{t(action.labelKey)}</span>
                <button
                  type="button"
                  aria-label={t(action.labelKey)}
                  aria-pressed={action.active}
                  className={clsx(css.dockButton, action.active && css.dockButtonActive)}
                  onClick={action.onClick}
                >
                  {action.icon}
                </button>
                {action.active ? <span className={css.dockActiveDot} aria-hidden="true" /> : null}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
