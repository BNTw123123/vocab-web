/* ===== ww.js 12-18e：暖機首頁（#warm）＋單字細節列（可數／複數／特殊變化）＋比較去掉同字變化＋視覺微調 ===== */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
function J(k,d){ try{ var v=lsGet(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function SV(k,v){ try{ lsSet(k,JSON.stringify(v)); }catch(e){} }
var $m=function(){ return document.getElementById('main'); };

/* ================= 單字細節列：可數／不可數、複數、特殊變化 ================= */
var UNC={information:'a piece of information',advice:'a piece of advice',furniture:'a piece of furniture',equipment:'a piece of equipment',luggage:'a piece of luggage',baggage:'a piece of baggage',homework:'a piece of homework',housework:'',news:'a piece of news',evidence:'a piece of evidence',research:'a piece of research',progress:'make progress',knowledge:'',scenery:'',machinery:'a piece of machinery',jewelry:'a piece of jewelry',behavior:'',traffic:'heavy traffic',weather:'',garbage:'a piece of garbage',rubbish:'a piece of rubbish',trash:'a piece of trash',mail:'',damage:'',luck:'a stroke of luck',pollution:'',courage:'',patience:'',peace:'',wealth:'',poverty:'',safety:'',health:'',happiness:'',violence:'',accommodation:'',clothing:'an article of clothing',cash:'',money:'a sum of money',bread:'a loaf / slice of bread',rice:'a bowl of rice',water:'a glass of water',milk:'a carton of milk',music:'a piece of music',fun:'',laughter:'',applause:'',software:'a piece of software',hardware:'',traffic:'heavy traffic',permission:'',pollution:'',discipline:'',leisure:'',vocabulary:'',grammar:'',literature:'',stuff:'',nonsense:'',chaos:'',fame:'',pride:'',trust:'',unemployment:'',inflation:'',oxygen:'',electricity:'',pressure:'',sunshine:'',snow:'',rain:''};
var BOTH={experience:'經驗＝不可數；一次經歷＝可數 an experience',time:'時間＝不可數；次數＝可數 three times',room:'空間＝不可數；房間＝可數 a room',work:'工作＝不可數；作品＝可數 a work of art',paper:'紙＝不可數；報紙、論文＝可數 a paper',art:'藝術＝不可數；藝術品、技藝＝可數',glass:'玻璃＝不可數；玻璃杯＝可數 a glass',hair:'頭髮（整體）＝不可數；一根頭髮＝可數',business:'生意＝不可數；公司＝可數 a business',memory:'記憶力＝不可數；回憶＝可數 a memory',education:'教育＝不可數；a good education 可數',success:'成功＝不可數；一次成功＝可數 a success',failure:'失敗＝不可數；失敗的人／事＝可數',chance:'機會＝可數；可能性＝不可數 by chance',crime:'犯罪＝不可數；罪行＝可數 a crime',law:'法律（總稱）＝不可數；一條法律＝可數',power:'權力、能力＝不可數；強國＝可數 a power',noise:'噪音＝不可數；一個聲響＝可數 a noise',light:'光＝不可數；一盞燈＝可數 a light',coffee:'咖啡＝不可數；一杯咖啡＝可數 a coffee',tea:'茶＝不可數；一杯茶＝可數 a tea',cake:'蛋糕（整體）＝不可數；一個蛋糕＝可數',chicken:'雞肉＝不可數；雞＝可數',fish:'魚：單複數同形 fish',love:'愛＝不可數；a love of music',silence:'沉默＝不可數；a silence 一段沉默',difficulty:'困難＝可數 difficulties；difficulty (in) Ving'};
var PL={people:'複數：people（沒有 peoples 指民族才用）',police:'複數：the police + 複數動詞',clothes:'只有複數：clothes',goods:'只有複數：goods（商品）',belongings:'只有複數：belongings',scissors:'只有複數：a pair of scissors',glasses:'只有複數：a pair of glasses',pants:'只有複數：a pair of pants',trousers:'只有複數：a pair of trousers',jeans:'只有複數：a pair of jeans',savings:'只有複數：savings',earnings:'只有複數：earnings',surroundings:'只有複數：surroundings',stairs:'只有複數：stairs',thanks:'只有複數：thanks',remains:'只有複數：remains'};
function regular(l){
  var s={}; var y=/[^aeiou]y$/.test(l), e=/e$/.test(l);
  s[l+'s']=s[l+'es']=1; if(y) s[l.slice(0,-1)+'ies']=s[l.slice(0,-1)+'ied']=1;
  s[l+'ed']=s[l+'d']=1; s[l+'ing']=1; if(e) s[l.slice(0,-1)+'ing']=1; if(y) s[l+'ing']=1;
  var last=l[l.length-1]; s[l+last+'ed']=s[l+last+'ing']=s[l+last+'er']=s[l+last+'est']=s[l+last+'es']=1; s[l+'er']=s[l+'est']=s[l+'r']=s[l+'st']=1; if(y) s[l.slice(0,-1)+'ier']=s[l.slice(0,-1)+'iest']=1;
  return s;
}
function detailHTML(w){
  var chips=[], l=w.l; if(/[^a-z]/.test(l)) return '';
  var hasN=(w.zh||[]).some(function(z){ return /^n/.test(z[0]||''); })||/(^|,)n/.test(w.pos||''), hasV=(w.zh||[]).some(function(z){ return /^v/.test(z[0]||''); });
  if(hasN){
    if(PL[l]) chips.push(['複數',PL[l]]);
    else if(UNC[l]!=null) chips.push(['不可數',UNC[l]?UNC[l]+'（不加 s、不加 a）':'不加 s、不加 a／an']);
    else if(BOTH[l]) chips.push(['可數／不可數',BOTH[l]]);
  }
  var reg=regular(l), irr=(w.f||[]).filter(function(f){ return f&&!reg[f.toLowerCase()]&&/^[a-z]+$/i.test(f); });
  if(irr.length){
    if(hasV&&!hasN) chips.push(['特殊變化',irr.slice(0,3).join('・')+(irr.length>=2?'（過去式／過去分詞）':'')]);
    else if(hasN&&!hasV) chips.push(['複數',irr[0]]);
    else chips.push(['特殊變化',irr.slice(0,3).join('・')]);
  }
  if(!chips.length) return '';
  return '<div class="wdt">'+chips.map(function(c){ return '<span class="wdc"><b>'+E(c[0])+'</b>'+E(c[1])+'</span>'; }).join('')+'</div>';
}
var _rw=renderWord;
renderWord=function(l){
  var r=_rw.apply(this,arguments);
  try{
    var inner=document.getElementById('sheetInner'), w=D.byL.get(l); if(!inner||!w) return r;
    var old=inner.querySelector('.wdt'); if(old) old.remove();
    var h=detailHTML(w); if(!h) return r;
    var an=inner.querySelector('.mean'); if(!an) return r;
    var d=document.createElement('div'); d.innerHTML=h; an.after(d.firstChild);
  }catch(e){ console.error(e); }
  return r;
};

/* ================= 比較：不放「同一個字的變化」 ================= */
function sameWord(a,b){ if(a===b) return true; var A=D.byL.get(a), B=D.byL.get(b); if(A&&(A.f||[]).indexOf(b)>=0) return true; if(B&&(B.f||[]).indexOf(a)>=0) return true; var la=lemmaOf(a), lb=lemmaOf(b); return !!(la&&lb&&la.l===lb.l); }
var _rw3=renderWord;
renderWord=function(l){
  var r=_rw3.apply(this,arguments);
  try{
    var inner=document.getElementById('sheetInner'); if(!inner) return r;
    [].forEach.call(inner.querySelectorAll('.cmpwrap .wcs > *, .cmpwrap .pnw'),function(c){ var el=c.matches('[data-w]')?c:c.querySelector('[data-w]'); var v=el&&el.dataset.w; if(v&&v!==l&&sameWord(l,v)) c.remove(); });
  }catch(e){ console.error(e); }
  return r;
};

/* ================= 暖機首頁 ================= */
function dk(n){ return dayKey(n); }
function warmKey(){ return 'vocab.warm.'+dk(today()); }
function warmGet(){ return J(warmKey(),{}); }
window.__warmMark=function(k){ try{ var o=warmGet(); o[k]=(o[k]||0)+1; SV(warmKey(),o); }catch(_){} };
function streak(){ var n=today(), c=0; var act=function(d){ var x=Store.log[dk(d)]; return !!x&&((x.n|0)+(x.r|0)+(x.c|0)+(x.x|0)+(x.k|0)+(x.u|0))>0; }; if(!act(n)) n--; while(act(n)){ c++; n--; } return c; }
function todayN(){ var x=Store.log[dk(today())]||{}; return (x.n|0)+(x.r|0); }
function hello(){ var h=new Date().getHours(); return h<5?['夜深了','🌙']:h<11?['早安','☀️']:h<14?['午安','🌤️']:h<18?['午安','🌇']:['晚安','🌙']; }
function recWords(){
  var t=today(), pool=[]; try{ pool=poolWords(); }catch(_){}
  var due=[], fresh=[];
  pool.forEach(function(w){ var r=Store.rec[w.l]; if(r&&r[0]===1&&r[4]<=t) due.push(w); else if(!r||!r[0]) fresh.push(w); });
  fresh.sort(function(a,b){ return (b.np-a.np)||(b.t-a.t); });
  var out=shuffle(due.slice(0,30)).slice(0,2); fresh.slice(0,20).forEach(function(w){ if(out.length<4) out.push(w); });
  return out;
}
function prepQuiz(){
  var ks=Object.keys(window.WU||{}); if(!ks.length) return null;
  for(var tries=0;tries<30;tries++){ var l=ks[Math.floor(Math.random()*ks.length)], o=WU[l], s=o.s[Math.floor(Math.random()*o.s.length)]; var ps=(s.p||[]).filter(function(p){ return /\{[^}]+\}/.test(p); }); if(!ps.length) continue; var p=ps[Math.floor(Math.random()*ps.length)]; return {l:l,m:s.m,p:p}; }
  return null;
}
var PQ=null;
/* 12-22 重排：今日句型 → 今日練習（懶人複習、作文 5 題、寫作字卡）→ 等級；其他收進「更多」。拿掉「想去哪裡」（下方分頁就有）。 */
var MORE=false;
function waDaily(){ try{ var t=dk(today()), n=0; (__wa.state().log||[]).forEach(function(x){ if(x[3]==='dl'&&dk(Math.floor((x[0]*1000-new Date().getTimezoneOffset()*60000)/864e5))===t) n++; }); return n; }catch(e){ return 0; } }
/* 漸層入口卡：沿用舊版「今日寫作字卡」的紫色卡，藍色取自作文道場、綠色取自舊首頁 */
function gcard(cls,tag,tt,sub,attr,done){ return '<button class="wmc '+cls+'" '+attr+'><small>'+tag+(done?'　✓ 完成':'')+'</small><b>'+tt+'</b><span>'+sub+'</span></button>'; }
var DAY=0, DPC='';
function dpCard(){ var id=window.__wdp&&__wdp.first(), it=id&&__wdp.get(id); return DPC=it?gcard('','今日句型・'+__wdp.count()+' 句',E(__wdp.name(id)),E(it.k)+' …','data-wgo="dp"',__wdp.done()):''; }
/* 首頁開著時：雲端紀錄晚幾秒才回來就只換句型那張卡；過了午夜整頁換成新的一天 */
function fresh(){ try{ if(location.hash!=='#warm'||document.hidden||!currentProfile) return; var m=$m(); if(!m||!m.querySelector('.wm')) return;
  if(DAY!==today()){ var y=window.scrollY; m.innerHTML=warmHTML(); window.scrollTo(0,y); return; }
  var b=m.querySelector('.wmc[data-wgo="dp"]'), was=DPC; if(b&&dpCard()!==was&&DPC) b.outerHTML=DPC; }catch(e){} }
setInterval(fresh,3000); document.addEventListener('visibilitychange',fresh);
function warmHTML(){
  var g=hello(), name=currentProfile?currentProfile.name:'', st=streak(), tn=todayN(), W=warmGet(), t=today();
  var due=0, seen=0, known=0; Object.keys(Store.rec).forEach(function(l){ if(!D.byL.has(l)) return; var r=Store.rec[l]; if(r[0]===1&&r[4]<=t) due++; }); if(window.__seen){ var sw=__seen(); seen=sw.n; known=sw.k; }
  var rw=recWords(); if(!PQ) PQ=prepQuiz();
  var cards=(window.WC&&WC.cards)||[], cd=cards.length?cards[(today()*7)%cards.length]:null, ci=cd?cards.indexOf(cd):-1, wn=waDaily();
  var L=(window.WVD&&WVD.L)||[], tp=L.length?L[today()%L.length]:null, it0=window.__wdp&&__wdp.get(__wdp.first()); DAY=today();
  var dn=[it0?!!__wdp.done():null,tp?!!W.tpl:null,!!W.lazy,wn>=5,cd?!!W.card:null].filter(function(x){ return x!==null; }), n=dn.filter(Boolean).length;
  /* 漸層入口卡：沿用舊版「今日寫作字卡」的紫色卡，藍色取自作文道場、綠色取自舊首頁 */
  function row(ic,tt,sub,attr,done){ return '<button class="wms'+(done?' done':'')+'" '+attr+'><span class="wmi">'+ic+'</span><div><b>'+tt+'</b><small>'+sub+'</small></div>'+(done?'<span class="wmn">✓</span>':'<i>›</i>')+'</button>'; }
  return '<div class="wm">'
   +'<div class="wmtop"><b>'+g[0]+'，'+E(name)+'</b><small>'+(st?'🔥 連續 '+st+' 天　・　':'')+'今天完成 '+n+'／'+dn.length+'</small></div>'
   +((window.__pg&&__pg.rankHTML)?'<div class="wmrank">'+__pg.rankHTML()+'</div>':'')
   +'<div class="wmcs">'
   +dpCard()
   +(tp?gcard('bl','今日模板',E(tp.ic+' '+tp.n),E(tp.d||'')||'這個題型整篇怎麼寫','data-wgo="tpl"',W.tpl):'')
   +gcard('gr','懶人複習',due?due+' 個字該複習了':'15 題，系統幫你挑','按進去直接開始','data-wgo="lazy"',W.lazy)+'</div>'
   +'<div class="wmsec">其他練習</div><div class="wmsteps">'
   +row('✍️','作文 5 題',wn&&wn<5?'今天做了 '+wn+' 題':'字升級、句型、承轉、搭配','data-wgo="wa5"',wn>=5)
   +(cd?row('🗂️','今日寫作字卡',E(cd.t),'data-wcard="'+ci+'"',W.card):'')+'</div>'
   +'<details class="wmx"'+(MORE?' open':'')+'><summary>更多：推薦的字、小測驗</summary>'
   +(rw.length?'<div class="wmsec" style="margin-top:4px">推薦的字</div><div class="wmw">'+rw.map(function(w){ return '<button data-w="'+E(w.l)+'"><b>'+E(w.w)+'</b><span>'+E(zhOne(w))+'</span></button>'; }).join('')+'</div>':'')
   +(PQ?'<div class="wmsec">介係詞小測驗</div><div class="wmq"><div class="wmqw"><button data-wsay="'+E(PQ.l)+'" aria-label="發音">🔊</button><b>'+E(PQ.l)+'</b><span>'+E(PQ.m)+'</span></div><div class="wmqp" id="wmqp">'+E(PQ.p).replace(/\{([^}]+)\}/g,'<b class="pp q" data-ans="$1">＿＿</b>')+'</div><div class="wmqb"><button data-wq="show">看答案</button><button data-wq="next">換一題</button><button data-w="'+E(PQ.l)+'">看這個字</button></div></div>':'')
   +'<div class="wmsec">短測驗</div><div class="wmsteps">'+row('⚡','快速判斷','20 個字，認識或不認識','data-wgo="judge"',W.judge)+row('🧲','字詞搭配','介係詞挖空','data-wgo="coll"',W.coll)+'</div></details>'
   +'<div class="wmft">看過 '+seen+' 個字，熟悉 '+known+' 個</div></div>';
}
document.addEventListener('toggle',function(e){ if(e.target&&e.target.classList&&e.target.classList.contains('wmx')) MORE=e.target.open; },true);
/* 作文題引擎（wa.js）比首頁晚載入：載好後補畫一次完成狀態 */
window.addEventListener('load',function(){ setTimeout(function(){ if(location.hash==='#warm'&&window.scrollY<5&&waDaily()>=1){ var m=$m(); if(m&&m.querySelector('.wm')) m.innerHTML=warmHTML(); } },1200); });
function warmClick(e){
  var t=e.target; if(!t.closest) return;
  var b;
  if((b=t.closest('[data-wsay]'))){ e.stopPropagation(); try{ __say.now(b.dataset.wsay); }catch(_){} return; }
  if((b=t.closest('[data-wq]'))){ e.stopPropagation(); if(b.dataset.wq==='show'){ [].forEach.call(document.querySelectorAll('#wmqp .pp.q'),function(x){ x.textContent=x.dataset.ans; x.classList.remove('q'); }); } else { PQ=prepQuiz(); var m=$m(); var y=window.scrollY; m.innerHTML=warmHTML(); window.scrollTo(0,y); } return; }
  if((b=t.closest('[data-wcard]'))){ e.stopPropagation(); __warmMark('card'); try{ __hub.openWrite(+b.dataset.wcard); }catch(_){} return; }
  if((b=t.closest('[data-wgo]'))){ e.stopPropagation(); var k=b.dataset.wgo; try{ if(window.__say) __say.unlock(); }catch(_){}
    if(k==='tpl'){ var L=WVD.L, l=L[today()%L.length]; __warmMark('tpl'); __wv.open(l.id,'m'); try{ __hub.setTop('write'); }catch(_){} location.hash='dict'; window.scrollTo(0,0); }
    else if(k==='dp'){ __wdp.go(0); location.hash='dp'; }
    else if(k==='wa5'){ if(window.__wa) __wa.quiz('wa:daily'); }
    else if(k==='judge'||k==='lazy'||k==='coll'){ if(window.__drill) __drill.start(k); }
    else if(k==='dict'){ try{ __hub.setTop('word'); }catch(_){} location.hash='dict'; }
    else if(k==='write'){ try{ __hub.setTop('write'); }catch(_){} location.hash='dict'; if((location.hash||'')==='#dict') route(); }
    else if(k==='notes'){ try{ __hub.setTop('notes'); }catch(_){} location.hash='dict'; if((location.hash||'')==='#dict') route(); }
    else if(k==='prac') location.hash='practice'; else if(k==='fav') location.hash='fav'; else if(k==='stats') location.hash='stats';
    return; }
  var w=t.closest('[data-w]'); if(w){ e.stopPropagation(); openWord(w.dataset.w); }
}
var shown=null;
var _route=route;
route=function(){
  var h=(location.hash||'').slice(1);
  var pid=Store&&Store.pid;
  if(!h && pid && shown!==pid){ shown=pid; h='warm'; try{ history.replaceState(null,'','#warm'); }catch(_){ location.hash='warm'; } }
  if(h==='dp'&&pid&&window.__wdp&&__wdp.leave()){ h='warm'; try{ history.replaceState(null,'','#warm'); }catch(_){ location.hash='warm'; return; } }
  if(h==='warm'){ var m=$m(); setNav(''); curHash='warm'; m.onclick=warmClick; PQ=null; m.innerHTML=warmHTML(); window.scrollTo(0,0); return; }
  if(h==='dp'&&pid&&window.__wdp){ m=$m(); setNav(''); curHash='dp'; m.onclick=warmClick; m.innerHTML=__wdp.page(); window.scrollTo(0,0); return; }
  return _route.apply(this,arguments);
};
['warm','dp'].forEach(function(v){ if(VIEWS.indexOf(v)<0) VIEWS.push(v); });
document.addEventListener('click',function(e){ var t=e.target.closest&&e.target.closest('.topbar .t'); if(t&&currentProfile){ e.stopPropagation(); e.preventDefault(); if(location.hash==='#warm') route(); else location.hash='warm'; } },true);
// 做完玩法就記進今天的暖機
try{ var _rr=window.__drill; }catch(_){}

/* ================= 視覺微調 ================= */
var st=document.createElement('style'); st.id='wwst';
st.textContent=''
+'.wdt{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px}.wdc{display:inline-flex;align-items:baseline;gap:6px;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:3px 9px;font-size:12.5px;color:var(--ink);line-height:1.5}.wdc b{font-size:11px;color:var(--pri);background:var(--pri-soft);border-radius:6px;padding:0 6px}'
+'.wm{max-width:560px;margin:0 auto;padding:4px 0 90px}.wmh{background:linear-gradient(135deg,#0f766e,#1e9a8b 60%,#56b9a6);color:#fff;border-radius:24px;padding:18px 16px 14px;box-shadow:var(--shadow)}.wmg{display:flex;align-items:center;gap:12px}.wmg>span{font-size:38px;line-height:1}.wmg b{font-size:20px;display:block}.wmg small{font-size:12.5px;opacity:.92;line-height:1.5;display:block;margin-top:2px}'
+'.wmbar{height:8px;border-radius:99px;background:rgba(255,255,255,.3);overflow:hidden;margin-top:14px}.wmbar i{display:block;height:100%;background:#ffd166;border-radius:99px;transition:width .4s}.wmbl{font-size:12px;margin-top:6px;opacity:.95}.wmrank{margin-top:12px}.wmtop{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 10px;padding:4px 4px 0}.wmtop b{font-size:21px;white-space:nowrap}.wmtop small{font-size:13px;color:var(--muted);flex:none}.wmcs{display:flex;flex-direction:column;gap:10px;margin-top:12px}.wmcs .wmc{position:relative;padding:15px 44px 16px 16px;gap:5px}.wmcs .wmc b{font-size:19px}.wmcs .wmc::after{content:"›";position:absolute;right:18px;top:50%;transform:translateY(-54%);font-size:26px;opacity:.85}.wmcs .bl{background:linear-gradient(135deg,#3d5a80,#5b7db1)}.wmcs .gr{background:linear-gradient(135deg,#0f766e,#1e9a8b 60%,#56b9a6)}.wmcs .bl span,.wmcs .gr span{font-family:inherit}'
+'.wmsec{font-size:14px;font-weight:800;margin:20px 2px 8px;display:flex;align-items:baseline;gap:8px}.wmsec small{font-weight:500;color:var(--muted);font-size:12px}'
+'.wmsteps{display:flex;flex-direction:column;gap:9px}.wms{display:flex;align-items:center;gap:11px;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:12px 13px;font:inherit;color:var(--ink);text-align:left;box-shadow:var(--shadow)}.wms .wmn{flex:none;width:26px;height:26px;border-radius:50%;background:var(--pri-soft);color:var(--pri);font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center}.wms .wmi{font-size:26px}.wms div{flex:1}.wms b{font-size:15.5px;display:block}.wms small{font-size:12.5px;color:var(--muted)}.wms>i{font-style:normal;font-size:22px;color:var(--faint)}.wms.done{background:color-mix(in srgb,#0f9d58 9%,var(--card));border-color:color-mix(in srgb,#0f9d58 32%,var(--card))}.wms.done .wmn{background:#0f9d58;color:#fff}'
+'.wmw{display:grid;grid-template-columns:1fr 1fr;gap:8px}.wmw button{display:flex;flex-direction:column;align-items:flex-start;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:10px 12px;font:inherit;color:var(--ink);text-align:left}.wmw b{font-family:var(--f-en);font-size:17px}.wmw span{font-size:12.5px;color:var(--muted);margin-top:1px}'
+'.wmq{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px;box-shadow:var(--shadow)}.wmqw{display:flex;align-items:center;gap:8px}.wmqw button{border:0;background:var(--sunk);border-radius:50%;width:30px;height:30px;font-size:14px}.wmqw b{font-family:var(--f-en);font-size:18px}.wmqw span{font-size:13px;color:var(--muted)}.wmqp{font-family:var(--f-en);font-size:18px;text-align:center;background:var(--sunk);border-radius:12px;padding:14px 8px;margin:10px 0}.wmqb{display:flex;gap:8px}.wmqb button{flex:1;border:1px solid var(--line);background:var(--bg);border-radius:12px;padding:10px 4px;font:inherit;font-size:13.5px;color:var(--ink)}'
+'.wmc{display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:100%;border:0;background:linear-gradient(135deg,#7a5e9a,#a78bd0);color:#fff;border-radius:18px;padding:14px;font:inherit;text-align:left;box-shadow:var(--shadow)}.wmc small{font-size:11.5px;opacity:.85;background:rgba(255,255,255,.2);border-radius:99px;padding:0 9px}.wmc b{font-size:17px}.wmc span{font-family:var(--f-en);font-size:14px;opacity:.95}'
+'.wmgo{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.wmgo button{display:flex;flex-direction:column;align-items:center;gap:4px;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:12px 4px;font:inherit;font-size:13px;font-weight:700;color:var(--ink)}.wmgo span{font-size:24px}.wmft{text-align:center;color:var(--faint);font-size:12px;margin-top:18px}'
// 全站微調：導覽列選中時有色塊、卡片圓角柔和、按鈕按下有回饋
+'#nav button.on{color:var(--pri)}#nav button.on svg{transform:translateY(-1px)}button:active{transform:scale(.985)}.topbar .t{cursor:pointer}';
document.head.appendChild(st);
try{ if(currentProfile&&!(location.hash||'').slice(1)) route(); }catch(_){}
}catch(e){ console.error('ww',e); }
})();
