// 整站壳子（start.html）用的块间转场：只往 window.SEAMS 里登记，壳子换块时问有没有这一处
// 键名 '前>后' 用 #号（PARTS 下标 + 1）。函数 (prevIframe, nextIframe, done) 返回 true = 接手了，放完调 done()；返回 false = 没准备好，壳子照旧换
// 块间转场对话做（12-03）；试验页在 转场试验/seamN.html，要改先在试验页改好再搬过来

import * as THREE from 'three';
import { RoomEnvironment } from '../lib/RoomEnvironment.js';
import { GLTFLoader } from '../lib/loaders/GLTFLoader.js';

const SEAMS = window.SEAMS = window.SEAMS || {};
const U = p => new URL(p, import.meta.url).href;

// ================= ③ PR → ④ 员工（#5 → #6）=================
// 她 12-03：「罐子浮到前面的话，它是压到这些字的……先淡再压实」「它应该是自然的转，就它三 D 转到……自然转到竖的这个状态」
// 「你可以直接把后面的那个 Bud Light 罐子直接画成你这个」「主要是灯光还有角度的问题」→「我感觉可以了，接吧」
// ③ 最后（新闻稿纸盖着罐子）再往下滚：
//   1 罐子从纸后面淡淡地浮现，一边变大一边移到大标题上（0.68 秒）
//   2 到标题上忽然变实、轻轻压一下，大标题 / 副标题 / 日期往下沉着没了（0.17 秒）
//   3 纸往上走出画面、露出 ④；3D 罐子转一圈、往前倒 55° 飞到 ④ 路上那只罐子的位置（0.6 秒）
// ④ 路上和 Crew Pack 上的罐子图（part3-员工/img/can-top/*.webp）就是同一只 3D 罐子同灯光同角度渲染的（can3d-bake.html），落地直接换图不跳
// 往回滚倒着放
// 12-08 整站统一等比缩放（start.html 的 BLK）：iframe 在窗口里的位置要除以缩放倍数，才跟块里面的坐标、壳子上画布的坐标是同一把尺
const FR = fr => { const k = window.BLK || 1, o = fr.getBoundingClientRect(); return { left: o.left / k, top: o.top / k, right: o.right / k, bottom: o.bottom / k, width: o.width / k, height: o.height / k }; };
const DPR = () => Math.min(devicePixelRatio * (window.BLK || 1), 2);
const T1 = 850, T2 = 600, TILT = 55, DIST = 2.5, BOX = 800;
let C = null, busy = 0;   // 3D 罐子，等浏览器空闲再装；busy = 正在放转场
async function setup() {
  const cv = document.createElement('canvas');
  cv.style.cssText = 'position:fixed;left:0;top:0;z-index:50;pointer-events:none;visibility:hidden;transform-origin:0 0;will-change:transform';
  document.body.appendChild(cv);
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); r.setPixelRatio(DPR()); r.setSize(BOX, BOX); r.toneMapping = THREE.NeutralToneMapping;
  r.toneMappingExposure = 1.2;
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .9;
  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(-3, 3, 5); scene.add(key);
  const cam = new THREE.PerspectiveCamera(34, 1, .01, 100); cam.position.set(0, 0, DIST); cam.lookAt(0, 0, 0);
  const tl = new THREE.TextureLoader();
  const [col, orm, gl] = await Promise.all([tl.loadAsync(U('../part5-广告/草图/blender/RALLY-col.png')), tl.loadAsync(U('../assets/tex/OG-orm.webp')), new GLTFLoader().loadAsync(U('../assets/glb/can-web.glb'))]);
  col.flipY = false; col.colorSpace = THREE.SRGBColorSpace; col.anisotropy = 8; orm.flipY = false;   // OG-orm 只是粗糙度 / 金属度，不是颜色
  const mat = new THREE.MeshPhysicalMaterial({ map: col, roughnessMap: orm, metalnessMap: orm, roughness: 1, metalness: 1, clearcoat: .8, clearcoatRoughness: .08 });
  const neck = new THREE.MeshPhysicalMaterial({ map: col, metalnessMap: orm, roughness: 1, metalness: 1 });
  const root = gl.scene; root.traverse(o => { if (o.isMesh && /^label/.test(o.name)) o.material = mat; else if (o.isMesh && /^neck/.test(o.name)) o.material = neck; });
  const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3()); root.position.sub(box.getCenter(new THREE.Vector3()));
  const spin = new THREE.Group(); spin.add(root); const tilt = new THREE.Group(); tilt.add(spin); scene.add(tilt);
  root.updateMatrixWorld(true);
  const PTS = []; root.traverse(o => { if (!o.isMesh) return; const pa = o.geometry.attributes.position;
    for (let i = 0; i < pa.count; i += 2) PTS.push(new THREE.Vector3().fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld)); });
  const v = new THREE.Vector3();
  function bbox(sp, ti, sq, pr) {   // 罐子真实画出来的轮廓外框（模型上的点投到画布上量）
    const k = 1 / size.y; spin.scale.set(k * (1 + sq * .5), k * (1 - sq), k * (1 + sq * .5));
    spin.rotation.y = sp * Math.PI * 2; tilt.rotation.x = ti * Math.PI / 180; tilt.updateMatrixWorld(true);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const M = spin.matrixWorld;
    for (const p of PTS) { v.copy(p).applyMatrix4(M).project(cam);
      const px = (v.x + 1) / 2 * BOX * pr, py = (1 - v.y) / 2 * BOX * pr; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; }
    return { x0, x1, y0, y1 };
  }
  // ④ 的罐子图是 can3d-bake.html 出的：按 2 倍分辨率、贴着轮廓外框裁的（不留边） → 算出图里罐子轮廓的位置，落地时对准 <img>
  const b2 = bbox(1, TILT, 0, 2), L = Math.floor(b2.x0), T = Math.floor(b2.y0), Wd = Math.ceil(b2.x1) - L, Ht = Math.ceil(b2.y1) - T;
  const LAND = { fx: ((b2.x0 + b2.x1) / 2 - L) / Wd, fy: ((b2.y0 + b2.y1) / 2 - T) / Ht, fw: (b2.x1 - b2.x0) / Wd };
  function draw(x, y, w, sp, ti, sq = 0, a = 1, clipY = null) {   // 轮廓外框正中对准 (x,y)、最宽处 w 像素；clipY = 屏幕上这条线以下藏起来（被前排罐子挡住）
    const bb = bbox(sp, ti, sq, 1), s = w / (bb.x1 - bb.x0), k4 = (C && C.k4) || 1;   // k4 = ④ 整页的缩放（按 ④ 那块 iframe 自己的宽高算，转场开始时设）
    const tx = x - s * (bb.x0 + bb.x1) / 2, ty = y - s * (bb.y0 + bb.y1) / 2;
    cv.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
    cv.style.filter = `drop-shadow(0 ${16 * k4 / s}px ${12 * k4 / s}px rgba(0,10,40,.45))`;   // 跟 ④ 罐子的影子一样
    cv.style.clipPath = clipY == null ? 'none' : `inset(0 0 ${Math.max(0, BOX - (clipY - ty) / s)}px 0)`;
    cv.style.opacity = a; r.render(scene, cam);
  }
  r.compile(scene, cam);
  // 热身：装好后在屏幕里「隐身」（透明度几乎为 0）画两帧，连影子一起，让浏览器把这块画布先合成过一次，转场第一下不卡（总对话量到开头一帧 183ms）
  { const f = document.querySelector('iframe'), o = f ? FR(f) : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    draw(o.left + o.width / 2, o.top + o.height / 2, 200, 0, 0, 0, .001); } cv.style.visibility = 'visible';
  requestAnimationFrame(() => requestAnimationFrame(() => { if (!busy) cv.style.visibility = 'hidden'; }));
  C = { cv, draw, LAND, aspect: size.x / size.y, k4: 1 };
}
(window.requestIdleCallback || setTimeout)(() => setup().catch(e => console.warn('转场 3D 罐子没装好，③→④ 照旧换', e)), { timeout: 4000 });

