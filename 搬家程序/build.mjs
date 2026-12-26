// 搬家程序：把每章原来的独立网页（源文件不动）转成 rooms/<编号>.js，装进同一个网页里。用法：node build.mjs <网站文件夹>
import { parse } from 'acorn'; import * as walk from 'acorn-walk'; import postcss from 'postcss'; import sp from 'postcss-selector-parser';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'; import { posix, join } from 'node:path'; import { createHash } from 'node:crypto';
const ROOT = process.argv[2];
const PAGES = ['开场试验/opening-c.html', 'six17/小样/我们是谁.html', 'part2/草图/全程.html', 'part2/草图/swot.html', 'part2/草图/crowd.html', 'part4-性格罐/小样-大字转罐/index.html', 'part5-广告/草图/pour-fill.html', 'part3-PR员工/草图/v56.html', 'part3-员工/index.html', 'part6-互动活动/index.html', 'part7-风险结尾/timeline.html', 'part3-KPI/index.html', 'part3-KPI/结尾.html'];
const warn = (...a) => console.log('  !', ...a);
const isRel = u => u && !/^(?:[a-z][a-z0-9+.-]*:|\/|#|\$|%23)/i.test(u.trim());
const norm = (base, u) => { u = u.trim(); if (!isRel(u)) return u; return posix.normalize(base + u); };
const fontDefs = new Map(), famOwner = new Map();   // 同名不同内容的字体改名，免得章节互相影响
const outFonts = new Map(); ['Cond', 'Inter', 'BLC'].forEach(f => famOwner.set(f, '外壳自己用的'));
const UNITS = /(-?(?:\d+\.?\d*|\.\d+))(?:s|d|l)?v(w|h|min|max)\b/g;
const unit = s => s.replace(UNITS, (m, n, u) => `calc(${n} * var(--v${u}))`);
const cssUrl = (s, base) => s.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => isRel(u) ? `url("${norm(base, u)}")` : m);
const h6 = s => createHash('md5').update(s).digest('hex').slice(0, 5);

