---
zh: 控制文件大小
en: Keep file size small
aka: 文件太大 体积 字体子集 图片压缩 去重 附件超限
order: 60
---

## 是什么

在生成阶段就把 PDF 的体积压下来：字体只嵌用到的字，图片按需要的分辨率放，同一张图只存一份，少用会被转成位图的效果。

## 适合

几页的单据有好几 MB；邮件附件、小程序下载对大小有限制；批量生成上万份占满存储。

## 不适合

已经生成好的文件再压缩看「压缩」；图片格式和分辨率怎么定看「图片与分辨率」。

## 注意

先量再改，别一上来就全局降画质。pdffonts 看字体是不是子集，pdfimages -list 看每张图的像素和 ppi，体积通常集中在一两项上。

## 要点

- 目标值：单页单据 300KB 以内，10–20 页图文报告 3MB 以内，带照片的手册 10MB 以内；超出就按下面几项逐个排查。
- 字体：每款都是子集嵌入（整套思源黑体十几 MB，子集一般几百 KB）；全文件最多 2 个家族（正文一个、标题一个），每个家族单据 2 档、画册最多 4 档字重，pdffonts 列表里同一字体不应出现两次。
- 图片：分辨率、格式和 JPEG 质量按「图片与分辨率」处理；截图 PNG 再做调色板量化，照片去掉内嵌缩略图。
- 去重：同一张 logo、印章、底纹全文件用同一个文件地址引用，生成器能复用同一个图像对象；每页各内联一份 base64 时，部分生成器会嵌入多份。
- 少用会被栅格化的效果：Chromium 打印时 filter、backdrop-filter、带模糊的 box-shadow 和 text-shadow 会变成整块位图，又大又糊，打印样式里去掉。
- 数据图表：几千个点的折线先在数据层聚合（按日、按周），每张 SVG 图的路径点数控制在 2000 以内。
- 生成后无损整理：qpdf --object-streams=generate --compress-streams=y 重写对象流；Ghostscript 降采样是有损的，还会丢结构标签，用前确认。
- 批量生成时记录每份的字节数，超过阈值告警，用来发现某条数据带了超大图片。

## 提示词

{项目}生成的{文档类型} PDF 太大（现在约{当前大小}），目标在{目标大小}以内，按项目现有的生成方式处理：
1. 先测量：pdffonts 列字体（是否子集、有没有重复），pdfimages -list 列图片（像素、ppi、体积），找出占体积最多的前几项，写下来再动手。
2. 字体：最多留 2 个家族（正文一个、标题一个），每个家族单据 2 档、画册最多 4 档字重，确认是子集嵌入。
3. 图片：按显示尺寸缩到{300 / 150}dpi，照片转 JPEG 质量 80–85，截图做 PNG 量化，去掉 EXIF；同一张 logo、印章只用一个文件地址引用。
4. 打印样式里去掉 filter、backdrop-filter 和带模糊的阴影；数据点多的图表先聚合。
5. 生成后用 qpdf 做无损整理；会丢标签的有损压缩先问我。
最后给出改前改后的大小、每项改动各省了多少，以及改了哪些文件。

## 示例

<link rel="stylesheet" href="../../../frontend/_shared/diagram.css">

<script type="module">
import { draw, flow } from '../../../frontend/_shared/diagram.ts';
export default function demo(root) {
  draw(root, flow([
    [{ t: '先测量', note: 'pdffonts · pdfimages -list', acc: true }, { t: '字体子集', note: '最多 2 个家族' }, { t: '图片降到 300dpi', note: 'JPEG 80–85 · 去 EXIF' }, { t: 'logo 只存一份', note: '同一文件地址' }],
    [{ t: '去掉模糊效果', note: 'filter、模糊阴影' }, { t: 'qpdf 无损整理', note: '重写对象流' }, { t: '记录每份字节数', note: '超阈值告警', acc: true }],
  ]), { title: '单页单据 ≤ 300KB · 图文报告 ≤ 3MB' });
}
</script>
