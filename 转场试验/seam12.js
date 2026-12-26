// ① Big Idea → ② Advertising 的衔接，从 seams.js 拆出来的（内容没变）
{ const SEAMS = window.SEAMS = window.SEAMS || {};
// ================= ① Big Idea → ② Advertising（#3 → #4）=================
// 她 12-05：「这个罐子往上滚的时候，为什么背景是深蓝的？你就直接用下一页的背景不就好了吗？」
// ① 最后罐子往右上飞那段是 ① 自己跟着滚轮画的（转场进度 tr 0→1）。① 装在整站里时，这段背景淡成透明（① 页自己做），
//   每次 tr 变了发 {bl:'tr', k: tr}；整站这边收到 k > 0 就把 ② 真的页面垫在 ① 下面，只露 ② 的底色和气泡，
//   ② 的标题、三行、倒酒罐子先藏着（跟以前一样，真正进 ② 才出）
// 进 ②：① 的罐子此时已经停在 ② 倒酒罐子的位置，原地换成 ② 的罐子；② 的字 0.2 秒淡入（跟原来整页淡入一样快）
// 往回 ② → ①：② 的字 0.2 秒淡掉，罐子原地换回 ① 的，① 盖在上面（背景透明）接着往回飞；① 回到 tr = 0 时把 ② 收掉
const is1 = f => f && f.tagName === 'IFRAME' && /%E5%A4%A7%E5%AD%97%E8%BD%AC%E7%BD%90|大字转罐/.test(f.src);
const is2 = f => f && f.tagName === 'IFRAME' && /pour-fill/.test(f.src);
const frames12 = () => { let A = null, B = null; document.querySelectorAll('v-frame').forEach(f => { if (is1(f)) A = f; else if (is2(f)) B = f; }); return [A, B]; };
const doc12 = f => { try { const d = f.contentDocument; return d && d.readyState === 'complete' && d.documentElement ? d : null; } catch (e) { return null; } };
// 12-23 她：「罐子转到右上角的时候，已经背景有这个字了，干嘛非要转到之后背景是空白再出现这个字」
//   → 标题和三行字不再藏到换块那一下：跟着飞罐进度淡进来（飞到四成开始，到位前已经全在）；倒酒罐子、酒柱还是先藏着，不然有两只罐子
const TEXT12 = '.hd,.when,.row', HIDE12 = '.col,.fx,.cur';
const kText = k => Math.max(0, Math.min(1, (k - .4) / .45));
function css12(d) {
  if (d.getElementById('bl12')) return; const s = d.createElement('style'); s.id = 'bl12';
  s.textContent = `html.blU :is(${TEXT12}){opacity:var(--bl12,0)!important}html.blU :is(${HIDE12}){opacity:0!important}html.blU .canonly{visibility:hidden}html.blF :is(${TEXT12},${HIDE12}){transition:opacity .2s linear!important}`;
  d.head.appendChild(s);
}
{ const s = document.createElement('style');   // 壳子这边：bl2u = ② 垫在 ① 下面（盖过 .warm / 露一下 的透明度）；bl1t = ① 这块的 iframe 底色透明
  s.textContent = '.scr.bl2u{visibility:visible!important;opacity:1!important;z-index:2!important;pointer-events:none!important;animation:none!important}.scr.bl1t{background:transparent!important}';
  document.head.appendChild(s); }
let busy12 = 0, fadeT12 = 0;
const setK = (d, v) => { v = Math.round(v * 50) / 50; if (d.__k12 === v) return; d.__k12 = v; d.querySelectorAll(TEXT12).forEach(e => e.style.setProperty('--bl12', v)); };   // 12-26 只改这几个字，原来改在最外层、② 整页每帧重算
function fade12(d) { d.documentElement.classList.add('blF'); clearTimeout(fadeT12); fadeT12 = setTimeout(() => { d.documentElement.classList.remove('blF'); busy12 = 0; fix12(); }, 260); }
function under12(on, k = 0) {   // 飞罐那段：② 垫在下面 / 收掉
  const [A, B] = frames12(); if (!A || !B) return;
  const d = doc12(B);
  if (on && d && A.classList.contains('on') && !B.classList.contains('on')) {
    css12(d); setK(d, kText(k)); if (!B.classList.contains('bl2u')) { d.documentElement.classList.add('blU'); B.classList.add('bl2u'); A.classList.add('bl1t'); }
  } else if (!on) {
    if (B.classList.contains('bl2u')) B.classList.remove('bl2u'); if (A.classList.contains('bl1t')) A.classList.remove('bl1t');
    if (d && !B.classList.contains('on') && d.documentElement.classList.contains('blU')) d.documentElement.classList.remove('blU');
  }
}
addEventListener('message', e => {
  const m = e.data; if (!m || m.bl !== 'tr' || busy12) return;
  const [A] = frames12(); if (!A || e.source !== A.contentWindow) return;
  under12(m.k > 0, m.k);
});
// 访客点顶栏跳走（不经过这里的转场）：② 当前了就把藏起来的字放出来；① ② 都不是当前了就把垫着的 ② 收掉
function fix12() {
  if (busy12) return; const [A, B] = frames12(); if (!A || !B) return;
  const bOn = B.classList.contains('on') || B.classList.contains('in'), aOn = A.classList.contains('on') || A.classList.contains('in');
  // 只在真有要收的东西时才动 class：classList.remove 就算本来没有也会算一次变化，又触发这里，会死循环
  if (bOn) { if (B.classList.contains('bl2u') || A.classList.contains('bl1t')) { B.classList.remove('bl2u'); A.classList.remove('bl1t'); } const d = doc12(B); if (d && d.documentElement.classList.contains('blU')) d.documentElement.classList.remove('blU'); }
  else if (aOn && !B.classList.contains('bl2u')) { let k = 0; try { k = A.contentWindow.blTr || 0; } catch (e) {} if (k > 0) under12(true, k); }   // ② 或这个转场程序装晚了、罐子已经在飞：现在补上
  else if (!aOn && (B.classList.contains('bl2u') || A.classList.contains('bl1t'))) under12(false);
}
new MutationObserver(fix12).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
fix12();
SEAMS['3>4'] = (A, B, done) => {   // 往下：① → ②
  const d = doc12(B); if (!d || !B.classList.contains('bl2u')) return false;   // ② 没垫着（比如转场程序装晚了）：照旧整页淡入
  busy12 = 1; fade12(d); d.documentElement.classList.remove('blU');   // ② 的字 0.2 秒淡入，② 的罐子跟 ① 的罐子同一帧换
  B.classList.remove('bl2u'); A.classList.remove('bl1t');
  done(); try { B.contentWindow.focus(); } catch (e) {}
  return true;
};
SEAMS['4>3'] = (B, A, done) => {   // 往回：② → ①
  const d = doc12(B); let k = 0; try { k = A.contentWindow.blTr || 0; } catch (e) {}
  if (!d || !(k > 0)) return false;   // ① 不停在飞罐那段（比如被重新装过）：照旧整页淡入
  busy12 = 1; css12(d); setK(d, kText(k)); fade12(d); d.documentElement.classList.add('blU');   // ② 的字 0.2 秒淡掉，② 的罐子立刻藏起来，① 的罐子在同一位置露出来
  B.classList.add('bl2u'); A.classList.add('bl1t');   // 换完 ② 留在下面当背景
  done(); try { A.contentWindow.focus(); A.contentWindow.postMessage({ blRewind: 1 }, '*'); } catch (e) {}
  return true;
};

}
