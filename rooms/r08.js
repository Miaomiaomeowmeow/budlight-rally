// 自动生成，别手改：源文件是 part3-员工/index.html，改完源文件重新跑搬家程序
ROOMS["part3-员工/index.html"]={base:"part3-员工/",ha:{"lang":"en"},ba:{},css:"/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n\n\n/* ④ Employee Engagement 正式页 · 俯视生产线（12-03 她挑，草图/sketch-top4.html 的内容和排版）\n   12-03 晚她：「不是真实的滚」「没看到动效」「Rally 叠的地方不对」→ 改成一整条从上到下的传送带：\n   四站上下接在一张 1280×2880 的长图上，滚轮一下镜头往下走一站（0.6 秒），罐子顺着传送带走过去，走的时候带子在转；\n   最后罐子滑进 Crew Pack 后排空格，被前排罐子和盒子正面挡住下半截。\n   第一步还往上滚 → window.top.postMessage({bl:'prev'})；最后一步再往下 → {bl:'next'}。?step=1~4 直接停那一步。 */\n/* 12-02 她定：数字用 Anton（EasyCond 的数字一高一低），字母不变 */\nv-html[r]{--cyan:#00B5E2;--glow:#7fe4ff;--ease:cubic-bezier(.45,0,.2,1)}\nv-html,v-body{margin:0;height:100%;overflow:hidden}\nv-body{color:#fff;font:500 16px Inter_39665,system-ui,sans-serif;-webkit-font-smoothing:antialiased;\n background:radial-gradient(calc(70 * var(--vw)) calc(60 * var(--vh)) at 50% 0%,rgba(80,150,255,.35),rgba(0,0,0,0) 70%),linear-gradient(#0a47b8,#00318a)}\n#stage{position:absolute;left:50%;top:50%;width:1280px;height:720px;transform-origin:0 0}\n/* 12-03 她：背景要跟 Bud Light / 工厂 / 罐子组装 / 包装有关，压暗、压扁 → 三种背景 A 车间地面 / B 罐子图纸 / C 一整托罐子，?pick 出切换面板 */\nv-body.bg-a,v-body.bg-b,v-body.bg-c{background:linear-gradient(#06296f,#021a4c)}\n#bgpat{position:absolute;left:-2400px;top:-1200px;width:6080px;height:5280px;z-index:0;pointer-events:none;opacity:0;transition:opacity .3s}\nv-body.bg-a #bgpat,v-body.bg-b #bgpat,v-body.bg-c #bgpat{opacity:1}\nv-body.bg-a #world,v-body.bg-b #world,v-body.bg-c #world{background:none}\n/* A 车间地面：每站空地上喷一行跟这站内容对得上的大字（12-03 她：「后面的字跟我们说的东西是相关的」） */\n.stencil{position:absolute;z-index:1;font-family:Cond_9f39d;text-transform:uppercase;line-height:.9;letter-spacing:6px;color:rgba(255,255,255,.07);white-space:nowrap;display:none}\nv-body.bg-a .stencil{display:block}\n/* 地面流向箭头：12-03 她「箭头和字不要重叠」→ 不再满地铺，每站只在传送带旁边空地画一组 */\n.flow{position:absolute;z-index:1;width:60px;height:70px;display:none;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='70'%3E%3Cpath d='M10 10l20 20 20-20M10 40l20 20 20-20' fill='none' stroke='rgba(255,255,255,.08)' stroke-width='8' stroke-linecap='square'/%3E%3C/svg%3E\") no-repeat}\nv-body.bg-a .flow{display:block}\n#pick{position:fixed;right:20px;bottom:20px;display:flex;gap:6px;z-index:99;font:600 13px Inter_39665}\n#pick button{border:1.5px solid #fff;background:rgba(0,20,60,.6);color:#fff;border-radius:99px;padding:7px 14px;cursor:pointer;font:inherit}\n#pick button.on{background:#fff;color:#003DA5}\n/* 长图：四站上下接着，镜头往下走 = 长图往上挪 */\n#world{position:absolute;left:0;top:0;width:1280px;height:2880px;transition:transform .6s var(--ease);\n background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 120px),repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 120px);\n background-position:0 0;box-shadow:0 0 0 2000px transparent}\n.cond{font-family:Cond_9f39d;text-transform:uppercase;line-height:.9;letter-spacing:.5px;font-weight:400}\n.lab{font:600 19px Inter_39665;letter-spacing:2.5px;text-transform:uppercase;color:var(--cyan)}\n.tx{font:500 23px/1.4 Inter_39665;color:#fff}\n.hi{color:var(--glow)}\n.abs{position:absolute}\n#hud-l,#hud-r{position:absolute;top:44px;z-index:30;font:600 18px Inter_39665;letter-spacing:2.5px;text-transform:uppercase}\n#hud-l{left:70px;color:var(--cyan)}\n#hud-r{right:56px;color:rgba(255,255,255,.7)}\n\n/* 每一站：镜头到了这一站，字按顺序一句句出来；离开时收起 */\n.sc{position:absolute;left:0;width:1280px;height:720px}\n.sc .r{opacity:0;transform:translateY(22px);transition:opacity .3s var(--ease),transform .4s var(--ease)}\n.sc.on .r{opacity:1;transform:none;transition-delay:calc(var(--d,0) * 90ms + 380ms)}\n\n/* 传送带：一整条；罐子走的时候 .run 让链板动起来 */\n#belts{position:absolute;left:0;top:-400px;overflow:visible;z-index:2}\n#belts .slat{animation:roll .5s linear infinite;animation-play-state:paused}\n#world.run #belts .slat{animation-play-state:running}\n@keyframes roll{to{stroke-dashoffset:-30}}\n\n/* 罐子：顺着传送带那条路走（offset-path），不转身 */\n#can{position:absolute;left:0;top:0;width:100px;z-index:4;offset-rotate:0deg;offset-anchor:50% 50%;\n transition:offset-distance .6s var(--ease),width .6s var(--ease)}\n#can img{display:block;width:100%;filter:drop-shadow(0 16px 12px rgba(0,10,40,.45))}\n#can.drop{animation:drop .5s cubic-bezier(.3,0,.4,1.25) both}\n@keyframes drop{from{translate:0 -520px}}\n\n/* 第 2 站：扫描线扫过罐子 */\n.scan{position:absolute;left:450px;width:160px;height:4px;top:330px;background:var(--glow);box-shadow:0 0 22px 6px rgba(0,181,226,.75);z-index:6;opacity:0}\n.beam{position:absolute;left:450px;top:334px;width:160px;height:150px;background:linear-gradient(rgba(0,181,226,.35),rgba(0,181,226,0));z-index:6;opacity:0;transition:opacity .3s .7s}\n.sc.on .scan{animation:sweep .5s var(--ease) .55s both}\n.sc.on .beam{opacity:1}\n@keyframes sweep{from{top:190px;opacity:0}20%{opacity:1}to{top:330px;opacity:1}}\n/* 第 3 站：上市线从左往右画出来 */\n.launch{position:absolute;left:-2000px;top:470px;width:5280px;height:2px;background:var(--cyan);box-shadow:0 0 14px rgba(0,181,226,.9);z-index:5;transform-origin:0 0;transform:scaleX(0);transition:transform .6s var(--ease)}\n.sc.on .launch{transform:scaleX(1);transition-delay:.45s}\n/* 第 4 站：Crew Pack 盒子（② 定的白色贴纸箱） */\n.box-in{position:absolute;left:640px;top:230px;width:570px;height:150px;border-radius:6px 6px 0 0;background:linear-gradient(#b9c6da,#e3e9f2);box-shadow:inset 0 0 0 8px #f3f6fa,inset 0 18px 26px rgba(0,20,60,.35);z-index:3}\n.box-face{position:absolute;left:640px;top:360px;width:570px;z-index:8;box-shadow:0 26px 50px rgba(0,10,40,.45)}\n.pk{position:absolute}\n.pk img{display:block;width:100%;filter:drop-shadow(0 10px 8px rgba(0,10,40,.35))}\n.sc .pk{opacity:0;transform:translateY(-40px);transition:opacity .25s,transform .35s cubic-bezier(.3,0,.4,1.3)}\n.sc.on .pk{opacity:1;transform:none;transition-delay:calc(var(--d) * 50ms + 300ms)}\n\n",html:"\n<div id=\"stage\">\n <div id=\"world\">\n  <div id=\"bgpat\"></div>\n  <svg id=\"belts\" width=\"1280\" height=\"3700\"></svg>\n\n  \n  <section class=\"sc\" style=\"top:0\" data-hud=\"Part 3 · 04\">\n    <div class=\"stencil\" style=\"left:64px;top:550px;font-size:120px\">Rally</div>\n    <div class=\"flow\" style=\"left:1010px;top:360px\"></div>\n    <div class=\"abs cond r\" style=\"left:64px;top:190px;font-size:150px;--d:0\">Employee<br><span style=\"color:var(--cyan)\">Engagement</span></div>\n  </section>\n\n  \n  <section class=\"sc\" style=\"top:720px\" data-hud=\"Station 01\">\n    <div class=\"scan\"></div><div class=\"beam\"></div>\n    <div class=\"stencil\" style=\"left:64px;top:560px;font-size:110px\">Insights</div>\n    <div class=\"flow\" style=\"left:620px;top:580px\"></div>\n    <div class=\"abs\" style=\"left:70px;top:170px;width:360px;z-index:7\">\n      <div class=\"lab r\" style=\"--d:1\">01 · Who they are</div>\n      <div class=\"cond r\" style=\"font-size:132px;margin-top:18px;--d:2\">19,000+</div>\n      <div class=\"tx r\" style=\"margin-top:18px;--d:3\">U.S. employees · 100+ facilities</div>\n      <div class=\"tx hi r\" style=\"margin-top:6px;--d:3\">Frontline · Field sales · HQ</div>\n    </div>\n    <div class=\"abs\" style=\"left:720px;top:170px;width:480px;z-index:7\">\n      <div class=\"lab r\" style=\"--d:4\">02 · Who they trust</div>\n      <div class=\"cond r\" style=\"font-size:64px;margin-top:16px;--d:5\">Supervisor first.<br>Union hears first.</div>\n    </div>\n    <div class=\"abs\" style=\"left:720px;top:420px;width:480px;z-index:7\">\n      <div class=\"lab r\" style=\"--d:6\">03 · What it means</div>\n      <div class=\"cond r\" style=\"font-size:64px;margin-top:16px;--d:7\">One message,<br>three ways.</div>\n    </div>\n  </section>\n\n  \n  <section class=\"sc\" style=\"top:1440px\" data-hud=\"Station 02\">\n    <div class=\"launch\"></div>\n    <div class=\"abs lab r\" style=\"left:14px;top:456px;z-index:8;--d:2;background:var(--cyan);color:#00318a;padding:3px 12px;border-radius:99px;font-size:17px\">Launch · 9.15</div>\n    <div id=\"cols\"></div>\n  </section>\n\n  \n  <section class=\"sc\" style=\"top:2160px\" data-hud=\"Station 03\">\n    <div class=\"stencil\" style=\"left:870px;top:110px;font-size:72px\">Crew Pack</div>\n    <div class=\"box-in\"></div>\n    <div id=\"pack\"></div>\n    <img class=\"box-face\" src=\"__R__/part3-员工/img/crew-pack-face.webp\" alt=\"Bud Light Rally Crew Pack\">\n    <div class=\"abs\" style=\"left:70px;top:170px;width:520px;z-index:9\">\n      <div class=\"cond r\" style=\"font-size:84px;--d:1\">Employees are<br><span style=\"color:var(--cyan)\">the first crew</span></div>\n      <div id=\"tac\"></div>\n    </div>\n  </section>\n\n  <div id=\"can\"><img src=\"__R__/part3-员工/img/can-top/og.webp\" alt=\"Bud Light Rally can\"></div>\n </div>\n <div id=\"hud-l\"></div><div id=\"hud-r\"></div>\n</div>\n\n\n",
run(__w,__d,__u,__imp,__mod,__meta){
;Object.defineProperties(__w,{"$":{configurable:true,enumerable:true,get(){return $},set(__v){}},"S":{configurable:true,enumerable:true,get(){return S},set(__v){}},"LAST":{configurable:true,enumerable:true,get(){return LAST},set(__v){}},"X":{configurable:true,enumerable:true,get(){return X},set(__v){}},"CAN_PATH":{configurable:true,enumerable:true,get(){return CAN_PATH},set(__v){}},"STOPS":{configurable:true,enumerable:true,get(){return STOPS},set(__v){}},"MAIN":{configurable:true,enumerable:true,get(){return MAIN},set(__v){}},"L1":{configurable:true,enumerable:true,get(){return L1},set(__v){}},"R1":{configurable:true,enumerable:true,get(){return R1},set(__v){}},"XS":{configurable:true,enumerable:true,get(){return XS},set(__v){}},"COM":{configurable:true,enumerable:true,get(){return COM},set(__v){}},"PK":{configurable:true,enumerable:true,get(){return PK},set(__v){}},"slots":{configurable:true,enumerable:true,get(){return slots},set(__v){}},"TAC":{configurable:true,enumerable:true,get(){return TAC},set(__v){}},"can":{configurable:true,enumerable:true,get(){return can},set(__v){}},"world":{configurable:true,enumerable:true,get(){return world},set(__v){}},"probe":{configurable:true,enumerable:true,get(){return probe},set(__v){}},"TOTAL":{configurable:true,enumerable:true,get(){return TOTAL},set(__v){}},"__p0":{configurable:true,enumerable:true,get(){return __p0},set(__v){}},"COARSE":{configurable:true,enumerable:true,get(){return COARSE},set(__v){}},"DIST":{configurable:true,enumerable:true,get(){return DIST},set(__v){}},"fit":{configurable:true,enumerable:true,get(){return fit},set(__v){fit=__v}},"s":{configurable:true,enumerable:true,get(){return s},set(__v){s=__v}},"runT":{configurable:true,enumerable:true,get(){return runT},set(__v){runT=__v}},"go":{configurable:true,enumerable:true,get(){return go},set(__v){go=__v}},"step":{configurable:true,enumerable:true,get(){return step},set(__v){step=__v}},"lock":{configurable:true,enumerable:true,get(){return lock},set(__v){lock=__v}},"q":{configurable:true,enumerable:true,get(){return q},set(__v){}},"svgUrl":{configurable:true,enumerable:true,get(){return svgUrl},set(__v){}},"L":{configurable:true,enumerable:true,get(){return L},set(__v){}},"LF":{configurable:true,enumerable:true,get(){return LF},set(__v){}},"BG":{configurable:true,enumerable:true,get(){return BG},set(__v){}},"setBg":{configurable:true,enumerable:true,get(){return setBg},set(__v){setBg=__v}},"Q":{configurable:true,enumerable:true,get(){return Q},set(__v){}}});

const $ = s => __d.querySelector(s), S = [...__d.querySelectorAll('.sc')], LAST = S.length - 1;
const X = 530;                                         // 主线所在的横坐标（第 2、3 站）
/* 罐子走的路：第 1 站在 x900 → 拐到 x530 往下穿过第 2、3 站 → 拐进第 4 站盒子后排第 2 格 */
const CAN_PATH = `M900 -260 V520 Q900 600 820 600 H${X + 80} Q${X} 600 ${X} 680 V2160 Q${X} 2240 ${X + 80} 2240 H702 Q782 2240 782 2320 V2450`;
const STOPS = [[900, 330, 100], [X, 1070, 100], [X, 1885, 100], [782, 2450, 84]];   // 每站罐子停的位置和大小
/* 传送带：主线 + 第 3 站一分三再并回来；先画两边，主线最后画盖在分岔口上 */
const MAIN = CAN_PATH.replace(/V2450$/, 'V2390');
const L1 = `M${X} 1500 Q${X} 1580 ${X - 80} 1580 H200 Q120 1580 120 1660 V2060 Q120 2140 200 2140 H${X - 20}`;   // 从侧面并进主线
const R1 = `M${X} 1500 Q${X} 1580 ${X + 80} 1580 H860 Q940 1580 940 1660 V2060 Q940 2140 860 2140 H${X + 20}`;
(function belts(paths, w = 110) {
  // 12-03 她：分三条并回来的地方「另外两条路好像是被压着的」→ 影子、导轨、带面按层一起画（所有路的导轨先画、带面再盖上），
  // 接口处导轨自然断开、带面连成一片；链板缝最后画，主线在最上面
  const lay = (st, sw, ex = '') => paths.map(p => `<path d="${p}" stroke="${st}" stroke-width="${sw}" ${ex}/>`).join('');
  $('#belts').innerHTML = `<g transform="translate(0,400)" fill="none" stroke-linejoin="round">
    ${lay('rgba(0,10,40,.35)', w + 30, 'transform="translate(0,10)"')}${lay('#c9d6ea', w + 18)}${lay('#1a2f63', w)}
    ${lay('#2c4a8c', w - 14, 'class="slat" stroke-dasharray="26 4"').replace(/<path[^>]*>(?![\s\S]*<path)/, '')}
    <path d="${paths.at(-1)}" stroke="#1a2f63" stroke-width="${w}"/><path d="${paths.at(-1)}" stroke="#2c4a8c" stroke-width="${w - 14}" class="slat" stroke-dasharray="26 4"/></g>`;   // 两边的链板先画，主线带面再盖一层，接口处链板缝不交叉
})([L1, R1, MAIN]);

/* 第 3 站：三类人，关键词（完整句子她讲） */
const XS = [120, X, 940];
const COM = [['Frontline teams', 'Shift huddles', 'Printed guides · EN / ES', 'Weekly huddles'],
  ['Field sales', 'Mobile sell sheet', 'Pricing · availability', 'Retailer feedback'],
  ['Headquarters', 'Teams briefing', 'Shared FAQ', 'First-month results']];
$('#cols').innerHTML = COM.map((c, i) => { const x = XS[i] + 74;
  return `<div class="abs" style="left:${x}px;top:230px;width:262px;z-index:7">
    <div class="lab r" style="--d:${i}">0${i + 1}</div><div class="cond r" style="font-size:40px;margin-top:8px;--d:${i}">${c[0]}</div>
    <div class="lab r" style="margin-top:46px;--d:${i + 1}">Before launch</div><div class="cond hi r" style="font-size:34px;margin-top:10px;--d:${i + 1}">${c[1]}</div><div class="tx r" style="margin-top:8px;--d:${i + 1}">${c[2]}</div></div>
   <div class="abs" style="left:${x}px;top:518px;width:262px;z-index:7"><div class="lab r" style="--d:${i + 4}">After launch</div><div class="cond hi r" style="font-size:34px;margin-top:10px;--d:${i + 4}">${c[3]}</div></div>`; }).join('');

/* 第 4 站：11 罐先一罐罐落进盒子，留后排第 2 格给那一罐；后排 z=3、前排 z=5，罐子 z=4 → 盖住后排邻居、被前排挡住 */
const PK = ['nonchalant', 'overthinker', 'introvert', 'nerd', 'goat', 'unc', 'gamer', 'icon', 'pookie', 'foodie', 'jokester'];
const slots = [...Array(12).keys()].filter(k => k !== 1);
$('#pack').innerHTML = PK.map((n, i) => { const k = slots[i], r = Math.floor(k / 6), c = k % 6, w = 84, h = w * 1.585;
  return `<div class="pk" style="left:${687 + c * 95 - w / 2}px;top:${270 + r * 58 - h / 2}px;width:${w}px;z-index:${r ? 5 : 3};--d:${k}"><img src="img/can-top/${n}.webp" alt=""></div>`; }).join('');
const TAC = [['Open a Crew Pack', 'Launch-day huddles · meet the 12 designs'], ['Pick your can', 'Add it to the Crew Wall'], ['Bring one question', 'Top shopper questions go into the FAQ']];
$('#tac').innerHTML = TAC.map((t, i) => `<div class="r" style="display:flex;gap:18px;margin-top:${i ? 30 : 44}px;--d:${i + 2}"><div class="lab" style="width:34px;flex:none;padding-top:6px">0${i + 1}</div><div><div class="cond" style="font-size:40px">${t[0]}</div><div class="tx" style="margin-top:6px">${t[1]}</div></div></div>`).join('');

/* 罐子：在路上量出每一站的距离 */
const can = $('#can'), world = $('#world');
can.style.offsetPath = `path('${CAN_PATH}')`;
const probe = __d.createElementNS('http://www.w3.org/2000/svg', 'path'); probe.setAttribute('d', CAN_PATH);
const TOTAL = probe.getTotalLength();
// 12-03 总对话量到打开卡 0.24 秒：原来每 2px 量一次（几千次 getPointAtLength）。
// 改成整条路每 24px 只量一遍（四站共用），再在最近的那一段里每 1px 细量 → 结果一样，量的次数少一个数量级
const __p0 = performance.now();
const COARSE = []; for (let l = 0; l <= TOTAL; l += 24) { const p = probe.getPointAtLength(l); COARSE.push([l, p.x, p.y]); }
const DIST = STOPS.map(([x, y]) => {
  let c = 0, bd = 1e9; COARSE.forEach(([l, px, py]) => { const d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; c = l; } });
  let best = c; bd = 1e9; for (let l = Math.max(0, c - 24); l <= Math.min(TOTAL, c + 24); l++) { const p = probe.getPointAtLength(l), d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = l; } }
  return best;
});
__w.__probeMs = Math.round(performance.now() - __p0);
/* 画面等比放大放正中 */
function fit() { const k = Math.min(__w.innerWidth / 1280, __w.innerHeight / 720); $('#stage').style.transform = `scale(${k}) translate(-640px,-360px)`; }
__w.addEventListener('resize', fit); fit();

