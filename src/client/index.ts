/**
 * Browser entry for `dsh-theme-awwwards`.
 *
 * Mounts the single-canvas WebGL 2 5-layer edge-lit shader engine, overrides
 * DSH `--dsw-*` tokens for dark/light parity, installs the frosted spotlight
 * & <=4deg 3D tilt enhancer and liquid-glass sidebar capsule, mounts the
 * bottom floating glass magnification dock, and registers the Awwwards Bento
 * Dashboard + always-visible Shader Studio controls.
 */

import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type { MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-plugin-manager/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import { AWWWARDS_LOCALES, type AwwwardsThemeLocaleKey } from './locales.ts'
import {
  DEFAULT_PALETTE_ID,
  DEFAULT_SHADER_TUNING,
  LIGHT_PALETTES,
  PALETTE_BY_ID,
  SHADER_SLIDER_SPECS,
  createAwwwardsThemeController,
  isShaderCustomized,
} from './shader-config.ts'
import { WebGlLightEngine, stepHoverValue, stepLoopClock } from './webgl-light-engine.ts'
import { AWWWARDS_TOKEN_OVERRIDES, installGlobalSkin } from './theme-skin.ts'
import { installLiquidNavEnhancer } from './liquid-nav-enhancer.ts'
import { FloatingGlassDock, computeDockItemTransform, type FloatingDockInjected } from './FloatingGlassDock.tsx'
import {
  AwwwardsDashboard,
  DASHBOARD_PANEL_ID,
  StudioPanelIcon,
  type AwwwardsDashboardFace,
} from './AwwwardsDashboard.tsx'
import { ThemeSettingsPanel, type ThemeSettingsFace } from './ThemeSettingsPanel.tsx'

export {
  AWWWARDS_LOCALES,
  AWWWARDS_TOKEN_OVERRIDES,
  AwwwardsDashboard,
  DASHBOARD_PANEL_ID,
  DEFAULT_PALETTE_ID,
  DEFAULT_SHADER_TUNING,
  FloatingGlassDock,
  LIGHT_PALETTES,
  PALETTE_BY_ID,
  SHADER_SLIDER_SPECS,
  StudioPanelIcon,
  ThemeSettingsPanel,
  WebGlLightEngine,
  computeDockItemTransform,
  createAwwwardsThemeController,
  isShaderCustomized,
  stepHoverValue,
  stepLoopClock,
}

declare module '@deepseek-ai/dsh-client-ui-slots/client' {
  interface LocaleNamespaceMap {
    /** Awwwards theme plugin UI copy. */
    'theme.awwwards': AwwwardsThemeLocaleKey
  }
}

/** Translation namespace owned by `dsh-theme-awwwards`. */
export const NS = 'theme.awwwards'

/** Top-level Cordis services required by the browser half (compatible with DSH 0.3.0-rc.4+ and 0.4.0+). */
export const inject = ['slots', 'locale', 'theme', 'layout']

/**
 * Activate the Awwwards theme engine, slots, and visual enhancers.
 * @param ctx - browser Cordis plugin context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, AWWWARDS_LOCALES), 'dsh-theme-awwwards: dictionaries')
  const t = ctx.locale.bind(NS)

  const controller = createAwwwardsThemeController()
  const initialState = controller.store.getSnapshot()
  const initialDark = ctx.theme.getTheme().active.colorScheme === 'dark'

  const engine = new WebGlLightEngine(initialState, initialDark)
  engine.mount()

  const skin = installGlobalSkin(engine)
  const liquidNav = installLiquidNavEnhancer()

  const darkTokens: Record<string, string> = {}
  const lightTokens: Record<string, string> = {}
  for (const [token, pair] of Object.entries(AWWWARDS_TOKEN_OVERRIDES)) {
    darkTokens[token] = pair.dark
    lightTokens[token] = pair.light
  }
  const disposeDarkTheme = ctx.theme.register({
    id: 'awwwards-dark',
    colorScheme: 'dark',
    tokens: darkTokens,
  })
  const disposeLightTheme = ctx.theme.register({
    id: 'awwwards-light',
    colorScheme: 'light',
    tokens: lightTokens,
  })

  let disposeTokenOverride: (() => void) | null = null
  const syncTokenLayer = (enabled: boolean): void => {
    if (enabled) {
      if (disposeTokenOverride === null) {
        disposeTokenOverride = ctx.theme.overrideTokens('dsh-theme-awwwards', AWWWARDS_TOKEN_OVERRIDES)
      }
    } else if (disposeTokenOverride !== null) {
      disposeTokenOverride()
      disposeTokenOverride = null
    }
  }

  const syncAll = (): void => {
    const current = controller.store.getSnapshot()
    syncTokenLayer(current.enabled)
    engine.setState(current, controller.getLastPaletteTransitionMs())
    skin.setFlags(current.enabled, current.spotlightTiltEnabled)
    liquidNav.setEnabled(current.enabled && current.liquidNavEnabled)
  }

  syncAll()

  const unsubscribeController = controller.store.subscribe(syncAll)
  const disposeThemeChange = ctx.on('theme/change', (snapshot) => {
    engine.setDarkMode(snapshot.active.colorScheme === 'dark')
    liquidNav.refresh()
  })

  const toggleColorScheme = (): void => {
    const isDarkNow = ctx.theme.getTheme().active.colorScheme === 'dark'
    ctx.theme.setTheme(isDarkNow ? 'awwwards-light' : 'awwwards-dark')
  }

  const cyclePalette = (): void => {
    const currentId = controller.store.getSnapshot().paletteId
    const idx = LIGHT_PALETTES.findIndex(item => item.id === currentId)
    const next = LIGHT_PALETTES[(idx + 1) % LIGHT_PALETTES.length]!
    controller.setPalette(next.id, 'manual')
  }

  const selectPanel = (panelId: string | null): void => {
    ctx.layout.selectPanel(panelId as MainPanelId | null)
    setTimeout(() => { liquidNav.refresh() }, 40)
  }

  const hasPanel = (panelId: string): boolean => {
    return ctx.slots.entriesOfSlot('sidebar.panellist').some(entry => entry.options.id === panelId)
  }

  const dockInject = (): FloatingDockInjected => ({
    hooks: { themeState: controller.store },
    selectPanel,
    toggleSidebar: () => { ctx.layout.toggleSidebar() },
    toggleColorScheme,
    cyclePalette,
    hasPanel,
    dashboardPanelId: DASHBOARD_PANEL_ID,
  })

  const dashboardInject = (): AwwwardsDashboardFace => ({
    hooks: { themeState: controller.store },
    controller,
    engine,
    toggleColorScheme,
  })

  const settingsInject = (): ThemeSettingsFace => ({
    hooks: { themeState: controller.store },
    controller,
    toggleColorScheme,
    openStudio: () => { selectPanel(DASHBOARD_PANEL_ID) },
  })

  const disposers = [
    ctx.slots.inject('shell.overlay', () => ctx.slots.register({
      name: 'shell.overlay',
      id: 'awwwards-floating-dock',
      order: 50,
      locale: NS,
      inject: dockInject,
    }, FloatingGlassDock)),
    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: DASHBOARD_PANEL_ID,
      locale: NS,
      inject: dashboardInject,
    }, AwwwardsDashboard)),
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: DASHBOARD_PANEL_ID,
      order: 5,
      label: () => t('panelTitle'),
      locale: NS,
    }, StudioPanelIcon)),
    ctx.slots.inject('settings.section', () => ctx.slots.register({
      name: 'settings.section',
      id: 'theme-awwwards',
      order: 11,
      label: () => t('panelTitle'),
      locale: NS,
      inject: settingsInject,
    }, ThemeSettingsPanel)),
    ctx.slots.inject('plugins.item', () => ctx.slots.register({
      name: 'plugins.item',
      id: 'theme-awwwards',
      order: 25,
      label: () => t('panelTitle'),
      locale: NS,
      inject: settingsInject,
    }, ThemeSettingsPanel)),
    ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
      name: 'plugins.bundle.config',
      key: 'dsh-theme-awwwards',
      locale: NS,
      inject: settingsInject,
    }, ThemeSettingsPanel)),
  ]

  ctx.effect(() => () => {
    unsubscribeController()
    disposeThemeChange()
    for (const dispose of disposers) dispose()
    if (disposeTokenOverride !== null) {
      disposeTokenOverride()
      disposeTokenOverride = null
    }
    disposeDarkTheme()
    disposeLightTheme()
    liquidNav.dispose()
    skin.dispose()
    engine.dispose()
  }, 'dsh-theme-awwwards: lifecycle')
}
