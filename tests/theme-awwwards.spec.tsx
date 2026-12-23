// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useSyncExternalStore } from 'react'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import {
  DEFAULT_PALETTE_ID,
  DEFAULT_SHADER_TUNING,
  LIGHT_PALETTES,
  PALETTE_BY_ID,
  SHADER_SLIDER_SPECS,
  createAwwwardsThemeController,
  isShaderCustomized,
  type AwwwardsThemeState,
} from '../src/client/shader-config.ts'
import {
  FRAGMENT_SHADER_SOURCE,
  VERTEX_SHADER_SOURCE,
  WebGlLightEngine,
  stepHoverValue,
  stepLoopClock,
} from '../src/client/webgl-light-engine.ts'
import { AWWWARDS_LOCALES, EN_LOCALE, type AwwwardsThemeLocaleKey } from '../src/client/locales.ts'
import { AWWWARDS_TOKEN_OVERRIDES } from '../src/client/theme-skin.ts'
import { FloatingGlassDock, computeDockItemTransform } from '../src/client/FloatingGlassDock.tsx'
import { ShaderStudioControls } from '../src/client/ShaderStudioControls.tsx'
import { AwwwardsDashboard, DASHBOARD_PANEL_ID } from '../src/client/AwwwardsDashboard.tsx'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

function bindStoreHook<S>(store: SnapshotStore<S>) {
  return <T,>(selector: (state: S) => T): T =>
    useSyncExternalStore(
      listener => store.subscribe(listener),
      () => selector(store.getSnapshot()),
      () => selector(store.getSnapshot()),
    )
}

const mockT = (key: AwwwardsThemeLocaleKey): string => EN_LOCALE[key]

describe('shader-config & palettes', () => {
  it('defines all 6 colliding-hue palettes with exact spec hex colors and dot formulas', () => {
    expect(LIGHT_PALETTES).toHaveLength(6)
    expect(DEFAULT_PALETTE_ID).toBe('aurora')
    expect(PALETTE_BY_ID.lagoon).toMatchObject({
      stainHex: '#082f55',
      hueAHex: '#28c8ff',
      hueBHex: '#ff785a',
      brightHex: '#ffdcb4',
      dotPattern: 'lattice',
    })
    expect(PALETTE_BY_ID.aurora).toMatchObject({
      stainHex: '#16236e',
      hueAHex: '#508cff',
      hueBHex: '#ff6eb4',
      brightHex: '#ffbe8c',
      dotPattern: 'rings',
    })
    expect(PALETTE_BY_ID.halo.dotPattern).toBe('arms')
    expect(PALETTE_BY_ID.spark.dotPattern).toBe('lattice')
    expect(PALETTE_BY_ID.frost.dotPattern).toBe('waves')
    expect(PALETTE_BY_ID.citrus.dotPattern).toBe('arms')
  })

  it('matches default slider values and tracks customization & reset cleanly', () => {
    expect(DEFAULT_SHADER_TUNING).toEqual({
      intensity: 75,
      hueWidth: 60,
      dotReach: 150,
      flow: 100,
      textGuard: 55,
    })
    expect(SHADER_SLIDER_SPECS).toHaveLength(5)

    const controller = createAwwwardsThemeController()
    expect(isShaderCustomized(controller.store.getSnapshot())).toBe(false)

    controller.setTuningValue('intensity', 92)
    expect(controller.store.getSnapshot().tuning.intensity).toBe(92)
    expect(controller.store.getSnapshot().previewLit).toBe(true)
    expect(isShaderCustomized(controller.store.getSnapshot())).toBe(true)

    controller.setPalette('frost', 'manual')
    expect(controller.store.getSnapshot().paletteId).toBe('frost')
    expect(controller.getLastPaletteTransitionMs()).toBe(280)

    controller.setPalette('citrus', 'auto')
    expect(controller.getLastPaletteTransitionMs()).toBe(700)

    controller.resetShader()
    expect(controller.store.getSnapshot().paletteId).toBe('aurora')
    expect(controller.store.getSnapshot().tuning).toEqual(DEFAULT_SHADER_TUNING)
    expect(isShaderCustomized(controller.store.getSnapshot())).toBe(false)
  })
})

