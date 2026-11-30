---
zh: 选择控件选型
en: Choosing a selection control
aka: 开关还是复选框 单选还是下拉 分段还是单选 滑块还是步进器 选择控件怎么挑
order: 35
---

## 是什么

让用户“选一个值”的控件有七八种：开关、复选框、单选组、分段控件、下拉选择、筛选标签、滑块、数字输入。按三步挑：选的是数值还是选项；点了就生效还是随表单提交；选项有多少、用户知不知道名字。示例把同一项设置用两种控件各做一遍，标出哪种对。

## 适合

设置页、表单、筛选栏、工具栏里要放一个选择项，先定用哪种控件的时候。

## 不适合

点了就执行的是动作，不是选择，用按钮或菜单，见「下拉控件的七种类型」；选日期用「日期与时间选择」。

## 注意

最常见的错是没看生效时机：设置页里点了就生效的项用了复选框，用户勾完到处找保存；表单里随提交生效的项用了开关，用户以为已经改好了。

## 要点

- 第一步，数值还是选项：选的是数值就只看要多准，大概的值、边拖边看效果用「滑块」，精确的小整数用带加减的「数字输入」，精确的大数和小数直接输入；选的是选项再走下面两步
- 第二步，生效时机：点了就生效的用「开关」（单项的开和关）、分段控件（几选一切视图，见「按钮组与分段控件」）、「快捷筛选标签」（点了就筛）；随表单一起提交的用复选框、单选组（见「单选组与复选组」）和「下拉选择」
- 第三步，选项多少和熟不熟：两个且是开和关，用开关或单个复选框；二到五个互斥的平铺出来，表单里用单选组，即时切换用分段控件；六个以上收进下拉；多到要翻找、用户又知道名字的，用可搜索的下拉；允许填列表以外的值，用可新建的组合框
- 多选：选项少就平铺复选框，多了用多选下拉（见「多选与标签输入」）或「穿梭框」
- 改对象属性的切换按钮（加粗、置顶）和筛列表的筛选标签长得像，不是一回事：前者改的是选中的对象，后者改的是列表显示哪些
- 同一个页面里同一类选择用同一种控件

## 提示词

给{页面}里的{设置项或字段}选控件。先定三件事：选的是{数值 / 选项}，是数值的话要{大概的值 / 精确的值}；这一项{点了就生效 / 随表单提交}；选项有{选项数}个，{单选 / 多选}，用户{知道名字能直接搜 / 要看到才知道有什么}。按答案选：大概的数值用滑块，精确的小整数用带加减的数字输入，大数和小数直接输入；点了就生效的单项用开关，几选一切视图用分段控件，筛列表用筛选标签；随表单提交的，两个选项用单个复选框或单选组，二到五个互斥用单选组，六个以上用下拉，多到要翻找且用户知道名字用可搜索的下拉。点了就执行的动作不放进选择控件。告诉我每一项选了哪种控件和理由，再用项目组件库自带的对应控件实现。

## 示例

