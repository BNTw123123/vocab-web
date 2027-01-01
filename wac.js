/* ===== wac.js（12-22）：帳號統整（由 wh.js 載入）=====
   問題：同一個人想換名字時，常常是「新增」一個新名字再刪掉舊的，或在還沒連上雲端時又建了一個；
         刪掉的帳號在對戰排行榜的那一筆沒有跟著清掉，所以看起來變成兩個人。
   ① 改名：id 不變，記改名時間 nt；總排行榜、對戰排行榜、研究資料的名字馬上一起換。
   ② 新增：已經有帳號時先問「改名字」還是「另外開一個」。
   ③ 刪除：兩個排行榜的那一筆一起清掉，並留記號（gone）讓別台裝置不會把它帶回來。
   ④ 合併：把另一個帳號（或同一個登入底下已沒有帳號的舊戰績）併進「目前登入的帳號」。
      合併前先備份（data/users/<uid>/bk-<目前>-<來源>-*，寫不進雲端就放手機 vocab.v1.bk.*）；來源的原始資料不刪。
      所有本機改動在同一個 tick 內做完，中途關掉不會只併一半，也不會重複相加。
   ⑤ 對戰排行榜：同一個登入＋同一個名字只顯示一列。
   其他檔案新增「每帳號一份」的資料時，請加進 mergeKeys()。類名／屬性前綴 wac。 */
