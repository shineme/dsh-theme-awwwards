/**
 * Theme token overrides (`ctx.theme.overrideTokens`), global frosted/acrylic
 * surface skin, pointer spotlight + <=4deg 3D tilt enhancer for non-hero cards,
 * and automatic 1-2 Hero card discovery on native DSH pages.
 */

import type { WebGlLightEngine } from './webgl-light-engine.ts'

/** Dual-mode `--dsw-*` token overrides matching the Awwwards dark & light palettes. */
export const AWWWARDS_TOKEN_OVERRIDES: Readonly<Record<string, { readonly light: string; readonly dark: string }>> = Object.freeze({
  '--dsw-alias-bg-base': { light: '#ececf0', dark: '#08080d' },
  '--dsw-alias-bg-layer-1': { light: '#ffffff', dark: '#191823' },
  '--dsw-alias-bg-layer-2': { light: '#f8f8fb', dark: '#13121c' },
  '--dsw-alias-bg-module-platform': { light: 'rgba(20, 20, 40, 0.045)', dark: 'rgba(34, 33, 47, 0.72)' },
  '--dsw-alias-settings-card-fill': { light: 'rgba(255, 255, 255, 0.76)', dark: 'rgba(25, 24, 35, 0.78)' },
  '--dsw-alias-settings-card-stroke': { light: 'rgba(20, 20, 40, 0.06)', dark: 'rgba(255, 255, 255, 0.085)' },
  '--dsw-alias-border-l1': { light: 'rgba(20, 20, 40, 0.05)', dark: 'rgba(255, 255, 255, 0.06)' },
  '--dsw-alias-border-l2': { light: 'rgba(20, 20, 40, 0.075)', dark: 'rgba(255, 255, 255, 0.085)' },
  '--dsw-alias-border-l3': { light: 'rgba(20, 20, 40, 0.10)', dark: 'rgba(255, 255, 255, 0.11)' },
  '--dsw-alias-border-l4': { light: 'rgba(20, 20, 40, 0.12)', dark: 'rgba(255, 255, 255, 0.13)' },
  '--dsw-alias-state-business-primary': { light: '#4176e6', dark: '#508cff' },
  '--dsw-specific-sidebar-fill': { light: 'rgba(244, 245, 250, 0.84)', dark: 'rgba(13, 13, 21, 0.84)' },
})

const STYLE_ELEMENT_ID = 'dsh-theme-awwwards-global-skin'

