---
zh: 液态玻璃
en: Liquid glass
aka: 液体玻璃 透镜玻璃 折射玻璃 lens glass refraction
order: 71
---

## 是什么

像一块有厚度的透明镜片浮在内容上：中间几乎不模糊，看得清背后的画面；边缘一圈把背景折弯、放大，亮边的颜色跟着下面的画面变；按住时它鼓起来，拖动时顺着方向拉长，松手弹回原形。

## 适合

浮在照片、视频、地图上的控件：底部标签栏、播放条、相机界面的控件组、地图上的定位和图层按钮、锁屏或桌面小组件的外框。

## 不适合

承载正文、表单和表格的卡片：边缘折射会让内容变形，改用「玻璃拟态」或实底卡片；背景是纯色或大片浅色时看不出折射，用「玻璃拟态」就够；想要柔软的浮雕按钮用「新拟态（软浮雕）」。

## 注意

折射只做边缘 10–14px 的一圈，中间保持平整，文字和图标都放在平整区里。把 SVG 位移滤镜写进 backdrop-filter 目前只有 Chromium 内核稳定生效，Safari 和 Firefox 按不支持处理：先把普通毛玻璃版本做完整，折射是在它上面加的一层。

## 要点

- 清透：backdrop-filter 只模糊 1–3px，再加 saturate(160–180%) 和 brightness(1.05)；玻璃本身只叠 rgba(255,255,255,.06–.12) 的白，和「玻璃拟态」16–24px 的磨砂拉开
- 折射：SVG 滤镜里 feImage 读一张位移图，交给 feDisplacementMap（scale 30–60，xChannelSelector="R"、yChannelSelector="G"）；filter 上写 color-interpolation-filters="sRGB"，通道值 128 才是不偏移
- 位移图：用 canvas 按控件的实际像素尺寸画，R、G 通道写边缘法线方向的偏移，强度按到圆角边缘的距离平滑衰减到 0；控件尺寸或圆角变了就重画，不拉伸旧图
- 高光：三层内阴影做出厚度：inset 0 1px 0 rgba(255,255,255,.7) 顶边亮线、inset 0 -1px 1px rgba(255,255,255,.25) 底边反光、inset 0 0 14px rgba(255,255,255,.16) 内发光；亮边那层用 mix-blend-mode: overlay 叠上去，颜色随背景变；外投影 0 8px 24px rgba(0,0,0,.22)
- 形状和字：胶囊 999px 或 24–32px 大圆角；标签 system-ui / PingFang SC 12–13px / 600，图标 22–24px；文字白色 #ffffff 加 0 1px 2px rgba(0,0,0,.35)，玻璃下层垫 rgba(16,14,32,.2–.3) 的暗色，按最亮的背景核对对比度 ≥ 4.5:1，不够就加深这层
- 形变：按下 scale(1.12) 鼓起，拖动时沿运动方向拉长（scaleX 最多 1.3，scaleY 同时压到 0.9），松手用弹簧吸附到最近一格（刚度约 320、阻尼约 22，过冲一次）；只动 transform，停稳后停掉 requestAnimationFrame
- 降级：非 Chromium 内核只用 backdrop-filter: blur(14px) saturate(160%) 加 rgba(255,255,255,.18) 的普通毛玻璃；不支持 backdrop-filter 或开启减少透明度（prefers-reduced-transparency）时改成 rgba(28,26,44,.88) 实底；对比度在默认状态下就要靠垫的那层暗色达标，换背景、停用模糊后文字仍读得清；减少动态效果时不鼓起、不拉伸，直接到位
- 用量：一屏最多 3 块，只给浮在内容上的控件；窄屏标签栏贴底，左右留 12px，底部再加 env(safe-area-inset-bottom)

## 提示词

把{产品}的{浮动控件}做成液态玻璃：控件压在{背景内容}（照片、视频或地图）上，backdrop-filter 只模糊 2px，加 saturate(170%) 和 brightness(1.05)，玻璃本身叠 rgba(255,255,255,.08) 的白；用 SVG 滤镜做边缘折射：canvas 按控件实际尺寸画一张位移图（R、G 通道写边缘法线方向的偏移，只在边缘 12px 内有值，其余为 128），feImage 读入后交给 feDisplacementMap（scale 40，color-interpolation-filters="sRGB"），尺寸变化时重画；高光用三层内阴影（顶边 1px 白线、底边淡反光、14px 内发光），亮边用 mix-blend-mode: overlay，外投影 0 8px 24px rgba(0,0,0,.22)；胶囊圆角，标签 13px / 600 白字加淡阴影，玻璃下层垫一层暗色，对比度 ≥ 4.5:1；选中块可拖动：按下鼓到 1.12 倍，拖动时沿方向拉长到最多 1.3 倍、纵向压到 0.9，松手用弹簧（刚度 320、阻尼 22）吸到最近一格，方向键也能切换，用 role="tablist"；位移滤镜只在 Chromium 内核启用，其他浏览器用 blur(14px) 的普通毛玻璃；不支持模糊或开启减少透明度时改实底，换背景、停用模糊后文字仍读得清；减少动态效果时直接到位；一屏最多 3 块玻璃。

