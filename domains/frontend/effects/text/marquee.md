---
zh: 无限滚动横带
en: Infinite marquee
aka: 跑马灯 Logo 墙滚动 横向循环滚动 marquee
order: 130
---

## 是什么

一排 Logo 或关键词从右往左匀速循环滚动，没有接缝，鼠标移上去暂停。

## 适合

合作伙伴 Logo 墙（必须真实）、支持对接的平台或集成列表。

## 注意

用 CSS transform 动画，不用 JS 定时器；Logo 必须是真实合作方；提供暂停按钮，离开视口时暂停。

## 提示词

把{支持对接的平台或合作伙伴名称}做成「无限滚动横带」：内容复制一份首尾相接，匀速向左循环，30–40 秒一轮，两端用渐变遮罩淡出；鼠标悬停或键盘聚焦时暂停，另提供暂停按钮，离开视口时暂停；复制出来的那份对读屏隐藏；图片横带可以上下两排反向滚动，两排速度相差 1.5–2 倍；减少动态效果时改为静态换行排列。

## 示例

<style>
.st{position:relative;display:grid;align-items:center;height:100%;background:#fff}
.m{display:flex;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}
.row{display:flex;gap:40px;padding-right:40px;flex:none;animation:mq 18s linear infinite}
.m:hover .row,.paused .row,.off .row{animation-play-state:paused}
.pz.ctl{position:absolute;right:8px;bottom:8px;height:28px;font-size:12px}
.sr{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
span{font:600 18px system-ui;color:#3f4147;white-space:nowrap}
@keyframes mq{to{transform:translateX(-100%)}
}
@media (prefers-reduced-motion:reduce){.row{animation:none}
.pz{display:none}
}
</style>

<div class="st"><div data-clip class="m"><div class="row"><span>NORTHWIND</span><span>Acme</span><span>星河</span><span>Lumen</span><span>南风</span><span>Orbit</span></div><div class="row" aria-hidden="true"><span>NORTHWIND</span><span>Acme</span><span>星河</span><span>Lumen</span><span>南风</span><span>Orbit</span></div></div><button type="button" class="ctl pz" aria-pressed="false">暂停</button><p class="sr" role="status"></p></div>

<script type="module">
export default function demo(root) {
  const st = root.querySelector('.st'), pz = root.querySelector('.pz'), say = root.querySelector('[role=status]');
  pz.addEventListener('click', () => { const on = st.classList.toggle('paused'); pz.textContent = on ? '继续' : '暂停'; pz.setAttribute('aria-pressed', String(on)); say.textContent = on ? '滚动已暂停' : '滚动已继续'; });
  const io = new IntersectionObserver(([e]) => { if (!root.host.isConnected) return io.disconnect(); st.classList.toggle('off', !e.isIntersecting); }); // 离开视口时暂停
  io.observe(st);
}
</script>
