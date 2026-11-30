---
zh: 打字机文字
en: Typewriter text
aka: 逐字打出 typewriter
order: 10
tab: 打字机
---

## 是什么

文字一个字一个字地打出来，末尾有闪烁的光标，打完一句删掉再打下一句。

## 适合

首屏副标题里轮换展示多个用途（“用 AI 帮你写 / 做 / 画”）。

## 注意

主标题（LCP）不要用；给变化的词设 aria-hidden，另放一份完整文案给读屏；提供暂停按钮，离开视口时暂停。

## 提示词

把{副标题里的关键词}做成「打字机文字」：在{词1}、{词2}、{词3}之间轮换，每个字 80ms 打出，停留 1.5 秒后逐字删除，末尾有闪烁的竖线光标；整句的宽度预留好，不让后面的内容跳动；读屏只读完整句子；提供暂停按钮，离开视口时暂停；减少动态效果时直接显示第一个词。

## 示例

<style>
.st{position:relative;height:100%;display:grid;place-items:center;background:#faf9f7}
p{margin:0;font:600 22px system-ui;color:#18181b}
.w{display:inline-block;min-width:3.2em;text-align:left}
.t{color:#e4572e;border-right:2px solid currentColor;padding-right:2px;animation:caret 1s steps(1) infinite}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.pa.ctl{position:absolute;right:8px;bottom:8px;height:28px;font-size:12px}
@keyframes caret{50%{border-color:transparent}
}
@media (prefers-reduced-motion:reduce){.pa{display:none}
}
</style>

<div class="st"><p>用 AI 帮你<span class="w"><span class="t" aria-hidden="true"></span></span><span class="sr">用 AI 帮你写、做、画</span></p><button type="button" class="ctl pa" aria-pressed="false">暂停</button><span class="sr" role="status"></span></div>

<script type="module">
export default function demo(root) {
  const t = root.querySelector('.t'), pa = root.querySelector('.pa'), say = root.querySelector('[role=status]'), words = ['写文章', '做网站', '画插画'];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { t.textContent = words[0]; return; }
  let wi = 0, ci = 0, del = false, paused = false, off = false;
  pa.addEventListener('click', () => { paused = !paused; pa.textContent = paused ? '继续' : '暂停'; pa.setAttribute('aria-pressed', String(paused)); say.textContent = paused ? '打字动画已暂停' : '打字动画已继续'; });
  new IntersectionObserver(([e]) => { off = !e.isIntersecting; }).observe(root.host); // 离开视口时暂停
  const tick = () => {
    if (!t.isConnected) return;
    if (paused || off) return setTimeout(tick, 150);
    const w = words[wi]; ci += del ? -1 : 1; t.textContent = w.slice(0, ci);
    let d = del ? 40 : 80;
    if (!del && ci === w.length) { del = true; d = 1500; } else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; d = 300; }
    setTimeout(tick, d);
  };
  tick();
}
</script>
