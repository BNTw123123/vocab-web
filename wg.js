/* ===== wg.js（12-21）：統一「上一頁」與「回到原處」
   ① 關掉練習回到開始練習的地方：練習中心（DR）、舊練習（session）、作文練功房（wv S.q）都記下按「開始」那一刻在哪裡（分頁、字典上方小標、單字集哪份考卷、作文道場哪一頁、捲動位置），按 ✕／回去 時回到那裡。
   ② 上一頁＝畫面左上角那顆返回鍵：window.__wg.back() 找出目前畫面的返回鍵（字卡面板 > 畫面裡的返回鍵 > 從字卡跳過來的頁面回到字卡），右滑就按它；只有在分頁主頁時，左右滑才是切換分頁（wx.js plan）。
   ③ 每顆返回鍵都寫要回到哪裡（‹ 單字集、‹ 作文道場、‹ 上一個字…）。
   ④ 點下方分頁：一律回到那個分頁的主頁（字典＝目前小標的主頁）；正在進行、點不回去的東西（練習、開著的單字卡、滑卡、作文練習、對戰房間）縮成右側小泡泡（wx.js bubble 畫），點泡泡回去。 */
(function(){
'use strict';
try{
function $(s,r){ return (r||document).querySelector(s); }
function curH(){ return (location.hash||'').slice(1)||'dict'; }
function base(h){ return String(h==null?curH():h).split(/[\/?:&]/)[0]; }
function sheetOpen(){ var sh=$('#sheet'); return !!(sh&&!sh.classList.contains('hidden')); }
function txt(el){ return el?(el.textContent||'').replace(/\s+/g,' ').trim():''; }
function cut(s,n){ s=String(s||''); return s.length>n?s.slice(0,n)+'…':s; }
function clean(s){ return String(s||'').replace(/^[\s‹<←✕]+/,'').replace(/^(回到|回)\s*/,'').trim(); }
function noEmoji(s){ return String(s||'').replace(/^[^A-Za-z0-9\u3400-\u9fff]+/,'').trim(); }
function E(s){ return (typeof esc==='function')?esc(s):String(s); }
function top(){ try{ return window.__hub?__hub.top():''; }catch(e){ return ''; } }
function wvS(){ return window.__wv&&__wv.state; }
function wpS(){ return window.__wp&&__wp.state; }
function DRs(){ try{ return window.__drill?__drill.state():null; }catch(e){ return null; } }
function sess(){ try{ return (typeof session!=='undefined')?session:null; }catch(e){ return null; } }
function sessLive(s){ return !!(s&&!s.blk&&!s.sec&&s.items&&s.i<s.items.length); }
/* 做到一半或停在結算畫面的舊練習，都要能縮小保留 */
function sessKeep(s){ return !!(s&&!s.blk&&!s.sec&&s.items&&s.items.length); }

var NAMES={dict:'字典',battle:'對戰',practice:'練習',stats:'統計',home:'設定',fav:'收藏',today:'今天',blocks:'字塊',cards:'滑卡',words:'查字',warm:'首頁',dp:'今日句型',review:'複習',drill:'練習中心',write:'寫作',scope:'考試範圍',poly:'一字多義'};
var TOPN={word:'字典',phrase:'片語',sets:'單字集',write:'作文道場',notes:'筆記',fav:'收藏',review:'複習'};
var WVN={home:'作文道場',coach:'寫作教練',coachx:'寫作教練',mock:'模擬考',mockx:'模擬考',exam:'歷屆題',idea:'發想器',upw:'升級工坊',bank:'佳句庫',rules:'寫作守則',pats:'句型寶庫',trans:'承轉詞庫',errs:'錯誤診所',ups:'升級字典',emo:'情緒描寫',quotes:'名言成語',grp:'主題單字',notes:'課堂筆記',pad:'自由寫作',lesson:'課程'};

/* ---------- 目前在哪裡（名字＋可還原的狀態） ---------- */
function hashName(h){
  h=String(h||'dict');
  try{ if(h.indexOf('b/')===0){ var b=B.byId.get(decodeURIComponent(h.slice(2))); if(b) return b.label; } }catch(e){}
  try{ if(h.indexOf('s/')===0){ var s=SEC.map.get(decodeURIComponent(h.slice(2))); if(s) return s.label; } }catch(e){}
  var k=base(h); if(k==='dict') return TOPN[top()]||'字典';
  return NAMES[k]||'上一頁';
}
function placeName(){
  var h=curH(), k=base(h);
  if(k==='dict'){
    var t=top();
    if(t==='sets'){ var p=wpS(); if(p&&(p.e!=null||p.ls)){ var x=$('#main .wpbt b'); if(x&&txt(x)) return cut(txt(x),14); } return '單字集'; }
    if(t==='write'){ var S=wvS(); if(S&&S.v&&S.v!=='home'){ var y=$('#main .wvhd b'); if(y&&txt(y)) return cut(noEmoji(txt(y)),12); return WVN[S.v]||'作文道場'; } return '作文道場'; }
    if(t==='notes'){ var n=$('#main .nti'); return n&&txt(n)?cut(noEmoji(txt(n)),12):'筆記'; }
    if(t==='fav'&&typeof FavS!=='undefined'&&FavS&&FavS.on) return '收藏滑卡';
    return TOPN[t]||'字典';
  }
  return hashName(h);
}
function snap(){
  var o={h:curH(),top:top(),y:window.scrollY,name:placeName(),r:RET.length};
  var p=wpS(); if(p) o.wp={seg:p.seg,e:p.e,ls:p.ls,bk:p.bk};
  var S=wvS(); if(S) o.wv={v:S.v,id:S.id,tab:S.tab,q:!!S.q};
  /* 蓋在頁面上的兩層（學習紀錄、上一題回顧）換頁時會自己關掉，記下來才能一起還原 */
  try{ if(window.__wa&&__wa.logSave) o.lg=__wa.logSave(); }catch(e){}
  try{ if(window.__wb){ var V=__wb.state().VIEW; if(V!=null) o.rv=V; } }catch(e){}
  return o;
}
function overlays(o){
  try{ if(o.lg) __wa.logLoad(o.lg); }catch(e){ console.error(e); }
  try{ if(o.rv!=null&&__wb.state().VIEW==null) __wb.open(o.rv); }catch(e){ console.error(e); }
}
function pkey(o){ return [o.h,o.h==='dict'?o.top:'',o.wp&&o.top==='sets'?(o.wp.e+'/'+o.wp.ls):'',o.wv&&o.top==='write'?(o.wv.v+'/'+o.wv.id):''].join('|'); }
/* 回到某個地方：先把字典小標、單字集、作文道場的狀態放回去，再換頁 */
function restoreState(o){
  if(!o) return;
  try{ if(base(o.h)==='dict'&&o.top&&window.__hub&&__hub.top()!==o.top) __hub.setTop(o.top); }catch(e){}
  try{ var p=wpS(); if(p&&o.wp&&o.top==='sets'){ p.seg=o.wp.seg; p.e=o.wp.e; p.ls=o.wp.ls; if(o.wp.bk!=null) p.bk=o.wp.bk; } }catch(e){}
  try{ var S=wvS(); if(S&&o.wv&&o.top==='write'){ if(!(o.wv.q&&S.q&&!S.q.done)) S.q=null; S.v=o.wv.v; S.id=o.wv.id; S.tab=o.wv.tab; } }catch(e){}
}
function goPlace(o,after){
  restoreState(o);
  var y=o.y||0, fin=function(){ var ap=function(){ window.scrollTo(0,y); }; ap(); requestAnimationFrame(ap); setTimeout(ap,90); if(after) setTimeout(after,0); };
  if(location.hash==='#'+o.h||(!location.hash&&o.h==='dict')){ try{ route(); }catch(e){} fin(); }
  else travel(o.h,fin);
}
/* 換到 h，換好（route 畫完）才做 fn。前一頁剛好就是 h 時用真的「上一頁」，瀏覽紀錄才不會越疊越亂，之後的返回鍵才會對 */
function travel(h,fn){
  var P=PEND={h:h,fn:fn};
  if(H2[CUR-1]===h) history.back(); else location.hash=h;
  setTimeout(function(){ if(PEND!==P) return; if(curH()===h){ PEND=null; fn(); } else location.hash=h; },400);
}
/* 離開練習回到原處：丟掉練習中留下的返回紀錄；練習是從單字卡開始的，就把那張卡打開 */
function leftQuiz(o){
  var x=RET[o.r]; if(RET.length>o.r) RET.length=o.r; restamp();
  if(x&&x.from.h===o.h&&/^(drill|practice)(\||$)/.test(x.to)) reopen(x.st);
}

/* ---------- ① 記下「從哪裡開始練習」 ---------- */
var PRE=null, ORIG={drill:null,sess:null}, lastDR=null, lastSess=null, WVO=null, lastWvq=null;
var PRESHEET=null;
/* 返回紀錄：每次從單字卡跳去別頁就疊一筆 {st:單字卡疊層, from:原本的頁面, to:跳去哪裡, h, d:在瀏覽紀錄的第幾頁}，返回時一層一層拿 */
var RET=[], PEND=null, H2=[], CUR=0, MOVE=0;
window.addEventListener('click',function(e){
  if(e.target&&e.target.closest&&e.target.closest('.wxbub')) return;
  PRE=snap();
  PRESHEET=(sheetOpen()&&!(e.target.closest&&e.target.closest('#nav')))?{st:SheetStack.slice(),snap:PRE,back:!!(e.target.closest&&e.target.closest('#sheetBack,.sclose,[data-close]'))}:null;
  setTimeout(afterClick,0); setTimeout(afterJump,80);
},true);
function afterClick(){
  var d=DRs();
  if(d&&d!==lastDR&&!(lastDR&&ORIG.drill)) ORIG.drill=(PRE&&PRE.h!=='drill')?PRE:null;
  lastDR=d||null; if(!d) ORIG.drill=null;
  var s=sess();
  if(sessLive(s)&&s!==lastSess&&!(lastSess&&ORIG.sess)) ORIG.sess=(PRE&&PRE.h!=='practice')?PRE:null;
  if(s&&s!==lastSess) MIN.sess=false;
  lastSess=s||null; if(!s) ORIG.sess=null;
  var S=wvS();
  if(S&&S.q&&S.q!==lastWvq){ if(!(lastWvq&&WVO)||(PRE&&PRE.h!=='dict')) WVO=(PRE&&!(PRE.wv&&PRE.wv.q&&PRE.h==='dict'&&PRE.top==='write'))?PRE:null; if(MIN.wvq&&MIN.wvq.q!==S.q) MIN.wvq=null; }
  lastWvq=S?S.q:null; if(S&&!S.q) WVO=null;
  refresh();
}
/* 在單字卡裡點了跳到別頁（例如「📄 考卷」「📚 課本」）：那一頁的上一頁＝回到單字卡 */
function afterJump(){
  var P=PRESHEET; PRESHEET=null; if(!P||P.back||sheetOpen()||!P.st.length) return;
  var now=snap(); if(pkey(now)===pkey(P.snap)) return;
  RET.push({st:P.st,from:P.snap,to:pkey(now),h:now.h,d:CUR}); if(RET.length>40) RET.shift();
  try{ SheetReturn=null; }catch(e){} // index.html 舊的「回來再打開單字卡」只記一張、也只認部分頁面，改由這裡統一處理
  sched();
}
function sub(h){ return /^[bs]\//.test(h); }
function stackName(st){ var t=st[st.length-1]; if(!t) return '單字卡'; try{ if(t.p!=null) return D.ph[t.p].p; var w=D.byL.get(t.l); return w?w.w:t.l; }catch(e){ return '單字卡'; } }
function reopen(st){ try{ SheetStack.length=0; Array.prototype.push.apply(SheetStack,st); renderTop(); }catch(e){ console.error(e); } }

/* 練習中心按 ✕／回練習（wq.js exit 會問這裡要回哪裡） */
window.__wgExit=function(kind){
  var o=ORIG.drill; ORIG.drill=null; lastDR=null;
  if(!o||o.h==='drill') return null;
  restoreState(o); var y=o.y||0;
  travel(o.h,function(){ window.scrollTo(0,y); setTimeout(function(){ window.scrollTo(0,y); },60); leftQuiz(o); });
  return false; // 換頁已經在這裡處理
};
/* 舊練習（翻卡、英翻中、考題…）結束 */
if(typeof endSession==='function'){
  var _es=endSession;
  endSession=function(){
    var o=ORIG.sess; ORIG.sess=null; lastSess=null; MIN.sess=false;
    if(o&&o.h!=='practice'){ session=null; try{ Store.flush(); updateProfileStat(); }catch(e){} goPlace(o,function(){ leftQuiz(o); }); return; }
    return _es.apply(this,arguments);
  };
}
if(typeof runSession==='function'){ var _rs=runSession; runSession=function(){ MIN.sess=false; return _rs.apply(this,arguments); }; }
/* 作文練功房按 ✕／回道場：回到開始練習的那一頁 */
window.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-wvqx]'); if(!b) return;
  var o=WVO; WVO=null; lastWvq=null; if(!o||!o.wv) return;
  if(!(base(o.h)==='dict'&&o.top==='write')){ setTimeout(function(){ var S=wvS(); if(S){ S.q=null; S.v=o.wv.v; S.id=o.wv.id; S.tab=o.wv.tab; } goPlace(o); },0); return; }
  setTimeout(function(){ var S=wvS(); if(!S||S.q) return; S.v=o.wv.v; S.id=o.wv.id; S.tab=o.wv.tab; try{ __hub.repaint(); }catch(_){} var y=o.y||0; window.scrollTo(0,y); requestAnimationFrame(function(){ window.scrollTo(0,y); }); },0);
},true);

/* ---------- ② 目前畫面的返回鍵 ---------- */
function vis(el){ return !!(el&&(el.offsetParent!==null||el.getClientRects().length)); }
function wvName(v){ if(!v||v==='home') return '作文道場'; if(v==='lesson'){ try{ var S=wvS(), L=window.WV&&WV.L&&WV.L.filter(function(x){ return x.id===S.id; })[0]; if(L) return L.n; }catch(e){} } return WVN[v]||'上一頁'; }
function rvBack(){ if(window.__pgRv) return '練習'; try{ var R=window.__rvState&&__rvState(); if(R&&R.from==='today') return '今天'; }catch(e){} return TOPN[top()]||'字典'; }
var BACKS=[
  ['[data-wpback]',function(){ return '單字集'; },1],
  ['.wvbk[data-wvgo]',function(b){ return wvName(b.dataset.wvgo); },1],
  ['[data-wvback]',function(){ return '作文道場'; }],
  ['[data-wg="-1"]',function(){ return '全部情境'; }],
  ['.nback[data-nback]',function(b){ return clean(txt(b))||'筆記'; }],
  ['[data-nback="1"]',function(){ return '列表'; }],
  ['#bback',function(){ return blockEntryName('字塊'); },1],
  ['#sback2',function(){ return '列表'; },1],
  ['#sback',function(){ try{ if(typeof BlkS!=='undefined'&&BlkS&&BlkS.on) return '列表'; }catch(e){} return blockEntryName('字典'); },1],
  ['#fback',function(){ return '收藏'; },1],
  ['[data-wfd="back"]',function(){ return '收藏'; },1],
  ['#tsx',function(){ return '今天'; },1],
  ['#wback',function(){ return '字典'; },1],
  ['[data-rv="back"]',rvBack,1],
  ['.wyx[data-wy="hist"]',function(){ return '紀錄'; }],
  ['.wyx[data-wy="lobby"]',function(){ return '對戰'; }],
  ['.dqx[data-dq="exit"]',function(){ return '練習'; },1],
  ['.dqx[data-exq="back"]',function(){ return '練習'; },1],
  ['.dqx[data-exq="page"]',function(){ return '歷屆大題'; },1],
  ['.dqx[data-exq="gback"]',function(){ return '歷屆大題'; },1],
  ['.dqrx[data-exq="quit"]',function(){ return '歷屆大題'; }]
];
function blockEntryName(def){ try{ if(blockEntry&&history.length>1&&H2[CUR-1]) return hashName(H2[CUR-1]); }catch(e){} return def; }
function findBack(){
  var m=$('#main'); if(!m) return null;
  for(var i=0;i<BACKS.length;i++){
    var b=m.querySelector(BACKS[i][0]); if(!b||!vis(b)||b.disabled) continue;
    if(BACKS[i][0].indexOf('data-dq')>=0&&(DRs()||/✕/.test(b.textContent))) continue;
    return {el:b,label:BACKS[i][1](b),icon:BACKS[i][2]};
  }
  return null;
}
/* 右滑＝按下目前畫面的返回鍵；回傳 null 代表已經在主頁（交給分頁切換） */
function back(){
  if(window.__wfb&&__wfb.isOpen()&&(!sheetOpen()||__wfb.isTop())) return {label:__wfb.backName(),go:__wfb.back};
  if(sheetOpen()){ return {label:(typeof backLabel==='function'?backLabel():'返回'),go:function(){ if(window.appBack) appBack(); }}; }
  if(window.__wa&&__wa.logOpen()) return {label:__wa.logOpen(),go:__wa.closeLog};
  var J=jumpOn(); if(J) return {label:stackName(J.st),go:jumpBack};
  var f=findBack();
  if(f) return {label:f.label,go:function(){ f.el.click(); }};
  return null;
}
/* 目前這一頁是不是從單字卡跳來的（是→回傳那一筆）。字根／字塊頁看在瀏覽紀錄的位置（按「下一塊」換內容也算同一頁）；頁面裡正在滑卡或練習時先不算 */
function jumpOn(){
  var t=RET[RET.length-1]; if(!t) return null;
  if(sub(t.h)) return sub(curH())&&CUR===t.d&&!$('#main #scnt')&&($('#main #bback')||$('#main #sback'))?t:null;
  return pkey(snap())===t.to?t:null;
}
/* 上一層也是字根／字塊頁時，更新它在瀏覽紀錄的位置 */
function restamp(){ var u=RET[RET.length-1]; if(u&&sub(u.h)&&sub(curH())) u.d=CUR; }
function jumpDone(t){ restamp(); window.scrollTo(0,t.from.y||0); overlays(t.from); reopen(t.st); }
function jumpBack(){
  var t=jumpOn(); if(!t) return; RET.pop();
  if(t.from.h===curH()) goPlace(t.from,function(){ overlays(t.from); reopen(t.st); });
  else { restoreState(t.from); travel(t.from.h,function(){ jumpDone(t); }); }
}
/* 從單字卡跳過來的頁面：左上角返回鍵也是回到單字卡 */
window.addEventListener('click',function(e){
  if(!RET.length||!e.target.closest) return; var f=findBack(); if(!f||!f.el.contains(e.target)) return;
  if(!jumpOn()) return; e.stopPropagation(); e.preventDefault(); jumpBack();
},true);

/* ---------- ③ 返回鍵寫出要回到哪裡 ---------- */
function decorate(){
  var m=$('#main'); if(!m) return;
  BACKS.forEach(function(B){
    if(!B[2]) return;
    [].forEach.call(m.querySelectorAll(B[0]),function(b){
      if(B[0].indexOf('dqx')>=0&&/✕/.test(b.textContent)) return;
      var lb; try{ var J=jumpOn(); lb=(J&&findBack()&&findBack().el===b)?stackName(J.st):B[1](b); }catch(e){ return; } if(!lb) return;
      if(b.dataset.wgl===lb&&b.querySelector('.wgbl')) return;
      var old=b.querySelector('.wgbl'); if(old) old.remove();
      if(!b.querySelector('svg')){ b.textContent='‹'; }
      var s=document.createElement('span'); s.className='wgbl'; s.textContent=cut(lb,12); b.appendChild(s);
      b.classList.add('wgbb'); b.dataset.wgl=lb; b.setAttribute('aria-label','回到 '+lb);
    });
  });
  // 練習結束頁的「回練習」寫成要回去的地方
  var o=ORIG.drill; if(o&&o.h!=='practice'){ [].forEach.call(m.querySelectorAll('.dqghost[data-dq="exit"]'),function(b){ var t='回到 '+cut(o.name,10); if(b.textContent!==t) b.textContent=t; }); }
  var o2=ORIG.sess; if(o2&&o2.h!=='practice'){ var d=m.querySelector('#done'); if(d&&!d.dataset.wgl){ d.dataset.wgl=1; d.textContent='回到 '+cut(o2.name,10); } }
  if(WVO){ [].forEach.call(m.querySelectorAll('.wvrow [data-wvqx]'),function(b){ var t='回到 '+cut(WVO.name,10); if(b.textContent!==t) b.textContent=t; }); }
}
if(typeof backLabel==='function'){
  var _bl=backLabel;
  backLabel=function(){
    try{ if(SheetStack.length<=1&&['practice','drill','review'].indexOf(curHash)<0) return placeName(); }catch(e){}
    return _bl.apply(this,arguments);
  };
}

/* ---------- ④ 點下方分頁：回到那個分頁的主頁；進行中的東西縮成泡泡 ---------- */
var MIN={sess:false,sheet:null,deck:null,wvq:null};
function deckLive(dk){ return !!(dk&&dk.on!==false&&dk.items&&dk.pos<dk.items.length); }
function minimizeAll(tab){
  try{ if(window.__wb&&__wb.close) __wb.close(); }catch(e){}
  if(sheetOpen()&&SheetStack.length){ MIN.sheet={st:SheetStack.slice(),name:stackName(SheetStack)}; closeSheet(true); }
  var h=curH(), s=sess();
  if(sessKeep(s)&&h==='practice') MIN.sess=true;
  try{
    if($('#main #vcard')||$('#main #cardwrap')){
      if(typeof FavS!=='undefined'&&FavS&&FavS.on&&deckLive(FavS)){ MIN.deck={k:'fav',dk:FavS,h:'dict'}; FavS.on=false; }
      else if(typeof BlkS!=='undefined'&&BlkS&&BlkS.on&&deckLive(BlkS)&&/^b\//.test(h)){ MIN.deck={k:'blk',dk:BlkS,h:h}; BlkS.on=false; }
      else if(typeof SecS!=='undefined'&&SecS&&SecS.on&&deckLive(SecS)&&/^s\//.test(h)){ MIN.deck={k:'sec',dk:SecS,h:h}; SecS.on=false; }
    }
  }catch(e){}
  var S=wvS();
  if(S&&S.q&&(tab==='dict'||(base(h)==='dict'&&top()==='write'))){ MIN.wvq={q:S.q,v:S.v,id:S.id,tab:S.tab,o:WVO}; S.q=null; WVO=null; }
  try{ if(tab==='battle'&&window.__bt&&__bt.home) __bt.home(); }catch(e){}
}
function homeReset(tab){
  try{ delete ScrollMem[tab]; }catch(e){}
  RET=[]; PEND=null; try{ SheetReturn=null; }catch(e){}
  if(tab!=='dict') return;
  var t=top();
  try{
    if(t==='sets'){ var p=wpS(); if(p){ try{ __wp.stop(); }catch(_){} p.e=null; p.ls=null; } }
    else if(t==='write'){ var S=wvS(); if(S){ S.q=null; S.v='home'; S.id=null; S.f=''; S.sub=''; } }
    else if(t==='notes'){ if(window.__notes&&__notes.reset) __notes.reset(); }
    else if(t==='fav'){ if(typeof FavS!=='undefined'&&FavS) FavS.on=false; }
    if(t==='word'||t==='phrase'){ DV.q=''; DV.limit=30; DV.nser=null; var dq=$('#dq'); if(dq) dq.value=''; }
  }catch(e){ console.error(e); }
}
/* 連點分頁：第一下回到目前這一層的主頁；已經在主頁再點一下，就回到這個分頁最頂層（字典＝單字首頁） */
function atSubHome(tab){
  if(base()!==tab&&!(tab==='dict'&&!location.hash)) return false;
  if(sheetOpen()) return false;
  if(jumpOn()||findBack()) return false;
  if(tab==='dict'){
    var t=top();
    if(typeof DV!=='undefined'&&DV&&String(DV.q||'').trim()) return false;
    if(t==='fav'&&typeof FavS!=='undefined'&&FavS&&FavS.on) return false;
    if(t==='sets'){ var p=wpS(); if(p&&(p.e!=null||p.ls)) return false; }
    if(t==='write'){ var S=wvS(); if(S&&((S.v&&S.v!=='home')||S.q)) return false; }
    if($('#main #vcard')||$('#main #cardwrap')) return false;
  }
  if(tab==='practice'){ if(DRs()) return false; var s=sess(); if(sessLive(s)&&!MIN.sess) return false; }
  return true;
}
function topLevel(tab){
  if(tab!=='dict') return;
  var t=top();
  if(t!=='word'){ __hub.setTop('word'); return; }
  if(typeof DV!=='undefined'&&DV&&(DV.a!=='M'||DV.cat!=='全部')){ DV.a='M'; DV.cat='全部'; DV.limit=30; DV.nser=null; try{ lsSet('vocab.angle2','M'); }catch(_){} }
}
window.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('#nav [data-tab]'); if(!b) return;
  var tab=b.dataset.tab, again=false;
  try{ again=atSubHome(tab); }catch(err){ console.error(err); }
  try{ minimizeAll(tab); homeReset(tab); }catch(err){ console.error(err); }
  if(again){ try{ topLevel(tab); }catch(err){ console.error(err); } }
  setTimeout(function(){ window.scrollTo(0,0); refresh(); },0);
},true);
/* 舊練習縮小時，練習頁顯示主頁 */
if(typeof viewPractice==='function'){
  var _vp=viewPractice;
  viewPractice=function(){
    var s=sess();
    if(MIN.sess&&sessKeep(s)){ session=null; try{ return _vp.apply(this,arguments); } finally{ session=s; } }
    if(MIN.sess&&!sessKeep(s)) MIN.sess=false;
    return _vp.apply(this,arguments);
  };
}
/* 泡泡清單（wx.js 的泡泡會一起畫） */
function mins(){
  var L=[];
  if(MIN.sheet) L.push({ic:'📖',t:'單字卡',b:cut(MIN.sheet.name,10),go:function(){ var x=MIN.sheet; MIN.sheet=null; reopen(x.st); }});
  if(MIN.deck){ var dk=MIN.deck.dk; if(!dk||!dk.items||dk.pos>=dk.items.length) MIN.deck=null; else L.push({ic:'🃏',t:'滑卡',b:(dk.pos+1)+'/'+dk.items.length,go:function(){ var x=MIN.deck; MIN.deck=null; x.dk.on=true; try{ if(sheetOpen()) closeSheet(true); }catch(_){} if(x.k==='fav'){ try{ __hub.setTop('fav'); }catch(_){} } goPlace({h:x.h,top:x.k==='fav'?'fav':top(),y:0}); }}); }
  if(MIN.wvq){ var q=MIN.wvq.q; L.push({ic:q.done?'🏁':'✍️',t:q.done?'作文結算':'作文練習',b:q.done?'點開看':(q.i+1)+'/'+q.items.length,go:function(){ var x=MIN.wvq; MIN.wvq=null; try{ if(sheetOpen()) closeSheet(true); }catch(_){} var S=wvS(); if(!S) return; WVO=x.o; goPlace({h:'dict',top:'write',y:0,wv:{v:x.v,id:x.id,tab:x.tab}},function(){ S.q=x.q; lastWvq=x.q; try{ __hub.repaint(); }catch(_){} window.scrollTo(0,0); }); }}); }
  try{ if(window.__bt&&__bt.room){ var r=__bt.room(); if(r&&!(base()==='battle'&&r.shown)) L.push({ic:'⚔️',t:'對戰',b:cut(r.label||'房間',10),go:function(){ try{ if(sheetOpen()) closeSheet(true); }catch(_){} if(__bt.resume) __bt.resume(); else location.hash='battle'; }}); } }catch(e){}
  return L;
}
function refresh(){ try{ if(window.__wxBub) __wxBub(); }catch(e){} }

/* ---------- 自己記一份換頁紀錄 ----------
   每一頁在 history.state 標上編號 wgi，才分得出「按上一頁」和「又前進到同一頁」。H2[編號]＝那一頁的 hash，CUR＝目前編號。 */
function tag(){ try{ _rps({wgi:CUR},''); }catch(e){} }
function wgi(){ var s=null; try{ s=history.state; }catch(e){} return s&&typeof s.wgi==='number'?s.wgi:null; }
var _rps=history.replaceState.bind(history);
history.replaceState=function(s,t,u){ var r=u==null?_rps(s||{wgi:CUR},t):_rps(s||{wgi:CUR},t,u); H2[CUR]=curH(); return r; };
CUR=wgi()||0; H2[CUR]=curH(); tag();
window.addEventListener('hashchange',function(){ // 捕捉階段：比 index.html 的 route 早
  var h=curH(), i=wgi();
  if(i!=null){ MOVE=i-CUR; CUR=i; H2[CUR]=h; return; }
  MOVE=1; if(!(H2[CUR]==='fav'&&h==='dict')) CUR++; // #fav 是 location.replace 成 #dict，沒有多一頁
  H2.length=CUR; H2[CUR]=h; tag();
},true);
window.addEventListener('hashchange',function(){ // route 畫完之後
  var h=curH(), P=PEND, hit=null, i;
  if(P){ if(P.h===h){ PEND=null; P.fn(); } else { location.hash=P.h; } }
  else if(MOVE<0){ // 手機或瀏覽器自己的上一頁：一樣回到單字卡
    while(RET.length&&RET[RET.length-1].d>CUR) hit=RET.pop();
    if(hit&&hit.d-1===CUR&&hit.from.h===h){ restoreState(hit.from); jumpDone(hit); }
  } else { var k=pkey(snap()); for(i=0;i<RET.length;i++) if(pkey(RET[i].from)===k){ RET.length=i; break; } } // 用別的方式（泡泡等）回到起點：後面的紀錄作廢
  setTimeout(function(){ decorate(); refresh(); },0);
});

var tm=null;
function sched(){ if(tm) return; tm=setTimeout(function(){ tm=null; try{ decorate(); }catch(e){ console.error(e); } },60); }
new MutationObserver(sched).observe($('#main')||document.body,{childList:true,subtree:true});
sched();

window.__wg={back:back,placeName:placeName,hashName:hashName,mins:mins,
  sessMin:function(){ return MIN.sess&&sessKeep(sess()); },
  unSess:function(){ MIN.sess=false; },
  busy:function(){ var S=wvS(); return !!(S&&S.q&&!S.q.done&&base()==='dict'&&top()==='write'); },
  state:function(){ return {ORIG:ORIG,MIN:MIN,JUMP:jumpOn(),RET:RET.slice(),CUR:CUR,WVO:WVO,H2:H2.slice()}; }};

/* 版面防跑掉＋結算畫面的 ✕（wfit.js） */
if(!window.__wfitL){ window.__wfitL=1; var fs=document.createElement('script'); fs.src='wfit.js'; document.head.appendChild(fs); }
var st=document.createElement('style');
st.textContent='.wgbb{width:auto!important;min-width:36px;display:inline-flex!important;align-items:center;justify-content:flex-start;gap:2px;padding:0 12px 0 6px!important;border-radius:99px!important;white-space:nowrap;max-width:52vw;flex:none}'
 +'.wgbb .wgbl{font-size:14px;font-weight:600;font-family:var(--f-body);overflow:hidden;text-overflow:ellipsis;line-height:1.2}'
 +'.wgbb svg{flex:none}'
 +'.iconbtn.wgbb{background:var(--sunk)}'
 +'body:has(.pgfab) .wxbub:not([style*="top"]){bottom:calc(146px + env(safe-area-inset-bottom))}';
document.head.appendChild(st);
}catch(e){ console.error(e); }
})();
