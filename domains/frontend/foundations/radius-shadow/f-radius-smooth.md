---
zh: 连续曲率圆角
en: Continuous-curvature corners
aka: 平滑圆角 连续圆角 超椭圆 squircle corner-shape
order: 12
of: f-radius-pair
tab: 连续曲率
---

## 是什么

普通圆角是一条直边接一段正圆弧，接点两侧一边完全不弯、一边立刻弯到底，大圆角的卡片上能看出一道折；连续曲率圆角把这次变化摊开，弧线在接近直边时越来越平，接点处看不出折。示例里两张卡片尺寸和半径相同，打开“叠加轮廓”后着色的部分就是两条轮廓的差。

## 适合

大圆角的卡片、封面图、应用图标、弹窗这类转角显眼的容器。

## 不适合

胶囊和圆形头像保持普通圆弧；按钮、输入框这类 6px 上下的控件圆角看不出差别，不用加。原生界面的框架大多带这种转角的开关，直接开它，不自己画路径。

## 注意

别用 clip-path 或遮罩硬裁出这个形状：阴影会被一起裁掉，描边也对不上轮廓。corner-shape 改的是元素自己的轮廓，边框、描边、阴影、背景和裁切都跟着它走。

## 要点

- 写成渐进增强：border-radius 照常写，再在 @supports (corner-shape: squircle) 里加 corner-shape: squircle；不支持的浏览器停在普通圆角，布局不变
- border-radius 不为零才生效，半径仍由圆角令牌给
- 同一个半径换成连续曲率后转角吃掉的面积变少，看着偏方：在 @supports 里把这一处的半径调大一档再比，调多少在真实卡片上定
- 要不要换，用两张除了 corner-shape 其余完全相同的卡片并排判断，半径最后再调
- 贴边的图片靠容器裁切，描边、阴影、焦点环也写在这个容器上，形状只定义一次
- 嵌套时内外两层一起换形状，不留一层圆弧、一层连续曲率

## 提示词

把{卡片或容器}的圆角换成连续曲率：保留现有的 border-radius: {半径}px，在 @supports (corner-shape: squircle) 里加 corner-shape: squircle，并把半径调大一档到 {调大后的半径}px；不支持的浏览器保持普通圆角。描边、阴影、焦点环写在这一个元素上，贴边图片由它裁切，不用 clip-path 或遮罩裁形状；嵌套的内外两层一起换。胶囊按钮、圆形头像和控件的小圆角保持原样。改完在 100% 缩放下看最小的那张卡片：角上没有漏出的底色，靠角的文字和图标离弧线不小于 4px；告诉我哪些元素换了、哪些没换。

## 示例

