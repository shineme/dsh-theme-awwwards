/**
 * Settings section & Plugin Manager configuration panel for `dsh-theme-awwwards`.
 */

import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import type {} from '@deepseek-ai/dsh-client-ui-plugin-manager/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import type { AwwwardsThemeController, AwwwardsThemeState } from './shader-config.ts'
import { ShaderStudioControls } from './ShaderStudioControls.tsx'

/** Injected face shared by Settings & Plugin Manager slots. */
export interface ThemeSettingsFace {
  readonly hooks: {
    readonly themeState: SnapshotStore<AwwwardsThemeState>
  }
  readonly controller: AwwwardsThemeController
  readonly toggleColorScheme: () => void
  readonly openStudio: () => void
}

export type ThemeSettingsSectionProps =
  PropsRuntime<'settings.section'>
  & PropsLocale<'theme.awwwards'>
  & InjectFace<ThemeSettingsFace>

export type ThemePluginItemProps =
  PropsRuntime<'plugins.item'>
  & PropsLocale<'theme.awwwards'>
  & InjectFace<ThemeSettingsFace>

export type ThemeBundleConfigProps =
  PropsRuntime<'plugins.bundle.config'>
  & PropsLocale<'theme.awwwards'>
  & InjectFace<ThemeSettingsFace>

/** Shared panel body rendered inside Settings & Plugin Manager. */
export function ThemeSettingsPanel(props: ThemeSettingsSectionProps | ThemePluginItemProps | ThemeBundleConfigProps) {
  const { t, useThemeState, useTheme, controller, toggleColorScheme, openStudio } = props
  const state = useThemeState(s => s)
  const isDark = useTheme(s => s.active.colorScheme === 'dark')

  return (
    <div style={{ padding: '8px 0' }}>
      <ShaderStudioControls
        t={t}
        state={state}
        controller={controller}
        isDark={isDark}
        onToggleColorScheme={toggleColorScheme}
        onOpenStudio={openStudio}
        showFeatureToggles
      />
    </div>
  )
}
