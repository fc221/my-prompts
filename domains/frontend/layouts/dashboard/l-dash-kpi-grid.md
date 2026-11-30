---
zh: KPI 横带 + 图表网格
en: KPI strip + chart grid
order: 90
of: l-dash-arrange
---

## 是什么

顶部一排 4–5 个指标卡，下面是两列等高的图表网格。

## 适合

运营日报、业务总览：多个指标同等重要，需要一眼扫完。

## 不适合

有一个核心问题时用主次布局；这是最容易做成模板的排法，图表之间没有关系时先删减。

## 要点

- 指标卡 4–5 个等宽横排，高 96–120px：名称、主读数 28–32px（等宽数字）、与上期对比
- 图表网格用 12 列，常用 6 + 6 或 8 + 4；同一行图表等高（280–320px）
- 间距 24px（窄于 1024px 时 16px），卡片内边距 20px
- 每张卡写清口径与时间范围；全局时间筛选放页头并吸顶
- 点指标卡可筛选下方图表，写清哪些区块联动、哪些不变
- 窄屏指标卡两列，图表单列

## 提示词

{产品}{页面}用「KPI 横带 + 图表网格」：顶部{指标数}个等宽指标卡（{指标}），高 108px，含名称、主读数（32px，等宽数字）和环比；下方 12 列图表网格，第一行 6 + 6、第二行 8 + 4，同行等高 300px；间距 24px（窄于 1024px 时 16px）；页头放吸顶的全局时间筛选；点指标卡筛选下方图表；窄屏指标两列、图表单列。

## 示意图

```js
export const wire = {
  cols: '1fr 1fr 1fr 1fr',
  rows: '22% 1fr 1fr',
  areas: ['k1 k2 k3 k4', 'c1 c1 c2 c2', 'c3 c3 c3 c4'],
  boxes: {
    k1: { label: '指标', acc: true },
    k2: { label: '指标', acc: true },
    k3: { label: '指标', acc: true },
    k4: { label: '指标', acc: true },
    c1: '趋势图',
    c2: '分布',
    c3: '明细表格',
    c4: { label: '占比图表', text: '客户类型占比' },
  },
};
export const wireMobile = {
  cols: '1fr 1fr',
  rows: 'auto 16% 16% 1fr 1fr',
  areas: ['top top', 'k1 k2', 'k3 k4', 'c1 c1', 'c2 c2'],
  boxes: {
    top: { label: '顶栏 ☰', text: '经营概览' },
    k1: { label: '指标', acc: true },
    k2: { label: '指标', acc: true },
    k3: { label: '指标', acc: true },
    k4: { label: '指标', acc: true },
    c1: '趋势图',
    c2: '明细表格',
  },
};
```
