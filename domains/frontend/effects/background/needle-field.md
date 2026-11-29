---
zh: 朝指针转向的线段阵
en: Needle field
aka: 线段阵 跟手纹理 磁针阵列 指针磁场
order: 64
of: dot-ripple
tab: 线段转向
---

## 是什么

一片等距排开的短线段，每一根都转向指针所在的位置，像一盘小磁针；转到接近水平或竖直的线段变粗变亮，在指针处交成一个十字。指针离开后，线段慢慢转回默认角度。

## 适合

开发者工具、数据产品的首屏或登录页背景：想让背景跟手，又不想有东西到处飘。

## 不适合

要点一下荡开一圈用「点阵波纹」；只要静态纹理用「点阵渐隐背景」；正文密集的页面，背景保持安静。

## 注意

指针不动就不重绘：线段都转到位后停掉循环，canvas 留在最后一帧，指针再动才重启。整屏每帧都画是这类背景最常见的浪费。

## 要点

- 线段间距 20–24px、长 8–10px、线宽 1px，颜色比底色只亮一点；默认角度全场统一（如 -30°），不随机。
- 每根线段的目标角度是它指向指针的方向：atan2(指针 y − 线段 y, 指针 x − 线段 x)；当前角度每帧补上差值的约 15%。
- 线段没有头尾，转 180° 是同一个样子：差值先折到 ±90° 以内再补，线段走近的那一边，不会突然甩大半圈。
- 强调权重取线段当前角度的 |cos 2θ| 的 8 次方：越接近水平或竖直越接近 1，权重高的线宽加到 2px、颜色偏向强调色；和指针同行、同列的线段自然连成十字。
- 权重再按到指针的距离线性衰减，约 240px 处减到 0，远处只转向、不发亮。
- 指针移出区块或手指抬起后，目标角度换回默认角度，强调一起淡掉，转完停循环。
- 触屏跟手指，touch-action: pan-y 保留纵向滚动；文字层 pointer-events: none，下面垫一层半透明底色。
- 普通线段合成一条路径一次描完，被强调的才单独画；devicePixelRatio 上限 2；canvas 对读屏隐藏。
- 减少动态效果时只画默认角度的静止图，不跟随。

## 提示词

给{首屏背景}做「朝指针转向的线段阵」：canvas 铺满区块，按 22px 间距画长 9px、线宽 1px 的短线段，默认都是 -30°，颜色比{底色}只亮一点；指针在区块内移动时，每根线段的目标角度是它指向指针的方向（atan2），当前角度每帧补上差值的 15%，差值先折到 ±90° 以内，走近的那一边；强调权重 = 线段当前角度的 |cos 2θ| 的 8 次方 × 按到指针距离的线性衰减（240px 处为 0），权重高的线宽加到 2px、颜色偏向{强调色}，在指针处交成十字；指针移出或手指抬起后转回默认角度，强调淡掉；所有线段到位后停止 requestAnimationFrame，指针再动才重启；触屏跟手指并保留纵向滚动（touch-action: pan-y）；普通线段合成一条路径描完，devicePixelRatio 上限 2；文字层 pointer-events: none 并垫半透明底色；canvas 对读屏隐藏；减少动态效果时只画默认角度的静止图。

## 示例

