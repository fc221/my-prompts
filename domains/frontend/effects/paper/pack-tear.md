---
zh: 撕开包装抽卡
en: Tear-open card pack
aka: 撕包装 开卡包 抽卡开包 撕拉条 开盲盒
order: 25
of: envelope-open
tab: 撕开卡包
---

## 是什么

一包没拆的卡包，顶部有一条撕口：手指沿撕口横着拖，封条跟着手卷起来；拖过大半松手，封条撕掉，卡片从袋口升起并翻到正面。没拖够就松手，封条弹回去。

## 适合

集卡、盲盒、抽奖券、签到奖励、开通礼包这类拆开才知道是什么的时刻。

## 不适合

看完还要合上的信件、贺卡用「拆开信封」；支付结果、验证结果这类要马上确认的内容直接显示；一次要开很多包时给“全部拆开”，不让人撕十遍。

## 注意

撕开回不去，所以抽到什么在撕之前就由服务端定好，动画只负责揭晓。撕到一半断网或关掉页面，再进来直接看到已经开出的卡，不重抽也不丢。

## 要点

- 撕口在包装顶部约 18% 高度处，一条虚线加左侧一个小缺口，提示从哪边起手；可拖的热区比封条大，高度不小于 44px。
- 拖动中已撕开的宽度等于手指走过的距离：撕开的那段封条消失，卷起的小卷停在手指位置并随进度变粗，没撕到的部分不动。
- 判定：拖过包装宽度的 60%，或已过 30% 且松手时速度超过 0.5px/ms，算撕开；否则 240ms 弹回原样。
- 撕开后：剩下的封条 160ms 飞出淡掉，包装向下退场；卡片背面朝外上移 320ms 减速停稳，再用 320ms 沿竖轴翻到正面。
- 另给一个“拆开”按钮，走同一段撕开动画，键盘和读屏用它；撕开后按钮变成“再开一包”或去往下一步。
- 拖动用 pointer 事件加 setPointerCapture，撕口上 touch-action: pan-y，页面仍能纵向滚动。
- 结果用 role="status" 播报一次，如“抽到稀有卡：云上梯田”；卡面上的名称和稀有度是 HTML 文字。
- 减少动态效果时不做卷边和翻面，点一下直接显示卡片正面。

## 提示词

给{产品}的{卡包或奖励}做「撕开包装抽卡」：包装顶部约 18% 处是一条横向撕口（虚线加左侧起手缺口），可拖热区高度不小于 44px；手指沿撕口向右拖动时，已撕开的宽度等于拖动距离，撕开的那段封条消失，卷起的小卷停在手指位置，未撕到的部分不动；拖过包装宽度的 60%，或已过 30% 且松手速度超过 0.5px/ms，判定撕开，否则 240ms 弹回；撕开后剩下的封条 160ms 飞出淡掉，包装向下退场，{卡片}背面朝外上移（320ms 减速），再沿竖轴 320ms 翻到正面；抽到什么在撕之前由服务端定好，中途离开再进来直接显示已开出的结果；另给一个“拆开”按钮走同一段动画，供键盘和读屏使用，撕开后变成“{下一步}”；拖动用 pointer 事件加 setPointerCapture，撕口上 touch-action: pan-y；结果用 role="status" 播报；减少动态效果时不做卷边和翻面，点一下直接显示卡片正面。

## 示例

