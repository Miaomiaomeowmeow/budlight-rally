// 自动生成，别手改：源文件是 part4-性格罐/小样-大字转罐/index.html，改完源文件重新跑搬家程序
ROOMS["part4-性格罐/小样-大字转罐/index.html"]={base:"part4-性格罐/小样-大字转罐/",ha:{"lang":"en"},ba:{},css:"/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n/* cyrillic-ext */\r\n/* cyrillic */\r\n/* greek-ext */\r\n/* greek */\r\n/* vietnamese */\r\n/* latin-ext */\r\n/* latin */\r\n\n\n/* ① 小样（12-01 她的意见）：\n   1. 先出口号大字 YOUR CAN. YOUR CREW.（学 agrumeafarm），OG 罐升起立在字前\n   2. OG 转半圈 → 左边出洞察；再转半圈 → 右边出创意（字从罐子边上被「转」出来）\n   3. 另外 11 罐从 OG 背后滚出来（只转小半圈），12 罐排满一屏；每罐后面一条自己的代表色\n   4. 11 张性格贴纸从 YOUR CREW 那一行后面一张张冒出来\n   5. 再往下滚：12 罐一起转到背面；鼠标放到哪罐，那罐转到另一面、它的颜色条和贴纸亮起\n   6. 点一下罐子：右边是真的 3D 模型（可拖着转），左边介绍这个性格和这个词从哪来\n   ?bg=full 换成整片背景换色（The Candy Vault 那种）\n   字体：她选的 ② Bud Light EasyCond XBold + Inter */\n/* 12-02 她定：Bud Light 字的数字一高一低“歪七扭八” → 只把数字和 $ % + - / 换成 Anton，字母不变；\n   句号逗号不换：Anton 的句号又小又方，放在 “YOUR CAN.” 后面比原来的圆点难看 */\nv-html[r] { --blue: #003DA5; --bg: #eef1f5; --ink: #0d1f45; --muted: #5a6683; --tint: var(--bg);\n  --display: \"BL EasyCond\", \"Arial Narrow\", sans-serif; --body: Inter_d683b, system-ui, \"Segoe UI\", sans-serif; }\n* { box-sizing: border-box; margin: 0; }\nv-html, v-body { background: var(--bg); color: var(--ink); font: 15px/1.5 var(--body); }\nv-body { overflow-x: hidden; }\nv-html { scrollbar-width: none; } v-html::-webkit-scrollbar { display: none; }   /* 12-23 她：只有这一页右边有滚动条 → 藏起来，照样能滚 */\n#hero { height: calc(100 * var(--vh)); position: relative; }   /* 12-26 她：「你这太费劲了，滑太久了」「一步到位」→ 不再是 10 屏高跟着滚，滑一下走一步，见下面 SEG */\n.stick { position: sticky; top: 0; height: calc(100 * var(--vh)); overflow: hidden; background: var(--tint); transition: background .3s; }\n.big { position: absolute; left: 0; right: 0; top: 50%; display: flex; flex-direction: column; align-items: center; pointer-events: none; transform-origin: 50% 0; will-change: transform; z-index: 2; }\n.big .ln { overflow: hidden; line-height: .86; padding-top: .04em; }\n.big .ln span { display: block; font: 700 clamp(90px, min(calc(15.5 * var(--vw)), calc(30.9 * var(--vh))), 300px)/.86 var(--display); color: var(--blue); transform: translateY(105%); will-change: transform; }   /* 12-08 屏幕很扁时大字也跟着高度收，不压下面的 INSIGHT；客群页 crowd.html 的 --hofs 是同一个算法，要一起改 */\n/* 洞察（罐子左边）/ 创意（罐子右边） */\n.side { position: absolute; bottom: calc(4.5 * var(--vh)); color: var(--blue); pointer-events: none; z-index: 35; will-change: clip-path, transform; }\n.side b { display: block; margin-bottom: .5em; font: 700 clamp(16px, calc(1.2 * var(--vw)), 22px)/1 var(--body); letter-spacing: .18em; text-transform: uppercase; opacity: .65; }\n#sideL { right: calc(50% + calc(25 * var(--vh))); width: min(calc(31 * var(--vw)), 600px); text-align: right; font: 600 clamp(20px, min(calc(1.6 * var(--vw)), calc(3.19 * var(--vh))), 32px)/1.25 var(--body); }\n/* 12-01 洞察的佐证：放到洞察上弹出 */\n#sideL { pointer-events: auto; cursor: help; }\n#sideL .evh { display: block; width: fit-content; margin: .7em 0 0 auto; padding: .35em .9em; border: 1.5px solid var(--blue); border-radius: 999px; font: 700 clamp(11px, calc(.75 * var(--vw)), 14px)/1 var(--body); letter-spacing: .12em; text-transform: uppercase; transition: background .15s, color .15s; }\n#sideL:hover .evh { background: var(--blue); color: #fff; }\n#sideL .ev { position: absolute; right: 0; bottom: calc(100% + 1em); width: min(calc(30 * var(--vw)), 540px); padding: 1.1em 1.3em; background: #fff; color: var(--ink); border-radius: 18px; box-shadow: 0 18px 40px rgba(0,30,90,.18); text-align: left; font: 500 clamp(13px, calc(.85 * var(--vw)), 16px)/1.4 var(--body); opacity: 0; translate: 0 8px; transition: opacity .15s, translate .15s; pointer-events: none; }\n#sideL:hover .ev { opacity: 1; translate: 0 0; }\n#sideL .ev ul { list-style: none; padding: 0; display: grid; gap: .9em; }\n#sideL .ev li b { display: block; margin-bottom: .15em; font: 700 clamp(18px, calc(1.3 * var(--vw)), 24px)/1 var(--display); letter-spacing: .02em; color: var(--blue); opacity: 1; text-transform: uppercase; }\n#sideL .ev cite { display: block; margin-top: .25em; font-style: normal; font-size: .82em; color: var(--muted); }\n/* 12-01 她：「Why we believe it 那个地方是不是也可以再改一下」→ 原来的白卡片被大字和罐子压在下面几乎看不见；改成一张接一张冒出来的贴纸 */\n#sideL:hover { z-index: 50; }\n#sideL .ev { width: auto; padding: 0; background: none; box-shadow: none; translate: 0 0; }\n#sideL .ev li span { display: block; }\n\n#sideL .ev { opacity: 1; bottom: calc(100% + .6em); }\n#sideL .ev ul { display: flex; gap: 10px; }\n#sideL .ev li { display: grid; place-content: center; width: clamp(130px, calc(9.5 * var(--vw)), 170px); aspect-ratio: 1; padding: 0 1.1em; border-radius: 50%; background: var(--blue); color: #fff; border: 4px solid #fff; box-shadow: 0 10px 22px rgba(0,20,60,.28); text-align: center; font: 600 clamp(10px, calc(.68 * var(--vw)), 12.5px)/1.2 var(--body); scale: 0; rotate: -12deg; transition: scale .26s cubic-bezier(.3,1.7,.5,1), rotate .26s; }\n#sideL .ev li:nth-child(2) { background: #0a2a6b; } #sideL .ev li:nth-child(3) { background: #2f6fe0; }\n#sideL .ev li b { margin-bottom: .3em; font: 800 1.6em/1 var(--body); letter-spacing: -.01em; color: #fff; text-transform: none; }\n#sideL .ev li:nth-child(2) b { font-size: 2.3em; }\n#sideL .ev li cite { margin-top: .5em; color: rgba(255,255,255,.75); font-size: .8em; }\n#sideL:hover .ev li { scale: 1; rotate: 6deg; } #sideL:hover .ev li:nth-child(2) { rotate: -5deg; transition-delay: .06s; } #sideL:hover .ev li:nth-child(3) { rotate: 3deg; transition-delay: .12s; }\n/* 12-01 她：「你也不一定是圆的贴纸啊，你就是一个贴纸嘛」→ 三种贴纸形状：名牌、爆炸星、对话气泡（白色描边，歪着贴）；她又说内容别为了贴纸改 → 文字用原来的，贴纸按字多少长大 */\n#sideL .ev ul { flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 8px 6px; width: min(calc(31 * var(--vw)), 600px); }\n#sideL .ev li { border: 0; border-radius: 0; background: center / 100% 100% no-repeat; box-shadow: none; filter: drop-shadow(0 8px 12px rgba(0,20,60,.28)); aspect-ratio: auto; padding: 0 1.3em; }\n#sideL .ev li:nth-child(1) { background: #003DA5; border: 4px solid #fff; border-radius: 18px; width: clamp(220px, calc(15 * var(--vw)), 280px); padding: .9em 1.1em; }\n#sideL .ev li:nth-child(2) { background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20200%20200%27%3E%3Cpolygon%20points%3D%27100.0%2C12.0%20114.0%2C29.4%20133.7%2C18.7%20140.0%2C40.1%20162.2%2C37.8%20159.9%2C60.0%20181.3%2C66.3%20170.6%2C86.0%20188.0%2C100.0%20170.6%2C114.0%20181.3%2C133.7%20159.9%2C140.0%20162.2%2C162.2%20140.0%2C159.9%20133.7%2C181.3%20114.0%2C170.6%20100.0%2C188.0%2086.0%2C170.6%2066.3%2C181.3%2060.0%2C159.9%2037.8%2C162.2%2040.1%2C140.0%2018.7%2C133.7%2029.4%2C114.0%2012.0%2C100.0%2029.4%2C86.0%2018.7%2C66.3%2040.1%2C60.0%2037.8%2C37.8%2060.0%2C40.1%2066.3%2C18.7%2086.0%2C29.4%27%20fill%3D%27%230a2a6b%27%20stroke%3D%27%23fff%27%20stroke-width%3D%278%27%20stroke-linejoin%3D%27round%27/%3E%3C/svg%3E\"); background-color: transparent; width: clamp(186px, calc(12.6 * var(--vw)), 230px); height: clamp(186px, calc(12.6 * var(--vw)), 230px); padding: 0 3.3em; }\n#sideL .ev li:nth-child(3) { position: relative; background: #2f6fe0; border: 4px solid #fff; border-radius: 18px; width: clamp(220px, calc(15 * var(--vw)), 280px); padding: .9em 1.1em; }\n#sideL .ev li:nth-child(3)::after { content: \"\"; position: absolute; left: 26px; bottom: -13px; width: 20px; height: 20px; background: #2f6fe0; border: 4px solid #fff; border-top: 0; border-left: 0; rotate: 45deg; }   /* 对话气泡的小尾巴 */\n/* 12-05 她定：Insight 和 The idea 各两句并列，两组同一种字、同样大小粗细、同样间距；左组靠罐子右对齐，右组靠罐子左对齐（镜像） */\n#sideL, #sideR { width: calc(calc(50 * var(--vw)) - calc(25 * var(--vh)) - calc(2 * var(--vw))); bottom: calc(2.5 * var(--vh)); box-sizing: border-box; }   /* 高度由下面 eqSides() 拉成一样：两边句子折行数不同时，小标题也在同一高度 */   /* 两组都用满罐子到屏幕边的空地：句子拆开后少折一行，标题不往上顶进大字 */\n#sideR { left: calc(50% + calc(25 * var(--vh))); font: 600 clamp(20px, min(calc(1.6 * var(--vw)), calc(3.19 * var(--vh))), 32px)/1.25 var(--body); padding-bottom: calc(clamp(11px, calc(.75 * var(--vw)), 14px) * 2.4 + 3px); }   /* 底下垫出左边「Why we believe it」那颗按钮的高度，两组的标题和句子才在同一高度 */\n.side .sen { display: block; text-wrap: balance; }\n.side .sen + .sen { margin-top: .45em; }\n.side .sen .no { font-style: normal; font-weight: 800; color: #00a3d9; margin-right: .5em; }   /* 12-07 她：insight 是两个点：1 label，2 group + personality（同一个点，不拆） */\n/* 每罐后面的代表色竖条 */\n/* 12-07 她：竖条要跟贴纸一样自然地出来 → 从 OG 往两边，一条接一条从底下长上来；往回滚就一条条收下去 */\n.col { position: absolute; bottom: 0; z-index: 0; opacity: 1; transform: translateY(104%); transition: transform .3s cubic-bezier(.5,0,.8,.4), opacity .2s, filter .2s; will-change: transform; filter: brightness(.68) saturate(1.15); border-radius: 999px 999px 0 0; background-size: 100% auto; background-repeat: repeat-y; }\n.row-on .col { transform: none; transition: transform .75s cubic-bezier(.18,.86,.28,1) var(--d, 0ms), opacity .2s, filter .2s; opacity: 1; filter: brightness(.68) saturate(1.15); }   /* 12-01 她：太淡 → 用罐身自己的花纹；压暗一点，罐子才跳得出来 */\n.row-on.has-hot .col { opacity: .3; filter: saturate(.6); }\n.row-on.has-hot .col.lit { opacity: 1; filter: brightness(.68) saturate(1.15); }\n.bgfull .col { display: none; }\n/* 罐子 */\n.can { position: absolute; left: 0; top: 0; aspect-ratio: 370 / 670; will-change: transform; }\n.can canvas { width: 100%; height: 100%; display: block; }\n.can .lift { position: relative; }\n.can .lift::before { content: \"\"; position: absolute; left: 4%; right: 4%; bottom: -1.5%; height: 9%; background: url(\"part4-性格罐/小样-大字转罐/can-shadow.png\") 0 0 / 100% 100%; opacity: 0; transition: opacity .3s; }   /* 12-01 罐底一团椭圆影子（原来的方块影子角会露出来，像一张卡）\n   12-04 原来是 radial-gradient(closest-side, rgba(0,20,60,.45), rgba(0,20,60,0)) + 圆角：显卡第一次画要当场编着色器（12 罐出场卡 73ms）\n   → 换成浏览器画好的同一个渐变图 can-shadow.png（tools/做影子图.mjs 生成），贴图是早就编好的画法；逐像素比最多差 2 级 */\n.row-on .can .lift::before { opacity: 1; }\n.can canvas { position: relative; }\n.can .nm { position: absolute; left: 50%; top: 100%; translate: -50% 0; margin-top: calc(.9 * var(--vh)); white-space: nowrap; font: 700 clamp(14px, calc(1.15 * var(--vw)), 22px)/1 var(--display); letter-spacing: .03em; color: var(--blue); opacity: 0; transition: opacity .25s, scale .25s; background: #fff; padding: .35em .6em; border-radius: 999px; box-shadow: 0 3px 8px rgba(0,0,0,.18); }\n.row-on .can { cursor: none; }   /* 12-01 鼠标变成「CLICK TO OPEN」圆 */\n#ccur { position: fixed; left: 0; top: 0; z-index: 85; width: 104px; height: 104px; margin: -52px 0 0 -52px; display: grid; place-items: center; border-radius: 50%; background: var(--c, var(--blue)); color: #fff; text-align: center; font: 700 12px/1.15 var(--body); letter-spacing: .14em; text-transform: uppercase; pointer-events: none; box-shadow: 0 10px 24px rgba(0,30,90,.28); scale: 0; transition: scale .22s cubic-bezier(.3,1.6,.5,1); }\n#ccur.on { scale: 1; }\n/* 12-01 她：「你把鼠标变成那个贴纸嘛，跟 Click to Open 差不多」→ 指着贴纸时，鼠标变成这一罐颜色、白边的圆贴，写数字 + 一句话 */\n.row-on .stk { cursor: none; }\n#ccur.num { width: 124px; height: 124px; margin: -62px 0 0 -62px; padding: 0; border: 4px solid #fff; rotate: -6deg; text-transform: none; letter-spacing: 0; font: 600 11px/1.15 var(--body); box-shadow: 0 10px 22px rgba(0,20,60,.32); }\n#ccur.num .in { display: block; width: 78%; margin: 0 auto; }\n#ccur.num b { display: block; margin-bottom: .28em; font-weight: 800; line-height: 1; font-family: var(--body); letter-spacing: -.02em; white-space: nowrap; }\n#ccur.num i { display: block; font-style: normal; font-size: 10.5px; line-height: 1.2; opacity: .92; }\n.can .lift { width: 100%; height: 100%; transition: transform .25s cubic-bezier(.2,.8,.2,1); }\n.row-on .can.hot .lift { transform: translateY(calc(-3.5 * var(--vh))) scale(1.1); }\n.row-on .can.hot .nm { scale: 1.25; }\n/* 贴纸 */\n.stk { position: absolute; left: 0; top: 0; pointer-events: none; z-index: 5; opacity: 0; transform-origin: 50% 50%; will-change: transform; }\n.stk img { width: 100%; display: block; filter: drop-shadow(0 6px 10px rgba(0,30,90,.18)); will-change: transform, opacity; transition: transform .2s cubic-bezier(.3,1.6,.5,1), opacity .2s; }\n.row-on .stk { pointer-events: auto; cursor: pointer; }   /* 贴纸也能放上去 / 点：对应的罐子跟着立起来 */\n.stk.dim img { opacity: .2; }   /* 12-01 不再变灰（变灰要重画 10 张图，悬停会顿一下），只变淡 */\n.stk.lit img { transform: scale(1.2); }\n/* 点开：左边介绍，右边真的 3D 模型 */\n#zoom { position: fixed; inset: 0; z-index: 60; display: grid; grid-template-columns: 46fr 54fr; align-items: center; background: var(--zpat) repeat; background-size: calc(12 * var(--vw)) auto; opacity: 0; pointer-events: none; transition: opacity .25s; }   /* 12-01 她：每一页有自己的特色 → 铺这一罐自己的花纹 */\n#zoom.on { opacity: 1; pointer-events: auto; transition: none; }   /* 12-26 她：「点这个罐子，它的背景就一下出来不行吗」→ 打开不淡入，关掉才淡出 */\n#zoom .info { position: relative; margin-left: calc(6 * var(--vw)); padding: calc(10 * var(--vh)) calc(3.2 * var(--vw)) calc(4 * var(--vh)); background: #fff; border-radius: 28px; color: var(--zc); box-shadow: 0 24px 60px rgba(0,0,0,.25); transform: rotate(-1.5deg) translateY(calc(4 * var(--vh))); transition: transform .35s cubic-bezier(.2,.8,.2,1); }\n#zoom.on .info { transform: rotate(-1.5deg); }\n#zoom .zstk { position: absolute; top: 0; left: 50%; width: 82%; translate: -50% -55%; rotate: -5deg; filter: drop-shadow(0 8px 14px rgba(0,0,0,.25)); }\n#zoom .tag { display: inline-block; padding: .5em 1em; border-radius: 999px; background: var(--zc); color: #fff; font: 700 clamp(12px, calc(.95 * var(--vw)), 17px)/1 var(--body); letter-spacing: .1em; text-transform: uppercase; }\n#zoom .zn { margin: .3em 0 .15em; font: 700 clamp(64px, calc(6.4 * var(--vw)), 130px)/.9 var(--display); color: var(--zc); }\n#zoom .zd { font: 700 clamp(22px, calc(2 * var(--vw)), 38px)/1.2 var(--display); text-transform: uppercase; color: var(--ink); }\n#zoom .zsrc { margin-top: 1.6em; padding-top: 1.2em; border-top: 2px dashed color-mix(in srgb, var(--zc) 40%, #fff); font: 500 clamp(13px, calc(.95 * var(--vw)), 17px)/1.45 var(--body); color: var(--muted); }\n#zoom .zsrc b { display: block; margin-bottom: .3em; font: 700 clamp(11px, calc(.8 * var(--vw)), 14px)/1 var(--body); letter-spacing: .14em; text-transform: uppercase; color: var(--zc); }\n#zoom .stage3d::before { content: \"\"; position: absolute; left: 50%; top: var(--shy, 83%); width: var(--shw, calc(46 * var(--vh))); height: calc(var(--shw, calc(46 * var(--vh))) * .15); translate: -50% -50%; border-radius: 50%; background: radial-gradient(closest-side, rgba(0,0,0,.4), rgba(0,0,0,0)); }   /* 12-01 她挑 A：不要圆，罐子直接站在花纹上，脚下一团影子（位置在 placePoster 里跟罐子一起算）*/\n#zoom .stage3d { position: relative; height: calc(100 * var(--vh)); }\n#zoom v-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; opacity: 0; pointer-events: none; transition: opacity .3s; }\n#zoom v-frame.show { opacity: 1; pointer-events: auto; }\n#zoom .poster { position: absolute; z-index: 2; opacity: 0; pointer-events: none; transition: opacity .3s; }   /* 12-01 3D 还没装好时先放这罐的正面图，装好后淡出 */\n#zoom .poster.on { opacity: 1; }\n#flyer { position: fixed; left: 0; top: 0; z-index: 70; display: none; pointer-events: none; transform-origin: 50% 50%; }   /* 12-01 点开时飞到右边的那一罐 */\n#zoom .x { position: absolute; top: calc(3 * var(--vh)); right: calc(3 * var(--vw)); width: 52px; height: 52px; border-radius: 50%; border: 0; background: #fff; color: var(--zc); box-shadow: 0 6px 16px rgba(0,0,0,.2); font: 600 22px/1 var(--body); cursor: pointer; transition: background .2s, color .2s, scale .15s; }\n#zoom .x:hover { background: var(--zc); color: #fff; } #zoom .x:active { scale: .92; }\n#zoom .zh { position: absolute; bottom: calc(4 * var(--vh)); right: 27%; translate: 50% 0; padding: .6em 1.2em; border-radius: 999px; background: #fff; font: 600 12px var(--body); letter-spacing: .16em; color: var(--zc); text-transform: uppercase; }\n/* 12 罐那一屏：这些词怎么来的（她 12-01：热词写在总页面上） */\n.words { position: absolute; left: 50%; top: calc(33 * var(--vh)); translate: -50% 0; z-index: 45; color: var(--blue); font: 600 clamp(13px, calc(.95 * var(--vw)), 18px)/1.4 var(--body); opacity: 0; transition: opacity .3s; pointer-events: none; }   /* 罐子 z 20～30，卡片要盖在罐子上面 */\n.row-on .words { opacity: 1; pointer-events: auto; }\n.hint { position: absolute; bottom: calc(3.2 * var(--vh)); left: 50%; translate: -50% 0; font: 500 12px var(--body); letter-spacing: .14em; color: var(--muted); text-transform: uppercase; transition: opacity .3s; z-index: 40; }\n#loading { position: fixed; inset: 0; display: grid; place-items: center; background: var(--bg); z-index: 99; font: 500 13px var(--body); letter-spacing: .14em; color: var(--muted); transition: opacity .3s; }\n\n/* ===== 12-01 悬停说明（她定：点亮一组 + 跟着鼠标的小标签）===== */\n.words .wchips { display: inline-flex; gap: .5em; }\n.words .wchips i { display: inline-block; padding: .5em 1.05em; border-radius: 999px; border: 1.5px solid var(--blue); background: #fff; color: var(--blue); font: 700 .8em/1 var(--body); letter-spacing: .12em; text-transform: uppercase; font-style: normal; cursor: help; transition: background .15s, color .15s, scale .15s; }\n.words .wchips i:hover { background: var(--blue); color: #fff; scale: 1.05; }\n.stk .fl { position: relative; transition: opacity .15s; }\n#stick.grp .stk:not(.hl) .fl { opacity: .15; }\n/* 点亮一组时，每张贴纸下面的小数字：白底、罐子颜色的字 */\n.stk .tg { position: absolute; left: 50%; top: 100%; translate: -50% 2px; white-space: nowrap; padding: .4em .8em; border-radius: 999px; background: #fff; color: var(--c, var(--blue)); box-shadow: 0 4px 12px rgba(0,30,90,.16); font: 700 clamp(10px, calc(.7 * var(--vw)), 13px)/1 var(--body); opacity: 0; scale: .7; transition: opacity .15s, scale .22s cubic-bezier(.3,1.6,.5,1); pointer-events: none; }\n.stk .tg b { font: 700 1.25em/1 var(--display); margin-right: .3em; letter-spacing: .02em; }\n#stick.grp .stk.hl .tg { opacity: 1; scale: 1; }\n/* 跟着鼠标的小标签：像一张小贴纸 */\n#clab { position: fixed; left: 0; top: 0; z-index: 80; pointer-events: none; min-width: 190px; max-width: 280px; padding: .75em .95em .8em; border-radius: 16px; background: #fff; color: var(--ink); box-shadow: 0 14px 30px rgba(0,30,90,.22); border: 2.5px solid var(--c, var(--blue)); opacity: 0; scale: .5; rotate: -3deg; transform-origin: 0 0; transition: opacity .12s, scale .22s cubic-bezier(.3,1.6,.5,1); font: 500 clamp(12px, calc(.78 * var(--vw)), 15px)/1.3 var(--body); }\n#clab.on { opacity: 1; scale: 1; }\n#clab .k { display: inline-block; margin-bottom: .45em; padding: .3em .6em; border-radius: 999px; background: var(--c, var(--blue)); color: #fff; font: 700 .72em/1 var(--body); letter-spacing: .14em; text-transform: uppercase; }\n#clab .n { display: block; font: 700 clamp(30px, calc(2.3 * var(--vw)), 44px)/.9 var(--display); color: var(--c, var(--blue)); letter-spacing: .01em; }\n#clab .t { display: block; margin-top: .25em; }\n#clab cite { display: block; margin-top: .45em; padding-top: .45em; border-top: 1.5px dashed color-mix(in srgb, var(--c, var(--blue)) 35%, #fff); font-style: normal; font-size: .8em; color: var(--muted); }\n#clab .k i { font-style: normal; }\n#clab { display: none !important; }\n\n\n/* 12-03 她：客群的人群标签“不能一下子就放进去”，要一路留着 → ① 第一屏接住 SWOT 全程页最后一帧的那几张标签（样式、位置照 part2/草图/全程.html 的 #ho / hoPlace() 搬）。\n   只在整站 start.html 里出现；大标题待在原地时一直留着，12 罐滚出来、大标题往上收时 0.3 秒淡出，滚回来再出来 */\n#hoL { position: fixed; inset: 0; z-index: 60; pointer-events: none; opacity: 0; transition: opacity .3s; }\n#hoL.on { opacity: 1; }\n/* 12-03 她：罐子升上去的时候，右边的人群标签就摘掉；左上 BIG IDEA × GEN Z 留着。12-07 她：「标签拿掉可以用 motion 拿掉，干嘛要闪一下」→ 一张接一张往右滑出屏幕，跟着滚动走，往回滚再滑回来 */\n#hoL .t { position: absolute; left: 0; top: 0; transform-origin: 0 0; white-space: nowrap; }\n/* SWOT 全程页没加载网上的 Inter，写的是 Inter, Arial：电脑装了 Inter 就用、没装退成 Arial → 这里只认本机装的 Inter，两边永远一样 */\n#hoL .crew { font: 800 15px/1 HoInter_a24d7, Arial, sans-serif; background: #003DA5; color: #fff; padding: 8px 12px; border-radius: 3px; letter-spacing: .2px; text-transform: uppercase; }\n#hoL .gz, #hoL .bi { font: 700 44px/.9 \"BL EasyCond\", \"Arial Narrow\", sans-serif; color: #003DA5; text-transform: uppercase; }\n\n",html:"\n<div id=\"loading\">LOADING CANS…</div>\n<section id=\"hero\">\n  <div class=\"stick\" id=\"stick\">\n    <div class=\"big\" id=\"big\">\n      <div class=\"ln\"><span>YOUR CAN.</span></div>\n      <div class=\"ln\" id=\"crewLine\"><span>YOUR CREW.</span></div>\n    </div>\n    <div class=\"side\" id=\"sideL\"><b>Insight</b><span class=\"sen\"><i class=\"no\">1</i>A label tells people who you are, fast.</span><span class=\"sen\"><i class=\"no\">2</i>Young adults want to belong to a group and still be themselves.</span><span class=\"evh\">Why we believe it</span>\n      <div class=\"ev\"><ul>\n        <li><b>Psychology</b><span>Optimal Distinctiveness Theory: people want to belong to a group and to stand out in it, at the same time.</span><cite>Brewer, 1991, Personality and Social Psychology Bulletin</cite></li>\n        <li><b>49%</b><span>of Gen Z want personalized products.</span><cite>PwC, Gen Z consumer trends</cite></li>\n        <li><b>FOMO</b><span>The stronger the fear of missing out, the more young people buy to fit in with their group.</span><cite>Study on FOMO and buying, PMC</cite></li>\n      </ul></div></div>\n    <div class=\"side\" id=\"sideR\"><b>The idea</b><span class=\"sen\">Express yourself, with your crew.</span><span class=\"sen\">Your can starts the conversation. You say the rest.</span></div>\n    <div class=\"words\" id=\"words\"><span class=\"wchips\"><i data-g=\"slang\">4 Gen Z slang</i><i data-g=\"every\">7 everyday words</i><i data-g=\"og\">+ OG</i></span></div>\n    <div class=\"hint\" id=\"hint\">Scroll</div>\n  </div>\n</section>\n<div id=\"zoom\">\n  <div class=\"info\"><img class=\"zstk\" id=\"zstk\" alt=\"\"><div class=\"zn\" id=\"zn\"></div><p class=\"zd\" id=\"zd\"></p></div>\n  <div class=\"stage3d\" id=\"stage3d\"><img class=\"poster\" id=\"poster\" alt=\"\"></div>\n  <button class=\"x\" id=\"zx\" aria-label=\"close\">×</button>\n  <div class=\"zh\">Drag the can to turn it</div>\n</div>\n\n\n\n\n\n\n",
run(__w,__d,__u,__imp,__mod,__meta){
;Object.defineProperties(__w,{"BGFULL":{configurable:true,enumerable:true,get(){return BGFULL},set(__v){}},"NF":{configurable:true,enumerable:true,get(){return NF},set(__v){}},"TILT":{configurable:true,enumerable:true,get(){return TILT},set(__v){}},"SLOT_OG":{configurable:true,enumerable:true,get(){return SLOT_OG},set(__v){}},"ORDER":{configurable:true,enumerable:true,get(){return ORDER},set(__v){}},"STK":{configurable:true,enumerable:true,get(){return STK},set(__v){}},"INFO":{configurable:true,enumerable:true,get(){return INFO},set(__v){}},"MODEL":{configurable:true,enumerable:true,get(){return MODEL},set(__v){}},"frames":{configurable:true,enumerable:true,get(){return frames},set(__v){}},"colors":{configurable:true,enumerable:true,get(){return colors},set(__v){}},"one1":{configurable:true,enumerable:true,get(){return one1},set(__v){}},"redraw":{configurable:true,enumerable:true,get(){return redraw},set(__v){}},"load":{configurable:true,enumerable:true,get(){return load},set(__v){}},"loadFront":{configurable:true,enumerable:true,get(){return loadFront},set(__v){}},"restOn":{configurable:true,enumerable:true,get(){return restOn},set(__v){restOn=__v}},"loadRest":{configurable:true,enumerable:true,get(){return loadRest},set(__v){loadRest=__v}},"PICKED":{configurable:true,enumerable:true,get(){return PICKED},set(__v){}},"pickColor":{configurable:true,enumerable:true,get(){return pickColor},set(__v){pickColor=__v}},"smFrames":{configurable:true,enumerable:true,get(){return smFrames},set(__v){}},"loadSm":{configurable:true,enumerable:true,get(){return loadSm},set(__v){loadSm=__v}},"draw":{configurable:true,enumerable:true,get(){return draw},set(__v){}},"clamp":{configurable:true,enumerable:true,get(){return clamp},set(__v){}},"ease":{configurable:true,enumerable:true,get(){return ease},set(__v){}},"lerp":{configurable:true,enumerable:true,get(){return lerp},set(__v){}},"SOFT":{configurable:true,enumerable:true,get(){return SOFT},set(__v){}},"Spin":{configurable:true,enumerable:true,get(){return Spin},set(__v){}},"inout":{configurable:true,enumerable:true,get(){return inout},set(__v){}},"stick":{configurable:true,enumerable:true,get(){return stick},set(__v){}},"big":{configurable:true,enumerable:true,get(){return big},set(__v){}},"crewLine":{configurable:true,enumerable:true,get(){return crewLine},set(__v){}},"sideL":{configurable:true,enumerable:true,get(){return sideL},set(__v){}},"sideR":{configurable:true,enumerable:true,get(){return sideR},set(__v){}},"eqSides":{configurable:true,enumerable:true,get(){return eqSides},set(__v){eqSides=__v}},"cans":{configurable:true,enumerable:true,get(){return cans},set(__v){}},"stks":{configurable:true,enumerable:true,get(){return stks},set(__v){}},"cols":{configurable:true,enumerable:true,get(){return cols},set(__v){}},"stkLoaded":{configurable:true,enumerable:true,get(){return stkLoaded},set(__v){stkLoaded=__v}},"loadStk":{configurable:true,enumerable:true,get(){return loadStk},set(__v){loadStk=__v}},"rowOn":{configurable:true,enumerable:true,get(){return rowOn},set(__v){rowOn=__v}},"hotW":{configurable:true,enumerable:true,get(){return hotW},set(__v){hotW=__v}},"preT":{configurable:true,enumerable:true,get(){return preT},set(__v){preT=__v}},"flipT":{configurable:true,enumerable:true,get(){return flipT},set(__v){flipT=__v}},"setHot":{configurable:true,enumerable:true,get(){return setHot},set(__v){setHot=__v}},"sp":{configurable:true,enumerable:true,get(){return sp},set(__v){sp=__v}},"intro":{configurable:true,enumerable:true,get(){return intro},set(__v){intro=__v}},"intro2":{configurable:true,enumerable:true,get(){return intro2},set(__v){intro2=__v}},"stT":{configurable:true,enumerable:true,get(){return stT},set(__v){stT=__v}},"lastNow":{configurable:true,enumerable:true,get(){return lastNow},set(__v){lastNow=__v}},"lastKey":{configurable:true,enumerable:true,get(){return lastKey},set(__v){lastKey=__v}},"stShown":{configurable:true,enumerable:true,get(){return stShown},set(__v){stShown=__v}},"placeSticker":{configurable:true,enumerable:true,get(){return placeSticker},set(__v){placeSticker=__v}},"popStickers":{configurable:true,enumerable:true,get(){return popStickers},set(__v){popStickers=__v}},"rnd":{configurable:true,enumerable:true,get(){return rnd},set(__v){}},"pop":{configurable:true,enumerable:true,get(){return pop},set(__v){}},"EMB0":{configurable:true,enumerable:true,get(){return EMB0},set(__v){}},"P_0":{configurable:true,enumerable:true,get(){return P_0},set(__v){}},"SEG":{configurable:true,enumerable:true,get(){return SEG},set(__v){}},"pv":{configurable:true,enumerable:true,get(){return pv},set(__v){pv=__v}},"stp":{configurable:true,enumerable:true,get(){return stp},set(__v){stp=__v}},"tw":{configurable:true,enumerable:true,get(){return tw},set(__v){tw=__v}},"nextDir":{configurable:true,enumerable:true,get(){return nextDir},set(__v){nextDir=__v}},"tell12":{configurable:true,enumerable:true,get(){return tell12},set(__v){}},"ready4":{configurable:true,enumerable:true,get(){return ready4},set(__v){ready4=__v}},"go1":{configurable:true,enumerable:true,get(){return go1},set(__v){go1=__v}},"waitGo":{configurable:true,enumerable:true,get(){return waitGo},set(__v){waitGo=__v}},"holdStep":{configurable:true,enumerable:true,get(){return holdStep},set(__v){}},"landed":{configurable:true,enumerable:true,get(){return landed},set(__v){landed=__v}},"frame":{configurable:true,enumerable:true,get(){return frame},set(__v){frame=__v}},"zoom":{configurable:true,enumerable:true,get(){return zoom},set(__v){}},"stage3d":{configurable:true,enumerable:true,get(){return stage3d},set(__v){}},"openZoom":{configurable:true,enumerable:true,get(){return openZoom},set(__v){openZoom=__v}},"flyer":{configurable:true,enumerable:true,get(){return flyer},set(__v){}},"flyRaf":{configurable:true,enumerable:true,get(){return flyRaf},set(__v){flyRaf=__v}},"flyW":{configurable:true,enumerable:true,get(){return flyW},set(__v){flyW=__v}},"flyCan":{configurable:true,enumerable:true,get(){return flyCan},set(__v){flyCan=__v}},"poster":{configurable:true,enumerable:true,get(){return poster},set(__v){}},"placePoster":{configurable:true,enumerable:true,get(){return placePoster},set(__v){placePoster=__v}},"pre":{configurable:true,enumerable:true,get(){return pre},set(__v){}},"shownW":{configurable:true,enumerable:true,get(){return shownW},set(__v){shownW=__v}},"preload":{configurable:true,enumerable:true,get(){return preload},set(__v){preload=__v}},"runIf":{configurable:true,enumerable:true,get(){return runIf},set(__v){runIf=__v}},"OTHER":{configurable:true,enumerable:true,get(){return OTHER},set(__v){}},"BASE":{configurable:true,enumerable:true,get(){return BASE},set(__v){}},"closeZoom":{configurable:true,enumerable:true,get(){return closeZoom},set(__v){closeZoom=__v}}});

const BGFULL = new URLSearchParams(__w.location.search).get('bg') === 'full';
if (BGFULL) __d.documentElement.classList.add('bgfull');
const NF = w => w === 'OG' ? 72 : 48;   // 12-01 她嫌转得不够丝滑：OG 一圈 72 张（3 倍清晰），其他 48 张；下面转动都按「几分之几圈」算，0 = 正面，.5 = 背面
const TILT = [-5, 4, -3, 5, -4, -6, 4, -3, 5, -4, 3, -5];   // 12-01 她：别每次都转正，罐子一直微微歪着
const SLOT_OG = 5;
const ORDER = ['GOAT','NONCHALANT','ICON','POOKIE','NERD', 'OG', 'GAMER','FOODIE','OVERTHINKER','INTROVERT','JOKESTER','UNC'];
// 贴纸在大字四周的位置：x、y 是屏宽 / 屏高的比例，w 是宽（vw），r 是歪的角度
const STK = { GOAT:[.15,.08,10,-8], NONCHALANT:[.10,.2,12,5], ICON:[.25,.17,9,-4], POOKIE:[.12,.31,10,7], NERD:[.27,.24,10,-6],
              GAMER:[.74,.07,10,6], FOODIE:[.88,.12,11,-7], OVERTHINKER:[.76,.2,12,-3], INTROVERT:[.9,.26,11,8], JOKESTER:[.73,.25,11,4], UNC:[.89,.33,9,-5] };
// 点开后左边的介绍：tag = 这个词从哪来（出处见 作业/BudLight-品牌分析作业/讨论与证据库.md 6.4），d = 这一类人是什么样（草稿，等她改）
const INFO = {
  GOAT: { tag: 'Gen Z slang', d: 'Greatest Of All Time. The friend who wins at everything.', src: 'Always near the top of slang mentions on TikTok, X, IG and Reddit (Synthesio, UK data, 2024–2025).' },
  NONCHALANT: { tag: 'Gen Z slang', d: 'Cool, calm, never bothered.', src: 'Mentions up 701% from 2024 to 2025 (Synthesio, UK data).' },
  UNC: { tag: 'Gen Z slang', d: 'The older one in the crew. "Back in my day…"', src: 'One of 2025’s most viral slang terms (Mental Floss).' },
  POOKIE: { tag: 'Gen Z slang', d: 'The sweet one everyone calls babe.', src: 'In Sprout Social’s 2025 Social Dictionary.' },
  ICON: { tag: 'Everyday word', d: 'Main-character energy. Always the best dressed.', src: 'A common way to describe a type of person.' },
  NERD: { tag: 'Everyday word', d: 'Knows the facts, loves the details.', src: 'A common way to describe a type of person.' },
  GAMER: { tag: 'Everyday word', d: 'Always one more level.', src: 'A common way to describe a type of person.' },
  FOODIE: { tag: 'Everyday word', d: 'Always knows where to eat.', src: 'A common way to describe a type of person.' },
  OVERTHINKER: { tag: 'Everyday word', d: 'Already thought of twelve what-ifs.', src: 'A common way to describe a type of person.' },
  INTROVERT: { tag: 'Everyday word', d: 'Small group, big heart.', src: 'A common way to describe a type of person.' },
  JOKESTER: { tag: 'Everyday word', d: 'The one who makes the whole crew laugh.', src: 'A common way to describe a type of person.' },
  OG: { tag: 'The standard can', d: 'The original. Bud Light Rally’s standard can, for everyone.', src: 'OG = “the original”. Silver can with royal-blue type.' },
};
const MODEL = w => '../../罐子demo/隐藏罐.html?r=1201b&v=tc2&st=K&rally=C&bg=none&sm=1&w=' + w + (w === 'OG' ? '&nost=1&c=eef1f5,003DA5&tx=003DA5&bandc=003DA5' : '');
const frames = {}, colors = {};
const one1 = (w, i, low) => new Promise(r => {
  const im = new __w.Image(); if (low) im.fetchPriority = 'low'; im.onload = () => r(im); im.onerror = () => r(null);
  im.src = `frames48/${w.toLowerCase()}-${String(i).padStart(2, '0')}.webp`;
});
const redraw = w => { if (cans[w]) cans[w].lastF = null; lastKey = ''; };   // 补上一张就重画一次，不然会停在旧的那张
// 主罐子一圈 72 张：先装隔 4 张的 18 张就开场，剩下的马上接着补
const load = w => { const N = NF(w), A = frames[w] = Array(N).fill(null), at = (i, n) => one1(w, i).then(im => { if (im) for (let j = i; j < i + n; j++) A[j] = im; });
  return Promise.all(Array.from({ length: Math.ceil(N / 4) }, (_, k) => at(k * 4, 4))).then(async () => {
    (async () => { for (let i = 1; i < N; i += 4) { await Promise.all([0, 1, 2].map(k => at(i + k, 1))); redraw(w); } })(); }); };
// 12-23 量到：一打开就要下 12 罐 × 48 张 = 576 张，全挤在一起排队，自己慢、还拖慢正在看的 SWOT；全展开要 2.3 GB 内存
//   → 其余 11 罐先只装正面那张（马上能看）；转圈用的等访客真的进了 ① 再一罐一罐补，没补到的那张先用正面顶着
const loadFront = w => one1(w, 0).then(im => { frames[w] = Array(NF(w)).fill(im); });
let restOn = false;
async function loadRest() {
  if (restOn || (__w.top.BLK || 1) < .65) return; restOn = true;   // 手机上不整套下载，用到哪张拿哪张
  const ws = ORDER.filter(w => w !== 'OG'), jobs = [];
  for (let i = 0; i < 48; i += 4) for (const w of ws) jobs.push([w, i, 4]);   // 先每罐隔 4 张装一张（含背面那张），先顶上旁边 3 张的位置
  for (const w of ws) for (let i = 0; i < 48; i++) if (i % 4) jobs.push([w, i, 1]);   // 再补细的，转起来才顺
  const run = async () => { for (let q; (q = jobs.shift());) { const [w, i, n] = q; while (!frames[w]) await new Promise(r => __w.setTimeout(r, 50));
    const im = await one1(w, i, n === 1); if (!im) continue; for (let j = i; j < i + n; j++) frames[w][j] = im;
    redraw(w); } };
  for (let k = 0; k < 5; k++) run();
}
if (__w.top === __w) __w.setTimeout(loadRest, 1500); else ['wheel', 'scroll', 'keydown', 'pointermove', 'message'].forEach(t => __w.addEventListener(t, e => { if (t !== 'message' || (e.data && e.data.blEnter)) loadRest(); }, { passive: true }));
// 12-04 总对话量到：整站在 SWOT 时后台预装 ①，这里 getImageData 读回像素 28ms，SWOT 那一帧被拖住 → 结果是固定的，直接用当场量好的值（跟原来算出来的一模一样），不再现场读像素
const PICKED = { OG: 'rgb(157,178,219)', GOAT: 'rgb(199,182,158)', NONCHALANT: 'rgb(159,186,194)', ICON: 'rgb(204,165,197)', POOKIE: 'rgb(234,188,210)', NERD: 'rgb(152,159,182)', GAMER: 'rgb(154,154,156)', FOODIE: 'rgb(235,202,179)', OVERTHINKER: 'rgb(179,164,207)', INTROVERT: 'rgb(161,167,180)', JOKESTER: 'rgb(233,168,170)', UNC: 'rgb(168,190,177)' };
function pickColor(w) {
  if (PICKED[w]) return PICKED[w];   // 换了罐子照片要重算：删掉这一行，跑一次把新值填回上面
  const im = frames[w][0]; if (!im) return '#003DA5';
  const c = __d.createElement('canvas'); c.width = 370; c.height = 670; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 370, 670);
  const d = x.getImageData(36, 300, 16, 120).data; let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
  if (!n) return '#003DA5'; r /= n; g /= n; b /= n;
  return (r + g + b) / 3 > 215 ? '#003DA5' : `rgb(${r | 0},${g | 0},${b | 0})`;
}
// 12-01 她：「点过去它重新闪了一下」→ 那一排用的照片正面没有小装饰，3D 有（樱桃、爱心…），一换 3D 就像变了样
// → 鼠标放到某一罐时，后台装这罐「带小装饰」的那套照片（跟 3D 一样），飞过去、落地都用它；那一排平时的样子不动
const smFrames = {};
function loadSm(w) {
  if (w === 'OG' || smFrames[w] !== undefined) return; smFrames[w] = null;
  Promise.all(Array.from({ length: 48 }, (_, i) => new Promise(r => { const im = new __w.Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = `frames48sm/${w.toLowerCase()}-${String(i).padStart(2, '0')}.webp`; })))
    .then(a => { if (a.every(Boolean)) smFrames[w] = a; });
}
const draw = (cv, w, turn) => { if (Spin.draw(cv, w, turn)) return; const n = NF(w), im = frames[w]?.[((Math.round(turn * n) % n) + n) % n]; if (!im) return; const x = cv.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0, cv.width, cv.height); };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => 1 - Math.pow(1 - t, 3), lerp = (a, b, t) => a + (b - a) * t;
// 12-26 她：「罐子从正面转到背面也是卡卡的，要做丝滑一点」→ 原来是一张张照片换（每张差 5～7.5 度，会跳），每帧还要现场解码 11 张（量到一帧 50～85 毫秒）
//   现在：照片提前交给显卡；两张之间的角度按罐子的圆柱形状算出来（拿真照片对过，几乎看不出差别），多慢都是连着转的
const SOFT = t => (1 - Math.cos(Math.PI * t)) / 2;   // 两头缓、中间不猛冲
const Spin = (() => {
  const cv = __d.createElement('canvas'); let gl = null, prog, loc, dead = false; const tex = new Map(), want = [], SMALL = (__w.top.BLK || 1) < .65;
  const LUT = [0.0,0.0,0.277,0.37,0.368,0.376,0.386,0.396,0.405,0.416,0.424,0.432,0.435,0.438,0.438,0.435,0.435,0.435,0.435,0.435,0.432,0.432,0.432,0.432,0.432,0.43,0.43,0.43,0.43,0.427,0.427,0.427,0.427,0.427,0.424,0.424,0.424,0.424,0.422,0.422,0.422,0.422,0.422,0.419,0.419,0.419,0.419,0.419,0.416,0.416,0.416,0.416,0.414,0.414,0.414,0.411,0.401,0.386,0.362,0.324,0.272,0.182,0.0,0.0];
  function init() {
    gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl) { dead = true; return; }
    cv.addEventListener('webglcontextlost', () => { dead = true; for (const k of ORDER) if (cans[k]) cans[k].lastF = null; lastKey = ''; });
    const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D A,B,L;uniform float da,db,t;const float Q=10.51,YH=.0687;
      vec4 w(sampler2D S,float d,float r){float F=r*sqrt(Q*Q-1.),s=(v.x-.5)/F,a=asin(clamp(s*Q/sqrt(1.+s*s),-1.,1.))-atan(s),b=clamp(a+d,-1.5,1.5);
        return texture2D(S,vec2(.5+F*sin(b)/(Q-cos(b)),YH+(v.y-YH)*(Q-cos(a))/(Q-cos(b))));}
      void main(){float r=texture2D(L,vec2(v.x*0.+v.y,.5)).a;vec4 a0=texture2D(A,v),b0=texture2D(B,v),o=mix(a0,b0,t);float e=abs(v.x-.5);
        if(r>.05&&e<r){vec4 k=mix(w(A,da,r),w(B,db,r),t);float al=o.a;k=k.a>.01?vec4(k.rgb/k.a*al,al):o;o=mix(k,o,smoothstep(r*.965,r,e));}gl_FragColor=o;}`));
    gl.linkProgram(prog); gl.useProgram(prog); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p');
    const at = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    loc = {}; for (const k of ['A', 'B', 'L', 'da', 'db', 't']) loc[k] = gl.getUniformLocation(prog, k);
    const l = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, l); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.ALPHA, 64, 1, 0, gl.ALPHA, gl.UNSIGNED_BYTE, new Uint8Array(LUT.map(x => Math.round(x * 255)))); par();
    gl.uniform1i(loc.A, 0); gl.uniform1i(loc.B, 1); gl.uniform1i(loc.L, 2); gl.disable(gl.BLEND);
  }
  const par = () => { for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); };
  const ST = 2, dim = w => { const k = Math.min(__w.devicePixelRatio || 1, 2), H = w === 'OG' ? Math.min(1340, __w.innerHeight * .74 * k) : Math.min(670, __w.innerHeight * .4 * k), h = Math.round(H * (SMALL ? .6 : 1)); return [Math.round(h * 370 / 670), h]; };
  let busy = 0;
  // 一张一张交给显卡：解码在后台线程做，不占正在放的动画
  async function pump() {
    if (busy >= 3 || dead) return; const j = want.shift(); if (!j) return; const [w, i, key] = j;
    busy++; try {
      const im = await __w.fetch(`frames48/${w.toLowerCase()}-${String(i).padStart(2, '0')}.webp`).then(r => r.ok ? r.blob() : null); if (im) { const [a, b] = dim(w), bm = await createImageBitmap(im, { resizeWidth: a, resizeHeight: b, resizeQuality: 'high', premultiplyAlpha: 'premultiply' });
        if (!gl) init(); if (!dead) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bm); par(); tex.set(key, t); if (cans[w]) cans[w].lastF = null; lastKey = ''; } bm.close(); }
    } catch (e) { console.error(e); } busy--; __w.setTimeout(pump, 0);
  }
  return {
    // 要用到的角度（几分之几圈，从 a 到 b）提前备好
    need(w, a, b) { const N = NF(w); for (let i = Math.floor(Math.min(a, b) * N / ST) * ST; i <= Math.ceil(Math.max(a, b) * N / ST) * ST; i += ST) { const j = ((i % N) + N) % N, key = w + j; if (tex.has(key) || want.some(q => q[2] === key)) continue; tex.set(key, null); want.push([w, j, key]); } for (let k = 0; k < 3; k++) pump(); },
    free() { want.length = 0; if (gl) for (const t of tex.values()) t && gl.deleteTexture(t); tex.clear(); },   // 离开这一章：显存还回去
    // 这一步要转的那几个角度都在显卡里了没
    ok(k) { if (dead) return true; const L = !k ? [['OG', 0, 0]] : k === 1 ? [['OG', 0, .5]] : k === 2 ? [['OG', .5, 1]] : k === 3 ? ORDER.map(w => [w, 0, w === 'OG' ? 0 : -Math.sign(ORDER.indexOf(w) - SLOT_OG) * .25]) : k === 4 ? ORDER.map(w => [w, 0, .5]) : [['OG', .5, 1]];
      return L.every(([w, a, b]) => { const N = NF(w); for (let i = Math.floor(Math.min(a, b) * N / ST) * ST; i <= Math.ceil(Math.max(a, b) * N / ST) * ST; i += ST) if (!tex.get(w + ((i % N) + N) % N)) return false; return true; }); },
    size: dim, get left() { return want.length + busy; },
    draw(c, w, f) {
      if (dead || !gl) return false; const N = NF(w), x = ((f * N) % N + N) % N, i = Math.floor(x / ST) * ST, t = (x - i) / ST, A = tex.get(w + i % N), B = tex.get(w + (i + ST) % N); if (!A || (!B && t > .002)) return false;
      const [a, b] = dim(w); if (c.width !== a || c.height !== b) { c.width = a; c.height = b; } if (cv.width < a || cv.height < b) { cv.width = Math.max(cv.width, a); cv.height = Math.max(cv.height, b); }
      const s = Math.PI * 2 / N; gl.viewport(0, cv.height - b, a, b); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B || A);
      gl.uniform1f(loc.da, t * ST * s); gl.uniform1f(loc.db, (t - 1) * ST * s); gl.uniform1f(loc.t, B ? t : 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const g = c.getContext('2d'); g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0, a, b, 0, 0, a, b); return true;
    }
  };
})();
const inout = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const stick = __d.getElementById('stick'), big = __d.getElementById('big'), crewLine = __d.getElementById('crewLine');
const sideL = __d.getElementById('sideL'), sideR = __d.getElementById('sideR');
// 12-05 两组字镜像对齐：两块都底边贴底，窗口宽度不同、句子折的行数不同 → 把两块拉成一样高，小标题永远在同一高度
function eqSides() { sideL.style.minHeight = sideR.style.minHeight = ''; const h = Math.max(sideL.offsetHeight, sideR.offsetHeight); sideL.style.minHeight = sideR.style.minHeight = h + 'px'; }
eqSides(); __w.addEventListener('resize', eqSides); __d.fonts && __d.fonts.ready.then(eqSides);
const cans = {}, stks = {}, cols = {};
for (const w of ORDER) { const el = __d.createElement('div'); el.className = 'col'; stick.appendChild(el); cols[w] = el; el.style.setProperty('--d', Math.abs(ORDER.indexOf(w) - ORDER.indexOf('OG')) * 62 + 'ms'); }
for (const [w, [x, y, vw, r]] of Object.entries(STK)) {
  const el = __d.createElement('div'); el.className = 'stk'; el.style.width = 'calc('+(vw) + ' * var(--vw))';
  el.innerHTML = `<div class="fl"><img data-src="stickers/${w.toLowerCase()}.webp" decoding="async" alt="${w}"></div><div class="tg"></div>`;   // 12-04 先不给 src，见 loadStk()
  el.addEventListener('mouseenter', () => { if (rowOn) setHot(w); });
  el.addEventListener('mouseleave', () => { if (rowOn && hotW === w) setHot(null); });
  el.addEventListener('click', () => { if (rowOn) openZoom(w); });
  stick.appendChild(el);
  stks[w] = { el, x, y, r };
}
// 12-04 SWOT 对话量到：整站在 SWOT 时后台预装 ①，11 张贴纸 webp 在提交画面时同步解码，SWOT 那一下卡 50～67ms
// → 贴纸图先不给 src，等访客真的在 ① 里滚 / 按键（或单独打开 ①、或用 ?step= 跳进来）才装；贴纸要到 12 罐那一屏才冒，时间够；decoding="async" 让解码不占主线程
let stkLoaded = false;
function loadStk() { if (stkLoaded) return; stkLoaded = true; __d.querySelectorAll('.stk img[data-src]').forEach(im => { im.src = im.dataset.src; im.removeAttribute('data-src'); }); }
if (__w.top === __w) loadStk(); else { __w.addEventListener('wheel', loadStk, { once: true, passive: true }); __w.addEventListener('keydown', loadStk, { once: true }); __w.addEventListener('scroll', loadStk, { once: true, passive: true }); }
let rowOn = false, hotW = null, preT = 0, flipT = 0;
function setHot(w) {
  hotW = w; __w.clearTimeout(preT); __w.clearTimeout(flipT); if (w) loadSm(w); if (w) preT = __w.setTimeout(() => { if (hotW === w) preload(w); }, 120);   // 停 0.4 秒（罐子已转完、不动了）才在后台装 3D；鼠标只是扫过不装，不会卡
  for (const k of ORDER) { cans[k].el.classList.toggle('hot', k === w); cols[k].classList.toggle('lit', k === w); if (k !== w) cans[k].hoverT = 0; }
  if (w) flipT = __w.setTimeout(() => { if (hotW === w) cans[w].hoverT = .5; }, 70);   // 停 0.12 秒才翻面：鼠标只是路过的罐子不转
  stick.classList.toggle('has-hot', !!w);
  for (const [k, s] of Object.entries(stks)) { s.el.classList.toggle('lit', k === w); s.el.classList.toggle('dim', !!w && k !== w); }
  if (BGFULL) stick.style.setProperty('--tint', w ? `color-mix(in srgb, ${colors[w] || '#003DA5'} 22%, #ffffff)` : 'var(--bg)');
}
for (const w of ORDER) {
  const el = __d.createElement('div'); el.className = 'can';
  el.innerHTML = w === 'OG' ? `<div class="lift"><canvas width="740" height="1340"></canvas></div><div class="nm">${w}</div>` : `<div class="lift"><canvas width="370" height="670"></canvas></div><div class="nm">${w}</div>`;
  el.addEventListener('mouseenter', () => { if (rowOn) setHot(w); });
  el.addEventListener('mouseleave', () => { if (rowOn && hotW === w) setHot(null); });
  el.addEventListener('click', () => { if (rowOn) openZoom(w); });
  stick.appendChild(el); cans[w] = { el, cv: el.querySelector('canvas'), hoverF: 0, hoverT: 0 };
}

let sp = 0, intro = 0, intro2 = 0, stT = 0, lastNow = 0, lastKey = '';
let stShown = false;
// 贴纸冒出来：一比一照 MyFrida 页尾源码 spawnTrailImage 的关键帧、时长、缓动、间隔（它最后淡掉，我们留下）
function placeSticker(s) { s.el.style.left = s.x * __w.innerWidth + 'px'; s.el.style.top = s.y * __w.innerHeight + s.el.offsetHeight / 2 + 'px'; }
function popStickers(on) {
  const cr = crewLine.getBoundingClientRect(), ox = cr.left + cr.width * .68, oy = cr.top + cr.height / 2;
  Object.values(stks).map(s => [s, Math.hypot(s.x * __w.innerWidth - ox, s.y * __w.innerHeight - oy)]).sort((a, b) => a[1] - b[1]).forEach(([s], i) => {
    s.anim?.cancel(); s.anim = null;
    if (!on) return;
    placeSticker(s); const r = s.r;
    s.anim = s.el.animate([
      { opacity: 0, transform: `translate(-50%, -50%) scale(.16) rotate(${r + 16}deg)` },
      { opacity: 1, offset: .22, transform: `translate(-50%, -50%) scale(1.08) rotate(${r - 2}deg)` },
      { opacity: 1, offset: .82, transform: `translate(-50%, -50%) scale(1) rotate(${r}deg)` },
      { opacity: 1, transform: `translate(-50%, -50%) scale(1) rotate(${r}deg)` }
    ], { duration: 4200, delay: i * 62, easing: 'cubic-bezier(.18, .86, .28, 1)', fill: 'forwards' });
  });
}
__w.addEventListener('resize', () => { if (stShown) Object.values(stks).forEach(placeSticker); });
// 12-04 试过“预热”（前面几步先把 12 罐 / 竖条 / 贴纸用几乎透明画一遍）：只是把卡挪到前面（第 4、10 下卡 133ms），12 罐出场那下也没消 → 撤掉了。
//   那一下卡的是核显第一次画 12 罐 + 竖条（藏掉这两样就不卡），要根治得改这一段的画法，见 12-04 汇报
const rnd = (k, n) => { const v = Math.sin(k * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); }, pop = t => t <= 0 ? 0 : 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);   // 弹一下：略微放大过头再回到 1
// 12-26 滑一下走一步：每一步 = [从哪, 到哪, 多久]；中间什么都不动的空档直接跳过
const EMB0 = __w.top !== __w, P_0 = EMB0 ? .05 : 0;
const SEG = [[P_0, .1701, 900], [.19, .3001, 1050], [.33, .4401, 1050], [.47, .7201, 1500], [.84, .9562, 1100], [1.06, 1.3001, 1300]];   // 罐子升起 / 转到洞察 / 转到创意 / 一排罐子出来 / 转背面 / 飞到右上角 = 已经是 Advertising
let pv = P_0, stp = 0, tw = null, nextDir = 0;
const tell12 = dir => { if (__w.top !== __w) __w.top.postMessage({ bl: dir }, '*'); };
__w.__stp = () => stp + (tw ? '走' : '停');   // 检查用
function ready4(k) {   // 这一步要转的角度先备好
  if (k === 0 || k === 1) Spin.need('OG', 0, .5); if (k === 2) Spin.need('OG', .5, 1);
  if (k >= 2) for (const w of ORDER) if (w !== 'OG') { const g = -Math.sign(ORDER.indexOf(w) - SLOT_OG) * .25; Spin.need(w, 0, g); }
  if (k >= 3) for (const w of ORDER) Spin.need(w, 0, .5);
  if (k >= 4) for (const w of ORDER) Spin.need(w, .5, k >= 5 || w === 'OG' ? 1 : .75);
}

function go1(dir, sure) {
  if (zoom.classList.contains('on')) return;
  if (waitGo) { if (dir > 0) return; __w.clearInterval(waitGo); waitGo = 0; }
  if (dir > 0 && !tw && !sure && stp < SEG.length) {
    // 飞到右上角之前：Advertising 的字要已经在底下了，才飞（不再停在一个空蓝底上）
    const T = __w.top, adOk = () => !EMB0 || !T.blNextReady || T.blNextReady();
    if (stp === SEG.length - 1 && !adOk()) return holdStep(stp, adOk, 30000);
    ready4(stp); if (!Spin.ok(stp)) return holdStep(stp, () => Spin.ok(stp), 2500);
  }
  if (tw) { const back = tw.end < stp || (tw.end === stp && tw.rev); if ((dir < 0) !== !!back) { const k = tw.seg, [a, b, D] = SEG[k], to = dir > 0 ? b : a; const c = pv; tw = { a: c, b: to, D: Math.max(250, D * Math.abs(to - c) / (b - a)), t0: 0, seg: k, end: dir > 0 ? k + 1 : k, rev: dir < 0 }; nextDir = 0; } else nextDir = dir; return; }   // 正在走：反着滑就倒回去；同方向再滑，走完接着下一步
  loadStk(); if (dir > 0 && stp >= SEG.length) return tell12('next'); if (dir < 0 && stp <= 0) return tell12('prev');
  const k = dir > 0 ? stp : stp - 1, [a, b, D] = SEG[k]; tw = { a: dir > 0 ? a : b, b: dir > 0 ? b : a, D: D * (dir > 0 ? 1 : .8), t0: 0, seg: k, end: dir > 0 ? k + 1 : k, rev: dir < 0 }; ready4(k); lastKey = '';
}
// 12-28 她：「罐子转的时候卡得要死」→ 这一步要转的角度还没备好就先不动，备好马上转（最多等 2.5 秒）；不再边转边现场解码
let waitGo = 0;
const holdStep = (k, test, max) => { const t0 = performance.now(), at = __w.top.blCur && __w.top.blCur(); __w.clearInterval(waitGo); waitGo = __w.setInterval(() => { if (tw || stp !== k || (__w.top.blCur && __w.top.blCur() !== at)) { __w.clearInterval(waitGo); waitGo = 0; return; }   /* 已经点顶栏走开了：不飞 */ if (test() || performance.now() - t0 > max) { __w.clearInterval(waitGo); waitGo = 0; go1(1, true); } }, 40); };
function landed() { stp = tw.end; const d = tw.rev ? -1 : 1; tw = null; if (stp < SEG.length) ready4(stp); if (stp === SEG.length && d > 0) { nextDir = 0; tell12('next'); if (EMB0) __w.setTimeout(() => { if (stp === SEG.length && !tw) Spin.free(); }, 4000); return; } if (nextDir) { const n = nextDir; nextDir = 0; go1(n); } }
function frame(now) {
  let end1 = false; if (tw) { if (!tw.t0) tw.t0 = now; const t = clamp((now - tw.t0) / tw.D); pv = lerp(tw.a, tw.b, t); end1 = t >= 1; } sp = pv;
  const p = sp, W = __w.innerWidth, H = __w.innerHeight;   // 12-01 页面加长给转场；原来各段的进度不变（p 到 1 = 原来走完）
  if (end1) landed(); const tr = SOFT(clamp((p - 1.06) / .24));   // 转场进度：0 = 12 罐那一屏，1 = 接上 ② 广告第一屏
  if (tr !== __w.blTr) { __w.blTr = tr; if (__w.top !== __w) __w.top.postMessage({ bl: 'tr', k: tr }, '*'); }   // 12-05 告诉整站飞罐进度，整站据此把 ② 垫在下面
  // 12-01 她：还是卡 → 在她的 Claude 页面里量：停着不动时这个循环每帧都重写整页，占核显约 10% → 画面没有任何东西在动时，这一帧什么都不写
  let moving = false; for (const w of ORDER) { const c = cans[w]; if (Math.abs(c.hoverT - c.hoverF) > 1e-3) moving = true; else c.hoverF = c.hoverT; }
  const key = `${sp}|${intro}|${intro2}|${W}x${H}`;
  if (!moving && key === lastKey) { __w.hoTick && __w.hoTick(p); lastNow = now; __w.requestAnimationFrame(frame); return; }
  lastKey = key;
  // ① 口号两行冒出来（一打开就冒）
  const lines = big.querySelectorAll('span');
  lines[0].style.transform = `translateY(${(1 - Math.max(ease(clamp(p / .06)), intro)) * 105}%)`;
  lines[1].style.transform = `translateY(${(1 - Math.max(ease(clamp((p - .01) / .06)), intro2)) * 105}%)`;
  // ② OG 升起
  const up = ease(clamp((p - .05) / .12));
  // ③ 转半圈 → 洞察；再转半圈 → 创意
  const t1 = SOFT(clamp((p - .19) / .09)), t2 = SOFT(clamp((p - .33) / .09));
  const ogF = (t1 + t2) / 2, tilt = -7 + Math.sin(t1 * Math.PI) * -6 + Math.sin(t2 * Math.PI) * 6;   // 一直歪着 -7 度，转的时候再多晃一点
  const ins = ease(clamp((p - .24) / .06)), idea = ease(clamp((p - .38) / .06)), sideOut = ease(clamp((p - .47) / .04));
  sideL.style.clipPath = ins >= 1 ? 'none' : `inset(calc(-100 * var(--vh)) 0 -10% ${(1 - ins) * 100}%)`;   // 12-01 上边放宽到整屏：佐证从文字上方冒出来时不被切   // 完全展开后不裁，佐证卡片才弹得出来     // 从罐子那一边往外展开
  sideL.style.transform = `translateX(calc(${(1 - ins) * 6} * var(--vw)))`; sideL.style.opacity = 1 - sideOut;
  sideR.style.clipPath = `inset(-10% ${(1 - idea) * 100}% -10% 0)`;
  sideR.style.transform = `translateX(calc(${-(1 - idea) * 6} * var(--vw)))`; sideR.style.opacity = 1 - sideOut;
  // ④ 另外 11 罐从 OG 背后滚出来（只转小半圈），大字往上收
  const out = SOFT(clamp((p - .52) / .2));
  big.style.transform = `translateY(${lerp(-big.offsetHeight / 2, -H * .5 + H * .05, out)}px) scale(${lerp(1, .48, out)})`;
  __w.hoTick && __w.hoTick(p);   // 12-03 接住 SWOT 客群飞过来的标签。12-05 挪到大标题摆好之后：原来在前面，第一帧大标题还没往上挪半个身子就量了，标签低一行
  const heroH = H * .74;
  const slotW = W * .92 / 12, canW = Math.min(slotW / .74, (H * .44) * 370 / 670), rowH = canW * 670 / 370, rowY = H * .7;
  // ⑥ 再往下：12 罐一起转到背面（从左到右一个接一个）
  // 预热时 11 罐（和各自的竖条）轮流露，每罐约 130ms（短了显卡来不及编完），同一时间只露一个（各罐照片格式不全一样，要每罐都过一遍显卡；叠在一起又会看得出来）
  const WARM_I = __w.warmVis ? Math.floor((now - __w.warmT0) / 130) : -1;
  if (__w.warmVis) lastKey = '';   // 预热这 1 秒每帧都要跑（不滚也要换下一罐）
  for (let i = 0; i < ORDER.length; i++) {
    const w = ORDER[i], c = cans[w];
    const sx = W * .04 + slotW * (i + .5);
    let h, cx, cy, rot, f, op = 1;
    if (w === 'OG') {
      h = lerp(heroH, rowH, out); cx = lerp(W / 2, sx, out); cy = lerp(H / 2 + (1 - up) * H * (__w.top !== __w ? .97 : .85), rowY, out);   // 12-07 整站里开头罐子完全在屏幕下面，跟客群交接那一屏一模一样，换页看不出
     
      rot = lerp(tilt * up + 10 * (1 - up), TILT[i], out); f = ogF;
    } else {
      const dist = i - SLOT_OG;
      h = lerp(heroH * .72, rowH, out); cx = lerp(W / 2, sx, out); cy = lerp(H / 2, rowY, out);
      rot = lerp(Math.sign(dist) * 10, TILT[i], out);
      f = -Math.sign(dist) * .25 * (1 - out); op = out > .005 ? 1 : (__w.warmVis && i === WARM_I ? .008 : 0);   // warmVis：停下来时显卡预编画法，只露 1 个罐子 0.8%（11 个叠一起就看得出来了；同一种画法编一次就够）
    }
    const flip = SOFT(clamp((p - .84 - i * .004) / .072)) * .5;
    if (c.hoverT !== c.hTo) { c.hFrom = c.hoverF; c.hTo = c.hoverT; c.hT0 = now; }   // 12-01 她：转得慢、怪 → 固定 0.38 秒，两头缓中间快
    c.hoverF = c.hFrom + (c.hTo - c.hFrom) * SOFT(clamp((now - c.hT0) / 460));
    if (out >= 1) f = flip + c.hoverF;
    if (tr > 0) {
      // 12-01 总对话：整站原地换块，① 最后一帧要跟 ② pour-fill 第 0 步的罐子对上 → 量出 ② 罐子（1600×900 画面里）中心 (1220,120)、罐长约 330、罐口朝右下 30°；② 整页按 1600×900 等比缩放放正中，这里照同一算法换算
      // 12-02 她：要直接跑成 ② 里倒酒那只罐子的样子 → 终点改成倒酒罐（照片左右翻过、罐口朝左下）：叠图量得中心 (1469,28.5)、罐长 400、转 -122°（= 238°，往左倒）、横向收 0.86
      // 12-03 ② 宽窗口重排：比 16:9 宽时按高缩放、右边那组贴窗口右边 → 罐子中心离右边 131K、离顶 28.5K；16:9 或更窄跟以前一样居中等比
      const wide = W / H > 16 / 9, K2 = wide ? H / 900 : Math.min(W / 1600, H / 900),
        // 12-03 她在 ② 里拖滑杆定的：罐子往右 25、往下 9、转 −1°（中心离右边 106K、离顶 37.5K，转 237° = −123°）
        ex = wide ? W - 106 * K2 : (W - 1600 * K2) / 2 + 1494 * K2,
        ey = wide ? 37.5 * K2 : (H - 900 * K2) / 2 + 37.5 * K2, eh = 400.2 * K2, ER = -123;
      if (w === 'OG') { h = lerp(h, eh, tr); cx = lerp(cx, ex, tr); cy = lerp(cy, ey, tr); rot = lerp(rot, ER, tr); f = lerp(f, 1, tr); }
      else { h = lerp(h, eh * .8, tr); cx = lerp(cx, ex, tr); cy = lerp(cy, ey, tr); rot = lerp(rot, ER, tr); f = lerp(f, f + .25, tr); op = 1 - clamp(tr * 1.8); }
    }
    if (c.base !== rowH) { c.base = rowH; c.el.style.height = rowH + 'px'; }   // 12-26 大小用缩放做，不再每帧改高度重新排版
    c.el.style.transform = `translate(${cx - canW / 2}px, ${cy - rowH / 2}px) rotate(${rot}deg) scale(${h / rowH})`;   // 12-24 她：「明明是同一个罐子，为什么换了一页就换了」→ 不再压窄，跟 ② 用同一只、同一个形状。原来：   // ② 是斜上方拍的照片，罐身看着窄 13%：转场最后横向收窄，外形才叠得上
    c.el.style.opacity = op; c.el.style.zIndex = w === 'OG' ? 30 : 20 - Math.abs(i - SLOT_OG);
    c.el.querySelector('.nm').style.opacity = clamp((out - .85) / .15) * (1 - clamp(tr * 5));
    if (c.lastF == null || Math.abs(c.lastF - f) > 2e-4) { if (op > 0 || c.lastF == null) { draw(c.cv, w, f); c.lastF = f; } }
    c.f = f; c.rot = rot;   // 点开时罐子从这里飞走要用
    const col = cols[w]; col.style.left = (sx - slotW * .44) + 'px'; col.style.width = (slotW * .88) + 'px'; col.style.top = (rowY - rowH * .78) + 'px';
    if (!col.style.backgroundImage) col.style.backgroundImage = `url(part4-性格罐/小样-大字转罐/pat/${w.toLowerCase()}.png?v=1204)`;   // 12-04 竖条用 PNG（webp 原样解码转的，像素一样）：有损 webp 走 YUV 画法，12 罐出场时显卡要现编 137ms
    const colWarm = __w.warmVis && i === WARM_I && out <= .95;   // 竖条也只露 1 条
    col.style.visibility = (out > .4 || colWarm) && tr < .3 ? 'visible' : 'hidden';
    col.style.opacity = colWarm ? '.008' : ''; col.style.transform = colWarm ? 'none' : '';   // 预热那 1 秒竖条也 2% 露一下；平时交回 CSS（.row-on 时变 1）
    col.style.translate = tr > 0 ? `0 calc(${tr * 40} * var(--vh))` : '';   // 转场时竖条往下沉走
  }
  // ⑤ 贴纸：滚到 12 罐那一屏就从 CREW 往外一张接一张冒（照 MyFrida 页尾），往回滚就收起
  if ((p >= .72 && tr < .02) !== stShown) { stShown = p >= .72 && tr < .02; popStickers(stShown); }
  // 转场：大字和小标签淡掉，背景变 ② 的蓝
  big.style.opacity = 1 - clamp(tr * 2.5); __d.getElementById('words').style.opacity = tr > 0 ? 1 - clamp(tr * 4) : '';
  const B0 = [238, 241, 245], B1 = [1, 55, 163];
  const EMB = __w.top !== __w;   // 12-05 她：飞罐时直接用 ② 的背景 → 装在整站里时背景淡成透明（整站把 ② 垫在下面）；单独打开照旧变蓝
  stick.style.background = tr > 0 ? (EMB ? `rgba(${B0.join(',')},${1 - clamp(tr * 1.4)})` : `rgb(${B0.map((v, i) => Math.round(lerp(v, B1[i], clamp(tr * 1.4)))).join(',')})`) : '';
  __d.documentElement.style.background = __d.body.style.background = EMB && tr > 0 ? 'transparent' : '';
  // 倒酒交给 ② 第一屏的真照片（代码画的酒柱像棍子，不用）
  __d.getElementById('hint').style.opacity = p > .02 ? 0 : 1;
  const on = out >= 1 && tr < .02;
  if (on !== rowOn) { rowOn = on; stick.classList.toggle('row-on', on); if (!on) setHot(null); }
  __w.requestAnimationFrame(frame);
}

// 点开：右边 3D 模型（隐藏罐.html，自己会慢慢转，可以拖），左边介绍
const zoom = __d.getElementById('zoom'), stage3d = __d.getElementById('stage3d');
function openZoom(w) {
  const info = INFO[w];
  __d.getElementById('zn').textContent = w; __d.getElementById('zd').textContent = info.d;
  zoom.style.setProperty('--zc', colors[w] || '#003DA5'); zoom.style.setProperty('--zpat', `url(part4-性格罐/小样-大字转罐/pat/${w.toLowerCase()}.png?v=1204)`);   // ?v=… 逼浏览器换新裁的花纹（12-01 她那边还在用旧图，竖线一直在）
  const zs = __d.getElementById('zstk'); if (STK[w]) { zs.removeAttribute('src'); zs.src = `stickers/${w.toLowerCase()}.webp`; zs.style.display = ''; } else zs.style.display = 'none';
  for (const g of pre.values()) { g.classList.remove('show'); runIf(g, false); }
  shownW = w; __w.clearTimeout(preT);
  // 12-01 她：点进去要过一会儿才出罐子 → 3D 没装好前先放正面图（摆在 3D 罐会出现的同一个位置），装好后 3D 淡入、图淡出
  placePoster(w);
  zoom.classList.add('on');
  // 12-01 她：「我点其中一个罐子，让这个罐子就转到了右边」→ 点的那一罐从那一排飞到右边 3D 罐的位置，边飞边变大、摆正、转回正面；落地后接正面图 / 3D
  // 量出来：3D 在飞的时候开始装会顿一下（0.2 秒）→ 还没开始装的，等落地再装
  let f;
  flyCan(w, () => {
    if (shownW !== w) return;
    poster.style.transition = 'none'; poster.classList.add('on'); poster.offsetWidth; poster.style.transition = '';
    f = preload(w); runIf(f, true);
    // 12-01 她：「点过去它重新闪了一下」→ 原来图淡出、3D 淡入同时进行，中间两个都半透明，罐子发白一下；改成图垫在下面不动，3D 在上面淡入完再撤图
    // 12-01 她：「先定住，然后一个虚影，然后再转」→ 不再淡入（淡入那 0.3 秒两个叠着就是虚影）：让 3D 先转回正面、画好，再一下子换上来
    let swapped = false;
    // 3D 完全透明时浏览器不让它画 → 照片盖在最上面，3D 直接在照片底下显示出来（被挡住看不见），它转回正面画好了再撤照片
    const swap = () => { if (swapped || shownW !== w) return; swapped = true; poster.style.transition = 'none'; poster.classList.remove('on'); poster.offsetWidth; poster.style.transition = ''; };
    const go = () => { if (shownW !== w) return; f.onShown = swap; f.style.transition = 'none'; f.classList.add('show'); f.offsetWidth; f.style.transition = '';
      f.contentWindow?.postMessage({ canRun: true, front: true }, '*'); __w.setTimeout(swap, 700); };
    if (f.ready) go(); else f.onReady = go;
  });
}
const flyer = __d.createElement('canvas'); flyer.id = 'flyer'; flyer.width = 740; flyer.height = 1340; __d.body.appendChild(flyer);
let flyRaf = 0, flyW = null;
function flyCan(w, done) {
  __w.cancelAnimationFrame(flyRaf); if (flyW) cans[flyW].el.style.visibility = '';
  const c = cans[w], a = c.cv.getBoundingClientRect(), b = poster.getBoundingClientRect();
  const h0 = c.cv.offsetHeight * (c.el.classList.contains('hot') ? 1.1 : 1), x0 = a.x + a.width / 2, y0 = a.y + a.height / 2, r0 = c.rot || 0, f0 = c.f || 0;
  const h1 = b.height, x1 = b.x + b.width / 2, y1 = b.y + b.height / 2, f1 = Math.round(f0) + 1;   // 12-01 她：要「一边转一边过去」→ 路上自己转一整圈，落地回到正面
  flyW = w; c.el.style.visibility = 'hidden'; flyer.style.display = 'block';
  const t0 = performance.now(), D = 620 * (__w.__slowFly || 1);   // __slowFly 只给测试放慢拍照用
  (function step(now) {
    // 12-01 她：「不是飞过去跳一下，是丝滑的」→ 直线、不往上抬，慢起慢停
    const k = clamp((now - t0) / D), e = inout(k), h = lerp(h0, h1, e), wd = h * 370 / 670;
    flyer.style.width = wd + 'px'; flyer.style.height = h + 'px';
    flyer.style.transform = `translate(${lerp(x0, x1, e) - wd / 2}px, ${lerp(y0, y1, e) - h / 2}px) rotate(${lerp(r0, 0, e)}deg)`;
    { const set = smFrames[w] || frames[w], n = set.length, im = set[((Math.round(lerp(f0, f1, e) * n) % n) + n) % n];
      if (im) { const x = flyer.getContext('2d'); x.clearRect(0, 0, flyer.width, flyer.height); x.drawImage(im, 0, 0, flyer.width, flyer.height); } }
    if (k < 1) flyRaf = __w.requestAnimationFrame(step);
    else { done(); __w.requestAnimationFrame(() => { flyer.style.display = 'none'; c.el.style.visibility = ''; flyW = null; }); }
  })(t0);
}
const poster = __d.getElementById('poster');
function placePoster(w) {
  // 照 隐藏罐.html 的镜头算：竖直视角 26°（窗口窄时放大），罐身（连罐口）高 = 0.194 × 舞台高 ÷ tan(视角/2)；正面图里罐身占 93.7% 高、中心在 50.5%
  const r = stage3d.getBoundingClientRect(), fov = 26 * Math.max(1, 1.35 / (r.width / r.height)) * Math.PI / 180;
  const ih = .198 * r.height / Math.tan(fov / 2) / .937, iw = ih * 370 / 670;
  poster.src = (smFrames[w] || frames[w])?.[0]?.src || `frames48/${w.toLowerCase()}-00.webp`;
  Object.assign(poster.style, { width: iw + 'px', height: ih + 'px', left: (r.width - iw) / 2 + 'px', top: r.height * .484 - ih * .505 + 'px' });
  stage3d.style.setProperty('--shy', r.height * .484 - ih * .505 + ih * .965 + 'px'); stage3d.style.setProperty('--shw', iw * 1.05 + 'px');   // 脚下影子贴着罐底
}
// 12-01 她：点开要等一会儿才出罐子 → 鼠标一放到罐子 / 贴纸上就先在后台把这罐的 3D 装好，最多留 3 个
const pre = new Map(); let shownW = null;
function preload(w) {
  if (pre.has(w)) { const f = pre.get(w); pre.delete(w); pre.set(w, f); return f; }
  // 12-01 量出来：3D 罐在同一个进程里装，装的那一下整页卡住（扫过罐子时最长 0.9 秒）→ 换个主机名（localhost ↔ 127.0.0.1）让浏览器放到另一个进程里装，页面不受影响
  const f = __d.createElement('iframe'); f.src = OTHER + MODEL(w).replace('../../', BASE); f.ready = false;
  const done = () => { if (f.ready) return; f.ready = true; if (shownW !== w) runIf(f, false); f.onReady?.(); };
  f.onCanReady = done;   // 12-01 不再多等 0.25 秒：换上来前会等它转回正面画好（canShown） setTimeout(done, 6000);
  stage3d.appendChild(f); pre.set(w, f);
  while (pre.size > 3) { const [k, g] = pre.entries().next().value; if (k === shownW) { pre.delete(k); pre.set(k, g); continue; } g.remove(); pre.delete(k); }
  return f;
}
// 12-01 她：还是卡 → 量出来是后台装好的 3D 罐一直在画；没在看的那几罐停住，只让正在看的那一罐转
function runIf(f, on) { f.contentWindow?.postMessage({ canRun: on }, '*'); }
const OTHER = __w.location.hostname === 'localhost' ? __w.location.protocol + '//127.0.0.1:' + __w.location.port : __w.location.hostname === '127.0.0.1' ? __w.location.protocol + '//localhost:' + __w.location.port : __w.location.origin;
const BASE = __w.location.pathname.replace(/[^/]*\/[^/]*\/[^/]*$/, '');   // 罐你是谁Candidate 那一层
__w.addEventListener('message', e => { for (const f of pre.values()) if (f.contentWindow === e.source) { if (e.data?.canReady) f.onCanReady?.(); if (e.data?.canShown) f.onShown?.(); } });
function closeZoom() { zoom.classList.remove('on'); poster.classList.remove('on'); shownW = null;
  __w.cancelAnimationFrame(flyRaf); flyer.style.display = 'none'; if (flyW) { cans[flyW].el.style.visibility = ''; flyW = null; } __w.setTimeout(() => { if (shownW) return; for (const g of pre.values()) { g.classList.remove('show'); runIf(g, false); } }, 300); }
__d.getElementById('zx').onclick = closeZoom;
__w.addEventListener('keydown', e => { if (e.key === 'Escape') closeZoom(); });

(async () => {
  await load('OG'); colors.OG = pickColor('OG');
  __w.__blOK = true;   // 12-23 告诉整站：可以给人看了（不用等后面补的那几百张图）
  __d.getElementById('loading').style.opacity = 0; __w.setTimeout(() => __d.getElementById('loading').remove(), 300);
  const t0 = performance.now();
  (function introTick(now) { const k = (now - t0) / 700; intro = ease(clamp(k)); intro2 = ease(clamp(k - .12)); if (k < 1.2) __w.requestAnimationFrame(introTick); })(t0);
  __w.requestAnimationFrame(frame);
  await Promise.all(ORDER.filter(w => w !== 'OG').map(w => loadFront(w).then(() => { colors[w] = pickColor(w); cans[w].lastF = null; lastKey = ''; })));
  __w.__ready = true;
  // 12-02 总对话转她的话：给她看改动只给这一块的链接、直接停在改的那一步 → ?step=1～6 跳到那一步；?step=5&open=NERD 再点开那一罐
  //   1 大标题　2 OG 升起　3 洞察　4 创意　5 12 罐一排　6 最后一帧（接 ② 的位置）
  // 12-03 她：看接缝不想从 ① 开头滑 → 整站链接 start.html#3&step=6 也能直接跳（从外层网址的 # 里读 step）
  // 整站一打开就把 # 改回 #3，所以读它最初打开的网址；只认一次，往回翻再进来就不跳了
  let topStep = null; try { const T = __w.top; if (T !== __w && !T.__blStepUsed) { const u = (T.performance.getEntriesByType('navigation')[0] || {}).name || ''; topStep = (u.match(/step=(\w+)/) || [])[1]; if (topStep) T.__blStepUsed = 1; } } catch (e) {}
  const q = new URLSearchParams(__w.location.search), STEP = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 5, 6: 6 }, sv = STEP[q.get('step') || topStep];
  if (sv !== undefined) {
    loadStk();
    stp = sv; pv = sv ? SEG[sv - 1][1] : P_0; ready4(sv); lastKey = '';
    const ow = (q.get('open') || '').toUpperCase();
    if (cans[ow]) __w.setTimeout(() => openZoom(ow), 600);
  }
})();


