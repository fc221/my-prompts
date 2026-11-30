---
zh: 滚动放大到满屏
en: Scroll zoom to full bleed
aka: 滚动缩放 滚动放大 卡片放大铺满 图片放大到全屏 scroll zoom
order: 95
---

## 是什么

区块钉在视口里，一张卡片大小的图片或视频随着滚动一点点放大，直到铺满整个视口，圆角同步收成直角；放大过半后标题在画面上淡入，铺满后页面才继续往下走。

## 适合

产品页、活动页、作品集里要把一张主视觉或一段视频推到眼前的那一屏，全页只做一处。

## 不适合

进入视口时揭开一次用「图片滚动揭幕」；要分几步讲解用「滚动钉住叙事」；素材不够清晰，或裁成满屏后主体出框的，保持卡片大小。

## 注意

大小只由滚动位置决定：不给 transform 加过渡，往回滚按原路缩回。画面从一开始就按铺满时的尺寸排版，缩小靠 transform，滚动中不改宽高。

## 要点

- 结构：外层区块高 2.5–3 个视口，里面的舞台 position: sticky 钉住；进度 = 区块内已滚距离 ÷（区块高 − 视口高），夹在 0–1。
- 画面元素铺满舞台，起始用 transform: scale 缩到卡片大小（桌面约 0.45–0.6），进度 0.1–0.8 之间用 smoothstep 放到 1，最后 0.2 留给铺满后的停留。
- 圆角看起来始终是 12px：值写成 12px ÷ 当前缩放；进度 0.6–0.8 之间收到 0。
- 引导标题在 0–0.3 淡出；画面标题在放大过半后淡入，贴着画面的左下角走，字号不跟着缩放，下面垫一层自下而上的暗色渐变。
- 只动 transform、opacity 和圆角，不改 width、height、top、left；滚动事件里只记进度，用 requestAnimationFrame 一帧写一次。
- 素材按铺满时的尺寸和比例准备，主体放在中间，缩成卡片和铺满两头都不出框；视频静音、内联播放，进入钉住区之前不加载。
- 窄于 768px 时起始缩放提高到 0.75 左右，放大幅度减半；屏幕更小时直接铺满，不做钉住。
- 减少动态效果时不钉住，直接显示铺满的画面和标题。
- 标题用 HTML 文字；纯装饰的画面对读屏隐藏，有信息的配替代文字；钉住区下面紧接普通内容。

## 提示词

把{产品}的{主视觉区块}做成「滚动放大到满屏」：外层区块高约 2.6 个视口，里面的舞台 position: sticky 钉住；{图片或视频}按铺满舞台排版，起始 transform: scale(0.5)，看起来的圆角 12px（圆角值 = 12px ÷ 当前缩放）；进度 = 区块内已滚距离 ÷（区块高 − 视口高），夹在 0–1；进度 0.1–0.8 用 smoothstep 把缩放从 0.5 放到 1，0.6–0.8 圆角收到 0；引导标题“{引导语}”在 0–0.3 淡出上移，画面标题“{标题}”在放大过半后淡入并贴着画面左下角，字号不缩放，下面垫自下而上的暗色渐变；每帧用 requestAnimationFrame 按进度直接写 transform，不加 transition，往回滚按原路缩回；进度走完放开钉住，下面接普通内容；窄于 768px 起始缩放改为 0.75；减少动态效果时不钉住，直接显示铺满的画面和标题；视频静音、内联播放。

## 示例