let s = -1, runT;
function go(n, instant) {
  n = Math.max(0, Math.min(LAST, n)); if (n === s) return;
  if (instant) { world.style.transition = can.style.transition = 'none'; }
  world.style.transform = `translateY(${-n * 720}px)`;
  can.style.offsetDistance = DIST[n] + 'px'; can.style.width = STOPS[n][2] + 'px';
  S.forEach((el, i) => el.classList.toggle('on', i === n));
  $('#hud-l').textContent = S[n].dataset.hud; $('#hud-r').textContent = `04 · Step ${n + 1} / 4`;
  if (instant) { void world.offsetWidth; world.style.transition = can.style.transition = '';
    if (n === 0) { can.classList.remove('drop'); void can.offsetWidth; can.classList.add('drop'); } }
  else { world.classList.add('run'); __w.clearTimeout(runT); runT = __w.setTimeout(() => world.classList.remove('run'), 620); }
  s = n;
}
function step(d) {
  if (d < 0 && s <= 0) { __w.top.postMessage({ bl: 'prev' }, '*'); return; }
  if (d > 0 && s >= LAST) { __w.top.postMessage({ bl: 'next' }, '*'); return; }
  go(s + d);
}
let lock = 0;
__w.addEventListener('wheel', e => {
  const G = __w.top.blSwipe; if (G ? !G(e) : (lock || Math.abs(e.deltaY) < 4)) return;   // 12-26 全站共用：算不算新的一下
  if (!G) { lock = 1; __w.setTimeout(() => lock = 0, 700); }
  step(e.deltaY > 0 ? 1 : -1);
}, { passive: true });
__w.addEventListener('keydown', e => {
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) step(1);
  if (['ArrowUp', 'PageUp'].includes(e.key)) step(-1);
});
// ?step=1~4（或 #1~4）直接停在那一步
const q = parseInt(new URLSearchParams(__w.location.search).get('step') ?? __w.location.hash.slice(1));
go((q || 1) - 1, true);

