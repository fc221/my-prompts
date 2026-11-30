---
zh: 粒子连线背景
en: Particle network
aka: 粒子背景 粒子网络
order: 70
---

## 是什么

许多小点在背景里漂浮，彼此靠近时连出细线，鼠标附近的点会被吸引或连线。

## 适合

科技、数据、网络类产品首屏。

## 注意

粒子数按屏幕面积缩放，手机上减半；用 requestAnimationFrame，页面隐藏时停止；提供暂停按钮，离开视口时暂停。

## 提示词

给{首屏}加「粒子连线背景」：用 canvas 画 40–80 个小点缓慢漂浮，两点距离小于 120px 时连一条细线，越近越清楚；鼠标附近的点也与鼠标连线；颜色用低不透明度的品牌色；减少动态效果时只画静态点阵；提供暂停按钮，离开视口时暂停。

## 示例

<style>
.st{position:relative;height:100%}
canvas{width:100%;height:100%;display:block;background:#0f172a}
.pz.ctl{position:absolute;right:8px;bottom:8px;height:28px;border-color:rgba(255,255,255,.35);background:rgba(15,23,42,.6);color:#fff;font-size:12px}
.pz.ctl:hover{background:rgba(15,23,42,.9)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.pz{display:none}
}
</style>

<div class="st"><canvas></canvas><button type="button" class="ctl pz" aria-pressed="false">暂停</button><span class="sr" role="status"></span></div>

<script type="module">
export default function demo(root) {
  const c = root.querySelector('canvas'), g = c.getContext('2d'), pz = root.querySelector('.pz'), say = root.querySelector('[role=status]'); let w, h, pts = [], mouse = null, raf = 0, paused = false, off = false;
  const fit = () => { w = c.width = c.clientWidth; h = c.height = c.clientHeight; pts = Array.from({ length: Math.round(w * h / 6000) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 })); };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moving = () => !still && !paused && !off;
  const draw = () => { g.clearRect(0, 0, w, h); for (const p of pts) { if (moving()) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; } g.fillStyle = 'rgba(148,163,255,.8)'; g.fillRect(p.x - 1, p.y - 1, 2, 2); }
    const all = mouse ? [...pts, mouse] : pts; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const d = Math.hypot(all[i].x - all[j].x, all[i].y - all[j].y); if (d < 110) { g.strokeStyle = 'rgba(148,163,255,' + (1 - d / 110) * .5 + ')'; g.beginPath(); g.moveTo(all[i].x, all[i].y); g.lineTo(all[j].x, all[j].y); g.stroke(); } }
    if (moving() && c.isConnected) raf = requestAnimationFrame(draw); };
  const kick = () => { cancelAnimationFrame(raf); draw(); }; // 状态变了重画一帧，能动就接着循环
  c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; if (!moving()) draw(); });
  c.addEventListener('pointerleave', () => { mouse = null; if (!moving()) draw(); });
  pz.addEventListener('click', () => { paused = !paused; pz.textContent = paused ? '继续' : '暂停'; pz.setAttribute('aria-pressed', String(paused)); say.textContent = paused ? '背景动画已暂停' : '背景动画已继续'; kick(); });
  const io = new IntersectionObserver(([e]) => { if (!c.isConnected) return io.disconnect(); off = !e.isIntersecting; kick(); }); // 离开视口时暂停
  io.observe(c);
  fit(); draw();
}
</script>