(function(){
'use strict';
if(window.__wac) return; window.__wac={};
var NS='vocab.v1.';
function $(s,r){ return (r||document).querySelector(s); }
function E(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function say(t){ try{ toast(t); }catch(_){} }
function pj(s){ try{ return JSON.parse(s); }catch(_){ return null; } }
function raw(k){ try{ return localStorage.getItem(k); }catch(_){ return null; } }
function cloud(){ return typeof Store!=='undefined'&&Store.mode==='cloud'&&Store.db&&Store.uid; }
function cur(){ try{ return currentProfile; }catch(_){ return null; } }
function key(pid){ return String(pid).replace(/[\/\s.#$\[\]]/g,'_').slice(0,60); }
function nk(n){ return String(n==null?'':n).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,'').trim().toLowerCase(); }
function timeout(p,ms){ return Promise.race([p,new Promise(function(_,j){ setTimeout(function(){ j(new Error('timeout')); },ms||12000); })]); }
function isObj(x){ return !!x&&typeof x==='object'&&!Array.isArray(x); }
function bad(k){ return k==='__proto__'||k==='constructor'||k==='prototype'; }
function goneNow(id){ var g=window.__acctGoneMap?__acctGoneMap():{}; return g[id]&&!g[id].rv?g[id]:null; }

/* ---------- 合併規則（純函式） ---------- */
/* 字的紀錄 [0狀態,1看過,2對,3錯,4到期,5間隔,6係數,7上次看,8星號,9連對,10答對天數,11上次對,12自評,13破功,14剛答錯]
   次數相加；熟悉度取高的；到期日取早的（兩邊說法不同時早一點複習就會校正） */
function addWord(a,b){
  if(!a) return b.slice(); if(!b) return a.slice();
  var n=function(r,i){ return r[i]|0; }, hi=n(a,0)!==n(b,0)?(n(a,0)>n(b,0)?a:b):(n(a,5)>=n(b,5)?a:b), late=n(a,7)>=n(b,7)?a:b, o=hi.slice();
  for(var i=0;i<9;i++) if(o[i]==null) o[i]=i===6?250:0;
  o[1]=n(a,1)+n(b,1); o[2]=n(a,2)+n(b,2); o[3]=n(a,3)+n(b,3);
  o[4]=n(a,4)&&n(b,4)?Math.min(n(a,4),n(b,4)):(n(a,4)||n(b,4)); o[7]=Math.max(n(a,7),n(b,7)); o[8]=n(a,8)||n(b,8)?1:0;
  if(a.length>9||b.length>9){ o[9]=Math.max(n(a,9),n(b,9)); o[10]=Math.max(n(a,10),n(b,10)); o[11]=Math.max(n(a,11),n(b,11)); o[12]=n(hi,12); o[13]=Math.max(n(a,13),n(b,13)); o[14]=n(late,14); }
  if(a.length>15||b.length>15){ o[15]=Math.max(n(a,15),n(b,15)); o[16]=Math.max(n(a,16),n(b,16)); o[17]=Math.max(n(a,17),n(b,17)); }
  if(a.length>18||b.length>18) o[18]=Math.min(n(a,18),n(b,18)); /* 只要一邊還沒照新規則審過，合併後重審 */
  if(a.length>19||b.length>19){ o[19]=n(a,19)|n(b,19); o[20]=Math.max(n(a,20),n(b,20)); o[21]=Math.max(n(a,21),n(b,21)); }
  if(a.length>22||b.length>22){ o[22]=Math.max(n(a,22),n(b,22)); o[23]=Math.max(n(a,23),n(b,23)); }
  if(a.length>24||b.length>24){ o[24]=n(late,24); o[25]=late[25]||0; if(o[24]){ o[0]=1; o[12]=0; } }
  return o;
}
function newer(a,b){ if(!a) return b; if(!b) return a; return (b[1]||0)>(a[1]||0)||((b[1]||0)===(a[1]||0)&&(b[7]||0)>(a[7]||0))?b:a; } /* 同一個帳號的兩份副本 */
function addMap(a,b){ var o=Object.assign({},a||{}); for(var k in (b||{})) if(!bad(k)) o[k]=(+o[k]||0)+(+b[k]||0); return o; }
function maxMap(a,b){ var o=Object.assign({},a||{}); for(var k in (b||{})) if(!bad(k)) o[k]=Math.max(+o[k]||0,+b[k]||0); return o; }
function maxDeep(a,b){ if(typeof a==='number'&&typeof b==='number') return Math.max(a,b); if(isObj(a)&&isObj(b)){ var o=Object.assign({},a); for(var k in b) if(!bad(k)) o[k]=k in a?maxDeep(a[k],b[k]):b[k]; return o; } return a==null?b:a; }
function dayAdd(x,y){ var o=Object.assign({},x||{}); ['n','r','c','x','k','u'].forEach(function(f){ o[f]=(o[f]||0)+((y||{})[f]||0); }); if(!o.plan&&y&&y.plan) o.plan=y.plan; return o; }
function normWy(o){ o=isObj(o)?o:{}; if(typeof o.w==='number'||(o.w==null&&typeof o.l==='number')) o={w:o.w?{'tug.mix':o.w|0}:{},l:o.l?{'tug.mix':o.l|0}:{},st:o.st|0,best:o.best|0}; return {w:isObj(o.w)?o.w:{},l:isObj(o.l)?o.l:{},st:o.st|0,best:o.best|0}; }
function addWy(a,b){ a=normWy(a); b=normWy(b); return {w:addMap(a.w,b.w),l:addMap(a.l,b.l),st:a.st,best:Math.max(a.best,b.best)}; }
function sum(m){ var s=0; for(var k in (m||{})) s+=m[k]|0; return s; }
function addPg(a,b){ /* 直接改 a（練習頁拿著同一個物件） */
  if(!isObj(b)) return a;
  a.tx=(a.tx||0)+(b.tx||0);
  ['xp','cor','pl'].forEach(function(k){ a[k]=addMap(a[k],b[k]); });
  ['st','best'].forEach(function(k){ a[k]=maxMap(a[k],b[k]); });
  ['clr','box','uc'].forEach(function(k){ a[k]=maxDeep(a[k]||{},b[k]||{}); });
  for(var k in b) if(!bad(k)&&k!=='g'&&!(k in a)) a[k]=b[k]; /* g＝經驗值帳本，存檔時由 wr.js 依 tx、xp 重算 */
  return a;
}
function joinList(a,b,id,cap,asc){ var s={}, o=[]; (a||[]).concat(b||[]).forEach(function(x){ var i=x&&id(x); if(i==null||s[i]) return; s[i]=1; o.push(x); }); o.sort(function(x,y){ var p=x.t!=null?x.t:x[0], q=y.t!=null?y.t:y[0]; return asc?p-q:q-p; }); return cap&&o.length>cap?(asc?o.slice(-cap):o.slice(0,cap)):o; }
function addCh(a,b){ var o=Object.assign({},a||{}); for(var k in (b||{})){ if(bad(k)||!Array.isArray(b[k])) continue; var x=Array.isArray(o[k])?o[k]:[0,0]; o[k]=b[k].map(function(v,i){ return (+x[i]||0)+(+v||0); }); } return o; }
function addWa(a,b){ a=isObj(a)?a:{}; b=isObj(b)?b:{}; var o=Object.assign({},b,a), i=Object.assign({},a.i||{}); for(var k in (b.i||{})){ if(bad(k)) continue; var x=i[k], y=b.i[k]; if(!x||(y[0]||0)>(x[0]||0)||((y[0]||0)===(x[0]||0)&&(y[4]||0)>(x[4]||0))) i[k]=y; } o.i=i; var dd=Object.assign({},a.d||{}), mx=function(p,q){ p=p||[]; q=q||[]; return [0,1,2].slice(0,Math.max(p.length,q.length)).map(function(j){ return Math.max(+p[j]||0,+q[j]||0); }); }; for(var g in (b.d||{})){ if(bad(g)||!isObj(b.d[g])) continue; var u=dd[g]=Object.assign({},dd[g]||{}), z=b.d[g]; ['b','p','w'].forEach(function(s){ if(z[s]) u[s]=mx(u[s],z[s]); }); if(isObj(z.k)){ u.k=Object.assign({},u.k||{}); for(var q in z.k) if(!bad(q)) u.k[q]=mx(u.k[q],z.k[q]); } } o.d=dd; o.x=Object.assign({},b.x||{},a.x||{}); o.log=joinList(a.log,b.log,function(v){ return v[0]+'|'+v[1]+'|'+v[3]; },1500,true); return o; }
window.__wac.rules={addWord:addWord,addWy:addWy,addPg:addPg,addWa:addWa,addCh:addCh};

/* ---------- 讀來源帳號 ---------- */
async function cloudLs(){ var m={}; if(!cloud()) return m; var ss=await timeout(Promise.all([Store.docRef('ls').get()]),15000); ss.forEach(function(s){ if(s.exists) (s.data().a||[]).forEach(function(p){ m[p[0]]=p[1]; }); }); return m; }
async function loadSrc(pid){
  var rec={}, log={}, i, k;
  for(i=0;i<SHARDS.length;i++){ var w=pj(raw(NS+pid+'.'+i)); if(isObj(w)) for(k in w) if(!bad(k)&&Array.isArray(w[k])) rec[k]=w[k]; }
  var lg=pj(raw(NS+pid+'.log')); if(isObj(lg)) log=lg;
  var cl={};
  if(cloud()){
    var names=SHARDS.map(function(_,j){ return 'p-'+pid+'-'+j; }).concat(['p-'+pid+'-log']);
    var ss=await timeout(Promise.all(names.map(function(n){ return Store.docRef(n).get(); })),15000);
    ss.forEach(function(s,j){ if(!s.exists) return; var d=s.data(); if(j<SHARDS.length){ for(var q in (d.w||{})) if(!bad(q)) rec[q]=newer(rec[q],d.w[q]); } else for(var y in (d.days||{})) if(!bad(y)) log[y]=log[y]?maxMap(log[y],d.days[y]):d.days[y]; });
    cl=await cloudLs();
  }
  var get=function(n){ var a=pj(lsGet(n+pid)), b=pj(cl[n+pid]); return {a:a,b:b,one:a==null?b:a}; };
  var pgv=get('vocab.pg.'), wy=get('vocab.wy.rec.'), ch=get('vocab.wy.ch.'), hs=get('vocab.wy.hs.');
  return {pid:pid,rec:rec,log:log,
    pg:isObj(pgv.a)||isObj(pgv.b)?maxDeep(pgv.a||pgv.b,pgv.b||pgv.a):null, wy:normWy(wy.one), ch:isObj(ch.one)?ch.one:null, hs:isObj(hs.a)||isObj(hs.b)?maxMap(hs.a||{},hs.b||{}):null,
    hist:get('vocab.hist.').one, hl:get('vocab.hl.').one, wyh:get('vocab.wy.hist.').one, plog:get('vocab.plog.').one, wa:get('vocab.wa.').one, dp:get('vocab.dp.').one, upf:get('vocab.upf.').one, wrx:get('vocab.wrx.'), wfd:get('vocab.wfd.'), wpin:get('vocab.wpin.').one, ufav:get('vocab.ufav.').one, ex:get('vocab.ex.').one, art:get('vocab.artlog.').one, sq:get('vocab.sq.').one, av:get('vocab.wy.av.').one, al:pj(raw('vocab.up.al.'+pid)), use:window.__wev?await timeout(__wev.load(pid),15000).catch(function(){ return null; }):null};
}
/* 排行榜文件裡自己那兩筆 */
async function ownDoc(col){ if(!cloud()) return null; var s=await timeout(Store.db.doc(col+'/'+Store.uid).get()); var d=s&&s.exists?s.data():null; return d&&isObj(d.p)?d:null; }
var Q=Promise.resolve();
function editOwn(col,fn){ Q=Q.then(async function(){ if(!cloud()) return; var d=await ownDoc(col), p=Object.assign({},d&&d.p); if(fn(p)===false) return; await timeout(Store.db.doc(col+'/'+Store.uid).set({p:p,ts:Date.now()})); }).catch(function(e){ console.warn('wac',col,e&&e.message); }); return Q; }

/* ---------- 備份 ---------- */
async function backup(src,meta){
  var T=cur().id, id='bk-'+key(T)+'-'+key(src.pid), ls={};
  for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(k&&/^vocab\./.test(k)&&(k.slice(-T.length-1)==='.'+T||k.slice(-src.pid.length-1)==='.'+src.pid)&&k.indexOf('vocab.v1.bk')!==0) ls[k]=raw(k); }
  var rec=JSON.parse(JSON.stringify(Store.rec)), log=JSON.parse(JSON.stringify(Store.log));
  var head={v:1,at:Date.now(),into:JSON.parse(JSON.stringify(cur())),from:meta,log:log,srcLog:src.log};
  if(cloud()){
    try{
      for(var j=0;j<SHARDS.length;j++){ var w={}; for(var l in rec) if(Store.shardOf(l)===j) w[l]=rec[l]; await timeout(Store.docRef(id+'-'+j).set({w:w}),15000); }
      var ent=Object.keys(ls).filter(function(k){ return k.indexOf(NS)!==0; }).map(function(k){ return [k,ls[k]]; }), part=[], size=0, n=0;
      for(var e=0;e<=ent.length;e++){ if(e===ent.length||size+ent[e][1].length>250000){ if(part.length){ await timeout(Store.docRef(id+'-ls'+n).set({a:part}),15000); n++; } part=[]; size=0; } if(e<ent.length){ part.push(ent[e]); size+=ent[e][1].length; } }
      head.ls=n; await timeout(Store.docRef(id+'-meta').set(head),15000);
      return 'cloud';
    }catch(err){ console.warn('wac backup',err&&err.message); }
  }
  try{ localStorage.setItem(NS+'bk.'+T+'.'+src.pid,JSON.stringify({head:head,rec:rec,srcRec:src.rec,ls:ls})); return 'local'; }catch(_){ throw new Error('備份存不進去，所以沒有合併'); }
}

/* ---------- 合併 ---------- */
function setJ(k,v){ lsSet(k,JSON.stringify(v)); }
function mergeKeys(src,T){
  var h;
  if(src.pg&&window.__pg){ var p=__pg.pg(); addPg(p,src.pg); try{ p.lvSeen=__pg.lvInfo(p.tx||0).L; }catch(_){} __pg.save(true); }
  setJ('vocab.wy.rec.'+T,addWy(pj(lsGet('vocab.wy.rec.'+T)),src.wy));
  if(src.ch) setJ('vocab.wy.ch.'+T,addCh(pj(lsGet('vocab.wy.ch.'+T)),src.ch));
  if(isObj(src.hs)) setJ('vocab.wy.hs.'+T,maxMap(pj(lsGet('vocab.wy.hs.'+T))||{},src.hs)); /* 投籃各難度最高分：取高的 */
  if(src.av!=null&&lsGet('vocab.wy.av.'+T)==null) setJ('vocab.wy.av.'+T,src.av);
  if(Array.isArray(src.hist)){ h=joinList((pj(lsGet('vocab.hist.'+T))||[]).map(function(x){ return {t:x[1],x:x}; }),src.hist.map(function(x){ return {t:x[1],x:x}; }),function(v){ return v.x[0]; }); setJ('vocab.hist.'+T,h.map(function(v){ return v.x; })); }
  if(isObj(src.hl)){ h=pj(lsGet('vocab.hl.'+T))||{}; for(var k in src.hl) if(!bad(k)&&(!h[k]||(src.hl[k].t||0)>(h[k].t||0))) h[k]=src.hl[k]; setJ('vocab.hl.'+T,h); }
  if(Array.isArray(src.wyh)) setJ('vocab.wy.hist.'+T,joinList(pj(lsGet('vocab.wy.hist.'+T)),src.wyh,function(v){ return v.t; },40));
  if(Array.isArray(src.plog)){ h=pj(lsGet('vocab.plog.'+T))||[]; var asc=h.length>1?h[0].t<h[h.length-1].t:(src.plog.length>1&&src.plog[0].t<src.plog[src.plog.length-1].t); setJ('vocab.plog.'+T,joinList(h,src.plog,function(v){ return v.t+'|'+v.m; },0,asc)); }
  if(Array.isArray(src.art)) setJ('vocab.artlog.'+T,joinList(pj(lsGet('vocab.artlog.'+T)),src.art,function(v){ return v.t; },40));
  if(Array.isArray(src.sq)) setJ('vocab.sq.'+T,joinList(pj(lsGet('vocab.sq.'+T)),src.sq,function(v){ return v[0]; },40));
  if(isObj(src.dp)&&window.__wdp) setJ('vocab.dp.'+T,__wdp.merge(pj(lsGet('vocab.dp.'+T)),src.dp));
  var wx=src.wrx||{}; if((Array.isArray(wx.a)||Array.isArray(wx.b))&&window.__wfb) setJ('vocab.wrx.'+T,__wfb.merge(pj(lsGet('vocab.wrx.'+T)),__wfb.merge(wx.a,wx.b)));
  var fd=src.wfd||{}; if((Array.isArray(fd.a)||Array.isArray(fd.b))&&window.__wfd) setJ('vocab.wfd.'+T,__wfd.merge(pj(lsGet('vocab.wfd.'+T)),__wfd.merge(fd.a,fd.b)));
  if(isObj(src.ufav)){ var uf=pj(lsGet('vocab.ufav.'+T))||{}; for(var uk in src.ufav) if(!bad(uk)&&src.ufav[uk]&&(!uf[uk]||(src.ufav[uk].ts||0)>(uf[uk].ts||0))) uf[uk]=src.ufav[uk]; setJ('vocab.ufav.'+T,uf); }
  if(isObj(src.ex)&&window.__wex) setJ('vocab.ex.'+T,__wex.merge(pj(lsGet('vocab.ex.'+T)),src.ex));
  if(isObj(src.wpin)&&window.__wpin) setJ('vocab.wpin.'+T,__wpin.merge(pj(lsGet('vocab.wpin.'+T)),src.wpin));
  if(isObj(src.upf)&&window.__wup) setJ('vocab.upf.'+T,__wup.merge(pj(lsGet('vocab.upf.'+T)),src.upf));
  if(isObj(src.wa)) setJ('vocab.wa.'+T,addWa(pj(lsGet('vocab.wa.'+T)),src.wa));
  if(src.use&&window.__wev) __wev.merge(src.use);
  if(Array.isArray(src.al)&&window.__wmup&&__wmup.alLoad){ var A=__wmup.alLoad(), m=joinList(A,src.al,function(v){ return v[0]+'|'+v[1]+'|'+v[3]; },6000,true); A.splice(0,A.length); m.forEach(function(x){ A.push(x); }); try{ localStorage.setItem('vocab.up.al.'+T,JSON.stringify(A)); }catch(_){} }
}
var busy=false;
/* c＝候選：{pid,name,live,board:{n,w,l}|null,only:'battle'|undefined} */
async function merge(c,src){
  if(busy) throw new Error('正在合併，等一下'); var P=cur(); if(!P||c.pid===P.id) throw new Error('不能併到自己');
  if(Store.pid!==P.id) throw new Error('帳號還在載入，等一下再試');
  busy=true;
  try{
    var g=null; if(cloud()){ var s0=await timeout(Store.docRef('profiles').get(),15000); g=s0.exists&&s0.data().gone; if(window.__acctGoneMap) __acctGoneMap(g); }
    if(goneNow(c.pid)&&(c.live||goneNow(c.pid).to)){ __acctGone(c.pid,goneNow(c.pid)); throw new Error('這個帳號在別台裝置已經處理過了，重新整理就會更新'); }
    if(!src) src=await loadSrc(c.pid);
    /* 對戰場次：手機紀錄與排行榜上的那筆是同一份，取大的；再加進現在的帳號 */
    var wb=await ownDoc('wyboard2').catch(function(){ if(c.board) throw new Error('連不上排行榜，等一下再試'); return null; });
    var bs=wb&&wb.p[key(c.pid)]||c.board, bt=wb&&wb.p[key(P.id)];
    if(bs){ src.wy.w=maxMap(src.wy.w,bs.w); src.wy.l=maxMap(src.wy.l,bs.l); }
    if(c.only==='battle') src={pid:c.pid,rec:{},log:{},pg:null,wy:src.wy,ch:null};
    await backup(src,{id:c.pid,name:c.name,live:!!c.live,board:bs||null});
    if(cur()!==P||Store.pid!==P.id) throw new Error('帳號換掉了，沒有合併');
    /* ↓↓ 從這裡到下一個 await 之前一次做完 ↓↓ */
    if(bt){ var m0=normWy(pj(lsGet('vocab.wy.rec.'+P.id))); m0.w=maxMap(m0.w,bt.w); m0.l=maxMap(m0.l,bt.l); setJ('vocab.wy.rec.'+P.id,m0); }
    var nw=0; Object.keys(src.rec).forEach(function(l){ if(!Store.rec[l]) nw++; Store.rec[l]=addWord(Store.rec[l],src.rec[l]); Store.touch(l); });
    Object.keys(src.log).forEach(function(d){ if(!bad(d)) Store.log[d]=Store.log[d]?dayAdd(Store.log[d],src.log[d]):Object.assign({},src.log[d]); }); if(Object.keys(src.log).length) Store.touchLog();
    mergeKeys(src,P.id);
    var sp=Store.profiles.find(function(x){ return x.id===c.pid; }); if(sp){ P.pref=Object.assign({},sp.pref||{},P.pref||{}); if(!P.lb&&sp.lb) P.lb=sp.lb; if(sp.created&&(!P.created||sp.created<P.created)) P.created=sp.created; }
    P.mg=(P.mg||[]).concat([{id:c.pid,n:c.name,t:Date.now()}]).slice(-20);
    if(nk(c.name)&&nk(c.name)!==nk(P.name)) P.nm=(P.nm||[]).filter(function(x){ return x!==c.name; }).concat([c.name]).slice(-10);
    delete P.of;
    __acctGone(c.pid,c.only==='battle'?{t:Date.now(),to:P.id,battle:1}:{t:Date.now(),to:P.id});
    var my=normWy(pj(lsGet('vocab.wy.rec.'+P.id)));
    var saving=Store.saveProfiles();
    /* ↑↑ 本機已完整；以下是雲端 ↑↑ */
    try{ updateProfileStat(); }catch(_){}
    await Store.flush(); await saving;
    await editOwn('wyboard2',function(p){ var o=p[key(c.pid)], t=p[key(P.id)]; delete p[key(c.pid)]; var hs=maxMap(maxMap((o&&o.hs)||{},(t&&t.hs)||{}),pj(lsGet('vocab.wy.hs.'+P.id))||{}); if(sum(my.w)+sum(my.l)+sum(hs)){ var av=t?t.av:(o?o.av:0); p[key(P.id)]=Object.assign({},t||{},{n:shown(P.name),av:av|0,w:my.w,l:my.l,hs:hs,ts:Date.now()}); } });
    await editOwn('board2',function(p){ if(!p[key(c.pid)]) return false; delete p[key(c.pid)]; });
    try{ if(window.__board) __board.publish(true); }catch(_){}
    refreshBoard();
    return {words:Object.keys(src.rec).length,fresh:nw,wy:sum(src.wy.w)+sum(src.wy.l)};
  } finally{ busy=false; }
}
function shown(n){ return String(n||'我').slice(0,12); }
function refreshBoard(){ try{ var B=__bt.board; B.force=true; B.load(); }catch(_){} }
window.__wac.merge=merge; window.__wac.loadSrc=loadSrc;

/* ---------- 找出可以併的 ---------- */
function ignored(id){ var P=cur(); return !!(P&&P.ig&&P.ig.indexOf(id)>=0)||Store.profiles.some(function(x){ return x.ig&&x.ig.indexOf(id)>=0; }); }
async function candidates(){
  var P=cur(), out=[], have={}; if(!P) return out;
  var wb=null; try{ wb=await ownDoc('wyboard2'); }catch(_){}
  var bp=wb?wb.p:{};
  Store.profiles.forEach(function(x){ have[key(x.id)]=1; if(x.id!==P.id) out.push({pid:x.id,name:x.name,live:true,color:x.color,stat:x.stat,board:bp[key(x.id)]||null}); });
  Object.keys(bp).forEach(function(k){ if(have[k]||bad(k)||!isObj(bp[k])) return; var g=goneNow(k); if(g&&g.to) return; have[k]=1; out.push({pid:k,name:String(bp[k].n||'?'),live:false,board:bp[k]}); });
  return out;
}
window.__wac.candidates=candidates;

/* ---------- 面板（沿用 wh.js 的樣式） ---------- */
function overlay(h){ var o=document.createElement('div'); o.className='whov wacov'; o.innerHTML='<div class="whsh">'+h+'</div>'; o.addEventListener('click',function(e){ if(e.target===o&&!busy&&!o.__lock) o.remove(); }); document.body.appendChild(o); return o; }
function bd(b){ return b?'對戰 '+sum(b.w)+' 勝 '+sum(b.l)+' 敗':''; }
function subOf(c){ return [c.stat&&c.stat.k?'熟悉 '+c.stat.k+' 字':'',bd(c.board),c.live?'':'以前的名字'].filter(Boolean).join('・')||'還沒有紀錄'; }
function face(c){ return avatarHTML({name:c.name,color:c.color||'#8D9A96'}); }
async function openList(){
  var o=overlay('<div class="whmsg">讀取中…</div>'), L=await candidates(), P=cur(); if(!o.isConnected) return;
  $('.whsh',o).innerHTML='<div class="whmsg"><b>合併帳號</b><br>選一個，把它的紀錄併進「'+E(P.name)+'」。</div>'
    +(L.length?L.map(function(c,i){ return '<button class="whrow" data-wac="'+i+'">'+face(c)+'<span>'+E(c.name)+'<small>'+E(subOf(c))+'</small></span></button>'; }).join(''):'<div class="whmsg">這個登入底下沒有其他帳號。</div>')
    +'<div class="whbtns"><button class="whbtn" data-wac="x">關閉</button></div>';
  o.addEventListener('click',function(e){ var b=e.target.closest('[data-wac]'); if(!b) return; o.remove(); if(b.dataset.wac!=='x') openConfirm(L[+b.dataset.wac]); });
}
async function openConfirm(c){
  var P=cur(), o=overlay('<div class="whmsg">讀取「'+E(c.name)+'」的紀錄…</div>'), src;
  try{ src=await loadSrc(c.pid); }catch(e){ $('.whsh',o).innerHTML='<div class="whmsg">現在讀不到這個帳號的紀錄，等網路穩定再試一次。</div>'; return; }
  if(!o.isConnected) return;
  var ks=Object.keys(src.rec), both=ks.filter(function(l){ return Store.rec[l]; }).length, now=0; try{ now=__pg.pg().tx||0; }catch(_){}
  var b=c.board||src.wy, li=[];
  if(ks.length) li.push(ks.length+' 個字的紀錄'+(both?'（其中 '+both+' 個兩邊都有，次數相加、熟悉度取高的）':''));
  if(src.pg&&src.pg.tx) li.push('經驗值 '+now+' ＋ '+src.pg.tx+' ＝ '+(now+src.pg.tx)+' ⚡');
  if(sum(b.w)+sum(b.l)) li.push(bd(b));
  if(!li.length) li.push('沒有學習紀錄，只會把這個帳號收掉');
  $('.whsh',o).innerHTML='<div class="whid">'+face(c)+'<span class="whi">→</span>'+avatarHTML(P)+'</div><div class="whmsg"><b>把「'+E(c.name)+'」併進「'+E(P.name)+'」？</b><ul style="margin:8px 0;padding-left:20px">'+li.map(function(x){ return '<li>'+E(x)+'</li>'; }).join('')+'</ul>名字會是「'+E(P.name)+'」，「'+E(c.name)+'」不再出現。合併前會先自動備份。如果那是另一個人在用的，請不要合併。</div><div class="whbtns"><button class="whbtn" data-wac="x">先不要</button><button class="whbtn pri" data-wac="ok">合併</button></div>';
  o.addEventListener('click',async function(e){
    var t=e.target.closest('[data-wac]'); if(!t||o.__lock) return; if(t.dataset.wac==='x'){ o.remove(); return; }
    o.__lock=1; $('.whsh',o).innerHTML='<div class="whmsg">備份並合併中，先不要關掉…</div>';
    try{ var r=await merge(c); $('.whsh',o).innerHTML='<div class="whmsg"><b>合併好了 ✓</b><br>現在都在「'+E(P.name)+'」底下。</div><div class="whbtns"><button class="whbtn pri" data-wacr="1">完成</button></div>'; $('[data-wacr]',o).onclick=function(){ location.reload(); }; }
    catch(err){ o.__lock=0; $('.whsh',o).innerHTML='<div class="whmsg"><b>沒有合併</b><br>'+E(err&&/[\u4e00-\u9fff]/.test(err.message||'')?err.message:'網路不穩，資料都沒有動，等一下再試。')+'</div><div class="whbtns"><button class="whbtn" data-wac="x">關閉</button></div>'; }
  });
}
window.__wac.open=openList; window.__wac.confirm=openConfirm;

/* 帳號面板多一列「合併帳號」 */
new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){
  if(n.nodeType!==1||!n.classList.contains('whov')||n.classList.contains('wacov')) return;
  var r=n.querySelector('[data-wh="rename"]'); if(!r) return;
  candidates().then(function(L){ if(!L.length||!n.isConnected||n.querySelector('[data-wacm]')) return;
    var b=document.createElement('button'); b.className='whrow'; b.setAttribute('data-wacm','1'); b.innerHTML='<span class="whi">🔗</span><span>合併帳號<small>把另一個名字的紀錄併進來</small></span>'; b.onclick=function(e){ e.stopPropagation(); n.remove(); openList(); }; r.insertAdjacentElement('afterend',b); }).catch(function(){});
}); }); }).observe(document.body,{childList:true});