/* 背景三种：都只用深浅几种蓝、很淡、平的（不加阴影），跟着长图一起往下走 */
const svgUrl = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`)}")`;
const L = 'rgba(255,255,255,.07)', LF = 'rgba(255,255,255,.035)';
const BG = {
  // A 车间地面：方格地砖 + 喷漆线号 + 流向箭头 + 虚线安全线
  a: svgUrl(480, 480, `<g fill='none' stroke='${LF}' stroke-width='1.5'><path d='M0 .5H480M0 240.5H480M.5 0V480M240.5 0V480'/></g>
     <path d='M0 452H480' stroke='rgba(0,181,226,.12)' stroke-width='8' stroke-dasharray='36 24'/>`),
  // B 罐子图纸：易拉罐侧面线稿 + 尺寸线 + 标注
  b: svgUrl(520, 600, `<g fill='none' stroke='rgba(255,255,255,.12)' stroke-width='1.6'>
     <path d='M150 120h120q10 0 14 10l12 24v300l-10 26q-4 10-14 10H148q-10 0-14-10l-10-26V154l12-24q4-10 14-10z'/>
     <path d='M124 160h172M124 448h172'/><ellipse cx='210' cy='120' rx='60' ry='8'/>
     <path d='M330 120v370M322 120h16M322 490h16M124 520h172M124 512v16M296 512v16' stroke='rgba(255,255,255,.07)'/></g>
     <g font-family='Arial' font-size='15' fill='rgba(255,255,255,.12)' letter-spacing='1'><text x='344' y='310'>4.83 IN</text><text x='176' y='548'>2.6 IN</text>
     <text x='124' y='96'>BUD LIGHT RALLY · 12 FL OZ · 355 ML</text></g>`),
  // C 一整托罐子：从上往下看的罐顶，错位排满
  c: svgUrl(132, 228, [[66, 57], [0, 171], [132, 171]].map(([x, y]) => `<g fill='none' stroke='${L}' stroke-width='2.5'><circle cx='${x}' cy='${y}' r='54' fill='${LF}'/><circle cx='${x}' cy='${y}' r='40'/><rect x='${x - 9}' y='${y - 26}' width='18' height='30' rx='9'/></g>`).join(''))
};
function setBg(k) {
  __d.body.classList.remove('bg-a', 'bg-b', 'bg-c');
  if (BG[k]) { __d.body.classList.add('bg-' + k); $('#bgpat').style.backgroundImage = BG[k]; }
  __d.querySelectorAll('#pick button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
}
const Q = new URLSearchParams(__w.location.search);
if (Q.has('pick')) {
  const p = __d.createElement('div'); p.id = 'pick';
  p.innerHTML = [['0', '现在的'], ['a', 'A 车间地面'], ['b', 'B 罐子图纸'], ['c', 'C 一整托罐子']].map(([k, t]) => `<button data-k="${k}">${t}</button>`).join('');
  p.onclick = e => e.target.dataset.k && setBg(e.target.dataset.k);
  __d.body.appendChild(p);
}
setBg(Q.get('bg') || 'a');   // 12-03 她挑 A 车间地面

}};
