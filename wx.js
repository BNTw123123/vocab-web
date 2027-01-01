/* ===== wx.js (12-18p)：①單字一出現就自動朗讀 ②卡片固定、拖曳時邊緣浮出指示 ③不循環 =====
   ① 觀察 #main：出現 .qword/.rvw/.dqw/.vc-word .w（單一單字畫面）就唸一次（遵守設定頁自動發音開關；
      同一畫面重繪、翻面不重唸；離開這類畫面後才重置）。第一次碰螢幕時先用空白語音解鎖（iOS）。
   ② 覆寫 bindSwipe／swipeCommit：卡片不跟著手指動，手指拖曳時從邊緣浮出指示（顯示放開後的結果），放手才切換。
   ③ 字典推薦的「上一批／下一批」在 wr.js 改成到頭就停（按鈕變灰），這裡不用處理。 */
(function(){
'use strict';
try{
/* ---------- ① 自動朗讀 ---------- */
var unlocked=false;
function unlockOnce(){ if(unlocked) return; unlocked=true; try{ if(window.__say) __say.unlock(); }catch(_){} }
['touchstart','pointerdown','click','keydown'].forEach(function(ev){ document.addEventListener(ev,unlockOnce,{capture:true,passive:true,once:true}); });
var SEL='.qword, .rvw, .dqw, .vc-word .w';
var lastKey='', tm=null;
function check(){
  tm=null;
  try{
    var main=document.getElementById('main'); if(!main) return;
    var el=main.querySelector(SEL);
    if(!el){ lastKey=''; return; }
    var t=(el.textContent||'').trim(); if(!t||t.length>40) return;
    if(!/[A-Za-z]/.test(t)) return;
    if(t===lastKey) return;
    lastKey=t;
    if(window.__say) __say.word(t,'');
  }catch(e){}
}
function sched(){ if(tm) return; tm=setTimeout(function(){ check(); try{ patchReview(); }catch(e){} try{ badge(); }catch(e){} try{ gridOpts(); }catch(e){} try{ ensureDrill(); }catch(e){} try{ markOpts(); }catch(e){} try{ bubble(); }catch(e){} },120); }
var main0=document.getElementById('main')||document.body;
new MutationObserver(sched).observe(main0,{childList:true,subtree:true});
window.addEventListener('hashchange',function(){ lastKey=''; sched(); });
sched();


/* ---------- 考題檢討：選項（含片語）可點、片語顯示意思 ---------- */
function phIdx(t){ try{ var k=String(t).toLowerCase().replace(/\s+/g,' ').trim(); for(var i=0;i<D.ph.length;i++){ var p=D.ph[i]; if(p.p.toLowerCase()===k||p.k===k) return i; } }catch(e){} return -1; }
function patchReview(){
  var main=document.getElementById('main'); if(!main) return;
  [].forEach.call(main.querySelectorAll('.explain > div'),function(row){
    if(row.dataset.xl) return; var b=row.querySelector('b.en'); if(!b) return; row.dataset.xl='1';
    var t=b.textContent, i=phIdx(t);
    b.innerHTML=linkText(t);
    if(i>=0){ var z=document.createElement('span'); z.innerHTML=' <button class="lnk" data-xp="'+i+'">詳細 ›</button> <span class="muted">'+esc(D.ph[i].zh||'')+'</span>'; b.after(z); }
  });
  [].forEach.call(main.querySelectorAll('.qsent mark'),function(m){ if(m.dataset.xl) return; m.dataset.xl='1'; m.innerHTML=linkText(m.textContent); });
}
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-xp]'); if(b){ e.stopPropagation(); e.preventDefault(); openPhrase(+b.dataset.xp); } },true);


/* ---------- 考試中查字：可以查，但「作答前查過」的這題答對只算模糊（不升熟悉度），結果頁列出來 ---------- */
var PK=null, PLOG=[];
/* 只有「有標準答案、還沒作答」的題目查字才算偷看（選項還沒選、拼字還沒送出）。翻卡自評（不認識／模糊／認識／太簡單、忘了／記得）一律照你按的算；答完後看延伸也不影響。 */
var PEND='.qopt:not([disabled]), [data-dq="check"]';
function pending(){
  var m=document.getElementById('main'); if(!m) return false;
  if(m.querySelector(PEND)) return true;
  var o=m.querySelectorAll('.dqo'); if(o.length&&!m.querySelector('.dqo.ok,.dqo.no')) return true;
  return false;
}
document.addEventListener('click',function(e){
  var t=e.target; if(!t.closest) return;
  var a=t.closest('[data-w],.lk,[data-xp],#detail,.dqdet'); if(!a) return;
  var m=document.getElementById('main'); if(!m||!m.contains(a)) return;
  if(window.__wv&&__wv.pending&&__wv.pending()) return; /* 作文題自己記（wv.js qPeek） */
  if(!pending()) return;
  PK={at:Date.now(),k:qkey()};
  setTimeout(badge,0);
},true);
function qkey(){ var m=document.getElementById('main'); if(!m) return '';
  var q=m.querySelector('.qword,.qzh,.qsent,.dqw,.dqpat,.dqmean,.dqzq,.rvw,.rvz,.dqtag');
  var c=(window.__drill&&__drill.state&&__drill.state())||null;
  return (q?q.textContent.slice(0,80):'')+'|'+(c?c.i:'')+'|'+(typeof session!=='undefined'&&session?session.i:''); }
function badge(){
  var m=document.getElementById('main'); if(!m) return;
  var box=m.querySelector('.qbox,.dqcard,.rvcard'); var has=m.querySelector('.pkb');
  if(PK&&box&&pending()){ if(!has){ var d=document.createElement('div'); d.className='pkb'; d.textContent='🔍 查過了，這題答對只算「模糊」'; box.insertBefore(d,box.children[1]||null); } }
  else if(has&&!PK) has.remove();
}
window.__peek={
  take:function(l){ if(!PK) return false; var ok=Date.now()-PK.at<15*60*1000 && PK.k===qkey(); PK=null; if(ok&&PLOG.indexOf(l)<0) PLOG.push(l); return ok; },
  list:function(){ return PLOG.slice(); }, reset:function(){ PLOG=[]; PK=null; }, on:function(){ return !!PK; }, pending:function(){ return pending()||!!(window.__wv&&__wv.pending&&__wv.pending()); },
  /* 沒有連結的文字被點開（wlk.js）也算查過 */
  mark:function(l){ if(window.__wv&&__wv.pending&&__wv.pending()){ __wv.peek(l); return; } if(!pending()) return; PK={at:Date.now(),k:qkey()}; setTimeout(badge,0); }
};
var _gr=grade;
grade=function(l,g){ if(g>=2&&window.__peek.take(l)) g=1; else if(g<2) PK=null; try{ if(g<=1&&typeof session!=='undefined'&&session&&session.type==='flash'){ var R=session._rv||(session._rv=[]); if(R.indexOf(l)<0) R.push(l); } }catch(e){} return _gr.call(this,l,g); };
var _me=markEat;
markEat=function(l,known){ if(known&&window.__peek.take(l)) return; PK=null; return _me.apply(this,arguments); };
var _rr=renderResult;
renderResult=function(){
  var r=_rr.apply(this,arguments);
  try{ var L=window.__peek.list(); var box=document.querySelector('#main .qbox.result');
    if(L.length&&box){ var d=document.createElement('div'); d.className='pkres';
      d.innerHTML='<div class="muted" style="font-size:13px;margin:6px 0 4px">🔍 作答前查過（答對只算模糊）</div><div class="chips-list" style="justify-content:center">'+L.map(function(l){ var w=D.byL.get(l); return '<button class="wchip" data-w="'+esc(l)+'">'+esc(w?w.w:l)+'</button>'; }).join('')+'</div>';
      var fr=box.querySelector('.form-row'); box.insertBefore(d,fr||null); }
    window.__peek.reset();
    var ss=session, box2=document.querySelector('#main .qbox.result');
    if(ss&&box2){
      var L2=[]; (ss._rv||[]).concat(ss.wrong||[]).forEach(function(l){ if(D.byL.has(l)&&L2.indexOf(l)<0) L2.push(l); });
      if(L2.length) box2.insertBefore(reviewBox(L2, ss.type==='flash'?'不認識／模糊的字':'答錯的字'), box2.querySelector('.form-row'));
      if(ss.type!=='flash'){ var ch=box2.querySelector('.chips-list'); if(ch&&L2.length) ch.remove(); }
    }
  }catch(e){ console.error(e); }
  return r;
};
/* 結束畫面的共用「要再看看的字」：每個字可點開詳細＋一鍵翻卡複習 */
function reviewBox(L,title){
  var d=document.createElement('div'); d.className='wxrv';
  d.innerHTML='<div class="wxrvh">📚 '+esc(title)+'（'+L.length+'）<small>點字看詳細</small></div><div class="chips-list" style="justify-content:center">'
    +L.map(function(l){ var w=D.byL.get(l); return '<button class="wchip" data-w="'+esc(l)+'">'+esc(w?w.w:l)+'</button>'; }).join('')
    +'</div><button class="btn pri" data-wxflash="'+esc(L.join(','))+'" style="margin-top:8px">🎴 翻卡複習這 '+L.length+' 個</button>';
  return d;
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-wxflash]'); if(!b) return; e.stopPropagation(); e.preventDefault();
  var L=b.dataset.wxflash.split(',').filter(function(l){ return D.byL.has(l); }); if(!L.length) return;
  try{ if(typeof ActiveDeck!=='undefined'&&ActiveDeck) ActiveDeck.on=false; }catch(_){}
  session=null; startFlash(L,{title:'再看一次'});
},true);
/* 滑卡滑完：列出這次滑成「不熟」的字 */
if(typeof renderDeck==='function'){
  var _rdk=renderDeck;
  renderDeck=function(){
    var r=_rdk.apply(this,arguments);
    try{
      var dk=ActiveDeck; if(!dk||dk.pos<dk.items.length||dk.kind==='b') return r;
      var card=document.querySelector('#cardwrap .endcard'); if(!card||card.querySelector('.wxrv')) return r;
      var L=[]; (dk.hist||[]).forEach(function(h){ var l=h.l; if(D.byL.has(l)&&status(l)===1&&L.indexOf(l)<0) L.push(l); });
      if(L.length) card.appendChild(reviewBox(L,'這次滑成不熟的字'));
    }catch(e){ console.error(e); }
    return r;
  };
}
/* 換頁不清掉「查過」：去看字根再回到同一題，仍然算查過（PK.k 會對題號） */