<link rel="stylesheet" href="../../_shared/interactions-base.css">
<style>
.st{background:#f3f1ec}
.page{position:relative;height:100%;overflow:auto;scrollbar-width:none}
.page::-webkit-scrollbar{display:none}
.page:focus-visible{outline-offset:-3px}
.pin{position:relative;height:260cqh}
.stage{position:sticky;top:0;height:100cqh;overflow:hidden;--k0:.6}
.intro{position:absolute;left:0;right:0;top:8px;display:grid;justify-items:center;text-align:center}
.intro small{color:#7a6f63;font-size:11px}
.intro b{color:#1d1b19;font-size:15px;line-height:1.3}
.media{position:absolute;inset:0;overflow:hidden;border-radius:12px;transform-origin:50% 62%;background:linear-gradient(180deg,#232c55 0%,#6a4a85 34%,#d9697a 58%,#f7b267 76%,#fde4b2 100%);box-shadow:0 14px 34px rgba(40,30,60,.28)}
.media i{position:absolute;inset:0}
.sun{background:radial-gradient(circle at 63% 66%,#fff7dc 0 3%,rgba(255,236,180,.75) 4.5%,rgba(255,220,150,0) 20%)}
.m1{background:linear-gradient(180deg,#7c5c8f,#a9698a);clip-path:polygon(0 72%,12% 60%,24% 68%,38% 50%,50% 64%,60% 56%,74% 70%,88% 58%,100% 66%,100% 100%,0 100%)}
.m2{background:linear-gradient(180deg,#3a2f57,#241f3d);clip-path:polygon(0 86%,14% 74%,26% 82%,44% 66%,58% 84%,72% 76%,86% 88%,100% 78%,100% 100%,0 100%)}
.shade{background:linear-gradient(180deg,transparent 52%,rgba(18,14,34,.72));opacity:0}
.cap{position:absolute;left:14px;right:14px;bottom:12px;display:grid;gap:1px;color:#fff;opacity:0;pointer-events:none}
.cap b{font-size:15px;line-height:1.3}
.cap span{color:#e9e2f2;font-size:12px}
.bar{position:absolute;left:0;right:0;bottom:0;height:2px;background:rgba(29,27,25,.1);pointer-events:none}
.bar i{display:block;height:100%;background:#fff;mix-blend-mode:difference;transform-origin:left;transform:scaleX(0)}
.next{display:grid;place-items:center;height:70cqh;margin:0;color:#5b616e;background:#fff}
.play{position:absolute;right:10px;top:10px;height:28px;padding:0 10px;font-size:12px}
.static .pin{height:auto}
.static .stage{position:relative}
.static .intro,.static .play,.static .bar{display:none}
@container (min-height:260px){.stage{--k0:.46}
.intro{top:22px}
.intro small{font-size:12px}
.intro b{font-size:22px}
.cap{left:28px;right:28px;bottom:24px;gap:2px}
.cap b{font-size:24px}
.cap span{font-size:13px}
.play{right:20px;top:20px}
}
</style>

<div class="st"><div class="page" tabindex="0" aria-label="滚动放大演示，可上下滚动"><section class="pin"><div class="stage"><div class="intro"><small>MyPrompts 影像</small><b>镜头再近一点</b></div><div class="media" aria-hidden="true"><i class="sun"></i><i class="m1"></i><i class="m2"></i><i class="shade"></i></div><div class="cap"><b>海拔 4200 米的清晨</b><span>第 3 站 · 垭口营地</span></div><span class="bar" aria-hidden="true"><i></i></span></div></section><p class="next">下一段：行程安排</p></div><button type="button" class="ctl play">播放滚动</button><p class="sr" role="status"></p></div>

<script type="module">
export default function demo(root) {
  const page = root.querySelector('.page'), pin = root.querySelector('.pin'), stage = root.querySelector('.stage'), media = root.querySelector('.media'), shade = root.querySelector('.shade'), intro = root.querySelector('.intro'), cap = root.querySelector('.cap'), bar = root.querySelector('.bar i'), msg = root.querySelector('[role=status]'), play = root.querySelector('.play');
  const clamp = (x) => Math.min(1, Math.max(0, x)), lerp = (a, b, t) => a + (b - a) * t;
  const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  let said = '', raf = 0;
  // 画面一直按铺满排版，只改 scale；圆角除以缩放，看起来始终是 12px，快铺满时收到 0
  const render = (p) => {
    const k0 = parseFloat(getComputedStyle(stage).getPropertyValue('--k0')) || 0.5;
    const z = ss(0.1, 0.8, p), k = lerp(k0, 1, z), fade = ss(0.02, 0.3, p), c = ss(0.35, 0.75, z);
    media.style.transform = `scale(${k})`;
    media.style.borderRadius = `${(12 * (1 - ss(0.6, 0.8, p))) / k}px`;
    intro.style.opacity = 1 - fade; intro.style.transform = `translateY(${-10 * fade}px)`;
    // 标题贴着画面左下角走：按缩放算出画面此刻的边，文字自己不缩放
    shade.style.opacity = c; cap.style.opacity = c;
    cap.style.transform = `translate(${(stage.clientWidth * (1 - k)) / 2}px,${-stage.clientHeight * (1 - k) * 0.38}px)`;
    bar.style.transform = `scaleX(${p})`;
    const s = p < 0.06 ? '' : p < 0.8 ? '画面正在放大' : '画面已铺满：海拔 4200 米的清晨，第 3 站 · 垭口营地';
    if (s !== said) { said = s; msg.textContent = s; }
  };
  const range = () => pin.offsetHeight - page.clientHeight;
  const progress = () => clamp((page.scrollTop - pin.offsetTop) / range());
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.querySelector('.st').classList.add('static'); render(1); return; }
  // 滚动位置是唯一的状态来源：transform 不加过渡，每帧按进度直接算，往回滚按原路缩回
  let queued = false;
  page.addEventListener('scroll', () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; render(progress()); }); }, { passive: true });
  // 自动播放只是替用户推进 scrollTop；用户一动滚轮、手指或按键就交还控制
  const stop = () => cancelAnimationFrame(raf);
  const run = (goal, ms) => {
    stop();
    const from = page.scrollTop, to = pin.offsetTop + range() * goal, t0 = performance.now();
    const step = (t) => { if (!root.host.isConnected) return; const k = clamp((t - t0) / ms); page.scrollTop = from + (to - from) * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  ['wheel', 'touchstart', 'keydown'].forEach((t) => page.addEventListener(t, stop, { passive: true }));
  play.addEventListener('click', () => { if (progress() > 0.98) page.scrollTop = 0; run(1, 2400 * (1 - progress())); });
  new ResizeObserver(() => render(progress())).observe(stage);
  render(0); setTimeout(() => root.host.isConnected && run(0.5, 640), 100);
}
</script>
