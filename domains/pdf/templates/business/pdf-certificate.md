---
zh: 证书与奖状
en: Certificate
aka: 会员证书 荣誉证书 结业证书 奖状 授权书 电子证书
order: 60
---

## 是什么

一页横版的正式凭证，比如会员等级证书、培训结业证书、年度优秀门店奖状：机构、姓名、事由、日期和印章，再配一个能在线核验的编号。

## 适合

会员升级、课程结业、活动获奖、授权经销商，系统按名单批量生成。

## 不适合

扫码入场的用「电子门票」；带权利义务条款的授权文件用「合同」。

## 注意

批量生成时姓名长短差别很大：两个字的名字、带间隔号的少数民族名字（阿依古丽·买买提）、生僻字。姓名区先定好最大宽度，超出时逐级缩小字号到下限再换行；缺字形时报错，不生成带方框的证书。

## 要点

- 版式：A4 横版 297×210mm，装饰边框距纸边 10–12mm，文字区再内缩 15mm；交印刷且底纹铺满时加 3mm 出血（见「打印颜色与出血」）。
- 区块顺序（自上而下居中）：机构 logo 和名称 → 证书标题（会员证书 / 荣誉证书，36–48pt 思源宋体粗）→ 正文 → 有效期或获得时间 → 落款（机构名称、日期）和印章 → 编号和核验二维码。
- 正文：“兹授予 王雨桐 女士 2026 年度黑金会员资格，特发此证。”姓名单独放大到 28–32pt；称谓取数据里的性别字段，缺失时不写称谓。
- 姓名区最大宽度 120mm，超出时从 32pt 逐级缩到 22pt，仍放不下再折成两行。
- 落款日期用中文数字：二〇二六年十月二十九日；印章压在落款日期上，直径 40mm 偏右下，用透明背景的 PNG 或 SVG。
- 编号 HY-2026-000321 放左下角，右下角放核验二维码（边长 18–20mm）和核验网址，扫码显示证书状态；防伪靠线上核验和「数字签名」，不靠印章图片。
- 背景底纹用矢量或 300dpi 位图，颜色淡到不影响文字对比度；证书严格一页，内容溢出时报错，不生成第二页。

## 提示词

生成一份{机构}{证书类型，如 会员证书}的 PDF 模板，按名单批量生成，用{实现方式}实现（沿用项目现有的 PDF 生成方式）：
1. A4 横版 297×210mm，边框距纸边 12mm，文字区再内缩 15mm；标题 40pt 思源宋体粗，正文 16pt，姓名 32pt。
2. 区块自上而下居中：机构 logo 和名称 → 证书标题 → 正文（“兹授予 姓名 称谓 {授予事由}，特发此证。”）→ 有效期 → 落款机构和中文数字日期，印章（直径 40mm）压在日期上 → 左下编号（{编号规则，如 HY-yyyy-6 位流水}），右下核验二维码 20mm 和核验网址。
3. 姓名区最大宽 120mm，超出时从 32pt 逐级缩到 22pt 再换行；称谓按性别字段，缺失不写。
4. 每张证书严格一页，溢出时报错；数据里有字体缺字形的字时报错，并列出对应的名单行号。
5. 每人一个文件，文件名“编号-姓名.pdf”，批量结束输出一份成功 / 失败清单。
用两字名、带间隔号的长名字、含生僻字的三条数据测试，说明改了哪些文件。

## 示例

<link rel="stylesheet" href="../../../frontend/_shared/diagram.css">
<style>
/* 证书页：沿用 diagram.css 的 .pg / .pa 页面壳，内容居中、姓名放大、双线装饰边框、印章压在落款日期上（1px = 1mm） */
.cert{padding:26px 30px 20px;align-items:center;text-align:center}
.cert .c-frame{position:absolute;inset:10px;border:1.5px solid #b8975a;pointer-events:none}
.cert .c-frame::after{content:"";position:absolute;inset:2px;border:.5px solid #b8975a}
.cert .c-org{color:#5c5338;font-size:7px;letter-spacing:.3em}
.cert .c-title{margin-top:6px;color:#101828;font:700 18px/1.2 "Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif;letter-spacing:.3em}
.cert .c-body{margin-top:12px;max-width:200px;color:#344054;font-size:7px;line-height:1.9}
.cert .c-name{display:block;margin:3px 0;color:#101828;font:700 14px/1.3 "Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif;letter-spacing:.1em}
.cert .c-sign{position:relative;align-self:flex-end;margin:auto 60px 6px 0;color:#344054;font-size:7px;line-height:1.8}
.cert .c-seal{position:absolute;right:-14px;bottom:-10px;width:40px;height:40px;display:grid;place-items:center;border:1.6px solid #d92d20;border-radius:50%;color:#d92d20;font-size:11px;opacity:.8;mix-blend-mode:multiply;transform:rotate(-8deg)}
.cert .c-seal::before{content:"";position:absolute;inset:2px;border:.5px solid #d92d20;border-radius:50%}
.cert .c-no{position:absolute;left:30px;bottom:20px;color:#667085;font-size:6px}
.cert .c-qr{position:absolute;right:24px;bottom:16px;display:grid;justify-items:center;gap:2px;color:#667085;font-size:5px}
.cert .c-qr i{display:block;width:20px;height:20px;border:1.5px solid #101828;background:conic-gradient(#101828 25%,#fff 0 50%,#101828 0 75%,#fff 0) 0 0/5px 5px}
</style>

<script type="module">
import { draw } from '../../../frontend/_shared/diagram.ts';
export default function demo(root) {
  draw(root, `<div class="pgs"><figure class="pg land"><div class="pa cert"><i class="c-frame"></i>
    <p class="c-org">MyPrompts 会员中心</p>
    <p class="c-title">会员证书</p>
    <p class="c-body">兹授予<b class="c-name">王雨桐 女士</b>2026 年度黑金会员资格，特发此证。<br>有效期 2026-10-29 至 2027-10-28</p>
    <p class="c-sign">MyPrompts 会员中心<br>二〇二六年十月二十九日<i class="c-seal">★</i></p>
    <span class="c-no">编号 HY-2026-000321</span>
    <span class="c-qr"><i></i>扫码核验</span>
  </div><figcaption>A4 横版 297×210mm，严格一页</figcaption></figure>
  <ul class="pnt"><li>区块自上而下居中，姓名单独放大到 28–32pt</li><li>装饰边框距纸边 10–12mm，文字区再内缩 15mm</li><li>落款用中文数字，印章压在日期上偏右下</li><li>左下编号，右下核验二维码；溢出就报错</li></ul></div>`, { center: true, min: 0.3 });
}
</script>
