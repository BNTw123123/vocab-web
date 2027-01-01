/* ===== wcd.js（12-22）：單字頁版面。只搬位置、不改各區塊內容 =====
   由上到下：字＋字根等標籤＋按鈕（🖍️ 收成一顆）→ 意思 → 字根字首（拆字說明＋同字根的字）→ 用法・搭配 → 字的變化 → 長得像意思也近 → 聯想（只剩沒有拆字說明的字） → 容易搞混 → 近義・反義 → 考題・例句（一次多 4 句）→ 「更多」清單（一列一項，點開才展開）
   字根／容易搞混／近義反義的內容在 wcp.js（這裡動態載入），舊的 .cmpwrap 在單字卡裡不再顯示。
   各檔案照舊把自己的區塊插進 .sbody；這裡在 renderWord 後（以及之後有人再插入／搬動時）依 ITEMS 收到對應位置。
   要加新區塊：在 ITEMS 加一行 [選擇器, 位置]；沒列到的會留在「考題・例句」後面。 */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
var ROWS=[['wr','✍️','作文怎麼用'],['nt','📝','上課筆記'],['src','📄','出現在哪裡'],['rec','📈','我的紀錄']];
var ITEMS=[
 ['.wcdtm','use'],['#wuCard','use'],['.wfbbx','use'],['.uslist','use'],['.plist','use'],
 ['.wcdfam','fam'],
 ['.senses','ex'],['#ctxs','ex'],['.wcdex','ex'],['.aiexWrap','ex'],['#gsBox','ex'],['.wxq','ex'],
 ['.mnbox','mn'],['.mnd','mn'],['#mnSlot','mn'],
 ['.wcdwr','wr'],['.wuold','nt'],['.ngcard','nt'],['.wcdmore','nt'],
 ['.wpin','src'],['.stline','src'],['.bubs','src'],['.wacard','rec'],['#rvPanel','rec']
];
/* 舊標題 → 拿掉，後面那塊沒有自己的 class 時補一個 */
var HEADS={'老師常考意思':'wcdtm','例句':'wcdex','聯想':'','換個角度看':'','用法':'','筆記':'','片語':'','一字多義':'','考題原句':''};
var OPEN={}, cur=null, mo=null;
if(!window.__wcpL){ window.__wcpL=1; var ws=document.createElement('script'); ws.src='wcp.js'; document.head.appendChild(ws); }
function sb0(){ return document.querySelector('#sheetInner .sbody'); }
function top1(n){ if(n) n.dataset.wcd='1'; return n; }
function el(c,h){ var d=document.createElement('div'); d.className=c; if(h) d.innerHTML=h; return d; }
function handmade(l){ return !!(window.WU&&WU[l]); }

