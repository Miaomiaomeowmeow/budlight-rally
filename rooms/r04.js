// 自动生成，别手改：源文件是 part2/草图/crowd.html，改完源文件重新跑搬家程序
ROOMS["part2/草图/crowd.html"]={base:"part2/草图/",ha:{},ba:{},css:"/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */  /* 12-02 她：数字换 Anton，字母不变 */\n*{box-sizing:border-box;margin:0;padding:0}\nv-html,v-body{background:#003DA5}\nv-html,v-body{height:100%;overflow:hidden}\nv-body{font-family:Inter_51208,Helvetica,Arial,sans-serif;color:#fff}\n.stage{position:sticky;top:0;height:calc(100 * var(--vh));overflow:hidden}\n.scr{position:absolute;left:0;top:0;transform-origin:0 0}\n#can3d{position:absolute;left:0;top:0;pointer-events:none;z-index:2}\n.lay-b .rows{z-index:3}\n.rows{position:absolute;left:56px;top:50%;transform:translateY(-50%);z-index:3}\n.kick{margin:0 0 14px 2px;font:400 26px/1 BLC_fd750;letter-spacing:.3px;text-transform:uppercase;color:#fff}\n.kick i{font-style:normal;color:#7fd8f2}\n.kick span{display:inline-block;transition:color .3s,transform .3s}\n.kick span.hit,.why2.hit,.line.hit .w{color:#9fd8f2!important}\n.why2{font:700 14px/1.35 Inter_51208;color:#fff;margin-top:6px;max-width:560px;transition:color .3s}\n.why2 b{font:800 10.5px Inter_51208;letter-spacing:2px;text-transform:uppercase;color:#7fd8f2;margin-right:8px}\n.row{margin-top:30px;position:relative}\n.kick{margin-bottom:66px!important}   /* 12-03 她：标签都正着；Trend 的标签离 PARTY 远一点，贴紧自己那一行 */\n.sw{position:relative}\n/* SWOT 推出来的结论贴纸（12-01 她：主语是 Bud Light，写「需要什么」，不是把数字再说一遍） */\n.stk{position:absolute;left:0;font:800 12px/1 Inter_51208;font-style:normal;letter-spacing:0;text-transform:none;white-space:nowrap;background:#9fd8f2;color:#003DA5;padding:6px 9px;border-radius:2px;box-shadow:none;rotate:0deg!important;transition:opacity .3s}\n/* 12-01 她：结论贴纸不能跟照片上的对话气泡（白底圆角）一样。A = 跟连线同色的浅蓝方角标签（默认）；B = 浅蓝虚线框、透明底 */\n.stkB .stk{background:transparent;color:#9fd8f2;border:1.5px dashed #9fd8f2;padding:5px 8px}\n.stk.side{left:calc(100% + 14px);top:50%;translate:0 -50%;rotate:0deg}\n.stk.rs{top:-26px;left:-4px;rotate:0deg;z-index:2}\n#lk{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:3;transition:opacity .3s}\n#lk path{fill:none;stroke:#9fd8f2;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.85}\n.hideStk .stk,.hideStk #lk{opacity:0!important}\n/* 12-04 她：在全程 / 整站里贴纸从头到尾用外层那一套，这里的只当位置记号，永远不显示；单独打开本页还是显示自己的 */\n.extStk .stk{opacity:0!important;transition:none!important}\n.stks{position:absolute;top:-26px;left:-4px;display:flex;gap:12px;rotate:0deg;z-index:2}.stks .stk{position:static}   /* 12-03 她：标签叠标签 */\n.ho #lk,#scr:not(.ov) #lk{opacity:0}\n/* 12-02 她：不要连线；贴纸该是哪里的就放哪里，全部一个方向（都在字的上面） */\n#lk{display:none}\n/* 一上来三群人并排（一样大、都是实心），再一个个展开 */\n.ov .row .w{color:#fff;-webkit-text-stroke-color:transparent}\n.ov .row .ph{opacity:1;filter:none}\n.line{display:flex;align-items:center;gap:14px;white-space:nowrap}\n.w{font:400 50px/0.86 BLC_fd750;text-transform:uppercase;letter-spacing:.3px;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.45);transition:font-size .45s cubic-bezier(.2,.8,.2,1),color .3s,-webkit-text-stroke-color .3s}\n.ph{flex:none;width:76px;height:42px;border-radius:40px;background:center/cover;filter:grayscale(.4);opacity:.45;transition:width .45s cubic-bezier(.2,.8,.2,1),height .45s cubic-bezier(.2,.8,.2,1),opacity .3s,filter .3s}\n.det{max-height:0;overflow:hidden;opacity:0;transition:max-height .45s cubic-bezier(.2,.8,.2,1),opacity .3s,margin .45s}\n.who{font:700 17px/1.35 Inter_51208;color:#7fd8f2;max-width:520px}\n.why{display:flex;gap:28px;align-items:stretch;margin-top:14px;max-width:600px}\n.why .t{flex:1;font:600 14px/1.45 Inter_51208;border-left:2px solid rgba(255,255,255,.35);padding-left:12px}\n.why .t small{display:block;font:800 10.5px Inter_51208;letter-spacing:2px;text-transform:uppercase;color:#7fd8f2;margin-bottom:4px}\n.fact{flex:1;display:flex;align-items:center;gap:12px}\n.fact b{font:800 40px/1 Inter_51208;letter-spacing:-.04em;white-space:nowrap}\n.fact b small{font-size:.5em;letter-spacing:0;margin-left:1px}\n.fact span{font:600 13px/1.35 Inter_51208;opacity:.9}\n.row.on .w{font-size:var(--fs,96px);color:#fff;-webkit-text-stroke-color:transparent}\n.row.on .ph{width:150px;height:84px;opacity:1;filter:none}\n.row.on .det{max-height:240px;opacity:1;margin:14px 0 26px}\n.probe .w,.probe .ph{transition:none!important}\n.ph{position:relative}\n.ph em{position:absolute;font-style:normal;opacity:0;transform:scale(.6);transition:opacity .3s .15s,transform .35s .15s cubic-bezier(.3,1.6,.5,1);pointer-events:none;white-space:nowrap}\n.row.on .ph em{opacity:1;transform:none}\n.bub{right:-30px;top:-22px;background:#fff;color:#003DA5;font:800 12px Inter_51208;padding:7px 11px;border-radius:14px 14px 14px 3px;box-shadow:0 6px 16px rgba(0,20,70,.3)}\n.bub.low{right:-170px;top:auto;bottom:-14px}   /* 12-03 她：标签盖住了气泡 → 气泡挪到照片右下角 */\n.tagp{right:-14px;top:-12px;background:#fff;color:#d6202f;font:800 15px Inter_51208;padding:5px 10px 5px 16px;border-radius:4px 10px 10px 4px;transform-origin:left;box-shadow:0 6px 16px rgba(0,20,70,.3);rotate:8deg}\n.tagp::before{content:'';position:absolute;left:5px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:#003DA5}\n.rows{transition:opacity .45s,translate .6s cubic-bezier(.2,.8,.2,1)}\n.ho .rows{opacity:0;translate:0 -60px;pointer-events:none;transition:translate .6s cubic-bezier(.2,.8,.2,1)}   /* 12-05：交接时透明度只跟脚本的 tw.ho 走（CSS 过渡再追一层会拖到 1.2 秒，标签都落定了客群的字和小贴纸还半透明挂着） */\n/* 交给 ① Big Idea：最后一步变成 ① 第一屏的样子（底色 #eef1f5、两行蓝色大字、罐子从底下正中露出来） */\n/* 12-05 她：「不是刷新了一页」→ 浅色底整屏柔和淡入（原来从下往上硬切扫上来，扫到一半把 YOUR CAN 切两半）；两行大字也是淡入 + 轻轻上移，不从遮罩里升 */\n#hoBg{position:absolute;inset:0;background:#eef1f5;opacity:0;transition:opacity .65s cubic-bezier(.4,0,.2,1);z-index:1}\n.ho #hoBg{opacity:1}\n#hoBig{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;z-index:3;pointer-events:none}\n#hoBig .ln{line-height:.86;padding-top:.04em}\n#hoBig .ln span{display:block;font-synthesis:none;font:700 var(--hofs,150px)/.86 BLC_fd750;color:#003DA5;text-transform:uppercase;opacity:0;transform:translateY(.12em);transition:opacity .5s cubic-bezier(.4,0,.2,1),transform .7s cubic-bezier(.2,.8,.2,1)}\n.ho #hoBig .ln span{opacity:1;transform:none;transition-delay:.2s}\n.ho #hoBig .ln+.ln span{transition-delay:.28s}\n.hint{position:fixed;bottom:12px;right:18px;font:700 11px Inter_51208;letter-spacing:2px;opacity:.55;text-transform:uppercase;transition:opacity .3s}\n\n",html:"\n<div class=\"stage\"><div class=\"scr\" id=\"scr\">\n <div id=\"hoBg\"></div>\n <canvas id=\"can3d\"></canvas>\n <div id=\"hoBig\"><div class=\"ln\"><span>Your can.</span></div><div class=\"ln\"><span>Your crew.</span></div></div>\n <svg id=\"lk\"><path id=\"lkGen\"/><path id=\"lkParty\"/></svg>\n <div class=\"rows\" id=\"rows\">\n  <div class=\"kick\"><span id=\"tGen\" class=\"sw\">Gen Z<em class=\"stk\" id=\"sk1\" style=\"bottom:calc(100% + 40px)\">Needs to grow again</em><em class=\"stk\" id=\"sk2\" style=\"bottom:calc(100% + 10px)\">Needs to win Gen Z</em></span> <i>×</i> <span id=\"tParty\" class=\"sw\">Party<em class=\"stk\" id=\"sk3\" style=\"bottom:calc(100% + 40px)\">Looking for a new occasion</em><em class=\"stk\" id=\"sk6\" style=\"bottom:calc(100% + 10px)\">Can own young friends' get-togethers</em></span></div>\n  <div class=\"row\"><span class=\"stks\"><em class=\"stk\" id=\"sk4\">Needs someone talking about it</em><em class=\"stk\" id=\"sk7\">Needs a new product that works</em></span>\n   <div class=\"line\"><span class=\"w\">Trend-</span><i class=\"ph\" style=\"background-image:url(__R__/part2/草图/img/sm/crowd/trend-7676432.jpg);background-position:70% 40%\"><em class=\"bub low\">Wait, I have to post this!</em></i><span class=\"w\">Followers</span></div>\n   <div class=\"det\"><div class=\"who\">Love trying new things, then posting them.</div><div class=\"why2\" id=\"why1\"><b>Why them</b>Bud Light needs someone talking about it, and they love to post.</div>\n    <div class=\"why\"><div class=\"t\"><small>Why not now</small>Non-alc beer feels boring. There's no reason to pick one up.</div>\n     <div class=\"fact\"><b>37<small>%</small></b><span>of non-alc beer drinkers buy it to try something new</span></div></div></div>\n  </div>\n  <div class=\"row\">\n   <div class=\"line\"><span class=\"w\">Social-Pressure</span><i class=\"ph\" style=\"background-image:url(__R__/part2/草图/img/sm/crowd/sipper-10578906.jpg);background-position:55% 40%\"><em class=\"bub\">Why aren't you drinking?</em></i><span class=\"w\">Sippers</span></div>\n   <div class=\"det\"><div class=\"who\">Drink a little or not at all, and dread “why aren't you drinking?”</div><div class=\"why2\" id=\"why2\"><b>Why them</b>Bud Light is looking for a new occasion, and parties are still open.</div>\n    <div class=\"why\"><div class=\"t\"><small>Why not now</small>Holding a non-alc can feels like announcing “I'm not drinking tonight.”</div>\n     <div class=\"fact\"><b>21<small>%</small></b><span>of Gen Z have hidden that they were drinking non- or low-alc</span></div></div></div>\n  </div>\n  <div class=\"row\"><em class=\"stk rs\" id=\"sk5\">Needs a price that feels worth it</em>\n   <div class=\"line\"><span class=\"w\">Price-</span><i class=\"ph\" style=\"background-image:url(__R__/part2/草图/img/sm/crowd/price-5242826.jpg);background-position:45% 30%\"><em class=\"tagp\">$$$</em></i><span class=\"w\">Sensitive</span></div>\n   <div class=\"det\"><div class=\"who\">Open to trying non-alc, but it doesn't feel worth it.</div>\n    <div class=\"why\"><div class=\"t\"><small>Why not now</small>Non-alc beer often costs more than regular beer.</div>\n     <div class=\"fact\"><b>52<small>%</small></b><span>of US shoppers say non-alc isn't worth the price</span></div></div></div>\n  </div>\n </div>\n</div></div>\n<div class=\"hint\">scroll ↓</div>\n\n\n\n",
run(__w,__d,__u,__imp,__mod,__meta){
;Object.defineProperties(__w,{"scr":{configurable:true,enumerable:true,get(){return scr},set(__v){}},"rows":{configurable:true,enumerable:true,get(){return rows},set(__v){}},"TW":{configurable:true,enumerable:true,get(){return TW},set(__v){TW=__v}},"TH":{configurable:true,enumerable:true,get(){return TH},set(__v){TH=__v}},"shown":{configurable:true,enumerable:true,get(){return shown},set(__v){shown=__v}},"cur":{configurable:true,enumerable:true,get(){return cur},set(__v){cur=__v}},"sizeRows":{configurable:true,enumerable:true,get(){return sizeRows},set(__v){sizeRows=__v}},"S":{configurable:true,enumerable:true,get(){return S},set(__v){S=__v}},"fit":{configurable:true,enumerable:true,get(){return fit},set(__v){fit=__v}},"sm":{configurable:true,enumerable:true,get(){return sm},set(__v){}},"ease":{configurable:true,enumerable:true,get(){return ease},set(__v){}},"k":{configurable:true,enumerable:true,get(){return k},set(__v){k=__v}},"cy0":{configurable:true,enumerable:true,get(){return cy0},set(__v){cy0=__v}},"tw":{configurable:true,enumerable:true,get(){return tw},set(__v){}},"go":{configurable:true,enumerable:true,get(){return go},set(__v){go=__v}},"tick":{configurable:true,enumerable:true,get(){return tick},set(__v){tick=__v}},"setStep":{configurable:true,enumerable:true,get(){return setStep},set(__v){setStep=__v}},"show":{configurable:true,enumerable:true,get(){return show},set(__v){show=__v}},"draw":{configurable:true,enumerable:true,get(){return draw},set(__v){draw=__v}},"LAY":{configurable:true,enumerable:true,get(){return LAY},set(__v){}},"pose":{configurable:true,enumerable:true,get(){return pose},set(__v){pose=__v}},"drawLinks":{configurable:true,enumerable:true,get(){return drawLinks},set(__v){drawLinks=__v}},"lastW":{configurable:true,enumerable:true,get(){return lastW},set(__v){lastW=__v}},"lastDir":{configurable:true,enumerable:true,get(){return lastDir},set(__v){lastDir=__v}},"coolUntil":{configurable:true,enumerable:true,get(){return coolUntil},set(__v){coolUntil=__v}},"ty0":{configurable:true,enumerable:true,get(){return ty0},set(__v){ty0=__v}},"q":{configurable:true,enumerable:true,get(){return q},set(__v){}}});

const scr=__d.getElementById('scr'),rows=[...__d.querySelectorAll('.row')];
let TW=1120,TH=630,shown=-1,cur=0;
/* 每行实心时的字号：按左边 60% 的宽度算，放得下就 96px */
function sizeRows(){const av=TW*.6-56;rows.forEach(r=>{r.classList.add('probe');const on=r.classList.contains('on');r.classList.remove('on');
  const ws=[...r.querySelectorAll('.w')];ws.forEach(w=>w.style.fontSize='100px');const tw=ws.reduce((a,w)=>a+w.getBoundingClientRect().width,0)/S;ws.forEach(w=>w.style.fontSize='');
  r.style.setProperty('--fs',Math.min(96,100*(av-150-28)/tw)+'px');if(on)r.classList.add('on');r.offsetWidth;r.classList.remove('probe')})}
let S=1;
function fit(){S=Math.min(__w.innerWidth/1120,__w.innerHeight/630);TW=__w.innerWidth/S;TH=__w.innerHeight/S;scr.style.width=TW+'px';scr.style.height=TH+'px';scr.style.transform=`scale(${S})`;__w.resize3D&&__w.resize3D(TW,TH);sizeRows();scr.style.setProperty('--hofs',Math.min(300,Math.max(90,Math.min(__w.innerWidth*.155,__w.innerHeight*.309)))/S+'px');draw()}
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const ease=t=>1-Math.pow(1-t,3);
/* 一次滚轮 = 走一群人（JS 接管，不靠原生滚动，照 fullPage.js 的做法）；三群人走完罐子一共转一圈（每步半圈，0.7 秒） */
let k=0,cy0=null;
const tw={intro:{v:0,f:0,t:1,t0:0,d:900},turn:{v:0,f:0,t:0,t0:0,d:700},ho:{v:0,f:0,t:0,t0:0,d:900}};
function go(o,to,d){o.f=o.v;o.t=to;o.t0=performance.now();if(d)o.d=d}
function tick(o,now){const u=Math.max(0,Math.min(1,(now-o.t0)/o.d));o.v=o.f+(o.t-o.f)*(o===tw.intro?u:ease(u))}
function setStep(n){if(performance.now()<coolUntil)return false;
 /* 12-05：交接屏的标签还在飞，先不翻到 ①（这一下吃掉，不攒着）；落定后下一下才翻，免得 ① 的标签已在终点、这边还在半路 */
 if(n>4&&__w.parent!==__w){try{if(__w.parent.hoBusy&&__w.parent.hoBusy())return false}catch(e){}}
 if(n>4||n<0){if(__w.parent!==__w&&n>4)__w.parent.postMessage('crowd-next','*');
  /* 整站 start.html：最后一步还往下 / 第一步还往上 → 交还滚动（总对话 12-01 要求） */
  if(__w.top!==__w&&!__w.__scrub)__w.top.postMessage({bl:n>4?'next':'prev'},'*');return false}   /* 在「全程」页里：滚出头 / 尾就交给前后两块 */
 if(n===k)return false;
 if(__w.parent!==__w)__w.parent.postMessage({crowdK:n},'*');go(tw.turn,Math.max(0,Math.min(n,3)-1)/2);go(tw.ho,n===4?1:0);k=n;show();return true}
function show(){rows.forEach((r,i)=>r.classList.toggle('on',i===k-1));scr.classList.toggle('ov',k===0);scr.classList.toggle('ho',k===4);__d.querySelector('.hint').style.opacity=k===0?.55:0}
function draw(){show()}
const LAY=new URLSearchParams(__w.location.search).get('lay')||'b';
function pose(now){tick(tw.intro,now);tick(tw.turn,now);tick(tw.ho,now);
 const a=sm(0,.7,tw.intro.v),up=sm(.55,1,tw.intro.v);
 let cx,cy,Z,sc;
 if(LAY==='b'){cx=TW*.84+Math.max(0,TH-TW*9/16)*.5;cy=TH*.6;Z=30;sc=.95}   /* 12-08 屏幕偏方时罐子跟着高度变大，往右让一点，不压 FOLLOWERS / SIPPERS 的最后一个字母 */
 else if(LAY==='c'){const ln=rows[Math.max(0,Math.min(k,3)-1)].querySelector('.line').getBoundingClientRect();const ty=(ln.top+ln.height/2)/S;cy0=cy0===null?ty:cy0+(ty-cy0)*.18;cx=TW*.8;cy=cy0;Z=62;sc=.5}
 else{cx=TW*.8;cy=TH*.54;Z=12;sc=.66}
 /* 开头接 SWOT：罐子从 SWOT 最后一屏的位置出发（小罐斜躺在十字中心左上，跟 SWOT 页一样：中心 −(60+半径)、角度 225°、长 88），边滚边变大，到右边的位置 */
 const iv=tw.intro.v,e=iv<.5?4*iv*iv*iv:1-Math.pow(-2*iv+2,3)/2,s0x=__w.__rowsShown?TW+320:TW/2-59.4,s0y=__w.__rowsShown?TH*.62:TH/2-59.4,s0=__w.__rowsShown?sc:88/TH;   /* 全程页里前面是逻辑网：罐子从右边屏幕外滚进来，不压字 */
 let x=s0x+(cx-s0x)*e,y=s0y+(cy-s0y)*e,ang=(__w.__rowsShown?-(90+Z):-135)+(-(90+Z)-(__w.__rowsShown?-(90+Z):-135))*e;sc=s0+(sc-s0)*e;const spin=(1-e)*(__w.__rowsShown?-4:-1.6)+tw.turn.v*Math.PI*2;   /* 从 SWOT 滑过来只转约四分之一圈（原来 -9 ≈ 一圈半，她说转太多） */
 __d.getElementById('rows').style.opacity=(__w.__rowsShown?1:sm(.42,.78,tw.intro.v))*(1-tw.ho.v);
 /* 交给 ①：罐子摆正、右斜 10 度、高 0.74 屏，中心在屏幕下面 0.35 屏（跟 ① 第一屏一样） */
 const h=tw.ho.v;if(h>0){x+=(TW/2-x)*h;y+=(TH*1.5-y)*h;ang+=(-80-ang)*h;sc+=(.74-sc)*h}
 __w.place3D&&__w.place3D(x,y,ang,spin,sc)}
/* 连线（12-01 她：哪个连到哪个要看得出）：GEN Z → 三群人都是 Gen Z（左边一条竖线分到每一行）；PARTY 的贴纸 → Social-Pressure Sippers（从右边绕下去） */
function drawLinks(){const R=e=>{const b=e.getBoundingClientRect();return {l:b.left/S,r:b.right/S,t:b.top/S,b:b.bottom/S,y:(b.top+b.bottom)/2/S}};
 const g=R(__d.getElementById('tGen')),lines=rows.map(r=>R(r.querySelector('.line'))),X=Math.min(...lines.map(L=>L.l))-26;
 // GEN Z：从字的左边出来，一条竖线，分到三行（像目录树，不绕弯）
 let d=`M${g.l-8} ${g.y}L${X} ${g.y}L${X} ${lines[2].y}`;
 lines.forEach(L=>{d+=`M${X} ${L.y}L${L.l-10} ${L.y}`});__d.getElementById('lkGen').setAttribute('d',d);
 // PARTY 的贴纸 → Sippers：只按这两样的位置算，直角两折，不跟着别的行变
 const s3=R(__d.getElementById('sk3')),sp=lines[1],XR=Math.max(s3.r,sp.r)+22;
 __d.getElementById('lkParty').setAttribute('d',`M${s3.r+4} ${s3.y}L${XR} ${s3.y}L${XR} ${sp.y}L${sp.r+10} ${sp.y}M${sp.r+16} ${sp.y-5}L${sp.r+10} ${sp.y}L${sp.r+16} ${sp.y+5}`)}
/* 12-04 整站卡顿的根子：客群页看不见时罐子每秒照样画 60 次，显卡被占满。全程页告诉我现在轮不轮到我（__active）；轮到了也只在罐子真的变了才画 */
(function loop(now){if(__w.__active!==false)pose(now||performance.now());__w.requestAnimationFrame(loop)})();
/* 滚轮：间隔超过 180ms 或换方向才算新的一次 */
let lastW=0,lastDir=0,coolUntil=0;
/* 全程页切进来时调用：from='top' 从 SWOT 下来（罐子从 SWOT 结尾的位置滚出来）；from='bottom' 从 Big Idea 退回来（停在交接那一屏） */
/* 全程页「滑多少走多少」：外面直接给 0～1 的进度（罐子从 SWOT 的位置到右边、三行淡入），这时自己不接滚轮 */
__w.crowdScrub=v=>{__w.__scrub=v<1;k=0;tw.turn.v=tw.turn.f=tw.turn.t=0;tw.ho.v=tw.ho.f=tw.ho.t=0;tw.intro.v=tw.intro.f=tw.intro.t=v;show();if(v>=1){coolUntil=performance.now()+500;lastW=performance.now()}};
__w.crowdState=()=>k;
__w.crowdEnter=from=>{coolUntil=performance.now()+700;lastW=performance.now();
 if(from==='top'){k=0;tw.turn.v=tw.turn.f=tw.turn.t=0;tw.ho.v=tw.ho.f=tw.ho.t=0;tw.intro.v=0;go(tw.intro,1,1100)}
 else{k=4;tw.intro.v=tw.intro.f=tw.intro.t=1;tw.turn.v=tw.turn.f=tw.turn.t=1;tw.ho.v=tw.ho.f=tw.ho.t=1}
 show()};
__w.addEventListener('wheel',e=>{e.preventDefault();if(__w.__scrub)return;const dir=Math.sign(e.deltaY),now=performance.now();if(!dir)return;
 const G=__w.top.blSwipe,fresh=G?G(e):now-lastW>180||dir!==lastDir;lastW=now;lastDir=dir;if(fresh)setStep(k+dir)},{passive:false});
__w.addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();setStep(k+1)}else if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();setStep(k-1)}});
let ty0=null;__w.addEventListener('touchstart',e=>{ty0=e.touches[0].clientY},{passive:true});
__w.addEventListener('touchend',e=>{if(ty0===null||__w.top.blSwipe)return;const d=ty0-e.changedTouches[0].clientY;if(Math.abs(d)>40)setStep(k+Math.sign(d));ty0=null},{passive:true});
const q=new URLSearchParams(__w.location.search).get('s');
__w.redraw=()=>fit();
__w.addEventListener('resize',fit);
__d.fonts.ready.then(()=>{
 if(q!==null&&(+q===4||+q===5||+q===7)){tw.intro.d=1e9;tw.intro.f=tw.intro.v=+q===7?0:+q===4?.35:.75;tw.intro.t=tw.intro.v}   /* 截图用：罐子滚进来的中途 */
 else if(q!==null&&+q===6){k=4;tw.intro.v=tw.intro.f=1;tw.turn.v=tw.turn.f=tw.turn.t=1;tw.ho.v=tw.ho.f=tw.ho.t=1}
 else if(q!==null){k=Math.min(3,Math.max(0,+q));tw.intro.v=tw.intro.f=1;tw.turn.v=tw.turn.f=tw.turn.t=Math.max(0,k-1)/2}   /* ?s=0 三群并排，1–3 展开第几群 */
 else go(tw.intro,1,1100);
 fit()});