<link rel="stylesheet" href="../../_shared/pick.css">
<style>
  .x {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
  .x :focus-visible {
    outline: 2px solid #3b5bdb;
    outline-offset: 1px;
  }
  .x-p {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px;
    overflow: hidden;
    border: 1px solid #e1e4ea;
    border-radius: 8px;
    background: #fff;
  }
  .x-p h4 {
    margin: 0;
    color: #d92d20;
    font-size: inherit;
    font-weight: 600;
  }
  .x-p.ok h4 {
    color: #12805c;
  }
  .x-note {
    margin: 0;
    color: #5b616e;
  }
  .x-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 28px;
  }
  .x-sw {
    flex: none;
    position: relative;
    width: 36px;
    height: 20px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: #868c98;
    cursor: pointer;
    transition: background-color 0.16s cubic-bezier(0.2, 0, 0, 1);
  }
  .x-sw::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.16s cubic-bezier(0.2, 0, 0, 1);
  }
  .x-sw[aria-checked='true'] {
    background: #3b5bdb;
  }
  .x-sw[aria-checked='true']::after {
    transform: translateX(16px);
  }
  .x-opt {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 20px;
    cursor: pointer;
  }
  .x-opt input {
    flex: none;
    width: 14px;
    height: 14px;
    margin: 0;
    accent-color: #3b5bdb;
  }
  .x-col {
    display: grid;
  }
  .x-wall {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    overflow-y: auto;
  }
  .x-sel {
    position: relative;
    display: block;
  }
  .x-sel select {
    width: 100%;
    height: 28px;
    padding: 0 24px 0 8px;
    border: 1px solid #868c98;
    border-radius: 6px;
    background: #fff;
    color: #1f2329;
    font: inherit;
    appearance: none;
    cursor: pointer;
  }
  .x-sel::after {
    content: '';
    position: absolute;
    top: 10px;
    right: 10px;
    width: 6px;
    height: 6px;
    border: solid #5b616e;
    border-width: 0 1.5px 1.5px 0;
    transform: rotate(45deg);
    pointer-events: none;
  }
  .x-seg {
    align-self: flex-start;
    display: flex;
    padding: 2px;
    border-radius: 8px;
    background: #e4e6eb;
  }
  .x-seg button {
    height: 24px;
    padding: 0 6px;
    border: 0;
    border-radius: 6px;
    background: none;
    color: #5b616e;
    font: inherit;
    white-space: nowrap;
    cursor: pointer;
  }
  .x-seg [aria-pressed='true'] {
    background: #fff;
    color: #1f2329;
    font-weight: 600;
    box-shadow: 0 1px 2px rgba(24, 36, 80, 0.12);
  }
  .x-in {
    width: 100%;
    min-width: 0;
    height: 28px;
    padding: 0 8px;
    border: 1px solid #868c98;
    border-radius: 6px;
    background: #fff;
    color: #1f2329;
    font: inherit;
  }
  .x-hits {
    display: grid;
  }
  .x-hits button {
    height: 20px;
    padding: 0 8px;
    border: 0;
    border-radius: 4px;
    background: none;
    color: #1f2329;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .x-hits button:hover,
  .x-hits [aria-selected='true'] {
    background: #e7ecfd;
  }
  .x-step {
    align-self: flex-start;
    display: flex;
    gap: 4px;
  }
  .x-step button {
    width: 28px;
    height: 28px;
    padding: 0;
    border: 1px solid #868c98;
    border-radius: 6px;
    background: #fff;
    color: #1f2329;
    font: inherit;
    cursor: pointer;
  }
  .x-step .x-in {
    width: 40px;
    padding: 0;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .x-range {
    width: 100%;
    height: 28px;
    margin: 0;
    accent-color: #3b5bdb;
  }
  @media (prefers-reduced-motion: reduce) {
    .x-sw,
    .x-sw::after {
      transition: none;
    }
  }
</style>

<script type="module">
import { pick } from '../../_shared/pick.ts';

// 一组对比：左边是合适的做法，右边是不合适的
const pair = (good, goodHtml, bad, badHtml) =>
  `<div class="x"><section class="x-p ok"><h4>✓ ${good}</h4>${goodHtml}</section><section class="x-p"><h4>✗ ${bad}</h4>${badHtml}</section></div>`;
const radios = (name, items, on) =>
  items.map((t, i) => `<label class="x-opt"><input type="radio" name="${name}" ${i === on ? 'checked' : ''}>${t}</label>`).join('');

const CITIES = ['北京', '上海', '广州', '深圳', '杭州', '南京', '成都', '武汉', '西安', '南昌', '南宁', '济南'];
const VIEWS = ['列表', '看板', '日历'];
const SHIP = ['快递', '门店自提', '同城配送'];

function instant(el) {
  const sw = el.querySelector('.x-sw'), [a, b] = el.querySelectorAll('.x-note'), box = el.querySelector('input');
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(on));
    a.textContent = on ? '已开启，立即生效' : '已关闭，立即生效';
  });
  box.addEventListener('change', () => (b.textContent = box.checked ? '勾了，还要保存吗？' : '取消了，生效了吗？'));
}

function views(el) {
  const btns = [...el.querySelectorAll('.x-seg button')], note = el.querySelector('.x-note');
  btns.forEach((x) =>
    x.addEventListener('click', () => {
      btns.forEach((y) => y.setAttribute('aria-pressed', String(y === x)));
      note.textContent = `已切到${x.textContent}视图`;
    }),
  );
}

