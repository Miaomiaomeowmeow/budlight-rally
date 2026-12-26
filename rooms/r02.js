// 自动生成，别手改：源文件是 part2/草图/全程.html，改完源文件重新跑搬家程序
ROOMS["part2/草图/全程.html"]={base:"part2/草图/",ha:{},ba:{},css:"/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n\n\n/* 把三块串成一条：SWOT（swot.html）→ 客群（crowd.html）→ ① Big Idea（part4 小样，只读不改）。\n   三个 iframe 叠在一起，同时装好。备用的 iframe 不推出屏幕外（换回来会卡），只用透明 + 叠在下面。\n   SWOT → 客群：「滑多少走多少」（她 12-01）：SWOT 滑到底后，再滑的距离直接推着交接走——客群那层慢慢盖上来（SWOT 的字跟着退掉，罐子位置两边一样），\n   罐子跟着从 SWOT 的位置变大移到右边；停就停，往回滑就倒回去。 */\nv-html,v-body{margin:0;height:100%;overflow:hidden;background:#003DA5}\nv-frame{position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;z-index:1;pointer-events:none}\nv-frame.on{opacity:1;z-index:2;pointer-events:auto}\nv-frame.top{z-index:3;pointer-events:auto}  /* 12-02 她：数字换 Anton，字母不变 */\n#sk{position:fixed;inset:0;z-index:6;pointer-events:none}\n/* 12-04 她：标签到客群页「闪一下、没对好」→ 从头到尾只用这一套，不跟客群页的接力。\n   字号、内边距跟客群页的 .stk 一模一样（12px、6px 9px），落地时整张按客群页的缩放比例摆上去，换不换都看不出；\n   在 SWOT 上乘 14/12 放大，看起来跟以前一样大 */\n.sk{transform-origin:0 0;position:absolute;left:0;top:0;white-space:nowrap;background:#9fd8f2;color:#003DA5;font:800 12px/1 Inter_750e3,Arial,sans-serif;padding:6px 9px;border-radius:2px}\n.stkB .sk{background:transparent;color:#9fd8f2;border:1.5px dashed #9fd8f2;padding:5px 8px}\n/* 12-03 她：交给 ① 时「留着那些标签、那些人群」，不能一下子放进去。\n   GEN Z 慢慢飞到左上角接上「BIG IDEA ×」；三群人缩成小标签，落到 YOUR CAN. / YOUR CREW. 旁边；进 ① 往下滑再淡出 */\n#ho{position:fixed;inset:0;z-index:7;pointer-events:none}\n#ho .t{opacity:0;position:absolute;left:0;top:0;transform-origin:0 0;white-space:nowrap;will-change:transform,opacity}   /* 12-05：位置由脚本每帧算，不用 CSS 过渡 */\n/* 12-05：① 的同款标签只认本机装的 Inter（HoInter）。这里加载了网上的 Inter（给贴纸用）后两边字宽差 3px → 交接屏标签也只认本机的 */\n#ho .crew{font:800 15px/1 HoInter,Arial,sans-serif;background:#003DA5;color:#fff;padding:8px 12px;border-radius:3px;letter-spacing:.2px;text-transform:uppercase}\n#ho .gz{font:400 44px/.9 BLC_fd750;color:#003DA5;text-transform:uppercase}\n#ho .bi{font:400 44px/.9 BLC_fd750;color:#003DA5;text-transform:uppercase;opacity:0}\n#drop{display:none!important;position:fixed;z-index:6;pointer-events:none;font:400 40px/0.86 BLC_fd750;color:#003DA5;text-transform:uppercase;opacity:0;transition:transform .9s cubic-bezier(.5,0,.75,0),opacity .3s}\n\n",html:"\n<v-frame id=\"f0\" src=\"__R__/part2/草图/swot.html\" class=\"on\"></v-frame>\n<v-frame id=\"f1\" src=\"__R__/part2/草图/crowd.html\"></v-frame>\n<div id=\"drop\">Gen Z</div><div id=\"ho\"></div>\n<div id=\"sk\"></div>\n<v-frame id=\"f2\"></v-frame>\n\n",
run(__w,__d,__u,__imp,__mod,__meta){
;Object.defineProperties(__w,{});
/* 12-04：在整站里 ① 由整站自己装，这份不露面，别白装一遍 */if(__w.top===__w)__d.getElementById('f2').src='../../part4-性格罐/小样-大字转罐/index.html'

;Object.defineProperties(__w,{"F":{configurable:true,enumerable:true,get(){return F},set(__v){}},"W":{configurable:true,enumerable:true,get(){return W},set(__v){}},"mode":{configurable:true,enumerable:true,get(){return mode},set(__v){mode=__v}},"prog":{configurable:true,enumerable:true,get(){return prog},set(__v){prog=__v}},"cool":{configurable:true,enumerable:true,get(){return cool},set(__v){cool=__v}},"DIST":{configurable:true,enumerable:true,get(){return DIST},set(__v){}},"sm":{configurable:true,enumerable:true,get(){return sm},set(__v){}},"lerp":{configurable:true,enumerable:true,get(){return lerp},set(__v){}},"STK":{configurable:true,enumerable:true,get(){return STK},set(__v){}},"skBox":{configurable:true,enumerable:true,get(){return skBox},set(__v){}},"sks":{configurable:true,enumerable:true,get(){return sks},set(__v){sks=__v}},"seen":{configurable:true,enumerable:true,get(){return seen},set(__v){}},"buildSk":{configurable:true,enumerable:true,get(){return buildSk},set(__v){buildSk=__v}},"SKK":{configurable:true,enumerable:true,get(){return SKK},set(__v){}},"srcPos":{configurable:true,enumerable:true,get(){return srcPos},set(__v){srcPos=__v}},"sendRes":{configurable:true,enumerable:true,get(){return sendRes},set(__v){sendRes=__v}},"swotStickers":{configurable:true,enumerable:true,get(){return swotStickers},set(__v){swotStickers=__v}},"drawSk":{configurable:true,enumerable:true,get(){return drawSk},set(__v){drawSk=__v}},"skTrack":{configurable:true,enumerable:true,get(){return skTrack},set(__v){skTrack=__v}},"trackSk":{configurable:true,enumerable:true,get(){return trackSk},set(__v){}},"followCrowd":{configurable:true,enumerable:true,get(){return followCrowd},set(__v){followCrowd=__v}},"skY":{configurable:true,enumerable:true,get(){return skY},set(__v){skY=__v}},"skUntil":{configurable:true,enumerable:true,get(){return skUntil},set(__v){skUntil=__v}},"warm":{configurable:true,enumerable:true,get(){return warm},set(__v){warm=__v}},"warmCrowd":{configurable:true,enumerable:true,get(){return warmCrowd},set(__v){warmCrowd=__v}},"only":{configurable:true,enumerable:true,get(){return only},set(__v){only=__v}},"setProg":{configurable:true,enumerable:true,get(){return setProg},set(__v){setProg=__v}},"toBig":{configurable:true,enumerable:true,get(){return toBig},set(__v){toBig=__v}},"backCrowd":{configurable:true,enumerable:true,get(){return backCrowd},set(__v){backCrowd=__v}},"drop":{configurable:true,enumerable:true,get(){return drop},set(__v){}},"hoBox":{configurable:true,enumerable:true,get(){return hoBox},set(__v){}},"hoEls":{configurable:true,enumerable:true,get(){return hoEls},set(__v){hoEls=__v}},"hoOn":{configurable:true,enumerable:true,get(){return hoOn},set(__v){hoOn=__v}},"hoBuild":{configurable:true,enumerable:true,get(){return hoBuild},set(__v){hoBuild=__v}},"ORD":{configurable:true,enumerable:true,get(){return ORD},set(__v){}},"hoTargets":{configurable:true,enumerable:true,get(){return hoTargets},set(__v){hoTargets=__v}},"hoSet":{configurable:true,enumerable:true,get(){return hoSet},set(__v){}},"HO_D":{configurable:true,enumerable:true,get(){return HO_D},set(__v){}},"HO_LAG":{configurable:true,enumerable:true,get(){return HO_LAG},set(__v){}},"eo":{configurable:true,enumerable:true,get(){return eo},set(__v){}},"hoAnim":{configurable:true,enumerable:true,get(){return hoAnim},set(__v){hoAnim=__v}},"hoRun":{configurable:true,enumerable:true,get(){return hoRun},set(__v){hoRun=__v}},"hoPlace":{configurable:true,enumerable:true,get(){return hoPlace},set(__v){hoPlace=__v}},"hoSettle":{configurable:true,enumerable:true,get(){return hoSettle},set(__v){hoSettle=__v}},"dropGenZ":{configurable:true,enumerable:true,get(){return dropGenZ},set(__v){dropGenZ=__v}},"pRaf":{configurable:true,enumerable:true,get(){return pRaf},set(__v){pRaf=__v}},"pTo":{configurable:true,enumerable:true,get(){return pTo},set(__v){pTo=__v}},"runProg":{configurable:true,enumerable:true,get(){return runProg},set(__v){runProg=__v}},"swLast":{configurable:true,enumerable:true,get(){return swLast},set(__v){swLast=__v}},"swDir":{configurable:true,enumerable:true,get(){return swDir},set(__v){swDir=__v}},"swTopSince":{configurable:true,enumerable:true,get(){return swTopSince},set(__v){swTopSince=__v}},"wheel":{configurable:true,enumerable:true,get(){return wheel},set(__v){wheel=__v}},"QP":{configurable:true,enumerable:true,get(){return QP},set(__v){}}});

const F=[0,1,2].map(i=>__d.getElementById('f'+i)),W=i=>F[i].contentWindow;
let mode='swot',prog=0,cool=0;const DIST=1000;   // 滑 1000px 走完 SWOT → 客群：整页一起下来，贴纸跟着落到客群页
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
/* 结论贴纸（12-01 她）：SWOT 讲完哪一格，那一格的贴纸就当场贴出来；主语是 Bud Light，写「需要什么」。
   往下滑时贴纸跟着下来，落到客群页上同样的贴纸位置（#sk1–5），客群页再用线连到对应的人群。 */
const STK=[['W',0,'Needs to grow again','#sk1'],['O',1,'Needs to win Gen Z','#sk2'],['W',1,'Needs someone talking about it','#sk4'],['W',2,'Needs a new product that works','#sk7'],
 ['T',1,'Looking for a new occasion','#sk3'],['O',3,"Can own young friends' get-togethers",'#sk6'],['T',3,'Needs a price that feels worth it','#sk5']];
const skBox=__d.getElementById('sk');let sks=[];const seen={};
function buildSk(){if(sks.length)return;const sd=F[0].contentDocument;
 STK.forEach(([k,i,t,sel],n)=>{const row=sd.querySelectorAll('#b'+k+' .row')[i];if(!row)return;
  const tx=[...row.children].sort((x,y)=>y.textContent.length-x.textContent.length)[0],rg=__d.createRange();rg.selectNodeContents(tx);
  const el=__d.createElement('div');el.className='sk';el.textContent=t;skBox.appendChild(el);
  sks.push({el,n,k,rg,sel,left:(k==='S'||k==='O'),w:el.offsetWidth,h:el.offsetHeight,rot:0,show:0})})}
/* 12-02 她：贴纸贴在这一行左边，会伸进别的格子 → 旁边放不下（这一格被别的格子挤小了）就先收起来，等这一格又宽了再出来；永远不伸进别的格子 */
/* 12-03 她：放不下不能藏 → 旁边放得下就放旁边；放不太下就缩小（最小 0.6）；还放不下就放到这一行字的正下方。永远不伸进别的格子 */
/* 12-03 她：放不下不能藏 → SWOT 那边整块按比例缩时给标签留了位置；标签跟着同一个比例缩，永远贴在这一行旁边 */
const SKK=14/12;   /* 贴纸本身按客群页 12px 做；在 SWOT 上放大到以前 14px 的样子 */
function srcPos(s){const r=s.rg.getBoundingClientRect(),w0=W(0),bs=(w0.briefScale&&w0.briefScale[s.k])||1,sc=bs*SKK;
 const g=10*sc,x=s.left?r.right+g:r.left-g-s.w*sc,y=r.top+r.height/2-s.h*sc/2;
 return {x,y,sc,fit:true}}
/* 告诉 SWOT 每一格每一行的标签有多宽（布局单位），它缩的时候好留位置 */
function sendRes(){buildSk();const w0=W(0),res={};const S0=Math.min(w0.innerWidth/1120,w0.innerHeight/630);
 STK.forEach(([k,i],n)=>{const s=sks[n];if(!s)return;(res[k]=res[k]||{})[i]=s.w*SKK/S0});w0.stkRes=res;w0.redraw&&w0.redraw()}
F[0].addEventListener('load',()=>__w.setTimeout(sendRes,600));
__d.fonts.load('800 12px Inter_750e3').then(()=>{sks.forEach(s=>{s.w=s.el.offsetWidth;s.h=s.el.offsetHeight});if(sks.length)sendRes()});   /* 字体到了再量一次贴纸大小 */__w.addEventListener('resize',()=>__w.setTimeout(sendRes,200));
// SWOT 页上：这一格展开过、又收回来了（= 讲完了）→ 贴纸出来；滚到 SWOT 最底也全部出来
function swotStickers(){buildSk();const sd=F[0].contentDocument,w=W(0),atEnd=w.scrollY+w.innerHeight>=w.document.documentElement.scrollHeight-4;
 sks.forEach(s=>{const fl=sd.getElementById('f'+s.k),br=sd.getElementById('b'+s.k),fo=fl?+getComputedStyle(fl).opacity:0,bo=br?+getComputedStyle(br).opacity:1;
  if(fo>.5)seen[s.k]=1;const p0=srcPos(s),want=((seen[s.k]&&fo<.08)||atEnd)&&bo>.5&&p0.fit?1:0;s.show+=(want-s.show)*.2;
  const p=srcPos(s);s.el.style.transform=`translate(${p.x}px,${p.y}px) rotate(${s.rot}deg) scale(${p.sc*(.85+.15*s.show)})`;s.el.style.opacity=s.show})}
// 往下滑：贴纸从 SWOT 上飞到客群页同一张贴纸的位置
function drawSk(p){const cd=F[1].contentDocument;sks.forEach(s=>{const T=cd.querySelector(s.sel);if(!T)return;const a=srcPos(s),tr=T.getBoundingClientRect(),u=sm(.02+s.n*.02,.38+s.n*.02,p);   /* 客群的字出来之前就飞完，不从字上划过 */   /* 12-03 她：标签叠标签、盖字 → 一张接一张飞 */
  const x=lerp(a.x,tr.left,u),y=lerp(a.y,tr.top,u)-Math.sin(u*Math.PI)*10,sc=lerp(a.sc,tr.width/s.w,u);   /* 按宽度缩：落地时跟客群页那张一样宽，不压隔壁 */
  s.el.style.transformOrigin='0 0';s.el.style.transform=`translate(${x}px,${y}px) rotate(0deg) scale(${sc})`;s.el.style.opacity=1})}
/* 12-04 她：「你就一直用这个标签」→ 到了客群页也不换成客群页自己的那套（那套在这里永远不显示，只当位置记号）。
   客群页在动（换一群人、交给 ①、从 ① 回来、窗口变大小）的时候，每帧把贴纸摆到记号的位置，透明度跟客群那几行一起变；停着不量 */
let skTrack=0;const trackSk=ms=>{skTrack=Math.max(skTrack,performance.now()+(ms||1300))};
function followCrowd(){const cd=F[1].contentDocument;if(!cd)return;const rw=cd.getElementById('rows'),op=rw?+getComputedStyle(rw).opacity:1;
 sks.forEach(s=>{const T=cd.querySelector(s.sel);if(!T)return;const tr=T.getBoundingClientRect();
  s.el.style.transform=`translate(${tr.left}px,${tr.top}px) rotate(0deg) scale(${tr.width/s.w})`;s.el.style.opacity=op})}
F[1].addEventListener('load',()=>F[1].contentDocument.documentElement.classList.add('extStk'));
/* 12-04：标签只在 SWOT 在动的时候才量位置（滑动中、或标签还没停稳），停着不每帧量布局 */
let skY=-1,skUntil=0,warm=false;
/* 12-04 卡顿：客群页一直是 0% 透明，浏览器不画它；第一次露出来时才临时整页上色，卡一下。
   SWOT 滑到后半（O、全部）时，先用 1% 透明把客群页画好（看不出来），真正露出来时已经画好了 */
function warmCrowd(rest){if(mode!=='swot')return;const w=W(0),mx=w.document.documentElement.scrollHeight-w.innerHeight,p=mx>0?w.scrollY/mx:0,on=p>.2;
 if(on===warm||(on&&!rest))return;   /* 12-04 卡顿：只在访客停下来不动时才开始预热（原来在第 5 下滑到一半时开，第一次上屏那一下卡 67ms） */warm=on;const f=F[1];f.style.opacity=on?'0.01':'';f.style.zIndex=on?'3':'';f.style.pointerEvents=on?'none':'';W(1).__active=on}   /* 压在 SWOT 下面浏览器不画，要放到上面一层（1% 透明、不接鼠标） */
(function loopSk(now){if(mode==='swot'&&F[0].contentDocument&&F[0].contentDocument.getElementById('bW')){const y=W(0).scrollY;if(y!==skY){skY=y;skUntil=now+900;warmCrowd(false)}else if(!warm&&now>skUntil)warmCrowd(true);
  if(now<skUntil||sks.some(s=>s.show>.002&&s.show<.998))swotStickers()}
 else if(mode==='crowd'&&now<skTrack)followCrowd();
 __w.requestAnimationFrame(loopSk)})(0);
__w.addEventListener('resize',()=>{skUntil=performance.now()+900;trackSk()});
function only(i){F.forEach((f,j)=>{f.classList.toggle('on',j===i);f.classList.remove('top');f.style.opacity='';f.style.zIndex='';f.style.pointerEvents=''});try{W(i).focus()}catch(e){}}
function setProg(v){prog=Math.max(0,Math.min(1,v));buildSk();drawSk(prog);W(1).__active=true;
 skBox.style.opacity=1;F[1].contentDocument.documentElement.classList.add('extStk');
 const q=prog;
 const c=F[1];c.classList.add('top');c.style.opacity=sm(.1,.45,q);   /* 12-03 她：接了一下、卡一下 → SWOT 跟客群交叉淡入，中间不空 */   // 贴纸贴好后，客群层慢慢盖上来 = SWOT 的字退掉
 W(1).crowdScrub&&W(1).crowdScrub(q);
 if(prog>=1){mode='crowd';only(1);cool=performance.now()+400;trackSk()}
 else if(prog<=0){mode='swot';c.classList.remove('top');c.style.opacity='';only(0);skBox.style.opacity=1;W(1).__active=false;warm=false;warmCrowd(false)}}
function toBig(){if(!F[2].getAttribute('src'))return;mode='big';only(2);skBox.style.opacity=0;__w.setTimeout(()=>{if(mode==='big')W(1).__active=false},1200);hoBox.style.opacity=1;W(2).scrollTo(0,0);cool=performance.now()+700}
function backCrowd(){mode='crowd';only(1);W(1).__active=true;hoBox.style.opacity=1;if(hoEls&&hoOn)hoPlace(true,true);W(1).crowdEnter&&W(1).crowdEnter('bottom');cool=performance.now()+700;followCrowd();skBox.style.opacity=1;trackSk()}
__w.addEventListener('message',e=>{if(e.data&&e.data.crowdK!==undefined)trackSk(1600);if(e.data==='crowd-next'&&mode==='crowd'&&performance.now()>cool)toBig();if(e.data&&e.data.crowdK!==undefined)dropGenZ(e.data.crowdK===4)});
/* GEN Z 往下掉：客群走到交给 ① 那一步时，标题里的 GEN Z 掉进 YOUR CREW 那一行 */
const drop=__d.getElementById('drop');
const hoBox=__d.getElementById('ho');let hoEls=null,hoOn=false;
function hoBuild(){if(hoEls)return;const mk=(c,t)=>{const e=__d.createElement('div');e.className='t '+c;e.textContent=t;hoBox.appendChild(e);return e};
 hoEls={bi:mk('bi','Big Idea ×'),gz:mk('gz','Gen Z'),c:['Trend-Followers','Social-Pressure Sippers','Price-Sensitive'].map(t=>mk('crew',t))}}
/* 起点：客群页上的字；终点：交接那一屏（跟 ① 第一屏一样）的 YOUR CAN. / YOUR CREW. 旁边 */
/* 12-05 她：「标签下去的时候，是标签自然的下去，而不是刷新了一页」→ 不再靠 CSS 过渡 + 长延迟（看起来是直接跳到终点）；
   改成每帧算位置：三张人群标签从客群那一行的位置一路缓出落到终点（0.8 秒，一张接一张差 0.06 秒），边走边变到最终大小；往回滚倒着走回去 */
const ORD=()=>[hoEls.gz,...hoEls.c,hoEls.bi];
function hoTargets(final){const cd=F[1].contentDocument,R=e=>e.getBoundingClientRect();
 const W=__w.innerWidth,H=__w.innerHeight,pad=Math.max(28,W*.025),biW=hoEls.bi.offsetWidth;
 if(!final){const g=R(cd.getElementById('tGen')),lines=[...cd.querySelectorAll('.row .line')].map(R);
  return [{x:g.left,y:g.top,sc:g.height/hoEls.gz.offsetHeight,op:0},...hoEls.c.map((e,i)=>({x:lines[i].left,y:lines[i].top,sc:Math.min(3,lines[i].height/e.offsetHeight),op:0})),{x:pad,y:pad,sc:1,op:0}]}
 const ln=[...cd.querySelectorAll('#hoBig .ln')].map(l=>{const o=R(l),t=R(l.querySelector('span'));return {right:t.right,top:o.top,height:o.height}});   /* 横向量字本身（不压句点和 W），竖向量行框 */
 const a=ln[0]||{right:W*.75,top:H*.3,height:100},b=ln[1]||{right:W*.8,top:H*.55,height:100},cw=hoEls.c.map(e=>e.offsetWidth);
 const x0=Math.min(a.right+24,W-pad-Math.max(cw[0],cw[1])),x1=Math.min(b.right+24,W-pad-cw[2]);
 return [{x:pad+biW+12,y:pad,sc:1,op:1},{x:x0,y:a.top+a.height*.18,sc:1,op:1},{x:x0,y:a.top+a.height*.18+44,sc:1,op:1},{x:x1,y:b.top+b.height*.3,sc:1,op:1},{x:pad,y:pad,sc:1,op:1}]}
const hoSet=(e,s)=>{e._s=s;e.style.transform=`translate(${s.x}px,${s.y}px) scale(${s.sc})`;e.style.opacity=s.op};
const HO_D=800,HO_LAG=[0,0,60,120,250],eo=t=>1-Math.pow(1-t,3);let hoAnim=null;
function hoRun(final){const to=hoTargets(final),els=ORD(),t0=performance.now();
 hoAnim={final,to,from:els.map(e=>({...e._s})),t0};hoSettle=final?t0+HO_D+HO_LAG[4]:0;
 (function step(now){if(!hoAnim||hoAnim.t0!==t0)return;let done=true;
  els.forEach((e,i)=>{const f=hoAnim.from[i],T=hoAnim.to[i],u=Math.max(0,Math.min(1,(now-t0-HO_LAG[i])/HO_D)),k=eo(u);if(u<1)done=false;
   const ou=(T.op>f.op||i===4)?Math.min(1,u/.3):Math.max(0,(u-.7)/.3);   /* 落下时开头就显出来；倒回去时快到原位才淡掉（BIG IDEA × 没有原位，倒回去一开始就淡掉） */
   hoSet(e,{x:lerp(f.x,T.x,k),y:lerp(f.y,T.y,k),sc:lerp(f.sc,T.sc,k),op:lerp(f.op,T.op,ou)})});
  if(done)hoAnim=null;else __w.requestAnimationFrame(step)})(t0)}
function hoPlace(final,instant){hoBuild();if(!instant&&hoAnim){hoAnim.to=hoTargets(final);return}
 hoAnim=null;hoTargets(final).forEach((s,i)=>hoSet(ORD()[i],s));if(final)hoSettle=0}
/* 12-05 ① 对话量出来：1440 宽有时人群标签差 3px —— 量宽度时 Inter / BLC 字体还没装好。字体装好后如果已经摆过，按新宽度重摆一次（正在落就改终点） */
let hoSettle=0;__w.hoBusy=()=>hoOn&&performance.now()<hoSettle;
Promise.allSettled([__d.fonts.load('800 15px HoInter'),__d.fonts.load('400 44px BLC_fd750')]).then(()=>{   /* 本机没装 Inter 时 HoInter 会加载失败（退成 Arial，① 也一样），不算错 */if(hoEls&&hoOn)hoPlace(true,!hoAnim)});
function dropGenZ(on){hoBuild();
 if(!on){if(!hoOn)return;hoOn=false;hoRun(false);return}
 if(hoOn)return;hoOn=true;if(!hoAnim)hoPlace(false,true);hoRun(true)}
/* 进 ① 以后往下滑，这些标签再慢慢淡出；回到交接那一屏又出来 */
F[2].addEventListener('load',()=>{const w=F[2].contentWindow;w.addEventListener('scroll',()=>{if(mode!=='big'||!hoEls)return;hoBox.style.opacity=Math.max(0,1-w.scrollY/220)},{passive:true})});
/* 12-07 她：「SWOT 到三个 audience 不是很顺畅」→ 量到原来是滚多少走多少，鼠标滚一格跳 12%，要滚 9 格。改成滚一下自己放完（1.1 秒），中途反着滚就倒回去 */
let pRaf=0,pTo=0;
function runProg(to){__w.cancelAnimationFrame(pRaf);mode='scrub';pTo=to;const f=prog,t0=performance.now(),D=Math.max(300,1100*Math.abs(to-f));
 (function st(now){const t=Math.max(0,Math.min(1,(now-t0)/D));if(t<1){setProg(Math.min(.999,Math.max(.001,f+(to-f)*t)));pRaf=__w.requestAnimationFrame(st)}else setProg(to)})(t0)}
/* 整站从 ① 退回来：换过来的同一下就接着往回走一步，不停在一样的画面上 */
__w.addEventListener('message',e=>{if(e.data&&e.data.blBack&&mode==='crowd')try{W(1).setStep(3)}catch(x){}});
let swLast=0,swDir=0,swTopSince=1;
F[0].addEventListener('load',()=>{const w=F[0].contentWindow;w.addEventListener('scroll',()=>{swTopSince=w.scrollY<=2?(swTopSince||performance.now()):0},{passive:true})});
function wheel(i,dy,g){const w=W(i),now=performance.now();
 /* 12-03 块间转场：SWOT 已在最顶上（第一步）、又新往上滚一下 → 交还给整站，回「我们是谁」。
    惯性不算：两次滚轮隔 180ms 以上或换方向才算新的一下；刚滑回顶上的 0.25 秒内也不算 */
 const fresh=g!==undefined?g!==0:now-swLast>180||Math.sign(dy)!==swDir;swLast=now;swDir=Math.sign(dy);
 if(mode==='swot'&&i===0){
  if(dy<0&&fresh&&w.scrollY<=2&&swTopSince&&now-swTopSince>250&&__w.top!==__w){__w.top.postMessage({bl:'prev'},'*');return}}
 if(mode==='swot'&&i===0&&dy>0&&w.scrollY+w.innerHeight>=w.document.documentElement.scrollHeight-2){if(fresh)runProg(1);return}
 if(mode==='scrub'){const to=dy>0?1:0;if(fresh&&to!==pTo)runProg(to);return}
 if(mode==='crowd'&&i===1&&dy<0&&now>cool&&W(1).crowdState&&W(1).crowdState()===0){if(fresh)runProg(0);return}
 if(mode==='big'&&i===2&&dy<0&&now>cool&&w.scrollY<=0)backCrowd()}
F[1].addEventListener('load',()=>{if(mode==='swot')W(1).__active=false});
F.forEach((f,i)=>f.addEventListener('load',()=>{const w=f.contentWindow;
 w.addEventListener('wheel',e=>{if(mode==='scrub')e.preventDefault();const G=__w.top.blSwipe;wheel(i,e.deltaY,G?G(e):undefined)},{passive:false});
 w.addEventListener('keydown',e=>{const d=['ArrowDown','PageDown',' '].includes(e.key)?1:['ArrowUp','PageUp'].includes(e.key)?-1:0;if(d)wheel(i,d*300)})}));
const QP=new URLSearchParams(__w.location.search).get('p');
if(new URLSearchParams(__w.location.search).get('stk')==='b'){__d.documentElement.classList.add('stkB');F[1].addEventListener('load',()=>F[1].contentDocument.documentElement.classList.add('stkB'))}
if(QP!==null)__w.addEventListener('load',()=>__w.setTimeout(()=>{const w=W(0);w.scrollTo(0,w.document.documentElement.scrollHeight);__w.setTimeout(()=>{if(+QP===0)return;mode='scrub';setProg(+QP)},900)},1500));

}};
