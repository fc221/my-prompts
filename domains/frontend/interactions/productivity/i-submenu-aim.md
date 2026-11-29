---
zh: 防止子菜单误切换
en: Submenu aim guard
aka: 斜移进子菜单 安全三角 预测锥 菜单瞄准 子菜单误关 悬停意图 menu aim
order: 25
---

## 是什么

悬停展开的多级菜单里，指针从父项斜着移向子菜单，途中会扫过别的父项。这段路上子菜单保持不变，指针拐向别处才按它脚下的那一项切换。

## 适合

悬停展开子级的菜单：「图标窄栏导航」的悬停浮层、「多列下拉导航」、带子菜单的「下拉菜单」、改成悬停展开的「级联选择」。

## 不适合

点击才展开的菜单没有这个问题；触屏没有悬停，直接按点击展开做；只有一级的菜单用不上。

## 注意

只靠加长关闭延迟顶不住：延迟短了斜移照样被切走，延迟长了上下换父项又显得迟钝。延迟管“指针短暂出界”，方向判断管“指针正往子菜单去”，各管一段。

## 要点

- 组件库的菜单先用自带的展开、关闭延迟（属性见「图标窄栏导航」「多列下拉导航」）；斜移仍然被切走，或菜单是自己画的，再加方向判断。
- 方向判断：以指针离开当前父项时的位置为顶点，连到子菜单靠父列那一侧的上、下两个角，围成一个三角；指针在三角里时，扫过的兄弟父项不响应。
- 两个出口：指针一出三角，立即切到它脚下的那一项；在三角里停住超过 300ms，也切到脚下的项。
- 指针回到当前父项上时，顶点跟着指针更新；子菜单的位置或尺寸变了，两个角重新取。
- 子菜单紧贴父列，中间不留缝；视觉间隔用子菜单自己的内边距做。
- 子菜单打开期间，父项保持展开态并带 aria-expanded="true"；键盘用右方向键进子菜单，左方向键或 Esc 回到父项，上下方向键聚焦到哪一项就立即展开哪一项。
- 触屏点父项展开，点别的父项直接换。
- 开发时把三角画成半透明色块叠在菜单上，对着它调；上线前关掉。

## 提示词

给{多级菜单}加「防止子菜单误切换」：子菜单悬停展开，紧贴父列不留缝；先用组件自带的展开、关闭延迟（展开约 100ms，关闭约 300ms），仍会误切或菜单是自己写的，再加方向判断：记下指针离开当前父项时的位置作顶点，和子菜单靠父列一侧的上下两角围成三角，指针在三角内时扫过的兄弟父项不切换；指针离开三角立即切到脚下的项，在三角内停住超过 300ms 也切换；指针回到当前父项时更新顶点。父项在子菜单打开期间保持展开态并带 aria-expanded；键盘右方向键进入子菜单，左方向键或 Esc 回到父项，上下方向键聚焦即展开；触屏改为点击展开。开发阶段加一个调试开关，把三角画成半透明色块。

## 示例

