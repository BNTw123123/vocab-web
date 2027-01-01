/* ===== wlk.js（12-22）：每個地方的英文字都點得開 =====
   linkText 只連 L3 以上的字，很多題目、說明又是純文字，所以點了沒反應。這裡不改畫面，只看「手指點在哪個字上」：
   那個字有單字頁就打開。本來就能按的東西（按鈕、選項、連結、翻卡、輸入框）完全不搶。
   作答前點＝查過（window.__peek.mark）；對戰進行中不開。新頁面不用另外接。 */
(function(){
'use strict';
if(window.__wlk) return;
var SKIP='button,a,input,textarea,select,option,label,summary,[contenteditable="true"],[data-w],[data-xp],[data-dq],[data-wyo],[data-wq9],.lk,.qopt,.hlw,.hlwE,.pgsh,.hlsnack,#nav,.topbar,.wob,.wxbub,.wphov,canvas,svg';
function lemma(tok){
  var t=tok.toLowerCase().replace(/’/g,"'").replace(/^can't$/,'can').replace(/^won't$/,'will').replace(/^shan't$/,'shall').replace(/n't$/,'').replace(/'(s|m|re|ve|ll|d)?$/,''), w=null;
  if(t.length<2) return null;
  try{ w=D.byL.get(t)||lemmaOf(t); if(!w) deinflect(t).some(function(c){ return (w=D.byL.get(c)); }); }catch(e){}
  if(w) return w.pr?null:w.l;
  try{ return resolveTok(t)||null; }catch(e){ return null; }
}
function at(x,y){
  var r=null, n, i;
  try{ if(document.caretRangeFromPoint) r=document.caretRangeFromPoint(x,y); else if(document.caretPositionFromPoint){ var p=document.caretPositionFromPoint(x,y); if(p){ r=document.createRange(); r.setStart(p.offsetNode,p.offset); } } }catch(e){}
  if(!r||!(n=r.startContainer)||n.nodeType!==3) return null;
  var s=n.nodeValue, a=i=r.startOffset, b=i, r0=i, C=/[A-Za-z'’-]/;
  while(a>0&&C.test(s[a-1])) a--; while(b<s.length&&C.test(s[b])) b++;
  while(a<b&&!/[A-Za-z]/.test(s[a])) a++; while(b>a&&!/[A-Za-z]/.test(s[b-1])) b--;
  if(b-a<2) return null;
  var tok=s.slice(a,b); if(/^[A-Z]{2,}$/.test(tok)) return null; /* AI、NEW 這類介面字 */
  /* 游標會吸到最近的字；真的點在字上才算 */
  r.setStart(n,a); r.setEnd(n,b);
  var hit=[].some.call(r.getClientRects(),function(q){ return x>=q.left-3&&x<=q.right+3&&y>=q.top-3&&y<=q.bottom+3; });
  if(!hit) return null;
  var o=r0-a, part=tok; if(tok.indexOf('-')>0){ var u=tok.lastIndexOf('-',Math.max(0,o-1)), v=tok.indexOf('-',o); part=tok.slice(u+1,v<0?tok.length:v); }
  return {tok:tok,part:part,el:n.parentElement};
}
function locked(){ try{ if(typeof curHash==='undefined'||curHash!=='battle') return false; var g=window.__bt&&__bt.state&&__bt.state(); return !!(g&&g.st!=='end'); }catch(e){ return false; } }
function find(x,y,t){
  if(!t||!t.closest||t.closest(SKIP)) return null;
  var h=at(x,y); if(!h||!h.el||h.el.closest(SKIP)) return null;
  if(getComputedStyle(h.el).cursor==='pointer') return null; /* 整塊可以按的卡片 */
  var l=lemma(h.tok)||(h.part!==h.tok&&h.part.length>1?lemma(h.part):null); return l?{l:l,tok:h.tok}:null;
}
document.addEventListener('click',function(e){
  if(e.defaultPrevented||!e.isTrusted&&!e.__wlk||typeof D==='undefined'||!D.byL||locked()) return;
  if(typeof currentProfile==='undefined'||!currentProfile) return;
  try{ if(String(getSelection())) return; }catch(x){}
  var f=find(e.clientX,e.clientY,e.target); if(!f) return;
  try{ var top=SheetStack[SheetStack.length-1]; if(top&&top.l===f.l&&e.target.closest('#sheet')) return; }catch(x){}
  e.stopPropagation(); e.preventDefault();
  try{ if(window.__peek&&__peek.mark&&e.target.closest('#main')) __peek.mark(f.l); }catch(x){}
  var ov=e.target.closest('.wash,.dqov'); if(ov) ov.remove();
  try{ openWord(f.l,{noSeen:true}); }catch(x){ console.error('wlk',x); }
},true);
/* iOS：祖先元素沒有點擊監聽時，純文字不會送出 click */
function arm(){ [].forEach.call(document.querySelectorAll('#main,#sheet,.waov,#wvsheet'),function(m){ if(m.__wlk) return; m.__wlk=1; m.addEventListener('click',function(){}); }); }
arm(); new MutationObserver(arm).observe(document.body,{childList:true});
window.__wlk={at:at,lemma:lemma,find:find};
})();
