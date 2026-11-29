---
zh: 底部标签栏的五种样式
en: Five looks for a bottom tab bar
aka: 底部导航样式 标签栏选型 悬浮标签栏 胶囊导航 悬浮底栏 指示线标签栏
of: c-tabbar
tab: 五种样式
order: 81
---

## 是什么

同样是手机底部的一排入口，标签栏可以长成五种样子：等分贴底、悬浮胶囊、中间主按钮、凹槽、滑动指示线。它们占的地方和存在感不一样，中间主按钮还多出一个不切页的动作。示例都能点。

## 适合

确定用底部标签栏之后，定它长什么样。尺寸、角标、保留滚动位置这些细节看「底部标签栏」，这条只管选样式。

## 不适合

入口超过 5 个时先把次要的收进“我的”，再来选样式；桌面宽度用「侧栏导航」或「顶栏」。

## 注意

存在感越强的样式越挑场合：凹槽和悬浮胶囊都在和内容抢注意力，每天要切几十次的工具类产品用等分贴底最省心。同一个产品只用一种，换了样式用户会以为换了一套导航。

## 要点

- 等分贴底：默认选择，入口 3–5 个、切换频繁的工具和内容产品都用它；条身贴住屏幕底边，上沿一条细线，当前项强调色加实心图标；做法就是「底部标签栏」
- 悬浮胶囊：地图、图片流、视频这类内容铺满屏幕时用；条身离屏幕左右和底边各 16px（底边另加安全区），圆角 999px，阴影用浮层那一档（见「阴影层级与边框」）；入口最多 4 个；内容区底部留出条高加 32px，最后一条能完整滚到胶囊上方
- 中间主按钮：新建是最核心、最高频的动作时用；两侧各放两个标签，正中一个凸起的圆按钮，它只负责新建，不切页，也不会变成当前项；细节见「标签栏正中的主按钮」
- 凹槽：消费类 App 和活动页想在导航上留一点品牌记忆时用，入口 3–5 个；当前项处挖出一段圆弧，圆按钮托着图标浮在里面，切换时凹槽跟着滑过去；细节见「凹槽底部导航」
- 滑动指示线：风格克制、想让切换有方向感时用；当前项上沿一条 2px 高、24px 宽的短线，切换时用 transform 滑到新位置，240ms；在组件库的标签页上做时沿用它自带的指示条
- 五种共用一套底线：每项图标加文字，当前项同时用颜色和实心图标（或字重）区分，每项可点高度 ≥ 44px，底部加 env(safe-area-inset-bottom)；减少动态效果时凹槽和指示线直接到位
- 跟 AI 说清楚四件事：入口有几个、有没有一个在哪一页都要能开始的新建动作、内容是不是铺满屏幕、品牌表达排第几

## 提示词

给{产品}的{H5 / App 式页面}做底部标签栏，一级入口是{入口清单}。{有 / 没有}一个在哪一页都要能开始的新建动作；内容{铺满屏幕（地图、图片流、视频） / 是普通的列表和表单}；品牌表达在这里{重要 / 次要}。按这个规则选样式：有核心的新建动作用中间主按钮；内容铺满屏幕用悬浮胶囊；品牌表达重要且入口 3–5 个用凹槽；想让切换有方向感用滑动指示线；其余用等分贴底。告诉我选了哪一种和理由，然后只实现这一种。

选定后在项目组件库的标签页或横向菜单上做（Element Plus el-tabs tab-position="bottom" stretch；Naive UI n-tabs placement="bottom" justify-content="space-evenly"；Ant Design Vue a-tabs tabPosition="bottom" centered），切换和当前项用组件的，外观靠样式覆盖；凹槽的条身组件库没有，用一条 SVG 路径自己画。每项 24px 图标加 12px 文字，当前项强调色加实心图标，每项可点高度不小于 44px，条高 56px 并加 env(safe-area-inset-bottom)；悬浮胶囊离左右和底边各 16px、圆角 999px，内容区底部留出条高加 32px；中间主按钮只负责新建，不带 aria-current；指示线只动 transform，240ms，减少动态效果时指示线和凹槽直接到位；切换时保留各页的滚动位置。

