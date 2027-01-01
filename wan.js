/* ===== wan.js（12-25）：作答細節 → 研究用 =====
   每次作答多記：反應毫秒、看到的選項、選了什麼／打了什麼、是不是第一次、距上次幾天、場次與第幾題。
   只記作答欄位的內容。存本機 vocabuse.ans.<pid>（不可改成 vocab. 開頭，會撐爆雲端鏡像），隨研究同步加密送出（wm.js 的 detail 欄位）。
   這支只旁聽，不改出題、計分或畫面。 */
(function(){
'use strict';
if(window.__ans) return;
var CAP=2000, KEY='vocabuse.ans.', OPT='#wyopts button, .dqopts button, .qopts button', INP='#wyin, #dqin, #main .qbox input';
var BTN=OPT+', #wysub, [data-g], [data-dq="check"], [data-dq="skip"], [data-dq="jy"], [data-dq="jn"], [data-dq="g0"], [data-dq="g1"], [data-dq="g2"], [data-dq="c0"], [data-dq="c1"]';
var L=null, LK='', saveT=0, sig='', shown=0, pick=null, typed='', sess=null, errs=[];
function pid(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||''; }catch(e){ return ''; } }
function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function dev(){ var d=get('vocabuse.dev'); if(!d){ d=Math.random().toString(36).slice(2,8); try{ localStorage.setItem('vocabuse.dev',d); }catch(e){} } return d; }
function load(){ var k=KEY+pid(); if(L&&LK===k) return L; LK=k; try{ L=JSON.parse(get(k)||'[]'); if(!Array.isArray(L)) L=[]; }catch(e){ L=[]; } return L; }
function save(){ clearTimeout(saveT); saveT=0; if(!L) return; if(L.length>CAP) L.splice(0,L.length-CAP);
  try{ localStorage.setItem(LK,JSON.stringify(L)); }catch(e){ L.splice(0,Math.ceil(L.length/2)); try{ localStorage.setItem(LK,JSON.stringify(L)); }catch(_){} } }
function txt(n){ return String(n&&n.textContent||'').replace(/\s+/g,' ').trim().slice(0,40); }
function opts(){ return [].map.call(document.querySelectorAll(OPT),txt).slice(0,8); }
/* 換題了沒：有選項看選項；沒有就看題目區開頭幾個字（翻面不會改到開頭） */
function look(){ try{
  var box=document.getElementById('wyqbox')||document.getElementById('vcard')||document.getElementById('main'); if(!box) return;
  var o=opts(), s=(o.length?o.join('|'):'')+'#'+String(box.textContent||'').replace(/\d+/g,'').slice(0,40);
  if(s!==sig){ sig=s; shown=Date.now(); typed=''; }
}catch(e){} }
var due=0; function soon(){ if(!due) due=setTimeout(function(){ due=0; look(); },60); }
try{ new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,characterData:true}); }catch(e){}
function mark(el){ var now=Date.now(), isOpt=el&&el.matches&&el.matches(OPT);
  pick={at:now, rt:shown?now-shown:null, ch:isOpt?txt(el):null, b:!isOpt&&el?(el.getAttribute('data-g')||el.getAttribute('data-dq')||null):null, op:opts(), ty:null};
  var i=document.querySelector(INP); if(i&&!isOpt) pick.ty=String(i.value||typed).slice(0,60);
}
window.addEventListener('click',function(e){ try{ var el=e.target&&e.target.closest&&e.target.closest(BTN); if(el&&!el.disabled) mark(el); }catch(_){} },true);
window.addEventListener('keydown',function(e){ try{ if(e.key==='Enter'&&e.target&&e.target.matches&&e.target.matches(INP)) mark(null); }catch(_){} },true);
window.addEventListener('input',function(e){ try{ if(e.target&&e.target.matches&&e.target.matches(INP)) typed=e.target.value; }catch(_){} },true);
function before(l){ try{ var r=Store.rec[l]; return {ft:(r&&r[1]>0)?0:1, gap:r&&r[7]?today()-r[7]:null}; }catch(e){ return {ft:null,gap:null}; } }
function add(l,g,b){ try{
  if(!l||!pid()) return;
  var now=Date.now(), al=window.__al&&window.__al(), last=al&&al[al.length-1], c=last&&last[1]===String(l)?last[3]:'';
  if(!sess||sess.c!==c||now-sess.at>300000) sess={id:now.toString(36), c:c, n:0, at:now};
  sess.at=now; sess.n++;
  var p=pick&&now-pick.at<45000?pick:null; pick=null;
  var e={t:now, w:String(l), g:g, c:c, s:sess.id, n:sess.n, d:dev(), ft:b.ft, gap:b.gap};
  if(p){ e.rt=p.rt; if(p.ch!=null) e.ch=p.ch; if(p.b!=null) e.b=p.b; if(p.ty!=null) e.ty=p.ty; if(p.op.length) e.op=p.op; }
  else if(shown) e.rt=now-shown;
  load().push(e); if(!saveT) saveT=setTimeout(save,1500);
}catch(err){} }
try{ var _g=grade; grade=function(l,g){ var b=before(l), r=_g.apply(this,arguments); add(l,g,b); return r; }; }catch(e){ console.error(e); }
try{ var _m=markEat; markEat=function(l,k){ var b=before(l), r=_m.apply(this,arguments); add(l,k?'k':'u',b); return r; }; }catch(e){ console.error(e); }
window.addEventListener('error',function(e){ try{ errs.push([Date.now(), String(e.message||'').slice(0,120), String(e.filename||'').split('/').pop().slice(0,30), e.lineno|0]); if(errs.length>20) errs.shift(); }catch(_){} });
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden') save(); });
window.__ans={ all:function(){ return load().slice(); }, errors:function(){ return errs.slice(); } };
soon();
})();