;Object.defineProperties(__w,{"LABC":{configurable:true,enumerable:true,get(){return LABC},set(__v){}},"WHY":{configurable:true,enumerable:true,get(){return WHY},set(__v){}},"GROUP":{configurable:true,enumerable:true,get(){return GROUP},set(__v){}},"fillSt":{configurable:true,enumerable:true,get(){return fillSt},set(__v){}},"fillT":{configurable:true,enumerable:true,get(){return fillT},set(__v){}},"clab":{configurable:true,enumerable:true,get(){return clab},set(__v){}},"cx":{configurable:true,enumerable:true,get(){return cx},set(__v){cx=__v}},"cy":{configurable:true,enumerable:true,get(){return cy},set(__v){cy=__v}},"lx":{configurable:true,enumerable:true,get(){return lx},set(__v){lx=__v}},"ly":{configurable:true,enumerable:true,get(){return ly},set(__v){ly=__v}},"labOn":{configurable:true,enumerable:true,get(){return labOn},set(__v){labOn=__v}},"goal":{configurable:true,enumerable:true,get(){return goal},set(__v){}},"LABV":{configurable:true,enumerable:true,get(){return LABV},set(__v){}},"showLab":{configurable:true,enumerable:true,get(){return showLab},set(__v){}},"hideLab":{configurable:true,enumerable:true,get(){return hideLab},set(__v){}},"ccur":{configurable:true,enumerable:true,get(){return ccur},set(__v){}},"ux":{configurable:true,enumerable:true,get(){return ux},set(__v){ux=__v}},"uy":{configurable:true,enumerable:true,get(){return uy},set(__v){uy=__v}}});