/* ---------- ① 改名 ---------- */
function rename(p,nn){
  var old=p.name, now=Date.now();
  [p,Store.profiles.find(function(x){ return x.id===p.id; })].forEach(function(x){ if(!x) return; x.name=nn; x.nt=now; x.rn=new Date().toLocaleDateString('sv'); if(x.nm===undefined||x.nm.indexOf(old)<0) x.nm=(x.nm||[]).concat([old]).slice(-10); });
  try{ Store.saveProfiles(); }catch(_){}
  spread(p);
}
function spread(p){ /* 其他地方的名字一起換 */
  var on=cur()&&cur().id===p.id;
  if(on){ var chip=$('#userChip'); if(chip) chip.innerHTML=avatarHTML(p)+'<span>'+E(p.name)+'</span>'; }
  editOwn('wyboard2',function(d){ var e=d[key(p.id)]; if(!e||e.n===shown(p.name)) return false; d[key(p.id)]=Object.assign({},e,{n:shown(p.name)}); }).then(refreshBoard);
  if(on){ try{ if(window.__board) __board.publish(true); }catch(_){} try{ if(window.__wmup) __wmup.syncNow(true); }catch(_){} try{ if(curHash!=='battle') route(); }catch(_){} }
  else editOwn('board2',function(d){ var e=d[key(p.id)]; if(!e||e.n===shown(p.name)) return false; d[key(p.id)]=Object.assign({},e,{n:shown(p.name)}); });
}
window.__wac.rename=rename;

