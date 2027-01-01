/* ===== wev.js（12-22）：使用紀錄 —— 點了什麼、搜尋了什麼、開了哪些字、每頁停留與每日使用時間 =====
   由 wr.js 載入清單「第一個」載入（window 捕捉階段的監聽要排在 wb.js 等會擋掉事件的檔案前面）。
   存放：
   ・本機 localStorage `vocabuse.<pid>`＝{a:累計, l:逐筆}。鍵名刻意不用 vocab. 開頭：vocab.* 會整包鏡像進 data/users/<uid>/ls 那一份文件，逐筆紀錄放進去會把它撐爆。
   ・累計另存一份 data/users/<uid>/use-<pid>＝{dev:{<裝置代號>:累計}}：清掉瀏覽器資料、換手機都不會歸零，兩支手機也不會互蓋。
   ・研究同步：wm.js build() 取 usage()，跟其他資料一起加密；看過新版提示（vocab.up.note2.<pid>）之後才會帶上去。
   累計 a：d[日期]={s 秒,o 開啟次數,n 點擊數,q 搜尋次數,p{頁:秒},h{小時:秒}}；f[月份]{頁>按鈕:次數}；nm{頁>按鈕:按鈕上的字}；w{字:[開卡次數,最後時間]}
   逐筆 l：[秒,種類,頁,內容,附加] 種類 o 開啟／v 換頁／c 點擊（附加＝字或按鈕上的字）／q 搜尋（附加＝畫面上的字數）／w 開單字卡
   使用時間：畫面在前景、而且 60 秒內有動作才算。
   不記：輸入框裡打的字（搜尋框以外）、帳號／排行榜／對戰畫面上的按鈕文字（可能是別人的名字）。
   合併帳號：wac.js 會呼叫 load／add。類名 wsu 開頭。 */