## 示例

<link rel="stylesheet" href="../../_shared/pick.css">
<style>
  .x {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 264px;
    height: 96px;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 0 0 1px #dfe2e8;
    font-size: 12px;
    line-height: 16px;
  }
  @container (min-height: 260px) {
    .x {
      zoom: 1.5;
    }
  }
  :where(.x) button {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .x button:focus-visible {
    outline: 2px solid #3b5bdb;
    outline-offset: -2px;
    border-radius: 8px;
  }
  .x-pg {
    flex: 1;
    margin: 0;
    padding: 6px 12px 0;
    color: #3d434d;
  }
  .x-bar {
    position: relative;
    flex: none;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    height: 52px;
    border-radius: 0 0 12px 12px;
  }
  .x-bar [data-tab] {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding-top: 6px;
    color: #5b616e;
    font-size: 11px;
    line-height: 14px;
    white-space: nowrap;
  }
  .x-bar svg {
    display: block;
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linejoin: round;
  }
  .x-bar [aria-current] {
    color: #2f4fd0;
    font-weight: 600;
  }
  .x-bar [aria-current] svg {
    fill: currentColor;
  }
  .x-bar [aria-current] svg :not(:first-child) {
    stroke: #fff;
  }

  .x-flat .x-bar,
  .x-ink .x-bar {
    border-top: 1px solid #dfe2e8;
  }

  .x-pill {
    background: linear-gradient(140deg, #dcebd9, #cfe0ee 55%, #e9e2cf);
  }
  .x-pill .x-bar {
    height: 44px;
    margin: 0 8px 8px;
    border-radius: 999px;
    background: #fff;
    box-shadow:
      0 2px 4px rgb(38 50 44 / 6%),
      0 8px 20px rgb(38 50 44 / 12%);
  }
  .x-pill [data-tab] {
    padding-top: 4px;
    gap: 0;
  }

  .x-fab .x-bar {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    border-top: 1px solid #dfe2e8;
  }
  .x-fab .x-add {
    justify-self: center;
    width: 40px;
    height: 40px;
    margin-top: -12px;
    border-radius: 50%;
    background: #3b5bdb;
    color: #fff;
    box-shadow: 0 2px 8px rgb(47 79 208 / 32%);
  }
  .x-add svg {
    margin: auto;
    stroke-width: 2.2;
    stroke-linecap: round;
    transition: transform 0.16s cubic-bezier(0.2, 0, 0, 1);
  }
  .x-add[aria-expanded='true'] svg {
    transform: rotate(45deg);
  }
  .x-fab .x-add:focus-visible {
    outline-offset: 2px;
    border-radius: 50%;
  }

  .x-notch {
    background: #eef0f4;
  }
  .x-notch .x-bar {
    padding: 0 8px;
  }
  .x-bar .x-shape {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: #fff;
    stroke: none;
    filter: drop-shadow(0 -1px 3px rgb(31 35 41 / 10%));
  }
  .x-ball {
    position: absolute;
    top: -18px;
    left: -18px;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #3b5bdb;
  }
  .x-notch [data-tab] svg {
    transition: transform 0.24s cubic-bezier(0.2, 0, 0, 1);
  }
  .x-notch [aria-current] svg {
    fill: none;
    color: #fff;
    transform: translateY(-16px);
  }
  .x-notch [aria-current] svg :not(:first-child) {
    stroke: currentColor;
  }

  .x-line {
    position: absolute;
    top: -1px;
    left: 0;
    width: 25%;
    height: 2px;
    background: linear-gradient(#3b5bdb 0 0) center / 24px 2px no-repeat;
    transform: translateX(calc(var(--i, 0) * 100%));
    transition: transform 0.24s cubic-bezier(0.2, 0, 0, 1);
  }
  @media (prefers-reduced-motion: reduce) {
    .x-line,
    .x-add svg,
    .x-notch [data-tab] svg {
      transition: none;
    }
  }
</style>

<script type="module">
import { pick } from '../../_shared/pick.ts';

const ICON = {
  首页: '<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/>',
  消息: '<path d="M4 5h16v11H10l-4 4v-4H4z"/>',
  发现: '<circle cx="12" cy="12" r="8"/><path d="m15 9-2 4-4 2 2-4z"/>',
  我的: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6z"/>',
};
const tab = (n) =>
  `<button type="button" data-tab><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>${n}</button>`;
const FOUR = Object.keys(ICON).map(tab).join('');
const shell = (cls, inner) =>
  `<div class="x ${cls}"><p class="x-pg" role="status"></p><nav class="x-bar" aria-label="示例导航">${inner}</nav></div>`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 五种样子共用的切页：点哪项，哪项成为当前页
function bar(el, after) {
  const nav = el.querySelector('.x-bar');
  const say = el.querySelector('.x-pg');
  const btns = [...nav.querySelectorAll('[data-tab]')];
  let cur = 0;
  const go = (i, first) => {
    cur = i;
    btns.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    nav.style.setProperty('--i', i);
    say.textContent = `当前页：${btns[i].textContent}`;
    after?.(i, first);
  };
  btns.forEach((b, i) => b.addEventListener('click', () => go(i)));
  go(0, true);
  return { say, name: () => btns[cur].textContent };
}

export default function demo(root) {
  pick(
    root,
    [
      {
        name: '等分贴底',
        fit: '默认选择，入口 3–5 个、切换频繁',
        html: shell('x-flat', FOUR),
        init: (el) => bar(el),
      },
      {
        name: '悬浮胶囊',
        fit: '地图、图片流这类内容铺满屏幕时',
        html: shell('x-pill', FOUR),
        init: (el) => bar(el),
      },
      {
        name: '中间主按钮',
        fit: '新建是核心动作，哪一页都要能点到',
        html: shell(
          'x-fab',
          `${tab('首页')}${tab('消息')}<button type="button" class="x-add" aria-label="新建" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>${tab('发现')}${tab('我的')}`,
        ),
        init: (el) => {
          const { say, name } = bar(el);
          const add = el.querySelector('.x-add');
          add.addEventListener('click', () => {
            const open = add.getAttribute('aria-expanded') !== 'true';
            add.setAttribute('aria-expanded', String(open));
            add.setAttribute('aria-label', open ? '收起新建菜单' : '新建');
            say.textContent = `新建菜单${open ? '已打开' : '已收起'}，仍在${name()}`;
          });
        },
      },
      {
        name: '凹槽',
        fit: '消费类 App，要一点品牌记忆',
        html: shell(
          'x-notch',
          `<svg class="x-shape" viewBox="0 0 264 52" aria-hidden="true"><path/></svg><i class="x-ball"></i>${FOUR}`,
        ),
        init: (el) => {
          const path = el.querySelector('path');
          const ball = el.querySelector('.x-ball');
          let x;
          let run = 0;
          // 条身是一条路径，凹槽中心 x 变了就重画；圆球用同一个 x
          const draw = (v) => {
            x = v;
            path.setAttribute('d', `M0 0H${v - 34}C${v - 24} 0 ${v - 24} 20 ${v} 20S${v + 24} 0 ${v + 34} 0H264V40a12 12 0 0 1-12 12H12A12 12 0 0 1 0 40Z`);
            ball.style.transform = `translateX(${v}px)`;
          };
          bar(el, (i, first) => {
            const to = 39 + i * 62;
            const from = x ?? to;
            const id = ++run;
            const t0 = performance.now();
            const tick = (t) => {
              if (id !== run || !path.isConnected) return;
              const k = first || calm ? 1 : Math.min(1, Math.max(0, (t - t0) / 240));
              draw(from + (to - from) * (1 - (1 - k) ** 3));
              if (k < 1) requestAnimationFrame(tick);
            };
            tick(t0);
          });
        },
      },
      {
        name: '滑动指示线',
        fit: '风格克制，切换要有方向感',
        html: shell('x-ink', `<i class="x-line"></i>${FOUR}`),
        init: (el) => bar(el),
      },
    ],
    '标签栏样式',
  );
}
</script>