/* ---------- ② 新增帳號前先問 ---------- */
try{
  var _cp=createProfile;
  createProfile=async function(){
    var inp=$('#newName'), nn=((inp&&inp.value)||'').trim().replace(/\s+/g,' '), self=this, args=arguments;
    var go=async function(){ var off=Store.mode!=='cloud', b4=Store.profiles.length; await _cp.apply(self,args); var p=cur(); if(off&&p&&Store.profiles.length>b4){ p.of=1; Store.saveProfiles(); } };
    if(!nn||!Store.profiles.length) return go();
    var same=Store.profiles.find(function(x){ return nk(x.name)===nk(nn); });
    if(same){ say('已經有「'+same.name+'」了，直接進去'); return enterProfile(same.id); }
    var P=cur()&&Store.profiles.some(function(x){ return x.id===cur().id; })?cur():(Store.profiles.find(function(x){ return x.id===Store.last; })||Store.profiles[0]);
    var can=P.rn!==new Date().toLocaleDateString('sv');
    var o=overlay('<div class="whmsg"><b>你是要換名字嗎？</b><br>換名字會留著原本的紀錄；另外開一個會從零開始，排行榜上也會是兩個人。</div>'
      +'<button class="whrow" data-wac="rn"'+(can?'':' disabled')+'><span class="whi">✏️</span><span>把「'+E(P.name)+'」改名成「'+E(nn)+'」<small>'+(can?'紀錄、經驗值、對戰場次都留著':'今天已經改過名字，明天再改')+'</small></span></button>'
      +'<button class="whrow" data-wac="new"><span class="whi">➕</span><span>另外開「'+E(nn)+'」<small>給另一個人用，從零開始</small></span></button>'
      +'<div class="whbtns"><button class="whbtn" data-wac="x">取消</button></div>');
    o.addEventListener('click',function(e){ var b=e.target.closest('[data-wac]'); if(!b||b.disabled) return; o.remove(); if(b.dataset.wac==='rn'){ rename(P,nn); say('已改名為「'+nn+'」，紀錄都還在'); enterProfile(P.id); } else if(b.dataset.wac==='new') go(); });
  };
}catch(e){ console.error(e); }

