/**
 * Liquid Glass Menu Capsule & Sliding Highlight enhancer for DSH navigation.
 *
 * Watches left-sidebar navigation (`[aria-current="page"]`) and tab/settings
 * bars (`[role="tablist"] [aria-selected="true"]`), sliding a translucent
 * liquid-glass pill from the previous active item to the new one. During
 * transit the capsule elongates along the movement axis (droplet stretch +
 * trailing bridge) and snaps into the target width & height with gentle spring
 * rebound.
 */

interface TrackedContainer {
  readonly container: HTMLElement
  readonly capsule: HTMLDivElement
  readonly trail: HTMLDivElement
  lastRect: { left: number; top: number; width: number; height: number } | null
  lastActive: Element | null
  anim?: Animation
  trailAnim?: Animation
}

const TRACKED_SELECTOR = 'nav, [role="tablist"]'
const ACTIVE_SELECTOR = '[aria-current="page"], [aria-selected="true"]'

function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

function relativeRect(item: HTMLElement, container: HTMLElement): { left: number; top: number; width: number; height: number } {
  const ir = item.getBoundingClientRect()
  const cr = container.getBoundingClientRect()
  return {
    left: ir.left - cr.left + container.scrollLeft,
    top: ir.top - cr.top + container.scrollTop,
    width: ir.width,
    height: ir.height,
  }
}

/**
 * Install the liquid-glass capsule & sliding-highlight tracker on document menus.
 */
