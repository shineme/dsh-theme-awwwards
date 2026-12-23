/**
 * Single-canvas WebGL 2 layered hover light & exterior formula dot-field engine.
 *
 * Renders one full-screen triangle over all registered Hero cards and their
 * exterior dot fields at up to 2x DPR, driven by a single requestAnimationFrame
 * loop that automatically stops when every card is at rest.
 *
 * Falls back cleanly (leaving CSS rounded bordered cards untouched) when
 * WebGL 2 is unavailable, and freezes the travelling wave clock when
 * `prefers-reduced-motion: reduce` is active while still easing hover light in.
 */

import {
  HOVER_TAU_IN_SECONDS,
  HOVER_TAU_OUT_SECONDS,
  PALETTE_BY_ID,
  SHADER_LOOP_PERIOD_SECONDS,
  type AwwwardsThemeState,
  type LightPalette,
  type RgbTuple,
} from './shader-config.ts'

const MAX_CARDS = 4
const MAX_GUARDS_PER_CARD = 4
const TOTAL_GUARDS = MAX_CARDS * MAX_GUARDS_PER_CARD

/** Registration entry for one Hero card rendered by the WebGL 2 light engine. */
export interface HeroCardRegistration {
  readonly id: string
  readonly element: HTMLElement
  /** Optional inner content/text guard elements attenuated by `textGuard`. */
  readonly guardElements?: () => readonly HTMLElement[]
  /** Optional scroll container whose viewport clips the card and its exterior dots. */
  readonly clipElement?: () => HTMLElement | null
  /** Card corner radius in CSS px (defaults to `32`). */
  readonly radius?: number
  /** Force lit regardless of pointer hover (e.g. while tuning sliders). */
  readonly forceLit?: boolean
}

interface TrackedCard {
  readonly reg: HeroCardRegistration
  rect: [number, number, number, number]
  clip: [number, number, number, number]
  radius: number
  hover: number
  targetHover: number
  pointer: [number, number]
  pointerActive: number
  targetPointerActive: number
  guards: [number, number, number, number][]
  visible: boolean
}

/** Vertex shader emitting one full-screen triangle without vertex buffers. */
export const VERTEX_SHADER_SOURCE = `#version 300 es
precision highp float;
void main() {
  vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`