const GLOBAL_SKIN_CSS = `
body[data-awwwards-theme="on"] {
  --aww-page-bg: #ececf0;
  --aww-card-bg: linear-gradient(180deg, #ffffff 0%, #f8f8fb 100%);
  --aww-sheet-bg: rgba(255, 255, 255, 0.70);
  --aww-field-bg: rgba(20, 20, 40, 0.045);
  --aww-hairline: rgba(20, 20, 40, 0.08);
  --aww-spotlight-rgb: 80, 140, 255;
  --aww-glass-bg: rgba(255, 255, 255, 0.62);
  --aww-glass-border: rgba(255, 255, 255, 0.72);
  --aww-glass-shadow: 0 10px 32px rgba(15, 20, 40, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  background: var(--aww-page-bg) !important;
}

body[data-awwwards-theme="on"][data-ds-dark-theme] {
  --aww-page-bg: #08080d;
  --aww-card-bg: linear-gradient(180deg, #191823 0%, #13121c 100%);
  --aww-sheet-bg: rgba(34, 33, 47, 0.72);
  --aww-field-bg: rgba(255, 255, 255, 0.06);
  --aww-hairline: rgba(255, 255, 255, 0.085);
  --aww-spotlight-rgb: 120, 172, 255;
  --aww-glass-bg: rgba(24, 24, 38, 0.62);
  --aww-glass-border: rgba(255, 255, 255, 0.14);
  --aww-glass-shadow: 0 14px 40px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

/* Keep #root above the single WebGL 2 canvas (z-index: 0) while letting page canvas + WebGL 2 dots show through main. */
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] #root {
  position: relative;
  z-index: 1;
  background: transparent !important;
}

body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] #root > div,
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] #root > div > div,
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] [class*="frame"],
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] [class*="centerCol"],
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] [class*="mainPanel"],
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] main,
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] [data-slot="main"] {
  background: transparent !important;
}

/* Frosted sidebar column keeps crisp separation above the canvas. */
body[data-awwwards-theme="on"] aside,
body[data-awwwards-theme="on"] [class*="sidebarCol"],
body[data-awwwards-theme="on"] [data-slot="sidebar"] {
  background: var(--dsw-specific-sidebar-fill) !important;
  backdrop-filter: blur(22px) saturate(1.4);
  -webkit-backdrop-filter: blur(22px) saturate(1.4);
}

/* Hero cards with active WebGL 2 layer become transparent frames so the shader paints their card + 5-layer glow underneath. */
body[data-awwwards-theme="on"][data-awwwards-webgl="ready"] [data-awwwards-hero="true"] {
  background: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}

/* Fallback Hero card styling when WebGL 2 is unavailable. */
body[data-awwwards-theme="on"]:not([data-awwwards-webgl="ready"]) [data-awwwards-hero="true"] {
  background: var(--aww-card-bg) !important;
  border: 1px solid var(--aww-hairline) !important;
  border-radius: 32px;
}

/* Frosted spotlight + <=4deg 3D tilt for non-hero cards across the workspace. */
body[data-awwwards-theme="on"][data-awwwards-spotlight="on"] [data-awwwards-spotlight-card="true"] {
  position: relative;
  transform: perspective(900px) rotateX(var(--aww-rx, 0deg)) rotateY(var(--aww-ry, 0deg)) translateZ(0);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 240ms ease, border-color 240ms ease;
  will-change: transform;
}

body[data-awwwards-theme="on"][data-awwwards-spotlight="on"] [data-awwwards-spotlight-card="true"]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: var(--aww-spot-alpha, 0);
  transition: opacity 220ms ease;
  background: radial-gradient(
    260px circle at var(--aww-mx, 50%) var(--aww-my, 50%),
    rgba(var(--aww-spotlight-rgb), 0.16),
    rgba(var(--aww-spotlight-rgb), 0.04) 45%,
    transparent 74%
  );
  z-index: 0;
}

body[data-awwwards-theme="on"][data-awwwards-spotlight="on"] [data-awwwards-spotlight-card="true"]::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  pointer-events: none;
  opacity: var(--aww-spot-alpha, 0);
  transition: opacity 220ms ease;
  background: radial-gradient(
    180px circle at var(--aww-mx, 50%) var(--aww-my, 50%),
    rgba(var(--aww-spotlight-rgb), 0.65),
    transparent 72%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  z-index: 1;
}

/* Liquid glass sliding capsule for sidebar & settings menus. */
.aww-liquid-capsule {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 0;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.56) 0%,
    rgba(235, 242, 255, 0.34) 100%
  );
  border: 0.5px solid rgba(255, 255, 255, 0.72);
  box-shadow:
    0 6px 20px rgba(65, 118, 230, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 -1px 0 rgba(65, 118, 230, 0.14);
  backdrop-filter: blur(18px) saturate(1.55);
  -webkit-backdrop-filter: blur(18px) saturate(1.55);
  transform-origin: center center;
  will-change: transform, width, height, border-radius;
}

body[data-ds-dark-theme] .aww-liquid-capsule {
  background: linear-gradient(
    135deg,
    rgba(110, 152, 255, 0.24) 0%,
    rgba(255, 110, 180, 0.14) 100%
  );
  border: 0.5px solid rgba(255, 255, 255, 0.22);
  box-shadow:
    0 8px 24px rgba(0, 0, 0, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.28),
    inset 0 -1px 0 rgba(80, 140, 255, 0.22);
}

.aww-liquid-trail {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 0;
  border-radius: 16px;
  opacity: 0;
  background: radial-gradient(circle, rgba(80, 140, 255, 0.28), rgba(255, 110, 180, 0.12) 60%, transparent 100%);
  filter: blur(6px);
  will-change: transform, width, height, opacity;
}

/* Border Beam rotating perimeter light for featured cards. */
@property --aww-beam-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes aww-beam-spin {
  from { --aww-beam-angle: 0deg; }
  to { --aww-beam-angle: 360deg; }
}

[data-awwwards-beam="true"] {
  position: relative;
}

[data-awwwards-beam="true"]::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  pointer-events: none;
  background: conic-gradient(
    from var(--aww-beam-angle),
    transparent 0deg,
    transparent 288deg,
    rgba(80, 140, 255, 0.95) 318deg,
    rgba(255, 110, 180, 0.95) 340deg,
    rgba(255, 224, 178, 1) 354deg,
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  animation: aww-beam-spin 4.8s linear infinite;
  z-index: 3;
}

@media (prefers-reduced-motion: reduce) {
  [data-awwwards-beam="true"]::after {
    animation: none;
  }
  body[data-awwwards-theme="on"][data-awwwards-spotlight="on"] [data-awwwards-spotlight-card="true"] {
    transform: none !important;
    transition: none !important;
  }
}
`

const MAX_TILT_DEG = 3.8

/**
 * Install the global theme skin stylesheet, pointer spotlight / <=4deg 3D tilt
 * interaction on non-hero cards, and passive Hero card discovery on native DSH pages.
 */
