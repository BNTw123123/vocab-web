/* wb.js：作答回顧（12-21）
   每一題作答完的畫面都存下來（練習中心 DR、舊練習 session、複習 RV.sess 三種都有）。
   作答中題目上方出現「‹」→ 打開回顧層：可以一路往回看（‹ 上一題），也可以點上方圓點直接跳；
   只能看已經答過的題目，不能往後跳到還沒答的題。看的時候紀錄完全不動，選項、單字仍可點開詳細。
   結果頁也有「🔍 逐題回顧」。class 前綴一律 wb。 */
(function(){
'use strict';
function E(x){ return esc(String(x==null?'':x)); }
function $m(){ return document.getElementById('main'); }
function curH(){ return ((location.hash||'').slice(1)||'dict').split(/[\/?:&]/)[0]; }

var H=null;   // {key, sys, snaps:{i:{h,pick,res,w}}, n}
var VIEW=null; // 回顧層中目前看的題號

/* ---------- 找出目前畫面上是哪一種測驗、第幾題 ---------- */
function cur(){
  var m=$m(); if(!m) return null;
  try{
    if(window.__drill&&m.querySelector('.dq')){ var DR=__drill.state(); if(DR&&DR.items) return {sys:'d',key:DR,i:DR.i,n:DR.items.length,box:m.querySelector('.dq'),it:DR.items[DR.i],res:!!m.querySelector('.dqcard.res')}; }
    if(typeof session!=='undefined'&&session&&session.items&&m.querySelector('.qbox')){ var s=session; return {sys:'s',key:s,i:s.i,n:s.items.length,box:m.querySelector('.qbox'),it:s.items[s.i],res:!!m.querySelector('.qbox.result')}; }
    if(window.__rvState&&curH()==='review'){ var R=__rvState(), ss=R&&R.sess; if(ss&&ss.items){ var v=m.querySelector('.view'); return {sys:'r',key:ss,i:ss.i,n:ss.items.length,box:v,it:ss.items[ss.i],res:ss.i>=ss.items.length}; } }
  }catch(e){}
  return null;
}
function hist(c){
  if(!c) return null;
  if(!H||H.key!==c.key){ H={key:c.key,sys:c.sys,snaps:{},n:c.n}; }
  H.n=c.n; return H;
}
function wordOf(c){ var it=c.it; if(!it) return ''; if(typeof it==='string') return it; if(it.l) return it.l; if(it.w) return it.w; if(it.q&&it.q.o) return ''; return ''; }

/* 選項 → 對應的字（答完後可以點開） */
function optL(c,btn){
  try{
    var it=c.it;
    if(c.sys==='d'&&btn.classList.contains('dqo')){ var k=+btn.dataset.k; if(it.type==='mc') return {l:it.opts[k]}; if(it.type==='cloze') return byText(it.c.opts[k]); }
    if(c.sys==='s'&&btn.classList.contains('qopt')){ var k2=+btn.dataset.k, s=session; if(s.type==='mc') return {l:it.opts[k2]}; if(s.type==='cloze'&&it.opts&&it.opts[k2]) return byText(it.opts[k2].o||it.opts[k2]); }
    if(c.sys==='r'&&btn.dataset.rv==='pick'){ var R=__rvState().sess; return R&&R.opts?{l:R.opts.list[+btn.dataset.v]}:null; }
  }catch(e){}
  return null;
}
function byText(t){
  t=String(t||''); var k=t.toLowerCase().replace(/\s+/g,' ').trim();
  try{ for(var i=0;i<D.ph.length;i++){ var p=D.ph[i]; if(p.p.toLowerCase()===k||p.k===k) return {p:i}; } }catch(e){}
  var w=(typeof lemmaOf==='function')?lemmaOf(t):null; return w?{l:w.l}:null;
}

var NAVSEL='[data-dq="next"],[data-dq="exit"],[data-dq="learned"],[data-dq="check"],[data-dq="skip"],[data-dq="flip"],[data-dq="onext"],[data-dq="gdone"],[data-dq="rdone"],[data-rv="next"],[data-rv="quit"],[data-rv="reveal"],.dqnext,#next,#quit,#flip,.reveal';
var GRADE=/^(g0|g1|g2|jy|jn|c0|c1)$/;
function isGrade(b){ if(!b) return false; if(b.dataset&&GRADE.test(b.dataset.dq||'')) return true; if(b.dataset&&b.dataset.rv==='g') return true; if(b.hasAttribute&&b.hasAttribute('data-g')) return true; if(b.closest('.grade,.rvg')) return true; return false; }

function snapshot(c,clicked){
  if(!c||!c.box||c.res||c.i>=c.n) return; // 超出題數的不存（12-22）
  var h=hist(c); if(!h) return;
  var box=c.box.cloneNode(true);
  // 選項標上對應的字
  var real=c.box.querySelectorAll('.dqo,.qopt,[data-rv="pick"]'), cp=box.querySelectorAll('.dqo,.qopt,[data-rv="pick"]');
  for(var i=0;i<real.length&&i<cp.length;i++){ var t=optL(c,real[i]); if(t){ if(t.p!=null) cp[i].setAttribute('data-wbp',t.p); else cp[i].setAttribute('data-wbl',t.l); } }
  var pick=(h.snaps[c.i]&&h.snaps[c.i].pick)||'', typed=(h.snaps[c.i]&&h.snaps[c.i].typed)||'';
  if(clicked&&isGrade(clicked)){
    var all=c.box.querySelectorAll('button'), cps=box.querySelectorAll('button');
    for(var j=0;j<all.length&&j<cps.length;j++){ if(all[j]===clicked){ cps[j].classList.add('wbpick'); } }
    pick=(clicked.childNodes[0]&&clicked.childNodes[0].textContent||clicked.textContent||'').trim();
  }
  var inp=c.box.querySelector('input'); if(inp&&inp.value) typed=inp.value;
  // 把會打架的東西拿掉：id、頂端列、作答用按鈕
  [].forEach.call(box.querySelectorAll('[id]'),function(x){ x.setAttribute('data-wbid',x.id); x.removeAttribute('id'); });
  [].forEach.call(box.querySelectorAll('.dqh,.bbar,.pbar,.qhead,.wbback,.wbrev,input,'+NAVSEL),function(x){ x.remove(); });
  [].forEach.call(box.querySelectorAll('.form-row,.dqfoot'),function(x){ if(!x.querySelector('button')) x.remove(); });
  var html=box.innerHTML, prev=h.snaps[c.i];
  h.snaps[c.i]={h:html,pick:pick,typed:typed,w:wordOf(c),res:judge(html,pick),t:Date.now()};
  if(prev&&prev.pick&&!pick) h.snaps[c.i].pick=prev.pick;
}
function judge(html,pick){
  if(pick){ if(/不認識|忘了|不熟|不會|沒印象|✗|不知道/.test(pick)) return 'no'; if(/模糊|有點難|大概|≈/.test(pick)) return 'mid'; return 'ok'; }
  if(/class="[^"]*\b(no)\b[^"]*"/.test(html)&&/class="[^"]*\b(ok)\b/.test(html)) return /dqans ok/.test(html)?'ok':'no';
  if(/class="[^"]*\bok\b/.test(html)) return 'ok';
  return '';
}
function answered(c){ var b=c.box; if(!b) return false; return !!b.querySelector('.dqopts .ok,.qopts .ok,.rvopts .ok,.dqans:not(.pend),.qopt.ok,.dqo.ok,.rvb,.qzh,.dqfoot.three,.dqzh2:not(.pend)'); }