// ===== 12-01 悬停说明（她定：点亮一组 + 跟着鼠标的小标签）=====
// [类别, 大数字, 一句话, 出处]：4 个热词照证据库 6.4；7 个常用词是 TikTok 同名话题帖子数（HashtagRadar，12-01 查）
// 12-01 标签颜色：原来用程序从罐身照片边上自动取的色，取到侧面阴影，发灰（NERD 灰紫、NONCHALANT 灰蓝）→ 改用每罐花纹的主色
const LABC = { FOODIE: '#e0601b', GAMER: '#17161d', GOAT: '#7a5512', ICON: '#791f6a', INTROVERT: '#2c3c54', JOKESTER: '#c81f30', NERD: '#14295b', NONCHALANT: '#0e5a69', OG: '#003DA5', OVERTHINKER: '#52328f', POOKIE: '#d9588f', UNC: '#1d5034' };
const WHY = {
  GOAT: ['Gen Z slang', 'Top', 'of slang mentions, year after year', 'Synthesio · UK · 2024–25'],
  NONCHALANT: ['Gen Z slang', '+701%', 'mentions in one year', 'Synthesio · UK · 2024→25'],
  UNC: ['Gen Z slang', '2025', 'one of the most viral slang terms', 'Mental Floss · 2025'],
  POOKIE: ['Gen Z slang', '2025', 'in the Social Dictionary', 'Sprout Social · 2025'],
  ICON: ['Personality', '866K', 'TikTok posts with #icon', 'HashtagRadar · checked Dec 2026'],
  OVERTHINKER: ['Personality', '369K', 'TikTok posts with #overthinker', 'HashtagRadar · checked Dec 2026'],
  INTROVERT: ['Personality', '793K', 'TikTok posts with #introvert', 'HashtagRadar · checked Dec 2026'],
  JOKESTER: ['Personality', '17K', 'TikTok posts with #jokester', 'HashtagRadar · checked Dec 2026'],
  NERD: ['Hobby', '1.5M', 'TikTok posts with #nerd', 'HashtagRadar · checked Dec 2026'],
  GAMER: ['Hobby', '20.7M', 'TikTok posts with #gamer', 'HashtagRadar · checked Dec 2026'],
  FOODIE: ['Hobby', '13M', 'TikTok posts with #foodie', 'HashtagRadar · checked Dec 2026'],
  OG: ['The original', 'OG', 'the standard can, for longtime fans', ''],
};
const GROUP = { slang: ['GOAT', 'NONCHALANT', 'UNC', 'POOKIE'], every: ['ICON', 'OVERTHINKER', 'INTROVERT', 'JOKESTER', 'NERD', 'GAMER', 'FOODIE'], og: [] };
const fillSt = () => { for (const [w, s] of Object.entries(__w.stks)) { const [, n, t] = WHY[w];
  s.el.style.setProperty('--c', LABC[w]); s.el.querySelector('.tg').innerHTML = `<b>${n}</b>${t}`; } };
