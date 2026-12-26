// 一个网页装下所有章节。每章原来是一个独立网页（iframe），现在是同一个网页里的一块 <v-frame>：
//   样式关在自己的影子里（shadow root），互相不影响；程序拿到的 window / document 是这一块自己的（只认这一块的宽高、滚动、元素）。
//   对外还是 contentWindow / contentDocument / load，跟原来 iframe 的用法一样，所以各章源文件不用改。
//   rooms/*.js 是搬家程序自动生成的，源文件还是各章自己的 html。
(() => {
const DIR = new URL('.', document.currentScript.src).href;
const NAT = { raf: window.requestAnimationFrame.bind(window), caf: window.cancelAnimationFrame.bind(window), st: window.setTimeout.bind(window), ct: window.clearTimeout.bind(window), si: window.setInterval.bind(window), ci: window.clearInterval.bind(window), ric: (window.requestIdleCallback || (f => setTimeout(() => f({ timeRemaining: () => 5 }), 1))).bind(window), cic: (window.cancelIdleCallback || clearTimeout).bind(window) };
const roomOf = n => { while (n) { if (n.__room) return n.__room; const r = n.getRootNode ? n.getRootNode() : null; if (!r || r === n) return null; if (r.host) return r.host.__self || null; if (r === document) return null; n = r; } return null; };
const isRel = u => typeof u === 'string' && u !== '' && !/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(u.trim());
const fixU = (room, u) => isRel(u) ? room.fix(u) : u;
const fixH = (room, h) => typeof h !== 'string' ? h : h.replace(/(\s(?:src|poster|xlink:href)=)(["']?)([^"'\s>]+)\2/g, (m, a, q, u) => isRel(u) ? `${a}${q}${room.fix(u)}${q}` : m).replace(/<iframe\b/gi, '<v-frame').replace(/<\/iframe>/gi, '</v-frame>');
const selS = s => typeof s === 'string' ? s.replace(/(^|[\s,>+~(])(html|body|iframe)(?![\w-])/g, (m, a, t) => a + (t === 'iframe' ? 'v-frame' : 'v-' + t)) : s;

// ---- 全页只改一次的几处：路径、量位置、鼠标位置，都换算成“这一块自己的” ----
const patchSet = (P, k) => { const d = Object.getOwnPropertyDescriptor(P, k); if (d && d.set) Object.defineProperty(P, k, { ...d, set(v) { const r = roomOf(this); d.set.call(this, r ? fixU(r, String(v)) : v); } }); };
patchSet(HTMLImageElement.prototype, 'src'); patchSet(HTMLMediaElement.prototype, 'src'); patchSet(HTMLSourceElement.prototype, 'src'); patchSet(HTMLIFrameElement.prototype, 'src');
{ const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (/^(src|poster|xlink:href)$/i.test(k)) { const r = roomOf(this); if (r) v = fixU(r, String(v)); } return o.call(this, k, v); };
  const n = Element.prototype.setAttributeNS; Element.prototype.setAttributeNS = function (ns, k, v) { if (/href$/i.test(k)) { const r = roomOf(this); if (r) v = fixU(r, String(v)); } return n.call(this, ns, k, v); };
  for (const k of ['innerHTML', 'outerHTML']) { const d = Object.getOwnPropertyDescriptor(Element.prototype, k); Object.defineProperty(Element.prototype, k, { ...d, set(v) { const r = roomOf(this); d.set.call(this, r ? fixH(r, String(v)) : v); } }); }
  const i = Element.prototype.insertAdjacentHTML; Element.prototype.insertAdjacentHTML = function (w, h) { const r = roomOf(this); return i.call(this, w, r ? fixH(r, String(h)) : h); }; }
const hostBox = r => { const h = r.host, b = gbcr.call(h), w = h.offsetWidth || 1, t = h.offsetHeight || 1; return { x: b.left, y: b.top, sx: b.width / w || 1, sy: b.height / t || 1 }; };
const gbcr = Element.prototype.getBoundingClientRect, toRoom = (r, b, o = hostBox(r)) => new DOMRect((b.left - o.x) / o.sx, (b.top - o.y) / o.sy, b.width / o.sx, b.height / o.sy);
Element.prototype.getBoundingClientRect = function () { const b = gbcr.call(this), r = roomOf(this); return r ? toRoom(r, b) : b; };
{ const g = Element.prototype.getClientRects; Element.prototype.getClientRects = function () { const l = g.call(this), r = roomOf(this); if (!r) return l; const o = hostBox(r); return [...l].map(b => toRoom(r, b, o)); };
  const R = Range.prototype, a = R.getBoundingClientRect, c = R.getClientRects;
  R.getBoundingClientRect = function () { const b = a.call(this), r = roomOf(this.commonAncestorContainer); return r ? toRoom(r, b) : b; };
  R.getClientRects = function () { const l = c.call(this), r = roomOf(this.commonAncestorContainer); if (!r) return l; const o = hostBox(r); return [...l].map(b => toRoom(r, b, o)); }; }
for (const [P, ks] of [[MouseEvent.prototype, ['clientX', 'clientY', 'x', 'y', 'pageX', 'pageY', 'movementX', 'movementY']], [window.Touch && Touch.prototype, ['clientX', 'clientY', 'pageX', 'pageY']]]) if (P) for (const k of ks) {
  const d = Object.getOwnPropertyDescriptor(P, k); if (!d || !d.get) continue; const X = /X$|^x$/.test(k), M = /^movement/.test(k), G = /^page/.test(k);
  Object.defineProperty(P, k, { ...d, get() { const v = d.get.call(this), t = this.currentTarget || this.target, r = roomOf(t) || (this.__rm || null); if (!r) return v; const o = hostBox(r); if (M) return v / (X ? o.sx : o.sy);
    const base = G ? v - (X ? scrollX : scrollY) : v; return (X ? (base - o.x) / o.sx : (base - o.y) / o.sy) + (G ? (X ? r.view.scrollLeft : r.view.scrollTop) : 0); } });
}
{ const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = g.call(this, t, ...a); if (c && /webgl/.test(t)) { const r = roomOf(this) || cur; if (r) r.gls.add(c); } return c; }; }
const styFix = (r, e) => { if (e.tagName === 'STYLE') e.textContent = e.textContent.replace(/(^|[\s,}>(])(html|body|iframe)(?=[\s.{,:>#\[])/g, (m, a, t) => a + (t === 'iframe' ? 'v-frame' : 'v-' + t)).replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => `url(${fixU(r, u)})`).replace(/(-?(?:\d+\.?\d*|\.\d+))v(w|h|min|max)\b/g, 'calc($1 * var(--v$2))'); return e; };
let cur = null;   // 正在装的那一块（只用来认领没挂上去的画布）

const loadScript = {}; const code = src => loadScript[src] || (loadScript[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = DIR + 'rooms/' + ROOM_FILE[src] + '.js'; s.onload = () => ok(ROOMS[src]); s.onerror = no; document.head.appendChild(s); }));
const RESET = `:host{display:block;contain:layout paint style;container:room/size;isolation:isolate;overflow:hidden}
:where(v-view){scrollbar-width:none;position:absolute;inset:0;overflow:auto;display:block;color:#000;font:400 16px/normal "Times New Roman",serif;text-align:start;letter-spacing:normal;word-spacing:normal;text-transform:none;white-space:normal;cursor:auto;user-select:auto;-webkit-font-smoothing:auto;visibility:inherit}
:where(v-html){display:block;outline:none}:where(v-body){display:block;margin:8px;outline:none}`;
const ON_VIEW = new Set(['scroll', 'scrollend']), ON_WIN = new Set(['resize', 'online', 'offline', 'pagehide', 'pageshow', 'beforeunload', 'orientationchange']), ON_DOC = new Set(['visibilitychange', 'fullscreenchange', 'selectionchange']), OWN = new Set(['focus', 'blur', 'message', 'load', 'DOMContentLoaded', 'hashchange', 'popstate', 'error', 'unhandledrejection']);
const STOP = ['wheel', 'pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'pointerover', 'pointerout', 'mousedown', 'mousemove', 'mouseup', 'mouseover', 'mouseout', 'click', 'dblclick', 'contextmenu', 'keydown', 'keyup', 'keypress', 'touchstart', 'touchmove', 'touchend', 'input', 'change', 'dragstart', 'transitionend', 'animationend'];

// 每一章自己的 focus / blur：跟原来的小网页一样，「轮到这一章」时才算（PR 的罐子靠它才往下掉），不是整个浏览器窗口被点到
let FOC = null, RID = 0;
const setFocus = r => { if (FOC === r) return; const o = FOC; FOC = r; if (o && !o.dead) o.fire('blur'); if (r && !r.dead) r.fire('focus'); };
window.addEventListener('blur', () => FOC && !FOC.dead && FOC.fire('blur')); window.addEventListener('focus', () => FOC && !FOC.dead && FOC.fire('focus'));

class Room {
  constructor(host, src) {
    this.host = host; this.dead = false; this.rq = new Map(); this.tos = new Set(); this.ints = new Set(); this.ls = []; this.own = {}; this.gls = new Set(); this.state = 'loading';
    const hashAt = src.indexOf('#'), hash = hashAt >= 0 ? src.slice(hashAt) : ''; if (hashAt >= 0) src = src.slice(0, hashAt);
    const q = src.indexOf('?'); this.path = decodeURI(q >= 0 ? src.slice(0, q) : src); this.search = q >= 0 ? src.slice(q) : ''; this.hash = hash; this.start();
  }
  fix(u) { u = u.trim(); return DIR + (u.startsWith(this.base) ? u : this.base + u); }   // 给完整网址：同一个地址再经过一次也不会重复加
  async start() {
    const R = await code(this.path); if (this.dead) return;
    this.base = R.base; const host = this.host, sh = this.sh = host.shadowRoot || host.attachShadow({ mode: 'open' });
    sh.innerHTML = `<style></style><v-view><v-html r></v-html></v-view>`; sh.firstChild.textContent = RESET + R.css;
    this.view = sh.querySelector('v-view'); this.html = sh.querySelector('v-html'); this.head = sh.firstChild.parentNode;
    const body = this.body = document.createElement('v-body'); for (const k in R.ha) if (k !== 'r') this.html.setAttribute(k, R.ha[k]); for (const k in R.ba) body.setAttribute(k, R.ba[k]);
    this.html.tabIndex = -1; this.size(); body.innerHTML = R.html.replace(/__R__\//g, DIR); this.makeWin(); this.html.appendChild(body); this.paintBg();
    this.on(window, 'resize', () => this.size(), true);
    // 整页底色中途会变的（① 飞罐时变透明、露出下一章）：跟着变
    let bg = ''; const seeBg = () => { const k = this.html.style.background + '|' + this.html.className + '|' + body.style.background + '|' + body.className; if (k !== bg) { bg = k; this.paintBg(); } }; this.mo = new MutationObserver(seeBg); [this.html, body].forEach(e => this.mo.observe(e, { attributes: true, attributeFilter: ['style', 'class'] }));
    this.html.addEventListener('focusin', () => setFocus(this));
    STOP.forEach(t => host.addEventListener(t, this['s' + t] = e => e.stopPropagation()));
    this.on(window, 'message', e => { if (e.source && e.source !== window && [...sh.querySelectorAll('iframe')].some(f => f.contentWindow === e.source)) this.fire('message', e); });
    this.mods = []; this.busyMods = 0; cur = this; host.__live = true;
    try { R.run(this.w, this.d, u => fixU(this, u), u => import(/^three$/.test(u) ? DIR + 'lib/three.module.js' : isRel(u) ? DIR + this.base + u : u), f => this.mods.push(f), { url: DIR + this.base + this.path.split('/').pop() }); } catch (e) { if (!this.dead) console.error('[' + this.path + ']', e); }
    cur = null; this.state = 'interactive'; this.paintBg(); this.fire('DOMContentLoaded');
    for (const f of this.mods) { try { await f(); } catch (e) { if (!this.dead) console.error('[' + this.path + ']', e); } if (this.dead) return; }
    const waits = [...sh.querySelectorAll('img')].filter(i => i.loading !== 'lazy' && i.getAttribute('src')).map(i => i.complete ? 0 : new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); }));
    [...sh.querySelectorAll('v-frame[src],iframe[src]')].forEach(f => { if (f.loading === 'lazy' || f.__loaded) return; waits.push(new Promise(r => f.addEventListener('load', r, { once: true }))); });
    waits.push(this.bgImages()); await Promise.all(waits); if (this.dead) return;
    this.state = 'complete'; this.paintBg(); this.fire('load'); host.__loaded = true; host.dispatchEvent(new Event('load'));
  }
  // 样式里用到的背景图也等到（原来 iframe 的 load 会等）
  bgImages() { const seen = new Set(); this.sh.querySelectorAll('*').forEach(e => { for (const ps of [null, '::before', '::after']) { const b = getComputedStyle(e, ps).backgroundImage; if (b && b !== 'none') for (const m of b.matchAll(/url\("?((?!data:|blob:|#|%23)[^")]+)"?\)/g)) if (!m[1].includes("%23")) seen.add(m[1]); } }); return Promise.all([...seen].map(u => new Promise(r => { const i = document.createElement('img'); i.onload = i.onerror = r; i.src = u; }))); }
  size() { const h = this.host, W = h.offsetWidth, H = h.offsetHeight, s = h.style; if (!W || !H) return; this.W = W; this.H = H; s.setProperty('--vw', W / 100 + 'px'); s.setProperty('--vh', H / 100 + 'px'); s.setProperty('--vmin', Math.min(W, H) / 100 + 'px'); s.setProperty('--vmax', Math.max(W, H) / 100 + 'px'); }
  // 浏览器会把 html / body 的底色和 overflow 用到整个窗口，这里照做
  paintBg() { const h = getComputedStyle(this.html), b = getComputedStyle(this.body), none = c => c.backgroundColor === 'rgba(0, 0, 0, 0)' && c.backgroundImage === 'none'; const s = none(h) ? b : h; this.view.style.background = none(s) ? '' : s.background;
    const H = this.html.style, B = this.body.style; H.removeProperty('overflow'); B.overflow = this.bodyOv || ''; this.bodyOv = B.overflow;
    const fromH = h.overflowY !== 'visible' || h.overflowX !== 'visible', o = fromH ? h : b, f = v => v === 'visible' ? 'auto' : v; this.view.style.overflowY = f(o.overflowY); this.view.style.overflowX = f(o.overflowX);
    H.setProperty('overflow', 'visible', 'important'); if (!fromH) B.setProperty('overflow', 'visible', 'important'); }
  on(t, k, f, o) { t.addEventListener(k, f, o); this.ls.push([t, k, f, o]); }
  off(t, k, f, o) { t.removeEventListener(k, f, o); }
  fire(k, ev) { ev = ev || Object.assign(new Event(k), {}); const l = (this.own[k] || []).slice(); for (const x of l) { if (this.dead) return; if (x.once) this.own[k] = this.own[k].filter(y => y !== x); try { typeof x.f === 'function' ? x.f.call(this.w, ev) : x.f.handleEvent(ev); } catch (e) { if (!this.dead) console.error('[' + this.path + ']', e); } } const h = this.wx['on' + k]; if (typeof h === 'function') try { h.call(this.w, ev); } catch (e) { console.error(e); } }
  target(k, isDoc) { return ON_VIEW.has(k) ? this.view : ON_WIN.has(k) && !isDoc ? window : ON_DOC.has(k) ? document : this.html; }
  listen(k, f, o, isDoc) { if (!f) return; if (OWN.has(k)) { (this.own[k] = this.own[k] || []).push({ f, once: o && o.once }); return; } this.on(this.target(k, isDoc), k, f, o); }
  unlisten(k, f, o, isDoc) { if (OWN.has(k)) { this.own[k] = (this.own[k] || []).filter(x => x.f !== f); return; } this.off(this.target(k, isDoc), k, f, o); }
  post(d, from) { const src = from ? from.w : window; NAT.st(() => { if (this.dead) return; const e = new Event('message'); Object.defineProperties(e, { data: { value: d }, source: { value: src }, origin: { value: location.origin } }); this.fire('message', e); }, 0); }
  makeWin() {
    const r = this, host = this.host, view = this.view, tag = e => { e.__room = r; return e; };
    const loc = { get search() { return r.search; }, get hash() { return r.hash; }, get pathname() { return new URL(r.base + r.path.split('/').pop(), DIR).pathname; }, get href() { return this.origin + this.pathname + r.search + r.hash; }, get origin() { return location.origin; }, get host() { return location.host; }, get hostname() { return location.hostname; }, get protocol() { return location.protocol; }, get port() { return location.port; }, toString() { return this.href; }, reload() { host.setAttribute('src', host.getAttribute('src')); } };
    const up = () => { const p = host.getRootNode().host; return p && p.__self || null; };
    const topPx = new Proxy(window, { get(t, k) { if (k === 'postMessage') return d => { NAT.st(() => { if (r.dead) return; const e = new Event('message'); Object.defineProperties(e, { data: { value: d }, source: { value: r.w }, origin: { value: location.origin } }); window.dispatchEvent(e); }, 0); }; const v = Reflect.get(t, k, t); return typeof v === 'function' && !v.prototype ? v.bind(t) : v; }, set(t, k, v) { t[k] = v; return true; } });
    // 12-26 看不见的章节（藏在后面的）每秒只跑约 10 下：原来全速跑，看过的章越多越卡。一露面马上恢复全速
    let topH = null; const hid = () => { if (!topH || !topH.isConnected) { topH = host; for (let p; (p = topH.getRootNode().host);) topH = p; } const c = topH.classList; return c.contains('scr') && !['on', 'in', 'out', 'warm', 'seam', 'bl2u'].some(x => c.contains(x)); };
    const raf = f => { const id = ++RID, q = { k: 0, h: 0 }; r.rq.set(id, q); const run = t => { r.rq.delete(id); if (!r.dead) f(t); };
      if (hid()) { q.k = 1; q.h = NAT.st(() => { q.k = 0; q.h = NAT.raf(run); }, 90); } else q.h = NAT.raf(run); return id; };
    const caf = id => { const q = r.rq.get(id); if (!q) return; r.rq.delete(id); q.k ? NAT.ct(q.h) : NAT.caf(q.h); };
    const wx = this.wx = {
      requestAnimationFrame: raf, cancelAnimationFrame: caf,
      setTimeout: (f, ms, ...a) => { const id = NAT.st(() => { r.tos.delete(id); if (!r.dead) typeof f === 'function' ? f(...a) : 0; }, ms); r.tos.add(id); return id; }, clearTimeout: id => { r.tos.delete(id); NAT.ct(id); },
      setInterval: (f, ms, ...a) => { const id = NAT.si(() => { if (!r.dead) f(...a); }, ms); r.ints.add(id); return id; }, clearInterval: id => { r.ints.delete(id); NAT.ci(id); },
      requestIdleCallback: (f, o) => NAT.ric(d => { if (!r.dead) f(d); }, o), cancelIdleCallback: NAT.cic,
      addEventListener: (k, f, o) => r.listen(k, f, o), removeEventListener: (k, f, o) => r.unlisten(k, f, o),
      dispatchEvent: e => { if (OWN.has(e.type)) { r.fire(e.type, e); return true; } if (e.type === 'resize') { window.dispatchEvent(e); return true; } return r.target(e.type).dispatchEvent(e); },
      scrollTo: (a, b) => typeof a === 'object' ? view.scrollTo(a) : view.scrollTo(a, b), scrollBy: (a, b) => typeof a === 'object' ? view.scrollBy(a) : view.scrollBy(a, b), scroll: (a, b) => view.scrollTo(a, b),
      matchMedia: q => window.matchMedia(q), postMessage: d => r.post(d, cur), focus: () => { r.html.focus({ preventScroll: true }); setFocus(r); }, blur() {},
      Image: function (w, h) { const i = tag(document.createElement('img')); if (w) i.width = w; if (h) i.height = h; return i; }, Audio: function (u) { const a = tag(document.createElement('audio')); if (u) a.src = u; return a; },
      FontFace: function (n, s, o) { return new window.FontFace(n, typeof s === 'string' ? s.replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => `url(${fixU(r, u)})`) : s, o); },
      fetch: (u, o) => window.fetch(fixU(r, u), o), location: loc, history: { replaceState(a, b, u) { if (typeof u === 'string') { const h = u.indexOf('#'); r.hash = h >= 0 ? u.slice(h) : ''; } }, pushState() {}, state: null }, frameElement: host, document: null, top: topPx, name: '',
      Element: window.Element, getSelection: () => r.sh.getSelection ? r.sh.getSelection() : window.getSelection(),
    };
    const dyn = { innerWidth: () => host.offsetWidth, innerHeight: () => host.offsetHeight, outerWidth: () => window.outerWidth, outerHeight: () => window.outerHeight, scrollX: () => view.scrollLeft, scrollY: () => view.scrollTop, pageXOffset: () => view.scrollLeft, pageYOffset: () => view.scrollTop, devicePixelRatio: () => window.devicePixelRatio * hostBox(r).sx, parent: () => { const p = up(); return p ? p.w : topPx; } };
    for (const k in dyn) Object.defineProperty(wx, k, { get: dyn[k], set() {}, enumerable: true, configurable: true });
    this.w = new Proxy(wx, { get(t, k) { if (k in t) return t[k]; if (k === 'window' || k === 'self' || k === 'globalThis') return r.w; if (typeof k === 'string') { const e = r.sh.getElementById(k); if (e) return e; } const v = window[k]; return typeof v === 'function' && !/^[A-Z]/.test(k) && !v.prototype ? v.bind(window) : v; }, has(t, k) { return k in t || k in window; }, set(t, k, v) { t[k] = v; return true; } });
    const html = this.html;
    for (const [k, f, s] of [['scrollHeight', () => view.scrollHeight], ['scrollWidth', () => view.scrollWidth], ['clientHeight', () => view.clientHeight], ['clientWidth', () => view.clientWidth], ['scrollTop', () => view.scrollTop, v => view.scrollTop = v], ['scrollLeft', () => view.scrollLeft, v => view.scrollLeft = v]]) Object.defineProperty(html, k, { get: f, set: s || (() => {}), configurable: true });
    Object.defineProperty(this.body, 'scrollHeight', { get: () => view.scrollHeight, configurable: true });
    const sh = this.sh, dx = { documentElement: html, body: this.body, head: { appendChild: e => sh.appendChild(styFix(r, e)), append: (...e) => e.forEach(x => sh.appendChild(styFix(r, x))), insertBefore: e => sh.appendChild(styFix(r, e)) }, scrollingElement: html, defaultView: this.w, fonts: document.fonts, currentScript: null, title: '',
      getElementById: i => sh.getElementById(i), querySelector: s => sh.querySelector(selS(s)), querySelectorAll: s => sh.querySelectorAll(selS(s)), getElementsByClassName: c => sh.querySelectorAll('.' + c), getElementsByTagName: t => sh.querySelectorAll(selS(t)),
      createElement: (t, o) => { if (/^iframe$/i.test(t)) t = 'v-frame'; return tag(document.createElement(t, o)); }, createElementNS: (n, t) => tag(document.createElementNS(n, t)), createDocumentFragment: () => document.createDocumentFragment(), createTextNode: t => document.createTextNode(t), createRange: () => document.createRange(), createTreeWalker: (...a) => document.createTreeWalker(...a),
      addEventListener: (k, f, o) => r.listen(k, f, o, true), removeEventListener: (k, f, o) => r.unlisten(k, f, o, true), dispatchEvent: e => html.dispatchEvent(e),
      elementFromPoint: (x, y) => { const o = hostBox(r); return sh.elementFromPoint(x * o.sx + o.x, y * o.sy + o.y); }, elementsFromPoint: (x, y) => { const o = hostBox(r); return sh.elementsFromPoint(x * o.sx + o.x, y * o.sy + o.y); }, getAnimations: () => sh.getAnimations(), contains: n => sh.contains(n), exitFullscreen: () => document.exitFullscreen(), importNode: (n, d) => document.importNode(n, d) };
    for (const [k, f] of Object.entries({ readyState: () => r.state, images: () => sh.querySelectorAll('img'), styleSheets: () => sh.styleSheets, activeElement: () => sh.activeElement || r.body, hidden: () => document.hidden, visibilityState: () => document.visibilityState, fullscreenElement: () => document.fullscreenElement })) Object.defineProperty(dx, k, { get: f });
    this.d = dx; wx.document = dx; html.__room = r;
  }
  kill() {
    if (this.dead) return; this.dead = true; this.mo && this.mo.disconnect(); this.rq.forEach(q => q.k ? NAT.ct(q.h) : NAT.caf(q.h)); this.tos.forEach(NAT.ct); this.ints.forEach(NAT.ci); this.ls.forEach(([t, k, f, o]) => t.removeEventListener(k, f, o));
    STOP.forEach(t => this['s' + t] && this.host.removeEventListener(t, this['s' + t]));
    if (this.sh) { this.sh.querySelectorAll('v-frame').forEach(f => f.__self && f.__self.kill()); this.sh.querySelectorAll('audio,video').forEach(m => { try { m.pause(); } catch (e) {} }); this.sh.innerHTML = ''; }
    this.gls.forEach(g => { const x = g.getExtension('WEBGL_lose_context'); x && x.loseContext(); });
  }
}
// 仍然是真 iframe 的几个（自带 3D 引擎的独立小程序）
const REAL = /隐藏罐|贴Six17|贴纸游戏样机/;
class VFrame extends HTMLElement {
  static observedAttributes = ['src'];
  get src() { return this.getAttribute('src') || ''; } set src(v) { this.setAttribute('src', v); }
  get tagName() { return 'IFRAME'; } get contentWindow() { return this.__in ? this.__in.contentWindow : this.__self && this.__self.w; } get contentDocument() { return this.__in ? this.__in.contentDocument : this.__self && this.__self.d; }
  get loading() { return this.getAttribute('loading') || ''; } set loading(v) { this.setAttribute('loading', v); }
  attributeChangedCallback(k, a, b) { if (this.isConnected) this.boot(); }
  connectedCallback() { if (!this.__self && !this.__in) this.boot(); }
  disconnectedCallback() { queueMicrotask(() => { if (!this.isConnected && this.__self) { this.__self.kill(); this.__self = null; } }); }
  boot() {
    const s = this.getAttribute('src'); if (!s || s === 'about:blank') { if (this.__self) this.__self.kill(); this.__self = null; return; } this.__loaded = false;
    let p = s; try { p = decodeURI(s); } catch (e) {} const dd = decodeURI(DIR); if (/^https?:/.test(p) && p.startsWith(dd)) p = p.slice(dd.length);   // 12-26 文件夹名带中文时也认得自己的章节
    const key = new URL(p, 'http://x/').pathname; let path = decodeURI(key).slice(1);
    if (REAL.test(p) || !ROOM_FILE[path]) {
      const f = this.__in || document.createElement('iframe'); if (!this.__in) { f.style.cssText = 'border:0;width:100%;height:100%;display:block;background:transparent'; f.allow = this.getAttribute('allow') || 'autoplay; fullscreen'; if (this.hasAttribute('allowtransparency')) f.allowTransparency = true; f.addEventListener('load', () => { this.__loaded = true; this.dispatchEvent(new Event('load')); }); this.__in = f; f.src = s; this.appendChild(f); } else f.src = s; return;
    }
    if (this.__self) this.__self.kill(); const tail = p.replace(/^[^?#]*/, ''); this.__self = new Room(this, path + tail);
  }
}
customElements.define('v-frame', VFrame);
window.__roomOf = roomOf;
})();