/* ---------- 監看：每次重畫後，同一題若已作答就更新快照；順便補上「‹」按鈕 ---------- */
var tm=null, lastKey=null, lastI=-1;
function tick(){
  tm=null; if(VIEW!=null) return;
  var c=cur(); if(!c){ return; }
  var h=hist(c);
  if(!c.res&&c.key===lastKey&&c.i===lastI&&answered(c)) snapshot(c);
  if(!c.res&&(c.key!==lastKey||c.i!==lastI)&&answered(c)) snapshot(c);
  lastKey=c.key; lastI=c.i;
  addBack(c,h);
}
function sched(){ if(!tm) tm=setTimeout(tick,60); }
function boot(){ var m=$m(); if(!m){ return setTimeout(boot,500); } new MutationObserver(sched).observe(m,{childList:true,subtree:true}); sched(); }

/* 回顧層裡的點擊（12-21e）：先在 window 捕捉階段處理並擋下，練習頁（document 捕捉）完全看不到。
   以前回顧層的選項按鈕還帶著 data-dq="pick"，點它會被練習頁當成「現在這一題」的作答。 */
window.addEventListener('click',function(e){
  if(VIEW==null||!OV||!OV.contains(e.target)) return;
  e.stopImmediatePropagation(); e.stopPropagation();
  try{ click(e); }catch(err){ console.error(err); }
},true);
window.addEventListener('click',function(e){ // window 的捕捉階段比 document 上的處理更早，才拍得到按下前的畫面
  if(VIEW!=null) return;
  var t=e.target; if(!t.closest) return; var m=$m(); if(!m||!m.contains(t)) return;
  if(t.closest('.wbback,.wbrev')) return;
  var c=cur(); if(!c||c.res) return;
  var b=t.closest('button'); if(!b) return;
  try{ snapshot(c,b); }catch(err){}
},true);

