// 自动生成，别手改：源文件是 part3-KPI/结尾.html，改完源文件重新跑搬家程序
ROOMS["part3-KPI/结尾.html"]={base:"part3-KPI/",ha:{"lang":"en"},ba:{},css:"/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n\n\n/* 结尾页（Six17 收尾）· 12-03 她：「那你是差不多做结尾吧」\n   照 11-29 草图 part7-风险结尾/草图/结尾v2-资料卡三步.png，资料卡换成开场现在那张 Rally 卡（开场试验/opening-c.html）\n   滚轮一下一步：0 开场那张 Rally 卡回来 → 1 卡上的字一项项翻新 → 2 点爱心：So… is that a yes? → 3 口号 + 谢谢 + 片尾名单 + Six17 署名\n   第一步还往上滚 → window.top.postMessage({bl:'prev'})；这是全站最后一块，不发 next。?step=N 直接停在第 N 步 */\nv-html[r]{--blue:#003DA5;--cyan:#00B5E2;--lime:#D9FF3F;--ease:cubic-bezier(.2,.8,.2,1)}\nv-html,v-body{margin:0;height:100%;overflow:hidden}\nv-body{background:#0b0b0d;color:#fff;font:600 14px Inter_51208,system-ui,sans-serif;-webkit-font-smoothing:antialiased}\n\n/* 顶上的 App 栏：跟开场一样 */\n.top{position:absolute;left:32px;right:32px;top:18px;display:flex;align-items:center;gap:8px;font:400 30px/1 Cond_9f39d;text-transform:uppercase}\n.top svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2}\n\n/* 资料卡：照开场海报卡（蓝底、照片贴左、字在右） */\n.card{position:absolute;left:16px;right:16px;top:64px;bottom:16px;border-radius:22px;background:var(--blue);overflow:hidden;transition:transform .45s var(--ease),opacity .3s}\n.bars{position:absolute;left:14px;right:14px;top:10px;display:flex;gap:6px}\n.bars i{flex:1;height:3px;border-radius:2px;background:#fff}\n.photo{position:absolute;left:3%;top:6%;bottom:6%;width:50%;border-radius:24px;border:6px solid #fff;background:url(\"开场试验/img/rally-real.jpg\") 34% 45%/cover;transform:rotate(-1.5deg);box-shadow:0 24px 60px rgba(0,0,0,.3)}\n.who{position:absolute;left:57%;right:4%;top:47%;transform:translateY(-50%)}\n.st{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;font:700 clamp(13px,calc(1.1 * var(--vw)),17px) Inter_51208;background:rgba(255,255,255,.18)}\n.st::before{content:\"\";width:6px;height:6px;border-radius:50%;background:#fff}\n.st.on{background:#fff;color:var(--blue)}.st.on::before{background:#2bd66b}\n.goal{margin-left:10px;font:800 11px Inter_51208;letter-spacing:.2em;color:var(--cyan);opacity:0;transition:opacity .3s}\n.goal.on{opacity:1}\n.name{font:400 clamp(56px,min(calc(5.6 * var(--vw)),calc(9 * var(--vh))),140px)/.88 Cond_9f39d;text-transform:uppercase;margin-top:12px}\n.name svg{display:inline-block;width:.42em;height:.42em;vertical-align:.12em;margin-left:.12em}\n.line{font:700 clamp(16px,min(calc(1.4 * var(--vw)),calc(2.1 * var(--vh))),28px) Inter_51208;margin-top:.7em}\n.chip{display:inline-block;margin-top:clamp(16px,calc(1.6 * var(--vw)),30px);background:#fff;color:var(--blue);border-radius:99px;font:400 clamp(20px,min(calc(1.9 * var(--vw)),calc(2.8 * var(--vh))),36px) Cond_9f39d;text-transform:uppercase;padding:.35em 1em .3em}\n/* 翻牌：一项一项翻过去换字 */\n.flip{display:inline-block;transform-origin:50% 60%}\n\n/* 底下那排按钮：跟开场一样 */\n.btns{position:absolute;left:50%;bottom:42px;transform:translateX(-50%);display:flex;align-items:center;gap:22px;transition:opacity .3s}\n.b{display:grid;place-items:center;border-radius:50%;background:#1d1d22;box-shadow:0 8px 24px rgba(0,0,0,.4);transition:transform .2s var(--ease),background .2s}\n.b.s{width:54px;height:54px}.b.m{width:74px;height:74px}\n.b svg{width:44%;height:44%;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}\n.b.nope svg{stroke:#ff4458}.b.like svg{stroke:#2bd66b;fill:#2bd66b}\n.b.back svg{stroke:#f5b748}.b.star svg{stroke:#3ca4ff;fill:#3ca4ff}.b.boost svg{stroke:#b25cff;fill:#b25cff}\n.b.like{cursor:pointer}.b.like:hover{transform:scale(1.08)}\nv-body.s1 .b.like{animation:beat 1.2s ease-in-out infinite}\n@keyframes beat{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}\nv-body.s2 .b.nope,v-body.s2 .b.back,v-body.s2 .b.star,v-body.s2 .b.boost{opacity:.25}\nv-body.s2 .b.like{background:#2bd66b}v-body.s2 .b.like svg{stroke:#fff;fill:#fff}\n\n/* LIKE 章 */\n.stamp{position:absolute;right:8%;top:10%;border:6px solid #2bd66b;color:#2bd66b;border-radius:14px;padding:4px 18px;font:400 clamp(60px,calc(6 * var(--vw)),110px)/1 Cond_9f39d;transform:rotate(14deg) scale(1.6);opacity:0;transition:transform .3s var(--ease),opacity .2s}\nv-body.s2 .stamp,v-body.s3 .stamp{opacity:1;transform:rotate(14deg) scale(1)}\n\n/* So… is that a yes? */\n.ask{position:absolute;left:50%;top:50%;width:min(calc(36 * var(--vw)),520px);padding:44px 40px 34px;border-radius:26px;background:#fff;color:var(--blue);text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.45);transform:translate(-50%,-44%) scale(.92);opacity:0;pointer-events:none;transition:transform .35s var(--ease),opacity .25s}\nv-body.s2 .ask{opacity:1;transform:translate(-50%,-50%);pointer-events:auto}\n.ask h2{margin:0;font:400 clamp(48px,calc(4.6 * var(--vw)),84px)/.9 Cond_9f39d;text-transform:uppercase}\n.ask p{margin:16px 0 22px;font:600 14px Inter_51208;opacity:.7}\n.ask button{all:unset;cursor:pointer;background:var(--blue);color:#fff;border-radius:99px;padding:12px 34px;font:400 24px Cond_9f39d;text-transform:uppercase;transition:transform .2s var(--ease)}\n.ask button:hover{transform:scale(1.05)}\n\n/* 最后一屏：口号 + 谢谢 + 片尾名单 + Six17 署名卡 */\n.end{position:absolute;inset:0;background:var(--blue);display:grid;grid-template-columns:1.35fr 1fr;align-items:center;gap:calc(5 * var(--vw));padding:0 calc(7 * var(--vw));clip-path:circle(0% at 50% calc(100% - 79px));transition:clip-path .5s cubic-bezier(.6,0,.2,1)}\nv-body.s3 .end{clip-path:circle(150% at 50% calc(100% - 79px))}\n.end h1{margin:0;font:400 clamp(80px,calc(9 * var(--vw)),170px)/.86 Cond_9f39d;text-transform:uppercase}\n.end h1 span{display:block;opacity:0;transform:translateY(30px);transition:opacity .3s,transform .4s var(--ease)}\n.end h1 em{font-style:normal;color:var(--cyan)}\nv-body.s3 .end h1 span{opacity:1;transform:none;transition-delay:.35s}\nv-body.s3 .end h1 span+span{transition-delay:.5s}\n.thx{margin:calc(4 * var(--vh)) 0 calc(3 * var(--vh));font:600 clamp(20px,calc(1.7 * var(--vw)),30px) Inter_51208;opacity:0;transition:opacity .3s .75s}\nv-body.s3 .thx{opacity:1}\n.crew{display:flex;gap:clamp(14px,calc(1.4 * var(--vw)),24px)}\n.crew div{text-align:center;font:600 13px Inter_51208;opacity:0;transform:translateY(12px);transition:opacity .25s,transform .3s var(--ease)}\nv-body.s3 .crew div{opacity:1;transform:none}\n.crew i{display:grid;place-items:center;width:clamp(56px,calc(4.6 * var(--vw)),76px);height:clamp(56px,calc(4.6 * var(--vw)),76px);margin:0 auto 8px;border-radius:50%;background:rgba(255,255,255,.16);font:400 26px Cond_9f39d;font-style:normal}\n.crew i img{width:50%;height:50%}\n.crew i.ai{background:#fff}\n.crew i.ph{background:#ddd center/cover no-repeat;box-shadow:0 0 0 3px #fff}\n.sig{background:#0E0E0E;border-radius:26px;padding:clamp(28px,calc(2.6 * var(--vw)),44px);opacity:0;transform:translateY(24px);transition:opacity .3s 1.4s,transform .4s 1.4s var(--ease)}\nv-body.s3 .sig{opacity:1;transform:none}\n.mark{display:flex;align-items:center;gap:16px;font:700 clamp(36px,calc(3 * var(--vw)),52px)/1 SG}\n.bub{position:relative;display:grid;place-items:center;width:64px;height:54px;border-radius:14px 14px 14px 4px;background:#000;color:var(--lime);font-size:30px}\n/* 角标 6：白圆，外圈跟卡片底色一样 → 看起来像气泡被咬掉一口（Six17 规矩） */\n.bub b{position:absolute;right:-11px;top:-13px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#fff;color:#0E0E0E;font-size:16px;box-shadow:0 0 0 5px #0E0E0E}\n.sig p{margin:26px 0 30px;font:600 clamp(15px,calc(1.2 * var(--vw)),19px)/1.7 Inter_51208;color:rgba(255,255,255,.8)}\n.again{all:unset;cursor:pointer;background:#fff;color:#0E0E0E;border-radius:99px;padding:12px 28px;font:400 26px Cond_9f39d;text-transform:uppercase;transition:transform .2s var(--ease)}\n.again:hover{transform:scale(1.05)}\n\n/* ===== 12-03 右边重做：不要黑盒子，三种给她挑 ===== */\n.sig{background:none;padding:0;display:flex;flex-direction:column;align-items:center;text-align:center}\n.sig .r{display:none}\nv-body[data-r=a] .ra,v-body[data-r=b] .rb,v-body[data-r=c] .rc{display:block}\n.by{margin:calc(3.4 * var(--vh)) 0 calc(3 * var(--vh));font:600 clamp(14px,calc(1.1 * var(--vw)),18px)/1.6 Inter_51208;color:rgba(255,255,255,.78)}\n.by b{display:block;font:400 clamp(30px,calc(2.6 * var(--vw)),46px)/1 Cond_9f39d;text-transform:uppercase;color:#fff;margin-bottom:8px}\n.again{background:#fff;color:var(--blue)}\n/* A：开场配对页那两个头像（Six17 + Rally），歪着叠在一起 = 首尾呼应 */\n.duo{display:flex}\n.av{position:relative;width:clamp(150px,calc(13 * var(--vw)),230px);aspect-ratio:1;border-radius:50%;border:5px solid #fff;box-shadow:0 18px 50px rgba(0,10,40,.45)}\n.av.six{background:#D9FF3F;display:grid;place-items:center;transform:rotate(-4deg);font-size:clamp(36px,calc(3.4 * var(--vw)),60px)}\n.av.bud{background:var(--blue) url(\"开场试验/img/rally-real-avatar.jpg\") center/cover;margin-left:-18px;transform:rotate(3deg)}\n.lg{position:relative;width:2.05em;height:1.7em;margin:.25em .15em 0 0;background:#0E0E0E;color:#D9FF3F;border-radius:.85em .85em .85em .2em;font:700 .95em/1.79em SG;letter-spacing:-.05em;text-align:center}\n.lg i{position:absolute;font:700 .526em/1.56em SG;right:-.64em;top:-.64em;width:1.56em;height:1.56em;border-radius:50%;background:#fff;color:#0E0E0E;font-style:normal;text-align:center;box-shadow:0 0 0 .24em #D9FF3F;letter-spacing:0}\n/* B：我们的罐子，Six17 像贴纸一样拍在罐身上 */\n.rb{position:relative}\n.rb .can{height:min(calc(46 * var(--vh)),430px);display:block;filter:drop-shadow(0 24px 40px rgba(0,10,40,.45))}\nv-body[data-r=b] .sig{margin-top:calc(8 * var(--vh))}   /* 12-03 她：罐子先往下、又说再上去一点点 */\n/* 12-03 她：罐子最好稍微斜一点；转得不丝滑 → 120 张（每张 3°）+ 相邻两张交叠淡入淡出 */\n.spinbox{position:relative;transform:rotate(-9deg);cursor:grab;touch-action:none;user-select:none}.spinbox.drag{cursor:grabbing}\n/* 12-03 她：照片转「还是很电影」（一格一格）→ 换成 ① 的 3D 罐子现场画（罐子demo/贴Six17.html?embed=1，iframe），每一帧一个新角度；\n   按住拖着转是 3D 页自己的（OrbitControls），松手 2.5 秒后接着自转。外面一圈 .clip 只留罐子那块大小，免得挡住下面的按钮；3D 装好之前先显示正面照片 */\n.spinbox{--ch:min(calc(46 * var(--vh)),430px)}\n.spinbox .can{filter:none;height:var(--ch)}\n.spinbox .clip{position:absolute;left:-20%;right:-20%;top:-6%;bottom:-6%;overflow:hidden;opacity:0;transition:opacity .2s}\n.spinbox.live .clip{opacity:1}.spinbox.live #spin0{visibility:hidden}\n.spinbox v-frame{position:absolute;left:50%;top:50%;width:calc(var(--ch) * 1.635);height:calc(var(--ch) * 1.744);transform:translate(-50%,-48.8%);border:0;background:transparent}\n.spinbox .shadow{position:absolute;left:12%;right:12%;bottom:-3%;height:9%;border-radius:50%;background:rgba(0,10,40,.45);filter:blur(14px)}\n.stk{position:absolute;right:-14%;top:36%;width:clamp(96px,calc(8 * var(--vw)),140px);aspect-ratio:1;border-radius:50%;background:#D9FF3F;border:5px solid #fff;display:grid;place-items:center;transform:rotate(12deg);box-shadow:0 10px 24px rgba(0,10,40,.35);font-size:clamp(24px,calc(2 * var(--vw)),36px)}\n/* C：不要框，只留 Six17 的标 + 一行署名 */\n.rc .mark{font-size:clamp(48px,calc(4.4 * var(--vw)),80px)}\n.rc .bub{width:1.25em;height:1.05em;font-size:.6em;border-radius:.26em .26em .26em .08em}\n.rc .bub b{right:-10px;top:-12px;width:24px;height:24px;font-size:14px;box-shadow:0 0 0 4px var(--blue)}\n/* 12-04 最后一屏鼠标拖出一串贴纸（「鼠标拖出一串贴纸」，Skiper UI 的 Image cursor trail）；12-08 她：贴纸要盖在字上面（点不到它，按钮照样能点） */\n.trail{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2}\n.end>div:not(.trail){position:relative;z-index:1}\n.trail img{position:absolute;left:0;top:0;will-change:transform,opacity}\n/* 切换面板 */\n#pick{position:fixed;right:20px;top:20px;display:flex;gap:6px;z-index:9;font:600 12px Inter_51208}\n#pick button{border:1.5px solid #fff;background:none;color:#fff;border-radius:99px;padding:6px 12px;cursor:pointer;font:inherit}\n#pick button.on{background:#fff;color:#003DA5}\n\n",html:"\n\n<div class=\"top\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 3h8l-1 4v1.5c2 1 3 2.6 3 5V21H6v-7.5c0-2.4 1-4 3-5V7z\"/></svg>Zero Match</div>\n\n<div class=\"card\" id=\"card\">\n  <div class=\"bars\"><i></i><i></i><i></i><i></i></div>\n  <div class=\"photo\"></div>\n  <span class=\"stamp\">LIKE</span>\n  <div class=\"who\">\n    <span class=\"st\" id=\"st\"><span class=\"flip\">New here</span></span><span class=\"goal\" id=\"goal\">2027 GOAL</span>\n    <div class=\"name\">Bud Light<br>Rally <span class=\"flip\" id=\"age\">0</span><svg viewBox=\"0 0 24 24\"><path fill=\"#fff\" d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\" fill=\"none\" stroke=\"#003DA5\" stroke-width=\"2.4\"/></svg></div>\n    <div class=\"line\">Me: <span class=\"flip\" id=\"me\">???</span></div>\n    <div class=\"line\">Looking for: <span class=\"flip\" id=\"look\">someone to give me a chance</span></div>\n    <span class=\"chip\">Non-alcoholic</span>\n  </div>\n</div>\n\n<div class=\"btns\">\n  <div class=\"b s back\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/></svg></div>\n  <div class=\"b m nope\"><svg viewBox=\"0 0 24 24\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></svg></div>\n  <div class=\"b s star\"><svg viewBox=\"0 0 24 24\"><path d=\"M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.6 1.2l5.2.7a.5.5 0 0 1 .3.9l-3.7 3.6a2 2 0 0 0-.6 1.9l.9 5.1a.5.5 0 0 1-.8.6l-4.6-2.4a2 2 0 0 0-2 0L6.4 21a.5.5 0 0 1-.8-.6l.9-5.1a2 2 0 0 0-.6-1.9L2.2 9.8a.5.5 0 0 1 .3-.9l5.2-.7a2 2 0 0 0 1.6-1.2z\"/></svg></div>\n  <div class=\"b m like\" id=\"like\"><svg viewBox=\"0 0 24 24\"><path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/></svg></div>\n  <div class=\"b s boost\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/></svg></div>\n</div>\n\n<div class=\"ask\" id=\"ask\">\n  <h2>So… is that<br>a yes?</h2>\n  <p>Six17 × Bud Light Rally · 2027</p>\n  <button id=\"yes\">Yes</button>\n</div>\n\n<div class=\"end\">\n  <div class=\"trail\" id=\"trail\"></div>\n  <div>\n    <h1><span>Your can.</span><span><em>Your crew.</em></span></h1>\n    <div class=\"thx\">Thanks for swiping.</div>\n    <div class=\"crew\" id=\"crew\"></div>\n  </div>\n  <div class=\"sig\">\n    \n    <div class=\"r ra\"><div class=\"duo\"><div class=\"av six\"><div class=\"lg\">17<i>6</i></div></div><div class=\"av bud\"></div></div></div>\n    <div class=\"r rb\"><div class=\"spinbox\" id=\"spinbox\"><i class=\"shadow\"></i><img class=\"can\" id=\"spin0\" src=\"__R__/part3-KPI/img/six17-front.webp\" alt=\"\" draggable=\"false\"><div class=\"clip\" id=\"clip\"></div></div></div>\n    <div class=\"r rc\"><div class=\"mark\"><span class=\"bub\">17<b>6</b></span>Six17</div></div>\n    <div class=\"by\"><b>Six17 × Bud Light Rally</b>A proposal by Six17 · Boston · December 8, 2026</div>\n    <button class=\"again\" id=\"again\">Swipe again</button>\n  </div>\n</div>\n\n\n\n\n",
run(__w,__d,__u,__imp,__mod,__meta){
;Object.defineProperties(__w,{"CREW":{configurable:true,enumerable:true,get(){return CREW},set(__v){}},"OLD":{configurable:true,enumerable:true,get(){return OLD},set(__v){}},"NEW":{configurable:true,enumerable:true,get(){return NEW},set(__v){}},"$":{configurable:true,enumerable:true,get(){return $},set(__v){}},"flipTo":{configurable:true,enumerable:true,get(){return flipTo},set(__v){}},"setCard":{configurable:true,enumerable:true,get(){return setCard},set(__v){setCard=__v}},"LAST":{configurable:true,enumerable:true,get(){return LAST},set(__v){}},"s":{configurable:true,enumerable:true,get(){return s},set(__v){s=__v}},"go":{configurable:true,enumerable:true,get(){return go},set(__v){go=__v}},"step":{configurable:true,enumerable:true,get(){return step},set(__v){step=__v}},"lock":{configurable:true,enumerable:true,get(){return lock},set(__v){lock=__v}},"onWheel":{configurable:true,enumerable:true,get(){return onWheel},set(__v){onWheel=__v}},"onKey":{configurable:true,enumerable:true,get(){return onKey},set(__v){onKey=__v}},"Q":{configurable:true,enumerable:true,get(){return Q},set(__v){}},"setR":{configurable:true,enumerable:true,get(){return setR},set(__v){}},"can3d":{configurable:true,enumerable:true,get(){return can3d},set(__v){can3d=__v}},"can3dReady":{configurable:true,enumerable:true,get(){return can3dReady},set(__v){can3dReady=__v}},"arTimer":{configurable:true,enumerable:true,get(){return arTimer},set(__v){arTimer=__v}},"CAN_URL":{configurable:true,enumerable:true,get(){return CAN_URL},set(__v){}},"tell":{configurable:true,enumerable:true,get(){return tell},set(__v){}},"loadTimer":{configurable:true,enumerable:true,get(){return loadTimer},set(__v){loadTimer=__v}},"loadCan":{configurable:true,enumerable:true,get(){return loadCan},set(__v){}},"canFor":{configurable:true,enumerable:true,get(){return canFor},set(__v){canFor=__v}}});

// 片尾名单：3 个人 + 3 个 AI（六个人照「我们是谁」页；人的头像那页还是占位，这里先用名字首字母）
const CREW = [['../six17/img/team/anushka-av.jpg', 'Anushka'], ['../six17/img/team/miaomiao-av.jpg?v=3', 'Miaomiao'], ['../six17/img/team/niyet-av.jpg', 'Niyet'],   // 12-03 真头像（跟「我们是谁」页同一套）
  ['../six17/img/ai/lobe-claude-color.svg', 'Claude'], ['../six17/img/ai/lobe-openai.svg', 'Codex'], ['../six17/img/ai/lobe-midjourney.svg', 'Midjourney']];
__d.getElementById('crew').innerHTML = CREW.map(([a, n], i) =>
  `<div style="transition-delay:${.9 + i * .1}s">${/\.jpg/.test(a) ? `<i class="ph" style="background-image:url(${__u(a)})"></i>` : `<i class="ai"><img src="${a}" alt=""></i>`}${n}</div>`).join('');

// 第 1 步翻牌换掉的字：开场 → 结尾
const OLD = { st: 'New here', age: '0', me: '???', look: 'someone to give me a chance' };
const NEW = { st: 'Active now', age: '1', me: 'your can, 12 of them', look: 'your crew' };
const $ = id => __d.getElementById(id);
const flipTo = (id, txt, delay) => {
  const el = id === 'st' ? $('st').firstChild : $(id);
  if (el.textContent === txt) return;
  if (!delay && delay !== 0) { el.textContent = txt; return; }
  el.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(90deg)' }], { duration: 120, delay, fill: 'forwards' }).onfinish = () => {
    el.textContent = txt;
    el.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'rotateX(0)' }], { duration: 160, fill: 'forwards' });
  };
};
function setCard(news, animate) {
  const src = news ? NEW : OLD;
  ['st', 'age', 'me', 'look'].forEach((k, i) => flipTo(k, src[k], animate ? i * 250 : null));
  const on = () => { $('st').classList.toggle('on', news); $('goal').classList.toggle('on', news); };
  animate ? __w.setTimeout(on, 120) : on();
}

