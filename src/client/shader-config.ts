/**
 * Named palette constants, default shader tuning parameters, and persisted
 * theme preferences for `dsh-theme-awwwards`.
 */

import { createSnapshotStore, type SnapshotStore } from '@deepseek-ai/dsh-client-store'

/** Available exterior dot formula identifiers. */
export type DotPatternId = 'rings' | 'lattice' | 'waves' | 'arms'

/** Available built-in colliding-hue palette identifiers. */
export type PaletteId = 'aurora' | 'lagoon' | 'halo' | 'spark' | 'frost' | 'citrus'

/** RGB color normalized to `[0, 1]` for GPU uniforms. */
export type RgbTuple = readonly [number, number, number]

/** Definition of one 4-color lighting palette and its exterior dot formula. */
export interface LightPalette {
  readonly id: PaletteId
  readonly label: string
  readonly stainHex: string
  readonly hueAHex: string
  readonly hueBHex: string
  readonly brightHex: string
  readonly stain: RgbTuple
  readonly hueA: RgbTuple
  readonly hueB: RgbTuple
  readonly bright: RgbTuple
  readonly dotPattern: DotPatternId
  readonly dotPatternIndex: number
  readonly bestOn: 'dark' | 'light'
}

/** Tunable shader parameters exposed in the settings & studio control bar. */
export interface ShaderTuning {
  /** Light and dot strength in percent (`0`–`100`). */
  readonly intensity: number
  /** Characteristic inward reach of the hue layer in CSS pixels (`20`–`120`). */
  readonly hueWidth: number
  /** Exterior dot field reach from the card edge in CSS pixels (`40`–`260`). */
  readonly dotReach: number
  /** Clock rate multiplier in percent (`0`–`200`); scales velocity without jumping phase. */
  readonly flow: number
  /** Light attenuation over content/text guard boxes in percent (`0`–`100`). */
  readonly textGuard: number
}

/** Complete client-persisted state of the Awwwards theme plugin. */
export interface AwwwardsThemeState {
  readonly enabled: boolean
  readonly dockVisible: boolean
  readonly liquidNavEnabled: boolean
  readonly spotlightTiltEnabled: boolean
  readonly paletteId: PaletteId
  readonly tuning: ShaderTuning
  /** Keeps Hero cards lit while the user adjusts sliders or inspects palettes. */
  readonly previewLit: boolean
}

/** Numeric indices matching the GLSL fragment shader dot-formula switch. */
export const DOT_PATTERN_INDEX: Readonly<Record<DotPatternId, number>> = Object.freeze({
  rings: 0,
  lattice: 1,
  waves: 2,
  arms: 3,
})

/** Default palette selected for DeepSeek Harness (closest to DeepSeek brand blue). */
export const DEFAULT_PALETTE_ID: PaletteId = 'aurora'

/** Named default shader tuning constants from the working specification. */
export const DEFAULT_SHADER_TUNING: ShaderTuning = Object.freeze({
  intensity: 75,
  hueWidth: 60,
  dotReach: 150,
  flow: 100,
  textGuard: 55,
})

/** Slider range metadata for every tunable parameter. */
export interface SliderSpec {
  readonly key: keyof ShaderTuning
  readonly min: number
  readonly max: number
  readonly step: number
  readonly unit: string
}

/** Ordered list of the 5 tuning sliders. */
export const SHADER_SLIDER_SPECS: readonly SliderSpec[] = Object.freeze([
  { key: 'intensity', min: 0, max: 100, step: 1, unit: '%' },
  { key: 'hueWidth', min: 20, max: 120, step: 1, unit: 'px' },
  { key: 'dotReach', min: 40, max: 260, step: 2, unit: 'px' },
  { key: 'flow', min: 0, max: 200, step: 1, unit: '%' },
  { key: 'textGuard', min: 0, max: 100, step: 1, unit: '%' },
])

/** Fixed clock period in seconds for `loop` (`0` to `1`). */
export const SHADER_LOOP_PERIOD_SECONDS = 33.6

/** Exponential hover ease-in time constant in seconds (`160ms`). */
export const HOVER_TAU_IN_SECONDS = 0.16

/** Exponential hover ease-out time constant in seconds (`320ms`). */
export const HOVER_TAU_OUT_SECONDS = 0.32

/** Palette transition duration in milliseconds when chosen manually (`ease-out`). */
export const PALETTE_BLEND_MANUAL_MS = 280

/** Palette transition duration in milliseconds during automatic transitions (`ease-in-out`). */
export const PALETTE_BLEND_AUTO_MS = 700

/**
 * Convert a 6-digit `#rrggbb` hex string into normalized `[r, g, b]` floats.
 * @param hex - `#rrggbb` color literal.
 * @returns normalized RGB tuple in `[0, 1]`.
 */
