/* ===== wh.js（12-21）：帳號列、排行榜預載、練習不跳動、整句翻譯鍵 =====
   ① 頂列：拿掉「老師」；頭像用完整第一個字（emoji 名字不再被切成亂碼方框）；點帳號開「帳號」小面板：
      回首頁／切換帳號／改名（每天一次）。切換帳號畫面多「‹ 回到 xxx」，回去不重載；點同一個帳號也一樣。
      刪除帳號只在切換畫面的「管理」裡，而且要在面板裡打出名字才刪（不用 confirm/alert）。
   ② 對戰排行榜：登入後背景先載入，點進去直接有；有快取 60 秒內不重抓；↻ 一定重抓。
   ③ 練習不跳動：#main 內容換題／顯示答案時，如果前後都是同一種練習畫面，就只更新有變的地方（不整塊重畫）。
   ④ 整句翻譯：練習的句子下面有「🌐 翻譯整句」，按了才請 AI 翻（存起來，下次不用再翻）。作答前按算「查過」。 */
(function(){
'use strict';
if(window.__wh) return; window.__wh={};
(function(){ var x=document.createElement('script'); x.src='wac.js'; x.async=false; document.head.appendChild(x); })(); /* 12-22 帳號統整 */
function $(s,r){ return (r||document).querySelector(s); }
function E(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function say(t){ try{ toast(t); }catch(_){} }

/* ---------- 樣式 ---------- */
var css=[
'#teachBtn{display:none!important}',
'.whov{position:fixed;inset:0;z-index:95;background:rgba(8,20,18,.45);display:flex;align-items:flex-end;justify-content:center}',
'.whsh{background:var(--bg);width:min(520px,100%);border-radius:22px 22px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;max-height:88vh;overflow-y:auto}',
'@media (min-width:700px){.whov{align-items:center}.whsh{border-radius:22px}}',
'.whid{display:flex;align-items:center;gap:12px;padding-bottom:6px}',
'.whid .avatar{width:48px;height:48px;font-size:20px}',
'.whid b{font-size:19px;display:block}.whid small{color:var(--muted);font-size:13px}',
'.whrow{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:13px 14px;font-size:16px;font-weight:600;color:var(--ink)}',
'.whrow small{display:block;font-weight:400;color:var(--muted);font-size:12px;margin-top:2px}',
'.whrow[disabled]{opacity:.55}',
'.whrow .whi{font-size:20px;width:26px;text-align:center}',
'.whinp{width:100%;border:1.5px solid var(--line);border-radius:12px;padding:11px 12px;font-size:16px;background:var(--card);color:var(--ink)}',
'.whbtns{display:flex;gap:10px;justify-content:flex-end}',
'.whbtn{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:10px 18px;font-weight:600;font-size:15px;color:var(--ink)}',
'.whbtn.pri{background:var(--pri);border-color:var(--pri);color:var(--on-pri,#fff)}',
'.whbtn.no{background:var(--no);border-color:var(--no);color:#fff}',
'.whbtn[disabled]{opacity:.4}',
'.whmsg{font-size:14px;line-height:1.6;color:var(--ink)}',
'.whpb{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:9px 16px;font-size:15px;font-weight:600;color:var(--ink);margin-bottom:14px}',
'.whtrw{margin:6px 0 2px;text-align:left}',
'.whtrb{border:1px dashed var(--line);background:none;border-radius:999px;padding:4px 12px;font-size:13px;color:var(--muted)}',
'.whtro{margin-top:6px;padding:8px 12px;background:var(--sunk);border-radius:12px;font-size:15px;line-height:1.6;color:var(--ink)}',
'.dq .dqo,.qbox .qopt{transition:background-color .18s,border-color .18s,color .18s}'
].join('\n');
var st=document.createElement('style'); st.id='whstyle'; st.textContent=css; document.head.appendChild(st);

/* ---------- ① 頭像與帳號面板 ---------- */
function firstChar(name){
  var s=String(name||'?').trim()||'?';
  try{ if(window.Intl&&Intl.Segmenter){ var it=new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s)[Symbol.iterator]().next(); if(it&&it.value) return it.value.segment.toUpperCase(); } }catch(_){}
  return (Array.from(s)[0]||'?').toUpperCase();
}
try{
  avatarHTML=function(p){ var COL=(typeof COLORS!=='undefined'&&COLORS[0])||'#127a6c'; return '<div class="avatar" style="background:'+E(p.color||COL)+'">'+E(firstChar(p.name))+'</div>'; };
  /* 登入時的頭像可能在這支檔案載入前就畫好了（表情符號名字會變方框），補畫一次 */
  try{ var uc=document.getElementById('userChip'); if(uc&&currentProfile) uc.innerHTML=avatarHTML(currentProfile)+'<span>'+esc(currentProfile.name)+'</span>'; }catch(_){}
}catch(e){ console.error(e); }

function today(){ try{ return new Date().toLocaleDateString('sv'); }catch(_){ var d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); } }
function overlay(html){
  var o=document.createElement('div'); o.className='whov'; o.innerHTML='<div class="whsh">'+html+'</div>';
  o.addEventListener('click',function(e){ if(e.target===o) o.remove(); });
  document.body.appendChild(o); return o;
}
function profStat(p){ return p&&p.stat?'熟悉 '+(p.stat.k||0):''; }

function accountSheet(){
  var p=currentProfile; if(!p) return;
  var can=p.rn!==today();
  var o=overlay('<div class="whid">'+avatarHTML(p)+'<div><b>'+E(p.name)+'</b><small>'+E(profStat(p))+'</small></div></div>'
    +'<button class="whrow" data-wh="home"><span class="whi">🏠</span><span>回首頁</span></button>'
    +'<button class="whrow" data-wh="switch"><span class="whi">👥</span><span>切換帳號<small>回來不用重載</small></span></button>'
    +'<button class="whrow" data-wh="rename"><span class="whi">✏️</span><span>改名字<small>'+(can?'每天可以改一次':'今天已經改過了，明天再改')+'</small></span></button>');
  o.addEventListener('click',function(e){
    var b=e.target.closest('[data-wh]'); if(!b) return; var a=b.dataset.wh;
    if(a==='home'){ o.remove(); if(location.hash==='#warm') { try{ route(); }catch(_){} } else location.hash='warm'; window.scrollTo(0,0); }
    else if(a==='switch'){ o.remove(); try{ updateProfileStat(); }catch(_){} showPicker(); }
    else if(a==='rename'){ if(!can){ say('今天已經改過名字了，明天才能再改'); return; } o.remove(); renameSheet(); }
  });
}
function renameSheet(){
  var p=currentProfile; if(!p) return;
  var o=overlay('<div class="whmsg"><b>改名字</b><br>每天只能改一次，改完今天就不能再改。</div><input class="whinp" id="whnm" maxlength="16" value="'+E(p.name)+'" aria-label="新名字"><div class="whbtns"><button class="whbtn" data-wh="x">取消</button><button class="whbtn pri" data-wh="ok">改名</button></div>');
  var inp=$('#whnm',o); setTimeout(function(){ try{ inp.focus(); inp.select(); }catch(_){} },80);
  function go(){
    var nn=(inp.value||'').trim().replace(/\s+/g,' ');
    if(!nn){ say('請輸入名字'); return; }
    if(nn===p.name){ o.remove(); return; }
    if(Store.profiles.some(function(x){ return x.id!==p.id&&String(x.name).trim().toLowerCase()===nn.toLowerCase(); })){ say('你的另一個帳號就叫這個名字，可以用「合併帳號」併成一個'); return; }
    if(p.rn===today()){ say('今天已經改過名字了'); o.remove(); return; }
    if(window.__wac&&__wac.rename) __wac.rename(p,nn); /* 12-22：各處名字一起換 */
    else { p.name=nn; p.rn=today(); p.nt=Date.now(); try{ Store.saveProfiles(); }catch(_){} var chip=$('#userChip'); if(chip) chip.innerHTML=avatarHTML(p)+'<span>'+E(p.name)+'</span>'; }
    o.remove(); say('已改名為「'+nn+'」');
  }
  inp.onkeydown=function(e){ if(e.key==='Enter') go(); };
  o.addEventListener('click',function(e){ var b=e.target.closest('[data-wh]'); if(!b) return; if(b.dataset.wh==='x') o.remove(); else if(b.dataset.wh==='ok') go(); });
}
/* 刪除：要打出名字（面板內確認） */
function deleteSheet(p){
  var o=overlay('<div class="whmsg"><b>刪除「'+E(p.name)+'」？</b><br>這個帳號的所有紀錄（'+E(profStat(p)||'學習紀錄')+'）會永久刪除，<b>無法復原</b>。<br>真的要刪，請輸入這個帳號的名字：</div><input class="whinp" id="whdn" autocomplete="off" autocapitalize="off" placeholder="'+E(p.name)+'" aria-label="輸入名字確認"><div class="whbtns"><button class="whbtn" data-wh="x">不刪了</button><button class="whbtn no" data-wh="ok" disabled>永久刪除</button></div>');
  var inp=$('#whdn',o), ok=$('[data-wh=ok]',o);
  inp.oninput=function(){ ok.disabled=(inp.value||'').trim()!==String(p.name).trim(); };
  o.addEventListener('click',function(e){ var b=e.target.closest('[data-wh]'); if(!b) return;
    if(b.dataset.wh==='x') o.remove();
    else if(b.dataset.wh==='ok'&&!ok.disabled){ o.remove(); deleteProfile(p.id); } });
}
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  var chip=t.closest('#userChip');
  if(chip){ e.stopPropagation(); e.preventDefault(); accountSheet(); return; }
  var del=t.closest('#picker [data-del]');
  if(del){ e.stopPropagation(); e.preventDefault(); var p=Store.profiles.find(function(x){ return x.id===del.dataset.del; }); if(p) deleteSheet(p); }
},true);