/* ---------- 練習流程：查字後回到原位、題目標籤、下一題固定在拇指位置 ---------- */
var SY=null;
var _ow2=openWord;
openWord=function(){ try{ if(!sheetOpen()) SY=window.scrollY; }catch(e){} return _ow2.apply(this,arguments); };
if(typeof openPhrase==='function'){ var _op2=openPhrase; openPhrase=function(){ try{ if(!sheetOpen()) SY=window.scrollY; }catch(e){} return _op2.apply(this,arguments); }; }
var _cs2=closeSheet;
closeSheet=function(){ var y=SY; SY=null; var r=_cs2.apply(this,arguments); if(y!=null){ var ap=function(){ window.scrollTo(0,y); }; ap(); requestAnimationFrame(ap); setTimeout(ap,80); } return r; };
if(typeof backLabel==='function'){
  var _bl=backLabel;
  backLabel=function(){
    try{
      if(SheetStack.length<=1){
        if(curHash==='practice'&&typeof session!=='undefined'&&session&&session.items) return '回到第 '+Math.min(session.i+1,session.items.length)+' 題';
        if(curHash==='drill'&&window.__drill&&__drill.state()) return '回到練習';
        if(curHash==='review') return '回到複習';
      }
    }catch(e){}
    return _bl.apply(this,arguments);
  };
}