function build(sb,l){
  var G={}, mean=sb.querySelector('.mean')||sb.querySelector('.actbar');
  G.use=top1(el('wcdg','<div class="wcdh wcduh">用法・搭配</div>')); G.fam=top1(el('wcdg','<div class="wcdh">字的變化</div>')); G.ex=top1(el('wcdg','<div class="wcdh">考題・例句<small></small></div>'));
  G.near=top1(el('wcdg wcpnear','')); G.root=top1(el('wcdg wcproot','')); G.mn=top1(el('wcdg','<div class="wcdh">聯想</div>')); G.cf=top1(el('wcdg wcpcf','')); G.sa=top1(el('wcdg wcpsa',''));
  var more=top1(el('wcdl','')); G.more=more;
  ROWS.forEach(function(r){
    var d=document.createElement('details'); d.className='wcdr'; d.dataset.k=r[0];
    d.innerHTML='<summary><i>'+r[1]+'</i><b>'+r[2]+'</b><small></small></summary><div class="wcdb"></div>';
    d.querySelector('summary').addEventListener('click',function(){ OPEN[l+':'+r[0]]=d.open?0:1; });
    G[r[0]]=d.lastChild; more.appendChild(d);
  });
  mean.after(G.root,G.use,G.fam,G.near,G.mn,G.cf,G.sa,G.ex,more);
  return G;
}
function target(sel,to,l,sb){
  if(sel==='.uslist'&&sb.querySelector('#wuCard:not(.wuempty)')) return 'nt';
  if(sel==='.senses'&&handmade(l)) return 'src';
  return to;
}
function layout(l){
  var sb=sb0(), w=D.byL.get(l); if(!sb||!w) return;
  var G=sb._wcd||(sb._wcd=build(sb,l));
  ['.hw','.actbar','.mean','.wdt','#hlRow'].forEach(function(s){ top1(sb.querySelector(s)); });
  // 舊標題
  [].slice.call(sb.children).forEach(function(s){
    var t=s.textContent.trim(); if(!s.classList.contains('sec')||!(t in HEADS)) return;
    if(HEADS[t]&&s.nextElementSibling) s.nextElementSibling.classList.add(HEADS[t]);
    s.remove();
  });
  [].forEach.call(sb.children,function(n){ if(n.classList.contains('panel')&&!n.classList.contains('wcdtm')) n.classList.add('wcdfam'); if(n.matches('button.btn.ghost')) n.classList.add('wcdmore'); });
  // 作文那一列從答題小卡拆出來
  var wc=sb.querySelector('.wacard'); if(wc){ [].slice.call(wc.children).forEach(function(r){ if(r.querySelector('[data-wa]')){ r.classList.add('wcdwr'); wc.after(r); } }); if(!wc.children.length) wc.remove(); }
  // 字根、字首、意思、字母這些標籤放在單字下面
  var pl=sb.querySelector('.pills'), hw=sb.querySelector('.hw'); if(pl&&hw){ top1(pl); pl.classList.add('wcdtags'); if(pl.previousElementSibling!==hw) hw.after(pl); }
  // 舊的比較區塊拿掉，換成 wcp.js 的內容
  [].slice.call(sb.querySelectorAll('.cmpwrap')).forEach(function(n){ n.remove(); });
  fill(G,l);
  // 收到對應位置
  ITEMS.forEach(function(it){
    var box=G[target(it[0],it[1],l,sb)];
    [].slice.call(sb.querySelectorAll(it[0])).forEach(function(n){
      if(n.closest('.wcdb,.wcdg')===box||(n.parentNode.closest('.wcpsa,#mnSlot,.mnd,.wuold,.ngcard,#wuCard,.aiexWrap,.wcdex'))) return;
      box.appendChild(n);
    });
  });
  // 沒列到的新區塊：放在考題後面
  [].slice.call(sb.children).forEach(function(n){ if(!n.dataset.wcd&&n!==G.more){ top1(n); G.more.before(n); } });
  // 螢光筆：標過才在意思下面顯示一行
  var hl=sb.querySelector('#hlRow'), mean=sb.querySelector('.mean')||sb.querySelector('.actbar');
  var hb=hl&&hl.querySelector('.hlbtn'), on=!!(hb&&hb.classList.contains('on')), ab=sb.querySelector('.actbar'), b=ab&&ab.querySelector('.wcdhl');
  if(hl){ hl.classList.toggle('wcdno',!on||!hl.querySelector('.hlt')); if(hl.previousElementSibling!==mean) mean.after(hl); }
  if(ab&&!b){ b=document.createElement('button'); b.setAttribute('data-hlopen',l); b.setAttribute('aria-label','螢光筆'); b.textContent='🖍️'; ab.appendChild(b); }
  if(b){ var c='btn wcdhl nohl'; if(on) c+=' '+hb.className.replace(/\bhlbtn\b/,'').trim(); if(b.className!==c) b.className=c; }
  // 用法卡：先看 2 個意思，其他收起
  var wu=sb.querySelector('#wuCard');
  if(wu&&!wu.dataset.wcdf){ wu.dataset.wcdf='1';
    var S=[].slice.call(wu.querySelectorAll(':scope > .wus1'));
    if(S.length>2){ var dt=wu.querySelector(':scope > .wumore'); if(!dt){ dt=document.createElement('details'); dt.className='wumore'; dt.innerHTML='<summary></summary>'; S[S.length-1].after(dt); }
      var sm=dt.querySelector('summary'), ref=sm.nextSibling; S.slice(2).forEach(function(x){ dt.insertBefore(x,ref); });
      sm.textContent='還有 '+dt.querySelectorAll('.wus1').length+' 個意思'; } }
  // 紀錄：外層已經可以收合，裡面直接打開
  var rv=sb.querySelector('#rvPanel'); if(rv) rv.open=true;
  [].forEach.call(sb.querySelectorAll('.wcdr[data-k=nt] .wuold'),function(x){ x.open=true; });
  summaries(sb,G,w,l);
  four(G.ex); senses(G,l);
}
function old4(r){ return [].filter.call(r.querySelectorAll('button.btn.ghost'),function(b){ return /^更多例句/.test(b.textContent); }); }
/* 等收合例句的程式跑完，只處理看得到的那幾句 */
function senses(G,l){
  clearTimeout(G.tm);
  var go=function(){ try{ if(cur===l&&window.__wcp&&__wcp.sense) __wcp.sense(G.ex,l); }catch(e){ console.error('wcp',e); } };
  /* 例句已經收好（或本來就只有幾句）就馬上標，第一格畫面就是最後的樣子，不會畫好才跳一下 */
  var vis=[].filter.call(G.ex.querySelectorAll('.ctx'),function(c){ return c.style.display!=='none'; }).length;
  if(vis&&(vis<=3||G.ex.querySelector('.wcd4'))) go(); else G.tm=setTimeout(go,60);
}
/* 更多例句：一次多 4 句。看到第幾句記在 SheetStack 那一筆（exn），回到這張卡時一樣 */
function four(box){
  old4(box).forEach(function(o){
    var list=o.parentNode, all=[].filter.call(list.children,function(n){ return n.classList.contains('ctx'); }); if(!all.length) return;
    var first=all.filter(function(n){ return n.style.display!=='none'; }).length;
    var b=document.createElement('button'); b.className='btn ghost sm wcd4'; o.replaceWith(b);
    var e=SheetStack[SheetStack.length-1], n=Math.max(first,(e&&e.exn)||0);
    var show=function(){ all.forEach(function(x,i){ x.style.display=i<n?'':'none'; }); var left=all.length-n; if(left<=0){ b.remove(); return; } b.textContent='再看 '+Math.min(4,left)+' 句（還有 '+left+' 句）'; };
    b.onclick=function(ev){ ev.stopPropagation(); n+=4; var t=SheetStack[SheetStack.length-1]; if(t) t.exn=n; show(); var sb=sb0(); if(sb&&sb._wcd&&cur) senses(sb._wcd,cur); };
    show();
  });
}
function set(n,h){ if(n&&n.innerHTML!==h) n.innerHTML=h; }
function summaries(sb,G,w,l){
  var S={}, q=function(s,r){ return (r||sb).querySelector(s); };
  var wr=G.wr.querySelectorAll('button').length; S.wr=wr?wr+' 個說法':'';
  S.src=w.np?'考過 '+w.np+' 卷・'+w.t+' 次':(q('.wpin')?'課本':'還沒考過');
  var rv=q('#rvPanel>summary .st'), y=0, n=0;
  [].forEach.call(G.rec.querySelectorAll('.wabd'),function(x){ var a=x.querySelector('.y'), b=x.querySelector('.n'); y+=a?parseInt(a.textContent.slice(1),10)||0:0; n+=b?parseInt(b.textContent.slice(1),10)||0:0; });
  S.rec=(rv?'<span class="'+E(rv.className)+'">'+E(rv.textContent)+'</span>':'')+(y+n?' 對 '+y+'・錯 '+n:'');
  ROWS.forEach(function(r){
    var k=r[0], b=G[k], d=b.parentNode, full=!!b.children.length; d.hidden=!full; if(!full) return;
    set(d.querySelector('summary small'),S[k]||'');
    var o=OPEN[l+':'+k];
    if(d.open!==!!o) d.open=!!o;
  });
  G.use.hidden=G.use.children.length<2; var wu=q('#wuCard'); G.use.firstChild.hidden=!!wu&&(!wu.classList.contains('wuempty')&&G.use.children[1]===wu); G.fam.hidden=G.fam.children.length<2; G.ex.hidden=G.ex.children.length<2; G.mn.hidden=G.mn.children.length<2;
  var cx=(w.cx||[]).length; set(G.ex.querySelector('.wcdh small'),cx?'考題 '+cx+' 句':'');
}
function fill(G,l){
  if(!window.__wcp) return; var o; try{ o=__wcp.get(l); }catch(e){ console.error('wcp',e); return; }
  var sb=G.root.parentNode;
  /* 有拆字說明：原本的聯想就不重複放；自己存過的 AI 聯想留著 */
  if(o.split) [].slice.call(sb.querySelectorAll('.mnbox,.mnd,#mnSlot')).forEach(function(n){ if(n.closest('.wcpsa')||n.querySelector('.ai')||n.matches('.ai *')) return; n.remove(); });
  var hw=sb.querySelector('.hw'); if(hw&&o.chips){ var sp=hw.querySelector('.wsplit'); if(!sp){ sp=el('split wsplit',''); hw.querySelector('.w').after(sp); } if(sp._h!==o.chips){ sp._h=o.chips; sp.innerHTML=o.chips; } }
  [['near',o.near],['root',(o.split?'<div class="wcdh">字根字首</div>'+o.split:'')+o.root],['cf',o.cf],['sa',o.sa]].forEach(function(x){ var b=G[x[0]]; if(b._h!==x[1]){ b._h=x[1]; b.innerHTML=x[1]; __wcp.ai(b); } b.hidden=!x[1]; b.classList.toggle('wcped',o.ed); });
}
/* AI 聯想失敗時給「再試一次」 */
function mnRetry(sb,l){ var s=sb.querySelector('#mnSlot'); if(!s||s.querySelector('button')||!/想不出來/.test(s.textContent)) return;
  var b=document.createElement('button'); b.className='mnbtn'; b.textContent='✦ 再想一次'; b.onclick=function(){ var w=D.byL.get(l); if(w) aiMnemonic(w,s); }; s.innerHTML=''; s.appendChild(b); }