/* ---------- ③ 刪除：排行榜一起清 ---------- */
try{
  var _dp=deleteProfile;
  deleteProfile=async function(pid){
    if(window.__acctGone) __acctGone(pid,{t:Date.now()});
    var r=await _dp.apply(this,arguments), rm=function(p){ if(!p[key(pid)]) return false; delete p[key(pid)]; };
    editOwn('wyboard2',rm).then(refreshBoard); editOwn('board2',rm);
    return r;
  };
}catch(e){ console.error(e); }

/* ---------- ⑤ 對戰排行榜：同登入同名字只留一列 ---------- */
function collapse(rows){
  if(!Array.isArray(rows)) return rows;
  var by={}, out=[], P=cur(), mine=P&&Store.uid?String(Store.uid+'-'+key(P.id)):'';
  rows.forEach(function(r){ var i=String(r.id||'').lastIndexOf('-'), k=i>0?r.id.slice(0,i)+'|'+nk(r.n):null, t=k&&by[k];
    if(!t){ if(k) by[k]=r; out.push(r); return; }
    t.w=addMap(t.w,r.w); t.l=addMap(t.l,r.l); if(r.id===mine){ t.id=r.id; t.av=r.av; } });
  return out;
}
window.__wac.collapse=collapse;
function hookBoard(){ var B=window.__bt&&__bt.board; if(!B) return setTimeout(hookBoard,700); if(B.__wac) return; B.__wac=1; var v=collapse(B.rows); Object.defineProperty(B,'rows',{configurable:true,enumerable:true,get:function(){ return v; },set:function(x){ v=collapse(x); }}); }
hookBoard();