const LAST = 3;
let s = -1;
function go(n) {
  n = Math.max(0, Math.min(LAST, n)); if (n === s) return;
  const prev = s; s = n;
  __d.body.className = 's' + s;
  setCard(s >= 1, prev === 0 && s === 1);
  if (typeof canFor === 'function') canFor(s);
  if (s >= 1 && __w.stkLoad) __w.stkLoad();   // 访客真的到了结尾（滚过第 0 步）才装贴纸图
}
function step(d) {
  if (d < 0 && s <= 0) { __w.top.postMessage({ bl: 'prev' }, '*'); return; }
  go(s + d);   // 最后一步再往下：全站最后一块，原地不动
}
let lock = 0;
function onWheel(dy) {
  const G = __w.top.blSwipe; if (G ? !G({ deltaY: dy }) : (lock || Math.abs(dy) < 4)) return;
  if (!G) { lock = 1; __w.setTimeout(() => lock = 0, 650); }
  step(dy > 0 ? 1 : -1);
}
function onKey(k) {
  if (['ArrowDown', 'PageDown', ' '].includes(k)) step(1);
  if (['ArrowUp', 'PageUp'].includes(k)) step(-1);
}
__w.addEventListener('wheel', e => onWheel(e.deltaY), { passive: true });
__w.addEventListener('keydown', e => onKey(e.key));
$('like').onclick = () => go(s < 2 ? s + 1 : 3);
$('yes').onclick = () => go(3);
// SWIPE AGAIN：在整站里请外层回到开场（总对话接）；单独打开时回到第 0 步
$('again').onclick = () => { if (__w.top !== __w) __w.top.postMessage({ bl: 'restart' }, '*'); else go(0); };
// 右边三选一：?r=a / b / c，?pick 出切换按钮
const Q = new URLSearchParams(__w.location.search);
const setR = k => { __d.body.dataset.r = k; __d.querySelectorAll('#pick button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); };
if (Q.has('pick')) { const p = __d.createElement('div'); p.id = 'pick';
  p.innerHTML = [['a', 'A 配对头像'], ['b', 'B 罐子贴纸'], ['c', 'C 不要框']].map(([k, t]) => `<button data-k="${k}">${t}</button>`).join('');
  p.onclick = e => e.target.dataset.k && setR(e.target.dataset.k); __d.body.appendChild(p); }
// 12-03 她：「访客可以拖，也可以自己转」→ 跟 ① 一样用拍好的一圈照片（罐子demo/贴Six17.html 拍的）
// 她嫌不丝滑：48 张每张 7.5° 一秒只换 8 张会跳 → 改 120 张（每张 3°），再把相邻两张按小数部分交叠，转起来是连着的
// 平时约 7 秒一圈，按住左右拖就跟着手转，松手 1.2 秒后接着自己转；照片在滚到结尾第 1 步时才开始加载，不拖前面几块
let can3d = null, can3dReady = false, arTimer = 0;
const CAN_URL = '../罐子demo/贴Six17.html?v=tc2&st=K&rally=C&bg=none&w=OG&stk=six17&sm=six17&c=eef1f5,003DA5&tx=003DA5&bandc=003DA5&embed=1&ars=8&baked=six17';   // baked=six17：罐身贴图读提前存好的图（12-04 修卡顿）
const tell = m => can3d && can3d.contentWindow && can3d.contentWindow.postMessage(m, '*');
// 装 3D 罐时会占住页面约 0.6 秒（画罐身贴图）→ 等第 2 步白卡弹完再装：那一屏本来就停着等人点 YES；直接打开最后一屏就马上装
// 装好之前最后一屏先放一模一样的正面照片，装好后悄悄换成 3D
let loadTimer = 0;
const loadCan = () => { if (can3d) return; can3d = __d.createElement('iframe'); can3d.src = CAN_URL; can3d.setAttribute('allowtransparency', 'true'); __d.getElementById('clip').appendChild(can3d); };
function canFor(step) {   // 最后一屏才让它画，离开就停，不在后台一直画
  __w.clearTimeout(loadTimer);
  if (step === 2) loadTimer = __w.setTimeout(loadCan, 450);
  if (step === LAST) loadCan();
  if (!can3dReady) return;
  __w.clearTimeout(arTimer);
  if (step === LAST) { tell({ front: 1, canRun: 1 }); tell({ ar: 0 }); arTimer = __w.setTimeout(() => tell({ ar: 1 }), 2400); }   // 先正面朝前，等字出来再开始转
  else tell({ canRun: 0 });
}
__w.addEventListener('message', e => {
  if (!can3d || e.source !== can3d.contentWindow || !e.data) return;
  if (e.data.canReady) { can3dReady = true; canFor(s); }
  if (e.data.canShown) __d.getElementById('spinbox').classList.add('live');
  if ('wheel' in e.data) onWheel(e.data.wheel);   // 鼠标在罐子上滚轮：照样翻页
  if (e.data.key) onKey(e.data.key);
});
// 给她看改动用：结尾.html?step=2（或 #2）直接停在第 2 步
setR(Q.get('r') || 'b');   // 12-03 她挑 B 罐子贴纸
go(parseInt(new URLSearchParams(__w.location.search).get('step') ?? __w.location.hash.slice(1)) || 0);


;Object.defineProperties(__w,{});

// 12-04 她定（「换进正式页」）：最后一屏鼠标走到哪，身后一张接一张拍出贴纸（Six17 + 我们做过的 Bud Light 贴纸），过一会儿自己收掉
// 每走约 80px 拍一张：0.22 秒弹出、停 0.7 秒、0.3 秒缩小淡出；同时最多 22 张
// 防卡：贴纸图是按显示尺寸 2 倍做的 PNG（img/stk/，阴影已画进图里，不用 CSS 滤镜现算），滚过结尾第 0 步才一张张下载、提前解码好
{
  const NAMES = ['foodie', 'gamer', 'goat', 'icon', 'introvert', 'jokester', 'nerd', 'nonchalant', 'og', 'overthinker', 'pookie', 'six17', 'unc'];
  const STK = [...NAMES.map(n => `img/stk/k-${n}.png`), ...NAMES.flatMap(n => [1, 2, 3, 4].map(i => `img/stk/s-${n}-${i}.png`))];
  const layer = __d.getElementById('trail'), end = layer.parentElement, ready = [];
  let pool = [], lx = null, ly = null, acc = 0, started = false;
  __w.stkLoad = async () => {
    if (started) return; started = true;
    for (const u of STK.slice().sort(() => Math.random() - .5)) {
      const i = new __w.Image(); i.decoding = 'async'; i.src = u;
      try { await i.decode(); ready.push(i); } catch (e) {}
      await new Promise(r => __w.setTimeout(r, 30));
    }
  };
  const next = () => { if (!pool.length) pool = ready.slice().sort(() => Math.random() - .5); return pool.pop(); };
  function stamp(x, y) {
    const src = next(); if (!src) return;
    const img = src.cloneNode(), big = src.src.includes('/k-');
    img.style.width = (big ? 232 : 162) * (0.85 + Math.random() * .3) + 'px';   // 图四周各留 21px 画阴影：贴纸本身还是 190 / 120px
    const r = (Math.random() * 30 - 15).toFixed(1);
    layer.appendChild(img);
    const at = (sc, op = 1) => ({ transform: `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${r}deg) scale(${sc})`, opacity: op });
    img.animate([at(0), at(1.15), at(1)], { duration: 220, easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'forwards' });
    __w.setTimeout(() => img.animate([at(1), at(.6, 0)], { duration: 300, easing: 'ease-in', fill: 'forwards' }).onfinish = () => img.remove(), 920);
    while (layer.children.length > 22) layer.firstChild.remove();
  }
  end.addEventListener('pointermove', e => {
    if (!__d.body.classList.contains('s3')) { lx = null; return; }
    const b = end.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    if (lx === null) { lx = x; ly = y; stamp(x, y); return; }
    acc += Math.hypot(x - lx, y - ly); lx = x; ly = y;
    if (acc > 80) { acc = 0; stamp(x, y); }
  });
  end.addEventListener('pointerleave', () => { lx = null; });
  if (__w.s >= 1) __w.stkLoad();
}

}};