/* 切換帳號畫面：回到目前帳號不重載 */
try{
  var _sp=showPicker;
  showPicker=function(){
    _sp.apply(this,arguments);
    try{
      var cp=currentProfile, el=$('#picker');
      if(cp&&el&&Store.profiles.some(function(x){ return x.id===cp.id; })&&!el.querySelector('.whpb')){
        var b=document.createElement('button'); b.className='whpb'; b.id='whback'; b.textContent='‹ 回到 '+cp.name;
        el.insertBefore(b,el.firstChild);
      }
    }catch(e){ console.error(e); }
  };
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('#whback'); if(!b) return; e.stopPropagation(); e.preventDefault(); backToApp();
  },true);
  var _ep=enterProfile;
  enterProfile=function(pid){
    try{ if(currentProfile&&currentProfile.id===pid&&Store.profiles.some(function(x){ return x.id===pid; })&&!$('#picker').classList.contains('hidden')&&$('#userChip')&&$('#userChip').firstChild){ backToApp(); return Promise.resolve(); } }catch(_){}
    return _ep.apply(this,arguments);
  };
}catch(e){ console.error(e); }
function backToApp(){ try{ pickerEdit=false; }catch(_){} $('#picker').classList.add('hidden'); $('#app').classList.remove('hidden'); }

