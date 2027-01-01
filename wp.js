/* wp.js：📑 單字集（12-21）＝字典頂端新分頁。
   ① 歷屆考卷：57 份學測／指考，每份一張清單（依大題分：詞彙題、綜合測驗、文意選填、篇章結構、閱讀、混合題…），
      詞彙題另有「逐題看」（四個選項＋正解）。資料：wpd.js 的 window.WPD[考卷序]={大題代碼:[D.words 索引…]}。
   ② 課本：龍騰、三民各冊各課（wl.js 的 window.WTB）。
   共用清單工具：遮英／遮中（點一下單列偷看）、🔊 單字、▶ 連續播放（英／英＋中）、等級篩選、只看不熟、排序、
   一鍵 🎮 練習（練習中心）、🎴 翻卡、📝 考這份的詞彙題（原本的考題練習）。點單字開單字頁；單字頁也多一列「出現在哪幾份考卷／哪一課」可跳回來。
   class 前綴 wp。狀態存 vocab.wp。 */
(function(){
'use strict';
function E(x){ return esc(String(x==null?'':x)); }
function J(k,d){ try{ var v=lsGet(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function SV(k,v){ try{ lsSet(k,JSON.stringify(v)); }catch(e){} }
var S=Object.assign({seg:'exam',e:null,bk:null,ls:null,sec:'all',lv:'3up',lvB:'all',only:0,sort:'ord',hen:0,hzh:0,kind:'all',qv:0,pz:0},J('vocab.wp',{}));
S.e=null; S.ls=null; // 每次重新整理從清單首頁開始
function save(){ var o={}; ['seg','lv','lvB','only','sort','hen','hzh','kind','pz','bk'].forEach(function(k){ o[k]=S[k]; }); SV('vocab.wp',o); }

var SECN={v:'詞彙題',c:'綜合測驗',b:'文意選填',t:'篇章結構',r:'閱讀測驗',m:'混合題',p:'配合題',q:'簡答題',x:'翻譯',w:'作文',o:'其他',z:'其他（標題、圖表等）'};
var SECI={v:'🔤',c:'🧩',b:'🧱',t:'🧷',r:'📖',m:'🧪',p:'🔗',q:'✏️',x:'🈯',w:'✍️',o:'📎',z:'📎'};
var LVF=[['3up','L3 以上'],['all','全部'],['34','L3–4'],['56','L5–6'],['x','7000 外'],['12','L1–2']];

/* ---------- 共用：字的資料 ---------- */
function W(i){ return D.words[i]; }
function st(l){ try{ return status(l); }catch(e){ return 0; } }
function lvKey(w){ if(!w) return 'x'; var v=w.lv; if(typeof v==='number'&&v>0) return v<=2?'12':v<=4?'34':'56'; return 'x'; }
function lvTxt(w){ try{ return lvLabel(w); }catch(e){ return ''; } }
function lvNum(w){ var v=w&&w.lv; return typeof v==='number'&&v>0?v:7; }
function zhS(w){ try{ return shortZh(w,2); }catch(e){ return w.gl||''; } }
function tierOf(l){ try{ return window.__drill?__drill.tier(l):''; }catch(e){ return ''; } }

/* 一列字：{l:lemma 或 null, w:顯示, kk, zh, lv, star:正解, x:外部字} */
function itemOfIdx(i,ans){ var w=W(i); return {l:w.l,w:w.w,kk:w.kk&&w.kk[0],zh:zhS(w),lv:lvTxt(w),lk:lvKey(w),ln:lvNum(w),star:ans&&ans[w.l]?1:0}; }
function itemOfWord(s){
  var p=String(s).split('|'), raw=p[0].trim(), zh=p[1]||'';
  var w=null; try{ w=lemmaOf(raw); }catch(e){}
  if(!w&&/\s/.test(raw)){ return {ph:1,w:raw,zh:zh||phZh(raw),pi:phIdx(raw),lk:'ph',ln:8}; }
  if(w) return {l:w.l,w:raw.toLowerCase()===w.l?w.w:raw,kk:w.kk&&w.kk[0],zh:zh||zhS(w),lv:lvTxt(w),lk:lvKey(w),ln:lvNum(w)};
  var e=null; try{ e=EXT.get(raw.toLowerCase()); }catch(_){}
  return {l:e?e.l:null,x:1,w:raw,kk:e&&e.kk,zh:zh||(e&&e.zh)||'',lv:'7000 外',lk:'x',ln:7};
}
function phIdx(t){ var k=String(t).toLowerCase().replace(/[.…]+/g,' ').replace(/\s+/g,' ').trim(); try{ for(var i=0;i<D.ph.length;i++){ var p=D.ph[i]; if(p.p.toLowerCase()===k||p.k===k) return i; } }catch(e){} return -1; }
function phZh(t){ var i=phIdx(t); return i>=0?(D.ph[i].zh||''):''; }

/* ---------- 考卷資料 ---------- */
var _ans={};
function ansOf(e){ if(_ans[e]) return _ans[e]; var o={}; (D.q||[]).forEach(function(q){ if(q.e!==e) return; var w=null; try{ w=lemmaOf(q.o[q.a]); }catch(_){} if(w) o[w.l]=q.t; }); return (_ans[e]=o); }
function vqOf(e){ return (D.q||[]).map(function(q,i){ return {q:q,i:i}; }).filter(function(x){ return x.q.e===e&&x.q.t==='v'; }).sort(function(a,b){ return (+a.q.n)-(+b.q.n); }); }
function qsOf(e){ return (D.q||[]).map(function(q,i){ return {q:q,i:i}; }).filter(function(x){ return x.q.e===e; }); }
function paperIdx(e){ var P=window.WPD&&WPD[e]; if(!P) return []; var L=[]; Object.keys(P).forEach(function(k){ L=L.concat(P[k]); }); return L; }
function phOf(e){ var L=[]; (D.ph||[]).forEach(function(p,i){ if((p.cx||[]).some(function(c){ return c[3]===e; })) L.push(i); }); return L; }
var _pc={};
function progE(e){ var L=paperIdx(e), k=0, n=0; L.forEach(function(i){ var w=W(i); if(!w||(typeof w.lv==='number'&&w.lv<=2)||w.pr) return; n++; if(st(w.l)===2) k++; }); return {k:k,n:n}; }

/* ---------- 課本資料 ---------- */
function PUB(){ return window.WTB||{}; }
function lessonOf(pb,b,ln){ var P=PUB()[pb]; if(!P) return null; var B=P.books.filter(function(x){ return x.b===b; })[0]; if(!B) return null; return {P:P,B:B,L:B.ls.filter(function(x){ return String(x.n)===String(ln); })[0]}; }
function lessonItems(L){ var out=[]; (L.g||[]).forEach(function(g){ g[1].forEach(function(s){ var it=itemOfWord(s); it.sec=g[0]; out.push(it); }); }); return out; }
function tagOf(pb,b,n){ var P=PUB()[pb], B=P&&P.books.filter(function(x){ return x.b===b; })[0]; return (B?B.s:P.n+' B'+b)+' '+(/^\d+$/.test(String(n))?'L'+n:n); }
function progL(L){ var k=0,n=0; lessonItems(L).forEach(function(it){ if(!it.l||it.ph) return; n++; if(st(it.l)===2) k++; }); return {k:k,n:n}; }

/* ---------- 畫面 ---------- */
function ring(p,sz){ var r=sz/2-3, c=2*Math.PI*r, f=Math.max(0,Math.min(1,p)); return '<svg class="wpring" width="'+sz+'" height="'+sz+'" viewBox="0 0 '+sz+' '+sz+'"><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" fill="none" stroke="var(--pri)" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(c*f).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 '+sz/2+' '+sz/2+')"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-size="'+(sz/3.6).toFixed(0)+'" font-weight="800" fill="var(--ink)">'+Math.round(f*100)+'</text></svg>'; }
function segs(){
  var tb=PUB(), L=[['exam','🏛️','歷屆考卷',(D.exams||[]).length+' 份']];
  if(tb.lt) L.push(['lt','🐉','龍騰',tb.lt.books.length+' 冊']);
  if(tb.sm) L.push(['sm','📕','三民',tb.sm.books.length+' 冊']);
  return '<div class="wpseg">'+L.map(function(s){ return '<button class="'+(S.seg===s[0]?'on':'')+'" data-wpseg="'+s[0]+'"><span>'+s[1]+'</span><b>'+s[2]+'</b><small>'+s[3]+'</small></button>'; }).join('')+'</div>';
}
function html(){
  if(S.seg==='exam'&&S.e!=null) return paperHTML(S.e);
  if((S.seg==='lt'||S.seg==='sm')&&S.ls) return lessonHTML();
  var h='<div class="wphero"><b>📑 單字集</b><small>一份考卷、一課課文＝一張單字清單。遮中英自己考、整張連續播放、一鍵練習</small></div>'+segs();
  if(S.seg==='exam') h+=examListHTML(); else h+=bookListHTML(S.seg);
  return '<div class="wp">'+h+'</div>';
}
function examListHTML(){
  var ex=(D.exams||[]).map(function(x,i){ return [x,i]; }).reverse();
  if(S.kind==='g') ex=ex.filter(function(a){ return a[0].k==='gsat'; }); else if(S.kind==='a') ex=ex.filter(function(a){ return a[0].k!=='gsat'; });
  var h='<div class="wpchips">'+[['all','全部'],['g','學測'],['a','指考／分科']].map(function(c){ return '<button class="'+(S.kind===c[0]?'on':'')+'" data-wpkind="'+c[0]+'">'+c[1]+'</button>'; }).join('')+'<span class="wpsp"></span><small class="wpnote">圓圈＝L3 以上的字熟悉 %</small></div>';
  h+='<div class="wpgrid">'+ex.map(function(a){ var x=a[0], i=a[1], p=progE(i), n=paperIdx(i).length, vq=vqOf(i).length;
    return '<button class="wpt'+(p.n&&p.k/p.n>=.9?' done':'')+'" data-wpe="'+i+'">'+ring(p.n?p.k/p.n:0,40)+'<div><b>'+E(x.label)+'</b><small>'+n+' 字'+(vq?'・詞彙 '+vq+' 題':'')+'</small></div></button>'; }).join('')+'</div>';
  return h;
}
function bookListHTML(pb){
  var P=PUB()[pb]; if(!P) return '<div class="wpempty">資料整理中</div>';
  var h='<div class="wpsrc">'+E(P.n)+(P.ed?'・'+E(P.ed):'')+(P.note?'<small>'+E(P.note)+'</small>':'')+'</div>';
  S.bk=(P.books.filter(function(x){ return x.b===S.bk; })[0]||P.books[0]).b;
  if(P.books.length>1) h+='<div class="wpchips">'+P.books.map(function(B){ return '<button class="'+(S.bk===B.b?'on':'')+'" data-wpbk="'+B.b+'">'+E(B.t||('第 '+B.b+' 冊'))+'</button>'; }).join('')+'</div>';
  var B=P.books.filter(function(x){ return x.b===S.bk; })[0]||P.books[0]; S.bk=B.b;
  h+='<div class="wplist2">'+B.ls.map(function(L){ var p=progL(L), n=lessonItems(L).length;
    return '<button class="wpls" data-wpls="'+E(L.n)+'">'+ring(p.n?p.k/p.n:0,40)+'<div><small>'+E(typeof L.n==='number'||/^\d+$/.test(L.n)?'Lesson '+L.n:L.n)+'</small><b>'+E(L.t||'')+'</b><em>'+n+' 個'+(L.g||[]).map(function(g){ return '・'+E(g[0])+' '+g[1].length; }).join('')+'</em></div><i>›</i></button>'; }).join('')+'</div>';
  return h;
}

/* ---------- 一份考卷 ---------- */
var CUR=[]; // 目前畫面上的清單（給播放／練習用）
function paperHTML(e){
  var x=D.exams[e], P=(window.WPD&&WPD[e])||{}, ans=ansOf(e), keys=Object.keys(P);
  var all=[]; keys.forEach(function(k){ P[k].forEach(function(i){ if(W(i).pr) return; var it=itemOfIdx(i,ans); it.sec=k; all.push(it); }); });
  var phs=phOf(e).map(function(pi){ var p=D.ph[pi]; return {ph:1,pi:pi,w:p.p,zh:p.zh||'',sec:'ph',lk:'ph',ln:8}; });
  var p=progE(e), vq=vqOf(e);
  var h='<div class="wp"><div class="wpbar"><button class="wpbk" data-wpback="1">‹</button><div class="wpbt"><b>'+E(x.label)+'</b><small>'+all.length+' 個字・'+phs.length+' 個片語・L3 以上熟悉 '+p.k+'/'+p.n+'</small></div>'+ring(p.n?p.k/p.n:0,44)+'</div>';
  h+=lvBarHTML(all);
  var secL=[['all','全部',all.length]].concat(keys.map(function(k){ return [k,SECN[k]||k,P[k].length]; }));
  if(vq.length) secL.splice(1,0,['vq','詞彙題逐題',vq.length]);
  if(phs.length) secL.push(['ph','片語',phs.length]);
  if(!secL.some(function(s){ return s[0]===S.sec; })) S.sec='all';
  h+='<div class="wpsecs">'+secL.map(function(s){ return '<button class="'+(S.sec===s[0]?'on':'')+'" data-wpsec="'+s[0]+'">'+(SECI[s[0]]||(s[0]==='vq'?'📝':s[0]==='ph'?'🔤':''))+' '+E(s[1])+' <small>'+s[2]+'</small></button>'; }).join('')+'</div>';
  if(S.sec==='vq'){ h+=tools(false)+vqHTML(vq); CUR=[]; vq.forEach(function(v){ v.q.o.forEach(function(o){ var w=null; try{ w=lemmaOf(o); }catch(_){} if(w&&CUR.every(function(c){ return c.l!==w.l; })) CUR.push(itemOfIdx(D.words.indexOf(w),ans)); }); }); return h+'</div>'; }
  var items=S.sec==='all'?all:S.sec==='ph'?phs:all.filter(function(it){ return it.sec===S.sec; });
  h+=tools(true)+listHTML(items,S.sec==='all'&&S.sort==='ord'?function(it){ return SECN[it.sec]||''; }:null,ans);
  return h+'</div>';
}
function lvBarHTML(all){
  var c={'12':0,'34':0,'56':0,'x':0}; all.forEach(function(it){ c[it.lk]=(c[it.lk]||0)+1; }); var n=all.length||1;
  var col={'12':'#c9d6d3','34':'#7fb8ad','56':'var(--pri)','x':'var(--gold)'};
  return '<div class="wplvbar">'+['12','34','56','x'].map(function(k){ return c[k]?'<i style="flex:'+c[k]+';background:'+col[k]+'"></i>':''; }).join('')+'</div><div class="wplvleg">'+[['12','L1–2'],['34','L3–4'],['56','L5–6'],['x','7000 外']].map(function(k){ return '<span><i style="background:'+col[k[0]]+'"></i>'+k[1]+' '+c[k[0]]+'</span>'; }).join('')+'</div>';
}
function vqHTML(vq){
  return '<div class="wpvq">'+vq.map(function(v){ var q=v.q;
    return '<div class="wpq"><div class="wpqn">'+E(q.n)+'.</div><div class="wpqo">'+q.o.map(function(o,k){ var w=null; try{ w=lemmaOf(o); }catch(_){} var a=k===q.a;
      return '<div class="wpr'+(a?' ans':'')+(w?' s'+st(w.l):'')+'"'+(w?' data-wpw="'+E(w.l)+'"':'')+'><span class="wpdot"></span><div class="wpm"><b class="wpw">'+(a?'<em>★</em>':'')+E(o)+'</b><span class="wpz">'+E(w?zhS(w):'')+'</span></div>'+(w?'<span class="wplv">'+E(lvTxt(w))+'</span>':'<span></span>')+'<button class="wpsp" data-wpsay="'+E(o)+'" aria-label="發音">🔊</button></div>'; }).join('')+'</div></div>'; }).join('')+'</div>';
}

/* ---------- 一課 ---------- */
function lessonHTML(){
  var o=lessonOf(S.seg,S.bk,S.ls); if(!o||!o.L){ S.ls=null; return html(); }
  var L=o.L, all=lessonItems(L), p=progL(L);
  var h='<div class="wp"><div class="wpbar"><button class="wpbk" data-wpback="1">‹</button><div class="wpbt"><small>'+E(o.B.s||o.P.n)+'・'+E(/^\d+$/.test(String(L.n))?'Lesson '+L.n:L.n)+'</small><b>'+E(L.t||'')+'</b></div>'+ring(p.n?p.k/p.n:0,44)+'</div>';
  h+=lvBarHTML(all.filter(function(it){ return !it.ph; }));
  var secL=[['all','全部',all.length]].concat((L.g||[]).map(function(g){ return [g[0],g[0],g[1].length]; }));
  if(!secL.some(function(s){ return s[0]===S.sec; })) S.sec='all';
  h+='<div class="wpsecs">'+secL.map(function(s){ return '<button class="'+(S.sec===s[0]?'on':'')+'" data-wpsec="'+E(s[0])+'">'+E(s[1])+' <small>'+s[2]+'</small></button>'; }).join('')+'</div>';
  var items=S.sec==='all'?all:all.filter(function(it){ return it.sec===S.sec; });
  h+=tools(true)+listHTML(items,S.sec==='all'&&S.sort==='ord'?function(it){ return it.sec; }:null,{});
  if(L.src) h+='<div class="wpsrc2">資料來源：'+E(L.src)+'</div>';
  return h+'</div>';
}

/* ---------- 工具列＋清單 ---------- */
function tools(full){
  var h='<div class="wptools"><div class="wptrow">'
   +'<button class="wptg'+(S.hen?' on':'')+'" data-wpt="hen">🙈 遮英</button>'
   +'<button class="wptg'+(S.hzh?' on':'')+'" data-wpt="hzh">🙈 遮中</button>'
   +'<button class="wptg'+(PLAY?' on play':'')+'" data-wpt="play">'+(PLAY?'⏹ 停止':'▶ 連播')+'</button>'
   +'<button class="wptg'+(S.pz?' on':'')+'" data-wpt="pz">'+(S.pz?'英＋中':'只唸英')+'</button></div>';
  if(full){
    h+='<div class="wptrow sm">'+LVF.map(function(f){ return '<button class="wpf'+(LV()===f[0]?' on':'')+'" data-wplv="'+f[0]+'">'+f[1]+'</button>'; }).join('')
     +'<button class="wpf'+(S.only?' on':'')+'" data-wpt="only">只看不熟</button>'
     +'<button class="wpf" data-wpt="sort">'+({ord:'↕ 出現順序',lv:'↕ 難→易',az:'↕ A–Z'})[S.sort]+'</button></div>';
  }
  h+='<div class="wptrow act"><button data-wpgo="drill">🎮 練這些</button><button data-wpgo="flash">🎴 翻卡</button>'+(S.seg==='exam'&&S.e!=null&&qsOf(S.e).length?'<button data-wpgo="exam">📝 考原題</button>':'<button data-wpgo="fav">⭐ 全收藏</button>')+'</div></div>';
  return h;
}
function LV(){ return S.seg==='exam'?S.lv:S.lvB; }
function filt(items){
  var lv=LV();
  var L=items.filter(function(it){
    if(it.ph){ if(lv!=='all'&&lv!=='3up') return false; }
    else if(lv==='3up'){ if(it.lk==='12') return false; }
    else if(lv!=='all'&&it.lk!==lv) return false;
    if(S.only&&it.l&&st(it.l)===2) return false;
    return true;
  });
  if(S.sort==='lv') L=L.slice().sort(function(a,b){ return (b.ln-a.ln)||String(a.w).localeCompare(String(b.w)); });
  else if(S.sort==='az') L=L.slice().sort(function(a,b){ return String(a.w).toLowerCase().localeCompare(String(b.w).toLowerCase()); });
  return L;
}
function rowHTML(it,i){
  var s=it.l?st(it.l):0, tg=it.l?tierOf(it.l):'';
  var data=it.ph?(it.pi>=0?' data-wpp="'+it.pi+'"':''):(it.l?' data-wpw="'+E(it.l)+'"':'');
  return '<div class="wpr s'+s+(it.star?' ans':'')+(it.x?' ext':'')+'" data-wpi="'+i+'"'+data+'><span class="wpdot"></span><div class="wpm"><b class="wpw">'+(it.star?'<em title="考題正解">★</em>':'')+E(it.w)+(it.kk?'<small class="wpk">['+E(it.kk)+']</small>':'')+'</b><span class="wpz">'+E(it.zh||'')+'</span></div><span class="wplv">'+E(it.ph?'片語':it.lv||'')+'</span><button class="wpsp" data-wpsay="'+E(it.w)+'" aria-label="發音">🔊</button></div>';
}
function listHTML(items,grp){
  var L=filt(items); CUR=L;
  if(!L.length) return '<div class="wpempty">這個篩選沒有字</div>';
  var h='<div class="wplist'+(S.hen?' hen':'')+(S.hzh?' hzh':'')+'">', last=null;
  L.forEach(function(it,i){ if(grp){ var g=grp(it); if(g!==last){ h+='<div class="wpgh">'+E(g)+'</div>'; last=g; } } h+=rowHTML(it,i); });
  h+='</div>';
  if(S.hen||S.hzh) h+='<div class="wptip">點一下被遮的地方可以偷看；再點一次打開單字頁</div>';
  return h;
}

/* ---------- 連續播放 ---------- */
var PLAY=null;
function utter(t,lang,cb){
  try{ var u=new SpeechSynthesisUtterance(t); u.lang=lang; u.rate=lang==='en-US'?0.85:1; var done=false, fin=function(){ if(done) return; done=true; cb&&cb(); };
    u.onend=fin; u.onerror=fin; setTimeout(fin,Math.max(1800,t.length*(lang==='en-US'?160:320)));
    speechSynthesis.speak(u); }catch(e){ cb&&cb(); }
}
function stopPlay(){ PLAY=null; try{ speechSynthesis.cancel(); }catch(e){} [].forEach.call(document.querySelectorAll('.wpr.cur'),function(r){ r.classList.remove('cur'); }); var b=document.querySelector('[data-wpt="play"]'); if(b){ b.classList.remove('on','play'); b.textContent='▶ 連播'; } }
function startPlay(){
  var L=CUR.slice(); if(!L.length) return;
  var tok={i:0}; PLAY=tok; try{ speechSynthesis.cancel(); }catch(e){}
  var b=document.querySelector('[data-wpt="play"]'); if(b){ b.classList.add('on','play'); b.textContent='⏹ 停止'; }
  var rows=document.querySelectorAll('.wplist .wpr'), from=0;
  // 從畫面上第一個看得到的字開始
  for(var k=0;k<rows.length;k++){ var r=rows[k].getBoundingClientRect(); if(r.top>60){ from=+rows[k].dataset.wpi||0; break; } }
  tok.i=from;
  (function next(){
    if(PLAY!==tok) return; if(tok.i>=L.length){ stopPlay(); toast('播完了'); return; }
    var it=L[tok.i], row=document.querySelector('.wpr[data-wpi="'+tok.i+'"]');
    [].forEach.call(document.querySelectorAll('.wpr.cur'),function(r){ r.classList.remove('cur'); });
    if(row){ row.classList.add('cur'); try{ var rr=row.getBoundingClientRect(); if(rr.top<70||rr.bottom>innerHeight-90) row.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){} }
    utter(it.w,'en-US',function(){ if(PLAY!==tok) return; var go=function(){ tok.i++; setTimeout(next,450); };
      if(S.pz&&it.zh) utter(String(it.zh).replace(/^[a-z]+\.\s*/i,'').split(/[；;]/)[0],'zh-TW',go); else go(); });
  })();
}

/* ---------- 點擊 ---------- */
function lemmas(){ return CUR.filter(function(it){ return it.l&&!it.x&&D.byL.has(it.l); }).map(function(it){ return it.l; }); }
function click(e){
  var t=e.target; if(!t.closest) return false; var b, y=window.scrollY;
  if(!t.closest('.wp, .wpseg, .wphero')) return false;
  if((b=t.closest('[data-wpsay]'))){ e.stopPropagation(); stopPlay(); try{ __say.now(b.dataset.wpsay); }catch(_){ try{ speak(b.dataset.wpsay); }catch(__){} } return true; }
  if((b=t.closest('[data-wpseg]'))){ stopPlay(); S.seg=b.dataset.wpseg; S.e=null; S.ls=null; S.sec='all'; save(); rp(0); return true; }
  if((b=t.closest('[data-wpkind]'))){ S.kind=b.dataset.wpkind; save(); rp(y); return true; }
  if((b=t.closest('[data-wpe]'))){ S.e=+b.dataset.wpe; S.sec='all'; rp(0); return true; }
  if((b=t.closest('[data-wpbk]'))){ S.bk=+b.dataset.wpbk; save(); rp(y); return true; }
  if((b=t.closest('[data-wpls]'))){ S.ls=b.dataset.wpls; S.sec='all'; rp(0); return true; }
  if((b=t.closest('[data-wpback]'))){ stopPlay(); S.e=null; S.ls=null; rp(BACKY||0); return true; }
  if((b=t.closest('[data-wpsec]'))){ stopPlay(); S.sec=b.dataset.wpsec; rp(y); return true; }
  if((b=t.closest('[data-wplv]'))){ if(S.seg==='exam') S.lv=b.dataset.wplv; else S.lvB=b.dataset.wplv; save(); rp(y); return true; }
  if((b=t.closest('[data-wpt]'))){ var k=b.dataset.wpt;
    if(k==='play'){ if(PLAY) stopPlay(); else { try{ __say.unlock(); }catch(_){} startPlay(); } return true; }
    if(k==='hen'||k==='hzh'||k==='only'||k==='pz'){ S[k]=S[k]?0:1; save(); rp(y); return true; }
    if(k==='sort'){ S.sort=S.sort==='ord'?'lv':S.sort==='lv'?'az':'ord'; save(); rp(y); return true; }
    return true; }
  if((b=t.closest('[data-wpgo]'))){ var g=b.dataset.wpgo, ls=lemmas(); stopPlay(); try{ __say.unlock(); }catch(_){}
    if(g==='exam'){ var qs=qsOf(S.e); if(qs.length) startCloze(qs,{title:D.exams[S.e].label}); return true; }
    if(!ls.length){ toast('這個清單沒有可練的字'); return true; }
    var un=ls.filter(function(l){ return st(l)!==2; }), use=un.length>=6?un:ls;
    if(g==='drill'){ if(window.__drill) __drill.startWords(shuffleA(use).slice(0,12)); return true; }
    if(g==='flash'){ startFlash(use.slice(0,60),{title:titleNow()}); return true; }
    if(g==='fav'){ var n=0; ls.forEach(function(l){ var r=ensure(l); if(!r[8]){ r[8]=1; n++; try{ Store.touch(l); }catch(_){} } }); try{ Store.flush(); }catch(_){} toast(n?'加入收藏 '+n+' 個':'都已經在收藏裡'); return true; }
    return true; }
  if((b=t.closest('.wpr'))){
    var list=b.closest('.wplist');
    if(list&&(list.classList.contains('hen')||list.classList.contains('hzh'))&&!b.classList.contains('rev')){ b.classList.add('rev'); try{ __say.now((b.querySelector('[data-wpsay]')||{}).dataset.wpsay||''); }catch(_){} return true; }
    BACKY=y;
    if(b.dataset.wpp){ openPhrase(+b.dataset.wpp); return true; }
    if(b.dataset.wpw){ openWord(b.dataset.wpw); return true; }
    var w=(b.querySelector('[data-wpsay]')||{}).dataset; if(w&&w.wpsay){ try{ __say.now(w.wpsay); }catch(_){} }
    return true; }
  return false;
}
var BACKY=0;
function shuffleA(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var x=a[i]; a[i]=a[j]; a[j]=x; } return a; }
function titleNow(){ if(S.seg==='exam'&&S.e!=null) return D.exams[S.e].label; var o=lessonOf(S.seg,S.bk,S.ls); return o&&o.L?o.P.n+' B'+o.B.b+' L'+o.L.n:'單字集'; }
function rp(y){ try{ window.__hub.repaint(); }catch(e){} window.scrollTo(0,y||0); }
window.addEventListener('hashchange',function(){ if(PLAY) stopPlay(); });

/* ---------- 外部入口：從單字頁跳到某份考卷／某一課 ---------- */
function go(o){ stopPlay(); S.sec='all'; if(o.e!=null){ S.seg='exam'; S.e=o.e; S.ls=null; } else { S.seg=o.pb; S.bk=o.b; S.ls=String(o.l); S.e=null; } try{ closeSheet(true); }catch(_){}
  try{ window.__hub.setTop('sets'); }catch(_){} if(location.hash!=='#dict') location.hash='dict'; else rp(0); setTimeout(function(){ window.scrollTo(0,0); },50); }

/* 單字頁：「📄 出現在」考卷＋課本 */
var _TBIDX=null;
function tbIndex(){ if(_TBIDX) return _TBIDX; var M={}; var T=PUB(); Object.keys(T).forEach(function(pb){ T[pb].books.forEach(function(B){ B.ls.forEach(function(L){ (L.g||[]).forEach(function(g){ g[1].forEach(function(s){ var raw=String(s).split('|')[0].trim(), w=null; try{ w=lemmaOf(raw); }catch(_){} var k=w?w.l:raw.toLowerCase(); (M[k]||(M[k]=[])).push([pb,B.b,L.n,g[0]]); }); }); }); }); }); return (_TBIDX=M); }
var _rw=renderWord;
renderWord=function(l){
  var r=_rw.apply(this,arguments);
  try{
    var inner=document.getElementById('sheetInner'), w=D.byL.get(l); if(!inner||!w) return r;
    var old=inner.querySelector('.wpin'); if(old) old.remove();
    var ex=(w.ex||[]).map(function(x){ return x[0]; }).sort(function(a,b){ return b-a; });
    var tb=tbIndex()[w.l]||[];
    if(!ex.length&&!tb.length) return r;
    var h='<div class="wpin">';
    if(tb.length) h+='<div class="wpinr"><span>📚 課本</span>'+tb.slice(0,8).map(function(x){ return '<button data-wpgoto="t" data-pb="'+x[0]+'" data-b="'+x[1]+'" data-l="'+E(x[2])+'">'+E(tagOf(x[0],x[1],x[2]))+'</button>'; }).join('')+'</div>';
    if(ex.length) h+='<div class="wpinr"><span>📄 考卷</span>'+ex.slice(0,8).map(function(e){ return '<button data-wpgoto="e" data-e="'+e+'">'+E(D.exams[e].label)+'</button>'; }).join('')+(ex.length>8?'<em>…共 '+ex.length+' 份</em>':'')+'</div>';
    h+='</div>';
    var at=inner.querySelector('.wdt')||inner.querySelector('.mean'); if(!at) return r;
    var d=document.createElement('div'); d.innerHTML=h; at.after(d.firstChild);
  }catch(e){ console.error(e); }
  return r;
};
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-wpgoto]'); if(!b) return; e.stopPropagation(); e.preventDefault();
  if(b.dataset.wpgoto==='e') go({e:+b.dataset.e}); else go({pb:b.dataset.pb,b:+b.dataset.b,l:b.dataset.l}); },true);

window.__wp={html:html,click:click,go:go,state:S,stop:stopPlay};

var st0=document.createElement('style'); st0.id='wpst';
st0.textContent=[
'.wp{display:flex;flex-direction:column;gap:10px}',
'.wphero{display:flex;flex-direction:column;gap:2px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px;box-shadow:var(--shadow)}.wphero b{font-size:19px}.wphero small{color:var(--muted);font-size:12.5px;line-height:1.5}',
'.wpseg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 2px}',
'.wpseg button{display:flex;flex-direction:column;align-items:center;gap:1px;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:10px 4px;color:var(--ink)}',
'.wpseg button span{font-size:22px}.wpseg button b{font-size:14px}.wpseg button small{font-size:11px;color:var(--muted)}',
'.wpseg button.on{border-color:var(--pri);background:var(--pri-soft);box-shadow:inset 0 0 0 1px var(--pri)}',
'.wpchips{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.wpchips button{border:1px solid var(--line);background:var(--card);border-radius:99px;padding:5px 12px;font-size:13px;font-weight:700;color:var(--ink)}.wpchips button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}',
'.wpsp{flex:1}.wpnote{font-size:11px;color:var(--muted)}',
'.wpgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}',
'.wpt{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:10px;text-align:left;color:var(--ink)}',
'.wpt b{display:block;font-size:15px}.wpt small{font-size:11.5px;color:var(--muted)}.wpt.done{background:var(--pri-soft)}',
'.wpring{flex:none}',
'.wpsrc{font-size:13px;font-weight:800;display:flex;flex-direction:column}.wpsrc small{font-weight:500;color:var(--muted);font-size:11.5px;line-height:1.5}',
'.wpsrc2{font-size:11px;color:var(--muted);margin-top:6px}',
'.wplist2{display:flex;flex-direction:column;gap:8px}',
'.wpls{display:flex;align-items:center;gap:12px;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:10px 12px;text-align:left;color:var(--ink)}',
'.wpls div{flex:1;min-width:0;display:flex;flex-direction:column}.wpls small{font-size:11px;color:var(--muted);font-weight:700}.wpls b{font-size:15px}.wpls em{font-style:normal;font-size:11.5px;color:var(--muted)}.wpls i{font-style:normal;color:var(--faint);font-size:20px}',
'.wpbar{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 10px}',
'.wpbk{flex:none;width:36px;height:36px;border-radius:99px;border:0;background:var(--sunk);font-size:22px;line-height:1;color:var(--ink)}',
'.wpbt{flex:1;min-width:0;display:flex;flex-direction:column}.wpbt b{font-size:17px}.wpbt small{font-size:11.5px;color:var(--muted)}',
'.wplvbar{display:flex;height:8px;border-radius:99px;overflow:hidden;gap:2px}.wplvbar i{display:block}',
'.wplvleg{display:flex;gap:10px;flex-wrap:wrap;font-size:11px;color:var(--muted)}.wplvleg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px;vertical-align:0}',
'.wpsecs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 4px;scrollbar-width:none}.wpsecs::-webkit-scrollbar{display:none}',
'.wpsecs button{flex:none;border:1px solid var(--line);background:var(--card);border-radius:99px;padding:6px 11px;font-size:13px;font-weight:700;color:var(--ink);white-space:nowrap}.wpsecs button small{color:var(--muted);font-weight:600}',
'.wpsecs button.on{background:var(--pri);color:var(--on-pri,#fff);border-color:var(--pri)}.wpsecs button.on small{color:inherit;opacity:.8}',
'.wptools{position:sticky;top:52px;z-index:5;background:color-mix(in srgb,var(--bg) 94%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);margin:0 -4px;padding:6px 4px;display:flex;flex-direction:column;gap:6px}',
'.wptrow{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.wptrow::-webkit-scrollbar{display:none}',
'.wptg{flex:1;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:8px 4px;font-size:13px;font-weight:800;color:var(--ink);white-space:nowrap}',
'.wptg.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}.wptg.play{background:var(--no);border-color:var(--no);color:#fff}',
'.wpf{flex:none;border:1px solid var(--line);background:var(--card);border-radius:99px;padding:4px 10px;font-size:12px;font-weight:700;color:var(--muted);white-space:nowrap}.wpf.on{color:var(--pri);border-color:var(--pri);background:var(--pri-soft)}',
'.wptrow.act button{flex:1;border:0;background:var(--pri-soft);color:var(--pri);border-radius:12px;padding:9px 4px;font-size:13.5px;font-weight:800;white-space:nowrap}',
'.wplist{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}',
'.wpgh{font-size:12px;font-weight:800;color:var(--muted);background:var(--sunk);padding:5px 14px;letter-spacing:.5px}',
'.wpr{display:grid;grid-template-columns:9px minmax(0,1fr) auto 34px;gap:10px;align-items:center;padding:8px 8px 8px 14px;border-bottom:1px solid var(--line);cursor:pointer;transition:background .2s}',
'.wpr:last-child{border-bottom:0}.wpr.cur{background:#fff6d6}',
'.wpdot{width:9px;height:9px;border-radius:50%;border:1.5px solid var(--faint)}.wpr.s1 .wpdot{background:var(--no);border-color:var(--no)}.wpr.s2 .wpdot{background:var(--pri);border-color:var(--pri)}',
'.wpm{min-width:0;display:flex;flex-direction:column;gap:1px}',
'.wpw{font-family:var(--f-en);font-size:16.5px;font-weight:700;display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;border-radius:6px}',
'.wpw em{font-style:normal;color:var(--gold);font-size:13px}.wpk{font-size:11.5px;font-weight:400;color:var(--muted);font-family:inherit}',
'.wpz{font-size:13px;color:var(--muted);line-height:1.4;border-radius:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.wplv{font-size:10.5px;border:1px solid var(--line);border-radius:6px;padding:0 5px;color:var(--muted);white-space:nowrap;line-height:17px}',
'.wpr.ext .wplv{border-color:var(--gold);color:var(--gold)}',
'.wpsp{border:0;background:none;font-size:16px;width:34px;height:34px;border-radius:99px}.wpsp:active{background:var(--sunk)}',
'.wplist.hen .wpr:not(.rev) .wpw{color:transparent!important;background:var(--sunk)}.wplist.hen .wpr:not(.rev) .wpw *{visibility:hidden}',
'.wplist.hzh .wpr:not(.rev) .wpz{color:transparent!important;background:var(--sunk)}',
'.wptip{font-size:11.5px;color:var(--muted);text-align:center}',
'.wpempty{padding:24px;text-align:center;color:var(--muted);background:var(--card);border-radius:14px;border:1px dashed var(--line)}',
'.wpvq{display:flex;flex-direction:column;gap:8px}',
'.wpq{display:flex;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:6px 0 6px 10px}.wpqn{font-weight:800;color:var(--muted);padding-top:9px;width:26px;flex:none;font-size:13px}.wpqo{flex:1;min-width:0}',
'.wpq .wpr{padding-left:4px}.wpr.ans .wpw{color:var(--pri)}',
'.wpin{display:flex;flex-direction:column;gap:6px;margin:8px 0 2px}',
'.wpinr{display:flex;gap:6px;overflow-x:auto;align-items:center;scrollbar-width:none}.wpinr::-webkit-scrollbar{display:none}',
'.wpinr span{flex:none;font-size:12px;font-weight:800;color:var(--muted)}',
'.wpinr button{flex:none;border:1px solid var(--line);background:var(--card);border-radius:99px;padding:3px 10px;font-size:12px;font-weight:700;color:var(--ink)}',
'.wpinr em{flex:none;font-style:normal;font-size:11px;color:var(--muted)}'
].join('');
document.head.appendChild(st0);
})();