<link rel="stylesheet" href="../../_shared/interactions-base.css">
<style>
.st{background:#10131a;color:#f2f4f8;cursor:crosshair;touch-action:pan-y}
canvas{position:absolute;inset:0;width:100%;height:100%}
.cp{position:absolute;left:12px;bottom:10px;display:grid;gap:2px;padding:6px 10px;border-radius:12px;background:rgba(16,19,26,.78);pointer-events:none}
.cp small{color:#a9b1c2;font-size:12px}
.cp b{font-size:16px;line-height:1.3}
.go{position:absolute;right:10px;bottom:10px}
.go.ctl{height:28px;padding:0 10px;font-size:12px}
@container (min-height:260px){.cp{left:24px;bottom:22px;padding:10px 14px}
.cp b{font-size:24px}
.cp small{font-size:13px}
.go{right:20px;bottom:20px}
}
</style>

<div class="st"><canvas aria-hidden="true"></canvas><div class="cp"><small>MyPrompts 检索</small><b>指到哪，线索汇到哪</b></div><button type="button" class="ctl go">走一圈</button></div>

<script type="module">
const GAP = 22, LEN = 9, REST = -Math.PI / 6, EASE = 0.15, REACH = 240;
export default function demo(root) {
  const st = root.querySelector('.st'), cv = root.querySelector('canvas'), g = cv.getContext('2d'), go = root.querySelector('.go');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, cols = 0, rows = 0, ang = new Float32Array(0), raf = 0, tour = 0, amp = 0;
  let p = null, lastP = { x: 0, y: 0 }, ghost = false; // p：指针位置，null 表示不在区块里；ghost：演示用的假指针
  const frame = () => {
    raf = 0;
    if (!root.host.isConnected) return;
    if (p) lastP = p;
    const to = p ? 1 : 0;
    let moving = Math.abs(to - amp) > 0.01;
    amp = moving ? amp + (to - amp) * EASE : to;
    g.clearRect(0, 0, W, H);
    g.lineCap = 'round';
    g.beginPath(); // 普通线段一条路径描完，发亮的才单独画
    const hot = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, x = c * GAP + GAP / 2, y = r * GAP + GAP / 2;
      let diff = (p ? Math.atan2(p.y - y, p.x - x) : REST) - ang[i];
      diff -= Math.PI * Math.round(diff / Math.PI); // 线段没有头尾：折到 ±90° 以内，走近的那一边
      if (Math.abs(diff) > 0.004) { ang[i] += diff * EASE; moving = true; } else ang[i] += diff;
      const dx = (Math.cos(ang[i]) * LEN) / 2, dy = (Math.sin(ang[i]) * LEN) / 2;
      // 越接近水平或竖直越亮，再按到指针的距离衰减
      const k = Math.abs(Math.cos(2 * ang[i])) ** 8 * Math.max(0, 1 - Math.hypot(lastP.x - x, lastP.y - y) / REACH) * amp;
      if (k < 0.06) { g.moveTo(x - dx, y - dy); g.lineTo(x + dx, y + dy); } else hot.push(x, y, dx, dy, k);
    }
    g.strokeStyle = '#474f60'; g.lineWidth = 1; g.stroke();
    for (let i = 0; i < hot.length; i += 5) {
      const k = hot[i + 4];
      g.strokeStyle = `rgb(${71 + 99 * k},${79 + 117 * k},${96 + 159 * k})`; g.lineWidth = 1 + k;
      g.beginPath(); g.moveTo(hot[i] - hot[i + 2], hot[i + 1] - hot[i + 3]); g.lineTo(hot[i] + hot[i + 2], hot[i + 1] + hot[i + 3]); g.stroke();
    }
    if (ghost && p) { g.fillStyle = '#fff'; g.beginPath(); g.arc(p.x, p.y, 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.beginPath(); g.arc(p.x, p.y, 8, 0, 7); g.stroke(); }
    if (moving && !still) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    cols = Math.ceil(W / GAP); rows = Math.ceil(H / GAP); ang = new Float32Array(cols * rows).fill(REST); kick();
  };
  new ResizeObserver(fit).observe(cv);
  fit();
  if (still) { go.hidden = true; return; } // 减少动态效果：只有默认角度的静止图
  const quit = () => { cancelAnimationFrame(tour); tour = 0; ghost = false; };
  const at = (e) => { const r = st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const follow = (e) => { if (e.target.closest('.go')) return; quit(); p = at(e); kick(); };
  const leave = () => { if (ghost) return; p = null; kick(); };
  st.addEventListener('pointermove', follow);
  st.addEventListener('pointerdown', follow);
  st.addEventListener('pointerleave', leave);
  st.addEventListener('pointercancel', leave);
  st.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') leave(); });
  // 演示：假指针沿一条弧线从左边绕过顶部，停在右上
  const play = () => {
    quit(); ghost = true;
    const t0 = performance.now();
    const step = (now) => {
      if (!root.host.isConnected) return;
      const t = Math.min(1, (now - t0) / 640), e = t * t * (3 - 2 * t), a = -Math.PI * (0.95 - 0.67 * e);
      p = { x: W * (0.5 + 0.36 * Math.cos(a)), y: H * (0.75 + 0.5 * Math.sin(a)) };
      kick();
      tour = t < 1 ? requestAnimationFrame(step) : 0;
    };
    tour = requestAnimationFrame(step);
  };
  go.addEventListener('click', play);
  setTimeout(() => root.host.isConnected && play(), 80);
}
</script>