// 整站有顶栏（12-03 起 46px，iframe 不再铺满窗口）：iframe 里元素的位置要加上这块 iframe 自己在窗口里的偏移，缩放按这块自己的宽高算（以后顶栏高度变了也不用改）
const RR = (fr, el) => { const o = FR(fr), r = el.getBoundingClientRect(); return { left: r.left + o.left, top: r.top + o.top, right: r.right + o.left, bottom: r.bottom + o.top, width: r.width, height: r.height }; };
const k4of = fr => { const w = fr.contentWindow; return Math.min(w.innerWidth / 1280, w.innerHeight / 720); };   // ④ 页面自己的 fit()
// 12-05 她：点顶栏「一直停在结束」→ 转场放到一半时点顶栏，壳子先调 window.SEAM_ABORT()（每段转场开始时登记）：
//   立刻停掉动画循环和滚轮监听、藏掉壳子上的罐子画布、把两块页面里被转场改过的东西还原，不调 done；壳子再清两块 iframe 的 class / 样式，从点的那块开头进
//   正常放完时置回 null。killT 每叫停一次加 1，定时动画看到变了就不再往下画
let killT = 0;
const sweep = () => {   // 壳子上转场自己加的层一律藏掉 / 拿掉（3D 罐子画布、⑥→⑦ 滚罐画布、铺桌布的布边）
  if (C) { C.cv.style.visibility = 'hidden'; C.cv.style.clipPath = 'none'; } if (typeof cv67 !== 'undefined' && cv67) cv67.style.visibility = 'hidden';
  document.querySelectorAll('.bl-edge').forEach(e => e.remove()); };
