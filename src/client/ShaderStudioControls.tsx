/**
 * Always-visible Shader Tuning & Theme Controls panel.
 *
 * Exposes one row per numeric shader parameter (name, slider, value with unit),
 * all 6 colliding-hue palettes with dot-formula badges, a Reset button shown
 * only once customized, and global theme feature toggles. Moving any slider or
 * selecting a palette keeps the Hero cards lit so changes are visible live.
 */

import clsx from 'clsx'
import type { AwwwardsThemeLocaleKey } from './locales.ts'
import {
  LIGHT_PALETTES,
  SHADER_SLIDER_SPECS,
  isShaderCustomized,
  type AwwwardsThemeController,
  type AwwwardsThemeState,
  type DotPatternId,
  type ShaderTuning,
} from './shader-config.ts'
import css from './AwwwardsDashboard.module.css'

export interface ShaderStudioControlsProps {
  readonly t: (key: AwwwardsThemeLocaleKey) => string
  readonly state: AwwwardsThemeState
  readonly controller: AwwwardsThemeController
  readonly isDark: boolean
  readonly onToggleColorScheme: () => void
  readonly onOpenStudio?: () => void
  readonly showFeatureToggles?: boolean
}

const SLIDER_LABEL_KEY: Readonly<Record<keyof ShaderTuning, AwwwardsThemeLocaleKey>> = {
  intensity: 'sliderIntensity',
  hueWidth: 'sliderHueWidth',
  dotReach: 'sliderDotReach',
  flow: 'sliderFlow',
  textGuard: 'sliderTextGuard',
}

const PATTERN_LABEL_KEY: Readonly<Record<DotPatternId, AwwwardsThemeLocaleKey>> = {
  rings: 'patternRings',
  lattice: 'patternLattice',
  waves: 'patternWaves',
  arms: 'patternArms',
}

/**
 * Real-time WebGL 2 shader parameter sliders, 6 palette swatches, and theme toggles.
 */
export function ShaderStudioControls(props: ShaderStudioControlsProps) {
  const {
    t,
    state,
    controller,
    isDark,
    onToggleColorScheme,
    onOpenStudio,
    showFeatureToggles = true,
  } = props

  const customized = isShaderCustomized(state)

  return (
    <section
      className={css.studioPanel}
      data-awwwards-no-auto="true"
      aria-label={t('settingsTitle')}
    >
      <div className={css.studioHeader}>
        <div className={css.studioTitleGroup}>
          <h3 className={css.studioTitle}>{t('settingsTitle')}</h3>
          {customized ? (
            <button
              type="button"
              className={css.resetBtn}
              data-testid="shader-reset-btn"
              onClick={() => { controller.resetShader() }}
            >
              {t('resetBtn')}
            </button>
          ) : null}
        </div>
        <div className={css.togglesRow}>
          <button
            type="button"
            className={clsx(css.toggleChip, state.previewLit && css.toggleChipOn)}
            onClick={() => { controller.setPreviewLit(!state.previewLit) }}
            aria-pressed={state.previewLit}
          >
            <span className={css.toggleDot} aria-hidden="true" />
            {state.previewLit ? t('keepLitActive') : t('keepLit')}
          </button>
          <button
            type="button"
            className={css.toggleChip}
            onClick={onToggleColorScheme}
          >
            {t('toggleColorScheme')}: {isDark ? t('modeDark') : t('modeLight')}
          </button>
          {onOpenStudio ? (
            <button
              type="button"
              className={clsx(css.actionBtn, css.actionBtnPrimary)}
              onClick={onOpenStudio}
            >
              {t('openStudioBtn')}
            </button>
          ) : null}
        </div>
      </div>

      {showFeatureToggles ? (
        <div className={css.togglesRow}>
          <button
            type="button"
            className={clsx(css.toggleChip, state.enabled && css.toggleChipOn)}
            aria-pressed={state.enabled}
            onClick={() => { controller.setEnabled(!state.enabled) }}
          >
            <span className={css.toggleDot} aria-hidden="true" />
            {t('toggleThemeEnabled')}
          </button>
          <button
            type="button"
            className={clsx(css.toggleChip, state.dockVisible && css.toggleChipOn)}
            aria-pressed={state.dockVisible}
            onClick={() => { controller.setDockVisible(!state.dockVisible) }}
          >
            <span className={css.toggleDot} aria-hidden="true" />
            {t('toggleDockVisible')}
          </button>
          <button
            type="button"
            className={clsx(css.toggleChip, state.liquidNavEnabled && css.toggleChipOn)}
            aria-pressed={state.liquidNavEnabled}
            onClick={() => { controller.setLiquidNavEnabled(!state.liquidNavEnabled) }}
          >
            <span className={css.toggleDot} aria-hidden="true" />
            {t('toggleLiquidNav')}
          </button>
          <button
            type="button"
            className={clsx(css.toggleChip, state.spotlightTiltEnabled && css.toggleChipOn)}
            aria-pressed={state.spotlightTiltEnabled}
            onClick={() => { controller.setSpotlightTiltEnabled(!state.spotlightTiltEnabled) }}
          >
            <span className={css.toggleDot} aria-hidden="true" />
            {t('toggleSpotlightTilt')}
          </button>
        </div>
      ) : null}

      <div className={css.studioBodyGrid}>
        <div>
          <div className={css.sectionLabel}>{t('paletteSectionTitle')}</div>
          <div className={css.paletteGrid} role="radiogroup" aria-label={t('paletteSectionTitle')}>
            {LIGHT_PALETTES.map((palette) => {
              const active = state.paletteId === palette.id
              return (
                <button
                  key={palette.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  data-palette-id={palette.id}
                  className={clsx(css.paletteCard, active && css.paletteCardActive)}
                  onClick={() => { controller.setPalette(palette.id, 'manual') }}
                >
                  <div className={css.paletteSwatches} aria-hidden="true">
                    <span className={css.swatchDot} style={{ background: palette.stainHex }} />
                    <span className={css.swatchDot} style={{ background: palette.hueAHex }} />
                    <span className={css.swatchDot} style={{ background: palette.hueBHex }} />
                    <span className={css.swatchDot} style={{ background: palette.brightHex }} />
                  </div>
                  <div className={css.paletteNameRow}>
                    <span className={css.paletteName}>{palette.label}</span>
                    <span className={css.paletteMeta}>{t(PATTERN_LABEL_KEY[palette.dotPattern])}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <div className={css.sectionLabel}>{t('slidersSectionTitle')}</div>
          <div className={css.slidersList}>
            {SHADER_SLIDER_SPECS.map((spec) => {
              const value = state.tuning[spec.key]
              const label = t(SLIDER_LABEL_KEY[spec.key])
              const inputId = `aww-slider-${spec.key}`
              return (
                <label key={spec.key} className={css.sliderRow} htmlFor={inputId}>
                  <span className={css.sliderName}>{label}</span>
                  <input
                    id={inputId}
                    type="range"
                    className={css.sliderInput}
                    min={spec.min}
                    max={spec.max}
                    step={spec.step}
                    value={value}
                    aria-label={label}
                    onPointerDown={() => { controller.setPreviewLit(true) }}
                    onChange={(event) => {
                      controller.setTuningValue(spec.key, Number(event.target.value))
                    }}
                  />
                  <span className={css.sliderValue} data-testid={`slider-value-${spec.key}`}>
                    {value}{spec.unit}
                  </span>
                </label>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
