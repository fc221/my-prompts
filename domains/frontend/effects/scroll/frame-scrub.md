---
zh: 滚动播放序列帧
en: Scroll-scrubbed image sequence
aka: 序列帧动画 图片序列 滚动逐帧 滚动控制播放 image sequence
order: 105
---

## 是什么

区块钉在视口里，滚动进度换算成帧序号，把预先渲染好的一组连续画面一帧帧画到画布上：往下滚，产品转过去、打开、亮起来；往回滚，倒着播。

## 适合

硬件产品的旋转展示、开合与拆解、包装打开这类要靠实拍或三维渲染才做得真的过程，手里有一组连续的图片。

## 不适合

分层位移就能表现的结构用「滚动拆开结构」；只有“打开”一个动作、能拆成两层的用「滚动掀开屏幕」；没有预渲染素材时，几张静态图配「滚动钉住叙事」更稳。

## 注意

帧图没载完之前，用户也可能已经滚过去了：先载首帧并画出来，其余按顺序预载；滚到还没载到的帧时，画离它最近的已加载帧，不留空白。

## 要点

- 结构：外层区块高 3–4 个视口，舞台 position: sticky 钉住，里面一块 canvas；进度 = 区块内已滚距离 ÷（区块高 − 视口高），帧序号 = round(进度 × (总帧数 − 1))。
- 序号变了才重画：滚动事件里只记进度，在 requestAnimationFrame 里比较序号，同一帧不重复画。
- 素材 60–120 帧，同一尺寸、同一机位，文件名按序号补零；用 WebP 或 AVIF，单帧 30–60KB，总量控制在 5MB 以内。
- 预载：首帧优先，其余按顺序载，每张解码完成后放进数组；加载中用一条细线或“已加载 42 / 90”表示进度。
- canvas 的像素尺寸按 devicePixelRatio（上限 2）设置，画的时候按铺满容器的算法居中裁切。
- 减档：窄于 768px 或开了省流量时隔一帧取一帧，并换小一号的尺寸。
- 说明文字是 HTML，叠在画面旁边，每段绑定一段帧范围，在范围两头各用 3 帧淡入淡出。
- 往回滚按同一套换算倒放；进度走完放开钉住，下面接普通内容。
- 减少动态效果时不钉住，挑 3–4 张关键帧排开，每张配一句说明。
- canvas 对读屏隐藏，文字说明承担全部信息。

## 提示词

把{产品}的{展示过程，如 旋转一周}做成「滚动播放序列帧」：外层区块高约 3.5 个视口，里面的舞台 position: sticky 钉住，舞台里一块 canvas；{帧数}张同尺寸的序列帧（文件名按序号补零，WebP）先载首帧并立即画出，其余按顺序预载，没载完时显示加载进度；进度 = 区块内已滚距离 ÷（区块高 − 视口高），帧序号 = round(进度 × (帧数 − 1))，在 requestAnimationFrame 里序号变化时才重画，目标帧还没加载就画最近的已加载帧；canvas 像素尺寸按 devicePixelRatio（上限 2）设置，画面铺满容器并居中裁切；{说明文字，如 三段卖点}用 HTML 叠在画面旁，各绑定一段帧范围，范围两头各用 3 帧淡入淡出；往回滚倒放，进度走完放开钉住；窄于 768px 隔帧取用并换小尺寸；减少动态效果时不钉住，排开展示 3–4 张关键帧并各配一句说明；canvas 对读屏隐藏。

## 示例

