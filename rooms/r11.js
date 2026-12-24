// 自动生成，别手改：源文件是 part3-KPI/index.html，改完源文件重新跑搬家程序
ROOMS["part3-KPI/index.html"]={base:"part3-KPI/",ha:{"lang":"en"},ba:{},css:"/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n\n\n/* ⑦ Measurement（KPI）正式页 · 12-02 她挑了 C「倒满」\n   滚轮一下一步：0 四个空罐 → 1~4 漏斗一层层倒满（Awareness → Consideration → Conversion → Loyalty，12-03 照老师课件）→ 5 四罐都满。\n   KPI 用老师课件那一栏，数字都取组员 Word 里的目标（12-07 起没有 00 占位了）。\n   第一步还往上滚 → window.top.postMessage({bl:'prev'})；最后一步再往下 → {bl:'next'}（12-03 后面接了结尾页）。 */\n/* 12-02 她定：数字改用 Anton（EasyCond 的数字一高一低），字母不变 */\nv-html[r]{--blue:#003DA5;--cyan:#00B5E2;--ease:cubic-bezier(.2,.8,.2,1)}\nv-html,v-body{margin:0;height:100%;overflow:hidden}\n/* 背景：12-03 她定用 B 银白（默认）；A/C 留着，?pick 能切：A 纯皇家蓝（跟 ② ③ 一样）/ B 银白（标准款罐身色）/ C 深海军蓝 */\nv-body{background:var(--bg,#003DA5);transition:background .3s;color:#fff;font:500 14px Inter_51208,system-ui,sans-serif;-webkit-font-smoothing:antialiased}\n.cond{font-family:Cond_9f39d;text-transform:uppercase;font-weight:400}\nv-body.bg-b{--bg:#eef1f5;color:var(--blue)}\nv-body.bg-b .head h1 em{color:#0089c7}\nv-body.bg-b .tag i{border-color:var(--blue)}\nv-body.bg-b .col.on .tag i{background:var(--blue);color:#fff}\nv-body.bg-b .kpi .k-h{border-bottom-color:var(--blue)}\nv-body.bg-b .kpi li{border-bottom-color:rgba(0,61,165,.2)}\nv-body.bg-b .num{text-shadow:0 2px 14px rgba(255,255,255,.9)}\nv-body.bg-b .can .ghost{filter:grayscale(1) brightness(.9);opacity:.22}\nv-body.bg-b .col+.col::before{border-color:rgba(0,61,165,.35)}\nv-body.bg-c{--bg:#00205f}\n/* 挑背景的小面板：只在网址带 ?pick 时出现 */\n#pick{position:fixed;right:20px;top:20px;display:flex;gap:6px;z-index:9;font:600 12px Inter_51208}\n#pick button{border:1.5px solid currentColor;background:none;color:inherit;border-radius:99px;padding:6px 12px;cursor:pointer;font:inherit}\n#pick button.on{background:#fff;color:#003DA5;border-color:#fff}\nv-body.bg-b #pick button.on{background:#003DA5;color:#fff;border-color:#003DA5}\n\n/* 标题：每一步都留着，不动、不变淡（12-07 她：「那个字也是一直留在上面」） */\n.head{position:absolute;left:6cqw;top:7cqh;transform-origin:0 0;transition:transform .4s var(--ease)}\n.head small{display:block;font:700 12px Inter_51208;letter-spacing:.22em;text-transform:uppercase;opacity:.65;margin-bottom:10px}\n.head h1{margin:0;font:400 89px/.86 Cond_9f39d;text-transform:uppercase}\n.head h1 em{font-style:normal;color:var(--cyan)}\n.head h1{transition:opacity .25s,transform .35s var(--ease)}\n/* 12-03 她：标题一开始就在、一直留着，不要消失（小表已挪到罐子上方，左上角空着） */\n/* 12-03 照老师第 6 讲第 49 页的漏斗四层：左上角小字后面标出这四层（12-07 起跟标题一样每一步都留着） */\n.head small .fun{margin-left:22px;padding-left:22px;border-left:1.5px solid currentColor;transition:opacity .25s}\n\n/* 四列：罐子 + 下面的顺序编号、层名、客群 · 做法 */\n.cols{position:absolute;left:6cqw;right:6cqw;bottom:6cqh;display:grid;grid-template-columns:repeat(4,1fr)}\n.col{position:relative;display:flex;flex-direction:column;align-items:center}\n.can{position:relative;height:min(35cqh,330px);aspect-ratio:.54;margin-bottom:3.2cqh}\n.can img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}\n.can .ghost{filter:grayscale(1) brightness(1.5);opacity:.18}\n/* 倒满：像往杯子里倒水，液面带一点波浪慢慢涨上来（--t = 液面离罐顶的百分比，100% = 空）。\n   做法：罐子图用 clip-path 裁出水面（WAVE，JS 里生成），中间的波浪一直左右晃；12-07 波浪到罐身左右边收平，罐边水位固定 = --t + 2.25%，背景色带才接得上 */\n@property --t{syntax:'<percentage>';inherits:false;initial-value:100%}\n@property --wx{syntax:'<number>';inherits:false;initial-value:0}\n.can .full{--t:100%;\n  animation:slosh 2.6s linear infinite;transition:--t .8s cubic-bezier(.25,.7,.3,1),opacity .25s}\n@keyframes slosh{to{--wx:1}}\n/* 数字浮在液面上方，跟着水涨 */\n.lvl{--t:100%;position:absolute;left:0;right:0;top:var(--t);height:0;opacity:0;transition:--t .8s cubic-bezier(.25,.7,.3,1),opacity .3s}\n.num{position:absolute;left:50%;transform:translateX(-50%);bottom:10px;text-shadow:0 2px 14px rgba(0,25,80,.6);font:400 52px/1 Cond_9f39d;white-space:nowrap}\n.col.done .lvl{opacity:1}\nv-body.mid .col.done:not(.on) .full{opacity:.55}\nv-body.mid .col.done:not(.on) .lvl{opacity:.6}\nv-body:not(.end) .col.done:not(.on) .num{font-size:32px}\n.num{transition:font-size .3s var(--ease)}\n/* 12-03 她：「00%」印在罐子上很怪 → 数字放到罐子头顶外面，不压罐身；水位只靠液面看 */\n.lvl{top:0!important}\n.num{bottom:14px;text-shadow:none!important;text-align:center}\n/* 12-03 罐子上方 = 这一层最主要那个 KPI 的目标，下面一行小字说明是什么（组员 Word 7.2 / 7.6） */\n.num small{display:block;margin-top:6px;font:600 12px/1.2 Inter_51208;letter-spacing:.02em;opacity:.75}\nv-body.end .num{font-size:30px}   /* 最后一步四罐一起亮、大标题回来：数字小一点，免得顶到 MEASURE IT. */\n\n.tag{display:flex;align-items:center;gap:10px;opacity:.45;transition:opacity .25s}\n.tag i{display:grid;place-items:center;width:26px;height:26px;border:1.5px solid #fff;border-radius:50%;font:700 12px Inter_51208;font-style:normal}\n.tag b{font:400 27px/1 Cond_9f39d;text-transform:uppercase;letter-spacing:.02em}\n.who{margin-top:8px;font:600 12px Inter_51208;letter-spacing:.04em;opacity:.45;text-align:center;transition:opacity .25s}\n.col.on .tag,.col.on .who,v-body.end .tag,v-body.end .who{opacity:1}\n.col.on .tag i{background:#fff;color:var(--blue)}\n/* 列与列之间的小箭头：漏斗往下走的顺序 */\n.col+.col::before{content:\"\";position:absolute;left:-7px;bottom:21px;width:14px;height:14px;border-top:2px solid rgba(255,255,255,.35);border-right:2px solid rgba(255,255,255,.35);transform:rotate(45deg)}\n\n/* KPI 小表：四张各自固定在自己那罐的正上方；12-07 她：「已经出现了，就留在上面」→ 出来一张留一张，往回滚才收 */\n.kpi{position:absolute;top:8cqh;width:min(330px,22cqw - 17px);left:var(--x);opacity:0;transform:translateY(14px);transition:transform .38s var(--ease),opacity .25s;pointer-events:none}\n.kpi.show{opacity:1;transform:none}\n.kpi .k-h{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:10px;border-bottom:2px solid #fff}\n.kpi .k-h b{font:400 33px/1 Cond_9f39d;text-transform:uppercase}\n.kpi .k-h span{font:700 11px Inter_51208;letter-spacing:.18em;opacity:.65}\n.kpi ul{list-style:none;margin:0;padding:0}\n.kpi li{display:flex;justify-content:space-between;align-items:baseline;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.25);font:600 14px Inter_51208}\n.kpi li span:first-child{padding-right:14px}\n.kpi li span:last-child{font:400 26px/1 Cond_9f39d;white-space:nowrap}\n.kpi li{opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s var(--ease)}\n.kpi.show li{opacity:1;transform:none}\n.kpi.show li:nth-child(2){transition-delay:.06s}\n.kpi.show li:nth-child(3){transition-delay:.12s}\n\n/* 草图：背后一条左宽右窄的漏斗形色带，把四罐串起来；?v=1 罐子一样大，?v=2 罐子跟着变小 */\n.band{position:absolute;left:0;top:0;width:100cqw;height:100cqh;pointer-events:none}\n#rv{transition:width .6s cubic-bezier(.2,.8,.2,1)}\n.band polygon{fill:url(#flow);mask:url(#fadeM)}\n.band .edge{display:none}\n/* 12-04 她选「丁 跟水连起来」：上沿是缓缓起伏的水面，左深右浅的蓝，不画线；她又说「下面可以做个渐变下去」→ 往下一路淡到 0；左右两端也横向淡入淡出，没有一刀切的边 */\n.col{justify-content:flex-end}\n/* 色带退到罐子后面：罐子身后垫一块跟背景同色的罐形，没倒满那截是半透明的，不让色带从里面透出来 */\n.can::before{content:\"\";position:absolute;inset:4% 11% 4%;border-radius:12% 12% 10% 10% / 6% 6% 5% 5%;background:#eef1f5}\n/* 罐子上方那行说明：大一点、深一点 */\n.num small{font-size:14px!important;font-weight:700!important;opacity:.95!important}\nv-body.v2 .col:nth-child(1){--k:1}v-body.v2 .col:nth-child(2){--k:.84}v-body.v2 .col:nth-child(3){--k:.70}v-body.v2 .col:nth-child(4){--k:.58}\nv-body.v2 .can{height:calc(min(44cqh,420px) * var(--k));margin-top:calc(min(44cqh,420px) * (1 - var(--k)) / 2);margin-bottom:calc(3.2cqh + min(44cqh,420px) * (1 - var(--k)) / 2)}\n\n/* 12-03 她（在漏斗丙上改）：罐子上方的数字不要；罐子下面那排字不要（小表顶上已写层名）；罐子往下挪；这一层的渠道和全部 KPI 都放进小表，每行一样大、照老师课件顺序（她：不用强调第一个） */\n.lvl,.tag,.who,.col+.col::before{display:none!important}\n.cols{bottom:4cqh}\n.kpi{top:auto;bottom:calc(4cqh + min(35cqh,330px) + 3.2cqh + 18px)}\n.kpi .k-ch{margin:8px 0 2px;font:600 12.5px/1.35 Inter_51208;opacity:.75}\n.kpi li.lead{padding:12px 0}\n.kpi li.lead span:first-child{font-weight:700}\n.kpi li.lead span:last-child{font-size:40px}\n/* 12-04 她在大屏上看：「下面的字太小了，上面空了好多白」→ 整张等比缩放（照「场景页整张等比缩放」的规矩）：\n   原尺寸 1440×900，舞台按 s = min(宽/1440, 高/900) 放大；更宽或更高的那一边舞台跟着变宽 / 变高，不留黑边；里面的 vw / vh 都换成舞台的 cqw / cqh */\n#stage{position:absolute;left:0;top:0;transform-origin:0 0;container-type:size;overflow:hidden}\n@container (max-width:1577px){.kpi li{font-size:13px}}   /* 舞台窄（如 1440×900）时四张并排放不下 330 宽：表收窄，指标名小 1px，不折行 */\n\n",html:"\n<div id=\"stage\">\n\n<div class=\"head\">\n  <small>07 · Measurement<span class=\"fun\">Awareness → Consideration → Conversion → Loyalty</span></small>\n  <h1 class=\"cond\">How we'll<br><em>measure it.</em></h1>\n</div>\n\n<div id=\"kpis\"></div>\n\n<svg class=\"band\" id=\"band\"><defs><clipPath id=\"reveal\"><rect id=\"rv\" x=\"0\" y=\"0\" width=\"0\" height=\"4000\"/></clipPath><linearGradient id=\"flow\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#1f5fd0\" stop-opacity=\".32\"/><stop offset=\"1\" stop-color=\"#1f5fd0\" stop-opacity=\".12\"/></linearGradient><linearGradient id=\"fade\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\".3\" stop-color=\"#fff\"/><stop offset=\".7\" stop-color=\"#666\"/><stop offset=\"1\" stop-color=\"#000\"/></linearGradient><linearGradient id=\"fadeX\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#000\"/><stop offset=\".07\" stop-color=\"#fff\"/><stop offset=\".93\" stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#000\"/></linearGradient><mask id=\"fadeXM\" maskContentUnits=\"objectBoundingBox\"><rect width=\"1\" height=\"1\" fill=\"url(#fadeX)\"/></mask><mask id=\"fadeM\" maskContentUnits=\"objectBoundingBox\"><g mask=\"url(#fadeXM)\"><rect width=\"1\" height=\"1\" fill=\"url(#fade)\"/></g></mask></defs><g clip-path=\"url(#reveal)\"><polygon id=\"bp\"/><polyline class=\"edge\" id=\"be1\"/><polyline class=\"edge\" id=\"be2\"/></g></svg>\n<div class=\"cols\" id=\"cols\"></div>\n</div>\n\n\n",
run(__w,__d,__u,__imp,__mod,__meta){
;Object.defineProperties(__w,{"STAGE":{configurable:true,enumerable:true,get(){return STAGE},set(__v){}},"SC":{configurable:true,enumerable:true,get(){return SC},set(__v){SC=__v}},"fit":{configurable:true,enumerable:true,get(){return fit},set(__v){fit=__v}},"box":{configurable:true,enumerable:true,get(){return box},set(__v){}},"L":{configurable:true,enumerable:true,get(){return L},set(__v){}},"cols":{configurable:true,enumerable:true,get(){return cols},set(__v){}},"kpis":{configurable:true,enumerable:true,get(){return kpis},set(__v){}},"C":{configurable:true,enumerable:true,get(){return C},set(__v){}},"LV":{configurable:true,enumerable:true,get(){return LV},set(__v){}},"ss":{configurable:true,enumerable:true,get(){return ss},set(__v){}},"WAVE":{configurable:true,enumerable:true,get(){return WAVE},set(__v){}},"K":{configurable:true,enumerable:true,get(){return K},set(__v){}},"LAST":{configurable:true,enumerable:true,get(){return LAST},set(__v){}},"s":{configurable:true,enumerable:true,get(){return s},set(__v){s=__v}},"setFill":{configurable:true,enumerable:true,get(){return setFill},set(__v){setFill=__v}},"go":{configurable:true,enumerable:true,get(){return go},set(__v){go=__v}},"step":{configurable:true,enumerable:true,get(){return step},set(__v){step=__v}},"lock":{configurable:true,enumerable:true,get(){return lock},set(__v){lock=__v}},"Q":{configurable:true,enumerable:true,get(){return Q},set(__v){}},"setBg":{configurable:true,enumerable:true,get(){return setBg},set(__v){setBg=__v}},"placeBand":{configurable:true,enumerable:true,get(){return placeBand},set(__v){placeBand=__v}},"_go":{configurable:true,enumerable:true,get(){return _go},set(__v){}}});

// 12-04 整张等比缩放：舞台按原尺寸 1440×900 放大，量位置时除回舞台的比例
const STAGE = __d.getElementById('stage'); let SC = 1;
function fit() { SC = Math.min(__w.innerWidth / 1440, __w.innerHeight / 900); STAGE.style.width = __w.innerWidth / SC + 'px'; STAGE.style.height = __w.innerHeight / SC + 'px'; STAGE.style.transform = `scale(${SC})`; }
fit(); __w.addEventListener('resize', fit);
const box = e => { const r = e.getBoundingClientRect(); return { left: r.left / SC, right: r.right / SC, top: r.top / SC, bottom: r.bottom / SC, width: r.width / SC, height: r.height / SC }; };

// 12-03 照老师第 6 讲第 49 页「How we know it's working」改（她：按照老师这些东西改）：
// 四层 = Awareness / Consideration / Conversion / Loyalty；每层下面写这一层由哪些创意 / 渠道负责（不再一层挂一类人）；
// k = 这层的 KPI，全部放进小表，每行一样大、照老师课件顺序。KPI 用老师那页那一栏的，数字取组员 Word（Bud_Light_Rally_Campaign.docx 7.2 / 7.6）里的目标；12-07 她同意把剩下的 00 占位换成 Word 里有目标的指标，Retail media ROAS 删掉。
// 老师那页 Consideration 的 AI visibility score 我们没有对应的东西，不放。fill = 倒到多满（占位，只为看出漏斗往下变少）
const L = [
  { name: 'Awareness',     who: '“You in?” ad · PR coverage', fill: 90, can: 'standard',
    k: [['Brand awareness (aided)', '+10 pts'], ['Brand lift (purchase consideration)', '+5 pts'], ['Reach & frequency', '20M']] },
  { name: 'Consideration', who: 'Deck Your Can · Social sharing',          fill: 72, can: 'nonchalant',
    k: [['Click-through rate', '1%+'], ['Earned impressions (designs shared)', '20%'], ['Deck Your Can participants', '100K']] },
  { name: 'Conversion',    who: 'Black Friday Crew Pack · Retail',         fill: 54, can: 'nerd',
    k: [['Retail sales lift (BF / CM)', '+25%'], ['First-time NA beer buyers', '20%']] },
  { name: 'Loyalty',       who: 'Pick the 13th · Repeat buyers',           fill: 36, can: 'introvert',
    k: [['Repeat purchase within 90 days', '25%'], ['Brand relevance (target consumers)', '+10 pts']] },
];   // 罐子：白蓝一个色系（她 12-02），从浅到深：标准款白 → NONCHALANT 青 → NERD 蓝 → INTROVERT 深蓝
const cols = __d.getElementById('cols'), kpis = __d.getElementById('kpis');
cols.innerHTML = L.map((l, i) => `
  <div class="col">
    <div class="can">
      <img class="ghost" src="img/rally-${l.can}.webp" alt="">
      <img class="full" src="img/rally-${l.can}.webp" alt="">
      <div class="lvl"><div class="num"></div></div>
    </div>
    <div class="tag"><i>${i + 1}</i><b>${l.name}</b></div>
    <div class="who">${l.who}</div>
  </div>`).join('');
const C = [...cols.children];
// 罐里的水面：LV = 静止水面比 --t 低多少（占罐高），波浪高 1.125%；离罐边越近波浪越小，罐边（12% 以外）是平的
const LV = .0225, ss = t => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t));
const WAVE = 'polygon(' + Array.from({ length: 51 }, (_, i) => {
  const x = i / 50, a = 1.125 * ss((Math.min(x, 1 - x) - .12) / .2);
  return `${x * 100}% calc(var(--t) + ${LV * 100}% + ${a.toFixed(3)}% * sin((${x} + var(--wx)) * 1turn))`;
}).join(',') + ',100% 110%,0% 110%)';
C.forEach(c => c.querySelector('.full').style.clipPath = WAVE);
kpis.innerHTML = L.map((l, i) => `
  <div class="kpi">
    <div class="k-h"><b>${l.name}</b><span>0${i + 1} / 04</span></div>
    <div class="k-ch">${l.who}</div>
    <ul>${l.k.map(([n, v]) => `<li><span>${n}</span><span>${v}</span></li>`).join('')}</ul>
  </div>`).join('');