function search(el) {
  const input = el.querySelector('.x-in'), hits = el.querySelector('.x-hits'), note = el.querySelector('.x-note');
  const draw = () => {
    const q = input.value.trim();
    const found = CITIES.filter((c) => q && c.includes(q)).slice(0, 2);
    hits.innerHTML = found.map((c) => `<button type="button" role="option" aria-selected="false">${c}</button>`).join('');
    note.textContent = found.length ? '' : q ? '没有匹配的城市' : '输入城市名';
    note.hidden = found.length > 0;
  };
  input.addEventListener('input', draw);
  hits.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    input.value = b.textContent;
    hits.innerHTML = '';
    note.hidden = false;
    note.textContent = `已选 ${b.textContent}`;
    input.focus();
  });
  draw();
}

function amount(el) {
  const num = el.querySelector('.x-step .x-in'), range = el.querySelector('.x-range'), note = el.querySelector('.x-p:last-child .x-note');
  const clamp = (v) => Math.min(99, Math.max(1, Math.round(+v) || 1));
  el.querySelectorAll('.x-step button').forEach((b) => b.addEventListener('click', () => (num.value = clamp(+num.value + +b.dataset.d))));
  num.addEventListener('change', () => (num.value = clamp(num.value)));
  range.addEventListener('input', () => (note.textContent = `想要 3，现在是 ${range.value}`));
}

export default function demo(root) {
  pick(
    root,
    [
      {
        name: '点了就生效',
        fit: '点了就生效用开关；复选框像还要点保存',
        html: pair(
          '开关',
          `<div class="x-line"><span id="x-dnd">消息免打扰</span><button type="button" class="x-sw" role="switch" aria-checked="true" aria-labelledby="x-dnd"></button></div><p class="x-note" role="status">已开启，立即生效</p>`,
          '复选框',
          `<div class="x-line"><label class="x-opt"><input type="checkbox" checked>消息免打扰</label></div><p class="x-note" role="status">勾了，还要保存吗？</p>`,
        ),
        init: instant,
      },
      {
        name: '三选一',
        fit: '二到五个互斥选项平铺；下拉要多点一次',
        html: pair(
          '单选组',
          `<div class="x-col" role="radiogroup" aria-label="配送方式">${radios('x-ship', SHIP, 0)}</div>`,
          '下拉选择',
          `<label class="x-sel"><select aria-label="配送方式">${SHIP.map((t) => `<option>${t}</option>`).join('')}</select></label><p class="x-note">点开才知道有哪几种</p>`,
        ),
      },
      {
        name: '切视图',
        fit: '即时切视图用分段控件；单选组像表单项',
        html: pair(
          '分段控件',
          `<div class="x-seg" role="group" aria-label="视图">${VIEWS.map((t, i) => `<button type="button" aria-pressed="${i === 1}">${t}</button>`).join('')}</div><p class="x-note" role="status">已切到看板视图</p>`,
          '单选组',
          `<div class="x-col" role="radiogroup" aria-label="视图">${radios('x-view', VIEWS, 1)}</div>`,
        ),
        init: views,
      },
      {
        name: '选项很多',
        fit: '选项多、用户知道名字：用可搜索的下拉',
        html: pair(
          '可搜索下拉',
          `<input class="x-in" role="combobox" aria-expanded="true" aria-controls="x-hits" aria-label="所在城市" value="南"><div class="x-hits" id="x-hits" role="listbox" aria-label="匹配的城市"></div><p class="x-note" role="status" hidden></p>`,
          '平铺单选',
          `<div class="x-wall" role="radiogroup" aria-label="所在城市" tabindex="0">${radios('x-city', CITIES, -1)}</div>`,
        ),
        init: search,
      },
      {
        name: '精确数值',
        fit: '精确的小整数用加减输入；滑块拖不准',
        html: pair(
          '数字输入',
          `<div class="x-step"><button type="button" data-d="-1" aria-label="减 1">−</button><input class="x-in" inputmode="numeric" aria-label="购买数量" value="3"><button type="button" data-d="1" aria-label="加 1">+</button></div><p class="x-note">每次加减 1 件</p>`,
          '滑块',
          `<input class="x-range" type="range" min="1" max="99" value="4" aria-label="购买数量"><p class="x-note" role="status">想要 3，现在是 4</p>`,
        ),
        init: amount,
      },
    ],
    '对比场景',
  );
}
</script>