export function hexToRgb(hex: string): RgbTuple {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex
  const value = Number.parseInt(clean, 16)
  return Object.freeze([
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ])
}

function definePalette(spec: {
  readonly id: PaletteId
  readonly label: string
  readonly stainHex: string
  readonly hueAHex: string
  readonly hueBHex: string
  readonly brightHex: string
  readonly dotPattern: DotPatternId
  readonly bestOn: 'dark' | 'light'
}): LightPalette {
  return Object.freeze({
    ...spec,
    stain: hexToRgb(spec.stainHex),
    hueA: hexToRgb(spec.hueAHex),
    hueB: hexToRgb(spec.hueBHex),
    bright: hexToRgb(spec.brightHex),
    dotPatternIndex: DOT_PATTERN_INDEX[spec.dotPattern],
  })
}

/** All 6 colliding-hue palettes (first 3 glow best on dark; last 3 keep colour best on light). */
export const LIGHT_PALETTES: readonly LightPalette[] = Object.freeze([
  definePalette({
    id: 'lagoon',
    label: 'Lagoon',
    stainHex: '#082f55',
    hueAHex: '#28c8ff',
    hueBHex: '#ff785a',
    brightHex: '#ffdcb4',
    dotPattern: 'lattice',
    bestOn: 'dark',
  }),
  definePalette({
    id: 'aurora',
    label: 'Aurora',
    stainHex: '#16236e',
    hueAHex: '#508cff',
    hueBHex: '#ff6eb4',
    brightHex: '#ffbe8c',
    dotPattern: 'rings',
    bestOn: 'dark',
  }),
  definePalette({
    id: 'halo',
    label: 'Halo',
    stainHex: '#47160a',
    hueAHex: '#ff963c',
    hueBHex: '#ff4f8f',
    brightHex: '#ffe178',
    dotPattern: 'arms',
    bestOn: 'dark',
  }),
  definePalette({
    id: 'spark',
    label: 'Spark',
    stainHex: '#26106e',
    hueAHex: '#8c64ff',
    hueBHex: '#ffc86e',
    brightHex: '#ffebaa',
    dotPattern: 'lattice',
    bestOn: 'light',
  }),
  definePalette({
    id: 'frost',
    label: 'Frost',
    stainHex: '#063c3a',
    hueAHex: '#50dcaf',
    hueBHex: '#4a8cff',
    brightHex: '#b4f096',
    dotPattern: 'waves',
    bestOn: 'light',
  }),
  definePalette({
    id: 'citrus',
    label: 'Citrus',
    stainHex: '#2b0f5c',
    hueAHex: '#aa5aff',
    hueBHex: '#beff5a',
    brightHex: '#f0ffbe',
    dotPattern: 'arms',
    bestOn: 'light',
  }),
])

/** Map from palette id to its immutable palette descriptor. */
export const PALETTE_BY_ID: Readonly<Record<PaletteId, LightPalette>> = Object.freeze({
  lagoon: LIGHT_PALETTES[0]!,
  aurora: LIGHT_PALETTES[1]!,
  halo: LIGHT_PALETTES[2]!,
  spark: LIGHT_PALETTES[3]!,
  frost: LIGHT_PALETTES[4]!,
  citrus: LIGHT_PALETTES[5]!,
})

/** Check whether any shader parameter or palette differs from defaults. */
export function isShaderCustomized(state: Pick<AwwwardsThemeState, 'paletteId' | 'tuning'>): boolean {
  return state.paletteId !== DEFAULT_PALETTE_ID
    || state.tuning.intensity !== DEFAULT_SHADER_TUNING.intensity
    || state.tuning.hueWidth !== DEFAULT_SHADER_TUNING.hueWidth
    || state.tuning.dotReach !== DEFAULT_SHADER_TUNING.dotReach
    || state.tuning.flow !== DEFAULT_SHADER_TUNING.flow
    || state.tuning.textGuard !== DEFAULT_SHADER_TUNING.textGuard
}

const STORAGE_KEY = 'dsh-theme-awwwards:state:v1'

function clampTuning(raw: Partial<ShaderTuning> | undefined): ShaderTuning {
  const num = (v: unknown, fallback: number, min: number, max: number): number => {
    if (typeof v !== 'number' || !Number.isFinite(v)) return fallback
    return Math.min(max, Math.max(min, Math.round(v)))
  }
  return {
    intensity: num(raw?.intensity, DEFAULT_SHADER_TUNING.intensity, 0, 100),
    hueWidth: num(raw?.hueWidth, DEFAULT_SHADER_TUNING.hueWidth, 20, 120),
    dotReach: num(raw?.dotReach, DEFAULT_SHADER_TUNING.dotReach, 40, 260),
    flow: num(raw?.flow, DEFAULT_SHADER_TUNING.flow, 0, 200),
    textGuard: num(raw?.textGuard, DEFAULT_SHADER_TUNING.textGuard, 0, 100),
  }
}