fillSt(); const fillT = __w.setInterval(() => { fillSt(); if (__w.__ready) __w.clearInterval(fillT); }, 500);
// 跟着鼠标的小标签（靠右 / 靠下时换到鼠标另一边）
const clab = __d.createElement('div'); clab.id = 'clab'; __d.body.appendChild(clab);
let cx = 0, cy = 0, lx = 0, ly = 0, labOn = false;
__w.addEventListener('pointermove', e => { cx = e.clientX; cy = e.clientY; });
const goal = () => { const wd = clab.offsetWidth, hd = clab.offsetHeight; return [cx + 22 + wd > __w.innerWidth - 12 ? cx - 22 - wd : cx + 22, cy + 24 + hd > __w.innerHeight - 12 ? cy - 24 - hd : cy + 24]; };
const LABV = (__d.documentElement.className.match(/lab-(\w)/) || [])[1];
(function follow() { if (labOn && LABV === 'f') { const r = __d.querySelector('.wchips').getBoundingClientRect(); clab.style.transform = `translate(${r.x + r.width / 2 - clab.offsetWidth / 2}px, ${r.y + r.height / 2 - clab.offsetHeight / 2}px)`; } else if (labOn) { const [gx, gy] = goal(); lx += (gx - lx) * .3; ly += (gy - ly) * .3; clab.style.transform = `translate(${lx}px, ${ly}px)`; } __w.requestAnimationFrame(follow); })();
const showLab = w => { const [k, n, t, c] = WHY[w]; clab.innerHTML = `<span class="k"><i class="kw">${w} · </i>${k}</span><span class="n">${n}</span><span class="t">${t}</span>${c ? `<cite>${c}</cite>` : ''}`;
  __w.stick.classList.add('labon'); clab.style.setProperty('--c', LABC[w]); if (!labOn && LABV !== 'f') { [lx, ly] = goal(); clab.style.transform = `translate(${lx}px, ${ly}px)`; } clab.classList.add('on'); labOn = true; };
