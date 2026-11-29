---
zh: 分组菜单的高亮滑块
en: Grouped menu highlight
aka: 侧栏高亮滑块 分组高亮 跨组淡入淡出 侧栏选中动画
order: 32
of: nav-pill
tab: 分组侧栏
---

## 是什么

竖向分组的侧栏菜单里，当前项的高亮底在同一组内切换时滑过去；换到另一组时，旧位置淡出、新位置淡入，底色不横穿组名和夹在中间的其他项。

## 适合

带分组标题的后台侧栏、设置页左侧的分类、文档目录这类一栏里分了几段的竖向菜单。

## 不适合

只有一组的横向导航用「导航悬停滑块」；标签切换想要拉伸的手感用「会拉伸的选中块」；分组会折叠、项数经常变的长目录直接切换高亮。

## 注意

整栏共用一块高亮时，跨组切换会带着底色穿过组名和中间所有的项，离得越远越晃眼。滑动只在同一组里才表达“从这一项到那一项”。

## 要点

- 每组放一块自己的高亮块，绝对定位在该组的列表后面；组内切换用 transform 移到目标项，240ms 标准缓出。
- 跨组切换：旧组的高亮块 100ms 淡出，新组的高亮块直接放到目标项的位置、160ms 淡入，两块都不做位移。
- 首次渲染、刷新、分组展开收起、容器尺寸变化时直接对齐，不播动画。
- 连续点击从当前位置接着走，停在最后一次点的那一项。
- 当前页由路由决定：当前项带 aria-current="page"，字重和字色也和别的项不同，高亮块对读屏隐藏。
- 用视图过渡写：每组的当前项按组起一个 view-transition-name，同名的前后两帧才连成一段滑动，换组时名字不同，自然是淡出淡入；同一时刻同名的元素只能有一个，重名整次过渡被跳过；根快照的整页淡入淡出要关掉。
- 浏览器不支持视图过渡时直接切换；减少动态效果时高亮直接到位。

## 提示词

给{分组侧栏菜单}的当前项高亮加「分组菜单的高亮滑块」：每个分组在列表后面放一块自己的圆角高亮块（绝对定位、对读屏隐藏）；当前项在同一组内变化时，高亮块用 transform 移到新项，240ms 标准缓出；当前项换到另一组时，旧组的高亮块 100ms 淡出，新组的高亮块直接出现在目标项的位置并 160ms 淡入，不做跨组位移；首次渲染、刷新、分组展开收起和尺寸变化时直接对齐、不播动画；连续点击从当前位置接着走。当前页由路由决定，当前项带 aria-current="page" 并加重字重。减少动态效果时高亮直接到位。

## 示例

