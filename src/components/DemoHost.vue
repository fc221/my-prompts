<script setup lang="ts">
// 实时示例：渲染在 Shadow DOM 里，样式与网页隔离；lazy 时进入视口才挂载
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { DEMO_HOST_CSS } from '../adapter/content';
import type { Demo } from '../types';

const props = defineProps<{ demo: Demo; id: string; lazy?: boolean }>();
const host = ref<HTMLElement>();
let io: IntersectionObserver | undefined;

function mount() {
  const el = host.value;
  if (!el) return;
  const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${DEMO_HOST_CSS}${props.demo.css}</style>${props.demo.html}`;
  try {
    props.demo.js?.(root);
  } catch (err) {
    console.error(props.id, err);
  }
}

onMounted(() => {
  if (!props.lazy) return mount();
  io = new IntersectionObserver(
    (list) => {
      if (list.some((x) => x.isIntersecting)) {
        io?.disconnect();
        mount();
      }
    },
    { rootMargin: '240px' },
  );
  if (host.value) io.observe(host.value);
});
onBeforeUnmount(() => io?.disconnect());
</script>

<template>
  <div ref="host" class="demo-host" />
</template>

<style scoped>
.demo-host {
  height: 100%;
}
</style>