/* ---------- ② 排行榜預載 ---------- */
var pre={pid:null,t:0,run:null};
function bootBoard(){
  var B=window.__bt&&__bt.board; if(!B||B.__wh) return !!(B&&B.__wh);
  B.__wh=1; var orig=B.load; B.force=false; var inflight=null;
  function run(){ B.force=false; if(inflight) return inflight; inflight=Promise.resolve(orig.call(B)).then(function(){ pre.t=Date.now(); inflight=null; },function(){ inflight=null; }); return inflight; }
  B.load=function(){
    if(B.force||!B.rows) return run();
    if(Date.now()-pre.t>60000) run();
    return Promise.resolve();
  };
  document.addEventListener('click',function(e){ var b=e.target&&e.target.closest&&e.target.closest('[data-wy="bload"]'); if(b&&!b.hasAttribute('data-whgo')){ B.force=true; } },true);
  return true;
}
setInterval(function(){
  try{
    if(typeof currentProfile==='undefined'||!currentProfile) return;
    if(!bootBoard()) return;
    if(pre.pid===currentProfile.id) return;
    pre.pid=currentProfile.id;
    var B=__bt.board; if(typeof Store!=='undefined'&&Store.mode==='cloud'){ B.force=true; B.load(); }
  }catch(_){}
},1500);

