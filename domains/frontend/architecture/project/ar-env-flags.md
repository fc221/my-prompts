---
zh: 环境配置与功能开关
en: Environment config and feature flags
aka: .env 环境变量 feature flag 功能开关 灰度 运行时配置
order: 40
---

## 是什么

把随环境变化的值（接口地址、第三方公开 key、开关）从代码里拿出来：构建时变量放不敏感、不常变的值；运行时配置让同一份构建产物能部署到测试、预发、生产；功能开关让未完成或灰度中的功能随时开关，不用重新发版。

## 适合

测试和生产要分别打包、经常打错包；代码里写死了接口地址；新功能要先灰度给部分门店或会员；线上出问题要能一键关掉某个功能。

## 不适合

服务端密钥的存放和轮换看「配置与密钥」；A/B 实验的分流和统计方法不在本条范围，这里只讲前端怎么接入开关。

## 注意

打进前端包的变量所有人都能看到。凡是带 VITE_、NEXT_PUBLIC_、NUXT_PUBLIC_、PUBLIC_ 前缀的值，以及在框架里声明成公开的变量，都是公开的，密钥和私有 token 只能放在服务端。

## 要点

- 公开变量只用框架约定的方式暴露：Vite 用 VITE_ 前缀；Next.js 用 NEXT_PUBLIC_；Nuxt 用 runtimeConfig.public，部署时用 NUXT_PUBLIC_ 开头的环境变量覆盖；SvelteKit 3 在 src/env.ts 里用 defineEnvVars 声明变量，标了 public: true 的从 $app/env/public 引入，其余只能从 $app/env/private 引入（旧的 $env/static/public、$env/dynamic/public 已弃用）；Astro 用 astro:env 声明公开范围。没带前缀、没声明成公开的只在服务端可读。
- 文件约定：.env.example 列出全部变量和用途说明并入库；.env.local 和所有带真实值的 .env 文件写进 .gitignore。
- 启动时校验：用 zod 或同类库定义配置结构，缺少或格式不对直接启动失败，并在报错里写出变量名；业务代码只从统一的 src/config 模块读取。
- 一次构建、多处部署：接口地址这类按环境不同的值走运行时配置（服务端渲染时注入，或启动时请求 /config.json），构建时只放所有环境都相同的值。
- 功能开关有名有主：名称用 kebab-case 加模块前缀（如 order-batch-refund），每个开关登记负责人、默认值、创建日期和计划删除日期。
- 开关取值有兜底：拉取失败或超过 1 秒时用安全的默认值（通常是关闭），首屏渲染不等开关接口。
- 开关只在入口判断一次（路由、菜单项或功能组件的根）；全量上线后两个版本周期内删掉开关和旧分支代码。

## 提示词

请整理{产品}的环境配置和功能开关。先读现有的 .env 文件、构建脚本、部署方式，以及代码里所有读取 import.meta.env 和 process.env 的地方，列出每个变量：用途、是否敏感、是否因环境而异、在哪些文件被读取。
按规则改：
1. 敏感值移到服务端，前端只保留按框架约定的前缀或公开声明暴露的变量。
2. 写 .env.example 并入库，带真实值的文件加进 .gitignore。
3. 新建统一的 src/config 模块，用 zod 校验，缺失或格式错误时启动失败并提示变量名；业务代码只从这里读配置。
4. 按环境不同的地址改成运行时配置，做到同一份构建产物可部署到{环境列表}。
5. 功能开关集中定义：名称、默认值、负责人、计划删除日期；拉取失败或超过 1 秒用默认值；每个功能只在入口判断一次。
完成后汇报变量清单、开关清单和改了哪些文件；验证：同一份构建产物换配置后接口地址正确切换，删掉一个必填变量时启动报错，开关接口不可用时页面按默认值正常显示。

## 示例

<link rel="stylesheet" href="../../_shared/diagram.css">

<script type="module">
import { draw, flow } from '../../_shared/diagram.ts';
export default function demo(root) {
  draw(root, flow([
    [{ t: '构建', note: 'VITE_ 前缀，各环境相同的值' }, { t: '同一份产物', note: '测试、预发、生产共用' }, { t: '运行时配置', note: '启动时请求 /config.json', acc: true }, { t: 'zod 校验', note: '缺变量直接启动失败' }],
    [{ t: '拉取开关', note: 'order-batch-refund' }, { t: '失败或超 1 秒', note: '用默认值：关闭', bad: true }, { t: '入口判断一次', note: '路由、菜单、组件根', acc: true }, { t: '全量后删掉', note: '两个版本周期内' }],
  ]), { title: '一次构建多处部署 · 开关有兜底' });
}
</script>
