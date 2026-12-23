# dsh-theme-awwwards

Awwwards-grade visual & kinetic theme plugin for **DeepSeek Harness (DSH)** (`>=0.3.0-0 <1.0.0`, tested on `0.3.0-rc.4+` and `0.4.0+`).

## Highlights

- **Single-Canvas WebGL 2 Layered Hover Illumination + Exterior Dot Field** (1 full-screen triangle, 1 GLSL ES 3.00 fragment shader, ≤2× DPR, single `requestAnimationFrame` loop that stops when idle, `prefers-reduced-motion` loop freeze, graceful CSS fallback without WebGL 2):
  - **Smooth 4-side inward depth (`K = 18`)** — eliminates diagonal X creases in rounded/superellipse corners.
  - **Seamless 33.6s `loop` clock** scaled by `Flow` without phase jumps (`turn(n) = 2π·n·loop`), exponential hover easing (`160ms` in / `320ms` out).
  - **5 Interior Light Layers**: Deep `Stain`, colliding `Hue A / Hue B`, fast `Bright` patches, dual `Comets` (half-lap apart, 1 lap per 1/6 loop), `Edge White Light` + resting hairline (`12% → 42%` near pointer).
  - **Ordered 8×8 Bayer Dither Pixels** (`5px` dark / `3.5px` light) — crisp patched dithering with zero random noise.
  - **Exterior 12px Formula Dot Field**: `Rings`, `Lattice`, `Waves`, and `Arms` with smooth palette crossfades (`280ms ease-out` manual / `700ms ease-in-out` auto).
  - **6 Colliding-Hue Palettes**: `Aurora` (default), `Lagoon`, `Halo`, `Spark`, `Frost`, `Citrus`, with dedicated Dark (`#08080d` / `#191823→#13121c`) and Light paper-tint (`#ececf0` / `#ffffff→#f8f8fb`) pipelines.
  - **Acrylic Content & Text Guard**: evenly inset geometry (`32px` card radius, `8px` padding, `24px` acrylic sheet radius) with smoothstep text-area light attenuation.
- **Always-Visible Shader Studio Panel**: real-time sliders (`Intensity 75%`, `Hue width 60px`, `Dot reach 150px`, `Flow 100%`, `Text guard 55%`), 6 palette swatches, `Reset` (appears after changes), and global feature toggles.
- **Liquid Glass Shell & Kinetic Bento Dashboard**:
  - **Liquid Glass Sidebar Capsule & 04 Sliding Highlight** (droplet elongation + spring rebound across sidebar & tab bars).
  - **Frosted Spotlight + ≤4° 3D Tilt** on non-hero cards + **Border Beam** rotating edge light.
  - **Bottom Floating Glass Magnification Dock** (Gaussian magnification + neighbor spread).
  - **01 Data Awakening**: Ease-Out KPI count-up + left-to-right SVG trend line draw.
  - **02 Free Module Drag**: cross-row / cross-column drag with FLIP sibling reflow and elastic snap.
  - **03 3D Card Hover & Flip**: 180° Y-axis flip between KPI summary and detailed chart.
  - **#4 Click-to-Expand & 05 Spatial Card Expansion**: Hero cards expand via FLIP; Today's Tasks opens a 4-card-per-row spatial board while surrounding modules recede & dim, retracting smoothly along its original path.
  - **06 One-Click Aggregation**: FLIP + 3D perspective deck stacking all Bento modules at center and springing them back elastically.

## Installation

```bash
dsh plugin add github:shineme/dsh-theme-awwwards
```

Or pin to a specific commit:

```bash
dsh plugin add github:shineme/dsh-theme-awwwards#<commit-sha>
```

After installation, restart DSH or reload the web client, then open **Awwwards Studio** from the left sidebar or the bottom floating glass dock (or tune parameters anytime in **Settings → Awwwards Studio**).