(function(){
'use strict';
if(window.__wev) return; var API=window.__wev={v:1};
var LCAP=4000, IDLE=60000, NMCAP=400, WCAP=3000, DCAP=400;
function pid(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||''; }catch(e){ return ''; } }
function rd(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function wrt(k,v){ try{ localStorage.setItem(k,v); return true; }catch(e){ return false; } }
function pj(s){ try{ return JSON.parse(s); }catch(e){ return null; } }
function isO(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
function bad(k){ return k==='__proto__'||k==='constructor'||k==='prototype'; }
function p2(n){ return (n<10?'0':'')+n; }
function dayOf(d){ return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()); }
function E(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function cloud(){ try{ return Store.mode==='cloud'&&Store.db&&Store.uid; }catch(e){ return false; } }
var DEV=rd('vocabuse.dev'); if(!DEV){ DEV=Math.random().toString(36).slice(2,8); wrt('vocabuse.dev',DEV); }

/* ---------- 資料 ---------- */
function blank(){ return {d:{},f:{},nm:{},w:{}}; }
function norm(a){ a=isO(a)?a:{}; ['d','f','nm','w'].forEach(function(k){ if(!isO(a[k])) a[k]={}; }); return a; }
var U=null, UP='', dirty=false, sT=0, seq=0;
function key(p){ return 'vocabuse.'+p; }
function cur(){
  var p=pid(); if(!p) return null;
  if(U&&UP===p) return U;
  save(); var o=pj(rd(key(p)))||{}; U={a:norm(o.a),l:Array.isArray(o.l)?o.l:[],others:null,pulled:false}; UP=p; last={place:'',t:0}; Q=null; dirty=false;
  day().o++; push('o',''); return U;
}
function save(){
  if(!U||!dirty) return; clearTimeout(sT); sT=0;
  if(U.l.length>LCAP) U.l.splice(0,U.l.length-LCAP);
  if(wrt(key(UP),JSON.stringify({a:U.a,l:U.l}))) dirty=false;
  else if(U.l.length>500){ U.l.splice(0,U.l.length>>1); if(wrt(key(UP),JSON.stringify({a:U.a,l:U.l}))) dirty=false; } /* 手機空間不夠：先丟舊的逐筆，累計留著 */
}
function touch(){ dirty=true; seq++; if(!sT) sT=setTimeout(function(){ sT=0; save(); },15000); }
function day(){ var k=dayOf(new Date()), d=U.a.d[k]; if(!d){ d=U.a.d[k]={s:0,o:0,n:0,q:0,p:{},h:{}}; var ks=Object.keys(U.a.d).sort(); while(ks.length>DCAP) delete U.a.d[ks.shift()]; } return d; }
function push(t,pl,k,x){ var r=[Math.floor(Date.now()/1000),t,pl]; if(k!=null) r.push(k); if(x!=null&&x!=='') r.push(x); U.l.push(r); touch(); }

/* ---------- 現在在哪一頁（代號；中文名見 pname） ---------- */
function shown(s){ var e=document.querySelector(s); return !!e&&!e.classList.contains('hidden')&&e.style.display!=='none'; }
function place(){
  try{
    if(shown('#picker')||document.querySelector('.whov')) return 'acct';
    if(document.querySelector('.lbh')) return 'rank';
    if(document.querySelector('.wmup-ov')) return 'research';
    if(shown('#sheet')) return 'card';
    if(document.querySelector('.wfbov')) return 'wfb';
    if(document.querySelector('.waov')) return 'walog';
    var h=(location.hash||'#dict').slice(1), b=h.split(/[\/?]/)[0]||'dict';
    if(b==='s'||b==='b') return 'block';
    if(b==='dict'){
      var top=window.__hub?__hub.top():'word';
      if(top==='write'){ var S=window.__wv&&__wv.state; if(S&&S.q) return 'dict.write.quiz'; return 'dict.write'+(S&&S.v&&S.v!=='home'?'.'+S.v:''); }
      return 'dict.'+top;
    }
    if(b==='drill'){ var d=window.__drill&&__drill.state&&__drill.state(); return d&&d.mode?'drill.'+d.mode:'drill'; }
    if(b==='practice'){ if(typeof session!=='undefined'&&session) return 'practice.quiz'; return 'practice'; }
    if(b==='battle'){ var g=window.__bt&&__bt.state&&__bt.state(); return g&&g.st?'battle.play':'battle'; }
    return b.slice(0,20);
  }catch(e){ return 'other'; }
}
var PN={acct:'帳號',rank:'排行榜',research:'研究資料',card:'單字卡',walog:'學習紀錄',wfb:'寫作批改','block':'字根字塊頁','dict.word':'字典','dict.phrase':'片語','dict.sets':'單字集','dict.write':'作文道場','dict.write.quiz':'作文練習','dict.notes':'筆記','dict.fav':'收藏','dict.review':'複習','drill':'練習中心','practice':'練習','practice.quiz':'練習（關卡）','battle':'對戰大廳','battle.play':'對戰中',fav:'收藏',today:'今天',blocks:'字塊',cards:'滑卡',words:'查字',warm:'首頁',dp:'今日句型',review:'複習清單',exam:'歷屆大題',stats:'統計',home:'設定',poly:'一字多義',other:'其他'};
var DN={lazy:'懶人複習',write:'作文快練',judge:'快速判斷',grid:'選認識的',e2c:'英翻中',c2e:'中翻英',cloze:'考題填空',spell:'拼字',match:'連連看',rows:'一排一排',order:'排句子',fill:'句子填字',coll:'字詞搭配','new':'認新字',freq:'高頻單字',point:'常見考點',boss:'魔王關'};
function pname(p){ if(PN[p]) return PN[p]; if(p.indexOf('drill.')===0) return '練習・'+(DN[p.slice(6)]||p.slice(6)); if(p.indexOf('dict.write.')===0) return '作文道場'; return p; }
API.pname=pname; API.place=place;
function hush(p){ return p==='acct'||p==='rank'||p==='research'||p.indexOf('battle')===0; }

/* ---------- 使用時間 ---------- */
var last={place:'',t:0}, act=Date.now(), tk=Date.now();
function tick(){
  var n=Date.now(), dt=n-tk; tk=n;
  if(document.hidden||n-act>IDLE||dt<=0||!cur()) return;
  dt=Math.min(dt,10000)/1000; var d=day(), p=last.place||place(), h=String(new Date().getHours()), r=function(x){ return Math.round(x*10)/10; };
  d.s=r(d.s+dt); d.p[p]=r((d.p[p]||0)+dt); d.h[h]=r((d.h[h]||0)+dt); touch();
}
function where(){ if(!cur()) return; var p=place(); if(p!==last.place){ tick(); last.place=p; push('v',p); } }
setInterval(function(){ tick(); if(!document.hidden) where(); },5000);
['pointerdown','keydown','touchstart','scroll','wheel'].forEach(function(t){ window.addEventListener(t,function(){ var n=Date.now(); if(n-act>IDLE) tk=n; act=n; },{capture:true,passive:true}); });
window.addEventListener('hashchange',function(){ setTimeout(where,60); });
document.addEventListener('visibilitychange',function(){
  if(document.hidden){ var n=Date.now(); if(U&&n-act<=IDLE){ var dt=Math.min(n-tk,10000)/1000; if(dt>0&&pid()===UP){ var d=day(), p=last.place||'other', h=String(new Date().getHours()); d.s+=dt; d.p[p]=(d.p[p]||0)+dt; d.h[h]=(d.h[h]||0)+dt; dirty=true; } } tk=n; commitQ(); hideAt=n; save(); push2(true); }
  else { tk=act=Date.now(); if(hideAt&&tk-hideAt>300000&&cur()){ day().o++; push('o',''); } hideAt=0; }
});
var hideAt=0;
window.addEventListener('pagehide',function(){ commitQ(); save(); });

/* ---------- 點擊 ---------- */
/* 這些屬性的值是「哪一顆按鈕」，可以記；其他屬性（字、索引、帳號 id…）只記屬性名 */
var VAL=/^(tab|top|a|dq|wdp|wa|wy|rv|xp|wmup|wvgo|wvsub|wvq|wvtab|mode|px|range|mnp|th|wsp|wsa|wgo|wtool|wpt|wq|scope|ns|lad|sync|wh|wac|wob|wpgo|hq|wst|wsk|wb|gs|sa|sp|xpg|wrs|rvgo|wpsec|wpseg|wfb|wpn|wfd|exq)$/;
function hit(t){
  var e=t&&t.nodeType===1?t:t&&t.parentElement, i=0;
  for(;e&&i<8&&e!==document.body;i++,e=e.parentElement){
    if(e.id==='main'||e.id==='sheet'||e.id==='sheetInner'||e.id==='app') return null;
    if(/^(BUTTON|A|SUMMARY|SELECT|INPUT|TEXTAREA|LABEL)$/.test(e.tagName)||e.getAttribute('role')==='button') return e;
    for(var k in e.dataset) if(k!=='wsdone'&&k!=='pane') return e;
    if(e.classList.contains('hlw')||e.classList.contains('lk')) return e;
  }
  return null;
}
function idOf(e){
  var ks=Object.keys(e.dataset), i, v;
  for(i=0;i<ks.length;i++) if(VAL.test(ks[i])){ v=String(e.dataset[ks[i]]||''); return ks[i]+(/^[A-Za-z][\w:.\-]{0,17}$/.test(v)?'='+v:''); }
  if(e.id&&/^[A-Za-z][\w-]{0,20}$/.test(e.id)) return '#'+e.id;
  if(ks.length) return ks[0];
  var c=(e.getAttribute('class')||'').split(/\s+/)[0]; return c?'.'+c.slice(0,20):e.tagName.toLowerCase();
}
function label(e){ if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) return ''; var s=(e.getAttribute('aria-label')||e.textContent||'').replace(/\s+/g,' ').trim(); return Array.from(s).slice(0,14).join(''); }
window.addEventListener('click',function(ev){
  try{
    if(!ev.isTrusted&&!API.test) return;
    var e=hit(ev.target); if(!e||!cur()) return;
    commitQ(); where();
    var p=place(), id=idOf(e), k=p+'>'+id, w=e.dataset.w||'', quiet=hush(p)||(/^#battle/.test(location.hash)&&!e.closest('#sheet'))||!!e.closest('#userChip,.lbh,.whov,#picker,.wfbit,.wfbex,.wfbs'), lb=quiet?'':label(e);
    if(w&&!/^[A-Za-z][A-Za-z' \-.]{0,40}$/.test(w)) w='';
    var d=day(); d.n++;
    var m=dayOf(new Date()).slice(0,7), f=U.a.f[m]||(U.a.f[m]={}); f[k]=(f[k]||0)+1;
    /* 按鈕名稱：同一顆按鈕上的字會變（選項、單字）就不留名字 */
    if(lb&&!w){ var nm=U.a.nm; if(nm[k]===undefined){ if(Object.keys(nm).length<NMCAP) nm[k]=lb; } else if(nm[k]!==lb&&nm[k]!==''&&id.indexOf('=')<0) nm[k]=''; }
    push('c',p,id,quiet?'':(w||lb));
    setTimeout(where,350);
  }catch(x){}
},true);

/* ---------- 搜尋 ---------- */
var Q=null;
function commitQ(){
  if(!Q) return; var q=Q; Q=null; clearTimeout(q.t);
  try{
    if(!cur()||q.pid!==UP) return; var s=q.el.isConnected?q.el.value:q.v; s=String(s||'').trim().slice(0,40)||q.v; if(!s) return;
    var L=U.l, z=L[L.length-1], n=0, seen={};
    [].forEach.call(document.querySelectorAll('#main [data-w]'),function(x){ var w=x.dataset.w; if(w&&!seen[w]){ seen[w]=1; n++; } });
    /* 還在打同一個字（中間沒點別的）：更新上一筆，不要 a、ab、abc 各記一次 */
    if(z&&z[1]==='q'&&Date.now()/1000-z[0]<20&&(s.indexOf(z[3])===0||z[3].indexOf(s)===0)){ if(s.length>=z[3].length||n>0){ z[0]=Math.floor(Date.now()/1000); z[3]=s; z[4]=n; touch(); } return; }
    day().q++; push('q',q.p,s,n);
  }catch(e){}
}
document.addEventListener('input',function(ev){
  var t=ev.target; if(!t||t.tagName!=='INPUT'||!(t.type==='search'||(t.closest&&t.closest('.search')))) return;
  var p=place(); if(hush(p)) return;
  if(Q&&Q.el!==t) commitQ(); if(Q) clearTimeout(Q.t);
  var v=t.value.trim().slice(0,40); if(!v){ Q=null; return; }
  Q={el:t,v:v,p:p,pid:pid(),t:setTimeout(commitQ,1500)};
},true);

/* ---------- 開了哪個字 ---------- */
function word(w){
  try{ if(!w||!cur()) return; w=String(w).slice(0,40); commitQ(); var W=U.a.w, n=Math.floor(Date.now()/1000), x=W[w]; if(bad(w)) return; W[w]=[(x?x[0]:0)+1,n];
    var ks=Object.keys(W); if(ks.length>WCAP){ ks.sort(function(a,b){ return W[a][1]-W[b][1]; }); ks.slice(0,200).forEach(function(k){ delete W[k]; }); }
    push('w',last.place||place(),w); setTimeout(where,60); }catch(e){}
}
try{ var _ow=openWord; openWord=function(l){ word(l); return _ow.apply(this,arguments); }; }catch(e){ console.error(e); }
try{ var _op=openPhrase; openPhrase=function(i){ try{ if(D.ph[i]) word('~'+(D.ph[i].p||D.ph[i].k)); }catch(e){} return _op.apply(this,arguments); }; }catch(e){ console.error(e); }

/* ---------- 累計存雲端（自己的私人資料夾） ---------- */
function ref(p){ return Store.docRef('use-'+String(p).replace(/[\/\s.#$\[\]]/g,'_').slice(0,60)); }
var pB=false, pT=0, pS=-1;
async function push2(hide){
  if(!U||pB||!cloud()||pid()!==UP) return; var n=Date.now(); if(U.pulled&&(pS===seq||n-pT<(hide?15000:60000))) return;
  pB=true; pT=n; var u=U, p=UP, s0=seq;
  try{
    var s=await ref(p).get();
    /* 快取可能是空的或舊的，拿來合併再寫回去會蓋掉其他裝置：放棄這次，等下再試 */
    if(s&&s.metadata&&s.metadata.fromCache){ pB=false; return; }
    var dv=s&&s.exists&&isO(s.data().dev)?s.data().dev:{};
    var o={}; for(var k in dv) if(k!==DEV&&!bad(k)&&isO(dv[k])) o[k]=norm(dv[k]);
    /* 裝置太多（常清瀏覽器資料）時，把最舊的併成一份 */
    var ks=Object.keys(o); if(ks.length>5){ var m=blank(); ks.forEach(function(k){ add(m,o[k]); }); o={old:m}; }
    /* 這支手機的本機紀錄不見了、雲端還有同裝置的舊資料：不會發生（裝置代號跟著一起清掉），所以本機一律為準 */
    u.others=o; u.pulled=true;
    var out=Object.assign({},o); out[DEV]=u.a;
    await ref(p).set({dev:JSON.parse(JSON.stringify(out)),ts:Date.now()}); if(U===u) pS=s0;
  }catch(e){ console.warn('wev',e&&e.message); }
  pB=false;
}
setInterval(function(){ if(!document.hidden&&cur()) push2(false); },20000);
/* 開站就先把雲端累計拉回來，研究同步和設定頁才不會只看到這一次的幾秒 */
[3000,8000,15000].forEach(function(ms){ setTimeout(function(){ if(cur()&&!U.pulled) push2(false); },ms); });

/* ---------- 相加（合併帳號、多裝置加總共用） ---------- */
function sumMap(a,b){ for(var k in (b||{})) if(!bad(k)) a[k]=Math.round(((+a[k]||0)+(+b[k]||0))*10)/10; return a; }
function add(a,b){
  norm(a); b=norm(b); var k;
  for(k in b.d) if(!bad(k)&&isO(b.d[k])){ var x=a.d[k]||(a.d[k]={s:0,o:0,n:0,q:0,p:{},h:{}}), y=b.d[k]; ['s','o','n','q'].forEach(function(f){ x[f]=Math.round(((+x[f]||0)+(+y[f]||0))*10)/10; }); x.p=sumMap(x.p||{},y.p); x.h=sumMap(x.h||{},y.h); }
  for(k in b.f) if(!bad(k)) a.f[k]=sumMap(a.f[k]||{},b.f[k]);
  for(k in b.nm) if(!bad(k)&&a.nm[k]===undefined) a.nm[k]=b.nm[k];
  for(k in b.w) if(!bad(k)&&Array.isArray(b.w[k])){ var w=a.w[k]||[0,0]; a.w[k]=[w[0]+(b.w[k][0]|0),Math.max(w[1],b.w[k][1]|0)]; }
  return a;
}
API.add=add;
/* 所有裝置加起來 */
function total(){ var t=blank(); if(!cur()) return t; var c=JSON.parse(JSON.stringify(U.a)); add(t,c); for(var k in (U.others||{})) add(t,U.others[k]); return t; }
API.total=total;
/* 給研究同步：各頁中文名一起帶，離線分析不用查程式 */
API.usage=function(){
  if(!cur()) return null; tick(); var t=total(), pn={}, d; for(d in t.d) for(var p in t.d[d].p) pn[p]=pname(p);
  return {v:1,device:DEV,devices:1+Object.keys(U.others||{}).length,all_devices:!!U.pulled,total:t,places:pn,events:U.l.slice()};
};
API.sig=function(){ return U?UP+'|'+seq:''; };
/* 合併帳號：讀來源（本機＋雲端） */
API.load=async function(p){
  var o=pj(rd(key(p))), a=o&&isO(o.a)?norm(o.a):null, t=blank(), any=false;
  if(cloud()){ var s=await ref(p).get(); if(s&&s.exists&&isO(s.data().dev)){ var dv=s.data().dev; for(var k in dv) if(!bad(k)&&isO(dv[k])&&!(k===DEV&&a)){ add(t,dv[k]); any=true; } } }
  if(a){ add(t,a); any=true; }
  return any?{a:t,l:o&&Array.isArray(o.l)?o.l:[]}:null;
};
API.merge=function(src){ if(!src||!cur()) return; add(U.a,src.a); U.l=(src.l||[]).concat(U.l).sort(function(x,y){ return x[0]-y[0]; }).slice(-LCAP); touch(); save(); };
API.flush=save; API.cloudSave=function(){ pT=0; if(U) U.pulled=false; return push2(true); };
/* 刪除帳號：這支手機和雲端的使用紀錄一起刪 */
try{ var _dp=deleteProfile; deleteProfile=async function(p){ try{ if(UP===p){ U=null; UP=''; dirty=false; } localStorage.removeItem(key(p)); if(cloud()) ref(p).delete().catch(function(){}); }catch(e){} return _dp.apply(this,arguments); }; }catch(e){}

/* ---------- 設定頁：自己看的使用時間 ---------- */
function mins(s){ s=Math.round(s/60); return s<60?s+' 分':Math.floor(s/60)+' 時 '+(s%60)+' 分'; }
API.today=function(){ if(!cur()) return ''; tick(); var d=total().d[dayOf(new Date())]; return '今天 '+mins(d?d.s:0); };
function bars(rows,fmt){ var mx=rows.length?rows[0][1]:1; return rows.map(function(r){ return '<div class="wsur"><span>'+E(r[0])+'</span><i><b style="width:'+Math.max(3,r[1]/mx*100).toFixed(1)+'%"></b></i><em>'+fmt(r[1])+'</em></div>'; }).join(''); }
API.html=function(){
  if(!cur()) return ''; var t=total(), now=new Date(), wk=[], sum=0, P={}, i;
  for(i=6;i>=0;i--){ var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i), x=t.d[dayOf(d)]||{s:0,p:{}}; wk.push([i?'日一二三四五六'[d.getDay()]:'今天',x.s]); sum+=x.s; for(var p in (x.p||{})){ var nm=pname(p); P[nm]=(P[nm]||0)+x.p[p]; } }
  var mx=Math.max.apply(null,wk.map(function(w){ return w[1]; }))||1, F={};
  Object.keys(t.f).sort().slice(-2).forEach(function(m){ for(var k in t.f[m]){ var lb=t.nm[k]; if(!lb) continue; var n=pname(k.split('>')[0])+'・'+lb; F[n]=(F[n]||0)+t.f[m][k]; } });
  var top=function(o,n){ return Object.keys(o).map(function(k){ return [k,o[k]]; }).sort(function(a,b){ return b[1]-a[1]; }).slice(0,n); };
  var h='<div class="wsuw">'+wk.map(function(w){ return '<div><em>'+(w[1]>=30?Math.round(w[1]/60):'')+'</em><i style="height:'+(w[1]?Math.max(3,Math.round(w[1]/mx*56)):1)+'px"></i><small>'+w[0]+'</small></div>'; }).join('')+'</div><div class="wsum">近 7 天共 '+mins(sum)+'（每天的數字是分鐘）</div>';
  var a=top(P,6), b=top(F,6);
  if(a.length) h+='<div class="wsut">最常待的地方</div>'+bars(a,function(s){ return s<60?Math.round(s)+' 秒':mins(s); });
  if(b.length) h+='<div class="wsut">最常按的按鈕（這兩個月）</div>'+bars(b,function(n){ return n+' 次'; });
  return h;
};
var st=document.createElement('style'); st.textContent=
 '.wsuw{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:92px}.wsuw>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px}.wsuw i{display:block;width:100%;max-width:26px;background:var(--pri);border-radius:5px 5px 2px 2px}.wsuw em{font-style:normal;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}.wsuw small{font-size:11px;color:var(--muted)}'
+'.wsum{font-size:12px;color:var(--muted)}.wsut{font-size:12.5px;font-weight:700;margin-top:4px}'
+'.wsur{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:8px;align-items:center;font-size:13px}.wsur span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wsur i{height:7px;border-radius:9px;background:var(--sunk);overflow:hidden}.wsur i b{display:block;height:100%;background:var(--pri);border-radius:9px}.wsur em{font-style:normal;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}';
document.head.appendChild(st);
setTimeout(where,800);
})();
