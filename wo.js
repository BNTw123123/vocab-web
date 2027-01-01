/* ===== wo.js（12-21）：新手教學（第一次登入才出現、不能跳過、設定可重看）=====
   ● 觸發：登入某個帳號後，如果這個帳號的 pref.tour 沒有值（且本機 vocab.tour.<id> 不是 '1'），就開全螢幕教學。看完才寫入紀錄（pref.tour＝1，由 Store.saveProfiles 同步），中途重整會重來。
   ● 6 步：歡迎 → 單字頁（一字多義）→ 對戰 → 作文道場 → 練習 → 完成。每一步的示範動畫跑完（進度條滿）才能按「下一步」；沒有關閉鍵、沒有略過；可按‹回上一步（看過的步驟不用再等）。
   ● 畫面都是用網站真實的樣式（單字頁用法卡、對戰拔河、作文模板、練習題、熟悉度階梯）做成純 CSS 動畫（只動 transform／opacity，不會讓整頁抖動）。
   ● 設定頁最下方多「🎬 重看新手教學」：同樣不能略過，最後一步按「完成」才關閉。window.__wob.open(true) 也可手動開。
   ● 類名／動畫名都用 wob 開頭；屬性用 data-wob。要改文案：改 STEPS 陣列。 */
(function(){
'use strict';
if(window.__wob) return;
var ST=null;            // 目前狀態
var SEEN_SESSION={};    // 這次載入已經顯示過的帳號（避免寫入失敗時一直跳）

/* ---------- 樣式 ---------- */
var css=[
'.wob{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;color:#EAF7F3;font-family:var(--f-body);background:#07100F;overflow:hidden;touch-action:none;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;opacity:0;transition:opacity .45s ease}',
'.wob.on{opacity:1}.wob.out{opacity:0;transition:opacity .35s ease}',
'.wob *{box-sizing:border-box}',
'.wobbg{position:absolute;inset:-20%;pointer-events:none;background:radial-gradient(45% 35% at 20% 18%,rgba(77,182,168,.30),transparent 70%),radial-gradient(40% 32% at 85% 85%,rgba(255,159,28,.16),transparent 70%),radial-gradient(60% 40% at 50% 55%,rgba(20,60,54,.5),transparent 75%);animation:wobk-drift 14s ease-in-out infinite alternate;will-change:transform}',
'@keyframes wobk-drift{from{transform:translate3d(-2%,-1%,0) scale(1)}to{transform:translate3d(2%,2%,0) scale(1.08)}}',
/* 上方進度 */
'.wobtop{position:relative;z-index:2;display:flex;gap:6px;padding:calc(14px + env(safe-area-inset-top)) 18px 0}',
'.wobseg{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.14);overflow:hidden}',
'.wobseg i{display:block;height:100%;width:100%;border-radius:2px;background:linear-gradient(90deg,#5EEAD4,#FFB547);transform:scaleX(0);transform-origin:left}',
'.wobseg.done i{transform:none}',
'.wobseg.cur i{animation:wobk-fill var(--dur) linear both}',
'@keyframes wobk-fill{to{transform:none}}',
/* 舞台 */
'.wobstage{position:relative;z-index:1;flex:1;min-height:0;display:flex;align-items:center;justify-content:center}',
'.wobfit{position:relative;width:340px;height:430px;flex:none;transform:scale(var(--s,1));transform-origin:center center}',
'.wobsc{position:absolute;inset:0;will-change:transform,opacity}',
'.wobsc.in{animation:wobk-sin .55s cubic-bezier(.2,.9,.3,1) both}',
'.wobsc.lv{animation:wobk-sout .28s ease-in both;pointer-events:none}',
'@keyframes wobk-sin{from{opacity:0;transform:translate3d(var(--dx,28px),0,0) scale(.96)}to{opacity:1;transform:none}}',
'@keyframes wobk-sout{to{opacity:0;transform:translate3d(calc(var(--dx,28px) * -1),0,0) scale(.97)}}',
/* 文案＋按鈕 */
'.wobcap{position:relative;z-index:2;padding:6px 26px 6px;text-align:center;min-height:92px}',
'.wobcap>div{animation:wobk-cap .5s cubic-bezier(.2,.9,.3,1) both}',
'.wobcap h2{margin:0;font-size:25px;font-weight:800;letter-spacing:.01em;color:#fff;line-height:1.25}',
'.wobcap h2 em{font-style:normal;background:linear-gradient(90deg,#5EEAD4,#FFB547);-webkit-background-clip:text;background-clip:text;color:transparent}',
'.wobcap p{margin:6px 0 0;font-size:14.5px;color:rgba(234,247,243,.66)}',
'@keyframes wobk-cap{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
'.wobbar{position:relative;z-index:2;display:flex;gap:10px;padding:10px 18px calc(18px + env(safe-area-inset-bottom));align-items:stretch}',
'.wobbk{flex:none;width:54px;height:54px;border-radius:18px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font-size:26px;line-height:1;padding:0 0 3px;transition:transform .16s cubic-bezier(.3,1.6,.5,1),opacity .25s}',
'.wobbk[disabled]{opacity:0;pointer-events:none}',
'.wobnx{position:relative;flex:1;height:54px;border:0;border-radius:18px;overflow:hidden;font-size:17px;font-weight:800;color:rgba(255,255,255,.7);background:rgba(255,255,255,.10);letter-spacing:.04em;transition:transform .16s cubic-bezier(.3,1.6,.5,1),background .3s,color .3s,box-shadow .3s}',
'.wobnx .f{position:absolute;inset:0;background:linear-gradient(90deg,rgba(94,234,212,.38),rgba(255,181,71,.38));transform:scaleX(0);transform-origin:left;pointer-events:none}',
'.wobnx.run .f{animation:wobk-fill var(--dur) linear both}',
'.wobnx span{position:relative}',
'.wobnx.rdy{color:#062320;background:linear-gradient(135deg,#5EEAD4,#9BF1A7 60%,#FFD27A);box-shadow:0 8px 28px rgba(94,234,212,.35),inset 0 1px 0 rgba(255,255,255,.6);animation:wobk-rdy .6s cubic-bezier(.3,1.6,.5,1) both}',
'.wobnx.rdy .f{display:none}',
'@keyframes wobk-rdy{0%{transform:scale(.94)}100%{transform:none}}',
'.wobnx:active,.wobbk:active{transform:scale(.95)}',
'.wobnx.no{animation:wobk-no .35s ease}',
'@keyframes wobk-no{0%,100%{transform:none}25%{transform:translateX(-6px)}60%{transform:translateX(5px)}}',
/* 手機畫面（用網站真實配色，固定淺色） */
'.wobph{position:absolute;left:0;top:0;width:340px;height:430px;border-radius:30px;overflow:hidden;background:#F2F1EB;color:#12312E;--c:#fff;--m:#5A6B67;--l:#E0DED5;--p:#0F766E;--ps:#DDEEEA;--g:#A8771A;--gs:#F6EBD3;--n:#C9472F;--ns:#FBE7E2;--pre:#496A81;--pres:#E3EAF0;--suf:#A5603F;--sufs:#F5E6DD;box-shadow:0 34px 90px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.10),0 0 0 6px rgba(255,255,255,.05);font-size:14px;line-height:1.4}',
'.wobph.dk{background:linear-gradient(180deg,#17324D,#0B1B2C);color:#EAF7F3}',
'.wobhd{display:flex;align-items:center;gap:6px;padding:14px 18px 0;font-size:12px;color:var(--m)}',
'.wobhd b{margin-left:auto;font-weight:600;border:1px solid var(--l);border-radius:7px;padding:0 6px;font-size:11px;background:rgba(255,255,255,.6)}',
'.woben{font-family:var(--f-en)}',
/* 動畫積木 */
'.woba{animation:wobk-in .6s cubic-bezier(.2,1.25,.4,1) var(--d,0s) both}',
'@keyframes wobk-in{from{opacity:0;transform:translate3d(0,12px,0) scale(.96)}to{opacity:1;transform:none}}',
'.wobpop{animation:wobk-pop .55s cubic-bezier(.3,1.7,.5,1) var(--d,0s) both}',
'@keyframes wobk-pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}',
'.wobfade{animation:wobk-fd .45s ease var(--d,0s) both}',
'@keyframes wobk-fd{from{opacity:0}to{opacity:1}}',
'.wobfl{animation:wobk-fl 1.6s ease-out var(--d,0s) both;pointer-events:none}',
'@keyframes wobk-fl{0%{opacity:0;transform:translateY(8px) scale(.8)}18%{opacity:1;transform:none}70%{opacity:1}100%{opacity:0;transform:translateY(-34px)}}',
/* 手指 */
'.wobfg{position:absolute;left:0;top:0;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 6px 18px rgba(0,0,0,.35),0 0 0 8px rgba(255,255,255,.22);z-index:20;pointer-events:none;opacity:0;animation:wobk-fg var(--ft,1.5s) cubic-bezier(.4,0,.2,1) var(--d,0s) both}',
'@keyframes wobk-fg{0%{opacity:0;transform:translate(var(--x0),var(--y0)) scale(1.1)}18%{opacity:1;transform:translate(var(--x0),var(--y0)) scale(1)}62%{opacity:1;transform:translate(var(--x1),var(--y1)) scale(1)}74%{opacity:1;transform:translate(var(--x1),var(--y1)) scale(.78)}88%{opacity:1;transform:translate(var(--x1),var(--y1)) scale(1)}100%{opacity:0;transform:translate(var(--x1),var(--y1)) scale(1)}}',
/* S0 歡迎 */
'.wob0{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:44px 20px 0}',
'.wob0 .t{position:relative;border-radius:26px;padding:22px 10px 16px;text-align:center;background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}',
'.wob0 .t b{display:block;font-size:44px;line-height:1.1;margin-bottom:8px}.wob0 .t span{font-size:16px;font-weight:700;letter-spacing:.04em}',
'.wob0 .t i{position:absolute;inset:-1px;border-radius:26px;box-shadow:0 0 0 2px #5EEAD4,0 0 36px rgba(94,234,212,.55);opacity:0;animation:wobk-glow 1s ease var(--d) both}',
'@keyframes wobk-glow{0%{opacity:0}35%{opacity:1}100%{opacity:0}}',
'.wob0r{position:absolute;left:50%;top:50%;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;border:1.5px solid rgba(94,234,212,.35);animation:wobk-ring 3s ease-out infinite;pointer-events:none}',
'.wob0r.b{animation-delay:1.5s}',
'@keyframes wobk-ring{from{transform:scale(.3);opacity:.9}to{transform:scale(1.25);opacity:0}}',
/* S1 單字卡（意思分組） */
'.wob1k{position:absolute;left:10px;right:10px;top:10px;bottom:10px;background:#fff;border:1px solid var(--l);border-radius:26px;padding:12px 14px 0;box-shadow:0 1px 2px rgba(18,49,46,.05),0 10px 26px rgba(18,49,46,.08)}',
'.wob1t{display:flex;justify-content:space-between;font-size:11px;color:var(--m)}.wob1t b{font-weight:600;border:1px solid var(--l);border-radius:7px;padding:0 6px;background:#fff}',
'.wob1w{display:flex;align-items:center;gap:10px;margin-top:4px}.wob1w h3{font-family:var(--f-en);font-size:40px;line-height:1.05;font-weight:700;color:#12312E;letter-spacing:-.01em}.wob1w h3 span{color:#0F766E;background:linear-gradient(transparent 62%,#DDEEEA 62%)}',
'.wobsp{width:30px;height:30px;border-radius:50%;border:1px solid var(--l);background:#fff;display:grid;place-items:center;font-size:13px}',
'.wob1i{font-size:12px;color:var(--m);margin-top:1px}',
'.wob1ph{position:absolute;left:14px;top:98px;font-size:11.5px;font-weight:800;border-radius:999px;padding:2px 10px;background:#12312E;color:#fff;animation:wobk-ph var(--pd) ease var(--d) both}',
'@keyframes wobk-ph{0%{opacity:0;transform:translateY(6px)}8%,88%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-6px)}}',
'.wob1p2{animation:wobk-ph2 .5s ease var(--d) both}@keyframes wobk-ph2{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
'.wob1f{position:absolute;left:14px;right:14px;top:124px;animation:wobk-fo .5s ease 5.2s both}',
'@keyframes wobk-fo{to{opacity:0;transform:scale(.96) translateY(-6px)}}',
'.wob1fr{display:grid;grid-template-columns:20px 1fr 34px 96px;align-items:center;height:30px;padding:0 4px;border-radius:9px;animation:wobk-in .5s cubic-bezier(.2,1.25,.4,1) var(--d) both}',
'.wob1fr.me{background:#DDEEEA}',
'.wob1fr .w{font-family:var(--f-en);font-size:16px;font-weight:700;color:#12312E;white-space:nowrap}.wob1fr .w .pf{color:#496A81}.wob1fr .w .sf{color:#A5603F}',
'.wob1fr .w small{font:600 9px var(--f-body);color:var(--m);border:1px dashed #C8C6BC;border-radius:5px;padding:0 3px;margin-left:4px;vertical-align:2px}',
'.wob1fr .a{font-size:14px;color:#8D9A96}.wob1fr .a.x{color:#C9472F;font-weight:900;animation:wobk-xs 1.2s ease calc(var(--d) + .5s) 2}',
'@keyframes wobk-xs{50%{transform:scale(1.35)}}',
'.wob1fr i{font-size:11px;color:var(--m)}.wob1fr em{font-style:normal;font-size:12px;color:#12312E;line-height:1.2}',
'.wob1lg{display:flex;gap:10px;margin-top:6px;font-size:10.5px;font-weight:700;color:var(--m);animation:wobk-in .5s ease 3.2s both}.wob1lg b{font-weight:900}',
'.wob1g{position:absolute;z-index:4;left:14px;right:14px;height:76px;border-radius:16px;background:var(--gs2);border:1px solid var(--gl);padding:7px 10px 6px 16px;overflow:hidden;animation:wobk-gi .6s cubic-bezier(.2,1.25,.4,1) var(--d) both}',
'.wob1g::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--gc);transform-origin:top;animation:wobk-ul .5s ease calc(var(--d) + .15s) both}',
'@keyframes wobk-gi{from{opacity:0;transform:translate3d(0,16px,0) scale(.95)}to{opacity:1;transform:none}}',
'.wob1g.hl{animation:wobk-gi .6s cubic-bezier(.2,1.25,.4,1) var(--d) both,wobk-gh .6s ease 9.4s both}',
'@keyframes wobk-gh{to{box-shadow:0 0 0 2px var(--gc),0 10px 26px rgba(0,0,0,.25);transform:scale(1.02)}}',
'.wob1g .r1{display:flex;align-items:center;gap:7px}',
'.wob1g .no{width:19px;height:19px;border-radius:50%;background:var(--gc);color:#fff;font-size:11px;display:grid;place-items:center;font-weight:800}',
'.wob1g .ps{font-size:12px;font-weight:800;color:var(--gc)}.wob1g .zh{font-size:15px;font-weight:800;color:#12312E}.wob1g .zh small{font-size:11px;font-weight:500;color:var(--m)}',
'.wob1g .co{display:block;margin-top:2px;font-size:12px;color:#12312E}.wobpv{background:var(--gs2b);color:var(--gc);font-weight:800;border-radius:6px;padding:0 5px;margin:0 1px}',
'.wob1g .ex{display:block;margin-top:2px;font-family:var(--f-en);font-size:12px;color:#12312E;white-space:nowrap}.wob1g .ex mark{background:linear-gradient(transparent 60%,var(--gs2b) 60%);color:var(--gc);font-weight:700}',
'.wob1g .ex2{display:block;font-size:10.5px;color:var(--m);white-space:nowrap}',
'.wob1bt{position:absolute;left:10px;right:10px;bottom:12px;display:flex;gap:8px}.wob1bt span{flex:1;height:40px;border-radius:14px;display:grid;place-items:center;font-weight:800;font-size:14px}.wob1bt .k{background:#0F766E;color:#fff}.wob1bt .u{background:#FBE7E2;color:#C9472F;border:1px solid #F0B4A6}',
'.wob1dim{position:absolute;inset:0;border-radius:30px;background:rgba(6,14,13,.78);animation:wobk-fd .6s ease var(--d) both;pointer-events:none;z-index:3}',
'.wob1b{position:absolute;left:0;right:0;top:20px;z-index:6;text-align:center;font-weight:900;font-size:19px;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:none}.wob1b b{font-family:var(--f-en);font-size:34px;line-height:1.1;background:linear-gradient(135deg,#5EEAD4,#FFB547);-webkit-background-clip:text;background-clip:text;color:transparent}',
/* S2 對戰 */
'.wob2t{display:flex;justify-content:space-between;padding:14px 16px 0;font-size:12px;color:rgba(234,247,243,.7)}.wob2t span{background:rgba(255,255,255,.1);border-radius:999px;padding:3px 10px;font-weight:700}',
'.wob2p{position:absolute;top:50px;width:104px;display:flex;flex-direction:column;align-items:center;gap:5px;font-weight:700;font-size:12px}',
'.wob2p.l{left:14px}.wob2p.r{right:14px}',
'.wob2p .av{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-size:30px;background:linear-gradient(145deg,#FFFFFF,#CDEBFF);box-shadow:0 6px 16px rgba(0,0,0,.35)}',
'.wob2p.l .av{box-shadow:0 0 0 3px #5EEAD4,0 6px 16px rgba(0,0,0,.35)}.wob2p.r .av{box-shadow:0 0 0 3px #FF8B76,0 6px 16px rgba(0,0,0,.35)}',
'.wob2hp{width:96px;height:8px;border-radius:5px;background:rgba(255,255,255,.16);overflow:hidden}.wob2hp i{display:block;height:100%;border-radius:5px;transform-origin:left}',
'.wob2p.l .wob2hp i{background:linear-gradient(90deg,#5EEAD4,#9BF1A7)}.wob2p.r .wob2hp i{background:linear-gradient(90deg,#FF8B76,#FFB547);animation:wobk-hp 6s linear 0s both}',
'@keyframes wobk-hp{0%,36%{transform:none}42%,100%{transform:scaleX(.62)}}',
'.wob2vs{position:absolute;left:50%;top:62px;margin-left:-26px;width:52px;text-align:center;font-weight:900;font-size:24px;font-style:italic;background:linear-gradient(135deg,#FFD27A,#FF8B76);-webkit-background-clip:text;background-clip:text;color:transparent;animation:wobk-vs .7s cubic-bezier(.3,1.8,.5,1) .5s both}',
'@keyframes wobk-vs{from{opacity:0;transform:scale(3)}to{opacity:1;transform:none}}',
'.wob2rope{position:absolute;left:16px;right:16px;top:142px;height:46px}',
'.wob2tr{position:absolute;left:0;right:0;top:16px;height:14px;border-radius:7px;background:repeating-linear-gradient(90deg,#3A5875 0 8px,#2C4660 8px 16px);box-shadow:inset 0 2px 4px rgba(0,0,0,.4)}',
'.wob2tl{position:absolute;left:0;width:50%;top:16px;height:14px;border-radius:7px 0 0 7px;background:linear-gradient(90deg,#5EEAD4,#9BF1A7);transform-origin:right;animation:wobk-tl 6s cubic-bezier(.5,0,.2,1) 0s both;box-shadow:0 0 18px rgba(94,234,212,.6)}',
'@keyframes wobk-tl{0%,40%{transform:scaleX(0)}48%,68%{transform:scaleX(.42)}78%,100%{transform:scaleX(.86)}}',
'.wob2k{position:absolute;left:50%;top:5px;margin-left:-18px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:20px;background:linear-gradient(145deg,#FFE9A8,#FFB547);box-shadow:0 4px 12px rgba(0,0,0,.4);animation:wobk-kn 6s cubic-bezier(.5,0,.2,1) 0s both}',
'@keyframes wobk-kn{0%,40%{transform:none}48%,68%{transform:translateX(-72px)}78%,100%{transform:translateX(-146px)}}',
'.wob2f{position:absolute;top:8px;font-size:20px}.wob2f.l{left:-4px}.wob2f.r{right:-4px}',
'.wob2q{position:absolute;left:16px;right:16px;top:206px;background:#fff;color:#12312E;border-radius:22px;padding:12px;box-shadow:0 20px 50px rgba(0,0,0,.45)}',
'.wob2q h5{margin:0;text-align:center;font-size:21px;font-weight:800}.wob2q small{display:block;text-align:center;color:#5A6B67;font-size:11px;margin-bottom:1px}',
'.wob2tm{height:6px;border-radius:3px;background:#E9E7DF;margin:8px 0 10px;overflow:hidden}.wob2tm i{display:block;height:100%;background:linear-gradient(90deg,#0F766E,#5EEAD4);transform-origin:left;animation:wobk-tm 2.7s linear 1.1s both}',
'@keyframes wobk-tm{to{transform:scaleX(.35)}}',
'.wob2o{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
'.wobo{border:1.5px solid #E0DED5;border-radius:14px;height:44px;display:grid;place-items:center;font-family:var(--f-en);font-weight:600;font-size:16px;background:#fff;color:#12312E}',
'.wobo.ok{animation:wobk-ok .45s cubic-bezier(.3,1.6,.5,1) var(--d) both}.wobo.dm{animation:wobk-dm .4s ease var(--d) both}',
'@keyframes wobk-ok{to{background:#DDEEEA;border-color:#0F766E;color:#0B5A53;transform:scale(1.05);box-shadow:0 8px 20px rgba(15,118,110,.3)}}',
'@keyframes wobk-dm{to{opacity:.4}}',
'.wob2fl{position:absolute;font-weight:900;font-size:22px;z-index:6}',
'.wob2cb{position:absolute;left:50%;top:116px;margin-left:-58px;width:116px;text-align:center;font-weight:900;font-size:14px;padding:4px 0;border-radius:999px;background:linear-gradient(135deg,#FF8B76,#FFB547);color:#2a1100;z-index:5;animation:wobk-pop .5s cubic-bezier(.3,1.7,.5,1) 3.9s both}',
'.wob2w{position:absolute;inset:0;z-index:30;display:grid;place-items:center;background:rgba(5,12,20,.88);animation:wobk-fd .5s ease 5.5s both;border-radius:30px}',
'.wob2w div{text-align:center;font-size:46px;font-weight:900;font-style:italic;letter-spacing:.02em;background:linear-gradient(135deg,#FFE9A8,#FFB547 55%,#FF8B76);-webkit-background-clip:text;background-clip:text;color:transparent;animation:wobk-vs .7s cubic-bezier(.3,1.8,.5,1) 5.55s both;filter:drop-shadow(0 6px 20px rgba(255,181,71,.45))}',
'.wob2w small{display:block;font-size:14px;font-style:normal;font-weight:700;letter-spacing:.08em;color:#EAF7F3;-webkit-text-fill-color:#EAF7F3;margin-top:4px}',
'.wobcf{position:absolute;top:50%;left:50%;width:8px;height:12px;border-radius:2px;z-index:31;opacity:0;animation:wobk-cf 1.4s cubic-bezier(.2,.8,.3,1) var(--d) forwards}',
'@keyframes wobk-cf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--cx),var(--cy)) rotate(var(--cr))}}',
/* S3 作文 */
'.wob3t{display:flex;gap:6px;padding:16px 16px 0}.wob3t span{border:1px solid var(--l);background:#fff;border-radius:999px;padding:3px 11px;font-size:12px;font-weight:700;color:var(--m)}.wob3t span.on{background:#12312E;border-color:#12312E;color:#fff}',
'.wob3k{padding:10px 18px 0;font-size:11px;font-weight:800;color:var(--p);letter-spacing:.08em}',
'.wob3s{margin:6px 14px 0;background:var(--c);border:1px solid var(--l);border-radius:20px;padding:16px 16px 14px;box-shadow:0 1px 2px rgba(18,49,46,.05),0 8px 20px rgba(18,49,46,.07)}',
'.wob3s p{margin:0;font-family:var(--f-en);font-size:19.5px;line-height:1.75;font-weight:500}',
'.wobu{position:relative;white-space:nowrap}.wobu::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;border-radius:1px;background:linear-gradient(90deg,#0F766E,#5EEAD4);transform:scaleX(0);transform-origin:left;animation:wobk-ul .5s ease var(--d) both}',
'@keyframes wobk-ul{to{transform:none}}',
'.wobb{display:inline-block;position:relative;min-width:118px;white-space:nowrap;text-align:center;border-bottom:2px dashed #0F766E;color:transparent;vertical-align:baseline;line-height:1.35}',
'.wobb::before{content:"";position:absolute;inset:2px -2px -1px;border-radius:7px;background:var(--ps);animation:wobk-bl 1.2s ease-in-out 0s infinite alternate;z-index:0}',
'.wobb i{position:absolute;left:0;right:0;top:0;font-style:normal;z-index:1}',
'.wobb i.f{color:#0F766E;font-weight:800;animation:wobk-fd .35s ease var(--d) both}',
'.wobb.fz::before{animation:wobk-bz .3s ease var(--d) both}',
'@keyframes wobk-bl{from{opacity:.35}to{opacity:1}}',
'@keyframes wobk-bz{to{opacity:0}}',
'.wob3z{margin:10px 2px 0;font-size:13.5px;color:var(--m);animation:wobk-in .6s ease 1.8s both}.wob3z b{color:#0F766E;font-weight:800}',
'.wob3tr{display:flex;flex-wrap:wrap;gap:6px;margin:12px 16px 0;align-items:center;font-size:11px;color:var(--m);font-weight:700}',
'.wob3tr .wobch{font-size:12.5px;padding:3px 10px;font-weight:700}.wob3tr .wobch.sel{animation:wobk-sel .5s ease var(--d) both}',
'@keyframes wobk-sel{to{background:#0F766E;color:#fff;transform:scale(1.08)}}',
'.wob3u{position:absolute;left:14px;right:14px;bottom:14px;border-radius:20px;background:linear-gradient(135deg,#0F2A27,#12312E);color:#EAF7F3;padding:12px 14px;box-shadow:0 18px 40px rgba(0,0,0,.4);display:flex;align-items:center;gap:10px}',
'.wob3u small{font-size:10.5px;font-weight:800;letter-spacing:.1em;color:#FFB547;display:block;margin-bottom:2px}',
'.wob3u .a{font-family:var(--f-en);font-size:18px;font-weight:600}',
'.wob3u .x{position:relative;color:rgba(234,247,243,.55)}.wob3u .x::after{content:"";position:absolute;left:-2px;right:-2px;top:52%;height:2px;background:#FF8B76;transform:scaleX(0);transform-origin:left;animation:wobk-ul .35s ease var(--d) both}',
'.wob3u .ar{font-size:18px;color:#5EEAD4;animation:wobk-fd .3s ease var(--d) both}',
'.wob3u .y{font-family:var(--f-en);font-size:20px;font-weight:700;background:linear-gradient(135deg,#FFE9A8,#FFB547);-webkit-background-clip:text;background-clip:text;color:transparent;animation:wobk-pop .5s cubic-bezier(.3,1.7,.5,1) var(--d) both}',
'.wob3u .st{margin-left:auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#5EEAD4,#9BF1A7);color:#062320;font-weight:900;font-size:16px;animation:wobk-pop .5s cubic-bezier(.3,1.7,.5,1) var(--d2) both}',
/* S4 練習 */
'.wob4h{display:flex;align-items:center;gap:8px;padding:16px 16px 0}',
'.wob4p{flex:1;height:8px;border-radius:4px;background:#E0DED5;overflow:hidden}.wob4p i{display:block;height:100%;width:30%;border-radius:4px;background:linear-gradient(90deg,#0F766E,#5EEAD4);transform-origin:left;animation:wobk-p4 7s ease both}',
'@keyframes wobk-p4{0%,30%{transform:none}36%,100%{transform:scaleX(1.34)}}',
'.wob4x{font-size:12px;font-weight:800;border-radius:999px;padding:2px 9px;background:#FFF0D8;color:#A05A00}.wob4x.xp{background:var(--ps);color:var(--p);animation:wobk-xp .55s cubic-bezier(.3,1.7,.5,1) 2.9s both}',
'@keyframes wobk-xp{0%{opacity:0;transform:scale(.4)}60%{opacity:1;transform:scale(1.3)}100%{opacity:1;transform:none}}',
'.wob4q{margin:12px 14px 0;background:var(--c);border:1px solid var(--l);border-radius:20px;padding:14px 12px 12px;box-shadow:0 1px 2px rgba(18,49,46,.05),0 8px 20px rgba(18,49,46,.07)}',
'.wob4q p{margin:0 0 12px;font-family:var(--f-en);font-size:18px;line-height:1.55;text-align:center}',
'.wob4q p .b{display:inline-block;min-width:78px;border-bottom:2px solid #0F766E;color:transparent;position:relative}',
'.wob4q p .b i{position:absolute;left:0;right:0;top:0;font-style:normal;color:#0F766E;font-weight:800;animation:wobk-fd .3s ease 2.7s both}',
'.wob4o{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
'.wob4k{position:absolute;left:14px;right:14px;top:250px;background:var(--c);border:1px solid var(--l);border-radius:20px;padding:12px 14px 12px;box-shadow:0 1px 2px rgba(18,49,46,.05),0 8px 20px rgba(18,49,46,.07);animation:wobk-in .6s cubic-bezier(.2,1.25,.4,1) 3.4s both}',
'.wob4k h6{margin:0 0 26px;font-size:12px;color:var(--m);font-weight:800;display:flex;justify-content:space-between}.wob4k h6 em{font-style:normal;color:var(--g)}',
'.wob4l{position:relative;display:flex;justify-content:space-between;padding:0 4px}',
'.wob4l::before{content:"";position:absolute;left:24px;right:24px;top:17px;height:4px;border-radius:2px;background:#E0DED5}',
'.wob4l::after{content:"";position:absolute;left:24px;right:24px;top:17px;height:4px;border-radius:2px;background:linear-gradient(90deg,#FF8B76,#9BF1A7 60%,#FFB547);transform-origin:left;animation:wobk-lf 7s cubic-bezier(.5,0,.2,1) both}',
'@keyframes wobk-lf{0%,50%{transform:scaleX(0)}62%,74%{transform:scaleX(.34)}88%,100%{transform:scaleX(.68)}}',
'.wob4n{position:relative;z-index:1;width:48px;text-align:center;font-size:10.5px;font-weight:700;color:var(--m)}.wob4n b{display:grid;place-items:center;margin:0 auto 3px;width:34px;height:34px;border-radius:50%;background:#fff;border:2px solid #E0DED5;font-size:16px}',
'.wob4n.n1 b{border-color:#FF8B76;background:var(--ns)}',
'.wob4n.n2 b{animation:wobk-n 5s ease both}.wob4n.n3 b{animation:wobk-n3 7s ease both}',
'@keyframes wobk-n{0%,60%{background:#fff;border-color:#E0DED5}68%,100%{background:#E3F6EC;border-color:#2E9E6B;transform:none}}',
'@keyframes wobk-n3{0%,84%{background:#fff;border-color:#E0DED5}90%,100%{background:#E3F6EC;border-color:#2E9E6B}}',
'.wob4w{position:absolute;left:0;top:-27px;z-index:4;font-family:var(--f-en);font-weight:700;font-size:12px;background:#12312E;color:#fff;border-radius:999px;padding:2px 9px;white-space:nowrap;animation:wobk-w 7s cubic-bezier(.5,0,.2,1) both}.wob4w::after{content:"";position:absolute;left:50%;bottom:-4px;margin-left:-4px;border:4px solid transparent;border-bottom:0;border-top-color:#12312E}',
'@keyframes wobk-w{0%,3%{transform:translate(1px,0);opacity:0}8%,50%{transform:translate(1px,0);opacity:1}62%,74%{transform:translate(98px,0);opacity:1}88%,100%{transform:translate(196px,0);opacity:1}}',
'.wob4m{position:absolute;left:14px;right:14px;bottom:12px;text-align:center;font-size:12px;font-weight:700;color:var(--m);animation:wobk-fd .5s ease 5.6s both}',
/* S5 完成 */
'.wob5{display:flex;flex-direction:column;align-items:center;padding-top:62px;gap:22px}',
'.wob5c{width:128px;height:128px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#9BF1A7,#5EEAD4 55%,#1C9C8C);display:grid;place-items:center;box-shadow:0 0 0 12px rgba(94,234,212,.14),0 0 60px rgba(94,234,212,.5);animation:wobk-pop .7s cubic-bezier(.3,1.7,.5,1) .1s both}',
'.wob5c svg{width:64px;height:64px}.wob5c path{stroke:#062320;stroke-width:7;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:60;stroke-dashoffset:60;animation:wobk-ck .5s ease .6s forwards}',
'@keyframes wobk-ck{to{stroke-dashoffset:0}}',
'.wob5r{display:flex;gap:12px}.wob5r span{width:62px;height:62px;border-radius:20px;display:grid;place-items:center;font-size:30px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16)}',
'@media (prefers-reduced-motion:reduce){.wob *{animation-duration:.01s!important;animation-delay:0s!important}}'
].join('\n');
var stEl=document.createElement('style'); stEl.id='wobcss'; stEl.textContent=css; document.head.appendChild(stEl);

/* ---------- 場景 ---------- */
function D(d){ return ' style="--d:'+d+'s"'; }
function fg(x0,y0,x1,y1,d,ft){ return '<div class="wobfg" style="--x0:'+x0+'px;--y0:'+y0+'px;--x1:'+x1+'px;--y1:'+y1+'px;--d:'+d+'s;--ft:'+(ft||1.5)+'s"></div>'; }

function s0(){
  var T=[['📖','單字卡',.3],['⚔️','對戰',.6],['✍️','作文',.9],['🎯','練習',1.2]];
  return '<i class="wob0r"></i><i class="wob0r b"></i><div class="wob0" style="position:relative;z-index:1;margin-top:40px">'+T.map(function(t){ return '<div class="t wobpop"'+D(t[2])+'><i style="--d:'+(t[2]+.45)+'s"></i><b>'+t[0]+'</b><span>'+t[1]+'</span></div>'; }).join('')+'</div>';
}

function g(top,d,c,cs,cs2,no,ps,zh,sub,co,ex,ex2,hl){
  return '<div class="wob1g'+(hl?' hl':'')+'" style="top:'+top+'px;--d:'+d+'s;--gc:'+c+';--gs2:'+cs+';--gs2b:'+cs2+';--gl:'+cs2+'"><div class="r1"><b class="no">'+no+'</b><span class="ps">'+ps+'</span><span class="zh">'+zh+(sub?' <small>'+sub+'</small>':'')+'</span></div><span class="co">'+co+'</span><span class="ex">'+ex+'</span></div>';
}
function s1(){
  return '<div class="wobph">'
   +'<div class="wob1k"><div class="wob1t"><b>L3</b><span>56 卷</span></div>'
   +'<div class="wob1w wobfade"'+D(.1)+'><h3><span>cred</span>it</h3><span class="wobsp">🔊</span></div><div class="wob1i wobfade"'+D(.3)+'>[`krɛdət]</div>'
   +'<div class="wob1ph" style="--d:.6s;--pd:4.6s">🌳 字的變化</div>'
   +'<div class="wob1f">'
   +'<div class="wob1fr me" style="--d:0.80s"><span></span><span class="w">credit</span><i>n./v.</i><em>信用、學分</em></div>'
   +'<div class="wob1fr" style="--d:1.20s"><span class="a">→</span><span class="w">cred<span class="sf">itor</span><small>外</small></span><i>n.</i><em>債權人</em></div>'
   +'<div class="wob1fr" style="--d:1.60s"><span class="a x">⇄</span><span class="w"><span class="pf">dis</span>credit<small>外</small></span><i>n./v.</i><em>無信用、丟臉</em></div>'
   +'<div class="wob1fr" style="--d:2.00s"><span class="a">→</span><span class="w">credit<span class="sf">able</span></span><i>adj.</i><em>可稱讚的</em></div>'
   +'<div class="wob1fr" style="--d:2.40s"><span class="a x">⇄</span><span class="w"><span class="pf">dis</span>credit<span class="sf">able</span></span><i>adj.</i><em>有損信用的</em></div>'
   +'<div class="wob1fr" style="--d:2.80s"><span class="a">→</span><span class="w">credit<span class="sf">ably</span><small>外</small></span><i>adv.</i><em>美滿地</em></div>'
   +'<div class="wob1lg"><span>→ 變化</span><span style="color:#C9472F"><b>⇄</b> 反義</span><span style="color:#496A81">字首</span><span style="color:#A5603F">字尾</span></div></div>'
   +'<div class="wob1ph wob1p2" style="--d:5.5s;animation:wobk-ph2 .5s ease 5.5s both">🧩 多義分組</div>'
   +g(124,5.9,'#0F766E','#EAF5F2','#CFE8E3','1','n.','功勞、讚揚','不可數','take credit <span class="wobpv">for</span> N','She took all the <mark>credit</mark>.','',1)
   +g(200,6.9,'#496A81','#EBF0F5','#D3DEE8','2','v.','把…歸功於','','credit A <span class="wobpv">with</span> B','They <mark>credit</mark> him with the idea.','',1)
   +g(276,7.9,'#A8771A','#FAF1DD','#F0DFB8','3','n.','學分','可數','earn 3 <span class="wobpv">credits</span>','I need two more <mark>credits</mark>.','',1)
   +'<div class="wob1bt wobfade"'+D(.6)+'><span class="k">← 熟悉</span><span class="u">不熟 →</span></div></div>'
   +'<div class="wob1dim"'+D(9.4)+'></div>'
   +'<div class="wob1b wobpop"'+D(9.8)+'><span>一張單字卡</span><b>變化 ＋ 多義</b><span>整理好，一次看完</span></div>'
   +'</div>';
}

function s2(){
  var cf='';
  var cols=['#5EEAD4','#FFB547','#FF8B76','#9BF1A7','#CDEBFF'];
  for(var i=0;i<22;i++){ var a=Math.random()*Math.PI*2, r=70+Math.random()*120; cf+='<i class="wobcf" style="--d:'+(5.6+Math.random()*.25).toFixed(2)+'s;--cx:'+Math.round(Math.cos(a)*r)+'px;--cy:'+Math.round(Math.sin(a)*r-20)+'px;--cr:'+Math.round(Math.random()*540-270)+'deg;background:'+cols[i%5]+'"></i>'; }
  return '<div class="wobph dk">'
   +'<div class="wob2t wobfade"'+D(.1)+'><span>🏠 房號 4821</span><span>🚩 組隊拔河</span></div>'
   +'<div class="wob2p l woba"'+D(.3)+'><div class="av">😎</div>你<div class="wob2hp"><i></i></div></div>'
   +'<div class="wob2vs">VS</div>'
   +'<div class="wob2p r woba"'+D(.4)+'><div class="av">🐼</div>小熊<div class="wob2hp"><i></i></div></div>'
   +'<div class="wob2rope wobfade"'+D(.8)+'><div class="wob2tr"></div><div class="wob2tl"></div><span class="wob2f l">🏁</span><span class="wob2f r">🏁</span><div class="wob2k">🪢</div></div>'
   +'<div class="wob2q woba"'+D(1.1)+'><small>選出意思</small><h5>相信；歸功於</h5><div class="wob2tm"><i></i></div><div class="wob2o">'
   +'<div class="wobo ok" style="--d:2.75s">credit</div><div class="wobo dm" style="--d:2.8s">oppose</div><div class="wobo dm" style="--d:2.8s">hesitate</div><div class="wobo dm" style="--d:2.8s">reject</div></div></div>'
   +'<div class="wob2fl wobfl" style="left:244px;top:112px;color:#FF8B76;--d:2.9s">−25</div>'
   +'<div class="wob2fl wobfl" style="left:40px;top:112px;color:#5EEAD4;--d:3.0s;font-size:16px">+1 拉！</div>'
   +'<div class="wob2cb">🔥 連對 ×3</div>'
   +fg(250,400,92,300,1.6,1.7)
   +'<div class="wob2w"><div>WIN 🏆<small>把對手拉過來了</small></div></div>'+cf
   +'</div>';
}

function s3(){
  return '<div class="wobph">'
   +'<div class="wob3t wobfade"'+D(.1)+'><span class="on">模板</span><span>句型</span><span>升級字</span></div>'
   +'<div class="wob3k wobfade"'+D(.25)+'>說理文・開頭句</div>'
   +'<div class="wob3s woba"'+D(.4)+'><p>It is <span class="wobu" style="--d:1.0s">widely believed</span> that <span class="wobb fz" style="--d:2.5s">＿＿＿<i>＿＿＿</i><i class="f">technology</i></span> plays a <span class="wobu" style="--d:1.4s">key role</span> in <span class="wobb fz" style="--d:3.5s">＿＿＿<i>＿＿＿</i><i class="f">daily life</i></span>.</p>'
   +'<div class="wob3z">一般認為，<b>科技</b>在<b>日常生活</b>中扮演關鍵角色。</div></div>'
   +'<div class="wob3tr wobfade"'+D(1.9)+'>可代換 <span class="wobch sel" style="--d:2.4s">technology</span><span class="wobch">education</span><span class="wobch">sports</span></div>'
   +'<div class="wob3u wobpop"'+D(4.4)+'><div><small>升級字</small><span class="a"><span class="x" style="--d:5.0s">important</span></span></div><span class="ar" style="--d:5.2s">➜</span><span class="y" style="--d:5.3s">crucial</span><span class="st" style="--d2:6s">✓</span></div>'
   +fg(260,350,92,254,1.1,1.7).replace('class="wobfg"','class="wobfg" data-t')
   +'</div>';
}

function s4(){
  return '<div class="wobph">'
   +'<div class="wob4h wobfade"'+D(.1)+'><div class="wob4p"><i></i></div><span class="wob4x">🔥 3</span><span class="wob4x xp">⚡ +3</span></div>'
   +'<div class="wob4q woba"'+D(.25)+'><p>She took all the <span class="b">＿＿＿<i>credit</i></span> for my idea.</p><div class="wob4o">'
   +'<div class="wobo woba" style="--d:.7s">access</div><div class="wobo woba ok" style="--d:.8s;animation-name:wobk-in,wobk-ok;animation-delay:.8s,2.7s;animation-duration:.6s,.45s">credit</div><div class="wobo woba dm" style="--d:.9s;animation-name:wobk-in,wobk-dm;animation-delay:.9s,2.75s;animation-duration:.6s,.4s">budget</div><div class="wobo woba dm" style="--d:1s;animation-name:wobk-in,wobk-dm;animation-delay:1s,2.75s;animation-duration:.6s,.4s">threat</div></div></div>'
   +'<div class="wob4k"><h6>熟悉度 <em>自動記錄</em></h6><div class="wob4l"><div class="wob4w">credit</div>'
   +'<div class="wob4n n1"><b>🔴</b>不熟</div><div class="wob4n n2"><b>🌱</b>學習中</div><div class="wob4n n3"><b>🟢</b>熟悉</div><div class="wob4n"><b>🏅</b>穩固</div></div></div>'
   +'<div class="wob4m">答對越多次，越晚才會再考你</div>'
   +fg(270,300,232,152,1.4,1.5)
   +'</div>';
}

function s5(){
  return '<div class="wob5"><div class="wob5c"><svg viewBox="0 0 64 64"><path d="M14 34 L27 47 L51 19"/></svg></div>'
   +'<div class="wob5r">'+['📖','⚔️','✍️','🎯'].map(function(e,i){ return '<span class="wobpop"'+D(.9+i*.15)+'>'+e+'</span>'; }).join('')+'</div></div>';
}

var STEPS=[
 {dur:3.2, t:'<em>30 秒</em>上手', s:'四個最常用的功能', h:s0},
 {dur:11.6, t:'<em>單字卡</em>，一頁整理好', s:'字的變化、多義分組，都在同一張', h:s1},
 {dur:7.2, t:'跟朋友<em>對戰</em>', s:'答得快、答得準，把對手拉過來', h:s2},
 {dur:7.2, t:'作文模板，<em>直接套</em>', s:'句型、替換字、中文翻譯一次給你', h:s3},
 {dur:7.2, t:'練習，<em>答對就升級</em>', s:'熟悉度自動記錄，幫你排複習', h:s4},
 {dur:2.6, t:'準備好了！', s:'之後想再看：設定 → 重看新手教學', h:s5}
];

/* ---------- 流程 ---------- */
function buzz(n){ try{ if(navigator.vibrate) navigator.vibrate(n||6); }catch(e){} }
function fit(){
  if(!ST) return; var sg=ST.el.querySelector('.wobstage'); if(!sg) return;
  var w=sg.clientWidth, h=sg.clientHeight; var s=Math.min((w-24)/340,(h-8)/430,1.12); if(!(s>0.3)) s=.3;
  ST.el.querySelector('.wobfit').style.setProperty('--s',s.toFixed(3));
}
function show(i,dir){
  var S=STEPS[i], el=ST.el; ST.i=i;
  var fitEl=el.querySelector('.wobfit'), old=fitEl.querySelector('.wobsc:not(.lv)');
  var dx=(dir||1)*28; fitEl.style.setProperty('--dx',dx+'px');
  if(old){ old.classList.add('lv'); setTimeout(function(){ if(old.parentNode) old.parentNode.removeChild(old); },300); }
  var sc=document.createElement('div'); sc.className='wobsc in'; sc.innerHTML=S.h(); fitEl.appendChild(sc);
  var cap=el.querySelector('.wobcap'); cap.innerHTML='<div><h2>'+S.t+'</h2><p>'+S.s+'</p></div>';
  var segs=el.querySelectorAll('.wobseg'); var first=!ST.seen[i];
  for(var k=0;k<segs.length;k++){
    segs[k].className='wobseg'+(k<i?' done':''); segs[k].style.removeProperty('--dur');
    if(k===i){ segs[k].style.setProperty('--dur',S.dur+'s'); void segs[k].offsetWidth; segs[k].className='wobseg'+(first?' cur':' done'); }
  }
  var nx=el.querySelector('.wobnx'), last=i===STEPS.length-1;
  clearTimeout(ST.tm); nx.classList.remove('rdy','run');
  nx.style.setProperty('--dur',S.dur+'s');
  nx.querySelector('span').textContent=last?(ST.replay?'完成':'開始使用'):'下一步';
  el.querySelector('.wobbk').disabled=(i===0);
  ST.ready=false;
  var ready=function(){ ST.ready=true; ST.seen[i]=1; nx.classList.remove('run'); nx.classList.add('rdy'); buzz(8); };
  if(!first) ready();
  else { void nx.offsetWidth; nx.classList.add('run'); ST.tm=setTimeout(ready,S.dur*1000); }
}
function go(d){
  if(!ST||ST.busy) return;
  var j=ST.i+d; if(j<0) return;
  if(d>0&&!ST.ready){ var nx=ST.el.querySelector('.wobnx'); nx.classList.remove('no'); void nx.offsetWidth; nx.classList.add('no'); buzz(4); return; }
  if(j>=STEPS.length){ finish(); return; }
  buzz(10); ST.busy=1; setTimeout(function(){ if(ST) ST.busy=0; },260); show(j,d);
}
function pid(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||''; }catch(e){ return ''; } }
function seenIt(){
  try{ var p=currentProfile; if(!p) return true; if(p.pref&&p.pref.tour) return true; return localStorage.getItem('vocab.tour.'+pid())==='1'; }catch(e){ return true; }
}
function mark(){
  try{ var p=currentProfile; p.pref=Object.assign({},p.pref||{},{tour:1}); if(window.Store&&Store.saveProfiles) Store.saveProfiles(); }catch(e){}
  try{ lsSet('vocab.tour.'+pid(),'1'); }catch(e){ try{ localStorage.setItem('vocab.tour.'+pid(),'1'); }catch(_){} }
}
function finish(){
  if(!ST) return; var el=ST.el, rp=ST.replay; clearTimeout(ST.tm);
  if(!rp) mark();
  el.classList.remove('on'); el.classList.add('out');
  setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); },400);
  window.removeEventListener('resize',fit); ST=null;
  try{ document.dispatchEvent(new CustomEvent('wob:done',{detail:{replay:!!rp}})); }catch(e){}
}
function open(replay){
  if(ST) return;
  var el=document.createElement('div'); el.className='wob'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','新手教學');
  el.innerHTML='<div class="wobbg"></div><div class="wobtop">'+STEPS.map(function(){ return '<div class="wobseg"><i></i></div>'; }).join('')+'</div>'
    +'<div class="wobstage"><div class="wobfit"></div></div><div class="wobcap"></div>'
    +'<div class="wobbar"><button class="wobbk" data-wob="back" aria-label="上一步">‹</button><button class="wobnx" data-wob="next"><i class="f"></i><span>下一步</span></button></div>';
  document.body.appendChild(el);
  ST={el:el,i:-1,seen:[],replay:!!replay,ready:false,busy:0,tm:0};
  window.addEventListener('resize',fit); fit();
  requestAnimationFrame(function(){ el.classList.add('on'); show(0,1); fit(); });
}
/* 教學期間：觸控不要傳給網站其他手勢（換頁、滑動返回…），也不讓整頁被拉動 */
['touchstart','touchmove','touchend','touchcancel'].forEach(function(n){
  window.addEventListener(n,function(e){
    if(!ST||!e.target||!e.target.closest||!e.target.closest('.wob')) return;
    if(n==='touchmove'&&e.cancelable) e.preventDefault();
    e.stopPropagation();
  },{capture:true,passive:false});
});
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-wob]'); if(!b) return;
  e.preventDefault(); e.stopPropagation();
  var a=b.dataset.wob;
  if(a==='next') go(1); else if(a==='back') go(-1); else if(a==='replay'){ open(true); }
},true);
document.addEventListener('keydown',function(e){ if(ST&&e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); } },true);

/* ---------- 第一次登入自動開 ---------- */
var armed=0;
setInterval(function(){
  try{
    if(ST) return; var p=currentProfile; if(!p) { armed=0; return; }
    var pk=document.getElementById('picker'); if(!pk||!pk.classList.contains('hidden')){ armed=0; return; }
    if(document.visibilityState==='hidden') return;
    var id=pid(); if(!id||SEEN_SESSION[id]||seenIt()) return;
    if(!armed){ armed=Date.now(); return; }
    if(Date.now()-armed<1200) return;          // 等主畫面畫好，避免閃一下
    SEEN_SESSION[id]=1; open(false);
  }catch(e){}
},500);

/* ---------- 設定頁：重看教學 ---------- */
var px=window.prefXHTML;
window.prefXHTML=function(){
  var h=px?px.apply(this,arguments):'';
  return h+'<div class="sec">🎬 新手教學</div><div class="panel"><button class="btn" data-wob="replay" style="width:100%;padding:12px 15px;display:flex;align-items:center;gap:10px;justify-content:center;font-weight:700">🎬 重看新手教學</button></div>';
};

window.__wob={open:open,steps:STEPS,state:function(){ return ST; }};
})();