<link rel="stylesheet" href="../../_shared/app-card-base.css">
<style>
.st{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);background:radial-gradient(120% 90% at 30% 0,#f4f0fb,#ddd5ef)}
.zone{position:relative;min-width:0}
.pk{--w:108px;--h:140px;--s:24px;--cw:84px;--ch:112px;--p:0;position:absolute;left:50%;top:50%;width:var(--w);height:var(--h);margin:calc(var(--h) / -2) 0 0 calc(var(--w) / -2);perspective:600px}
.bk,.ft,.sp,.cu,.tl{position:absolute;left:0;right:0}
.bk,.ft,.tl{transition:transform .32s cubic-bezier(.4,0,1,1),opacity .32s}
.bk{top:calc(var(--s) - 4px);bottom:0;border-radius:4px 4px 8px 8px;background:#241b45}
.ft{z-index:3;top:var(--s);bottom:0;display:grid;place-items:center;border-radius:0 0 8px 8px;background:linear-gradient(115deg,#4d34ad,#6f55d6 34%,#a995f5 48%,#6a4fd0 60%,#44309a);box-shadow:0 10px 22px rgba(60,40,120,.28);color:#fff;text-align:center}
.ft span{display:grid;padding:6px 8px;border-radius:6px;background:rgba(30,20,68,.66)}
.ft b{font-size:12px}
.ft small{color:#ddd5f7;font-size:11px}
.sp{z-index:4;top:0;height:var(--s);border-radius:6px 6px 0 0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.24) 0 2px,transparent 2px 6px),linear-gradient(115deg,#5b40c2,#b09cf7 50%,#5136b4);clip-path:inset(0 0 0 calc(var(--p) * 100%));transition:transform .16s ease-in,opacity .16s}
.tl{z-index:5;top:var(--s);border-top:1px dashed rgba(255,255,255,.8);pointer-events:none}
.tl::before{content:"";position:absolute;left:0;top:-5px;border:5px solid transparent;border-left-color:#e6dff4}
.cu{z-index:6;top:-3px;right:auto;left:calc(var(--p) * 100%);width:calc(8px + var(--p) * 6px);height:calc(var(--s) + 6px);margin-left:-5px;border-radius:6px;background:linear-gradient(90deg,#4a31a8,#efe9ff 45%,#8a70e2);box-shadow:0 2px 4px rgba(40,20,90,.3);opacity:0;transition:opacity .16s}
.torn .cu{opacity:1}
.fg{position:absolute;z-index:8;left:calc(var(--p) * 100%);top:calc(var(--s) / 2);width:22px;height:22px;margin:-11px 0 0 -11px;border:2px solid rgba(255,255,255,.95);border-radius:50%;background:rgba(40,28,90,.3);opacity:0;pointer-events:none;transition:opacity .16s}
.ghost .fg{opacity:1}
.hit{position:absolute;z-index:7;left:-8px;right:-8px;top:calc(var(--s) / 2 - 22px);height:44px;cursor:grab;touch-action:pan-y}
.cd{position:absolute;z-index:2;left:calc((var(--w) - var(--cw)) / 2);top:calc(var(--s) - 2px);width:var(--cw);height:var(--ch);transition:transform .32s cubic-bezier(.2,.8,.2,1)}
.in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .32s cubic-bezier(.4,0,.2,1)}
.b,.f{position:absolute;inset:0;border-radius:6px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.b{border:2px solid #cfc3ff;background:radial-gradient(circle,#7c68dc 0 13%,transparent 14%),repeating-linear-gradient(45deg,#2f2560 0 6px,#382c72 6px 12px)}
.f{display:grid;grid-template-rows:minmax(0,1fr) auto auto;gap:3px;padding:6px;background:#fffdf8;box-shadow:0 8px 20px rgba(60,40,120,.25);color:#241b45;transform:rotateY(180deg)}
.f i{border-radius:4px}
.f em{justify-self:start;padding:0 6px;border-radius:999px;background:#241b45;color:#fff;font-size:11px;font-style:normal;line-height:16px}
.f span{font-size:12px;font-weight:600;white-space:nowrap}
.open .bk,.open .ft{transform:translateY(56px);opacity:0}
.open .tl{opacity:0}
.open .sp,.open .cu{transform:translate(16px,-12px) rotate(10deg);opacity:0}
.open .hit{pointer-events:none}
.open .cd{transform:translateY(calc((var(--h) - var(--ch)) / 2 - var(--s) + 2px))}
.open .in{transform:rotateY(180deg);transition-delay:.32s}
.snap *{transition:none!important}
.info{display:grid;align-content:center;justify-items:start;gap:4px;min-width:0;padding-right:12px}
.info small{color:#6a6183;font-size:11px}
.info b{font-size:16px;line-height:1.3}
.msg{margin:0;min-height:34px;color:#4b4363;font-size:12px;line-height:1.4}
.go.ctl{height:28px;padding:0 12px;font-size:12px}
@container (min-height:260px){.pk{--w:160px;--h:208px;--s:36px;--cw:126px;--ch:168px}
.ft b{font-size:14px}
.ft small{font-size:12px}
.f{gap:5px;padding:9px}
.f em{font-size:12px;line-height:20px}
.f span{font-size:14px}
.info{gap:8px;padding-right:32px}
.info small{font-size:12px}
.info b{font-size:22px}
.msg{min-height:40px;font-size:13px}
.go.ctl{height:32px;padding:0 16px;font-size:13px}
}
@media (prefers-reduced-motion:reduce){.pk *{transition:none!important}
}
</style>

<div class="st"><div class="zone"><div class="pk"><i class="bk"></i><div class="cd"><div class="in"><i class="b"></i><div class="f"></div></div></div><div class="ft"><span><b>MyPrompts</b><small>每日卡包</small></span></div><i class="sp"></i><i class="tl"></i><i class="cu"></i><i class="fg"></i><div class="hit"></div></div></div><div class="info"><small>MyPrompts 集卡</small><b>今天的卡包到了</b><p class="msg" role="status">沿虚线向右撕开</p><button type="button" class="ctl go">拆开</button></div></div>

<script type="module">
export default function demo(root) {
  const R = [['稀有', '云上梯田', '#8ad9b0', '#2f7f6b'], ['普通', '渡口茶摊', '#f3c98b', '#b5673c'], ['史诗', '极夜观测站', '#9db4ff', '#3a3f8f']];
  const pk = root.querySelector('.pk'), hit = root.querySelector('.hit'), go = root.querySelector('.go'), msg = root.querySelector('.msg'), face = root.querySelector('.f');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  let p = 0, n = 0, opened = false, drag = null, raf = 0;
  const say = (t) => { if (msg.textContent !== t) msg.textContent = t; };
  // p：已撕开的比例。封条的裁切、小卷的位置和粗细都读这一个值
  const setP = (v) => { p = v; pk.style.setProperty('--p', v.toFixed(4)); pk.classList.toggle('torn', v > 0.01 && !opened); };
  const tween = (to, ms, then) => {
    cancelAnimationFrame(raf);
    const from = p, t0 = performance.now();
    const step = (now) => {
      if (!root.host.isConnected) return;
      const k = still ? 1 : clamp((now - t0) / ms);
      setP(from + (to - from) * (1 - (1 - k) ** 3));
      if (k < 1) raf = requestAnimationFrame(step); else then?.();
    };
    raf = requestAnimationFrame(step);
  };
  // 抽到什么在撕之前就定好了，动画只负责揭晓
  const fill = () => { const [r, name, a, b] = R[n % R.length]; face.innerHTML = `<i style="background:radial-gradient(circle at 70% 30%,rgba(255,255,255,.75) 0 8%,transparent 9%),linear-gradient(160deg,${a},${b})"></i><em>${r}</em><span>${name}</span>`; };
  const open = () => { opened = true; pk.classList.remove('ghost', 'torn'); pk.classList.add('open'); go.textContent = '再开一包'; say(`抽到：${R[n % R.length][0]}卡「${R[n % R.length][1]}」`); };
  const tear = () => { pk.classList.remove('ghost'); tween(1, Math.max(120, 420 * (1 - p)), open); };
  const back = () => { tween(0, 240); say('没撕过 60%，封条弹回去了'); };
  const reset = () => {
    opened = false; n++; fill();
    pk.classList.add('snap'); pk.classList.remove('open'); setP(0); pk.offsetHeight; pk.classList.remove('snap');
    go.textContent = '拆开'; say('沿虚线向右撕开');
  };
  hit.addEventListener('pointerdown', (e) => {
    if (opened) return;
    cancelAnimationFrame(raf); pk.classList.remove('ghost');
    if (still) return open(); // 减少动态效果：点一下直接看结果
    try { hit.setPointerCapture(e.pointerId); } catch {}
    drag = { x: e.clientX, p0: p, t: e.timeStamp, v: 0 };
  });
  hit.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const w = pk.offsetWidth, v = clamp(drag.p0 + (e.clientX - drag.x) / w), dt = e.timeStamp - drag.t;
    if (dt > 0) drag.v = ((v - p) * w) / dt; // 松手速度，px/ms
    drag.t = e.timeStamp; setP(v);
    say(v >= 0.6 ? '可以松手了' : '继续向右，过 60% 松手才撕开');
  });
  const end = (ok) => { if (!drag) return; const v = drag.v; drag = null; ok && (p >= 0.6 || (p >= 0.3 && v > 0.5)) ? tear() : back(); };
  hit.addEventListener('pointerup', () => end(true));
  hit.addEventListener('pointercancel', () => end(false));
  go.addEventListener('click', () => (opened ? reset() : tear()));
  fill();
  if (still) say('点“拆开”直接看结果');
  // 演示：假手指从缺口撕到将近一半停住，等人接手
  if (!still) setTimeout(() => { if (!root.host.isConnected || opened || drag) return; pk.classList.add('ghost'); tween(0.46, 520, () => say('继续向右，过 60% 松手才撕开')); }, 200);
}
</script>
