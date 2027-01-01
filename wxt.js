/* ===== wxt.js（12-27）：7000 單以外的字（含延伸字）跟主字庫一樣能用法／寫句子／例句／學測題；每個字都能出學測題 =====
   用法卡、例句(gsBox)、寫一句(wfb) 由 wr.js／wfb.js 自己插入，這裡只排位置。
   學測題沿用 index.html 的 AI 出題（data-aiex、vocab.aiex.<字>）：主字庫有考題原句的字原本沒有按鈕，這裡補上。
   所有 AI 學測題改成先作答：點選項之前，題幹挖空、不顯示中文與答案。作答不記入熟悉度。 */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
function body(){ return document.querySelector('#sheetInner .sbody'); }
/* 先把 AI 載好：同一時間第二個呼叫會拿到 null，例句區會自己消失 */
try{ getSample(); }catch(_){}
function cached(l){
  try{ var o=JSON.parse(lsGet('vocab.aiex.'+l)||'null'); if(!o||!o.s) return '';
    var opts=(o.o||[]).map(function(x,i){ var L='ABCD'[i]; return '<span class="'+(L===o.a?'ok':'')+'">('+L+') '+E(x)+'</span>'; }).join('');
    return '<div class="ctx aiexc"><div class="src"><span class="ptag">詞彙題</span><span class="ex">AI 例句</span><span>學測風格</span></div><div class="txt">'+E(o.s).replace(/\[\[(.+?)\]\]/,'<mark>$1</mark>')+'</div>'
      +(o.z?'<div class="muted" style="font-size:14px">'+E(o.z)+'</div>':'')+(opts?'<div class="opts">'+opts+'</div>':'')
      +'<div style="display:flex;gap:8px;align-items:center"><span class="muted" style="font-size:11px">AI 產生，可能有誤</span><span class="sp"></span><button class="btn sm ghost" data-aiex="'+E(l)+'" data-re="1">換一題</button></div></div>';
  }catch(_){ return ''; }
}
/* 主字庫的字：考題・例句裡沒有 AI 題的，補一個按鈕（按了才用 AI） */
function addQuiz(l){
  var sb=body(); if(!sb||!D.byL.has(l)||sb.querySelector('.aiexWrap')) return;
  var w=D.byL.get(l); if(!(w.cx&&w.cx.length)&&!w.tb&&!w.wx) return; /* 這種字 index.html 自己會出 */
  var box=document.createElement('div'); box.className='aiexWrap wxq';
  box.innerHTML='<div class="aiexSlot">'+(cached(l)||'<button type="button" class="btn sm wxqb" data-aiex="'+E(l)+'">✦ 出一題學測題</button>')+'</div>';
  getSample().then(function(fn){ if(!fn&&!cached(l)) box.remove(); });
  var at=sb.querySelector('#gsBox');
  if(at) at.after(box); else sb.appendChild(box);
}
var _rw=renderWord;
renderWord=function(l,o){ var r=_rw.apply(this,arguments); try{ addQuiz(l); }catch(e){ console.error('wxt',e); } return r; };
/* 7000 外的字頁：意思 → 用法 → 寫一句 → 字族／比較 → 例句・學測題 */
function arrange(l){
  var sb=body(); if(!sb||D.byL.has(l)) return;
  var mean=sb.querySelector('.mean'), st=sb.querySelector('.stline'); if(!mean||!st) return;
  var a=mean, mn=mean.nextElementSibling;
  if(mn&&mn.classList.contains('sec')&&mn.textContent.trim()==='聯想'&&mn.nextElementSibling) a=mn.nextElementSibling;
  ['#wuCard','.wfbbx'].forEach(function(s){ var n=sb.querySelector(s); if(n){ a.after(n); a=n; } });
  var fam=[].filter.call(sb.children,function(n){ return n.classList.contains('sec')&&n.textContent.trim()==='字族'; })[0];
  if(fam&&fam.nextElementSibling){ var p=fam.nextElementSibling; a.after(fam); fam.after(p); }
  var gs=sb.querySelector('#gsBox'), q=sb.querySelector('.aiexWrap');
  if(gs) sb.insertBefore(gs,st);
  if(q){ var h=q.querySelector(':scope > .sec'); if(h) h.textContent='學測題'; sb.insertBefore(q,st); }
}
window.__wxtArrange=arrange; /* 用法卡重畫(tidy)後要再排一次 */
var _rx=renderExt;
renderExt=function(l){ var r=_rx.apply(this,arguments); try{ arrange(l); }catch(e){ console.error('wxt',e); } return r; };
/* 作答 */
document.addEventListener('click',function(ev){
  var s=ev.target&&ev.target.closest&&ev.target.closest('.aiexc .opts span'); if(!s) return;
  var c=s.closest('.aiexc'); ev.stopPropagation(); ev.preventDefault(); if(c.classList.contains('done')) return;
  c.classList.add('done'); if(!s.classList.contains('ok')) s.classList.add('bad');
},true);
var st=document.createElement('style'); st.textContent=[
'.aiexc .opts{gap:8px}.aiexc .opts span{cursor:pointer;border:1px solid var(--line);border-radius:10px;padding:7px 12px;font-size:15px;color:var(--ink)}',
'.aiexc:not(.done) .opts .ok{color:var(--ink);font-weight:400}',
'.aiexc:not(.done) .txt mark{color:transparent;background:none;border-bottom:2px solid var(--muted);padding:0 14px;-webkit-user-select:none;user-select:none;pointer-events:none}',
'.aiexc:not(.done) .txt mark *{color:transparent}',
'.aiexc:not(.done)>.muted{display:none}',
'.aiexc.done .opts .ok{border-color:var(--pri)}.aiexc.done .opts .bad{border-color:var(--no);color:var(--no)}',
'.wxq{margin:8px 0}.wxqb{width:100%}'
].join(''); document.head.appendChild(st);
}catch(e){ console.error('wxt',e); }
})();