const hideLab = () => { clab.classList.remove('on'); labOn = false; __w.stick.classList.remove('labon'); };
for (const [w, s] of Object.entries(__w.stks)) { s.el.addEventListener('mouseenter', () => { if (__w.rowOn) showLab(w); }); s.el.addEventListener('mouseleave', hideLab); }
// 12-01 她：放在罐子上就不要有这些东西了 → 罐子不弹小标签，只有贴纸弹
// 点亮一组
__d.querySelectorAll('.wchips i').forEach(ch => {
  ch.addEventListener('mouseenter', () => { const g = GROUP[ch.dataset.g]; __w.stick.classList.add('grp'); for (const [w, s] of Object.entries(__w.stks)) s.el.classList.toggle('hl', g.includes(w)); if (ch.dataset.g === 'og') { __w.setHot('OG'); showLab('OG'); } });
  ch.addEventListener('mouseleave', () => { __w.stick.classList.remove('grp'); Object.values(__w.stks).forEach(s => s.el.classList.remove('hl')); if (ch.dataset.g === 'og') { __w.setHot(null); hideLab(); } });
});


// 12-01 指着罐子：鼠标变成「CLICK TO OPEN」圆（跟着鼠标，颜色跟这一罐）
const ccur = __d.createElement('div'); ccur.id = 'ccur'; ccur.innerHTML = 'Click<br>to open'; __d.body.appendChild(ccur);
let ux = 0, uy = 0;
__w.addEventListener('pointermove', e => { ux = e.clientX; uy = e.clientY; ccur.style.transform = `translate(${ux}px, ${uy}px)`; });
for (const w of __w.ORDER) {
  __w.cans[w].el.addEventListener('mouseenter', () => { if (!__w.rowOn) return; ccur.classList.add('on'); });
  __w.cans[w].el.addEventListener('mouseleave', () => ccur.classList.remove('on'));
}
__w.addEventListener('click', () => ccur.classList.remove('on'));
// 12-01 指着贴纸：鼠标变成这张贴纸的圆贴（数字 + 一句话，罐子颜色）；指着罐子还是 Click to open
for (const [w, st] of Object.entries(__w.stks)) {
  st.el.addEventListener('mouseenter', () => { if (!__w.rowOn) return; const [, n, t] = WHY[w]; ccur.innerHTML = `<span class="in"><b style="font-size:${n.length > 4 ? 22 : 27}px">${n}</b><i>${t}</i></span>`; ccur.style.setProperty('--c', LABC[w]); ccur.classList.add('num', 'on'); });   // 12-01 她：+701% 在圆里排版有问题 → 数字和说明打包居中，长数字缩小
  st.el.addEventListener('mouseleave', () => ccur.classList.remove('on'));
}
for (const w of __w.ORDER) __w.cans[w].el.addEventListener('mouseenter', () => { ccur.innerHTML = 'Click<br>to open'; ccur.style.removeProperty('--c'); ccur.classList.remove('num'); });