/* ---------- 7000 外的字分清楚：基礎／7000外常見／衍生／真正超綱（資料 wz.js） ---------- */
window.__hardX=function(w){ if(!w||w.pr||!(w.lv===0||w.lv==='A')) return false; if(!window.WZ) return true; return WZ[w.l]==='h'; };
if(typeof lvLabel==='function'){
  var _lvl=lvLabel;
  lvLabel=function(w){ var r=_lvl.apply(this,arguments); if(!w||!(w.lv===0||w.lv==='A')||w.pr) return r; var c=window.WZ&&WZ[w.l]; if(!c) return r;
    if(c==='h') return '超綱'; if(c==='b') return '基礎'; if(c==='c') return '7000外'; if(c==='p') return '專有'; if(c.charAt(0)==='d') return '衍生 L'+c.slice(1); return r; };
}
if(typeof poolWords==='function'){
  var _pw=poolWords;
  poolWords=function(){ var a=_pw.apply(this,arguments); return a.filter(function(w){ return !(w.lv===0||w.lv==='A')||window.__hardX(w); }); };
}
/* ---------- 練習頁：任何重繪（改難度、範圍）後，練習中心都要在 ---------- */
function ensureDrill(){
  if(curH()!=='practice'||inQuiz()||!window.__drill) return;
  var m=document.getElementById('main'); if(!m) return; var v=m.querySelector('.view'); if(!v||v.querySelector('.dqentry')) return;
  var hero=v.querySelector('.pghero'); if(!hero) return;
  var box=document.createElement('div'); box.className='dqentry';
  box.innerHTML='<div class="pgsec" style="margin:14px 0 8px">🎮 練習中心</div>'+__drill.menu();
  hero.after(box);
}
/* ---------- 練習題一頁放得下：選項短就排成 2×2，整體間距收緊 ---------- */
function gridOpts(){
  var m=document.getElementById('main'); if(!m) return;
  [].forEach.call(m.querySelectorAll('.qopts, .dqopts'),function(box){
    if(box.dataset.wxg) return; box.dataset.wxg='1';
    var o=box.children; if(o.length!==4) return;
    var max=0; [].forEach.call(o,function(b){ var t=(b.textContent||'').replace(/^\s*[A-D]\s*/,'').trim(); var n=0; for(var i=0;i<t.length;i++) n+=t.charCodeAt(i)>255?2:1; if(n>max) max=n; });
    if(max<=18) box.classList.add('wxg2');
  });
}



