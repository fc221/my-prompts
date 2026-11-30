---
zh: 长文本截断
en: Text truncation
aka: 中间省略 文件名省略 文字溢出 省略号 多行截断 line-clamp text-overflow
order: 40
---

## 是什么

文字放不下时省哪一头、省完还分不分得清、去哪看全文的一套规则。示例是同一款商品的三个规格，名字只差结尾：尾部省略时三行一模一样，中间省略保住了尺寸和颜色。

## 适合

表格单元格、列表行、上传文件列表、面包屑、标签页标题、卡片标题这类宽度有限又会遇到长内容的位置。

## 不适合

金额、日期、数量不截断，放不下就调列宽或换单位，格式见「金额与单位」「日期时间」；译文变长把按钮撑破是另一件事，看「译文变长」。

## 注意

省完之后，同一屏里两条不同的内容看起来一样，就算做错。改成两行，或加大保留的字数，直到分得清。

## 要点

- 先看差异在哪头：差异在开头的（标题、人名）省尾部；差异在结尾的（商品规格、文件的版本和扩展名、路径、编号）省中间，保住开头和结尾
- 中间省略没有现成的 CSS 属性：把文字拆成“可缩的头”和“不缩的尾”两段，尾段固定保留结尾那一节（规格、扩展名、编号末几位）和它前面几个字
- 能换行的地方先换行：卡片标题、详情最多两行；表格单元格才单行省略
- 总有办法看全文，键盘和触屏也够得着：聚焦时也出提示，或者能展开、能点进详情
- 截断只做在视觉上：文字本身保持完整，读屏读全文，复制出来的也是全文
- 验收用一组只差结尾的真实名字，在最窄宽度下看分不分得清

## 提示词

处理{页面}里{列表或表格}的长文本：先判断每一列的差异在开头还是结尾，{差异在开头的列}尾部省略，{差异在结尾的列，如 规格名、文件名、编号}中间省略，做法是拆成可缩的头和不缩的尾两段，尾段保留结尾那一节和它前面 {保留字数} 个字；卡片标题和详情允许两行，表格单元格单行省略；金额、日期、数量不截断。被截断的文字悬停和聚焦时都能看到全文，触屏能展开或点进详情；DOM 里保留完整文字，读屏和复制拿到的是全文。用一组只差结尾的真实名字在最窄宽度下验收，告诉我哪些列用了哪种省略。

## 示例