/* ---------- 進站檢查 ---------- */
function absorb(){ /* 已併過來的帳號，如果這台裝置還留著沒同步到的紀錄，補進來（次數多的贏，不重複相加） */
  var P=cur(), g=window.__acctGoneMap?__acctGoneMap():{}, n=0;
  Object.keys(g).forEach(function(id){ if(g[id].rv||g[id].battle||g[id].to!==P.id) return; for(var i=0;i<SHARDS.length;i++){ var w=pj(raw(NS+id+'.'+i)); if(isObj(w)) for(var l in w){ if(bad(l)||!Array.isArray(w[l])) continue; var x=newer(Store.rec[l],w[l]); if(x!==Store.rec[l]){ Store.rec[l]=x.slice(); Store.touch(l); n++; } } } });
  return n;
}
function calm(){ return !document.querySelector('.whov,.wob,.wmup-ov,.wypad,.pgsh')&&$('#app')&&!$('#app').classList.contains('hidden')&&['battle','practice'].indexOf(curHash)<0&&$('#sheet').classList.contains('hidden')&&(!window.__drill||!__drill.state||!__drill.state()); }
var checked=null;
async function check(){
  var P=cur(); if(!P||busy||!cloud()||Store.pid!==P.id||checked===P.id) return;
  var g=goneNow(P.id); if(g){ checked=P.id; if(g.to&&Store.profiles.some(function(x){ return x.id===g.to; })){ say('這個帳號已經併到另一個名字了'); enterProfile(g.to); } else showPicker(); return; }
  if(!calm()) return; checked=P.id;
  absorb();
  var L=await candidates(), wb=await ownDoc('wyboard2').catch(function(){ return null; }), e=wb&&wb.p[key(P.id)];
  if(e&&e.n!==shown(P.name)) spread(P);
  /* 同名、而且帳號已經不在的舊戰績：一定是同一個人，只併對戰場次 */
  var mine=[P.name].concat(P.nm||[]).map(function(x){ return nk(shown(x)); }); /* 現在的名字＋這個帳號用過的名字 */
  for(var i=0;i<L.length;i++){ var c=L[i]; if(!c.live&&mine.indexOf(nk(c.name))>=0&&Store.profiles.filter(function(x){ return x.id!==P.id&&nk(shown(x.name))===nk(c.name); }).length===0){ try{ await merge(Object.assign({only:'battle'},c)); }catch(err){ console.warn('wac auto',err&&err.message); } L.splice(i--,1); } }
  /* 名字不同就問本人，每天最多問一次 */
  var ask=L.filter(function(c){ return !ignored(c.pid)&&(!c.live||P.of); })[0], ak='vocab.acct.ask.'+P.id, d=new Date().toLocaleDateString('sv');
  if(!ask||lsGet(ak)===d||cur()!==P) return;
  if(!calm()){ checked=null; return; }
  lsSet(ak,d);
  var o=overlay('<div class="whid">'+face(ask)+'<div><b>「'+E(ask.name)+'」也是你嗎？</b><small>'+E(subOf(ask))+'</small></div></div><div class="whmsg">這個登入底下還有這個名字的紀錄。是你的話可以併進「'+E(P.name)+'」，就不會變成兩個人。</div><div class="whbtns"><button class="whbtn" data-wac="no">不是我</button><button class="whbtn pri" data-wac="yes">是我，合併</button></div>');
  o.addEventListener('click',function(ev){ var b=ev.target.closest('[data-wac]'); if(!b) return; o.remove(); if(b.dataset.wac==='yes') openConfirm(ask); else { P.ig=(P.ig||[]).concat([ask.pid]).slice(-20); delete P.of; Store.saveProfiles(); } });
}
window.__wac.check=function(){ checked=null; return check(); };
setInterval(function(){ check().catch(function(e){ console.warn('wac',e&&e.message); }); },7000);
})();
