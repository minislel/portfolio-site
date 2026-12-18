// Language switch as a typing effect: every visible piece of text is backspaced
// from its end, the locale flips, then the new text is typed back in.
// Only text in the viewport is animated, everything else just switches.
// Layout is held still with min sizes, so nothing below jumps while text is short.
import { nextTick } from 'vue';

const ERASE_MS = 750;
const TYPE_MS = 1000;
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

// hold sizes so emptied text does not collapse the layout
const locks = new Map();
function lock(el) {
  if (locks.has(el) || !(el instanceof HTMLElement)) return;
  locks.set(el, [el.style.minWidth, el.style.minHeight]);
  el.style.minWidth = el.offsetWidth + 'px';
  el.style.minHeight = el.offsetHeight + 'px';
}
function lockGroup(block, nodes) {
  lock(block);
  for (const n of nodes) {
    for (let el = n.parentElement; el && el !== block; el = el.parentElement) {
      if (/^inline-(block|flex|grid)$/.test(display(el))) lock(el);
    }
  }
}
function unlockAll() {
  for (const [el, [w, h]] of locks) {
    el.style.minWidth = w;
    el.style.minHeight = h;
  }
  locks.clear();
}

// show the first `keep` characters of a group, spread over its nodes
function showPrefix(items, keep) {
  for (const it of items) {
    const v = it.full.slice(0, Math.max(0, keep));
    keep -= it.full.length;
    if (it.node.data !== v) it.node.data = v;
    it.written = v;
  }
}

function run(groups, ms, progressToKeep) {
  return new Promise((resolve) => {
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / ms);
      for (const g of groups) showPrefix(g.items, progressToKeep(p, g.total));
      if (p < 1) requestAnimationFrame(step);
      else resolve();
    }
    requestAnimationFrame(step);
  });
}

function prepare(raw, fullOf) {
  return raw.map(([block, nodes]) => {
    lockGroup(block, nodes);
    const items = nodes.map((node) => ({ node, full: fullOf(node), written: node.data }));
    return { items, total: items.reduce((s, it) => s + it.full.length, 0) };
  });
}

let busy = false;

export async function retype(apply) {
  if (busy) return false;
  busy = true;
  document.body.setAttribute('aria-busy', 'true');
  try {
    // 1. backspace
    const before = prepare(collect(), (n) => n.data);
    await run(before, ERASE_MS, (p, total) => Math.round(total * (1 - p)));

    // 2. switch while everything on screen is empty
    apply();
    await nextTick();

    // nodes Vue rewrote hold the new text; untouched ones (same in both
    // languages) still hold what we wrote, so they get their old text back
    const old = new Map();
    for (const g of before) for (const it of g.items) old.set(it.node, it);
    const targetOf = (n) => {
      const o = old.get(n);
      return o && n.data === o.written ? o.full : n.data;
    };
    const after = prepare(collect(), targetOf);
    for (const g of after) for (const it of g.items) old.delete(it.node);
    // anything from step 1 that is no longer on screen: restore at once
    for (const [n, o] of old) if (n.isConnected && n.data === o.written) n.data = o.full;
    for (const g of after) showPrefix(g.items, 0);

    // 3. type
    await run(after, TYPE_MS, (p, total) => Math.round(total * p));
  } finally {
    unlockAll();
    document.body.removeAttribute('aria-busy');
    busy = false;
  }
  return true;
}