describe('WebGL 2 light math & shader invariants', () => {
  it('eases hover faster in (160ms) than out (320ms)', () => {
    const afterIn = stepHoverValue(0, 1, 0.16)
    const afterOut = stepHoverValue(1, 0, 0.16)
    expect(afterIn).toBeCloseTo(1 - Math.exp(-1), 4)
    expect(1 - afterOut).toBeCloseTo(1 - Math.exp(-0.5), 4)
    expect(afterIn).toBeGreaterThan(1 - afterOut)
  })

  it('advances seamless loop clock scaled by flow and freezes under reduced motion', () => {
    const next = stepLoopClock(0.95, 3.36, 100, false)
    expect(next).toBeCloseTo(0.05, 5)
    const fast = stepLoopClock(0.1, 3.36, 200, false)
    expect(fast).toBeCloseTo(0.3, 5)
    const frozen = stepLoopClock(0.42, 3.36, 200, true)
    expect(frozen).toBe(0.42)
  })

  it('includes smooth K=18 depth, Bayer 8x8 dither, and 4 dot formulas in GLSL ES 3.00 shader', () => {
    expect(VERTEX_SHADER_SOURCE).toContain('#version 300 es')
    expect(FRAGMENT_SHADER_SOURCE).toContain('#version 300 es')
    expect(FRAGMENT_SHADER_SOURCE).toContain('smoothDepth')
    expect(FRAGMENT_SHADER_SOURCE).toContain('const float K = 18.0;')
    expect(FRAGMENT_SHADER_SOURCE).toContain('bayer8')
    expect(FRAGMENT_SHADER_SOURCE).toContain('dotFormula')
    expect(FRAGMENT_SHADER_SOURCE).toContain('uTextGuard')
  })

  it('falls back gracefully when WebGL 2 is unavailable in jsdom', () => {
    const controller = createAwwwardsThemeController()
    const engine = new WebGlLightEngine(controller.store.getSnapshot(), true)
    expect(engine.mount()).toBe(false)
    expect(document.body.getAttribute('data-awwwards-webgl')).toBe('fallback')
    engine.dispose()
  })
})

describe('locales & dual-mode token overrides', () => {
  it('keeps identical key sets across all 8 languages', () => {
    const expectedKeys = Object.keys(EN_LOCALE).sort()
    for (const [lang, dict] of Object.entries(AWWWARDS_LOCALES)) {
      expect(Object.keys(dict).sort(), `locale ${lang} key parity`).toEqual(expectedKeys)
    }
  })

  it('provides both light and dark values for every overridden --dsw-* token', () => {
    for (const [token, pair] of Object.entries(AWWWARDS_TOKEN_OVERRIDES)) {
      expect(typeof pair.light, `${token}.light`).toBe('string')
      expect(typeof pair.dark, `${token}.dark`).toBe('string')
      expect(pair.light.length).toBeGreaterThan(0)
      expect(pair.dark.length).toBeGreaterThan(0)
    }
  })
})

describe('FloatingGlassDock magnification math & rendering', () => {
  it('peaks at pointer center, pushes neighbors symmetrically, and stays identity on reduced motion', () => {
    const center = computeDockItemTransform(200, 200, false)
    const left = computeDockItemTransform(200, 140, false)
    const right = computeDockItemTransform(200, 260, false)
    expect(center.scale).toBeCloseTo(1.48, 3)
    expect(center.shiftX).toBeCloseTo(0, 5)
    expect(left.scale).toBeCloseTo(right.scale, 5)
    expect(left.shiftX).toBeLessThan(0)
    expect(right.shiftX).toBeGreaterThan(0)
    expect(Math.abs(left.shiftX + right.shiftX)).toBeLessThan(1e-6)

    expect(computeDockItemTransform(200, 200, true)).toEqual({ scale: 1, shiftX: 0, liftY: 0 })
  })

  it('renders dock buttons and dispatches panel navigation and palette cycle', () => {
    const controller = createAwwwardsThemeController()
    const selectPanel = vi.fn()
    const cyclePalette = vi.fn()
    const toggleColorScheme = vi.fn()
    const toggleSidebar = vi.fn()

    render(
      <FloatingGlassDock
        t={mockT}
        useThemeState={bindStoreHook(controller.store)}
        usePanelInfo={selector => selector({ activePanelId: null, sidebarOpen: true } as never)}
        selectPanel={selectPanel}
        toggleSidebar={toggleSidebar}
        toggleColorScheme={toggleColorScheme}
        cyclePalette={cyclePalette}
        hasPanel={() => true}
        dashboardPanelId={DASHBOARD_PANEL_ID}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: EN_LOCALE.dockStudio }))
    expect(selectPanel).toHaveBeenCalledWith(DASHBOARD_PANEL_ID)

    fireEvent.click(screen.getByRole('button', { name: EN_LOCALE.dockCyclePalette }))
    expect(cyclePalette).toHaveBeenCalledTimes(1)
  })
})