/* ---------- ③ 練習不跳動（更新有變的地方，不整塊重畫） ---------- */
var desc=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
function sameAttrs(o,n){
  var i,a;
  for(i=o.attributes.length-1;i>=0;i--){ a=o.attributes[i]; if(!n.hasAttribute(a.name)) o.removeAttribute(a.name); }
  for(i=0;i<n.attributes.length;i++){ a=n.attributes[i]; if(o.getAttribute(a.name)!==a.value) o.setAttribute(a.name,a.value); }
}
function kept(x){ return x.nodeType===1&&x.hasAttribute('data-wh-keep'); }
function morphEl(o,n){
  sameAttrs(o,n);
  if(o.tagName==='INPUT'){ o.value=n.getAttribute('value')||''; return; }
  if(o.tagName==='TEXTAREA'){ o.value=n.value; return; }
  morphKids(o,n);
}
function morphKids(o,n){
  var oc=Array.prototype.filter.call(o.childNodes,function(x){ return !kept(x); });
  var nc=Array.prototype.slice.call(n.childNodes), i;
  for(i=0;i<nc.length;i++){
    var a=oc[i], b=nc[i];
    if(!a){ o.appendChild(b); continue; }
    if(a.nodeType===b.nodeType&&(a.nodeType!==1||a.tagName===b.tagName)){
      if(a.nodeType===1) morphEl(a,b);
      else if(a.nodeType===3){ if(a.nodeValue!==b.nodeValue) o.replaceChild(b,a); }
      else o.replaceChild(b,a);
    } else o.replaceChild(b,a);
  }
  for(var j=oc.length-1;j>=nc.length;j--) o.removeChild(oc[j]);
}
var SIG='.qbox,.dqcard,.rvc,.rvcard';
function tryMorph(host,html){
  if(!host.firstElementChild||host.children.length!==1) return false;
  var t=document.createElement('template'); t.innerHTML=html;
  var c=t.content; if(c.children.length!==1) return false;
  for(var k=0;k<c.childNodes.length;k++){ var x=c.childNodes[k]; if(x.nodeType===3&&x.nodeValue.trim()) return false; }
  var n=c.firstElementChild, o=host.firstElementChild;
  if(o.tagName!==n.tagName||o.className!==n.className) return false;
  if(!o.querySelector(SIG)||!n.querySelector(SIG)) return false;
  morphEl(o,n); return true;
}
function hookMain(){
  var m=document.getElementById('main'); if(!m) return setTimeout(hookMain,300);
  if(m.__whm) return; m.__whm=1;
  Object.defineProperty(m,'innerHTML',{configurable:true,
    get:function(){ return desc.get.call(this); },
    set:function(v){ try{ if(tryMorph(this,String(v))) return; }catch(e){ console.error('wh morph',e); } desc.set.call(this,v); }});
}
hookMain();