const onAbort = fn => { window.SEAM_ABORT = () => { killT++; window.SEAM_ABORT = null; try { fn(); } finally { busy = 0; sweep(); } }; };
const offAbort = () => { window.SEAM_ABORT = null; };
const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, clamp = t => Math.max(0, Math.min(1, t));
function pts(A, B) {   // 三个位置：③ 纸后面的罐子、③ 大标题正中、④ 路上的罐子
  const ad = A.contentDocument, bd = B.contentDocument; C.k4 = k4of(B);
  const c3 = RR(A, ad.getElementById('canL')), c4 = RR(B, bd.getElementById('can'));
  const a = RR(A, ad.querySelector('#hl h1')), s = RR(A, ad.querySelector('#hl .sub'));   // #hl 自己高度是 0
  const hl = { left: Math.min(a.left, s.left), top: a.top, width: Math.max(a.right, s.right) - Math.min(a.left, s.left), height: s.bottom - a.top };
  return { p3: { x: c3.left + c3.width / 2, y: c3.top + c3.height * .5, w: c3.width * 324 / 370 },
           ph: { x: hl.left + hl.width / 2, y: hl.top + hl.height / 2, w: Math.max(hl.height * 1.3, FR(A).height * .46) * C.aspect },
           p4: { x: c4.left + c4.width * C.LAND.fx, y: c4.top + c4.height * C.LAND.fy, w: c4.width * C.LAND.fw } };
}
function press(A, u) {   // 字被压掉（③ 每帧自己设 #hl 透明度，所以用 !important；用 translate 不动它原来的 transform）
  const d = A.contentDocument, de = d.documentElement;
  if (!d.getElementById('presscss')) { const s = d.createElement('style'); s.id = 'presscss';
    s.textContent = 'html.press #hl,html.press #pin .rel{opacity:var(--pz) !important;translate:0 var(--pd);transition:none !important}'; d.head.appendChild(s); }
  de.classList.toggle('press', u > 0); de.style.setProperty('--pz', 1 - u); de.style.setProperty('--pd', u * 26 + 'px');
}
function frame(A, P, t) {   // 0 → 0.8 浮现；0.8 → 1 压实；1 → 2 纸上走、转着倒着飞到 ④ 路上
  const { p3, ph, p4 } = P;
  if (t <= .8) { const u = ease(t / .8); C.draw(lerp(p3.x, ph.x, u), lerp(p3.y, ph.y, u), lerp(p3.w, ph.w, u), 0, 0, 0, lerp(.08, .42, u)); press(A, 0); A.style.transform = ''; }
  else if (t <= 1) { const u = (t - .8) / .2; C.draw(ph.x, ph.y, ph.w, 0, 0, Math.sin(u * Math.PI) * .06, u < .25 ? lerp(.42, 1, u / .25) : 1); press(A, clamp(u * 1.4)); A.style.transform = ''; }
  else { const u = ease(t - 1); A.style.transform = `translateY(${-u * 100}%)`; press(A, 1); C.draw(lerp(ph.x, p4.x, u), lerp(ph.y, p4.y, u), lerp(ph.w, p4.w, u), u, TILT * u, 0, 1); }
}
function run(A, P, from, to, ms, done) {
  const t0 = performance.now(), g = killT; C.cv.style.visibility = 'visible';
  (function f(now) { if (g !== killT) return; const k = Math.min(1, (now - t0) / ms); frame(A, P, lerp(from, to, k)); if (k < 1) requestAnimationFrame(f); else done(); })(t0);
}
const ok = (A, B) => { try { return C && A.contentDocument.getElementById('canL') && A.contentDocument.querySelector('#hl h1') && B.contentDocument.getElementById('can'); } catch (e) { return false; } };
const can3 = (A, show) => { A.contentDocument.getElementById('canL').style.visibility = show ? '' : 'hidden'; };
// 露回来时把 transition 还给 ④（12-04 查到：以前一直留着 none，转场后 ④ 往下走一步罐子不沿路滑、直接跳过去，还卡一帧 83ms）
const can4 = (B, show) => { const c = B.contentDocument.getElementById('can'); c.style.transition = 'none'; c.style.opacity = show ? '' : 0; if (show) { void c.offsetWidth; c.style.transition = ''; } };
const back56 = (A, B) => { busy = 0; if (C) { C.cv.style.visibility = 'hidden'; C.cv.style.clipPath = 'none'; } can4(B, true); unstack(A, B); A.style.transform = ''; press(A, 0); can3(A, true); };   // ③ ④ 恢复原样
const stack = (top, under) => { top.style.opacity = under.style.opacity = '1'; top.style.zIndex = '6'; under.style.zIndex = '5'; top.style.animation = under.style.animation = 'none'; };
const unstack = (...els) => els.forEach(e => { e.style.opacity = e.style.zIndex = e.style.animation = ''; });

SEAMS['5>6'] = (A, B, done) => {   // 往下：③ → ④
  if (!ok(A, B)) { done(); return false; }   // 3D 罐子还没装好：马上让壳子直接换，不干等
  const P = pts(A, B); busy = 1; stack(A, B); can4(B, false); can3(A, false); frame(A, P, 0); onAbort(() => back56(A, B));
  run(A, P, 0, 1, T1, () => run(A, P, 1, 2, T2, () => {
    if (window.__seamHold && !window.__seamSwap) { window.__seamSwap = () => { delete window.__seamSwap; window.__seamHold = 0; fin(); }; return; }   // 检查用
    fin();
  }));
  function fin() {
    offAbort(); busy = 0; can4(B, true); C.cv.style.visibility = 'hidden';   // 落地：路上的罐子图就是同一只渲染的，直接换
    unstack(A, B); done();
    A.style.transform = ''; press(A, 0); can3(A, true);   // ③ 藏在后面了，恢复成原样，退回来时从这里倒着放
    try { B.contentWindow.focus(); } catch (e) {}
  }
  return true;
};
SEAMS['6>5'] = (B, A, done) => {   // 往回：④ → ③
  if (!ok(A, B)) { done(); return false; }   // 3D 罐子还没装好：马上让壳子直接换，不干等
  const P = pts(A, B); busy = 1; stack(A, B); can4(B, false); can3(A, false); press(A, 1); frame(A, P, 2); onAbort(() => back56(A, B));
  run(A, P, 2, 1, T2, () => run(A, P, 1, 0, T1, () => {
    offAbort(); busy = 0; can3(A, true); can4(B, true); C.cv.style.visibility = 'hidden'; press(A, 0); A.style.transform = '';
    unstack(A, B); done();
    try { A.contentWindow.focus(); } catch (e) {}
  }));
  return true;
};
// 12-04 她看整站：「PR 到下面那个是靠滑的，这个罐子是靠滑的，不是一个动画」→ 改成跟着滚轮走（跟 ⑤→⑥ 铺桌布一样）：
//   滚多少动多少、停下就停在那儿，往回滚就倒回去；样子和落点都不变（还是上面的 frame()，0 → 2 一段）
//   往下（5>6）：拉到 2 = 换到 ④；拉回 0 = 收回去留在 ③。往回（6>5）：拉回 0 = 换到 ③；推回 2 = 留在 ④
// 上面的定时版留着：壳子不支持 done(false) / fn.long 时还用它
const SCRUB56 = 1000, KICK56 = .1;   // 滚轮滚 1000 像素走完全程；触发转场的那一下算先走 0.1
function scrub56(A, B, done, mode) {   // A = ③，B = ④
  if (!ok(A, B)) { done(); return false; }
  const P = pts(A, B); busy = 1; stack(A, B); can4(B, false); can3(A, false);
  let want = mode === 'fwd' ? KICK56 : 1 - KICK56, shown = mode === 'fwd' ? 0 : 1, live = true;
  frame(A, P, shown * 2); C.cv.style.visibility = 'visible';
  function onWheel(e) { if (!live) return; e.stopImmediatePropagation();   // 走的时候 ③ ④ 自己不接这一下
    want = clamp(want + e.deltaY * (e.deltaMode === 1 ? 16 : 1) / SCRUB56); want = Math.round(want * 1000) / 1000; }
  const wins = [A.contentWindow, B.contentWindow, window];
  wins.forEach(w => w.addEventListener('wheel', onWheel, { passive: true, capture: true }));
  onAbort(() => { live = false; wins.forEach(w => w.removeEventListener('wheel', onWheel, { capture: true })); back56(A, B); });
  function finish(toFour) {
    offAbort(); live = false; wins.forEach(w => w.removeEventListener('wheel', onWheel, { capture: true }));
    busy = 0; can4(B, true); C.cv.style.visibility = 'hidden';   // 落地：路上的罐子图就是同一只渲染的，直接换
    unstack(A, B); A.style.transform = ''; press(A, 0); can3(A, true);   // ③ 恢复原样（在前在后都一样）
    done(mode === 'fwd' ? toFour : !toFour);   // 往下：到底 = 换到 ④；往回：收完 = 换到 ③
    try { (toFour ? B : A).contentWindow.focus(); } catch (e) {}
  }
  (function loop() { if (!live) return;
    shown += (want - shown) * .22; if (Math.abs(want - shown) < .001) shown = want; frame(A, P, shown * 2);
    if (shown >= 1 && want >= 1) return finish(true);
    if (shown <= 0 && want <= 0) return finish(false);
    requestAnimationFrame(loop); })();
  return true;
}
function reg56() { if ((window.SEAM_API || 1) < 2 || SEAMS['5>6'].long) return;
  SEAMS['5>6'] = (A, B, done) => scrub56(A, B, done, 'fwd'); SEAMS['5>6'].long = true;
  SEAMS['6>5'] = (B, A, done) => scrub56(A, B, done, 'back'); SEAMS['6>5'].long = true; }
