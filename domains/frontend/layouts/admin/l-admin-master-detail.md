---
zh: 主从分栏
en: Master–detail
order: 60
---

## 是什么

左侧列表、右侧详情，两栏各自滚动，点哪条看哪条。

## 适合

逐条浏览或处理：审核、邮件、客服工单、消息、素材管理。

## 不适合

详情只有两三个字段时用列表行内展开；要横向对比很多列时用列表页 + 详情抽屉。

## 要点

- 左侧列表 320–360px，可拖动调整（最小 280px）；分隔条可聚焦，方向键调宽，双击复位
- 两栏各自滚动，整页不滚；列表顶部的筛选和排序吸顶
- 当前项高亮并写进 URL；上下方向键切换记录，只刷新右侧
- 列表保留筛选、排序、选中和滚动位置；处理完原位更新状态，可自动选中下一条
- 右侧有未保存修改时，切换记录前先提示
- 窄于 1024px 改成两页：列表页点进详情页，返回时恢复滚动位置

## 提示词

{对象}连续处理用「主从分栏」：左侧列表 340px（可拖动，最小 280px，顶部筛选与排序吸顶），右侧详情 1fr 可编辑；两栏各自滚动；当前项高亮并写进 URL，上下方向键切换；保存后原位更新列表状态并自动切到下一条；有未保存修改时切换前提示；没选中时右侧显示一句说明；窄于 1024px 改为列表页 → 详情页，返回保留滚动位置。

## 示意图

```js
export const wire = {
  cols: '34% 1fr',
  rows: '12% 1fr',
  areas: ['flt dh', 'list db'],
  boxes: {
    flt: { label: '筛选 排序', kind: 'fbar' },
    dh: '标题 · 操作',
    list: {
      inner: {
        cols: '1fr',
        rows: 'auto auto auto auto 1fr',
        areas: ['r1', 'r2', 'r3', 'r4', '.'],
        boxes: { r1: '记录', r2: { label: '选中', acc: true }, r3: '记录', r4: '记录' },
      },
    },
    db: { label: '详情（可编辑）', acc: true, kind: 'form' },
  },
};
export const wireMobile = {
  cols: '1fr',
  rows: 'auto 1fr',
  areas: ['top', 'list'],
  boxes: {
    top: { label: '列表页 ☰', kind: 'mtop', text: '订单' },
    list: {
      inner: {
        cols: '1fr',
        rows: 'auto auto auto auto auto 1fr',
        areas: ['r1', 'r2', 'r3', 'r4', 'r5', '.'],
        boxes: { r1: '记录', r2: { label: '点进详情', acc: true }, r3: '记录', r4: '记录', r5: '记录' },
      },
    },
  },
};
```
