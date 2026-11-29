---
zh: 导航悬停滑块
en: Sliding nav highlight
aka: 滑动高亮 高亮滑块 选中滑块 菜单高亮动画
order: 30
tab: 滑块
---

## 是什么

鼠标在导航项之间移动时，一块圆角底色平滑地滑到当前悬停的项下面，宽度自动变化。

## 适合

官网顶部导航、分段切换、标签页。

## 注意

底色是装饰，当前页仍要有文字层面的标识（aria-current）。

## 要点

- 底色是导航项后面一块绝对定位的圆角块：位置用 transform 移，宽度跟着目标项变，240ms 标准缓出；导航项自己的位置和尺寸不动。
- 目标位置读导航项实际的 offsetLeft 和 offsetWidth，不假设各项等宽；首次渲染和容器尺寸变化时直接对齐，不播动画。
- 悬停和键盘聚焦都带动底色；指针移出导航、焦点离开后，底色回到当前页那一项。
- 底色被带走时，当前页靠 600 字重和 aria-current="page" 仍然认得出。
- 竖向分组的侧栏菜单里，高亮只在同一组内滑动，换组时淡出淡入，见「分组菜单的高亮滑块」。
- 减少动态效果时底色直接到位。

## 提示词

给{顶部导航}加「导航悬停滑块」：导航项后面放一块绝对定位的圆角底色，鼠标悬停或键盘聚焦某一项时，底色用 240ms 缓动移动到该项并改变宽度；移出导航后回到当前页对应的项；减少动态效果时直接跳到位。

## 示例

<style>
:host{display:grid;place-items:center;height:100%;background:#f7f5f2}
nav{position:relative;display:flex;gap:4px;padding:4px;border-radius:999px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.08)}
a{position:relative;z-index:1;padding:8px 14px;border-radius:999px;font:500 14px system-ui;color:#3f4147;text-decoration:none}
a[aria-current]{color:#18181b;font-weight:600}
.pill{position:absolute;top:4px;bottom:4px;left:0;border-radius:999px;background:#ececf0;transition:transform .24s cubic-bezier(.2,0,0,1),width .24s cubic-bezier(.2,0,0,1)}
@media (prefers-reduced-motion:reduce){.pill{transition:none}
}
</style>

<nav><i class="pill"></i><a href="#" aria-current="page">首页</a><a href="#">产品</a><a href="#">定价</a><a href="#">帮助中心</a></nav>

<script type="module">
export default function demo(root) {
  const nav = root.querySelector('nav'), pill = root.querySelector('.pill'), cur = nav.querySelector('[aria-current]'); const to = (a) => { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; }; to(cur); nav.querySelectorAll('a').forEach((a) => { a.addEventListener('pointerenter', () => to(a)); a.addEventListener('focus', () => to(a)); a.onclick = (e) => e.preventDefault(); }); nav.addEventListener('pointerleave', () => to(cur));
}
</script>