/* ---------- 答完一題：每個選項都能點開看詳細（含錯的選項），看完右滑或按返回回到題目 ---------- */
function byText(t){ var i=phIdx(t); if(i>=0) return {p:i}; if(/\s/.test(String(t).trim())) return window.__wph&&__wph.entry(t)?{ph:t}:null; var w=(typeof lemmaOf==='function')?lemmaOf(t):null; return w?{l:w.l}:null; }
function optTarget(btn){
  try{
    if(btn.classList.contains('dqo')&&window.__drill){ var DR=__drill.state(), it=DR&&DR.items[DR.i], k=+btn.dataset.k; if(!it) return null; if(it.type==='mc') return {l:it.opts[k]}; if(it.type==='cloze') return byText(it.c.opts[k]); return null; }
    if(btn.dataset.rv==='pick'&&window.__rvState){ var ss=__rvState().sess; return ss&&ss.opts?{l:ss.opts.list[+btn.dataset.v]}:null; }
    if(btn.classList.contains('qopt')&&typeof session!=='undefined'&&session){ var s=session, it2=s.items[s.i], k2=+btn.dataset.k; if(s.type==='mc') return {l:it2.opts[k2]}; if(s.type==='cloze') return byText(it2.opts[k2].o); }
  }catch(e){}
  return null;
}
function markOpts(){
  var m=document.getElementById('main'); if(!m) return;
  [].forEach.call(m.querySelectorAll('.qopts, .dqopts, .rvopts'),function(box){
    if(!box.querySelector('.ok')) return;
    [].forEach.call(box.querySelectorAll('button'),function(b){
      if(b.dataset.wxa) return; if(!optTarget(b)) return;
      b.dataset.wxa='1'; b.removeAttribute('disabled'); b.classList.add('wxopt');
      var t=document.createElement('span'); t.className='wxdt'; t.textContent='詳細 ›'; b.appendChild(t);
    });
  });
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.wxopt'); if(!b) return;
  e.stopPropagation(); e.preventDefault();
  var x=optTarget(b); if(!x) return;
  if(x.p!=null) openPhrase(x.p); else if(x.ph) __wph.open(x.ph); else openWord(x.l,{noSeen:true});
},true);


/* ---------- 練習不會因為滑動或切頁而消失：離開作答畫面時，右下角出現「繼續」小圓泡，點了回到原題 ---------- */
function activeQuiz(){
  try{
    var h=curH();
    if(window.__drill){ var DR=__drill.state(); if(DR&&DR.items&&DR.i<DR.items.length&&h!=='drill') return {go:'drill',n:DR.i+1,t:DR.items.length}; if(DR&&DR.items&&DR.i>=DR.items.length&&h!=='drill') return {go:'drill',done:1}; }
    if(typeof session!=='undefined'&&session&&!session.blk&&!session.sec&&session.items&&session.i<session.items.length&&(h!=='practice'||(window.__wg&&__wg.sessMin()))) return {go:'practice',n:session.i+1,t:session.items.length,un:function(){ if(window.__wg) __wg.unSess(); }};
    if(typeof session!=='undefined'&&session&&!session.blk&&!session.sec&&session.items&&session.items.length&&session.i>=session.items.length&&(h!=='practice'||(window.__wg&&__wg.sessMin()))) return {go:'practice',done:1,un:function(){ if(window.__wg) __wg.unSess(); }};
    if(window.__rvState){ var R=__rvState(), ss=R.sess; if(ss&&ss.items&&ss.i<ss.items.length&&h!=='review') return {go:'review',n:ss.i+1,t:ss.items.length}; if(ss&&ss.items&&ss.items.length&&ss.i>=ss.items.length&&h!=='review') return {go:'review',done:1}; }
  }catch(e){}
  return null;
}
var bub=null;
/* 泡泡清單：進行中的練習＋縮小起來的東西（單字卡、滑卡、作文練習、對戰房間，來自 wg.js） */
function bubItems(){
  var L=[], q=activeQuiz();
  if(q) L.push({ic:q.done?'🏁':'▶',t:q.done?'結算畫面':'繼續練習',b:q.done?'點開看':q.n+'/'+q.t,go:function(){ var x=activeQuiz(); if(!x) return; try{ if(sheetOpen()) closeSheet(true); }catch(_){} if(x.un) x.un(); if(location.hash==='#'+x.go) route(); else location.hash=x.go; }});
  try{ if(window.__wg) L=L.concat(__wg.mins()); }catch(e){}
  return L;
}
function bubble(){
  var L=bubItems();
  if(!L.length){ if(bub){ bub.remove(); bub=null; } return; }
  if(!bub){ bub=document.createElement('div'); bub.className='wxbub'; bub.setAttribute('role','group'); bub.setAttribute('aria-label','進行中'); document.body.appendChild(bub);
    bub.addEventListener('click',function(e){ e.stopPropagation(); if(bub._moved){ bub._moved=false; return; } var el=e.target.closest&&e.target.closest('[data-bi]'); if(!el) return; var it=bubItems()[+el.dataset.bi]; if(it) it.go(); setTimeout(bubble,40); });
    dragBub(bub); }
  var key=L.map(function(it){ return it.ic+it.t+it.b; }).join('|');
  if(bub._k!==key){ bub._k=key; bub.innerHTML=L.map(function(it,i){ return '<button class="wxb1" data-bi="'+i+'" aria-label="'+esc(it.t+' '+it.b)+'"><span class="wxbi">'+it.ic+'</span><span class="wxbt">'+esc(it.t)+'<br><b>'+esc(it.b)+'</b></span></button>'; }).join(''); }
}
window.__wxBub=bubble;