;Object.defineProperties(__w,{"TEXW":{configurable:true,enumerable:true,get(){return TEXW},set(__v){}},"one":{configurable:true,enumerable:true,get(){return one},set(__v){}},"oneStarted":{configurable:true,enumerable:true,get(){return oneStarted},set(__v){oneStarted=__v}},"idleT":{configurable:true,enumerable:true,get(){return idleT},set(__v){idleT=__v}},"startOne":{configurable:true,enumerable:true,get(){return startOne},set(__v){}},"gpuWarmed":{configurable:true,enumerable:true,get(){return gpuWarmed},set(__v){gpuWarmed=__v}},"warmGpu":{configurable:true,enumerable:true,get(){return warmGpu},set(__v){warmGpu=__v}},"warmVis":{configurable:true,enumerable:true,get(){return warmVis},set(__v){warmVis=__v}},"warmT0":{configurable:true,enumerable:true,get(){return warmT0},set(__v){warmT0=__v}},"armIdle":{configurable:true,enumerable:true,get(){return armIdle},set(__v){}},"oneReady":{configurable:true,enumerable:true,get(){return oneReady},set(__v){oneReady=__v}},"oneTex":{configurable:true,enumerable:true,get(){return oneTex},set(__v){oneTex=__v}},"texWant":{configurable:true,enumerable:true,get(){return texWant},set(__v){texWant=__v}},"oneRaf":{configurable:true,enumerable:true,get(){return oneRaf},set(__v){oneRaf=__v}},"oneW":{configurable:true,enumerable:true,get(){return oneW},set(__v){oneW=__v}},"sendTex":{configurable:true,enumerable:true,get(){return sendTex},set(__v){sendTex=__v}},"_setHot":{configurable:true,enumerable:true,get(){return _setHot},set(__v){}},"_closeOld":{configurable:true,enumerable:true,get(){return _closeOld},set(__v){}},"oneShown":{configurable:true,enumerable:true,get(){return oneShown},set(__v){oneShown=__v}},"openFlat":{configurable:true,enumerable:true,get(){return openFlat},set(__v){openFlat=__v}}});