function selFix(sel) {
  return sp(root => {
    root.walkTags(t => { const v = t.value.toLowerCase(); if (v === 'html' || v === 'body') t.value = 'v-' + v; else if (v === 'iframe') t.value = 'v-frame'; });
    root.walkPseudos(p => { if (p.value === ':root') { p.replaceWith(sp.tag({ value: 'v-html' }), sp.attribute({ attribute: 'r' })); } });
  }).processSync(sel);
}
function famMap(faces) {   // [{family, text}] → 改名表
  const by = {}, map = {}; faces.forEach(f => (by[f.family] = by[f.family] || []).push(f.text));
  for (const [fam, list] of Object.entries(by)) {
    const key = list.map(x => x.replace(/\s+/g, '')).sort().join('|'); let name = fam;
    if (famOwner.has(fam) && famOwner.get(fam) !== key) name = fam.replace(/ /g, '') + '_' + h6(key); else famOwner.set(fam, key);
    map[fam] = name; list.forEach(t => outFonts.set(name + '|' + t.replace(/\s+/g, ''), t.replace(/font-family:\s*("[^"]*"|'[^']*'|[^;]+)/, `font-family:"${name}"`)));
  }
  return map;
}
const renameFam = (s, map) => { for (const [a, b] of Object.entries(map)) if (a !== b) s = s.replace(new RegExp(`(?<![\\w-])(["']?)${a}\\1(?![\\w-])`, 'g'), b); return s; };

const SHIM = new Set(['innerWidth', 'innerHeight', 'outerWidth', 'outerHeight', 'scrollX', 'scrollY', 'pageXOffset', 'pageYOffset', 'location', 'history', 'addEventListener', 'removeEventListener', 'dispatchEvent', 'requestAnimationFrame', 'cancelAnimationFrame', 'requestIdleCallback', 'cancelIdleCallback', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'matchMedia', 'postMessage', 'scrollTo', 'scrollBy', 'scroll', 'top', 'parent', 'self', 'frameElement', 'Image', 'Audio', 'fetch', 'devicePixelRatio', 'focus', 'onresize', 'onload', 'onscroll', 'onkeydown', 'onwheel', 'onmessage', 'name', 'status', 'event', 'FontFace', 'getSelection', 'visualViewport']);
const PASS = new Set('Math Object Array String Number Boolean JSON Date Map Set WeakMap WeakSet Promise Symbol RegExp Error TypeError parseInt parseFloat isNaN isFinite NaN Infinity undefined console performance encodeURIComponent decodeURIComponent encodeURI decodeURI escape unescape URL URLSearchParams Blob File FileReader Float32Array Float64Array Uint8Array Uint8ClampedArray Uint16Array Uint32Array Int8Array Int16Array Int32Array ArrayBuffer DataView getComputedStyle localStorage sessionStorage navigator Event CustomEvent MouseEvent WheelEvent PointerEvent KeyboardEvent MessageEvent MutationObserver ResizeObserver IntersectionObserver AudioContext webkitAudioContext OfflineAudioContext HTMLElement Element Node NodeFilter DOMRect DOMPoint DOMMatrix DOMParser XMLSerializer Path2D ImageData ImageBitmap createImageBitmap OffscreenCanvas CSS queueMicrotask structuredClone Reflect Proxy BigInt Intl globalThis arguments crypto alert confirm prompt atob btoa AbortController Image SVGElement HTMLImageElement HTMLCanvasElement Function eval screen Worker TextEncoder TextDecoder WebAssembly Response Request Headers caches customElements'.split(' '));

function jsFix(src, base, isMod, fam) {
  const ast = parse(src, { ecmaVersion: 'latest', sourceType: isMod ? 'module' : 'script', allowReturnOutsideFunction: true, allowAwaitOutsideFunction: isMod });
  const edits = [], E = (a, b, t) => edits.push([a, b, t]);
  // 作用域：收集每个函数 / 块里声明的名字
  const scopes = new Map(); const topNames = new Set();
  const pat = (p, add) => { if (!p) return; if (p.type === 'Identifier') add(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach(x => pat(x.type === 'RestElement' ? x.argument : x.value, add)); else if (p.type === 'ArrayPattern') p.elements.forEach(x => pat(x, add)); else if (p.type === 'AssignmentPattern') pat(p.left, add); else if (p.type === 'RestElement') pat(p.argument, add); };
  const isFn = n => /Function/.test(n.type), isScope = n => isFn(n) || ['Program', 'BlockStatement', 'ForStatement', 'ForInStatement', 'ForOfStatement', 'CatchClause', 'SwitchStatement', 'StaticBlock', 'ClassExpression'].includes(n.type);
  const S = n => { if (!scopes.has(n)) scopes.set(n, new Set()); return scopes.get(n); };
  walk.fullAncestor(ast, (n, anc) => {
    const up = f => { for (let i = anc.length - 2; i >= 0; i--) if (f(anc[i])) return anc[i]; return ast; };
    if (n.type === 'VariableDeclaration') { const s = S(up(x => n.kind === 'var' ? (isFn(x) || x.type === 'Program') : isScope(x))); n.declarations.forEach(d => pat(d.id, v => s.add(v))); }
    if (n.type === 'FunctionDeclaration' && n.id) S(up(isScope)).add(n.id.name);
    if (n.type === 'ClassDeclaration' && n.id) S(up(isScope)).add(n.id.name);
    if (isFn(n)) { const s = S(n); n.params.forEach(p => pat(p, v => s.add(v))); if (n.type === 'FunctionExpression' && n.id) s.add(n.id.name); if (n.type !== 'ArrowFunctionExpression') s.add('arguments'); }
    if (n.type === 'ClassExpression' && n.id) S(n).add(n.id.name);
    if (n.type === 'CatchClause') pat(n.param, v => S(n).add(v));
    if (n.type === 'ImportDeclaration') n.specifiers.forEach(s => S(ast).add(s.local.name));
  });
  // 块里的 function 在非严格模式下也会露到外层函数
  const free = {};
  const use = (id, anc) => {
    for (let i = anc.length - 1; i >= 0; i--) if (scopes.has(anc[i]) && scopes.get(anc[i]).has(id.name)) return;
    const p = anc[anc.length - 2] === id ? anc[anc.length - 3] : anc[anc.length - 2];
    let to = null;
    if (id.name === 'window' || id.name === 'self') to = '__w'; else if (id.name === 'document') to = '__d'; else if (id.name === 'globalThis') to = '__w';
    else if (SHIM.has(id.name) || !PASS.has(id.name)) to = '__w.' + id.name;
    if (!PASS.has(id.name) && !SHIM.has(id.name) && !['window', 'document'].includes(id.name)) free[id.name] = (free[id.name] || 0) + 1;
    if (!to) return;
    if (id.__short) E(id.start, id.end, `${id.name}:${to}`); else E(id.start, id.end, to);
  };
  walk.fullAncestor(ast, (n, anc) => { if (n.type === 'Property' && n.shorthand && n.value.type === 'Identifier') n.value.__short = 1; });
  walk.ancestor(ast, { Identifier(n, st, anc) { use(n, anc || st); }, VariablePattern(n, st, anc) { const a = anc || st; let decl = false; for (let i = a.length - 1; i >= 0; i--) if (scopes.has(a[i]) && scopes.get(a[i]).has(n.name)) { decl = true; break; } if (!decl) use(n, a); } });
  // 文字里的路径、单位、字体名
  const str = (s, tpl) => {
    s = s.replace(/url\((\\?['"]?)(?!data:|https?:|#|\$|blob:|\\?['"])([\w.\u4e00-\u9fff])/g, (m, q, c) => `url(${q}${base}${c}`);
    s = s.replace(UNITS, (m, n, u) => `calc(${n} * var(--v${u}))`);
    return renameFam(s, fam);
  };
  walk.simple(ast, {
    Literal(n) { if (typeof n.value !== 'string') return; const r = src.slice(n.start, n.end), t = r[0] + str(r.slice(1, -1)) + r[0]; if (n.__unit) return; if (t !== r) E(n.start, n.end, t); },
    TemplateLiteral(n) {
      n.quasis.forEach((q, i) => {
        let a = q.start, b = q.end, t = src.slice(a, b); const o = t; t = str(t, true);
        if (i > 0 && /^v(w|h|min|max)\b/.test(o)) { const e = n.expressions[i - 1]; E(e.start - 2, e.start - 2, 'calc('); t = o.replace(/^v(w|h|min|max)\b/, (m, u) => ` * var(--v${u}))`) + ''; t = t.slice(0, t.indexOf('))') + 2) + str(t.slice(t.indexOf('))') + 2)); }
        if (/url\(\\?['"]?$/.test(o) && n.expressions[i]) { const e = n.expressions[i]; E(e.start, e.start, '__u('); E(e.end, e.end, ')'); }
        if (t !== o) E(a, b, t);
      });
    },
    BinaryExpression(n) { const u = n.operator === '+' && n.right.type === 'Literal' && typeof n.right.value === 'string' && n.right.value.match(/^v(w|h|min|max)\b/);
      if (u && !n.right.__unit) { n.right.__unit = 1; const L = n.left.type === 'BinaryExpression' && n.left.operator === '+' ? n.left.right : n.left, q = src[n.right.start]; E(L.start, L.start, "'calc('+("); E(L.end, L.end, ')'); E(n.right.start, n.right.end, `${q} * var(--v${u[1]}))${src.slice(n.right.start + 1 + u[0].length, n.right.end)}`); }
      if (n.operator === '+' && n.left && /url\(['"]?['"`]$/.test(src.slice(Math.max(n.start, n.left.end - 8), n.left.end))) { E(n.right.start, n.right.start, '__u('); E(n.right.end, n.right.end, ')'); } },
    // 3D 模型 / 贴图的地址：装载器自己去下载，不经过这一块的换算 → 在这里换好（本机根目录碰巧能对上，线上多一层目录就找不到）
    CallExpression(n) { const a = n.arguments[0], m = n.callee.type === 'MemberExpression' && n.callee.property.name; if ((m === 'load' || m === 'loadAsync') && a && a.type === 'Literal' && typeof a.value === 'string' && /\.(glb|gltf|hdr|exr|webp|png|jpe?g|json|mp3|wav)(\?|$)/i.test(a.value)) { E(a.start, a.start, '__u('); E(a.end, a.end, ')'); } },
    ImportExpression(n) { E(n.start, n.start + 6, '__imp'); },
    MetaProperty(n) { if (src.slice(n.start, n.end) === 'import.meta') E(n.start, n.end, '__meta'); },
  });
  ast.body.forEach(n => {
    if (n.type === 'ImportDeclaration') {
      const s = n.specifiers, m = `await __imp(${n.source.raw})`; let t;
      if (!s.length) t = m; else if (s[0].type === 'ImportNamespaceSpecifier') t = `const ${s[0].local.name}=${m}`; else t = `const {${s.map(x => x.type === 'ImportDefaultSpecifier' ? 'default:' + x.local.name : x.imported.name === x.local.name ? x.local.name : x.imported.name + ':' + x.local.name)}}=${m}`;
      E(n.start, n.end, t + ';');
    }
  });
  (scopes.get(ast) || new Set()).forEach(v => topNames.add(v));
  edits.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let out = '', p = 0; for (const [a, b, t] of edits) { if (a < p) { warn('改动重叠', src.slice(a, b), t); continue; } out += src.slice(p, a) + t; p = b; } out += src.slice(p);
  const consts = new Set(); ast.body.forEach(n => { if (n.type === 'VariableDeclaration' && n.kind === 'const' || n.type === 'ImportDeclaration') (n.declarations || []).forEach(d => pat(d.id, v => consts.add(v))); if (n.type === 'ImportDeclaration') n.specifiers.forEach(s => consts.add(s.local.name)); });
  return { out, names: [...topNames], consts, free };
}

mkdirSync(join(ROOT, 'rooms'), { recursive: true });
const index = {};
PAGES.forEach((page, k) => {
  console.log('==', page);
  const base = posix.dirname(page) + '/', raw = readFileSync(join(ROOT, page), 'utf8').replace(/\r\n/g, '\n');
  const at = (tag) => { const m = raw.match(new RegExp(`<${tag}((?:\\s[^>]*)?)>`, 'i')); const o = {}; if (m) for (const a of m[1].matchAll(/([\w-]+)(?:=(?:"([^"]*)"|'([^']*)'|(\S+)))?/g)) o[a[1]] = a[2] ?? a[3] ?? a[4] ?? ''; return o; };
  let html = raw.replace(/<!--[\s\S]*?-->/g, m => m), css = '', faces = [], scripts = [];
  // 样式和字体
  html = html.replace(/<link\b[^>]*rel="?stylesheet"?[^>]*>/gi, m => { const u = norm(base, m.match(/href="([^"]+)"/)[1]); css += cssUrl(readFileSync(join(ROOT, u), 'utf8'), posix.dirname(u) + '/') + '\n'; return ''; });
  html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (m, c) => { css += cssUrl(c, base) + '\n'; return ''; });
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, a, c) => { if (/importmap/.test(a)) return ''; const s = a.match(/src="([^"]+)"/); if (s) c = readFileSync(join(ROOT, norm(base, s[1])), 'utf8'); scripts.push({ c, mod: /module/.test(a) }); return ''; });
  const root = postcss.parse(css);
  root.walkAtRules('font-face', r => { let fam = ''; r.walkDecls('font-family', d => fam = d.value.replace(/^['"]|['"]$/g, '')); faces.push({ family: fam, text: r.toString() }); r.remove(); });
  const fam = famMap(faces);
  root.walkAtRules('property', r => { outFonts.set('@' + r.params, r.toString()); r.remove(); });   // 登记变量只有写在最外层才算数（12-26 ⑦ 罐子一明一暗就是它失效了）
  root.walkAtRules('media', r => { if (/(width|height|aspect-ratio|orientation)/.test(r.params)) { r.name = 'container'; r.params = 'room ' + r.params.replace(/^\s*(?:screen|all)\s+and\s*/, ''); } });
  root.walkRules(r => { if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return; r.selector = selFix(r.selector); });
  root.walkDecls(d => { d.value = unit(renameFam(d.value, fam)); });
  // 正文
  const ba = at('body'), ha = at('html');
  let body = (html.match(/<body[^>]*>([\s\S]*?)(?:<\/body>|$)/i) || [, html.replace(/^[\s\S]*?<\/head>/i, '').replace(/<\/?html[^>]*>/gi, '')])[1];
  body = body.replace(/<!--[\s\S]*?-->/g, '').replace(/\b(src|poster|data-src|xlink:href)=(["'])([^"']+)\2/g, (m, a, q, u) => a === 'data-src' ? m : `${a}=${q}${isRel(u) ? '__R__/' + norm(base, u) : u}${q}`);
  body = body.replace(/\bstyle=(["'])([\s\S]*?)\1/g, (m, q, s) => `style=${q}${unit(renameFam(s, fam)).replace(/url\((['"]?)([^'")]+)\1\)/g, (x, y, u) => isRel(u) ? `url(__R__/${norm(base, u)})` : x)}${q}`);
  body = body.replace(/<iframe\b/gi, '<v-frame').replace(/<\/iframe>/gi, '</v-frame>');
  // 程序：普通脚本共用一层，module 脚本包一层 async 在里面
  let code = '', names = [], consts = new Set(); const free = {};
  scripts.forEach(({ c, mod }) => { const r = jsFix(c, base, mod, fam); Object.assign(free, r.free);
    const exp = r.names.map(n => `${JSON.stringify(n)}:{configurable:true,enumerable:true,get(){return ${n}},set(__v){${r.consts.has(n) ? '' : n + '=__v'}}}`).join(',');
    code += mod ? `\n;__mod(async()=>{"use strict";\n${r.out}\n});\n` : `\n;Object.defineProperties(__w,{${exp}});\n${r.out}\n`; });
  if (Object.keys(free).length) console.log('  没声明的名字:', JSON.stringify(free));
  const id = 'r' + String(k).padStart(2, '0'); index[page] = id;
  writeFileSync(join(ROOT, 'rooms', id + '.js'), `// 自动生成，别手改：源文件是 ${page}，改完源文件重新跑搬家程序\nROOMS[${JSON.stringify(page)}]={base:${JSON.stringify(base)},ha:${JSON.stringify(ha)},ba:${JSON.stringify(ba)},css:${JSON.stringify(root.toString())},html:${JSON.stringify(body)},\nrun(__w,__d,__u,__imp,__mod,__meta){${code}}};\n`);
});
writeFileSync(join(ROOT, 'rooms', 'fonts.css'), [...outFonts.values()].join('\n').replace(/url\("(?!data:|https?:)/g, 'url("../'));
writeFileSync(join(ROOT, 'rooms', 'index.js'), `window.ROOMS={};window.ROOM_FILE=${JSON.stringify(index)};\n`);
console.log('字体', outFonts.size);