/* 小圓泡可以拖：拖到哪放哪，放手自動貼左邊或右邊，位置記在這台手機 */
var BK='vocab.bubpos';
function bubPos(){ try{ return JSON.parse(localStorage.getItem(BK))||null; }catch(e){ return null; } }
function placeBub(b,side,y){
  var h=window.innerHeight, bh=b.offsetHeight||46; y=Math.max(70,Math.min(h-bh-80,y));
  b.style.top=y+'px'; b.style.bottom='auto';
  if(side==='l'){ b.style.left='10px'; b.style.right='auto'; } else { b.style.right='10px'; b.style.left='auto'; }
}
function dragBub(b){
  var p=bubPos(); if(p) requestAnimationFrame(function(){ placeBub(b,p.s,p.y*window.innerHeight); });
  var st=null;
  b.style.touchAction='none';
  b.addEventListener('pointerdown',function(e){ var r=b.getBoundingClientRect(); st={x:e.clientX,y:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,m:false,id:e.pointerId}; });
  b.addEventListener('pointermove',function(e){
    if(!st||st.id!==e.pointerId) return;
    if(!st.m&&Math.abs(e.clientX-st.x)+Math.abs(e.clientY-st.y)<8) return;
    if(!st.m){ try{ b.setPointerCapture(st.id); }catch(_){} }
    st.m=true; b.classList.add('wxdrag');
    b.style.left=Math.max(4,Math.min(window.innerWidth-b.offsetWidth-4,e.clientX-st.ox))+'px'; b.style.right='auto';
    b.style.top=Math.max(4,Math.min(window.innerHeight-b.offsetHeight-4,e.clientY-st.oy))+'px'; b.style.bottom='auto';
  });
  function up(e){
    if(!st||st.id!==e.pointerId) return; var moved=st.m; st=null; b.classList.remove('wxdrag'); if(!moved) return;
    b._moved=true; setTimeout(function(){ b._moved=false; },400);
    var r=b.getBoundingClientRect(), side=(r.left+r.width/2)<window.innerWidth/2?'l':'r';
    placeBub(b,side,r.top);
    try{ localStorage.setItem(BK,JSON.stringify({s:side,y:r.top/window.innerHeight})); }catch(_){}
  }
  b.addEventListener('pointerup',up); b.addEventListener('pointercancel',up);
}
window.addEventListener('hashchange',function(){ setTimeout(bubble,50); });

/* ---------- iOS Safari 從螢幕最邊緣滑會觸發瀏覽器自己的「上一頁」整頁滑動：在邊緣 18px 內開始的觸控先擋掉（不是按鈕/輸入框時），改由本站的邊緣指示處理 ---------- */
document.addEventListener('touchstart',function(e){
  if(e.touches.length!==1) return; var x=e.touches[0].pageX-window.scrollX;
  if(x>18&&x<window.innerWidth-18) return;
  var t=e.target; if(t.closest&&t.closest('button,a,input,textarea,select,label,[data-w],[data-dq],[data-rv],[role=button]')) return;
  e.preventDefault();
},{passive:false,capture:true});

