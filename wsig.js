/* ===== wsig.js（12-25）：認真學過的訊號 → 早點考、隔天考對多給一點熟悉 =====
   同一天同一個字有兩種以上動作（停 8 秒、按發音、展開內容、搜尋、加星號、造句）＝今天認真學過。
   看本身不算熟悉；只改「什麼時候考」，隔天以後第一次就答對的加分在 wq.js answer0。
   rec[15]＝認真學過、還沒考的那天；rec[16]＝認真學過幾天。當天的動作只暫存本機 vocabuse.sig.<pid>（不上雲端）。類名 wsig。 */
(function(){
'use strict';
if(window.__sig) return;
function pid(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||''; }catch(e){ return ''; } }
function day(){ return today(); }
function load(){ var o=null; try{ o=JSON.parse(localStorage.getItem('vocabuse.sig.'+pid())||'null'); }catch(e){} return o&&o.d===day()&&o.m?o:{d:day(),m:{}}; }
function save(o){ try{ localStorage.setItem('vocabuse.sig.'+pid(),JSON.stringify(o)); }catch(e){} }

function engage(l){
  var t=day(), r=ensure(l); if(r[17]===t) return;
  r[17]=t; r[16]=(r[16]|0)+1; r[7]=t; if(!(r[1]>0)) r[1]=1;
  if(r[0]===2){ var soon=t+(r[12]===1?1:2); if(!r[4]||r[4]>soon) r[4]=soon; r[15]=t; }
  else { r[15]=t; r[4]=t+1; }
  Store.touch(l);
}
function hit(l,kind){
  try{
    if(!pid()||!l||!D.byL.has(l)) return;
    var o=load(), s=o.m[l]||(o.m[l]={}); if(s[kind]) return;
    s[kind]=1; save(o);
    if(Object.keys(s).length>=2){ engage(l); note(l); }
  }catch(e){ console.error('wsig',e); }
}
/* 正在看哪個單字頁 */
function cur(){
  try{ var sh=document.getElementById('sheet'); if(!sh||sh.classList.contains('hidden')) return null;
    var top=SheetStack[SheetStack.length-1]; return top&&top.l&&D.byL.has(top.l)?top.l:null; }catch(e){ return null; }
}
/* 停留：畫面在前景、60 秒內有動作，同一個字滿 8 秒 */
var last=Date.now(), w=null, sec=0;
['pointerdown','touchstart','keydown','wheel','scroll'].forEach(function(ev){ window.addEventListener(ev,function(){ last=Date.now(); },{capture:true,passive:true}); });
setInterval(function(){
  var l=cur(); if(l!==w){ w=l; sec=0; last=Date.now(); }
  if(!l||document.visibilityState==='hidden'||Date.now()-last>60000) return;
  if(++sec===8) hit(l,'look');
},1000);
window.addEventListener('click',function(ev){
  var l=cur(), t=ev.target, box=document.getElementById('sheetInner'); if(!l||!t||!t.closest||!box||!box.contains(t)) return;
  if(t.closest('.speak,#spk,[data-say],[aria-label*="發音"]')) hit(l,'listen');
  else if(t.closest('#starBtn')){ setTimeout(function(){ try{ if(isStar(l)) hit(l,'star'); }catch(e){} },50); }
  else if(t.closest('.wfbbx button')) hit(l,'write');
  else if(t.closest('summary,button.btn.ghost,.pills button,.pill')) hit(l,'open');
},true);
/* 單字頁上的一行提示 */
function note(l){
  try{
    if(cur()!==l) return; var box=document.getElementById('sheetInner'), bar=box&&box.querySelector('.actbar'); if(!bar) return;
    var old=box.querySelector('.wsig'); if(old) old.remove();
    var r=Store.rec[l]; if(!r||!r[15]) return;
    var d=document.createElement('div'); d.className='wsig';
    d.textContent='👀 '+(r[15]===day()?'今天':'最近')+'認真看過，'+(r[0]===2?'這幾天抽考一次':'明天考你，答對多算一天');
    bar.after(d);
  }catch(e){ console.error('wsig',e); }
}
if(typeof renderWord==='function'){ var _rw=renderWord; renderWord=function(l){
  var out=_rw.apply(this,arguments);
  try{ note(l); var q=document.getElementById('dq'); if(q&&q.value.trim()&&q.offsetParent!==null&&SheetStack.length===1) hit(l,'search'); }catch(e){ console.error('wsig',e); }
  return out; }; }
var st=document.createElement('style'); st.textContent='.wsig{margin:8px 0 0;font-size:12.5px;color:var(--muted,#777);text-align:center}'; document.head.appendChild(st);
window.__sig={hit:hit,engage:engage};
})();
