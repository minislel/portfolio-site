<script setup>
// Hero backdrop: generated PCB traces (orthogonal + 45° runs, like a board
// layout) with small signal pulses travelling along them. Static traces are
// rendered once to an offscreen canvas; each frame only adds the pulses.
import { ref, onMounted, onUnmounted } from 'vue';
import { prefersReducedMotion } from '../utils/reveal.js';

const canvasRef = ref(null);

const DIRS = [
  [1, 0], [1, 1], [0, 1], [-1, 1],
  [-1, 0], [-1, -1], [0, -1], [1, -1],
];

function rand(a, b) { return a + Math.random() * (b - a); }
function randInt(a, b) { return Math.floor(rand(a, b + 1)); }

function buildTraces(cols, rows) {
  const used = new Set();
  const key = (x, y) => x + ',' + y;
  const traces = [];
  const target = Math.round((cols * rows) / 26);

  for (let attempt = 0; attempt < target * 6 && traces.length < target; attempt++) {
    let x = randInt(0, cols);
    let y = randInt(0, rows);
    if (used.has(key(x, y))) continue;
    // prefer straight directions – diagonals only as bends
    let dir = [0, 2, 4, 6][randInt(0, 3)];
    const pts = [[x, y]];
    used.add(key(x, y));
    const segs = randInt(2, 6);
    for (let s = 0; s < segs; s++) {
      const len = randInt(2, 7);
      let moved = 0;
      for (let i = 0; i < len; i++) {
        const nx = x + DIRS[dir][0];
        const ny = y + DIRS[dir][1];
        if (nx < 0 || ny < 0 || nx > cols || ny > rows || used.has(key(nx, ny))) break;
        x = nx; y = ny; moved++;
        used.add(key(x, y));
      }
      if (moved === 0) break;
      pts.push([x, y]);
      dir = (dir + (Math.random() < 0.5 ? 1 : 7)) % 8; // ±45° turn
    }
    if (pts.length >= 3) traces.push(pts);
  }
  return traces;
}

onMounted(() => {
  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  const still = document.createElement('canvas');
  const sctx = still.getContext('2d');
  const reduced = prefersReducedMotion();

  const GRID = 26;
  let W = 0, H = 0, dpr = 1;
  let paths = [];   // [{ pts:[[x,y]...], lens:[], total }]
  let pulses = [];
  let raf = null;
  let visible = true;
  let accent = '#5b8cff';

  function readAccent() {
    const v = getComputedStyle(canvas).getPropertyValue('--blue').trim();
    if (v) accent = v;
  }

  function layout() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    for (const c of [canvas, still]) {
      c.width = W * dpr;
      c.height = H * dpr;
    }
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';

    const cols = Math.ceil(W / GRID);
    const rows = Math.ceil(H / GRID);
    const raw = buildTraces(cols, rows);
    paths = raw.map((p) => {
      const pts = p.map(([gx, gy]) => [gx * GRID + 0.5, gy * GRID + 0.5]);
      const lens = [];
      let total = 0;
      for (let i = 1; i < pts.length; i++) {
        const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        lens.push(l);
        total += l;
      }
      return { pts, lens, total };
    });

    // static layer
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, W, H);
    sctx.lineWidth = 1.25;
    sctx.lineJoin = 'round';
    sctx.lineCap = 'round';
    sctx.strokeStyle = 'rgba(236,235,230,0.075)';
    for (const p of paths) {
      sctx.beginPath();
      sctx.moveTo(p.pts[0][0], p.pts[0][1]);
      for (let i = 1; i < p.pts.length; i++) sctx.lineTo(p.pts[i][0], p.pts[i][1]);
      sctx.stroke();
    }
    // pads (via rings) at trace ends
    for (const p of paths) {
      for (const pt of [p.pts[0], p.pts[p.pts.length - 1]]) {
        sctx.beginPath();
        sctx.arc(pt[0], pt[1], 3.2, 0, Math.PI * 2);
        sctx.fillStyle = '#0d0e10';
        sctx.fill();
        sctx.strokeStyle = 'rgba(236,235,230,0.14)';
        sctx.lineWidth = 1.25;
        sctx.stroke();
      }
    }

    pulses = [];
    const n = Math.min(18, Math.max(6, Math.round(paths.length / 5)));
    for (let i = 0; i < n; i++) pulses.push(newPulse(true));
    drawFrame(0);
  }

  function newPulse(randomStart = false) {
    const path = paths[randInt(0, paths.length - 1)];
    return {
      path,
      pos: randomStart ? rand(0, path ? path.total : 0) : 0,
      speed: rand(40, 95), // px / s
      len: rand(18, 34),
      reverse: Math.random() < 0.5,
    };
  }

  function pointAt(path, d) {
    d = Math.max(0, Math.min(path.total, d));
    for (let i = 0; i < path.lens.length; i++) {
      if (d <= path.lens[i]) {
        const t = path.lens[i] ? d / path.lens[i] : 0;
        const a = path.pts[i], b = path.pts[i + 1];
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, i];
      }
      d -= path.lens[i];
    }
    const last = path.pts[path.pts.length - 1];
    return [last[0], last[1], path.lens.length - 1];
  }

  function drawPulse(p) {
    const head = p.reverse ? p.path.total - p.pos : p.pos;
    const tail = p.reverse ? head + p.len : head - p.len;
    const from = Math.min(head, tail), to = Math.max(head, tail);
    const a = pointAt(p.path, from);
    const b = pointAt(p.path, to);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    for (let i = a[2] + 1; i <= b[2]; i++) ctx.lineTo(p.path.pts[i][0], p.path.pts[i][1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  }

  let last = 0;
  function drawFrame(ts) {
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
    last = ts;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(still, 0, 0);
    if (!paths.length) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = accent;
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];
      if (!p.path) { pulses[i] = newPulse(); continue; }
      p.pos += p.speed * dt;
      if (p.pos - p.len > p.path.total) { pulses[i] = newPulse(); continue; }
      drawPulse(p);
    }
  }

  function loop(ts) {
    if (!visible) { raf = null; return; }
    drawFrame(ts);
    raf = requestAnimationFrame(loop);
  }

  readAccent();
  layout();
  if (!reduced) raf = requestAnimationFrame(loop);

  let resizeTimer = null;
  const ro = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layout, 120);
  });
  ro.observe(canvas.parentElement);

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf && !reduced) { last = 0; raf = requestAnimationFrame(loop); }
  });
  io.observe(canvas);

  onUnmounted(() => {
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    ro.disconnect();
    io.disconnect();
  });
});
</script>

<template>
  <div class="pcb" aria-hidden="true">
    <canvas ref="canvasRef"></canvas>
  </div>
</template>

<style scoped>
.pcb {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  /* keep the board busy on the right, quiet behind the headline */
  -webkit-mask-image: linear-gradient(100deg, rgba(0,0,0,.18) 0%, rgba(0,0,0,.35) 38%, #000 70%), linear-gradient(to bottom, #000 75%, transparent);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(100deg, rgba(0,0,0,.18) 0%, rgba(0,0,0,.35) 38%, #000 70%), linear-gradient(to bottom, #000 75%, transparent);
  mask-composite: intersect;
  animation: pcb-in 1.6s var(--ease) both .2s;
}
canvas { display: block; }

@keyframes pcb-in { from { opacity: 0; } to { opacity: 1; } }
</style>
