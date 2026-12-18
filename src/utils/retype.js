// Language switch as a typing effect. The locale flips at once, then every visible
// piece of text that actually changed is put back to its old wording, backspaced to
// the part both languages share and typed out in the new one.
// Text that reads the same in both languages is left alone, text off screen just switches.
// Layout is held still with min sizes, so nothing below jumps while text is short.
import { nextTick } from 'vue';

const ERASE_MS = 600;
const TYPE_MS = 600;
// the hero typewriter has its own animation, the flags are the switch itself
const SKIP = 'script, style, noscript, .tw, .lang, [data-no-retype]';

let displayCache = new Map();
function display(el) {
  let d = displayCache.get(el);
  if (d === undefined) {
    d = getComputedStyle(el).display;
    displayCache.set(el, d);
  }
  return d;
}

// the element a text node "lives" in: nearest ancestor that is not inline
function blockOf(node) {
  const p = node.parentElement;
  if (p instanceof SVGElement) return p.closest('text') || p;
  for (let el = p; el && el !== document.body; el = el.parentElement) {
    const d = display(el);
    if (!d.startsWith('inline') && d !== 'contents') return el;
  }
  return document.body;
}

function onScreen(el) {
  const r = el.getBoundingClientRect();
  if (!r.width && !r.height) return false;
  return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
}

// visible text, grouped per block, nodes in reading order
function collect() {
  displayCache = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (!n.data.trim()) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement;
      if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const groups = new Map();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const b = blockOf(n);
    if (!groups.has(b)) groups.set(b, onScreen(b) ? [] : null);
    groups.get(b)?.push(n);
  }
  return [...groups].filter(([, nodes]) => nodes);
}

// Containers keep their old size while the text is erased, then ease to the new
// size as the new text starts typing, so nothing snaps at either end.
const RESIZE = '.35s cubic-bezier(0.16, 1, 0.3, 1)';
const locks = new Map();

function sizeOf(el) {
  const cs = getComputedStyle(el);
  return [parseFloat(cs.width) || 0, parseFloat(cs.height) || 0];
}
function addLockTargets(block, nodes, into) {
  if (block instanceof HTMLElement && block !== document.body) into.add(block);
  for (const n of nodes) {
    for (let el = n.parentElement; el && el !== block; el = el.parentElement) {
      if (/^inline-(block|flex|grid)$/.test(display(el))) into.add(el);
    }
  }
}
function holdAt(el, [w, h]) {
  el.style.minWidth = w + 'px';
  el.style.minHeight = h + 'px';
}
function easeLocksToNewSize() {
  for (const [el, lk] of locks) {
    const base = getComputedStyle(el).transition;
    el.style.transition = `${base && base !== 'all 0s ease 0s' ? base + ', ' : ''}min-width ${RESIZE}, min-height ${RESIZE}`;
    holdAt(el, lk.to);
  }
}
function unlockAll() {
  for (const [el, lk] of locks) {
    el.style.minWidth = lk.prev[0];
    el.style.minHeight = lk.prev[1];
    el.style.transition = lk.prev[2];
  }
  locks.clear();
}

// Vue sometimes swaps the whole text node (element with a single {{ }}), so old text
// is remembered per parent element and position, not per node
function textChildren(el) {
  return [...el.childNodes].filter((c) => c.nodeType === Node.TEXT_NODE);
}

function commonPrefix(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

function animate(items, ms, textAt) {
  return new Promise((resolve) => {
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / ms);
      for (const it of items) {
        const v = textAt(it, p);
        if (it.node.data !== v) it.node.data = v;
      }
      if (p < 1) requestAnimationFrame(step);
      else resolve();
    }
    requestAnimationFrame(step);
  });
}

let busy = false;

export async function retype(apply) {
  if (busy) return false;
  busy = true;
  document.body.setAttribute('aria-busy', 'true');
  try {
    const before = new Map();
    for (const [, nodes] of collect()) {
      for (const n of nodes) {
        const p = n.parentNode;
        if (!before.has(p)) before.set(p, textChildren(p).map((c) => c.data));
      }
    }
    const oldText = (node) => {
      const p = node.parentNode;
      const texts = before.get(p);
      return texts ? texts[textChildren(p).indexOf(node)] ?? '' : '';
    };

    apply();
    await nextTick();

    // Vue has written the new language; pick out what changed on screen
    const items = [];
    const targets = new Set();
    for (const [block, nodes] of collect()) {
      const changed = [];
      for (const node of nodes) {
        const to = node.data;
        const from = oldText(node);
        if (from !== to) changed.push({ node, from, to, keep: commonPrefix(from, to) });
      }
      if (!changed.length) continue;
      addLockTargets(block, changed.map((c) => c.node), targets);
      items.push(...changed);
    }
    // measure with the new wording, then put the old one back and measure again;
    // all in the same task as Vue's patch, so the new wording never reaches the screen
    const newSize = new Map([...targets].map((el) => [el, sizeOf(el)]));
    for (const it of items) it.node.data = it.from;
    for (const el of targets) {
      locks.set(el, { prev: [el.style.minWidth, el.style.minHeight, el.style.transition], to: newSize.get(el) });
    }
    for (const el of targets) holdAt(el, sizeOf(el));

    const lerp = (a, b, p) => Math.round(a + (b - a) * p);
    await animate(items, ERASE_MS, (it, p) => it.from.slice(0, lerp(it.from.length, it.keep, p)));
    easeLocksToNewSize();
    await animate(items, TYPE_MS, (it, p) => it.to.slice(0, lerp(it.keep, it.to.length, p)));
  } finally {
    unlockAll();
    document.body.removeAttribute('aria-busy');
    busy = false;
  }
  return true;
}