// ===== 12-01 小样：只用一个 3D 罐（她：「你是不是重新搞了个……两个连在一起？」→ 同一个 3D 罐从那一排直接飞到右边，中间不换东西）=====
// 后台只开一个 3D 罐；鼠标放到哪罐就给它换上那罐的贴图（提前存好的 2048 宽贴图，罐子demo/tex2048/）；点下去，3D 罐出现在那一排这罐的位置、同样大小角度，再整个飞过去、边飞边转
const TEXW = 2048;
{ const st = __d.createElement('style'); st.textContent = '#zoom .stage3d::before { transition: opacity .25s; } #zoom.flying .stage3d::before { opacity: 0; }'; __d.head.appendChild(st); }   // 罐子飞到了，脚下影子才出来
const one = __d.createElement('iframe'); one.id = 'one';
one.style.cssText = 'position:fixed;left:0;top:0;width:10px;height:10px;border:0;z-index:70;opacity:0;pointer-events:none;';
// 12-01 她：「不能打大叉吧？」→ 3D 这一层盖住了右上角的 ×：右上角挖掉一块露出 ×（罐子在中间，碰不到）
one.style.clipPath = 'polygon(0 0, calc(100% - calc(3 * var(--vw)) - 76px) 0, calc(100% - calc(3 * var(--vw)) - 76px) calc(calc(3 * var(--vh)) + 76px), 100% calc(calc(3 * var(--vh)) + 76px), 100% 100%, 0 100%)';
__d.body.appendChild(one);
// 12-01 量出来：边滚边装 3D 会顿一下（最长 0.25 秒）→ 等不滚了 0.4 秒再在后台装；一直在滚的话，罐子那一排出来时再装
let oneStarted = false, idleT = 0;
const startOne = () => { if (oneStarted) return; oneStarted = true; one.src = __w.OTHER + __w.MODEL('OG').replace('../../', __w.BASE) + '&texw=' + TEXW; };
// 12-04 查到根子：12 罐那一排第一次出来卡 150～230ms，是显卡（Edge 的 Graphite + D3D11）第一次遇到罐底椭圆阴影、花纹竖条这几种画法，
//   当场编着色器（trace 里 CompileShaderFXC 184 + 247ms）；编过一次就记住了。
// → 访客在 ① 里停下来、画面不动时，在左上角用页面里真的样式（同样的 class）摆一小组样品：一条竖条、一个带罐底影子和罐名的小罐、一张贴纸，
//   2% 透明（看不出来），让显卡提前编好；1 秒后拿掉
let gpuWarmed = false;
function warmGpu() {
  if (gpuWarmed) return; gpuWarmed = true;
  const mk = cls => { const b = __d.createElement('div'); b.className = cls; b.style.cssText = 'position:fixed;left:0;top:0;width:60px;height:110px;opacity:.008;pointer-events:none;z-index:99;overflow:hidden;background:none'; return b; };
  const sample = '<div class="col" style="left:2px;width:24px;top:0;visibility:visible;background-image:url(part4-性格罐/小样-大字转罐/pat/og.png?v=1204)"></div>' +
    '<div class="can" style="height:90px;transform:translate(26px,4px) rotate(-6deg)"><div class="lift"><canvas width="4" height="7"></canvas></div><div class="nm">OG</div></div>' +
    '<div class="stk" style="opacity:1;width:30px;transform:translate(20px,60px) rotate(-8deg)"><div class="fl"><img src="stickers/goat.webp" alt=""></div></div>';
  const a = mk('row-on'), b = mk('row-on has-hot'); a.innerHTML = sample; b.innerHTML = sample; b.querySelector('.col').classList.add('lit');
  __d.body.append(a, b);
  // 罐子画布里的照片（webp 走 YUV 画法）只有罐子真的露面时才交给显卡画 → 让那 11 个罐子（这时躲在大罐子后面）和竖条也 2% 透明露 1 秒
  warmVis = true; warmT0 = performance.now(); __w.lastKey = '';
  __w.setTimeout(() => { a.remove(); b.remove(); warmVis = false; __w.lastKey = ''; }, __w.ORDER.length * 130 + 150);
}
var warmVis = false, warmT0 = 0;
// 12-04 总对话核出：访客匀速往下滚（每 1.3 秒一下）时，两下之间停 0.4 秒就开始预热，编着色器的卡挪到了 ① 开头
// → 预热只在访客停手超过 1.5 秒（比匀速滚的间隔长）、画面完全静止时做；3D 罐起步（WebGL）也卡显卡，同样等停手 1.5 秒，排在预热后面
const armIdle = () => {
  __w.clearTimeout(idleT); if (oneStarted && gpuWarmed) return;
  idleT = __w.setTimeout(() => { if (!__w.__ready) return armIdle(); if (!gpuWarmed) { warmGpu(); __w.setTimeout(armIdle, __w.ORDER.length * 130 + 200); } else startOne(); }, 1500);
};   // 停下 0.4 秒：先让显卡编好画法，再停 0.4 秒才装 3D 罐，两件事不挤在一起
__w.addEventListener('wheel', armIdle, { passive: true }); __w.addEventListener('scroll', armIdle, { passive: true });
__w.addEventListener('pointermove', () => { if (idleT && !oneStarted) armIdle(); }, { passive: true });   // 12-23 鼠标还在罐子上划，也算没停手（装 3D 那一下会让整页停住）
// 12-04 总对话量到：整站在 SWOT 时就后台预装 ①，访客在 SWOT 滚、① 收不到滚轮 → 0.4 秒后照样装 3D 罐（隐藏罐.html 里也读像素），SWOT 卡 300ms
// → 装在整站里时，等访客真的在 ① 里滚了再装；单独打开照旧一打开就等
if (__w.top === __w) armIdle();
// 12-01 总对话拼成一屏一块的整站（start.html）：滚到底还往下滚 → 叫整站翻到 ②；在最顶还往上滚 → 翻回上一屏（单独打开时没人收，不影响）
{
  let old = 0, ty = null;
  __w.addEventListener('wheel', e => { const G = __w.top.blSwipe; let g; if (G) g = G(e); else { g = Math.abs(e.deltaY) < 4 || performance.now() - old < 450 ? 0 : Math.sign(e.deltaY); if (g) old = performance.now(); } if (g) __w.go1(g); }, { passive: true });
  __w.addEventListener('keydown', e => { if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); __w.go1(1); } else if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); __w.go1(-1); } });
  __w.addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true });
  __w.addEventListener('touchend', e => { if (ty == null) return; const d = ty - e.changedTouches[0].clientY; ty = null; if (!__w.top.blSwipe && Math.abs(d) > 40) __w.go1(Math.sign(d)); }, { passive: true });
  __w.addEventListener('message', e => { if (e.data && e.data.blRewind && !__w.tw && __w.stp === __w.SEG.length) __w.go1(-1); });   // 从 Advertising 往回滑：同一下就把罐子飞回来，不用再滑一次
  __w.setTimeout(() => { __w.ready4(0); __w.Spin.need('OG', .5, 1); }, 300);
}
// 12-04 量到：一直在滚时这里等那一排出来就装 3D 罐，WebGL 起步让显卡卡 150～220ms，正好卡在 12 罐滚出来那几下
// → 只在停下来 0.4 秒时装（悬停、点开某一罐之前人本来就会停）；点开时 3D 还没好，openZoom 自己会等它
// (function watchRow() { if (oneStarted) return; if (rowOn) startOne(); else requestAnimationFrame(watchRow); })();
let oneReady = false, oneTex = null, texWant = null, oneRaf = 0, oneW = null;
__w.__oneLog = [];
__w.addEventListener('message', e => { if (e.source !== one.contentWindow) return; const d = e.data || {};
  if (d.canReady) { oneReady = true; oneTex = 'OG'; one.contentWindow.postMessage({ canRun: false }, '*'); __w.__oneLog.push(['3D装好', Math.round(performance.now())]); if (texWant) sendTex(texWant); }
  if (d.texDone) { oneTex = d.texDone; __w.__oneLog.push(['换贴图', d.texDone, d.loadMs, d.uploadMs]); } });