<style>
  .st {
    --w: 20;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px;
    background: #f5f6f8;
    color: #1f2329;
    font:
      12px/16px system-ui,
      'PingFang SC',
      sans-serif;
  }
  .top {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: 100%;
  }
  .seg {
    flex: none;
    display: flex;
    padding: 2px;
    border-radius: 8px;
    background: #e4e6eb;
  }
  .seg button {
    height: 28px;
    padding: 0 8px;
    border: 0;
    border-radius: 6px;
    background: none;
    color: #5b616e;
    font: inherit;
    white-space: nowrap;
    cursor: pointer;
  }
  .seg [aria-pressed='true'] {
    background: #fff;
    color: #1f2329;
    font-weight: 600;
    box-shadow: 0 1px 2px rgba(24, 36, 80, 0.12);
  }
  .seg button:focus-visible,
  .rg input:focus-visible {
    outline: 2px solid #3b5bdb;
    outline-offset: 1px;
  }
  .rg {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 4px;
    color: #5b616e;
    white-space: nowrap;
  }
  .rg input {
    width: 72px;
    min-width: 40px;
    margin: 0;
    accent-color: #3b5bdb;
  }
  .list {
    flex: none;
    width: min(100%, calc(var(--w) * 1em));
    margin: 0;
    padding: 0;
    list-style: none;
    border: 1px solid #d5d9e0;
    border-radius: 6px;
    background: #fff;
  }
  .list li {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
    padding: 2px 8px;
  }
  .list li + li {
    border-top: 1px solid #eceef2;
  }
  .list svg {
    flex: none;
    width: 16px;
    height: 16px;
    fill: none;
    stroke: #868c98;
    stroke-width: 1.75;
    stroke-linejoin: round;
  }
  .list small {
    flex: none;
    min-width: 4em;
    text-align: right;
    color: #5b616e;
    font-size: inherit;
    font-variant-numeric: tabular-nums;
  }
  .name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  [data-m='mid'] .name {
    display: flex;
  }
  [data-m='mid'] .hd {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  [data-m='mid'] .tl {
    flex: none;
  }
  [data-m='two'] .name {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    white-space: normal;
    word-break: break-all;
  }
  .msg {
    flex: none;
    margin: 0;
    color: #12805c;
    text-align: center;
  }
  .msg.bad {
    color: #d92d20;
  }
  @container (min-height: 260px) {
    .st {
      gap: 12px;
      font-size: 15px;
      line-height: 20px;
    }
    .list li {
      min-height: 44px;
    }
    .rg input {
      width: 120px;
    }
  }
</style>

<div class="st" data-m="tail">
  <div class="top">
    <div class="seg" role="group" aria-label="截断方式">
      <button type="button" data-m="tail" aria-pressed="true">尾部省略</button>
      <button type="button" data-m="mid" aria-pressed="false">中间省略</button>
      <button type="button" data-m="two" aria-pressed="false">两行</button>
    </div>
    <label class="rg">宽度<input type="range" min="15" max="28" step="1" value="20" aria-label="列表宽度" /></label>
  </div>
  <ul class="list" aria-label="选择要补货的规格"></ul>
  <p class="msg" role="status"></p>
</div>

<script type="module">
const ITEMS = [
  ['云杉实木电动升降书', '桌-140-原木', '48 件'],
  ['云杉实木电动升降书', '桌-160-原木', '52 件'],
  ['云杉实木电动升降书', '桌-160-胡桃', '310 件'],
];
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/></svg>';
const LABEL = { tail: '尾部省略', mid: '中间省略', two: '两行' };

export default function demo(root) {
  const st = root.querySelector('.st'), list = root.querySelector('.list'), msg = root.querySelector('.msg');
  const btns = [...root.querySelectorAll('.seg button')], range = root.querySelector('.rg input');
  list.innerHTML = ITEMS.map(
    ([head, tail, size]) =>
      `<li>${ICON}<span class="name" data-clip><span class="hd">${head}</span><span class="tl">${tail}</span></span><small>${size}</small></li>`,
  ).join('');
  const names = [...list.querySelectorAll('.name')];
  const rg = document.createRange();

  // 这一行实际显示出来的头和尾：a 是省略号前面的字，z 是省略号后面保住的字
  const shown = (el) => {
    const hd = el.firstChild.firstChild, tl = el.lastChild.firstChild, full = hd.data + tl.data;
    const whole = { a: full, z: '', cut: false };
    const dots = parseFloat(getComputedStyle(el).fontSize);
    const width = (n) => {
      rg.setStart(hd, 0);
      n <= hd.length ? rg.setEnd(hd, n) : rg.setEnd(tl, n - hd.length);
      return rg.getBoundingClientRect().width;
    };
    const fit = (max, room) => {
      let k = max;
      while (k > 0 && width(k) > room - dots) k--;
      return k;
    };
    if (st.dataset.m === 'two') return el.scrollHeight > el.clientHeight + 1 ? { a: '', z: '', cut: true } : whole;
    if (st.dataset.m === 'mid') {
      const box = el.firstChild;
      return box.scrollWidth <= box.clientWidth ? whole : { a: hd.data.slice(0, fit(hd.length, box.clientWidth)), z: tl.data, cut: true };
    }
    return el.scrollWidth <= el.clientWidth ? whole : { a: full.slice(0, fit(full.length, el.clientWidth)), z: '', cut: true };
  };
  // 两行都被省略、保住的尾相同、露出的头一个包含另一个：看不出是两个规格
  const alike = (p, q) => p.cut && q.cut && p.z === q.z && (p.a.startsWith(q.a) || q.a.startsWith(p.a));

  const report = () => {
    const [a, b, c] = names.map(shown);
    const pairs = [alike(a, b), alike(a, c), alike(b, c)].filter(Boolean).length;
    msg.classList.toggle('bad', pairs > 0);
    msg.textContent =
      LABEL[st.dataset.m] +
      '：' +
      (pairs === 3
        ? '✗ 三行看起来一样，分不清'
        : pairs
          ? '✗ 有两行看起来一样'
          : a.cut || b.cut || c.cut
            ? '✓ 三个规格都分得清'
            : '全名放得下，没有省略');
  };
  const set = (m) => {
    st.dataset.m = m;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
    report();
  };
  btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.m)));
  range.addEventListener('input', () => {
    st.style.setProperty('--w', range.value);
    report();
  });

  let touched = false;
  st.addEventListener('pointerdown', () => (touched = true), { once: true });
  st.addEventListener('keydown', () => (touched = true), { once: true });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return set('mid');
  set('tail');
  setTimeout(() => root.host.isConnected && !touched && set('mid'), 600);
}
</script>