/* 有沒有東西跑出來（別的檔案重畫比較、用法、例句時會插回原本的位置） */
function dirty(sb,l){
  var G=sb._wcd; if(!G) return true;
  if([].some.call(sb.children,function(n){ return !n.dataset.wcd; })) return true;
  if(sb.querySelector('.cmpwrap')) return true;
  var a=sb.querySelector('.aiexWrap'); if(a&&a.parentNode!==G.ex) return true;
  return false;
}
function run(l){ if(mo) mo.disconnect(); try{ layout(l); }catch(e){ console.error('wcd',e); } var inner=document.getElementById('sheetInner'); if(mo&&inner) mo.observe(inner,{childList:true,subtree:true}); }
mo=new MutationObserver(function(){ var sb=sb0(); if(!sb||!cur||!sb._wcd) return; mnRetry(sb,cur); if(dirty(sb,cur)) run(cur); else if(old4(sb).length){ four(sb._wcd.ex); senses(sb._wcd,cur); } });
var _rw=renderWord;
renderWord=function(l){
  var r=_rw.apply(this,arguments);
  if(D.byL.has(l)){ cur=l; run(l);
    getSample().then(function(fn){ if(fn) return; var sb=sb0(); if(!sb||cur!==l) return; var s=sb.querySelector('#mnSlot'); if(s) s.remove(); run(l); }); }
  return r;
};
var st=document.createElement('style'); st.id='wcdst';
st.textContent=[
'.wcdg{display:flex;flex-direction:column;gap:10px;min-width:0}.wcdg[hidden],.wcdr[hidden],.wcdno{display:none!important}',
'.wcdh{font-size:15px;font-weight:800;color:var(--ink);display:flex;align-items:baseline;gap:8px;margin:4px 0 -2px}.wcdh small{font-size:12.5px;font-weight:500;color:var(--muted)}',
'.wcdh[hidden]{display:none}','.wcdg .wuempty .wubtn{width:100%;background:var(--card);color:var(--pri);border:1px dashed var(--pri)}','.wcdhl{margin-left:auto}.wcdhl.on{background:color-mix(in srgb,var(--hc) 55%,var(--card))!important;border-color:var(--hc)!important}',
'.sbody .pills.wcdtags{display:flex;flex-wrap:wrap;gap:6px;margin:-6px 0 0}.wcdtags .pill{font-size:13px;padding:4px 10px;min-height:32px}.wcdtags .pill .pt{font-size:11px}',
'.wcd4{margin-top:6px;min-height:40px}',
'.sbody .hlrow{margin:-8px 0 0}.sbody .hlrow .hlbtn{display:none}',
'.wcdg .wuc{margin:0;padding:12px 14px}.wcdg .wuok{display:none}.wcdg .wus1{padding:8px 0}.wcdg .wutip{margin-bottom:4px}',
'.wcdg .wuempty{border:0;background:none;box-shadow:none;padding:0}.wuempty .wuh,.wuempty .wuhint{display:none}',
'.wcdg .wcdtm{padding:8px 12px!important}.wcdg .wcdfam{padding:6px 10px!important}',
/* 還沒有 AI 例句時只留一排按鈕 */
'.wcdg #gsBox .sec{display:none}.wcdg #gsBox .gsc:not(:has(.gsen)){border:0;background:none;box-shadow:none;padding:0}.wcdg #gsBox .gsc:not(:has(.gsen))>.muted{display:none}.wcdg #gsBox .gsc:not(:has(.gsen)) .gsbar{margin-top:0}',
'.wcdg .aiexWrap>.sec{display:none}',
/* 最下面多留空間，最後一列不會貼著螢幕底或被泡泡蓋住 */
'#sheetInner .sbody{padding-bottom:calc(140px + env(safe-area-inset-bottom))}',
'.wcdl{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}',
'.wcdr>summary{box-shadow:0 -1px 0 var(--line)}',
'.wcdr>summary{list-style:none;display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 14px;cursor:pointer;-webkit-tap-highlight-color:transparent}.wcdr>summary::-webkit-details-marker{display:none}',
'.wcdr>summary i{font-style:normal;width:22px;text-align:center;flex:none}.wcdr>summary b{font-size:15px;font-weight:700;flex:none}.wcdr>summary small{margin-left:auto;font-size:12.5px;color:var(--muted);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.wcdr>summary:after{content:"";flex:none;width:7px;height:7px;border-right:2px solid var(--faint);border-bottom:2px solid var(--faint);transform:rotate(45deg) translate(-2px,-2px);transition:transform .15s}.wcdr[open]>summary:after{transform:rotate(-135deg) translate(-2px,-2px)}',
'.wcdb{padding:2px 14px 14px;display:flex;flex-direction:column;gap:12px;min-width:0}',
'.wcdb .wuold>summary{display:none}.wcdb .rvp>summary{display:none}.wcdb .rvp,.wcdb .wacard{border:0;margin:0;padding:0;background:none}.wcdb .rvg2{margin-top:0}',
'.wcdb .wpin{margin:0}.wcdb .wuold{margin:0;padding:0;border:0}.wcdwr>span{display:none}.wcdg .mnbox{margin:0}',
'@media (prefers-reduced-motion:reduce){.wcdr>summary:after{transition:none}}'
].join('');
document.head.appendChild(st);