/** Fragment shader implementing the 5-layer interior glow, comets, 8x8 Bayer pixels, and exterior formula dot grid. */
export const FRAGMENT_SHADER_SOURCE = `#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 uViewport;
uniform float uDpr;
uniform float uLoop;
uniform float uIsDark;
uniform float uCornerExp;

uniform float uIntensity;
uniform float uHueWidth;
uniform float uDotReach;
uniform float uTextGuard;

uniform vec3 uPrevStain;
uniform vec3 uPrevHueA;
uniform vec3 uPrevHueB;
uniform vec3 uPrevBright;
uniform int uPrevDotPattern;

uniform vec3 uNextStain;
uniform vec3 uNextHueA;
uniform vec3 uNextHueB;
uniform vec3 uNextBright;
uniform int uNextDotPattern;
uniform float uPaletteBlend;

uniform int uCardCount;
uniform vec4 uCardRects[${MAX_CARDS}];
uniform vec4 uCardClips[${MAX_CARDS}];
uniform vec4 uCardParams[${MAX_CARDS}]; // x: radius, y: hover, z: pointerActive, w: guardCount
uniform vec2 uCardPointers[${MAX_CARDS}];
uniform vec4 uGuardBoxes[${TOTAL_GUARDS}];

const float TWO_PI = 6.283185307179586;

float turn(float n) {
  return TWO_PI * n * uLoop;
}

float breath(float n, float phase) {
  return 0.5 + 0.5 * sin(turn(n) + phase);
}

// Signed distance to a rounded/superellipse card silhouette (negative inside, positive outside).
float cardSdf(vec2 p, vec2 center, vec2 halfSize, float radius, float nExp) {
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p - center) - (halfSize - vec2(r));
  if (q.x > 0.0 && q.y > 0.0) {
    float lp = pow(pow(q.x, nExp) + pow(q.y, nExp), 1.0 / nExp);
    return lp - r;
  }
  return max(q.x, q.y) - r;
}

// Signed distance to an axis-aligned rectangle (negative inside, positive outside).
float boxSdf(vec2 p, vec4 rect) {
  vec2 halfSize = rect.zw * 0.5;
  vec2 center = rect.xy + halfSize;
  vec2 d = abs(p - center) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

// Smoothly blended four-side inward depth (K = 18) with no diagonal X crease.
float smoothDepth(vec2 p, vec4 rect) {
  float eL = p.x - rect.x;
  float eR = (rect.x + rect.z) - p.x;
  float eT = p.y - rect.y;
  float eB = (rect.y + rect.w) - p.y;
  const float K = 18.0;
  float sumExp = exp(-eL / K) + exp(-eR / K) + exp(-eT / K) + exp(-eB / K);
  return max(-K * log(max(sumExp, 1e-6)), 0.0);
}

// Continuous perimeter coordinate around a card (0..2*(w+h)), seamless at all 4 corners.
float perimeterCoord(vec2 p, vec2 center, vec2 halfSize) {
  vec2 rel = p - center;
  float nx = abs(rel.x) / max(halfSize.x, 1.0);
  float ny = abs(rel.y) / max(halfSize.y, 1.0);
  float w = halfSize.x * 2.0;
  float h = halfSize.y * 2.0;
  if (ny >= nx) {
    if (rel.y <= 0.0) {
      return clamp(rel.x + halfSize.x, 0.0, w);
    }
    return w + h + clamp(halfSize.x - rel.x, 0.0, w);
  }
  if (rel.x >= 0.0) {
    return w + clamp(rel.y + halfSize.y, 0.0, h);
  }
  return 2.0 * w + h + clamp(halfSize.y - rel.y, 0.0, h);
}

float wrapDist(float a, float b, float period) {
  float diff = abs(a - b);
  return min(diff, period - diff);
}

// Standard 8x8 ordered Bayer dither threshold in [0, 1).
float bayer8(ivec2 cell) {
  int x = cell.x & 7;
  int y = cell.y & 7;
  int v = 0;
  for (int bit = 0; bit < 3; bit++) {
    int bx = (x >> (2 - bit)) & 1;
    int by = (y >> (2 - bit)) & 1;
    int m = (bx ^ by) | (by << 1);
    v = (v << 2) | m;
  }
  return float(v) / 64.0;
}

float dotFormula(int pattern, float d, float angle, vec2 q) {
  if (pattern == 0) {
    // Rings
    return 0.5 + 0.5 * sin(0.16 * d - turn(16.0));
  }
  if (pattern == 1) {
    // Lattice
    return 0.5 + 0.5 * sin(0.13 * d - turn(12.0)) * cos(8.0 * angle + turn(4.0));
  }
  if (pattern == 2) {
    // Waves
    return clamp(
      0.5 + (
        sin(0.035 * q.x + turn(5.0)) +
        sin(0.05 * q.y - turn(7.0)) +
        sin(0.022 * (q.x + q.y) + turn(4.0))
      ) / 4.0,
      0.0,
      1.0
    );
  }
  // Arms
  return 0.5 + 0.5 * sin(0.1 * d + 3.0 * angle - turn(11.0));
}

struct LayerValues {
  float stain;
  float hue;
  float bright;
  float comets;
  vec3 hueColor;
};

LayerValues evalLayers(vec2 p, vec4 rect, vec2 center, vec2 halfSize, vec3 hueA, vec3 hueB) {
  float depth = smoothDepth(p, rect);
  float hueW = max(uHueWidth, 1.0);
  float x = p.x;
  float y = p.y;

  // Stain: deepest shade, widest and slowest.
  float stainFront = 22.0 * sin(0.009 * x + turn(3.0)) * cos(0.007 * y - turn(2.0) + 0.6);
  float stain = exp(-max(depth - 10.0 - stainFront, 0.0) / (1.6 * hueW)) * (0.8 + 0.2 * breath(4.0, 0.0));

  // Hue: two colliding hues meeting along a narrow smoothstep.
  float hueFront = 18.0 * sin(0.017 * x - turn(7.0) + 1.3) + 12.0 * sin(0.021 * y + turn(9.0));
  float hue = exp(-max(depth - 4.0 - hueFront, 0.0) / hueW)
    * (0.6 + 0.4 * sin(0.008 * x + 0.005 * y + turn(5.0)))
    * (0.85 + 0.15 * breath(6.0, 1.0));
  float side = smoothstep(-0.22, 0.22, sin(0.006 * x - 0.004 * y + turn(3.0)) + 0.4 * sin(0.011 * y + turn(4.0)));
  vec3 hueColor = mix(hueA, hueB, side);

  // Bright: narrower, faster travelling bright patches.
  float brightFront = 9.0 * sin(0.03 * x + turn(13.0)) + 7.0 * sin(0.034 * y - turn(11.0));
  float f1 = 0.5 + 0.5 * sin(0.012 * x - 0.006 * y - turn(8.0) + 0.7);
  float f2 = 0.5 + 0.5 * sin(0.014 * y + 0.004 * x + turn(6.0) + 2.0);
  float field = 0.75 * f1 * f1 + 0.5 * f2 * f2;
  float bright = exp(-max(depth - 2.0 - brightFront, 0.0) / (0.4 * hueW)) * field * (0.7 + 0.3 * breath(10.0, 2.0));

  // Comets: two spots half a lap apart, one lap per 1/6 of loop, Gaussian 120px wide on perimeter.
  float perim = 2.0 * (rect.z + rect.w);
  float s = perimeterCoord(p, center, halfSize);
  float head1 = fract(uLoop * 6.0) * perim;
  float head2 = fract(uLoop * 6.0 + 0.5) * perim;
  float d1 = wrapDist(s, head1, perim);
  float d2 = wrapDist(s, head2, perim);
  float cometSpot = exp(-pow(d1 / 120.0, 2.0)) + exp(-pow(d2 / 120.0, 2.0));
  float comets = cometSpot * exp(-depth / (0.8 * hueW));

  return LayerValues(stain, hue, bright, comets, hueColor);
}

bool insideClip(vec2 p, vec4 clip) {
  return p.x >= clip.x && p.x <= clip.x + clip.z && p.y >= clip.y && p.y <= clip.y + clip.w;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x / uDpr, uViewport.y - gl_FragCoord.y / uDpr);

  vec3 stainCol = mix(uPrevStain, uNextStain, uPaletteBlend);
  vec3 hueA = mix(uPrevHueA, uNextHueA, uPaletteBlend);
  vec3 hueB = mix(uPrevHueB, uNextHueB, uPaletteBlend);
  vec3 brightCol = mix(uPrevBright, uNextBright, uPaletteBlend);
  vec3 hueMid = mix(hueA, hueB, 0.5);

  vec4 accum = vec4(0.0);

  for (int i = 0; i < ${MAX_CARDS}; i++) {
    if (i >= uCardCount) break;
    vec4 rect = uCardRects[i];
    if (rect.z <= 1.0 || rect.w <= 1.0) continue;
    vec4 clip = uCardClips[i];
    if (!insideClip(p, clip)) continue;

    // Quick bounding-box reject including exterior dot reach.
    float pad = uDotReach + 18.0;
    if (p.x < rect.x - pad || p.x > rect.x + rect.z + pad || p.y < rect.y - pad || p.y > rect.y + rect.w + pad) {
      continue;
    }

    vec2 halfSize = rect.zw * 0.5;
    vec2 center = rect.xy + halfSize;
    float radius = uCardParams[i].x;
    float hover = uCardParams[i].y;
    float ptrActive = uCardParams[i].z;
    int guardCount = int(uCardParams[i].w + 0.5);
    vec2 pointer = uCardPointers[i];

    float sdf = cardSdf(p, center, halfSize, radius, uCornerExp);
    float cardAlpha = 1.0 - smoothstep(-0.75, 0.75, sdf);

    // Exterior: light-mode subtle shadow + formula dot field.
    if (cardAlpha < 0.999) {
      if (uIsDark < 0.5) {
        // Faint grey shadow (1.8%, 3px down, over 10px).
        float shadowSdf = cardSdf(p - vec2(0.0, 3.0), center, halfSize, radius, uCornerExp);
        float shadowAlpha = (1.0 - smoothstep(0.0, 10.0, max(shadowSdf, 0.0))) * 0.018 * (1.0 - cardAlpha);
        if (shadowAlpha > 0.0005) {
          accum = mix(accum, vec4(0.0, 0.0, 0.0, 1.0), shadowAlpha);
        }
      }

      if (hover > 0.001 && sdf > 0.0 && sdf < uDotReach + 12.0) {
        vec2 cellIdx = floor(p / 12.0);
        vec2 q = (cellIdx + 0.5) * 12.0;
        if (insideClip(q, clip)) {
          float dq = cardSdf(q, center, halfSize, radius, uCornerExp);
          if (dq >= 5.0 && dq < uDotReach) {
            float angle = atan(q.y - center.y, q.x - center.x);
            float vPrev = dotFormula(uPrevDotPattern, dq, angle, q);
            float vNext = dotFormula(uNextDotPattern, dq, angle, q);
            float v = mix(vPrev, vNext, uPaletteBlend);
            float fade = pow(clamp(1.0 - dq / uDotReach, 0.0, 1.0), 1.6) * hover;
            float val = v * fade + 0.05 * fade;
            float dotR = 0.35 + 1.05 * val;
            float circle = 1.0 - smoothstep(dotR - 0.45, dotR + 0.45, length(p - q));
            float strength = clamp((0.2 + 0.9 * val) * uIntensity * circle * (1.0 - cardAlpha), 0.0, 1.0);
            if (strength > 0.001) {
              vec3 dotColor = uIsDark > 0.5 ? mix(hueMid, vec3(1.0), 0.5) : vec3(1.0);
              if (uIsDark > 0.5) {
                accum.rgb += dotColor * strength;
                accum.a = max(accum.a, strength);
              } else {
                accum.rgb = mix(accum.rgb, dotColor, strength);
                accum.a = max(accum.a, strength);
              }
            }
          }
        }
      }
    }

    // Interior: card base + 5-layer glow + comets + edge light + ordered Bayer pixel grid.
    if (cardAlpha > 0.001) {
      float inward = max(-sdf, 0.0);
      float depth = smoothDepth(p, rect);

      // Text guard: soft attenuation over content boxes (8px inside -> 64px outside).
      float minMask = 1.0;
      for (int g = 0; g < ${MAX_GUARDS_PER_CARD}; g++) {
        if (g >= guardCount) break;
        vec4 gRect = uGuardBoxes[i * ${MAX_GUARDS_PER_CARD} + g];
        if (gRect.z <= 0.0 || gRect.w <= 0.0) continue;
        float bd = boxSdf(p, gRect);
        minMask = min(minMask, smoothstep(-8.0, 64.0, bd));
      }
      float guard = mix(1.0 - uTextGuard, 1.0, minMask);
      float pixelGuard = mix(1.0 - uTextGuard * 0.60, 1.0, minMask);
      float stainGuard = mix(1.0 - uTextGuard * 0.40, 1.0, minMask);

      LayerValues lv = evalLayers(p, rect, center, halfSize, hueA, hueB);
      vec3 cometCol = mix(lv.hueColor, vec3(1.0), 0.30);

      float vFrac = clamp((p.y - rect.y) / max(rect.w, 1.0), 0.0, 1.0);
      float low = 0.8 + 0.4 * smoothstep(-0.4, 1.0, (p.y - center.y) / max(halfSize.y, 1.0));
      vec3 light = (lv.hueColor * lv.hue * 0.55 + brightCol * lv.bright * 0.55 + cometCol * lv.comets * 0.50)
        * low * guard * hover * uIntensity;

      // Edge light + resting hairline.
      float sheenWave = 0.5 + 0.5 * sin(0.02 * p.x + 0.013 * p.y - turn(12.0));
      float sheen = exp(-depth / 7.0) * (0.45 + 0.55 * sheenWave * sheenWave + 1.2 * lv.comets) * (0.8 + 0.2 * breath(14.0, 0.4));
      float rim = exp(-pow((inward - 0.6) / 0.5, 2.0));
      float longHalf = max(max(halfSize.x, halfSize.y), 1.0);
      float facing = exp(-pow(distance(p, pointer) / (0.9 * longHalf), 2.0));
      float white = (sheen * (0.35 + 0.5 * facing) + rim * (0.25 + 0.6 * facing + 0.5 * lv.comets)) * hover * guard * uIntensity;

      vec3 cardColor;
      if (uIsDark > 0.5) {
        // Dark base: #191823 easing to #13121c at the bottom.
        vec3 baseTop = vec3(25.0, 24.0, 35.0) / 255.0;
        vec3 baseBot = vec3(19.0, 18.0, 28.0) / 255.0;
        cardColor = mix(baseTop, baseBot, smoothstep(0.0, 1.0, vFrac));

        // Stain mixes towards deepest shade (85%), never brightens.
        float stainMix = clamp(lv.stain * 0.85 * hover * stainGuard * uIntensity, 0.0, 0.85);
        cardColor = mix(cardColor, stainCol, stainMix);

        // Smooth additive roll-off.
        cardColor += 1.0 - exp(-light * 1.15);

        // White edge light + constant hairline (12% resting -> 42% near pointer).
        float hairline = rim * mix(0.12, 0.42, facing * ptrActive);
        cardColor += vec3(white + hairline);

        // Ordered Bayer 8x8 pixel grid (5px cells, 70% square, hue 45% to white at 22%).
        if (hover > 0.001) {
          float pitch = 5.0;
          vec2 cellF = floor(p / pitch);
          vec2 local = fract(p / pitch);
          if (abs(local.x - 0.5) <= 0.35 && abs(local.y - 0.5) <= 0.35) {
            vec2 cellCenter = (cellF + 0.5) * pitch;
            LayerValues clv = evalLayers(cellCenter, rect, center, halfSize, hueA, hueB);
            float level = clamp((0.55 * clv.hue + 0.9 * clv.bright + 0.8 * clv.comets - 0.12) * hover * pixelGuard * uIntensity, 0.0, 1.0);
            if (level > bayer8(ivec2(cellF)) + 0.02) {
              vec3 pixCol = mix(clv.hueColor, vec3(1.0), 0.45);
              cardColor = mix(cardColor, pixCol, 0.22);
            }
          }
        }
      } else {
        // Light paper: white easing to #f8f8fb.
        vec3 paperTop = vec3(1.0, 1.0, 1.0);
        vec3 paperBot = vec3(248.0, 248.0, 251.0) / 255.0;
        cardColor = mix(paperTop, paperBot, smoothstep(0.0, 1.0, vFrac));

        // Faint stain wash (22% of hues' midpoint).
        float washMix = clamp(lv.stain * 0.22 * hover * stainGuard * uIntensity, 0.0, 0.22);
        cardColor = mix(cardColor, hueMid, washMix);

        // Tint instead of adding.
        float peak = max(light.r, max(light.g, light.b));
        if (peak > 1e-4) {
          vec3 tint = light / peak;
          float tintMix = (1.0 - exp(-peak * 1.8)) * 0.86;
          cardColor = mix(cardColor, tint, tintMix);
        }

        // White edge light at 45% + subtle resting hairline.
        cardColor = mix(cardColor, vec3(1.0), clamp(white * 0.45, 0.0, 1.0));
        float lightBorder = rim * mix(0.07, 0.14, facing * ptrActive) * (1.0 - hover * 0.5);
        cardColor = mix(cardColor, vec3(20.0, 20.0, 40.0) / 255.0, lightBorder);

        // Light mode pixels on a 3.5px grid, mixed towards hue * 0.85 at 16%.
        if (hover > 0.001) {
          float pitch = 3.5;
          vec2 cellF = floor(p / pitch);
          vec2 local = fract(p / pitch);
          if (abs(local.x - 0.5) <= 0.35 && abs(local.y - 0.5) <= 0.35) {
            vec2 cellCenter = (cellF + 0.5) * pitch;
            LayerValues clv = evalLayers(cellCenter, rect, center, halfSize, hueA, hueB);
            float level = clamp((0.35 * clv.hue + 1.1 * clv.bright + 0.8 * clv.comets - 0.34) * hover * pixelGuard * uIntensity, 0.0, 1.0);
            if (level > bayer8(ivec2(cellF)) + 0.02) {
              vec3 pixCol = clv.hueColor * 0.85;
              cardColor = mix(cardColor, pixCol, 0.16);
            }
          }
        }
      }

      cardColor = clamp(cardColor, 0.0, 1.0);
      accum = mix(accum, vec4(cardColor, 1.0), cardAlpha);
    }
  }

  fragColor = accum;
}
`

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type)
  if (shader === null) throw new Error('WebGL2 createShader failed')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader) ?? 'unknown shader compile error'
    gl.deleteShader(shader)
    throw new Error(`WebGL2 shader compile failed: ${info}`)
  }
  return shader
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE)
  const program = gl.createProgram()
  if (program === null) {
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    throw new Error('WebGL2 createProgram failed')
  }
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(program) ?? 'unknown link error'
    gl.deleteProgram(program)
    throw new Error(`WebGL2 program link failed: ${info}`)
  }
  return program
}