describe('ShaderStudioControls & AwwwardsDashboard interactions', () => {
  it('hides Reset by default, shows Reset after slider change, and restores defaults', () => {
    const controller = createAwwwardsThemeController()
    const Wrapper = () => {
      const state = bindStoreHook(controller.store)(s => s)
      return (
        <ShaderStudioControls
          t={mockT}
          state={state}
          controller={controller}
          isDark
          onToggleColorScheme={() => {}}
        />
      )
    }

    render(<Wrapper />)
    expect(screen.queryByTestId('shader-reset-btn')).toBeNull()

    const intensitySlider = screen.getByLabelText(EN_LOCALE.sliderIntensity)
    fireEvent.change(intensitySlider, { target: { value: '90' } })
    expect(screen.getByTestId('slider-value-intensity').textContent).toBe('90%')
    expect(screen.getByTestId('shader-reset-btn')).toBeTruthy()

    fireEvent.click(screen.getByTestId('shader-reset-btn'))
    expect(screen.getByTestId('slider-value-intensity').textContent).toBe('75%')
    expect(screen.queryByTestId('shader-reset-btn')).toBeNull()
  })

  it('supports 3D flip, 4-column Today Tasks spatial expansion, Hero 1 expand, and One-Click Aggregation', () => {
    const controller = createAwwwardsThemeController()
    const engine = new WebGlLightEngine(controller.store.getSnapshot(), true)
    const useThemeState = bindStoreHook<AwwwardsThemeState>(controller.store)

    render(
      <AwwwardsDashboard
        t={mockT}
        useThemeState={useThemeState}
        useTheme={selector => selector({ active: { colorScheme: 'dark' } } as never)}
        controller={controller}
        engine={engine}
        toggleColorScheme={() => {}}
      />,
    )

    // 2 Hero cards rendered
    expect(screen.getByTestId('hero-card-1')).toBeTruthy()
    expect(screen.getByTestId('hero-card-2')).toBeTruthy()

    // 03 3D Flip on click
    const bentoCard = screen.getByTestId('bento-card-throughput')
    expect(bentoCard.getAttribute('data-flipped')).toBe('false')
    fireEvent.pointerDown(bentoCard, { button: 0, clientX: 100, clientY: 100, pointerId: 1 })
    fireEvent.pointerUp(bentoCard, { button: 0, clientX: 100, clientY: 100, pointerId: 1 })
    expect(bentoCard.getAttribute('data-flipped')).toBe('true')

    // 06 One-Click Aggregation toggle
    const aggBtn = screen.getByTestId('aggregate-toggle-btn')
    fireEvent.click(aggBtn)
    expect(aggBtn.textContent).toBe(EN_LOCALE.scatterAction)
    fireEvent.click(aggBtn)
    expect(aggBtn.textContent).toBe(EN_LOCALE.aggregateAction)

    // #4 Click-to-Expand Hero 1
    fireEvent.click(screen.getByTestId('hero1-expand-btn'))
    expect(screen.getByTestId('hero1-detail-modal')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: EN_LOCALE.hero1CollapseBtn }))
    expect(screen.queryByTestId('hero1-detail-modal')).toBeNull()

    // 05 Spatial Card Expansion -> Today's Tasks 4-col board with 8 task cards
    fireEvent.click(screen.getByTestId('hero2-expand-tasks-btn'))
    expect(screen.getByTestId('tasks-spatial-modal')).toBeTruthy()
    const tasksGrid = screen.getByTestId('tasks-four-col-grid')
    expect(tasksGrid.querySelectorAll('[data-testid^="spatial-task-card-"]')).toHaveLength(8)
    fireEvent.click(screen.getByTestId('tasks-close-btn'))
    expect(screen.queryByTestId('tasks-spatial-modal')).toBeNull()

    engine.dispose()
  })
})