/* ---------- 離開單字卡再回來：停在原本的位置、展開的保持展開 ----------
   位置記在 SheetStack 的那一筆上（同一筆被別的檔案存起來再放回來時跟著走）：wv={y, a:[畫面最上面那塊的開頭文字, 離頂端多遠], d:打開的細項, m:按過的「更多」}。
   捲動和每次點擊前都會記；重畫同一筆時還原。還原只由這裡做：restorePos 會清掉 sy／st，讓 index.html、wt.js 的舊還原不動作（三段一起還原會來回抖動）。 */
var BLK='.wcdg>*,.wcpt tr,.wcdg .ctx,.wcdg .wus1,.wcdg tr,.wcdg .plist>*,.wcdr,.wcdb>*,.mean,.ctxs>*,.pills';
var hold=0, tms=[];
function ent(){ var sh=document.getElementById('sheet'); return SheetStack.length&&sh&&!sh.classList.contains('hidden')?SheetStack[SheetStack.length-1]:null; }
function si(){ return document.getElementById('sheetInner'); }
/* 例句的意思標籤（.ptag.sn）畫好後才會換字，比對時不看它 */
function keyOf(n){ var s=n.textContent; [].forEach.call(n.querySelectorAll('.ptag.sn'),function(t){ s=s.replace(t.textContent,''); }); return n.tagName+(n.id||'')+'|'+s.replace(/\s+/g,'').slice(0,40); }
function dets(){ return [].slice.call(si().querySelectorAll('.sbody details:not(.wcdr)')); }
function dkey(d){ var m=d.querySelector('summary'); return m?m.textContent.replace(/[\d\s]+/g,'').slice(0,30):''; }
function put(e,y){ e.wv.y=y; }
function snapPos(force){
  if(hold&&!force) return; var e=ent(), i=si(); if(!e||!i||e!==i._wcde) return;
  var o=e.wv||(e.wv={m:{}}), T=i.getBoundingClientRect().top+70; put(e,i.scrollTop);
  o.a=null; if(o.y>0) [].some.call(i.querySelectorAll(BLK),function(n){ var r=n.getBoundingClientRect(); if(!r.height||r.bottom<=T) return false; if(r.height>260&&n.querySelector('.ctx,.wus1,tr,.wcdr')) return false; o.a=[keyOf(n),r.top]; return true; });
  o.d=dets().filter(function(d){ return d.open; }).map(dkey);
}
function restorePos(e){
  var i=si(), o=e.wv; tms.forEach(clearTimeout); tms=[]; hold=0; if(!o||!i) return; hold=1; e.sy=e.st=null;
  dets().forEach(function(d){ if((o.d||[]).indexOf(dkey(d))>=0) d.open=true; });
  /* 「更多…」是 index.html 在畫完後才收起來的，所以每次還原都要再檢查 */
  var more=function(){ [].slice.call(i.querySelectorAll('button.btn.ghost')).forEach(function(b){ var m=/^更多(意思|例句|筆記)/.exec(b.textContent); if(m&&o.m[m[0]]) b.click(); }); };
  if(!(o.y>0)){ Promise.resolve().then(function(){ if(ent()===e) more(); hold=0; }); return; }
  var y0=o.y, a=o.a;
  /* 對齊離開時最上面那一塊；同樣開頭文字可能有好幾塊，取離原位最近的。已經在位置上就不動，畫面才不會跳 */
  var nd=null;
  var set=function(t){ t=Math.max(0,Math.min(t,i.scrollHeight-i.clientHeight)); if(Math.abs(t-i.scrollTop)>1) i.scrollTop=t; put(e,i.scrollTop>0?i.scrollTop:y0); };
  var at=function(x){ return i.scrollTop+x.getBoundingClientRect().top-a[1]; };
  var ap=function(){ if(ent()!==e||!hold) return; more(); var b=null; nd=null;
    if(a) [].forEach.call(i.querySelectorAll(BLK),function(x){ if(keyOf(x)!==a[0]||!x.getClientRects().length) return; var v=at(x); if(b===null||Math.abs(v-y0)<Math.abs(b-y0)){ b=v; nd=x; } });
    set(b===null?y0:b); };
  /* 晚一點才畫上去的東西（例句標籤等）會把版面推開：每一格畫面畫出來之前就補正，才看不到跳動 */
  var fr=function(){ if(ent()!==e||!hold||si()!==i) return; if(nd&&i.contains(nd)&&nd.getClientRects().length) set(at(nd)); requestAnimationFrame(fr); };
  ap(); Promise.resolve().then(ap); requestAnimationFrame(fr); [60,200,400,800].forEach(function(t){ tms.push(setTimeout(ap,t)); }); tms.push(setTimeout(function(){ hold=0; if(ent()===e) snapPos(); },850));
}
function drop(){ if(hold){ hold=0; tms.forEach(clearTimeout); tms=[]; } }
['touchstart','wheel','keydown','mousedown'].forEach(function(ev){ window.addEventListener(ev,drop,{capture:true,passive:true}); });
document.addEventListener('scroll',function(ev){ if(ev.target&&(ev.target.id==='sheetInner'||ev.target.id==='sheet')) snapPos(); },{capture:true,passive:true});
window.addEventListener('click',function(ev){
  var i=si(), t=ev.target; if(!i||!t||!t.closest||!i.contains(t)) return; if(ev.isTrusted||!hold) snapPos(true);
  var e=ent(), b=t.closest('button.btn.ghost'), m=b&&/^更多(意思|例句|筆記)/.exec(b.textContent); if(m&&e&&e.wv) e.wv.m[m[0]]=1;
  setTimeout(function(){ if(ent()===e) snapPos(); },0);
},true);
/* 點「字母」：字典頁沒有返回鍵（在字典頁點時舊流程還會馬上把單字卡重新打開），所以把單字卡縮成右邊的泡泡，點了回到原位 */
if(typeof goAZ==='function'){ var _az=goAZ; goAZ=function(){
  try{ if(ent()){ snapPos(true); var st=SheetStack.slice(), t=st[st.length-1], M=window.__wg&&__wg.state().MIN, w=t.p!=null?D.ph[t.p].p:(D.byL.get(t.l)||{w:t.l}).w; closeSheet(true); if(M) M.sheet={st:st,name:w}; } }catch(x){ console.error('wcd',x); }
  var r=_az.apply(this,arguments); setTimeout(function(){ try{ if(window.__wxBub) __wxBub(); }catch(x){} },60); return r; }; }
function wrapR(f){ return function(){ var r=f.apply(this,arguments); try{ var e=ent(), i=si(); if(i) i._wcde=e; var M=window.__wg&&__wg.state().MIN; if(M&&M.sheet&&M.sheet.st[M.sheet.st.length-1]===e) M.sheet=null; if(e) restorePos(e); }catch(x){ console.error('wcd',x); } return r; }; }
renderWord=wrapR(renderWord); renderPhrase=wrapR(renderPhrase); renderExt=wrapR(renderExt);
window.__wcd={layout:run,refresh:function(){ var sb=sb0(), sh=document.getElementById('sheet'); if(sb&&sb._wcd&&cur&&sh&&!sh.classList.contains('hidden')) run(cur); }};
}catch(e){ console.error('wcd',e); }
})();