const K = [...kpis.children];
const LAST = 5;
let s = -1;

function setFill(i, on) {
  const t = on ? (100 - L[i].fill) + '%' : '100%';
  C[i].querySelector('.full').style.setProperty('--t', t);
  C[i].querySelector('.lvl').style.setProperty('--t', t);
}
function go(n) {
  n = Math.max(0, Math.min(LAST, n)); if (n === s) return;
  s = n;
  const mid = s >= 1 && s <= 4, a = s - 1;
  __d.body.classList.toggle('mid', mid);
  __d.body.classList.toggle('end', s === LAST);
  C.forEach((c, i) => {
    const done = s === LAST || (mid && i <= a);
    c.classList.toggle('done', done);
    c.classList.toggle('on', mid && i === a);
    setFill(i, done);
  });
  K.forEach((k, i) => {   // 出来过的留着不动，只有新的那张播出场
    const r = box(C[i]);
    k.style.setProperty('--x', Math.round(r.left + r.width / 2 - k.offsetWidth / 2) + 'px');
    k.classList.toggle('show', i < s);
  });
}
function step(d) {
  if (d < 0 && s <= 0) { __w.top.postMessage({ bl: 'prev' }, '*'); return; }
  if (d > 0 && s >= LAST) { __w.top.postMessage({ bl: 'next' }, '*'); return; }   // 最后一步再往下 → 整站翻到结尾页
  go(s + d);
}
let lock = 0;
__w.addEventListener('wheel', e => {
  if (lock || Math.abs(e.deltaY) < 4) return;
  lock = 1; __w.setTimeout(() => lock = 0, 650);
  step(e.deltaY > 0 ? 1 : -1);
}, { passive: true });
__w.addEventListener('keydown', e => {
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) step(1);
  if (['ArrowUp', 'PageUp'].includes(e.key)) step(-1);
});
__w.addEventListener('resize', () => { const k = s; s = -1; go(k); });
// 给她看改动用：index.html?step=3（或 #3）直接停在第 3 步（0 = 四个空罐，1~4 = 漏斗四层，5 = 四罐都满）
const Q = new URLSearchParams(__w.location.search);
function setBg(k) { __d.body.classList.remove('bg-b', 'bg-c'); if (k !== 'a') __d.body.classList.add('bg-' + k);
  __d.querySelectorAll('#pick button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); }
if (Q.has('pick')) {
  const p = __d.createElement('div'); p.id = 'pick';
  p.innerHTML = [['a', 'A 纯皇家蓝'], ['b', 'B 银白'], ['c', 'C 深海军蓝']].map(([k, t]) => `<button data-k="${k}">${t}</button>`).join('');
  p.onclick = e => e.target.dataset.k && setBg(e.target.dataset.k);
  __d.body.appendChild(p);
}
setBg(Q.get('bg') || 'b');   // 12-03 她定 ⑦ 用银白背景
go(parseInt(new URLSearchParams(__w.location.search).get("step") ?? __w.location.hash.slice(1)) || 0);


// 漏斗色带：上沿就是四罐的水面（水一罐比一罐少），下沿放平 → 左宽右窄的漏斗；往下滚一步，漏斗往右长到当前这罐
// 12-07 她：「背景的水流和罐里面的水流……中间没有衔接顺畅，忽然就往下降了」→ 罐身后面这一段跟罐里水面一样高、走平，只在两罐之间缓缓往下走，水波到罐边收到 0
function placeBand(){ const c=[...__d.querySelectorAll('.can')].map(box);
  const top=c.map((r,i)=>[r.left+r.width/2, r.top+r.height*(1-L[i].fill/100+LV)]), bot=c.map(r=>[r.left+r.width/2, Math.max(...c.map(q=>q.bottom))]);   // 12-04 底边放平：往下淡到 0 正好落在这条平线上，看不出斜边（漏斗形靠上沿的水面）
  const ext=(a,b,d)=>[a[0]+(a[0]-b[0])*d, a[1]+(a[1]-b[1])*d];
  const T=[ext(top[0],top[1],.55),...top,ext(top[3],top[2],.55)], B=[ext(bot[0],bot[1],.55),...bot,ext(bot[3],bot[2],.55)];
  const f=p=>p.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ');
  const W=[], seg=(x0,y0,x1,y1,amp)=>{ const n=Math.max(8,Math.round((x1-x0)/4)); for (let j=0;j<=n;j++){ const t=j/n, x=x0+(x1-x0)*t; W.push([x, y0+(y1-y0)*ss(t)+Math.sin(x/150*Math.PI*2)*amp*Math.sin(Math.PI*t)**2]); } };
  const l=c.map(r=>r.left+r.width*.05), r=c.map(q=>q.right-q.width*.05);   // 罐身左右边（图上量的约 7%～93%），多走平一点点
  seg(T[0][0],T[0][1],l[0],top[0][1],5);
  for (let i=0;i<3;i++) seg(r[i],top[i][1],l[i+1],top[i+1][1],5);
  seg(r[3],top[3][1],T[5][0],T[5][1],5);
  __w.bp.setAttribute('points', f(W)+' '+f(B.slice().reverse())); __w.be1.setAttribute('points', f(T)); __w.be2.setAttribute('points', f(B));
  const k=Math.min(4,Math.max(0,s)); const xr = s>=5 ? __w.innerWidth / SC : (k===0 ? 0 : c[k-1].right + (c[k] ? (c[k].left-c[k-1].right)/2 : 200)); __w.rv.setAttribute('width', Math.max(0,xr)); }
__w.addEventListener('resize', placeBand); __w.setTimeout(placeBand, 50);
const _go = go; go = n => { _go(n); __w.requestAnimationFrame(placeBand); };

}};