export function installLiquidNavEnhancer(): {
  setEnabled(enabled: boolean): void
  refresh(): void
  dispose(): void
} {
  if (typeof document === 'undefined') {
    return { setEnabled: () => {}, refresh: () => {}, dispose: () => {} }
  }

  let enabled = true
  const tracked = new Map<HTMLElement, TrackedContainer>()
  let scheduled = false

  const cleanupContainer = (container: HTMLElement): void => {
    const entry = tracked.get(container)
    if (entry === undefined) return
    entry.anim?.cancel()
    entry.trailAnim?.cancel()
    entry.capsule.remove()
    entry.trail.remove()
    tracked.delete(container)
  }

  const syncContainer = (container: HTMLElement): void => {
    const activeEl = container.querySelector<HTMLElement>(ACTIVE_SELECTOR)
    if (activeEl === null || activeEl.offsetWidth <= 0 || activeEl.offsetHeight <= 0) {
      const existing = tracked.get(container)
      if (existing !== undefined) {
        existing.capsule.style.opacity = '0'
        existing.lastActive = null
      }
      return
    }

    let entry = tracked.get(container)
    if (entry === undefined) {
      const computed = getComputedStyle(container)
      if (computed.position === 'static') {
        container.style.position = 'relative'
      }
      const capsule = document.createElement('div')
      capsule.className = 'aww-liquid-capsule'
      capsule.setAttribute('aria-hidden', 'true')
      const trail = document.createElement('div')
      trail.className = 'aww-liquid-trail'
      trail.setAttribute('aria-hidden', 'true')
      container.prepend(trail)
      container.prepend(capsule)
      entry = { container, capsule, trail, lastRect: null, lastActive: null }
      tracked.set(container, entry)
    }

    const next = relativeRect(activeEl, container)
    const radius = getComputedStyle(activeEl).borderRadius
    const appliedRadius = radius && radius !== '0px' ? radius : '12px'
    entry.capsule.style.opacity = '1'
    entry.capsule.style.borderRadius = appliedRadius

    const prev = entry.lastRect
    const changedItem = entry.lastActive !== activeEl
    entry.lastActive = activeEl
    entry.lastRect = next

    const reduced = prefersReducedMotion()
    if (prev === null || !changedItem || reduced || typeof entry.capsule.animate !== 'function') {
      entry.capsule.style.transform = `translate3d(${next.left.toFixed(1)}px, ${next.top.toFixed(1)}px, 0)`
      entry.capsule.style.width = `${next.width.toFixed(1)}px`
      entry.capsule.style.height = `${next.height.toFixed(1)}px`
      return
    }

    const dx = next.left - prev.left
    const dy = next.top - prev.top
    const dist = Math.hypot(dx, dy)
    if (dist < 2 && Math.abs(next.width - prev.width) < 2 && Math.abs(next.height - prev.height) < 2) {
      return
    }

    const horizontal = Math.abs(dx) >= Math.abs(dy)
    const stretchFactor = Math.min(0.45, dist / 260)

    // Mid-flight liquid elongation bridging previous and target positions.
    const midLeft = horizontal
      ? Math.min(prev.left, next.left) + Math.abs(dx) * 0.14
      : prev.left + dx * 0.52
    const midTop = horizontal
      ? prev.top + dy * 0.52
      : Math.min(prev.top, next.top) + Math.abs(dy) * 0.14
    const midWidth = horizontal
      ? Math.max(prev.width, next.width) + Math.min(Math.abs(dx) * 0.62, 120)
      : next.width * (1 - stretchFactor * 0.14)
    const midHeight = horizontal
      ? next.height * (1 - stretchFactor * 0.18)
      : Math.max(prev.height, next.height) + Math.min(Math.abs(dy) * 0.62, 110)

    // Subtle elastic overshoot before settling.
    const overLeft = next.left + (horizontal ? Math.sign(dx) * Math.min(4, Math.abs(dx) * 0.06) : 0)
    const overTop = next.top + (!horizontal ? Math.sign(dy) * Math.min(4, Math.abs(dy) * 0.06) : 0)

    entry.anim?.cancel()
    entry.anim = entry.capsule.animate(
      [
        {
          transform: `translate3d(${prev.left.toFixed(1)}px, ${prev.top.toFixed(1)}px, 0)`,
          width: `${prev.width.toFixed(1)}px`,
          height: `${prev.height.toFixed(1)}px`,
        },
        {
          transform: `translate3d(${midLeft.toFixed(1)}px, ${midTop.toFixed(1)}px, 0)`,
          width: `${midWidth.toFixed(1)}px`,
          height: `${midHeight.toFixed(1)}px`,
          offset: 0.42,
        },
        {
          transform: `translate3d(${overLeft.toFixed(1)}px, ${overTop.toFixed(1)}px, 0)`,
          width: `${next.width.toFixed(1)}px`,
          height: `${next.height.toFixed(1)}px`,
          offset: 0.78,
        },
        {
          transform: `translate3d(${next.left.toFixed(1)}px, ${next.top.toFixed(1)}px, 0)`,
          width: `${next.width.toFixed(1)}px`,
          height: `${next.height.toFixed(1)}px`,
        },
      ],
      {
        duration: 460,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      },
    )

    // Sync final inline values so layout stays accurate after fill.
    entry.capsule.style.transform = `translate3d(${next.left.toFixed(1)}px, ${next.top.toFixed(1)}px, 0)`
    entry.capsule.style.width = `${next.width.toFixed(1)}px`
    entry.capsule.style.height = `${next.height.toFixed(1)}px`

    // Secondary trailing liquid connection bridge.
    const bridgeLeft = Math.min(prev.left, next.left)
    const bridgeTop = Math.min(prev.top, next.top)
    const bridgeW = horizontal ? Math.abs(dx) + next.width : Math.max(prev.width, next.width) * 0.72
    const bridgeH = horizontal ? Math.max(prev.height, next.height) * 0.72 : Math.abs(dy) + next.height
    entry.trailAnim?.cancel()
    entry.trailAnim = entry.trail.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(${prev.left.toFixed(1)}px, ${prev.top.toFixed(1)}px, 0)`,
          width: `${prev.width.toFixed(1)}px`,
          height: `${prev.height.toFixed(1)}px`,
        },
        {
          opacity: 0.75,
          transform: `translate3d(${bridgeLeft.toFixed(1)}px, ${bridgeTop.toFixed(1)}px, 0)`,
          width: `${bridgeW.toFixed(1)}px`,
          height: `${bridgeH.toFixed(1)}px`,
          offset: 0.35,
        },
        {
          opacity: 0,
          transform: `translate3d(${next.left.toFixed(1)}px, ${next.top.toFixed(1)}px, 0)`,
          width: `${next.width.toFixed(1)}px`,
          height: `${next.height.toFixed(1)}px`,
        },
      ],
      {
        duration: 420,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'none',
      },
    )
  }

  const refresh = (): void => {
    scheduled = false
    if (!enabled) {
      for (const el of [...tracked.keys()]) cleanupContainer(el)
      return
    }
    const found = new Set<HTMLElement>()
    const containers = document.querySelectorAll<HTMLElement>(TRACKED_SELECTOR)
    for (const container of containers) {
      if (container.hasAttribute('data-awwwards-no-liquid')) continue
      if (container.querySelector(ACTIVE_SELECTOR) === null) continue
      found.add(container)
      syncContainer(container)
    }
    for (const el of [...tracked.keys()]) {
      if (!el.isConnected || !found.has(el)) cleanupContainer(el)
    }
  }

  const scheduleRefresh = (): void => {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(refresh)
  }

  const observer = typeof MutationObserver !== 'undefined'
    ? new MutationObserver(scheduleRefresh)
    : null
  observer?.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['aria-current', 'aria-selected', 'class'],
  })

  window.addEventListener('resize', scheduleRefresh, { passive: true })
  scheduleRefresh()

  return {
    setEnabled(next: boolean) {
      enabled = next
      scheduleRefresh()
    },
    refresh: scheduleRefresh,
    dispose() {
      observer?.disconnect()
      window.removeEventListener('resize', scheduleRefresh)
      for (const el of [...tracked.keys()]) cleanupContainer(el)
    },
  }
}