function doneIdx(c,h){ var L=[]; Object.keys(h.snaps).forEach(function(k){ k=+k; if(c.res||k<c.i) L.push(k); }); return L.sort(function(a,b){ return a-b; }); }
function addBack(c,h){
  var L=doneIdx(c,h);
  if(c.res){
    var m=$m(); if(!L.length||m.querySelector('.wbrev')) return;
    var host=m.querySelector('.dqcard.res, .qbox.result')||m.querySelector('.view');
    if(!host) return;
    var bt=document.createElement('button'); bt.className='wbrev'; bt.innerHTML='🔍 逐題回顧<small>'+L.length+' 題，看每題的作答</small>';
    bt.onclick=function(ev){ ev.stopPropagation(); open(L[0]); };
    host.insertBefore(bt,host.firstChild); return;
  }
  if(!L.length) return;
  var box=c.box; if(!box||box.querySelector('.wbback')) return;
  var b=document.createElement('button'); b.className='wbback'; b.setAttribute('aria-label','回上一題'); b.innerHTML='‹<small>上一題</small>';
  b.onclick=function(ev){ ev.stopPropagation(); ev.preventDefault(); open(L[L.length-1]); };
  var hd=box.querySelector('.dqh'), qh=box.querySelector('.qhead'), bb=box.querySelector('.bbar');
  if(hd){ var x=hd.querySelector('.dqx'); hd.insertBefore(b,x?x.nextSibling:hd.firstChild); }
  else if(qh){ qh.insertBefore(b,qh.firstChild); }
  else if(bb){ bb.insertBefore(b,bb.children[1]||null); }
  else box.insertBefore(b,box.firstChild);
}

