---
zh: 情境光标
en: Contextual cursor
aka: 自定义光标 带字光标 光标跟随 反色光标
order: 10
---

## 是什么

在大图区域里，光标变成一个跟随的小圆，移到图片上时放大成带“查看”字样的圆。

## 适合

作品集、图片墙、案例展示区（只在这些区域里）。

## 注意

不要全站隐藏系统光标；触屏不出现。

## 要点

- 跟随圆点只动 transform，位置比指针慢一拍（每帧补上剩余距离的约 20%，或 160–240ms 的缓出过渡）；指针停住后停掉循环。
- 移到可点元素上时变形：贴合成该元素的轮廓（位置、宽高、圆角对齐到它的外框），或放大成带一个词的圆，词只写动作（“查看”“播放”“拖动”）。
- 圆要压在深浅不一的图片上时，用白色圆加 mix-blend-mode: difference 自动反色，不按背景逐块换颜色。
- 启用条件是 (hover: hover) and (pointer: fine)，样式和脚本用同一条判断。
- 文字段落和输入框上还给系统光标，插入点要看得清。
- 圆点 pointer-events: none 并对读屏隐藏，点击落在下面的元素上；可点元素自己的悬停态和焦点环照常保留。
- 减少动态效果时圆点不滞后，大小和文字直接切换。

## 提示词

给{作品图片区}加「情境光标」：在这个区域内用一个带缓动跟随鼠标的 10px 小圆点替代系统光标，悬停在图片上时放大到 72px、填充品牌色并淡入“查看”字样；离开区域恢复系统光标；文字段落和输入框上保留系统光标；只在鼠标设备上启用；减少动态效果时圆点不滞后，大小和文字直接切换。

## 示例

<style>
.zone{position:relative;height:100%;display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:16px;box-sizing:border-box;background:#f7f5f2;overflow:hidden}
@media (hover:hover) and (pointer:fine){.zone{cursor:none}
.zone .ctl{cursor:pointer}
}
.img{border-radius:12px}
.a{background:linear-gradient(135deg,#fbbf24,#f97316)}
.b{background:linear-gradient(135deg,#60a5fa,#6366f1)}
.cur{position:absolute;left:0;top:0;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;background:#18181b;display:grid;place-items:center;pointer-events:none;transform:translate(-200px,-200px) scale(.14);transition:transform .16s cubic-bezier(.2,0,0,1);z-index:2}
.cur span{font:600 13px system-ui;color:#fff;opacity:0;transition:opacity .16s}
.cur.big span{opacity:1}
.re{position:absolute;right:10px;bottom:10px;z-index:4}
.re.ctl{height:28px;padding:0 10px;font-size:12px}
@media (prefers-reduced-motion:reduce){.cur,.cur span{transition:none}
}
</style>

<div class="zone"><i class="cur" aria-hidden="true"><span>查看</span></i><div class="img a"></div><div class="img b"></div><button type="button" class="ctl re">重播</button></div>

<script type="module">
export default function demo(root) {
  const z = root.querySelector('.zone'), c = root.querySelector('.cur');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, ghost = false; // ghost：圆点正由演示用的假指针带着走
  // 圆点放到区域内的 (x, y)；压在图片上就放大成带字的圆
  const put = (x, y, big) => { c.classList.toggle('big', big); c.style.transform = `translate(${x}px,${y}px) scale(${big ? 1 : 0.14})`; };
  const hide = () => put(-200, -200, false);
  const quit = () => { cancelAnimationFrame(raf); raf = 0; ghost = false; };
  // 演示：假指针从底边出发，走过第一张图、穿过中缝，停在第二张图上；这个区域里圆点就是光标，不另画箭头
  const play = () => {
    quit(); ghost = true;
    const r = z.getBoundingClientRect(), boxes = [...z.querySelectorAll('.img')].map((el) => el.getBoundingClientRect());
    const onImg = (x, y) => boxes.some((b) => x + r.left >= b.left && x + r.left <= b.right && y + r.top >= b.top && y + r.top <= b.bottom);
    const pts = [[0.5, 0.97], [0.3, 0.6], [0.5, 0.5], [0.72, 0.42]].map(([u, v]) => [u * r.width, v * r.height]);
    const set = (x, y) => put(x, y, onImg(x, y));
    if (still) return set(...pts[pts.length - 1]); // 减少动态效果：不走这一圈，直接摆在终点
    let t0 = 0;
    const step = (now) => {
      if (!root.host.isConnected) return;
      t0 ||= now;
      const k = Math.min(1, (now - t0) / 900) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k)), f = k - i;
      set(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f);
      raf = k < pts.length - 1 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  };
  root.querySelector('.re').addEventListener('click', play);
  if (fine) {
    // 真实指针一动就交还控制；“重播”是演示控件，上面不显示圆点
    z.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (e.target.closest('.ctl')) { if (!ghost) hide(); return; }
      quit();
      const r = z.getBoundingClientRect();
      put(e.clientX - r.left, e.clientY - r.top, !!e.target.closest('.img'));
    });
    z.addEventListener('pointerleave', () => { if (!ghost) hide(); });
  }
  setTimeout(() => root.host.isConnected && play(), 80);
}
</script>
