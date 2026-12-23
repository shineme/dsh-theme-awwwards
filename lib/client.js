window.__ModuleLoader__.load({id:`dsh-theme-awwwards`,factory:require=>{var module={exports:{}};var exports=module.exports;Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});let e=require("@deepseek-ai/dsh-client-store"),t=require("react"),n=require("react/jsx-runtime");const r={panelTitle:`Awwwards Studio`,studioBadge:`WEBGL 2 · GLASS · KINETIC UI`,studioSubtitle:`Layered edge-lit WebGL 2 hero cards, frosted spotlight Bento modules, liquid capsule navigation, and spatial choreography.`,dockAriaLabel:`Floating glass dock`,dockConversation:`Chat`,dockStudio:`Awwwards Studio`,dockPlugins:`Plugins`,dockStats:`Failover Stats`,dockCyclePalette:`Cycle Palette`,dockToggleMode:`Toggle Light / Dark`,dockToggleSidebar:`Toggle Sidebar`,tabAll:`All Modules`,tabMetrics:`Live Metrics`,tabTasks:`Focus Tasks`,tabSystem:`Shader Lab`,aggregateAction:`Aggregate Stack`,scatterAction:`Expand Grid`,replayAwakening:`Replay Awakening`,keepLit:`Keep Lit`,keepLitActive:`Lit Preview On`,hero1Eyebrow:`HERO 01 · DATA AWAKENING`,hero1Title:`Inference Pulse`,hero1Subtitle:`Real-time token velocity, routing health, and seamless shader telemetry.`,hero1MetricLabel:`Tokens / min`,hero1LatencyLabel:`P50 Latency`,hero1UptimeLabel:`Availability`,hero1ExpandBtn:`Inspect Telemetry`,hero1CollapseBtn:`Close Detail`,hero1DetailTitle:`Expanded Telemetry Breakdown`,hero1DetailNote:`Expanded smoothly from the card anchor via FLIP geometry while preserving the layered WebGL 2 illumination beneath.`,hero2Eyebrow:`HERO 02 · BORDER BEAM · SPATIAL`,hero2Title:`Today's Tasks`,hero2Subtitle:`Click to expand spatially into a 4-column task canvas while surrounding modules step back.`,hero2Badge:`8 Active`,hero2OpenTasksBtn:`Expand Task Board`,tasksModalTitle:`Today's Tasks — Spatial Board`,tasksModalSubtitle:`4 cards per row on desktop with automatic wrap, staggered reveal, and natural path retraction on close.`,tasksCloseBtn:`Retract`,taskStatusDone:`Done`,taskStatusActive:`In Progress`,taskStatusQueued:`Queued`,dragHint:`Drag any module freely across rows & columns · Click flip cards for 3D chart view`,flipHint:`Click to flip 180°`,flipBackHint:`Flip to summary`,cardThroughputTitle:`Stream Velocity`,cardThroughputSub:`Rolling 12-window throughput curve`,cardCacheTitle:`Context Reuse`,cardCacheSub:`Prefix KV hit rate by turn depth`,cardFailoverTitle:`Route Resilience`,cardFailoverSub:`Primary vs backup recovery distribution`,cardLatencyTitle:`Frame Budget`,cardLatencySub:`WebGL 2 single-pass render timing`,settingsTitle:`Awwwards Theme & Shader Studio`,settingsDesc:`Tune the 5-layer WebGL 2 hover illumination, exterior dot field, colliding palettes, and global kinetic surfaces in real time.`,openStudioBtn:`Open Bento Dashboard`,toggleThemeEnabled:`Enable Awwwards Theme`,toggleDockVisible:`Floating Glass Dock`,toggleLiquidNav:`Liquid Sidebar Capsule`,toggleSpotlightTilt:`Card Spotlight & 3D Tilt`,toggleColorScheme:`Appearance`,modeLight:`Light`,modeDark:`Dark`,paletteSectionTitle:`Colliding-Hue Palettes`,slidersSectionTitle:`Live WebGL 2 Parameters`,resetBtn:`Reset`,sliderIntensity:`Intensity`,sliderHueWidth:`Hue width`,sliderDotReach:`Dot reach`,sliderFlow:`Flow`,sliderTextGuard:`Text guard`,patternRings:`Rings`,patternLattice:`Lattice`,patternWaves:`Waves`,patternArms:`Arms`,bestOnDark:`Dark-tuned`,bestOnLight:`Light-tuned`},i={en:r,zh:{panelTitle:`Awwwards 视觉工坊`,studioBadge:`WEBGL 2 · 液态玻璃 · 动效架构`,studioSubtitle:`WebGL 2 五层边缘光效 Hero 卡片、磨砂聚光 Bento 模块、液态玻璃胶囊导航与空间编排。`,dockAriaLabel:`底部悬浮玻璃停靠栏`,dockConversation:`对话`,dockStudio:`视觉工坊`,dockPlugins:`插件`,dockStats:`容灾统计`,dockCyclePalette:`切换撞色配色`,dockToggleMode:`切换深色 / 浅色`,dockToggleSidebar:`收起 / 展开侧边栏`,tabAll:`全部模块`,tabMetrics:`数据唤醒`,tabTasks:`今日任务`,tabSystem:`着色器调参`,aggregateAction:`一键聚合`,scatterAction:`弹性散开`,replayAwakening:`重播数据唤醒`,keepLit:`常亮预览`,keepLitActive:`预览常亮中`,hero1Eyebrow:`HERO 01 · 数据唤醒`,hero1Title:`实时推理脉动`,hero1Subtitle:`核心指标从零缓动递增、趋势线自左向右绘制，下方运行五层 WebGL 2 边缘流光。`,hero1MetricLabel:`每分钟 Token`,hero1LatencyLabel:`P50 延迟`,hero1UptimeLabel:`服务可用率`,hero1ExpandBtn:`原位展开详情`,hero1CollapseBtn:`收回详情`,hero1DetailTitle:`展开态实时遥测明细`,hero1DetailNote:`通过 FLIP 几何变换从卡片原位平滑放大展开，关闭时沿原路径自然收回。`,hero2Eyebrow:`HERO 02 · 边缘流光 · 空间展开`,hero2Title:`今日任务`,hero2Subtitle:`点击卡片从原位空间展开为 4 列横向任务面板，周围模块同步退让、背景柔化。`,hero2Badge:`8 项任务`,hero2OpenTasksBtn:`展开今日任务面板`,tasksModalTitle:`今日任务 · 空间展开面板`,tasksModalSubtitle:`单行横向排列 4 个任务卡片，超出 4 个自动折行，关闭时沿原路径丝滑收回。`,tasksCloseBtn:`收回面板`,taskStatusDone:`已完成`,taskStatusActive:`进行中`,taskStatusQueued:`待开始`,dragHint:`按住任意 Bento 模块可跨行跨列自由拖拽 · 点击卡片可 3D 翻转查看详细图表`,flipHint:`点击 3D 翻转`,flipBackHint:`翻回指标面`,cardThroughputTitle:`流式吞吐曲线`,cardThroughputSub:`最近 12 窗口实时输出速率`,cardCacheTitle:`上下文命中率`,cardCacheSub:`多轮对话前缀缓存分布`,cardFailoverTitle:`路由韧性监控`,cardFailoverSub:`主模型与备用链路切换占比`,cardLatencyTitle:`帧率与渲染预算`,cardLatencySub:`WebGL 2 单通道片元着色器耗时`,settingsTitle:`Awwwards 主题与着色器控制台`,settingsDesc:`实时调节五层悬停光效、外围公式点阵、6 组撞色配色与全局液态玻璃动效，所见即所得。`,openStudioBtn:`打开视觉工坊面板`,toggleThemeEnabled:`启用 Awwwards 主题`,toggleDockVisible:`底部玻璃停靠栏`,toggleLiquidNav:`左侧液态玻璃胶囊`,toggleSpotlightTilt:`卡片聚光与 3D 倾斜`,toggleColorScheme:`外观模式`,modeLight:`浅色`,modeDark:`深色`,paletteSectionTitle:`6 组撞色配色方案`,slidersSectionTitle:`WebGL 2 光效实时滑块`,resetBtn:`重置`,sliderIntensity:`光效强度`,sliderHueWidth:`色相宽度`,sliderDotReach:`点阵范围`,sliderFlow:`流动速度`,sliderTextGuard:`文字区减弱`,patternRings:`同心环`,patternLattice:`晶格`,patternWaves:`波纹`,patternArms:`旋臂`,bestOnDark:`深色推荐`,bestOnLight:`浅色推荐`},ja:{...r,panelTitle:`Awwwards スタジオ`,dockAriaLabel:`フローティングガラスドック`,dockConversation:`チャット`,dockStudio:`スタジオ`,dockPlugins:`プラグイン`,dockStats:`フェイルオーバー統計`,dockCyclePalette:`パレット切替`,dockToggleMode:`ライト / ダーク切替`,dockToggleSidebar:`サイドバー切替`,tabAll:`すべて`,tabMetrics:`メトリクス`,tabTasks:`今日のタスク`,tabSystem:`シェーダー調整`,aggregateAction:`一括集約`,scatterAction:`グリッド展開`,replayAwakening:`覚醒アニメ再生`,keepLit:`常時点灯`,keepLitActive:`常時点灯中`,hero2Title:`今日のタスク`,hero2OpenTasksBtn:`タスクボードを展開`,tasksCloseBtn:`閉じる`,settingsTitle:`Awwwards テーマ & シェーダー設定`,openStudioBtn:`ダッシュボードを開く`,resetBtn:`リセット`,sliderIntensity:`強度`,sliderHueWidth:`色相幅`,sliderDotReach:`ドット範囲`,sliderFlow:`フロー速度`,sliderTextGuard:`テキスト保護`,modeLight:`ライト`,modeDark:`ダーク`},es:{...r,panelTitle:`Awwwards Studio`,dockAriaLabel:`Dock flotante de vidrio`,dockConversation:`Chat`,dockPlugins:`Complementos`,dockCyclePalette:`Cambiar paleta`,dockToggleMode:`Cambiar claro / oscuro`,dockToggleSidebar:`Alternar barra lateral`,aggregateAction:`Apilar tarjetas`,scatterAction:`Restaurar cuadrícula`,hero2Title:`Tareas de hoy`,tasksCloseBtn:`Contraer`,resetBtn:`Restablecer`,modeLight:`Claro`,modeDark:`Oscuro`},fr:{...r,panelTitle:`Awwwards Studio`,dockAriaLabel:`Dock flottant en verre`,dockConversation:`Discussion`,dockPlugins:`Extensions`,dockCyclePalette:`Changer de palette`,dockToggleMode:`Basculer clair / sombre`,dockToggleSidebar:`Basculer le panneau`,aggregateAction:`Empiler en 3D`,scatterAction:`Déployer la grille`,hero2Title:`Tâches du jour`,tasksCloseBtn:`Réduire`,resetBtn:`Réinitialiser`,modeLight:`Clair`,modeDark:`Sombre`},de:{...r,panelTitle:`Awwwards Studio`,dockAriaLabel:`Schwebendes Glas-Dock`,dockConversation:`Chat`,dockPlugins:`Plugins`,dockCyclePalette:`Palette wechseln`,dockToggleMode:`Hell / Dunkel wechseln`,dockToggleSidebar:`Seitenleiste umschalten`,aggregateAction:`Karten stapeln`,scatterAction:`Raster herstellen`,hero2Title:`Heutige Aufgaben`,tasksCloseBtn:`Einklappen`,resetBtn:`Zurücksetzen`,modeLight:`Hell`,modeDark:`Dunkel`},ru:{...r,panelTitle:`Awwwards Студия`,dockAriaLabel:`Плавающий стеклянный док`,dockConversation:`Чат`,dockPlugins:`Плагины`,dockCyclePalette:`Сменить палитру`,dockToggleMode:`Светлая / тёмная тема`,dockToggleSidebar:`Боковая панель`,aggregateAction:`Собрать стопку`,scatterAction:`Развернуть сетку`,hero2Title:`Задачи на сегодня`,tasksCloseBtn:`Свернуть`,resetBtn:`Сброс`,modeLight:`Светлая`,modeDark:`Тёмная`},pt:{...r,panelTitle:`Awwwards Studio`,dockAriaLabel:`Dock flutuante de vidro`,dockConversation:`Chat`,dockPlugins:`Plugins`,dockCyclePalette:`Alternar paleta`,dockToggleMode:`Alternar claro / escuro`,dockToggleSidebar:`Alternar barra lateral`,aggregateAction:`Empilhar cartões`,scatterAction:`Expandir grade`,hero2Title:`Tarefas de hoje`,tasksCloseBtn:`Recolher`,resetBtn:`Redefinir`,modeLight:`Claro`,modeDark:`Escuro`}},a=Object.freeze({rings:0,lattice:1,waves:2,arms:3}),o=`aurora`,s=Object.freeze({intensity:75,hueWidth:60,dotReach:150,flow:100,textGuard:55}),c=Object.freeze([{key:`intensity`,min:0,max:100,step:1,unit:`%`},{key:`hueWidth`,min:20,max:120,step:1,unit:`px`},{key:`dotReach`,min:40,max:260,step:2,unit:`px`},{key:`flow`,min:0,max:200,step:1,unit:`%`},{key:`textGuard`,min:0,max:100,step:1,unit:`%`}]);function l(e){let t=e.startsWith(`#`)?e.slice(1):e,n=Number.parseInt(t,16);return Object.freeze([(n>>16&255)/255,(n>>8&255)/255,(n&255)/255])}function u(e){return Object.freeze({...e,stain:l(e.stainHex),hueA:l(e.hueAHex),hueB:l(e.hueBHex),bright:l(e.brightHex),dotPatternIndex:a[e.dotPattern]})}const d=Object.freeze([u({id:`lagoon`,label:`Lagoon`,stainHex:`#082f55`,hueAHex:`#28c8ff`,hueBHex:`#ff785a`,brightHex:`#ffdcb4`,dotPattern:`lattice`,bestOn:`dark`}),u({id:`aurora`,label:`Aurora`,stainHex:`#16236e`,hueAHex:`#508cff`,hueBHex:`#ff6eb4`,brightHex:`#ffbe8c`,dotPattern:`rings`,bestOn:`dark`}),u({id:`halo`,label:`Halo`,stainHex:`#47160a`,hueAHex:`#ff963c`,hueBHex:`#ff4f8f`,brightHex:`#ffe178`,dotPattern:`arms`,bestOn:`dark`}),u({id:`spark`,label:`Spark`,stainHex:`#26106e`,hueAHex:`#8c64ff`,hueBHex:`#ffc86e`,brightHex:`#ffebaa`,dotPattern:`lattice`,bestOn:`light`}),u({id:`frost`,label:`Frost`,stainHex:`#063c3a`,hueAHex:`#50dcaf`,hueBHex:`#4a8cff`,brightHex:`#b4f096`,dotPattern:`waves`,bestOn:`light`}),u({id:`citrus`,label:`Citrus`,stainHex:`#2b0f5c`,hueAHex:`#aa5aff`,hueBHex:`#beff5a`,brightHex:`#f0ffbe`,dotPattern:`arms`,bestOn:`light`})]),f=Object.freeze({lagoon:d[0],aurora:d[1],halo:d[2],spark:d[3],frost:d[4],citrus:d[5]});function p(e){return e.paletteId!==`aurora`||e.tuning.intensity!==s.intensity||e.tuning.hueWidth!==s.hueWidth||e.tuning.dotReach!==s.dotReach||e.tuning.flow!==s.flow||e.tuning.textGuard!==s.textGuard}const m=`dsh-theme-awwwards:state:v1`;function h(e){let t=(e,t,n,r)=>typeof e!=`number`||!Number.isFinite(e)?t:Math.min(r,Math.max(n,Math.round(e)));return{intensity:t(e?.intensity,s.intensity,0,100),hueWidth:t(e?.hueWidth,s.hueWidth,20,120),dotReach:t(e?.dotReach,s.dotReach,40,260),flow:t(e?.flow,s.flow,0,200),textGuard:t(e?.textGuard,s.textGuard,0,100)}}function g(e){return typeof e==`string`&&Object.hasOwn(f,e)}function _(){let e={enabled:!0,dockVisible:!0,liquidNavEnabled:!0,spotlightTiltEnabled:!0,paletteId:o,tuning:{...s},previewLit:!1};if(typeof localStorage>`u`)return e;try{let t=localStorage.getItem(m);if(t===null)return e;let n=JSON.parse(t);return{enabled:typeof n.enabled==`boolean`?n.enabled:!0,dockVisible:typeof n.dockVisible==`boolean`?n.dockVisible:!0,liquidNavEnabled:typeof n.liquidNavEnabled==`boolean`?n.liquidNavEnabled:!0,spotlightTiltEnabled:typeof n.spotlightTiltEnabled==`boolean`?n.spotlightTiltEnabled:!0,paletteId:g(n.paletteId)?n.paletteId:o,tuning:h(n.tuning),previewLit:!1}}catch{return e}}function v(e){if(!(typeof localStorage>`u`))try{let{previewLit:t,...n}=e;localStorage.setItem(m,JSON.stringify(n))}catch{}}function y(){let t=(0,e.createSnapshotStore)(_()),n=280,r=(e,n=!0)=>{let r=e(t.getSnapshot());t.set(r),n&&v(r)};return{store:t,setEnabled(e){r(t=>({...t,enabled:e}))},setDockVisible(e){r(t=>({...t,dockVisible:e}))},setLiquidNavEnabled(e){r(t=>({...t,liquidNavEnabled:e}))},setSpotlightTiltEnabled(e){r(t=>({...t,spotlightTiltEnabled:e}))},setPalette(e,t=`manual`){n=t===`auto`?700:280,r(n=>({...n,paletteId:e,previewLit:t===`manual`?!0:n.previewLit}))},setTuningValue(e,t){let n=c.find(t=>t.key===e),i=n===void 0?t:Math.min(n.max,Math.max(n.min,t));r(t=>({...t,previewLit:!0,tuning:{...t.tuning,[e]:i}}))},setPreviewLit(e){r(t=>t.previewLit===e?t:{...t,previewLit:e},!1)},resetShader(){n=280,r(e=>({...e,paletteId:o,tuning:{...s}}))},getLastPaletteTransitionMs(){return n}}}function b(e,t,n){let r=e.createShader(t);if(r===null)throw Error(`WebGL2 createShader failed`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??`unknown shader compile error`;throw e.deleteShader(r),Error(`WebGL2 shader compile failed: ${t}`)}return r}function x(e){let t=b(e,e.VERTEX_SHADER,`#version 300 es
precision highp float;
void main() {
  vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`),n=b(e,e.FRAGMENT_SHADER,`#version 300 es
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
uniform vec4 uCardRects[4];
uniform vec4 uCardClips[4];
uniform vec4 uCardParams[4]; // x: radius, y: hover, z: pointerActive, w: guardCount
uniform vec2 uCardPointers[4];
uniform vec4 uGuardBoxes[16];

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

  for (int i = 0; i < 4; i++) {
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
      for (int g = 0; g < 4; g++) {
        if (g >= guardCount) break;
        vec4 gRect = uGuardBoxes[i * 4 + g];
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
`),r=e.createProgram();if(r===null)throw e.deleteShader(t),e.deleteShader(n),Error(`WebGL2 createProgram failed`);if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getProgramInfoLog(r)??`unknown link error`;throw e.deleteProgram(r),Error(`WebGL2 program link failed: ${t}`)}return r}function S(e){let t=1-e;return 1-t*t*t}function C(e){return e<.5?4*e*e*e:1-(-2*e+2)**3/2}function w(){return typeof CSS>`u`||typeof CSS.supports!=`function`?2:CSS.supports(`corner-shape`,`superellipse(1.5)`)||CSS.supports(`corner-shape`,`superellipse(1.25)`)?2.38:2}function T(e,t,n){if(n<=0)return e;let r=t>=e?.16:.32,i=e+(t-e)*(1-Math.exp(-n/r));return Math.abs(t-i)<8e-4?t:i}function E(e,t,n,r){return r||t<=0||n<=0?e:(e+n/100*t/33.6)%1}var D=class{canvas=null;gl=null;program=null;vao=null;uniforms={};cards=new Map;rafId=null;lastTimestamp=0;loop=0;isDark=!0;reducedMotion=!1;cornerExp=2;enabled=!0;state;prevPalette;nextPalette;paletteBlend=1;paletteBlendDurationMs=280;paletteBlendMode=`manual`;needsFrame=!1;disposed=!1;resizeObserver=null;reducedMotionMedia=null;disposers=[];constructor(e,t){this.state=e,this.isDark=t,this.enabled=e.enabled,this.prevPalette=f[e.paletteId],this.nextPalette=this.prevPalette,this.cornerExp=w()}get ready(){return this.gl!==null&&this.program!==null}mount(){if(this.disposed||typeof document>`u`||typeof window>`u`)return!1;if(this.canvas!==null)return this.ready;let e=document.createElement(`canvas`);e.setAttribute(`data-awwwards-webgl-canvas`,`true`),e.setAttribute(`aria-hidden`,`true`),e.style.position=`fixed`,e.style.inset=`0`,e.style.width=`100%`,e.style.height=`100%`,e.style.pointerEvents=`none`,e.style.zIndex=`0`,e.style.display=`block`;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,premultipliedAlpha:!0});if(t===null)return document.body.setAttribute(`data-awwwards-webgl`,`fallback`),!1;try{let n=x(t),r=t.createVertexArray();this.canvas=e,this.gl=t,this.program=n,this.vao=r;for(let e of`uViewport.uDpr.uLoop.uIsDark.uCornerExp.uIntensity.uHueWidth.uDotReach.uTextGuard.uPrevStain.uPrevHueA.uPrevHueB.uPrevBright.uPrevDotPattern.uNextStain.uNextHueA.uNextHueB.uNextBright.uNextDotPattern.uPaletteBlend.uCardCount.uCardRects.uCardClips.uCardParams.uCardPointers.uGuardBoxes`.split(`.`))this.uniforms[e]=t.getUniformLocation(n,e)}catch{return document.body.setAttribute(`data-awwwards-webgl`,`fallback`),!1}if(document.body.prepend(e),document.body.setAttribute(`data-awwwards-webgl`,`ready`),this.reducedMotionMedia=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null,this.reducedMotion=this.reducedMotionMedia?.matches===!0,this.reducedMotionMedia!==null){let e=this.reducedMotionMedia,t=()=>{this.reducedMotion=e.matches,this.requestDraw()};e.addEventListener(`change`,t),this.disposers.push(()=>{e.removeEventListener(`change`,t)})}let n=()=>{this.syncCanvasSize(),this.measureCards(),this.requestDraw()};return window.addEventListener(`resize`,n,{passive:!0}),window.addEventListener(`scroll`,this.handleScroll,{passive:!0,capture:!0}),window.addEventListener(`pointermove`,this.handlePointerMove,{passive:!0}),window.addEventListener(`pointerleave`,this.handlePointerLeave,{passive:!0}),this.disposers.push(()=>{window.removeEventListener(`resize`,n),window.removeEventListener(`scroll`,this.handleScroll,!0),window.removeEventListener(`pointermove`,this.handlePointerMove),window.removeEventListener(`pointerleave`,this.handlePointerLeave)}),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(()=>{this.measureCards(),this.requestDraw()})),this.syncCanvasSize(),this.measureCards(),this.requestDraw(),!0}setDarkMode(e){this.isDark!==e&&(this.isDark=e,this.requestDraw())}setState(e,t=280){let n=this.state.paletteId;this.state=e,this.enabled=e.enabled,this.canvas!==null&&(this.canvas.style.display=this.enabled?`block`:`none`),n!==e.paletteId&&(this.prevPalette=this.getInterpolatedPalette(),this.nextPalette=f[e.paletteId],this.paletteBlend=0,this.paletteBlendDurationMs=t,this.paletteBlendMode=t>=500?`auto`:`manual`),this.syncPreviewTargets(),this.requestDraw()}registerCard(e){let t=this.cards.get(e.id);t!==void 0&&this.resizeObserver?.unobserve(t.reg.element);let n={reg:e,rect:[0,0,0,0],clip:[0,0,typeof window<`u`?window.innerWidth:1280,typeof window<`u`?window.innerHeight:800],radius:e.radius??32,hover:this.state.previewLit||e.forceLit===!0?1:0,targetHover:this.state.previewLit||e.forceLit===!0?1:0,pointer:[0,0],pointerActive:0,targetPointerActive:0,guards:[],visible:!1};return this.cards.set(e.id,n),this.resizeObserver?.observe(e.element),this.measureCards(),this.requestDraw(),()=>{this.cards.get(e.id)===n&&(this.resizeObserver?.unobserve(e.element),this.cards.delete(e.id),this.requestDraw())}}notifyLayoutChange(){this.measureCards(),this.requestDraw()}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null);for(let e of this.disposers)e();this.disposers.length=0,this.resizeObserver?.disconnect(),this.resizeObserver=null,this.cards.clear(),this.gl!==null&&(this.program!==null&&this.gl.deleteProgram(this.program),this.vao!==null&&this.gl.deleteVertexArray(this.vao)),this.program=null,this.vao=null,this.gl=null,this.canvas!==null&&(this.canvas.remove(),this.canvas=null),typeof document<`u`&&document.body.removeAttribute(`data-awwwards-webgl`)}getInterpolatedPalette(){if(this.paletteBlend>=.999)return this.nextPalette;let e=this.paletteBlendMode===`auto`?C(this.paletteBlend):S(this.paletteBlend),t=(t,n)=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e,t[2]+(n[2]-t[2])*e];return{...this.nextPalette,stain:t(this.prevPalette.stain,this.nextPalette.stain),hueA:t(this.prevPalette.hueA,this.nextPalette.hueA),hueB:t(this.prevPalette.hueB,this.nextPalette.hueB),bright:t(this.prevPalette.bright,this.nextPalette.bright)}}syncPreviewTargets(){for(let e of this.cards.values())(this.state.previewLit||e.reg.forceLit===!0)&&e.pointer[0]===0&&e.pointer[1]===0&&(e.pointer=[e.rect[0]+e.rect[2]*.65,e.rect[1]+e.rect[3]*.35])}handleScroll=()=>{this.measureCards(),this.requestDraw()};handlePointerMove=e=>{if(!this.enabled)return;let t=e.clientX,n=e.clientY,r=!1;for(let e of this.cards.values()){if(!e.visible)continue;let[i,a,o,s]=e.rect,c=t>=i&&t<=i+o&&n>=a&&n<=a+s,l=t>=i-140&&t<=i+o+140&&n>=a-140&&n<=a+s+140,u=c||this.state.previewLit||e.reg.forceLit===!0?1:0,d=c||l?1:0;(c||l)&&(e.pointer=[t,n],r=!0),e.targetHover!==u&&(e.targetHover=u,r=!0),e.targetPointerActive!==d&&(e.targetPointerActive=d,r=!0)}r&&this.requestDraw()};handlePointerLeave=()=>{let e=!1;for(let t of this.cards.values()){let n=this.state.previewLit||t.reg.forceLit===!0?1:0;(t.targetHover!==n||t.targetPointerActive!==0)&&(t.targetHover=n,t.targetPointerActive=0,e=!0)}e&&this.requestDraw()};syncCanvasSize(){if(this.canvas===null||this.gl===null||typeof window>`u`)return;let e=Math.min(window.devicePixelRatio||1,2),t=Math.max(1,Math.round(window.innerWidth*e)),n=Math.max(1,Math.round(window.innerHeight*e));(this.canvas.width!==t||this.canvas.height!==n)&&(this.canvas.width=t,this.canvas.height=n,this.gl.viewport(0,0,t,n))}measureCards(){if(typeof window>`u`)return;let e=window.innerWidth,t=window.innerHeight;for(let n of this.cards.values()){let r=n.reg.element;if(!r.isConnected){n.visible=!1;continue}let i=r.getBoundingClientRect();if(i.width<=1||i.height<=1||i.bottom<-300||i.top>t+300||i.right<-300||i.left>e+300){n.visible=!1;continue}if(n.visible=!0,n.rect=[i.left,i.top,i.width,i.height],n.reg.radius!==void 0)n.radius=n.reg.radius;else{let e=Number.parseFloat(getComputedStyle(r).borderTopLeftRadius);n.radius=Number.isFinite(e)&&e>0?e:32}let a=n.reg.clipElement?.();if(a!=null&&a.isConnected){let e=a.getBoundingClientRect();n.clip=[e.left,e.top,e.width,e.height]}else n.clip=[0,0,e,t];n.pointer[0]===0&&n.pointer[1]===0&&(n.pointer=[i.left+i.width*.65,i.top+i.height*.35]);let o=n.reg.guardElements?.()??[],s=[];for(let e of o){if(s.length>=4)break;if(!e.isConnected)continue;let t=e.getBoundingClientRect();t.width>0&&t.height>0&&s.push([t.left,t.top,t.width,t.height])}n.guards=s}}requestDraw(){this.disposed||this.gl===null||(this.needsFrame=!0,this.rafId===null&&(this.lastTimestamp=performance.now(),this.rafId=requestAnimationFrame(this.tick)))}tick=e=>{if(this.rafId=null,this.disposed||this.gl===null)return;let t=Math.min(Math.max(e-this.lastTimestamp,0),64),n=t/1e3;if(this.lastTimestamp=e,!this.enabled){this.gl.clearColor(0,0,0,0),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.needsFrame=!1;return}let r=!1;for(let e of this.cards.values()){if(!e.visible)continue;let t=this.state.previewLit||e.reg.forceLit===!0?1:e.targetHover;e.hover=T(e.hover,t,n),e.pointerActive=T(e.pointerActive,e.targetPointerActive,n),(e.hover>.001||t>0||Math.abs(e.pointerActive-e.targetPointerActive)>.002)&&(r=!0)}this.paletteBlend<1&&(this.paletteBlend=Math.min(1,this.paletteBlend+t/Math.max(this.paletteBlendDurationMs,1)),this.paletteBlend<1&&(r=!0)),r&&(this.loop=E(this.loop,n,this.state.tuning.flow,this.reducedMotion)),this.renderFrame(),this.needsFrame=!1,r&&(!this.reducedMotion||this.isAnyCardEasing()||this.paletteBlend<1)&&(this.rafId=requestAnimationFrame(this.tick))};isAnyCardEasing(){for(let e of this.cards.values()){if(!e.visible)continue;let t=this.state.previewLit||e.reg.forceLit===!0?1:e.targetHover;if(Math.abs(e.hover-t)>.001||Math.abs(e.pointerActive-e.targetPointerActive)>.002)return!0}return!1}renderFrame(){let e=this.gl,t=this.program;if(e===null||t===null||this.canvas===null)return;this.syncCanvasSize();let n=Math.min(window.devicePixelRatio||1,2);e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);let r=[];for(let e of this.cards.values())if(e.visible&&(r.push(e),r.length>=4))break;if(r.length===0)return;e.useProgram(t),this.vao!==null&&e.bindVertexArray(this.vao);let i=this.uniforms;e.uniform2f(i.uViewport,window.innerWidth,window.innerHeight),e.uniform1f(i.uDpr,n),e.uniform1f(i.uLoop,this.loop),e.uniform1f(i.uIsDark,+!!this.isDark),e.uniform1f(i.uCornerExp,this.cornerExp),e.uniform1f(i.uIntensity,this.state.tuning.intensity/100),e.uniform1f(i.uHueWidth,this.state.tuning.hueWidth),e.uniform1f(i.uDotReach,this.state.tuning.dotReach),e.uniform1f(i.uTextGuard,this.state.tuning.textGuard/100);let a=this.paletteBlendMode===`auto`?C(this.paletteBlend):S(this.paletteBlend);e.uniform3fv(i.uPrevStain,this.prevPalette.stain),e.uniform3fv(i.uPrevHueA,this.prevPalette.hueA),e.uniform3fv(i.uPrevHueB,this.prevPalette.hueB),e.uniform3fv(i.uPrevBright,this.prevPalette.bright),e.uniform1i(i.uPrevDotPattern,this.prevPalette.dotPatternIndex),e.uniform3fv(i.uNextStain,this.nextPalette.stain),e.uniform3fv(i.uNextHueA,this.nextPalette.hueA),e.uniform3fv(i.uNextHueB,this.nextPalette.hueB),e.uniform3fv(i.uNextBright,this.nextPalette.bright),e.uniform1i(i.uNextDotPattern,this.nextPalette.dotPatternIndex),e.uniform1f(i.uPaletteBlend,a);let o=new Float32Array(16),s=new Float32Array(16),c=new Float32Array(16),l=new Float32Array(8),u=new Float32Array(64);for(let e=0;e<r.length;e+=1){let t=r[e];o.set(t.rect,e*4),s.set(t.clip,e*4),c[e*4]=t.radius,c[e*4+1]=t.hover,c[e*4+2]=t.pointerActive,c[e*4+3]=t.guards.length,l[e*2]=t.pointer[0],l[e*2+1]=t.pointer[1];for(let n=0;n<t.guards.length;n+=1)u.set(t.guards[n],(e*4+n)*4)}e.uniform1i(i.uCardCount,r.length),e.uniform4fv(i.uCardRects,o),e.uniform4fv(i.uCardClips,s),e.uniform4fv(i.uCardParams,c),e.uniform2fv(i.uCardPointers,l),e.uniform4fv(i.uGuardBoxes,u),e.drawArrays(e.TRIANGLES,0,3)}};const O=Object.freeze({"--dsw-alias-bg-base":{light:`#ececf0`,dark:`#08080d`},"--dsw-alias-bg-layer-1":{light:`#ffffff`,dark:`#191823`},"--dsw-alias-bg-layer-2":{light:`#f8f8fb`,dark:`#13121c`},"--dsw-alias-bg-module-platform":{light:`rgba(20, 20, 40, 0.045)`,dark:`rgba(34, 33, 47, 0.72)`},"--dsw-alias-settings-card-fill":{light:`rgba(255, 255, 255, 0.76)`,dark:`rgba(25, 24, 35, 0.78)`},"--dsw-alias-settings-card-stroke":{light:`rgba(20, 20, 40, 0.06)`,dark:`rgba(255, 255, 255, 0.085)`},"--dsw-alias-border-l1":{light:`rgba(20, 20, 40, 0.05)`,dark:`rgba(255, 255, 255, 0.06)`},"--dsw-alias-border-l2":{light:`rgba(20, 20, 40, 0.075)`,dark:`rgba(255, 255, 255, 0.085)`},"--dsw-alias-border-l3":{light:`rgba(20, 20, 40, 0.10)`,dark:`rgba(255, 255, 255, 0.11)`},"--dsw-alias-border-l4":{light:`rgba(20, 20, 40, 0.12)`,dark:`rgba(255, 255, 255, 0.13)`},"--dsw-alias-state-business-primary":{light:`#4176e6`,dark:`#508cff`},"--dsw-specific-sidebar-fill":{light:`rgba(244, 245, 250, 0.84)`,dark:`rgba(13, 13, 21, 0.84)`}}),k=`dsh-theme-awwwards-global-skin`,A=3.8;function ee(e){if(typeof document>`u`)return{setFlags:()=>{},dispose:()=>{}};let t=document.getElementById(k);t===null&&(t=document.createElement(`style`),t.id=k,t.textContent=`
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
`,document.head.appendChild(t));let n=!0,r=!0,i=null,a=new Map,o=null,s=e=>{e!==null&&(e.style.setProperty(`--aww-rx`,`0deg`),e.style.setProperty(`--aww-ry`,`0deg`),e.style.setProperty(`--aww-spot-alpha`,`0`))},c=e=>{if(!n||!r)return;let t=(e.target instanceof Element?e.target:null)?.closest(`[data-awwwards-spotlight-card="true"]`)??null;if(i!==t&&(s(i),i=t),t===null)return;let a=t.getBoundingClientRect();if(a.width<=0||a.height<=0)return;let o=e.clientX-a.left,c=e.clientY-a.top,l=Math.max(-1,Math.min(1,o/a.width*2-1)),u=(-Math.max(-1,Math.min(1,c/a.height*2-1))*A).toFixed(2),d=(l*A).toFixed(2);t.style.setProperty(`--aww-mx`,`${o.toFixed(1)}px`),t.style.setProperty(`--aww-my`,`${c.toFixed(1)}px`),t.style.setProperty(`--aww-rx`,`${u}deg`),t.style.setProperty(`--aww-ry`,`${d}deg`),t.style.setProperty(`--aww-spot-alpha`,`1`)},l=()=>{s(i),i=null},u=()=>{if(!n){for(let e of a.values())e();a.clear();return}if(document.querySelectorAll(`[data-awwwards-dashboard-hero="true"]`).length>0){for(let e of a.values())e();a.clear();return}let t=document.querySelector(`[data-slot="main"], main`),r=t===null?[]:Array.from(t.querySelectorAll(`section, [data-card], article`)).filter(e=>{if(e.hasAttribute(`data-awwwards-no-auto`))return!1;let t=e.getBoundingClientRect();return t.width>=260&&t.height>=120&&t.height<=680}).slice(0,2),i=new Set(r);for(let[e,t]of a)i.has(e)||(t(),a.delete(e));let o=0;for(let n of r){if(o+=1,a.has(n))continue;let r=`native-hero-${String(o)}-${Math.random().toString(36).slice(2,7)}`,i=e.registerCard({id:r,element:n,clipElement:()=>t,guardElements:()=>[n]});a.set(n,()=>{i()})}},d=()=>{o===null&&(o=setTimeout(()=>{o=null,u()},180))};window.addEventListener(`pointermove`,c,{passive:!0}),window.addEventListener(`pointerleave`,l,{passive:!0});let f=typeof MutationObserver<`u`?new MutationObserver(d):null;f?.observe(document.body,{childList:!0,subtree:!0});let p=(e,t)=>{n=e,r=t,document.body.setAttribute(`data-awwwards-theme`,e?`on`:`off`),document.body.setAttribute(`data-awwwards-spotlight`,e&&t?`on`:`off`),(!e||!t)&&(s(i),i=null),u()};return p(!0,!0),{setFlags:p,dispose(){o!==null&&clearTimeout(o),f?.disconnect(),window.removeEventListener(`pointermove`,c),window.removeEventListener(`pointerleave`,l),s(i);for(let e of a.values())e();a.clear(),t?.remove(),document.body.removeAttribute(`data-awwwards-theme`),document.body.removeAttribute(`data-awwwards-spotlight`)}}}const j=`[aria-current="page"], [aria-selected="true"]`;function te(){return typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches}function M(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();return{left:n.left-r.left+t.scrollLeft,top:n.top-r.top+t.scrollTop,width:n.width,height:n.height}}function N(){if(typeof document>`u`)return{setEnabled:()=>{},refresh:()=>{},dispose:()=>{}};let e=!0,t=new Map,n=!1,r=e=>{let n=t.get(e);n!==void 0&&(n.anim?.cancel(),n.trailAnim?.cancel(),n.capsule.remove(),n.trail.remove(),t.delete(e))},i=e=>{let n=e.querySelector(j);if(n===null||n.offsetWidth<=0||n.offsetHeight<=0){let n=t.get(e);n!==void 0&&(n.capsule.style.opacity=`0`,n.lastActive=null);return}let r=t.get(e);if(r===void 0){getComputedStyle(e).position===`static`&&(e.style.position=`relative`);let n=document.createElement(`div`);n.className=`aww-liquid-capsule`,n.setAttribute(`aria-hidden`,`true`);let i=document.createElement(`div`);i.className=`aww-liquid-trail`,i.setAttribute(`aria-hidden`,`true`),e.prepend(i),e.prepend(n),r={container:e,capsule:n,trail:i,lastRect:null,lastActive:null},t.set(e,r)}let i=M(n,e),a=getComputedStyle(n).borderRadius,o=a&&a!==`0px`?a:`12px`;r.capsule.style.opacity=`1`,r.capsule.style.borderRadius=o;let s=r.lastRect,c=r.lastActive!==n;r.lastActive=n,r.lastRect=i;let l=te();if(s===null||!c||l||typeof r.capsule.animate!=`function`){r.capsule.style.transform=`translate3d(${i.left.toFixed(1)}px, ${i.top.toFixed(1)}px, 0)`,r.capsule.style.width=`${i.width.toFixed(1)}px`,r.capsule.style.height=`${i.height.toFixed(1)}px`;return}let u=i.left-s.left,d=i.top-s.top,f=Math.hypot(u,d);if(f<2&&Math.abs(i.width-s.width)<2&&Math.abs(i.height-s.height)<2)return;let p=Math.abs(u)>=Math.abs(d),m=Math.min(.45,f/260),h=p?Math.min(s.left,i.left)+Math.abs(u)*.14:s.left+u*.52,g=p?s.top+d*.52:Math.min(s.top,i.top)+Math.abs(d)*.14,_=p?Math.max(s.width,i.width)+Math.min(Math.abs(u)*.62,120):i.width*(1-m*.14),v=p?i.height*(1-m*.18):Math.max(s.height,i.height)+Math.min(Math.abs(d)*.62,110),y=i.left+(p?Math.sign(u)*Math.min(4,Math.abs(u)*.06):0),b=i.top+(p?0:Math.sign(d)*Math.min(4,Math.abs(d)*.06));r.anim?.cancel(),r.anim=r.capsule.animate([{transform:`translate3d(${s.left.toFixed(1)}px, ${s.top.toFixed(1)}px, 0)`,width:`${s.width.toFixed(1)}px`,height:`${s.height.toFixed(1)}px`},{transform:`translate3d(${h.toFixed(1)}px, ${g.toFixed(1)}px, 0)`,width:`${_.toFixed(1)}px`,height:`${v.toFixed(1)}px`,offset:.42},{transform:`translate3d(${y.toFixed(1)}px, ${b.toFixed(1)}px, 0)`,width:`${i.width.toFixed(1)}px`,height:`${i.height.toFixed(1)}px`,offset:.78},{transform:`translate3d(${i.left.toFixed(1)}px, ${i.top.toFixed(1)}px, 0)`,width:`${i.width.toFixed(1)}px`,height:`${i.height.toFixed(1)}px`}],{duration:460,easing:`cubic-bezier(0.22, 1, 0.36, 1)`,fill:`forwards`}),r.capsule.style.transform=`translate3d(${i.left.toFixed(1)}px, ${i.top.toFixed(1)}px, 0)`,r.capsule.style.width=`${i.width.toFixed(1)}px`,r.capsule.style.height=`${i.height.toFixed(1)}px`;let x=Math.min(s.left,i.left),S=Math.min(s.top,i.top),C=p?Math.abs(u)+i.width:Math.max(s.width,i.width)*.72,w=p?Math.max(s.height,i.height)*.72:Math.abs(d)+i.height;r.trailAnim?.cancel(),r.trailAnim=r.trail.animate([{opacity:0,transform:`translate3d(${s.left.toFixed(1)}px, ${s.top.toFixed(1)}px, 0)`,width:`${s.width.toFixed(1)}px`,height:`${s.height.toFixed(1)}px`},{opacity:.75,transform:`translate3d(${x.toFixed(1)}px, ${S.toFixed(1)}px, 0)`,width:`${C.toFixed(1)}px`,height:`${w.toFixed(1)}px`,offset:.35},{opacity:0,transform:`translate3d(${i.left.toFixed(1)}px, ${i.top.toFixed(1)}px, 0)`,width:`${i.width.toFixed(1)}px`,height:`${i.height.toFixed(1)}px`}],{duration:420,easing:`cubic-bezier(0.22, 1, 0.36, 1)`,fill:`none`})},a=()=>{if(n=!1,!e){for(let e of[...t.keys()])r(e);return}let a=new Set,o=document.querySelectorAll(`nav, [role="tablist"]`);for(let e of o)e.hasAttribute(`data-awwwards-no-liquid`)||e.querySelector(j)!==null&&(a.add(e),i(e));for(let e of[...t.keys()])(!e.isConnected||!a.has(e))&&r(e)},o=()=>{n||(n=!0,requestAnimationFrame(a))},s=typeof MutationObserver<`u`?new MutationObserver(o):null;return s?.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`aria-current`,`aria-selected`,`class`]}),window.addEventListener(`resize`,o,{passive:!0}),o(),{setEnabled(t){e=t,o()},refresh:o,dispose(){s?.disconnect(),window.removeEventListener(`resize`,o);for(let e of[...t.keys()])r(e)}}}function P(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`)if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=P(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n);return r}function F(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=P(e))&&(r&&(r+=` `),r+=t);return r}var I={dockDivider:`XD8oDa_dockDivider`,dockItemWrap:`XD8oDa_dockItemWrap`,dockTooltip:`XD8oDa_dockTooltip`,dockShell:`XD8oDa_dockShell`,dockButton:`XD8oDa_dockButton`,dockBar:`XD8oDa_dockBar`,dockButtonActive:`XD8oDa_dockButtonActive`,dockActiveDot:`XD8oDa_dockActiveDot`};function L(e,t,n){if(e===null||n)return{scale:1,shiftX:0,liftY:0};let r=t-e,i=Math.exp(-(r*r)/13448),a=1+.48*i,o=-10*i;return{scale:a,shiftX:Math.sin(Math.max(-1,Math.min(1,r/(82*1.4)))*Math.PI*.5)*12*Math.exp(-(r*r)/(82*1.6*2*(82*1.6))),liftY:o}}function R(){return(0,n.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,n.jsx)(`path`,{d:`M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.4A8.5 8.5 0 1 1 21 12Z`})})}function z(){return(0,n.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,n.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`9`,rx:`2.5`}),(0,n.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`5`,rx:`2`}),(0,n.jsx)(`rect`,{x:`14`,y:`12`,width:`7`,height:`9`,rx:`2.5`}),(0,n.jsx)(`rect`,{x:`3`,y:`16`,width:`7`,height:`5`,rx:`2`})]})}function B(){return(0,n.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,n.jsx)(`path`,{d:`M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83`}),(0,n.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3.2`})]})}function V(){return(0,n.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,n.jsx)(`path`,{d:`M4 19h16M7 16v-5M12 16V7M17 16v-8`})})}function H({paletteId:e}){let t=d.find(t=>t.id===e)??d[1];return(0,n.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[(0,n.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`,stroke:`currentColor`,strokeWidth:`1.6`}),(0,n.jsx)(`circle`,{cx:`9.2`,cy:`10.2`,r:`2.3`,fill:t.hueAHex}),(0,n.jsx)(`circle`,{cx:`14.8`,cy:`10.5`,r:`2.3`,fill:t.hueBHex}),(0,n.jsx)(`circle`,{cx:`12`,cy:`14.8`,r:`2.0`,fill:t.brightHex})]})}function ne(){return(0,n.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,n.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`}),(0,n.jsx)(`path`,{d:`M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4`})]})}function U(){return(0,n.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,n.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`16`,rx:`3`}),(0,n.jsx)(`path`,{d:`M9 4v16`})]})}function W(e){let{t:r,useThemeState:i,usePanelInfo:a,selectPanel:o,toggleSidebar:s,toggleColorScheme:c,cyclePalette:l,hasPanel:u,dashboardPanelId:d}=e,f=i(e=>e.enabled),p=i(e=>e.dockVisible),m=i(e=>e.paletteId),h=a(e=>e.activePanelId),[g,_]=(0,t.useState)(null),v=(0,t.useRef)({}),y=(0,t.useCallback)(e=>{_(e.clientX)},[]),b=(0,t.useCallback)(()=>{_(null)},[]);if(!f||!p)return null;let x=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=[{id:`conversation`,labelKey:`dockConversation`,active:h===null,icon:(0,n.jsx)(R,{}),onClick:()=>{o(null)}},{id:d,labelKey:`dockStudio`,active:String(h)===d,icon:(0,n.jsx)(z,{}),onClick:()=>{o(d)}}];return u(`plugins`)&&S.push({id:`plugins`,labelKey:`dockPlugins`,active:String(h)===`plugins`,icon:(0,n.jsx)(B,{}),onClick:()=>{o(`plugins`)}}),u(`llm-failover-stats`)&&S.push({id:`llm-failover-stats`,labelKey:`dockStats`,active:String(h)===`llm-failover-stats`,icon:(0,n.jsx)(V,{}),onClick:()=>{o(`llm-failover-stats`)}}),S.push({id:`palette`,labelKey:`dockCyclePalette`,dividerBefore:!0,icon:(0,n.jsx)(H,{paletteId:m}),onClick:l},{id:`color-scheme`,labelKey:`dockToggleMode`,icon:(0,n.jsx)(ne,{}),onClick:c},{id:`sidebar`,labelKey:`dockToggleSidebar`,icon:(0,n.jsx)(U,{}),onClick:s}),(0,n.jsx)(`div`,{className:I.dockShell,"data-awwwards-dock":`true`,children:(0,n.jsx)(`div`,{className:I.dockBar,role:`toolbar`,"aria-label":r(`dockAriaLabel`),onMouseMove:y,onMouseLeave:b,children:S.map(e=>{let t=v.current[e.id]??null,i=`translate3d(0px, 0px, 0) scale(1)`;if(t!==null&&g!==null){let e=t.getBoundingClientRect(),{scale:n,shiftX:r,liftY:a}=L(g,e.left+e.width*.5,x);i=`translate3d(${r.toFixed(2)}px, ${a.toFixed(2)}px, 0) scale(${n.toFixed(3)})`}return(0,n.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`8px`},children:[e.dividerBefore?(0,n.jsx)(`span`,{className:I.dockDivider,"aria-hidden":`true`}):null,(0,n.jsxs)(`div`,{ref:t=>{v.current[e.id]=t},className:I.dockItemWrap,style:{transform:i},children:[(0,n.jsx)(`span`,{className:I.dockTooltip,children:r(e.labelKey)}),(0,n.jsx)(`button`,{type:`button`,"aria-label":r(e.labelKey),"aria-pressed":e.active,className:F(I.dockButton,e.active&&I.dockButtonActive),onClick:e.onClick,children:e.icon}),e.active?(0,n.jsx)(`span`,{className:I.dockActiveDot,"aria-hidden":`true`}):null]})]},e.id)})})})}var G={heroSheet:`_0EtpLG_heroSheet`,awwBackdropIn:`_0EtpLG_awwBackdropIn`,heroEyebrow:`_0EtpLG_heroEyebrow`,flipFace:`_0EtpLG_flipFace`,tabBar:`_0EtpLG_tabBar`,tabBtn:`_0EtpLG_tabBtn`,bentoCellDragging:`_0EtpLG_bentoCellDragging`,paletteSwatches:`_0EtpLG_paletteSwatches`,pageTitle:`_0EtpLG_pageTitle`,studioBodyGrid:`_0EtpLG_studioBodyGrid`,sliderInput:`_0EtpLG_sliderInput`,eyebrowDot:`_0EtpLG_eyebrowDot`,eyebrowPill:`_0EtpLG_eyebrowPill`,cornerAcrylicBtn:`_0EtpLG_cornerAcrylicBtn`,detailMetricsGrid:`_0EtpLG_detailMetricsGrid`,header:`_0EtpLG_header`,paletteCardActive:`_0EtpLG_paletteCardActive`,bentoCellSpan2:`_0EtpLG_bentoCellSpan2`,flipFaceBack:`_0EtpLG_flipFaceBack`,bentoGrid:`_0EtpLG_bentoGrid`,taskStatusActive:`_0EtpLG_taskStatusActive`,studioTitleGroup:`_0EtpLG_studioTitleGroup`,bentoSectionHeader:`_0EtpLG_bentoSectionHeader`,bentoCell:`_0EtpLG_bentoCell`,heroTaskChip:`_0EtpLG_heroTaskChip`,studioHeader:`_0EtpLG_studioHeader`,flipStageFlipped:`_0EtpLG_flipStageFlipped`,dragHintText:`_0EtpLG_dragHintText`,taskStatusDone:`_0EtpLG_taskStatusDone`,tabBtnActive:`_0EtpLG_tabBtnActive`,awwDrawLine:`_0EtpLG_awwDrawLine`,expansionPanel:`_0EtpLG_expansionPanel`,taskCardTitle:`_0EtpLG_taskCardTitle`,studioPanel:`_0EtpLG_studioPanel`,togglesRow:`_0EtpLG_togglesRow`,awwCardAwaken:`_0EtpLG_awwCardAwaken`,heroGrid:`_0EtpLG_heroGrid`,flipStage:`_0EtpLG_flipStage`,awwTaskReveal:`_0EtpLG_awwTaskReveal`,heroTaskChipTitle:`_0EtpLG_heroTaskChipTitle`,bentoTiltWrap:`_0EtpLG_bentoTiltWrap`,expansionBackdrop:`_0EtpLG_expansionBackdrop`,taskStatusBadge:`_0EtpLG_taskStatusBadge`,studioTitle:`_0EtpLG_studioTitle`,kpiLabel:`_0EtpLG_kpiLabel`,resetBtn:`_0EtpLG_resetBtn`,sparklineWrap:`_0EtpLG_sparklineWrap`,sparklineSvg:`_0EtpLG_sparklineSvg`,actionBtnPrimary:`_0EtpLG_actionBtnPrimary`,paletteNameRow:`_0EtpLG_paletteNameRow`,kpiValue:`_0EtpLG_kpiValue`,headerControls:`_0EtpLG_headerControls`,paletteName:`_0EtpLG_paletteName`,heroTitle:`_0EtpLG_heroTitle`,paletteMeta:`_0EtpLG_paletteMeta`,sliderValue:`_0EtpLG_sliderValue`,toggleChip:`_0EtpLG_toggleChip`,container:`_0EtpLG_container`,sliderRow:`_0EtpLG_sliderRow`,bentoCardSub:`_0EtpLG_bentoCardSub`,miniBar:`_0EtpLG_miniBar`,toggleChipOn:`_0EtpLG_toggleChipOn`,slidersList:`_0EtpLG_slidersList`,awwFadeIn:`_0EtpLG_awwFadeIn`,actionBtn:`_0EtpLG_actionBtn`,bentoFooterRow:`_0EtpLG_bentoFooterRow`,tasksGridFourCol:`_0EtpLG_tasksGridFourCol`,kpiBox:`_0EtpLG_kpiBox`,heroTaskChipMeta:`_0EtpLG_heroTaskChipMeta`,bentoCellAggregated:`_0EtpLG_bentoCellAggregated`,heroCard:`_0EtpLG_heroCard`,sparklinePath:`_0EtpLG_sparklinePath`,bentoBigMetric:`_0EtpLG_bentoBigMetric`,heroTopRow:`_0EtpLG_heroTopRow`,pageScroll:`_0EtpLG_pageScroll`,toggleDot:`_0EtpLG_toggleDot`,heroTaskPreviewGrid:`_0EtpLG_heroTaskPreviewGrid`,kpiRow:`_0EtpLG_kpiRow`,taskCard:`_0EtpLG_taskCard`,paletteCard:`_0EtpLG_paletteCard`,sliderName:`_0EtpLG_sliderName`,containerReceded:`_0EtpLG_containerReceded`,pageSubtitle:`_0EtpLG_pageSubtitle`,bentoGridAggregated:`_0EtpLG_bentoGridAggregated`,headerTitles:`_0EtpLG_headerTitles`,bentoCardTop:`_0EtpLG_bentoCardTop`,expansionHeader:`_0EtpLG_expansionHeader`,miniBars:`_0EtpLG_miniBars`,heroSubtitle:`_0EtpLG_heroSubtitle`,taskStatusQueued:`_0EtpLG_taskStatusQueued`,taskCardMeta:`_0EtpLG_taskCardMeta`,bentoDelta:`_0EtpLG_bentoDelta`,paletteGrid:`_0EtpLG_paletteGrid`,swatchDot:`_0EtpLG_swatchDot`,bentoCardTitle:`_0EtpLG_bentoCardTitle`,sparklineArea:`_0EtpLG_sparklineArea`,sectionLabel:`_0EtpLG_sectionLabel`};const re={intensity:`sliderIntensity`,hueWidth:`sliderHueWidth`,dotReach:`sliderDotReach`,flow:`sliderFlow`,textGuard:`sliderTextGuard`},ie={rings:`patternRings`,lattice:`patternLattice`,waves:`patternWaves`,arms:`patternArms`};function ae(e){let{t,state:r,controller:i,isDark:a,onToggleColorScheme:o,onOpenStudio:s,showFeatureToggles:l=!0}=e,u=p(r);return(0,n.jsxs)(`section`,{className:G.studioPanel,"data-awwwards-no-auto":`true`,"aria-label":t(`settingsTitle`),children:[(0,n.jsxs)(`div`,{className:G.studioHeader,children:[(0,n.jsxs)(`div`,{className:G.studioTitleGroup,children:[(0,n.jsx)(`h3`,{className:G.studioTitle,children:t(`settingsTitle`)}),u?(0,n.jsx)(`button`,{type:`button`,className:G.resetBtn,"data-testid":`shader-reset-btn`,onClick:()=>{i.resetShader()},children:t(`resetBtn`)}):null]}),(0,n.jsxs)(`div`,{className:G.togglesRow,children:[(0,n.jsxs)(`button`,{type:`button`,className:F(G.toggleChip,r.previewLit&&G.toggleChipOn),onClick:()=>{i.setPreviewLit(!r.previewLit)},"aria-pressed":r.previewLit,children:[(0,n.jsx)(`span`,{className:G.toggleDot,"aria-hidden":`true`}),r.previewLit?t(`keepLitActive`):t(`keepLit`)]}),(0,n.jsxs)(`button`,{type:`button`,className:G.toggleChip,onClick:o,children:[t(`toggleColorScheme`),`: `,t(a?`modeDark`:`modeLight`)]}),s?(0,n.jsx)(`button`,{type:`button`,className:F(G.actionBtn,G.actionBtnPrimary),onClick:s,children:t(`openStudioBtn`)}):null]})]}),l?(0,n.jsxs)(`div`,{className:G.togglesRow,children:[(0,n.jsxs)(`button`,{type:`button`,className:F(G.toggleChip,r.enabled&&G.toggleChipOn),"aria-pressed":r.enabled,onClick:()=>{i.setEnabled(!r.enabled)},children:[(0,n.jsx)(`span`,{className:G.toggleDot,"aria-hidden":`true`}),t(`toggleThemeEnabled`)]}),(0,n.jsxs)(`button`,{type:`button`,className:F(G.toggleChip,r.dockVisible&&G.toggleChipOn),"aria-pressed":r.dockVisible,onClick:()=>{i.setDockVisible(!r.dockVisible)},children:[(0,n.jsx)(`span`,{className:G.toggleDot,"aria-hidden":`true`}),t(`toggleDockVisible`)]}),(0,n.jsxs)(`button`,{type:`button`,className:F(G.toggleChip,r.liquidNavEnabled&&G.toggleChipOn),"aria-pressed":r.liquidNavEnabled,onClick:()=>{i.setLiquidNavEnabled(!r.liquidNavEnabled)},children:[(0,n.jsx)(`span`,{className:G.toggleDot,"aria-hidden":`true`}),t(`toggleLiquidNav`)]}),(0,n.jsxs)(`button`,{type:`button`,className:F(G.toggleChip,r.spotlightTiltEnabled&&G.toggleChipOn),"aria-pressed":r.spotlightTiltEnabled,onClick:()=>{i.setSpotlightTiltEnabled(!r.spotlightTiltEnabled)},children:[(0,n.jsx)(`span`,{className:G.toggleDot,"aria-hidden":`true`}),t(`toggleSpotlightTilt`)]})]}):null,(0,n.jsxs)(`div`,{className:G.studioBodyGrid,children:[(0,n.jsxs)(`div`,{children:[(0,n.jsx)(`div`,{className:G.sectionLabel,children:t(`paletteSectionTitle`)}),(0,n.jsx)(`div`,{className:G.paletteGrid,role:`radiogroup`,"aria-label":t(`paletteSectionTitle`),children:d.map(e=>{let a=r.paletteId===e.id;return(0,n.jsxs)(`button`,{type:`button`,role:`radio`,"aria-checked":a,"data-palette-id":e.id,className:F(G.paletteCard,a&&G.paletteCardActive),onClick:()=>{i.setPalette(e.id,`manual`)},children:[(0,n.jsxs)(`div`,{className:G.paletteSwatches,"aria-hidden":`true`,children:[(0,n.jsx)(`span`,{className:G.swatchDot,style:{background:e.stainHex}}),(0,n.jsx)(`span`,{className:G.swatchDot,style:{background:e.hueAHex}}),(0,n.jsx)(`span`,{className:G.swatchDot,style:{background:e.hueBHex}}),(0,n.jsx)(`span`,{className:G.swatchDot,style:{background:e.brightHex}})]}),(0,n.jsxs)(`div`,{className:G.paletteNameRow,children:[(0,n.jsx)(`span`,{className:G.paletteName,children:e.label}),(0,n.jsx)(`span`,{className:G.paletteMeta,children:t(ie[e.dotPattern])})]})]},e.id)})})]}),(0,n.jsxs)(`div`,{children:[(0,n.jsx)(`div`,{className:G.sectionLabel,children:t(`slidersSectionTitle`)}),(0,n.jsx)(`div`,{className:G.slidersList,children:c.map(e=>{let a=r.tuning[e.key],o=t(re[e.key]),s=`aww-slider-${e.key}`;return(0,n.jsxs)(`label`,{className:G.sliderRow,htmlFor:s,children:[(0,n.jsx)(`span`,{className:G.sliderName,children:o}),(0,n.jsx)(`input`,{id:s,type:`range`,className:G.sliderInput,min:e.min,max:e.max,step:e.step,value:a,"aria-label":o,onPointerDown:()=>{i.setPreviewLit(!0)},onChange:t=>{i.setTuningValue(e.key,Number(t.target.value))}}),(0,n.jsxs)(`span`,{className:G.sliderValue,"data-testid":`slider-value-${e.key}`,children:[a,e.unit]})]},e.key)})})]})]})]})}const K=`theme-awwwards`;function q(){return(0,n.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,n.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`9`,rx:`2.5`}),(0,n.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`5`,rx:`2`}),(0,n.jsx)(`rect`,{x:`14`,y:`12`,width:`7`,height:`9`,rx:`2.5`}),(0,n.jsx)(`rect`,{x:`3`,y:`16`,width:`7`,height:`5`,rx:`2`})]})}const oe=[{id:`throughput`,titleKey:`cardThroughputTitle`,subKey:`cardThroughputSub`,valueTarget:148.6,suffix:` t/s`,decimals:1,delta:`+18.4%`,span2:!0,bars:[36,48,52,61,58,74,69,82,79,91,88,96]},{id:`cache`,titleKey:`cardCacheTitle`,subKey:`cardCacheSub`,valueTarget:92.4,suffix:`%`,decimals:1,delta:`+6.2%`,bars:[64,71,75,81,86,89,92]},{id:`failover`,titleKey:`cardFailoverTitle`,subKey:`cardFailoverSub`,valueTarget:99.94,suffix:`%`,decimals:2,delta:`0 drops`,bars:[98,99,100,99,100,100,100]},{id:`frame-budget`,titleKey:`cardLatencyTitle`,subKey:`cardLatencySub`,valueTarget:1.8,suffix:` ms`,decimals:1,delta:`60 fps`,span2:!0,bars:[28,32,26,24,29,25,22,24,21,23,20,22]}],se=[{id:`t1`,title:`Audit multi-provider failover queue`,tag:`Routing`,eta:`09:30`,status:`done`},{id:`t2`,title:`Calibrate WebGL 2 Aurora hue blend`,tag:`Shader`,eta:`10:15`,status:`done`},{id:`t3`,title:`Verify superellipse corner parity`,tag:`Surface`,eta:`11:00`,status:`active`},{id:`t4`,title:`Benchmark 8×8 Bayer dither at 2× DPR`,tag:`GPU`,eta:`13:30`,status:`active`},{id:`t5`,title:`Tune FLIP spring physics for Bento drag`,tag:`Motion`,eta:`14:45`,status:`active`},{id:`t6`,title:`Review refusal-fallback one-shot logs`,tag:`Safety`,eta:`15:20`,status:`queued`},{id:`t7`,title:`Validate light-mode paper tint contrast`,tag:`Theme`,eta:`16:10`,status:`queued`},{id:`t8`,title:`Ship standalone plugin release bundle`,tag:`Release`,eta:`17:00`,status:`queued`}];function J(){return typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches}function Y(e,n,r){let[i,a]=(0,t.useState)(()=>J()?e:0);return(0,t.useEffect)(()=>{if(J()||typeof requestAnimationFrame!=`function`){a(e);return}let t=0,r=performance.now();a(0);let i=o=>{let s=Math.min(1,(o-r)/n);a(e*(1-(1-s)**3)),s<1&&(t=requestAnimationFrame(i))};return t=requestAnimationFrame(i),()=>{cancelAnimationFrame(t)}},[e,n,r]),i}function X(e,t,n=!1){if(t===null||J()||typeof e.animate!=`function`)return null;let r=e.getBoundingClientRect();if(r.width<=0||r.height<=0)return null;let i=t.left+t.width*.5-(r.left+r.width*.5),a=t.top+t.height*.5-(r.top+r.height*.5),o=Math.max(.2,t.width/r.width),s=Math.max(.2,t.height/r.height),c={transform:`translate3d(${i.toFixed(1)}px, ${a.toFixed(1)}px, 0) scale(${o.toFixed(3)}, ${s.toFixed(3)})`,opacity:.45},l={transform:`translate3d(0px, 0px, 0) scale(1, 1)`,opacity:1};return e.animate(n?[l,c]:[c,l],{duration:n?280:420,easing:n?`cubic-bezier(0.4, 0, 0.2, 1)`:`cubic-bezier(0.22, 1, 0.36, 1)`,fill:`none`})}function Z(e){let{t:r,useThemeState:i,useTheme:a,controller:o,engine:s,toggleColorScheme:c}=e,l=i(e=>e),u=a(e=>e.active.colorScheme===`dark`),d=(0,t.useRef)(null),f=(0,t.useRef)(null),p=(0,t.useRef)(null),m=(0,t.useRef)(null),h=(0,t.useRef)(null),[g,_]=(0,t.useState)(`all`),[v,y]=(0,t.useState)(0),[b,x]=(0,t.useState)(!1),[S,C]=(0,t.useState)(null),w=(0,t.useRef)(null),[T,E]=(0,t.useState)(!1),[D,O]=(0,t.useState)(null),k=(0,t.useRef)(null),[A,ee]=(0,t.useState)(oe),[j,te]=(0,t.useState)(()=>new Set),[M,N]=(0,t.useState)(!1),P=(0,t.useRef)(null),I=(0,t.useRef)({}),L=(0,t.useRef)(new Map),[R,z]=(0,t.useState)(null),B=(0,t.useRef)(null);(0,t.useEffect)(()=>{let e=[];return f.current!==null&&e.push(s.registerCard({id:`dashboard-hero-1`,element:f.current,radius:32,clipElement:()=>d.current,guardElements:()=>p.current?[p.current]:[]})),m.current!==null&&e.push(s.registerCard({id:`dashboard-hero-2`,element:m.current,radius:32,clipElement:()=>d.current,guardElements:()=>h.current?[h.current]:[]})),()=>{for(let t of e)t()}},[s,g]),(0,t.useEffect)(()=>{s.notifyLayoutChange()},[s,g,M,b,T]),(0,t.useLayoutEffect)(()=>{b&&w.current!==null&&X(w.current,S,!1)},[b,S]),(0,t.useLayoutEffect)(()=>{T&&k.current!==null&&X(k.current,D,!1)},[T,D]);let V=(0,t.useCallback)(()=>{C(f.current?.getBoundingClientRect()??null),x(!0)},[]),H=(0,t.useCallback)(()=>{let e=w.current,t=f.current?.getBoundingClientRect()??S,n=e?X(e,t,!0):null;n===null?x(!1):n.onfinish=()=>{x(!1)}},[S]),ne=(0,t.useCallback)(()=>{O(m.current?.getBoundingClientRect()??null),E(!0)},[]),U=(0,t.useCallback)(()=>{let e=k.current,t=m.current?.getBoundingClientRect()??D,n=e?X(e,t,!0):null;n===null?E(!1):n.onfinish=()=>{E(!1)}},[D]),W=(0,t.useCallback)(()=>{let e=new Map;for(let t of A){let n=I.current[t.id];n!=null&&e.set(t.id,n.getBoundingClientRect())}L.current=e},[A]);(0,t.useLayoutEffect)(()=>{let e=L.current;if(e.size===0||J()){L.current=new Map;return}for(let t of A){if(R?.id===t.id)continue;let n=I.current[t.id],r=e.get(t.id);if(n==null||r===void 0)continue;let i=n.getBoundingClientRect(),a=r.left-i.left,o=r.top-i.top;Math.abs(a)<1&&Math.abs(o)<1||typeof n.animate==`function`&&n.animate([{transform:`translate3d(${a.toFixed(1)}px, ${o.toFixed(1)}px, 0)`},{transform:`translate3d(0px, 0px, 0)`}],{duration:460,easing:`cubic-bezier(0.22, 1.18, 0.36, 1)`})}L.current=new Map},[A,M,R?.id]);let re=(0,t.useCallback)(()=>{W(),N(e=>!e)},[W]),ie=(0,t.useCallback)((e,t)=>{if(!(t.button!==0||M)&&(B.current={id:e,pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,moved:!1},typeof t.currentTarget.setPointerCapture==`function`))try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}},[M]),K=(0,t.useCallback)((e,t)=>{let n=B.current;if(n===null||n.id!==e)return;let r=t.clientX-n.startX,i=t.clientY-n.startY;if(!n.moved&&Math.hypot(r,i)>=6&&(n.moved=!0),n.moved){z({id:e,dx:r,dy:i});for(let r of A){if(r.id===e)continue;let i=I.current[r.id];if(i==null)continue;let a=i.getBoundingClientRect();if(t.clientX>=a.left&&t.clientX<=a.right&&t.clientY>=a.top&&t.clientY<=a.bottom){W(),ee(t=>{let n=t.findIndex(t=>t.id===e),i=t.findIndex(e=>e.id===r.id);if(n<0||i<0||n===i)return t;let a=[...t],[o]=a.splice(n,1);return a.splice(i,0,o),a}),n.startX=t.clientX,n.startY=t.clientY,z({id:e,dx:0,dy:0});break}}}},[A,W]),q=(0,t.useCallback)(e=>{let t=B.current;if(t===null||t.id!==e)return;let n=t.moved;B.current=null,z(null),n||te(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),Z=Y(48920,1100,v),Q=Y(142,950,v),$=Y(99.98,1200,v),ce=(0,t.useCallback)((e,t)=>{if(!M)return;let n=e*10,r=(e-(t-1)*.5)*14,i=(e-(t-1)*.5)*3.8,a=.94-e*.03;return`translate3d(${r.toFixed(1)}px, ${n.toFixed(1)}px, ${(-e*32).toFixed(0)}px) scale(${a.toFixed(3)}) rotateZ(${i.toFixed(2)}deg)`},[M]),le=g===`all`||g===`metrics`||g===`tasks`,ue=g===`all`||g===`metrics`,de=g===`all`||g===`system`,fe=(0,t.useMemo)(()=>[{id:`all`,label:r(`tabAll`)},{id:`metrics`,label:r(`tabMetrics`)},{id:`tasks`,label:r(`tabTasks`)},{id:`system`,label:r(`tabSystem`)}],[r]),pe=b||T;return(0,n.jsxs)(`div`,{ref:d,className:G.pageScroll,"data-awwwards-dashboard":`true`,children:[(0,n.jsxs)(`div`,{className:F(G.container,pe&&G.containerReceded),children:[(0,n.jsxs)(`header`,{className:G.header,children:[(0,n.jsxs)(`div`,{className:G.headerTitles,children:[(0,n.jsxs)(`span`,{className:G.eyebrowPill,children:[(0,n.jsx)(`span`,{className:G.eyebrowDot,"aria-hidden":`true`}),r(`studioBadge`)]}),(0,n.jsx)(`h1`,{className:G.pageTitle,children:r(`panelTitle`)}),(0,n.jsx)(`p`,{className:G.pageSubtitle,children:r(`studioSubtitle`)})]}),(0,n.jsxs)(`div`,{className:G.headerControls,children:[(0,n.jsx)(`div`,{className:G.tabBar,role:`tablist`,"aria-label":r(`panelTitle`),children:fe.map(e=>(0,n.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":g===e.id,className:F(G.tabBtn,g===e.id&&G.tabBtnActive),onClick:()=>{_(e.id)},children:e.label},e.id))}),(0,n.jsx)(`button`,{type:`button`,className:G.actionBtn,onClick:()=>{y(e=>e+1)},children:r(`replayAwakening`)}),(0,n.jsx)(`button`,{type:`button`,"data-testid":`aggregate-toggle-btn`,className:F(G.actionBtn,M&&G.actionBtnPrimary),onClick:re,children:r(M?`scatterAction`:`aggregateAction`)})]})]}),le?(0,n.jsxs)(`div`,{className:G.heroGrid,children:[(0,n.jsx)(`article`,{ref:f,className:G.heroCard,"data-awwwards-hero":`true`,"data-awwwards-dashboard-hero":`true`,"data-testid":`hero-card-1`,children:(0,n.jsxs)(`div`,{className:G.heroSheet,children:[(0,n.jsxs)(`div`,{className:G.heroTopRow,children:[(0,n.jsxs)(`div`,{ref:p,children:[(0,n.jsx)(`div`,{className:G.heroEyebrow,children:r(`hero1Eyebrow`)}),(0,n.jsx)(`h2`,{className:G.heroTitle,children:r(`hero1Title`)}),(0,n.jsx)(`p`,{className:G.heroSubtitle,children:r(`hero1Subtitle`)})]}),(0,n.jsx)(`button`,{type:`button`,className:G.cornerAcrylicBtn,"data-testid":`hero1-expand-btn`,onClick:V,children:r(`hero1ExpandBtn`)})]}),(0,n.jsxs)(`div`,{className:G.kpiRow,children:[(0,n.jsxs)(`div`,{className:G.kpiBox,children:[(0,n.jsx)(`span`,{className:G.kpiValue,children:Math.round(Z).toLocaleString()}),(0,n.jsx)(`span`,{className:G.kpiLabel,children:r(`hero1MetricLabel`)})]}),(0,n.jsxs)(`div`,{className:G.kpiBox,children:[(0,n.jsxs)(`span`,{className:G.kpiValue,children:[Math.round(Q),` ms`]}),(0,n.jsx)(`span`,{className:G.kpiLabel,children:r(`hero1LatencyLabel`)})]}),(0,n.jsxs)(`div`,{className:G.kpiBox,children:[(0,n.jsxs)(`span`,{className:G.kpiValue,children:[$.toFixed(2),`%`]}),(0,n.jsx)(`span`,{className:G.kpiLabel,children:r(`hero1UptimeLabel`)})]})]}),(0,n.jsx)(`div`,{className:G.sparklineWrap,children:(0,n.jsxs)(`svg`,{className:G.sparklineSvg,viewBox:`0 0 360 56`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[(0,n.jsxs)(`defs`,{children:[(0,n.jsxs)(`linearGradient`,{id:`awwSparkGrad`,x1:`0%`,y1:`0%`,x2:`100%`,y2:`0%`,children:[(0,n.jsx)(`stop`,{offset:`0%`,stopColor:`#508cff`}),(0,n.jsx)(`stop`,{offset:`55%`,stopColor:`#ff6eb4`}),(0,n.jsx)(`stop`,{offset:`100%`,stopColor:`#ffbe8c`})]}),(0,n.jsxs)(`linearGradient`,{id:`awwSparkFill`,x1:`0%`,y1:`0%`,x2:`0%`,y2:`100%`,children:[(0,n.jsx)(`stop`,{offset:`0%`,stopColor:`#508cff`,stopOpacity:`0.28`}),(0,n.jsx)(`stop`,{offset:`100%`,stopColor:`#508cff`,stopOpacity:`0`})]})]}),(0,n.jsx)(`path`,{className:G.sparklineArea,d:`M4 46 C38 42, 58 26, 94 31 C132 36, 152 15, 194 20 C236 25, 258 9, 298 14 C324 17, 342 8, 356 6 L356 54 L4 54 Z`}),(0,n.jsx)(`path`,{className:G.sparklinePath,d:`M4 46 C38 42, 58 26, 94 31 C132 36, 152 15, 194 20 C236 25, 258 9, 298 14 C324 17, 342 8, 356 6`})]},`spark-${String(v)}`)})]})}),(0,n.jsx)(`article`,{ref:m,className:G.heroCard,"data-awwwards-hero":`true`,"data-awwwards-dashboard-hero":`true`,"data-awwwards-beam":`true`,"data-testid":`hero-card-2`,children:(0,n.jsxs)(`div`,{className:G.heroSheet,children:[(0,n.jsxs)(`div`,{className:G.heroTopRow,children:[(0,n.jsxs)(`div`,{ref:h,children:[(0,n.jsx)(`div`,{className:G.heroEyebrow,children:r(`hero2Eyebrow`)}),(0,n.jsx)(`h2`,{className:G.heroTitle,children:r(`hero2Title`)}),(0,n.jsx)(`p`,{className:G.heroSubtitle,children:r(`hero2Subtitle`)})]}),(0,n.jsx)(`button`,{type:`button`,className:G.cornerAcrylicBtn,"data-testid":`hero2-expand-tasks-btn`,onClick:ne,children:r(`hero2OpenTasksBtn`)})]}),(0,n.jsx)(`div`,{className:G.heroTaskPreviewGrid,children:se.slice(0,4).map(e=>(0,n.jsxs)(`div`,{className:G.heroTaskChip,children:[(0,n.jsx)(`span`,{className:G.heroTaskChipTitle,children:e.title}),(0,n.jsxs)(`span`,{className:G.heroTaskChipMeta,children:[e.tag,` · `,e.eta]})]},e.id))})]})})]}):null,ue?(0,n.jsxs)(`section`,{"aria-label":r(`tabMetrics`),children:[(0,n.jsx)(`div`,{className:G.bentoSectionHeader,children:(0,n.jsx)(`span`,{className:G.dragHintText,children:r(`dragHint`)})}),(0,n.jsx)(`div`,{ref:P,className:F(G.bentoGrid,M&&G.bentoGridAggregated),"data-aggregated":M?`true`:`false`,style:{marginTop:10},children:A.map((e,t)=>{let i=R?.id===e.id,a=j.has(e.id),o=ce(t,A.length),s={animationDelay:`${String(t*70)}ms`,transform:i?`translate3d(${R.dx.toFixed(1)}px, ${R.dy.toFixed(1)}px, 40px) scale(1.045)`:o,transition:i?`none`:`transform 520ms cubic-bezier(0.22, 1.2, 0.36, 1)`,zIndex:i?40:M?A.length-t:void 0};return(0,n.jsx)(`div`,{ref:t=>{I.current[e.id]=t},className:F(G.bentoCell,e.span2&&!M&&G.bentoCellSpan2,M&&G.bentoCellAggregated,i&&G.bentoCellDragging),style:s,"data-testid":`bento-card-${e.id}`,"data-flipped":a?`true`:`false`,onPointerDown:t=>{ie(e.id,t)},onPointerMove:t=>{K(e.id,t)},onPointerUp:()=>{q(e.id)},onPointerCancel:()=>{q(e.id)},children:(0,n.jsx)(`div`,{className:G.bentoTiltWrap,"data-awwwards-spotlight-card":`true`,children:(0,n.jsxs)(`div`,{className:F(G.flipStage,a&&G.flipStageFlipped),children:[(0,n.jsxs)(`div`,{className:G.flipFace,children:[(0,n.jsxs)(`div`,{className:G.bentoCardTop,children:[(0,n.jsxs)(`div`,{children:[(0,n.jsx)(`div`,{className:G.bentoCardTitle,children:r(e.titleKey)}),(0,n.jsx)(`div`,{className:G.bentoCardSub,children:r(e.subKey)})]}),(0,n.jsx)(`span`,{className:G.bentoDelta,children:e.delta})]}),(0,n.jsxs)(`div`,{className:G.bentoBigMetric,children:[e.valueTarget.toFixed(e.decimals),e.suffix]}),(0,n.jsxs)(`div`,{className:G.bentoFooterRow,children:[(0,n.jsxs)(`span`,{children:[`#`,String(t+1)]}),(0,n.jsxs)(`span`,{children:[r(`flipHint`),` ↻`]})]})]}),(0,n.jsxs)(`div`,{className:F(G.flipFace,G.flipFaceBack),children:[(0,n.jsxs)(`div`,{className:G.bentoCardTop,children:[(0,n.jsxs)(`div`,{children:[(0,n.jsx)(`div`,{className:G.bentoCardTitle,children:r(e.titleKey)}),(0,n.jsx)(`div`,{className:G.bentoCardSub,children:r(e.subKey)})]}),(0,n.jsx)(`span`,{className:G.bentoDelta,children:e.delta})]}),(0,n.jsx)(`div`,{className:G.miniBars,"aria-hidden":`true`,children:e.bars.map((t,r)=>(0,n.jsx)(`span`,{className:G.miniBar,style:{height:`${String(t)}%`}},`${e.id}-bar-${String(r)}`))}),(0,n.jsxs)(`div`,{className:G.bentoFooterRow,children:[(0,n.jsxs)(`span`,{children:[e.valueTarget.toFixed(e.decimals),e.suffix]}),(0,n.jsxs)(`span`,{children:[r(`flipBackHint`),` ↺`]})]})]})]})})},e.id)})})]}):null,de?(0,n.jsx)(ae,{t:r,state:l,controller:o,isDark:u,onToggleColorScheme:c}):null]}),b?(0,n.jsx)(`div`,{className:G.expansionBackdrop,role:`dialog`,"aria-modal":`true`,"aria-label":r(`hero1DetailTitle`),onClick:e=>{e.target===e.currentTarget&&H()},children:(0,n.jsxs)(`div`,{ref:w,className:G.expansionPanel,"data-testid":`hero1-detail-modal`,children:[(0,n.jsxs)(`div`,{className:G.expansionHeader,children:[(0,n.jsxs)(`div`,{children:[(0,n.jsx)(`div`,{className:G.heroEyebrow,children:r(`hero1Eyebrow`)}),(0,n.jsx)(`h2`,{className:G.heroTitle,children:r(`hero1DetailTitle`)}),(0,n.jsx)(`p`,{className:G.heroSubtitle,children:r(`hero1DetailNote`)})]}),(0,n.jsx)(`button`,{type:`button`,className:G.cornerAcrylicBtn,onClick:H,children:r(`hero1CollapseBtn`)})]}),(0,n.jsxs)(`div`,{className:G.detailMetricsGrid,children:[(0,n.jsxs)(`div`,{className:G.kpiBox,children:[(0,n.jsx)(`span`,{className:G.kpiValue,children:Math.round(Z).toLocaleString()}),(0,n.jsx)(`span`,{className:G.kpiLabel,children:r(`hero1MetricLabel`)})]}),(0,n.jsxs)(`div`,{className:G.kpiBox,children:[(0,n.jsxs)(`span`,{className:G.kpiValue,children:[Math.round(Q),` ms`]}),(0,n.jsx)(`span`,{className:G.kpiLabel,children:r(`hero1LatencyLabel`)})]}),(0,n.jsxs)(`div`,{className:G.kpiBox,children:[(0,n.jsxs)(`span`,{className:G.kpiValue,children:[$.toFixed(2),`%`]}),(0,n.jsx)(`span`,{className:G.kpiLabel,children:r(`hero1UptimeLabel`)})]})]})]})}):null,T?(0,n.jsx)(`div`,{className:G.expansionBackdrop,role:`dialog`,"aria-modal":`true`,"aria-label":r(`tasksModalTitle`),onClick:e=>{e.target===e.currentTarget&&U()},children:(0,n.jsxs)(`div`,{ref:k,className:G.expansionPanel,"data-testid":`tasks-spatial-modal`,children:[(0,n.jsxs)(`div`,{className:G.expansionHeader,children:[(0,n.jsxs)(`div`,{children:[(0,n.jsx)(`div`,{className:G.heroEyebrow,children:r(`hero2Eyebrow`)}),(0,n.jsx)(`h2`,{className:G.heroTitle,children:r(`tasksModalTitle`)}),(0,n.jsx)(`p`,{className:G.heroSubtitle,children:r(`tasksModalSubtitle`)})]}),(0,n.jsx)(`button`,{type:`button`,className:G.cornerAcrylicBtn,"data-testid":`tasks-close-btn`,onClick:U,children:r(`tasksCloseBtn`)})]}),(0,n.jsx)(`div`,{className:G.tasksGridFourCol,"data-testid":`tasks-four-col-grid`,children:se.map((e,t)=>{let i=e.status===`done`?G.taskStatusDone:e.status===`active`?G.taskStatusActive:G.taskStatusQueued,a=e.status===`done`?r(`taskStatusDone`):e.status===`active`?r(`taskStatusActive`):r(`taskStatusQueued`);return(0,n.jsxs)(`div`,{className:G.taskCard,style:{animationDelay:`${String(60+t*45)}ms`},"data-awwwards-spotlight-card":`true`,"data-testid":`spatial-task-card-${e.id}`,children:[(0,n.jsx)(`span`,{className:F(G.taskStatusBadge,i),children:a}),(0,n.jsx)(`div`,{className:G.taskCardTitle,children:e.title}),(0,n.jsxs)(`div`,{className:G.taskCardMeta,children:[e.tag,` · `,e.eta]})]},e.id)})})]})}):null]})}function Q(e){let{t,useThemeState:r,useTheme:i,controller:a,toggleColorScheme:o,openStudio:s}=e;return(0,n.jsx)(`div`,{style:{padding:`8px 0`},children:(0,n.jsx)(ae,{t,state:r(e=>e),controller:a,isDark:i(e=>e.active.colorScheme===`dark`),onToggleColorScheme:o,onOpenStudio:s,showFeatureToggles:!0})})}const $=`theme.awwwards`,ce=[`slots`,`locale`,`theme`,`layout`];function le(e){e.effect(()=>e.locale.register($,i),`dsh-theme-awwwards: dictionaries`);let t=e.locale.bind($),n=y(),r=new D(n.store.getSnapshot(),e.theme.getTheme().active.colorScheme===`dark`);r.mount();let a=ee(r),o=N(),s={},c={};for(let[e,t]of Object.entries(O))s[e]=t.dark,c[e]=t.light;let l=e.theme.register({id:`awwwards-dark`,colorScheme:`dark`,tokens:s}),u=e.theme.register({id:`awwwards-light`,colorScheme:`light`,tokens:c}),f=null,p=t=>{t?f===null&&(f=e.theme.overrideTokens(`dsh-theme-awwwards`,O)):f!==null&&(f(),f=null)},m=()=>{let e=n.store.getSnapshot();p(e.enabled),r.setState(e,n.getLastPaletteTransitionMs()),a.setFlags(e.enabled,e.spotlightTiltEnabled),o.setEnabled(e.enabled&&e.liquidNavEnabled)};m();let h=n.store.subscribe(m),g=e.on(`theme/change`,e=>{r.setDarkMode(e.active.colorScheme===`dark`),o.refresh()}),_=()=>{let t=e.theme.getTheme().active.colorScheme===`dark`;e.theme.setTheme(t?`awwwards-light`:`awwwards-dark`)},v=()=>{let e=n.store.getSnapshot().paletteId,t=d[(d.findIndex(t=>t.id===e)+1)%d.length];n.setPalette(t.id,`manual`)},b=t=>{e.layout.selectPanel(t),setTimeout(()=>{o.refresh()},40)},x=t=>e.slots.entriesOfSlot(`sidebar.panellist`).some(e=>e.options.id===t),S=()=>({hooks:{themeState:n.store},selectPanel:b,toggleSidebar:()=>{e.layout.toggleSidebar()},toggleColorScheme:_,cyclePalette:v,hasPanel:x,dashboardPanelId:K}),C=()=>({hooks:{themeState:n.store},controller:n,engine:r,toggleColorScheme:_}),w=()=>({hooks:{themeState:n.store},controller:n,toggleColorScheme:_,openStudio:()=>{b(K)}}),T=[e.slots.inject(`shell.overlay`,()=>e.slots.register({name:`shell.overlay`,id:`awwwards-floating-dock`,order:50,locale:$,inject:S},W)),e.slots.inject(`main`,()=>e.slots.register({name:`main`,key:K,locale:$,inject:C},Z)),e.slots.inject(`sidebar.panellist`,()=>e.slots.register({name:`sidebar.panellist`,id:K,order:5,label:()=>t(`panelTitle`),locale:$},q)),e.slots.inject(`settings.section`,()=>e.slots.register({name:`settings.section`,id:`theme-awwwards`,order:11,label:()=>t(`panelTitle`),locale:$,inject:w},Q)),e.slots.inject(`plugins.item`,()=>e.slots.register({name:`plugins.item`,id:`theme-awwwards`,order:25,label:()=>t(`panelTitle`),locale:$,inject:w},Q)),e.slots.inject(`plugins.bundle.config`,()=>e.slots.register({name:`plugins.bundle.config`,key:`dsh-theme-awwwards`,locale:$,inject:w},Q))];e.effect(()=>()=>{h(),g();for(let e of T)e();f!==null&&(f(),f=null),l(),u(),o.dispose(),a.dispose(),r.dispose()},`dsh-theme-awwwards: lifecycle`)}exports.AWWWARDS_LOCALES=i,exports.AWWWARDS_TOKEN_OVERRIDES=O,exports.AwwwardsDashboard=Z,exports.DASHBOARD_PANEL_ID=K,exports.DEFAULT_PALETTE_ID=o,exports.DEFAULT_SHADER_TUNING=s,exports.FloatingGlassDock=W,exports.LIGHT_PALETTES=d,exports.NS=$,exports.PALETTE_BY_ID=f,exports.SHADER_SLIDER_SPECS=c,exports.StudioPanelIcon=q,exports.ThemeSettingsPanel=Q,exports.WebGlLightEngine=D,exports.apply=le,exports.computeDockItemTransform=L,exports.createAwwwardsThemeController=y,exports.inject=ce,exports.isShaderCustomized=p,exports.stepHoverValue=T,exports.stepLoopClock=E;
return module.exports},meta:()=>({stylesheets:{"src/client/AwwwardsDashboard.module.css":{text:context=>`._0EtpLG_pageScroll{box-sizing:border-box;background:0 0;width:100%;height:100%;padding:28px 32px 116px;position:relative;overflow:hidden auto}._0EtpLG_container{flex-direction:column;gap:22px;max-width:1200px;margin:0 auto;transition:transform .38s cubic-bezier(.22,1,.36,1),opacity .32s,filter .32s;display:flex}._0EtpLG_containerReceded{opacity:.32;filter:blur(3px);pointer-events:none;transform:scale(.96)}._0EtpLG_header{flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;display:flex}._0EtpLG_headerTitles{flex-direction:column;gap:6px;max-width:660px;display:flex}._0EtpLG_eyebrowPill{letter-spacing:.12em;text-transform:uppercase;color:#192038c7;-webkit-backdrop-filter:blur(18px)saturate(1.4);background:#ffffffa6;border-radius:999px;align-self:flex-start;align-items:center;gap:8px;padding:4px 11px;font-size:10.5px;font-weight:600;display:inline-flex;box-shadow:0 2px 10px #0f14280d}body[data-ds-dark-theme] ._0EtpLG_eyebrowPill{color:#e2eaffdb;box-shadow:none;background:#22212fb8;border:1px solid #ffffff17}._0EtpLG_eyebrowDot{background:linear-gradient(135deg,#508cff,#ff6eb4);border-radius:999px;width:6px;height:6px;box-shadow:0 0 10px #508cffb3}._0EtpLG_pageTitle{letter-spacing:-.028em;color:#12131e;margin:0;font-size:28px;font-weight:700;line-height:1.15}body[data-ds-dark-theme] ._0EtpLG_pageTitle{color:#f4f5fa}._0EtpLG_pageSubtitle{color:#12131e9e;margin:0;font-size:13.5px;line-height:1.5}body[data-ds-dark-theme] ._0EtpLG_pageSubtitle{color:#e8ecf89e}._0EtpLG_headerControls{flex-wrap:wrap;align-items:center;gap:10px;display:flex}._0EtpLG_tabBar{-webkit-backdrop-filter:blur(22px)saturate(1.4);background:#ffffffa8;border-radius:16px;align-items:center;gap:4px;padding:4px;display:inline-flex;position:relative;box-shadow:0 4px 16px #0f14280d}body[data-ds-dark-theme] ._0EtpLG_tabBar{background:#181723b8;border:1px solid #ffffff16;box-shadow:0 8px 24px #00000059}._0EtpLG_tabBtn{z-index:1;color:#12131ead;cursor:pointer;white-space:nowrap;background:0 0;border:0;border-radius:12px;padding:7px 14px;font-size:12.5px;font-weight:600;transition:color .18s;position:relative}._0EtpLG_tabBtn:hover,._0EtpLG_tabBtnActive{color:#12131e}body[data-ds-dark-theme] ._0EtpLG_tabBtn{color:#e2e8f8a3}body[data-ds-dark-theme] ._0EtpLG_tabBtn:hover,body[data-ds-dark-theme] ._0EtpLG_tabBtnActive{color:#fff}._0EtpLG_actionBtn{cursor:pointer;color:#161826;-webkit-backdrop-filter:blur(24px)saturate(1.4);background:#ffffffb8;border:0;border-radius:24px;align-items:center;gap:7px;padding:8px 14px;font-size:12.5px;font-weight:600;transition:transform .18s cubic-bezier(.22,1,.36,1),background .18s,box-shadow .18s;display:inline-flex;box-shadow:0 3px 12px #0f14280f}._0EtpLG_actionBtn:hover{background:#ffffffe6;transform:translateY(-1px)}._0EtpLG_actionBtn:active{transform:scale(.97)}body[data-ds-dark-theme] ._0EtpLG_actionBtn{color:#f2f4fb;background:#22212fb8;border:1px solid #ffffff17;box-shadow:0 6px 20px #00000052}body[data-ds-dark-theme] ._0EtpLG_actionBtn:hover{background:#302f44d6}._0EtpLG_actionBtnPrimary{color:#fff!important;background:linear-gradient(135deg,#4f7cff 0%,#9b64ff 100%)!important;border-color:#ffffff2e!important;box-shadow:0 8px 22px #507cff52!important}._0EtpLG_heroGrid{grid-template-columns:minmax(0,1.32fr) minmax(0,1fr);gap:20px;display:grid}@media (width<=920px){._0EtpLG_heroGrid{grid-template-columns:1fr}}._0EtpLG_heroCard{box-sizing:border-box;background:linear-gradient(#fff 0%,#f8f8fb 100%);border-radius:32px;flex-direction:column;min-height:292px;padding:8px;transition:transform .28s cubic-bezier(.22,1,.36,1);display:flex;position:relative;box-shadow:0 3px 10px #00000005}body[data-ds-dark-theme] ._0EtpLG_heroCard{box-shadow:none;background:linear-gradient(#191823 0%,#13121c 100%)}._0EtpLG_heroSheet{z-index:2;-webkit-backdrop-filter:blur(24px)saturate(1.4);box-sizing:border-box;background:#ffffffb3;border-radius:24px;flex-direction:column;flex:1;justify-content:space-between;gap:16px;padding:20px 22px;display:flex;position:relative}body[data-ds-dark-theme] ._0EtpLG_heroSheet{background:#22212fb8;border:1px solid #ffffff16}@supports (corner-shape:superellipse(1.25)){._0EtpLG_heroCard,._0EtpLG_heroSheet,._0EtpLG_cornerAcrylicBtn{corner-shape:superellipse(1.25)}}._0EtpLG_heroTopRow{justify-content:space-between;align-items:flex-start;gap:12px;display:flex}._0EtpLG_heroEyebrow{letter-spacing:.11em;text-transform:uppercase;color:#14182a8f;font-size:10.5px;font-weight:700}body[data-ds-dark-theme] ._0EtpLG_heroEyebrow{color:#cedaffad}._0EtpLG_heroTitle{letter-spacing:-.02em;color:#131522;margin:4px 0 0;font-size:21px;font-weight:700}body[data-ds-dark-theme] ._0EtpLG_heroTitle{color:#f6f7fc}._0EtpLG_heroSubtitle{color:#1315229e;margin:4px 0 0;font-size:12.5px;line-height:1.45}body[data-ds-dark-theme] ._0EtpLG_heroSubtitle{color:#e2e8f8a8}._0EtpLG_cornerAcrylicBtn{white-space:nowrap;cursor:pointer;color:#151726;-webkit-backdrop-filter:blur(18px)saturate(1.4);background:#1414280b;border:0;border-radius:24px;align-items:center;gap:6px;padding:8px 14px;font-size:12px;font-weight:600;transition:transform .18s cubic-bezier(.22,1,.36,1),background .18s;display:inline-flex}._0EtpLG_cornerAcrylicBtn:hover{background:#14142817;transform:translateY(-1px)}body[data-ds-dark-theme] ._0EtpLG_cornerAcrylicBtn{color:#f4f6fc;background:#ffffff16;border:1px solid #ffffff17}body[data-ds-dark-theme] ._0EtpLG_cornerAcrylicBtn:hover{background:#ffffff24}._0EtpLG_kpiRow{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;display:grid}._0EtpLG_kpiBox{background:#1414280b;border-radius:16px;flex-direction:column;gap:3px;padding:12px 14px;display:flex}body[data-ds-dark-theme] ._0EtpLG_kpiBox{background:#ffffff0d;border:1px solid #ffffff14}._0EtpLG_kpiValue{font-variant-numeric:tabular-nums;letter-spacing:-.025em;color:#121422;font-size:22px;font-weight:700}body[data-ds-dark-theme] ._0EtpLG_kpiValue{color:#f8f9ff}._0EtpLG_kpiLabel{color:#1214228f;font-size:11px;font-weight:500}body[data-ds-dark-theme] ._0EtpLG_kpiLabel{color:#dce4f89e}._0EtpLG_sparklineWrap{box-sizing:border-box;background:#1414280b;border-radius:16px;width:100%;height:66px;padding:8px 10px;overflow:hidden}body[data-ds-dark-theme] ._0EtpLG_sparklineWrap{background:#0c0c1670;border:1px solid #ffffff14}._0EtpLG_sparklineSvg{width:100%;height:100%;display:block}._0EtpLG_sparklinePath{fill:none;stroke:url(#awwSparkGrad);stroke-width:2.5px;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:420;stroke-dashoffset:420px;animation:1.35s cubic-bezier(.22,1,.36,1) forwards _0EtpLG_awwDrawLine}._0EtpLG_sparklineArea{fill:url(#awwSparkFill);opacity:0;animation:.8s .42s forwards _0EtpLG_awwFadeIn}@keyframes _0EtpLG_awwDrawLine{to{stroke-dashoffset:0}}@keyframes _0EtpLG_awwFadeIn{to{opacity:1}}._0EtpLG_heroTaskPreviewGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}._0EtpLG_heroTaskChip{background:#1414280b;border-radius:14px;flex-direction:column;gap:4px;padding:10px 12px;display:flex}body[data-ds-dark-theme] ._0EtpLG_heroTaskChip{background:#ffffff0e;border:1px solid #ffffff14}._0EtpLG_heroTaskChipTitle{color:#161826;white-space:nowrap;text-overflow:ellipsis;font-size:12px;font-weight:600;overflow:hidden}body[data-ds-dark-theme] ._0EtpLG_heroTaskChipTitle{color:#f3f5fc}._0EtpLG_heroTaskChipMeta{color:#1618268f;font-size:11px}body[data-ds-dark-theme] ._0EtpLG_heroTaskChipMeta{color:#d6e0f899}._0EtpLG_bentoSectionHeader{justify-content:space-between;align-items:center;gap:12px;display:flex}._0EtpLG_dragHintText{color:#12131e8f;font-size:12px}body[data-ds-dark-theme] ._0EtpLG_dragHintText{color:#e0e8fa8f}._0EtpLG_bentoGrid{perspective:1200px;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;display:grid;position:relative}@media (width<=1040px){._0EtpLG_bentoGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (width<=620px){._0EtpLG_bentoGrid{grid-template-columns:1fr}}._0EtpLG_bentoGridAggregated{min-height:280px;display:block}._0EtpLG_bentoCell{perspective:1100px;touch-action:none;user-select:none;will-change:transform;height:232px;animation:.62s cubic-bezier(.22,1,.36,1) both _0EtpLG_awwCardAwaken;position:relative}._0EtpLG_bentoCellAggregated{width:min(360px,84%);height:232px;margin-left:calc(min(360px,84%)/-2);position:absolute;top:22px;left:50%}._0EtpLG_bentoCellSpan2{grid-column:span 2}@media (width<=620px){._0EtpLG_bentoCellSpan2{grid-column:span 1}}._0EtpLG_bentoCellDragging{z-index:40;cursor:grabbing!important}@keyframes _0EtpLG_awwCardAwaken{0%{opacity:0;transform:translateY(16px)scale(.97)}to{opacity:1;transform:translateY(0)scale(1)}}._0EtpLG_bentoTiltWrap{width:100%;height:100%;transform-style:preserve-3d;border-radius:24px;position:relative}._0EtpLG_flipStage{width:100%;height:100%;transform-style:preserve-3d;cursor:grab;transition:transform .64s cubic-bezier(.26,1.15,.36,1);position:relative}._0EtpLG_flipStageFlipped{transform:rotateY(180deg)}._0EtpLG_flipFace{-webkit-backface-visibility:hidden;backface-visibility:hidden;box-sizing:border-box;-webkit-backdrop-filter:blur(22px)saturate(1.4);background:#ffffffb8;border-radius:24px;flex-direction:column;justify-content:space-between;gap:12px;padding:18px 20px;display:flex;position:absolute;inset:0;box-shadow:0 8px 28px #0f14280f}body[data-ds-dark-theme] ._0EtpLG_flipFace{background:#191825c7;border:1px solid #ffffff16;box-shadow:0 12px 34px #0000005c}._0EtpLG_flipFaceBack{transform:rotateY(180deg)}._0EtpLG_bentoCardTop{justify-content:space-between;align-items:flex-start;gap:8px;display:flex}._0EtpLG_bentoCardTitle{color:#151726;font-size:14px;font-weight:700}body[data-ds-dark-theme] ._0EtpLG_bentoCardTitle{color:#f4f6fc}._0EtpLG_bentoCardSub{color:#1517268f;margin-top:2px;font-size:11.5px}body[data-ds-dark-theme] ._0EtpLG_bentoCardSub{color:#dae2f894}._0EtpLG_bentoBigMetric{letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#111320;font-size:32px;font-weight:700}body[data-ds-dark-theme] ._0EtpLG_bentoBigMetric{color:#fff}._0EtpLG_bentoDelta{color:#137a55;background:#22c58624;border-radius:999px;align-items:center;gap:4px;padding:3px 9px;font-size:11px;font-weight:600;display:inline-flex}body[data-ds-dark-theme] ._0EtpLG_bentoDelta{color:#6ee7b7;background:#34d39929}._0EtpLG_bentoFooterRow{color:#15172685;justify-content:space-between;align-items:center;gap:8px;font-size:11px;display:flex}body[data-ds-dark-theme] ._0EtpLG_bentoFooterRow{color:#d4def88a}._0EtpLG_miniBars{background:#1414280b;border-radius:14px;align-items:flex-end;gap:6px;height:82px;padding:10px 8px 4px;display:flex}body[data-ds-dark-theme] ._0EtpLG_miniBars{background:#ffffff0b}._0EtpLG_miniBar{background:linear-gradient(#508cff 0%,#ff6eb4 100%);border-radius:6px 6px 3px 3px;flex:1;min-height:8px;transition:height .42s cubic-bezier(.22,1,.36,1)}._0EtpLG_expansionBackdrop{z-index:60;-webkit-backdrop-filter:blur(12px);background:#0c0d1661;justify-content:center;align-items:center;padding:28px;animation:.24s forwards _0EtpLG_awwBackdropIn;display:flex;position:fixed;inset:0}@keyframes _0EtpLG_awwBackdropIn{0%{opacity:0}to{opacity:1}}._0EtpLG_expansionPanel{box-sizing:border-box;-webkit-backdrop-filter:blur(28px)saturate(1.5);transform-origin:50%;will-change:transform, opacity;background:#ffffffe0;border-radius:32px;width:min(1040px,100%);max-height:min(82vh,760px);padding:26px 28px;overflow-y:auto;box-shadow:0 28px 80px #0a0e1e3d}body[data-ds-dark-theme] ._0EtpLG_expansionPanel{background:#161521e6;border:1px solid #ffffff1f;box-shadow:0 32px 96px #0000009e}._0EtpLG_expansionHeader{justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:20px;display:flex}._0EtpLG_tasksGridFourCol{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;display:grid}@media (width<=960px){._0EtpLG_tasksGridFourCol{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (width<=560px){._0EtpLG_tasksGridFourCol{grid-template-columns:1fr}}._0EtpLG_taskCard{background:#1414280b;border-radius:20px;flex-direction:column;justify-content:space-between;gap:12px;padding:16px;animation:.42s cubic-bezier(.22,1,.36,1) both _0EtpLG_awwTaskReveal;display:flex}body[data-ds-dark-theme] ._0EtpLG_taskCard{background:#ffffff0e;border:1px solid #ffffff16}@keyframes _0EtpLG_awwTaskReveal{0%{opacity:0;transform:translateY(14px)scale(.96)}to{opacity:1;transform:translateY(0)scale(1)}}._0EtpLG_taskStatusBadge{border-radius:999px;align-self:flex-start;padding:3px 9px;font-size:10.5px;font-weight:600}._0EtpLG_taskStatusDone{color:#127852;background:#22c58629}._0EtpLG_taskStatusActive{color:#2f60db;background:#508cff29}._0EtpLG_taskStatusQueued{color:#9b5122;background:#ff963c2e}body[data-ds-dark-theme] ._0EtpLG_taskStatusDone{color:#6ee7b7}body[data-ds-dark-theme] ._0EtpLG_taskStatusActive{color:#93c5fd}body[data-ds-dark-theme] ._0EtpLG_taskStatusQueued{color:#fdba74}._0EtpLG_taskCardTitle{color:#151726;font-size:13.5px;font-weight:650;line-height:1.35}body[data-ds-dark-theme] ._0EtpLG_taskCardTitle{color:#f4f6fc}._0EtpLG_taskCardMeta{color:#15172694;font-size:11.5px}body[data-ds-dark-theme] ._0EtpLG_taskCardMeta{color:#d6e0f89e}._0EtpLG_detailMetricsGrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:16px;display:grid}@media (width<=720px){._0EtpLG_detailMetricsGrid{grid-template-columns:1fr}}._0EtpLG_studioPanel{box-sizing:border-box;-webkit-backdrop-filter:blur(24px)saturate(1.4);background:#ffffffb8;border-radius:28px;flex-direction:column;gap:18px;padding:20px 22px;display:flex;box-shadow:0 8px 28px #0f14280d}body[data-ds-dark-theme] ._0EtpLG_studioPanel{background:#181723c2;border:1px solid #ffffff16;box-shadow:0 12px 36px #0000005c}._0EtpLG_studioHeader{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;display:flex}._0EtpLG_studioTitleGroup{align-items:center;gap:10px;display:flex}._0EtpLG_studioTitle{color:#141624;margin:0;font-size:15.5px;font-weight:700}body[data-ds-dark-theme] ._0EtpLG_studioTitle{color:#f4f6fc}._0EtpLG_resetBtn{cursor:pointer;color:#365ee0;background:#508cff24;border:0;border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:600;transition:background .16s,transform .16s}._0EtpLG_resetBtn:hover{background:#508cff3d}body[data-ds-dark-theme] ._0EtpLG_resetBtn{color:#93c5fd;background:#508cff2e}._0EtpLG_studioBodyGrid{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px;display:grid}@media (width<=860px){._0EtpLG_studioBodyGrid{grid-template-columns:1fr}}._0EtpLG_sectionLabel{letter-spacing:.06em;text-transform:uppercase;color:#1416248f;margin-bottom:10px;font-size:11.5px;font-weight:700}body[data-ds-dark-theme] ._0EtpLG_sectionLabel{color:#d4def894}._0EtpLG_paletteGrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;display:grid}@media (width<=520px){._0EtpLG_paletteGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}._0EtpLG_paletteCard{text-align:left;cursor:pointer;background:#1414280b;border:1.5px solid #0000;border-radius:16px;flex-direction:column;gap:8px;padding:10px 11px;transition:transform .18s cubic-bezier(.22,1,.36,1),border-color .18s,background .18s;display:flex}._0EtpLG_paletteCard:hover{transform:translateY(-2px)}._0EtpLG_paletteCardActive{background:#508cff1a;border-color:#508cff}body[data-ds-dark-theme] ._0EtpLG_paletteCard{background:#ffffff0b;border-color:#ffffff14}body[data-ds-dark-theme] ._0EtpLG_paletteCardActive{background:#508cff29;border-color:#6ea8ff}._0EtpLG_paletteSwatches{align-items:center;gap:4px;display:flex}._0EtpLG_swatchDot{border-radius:999px;width:14px;height:14px;box-shadow:inset 0 0 0 1px #ffffff47}._0EtpLG_paletteNameRow{justify-content:space-between;align-items:baseline;gap:6px;display:flex}._0EtpLG_paletteName{color:#151726;font-size:12.5px;font-weight:650}body[data-ds-dark-theme] ._0EtpLG_paletteName{color:#f4f6fc}._0EtpLG_paletteMeta{color:#1517268f;font-size:10.5px}body[data-ds-dark-theme] ._0EtpLG_paletteMeta{color:#d4def894}._0EtpLG_slidersList{flex-direction:column;gap:11px;display:flex}._0EtpLG_sliderRow{grid-template-columns:96px minmax(0,1fr) 54px;align-items:center;gap:12px;display:grid}._0EtpLG_sliderName{color:#1b1d2c;font-size:12.5px;font-weight:600}body[data-ds-dark-theme] ._0EtpLG_sliderName{color:#e6ebfa}._0EtpLG_sliderInput{-webkit-appearance:none;appearance:none;cursor:pointer;background:#1414281f;border-radius:999px;outline:none;width:100%;height:6px}body[data-ds-dark-theme] ._0EtpLG_sliderInput{background:#ffffff24}._0EtpLG_sliderInput::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;background:#fff;border:2px solid #508cff;border-radius:999px;width:16px;height:16px;transition:transform .14s;box-shadow:0 2px 8px #2850c852}._0EtpLG_sliderInput::-webkit-slider-thumb:hover{transform:scale(1.14)}._0EtpLG_sliderInput::-moz-range-thumb{background:#fff;border:2px solid #508cff;border-radius:999px;width:16px;height:16px;box-shadow:0 2px 8px #2850c852}._0EtpLG_sliderValue{text-align:right;font-variant-numeric:tabular-nums;color:#141624b8;font-size:12px;font-weight:600}body[data-ds-dark-theme] ._0EtpLG_sliderValue{color:#e6ecfcc7}._0EtpLG_togglesRow{flex-wrap:wrap;gap:8px;display:flex}._0EtpLG_toggleChip{color:#1b1d2c;cursor:pointer;background:#1414280b;border:1px solid #14142814;border-radius:999px;align-items:center;gap:8px;padding:7px 12px;font-size:12px;font-weight:600;transition:background .16s,border-color .16s;display:inline-flex}._0EtpLG_toggleChipOn{color:#1f4acc;background:#508cff24;border-color:#508cff73}body[data-ds-dark-theme] ._0EtpLG_toggleChip{color:#e6ecfcc7;background:#ffffff0d;border-color:#ffffff17}body[data-ds-dark-theme] ._0EtpLG_toggleChipOn{color:#bcd4ff;background:#508cff38;border-color:#6ea8ff7a}._0EtpLG_toggleDot{background:#78829b73;border-radius:999px;width:8px;height:8px}._0EtpLG_toggleChipOn ._0EtpLG_toggleDot{background:#508cff;box-shadow:0 0 8px #508cffbf}@media (prefers-reduced-motion:reduce){._0EtpLG_sparklinePath{stroke-dashoffset:0;animation:none}._0EtpLG_sparklineArea{opacity:1;animation:none}._0EtpLG_bentoCell,._0EtpLG_taskCard,._0EtpLG_expansionBackdrop{animation:none}._0EtpLG_flipStage{transition-duration:1ms}}`},"src/client/FloatingGlassDock.module.css":{text:context=>`.XD8oDa_dockShell{z-index:45;pointer-events:none;justify-content:center;align-items:flex-end;display:flex;position:fixed;bottom:14px;left:50%;transform:translate(-50%)}.XD8oDa_dockBar{pointer-events:auto;background:var(--aww-glass-bg,#1818269e);border:.5px solid var(--aww-glass-border,#ffffff29);box-shadow:var(--aww-glass-shadow,0 14px 40px #0000007a);-webkit-backdrop-filter:blur(26px)saturate(1.55);border-radius:26px;align-items:center;gap:8px;padding:8px 14px;display:inline-flex}.XD8oDa_dockDivider{background:var(--dsw-alias-border-l3,#ffffff24);flex:none;width:1px;height:24px;margin:0 2px}.XD8oDa_dockItemWrap{will-change:transform;flex-direction:column;align-items:center;transition:transform .12s cubic-bezier(.22,1,.36,1);display:flex;position:relative}.XD8oDa_dockButton{width:42px;height:42px;color:var(--dsw-alias-label-primary,#f4f6fb);cursor:pointer;background:#ffffff14;border:.5px solid #ffffff24;border-radius:16px;justify-content:center;align-items:center;padding:0;transition:background-color .16s,border-color .16s,box-shadow .16s;display:inline-flex;position:relative}body:not([data-ds-dark-theme]) .XD8oDa_dockButton{color:#161822;background:#ffffffa8;border-color:#14142814}.XD8oDa_dockButton:hover{background:#508cff38;border-color:#7aaaff85;box-shadow:0 6px 18px #508cff47}.XD8oDa_dockButtonActive{background:linear-gradient(135deg,#508cff57,#ff6eb442);border-color:#91b9ffad;box-shadow:0 6px 20px #508cff52,inset 0 1px #ffffff57}.XD8oDa_dockButton:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#508cff);outline-offset:2px}.XD8oDa_dockActiveDot{background:var(--dsw-alias-state-business-primary,#508cff);border-radius:50%;width:5px;height:5px;position:absolute;bottom:-6px;box-shadow:0 0 8px #508cffd9}.XD8oDa_dockTooltip{white-space:nowrap;pointer-events:none;opacity:0;color:#f8fafc;backdrop-filter:blur(12px);background:#10101ae0;border:.5px solid #ffffff29;border-radius:10px;padding:4px 10px;font-size:11px;font-weight:500;transition:opacity .14s,transform .14s;position:absolute;bottom:calc(100% + 10px);left:50%;transform:translate(-50%)translateY(4px)}body:not([data-ds-dark-theme]) .XD8oDa_dockTooltip{color:#fff;background:#141622e0}.XD8oDa_dockItemWrap:hover .XD8oDa_dockTooltip,.XD8oDa_dockItemWrap:focus-within .XD8oDa_dockTooltip{opacity:1;transform:translate(-50%)translateY(0)}@media (prefers-reduced-motion:reduce){.XD8oDa_dockItemWrap{transition:none}}`}}})});
