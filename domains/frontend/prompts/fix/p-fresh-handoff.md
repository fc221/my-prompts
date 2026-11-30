---
zh: 换新对话接着改
en: Hand off to a fresh chat
aka: 越改越偏 改了几轮还不对 忘了前面的规则 对话太长 交接单
of: p-review-loop
tab: 换新对话
order: 21
---

## 是什么

症状：同一个问题在一个对话里改了三四轮，越改越偏：前面定过的规则它不再遵守，早先写错的代码又被翻出来用。停止在原对话里追加，新开一个对话，带一份五项的交接单从头说清。

## 不适合

第一次让 AI 优化页面、问题还没列出来时，用「先诊断后定点修改」。要改成什么样还没想好时，换对话也没用，先让它并排出两套骨架不同的做法，定了方向再说。

## 要点

- 交接单五项：现象、报错原文、相关代码、保持不变的东西、验收标准，缺哪一项它就会去猜哪一项。
- 现象写量出来的位置和尺寸，带上页面、状态和宽度，如“1280 宽、侧栏展开时，保存按钮左缘比表单标题偏右 6px”；“有点歪”“再往左一点”留在旧对话里。
- 代码只贴出问题的组件和它的外层容器，旧对话里试过的写法不带过去。
- 保持不变的东西点名到标识：哪个组件的 props、哪个接口的字段、哪几条设计规则（如间距只用 4 的倍数），没点名的它会当成可以改。
- 验收标准是一句量得出来的话，改完你自己照着量一遍。
- 动手前让它从出问题的元素往上查到页面根，逐层报出会限制子元素的属性：裁切（overflow、clip-path）、定位和层叠（position、transform、z-index）、尺寸分配（flex、grid、最小宽高）。改了几轮都没反应，根子多半在某一层祖先上，继续往这个元素自己身上加样式没有用。
- 交接单的第 4 项如果每回都一样，它就该搬进项目的规则文件：固定的间距、圆角、命名约定写在那里，并注明可复用的组件放在哪个目录，以后的交接单只写这一次特有的。

## 提示词

这个问题在上一个对话里改了几轮没改好，之前的尝试全部作废。请只按下面的交接单从头看：
1. 现象：{哪一页、哪个状态、什么宽度}下，{量出来的位置或尺寸，如 “保存按钮左缘比表单标题左缘偏右 6px”}。
2. 报错原文：{控制台或构建的报错，没有就写“无”}。
3. 相关代码：{只贴出问题的组件和它的外层容器}。
4. 保持不变：{点名到组件的 props、接口字段和设计规则，如 “间距只用 4 的倍数”}。
5. 验收标准：{一句量得出来的话，如 “两者左缘差 0px，390 和 1280 宽都成立”}。
动手前先从这个元素往上查到页面根，逐层列出会限制它的属性：裁切（overflow、clip-path）、定位和层叠（position、transform、z-index）、尺寸分配（flex、grid、最小宽高），并指出是哪一层造成了第 1 项的现象；原因在祖先上就改那一层，不往这个元素上叠加样式。找到原因后只改这一处，列出改了哪几行；改完按第 5 项核对，把量到的数值报给我，没能实际打开页面就说明只看了代码。

## 示例

<link rel="stylesheet" href="../../_shared/fix.css">
<style>
.c{padding:8px;font-size:10px;line-height:14px}
.rd{color:#5b616e}
.say{display:inline-block;margin:6px 0 0;padding:3px 7px;border-radius:8px 8px 8px 2px;background:#eef0f3}
.ls{margin:4px 0 0;padding:0;list-style:none}
.ls li{display:flex;gap:4px}
.ls li::before{flex:none;width:10px;color:#d92d20;font-weight:600;content:'✕'}
.nt{margin-top:6px;color:#d92d20}
/* 右栏：交接单五行，左边是项名，右边是填的内容 */
.hd{margin:0;padding:0;list-style:none}
.hd li{display:flex;align-items:flex-start;gap:4px}
.hd li+li{margin-top:3px}
.hd b{flex:none;padding:0 4px;border-radius:3px;background:#e6ebff;color:#3b5bdb;font-weight:600}
.hd span{min-width:0}
.ck{margin-top:6px;color:#5b616e}
.ok2{margin-top:4px;color:#1f7a4d}
</style>

<div class="fx">
  <section class="fx-p"><h4>原对话第 5 轮</h4><div class="fx-b"><div class="fx-z c"><div class="rd">还在同一个对话里</div><p class="say">再往左一点</p><ul class="ls"><li>左移 14px，过头了</li><li>间距规则忘了</li><li>旧错代码又用上</li></ul><div class="nt">越改越偏</div></div></div></section>
  <section class="fx-p ok"><h4>新对话 + 交接单</h4><div class="fx-b"><div class="fx-z c"><ul class="hd"><li><b>现象</b><span>按钮偏右 6px</span></li><li><b>报错</b><span>无</span></li><li><b>代码</b><span>只贴底栏组件</span></li><li><b>不变</b><span>间距 4 的倍数</span></li><li><b>验收</b><span>左缘差 0px</span></li></ul><div class="ck">先往上逐层查祖先</div><div class="ok2">✓ 一轮改对</div></div></div></section>
</div>