<style>
  .st {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 8px;
    background: #f5f6f8;
    color: #1f2329;
    font:
      12px/16px system-ui,
      'PingFang SC',
      sans-serif;
  }
  .top {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .lg {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #5b616e;
    white-space: nowrap;
    visibility: hidden;
  }
  .lg i {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    background: #e5484d;
  }
  .on .lg {
    visibility: visible;
  }
  .sw {
    flex: none;
    height: 28px;
    padding: 0 12px;
    border: 1px solid #d5d9e0;
    border-radius: 6px;
    background: #fff;
    color: #5b616e;
    font: inherit;
    white-space: nowrap;
    cursor: pointer;
  }
  .sw[aria-checked='true'] {
    border-color: #3b5bdb;
    background: #e3e9fd;
    color: #2f49b8;
    font-weight: 600;
  }
  .sw:focus-visible {
    outline: 2px solid #3b5bdb;
    outline-offset: 2px;
  }
  .row {
    display: flex;
    gap: 20px;
  }
  .it {
    display: grid;
    justify-items: center;
    gap: 8px;
    margin: 0;
  }
  .it figcaption {
    color: #5b616e;
    white-space: nowrap;
  }
  .wrap {
    position: relative;
    width: 124px;
    height: 84px;
  }
  .cd {
    height: 100%;
    overflow: clip;
    border: 1px solid #c3c9d4;
    border-radius: 24px;
    background: #fff;
    box-shadow:
      0 2px 4px rgba(24, 36, 80, 0.06),
      0 8px 20px rgba(24, 36, 80, 0.12);
  }
  @supports (corner-shape: squircle) {
    .smooth .cd {
      corner-shape: squircle;
    }
  }
  .cv {
    display: block;
    height: 48px;
    background:
      radial-gradient(circle at 76% 34%, #ffd27a 0 10%, transparent 11%),
      linear-gradient(165deg, #9fc3ff, #dbe9ff 58%, #7fb48b 59%, #5a9569);
  }
  .cd b {
    display: block;
    padding: 8px 16px 0;
    font-weight: 600;
  }
  .ov {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.16s cubic-bezier(0.2, 0, 0, 1);
  }
  .on .ov {
    opacity: 1;
  }
  .ov .df {
    fill: #e5484d;
  }
  .ov .ln {
    fill: none;
    stroke: #1f2329;
    stroke-width: 1;
    stroke-dasharray: 3 3;
  }
  .msg {
    margin: 0;
    color: #5b616e;
    text-align: center;
  }
  @container (min-height: 260px) {
    .st {
      gap: 16px;
      font-size: 13px;
      line-height: 20px;
    }
    .row {
      zoom: 1.6;
    }
    .it figcaption {
      font-size: 8px;
      line-height: 12px;
    }
    .it {
      gap: 6px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .ov {
      transition: none;
    }
  }
</style>

<div class="st">
  <div class="top"><button type="button" class="sw" role="switch" aria-checked="false">叠加轮廓</button><span class="lg"><i></i>红色是两条轮廓的差</span></div>
  <div class="row">
    <figure class="it">
      <div class="wrap"><div class="cd"><i class="cv"></i><b>山野周报</b></div><svg class="ov" viewBox="0 0 124 84" aria-hidden="true"></svg></div>
      <figcaption>普通圆弧 · 半径 24</figcaption>
    </figure>
    <figure class="it smooth">
      <div class="wrap"><div class="cd"><i class="cv"></i><b>山野周报</b></div><svg class="ov" viewBox="0 0 124 84" aria-hidden="true"></svg></div>
      <figcaption>连续曲率 · 半径 24</figcaption>
    </figure>
  </div>
  <p class="msg" role="status"></p>
</div>

<script type="module">
export default function demo(root) {
  const W = 124, H = 84, R = 24, STEPS = 16;
  const st = root.querySelector('.st'), sw = root.querySelector('.sw'), msg = root.querySelector('.msg');
  const ok = CSS.supports('corner-shape', 'squircle');
  // 指数 2 是圆弧，4 是连续曲率；四个角顺时针各取一段
  const outline = (n) => {
    const k = 2 / n, p = [];
    for (let c = 0; c < 4; c++)
      for (let i = 0; i <= STEPS; i++) {
        const t = ((c % 2 ? STEPS - i : i) / STEPS) * (Math.PI / 2);
        const x = R * (1 - Math.cos(t) ** k), y = R * (1 - Math.sin(t) ** k);
        p.push((c === 1 || c === 2 ? W - x : x).toFixed(2) + ' ' + (c > 1 ? H - y : y).toFixed(2));
      }
    return 'M' + p.join('L') + 'Z';
  };
  const round = outline(2), smooth = outline(4);
  root.querySelectorAll('.it').forEach((it) => {
    const real = ok && it.classList.contains('smooth');
    it.querySelector('.ov').innerHTML =
      `<path class="df" fill-rule="evenodd" d="${round}${smooth}"/><path class="ln" d="${real ? round : smooth}"/>`;
  });
  const set = (on) => {
    sw.setAttribute('aria-checked', String(on));
    st.classList.toggle('on', on);
    msg.textContent = ok ? '本浏览器支持 corner-shape，右卡是真实效果' : '本浏览器不支持 corner-shape，右卡已退回圆弧';
  };
  sw.addEventListener('click', () => set(sw.getAttribute('aria-checked') !== 'true'));
  set(false);
  setTimeout(() => root.host.isConnected && sw.getAttribute('aria-checked') !== 'true' && set(true), 500);
}
</script>