## 示例

<style>
:host{container-type:size}
.s{position:relative;height:100%;overflow:hidden;background:#221c46;color:#fff;font:12px/1.3 system-ui,-apple-system,"PingFang SC",sans-serif;-webkit-tap-highlight-color:transparent}
button{font:inherit;color:inherit;cursor:pointer}
.defs{position:absolute;width:0;height:0}
.ph{position:absolute;inset:0;background:radial-gradient(circle at 60% 70%,#fff6d0 0 3.5%,#ffd27a 4.5%,rgba(255,170,100,.55) 11%,transparent 30%),linear-gradient(180deg,#23245c 0%,#5b3a8c 30%,#c9507f 52%,#ff8a5c 64%,#ffbe78 72%)}
.sea{position:absolute;left:0;right:0;top:74%;bottom:0;background:linear-gradient(180deg,#6a3f7d,#2a2254 45%,#14122e)}
.sea::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(255,200,120,.9) 0 2px,transparent 2px 6px);-webkit-mask:radial-gradient(ellipse 26% 100% at 60% 0,#000 25%,transparent 75%);mask:radial-gradient(ellipse 26% 100% at 60% 0,#000 25%,transparent 75%)}
.sea::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(176deg,rgba(255,255,255,.24) 0 1px,transparent 1px 8px)}
.hill{position:absolute;left:0;right:0;top:56%;height:18.5%;background:#3a2458;clip-path:polygon(0 100%,0 46%,9% 22%,18% 40%,27% 8%,38% 52%,46% 70%,100% 74%,100% 100%)}
.city{position:absolute;right:5%;top:58%;width:28%;height:16.5%;background:#2a1a44;clip-path:polygon(0 100%,0 40%,14% 40%,14% 18%,26% 18%,26% 54%,40% 54%,40% 0,52% 0,52% 34%,66% 34%,66% 22%,80% 22%,80% 50%,100% 50%,100% 100%)}
.city::after{content:"";position:absolute;inset:0;background:radial-gradient(circle,#ffd98a 0 1px,transparent 1.5px) 0 0/6px 6px;opacity:.85}
.boat{position:absolute;left:5%;top:64%;width:22px;height:20px;background:linear-gradient(#f4f1ff,#f4f1ff) 50% 0/2px 100% no-repeat}
.boat::before{content:"";position:absolute;left:3px;top:0;width:18px;height:15px;background:#fff3e6;clip-path:polygon(45% 0,45% 100%,0 100%)}
.boat::after{content:"";position:absolute;left:0;bottom:0;width:22px;height:5px;background:#1b1534;border-radius:0 0 6px 6px}
.g{position:absolute;border-radius:999px;background:rgba(20,16,42,.24);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);box-shadow:0 8px 24px rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.14)}
.g::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -1px 1px rgba(255,255,255,.25),inset 0 0 14px rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.3);mix-blend-mode:overlay}
.lq .chip{background:rgba(20,16,42,.18);-webkit-backdrop-filter:url(#lg-chip) blur(1.5px) saturate(170%) brightness(1.05);backdrop-filter:url(#lg-chip) blur(1.5px) saturate(170%) brightness(1.05)}
.lq .bar{background:rgba(20,16,42,.14);-webkit-backdrop-filter:url(#lg-bar) blur(2px) saturate(170%) brightness(1.05);backdrop-filter:url(#lg-bar) blur(2px) saturate(170%) brightness(1.05)}
.lq .lens{background:rgba(255,255,255,.1);-webkit-backdrop-filter:url(#lg-lens) saturate(180%) brightness(1.12);backdrop-filter:url(#lg-lens) saturate(180%) brightness(1.12)}
.chip{left:12px;top:12px;display:flex;align-items:center;gap:6px;height:30px;padding:0 12px 0 10px;font-weight:600;text-shadow:0 1px 2px rgba(0,0,0,.35);white-space:nowrap}
.chip svg{flex:none}
.hint{position:absolute;right:14px;top:19px;margin:0;color:rgba(255,255,255,.88);font-size:11px;text-shadow:0 1px 2px rgba(0,0,0,.4);display:none}
.bar{left:50%;bottom:12px;width:min(292px,calc(100% - 24px));height:54px;margin-left:calc(min(292px,calc(100% - 24px)) / -2);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:4px;touch-action:none;user-select:none;-webkit-user-select:none}
.lens{left:4px;top:4px;bottom:4px;width:var(--w,64px);border-radius:999px;background:rgba(255,255,255,.16);box-shadow:0 4px 14px rgba(0,0,0,.18);transform:translateX(var(--x,0px)) scale(var(--sx,1),var(--sy,1));will-change:transform}
.tab{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:0;padding:0;border:0;border-radius:999px;background:none;color:rgba(255,255,255,.82);font-size:11px;font-weight:600;text-shadow:0 1px 2px rgba(0,0,0,.4);transition:color .15s}
.tab svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
.tab:hover,.tab[aria-selected=true]{color:#fff}
.tab:focus-visible{outline:2px solid #fff;outline-offset:-4px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@container (min-height:260px){.chip{left:20px;top:20px;height:36px;padding:0 16px 0 12px;font-size:13px}
.hint{display:block;right:22px;top:30px;font-size:12px}
.bar{bottom:24px;width:380px;height:68px;margin-left:-190px;padding:5px}
.lens{left:5px;top:5px;bottom:5px}
.tab{font-size:12px;gap:3px}
.tab svg{width:24px;height:24px}
.boat{transform:scale(1.4)}
}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.g,.lq .chip,.lq .bar{background:rgba(28,26,44,.88)}
.lq .lens,.lens{background:rgba(255,255,255,.16)}
}
@media (prefers-reduced-transparency:reduce){.g,.lq .chip,.lq .bar{background:rgba(28,26,44,.88);-webkit-backdrop-filter:none;backdrop-filter:none}
.lq .lens,.lens{background:rgba(255,255,255,.16);-webkit-backdrop-filter:none;backdrop-filter:none}
}
</style>

<div class="s"><div class="ph" aria-hidden="true"><div class="hill"></div><div class="city"></div><div class="sea"></div><i class="boat"></i></div><svg class="defs" aria-hidden="true" focusable="false"><filter id="lg-chip" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="28" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="lg-bar" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="44" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="lg-lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="56" xChannelSelector="R" yChannelSelector="G"/></filter></svg><div class="g chip"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="14" r="5" fill="#ffd27a"/><path d="M2 20h20" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>18:42 · 海港日落</div><p class="hint">按住选中块左右拖</p><div class="g bar" role="tablist" aria-label="主导航"><i class="g lens" aria-hidden="true"></i><button type="button" class="tab" role="tab" aria-selected="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>首页</button><button type="button" class="tab" role="tab" aria-selected="false" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>发现</button><button type="button" class="tab" role="tab" aria-selected="false" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.5 16l5-5 4 4 2.5-2.5 5.5 5"/><circle cx="16" cy="9" r="1.4"/></svg>相册</button><button type="button" class="tab" role="tab" aria-selected="false" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg>我的</button></div><p class="sr" role="status"></p></div>

<script type="module">
export default function demo(root) {
  const s = root.querySelector('.s'), bar = root.querySelector('.bar'), lens = root.querySelector('.lens'), chip = root.querySelector('.chip');
  const tabs = [...root.querySelectorAll('.tab')], live = root.querySelector('[role=status]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 位移滤镜写进 backdrop-filter 只有 Chromium 内核稳定生效；用 userAgentData 判断内核，其他浏览器保持普通毛玻璃
  const refract = 'userAgentData' in navigator;
  if (refract) s.classList.add('lq');
  // 位移图：R、G 写边缘法线方向的偏移（朝里取样），只在边缘 bezel 内有值，中间 128 不偏移
  const map = (w, h, bezel) => {
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'), img = ctx.createImageData(w, h), d = img.data, r = h / 2, hx = w / 2 - r, hy = h / 2 - r;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2, qx = Math.abs(px) - hx, qy = Math.abs(py) - hy;
      const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r, depth = -out;
      let nx = 0, ny = 0;
      if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; nx = qx / l; ny = qy / l; } else if (qx > qy) nx = 1; else ny = 1;
      nx *= Math.sign(px) || 1; ny *= Math.sign(py) || 1;
      const m = depth <= 0 ? 1 : depth < bezel ? (1 - depth / bezel) ** 2 : 0, i = (y * w + x) * 4;
      d[i] = 128 - nx * m * 127; d[i + 1] = 128 - ny * m * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0); return c.toDataURL();
  };
  const paintMap = (id, el, bezel) => {
    const fe = root.getElementById(id).querySelector('feImage'), w = el.offsetWidth, h = el.offsetHeight;
    fe.setAttribute('width', w); fe.setAttribute('height', h); fe.setAttribute('href', map(w, h, bezel));
  };
  let cell = 0, x = 0, vx = 0, tx = 0, sc = 1, vs = 0, ts = 1, sel = 0, raf = 0, last = 0, drag = null;
  const apply = () => {
    const st = reduce ? 0 : Math.min(Math.abs(vx) / 1200, 0.3);
    lens.style.setProperty('--x', x.toFixed(2) + 'px');
    lens.style.setProperty('--sx', (sc * (1 + st)).toFixed(3));
    lens.style.setProperty('--sy', (sc * (1 - st / 3)).toFixed(3));
  };
  // 弹簧：位置刚度 320、阻尼 22；鼓起的缩放刚度 420、阻尼 24
  const tick = (t) => {
    raf = 0; if (!root.host.isConnected) return;
    let dt = Math.min(0.032, (t - (last || t)) / 1000); last = t;
    for (let k = 0; k < 4; k++) { const h = dt / 4; vx += (320 * (tx - x) - 22 * vx) * h; x += vx * h; vs += (420 * (ts - sc) - 24 * vs) * h; sc += vs * h; }
    apply();
    if (Math.abs(tx - x) < 0.3 && Math.abs(vx) < 3 && Math.abs(ts - sc) < 0.002 && Math.abs(vs) < 0.02) { x = tx; vx = 0; sc = ts; vs = 0; last = 0; apply(); return; }
    raf = requestAnimationFrame(tick);
  };
  const go = () => { if (reduce) { x = tx; sc = 1; vx = 0; apply(); return; } if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
  const select = (i, speak = true) => {
    sel = Math.max(0, Math.min(tabs.length - 1, i)); tx = sel * cell; go();
    tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === sel)); b.tabIndex = k === sel ? 0 : -1; });
    if (speak) live.textContent = '已切到' + tabs[sel].textContent;
  };
  const layout = () => {
    const inner = bar.clientWidth - 2 * parseFloat(getComputedStyle(bar).paddingLeft);
    cell = inner / tabs.length; lens.style.setProperty('--w', cell + 'px'); x = tx = sel * cell; vx = 0; apply();
    if (refract) { paintMap('lg-chip', chip, 9); paintMap('lg-bar', bar, 14); paintMap('lg-lens', lens, 12); }
  };
  const posOf = (cx) => { const r = bar.getBoundingClientRect(), pad = (r.width - cell * tabs.length) / 2; return Math.max(0, Math.min(cell * (tabs.length - 1), cx - r.left - pad - cell / 2)); };
  const press = (cx) => { ts = reduce ? 1 : 1.12; tx = posOf(cx); go(); };
  const release = () => { ts = 1; select(Math.round(tx / cell)); };
  bar.addEventListener('pointerdown', (e) => { if (e.button) return; drag = e.pointerId; try { bar.setPointerCapture(e.pointerId); } catch {} press(e.clientX); });
  bar.addEventListener('pointermove', (e) => { if (drag !== e.pointerId) return; tx = posOf(e.clientX); go(); });
  const up = (e) => { if (drag !== e.pointerId) return; drag = null; release(); };
  bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
  // 键盘：Enter / 空格经 click 选中；方向键、Home / End 切换并移焦
  tabs.forEach((b, i) => b.addEventListener('click', (e) => { if (e.detail === 0) select(i); }));
  bar.addEventListener('keydown', (e) => {
    const n = { ArrowLeft: sel - 1, ArrowRight: sel + 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return; e.preventDefault(); select(n); tabs[sel].focus();
  });
  new ResizeObserver(layout).observe(bar);
  layout();
  // 自动演示一次：按住首页，滑到相册再松手
  if (!reduce) {
    const t0 = performance.now(), from = bar.getBoundingClientRect(), pad = (from.width - cell * tabs.length) / 2;
    const at = (i) => bar.getBoundingClientRect().left + pad + cell * (i + 0.5);
    setTimeout(() => {
      if (!root.host.isConnected || drag !== null) return; press(at(0));
      const step = (t) => { if (!root.host.isConnected || drag !== null) return; const p = Math.min(1, (t - t0 - 300) / 600); tx = posOf(at(0) + (at(2) - at(0)) * p); go(); if (p < 1) requestAnimationFrame(step); else setTimeout(() => { if (drag === null) release(); }, 120); };
      requestAnimationFrame(step);
    }, 300);
  } else select(2, false);
}
</script>