/* ---------- ② 固定卡片＋邊緣指示 ---------- */
var st=document.createElement('style');
st.textContent=[
'.vcard.go{transform:none!important;transition:opacity .16s!important}',
'.vcard.drag{cursor:default}',
'.wxsw{position:fixed;top:0;z-index:60;pointer-events:none;display:flex;align-items:center;gap:8px;padding:4px 14px 4px 4px;background:var(--card);border:1px solid var(--line);border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.12);opacity:0;white-space:nowrap;will-change:transform,opacity;transition:box-shadow .15s}',
'.wxsw.wxL{left:10px}.wxsw.wxR{right:10px;flex-direction:row-reverse;padding:4px 4px 4px 14px}',
'.wxsw .wxa{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--sunk);color:var(--muted);transition:background .15s,color .15s,transform .15s}',
'.wxsw .wxa svg{width:16px;height:16px}',
'.qbox > .form-row:last-child,.dqcard .dqfoot{position:sticky;bottom:calc(76px + env(safe-area-inset-bottom));z-index:5;background:var(--card);padding-top:10px;padding-bottom:10px;margin-bottom:-6px}',
'@media (min-width:900px){.qbox > .form-row:last-child,.dqcard .dqfoot{bottom:12px}}',
'.wxsw .wxt{font-size:14px;font-weight:600;color:var(--ink);letter-spacing:.02em}',
'.wxsw.wxTab .wxt{font-size:16px;font-weight:700}',
'.wxsw.wxGo .wxa{background:var(--pri);color:#fff;transform:scale(1.08)}',
'.wxsw.wxNo.wxGo .wxa{background:var(--no)}',
'.wxsw.wxNo .wxt{color:var(--no)}.wxsw.wxOk .wxt{color:var(--pri)}',
'.wxg2{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}',
'.wxg2 > .qopt,.wxg2 > .dqo{justify-content:center;text-align:center;min-height:54px}',
'.wxg2 > .qopt .k{display:none}',
'.qbox{gap:10px;padding:14px 16px}',
'.qbox .qopt{padding:10px 12px}',
'.qbox .qsent{font-size:17px;line-height:1.55}',
'.qbox .explain{gap:3px;font-size:13px;padding-top:8px}',
'.dqh{margin:2px 0 8px}',
'.dqcard{padding:12px 14px 12px}',
'.dqtag{margin-bottom:6px}',
'.dqw{font-size:34px}',
'.dqsent.big{font-size:17px;line-height:1.55;padding:10px 12px;margin:4px 0 8px}',
'.dqopts{margin-top:8px;gap:8px}',
'.dqo{padding:10px 12px}',
'.dqzh2{margin:6px 0 2px}',
'.dqtier{margin-top:4px}',
'.dqtl{margin-top:3px;font-size:12px}',
'.dqfoot{margin-top:10px}',
'.dqcard.res .dqfoot{position:static;margin-bottom:0}.dqcard.res .dqfoot.two{position:sticky}.dqredo{width:100%;margin:4px 0 8px}.dqmore summary{padding:10px 4px;color:var(--muted);font-size:14px;cursor:pointer}',
'.wxopt{position:relative;cursor:pointer}',
'.wxdt{position:absolute;right:6px;top:4px;font-size:10px;line-height:1;font-weight:600;color:var(--muted);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:3px 6px;font-family:var(--f-body)}',
'.rvc{padding:14px 16px!important;gap:6px!important}',
'.rvc .rvw{font-size:30px}',
'.rvc .rvb{gap:4px;padding-top:8px}',
'.rvc .rvb .rvz{font-size:16px;line-height:1.45}',
'.rvc .rvb .ctx,.rvc .rvb .exs{font-size:14px;line-height:1.5;margin:2px 0}',
'.rvc:has(+ .rvopts):has(.rvf .rvw) .rvb .rvz,.rvc:has(+ .rvopts) .rvb .vc-more{display:none}',
'.rvopts{gap:6px!important;margin-top:8px!important}',
'.rvopts .qopt{padding:9px 12px}',
'.view [data-rv="next"]{position:sticky;bottom:calc(80px + env(safe-area-inset-bottom));z-index:5;width:100%;margin-top:8px;box-shadow:0 4px 14px rgba(0,0,0,.12)}',
'.wxbub{position:fixed;right:14px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:40;display:flex;flex-direction:column;align-items:stretch;gap:8px;animation:wxbin .25s ease-out}',
'.wxb1{display:flex;align-items:center;gap:8px;padding:6px 14px 6px 6px;border:0;border-radius:999px;background:var(--pri);color:#fff;box-shadow:0 6px 18px rgba(15,118,110,.35);font:inherit;max-width:44vw;white-space:nowrap}.wxb1 .wxbt b{display:inline-block;max-width:28vw;overflow:hidden;text-overflow:ellipsis;vertical-align:bottom}',
'.wxbub{transition:left .2s ease,right .2s ease,top .2s ease}.wxbub.wxdrag{transition:none;opacity:.85;transform:scale(1.06)}',
'.wxbub .wxbi{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-size:14px}',
'.wxbub .wxbt{font-size:11px;line-height:1.2;text-align:left}.wxbub .wxbt b{font-size:13px}',
'@keyframes wxbin{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}',
'html,body{overflow-x:hidden;overflow-x:clip;max-width:100%}',
'.wxlayer{position:fixed;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:60}',
'.pgshp{max-height:85vh;max-height:calc(100dvh - 64px)}',
'.pgshp [data-pgrun]{position:sticky;bottom:0;z-index:2;box-shadow:0 -10px 16px var(--card)}',
'.wxrv{border-top:1px dashed var(--line);margin-top:10px;padding-top:10px;display:flex;flex-direction:column;align-items:center;gap:6px;width:100%}.wxrvh{font-weight:700;font-size:14px}.wxrvh small{font-weight:400;color:var(--muted);margin-left:6px;font-size:12px}',
'.pkb{font-size:12px;color:var(--gold);background:var(--gold-soft);border-radius:999px;padding:3px 10px;align-self:flex-start;margin:4px 0;display:inline-block}',
/* 整頁固定：不管誰（滑動返回、面板滑入、淡出）都不准移動或變淡 #main／面板 */
'#main,#sheetInner{transform:none!important;opacity:1!important;animation:none!important;transition:none!important}',
'#sheet{background:rgba(8,20,18,.35)!important}'
].join('');
document.head.appendChild(st);

function clean(t){ return String(t||'').replace(/[←→↶]/g,'').trim(); }
function labels(){
  var k=document.querySelector('#bk,#gk'), u=document.querySelector('#bu,#gu');
  return { l:clean(k&&k.textContent)||'熟悉', r:clean(u&&u.textContent)||'不熟' };
}
var hint=null, LAYER=null;
/* 指示放在一個裁切用的固定圖層裡：滑出前藏在螢幕外的部分不會把整頁撐寬（之前會讓畫面左右歪掉） */
function hintLayer(){ if(!LAYER||!LAYER.isConnected){ LAYER=document.createElement('div'); LAYER.className='wxlayer'; document.body.appendChild(LAYER); } return LAYER; }
var CHL='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L5 8l5 5"/></svg>';
var CHR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3l5 5-5 5"/></svg>';
/* side：指示出現在哪一邊（'l' 左邊緣／'r' 右邊緣）；p：拉了多少（≥1 放手就會動作）；y：手指高度 */
function showHint(side,p,custom,big,y){
  if(!hint){ hint=document.createElement('div'); hintLayer().appendChild(hint); }
  var Lb=labels(), cardOk=side==='l';
  var txt=custom||(cardOk?Lb.l:Lb.r);
  hint.className='wxsw '+(side==='l'?'wxL':'wxR')+(custom?'':(cardOk?' wxOk':' wxNo'))+(big?' wxTab':'')+(p>=1?' wxGo':'');
  var key=side+'|'+txt; if(hint._k!==key){ hint._k=key; hint.innerHTML='<span class="wxa">'+(side==='l'?CHL:CHR)+'</span><span class="wxt">'+esc(txt)+'</span>'; }
  var q=Math.min(1,p), off=(1-q)*(hint.offsetWidth+14);
  var yy=Math.round(window.innerHeight*0.42)-19;
  hint.style.opacity=String(Math.min(1,0.25+q));
  hint.style.transform='translate('+(side==='l'?-off:off)+'px,'+yy+'px)';
}
function hideHint(){ if(hint){ hint.style.opacity='0'; var h=hint; hint=null; setTimeout(function(){ if(h.parentNode) h.parentNode.removeChild(h); },160); } }