export function installGlobalSkin(engine: WebGlLightEngine): {
  setFlags(enabled: boolean, spotlightEnabled: boolean): void
  dispose(): void
} {
  if (typeof document === 'undefined') {
    return { setFlags: () => {}, dispose: () => {} }
  }

  let styleEl = document.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null
  if (styleEl === null) {
    styleEl = document.createElement('style')
    styleEl.id = STYLE_ELEMENT_ID
    styleEl.textContent = GLOBAL_SKIN_CSS
    document.head.appendChild(styleEl)
  }

  let active = true
  let spotlightEnabled = true
  let activeTiltCard: HTMLElement | null = null
  const nativeHeroCleanups = new Map<HTMLElement, () => void>()
  let scanTimer: ReturnType<typeof setTimeout> | null = null

  const resetTiltCard = (card: HTMLElement | null): void => {
    if (card === null) return
    card.style.setProperty('--aww-rx', '0deg')
    card.style.setProperty('--aww-ry', '0deg')
    card.style.setProperty('--aww-spot-alpha', '0')
  }

  const onPointerMove = (event: PointerEvent): void => {
    if (!active || !spotlightEnabled) return
    const target = event.target instanceof Element ? event.target : null
    const card = target?.closest<HTMLElement>('[data-awwwards-spotlight-card="true"]') ?? null
    if (activeTiltCard !== card) {
      resetTiltCard(activeTiltCard)
      activeTiltCard = card
    }
    if (card === null) return
    const rect = card.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return
    const localX = event.clientX - rect.left
    const localY = event.clientY - rect.top
    const nx = Math.max(-1, Math.min(1, (localX / rect.width) * 2 - 1))
    const ny = Math.max(-1, Math.min(1, (localY / rect.height) * 2 - 1))
    const rx = (-ny * MAX_TILT_DEG).toFixed(2)
    const ry = (nx * MAX_TILT_DEG).toFixed(2)
    card.style.setProperty('--aww-mx', `${localX.toFixed(1)}px`)
    card.style.setProperty('--aww-my', `${localY.toFixed(1)}px`)
    card.style.setProperty('--aww-rx', `${rx}deg`)
    card.style.setProperty('--aww-ry', `${ry}deg`)
    card.style.setProperty('--aww-spot-alpha', '1')
  }

  const onPointerLeave = (): void => {
    resetTiltCard(activeTiltCard)
    activeTiltCard = null
  }

  // Discover 1-2 hero cards on native DSH pages (when not on our own Dashboard page).
  const syncNativeHeroCards = (): void => {
    if (!active) {
      for (const cleanup of nativeHeroCleanups.values()) cleanup()
      nativeHeroCleanups.clear()
      return
    }
    // If Dashboard already mounts its own Hero cards, release native auto-discovered cards.
    const ownHeroes = document.querySelectorAll('[data-awwwards-dashboard-hero="true"]')
    if (ownHeroes.length > 0) {
      for (const cleanup of nativeHeroCleanups.values()) cleanup()
      nativeHeroCleanups.clear()
      return
    }

    const mainEl = document.querySelector<HTMLElement>('[data-slot="main"], main')
    const candidates = mainEl === null
      ? []
      : Array.from(mainEl.querySelectorAll<HTMLElement>('section, [data-card], article')).filter((el) => {
        if (el.hasAttribute('data-awwwards-no-auto')) return false
        const rect = el.getBoundingClientRect()
        return rect.width >= 260 && rect.height >= 120 && rect.height <= 680
      }).slice(0, 2)

    const nextSet = new Set(candidates)
    for (const [el, cleanup] of nativeHeroCleanups) {
      if (!nextSet.has(el)) {
        cleanup()
        nativeHeroCleanups.delete(el)
      }
    }
    let idx = 0
    for (const el of candidates) {
      idx += 1
      if (nativeHeroCleanups.has(el)) continue
      const id = `native-hero-${String(idx)}-${Math.random().toString(36).slice(2, 7)}`
      const unregister = engine.registerCard({
        id,
        element: el,
        clipElement: () => mainEl,
        guardElements: () => [el],
      })
      nativeHeroCleanups.set(el, () => {
        unregister()
      })
    }
  }

  const scheduleScan = (): void => {
    if (scanTimer !== null) return
    scanTimer = setTimeout(() => {
      scanTimer = null
      syncNativeHeroCards()
    }, 180)
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerleave', onPointerLeave, { passive: true })

  const observer = typeof MutationObserver !== 'undefined'
    ? new MutationObserver(scheduleScan)
    : null
  observer?.observe(document.body, { childList: true, subtree: true })

  const setFlags = (enabled: boolean, spotlight: boolean): void => {
    active = enabled
    spotlightEnabled = spotlight
    document.body.setAttribute('data-awwwards-theme', enabled ? 'on' : 'off')
    document.body.setAttribute('data-awwwards-spotlight', enabled && spotlight ? 'on' : 'off')
    if (!enabled || !spotlight) {
      resetTiltCard(activeTiltCard)
      activeTiltCard = null
    }
    syncNativeHeroCards()
  }

  setFlags(true, true)

  return {
    setFlags,
    dispose() {
      if (scanTimer !== null) clearTimeout(scanTimer)
      observer?.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      resetTiltCard(activeTiltCard)
      for (const cleanup of nativeHeroCleanups.values()) cleanup()
      nativeHeroCleanups.clear()
      styleEl?.remove()
      document.body.removeAttribute('data-awwwards-theme')
      document.body.removeAttribute('data-awwwards-spotlight')
    },
  }
}
