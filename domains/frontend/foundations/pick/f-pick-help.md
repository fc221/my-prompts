---
zh: 帮助与引导的五种形式
en: Five forms of help
aka: 帮助选型 新手引导选型 术语解释 帮助面板 引导清单 演示数据
order: 45
---

## 是什么

用户看不懂、不会用时给帮助的五种形式，按打断程度从轻到重排：就地一句、侧边帮助面板、分步引导、任务清单、样例环境。示例每种一个能操作的小样。

## 适合

产品里有陌生的术语、复杂的首次配置、带真实后果的操作，要定“怎么教”的时候。

## 不适合

界面文案、默认值或空状态能说清的，五种都不用，先改文案（见「空状态」）。告知操作结果不算帮助，看「消息提示的七档强度」。

## 注意

先选最轻的那一种。分步引导最容易用过头：每次改版都弹一轮，用户会养成直接点跳过的习惯，真要教的时候也没人看了。

## 要点

- 就地一句：字段名、指标口径、缩写这类一句话答得完的疑问，答案就挂在那个词旁边（如“次日留存”后面的问号）；一句话用「文字提示」，多行或带链接用「浮层卡片」；悬停、聚焦、触屏点击都能唤出
- 侧边帮助面板：说明有好几段、要一边看一边操作时用（如对着字段解释填开票信息）；用不带遮罩的「抽屉」停在页面一侧，主区域照常能输入，开关面板不动表单里已有的值
- 分步引导：页面区域多、新用户不知道从哪看起时用；每步圈出一处并配一句话，四步以内，随时能跳过，之后能从帮助入口重看；细节见「引导浮层」
- 任务清单：开通后有几件事做完才用得起来时用（如连上数据源、邀请成员）；每一项是否完成读系统里的真实状态，点过“下一步”不算；细节见「新手引导清单」
- 样例环境：操作一执行就收不回时用（退款、群发、删除）：备一份和正式数据隔开的演示数据供试手；全程醒目标出“演示数据”，试完能一键恢复
- 同一件事只用一种形式教；每种都写清什么时候出现、怎么关、关了以后从哪里再打开

## 提示词

{产品}的{功能或页面}要帮用户上手：用户卡在{卡住的地方}，这一步的后果{可撤销 / 不可撤销}。按从轻到重判断用哪一种：界面文案或空状态能说清，就只改文案；一句话答得完的疑问，用就地一句，挂在那个词旁边；说明有好几段、要边看边操作，用侧边帮助面板（不带遮罩，开关面板不动已填的值）；页面区域多、不知道从哪看起，用分步引导（{步数}步，四步以内，可跳过、可重看）；开通后有几件事做完才用得起来，用任务清单（每项是否完成读系统里的真实状态）；操作一执行就收不回，给样例环境（与正式数据隔开、全程标明演示数据、可一键恢复）。告诉我选了哪一种和理由，只实现这一种，并写清它什么时候出现、怎么关、关了以后从哪里再打开。

## 示例