var TH=90;
window.bindSwipe=bindSwipe=function(card,commit){
  if(!commit) commit=swipeCommit;
  var sx=0,sy=0,dx=0,drag=false,id=null,moved=false;
  card.addEventListener('pointerdown',function(e){ if(e.button) return; sx=e.clientX; sy=e.clientY; dx=0; drag=false; moved=false; id=e.pointerId; });
  card.addEventListener('pointermove',function(e){
    if(id!==e.pointerId) return; var mx=e.clientX-sx, my=e.clientY-sy;
    if(!drag){ if(Math.abs(mx)>12&&Math.abs(mx)>Math.abs(my)*1.2){ drag=true; moved=true; try{ card.setPointerCapture(id); }catch(_){} } else return; }
    dx=mx; showHint(dx<0?'l':'r',Math.abs(dx)/TH,null,false,e.clientY);
  });
  function end(e){
    if(id!==e.pointerId) return; id=null; if(!drag) return; drag=false;
    var go=Math.abs(dx)>TH; hideHint();
    if(go) commit(dx<0?'l':'r');
  }
  card.addEventListener('pointerup',end);
  card.addEventListener('pointercancel',function(e){ if(id===e.pointerId){ id=null; drag=false; hideHint(); } });
  card.addEventListener('click',function(e){ if(moved){ e.stopPropagation(); e.preventDefault(); moved=false; } },true);
};
// 放手後：卡片原地淡出再換下一張（不飛出去）
var _sc=swipeCommit, busy=false;
swipeCommit=function(dir){
  var dk=ActiveDeck;
  if(busy||!dk||dk.pos>=dk.items.length||!document.getElementById('vcard')) return;
  var card=document.getElementById('vcard'); busy=true;
  card.classList.add('go'); card.style.opacity='0';
  setTimeout(function(){ applySwipe(dk,dir); busy=false; if(ActiveDeck===dk) renderDeck(); },150);
};

/* ---------- 整頁滑動：整頁不動，只在邊緣顯示要去哪
   分頁（字典/收藏/練習/統計/設定）上：右滑＝左邊那個分頁、左滑＝右邊那個分頁（頭尾停住，不循環）
   其他頁面／字卡面板：右滑＝返回上一頁 ---------- */
var NAMES={battle:'對戰',dict:'字典',cards:'滑卡',fav:'收藏',practice:'練習',stats:'統計',home:'設定',today:'今天',warm:'首頁',review:'複習',drill:'練習中心',write:'寫作',scope:'範圍',poly:'一字多義'};
var MH=[(location.hash||'').slice(1)||'dict'];
window.addEventListener('hashchange',function(){ var h=(location.hash||'').slice(1)||'dict'; if(MH.length>1&&MH[MH.length-2]===h) MH.pop(); else if(MH[MH.length-1]!==h) MH.push(h); });
function inQuiz(){
  try{
    var mm=document.getElementById('main'); if(!mm) return false;
    if(window.__bt&&__bt.busy()) return true;
    if(window.__wg&&__wg.busy()) return true;
    if(mm.querySelector('.qbox.result, .dqcard.res, .dqcard.exhow')) return false;
    if(mm.querySelector('.qbox, .dqcard, .qopt, .dqo, #gcard, .rvopts, [data-rv="reveal"], [data-rv="g"]')) return true;
    if(curH()==='practice'&&typeof session!=='undefined'&&session&&!session.blk&&!session.sec&&!(window.__wg&&__wg.sessMin())) return true;
    if(curH()==='drill'&&window.__drill&&__drill.state()) return true;
  }catch(e){}
  return false;
}
function sheetOpen(){ var sh=document.getElementById('sheet'); return !!(sh&&!sh.classList.contains('hidden')); }
function curH(){ return ((location.hash||'').slice(1)||'dict').split(/[\/?:&]/)[0]; }
function resultTab(){
  try{
    var h=curH();
    if(h==='drill'){ var d=window.__drill&&__drill.state(); return d&&d.items&&d.i>=d.items.length?'practice':null; }
    if(h==='review'){ var ss=window.__rvState&&__rvState().sess; return ss&&ss.items&&ss.i>=ss.items.length?'dict':null; }
    if(h==='practice'&&typeof session!=='undefined'&&session&&!session.blk&&!session.sec&&session.items&&session.items.length&&session.i>=session.items.length&&!(window.__wg&&__wg.sessMin())) return 'practice';
    if(h==='battle'){ var G=window.__bt&&__bt.state(); return G&&G.st==='end'&&__bt.busy()?'dict':null; }
    var S=window.__wv&&__wv.state; if(h==='dict'&&S&&S.q&&S.q.done&&window.__hub&&__hub.top()==='write') return 'dict';
  }catch(e){}
  return null;
}
function tabs(){ var T=[].map.call(document.querySelectorAll('#nav [data-tab]'),function(b){ return {id:b.dataset.tab,name:(b.textContent||'').trim()||NAMES[b.dataset.tab]||b.dataset.tab,go:function(){ b.click(); }}; });
  T.unshift({id:'warm',name:'首頁',go:function(){ location.hash='warm'; }}); return T; }