function sendTex(w) { texWant = w; if (!oneReady || oneTex === w) return; const T = __w.BASE + '罐子demo/tex' + TEXW + '/' + w.toLowerCase();
  one.contentWindow.postMessage({ setTex: { id: w, col: T + '-col.webp', orm: T + '-orm.webp', hm: T + '-hm.webp' } }, '*'); }
const _setHot = __w.setHot;
__w.setHot = function (w) { _setHot(w); __w.clearTimeout(__w.preT); if (w) sendTex(w); };   // 不再一罐一个 3D：只给这一个换贴图
const _closeOld = __w.closeZoom;
// 12-23 她：「点开罐子会卡」→ 量到：3D 还没装好就点，旧办法会现场再搭一个 3D，罐子落地时整页停半秒，而且每罐都搭一次。
//   改成：先用照片飞过去、摆好不动；画面静止了才装那唯一一个 3D 罐，装好后转到正面、画好了再把照片撤掉。以后每罐只换贴图
let oneShown = null;
__w.addEventListener('message', e => { if (e.source === one.contentWindow && e.data && e.data.canShown && oneShown) { const f = oneShown; oneShown = null; f(); } });
function openFlat(w) {
  if (!(__w.smFrames[w] || __w.frames[w])?.length) return;   // 这罐的图还没下载完：先不打开（原来会报错、卡在半路）
  const info = __w.INFO[w];
  __d.getElementById('zn').textContent = w; __d.getElementById('zd').textContent = info.d;
  __w.zoom.style.setProperty('--zc', __w.colors[w] || '#003DA5'); __w.zoom.style.setProperty('--zpat', `url(part4-性格罐/小样-大字转罐/pat/${w.toLowerCase()}.png?v=1204)`);
  const zs = __d.getElementById('zstk'); if (__w.STK[w]) { zs.removeAttribute('src'); zs.src = `stickers/${w.toLowerCase()}.webp`; zs.style.display = ''; } else zs.style.display = 'none';
  __w.shownW = w; __w.clearTimeout(__w.preT); __w.clearTimeout(idleT); __w.placePoster(w); __w.zoom.classList.add('on');
  __w.flyCan(w, () => {
    if (__w.shownW !== w) return;
    __w.poster.style.transition = 'none'; __w.poster.classList.add('on'); __w.poster.offsetWidth; __w.poster.style.transition = '';
    sendTex(w);
    __w.setTimeout(() => { if (__w.shownW !== w) return; startOne();
      (function land() {
        if (__w.shownW !== w) return;
        if (!oneReady || oneTex !== w) { if (oneReady && texWant !== w) sendTex(w); __w.requestAnimationFrame(land); return; }
        const s = __w.stage3d.getBoundingClientRect(); Object.assign(one.style, { left: s.x + 'px', top: s.y + 'px', width: s.width + 'px', height: s.height + 'px', transform: 'none' });
        oneW = w;
        const swap = () => { if (__w.shownW !== w) return; one.style.opacity = 1; one.style.pointerEvents = 'auto';
          __w.requestAnimationFrame(() => __w.requestAnimationFrame(() => { if (__w.shownW !== w) return; __w.poster.style.transition = 'none'; __w.poster.classList.remove('on'); __w.poster.offsetWidth; __w.poster.style.transition = ''; })); };
        oneShown = swap; __w.setTimeout(() => { if (oneShown === swap) { oneShown = null; swap(); } }, 900);
        __w.requestAnimationFrame(() => one.contentWindow.postMessage({ canRun: true, front: true }, '*'));
      })();
    }, 120);
  });
}
__w.openZoom = function (w) {
  if (!oneReady) { __w.__oneLog.push(['3D 还没装好，先用照片', w]); return openFlat(w); }
  if (oneTex !== w) {   // 鼠标一碰到罐子就开始换贴图了，只差几十毫秒：等它换好再起飞（最多等 0.4 秒）
    sendTex(w); const t0 = performance.now();
    return (function wait() { if (oneTex === w) { __w.__oneLog.push(['等贴图', Math.round(performance.now() - t0)]); __w.openZoom(w); } else if (performance.now() - t0 > 400) openFlat(w); else __w.requestAnimationFrame(wait); })();
  }
  const info = __w.INFO[w];
  __d.getElementById('zn').textContent = w; __d.getElementById('zd').textContent = info.d;
  __w.zoom.style.setProperty('--zc', __w.colors[w] || '#003DA5'); __w.zoom.style.setProperty('--zpat', `url(part4-性格罐/小样-大字转罐/pat/${w.toLowerCase()}.png?v=1204)`);
  const zs = __d.getElementById('zstk'); if (__w.STK[w]) { zs.removeAttribute('src'); zs.src = `stickers/${w.toLowerCase()}.webp`; zs.style.display = ''; } else zs.style.display = 'none';
  __w.shownW = w; __w.clearTimeout(__w.preT);
  __w.placePoster(w); __w.poster.classList.remove('on'); __w.zoom.classList.add('on');
  const s = __w.stage3d.getBoundingClientRect(), b = __w.poster.getBoundingClientRect(), c = __w.cans[w], a = c.cv.getBoundingClientRect();
  Object.assign(one.style, { left: s.x + 'px', top: s.y + 'px', width: s.width + 'px', height: s.height + 'px' });
  const h0 = c.cv.offsetHeight * (c.el.classList.contains('hot') ? 1.1 : 1), x0 = a.x + a.width / 2, y0 = a.y + a.height / 2, r0 = c.rot || 0, f0 = c.f || 0, f1 = Math.round(f0) + 1;
  const x1 = b.x + b.width / 2, y1 = b.y + b.height / 2, s0 = h0 / b.height;
  one.style.transformOrigin = `${x1 - s.x}px ${y1 - s.y}px`;
  const set = e => { one.style.transform = `translate(${__w.lerp(x0 - x1, 0, e)}px, ${__w.lerp(y0 - y1, 0, e)}px) rotate(${__w.lerp(r0, 0, e)}deg) scale(${__w.lerp(s0, 1, e)})`; };
  set(0); oneW = w;
  one.contentWindow.postMessage({ canRun: true }, '*'); one.contentWindow.postMessage({ pose: { angle: f0 } }, '*');
  __w.requestAnimationFrame(() => __w.requestAnimationFrame(() => { if (__w.shownW !== w) return;
    one.style.opacity = 1; c.el.style.visibility = 'hidden'; __w.zoom.classList.add('flying');
    const D = 620 * (__w.__slowFly || 1); one.contentWindow.postMessage({ spin: { from: f0, to: f1, dur: D } }, '*');
    const t0 = performance.now();
    (function step(now) { const k = __w.clamp((now - t0) / D); set(__w.inout(k)); if (k < 1) oneRaf = __w.requestAnimationFrame(step); else { __w.zoom.classList.remove('flying'); one.style.pointerEvents = 'auto'; c.el.style.visibility = ''; } })(t0);
  }));
};
__w.closeZoom = function () { __w.cancelAnimationFrame(oneRaf); __w.zoom.classList.remove('flying'); one.style.opacity = 0; one.style.pointerEvents = 'none'; one.contentWindow?.postMessage({ canRun: false }, '*'); if (oneW) __w.cans[oneW].el.style.visibility = ''; oneW = null; _closeOld(); };
__d.getElementById('zx').onclick = __w.closeZoom;


;Object.defineProperties(__w,{});

(function () {
  let inSite = false; try { inSite = __w.top !== __w && __w.parent === __w.top && !__w.parent.document.getElementById('ho'); } catch (e) {}
  if (!inSite) return;   // 单独打开、或装在 SWOT 全程页里（那边自己有标签）时不画
  const box = __d.createElement('div'); box.id = 'hoL'; __d.body.appendChild(box);
  const mk = (c, t) => { const e = __d.createElement('div'); e.className = 't ' + c; e.textContent = t; box.appendChild(e); return e; };
  const bi = mk('bi', 'Big Idea ×'), gz = mk('gz', 'Gen Z'), cr = ['Trend-Followers', 'Social-Pressure Sippers', 'Price-Sensitive'].map(t => mk('crew', t));
  const put = (e, x, y) => { e.style.transform = `translate(${x}px,${y}px)`; };
  let pNow = 0; const gone = (i, x) => __w.lerp(x, __w.innerWidth + 40, __w.inout(__w.clamp((pNow - .051 - i * .008) / .11)));
  function place() {   // 跟 全程.html hoPlace(final) 同一套算法，量的是 ① 自己的大标题
    const Wd = __w.innerWidth, Hd = __w.innerHeight, pad = Math.max(28, Wd * .025), biW = bi.offsetWidth;
    const ln = [...__d.querySelectorAll('#big .ln')].map(l => { const o = l.getBoundingClientRect(), t = l.querySelector('span').getBoundingClientRect(); return { right: t.right, top: o.top, height: o.height }; });
    put(bi, pad, pad); put(gz, pad + biW + 12, pad);
    const a = ln[0] || { right: Wd * .75, top: Hd * .3, height: 100 }, b = ln[1] || { right: Wd * .8, top: Hd * .55, height: 100 }, cw = cr.map(e => e.offsetWidth);
    const x0 = Math.min(a.right + 24, Wd - pad - Math.max(cw[0], cw[1])), x1 = Math.min(b.right + 24, Wd - pad - cw[2]);
    put(cr[0], gone(0, x0), a.top + a.height * .18); put(cr[1], gone(1, x0), a.top + a.height * .18 + 44); put(cr[2], gone(2, x1), b.top + b.height * .3);
  }
  let on = null, lastK = '';
  __w.hoTick = p => {
    pNow = p;
    const want = p < .5;   // 大标题从 p .52 开始往上收
    const bb = want ? __d.getElementById('big').getBoundingClientRect() : null;
    const k = `${p}|${__w.innerWidth}x${__w.innerHeight}|${bb && Math.round(bb.top)}x${bb && Math.round(bb.height)}`;   // 滚动 / 换窗口大小 / 大标题挪了都重新量（12-05：从 SWOT 翻进来时 ① 早在后台装好，那时大标题还没摆好，量错了就一直错）
    if (want && k !== lastK) { place(); lastK = k; }
    if (want !== on) { on = want; box.classList.toggle('on', want); }
  };
  __d.fonts && __d.fonts.ready.then(() => { lastK = ''; });
  // 12-07 她：「同样的一页它闪了一下」→ 从客群换过来的同一下滚轮就接着走：罐子升起来、人群标签滑走，不停在一样的画面上
  __w.addEventListener('message', e => {
    if (!e.data || !e.data.blEnter || __w.stp > 0 || __w.tw) return;
    __w.go1(1);
  });
})();

}};