reg56(); addEventListener('seamapi', reg56);

// ================= ④ 员工 → ⑤ 社媒（#6 → #7）=================
// 她 12-03：「到最后了之后，这个罐子可能到社媒，然后它可能就跑到了，比如说 YouTube 上面那个……跟它一模一样那个罐子那个地方」→ 试验页 seam4.html →「可以，接进正式页」
// ④ 最后一步（Crew Pack，那只银白 Rally 罐在后排第 2 格，下半截被前排挡住）再往下滚：
//   1 罐子从盒子里往上跳出来（0.35 秒，下半截照样被前排罐子挡着）
//   2 3D 罐子转一圈、从往前倒 55° 慢慢转回正面，飞到 ⑤ YouTube「What is Rally?」那格的罐子上；④ 同时淡掉、露出 ⑤（0.65 秒）
// ⑤ 那格的罐子图（part6-互动活动/img/rally-3d-side.webp）是同一只 3D 罐子正面渲染的（can3d-bake.html 的 bakeSide），落地不跳
// 往回滚倒着放
const U1 = 350, U2 = 650;
const IN5 = { fx: .5, fy: .5, fw: 648 / 740 };   // rally-3d-side.webp：罐子轮廓居中、宽占 648/740（照 rally-standard.webp 的排法）
function yt5(B5) {   // ⑤ YouTube 列表一直在慢慢往上滚：挑离 YouTube 那栏正中最近的那一张「What is Rally?」的罐子
  const d = B5.contentDocument, yt = d.querySelector('.ch.yt'); if (!yt) return null;
  const ims = [...d.querySelectorAll('.card .th img.can')].filter(im => /rally-3d-side|rally-standard/.test(im.getAttribute('src'))); if (!ims.length) return null;
  const r = yt.getBoundingClientRect(), mid = (r.top + r.bottom) / 2, f = im => { const q = im.getBoundingClientRect(); return Math.abs((q.top + q.bottom) / 2 - mid); };
  return ims.sort((a, b) => f(a) - f(b))[0];
}
function pts45(A4, B5) {
  const ad = A4.contentDocument, c4 = RR(A4, ad.getElementById('can')); C.k4 = k4of(A4);
  const front = [...ad.querySelectorAll('.pk')].filter(e => e.style.zIndex === '5').map(e => RR(A4, e).top);   // 前排罐子的上沿
  return { p4: { x: c4.left + c4.width * C.LAND.fx, y: c4.top + c4.height * C.LAND.fy, w: c4.width * C.LAND.fw }, up: c4.height * .95,
           clip: front.length ? Math.min(...front) + c4.height * .08 : null, im5: yt5(B5), B5 };
}
function frame45(A4, P, t) {   // 0 = 在盒子里；1 = 跳出来（还是俯视）；2 = 落在 ⑤ YouTube 那格（正面）
  const { p4 } = P;
  if (t <= 1) { const u = 1 - Math.pow(1 - t, 3); C.draw(p4.x, p4.y - P.up * u, p4.w, 0, TILT, 0, 1, P.clip); A4.style.opacity = 1; }
  else { const u = ease(t - 1), q = RR(P.B5, P.im5);   // ⑤ 的列表一直在滚，每帧重新量
    C.draw(lerp(p4.x, q.left + q.width * IN5.fx, u), lerp(p4.y - P.up, q.top + q.height * IN5.fy, u), lerp(p4.w, q.width * IN5.fw, u), u, TILT * (1 - u));
    A4.style.opacity = 1 - Math.min(1, u / .6); }   // ④ 淡掉、露出 ⑤
}
function run45(A4, P, from, to, ms, done) {
  const t0 = performance.now(), g = killT; C.cv.style.visibility = 'visible';
  (function f(now) { if (g !== killT) return; const k = Math.min(1, (now - t0) / ms); frame45(A4, P, lerp(from, to, k)); if (k < 1) requestAnimationFrame(f); else done(); })(t0);
}
const ok45 = (A4, B5) => { try { return C && A4.contentDocument.getElementById('can') && A4.contentDocument.querySelector('.pk') && yt5(B5); } catch (e) { return false; } };
const can4b = can4;   // 同一只 ④ 罐子，同一个藏 / 露法
const can5 = (im, show) => { im.style.opacity = show ? '' : 0; };
const back45 = (A4, B5, P) => { busy = 0; can5(P.im5, true); C.cv.style.visibility = 'hidden'; C.cv.style.clipPath = 'none'; unstack(A4, B5); A4.style.opacity = ''; can4b(A4, true); };   // ④ ⑤ 恢复原样
SEAMS['6>7'] = (A4, B5, done) => {   // 往下：④ → ⑤
  if (!ok45(A4, B5)) { done(); return false; }
  const P = pts45(A4, B5); busy = 1; stack(A4, B5); can4b(A4, false); can5(P.im5, false); frame45(A4, P, 0); onAbort(() => back45(A4, B5, P));
  run45(A4, P, 0, 1, U1, () => run45(A4, P, 1, 2, U2, () => {
    offAbort(); busy = 0; can5(P.im5, true); C.cv.style.visibility = 'hidden'; C.cv.style.clipPath = 'none';
    unstack(A4, B5); done();
    can4b(A4, true);   // ④ 藏在后面了，恢复成原样（opacity 由 unstack 清掉），退回来时从这里倒着放
    try { B5.contentWindow.focus(); } catch (e) {}
  }));
  return true;
};
SEAMS['7>6'] = (B5, A4, done) => {   // 往回：⑤ → ④
  if (!ok45(A4, B5)) { done(); return false; }
  const P = pts45(A4, B5); busy = 1; stack(A4, B5); A4.style.opacity = 0; can4b(A4, false); can5(P.im5, false); frame45(A4, P, 2); onAbort(() => back45(A4, B5, P));
  run45(A4, P, 2, 1, U2, () => run45(A4, P, 1, 0, U1, () => {
    offAbort(); busy = 0; can4b(A4, true); can5(P.im5, true); C.cv.style.visibility = 'hidden'; C.cv.style.clipPath = 'none';
    unstack(A4, B5); done();
    try { A4.contentWindow.focus(); } catch (e) {}
  }));
  return true;
};