function plan(dir){ // dir 'r'＝手指往右、'l'＝手指往左 → {label, go}
  if(sheetOpen()){ if(dir!=='r') return null; var sl=''; try{ sl=backLabel(); }catch(_){} return {label:sl?'返回 '+sl:'返回', go:function(){ if(window.appBack) appBack(); }}; }
  /* 結算畫面：往旁邊滑不會關掉，只會縮到右邊的泡泡；按 ✕ 才真的關 */
  var rt=resultTab();
  if(rt){ if(dir!=='r') return null; return {label:'縮小', go:function(){ var b=document.querySelector('#nav [data-tab="'+rt+'"]'); if(b) b.click(); setTimeout(function(){ if(window.__wxBub) __wxBub(); },60); }}; }
  if(inQuiz()) return null;
  /* 畫面上有返回鍵（不是分頁主頁）：右滑＝按那顆返回鍵，左滑沒有動作 */
  var BK=null; try{ BK=window.__wg&&__wg.back(); }catch(_){}
  if(BK){ if(dir!=='r') return null; return {label:'返回 '+BK.label, go:BK.go}; }
  var T=tabs(), h=curH(), i=-1; T.forEach(function(t,k){ if(t.id===h) i=k; });
  if(i>=0){
    var j=dir==='r'?i-1:i+1; if(j<0||j>=T.length) return null; var t=T[j];
    return {label:t.name, tab:true, go:t.go};
  }
  if(dir!=='r') return null;
  var prev=MH.length>1?MH[MH.length-2]:null, nm=prev?((window.__wg&&__wg.hashName(prev))||NAMES[String(prev).split(/[\/?:&]/)[0]]||'上一頁'):'上一頁';
  return {label:'返回 '+nm, go:function(){ if(window.appBack) appBack(); else history.back(); }};
}
function hScr(el){ for(var n=el;n&&n!==document.body;n=n.parentElement){ if(n.scrollWidth>n.clientWidth+2){ var ox=getComputedStyle(n).overflowX; if(ox==='auto'||ox==='scroll') return true; } } return false; }
var NG=null;
document.addEventListener('touchstart',function(e){
  NG=null; if(e.touches.length!==1) return; var t=e.target;
  if(!t.closest||t.closest('.vcard,#gcard,input,textarea,select,.qbox,.dlg,.heat,.dqov,#nav,.wxbub')||hScr(t)) return;
  NG={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now(),lock:0,dx:0,p:null,quiz:!sheetOpen()&&!resultTab()&&inQuiz()};
},{passive:true,capture:true});
document.addEventListener('touchmove',function(e){
  if(!NG) return; var p=e.touches[0], dx=p.clientX-NG.x, dy=p.clientY-NG.y;
  if(!NG.lock){
    if(Math.abs(dx)<10&&Math.abs(dy)<10) return;
    NG.lock=(Math.abs(dx)>Math.abs(dy)*1.6)?1:-1;
    if(NG.lock===1){
      NG.dir=dx>0?'r':'l'; NG.p=NG.quiz?null:plan(NG.dir);
      // 讓舊的「右滑返回」不要動作，由這裡統一處理
      try{ SELF=true; document.dispatchEvent(new Event('touchcancel')); }catch(_){} SELF=false;
    }
  }
  if(NG.lock!==1||!NG.p) return;
  var d=NG.dir==='r'?Math.max(0,dx):Math.max(0,-dx); NG.dx=d;
  showHint(NG.dir==='r'?'l':'r', d/Math.min(110,window.innerWidth*0.3), NG.p.label, NG.p.tab, p.clientY);
},{passive:true,capture:true});
var SELF=false;
function ngEnd(e){
  if(SELF) return; var g=NG; NG=null; hideHint();
  if(!g||g.lock!==1||!g.p||e.type!=='touchend') return;
  var fast=g.dx>50&&(Date.now()-g.t)<280;
  if(g.dx>Math.min(110,window.innerWidth*0.3)||fast){ try{ g.p.go(); }catch(err){ console.error(err); } }
}
document.addEventListener('touchend',ngEnd,{passive:true,capture:true});
document.addEventListener('touchcancel',ngEnd,{passive:true,capture:true});
/* 統一上一頁／分頁回主頁（wg.js，接在最後載入） */
try{ if(!window.__wgLoading){ window.__wgLoading=1; var gs=document.createElement('script'); gs.src='wg.js'; gs.async=false; document.head.appendChild(gs); } }catch(_){}
}catch(e){ console.error(e); }
})();