/* ---------- 回顧層 ---------- */
var OV=null;
function open(i){ var c=cur(); if(!c) return; VIEW=i; paint(); }
function close(){ VIEW=null; if(OV){ OV.remove(); OV=null; } document.documentElement.classList.remove('wbon'); sched(); }
function paint(){
  var c=cur(), h=H; if(!c||!h){ return close(); }
  var L=doneIdx(c,h); if(!L.length) return close();
  if(L.indexOf(VIEW)<0) VIEW=L[L.length-1];
  var pos=L.indexOf(VIEW), s=h.snaps[VIEW];
  if(!OV){ OV=document.createElement('div'); OV.className='wbov'; document.body.appendChild(OV); document.documentElement.classList.add('wbon'); }
  var RES={ok:['✓','答對'],no:['✗','答錯'],mid:['≈','模糊'],'':['•','']};
  var dots=L.map(function(k){ var r=h.snaps[k].res||''; return '<button class="wbd '+r+(k===VIEW?' on':'')+'" data-wbi="'+k+'">'+(k+1)+'</button>'; }).join('');
  var nOk=L.filter(function(k){ return h.snaps[k].res==='ok'; }).length, nNo=L.filter(function(k){ return h.snaps[k].res==='no'; }).length;
  var back=c.res?'回到結果':'回到第 '+(c.i+1)+' 題';
  var r=RES[s.res||''];
  var od=OV.querySelector('.wbdots'), sl=od?od.scrollLeft:null;
  OV.innerHTML='<div class="wbin">'
    +'<div class="wbtop"><button class="wbx" data-wb="close">✕</button><div class="wbtt"><b>回顧 第 '+(VIEW+1)+' 題</b><small>只能看答過的題，紀錄不會改變・答對 '+nOk+'・答錯 '+nNo+'</small></div><button class="wbgo" data-wb="close">'+back+' ›</button></div>'
    +'<div class="wbdots">'+dots+(c.res?'':'<span class="wbd cur">'+(c.i+1)+'</span>')+'</div>'
    +'<div class="wbstate '+(s.res||'')+'">'+(s.pick?'<b>你按了「'+E(s.pick)+'」</b>':(r[1]?'<b>'+r[0]+' '+r[1]+'</b>':''))+(s.typed?'<span>你寫的：<i>'+E(s.typed)+'</i></span>':'')+'</div>'
    +'<div class="wbbody '+(H.sys==='d'?'dq':'view narrow')+'">'+s.h+'</div>'
    +'<div class="wbnav"><button data-wb="prev"'+(pos<=0?' disabled':'')+'>‹ 上一題</button>'+(pos<L.length-1?'<button data-wb="next">下一題 ›</button>':'<button class="pri" data-wb="close">'+back+' ›</button>')+'</div>'
    +'</div>';
  [].forEach.call(OV.querySelectorAll('.wbbody button'),function(b){ if(!(b.hasAttribute('data-wbl')||b.hasAttribute('data-wbp')||b.hasAttribute('data-w')||b.hasAttribute('data-p')||b.matches('.dqsp,.speak,[data-dq="say"],[data-wbid="spk"]'))) b.classList.add('wbdim'); b.removeAttribute('disabled'); });
  [].forEach.call(OV.querySelectorAll('.wbbody [data-dq],.wbbody [data-rv],.wbbody [data-k],.wbbody [data-v],.wbbody [data-g],.wbbody [data-a]'),function(x){ ['data-dq','data-rv','data-k','data-v','data-g','data-a'].forEach(function(a){ x.removeAttribute(a); }); });
  var nd=OV.querySelector('.wbdots'), dd=OV.querySelector('.wbd.on');
  if(nd){ if(sl!=null) nd.scrollLeft=sl; if(dd){ var l0=dd.offsetLeft, r0=l0+dd.offsetWidth; if(sl==null||l0<nd.scrollLeft+8||r0>nd.scrollLeft+nd.clientWidth-8) nd.scrollLeft=Math.max(0,l0-(nd.clientWidth-dd.offsetWidth)/2); } }
  var bd=OV.querySelector('.wbin'); if(bd) bd.scrollTop=0;
}
function say(t){ try{ if(window.__say) __say.now(t); else speak(t); }catch(e){} }
function click(e){
  var t=e.target, b;
  if((b=t.closest('[data-wb]'))){ var k=b.dataset.wb, c=cur(), L=c&&H?doneIdx(c,H):[], p=L.indexOf(VIEW);
    if(k==='close') return close();
    if(k==='prev'&&p>0){ VIEW=L[p-1]; return paint(); }
    if(k==='next'&&p<L.length-1){ VIEW=L[p+1]; return paint(); }
    return; }
  if((b=t.closest('[data-wbi]'))){ VIEW=+b.dataset.wbi; return paint(); }
  if((b=t.closest('[data-wbp]'))){ try{ openPhrase(+b.dataset.wbp); }catch(_){} return; }
  if((b=t.closest('[data-wbl]'))){ try{ openWord(b.dataset.wbl,{noSeen:true}); }catch(_){} return; }
  if((b=t.closest('[data-p]'))){ try{ openPhrase(+b.dataset.p); }catch(_){} return; }
  if((b=t.closest('[data-w]'))){ try{ openWord(b.dataset.w,{noSeen:true}); }catch(_){} return; }
  if((b=t.closest('.dqsp,.speak,[data-dq="say"],[data-wbid="spk"]'))){ var s=H&&H.snaps[VIEW]; var w=b.dataset.t||(s&&s.w&&D.byL.get(s.w)&&D.byL.get(s.w).w)||''; if(w) say(w); return; }
}
document.addEventListener('keydown',function(e){ if(VIEW==null) return; if(e.key==='Escape') close(); else if(e.key==='ArrowLeft'){ var b=OV&&OV.querySelector('[data-wb="prev"]:not([disabled])'); if(b) b.click(); } else if(e.key==='ArrowRight'){ var n=OV&&OV.querySelector('[data-wb="next"]'); if(n) n.click(); } });
window.addEventListener('hashchange',function(){ if(VIEW!=null) close(); });