<link rel="stylesheet" href="../../_shared/interactions-base.css">
<style>
.st{display:grid;grid-template-columns:minmax(0,136px) minmax(0,1fr);--ih:22px}
.side{position:relative;display:flex;flex-direction:column;gap:6px;padding:8px;border-right:1px solid #e3e6eb;background:#fff}
.g h4{margin:0;padding:0 8px;color:#7b8190;font-size:11px;font-weight:500;line-height:18px}
.list{position:relative;display:grid}
.list a{position:relative;z-index:1;display:flex;align-items:center;height:var(--ih);padding:0 8px;border-radius:6px;color:#3f4550;font-size:12px;text-decoration:none;white-space:nowrap}
.list a[aria-current]{color:#2f4ac0;font-weight:600}
.hl{position:absolute;left:0;right:0;top:0;height:var(--ih);border-radius:6px;background:#e4e9ff;opacity:0;pointer-events:none;transition:transform .24s cubic-bezier(.2,0,0,1),opacity .1s linear}
.hl.on{opacity:1;transition:transform .24s cubic-bezier(.2,0,0,1),opacity .16s linear}
.hl.all{left:8px;right:8px}
.snap .hl{transition:none}
.main{display:flex;flex-direction:column;gap:8px;min-width:0;padding:10px 12px}
.hd{margin:0;display:flex;align-items:baseline;gap:6px;white-space:nowrap}
.hd span{color:#7b8190;font-size:11px}
.hd b{font-size:14px}
.acts{display:flex;flex-wrap:wrap;gap:6px}
.acts .ctl{height:26px;padding:0 8px;font-size:12px}
.sw input:checked + i{background:#3b5bdb}
.msg{margin:0;color:#5b616e;font-size:12px;line-height:1.4}
@container (min-height:260px){.st{grid-template-columns:minmax(0,200px) minmax(0,1fr);--ih:30px}
.side{gap:12px;padding:14px 12px}
.g h4{font-size:12px;line-height:24px}
.list a{font-size:13px;padding:0 10px}
.hl.all{left:12px;right:12px}
.main{gap:14px;padding:20px 24px}
.hd span{font-size:12px}
.hd b{font-size:18px}
.acts .ctl{height:32px;padding:0 14px;font-size:13px}
.msg{font-size:13px}
}
</style>

<div class="st"><nav class="side" aria-label="主导航"><i class="hl all" aria-hidden="true"></i></nav><div class="main"><p class="hd"><span>MyPrompts</span><b></b></p><div class="acts"><button type="button" class="ctl in">组内切换</button><button type="button" class="ctl cross">跨组切换</button></div><label class="sw"><input type="checkbox" checked><i></i>每组一块高亮</label><p class="msg" role="status"></p></div></div>

<script type="module">
export default function demo(root) {
  const G = [['工作台', ['概览', '提示词库', '收藏夹']], ['团队', ['成员', '权限', '账单']]];
  const side = root.querySelector('.side'), all = root.querySelector('.hl.all'), sw = root.querySelector('.sw input'), msg = root.querySelector('.msg'), title = root.querySelector('.hd b');
  side.insertAdjacentHTML('beforeend', G.map(([n, list], g) => `<div class="g"><h4>${n}</h4><div class="list"><i class="hl" aria-hidden="true"></i>${list.map((t) => `<a href="#" data-g="${g}">${t}</a>`).join('')}</div></div>`).join(''));
  const links = [...side.querySelectorAll('a')], own = [...side.querySelectorAll('.list > .hl')];
  const groupOf = (i) => +links[i].dataset.g;
  let cur = -1;
  // slide 为 false 时直接放到位：先关过渡、改位置、强制回流，再把过渡还回去
  const put = (h, y, slide) => { if (!slide) h.style.transition = 'none'; h.style.transform = `translateY(${y}px)`; if (!slide) { h.offsetHeight; h.style.transition = ''; } };
  const select = (i, animate = true) => {
    const a = links[i], g = groupOf(i), from = cur < 0 ? g : groupOf(cur), shared = !sw.checked;
    cur = i;
    links.forEach((l, k) => (k === i ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current')));
    title.textContent = a.textContent;
    if (!animate) side.classList.add('snap');
    // 整栏共用一块：不管跨不跨组都滑过去，会扫过组名
    put(all, a.offsetParent.offsetTop + a.offsetTop, shared);
    all.classList.toggle('on', shared);
    // 每组一块：组内滑动；跨组时旧块淡出，新块先放到位再淡入
    own.forEach((h, k) => {
      if (k === g) put(h, a.offsetTop, g === from && h.classList.contains('on'));
      h.classList.toggle('on', !shared && k === g);
    });
    if (!animate) { side.offsetHeight; side.classList.remove('snap'); return; }
    msg.textContent = g === from ? `组内：滑到「${a.textContent}」` : shared ? `共用一块：扫过了组名「${G[Math.max(g, from)][0]}」` : '跨组：旧处淡出，新处淡入';
  };
  links.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); select(i); }));
  root.querySelector('.in').addEventListener('click', () => { const base = groupOf(cur) * 3; select(base + ((cur - base + 1) % 3)); });
  root.querySelector('.cross').addEventListener('click', () => select((cur + 3) % links.length));
  sw.addEventListener('change', () => { select(cur, false); msg.textContent = sw.checked ? '每组一块：跨组时淡出淡入' : '整栏共用一块：点“跨组切换”看区别'; });
  new ResizeObserver(() => select(cur, false)).observe(side);
  select(0, false);
  // 演示：先在组内滑一次，再跨组换一次
  setTimeout(() => root.host.isConnected && select(2), 200);
  setTimeout(() => root.host.isConnected && select(5), 620);
}
</script>