function isPaletteId(value: unknown): value is PaletteId {
  return typeof value === 'string' && Object.hasOwn(PALETTE_BY_ID, value)
}

function loadInitialState(): AwwwardsThemeState {
  const fallback: AwwwardsThemeState = {
    enabled: true,
    dockVisible: true,
    liquidNavEnabled: true,
    spotlightTiltEnabled: true,
    paletteId: DEFAULT_PALETTE_ID,
    tuning: { ...DEFAULT_SHADER_TUNING },
    previewLit: false,
  }
  if (typeof localStorage === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return fallback
    const parsed = JSON.parse(raw) as Partial<AwwwardsThemeState>
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : true,
      dockVisible: typeof parsed.dockVisible === 'boolean' ? parsed.dockVisible : true,
      liquidNavEnabled: typeof parsed.liquidNavEnabled === 'boolean' ? parsed.liquidNavEnabled : true,
      spotlightTiltEnabled: typeof parsed.spotlightTiltEnabled === 'boolean' ? parsed.spotlightTiltEnabled : true,
      paletteId: isPaletteId(parsed.paletteId) ? parsed.paletteId : DEFAULT_PALETTE_ID,
      tuning: clampTuning(parsed.tuning),
      previewLit: false,
    }
  } catch {
    return fallback
  }
}

function persistState(state: AwwwardsThemeState): void {
  if (typeof localStorage === 'undefined') return
  try {
    const { previewLit: _ignored, ...durable } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify(durable))
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

/** Reactive store and mutation helpers for `dsh-theme-awwwards`. */
export interface AwwwardsThemeController {
  readonly store: SnapshotStore<AwwwardsThemeState>
  setEnabled(enabled: boolean): void
  setDockVisible(visible: boolean): void
  setLiquidNavEnabled(enabled: boolean): void
  setSpotlightTiltEnabled(enabled: boolean): void
  setPalette(paletteId: PaletteId, source?: 'manual' | 'auto'): void
  setTuningValue<K extends keyof ShaderTuning>(key: K, value: number): void
  setPreviewLit(lit: boolean): void
  resetShader(): void
  getLastPaletteTransitionMs(): number
}

/**
 * Create the shared theme & shader tuning controller.
 * @returns reactive store and action callbacks.
 */
export function createAwwwardsThemeController(): AwwwardsThemeController {
  const store = createSnapshotStore<AwwwardsThemeState>(loadInitialState())
  let lastPaletteTransitionMs = PALETTE_BLEND_MANUAL_MS

  const update = (mutator: (prev: AwwwardsThemeState) => AwwwardsThemeState, save = true): void => {
    const next = mutator(store.getSnapshot())
    store.set(next)
    if (save) persistState(next)
  }

  return {
    store,
    setEnabled(enabled: boolean) {
      update(prev => ({ ...prev, enabled }))
    },
    setDockVisible(dockVisible: boolean) {
      update(prev => ({ ...prev, dockVisible }))
    },
    setLiquidNavEnabled(liquidNavEnabled: boolean) {
      update(prev => ({ ...prev, liquidNavEnabled }))
    },
    setSpotlightTiltEnabled(spotlightTiltEnabled: boolean) {
      update(prev => ({ ...prev, spotlightTiltEnabled }))
    },
    setPalette(paletteId: PaletteId, source: 'manual' | 'auto' = 'manual') {
      lastPaletteTransitionMs = source === 'auto' ? PALETTE_BLEND_AUTO_MS : PALETTE_BLEND_MANUAL_MS
      update(prev => ({
        ...prev,
        paletteId,
        previewLit: source === 'manual' ? true : prev.previewLit,
      }))
    },
    setTuningValue(key, value) {
      const spec = SHADER_SLIDER_SPECS.find(item => item.key === key)
      const clamped = spec === undefined ? value : Math.min(spec.max, Math.max(spec.min, value))
      update(prev => ({
        ...prev,
        previewLit: true,
        tuning: {
          ...prev.tuning,
          [key]: clamped,
        },
      }))
    },
    setPreviewLit(previewLit: boolean) {
      update(prev => (prev.previewLit === previewLit ? prev : { ...prev, previewLit }), false)
    },
    resetShader() {
      lastPaletteTransitionMs = PALETTE_BLEND_MANUAL_MS
      update(prev => ({
        ...prev,
        paletteId: DEFAULT_PALETTE_ID,
        tuning: { ...DEFAULT_SHADER_TUNING },
      }))
    },
    getLastPaletteTransitionMs() {
      return lastPaletteTransitionMs
    },
  }
}
