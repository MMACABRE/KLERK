<script setup lang="ts">
// Klerk's marketing animation (klerk.ir/pattern.js, also in Klerk-OD/static/marketing-pattern.js).
// Keep a single canvas across route changes, clear of the desktop sidebar.
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { theme } from '../lib/theme';

const canvas = ref<HTMLCanvasElement | null>(null);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const dark = matchMedia('(prefers-color-scheme: dark)');
const events = new AbortController();
let frame = 0;
let observer: ResizeObserver | undefined;

onMounted(() => {
  const el = canvas.value!;
  const ctx = el.getContext('2d');
  if (!ctx) return;

  let width = 0, height = 0, scale = 1;
  let sage = '', terra = '';
  let pointer: { x: number; y: number } | null = null;
  let last = 0;

  const draw = (time: number) => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.7;
    const scroll = reduced.matches ? 0 : window.scrollY;
    const step = innerWidth < 640 ? 40 : 54;
    const rowHeight = step * 0.866;
    const offset = scroll * 0.12;
    const start = Math.floor(offset / rowHeight);
    for (let row = start; row * rowHeight - offset < height + 8; row++) {
      const y = row * rowHeight - offset;
      for (let col = (row & 1) / 2; col * step < width + 8; col++) {
        const x = col * step;
        // Two crossing waves turn the staggered dots into crosses.
        const a = Math.sin((x * 0.9 + y * 0.45 + scroll * 0.55) / 210 - time * 0.5);
        const b = Math.sin((x * 0.3 - y * 0.8) / 260 + time * 0.32);
        let value = 0.5 + 0.31 * a + 0.19 * b;
        if (pointer) {
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          if (distance < 170) value = Math.min(1, value + (1 - distance / 170) * 0.55);
        }
        const arm = 6.2 * Math.max(0, (value - 0.4) / 0.6) ** 2;
        // Use the lattice coordinates so warm crests stay attached to their dots on scroll.
        const seed = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
        const hash = seed - Math.floor(seed);
        const warm = value > 0.82 && hash > 0.55 && Math.sin(time * 0.25 + hash * 40) > 0.35;
        ctx.strokeStyle = warm ? terra : sage;
        ctx.globalAlpha = 0.1 + value * 0.2 + (warm ? 0.08 : 0);
        ctx.beginPath();
        ctx.moveTo(x - arm, y);
        ctx.lineTo(x + arm, y);
        ctx.moveTo(x, y - arm);
        ctx.lineTo(x, y + arm);
        ctx.stroke();
        if (arm < 0.4) {
          ctx.fillStyle = ctx.strokeStyle;
          ctx.beginPath();
          ctx.arc(x, y, 0.9 + value * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  };

  const tick = (ms: number) => {
    if (ms - last >= 33) {
      last = ms;
      draw(ms / 1000);
    }
    frame = requestAnimationFrame(tick);
  };
  const syncMotion = () => {
    cancelAnimationFrame(frame);
    pointer = null;
    if (document.hidden) return;
    if (reduced.matches) draw(2);
    else frame = requestAnimationFrame(tick);
  };
  const colours = () => {
    const style = getComputedStyle(el);
    sage = style.getPropertyValue('--accent').trim();
    terra = style.getPropertyValue('--terra').trim();
    if (reduced.matches) draw(2);
  };
  const resize = () => {
    scale = Math.min(2, window.devicePixelRatio || 1);
    width = el.clientWidth;
    height = el.clientHeight;
    el.width = Math.round(width * scale);
    el.height = Math.round(height * scale);
    draw(reduced.matches ? 2 : performance.now() / 1000);
  };

  const { signal } = events;
  colours();
  watch(theme, colours, { flush: 'post' });
  dark.addEventListener('change', colours, { signal });
  reduced.addEventListener('change', syncMotion, { signal });
  document.addEventListener('visibilitychange', syncMotion, { signal });
  window.addEventListener('pointermove', (event) => {
    if (reduced.matches || event.pointerType !== 'mouse') return;
    pointer = event.clientX < width ? { x: event.clientX, y: event.clientY } : null;
  }, { passive: true, signal });
  document.addEventListener('pointerleave', () => { pointer = null; }, { signal });
  observer = new ResizeObserver(resize);
  observer.observe(el);
  syncMotion();
});

onBeforeUnmount(() => {
  events.abort();
  observer?.disconnect();
  cancelAnimationFrame(frame);
});
</script>

<template>
  <canvas ref="canvas" class="app-pattern" aria-hidden="true"></canvas>
</template>

<style>
.app-pattern {
  position: fixed; inset-block-start: 0; inset-inline-end: 0; z-index: -1;
  inline-size: 100%; block-size: 100%; pointer-events: none;
}
@media (width > 900px) {
  .main > .app-pattern { inline-size: calc(100% - var(--sidebar-w)); }
}
@media (prefers-reduced-motion: no-preference) {
  .app-pattern { animation: app-pattern-in 1.6s ease-out; }
  @keyframes app-pattern-in { from { opacity: 0; } }
}
@media print { .app-pattern { display: none; } }
</style>