// ================= ⑤ 社媒 → ⑥ 时间线（#7 → #8）：铺桌布，跟着滚轮走 =================
// 她 12-03：「像铺桌布一样盖过去，然后随着……往右边滚的时候，就一点点盖过去」「起始点是在那个胶带往右推」
// 「同时，你的这个罐子上面的罐子就已经开始往右滚了」→ 选甲「罐子就是桌布的边」→「布再往右移一点点」→「可以，接进正式页」
// 往下（7>8）：第一下桌布先拉到胶带头（露出 ⑥ 左边的胶带和罐子）→ 之后每滚一下，⑥ 的罐子往右滚、用 ⑥ 自己的 put() 印出白路，
//   路过 01/02/03 冒出来，桌布边始终比罐子右边多出约 0.8 个罐子宽 → 第一行滚完铺满 → 交给 ⑥，⑥ 停在第 3 步
// 往回（8>7，⑥ 已经自己滚回第 0 步）：罐子不动，桌布从右往左收回胶带头，再收完露出 ⑤
// 中途往反方向滚就倒回去；收到底 = done(false)，留在原来那块
// 需要：⑥ 的 window.__tl = { put, START, STEPS, R, hold, hint }；壳子的 done(false) 和 fn.long（不设 4 秒保底）
const CV_DIST = 1500;   // 滚轮滚 1500 像素铺满
let CV = null;          // 正在铺的桌布
function cvEdge() { const d = document.createElement('div'); d.className = 'bl-edge';
  d.style.cssText = 'position:fixed;top:0;left:0;width:28px;z-index:60;pointer-events:none;opacity:0;will-change:transform;background:linear-gradient(90deg,rgba(0,15,50,.28),rgba(0,15,50,0))';
  document.body.appendChild(d); return d; }