function easeOutCubic(t: number): number {
  const inv = 1 - t
  return 1 - inv * inv * inv
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function detectCornerExponent(): number {
  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') return 2.0
  if (CSS.supports('corner-shape', 'superellipse(1.5)') || CSS.supports('corner-shape', 'superellipse(1.25)')) {
    return 2.38
  }
  return 2.0
}

/**
 * Compute next exponential hover value (`tau = 160ms` in, `320ms` out).
 * Exported for deterministic unit tests.
 */
export function stepHoverValue(current: number, target: number, dtSeconds: number): number {
  if (dtSeconds <= 0) return current
  const tau = target >= current ? HOVER_TAU_IN_SECONDS : HOVER_TAU_OUT_SECONDS
  const next = current + (target - current) * (1 - Math.exp(-dtSeconds / tau))
  if (Math.abs(target - next) < 0.0008) return target
  return next
}

/**
 * Advance seamless `[0, 1)` loop clock without phase jumps when `flow` changes.
 * Exported for deterministic unit tests.
 */
export function stepLoopClock(currentLoop: number, dtSeconds: number, flowPercent: number, reducedMotion: boolean): number {
  if (reducedMotion || dtSeconds <= 0 || flowPercent <= 0) return currentLoop
  const delta = (dtSeconds * (flowPercent / 100)) / SHADER_LOOP_PERIOD_SECONDS
  return (currentLoop + delta) % 1
}

/**
 * Singleton WebGL 2 renderer managing all registered Hero cards on the page.
 */
export class WebGlLightEngine {
  private canvas: HTMLCanvasElement | null = null
  private gl: WebGL2RenderingContext | null = null
  private program: WebGLProgram | null = null
  private vao: WebGLVertexArrayObject | null = null
  private uniforms: Record<string, WebGLUniformLocation | null> = {}

  private readonly cards = new Map<string, TrackedCard>()
  private rafId: number | null = null
  private lastTimestamp = 0
  private loop = 0
  private isDark = true
  private reducedMotion = false
  private cornerExp = 2.0
  private enabled = true

  private state: AwwwardsThemeState
  private prevPalette: LightPalette
  private nextPalette: LightPalette
  private paletteBlend = 1
  private paletteBlendDurationMs = 280
  private paletteBlendMode: 'manual' | 'auto' = 'manual'
  private needsFrame = false
  private disposed = false

  private resizeObserver: ResizeObserver | null = null
  private reducedMotionMedia: MediaQueryList | null = null
  private readonly disposers: (() => void)[] = []

  constructor(initialState: AwwwardsThemeState, isDark: boolean) {
    this.state = initialState
    this.isDark = isDark
    this.enabled = initialState.enabled
    this.prevPalette = PALETTE_BY_ID[initialState.paletteId]
    this.nextPalette = this.prevPalette
    this.cornerExp = detectCornerExponent()
  }

  /** Whether WebGL 2 initialized cleanly. */
  get ready(): boolean {
    return this.gl !== null && this.program !== null
  }

  /** Mount the single fixed full-screen `<canvas>` behind the app content. */
  mount(): boolean {
    if (this.disposed || typeof document === 'undefined' || typeof window === 'undefined') return false
    if (this.canvas !== null) return this.ready

    const canvas = document.createElement('canvas')
    canvas.setAttribute('data-awwwards-webgl-canvas', 'true')
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.position = 'fixed'
    canvas.style.inset = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '0'
    canvas.style.display = 'block'

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      premultipliedAlpha: true,
    })
    if (gl === null) {
      document.body.setAttribute('data-awwwards-webgl', 'fallback')
      return false
    }

    try {
      const program = createProgram(gl)
      const vao = gl.createVertexArray()
      this.canvas = canvas
      this.gl = gl
      this.program = program
      this.vao = vao

      const names = [
        'uViewport', 'uDpr', 'uLoop', 'uIsDark', 'uCornerExp',
        'uIntensity', 'uHueWidth', 'uDotReach', 'uTextGuard',
        'uPrevStain', 'uPrevHueA', 'uPrevHueB', 'uPrevBright', 'uPrevDotPattern',
        'uNextStain', 'uNextHueA', 'uNextHueB', 'uNextBright', 'uNextDotPattern', 'uPaletteBlend',
        'uCardCount', 'uCardRects', 'uCardClips', 'uCardParams', 'uCardPointers', 'uGuardBoxes',
      ]
      for (const name of names) {
        this.uniforms[name] = gl.getUniformLocation(program, name)
      }
    } catch {
      document.body.setAttribute('data-awwwards-webgl', 'fallback')
      return false
    }

    document.body.prepend(canvas)
    document.body.setAttribute('data-awwwards-webgl', 'ready')

    this.reducedMotionMedia = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null
    this.reducedMotion = this.reducedMotionMedia?.matches === true
    if (this.reducedMotionMedia !== null) {
      const media = this.reducedMotionMedia
      const onMotionChange = (): void => {
        this.reducedMotion = media.matches
        this.requestDraw()
      }
      media.addEventListener('change', onMotionChange)
      this.disposers.push(() => { media.removeEventListener('change', onMotionChange) })
    }

    const onResize = (): void => {
      this.syncCanvasSize()
      this.measureCards()
      this.requestDraw()
    }
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('scroll', this.handleScroll, { passive: true, capture: true })
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', this.handlePointerLeave, { passive: true })
    this.disposers.push(() => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', this.handleScroll, true)
      window.removeEventListener('pointermove', this.handlePointerMove)
      window.removeEventListener('pointerleave', this.handlePointerLeave)
    })

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.measureCards()
        this.requestDraw()
      })
    }

    this.syncCanvasSize()
    this.measureCards()
    this.requestDraw()
    return true
  }

  /** Update dark/light scheme from `ctx.theme`. */
  setDarkMode(isDark: boolean): void {
    if (this.isDark === isDark) return
    this.isDark = isDark
    this.requestDraw()
  }

  /** Apply updated theme state, palette selection, and slider values at once. */
  setState(next: AwwwardsThemeState, transitionMs = 280): void {
    const prevPaletteId = this.state.paletteId
    this.state = next
    this.enabled = next.enabled
    if (this.canvas !== null) {
      this.canvas.style.display = this.enabled ? 'block' : 'none'
    }
    if (prevPaletteId !== next.paletteId) {
      this.prevPalette = this.getInterpolatedPalette()
      this.nextPalette = PALETTE_BY_ID[next.paletteId]
      this.paletteBlend = 0
      this.paletteBlendDurationMs = transitionMs
      this.paletteBlendMode = transitionMs >= 500 ? 'auto' : 'manual'
    }
    this.syncPreviewTargets()
    this.requestDraw()
  }

  /** Register a Hero card element so the WebGL 2 shader lights it and its exterior dots. */
  registerCard(reg: HeroCardRegistration): () => void {
    const existing = this.cards.get(reg.id)
    if (existing !== undefined) {
      this.resizeObserver?.unobserve(existing.reg.element)
    }
    const tracked: TrackedCard = {
      reg,
      rect: [0, 0, 0, 0],
      clip: [0, 0, typeof window !== 'undefined' ? window.innerWidth : 1280, typeof window !== 'undefined' ? window.innerHeight : 800],
      radius: reg.radius ?? 32,
      hover: this.state.previewLit || reg.forceLit === true ? 1 : 0,
      targetHover: this.state.previewLit || reg.forceLit === true ? 1 : 0,
      pointer: [0, 0],
      pointerActive: 0,
      targetPointerActive: 0,
      guards: [],
      visible: false,
    }
    this.cards.set(reg.id, tracked)
    this.resizeObserver?.observe(reg.element)
    this.measureCards()
    this.requestDraw()

    return () => {
      const current = this.cards.get(reg.id)
      if (current === tracked) {
        this.resizeObserver?.unobserve(reg.element)
        this.cards.delete(reg.id)
        this.requestDraw()
      }
    }
  }

  /** Force an immediate re-measure (e.g. during FLIP drag/expand/aggregate animations). */
  notifyLayoutChange(): void {
    this.measureCards()
    this.requestDraw()
  }

  /** Tear down the canvas, WebGL context, observers, and animation loop cleanly. */
  dispose(): void {
    this.disposed = true
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId)
      this.rafId = null
    }
    for (const off of this.disposers) off()
    this.disposers.length = 0
    this.resizeObserver?.disconnect()
    this.resizeObserver = null
    this.cards.clear()
    if (this.gl !== null) {
      if (this.program !== null) this.gl.deleteProgram(this.program)
      if (this.vao !== null) this.gl.deleteVertexArray(this.vao)
    }
    this.program = null
    this.vao = null
    this.gl = null
    if (this.canvas !== null) {
      this.canvas.remove()
      this.canvas = null
    }
    if (typeof document !== 'undefined') {
      document.body.removeAttribute('data-awwwards-webgl')
    }
  }

  private getInterpolatedPalette(): LightPalette {
    if (this.paletteBlend >= 0.999) return this.nextPalette
    const t = this.paletteBlendMode === 'auto'
      ? easeInOutCubic(this.paletteBlend)
      : easeOutCubic(this.paletteBlend)
    const mixRgb = (a: RgbTuple, b: RgbTuple): RgbTuple => [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ]
    return {
      ...this.nextPalette,
      stain: mixRgb(this.prevPalette.stain, this.nextPalette.stain),
      hueA: mixRgb(this.prevPalette.hueA, this.nextPalette.hueA),
      hueB: mixRgb(this.prevPalette.hueB, this.nextPalette.hueB),
      bright: mixRgb(this.prevPalette.bright, this.nextPalette.bright),
    }
  }

  private syncPreviewTargets(): void {
    for (const card of this.cards.values()) {
      if (this.state.previewLit || card.reg.forceLit === true) {
        if (card.pointer[0] === 0 && card.pointer[1] === 0) {
          card.pointer = [card.rect[0] + card.rect[2] * 0.65, card.rect[1] + card.rect[3] * 0.35]
        }
      }
    }
  }

  private readonly handleScroll = (): void => {
    this.measureCards()
    this.requestDraw()
  }

  private readonly handlePointerMove = (event: PointerEvent): void => {
    if (!this.enabled) return
    const px = event.clientX
    const py = event.clientY
    let changed = false
    for (const card of this.cards.values()) {
      if (!card.visible) continue
      const [x, y, w, h] = card.rect
      const inside = px >= x && px <= x + w && py >= y && py <= y + h
      const near = px >= x - 140 && px <= x + w + 140 && py >= y - 140 && py <= y + h + 140
      const nextTargetHover = inside || this.state.previewLit || card.reg.forceLit === true ? 1 : 0
      const nextPtrActive = inside || near ? 1 : 0
      if (inside || near) {
        card.pointer = [px, py]
        changed = true
      }
      if (card.targetHover !== nextTargetHover) {
        card.targetHover = nextTargetHover
        changed = true
      }
      if (card.targetPointerActive !== nextPtrActive) {
        card.targetPointerActive = nextPtrActive
        changed = true
      }
    }
    if (changed) this.requestDraw()
  }

  private readonly handlePointerLeave = (): void => {
    let changed = false
    for (const card of this.cards.values()) {
      const nextTarget = this.state.previewLit || card.reg.forceLit === true ? 1 : 0
      if (card.targetHover !== nextTarget || card.targetPointerActive !== 0) {
        card.targetHover = nextTarget
        card.targetPointerActive = 0
        changed = true
      }
    }
    if (changed) this.requestDraw()
  }

  private syncCanvasSize(): void {
    if (this.canvas === null || this.gl === null || typeof window === 'undefined') return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.max(1, Math.round(window.innerWidth * dpr))
    const height = Math.max(1, Math.round(window.innerHeight * dpr))
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width
      this.canvas.height = height
      this.gl.viewport(0, 0, width, height)
    }
  }

  private measureCards(): void {
    if (typeof window === 'undefined') return
    const vw = window.innerWidth
    const vh = window.innerHeight
    for (const card of this.cards.values()) {
      const el = card.reg.element
      if (!el.isConnected) {
        card.visible = false
        continue
      }
      const r = el.getBoundingClientRect()
      if (r.width <= 1 || r.height <= 1 || r.bottom < -300 || r.top > vh + 300 || r.right < -300 || r.left > vw + 300) {
        card.visible = false
        continue
      }
      card.visible = true
      card.rect = [r.left, r.top, r.width, r.height]
      if (card.reg.radius !== undefined) {
        card.radius = card.reg.radius
      } else {
        const parsed = Number.parseFloat(getComputedStyle(el).borderTopLeftRadius)
        card.radius = Number.isFinite(parsed) && parsed > 0 ? parsed : 32
      }
      const clipEl = card.reg.clipElement?.()
      if (clipEl !== null && clipEl !== undefined && clipEl.isConnected) {
        const cr = clipEl.getBoundingClientRect()
        card.clip = [cr.left, cr.top, cr.width, cr.height]
      } else {
        card.clip = [0, 0, vw, vh]
      }
      if (card.pointer[0] === 0 && card.pointer[1] === 0) {
        card.pointer = [r.left + r.width * 0.65, r.top + r.height * 0.35]
      }
      const guardEls = card.reg.guardElements?.() ?? []
      const guards: [number, number, number, number][] = []
      for (const ge of guardEls) {
        if (guards.length >= MAX_GUARDS_PER_CARD) break
        if (!ge.isConnected) continue
        const gr = ge.getBoundingClientRect()
        if (gr.width > 0 && gr.height > 0) {
          guards.push([gr.left, gr.top, gr.width, gr.height])
        }
      }
      card.guards = guards
    }
  }

  private requestDraw(): void {
    if (this.disposed || this.gl === null) return
    this.needsFrame = true
    if (this.rafId === null) {
      this.lastTimestamp = performance.now()
      this.rafId = requestAnimationFrame(this.tick)
    }
  }

  private readonly tick = (now: number): void => {
    this.rafId = null
    if (this.disposed || this.gl === null) return

    const dtMs = Math.min(Math.max(now - this.lastTimestamp, 0), 64)
    const dt = dtMs / 1000
    this.lastTimestamp = now

    if (!this.enabled) {
      this.gl.clearColor(0, 0, 0, 0)
      this.gl.clear(this.gl.COLOR_BUFFER_BIT)
      this.needsFrame = false
      return
    }

    let anyActive = false
    for (const card of this.cards.values()) {
      if (!card.visible) continue
      const targetHover = this.state.previewLit || card.reg.forceLit === true ? 1 : card.targetHover
      card.hover = stepHoverValue(card.hover, targetHover, dt)
      card.pointerActive = stepHoverValue(card.pointerActive, card.targetPointerActive, dt)
      if (card.hover > 0.001 || targetHover > 0 || Math.abs(card.pointerActive - card.targetPointerActive) > 0.002) {
        anyActive = true
      }
    }

    if (this.paletteBlend < 1) {
      this.paletteBlend = Math.min(1, this.paletteBlend + dtMs / Math.max(this.paletteBlendDurationMs, 1))
      if (this.paletteBlend < 1) anyActive = true
    }

    // Advance clock only while at least one card is visibly lit (keeps GPU idle otherwise).
    if (anyActive) {
      this.loop = stepLoopClock(this.loop, dt, this.state.tuning.flow, this.reducedMotion)
    }

    this.renderFrame()
    this.needsFrame = false

    // Keep animating only while lit, easing, or blending palettes; stop when completely at rest.
    if (anyActive && (!this.reducedMotion || this.isAnyCardEasing() || this.paletteBlend < 1)) {
      this.rafId = requestAnimationFrame(this.tick)
    }
  }

  private isAnyCardEasing(): boolean {
    for (const card of this.cards.values()) {
      if (!card.visible) continue
      const targetHover = this.state.previewLit || card.reg.forceLit === true ? 1 : card.targetHover
      if (Math.abs(card.hover - targetHover) > 0.001) return true
      if (Math.abs(card.pointerActive - card.targetPointerActive) > 0.002) return true
    }
    return false
  }

  private renderFrame(): void {
    const gl = this.gl
    const program = this.program
    if (gl === null || program === null || this.canvas === null) return

    this.syncCanvasSize()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)

    const visibleCards: TrackedCard[] = []
    for (const card of this.cards.values()) {
      if (card.visible) {
        visibleCards.push(card)
        if (visibleCards.length >= MAX_CARDS) break
      }
    }
    if (visibleCards.length === 0) return

    gl.useProgram(program)
    if (this.vao !== null) gl.bindVertexArray(this.vao)

    const u = this.uniforms
    gl.uniform2f(u.uViewport, window.innerWidth, window.innerHeight)
    gl.uniform1f(u.uDpr, dpr)
    gl.uniform1f(u.uLoop, this.loop)
    gl.uniform1f(u.uIsDark, this.isDark ? 1.0 : 0.0)
    gl.uniform1f(u.uCornerExp, this.cornerExp)

    gl.uniform1f(u.uIntensity, this.state.tuning.intensity / 100)
    gl.uniform1f(u.uHueWidth, this.state.tuning.hueWidth)
    gl.uniform1f(u.uDotReach, this.state.tuning.dotReach)
    gl.uniform1f(u.uTextGuard, this.state.tuning.textGuard / 100)

    const blendEased = this.paletteBlendMode === 'auto'
      ? easeInOutCubic(this.paletteBlend)
      : easeOutCubic(this.paletteBlend)
    gl.uniform3fv(u.uPrevStain, this.prevPalette.stain)
    gl.uniform3fv(u.uPrevHueA, this.prevPalette.hueA)
    gl.uniform3fv(u.uPrevHueB, this.prevPalette.hueB)
    gl.uniform3fv(u.uPrevBright, this.prevPalette.bright)
    gl.uniform1i(u.uPrevDotPattern, this.prevPalette.dotPatternIndex)

    gl.uniform3fv(u.uNextStain, this.nextPalette.stain)
    gl.uniform3fv(u.uNextHueA, this.nextPalette.hueA)
    gl.uniform3fv(u.uNextHueB, this.nextPalette.hueB)
    gl.uniform3fv(u.uNextBright, this.nextPalette.bright)
    gl.uniform1i(u.uNextDotPattern, this.nextPalette.dotPatternIndex)
    gl.uniform1f(u.uPaletteBlend, blendEased)

    const rects = new Float32Array(MAX_CARDS * 4)
    const clips = new Float32Array(MAX_CARDS * 4)
    const params = new Float32Array(MAX_CARDS * 4)
    const pointers = new Float32Array(MAX_CARDS * 2)
    const guards = new Float32Array(TOTAL_GUARDS * 4)

    for (let i = 0; i < visibleCards.length; i += 1) {
      const card = visibleCards[i]!
      rects.set(card.rect, i * 4)
      clips.set(card.clip, i * 4)
      params[i * 4] = card.radius
      params[i * 4 + 1] = card.hover
      params[i * 4 + 2] = card.pointerActive
      params[i * 4 + 3] = card.guards.length
      pointers[i * 2] = card.pointer[0]
      pointers[i * 2 + 1] = card.pointer[1]
      for (let g = 0; g < card.guards.length; g += 1) {
        guards.set(card.guards[g]!, (i * MAX_GUARDS_PER_CARD + g) * 4)
      }
    }

    gl.uniform1i(u.uCardCount, visibleCards.length)
    gl.uniform4fv(u.uCardRects, rects)
    gl.uniform4fv(u.uCardClips, clips)
    gl.uniform4fv(u.uCardParams, params)
    gl.uniform2fv(u.uCardPointers, pointers)
    gl.uniform4fv(u.uGuardBoxes, guards)

    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
