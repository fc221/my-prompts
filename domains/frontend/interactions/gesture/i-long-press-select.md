---
zh: 长按多选
en: Long-press multi-select
aka: 多选操作栏 批量选择模式
order: 90
---

## 是什么

长按任一项或点“选择”进入多选，所有项同时出现勾选圈，底部操作栏随后升起。

## 适合

相册、文件、消息、商品收藏等移动端需要批量处理的网格或列表。

## 注意

长按看不见，顶部必须有可见的“选择”按钮作为入口。

## 要点

- 按住 400–500ms 进入多选并选中按住的那一项；按住期间该项缩小到约 0.96 倍作为反馈。
- 手指移动超过 8px 或提前松手则取消，按普通点击处理。
- 用一个“多选模式”状态驱动整页：所有项同时缩小一档并出现勾选圈，顶部标题变“已选 N 项”+“完成”。
- 底部操作栏比卡片晚约 100ms 升起；没有选中项时操作按钮禁用。
- 多选模式下点击只切换选中，不再打开详情；Esc 或“完成”退出。
- 只在该区域屏蔽系统长按菜单和文字选择。
- 长按想弹出这一项的快捷操作时，见「长按托起看一眼」。
- 进入和退出模式用 role="status" 播报；可选加 10ms 轻震动。

## 提示词

给{相册 / 文件网格}加「长按多选」：按住 450ms 进入多选并选中该项，移动超过 8px 或提前松手则取消；顶部同时提供“选择”按钮；多选模式由一个状态驱动：所有项同时缩小一档出现勾选圈，标题变“已选 N 项”+“完成”，底部操作栏晚 100ms 升起，未选中时禁用；模式中点击切换选中；Esc 或“完成”退出；屏蔽该区域的系统长按菜单。

## 示例

<link rel="stylesheet" href="../../_shared/interactions-base.css">
<style>
.st{display:flex;flex-direction:column;gap:8px;padding:10px 12px 12px}
.top{flex:none;display:flex;align-items:center;justify-content:space-between;width:100%;max-width:560px;height:28px;margin:0 auto}
.tt{font-weight:600}
.mode{height:28px;padding:0 12px;border:1px solid #e3e6eb;border-radius:999px;background:#fff;font-size:12px}
.sel .mode{border-color:#1f2329;background:#1f2329;color:#fff}
.grid{display:grid;flex:1;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:6px;min-height:0;max-width:560px;width:100%;margin:0 auto}
.t{position:relative;padding:0;border:0;border-radius:8px;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;transition:transform .2s cubic-bezier(.2,.9,.22,1)}
.t span{position:absolute;left:8px;bottom:5px;color:#fff;font-size:12px;text-shadow:0 1px 2px rgba(0,0,0,.35)}
.t.press{transform:scale(.96)}
.sel .t{transform:scale(.92)}
.t::after{content:"";position:absolute;top:6px;right:6px;width:18px;height:18px;border:2px solid #fff;border-radius:50%;background:rgba(31,35,41,.25) center/12px no-repeat;opacity:0;transform:scale(.6);transition:opacity .16s,transform .2s cubic-bezier(.34,1.4,.64,1)}
.sel .t::after{opacity:1;transform:none}
.t[aria-pressed=true]{box-shadow:0 0 0 2px #fff,0 0 0 4px #3b5bdb}
.t[aria-pressed=true]::after{background-color:#3b5bdb;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.3 2.3 4.7-4.9' fill='none' stroke='white' stroke-width='1.8'/%3E%3C/svg%3E")}
.acts{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;justify-content:space-around;max-width:420px;height:44px;margin:0 auto;background:#fff;border:1px solid #e3e6eb;border-radius:12px;box-shadow:0 8px 24px rgba(31,35,41,.14);transform:translateY(calc(100% + 20px));transition:transform .24s cubic-bezier(.2,0,0,1)}
.sel .acts{transform:none;transition-delay:.1s}
.acts button{height:34px;padding:0 12px;border:0;border-radius:8px;background:none}
.acts button:hover{background:#f5f6f8}
.acts .dz{color:#d92d20}
.acts button:disabled{color:#a0a6b1;cursor:not-allowed;background:none}
</style>

<div class="st"><div class="top"><span class="tt">长按图片进入多选</span><button type="button" class="mode">选择</button></div><div class="grid"></div><div class="acts" inert><button type="button">分享</button><button type="button">移到相册</button><button type="button" class="dz">删除</button></div><p class="sr" role="status"></p></div>

<script type="module">
export default function demo(root) {
  const st = root.querySelector('.st'), grid = root.querySelector('.grid'), acts = root.querySelector('.acts'), tt = root.querySelector('.tt'), live = root.querySelector('.sr'), mode = root.querySelector('.mode');
  [['海边', '#8ec5f0', '#3b5bdb'], ['晚霞', '#f7b98f', '#d9622b'], ['森林', '#94d3ae', '#12805c'], ['城市', '#b4bbca', '#4b5363'], ['花田', '#f3adc8', '#c43d75'], ['雪山', '#d3e2f7', '#6d8fc9']].forEach(([n, a, b]) => {
    const t = document.createElement('button'); t.type = 'button'; t.className = 't'; t.style.background = `linear-gradient(135deg,${a},${b})`;
    t.innerHTML = `<span>${n}</span>`; grid.append(t);
  });
  const tiles = [...grid.children]; let on = false, timer = 0, sx = 0, sy = 0, fired = false, msgT = 0;
  const count = () => tiles.filter((t) => t.getAttribute('aria-pressed') === 'true').length;
  const sync = () => { const k = count(); tt.textContent = on ? `已选 ${k} 项` : '长按图片进入多选'; mode.textContent = on ? '完成' : '选择'; acts.querySelectorAll('button').forEach((b) => { b.disabled = !k; }); };
  const setMode = (v, first) => { // 一个状态驱动整页
    on = v; st.classList.toggle('sel', v); acts.inert = !v; clearTimeout(msgT);
    tiles.forEach((t) => { if (v) t.setAttribute('aria-pressed', String(t === first)); else t.removeAttribute('aria-pressed'); });
    live.textContent = v ? '已进入多选，点图片选择' : '已退出多选'; sync();
  };
  const cancel = () => { clearTimeout(timer); tiles.forEach((t) => t.classList.remove('press')); };
  grid.addEventListener('pointerdown', (e) => {
    const t = e.target.closest('.t'); if (!t || on || e.button > 0) return;
    sx = e.clientX; sy = e.clientY; fired = false; t.classList.add('press');
    timer = setTimeout(() => { fired = true; t.classList.remove('press'); setMode(true, t); if (navigator.vibrate) navigator.vibrate(10); }, 450);
  });
  grid.addEventListener('pointermove', (e) => { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 8) cancel(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => grid.addEventListener(t, cancel));
  grid.addEventListener('contextmenu', (e) => e.preventDefault());
  grid.addEventListener('click', (e) => {
    const t = e.target.closest('.t'); if (!t) return;
    if (fired) { fired = false; return; } // 长按刚触发的那次松手不算点击
    if (on) { t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true')); sync(); }
    else live.textContent = `打开「${t.textContent}」`;
  });
  mode.onclick = () => setMode(!on, null);
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && on) { e.preventDefault(); setMode(false); mode.focus(); } });
  acts.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const msg = `已${b.textContent} ${count()} 张`; setMode(false); mode.focus(); tt.textContent = msg; live.textContent = msg;
    msgT = setTimeout(() => { if (!on) sync(); }, 1800);
  });
}
</script>