/* GEN Z 和 PARTY 头上各有两张贴纸：把 × 两边撑开，PARTY 的贴纸才不会压到 GEN Z 的贴纸上 */
__d.fonts.ready.then(()=>{const g=__d.getElementById('tGen'),p=__d.getElementById('tParty'),x=g.parentNode.querySelector('i');
 const gr=g.offsetLeft+Math.max(__w.sk1.offsetWidth,__w.sk2.offsetWidth)+16,need=gr-p.offsetLeft;if(need>0)x.style.margin=`0 ${need/2+4}px`});
if(new URLSearchParams(__w.location.search).get('stk')==='b')__d.documentElement.classList.add('stkB');


;__mod(async()=>{"use strict";

/* 跟 SWOT 页同一个 3D Rally 银白罐 */
const THREE=await __imp('three');
const {RoomEnvironment}=await __imp('../../lib/RoomEnvironment.js');
const {GLTFLoader}=await __imp('../../lib/loaders/GLTFLoader.js');
let W=1120,H=630;const cv=__d.getElementById('can3d');
const PHONE=(__w.top.BLK||1)<.65;   /* 12-26 手机闪退：手机上画布和贴图按屏幕实际大小来，电脑不变 */
const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(PHONE?1:Math.min(__w.devicePixelRatio*1.15,2));r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=1.2;
const scene=new THREE.Scene(),pm=new THREE.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.9;
const key=new THREE.DirectionalLight(0xffffff,1.2);key.position.set(-3,3,5);scene.add(key);
const FOV=22,cam=new THREE.PerspectiveCamera(FOV,W/H,10,20000);function camFit(){const d=(H/2)/Math.tan(FOV/2*Math.PI/180);cam.aspect=W/H;cam.position.set(W/2,-H/2,d);cam.lookAt(W/2,-H/2,0);cam.updateProjectionMatrix()}camFit();
const img=new __w.Image();img.src='../../part5-广告/草图/blender/RALLY-col.png';await img.decode();
const c2=__d.createElement('canvas');c2.width=PHONE?1365:img.width;c2.height=PHONE?753:img.height;const g2=c2.getContext('2d');g2.drawImage(img,0,0,c2.width,c2.height);if(PHONE)img.src='';
/* 12-24 她：「明明是同一个罐子，为什么换了一页就换了」→ 罐身不再遮掉 YOUR CAN.，打光和材质用后面各章同一套（转场试验/seams.js） */
const col=new THREE.CanvasTexture(c2);col.flipY=false;col.colorSpace=THREE.SRGBColorSpace;col.anisotropy=8;
const orm=await new THREE.TextureLoader().loadAsync(__u('../../assets/tex/OG-orm.webp'));orm.flipY=false;
const gl=await new GLTFLoader().loadAsync(__u('../../assets/glb/can-web.glb'));
const mat=new THREE.MeshPhysicalMaterial({map:col,roughnessMap:orm,metalnessMap:orm,roughness:1,metalness:1,clearcoat:.8,clearcoatRoughness:.08});
const neck=new THREE.MeshPhysicalMaterial({map:col,metalnessMap:orm,roughness:1,metalness:1});
const root=gl.scene;root.traverse(o=>{if(o.isMesh&&/^label/.test(o.name))o.material=mat;else if(o.isMesh&&/^neck/.test(o.name))o.material=neck});
const box=new THREE.Box3().setFromObject(root),ctr=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());root.position.sub(ctr);
const spinG=new THREE.Group();spinG.add(root);const tilt=new THREE.Group();tilt.add(spinG);tilt.rotation.x=.12;const g=new THREE.Group();g.add(tilt);scene.add(g);
let RAD=1;
let lastPK='';__w.place3D=(x,y,ang,dist,sc=.62)=>{const pk=[x,y,ang,dist,sc,W,H].map(v=>Math.round(v*100)).join(',');if(pk===lastPK)return;lastPK=pk;const LEN=H*sc;spinG.scale.setScalar(LEN/size.y);RAD=size.x/2*LEN/size.y;
 g.position.set(x,-y,0);g.rotation.z=-(ang+90)*Math.PI/180;spinG.rotation.y=dist;r.render(scene,cam)};
__w.resize3D=(w,h)=>{W=w;H=h;r.setSize(w,h,false);cv.style.width=w+'px';cv.style.height=h+'px';camFit()};
/* 12-04 卡顿：罐子第一次画要现场编译显卡程序，主线程卡 266ms → 加载时就先编译、画一次（看不见） */
r.compile(scene,cam);r.render(scene,cam);
__w.redraw&&__w.redraw();

});
}};