/* 回顧層裡左右滑：右滑＝上一題、左滑＝下一題（只在回顧層，不影響作答畫面） */
var tx=null, ty=0;
document.addEventListener('touchstart',function(e){ if(!OV||!OV.contains(e.target)) return; if(e.target.closest&&e.target.closest('.wbdots')){ tx=null; return; } var p=e.touches[0]; tx=p.clientX; ty=p.clientY; },{passive:true,capture:true});
document.addEventListener('touchend',function(e){ if(tx==null||!OV) return; var p=e.changedTouches[0], dx=p.clientX-tx, dy=p.clientY-ty; tx=null; if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5){ var b=OV.querySelector(dx>0?'[data-wb="prev"]:not([disabled])':'[data-wb="next"]'); if(b) b.click(); } },{passive:true,capture:true});

window.__wb={open:open,close:close,state:function(){ return {H:H,VIEW:VIEW}; }};

var st=document.createElement('style'); st.id='wbst';
st.textContent=[
'.wbback{flex:none;display:inline-flex;align-items:center;gap:2px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:3px 10px 3px 8px;font-size:18px;font-weight:700;line-height:1;cursor:pointer;margin-right:6px}',
'.wbback small{font-size:12px;font-weight:600;color:var(--muted)}',
'.qhead .wbback{margin-right:auto}',
'.wbrev{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;border:1px solid var(--line);background:var(--pri-soft);color:var(--pri);border-radius:14px;padding:10px 14px;font-weight:800;font-size:15px;margin:0 0 10px;text-align:left}',
'.wbrev small{font-weight:500;color:var(--muted);font-size:12px}',
'html.wbon,html.wbon body{overflow:hidden}',
'.wbov{position:fixed;inset:0;z-index:45;background:var(--bg);display:flex;flex-direction:column}',
'.wbin{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(8px + env(safe-area-inset-top)) 14px calc(90px + env(safe-area-inset-bottom));max-width:640px;margin:0 auto;width:100%;box-sizing:border-box}',
'.wbtop{display:flex;align-items:center;gap:8px;margin-bottom:8px}',
'.wbx{border:0;background:var(--sunk);border-radius:99px;width:34px;height:34px;font-size:15px;flex:none}',
'.wbtt{flex:1;min-width:0;display:flex;flex-direction:column}.wbtt b{font-size:16px}.wbtt small{font-size:11px;color:var(--muted)}',
'.wbgo{flex:none;border:1px solid var(--pri);color:var(--pri);background:var(--card);border-radius:99px;padding:6px 10px;font-size:12px;font-weight:800}',
'.wbdots{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;padding:4px 2px 8px;scrollbar-width:none;touch-action:pan-x;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}.wbdots::-webkit-scrollbar{display:none}',
'.wbd{flex:none;min-width:30px;height:30px;border-radius:99px;border:2px solid var(--line);background:var(--card);font-size:12px;font-weight:800;color:var(--muted)}',
'.wbd.ok{border-color:#2e9d6a;color:#2e9d6a}.wbd.no{border-color:var(--no);color:var(--no)}.wbd.mid{border-color:var(--gold);color:var(--gold)}',
'.wbd.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}.wbd.cur{border-style:dashed;opacity:.5}',
'.wbstate{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;font-size:13px;margin:0 0 8px;color:var(--muted)}',
'.wbstate b{font-size:14px;padding:2px 10px;border-radius:99px;background:var(--sunk);color:var(--ink)}',
'.wbstate.ok b{background:#e3f5ec;color:#1f7a50}.wbstate.no b{background:var(--no-soft);color:var(--no)}.wbstate.mid b{background:#fbf1d9;color:#8a6510}',
'.wbstate i{font-style:normal;font-weight:700;color:var(--ink)}',
'.wbbody{pointer-events:auto}',
'.wbbody .wbdim{pointer-events:none}',
'.wbbody .dqfoot,.wbbody .form-row{position:static!important}',
'.wbbody .wbpick{outline:3px solid var(--ink);outline-offset:2px}',
'.wbbody .dqfoot.three button:not(.wbpick),.wbbody .rvg button:not(.wbpick),.wbbody .grade button:not(.wbpick){opacity:.35}',
'.wbnav{position:fixed;left:0;right:0;bottom:0;display:flex;gap:10px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-top:1px solid var(--line);max-width:640px;margin:0 auto}',
'.wbnav button{flex:1;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:13px 8px;font-weight:800;font-size:15px;color:var(--ink)}',
'.wbnav button.pri{background:var(--pri);color:var(--on-pri,#fff);border-color:var(--pri)}',
'.wbnav button[disabled]{opacity:.35}'
].join('');
document.head.appendChild(st);
boot();
})();