function cover(A5, B6, done, mode) {   // A5 = ⑤，B6 = ⑥；mode：'fwd' 往下，'back' 往回
  const T = B6.contentWindow.__tl; if (!T || !T.put || T.START == null) { done(); return false; }
  const o = () => FR(B6);
  const S0 = T.START, S3 = T.STEPS[3], R = T.R, edge = cvEdge();
  const canR = () => { const c = B6.contentDocument.getElementById('can').getBoundingClientRect(); return o().left + c.right + c.width * .8; };   // 布边比罐子右边多出约 0.8 个罐子宽
  let want = mode === 'fwd' ? .1 : 1 - 300 / CV_DIST, shown = mode === 'fwd' ? 0 : 1, live = true;
  B6.style.zIndex = '6'; A5.style.zIndex = '5'; B6.style.opacity = A5.style.opacity = '1'; B6.style.animation = A5.style.animation = 'none';
  if (mode === 'fwd') T.hint(false);
  function place(k) {
    const W = o().left + o().width; let x;
    if (mode === 'fwd') { const l = k <= .1 ? S0 : S0 + (S3 - S0) * Math.min(1, (k - .1) / .8); T.put(l, (l - S0) / R);
      const cr = canR(); x = k < .1 ? o().left + (cr - o().left) * (k / .1) : k < .9 ? cr : cr + (W - cr) * ((k - .9) / .1); }
    else { const cr = canR(); x = k < .1 ? o().left + (cr - o().left) * (k / .1) : cr + (W - cr) * ((k - .1) / .9); }
    B6.style.clipPath = k >= 1 ? 'none' : `inset(0 ${Math.max(0, W - x)}px 0 0)`;
    edge.style.transform = `translateX(${x}px)`; edge.style.opacity = k > 0 && k < 1 ? 1 : 0;
  }
  function onWheel(e) { if (!live) return; e.stopImmediatePropagation();   // 铺的时候 ⑤ ⑥ 自己不接这一下（不然 ⑥ 会自己往下一步跑）
    want = Math.max(0, Math.min(1, want + e.deltaY * (e.deltaMode === 1 ? 16 : 1) / CV_DIST)); want = Math.round(want * 1000) / 1000; }
  const wins = [A5.contentWindow, B6.contentWindow, window];
  wins.forEach(w => w.addEventListener('wheel', onWheel, { passive: true, capture: true }));
  onAbort(() => {
    live = false; wins.forEach(w => w.removeEventListener('wheel', onWheel, { capture: true })); edge.remove(); CV = null;
    B6.style.clipPath = ''; B6.style.zIndex = A5.style.zIndex = B6.style.opacity = A5.style.opacity = B6.style.animation = A5.style.animation = '';
    if (mode === 'fwd') { T.hold(0); T.put(S0, 0); }   // ⑥ 回到第 0 步原样（往回铺时 ⑥ 本来就在第 0 步）
  });
  function finish(toSix) {
    offAbort(); live = false; wins.forEach(w => w.removeEventListener('wheel', onWheel, { capture: true })); edge.remove();
    B6.style.clipPath = ''; B6.style.zIndex = A5.style.zIndex = B6.style.opacity = A5.style.opacity = B6.style.animation = A5.style.animation = '';
    if (toSix) { if (mode === 'fwd') T.hold(3); }   // ⑥ 接在第 3 步，罐子不动不跳
    else { if (mode === 'fwd') { T.hold(0); T.put(S0, 0); } }   // 收回去：⑥ 回到第 0 步原样
    CV = null;
    const stayOn6 = toSix; done(mode === 'fwd' ? stayOn6 : !stayOn6);   // 往下：铺满 = 换到 ⑥；往回：收完 = 换到 ⑤
    try { (toSix ? B6 : A5).contentWindow.focus(); } catch (e) {}
  }
  (function loop() { if (!live) return;
    shown += (want - shown) * .22; if (Math.abs(want - shown) < .001) shown = want; place(shown);
    if (shown >= 1 && want >= 1) return finish(true);
    if (shown <= 0 && want <= 0) return finish(false);
    requestAnimationFrame(loop); })();
  CV = { place };
  return true;
}
// 壳子支持 done(false) 和 fn.long 以后（壳子设 window.SEAM_API >= 2）才登记；不然铺到一半会被 4 秒保底强行收尾
function reg78() { if ((window.SEAM_API || 1) < 2 || SEAMS['7>8']) return;
  SEAMS['7>8'] = (A5, B6, done) => cover(A5, B6, done, 'fwd'); SEAMS['7>8'].long = true;
  SEAMS['8>7'] = (B6, A5, done) => cover(A5, B6, done, 'back'); SEAMS['8>7'].long = true; }
reg78(); addEventListener('seamapi', reg78);   // 壳子后设的话，发一个 seamapi 事件也能登记

// ================= ⑥ 时间线 → ⑦ KPI（#8 → #9）：罐子从右往左滚过 ⑦ 那排罐子，路上留下虚影 =================
// 她 12-03：「你的罐子不是跑右边跑走了吗？……下面不是还有罐子的虚影吗？……这个罐子它就从右往左滚……滚出来这几个虚影」
// 「或者说罐子从右往左啪一下……咻一下从右过到左」→「你没有照着它的那个罐子来，你好像是斜着滚的……按照下面那个罐子来滚」→「可以，接进正式页」
// ⑥ 最后一步再往下滚：罐子竖直、跟 ⑦ 那排罐子一样大一样高，用 ⑥ 一路滚的那套图（img/can36/，每 10° 一张）按滚过的距离边转边从右往左滚；
//   滚过 ⑦ 每个罐子的位置就啪地留下一个虚影；罐子身后露出 ⑦（我加的：像把 ⑥ 的桌布一起抽走，⑥ 掀起的那角下面本来就是银白桌面）。0.6 秒，往回倒着放
// 试验页 seam6.html
const R67 = 600, FR36 = [];
let fr36 = false, cv67 = null, ctx67 = null;
function load36() { if (fr36) return; fr36 = true;
  for (let i = 0; i < 36; i++) { const im = new Image(); im.src = U(`../part7-风险结尾/img/can36/${String(i).padStart(2, '0')}.webp`);
    im.decode().then(() => createImageBitmap(im)).then(b => FR36[i] = b).catch(() => {}); } }