<link rel="stylesheet" href="../../_shared/interactions-base.css">
<style>
.st{display:flex;flex-direction:column;justify-content:center;gap:6px;padding:8px 10px}
.bar,.ft{flex:none;display:flex;align-items:center;gap:8px}
.seg{flex:none;display:flex;gap:2px;padding:2px;border-radius:8px;background:#e9ecf1}
.seg button{height:22px;padding:0 7px;border:0;border-radius:6px;background:none;color:#5b616e;font-size:12px;white-space:nowrap}
.seg [aria-pressed=true]{background:#fff;color:#1f2329;font-weight:600;box-shadow:0 1px 2px rgba(16,24,40,.12)}
.sw{margin-left:auto}
.sw input:checked + i{background:#3b5bdb}
.menu{position:relative;flex:1;min-height:0;max-height:172px;width:100%;max-width:440px;margin:0 auto;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);padding:4px;border:1px solid #e3e6eb;border-radius:12px;background:#fff;box-shadow:0 2px 8px rgba(16,24,40,.06);touch-action:manipulation}
.col,.sub{display:grid;grid-template-rows:repeat(5,minmax(0,1fr));min-width:0}
.sub{padding-left:4px;border-left:1px solid #eef0f3}
.p,.c{display:flex;align-items:center;justify-content:space-between;min-width:0;padding:0 8px;border:0;border-radius:6px;background:none;font-size:12px;text-align:left;white-space:nowrap}
.p i{color:#a3a9b5;font-style:normal}
.p[aria-expanded=true]{background:#edf1ff;color:#2f4ac0;font-weight:600}
.p[aria-expanded=true] i{color:#2f4ac0}
.p.wait{background:#f4f5f7}
.c{color:#3f4550}
.c:hover,.c.hot{background:#f1f3f6;color:#1f2329}
.tri{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .16s}
.tri polygon{fill:rgba(59,91,219,.16);stroke:rgba(59,91,219,.55);stroke-width:1;stroke-dasharray:3 3}
.cur{position:absolute;left:0;top:0;width:14px;height:18px;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(16,24,40,.3));transition:none}
.msg{flex:1;min-width:0;margin:0;color:#5b616e;font-size:12px;line-height:1.3}
.msg b{color:#1f2329}
.re.ctl{flex:none;height:24px;padding:0 8px;font-size:12px}
@container (min-height:260px){.st{gap:10px;padding:16px 20px}
.menu{max-height:208px}
.seg button{height:26px;padding:0 12px;font-size:13px}
.p,.c{padding:0 12px;font-size:13px}
.msg{font-size:13px}
.re.ctl{height:28px;padding:0 12px}
}
</style>

<div class="st"><div class="bar"><div class="seg" role="group" aria-label="保护方式"><button type="button" data-m="none" aria-pressed="false">无保护</button><button type="button" data-m="delay" aria-pressed="false">只加延迟</button><button type="button" data-m="aim" aria-pressed="true">方向判断</button></div><label class="sw"><input type="checkbox" checked><i></i>画出三角</label></div><div class="menu"><div class="col" role="menu" aria-label="模板分类"></div><div class="sub" id="sa-sub" role="menu"></div><svg class="tri" aria-hidden="true"><polygon points="0,0"/></svg><svg class="cur" viewBox="0 0 14 18" aria-hidden="true"><path d="M1 1v13.5l3.6-3.3 2.5 5.6 2.2-1-2.5-5.5H12z" fill="#1f2329" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg></div><div class="ft"><p class="msg" role="status"></p><button type="button" class="ctl re">重播</button></div></div>

<script type="module">
const WAIT = 300;
export default function demo(root) {
  const D = [['写作', ['周报总结', '邮件回复', '会议纪要', '文章润色']], ['编程', ['代码评审', '写单元测试', '解释报错', '重构建议']], ['设计', ['配色方案', '页面改版', '图标命名', '文案微调']], ['数据', ['表格清洗', '写查询语句', '图表选型', '指标口径']], ['运营', ['活动方案', '标题备选', '用户回访', '复盘提纲']]];
  const menu = root.querySelector('.menu'), col = root.querySelector('.col'), sub = root.querySelector('.sub'), tri = root.querySelector('.tri'), poly = tri.querySelector('polygon'), cur = root.querySelector('.cur'), msg = root.querySelector('.msg'), sw = root.querySelector('.sw input'), segs = [...root.querySelectorAll('.seg button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  col.innerHTML = D.map(([n], i) => `<button type="button" class="p" role="menuitem" aria-haspopup="true" aria-expanded="false" aria-controls="sa-sub" tabindex="-1" data-i="${i}">${n}<i aria-hidden="true">›</i></button>`).join('');
  const ps = [...col.children];
  let mode = 'aim', active = -1, apex = null, pending = -1, timer = 0, raf = 0, last = { x: 0, y: 0 }, passed = 0;
  const say = (html) => { if (msg.innerHTML !== html) msg.innerHTML = html; };
  // 三角：顶点是指针离开当前父项时的位置，另外两个角是子菜单靠父列一侧的上、下角
  const corners = () => [{ x: sub.offsetLeft, y: sub.offsetTop }, { x: sub.offsetLeft, y: sub.offsetTop + sub.offsetHeight }];
  const side = (p, a, b) => (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y);
  const inTri = (p, a, b, c) => { const d = [side(p, a, b), side(p, b, c), side(p, c, a)]; return !(d.some((v) => v < 0) && d.some((v) => v > 0)); };
  const draw = () => {
    const on = sw.checked && mode === 'aim' && !!apex;
    tri.style.opacity = on ? 1 : 0;
    if (on) { const [t, b] = corners(); poly.setAttribute('points', `${apex.x},${apex.y} ${t.x},${t.y} ${b.x},${b.y}`); }
  };
  const hold = (i) => { pending = i; ps.forEach((b, k) => b.classList.toggle('wait', k === i)); };
  const open = (i, p) => {
    clearTimeout(timer); hold(-1);
    if (p) apex = p;
    if (i !== active) {
      active = i;
      ps.forEach((b, k) => { b.setAttribute('aria-expanded', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      sub.setAttribute('aria-label', D[i][0]);
      sub.innerHTML = D[i][1].map((n) => `<button type="button" class="c" role="menuitem" tabindex="-1">${n}</button>`).join('');
      say(`展开「<b>${D[i][0]}</b>」`);
    }
    draw();
  };
  const hit = (p) => (p.x < sub.offsetLeft ? ps.findIndex((b) => p.y >= b.offsetTop && p.y < b.offsetTop + b.offsetHeight) : -1);
  const move = (p) => {
    last = p;
    const i = hit(p);
    if (i < 0) { clearTimeout(timer); hold(-1); return; } // 进了子菜单或空白处：保持现状
    if (i === active) return open(i, p); // 还在当前父项上：顶点跟着指针
    if (mode === 'none') return open(i, p);
    if (mode === 'aim' && !(apex && inTri(p, apex, ...corners()))) return open(i, p); // 出了三角：立即切
    // 方向判断：在三角里每动一下重新计时，停住 300ms 才切；只加延迟：在同一项上待满 300ms 才切
    if (mode === 'aim' || pending !== i) { clearTimeout(timer); timer = setTimeout(() => root.host.isConnected && open(i, last), WAIT); }
    if (pending !== i) passed++;
    hold(i);
    say(mode === 'aim' ? `保持「<b>${D[active][0]}</b>」，扫过「${D[i][0]}」不切换` : `在「${D[i][0]}」上等 ${WAIT}ms 再切`);
  };
  const at = (el, fx) => ({ x: el.offsetLeft + el.offsetWidth * fx, y: el.offsetTop + el.offsetHeight / 2 });
  const place = (p) => { cur.style.transform = `translate(${p.x - 1}px,${p.y - 1}px)`; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  // 演示：指针从“写作”斜着移到它的第 4 个子项，途中扫过“编程”“设计”
  const play = () => {
    stop(); cur.hidden = false; passed = 0; active = -1; apex = null; open(0);
    const a = at(ps[0], 0.2), goal = D[0][1][3];
    const b = at(sub.children[3], 0.3), t0 = performance.now();
    const go = (k) => { const p = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }; place(p); move(p); };
    const done = () => {
      sub.children[3].classList.add('hot');
      say(active !== 0 ? `被切到「<b>${D[active][0]}</b>」，想点的「${goal}」没了` : mode === 'aim' ? `保持「<b>写作</b>」，扫过 ${passed} 项没切换` : `延迟顶住了，但换父项要等 ${WAIT}ms`);
    };
    go(0);
    if (still) { for (let k = 1; k <= 24; k++) go(k / 24); return done(); }
    const step = (now) => {
      if (!root.host.isConnected) return;
      const k = Math.min(1, Math.max(0, (now - t0 - 160) / 560));
      go(k);
      if (k < 1) raf = requestAnimationFrame(step); else { raf = 0; done(); }
    };
    raf = requestAnimationFrame(step);
  };
  const real = (e) => { const r = menu.getBoundingClientRect(); return { x: e.clientX - r.left - menu.clientLeft, y: e.clientY - r.top - menu.clientTop }; };
  menu.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; stop(); cur.hidden = true; move(real(e)); });
  menu.addEventListener('pointerleave', () => { clearTimeout(timer); hold(-1); });
  ps.forEach((b, i) => {
    b.addEventListener('focus', () => { stop(); open(i); }); // 键盘聚焦、触屏点击：立即展开
    b.addEventListener('click', () => { stop(); open(i); });
  });
  sub.addEventListener('click', (e) => { const c = e.target.closest('.c'); if (c) say(`已选「<b>${c.textContent}</b>」`); });
  menu.addEventListener('keydown', (e) => {
    const inSub = e.target.classList.contains('c'), list = inSub ? [...sub.children] : ps, k = list.indexOf(e.target);
    if (k < 0) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); list[(k + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus(); }
    else if (!inSub && e.key === 'ArrowRight') { e.preventDefault(); sub.children[0].focus(); }
    else if (inSub && (e.key === 'ArrowLeft' || e.key === 'Escape')) { e.preventDefault(); ps[active].focus(); }
  });
  segs.forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; segs.forEach((s) => s.setAttribute('aria-pressed', String(s === b))); sw.disabled = mode !== 'aim'; play(); }));
  sw.addEventListener('change', draw);
  root.querySelector('.re').addEventListener('click', play);
  new ResizeObserver(draw).observe(menu);
  play();
}
</script>