<link rel="stylesheet" href="../../_shared/pick.css">
<style>
  .x {
    position: relative;
    display: grid;
    grid-template-columns: 6px minmax(0, 1fr);
    gap: 8px;
    width: 100%;
    max-width: 300px;
    height: 112px;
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
  .x :focus-visible {
    outline: 2px solid #3b5bdb;
    outline-offset: 1px;
  }
  .x-lv {
    display: flex;
    flex-direction: column-reverse;
    gap: 3px;
  }
  .x-lv i {
    flex: 1;
    border-radius: 3px;
    background: #e1e4ea;
  }
  .x-lv i.on {
    background: #3b5bdb;
  }
  .x-app {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid #e1e4ea;
    border-radius: 8px;
    background: #fff;
  }
  .x-pad {
    padding: 8px 12px;
  }
  .x-sk {
    display: block;
    height: 8px;
    margin-top: 8px;
    border-radius: 4px;
    background: #e8ebf0;
  }
  .x-note {
    margin: 0;
    color: #5b616e;
  }
  .x .x-btn {
    flex: none;
    height: 28px;
    padding: 0 12px;
    border: 1px solid #cdd2da;
    border-radius: 6px;
    background: #fff;
    white-space: nowrap;
  }
  .x-link {
    flex: none;
    color: #2b45b0;
    font-weight: 600;
    white-space: nowrap;
  }
  .x-kpi {
    position: relative;
    align-self: flex-start;
    display: flex;
    align-items: center;
    gap: 4px;
    color: #5b616e;
  }
  .x-q {
    position: relative;
    width: 16px;
    height: 16px;
    border: 1px solid #868c98;
    border-radius: 50%;
    font-size: 11px;
    line-height: 14px;
    text-align: center;
  }
  .x-q::after {
    content: '';
    position: absolute;
    inset: -7px;
  }
  .x-num {
    font-size: 24px;
    line-height: 32px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .x-tip {
    display: none;
    position: absolute;
    top: 50%;
    left: calc(100% + 8px);
    padding: 6px 8px;
    border-radius: 6px;
    background: #24292f;
    color: #fff;
    white-space: nowrap;
    transform: translateY(-50%);
  }
  .x-q:not(.off):is(:hover, :focus-visible, [aria-expanded='true']) ~ .x-tip {
    display: block;
  }
  .x-split {
    flex-direction: row;
  }
  .x-form {
    flex: 1;
    min-width: 0;
    display: grid;
    align-content: center;
    gap: 4px;
    padding: 6px 8px;
  }
  .x-form label {
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr);
    align-items: center;
    color: #5b616e;
  }
  .x-form input {
    min-width: 0;
    height: 28px;
    padding: 0 6px;
    border: 1px solid #cdd2da;
    border-radius: 6px;
    background: #fff;
    color: #1f2329;
    font: inherit;
  }
  .x-form .x-btn {
    justify-self: start;
  }
  .x-side {
    flex: none;
    width: 112px;
    padding: 8px;
    border-left: 1px solid #e1e4ea;
    background: #f7f8fa;
  }
  .x-side b {
    display: block;
    margin-bottom: 4px;
  }
  .x-bar {
    display: flex;
    gap: 8px;
    padding: 8px 8px 0;
  }
  .x-bar span {
    height: 24px;
    padding: 0 8px;
    border: 1px solid #cdd2da;
    border-radius: 6px;
    line-height: 22px;
    white-space: nowrap;
  }
  .x-bar .hot {
    border-color: #3b5bdb;
    box-shadow: 0 0 0 2px #c5d0fa;
  }
  .x-pop {
    margin: 8px;
    padding: 6px 8px;
    border-radius: 6px;
    background: #24292f;
    color: #fff;
  }
  .x-pop p {
    margin: 0 0 4px;
  }
  .x-pop div {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
  .x-pop button {
    height: 24px;
    color: #a9bcff;
    font-weight: 600;
  }
  .x-pop :focus-visible {
    outline-color: #fff;
  }
  .x-head {
    display: flex;
    justify-content: space-between;
    padding: 8px 12px 4px;
  }
  .x-head span {
    color: #5b616e;
    font-variant-numeric: tabular-nums;
  }
  .x-task {
    display: grid;
    grid-template-columns: 16px minmax(0, 1fr) auto;
    align-items: center;
    gap: 8px;
    height: 24px;
    padding: 0 12px;
  }
  .x-task i {
    width: 14px;
    height: 14px;
    border: 1.5px solid #868c98;
    border-radius: 50%;
    color: #fff;
    font-size: 10px;
    font-style: normal;
    line-height: 11px;
    text-align: center;
  }
  .x-task.done i {
    border-color: #12805c;
    background: #12805c;
  }
  .x-task small {
    color: #5b616e;
    font-size: inherit;
    white-space: nowrap;
  }
  .x-demo {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    height: 28px;
    padding: 0 8px;
    background: repeating-linear-gradient(135deg, #fff4d6 0 8px, #ffeab8 8px 16px);
    color: #6b4300;
    font-weight: 600;
  }
  .x-demo .x-link {
    color: #6b4300;
    text-decoration: underline;
  }
  .x-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    height: 26px;
    padding: 0 8px;
    border-bottom: 1px solid #eef0f3;
  }
  .x-row small {
    color: #5b616e;
    font-size: inherit;
  }
  .x-row .x-link {
    color: #c92a2a;
  }
</style>

<script type="module">
import { pick } from '../../_shared/pick.ts';

// 左侧刻度条：打断程度，越高越重
const wrap = (lv, inner) =>
  `<div class="x"><div class="x-lv" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= lv ? 'on' : ''}"></i>`).join('')}</div>${inner}</div>`;

// 悬停和键盘聚焦由样式唤出；点击是触屏的入口，Esc 先收起
function hint(el) {
  const q = el.querySelector('.x-q');
  const pin = (on) => q.setAttribute('aria-expanded', String(on));
  q.addEventListener('click', () => {
    q.classList.remove('off');
    pin(q.getAttribute('aria-expanded') !== 'true');
  });
  q.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    q.classList.add('off');
    pin(false);
  });
  q.addEventListener('blur', () => q.classList.remove('off'));
}

function panel(el) {
  const btn = el.querySelector('.x-btn'), side = el.querySelector('.x-side');
  btn.addEventListener('click', () => {
    side.hidden = !side.hidden;
    btn.setAttribute('aria-expanded', String(!side.hidden));
    btn.textContent = side.hidden ? '填写说明' : '收起说明';
  });
}

const STEPS = [
  ['新建', '从这里新建一个项目'],
  ['导入', '已有的数据从这里导入'],
  ['分享', '做完后从这里发给同事'],
];

function tour(el) {
  const marks = [...el.querySelectorAll('.x-bar span')], pop = el.querySelector('.x-pop'), again = el.querySelector('.x-again');
  let at = 0;
  const draw = () => {
    const open = at < STEPS.length;
    marks.forEach((m, i) => m.classList.toggle('hot', open && i === at));
    pop.hidden = !open;
    again.hidden = open;
    if (!open) return;
    pop.querySelector('p').textContent = `${at + 1} / ${STEPS.length}　${STEPS[at][1]}`;
    pop.querySelector('[data-next]').textContent = at === STEPS.length - 1 ? '完成' : '下一步';
  };
  pop.querySelector('[data-next]').addEventListener('click', () => {
    at += 1;
    draw();
    if (at >= STEPS.length) again.querySelector('button').focus();
  });
  pop.querySelector('[data-skip]').addEventListener('click', () => {
    at = STEPS.length;
    draw();
    again.querySelector('button').focus();
  });
  again.querySelector('button').addEventListener('click', () => {
    at = 0;
    draw();
    pop.querySelector('[data-next]').focus();
  });
  draw();
}

const TASKS = [
  ['邀请成员', '已有 3 人加入', '去邀请'],
  ['连接数据源', '已连上 1 个库', '去连接'],
  ['发布第一份报表', '已发布 1 份', '去发布'],
];

function tasks(el) {
  const list = el.querySelector('[data-list]'), count = el.querySelector('.x-head span');
  const done = [true, false, false];
  const draw = () => {
    list.innerHTML = TASKS.map(([name, result, go], i) =>
      done[i]
        ? `<div class="x-task done"><i aria-hidden="true">✓</i><span>${name}</span><small>${result}</small></div>`
        : `<div class="x-task"><i aria-hidden="true"></i><span>${name}</span><button type="button" class="x-link" data-i="${i}">${go}</button></div>`,
    ).join('');
    count.textContent = `已完成 ${done.filter(Boolean).length} / ${TASKS.length}`;
  };
  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    done[+b.dataset.i] = true;
    draw();
    (list.querySelector('button') || el).focus();
  });
  draw();
}

const ORDERS = [
  ['示例订单 D-1024', '¥86.00'],
  ['示例订单 D-1025', '¥129.00'],
];

function sandbox(el) {
  const list = el.querySelector('[data-list]'), note = el.querySelector('.x-note');
  let refunded = [];
  const draw = () => {
    list.innerHTML = ORDERS.map(([name, price], i) =>
      `<div class="x-row"><span>${name}</span>${refunded.includes(i) ? '<small>已退款（演示）</small>' : `<small>${price}</small><button type="button" class="x-link" data-i="${i}">退款</button>`}</div>`,
    ).join('');
  };
  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]');
    if (!b) return;
    refunded.push(+b.dataset.i);
    draw();
    note.textContent = `演示里退了 ${refunded.length} 笔，正式订单没动`;
    el.querySelector('.x-demo button').focus();
  });
  el.querySelector('.x-demo button').addEventListener('click', () => {
    refunded = [];
    draw();
    note.textContent = '演示数据已恢复原样';
  });
  draw();
}

export default function demo(root) {
  pick(
    root,
    [
      {
        name: '就地一句',
        fit: '最轻：一句话答得完，答案挂在那个词旁边',
        html: wrap(
          1,
          `<div class="x-app x-pad"><div class="x-kpi">次日留存<button type="button" class="x-q" aria-label="次日留存是什么" aria-expanded="true">?</button><div class="x-tip" role="tooltip">次日还回来的新用户占比</div></div>
            <div class="x-num">42.6%</div><i class="x-sk" style="width:72%"></i><i class="x-sk" style="width:48%"></i></div>`,
        ),
        init: hint,
      },
      {
        name: '帮助面板',
        fit: '说明有好几段：边看边填，表单照常能输入',
        html: wrap(
          2,
          `<div class="x-app x-split"><div class="x-form">
            <label>税号<input aria-label="税号" value="9131 0000"></label>
            <label>开户行<input aria-label="开户行" placeholder="待填写"></label>
            <button type="button" class="x-btn" aria-expanded="true">收起说明</button></div>
            <aside class="x-side" aria-label="填写说明"><b>税号</b><p class="x-note">在营业执照右上角，共 18 位</p></aside></div>`,
        ),
        init: panel,
      },
      {
        name: '分步引导',
        fit: '页面区域多：每步圈出一处，随时能跳过',
        html: wrap(
          3,
          `<div class="x-app"><div class="x-bar">${STEPS.map(([n]) => `<span>${n}</span>`).join('')}</div>
            <div class="x-pop"><p role="status"></p><div><button type="button" data-skip>跳过</button><button type="button" data-next></button></div></div>
            <p class="x-note x-again x-pad" hidden>引导已关闭 <button type="button" class="x-link">再看一遍</button></p></div>`,
        ),
        init: tour,
      },
      {
        name: '任务清单',
        fit: '开通后的必做事项：真做完了才打勾',
        html: wrap(4, `<div class="x-app"><div class="x-head"><b>开始使用</b><span role="status"></span></div><div data-list></div></div>`),
        init: tasks,
      },
      {
        name: '样例环境',
        fit: '最重：收不回的操作，先在演示数据上试手',
        html: wrap(
          5,
          `<div class="x-app"><div class="x-demo"><span>演示数据</span><button type="button" class="x-link">恢复原样</button></div>
            <div data-list></div><p class="x-note" role="status" style="padding:4px 8px">随便点，动的只是示例数据</p></div>`,
        ),
        init: sandbox,
      },
    ],
    '帮助形式',
  );
}
</script>