(window.requestIdleCallback || setTimeout)(load36, { timeout: 5000 });
function pts67(B7) {   // ⑦ 那排罐子（虚影图）的位置：罐子轮廓 = 虚影图里 324×624 那一块（rally-*.webp 是 370×670、四周留边）；can36 是 114×226 贴边裁的
  const gs = [...B7.contentDocument.querySelectorAll('.can .ghost')], r = RR(B7, gs[0]), k = r.width / 370, o = FR(B7);
  const w = 324 * k, h = w * 226 / 114, y = r.top + 338 * k;
  if (!cv67) { cv67 = document.createElement('canvas'); cv67.style.cssText = 'position:fixed;left:0;top:0;z-index:50;pointer-events:none;visibility:hidden;will-change:transform;filter:drop-shadow(0 12px 10px rgba(0,10,40,.25))'; document.body.appendChild(cv67); ctx67 = cv67.getContext('2d'); }
  const dpr = DPR(); cv67.width = Math.ceil(w * dpr); cv67.height = Math.ceil(h * dpr); cv67.style.width = w + 'px'; cv67.style.height = h + 'px';
  return { o, w, h, y, gs, cs: [...B7.contentDocument.querySelectorAll('.can')].map(c => RR(B7, c)), x0: o.right + w, x1: o.left - w };
}
function ghosts67(P, x, instant) {   // 罐子滚过哪个位置（罐子在它左边 = 已经滚过），那个虚影就啪地出来
  P.gs.forEach((g, i) => { const c = P.cs[i], on = x < c.left + c.width / 2;
    if (g.dataset.on === String(on)) return; g.dataset.on = on;
    g.style.transition = instant ? 'none' : 'opacity .12s, transform .25s cubic-bezier(.3,1.6,.5,1)';
    g.style.opacity = on ? '' : 0; g.style.transform = on ? '' : 'scale(.7)'; });
}
function place67(B7, P, t) {   // t：0 = 罐子在右边外面；1 = 滚出左边
  const x = P.x0 + (P.x1 - P.x0) * t, ang = (P.x0 - x) / (P.w / 2), i = ((Math.round(ang / (Math.PI / 18)) % 36) + 36) % 36, bm = FR36[i] || FR36[0];
  ctx67.clearRect(0, 0, cv67.width, cv67.height); if (bm) ctx67.drawImage(bm, 0, 0, cv67.width, cv67.height);
  cv67.style.transform = `translate(${x - P.w / 2}px,${P.y - P.h / 2}px)`;
  B7.style.clipPath = `inset(0 0 0 ${Math.max(0, x - P.o.left)}px)`;   // 罐子身后露出 ⑦
  ghosts67(P, x);
}
function run67(B7, P, from, to, fin) {
  const t0 = performance.now(), g = killT; cv67.style.visibility = 'visible';
  (function f(now) { if (g !== killT) return; const k = Math.min(1, (now - t0) / R67); place67(B7, P, from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(f); else { cv67.style.visibility = 'hidden'; fin(); } })(t0);
}
const ok67 = (A6, B7) => { try { return FR36.length && B7.contentDocument.querySelector('.can .ghost') && A6.contentDocument; } catch (e) { return false; } };
const back67 = (A6, B7, P) => { cv67.style.visibility = 'hidden'; clean67(B7, P); unstack(A6, B7); };   // ⑥ ⑦ 恢复原样
const clean67 = (B7, P) => { B7.style.clipPath = ''; P.gs.forEach(g => { g.style.opacity = g.style.transform = g.style.transition = ''; g.dataset.on = ''; }); };
SEAMS['8>9'] = (A6, B7, done) => {   // 往下：⑥ → ⑦
  if (!ok67(A6, B7)) { done(); return false; }
  load36(); const P = pts67(B7); stack(B7, A6); P.gs.forEach(g => { g.dataset.on = ''; }); ghosts67(P, P.x0, true); place67(B7, P, 0); onAbort(() => back67(A6, B7, P));
  run67(B7, P, 0, 1, () => { offAbort(); clean67(B7, P); unstack(A6, B7); done(); try { B7.contentWindow.focus(); } catch (e) {} });
  return true;
};
SEAMS['9>8'] = (B7, A6, done) => {   // 往回：⑦ → ⑥（倒着放：罐子从左往右滚回去，虚影一个个收掉，⑥ 露回来）
  if (!ok67(A6, B7)) { done(); return false; }
  load36(); const P = pts67(B7); stack(B7, A6); place67(B7, P, 1); onAbort(() => back67(A6, B7, P));
  run67(B7, P, 1, 0, () => { offAbort(); clean67(B7, P); unstack(A6, B7); done(); try { A6.contentWindow.focus(); } catch (e) {} });
  return true;
};

// ================= ⑦ KPI → 结尾（#9 → #10）：四罐倒满，结尾整页跟着波浪水面从底下涨上来 =================
// 她 12-04 挑分镜 C：「C 的那个长上来……就是按照那个本来图片这样长下来」→「是整个页面一起长」→「对的对的」
// ⑦ 最后一步再往下滚：四罐水面一起涨到罐顶（0.3 秒）；第 0.15 秒起结尾整页跟着一道波浪水面从屏幕底下涨满（0.6 秒）
//   水面 = 结尾页的上边沿，水涨到哪、结尾页（手机框、蓝卡、照片、字、按钮）就露到哪。往回滚倒着放：水面退下去、四罐水面回到原来的高度
// 试验页 seam7.html
const T_FILL9 = 300, RISE9 = 150, T_RISE9 = 600, TOT9 = RISE9 + T_RISE9;
const cans9 = A7 => [...A7.contentDocument.querySelectorAll('.can .full')];
function fill9(fs, saved, full, ms) {   // ⑦ 四罐水面：full = 涨到罐顶（--t 0%），不然回到原来的高度
  fs.forEach((f, i) => { f.style.transition = ms ? `--t ${ms}ms cubic-bezier(.4,0,.6,1),opacity .25s` : 'none'; f.style.opacity = 1; f.style.setProperty('--t', full ? '0%' : saved[i]); });
}
function unfill9(fs, saved) { fs.forEach((f, i) => { f.style.transition = 'none'; f.style.setProperty('--t', saved[i]); f.style.opacity = ''; requestAnimationFrame(() => { f.style.transition = ''; }); }); }
function wave9(B, lvl, now) {   // 结尾页只露出波浪水面以下那一截（按这块 iframe 自己的宽高）：lvl 0 = 浪尖也在底下，1 = 浪谷也盖过顶
  const W = B.clientWidth, H = B.clientHeight, amp = 16 * (1 - lvl * .6), y0 = H + amp * 1.6 - (H + amp * 3.2 + 10) * lvl, ph = now / 140, pts = [];
  for (let x = 0; x <= W + 24; x += 24) pts.push(`${x}px ${(y0 + amp * Math.sin(x / 110 + ph) + amp * .5 * Math.sin(x / 47 - ph * 1.3)).toFixed(1)}px`);
  B.style.clipPath = `polygon(${pts.join(",")},${W + 24}px ${H}px,0 ${H}px)`;
}
function play9(ms, fn, fin) { const t0 = performance.now(), g = killT; (function f(now) { if (g !== killT) return; const k = clamp((now - t0) / ms); fn(k, now); if (k < 1) requestAnimationFrame(f); else fin(); })(t0); }
const ok9 = (A7, B10) => { try { return A7.contentDocument.querySelector('.can .full') && B10.contentDocument.body; } catch (e) { return false; } };
SEAMS['9>10'] = (A7, B10, done) => {   // 往下：⑦ → 结尾
  if (!ok9(A7, B10)) { done(); return false; }
  const fs = cans9(A7), saved = fs.map(f => f.style.getPropertyValue('--t'));
  stack(B10, A7); wave9(B10, 0, performance.now()); fill9(fs, saved, true, T_FILL9); onAbort(() => { B10.style.clipPath = ''; unstack(A7, B10); unfill9(fs, saved); });
  play9(TOT9, (k, now) => wave9(B10, ease(clamp((k * TOT9 - RISE9) / T_RISE9)), now), () => {
    offAbort(); B10.style.clipPath = ''; unstack(A7, B10); unfill9(fs, saved);   // ⑦ 已经被盖住：罐子悄悄放回原来的高度，往回滚时再倒满
    done(); try { B10.contentWindow.focus(); } catch (e) {} });
  return true;
};
SEAMS['10>9'] = (B10, A7, done) => {   // 往回：结尾 → ⑦（水面退下去，退到罐子那里四罐水面落回原来的高度）
  if (!ok9(A7, B10)) { done(); return false; }
  const fs = cans9(A7), saved = fs.map(f => f.style.getPropertyValue('--t'));
  stack(B10, A7); fill9(fs, saved, true, 0); wave9(B10, 1, performance.now()); let drained = 0; onAbort(() => { B10.style.clipPath = ''; unstack(A7, B10); unfill9(fs, saved); });
  play9(TOT9, (k, now) => {
    wave9(B10, ease(clamp(1 - k * TOT9 / T_RISE9)), now);
    if (!drained && k * TOT9 >= T_RISE9 - 120) { drained = 1; fill9(fs, saved, false, T_FILL9); }
  }, () => {
    offAbort(); B10.style.clipPath = ''; unstack(A7, B10); setTimeout(() => fs.forEach(f => { f.style.transition = ''; f.style.opacity = ''; }), T_FILL9 + 50);
    done(); try { A7.contentWindow.focus(); } catch (e) {} });
  return true;
};
// 预先把结尾整页画一遍：整站给下一块垫底用的 .warm 透明度是 0.001，低于浏览器会去画的门槛，又被 ⑦ 整个盖住，等于没画；
// 结尾那张转着角度、带大影子的照片第一次露出来要现画（1920 宽量到 50～67ms，正卡在水涨到一半）。
// → 结尾垫好以后，趁浏览器空闲，让它在 ⑦ 上面以 1% 透明度露 0.4 秒（肉眼看不出），浏览器就先画好了，转场时不再现画
const peeked9 = new WeakSet();
function peek9(f) {
  let d; try { d = f.contentDocument; } catch (e) { return; }
  if (!d || peeked9.has(d) || !f.classList.contains('warm')) return; peeked9.add(d);
  (window.requestIdleCallback || setTimeout)(() => {
    if (!f.classList.contains('warm') || f.style.zIndex) return;   // 已经在放转场了就不动
    f.style.opacity = '.01'; f.style.zIndex = '4';
    setTimeout(() => { if (f.style.zIndex === '4') f.style.opacity = f.style.zIndex = ''; }, 400);
  }, { timeout: 1500 });
}
const is10 = f => f.tagName === 'IFRAME' && /%E7%BB%93%E5%B0%BE|结尾/.test(f.src);
new MutationObserver(ms => ms.forEach(m => { if (is10(m.target)) peek9(m.target); })).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
document.querySelectorAll('v-frame').forEach(f => { if (is10(f)) peek9(f); });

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
function fade12(d) { d.documentElement.classList.add('blF'); clearTimeout(fadeT12); fadeT12 = setTimeout(() => { d.documentElement.classList.remove('blF'); busy12 = 0; fix12(); }, 260); }
function under12(on, k = 0) {   // 飞罐那段：② 垫在下面 / 收掉
  const [A, B] = frames12(); if (!A || !B) return;
  const d = doc12(B);
  if (on && d && A.classList.contains('on') && !B.classList.contains('on')) {
    css12(d); d.documentElement.style.setProperty('--bl12', kText(k)); if (!B.classList.contains('bl2u')) { d.documentElement.classList.add('blU'); B.classList.add('bl2u'); A.classList.add('bl1t'); }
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
  busy12 = 1; css12(d); d.documentElement.style.setProperty('--bl12', kText(k)); fade12(d); d.documentElement.classList.add('blU');   // ② 的字 0.2 秒淡掉，② 的罐子立刻藏起来，① 的罐子在同一位置露出来
  B.classList.add('bl2u'); A.classList.add('bl1t');   // 换完 ② 留在下面当背景
  done(); try { A.contentWindow.focus(); } catch (e) {}
  return true;
};