/* ---------- ④ 整句翻譯 ---------- */
var TR={}, OPEN={}, busy={};
function lsg(k){ try{ return localStorage.getItem(k); }catch(_){ return null; } }
function lss(k,v){ try{ localStorage.setItem(k,v); }catch(_){} }
function hash(s){ var h=5381; for(var i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return (h>>>0).toString(36); }
function norm(s){ return String(s||'').replace(/\s+/g,' ').trim(); }
function fullFor(el){
  var tx=norm(el.textContent);
  try{
    if(el.matches('.dqsent')&&window.__drill&&__drill.state){ var DR=__drill.state(), it=DR&&DR.items&&DR.items[DR.i]; if(it&&it.type==='cloze'&&it.c&&it.c.full) return norm(it.c.full); }
    if(el.matches('.qsent')&&typeof session!=='undefined'&&session&&session.type==='cloze'){ var s=session.items[session.i], q=D.q[s.qi]; if(q) return norm(D.sents[q.s].replace(/[⟦⟧]/g,'')); }
  }catch(_){}
  return tx;
}
function getTr(key){ if(TR[key]) return TR[key]; var v=lsg('vocab.tr.'+hash(key)); if(v){ TR[key]=v; return v; } return null; }
function paint(wrap){
  var key=wrap.__k, o=wrap.querySelector('.whtro'), b=wrap.querySelector('.whtrb');
  if(OPEN[key]){ var t=getTr(key); o.hidden=false; o.textContent=t||(busy[key]==='err'?'現在翻不出來，再按一次試試':'翻譯中…'); b.textContent='🌐 收起翻譯'; }
  else { o.hidden=true; b.textContent='🌐 翻譯整句'; }
}
function paintAll(){ document.querySelectorAll('#main .whtrw').forEach(paint); }
function peek(){ // 作答前看翻譯＝查過（交給 wx.js 的偷看判定）
  try{
    var m=document.getElementById('main'); if(!m) return;
    var d=document.createElement('i'); d.className='lk'; d.style.display='none'; m.appendChild(d);
    var stop=function(e){ if(e.__wh) e.stopPropagation(); };
    document.addEventListener('click',stop,true);
    var ev=new MouseEvent('click',{bubbles:true,cancelable:true}); ev.__wh=1; d.dispatchEvent(ev);
    document.removeEventListener('click',stop,true); d.remove();
  }catch(_){}
}
function fetchTr(key){
  if(getTr(key)||busy[key]===1) return; busy[key]=1;
  var prompt='把下面這句英文翻成自然流暢的繁體中文（台灣用語），只回翻譯本身，不要解釋：\n'+key.slice(0,600);
  var p=(typeof getSample==='function'?getSample():Promise.resolve(null));
  Promise.resolve(p).then(function(fn){ if(!fn) throw new Error('noai'); return fn(prompt,{modelTier:'quick'}); })
    .then(function(r){ var t=norm(r&&r.text).replace(/^["「]|["」]$/g,''); if(!t) throw new Error('empty'); TR[key]=t; lss('vocab.tr.'+hash(key),t); busy[key]=0; paintAll(); })
    .catch(function(){ busy[key]='err'; paintAll(); });
}
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('.whtrb'); if(!b) return;
  e.stopPropagation(); e.preventDefault();
  var wrap=b.closest('.whtrw'), key=wrap.__k;
  if(OPEN[key]){ OPEN[key]=false; paint(wrap); return; }
  peek(); OPEN[key]=true; if(busy[key]==='err') busy[key]=0; paint(wrap); fetchTr(key);
},true);
var SENT='.dqsent,.qsent,.ctx .txt';
function inject(){
  var m=document.getElementById('main'); if(!m) return;
  var live=[];
  if(m.querySelector('.dqcard,.qbox')){
    m.querySelectorAll(SENT).forEach(function(el){
      if(el.closest('.whtrw')||el.closest('.dqopts,.qopts')) return;
      var key=fullFor(el); if(!key||key.length<12||!/[A-Za-z]{2}/.test(key)) return;
      var w=el.nextElementSibling; if(!(w&&w.classList.contains('whtrw'))){
        w=document.createElement('div'); w.className='whtrw'; w.setAttribute('data-wh-keep','1');
        w.innerHTML='<button class="whtrb" type="button"></button><div class="whtro" hidden></div>'; el.insertAdjacentElement('afterend',w);
      }
      if(w.__k!==key){ w.__k=key; paint(w); }
      live.push(w);
    });
  }
  m.querySelectorAll('.whtrw').forEach(function(w){ if(live.indexOf(w)<0) w.remove(); });
}
var tm=null;
function sched(){ if(tm) return; tm=setTimeout(function(){ tm=null; try{ inject(); }catch(e){ console.error(e); } },80); }
(function boot(){ var m=document.getElementById('main'); if(!m) return setTimeout(boot,400); new MutationObserver(sched).observe(m,{childList:true,subtree:true}); sched(); })();
})();