<link rel="stylesheet" href="../../_shared/interactions-base.css">
<style>
.st{background:#0e1322;color:#f2f4f8}
.page{position:relative;height:100%;overflow:auto;scrollbar-width:none}
.page::-webkit-scrollbar{display:none}
.page:focus-visible{outline-offset:-3px;outline-color:#9db4ff}
.pin{position:relative;height:320cqh}
.stage{position:sticky;top:0;height:100cqh;overflow:hidden}
canvas{display:block}
.stage canvas{position:absolute;inset:0;width:100%;height:100%}
.copy{position:absolute;left:14px;top:12px;display:grid;gap:2px;max-width:48%}
.copy small{color:#a9b1c2;font-size:11px}
.copy b{font-size:15px;line-height:1.3}
.meter{position:absolute;left:14px;right:14px;bottom:10px;display:flex;align-items:center;gap:10px}
.num{flex:none;color:#c9d1e4;font-size:11px;font-variant-numeric:tabular-nums;white-space:nowrap}
.ruler{position:relative;flex:1;height:8px;background:linear-gradient(90deg,rgba(255,255,255,.32) 0 1px,transparent 1px) 0 0/calc(100% / 47) 100%}
.ruler i{position:absolute;top:-3px;bottom:-3px;left:0;width:2px;margin-left:-1px;border-radius:1px;background:#9db4ff}
.next{display:grid;place-items:center;height:70cqh;margin:0;background:#fff;color:#5b616e}
.play{position:absolute;right:10px;top:10px;height:28px;padding:0 10px;font-size:12px}
.keys{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0;padding:12px;list-style:none}
.keys li{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:6px;min-width:0}
.keys canvas{width:100%;height:100%;border-radius:8px}
.keys span{color:#dfe4f0;font-size:12px;line-height:1.3}
@container (min-height:260px){.copy{left:28px;top:24px;gap:4px}
.copy small{font-size:12px}
.copy b{font-size:22px}
.meter{left:28px;right:28px;bottom:20px}
.num{font-size:12px}
.play{right:20px;top:20px}
.keys{gap:16px;padding:24px}
.keys span{font-size:13px}
}
</style>

<div class="st"><div class="page" tabindex="0" aria-label="序列帧演示，可上下滚动"><section class="pin"><div class="stage"><canvas aria-hidden="true"></canvas><div class="copy"><small>MyPrompts Lumen 氛围灯</small><b></b></div><div class="meter" aria-hidden="true"><span class="num"></span><span class="ruler"><i></i></span></div></div></section><p class="next">下一段：规格与配件</p></div><ol class="keys" hidden></ol><button type="button" class="ctl play">播放滚动</button><p class="sr" role="status"></p></div>

<script type="module">
const N = 48, T = [[0, '一体切面外壳'], [16, '背面的隐藏接口'], [32, '底座亮起环境光']];
// 代替实拍素材：六棱双锥，上下各一个顶点，中间一圈六个点；其中一个面是“接口面”
const V = [[0, 1.3, 0], [0, -1.3, 0], ...[0, 1, 2, 3, 4, 5].map((k) => [Math.cos((k * Math.PI) / 3), 0, Math.sin((k * Math.PI) / 3)])];
const F = [0, 1, 2, 3, 4, 5].flatMap((k) => [[0, 2 + k, 2 + ((k + 1) % 6), k === 3], [1, 2 + k, 2 + ((k + 1) % 6), false]]);
// 画第 f 帧：真实项目里这一步是 drawImage(frames[f])
const paint = (g, w, h, f, cxr) => {
  const a = (f / (N - 1)) * Math.PI * 1.5 + 0.3, tilt = 0.4, glow = Math.min(1, Math.max(0, (f - 30) / 12));
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#0e1322'); bg.addColorStop(1, '#1c2442');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const s = Math.min(w * 0.36, h * 0.25), cx = w * cxr, cy = h * 0.47;
  g.fillStyle = `rgba(255,186,106,${0.3 * glow})`; g.beginPath(); g.ellipse(cx, cy + s * 1.45, s * 1.3, s * 0.3, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(0,0,0,.38)'; g.beginPath(); g.ellipse(cx, cy + s * 1.45, s * 0.8, s * 0.16, 0, 0, 7); g.fill();
  const P = V.map(([x, y, z]) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = z * Math.cos(a) - x * Math.sin(a); return [x1, y * Math.cos(tilt) - z1 * Math.sin(tilt), y * Math.sin(tilt) + z1 * Math.cos(tilt)]; });
  for (const [i, j, k, port] of F) {
    const A = P[i], B = P[j], C = P[k];
    let n = [(B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])];
    if (n[0] * (A[0] + B[0] + C[0]) + n[1] * (A[1] + B[1] + C[1]) + n[2] * (A[2] + B[2] + C[2]) < 0) n = n.map((v) => -v); // 法线统一朝外
    if (n[2] <= 0) continue; // 背对镜头的面不画
    const lit = Math.max(0, (n[0] * -0.45 + n[1] * 0.7 + n[2] * 0.55) / Math.hypot(...n)), warm = i === 1 ? glow * 0.85 : 0;
    const cool = port ? [36 + 60 * lit, 150 + 90 * lit, 146 + 84 * lit] : [58 + 120 * lit, 76 + 130 * lit, 128 + 125 * lit], hot = [255, 168 + 60 * lit, 88 + 70 * lit];
    g.fillStyle = g.strokeStyle = `rgb(${cool.map((c, q) => Math.round(c + (hot[q] - c) * warm)).join(',')})`;
    g.lineWidth = 1; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(cx + A[0] * s, cy - A[1] * s); g.lineTo(cx + B[0] * s, cy - B[1] * s); g.lineTo(cx + C[0] * s, cy - C[1] * s); g.closePath(); g.fill(); g.stroke();
  }
};
const size = (cv) => { const d = Math.min(devicePixelRatio || 1, 2), g = cv.getContext('2d'); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; g.setTransform(d, 0, 0, d, 0, 0); return g; };
export default function demo(root) {
  const page = root.querySelector('.page'), pin = root.querySelector('.pin'), cv = root.querySelector('.stage canvas'), cap = root.querySelector('.copy b'), num = root.querySelector('.num'), mark = root.querySelector('.ruler i'), keys = root.querySelector('.keys'), msg = root.querySelector('[role=status]'), play = root.querySelector('.play');
  const clamp = (x) => Math.min(1, Math.max(0, x));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // 减少动态效果：不钉住，排开三张关键帧，各配一句说明
    page.hidden = play.hidden = true; keys.hidden = false;
    keys.innerHTML = T.map(([, t]) => `<li><canvas aria-hidden="true"></canvas><span>${t}</span></li>`).join('');
    const draw = () => keys.querySelectorAll('canvas').forEach((c, i) => paint(size(c), c.clientWidth, c.clientHeight, [6, 23, 44][i], 0.5));
    new ResizeObserver(draw).observe(keys); draw();
    return;
  }
  let g = size(cv), shown = -1, seg = -1, raf = 0;
  const render = (p, force) => {
    const f = Math.round(p * (N - 1));
    if (f === shown && !force) return; // 序号没变就不重画
    shown = f;
    paint(g, cv.clientWidth, cv.clientHeight, f, 0.64);
    num.textContent = `第 ${f + 1} / ${N} 帧`; mark.style.left = `${(f / (N - 1)) * 100}%`;
    const s = T.findLastIndex(([from]) => f >= from), end = s + 1 < T.length ? T[s + 1][0] : N;
    // 每段说明在帧范围两头各用 3 帧淡入淡出；整段序列的开头和结尾不淡
    cap.style.opacity = clamp(Math.min(s ? f - T[s][0] + 1 : 3, end < N ? end - f : 3) / 3);
    if (s !== seg) { seg = s; cap.textContent = T[s][1]; msg.textContent = T[s][1]; }
  };
  const range = () => pin.offsetHeight - page.clientHeight;
  const progress = () => clamp((page.scrollTop - pin.offsetTop) / range());
  let queued = false;
  page.addEventListener('scroll', () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; render(progress()); }); }, { passive: true });
  // 自动播放只是替用户推进 scrollTop；用户一动滚轮、手指或按键就交还控制
  const stop = () => cancelAnimationFrame(raf);
  const run = (goal, ms) => {
    stop();
    const from = page.scrollTop, to = pin.offsetTop + range() * goal, t0 = performance.now();
    const step = (t) => { if (!root.host.isConnected) return; const k = clamp((t - t0) / ms); page.scrollTop = from + (to - from) * k; if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  ['wheel', 'touchstart', 'keydown'].forEach((t) => page.addEventListener(t, stop, { passive: true }));
  play.addEventListener('click', () => { if (progress() > 0.98) page.scrollTop = 0; run(1, 3200 * (1 - progress())); });
  new ResizeObserver(() => { g = size(cv); render(progress(), true); }).observe(cv);
  render(0, true); setTimeout(() => root.host.isConnected && run(0.47, 640), 100);
}
</script>
