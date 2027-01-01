/* wk.js (12-18i): 總排行榜（共用資料庫 board/<uid>-<profile>，只存暱稱、等級、經驗、熟悉字數） */
(function(){
'use strict';
try{
  var COL='board', COL2='board2', OFFK='vocab.lb.off.', last='', lastT=0, noWrite=false, busy=false;
  function E(x){ return esc(String(x==null?'':x)); }
  function pidv(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||'x'; }catch(e){ return 'x'; } }
  function isOff(){ try{ return lsGet(OFFK+pidv())==='1'; }catch(e){ return false; } }
  function cloud(){ return typeof Store!=='undefined' && Store.mode==='cloud' && Store.db && Store.uid; }
  function docId(){ return String(Store.uid+'-'+pidk()).replace(/[\/\s]/g,'_'); }
  function mine(){
    var P=window.__pg; if(!P||!currentProfile) return null; if(window.__xp&&!__xp.ready()) return null; /* 還沒讀到雲端經驗值，先不上榜 */
    var p=P.pg(), I=P.lvInfo(P.showTx(p.tx)), n=0, r=Store.rec||{};
    if(window.__seen) n=__seen().k; else for(var l in r){ if(r[l] && r[l][0]===2) n++; }
    return {n:String(currentProfile.name||'').slice(0,12)||'同學', tx:p.tx||0, L:I.L, k:n, ts:Date.now()};
  }
  /* 12-21c 防竄改：每人一份 board2/<自己的uid>（平台規則只讓本人寫），裡面 p[<帳號>]；舊路徑 board/ 只讀作備援 */
  function pidk(){ return String(pidv()).replace(/[\/\s.#$\[\]]/g,'_').slice(0,60); }
  function writeOwn(fn){
    var ref=Store.db.doc(COL2+'/'+Store.uid);
    return Promise.resolve(ref.get()).then(function(s){ var d=s&&s.exists&&s.data?s.data():null, p=(d&&d.p&&typeof d.p==='object')?Object.assign({},d.p):{}; fn(p); return ref.set({p:p,ts:Date.now()}); });
  }
  function num(v,a,b){ v=+v; return isFinite(v)?Math.max(a,Math.min(b,Math.floor(v))):a; }
  var CK='vocab.lb.cache', rowsC=null, fetchedAt=0, fetching=null, wfail=0, nextTry=0;
  try{ var c0=JSON.parse(lsGet(CK)||'null'); if(c0&&Array.isArray(c0.rows)){ rowsC=c0.rows; fetchedAt=c0.t||0; } }catch(e){}
  function publish(force){
    try{
      if(!cloud()||isOff()||busy) return;
      if(noWrite&&Date.now()<nextTry&&!force) return;
      var m=mine(); if(!m) return;
      var sig=m.tx+'|'+m.k+'|'+m.n+'|'+m.L; if(!force && (sig===last || Date.now()-lastT<45000)) return;
      busy=true;
      Promise.resolve(writeOwn(function(p){ p[pidk()]=m; })).then(function(){ last=sig; lastT=Date.now(); busy=false; noWrite=false; wfail=0; }).catch(function(e){ busy=false; wfail++; noWrite=true; nextTry=Date.now()+Math.min(600000,30000*wfail*wfail); console.warn('board write',e&&e.message); });
    }catch(e){ busy=false; }
  }
  /* 一進網站、雲端一就緒就自動上榜（不用點排行榜）：每 5 秒檢查一次，成功後每 45 秒依變動更新 */
  var boot=setInterval(function(){ if(cloud()&&window.__pg&&currentProfile){ clearInterval(boot); publish(true); setTimeout(function(){ load(); },1500); } },3000);
  setInterval(publish,45000);
  document.addEventListener('visibilitychange',function(){ if(document.hidden) publish(); else if(Date.now()-fetchedAt>60000) load(); });
  async function fetchAll(){
    var out=[], uids=[], seen={};
    var snap=await Store.db.collection(COL2).get();
    var f2=function(d){ var x=d.data?d.data():d, u=d.id||''; if(!x||typeof x!=='object'||!x.p||typeof x.p!=='object') return; uids.push(u); Object.keys(x.p).slice(0,20).forEach(function(k){ var y=x.p[k]; if(y&&typeof y==='object'&&typeof y.tx==='number'){ var id=String(u+'-'+k).replace(/[\/\s]/g,'_'); seen[id]=1; out.push({id:id,n:String(y.n==null?'':y.n).slice(0,12),tx:num(y.tx,0,1e8),L:num(y.L,1,99),k:num(y.k,0,1e5),ts:num(y.ts,0,4e12)}); } }); };
    if(snap && snap.docs) snap.docs.forEach(f2); else if(snap && snap.forEach) snap.forEach(f2);
    /* 舊路徑：只收「還沒有 board2 的人」（舊版快取手機仍寫這裡）；這些是別人可寫的，所以也限制數值範圍 */
    try{
      var sn=await Store.db.collection(COL).get();
      var f1=function(d){ var x=d.data?d.data():d, id=d.id||''; if(!x||typeof x!=='object'||typeof x.tx!=='number'||seen[id]) return; for(var i=0;i<uids.length;i++){ if(id.indexOf(uids[i]+'-')===0) return; } out.push({id:id,n:String(x.n==null?'':x.n).slice(0,12),tx:num(x.tx,0,1e8),L:num(x.L,1,99),k:num(x.k,0,1e5),ts:num(x.ts,0,4e12)}); };
      if(sn && sn.docs) sn.docs.forEach(f1); else if(sn && sn.forEach) sn.forEach(f1);
    }catch(e){}
    return out;
  }
  function load(force){
    if(!cloud()) return Promise.resolve(rowsC);
    if(fetching) return fetching;
    if(!force&&rowsC&&Date.now()-fetchedAt<20000) return Promise.resolve(rowsC);
    fetching=Promise.race([fetchAll(),new Promise(function(_,j){ setTimeout(function(){ j(new Error('timeout')); },12000); })]).then(function(rows){
      rowsC=rows; fetchedAt=Date.now(); try{ lsSet(CK,JSON.stringify({t:fetchedAt,rows:rows})); }catch(e){} fetching=null; return rows;
    },function(e){ fetching=null; throw e; });
    return fetching;
  }
  function hhmm(t){ var d=new Date(t); return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); }
  function html(rows0,m,state){
    var P=window.__pg, mid=null; try{ mid=docId(); }catch(e){}
    var rows=(rows0||[]).filter(function(x){ return x && typeof x.tx==='number'; });
    if(m&&!isOff()){ var hit=false; rows=rows.map(function(x){ if(x.id===mid){ hit=true; return Object.assign({},x,m,{id:mid}); } return x; }); if(!hit) rows.push(Object.assign({id:mid},m)); }
    /* 顯示時才加重算差額（複製一份，快取裡的原始值不動） */
    rows=rows.map(function(x){ var v=P.showTx(x.tx,String(x.id).slice(String(x.id).lastIndexOf('-')+1)); return v===x.tx?x:Object.assign({},x,{tx:v,L:P.lvInfo(v).L}); });
    rows.sort(function(a,b){ return b.tx-a.tx||b.k-a.k; });
    var top=rows.slice(0,30);
    var st=state==='loading'?'更新中…':state==='err'?'更新失敗，顯示的是上次的資料':(fetchedAt?'更新於 '+hhmm(fetchedAt):'');
    var h='<div class="lbh"><div class="lbt">🏆 總排行榜</div><div class="lbs">依累積經驗 ⚡ 排名・只顯示暱稱、等級、熟悉字數</div><div class="lbu"><span class="lbst'+(state==='err'?' bad':'')+'">'+E(st)+'</span><button class="lbrf" data-lbrf="1" aria-label="重新整理"'+(state==='loading'?' disabled':'')+'><span class="'+(state==='loading'?'lbspin':'')+'">↻</span> 更新</button></div></div><div class="lbl">';
    top.forEach(function(x,i){
      var t=P.tierOf(x.L||1), me1=x.id===mid;
      h+='<div class="lbr'+(me1?' me':'')+'"><span class="lbn">'+(i<3?['🥇','🥈','🥉'][i]:(i+1))+'</span><span class="lba">'+t[1]+'</span><span class="lbm"><b>'+E(x.n)+(me1?' <em>你</em>':'')+'</b><small>Lv '+E(x.L)+'・熟悉 '+E(x.k)+' 字</small></span><span class="lbx">⚡'+E(x.tx)+'</span></div>';
    });
    if(!top.length) h+='<div class="lbe">還沒有人上榜，多練幾題就會出現。</div>';
    h+='</div>';
    if(rows.length){ var idx=-1; rows.forEach(function(x,i){ if(x.id===mid) idx=i; }); if(idx>=30) h+='<div class="lbme">你目前第 '+(idx+1)+' 名（共 '+rows.length+' 人）</div>'; }
    if(noWrite&&wfail>1) h+='<div class="lbnote">你的成績暫時沒辦法上傳（帳號是「檢視者」或網路不穩），只能看榜。</div>';
    else h+='<button class="lbtog" data-lbtog="1">'+(isOff()?'重新加入排行榜':'不想公開？退出排行榜')+'</button>';
    return h;
  }
  var OPEN=0;
  function paint(state){ var b=document.querySelector('.pgsh .pgshc'); if(!b||!OPEN||!b.querySelector('.lbt')) return; var sy=b.scrollTop; b.innerHTML=html(rowsC,mine(),state); b.scrollTop=sy; }
  async function refresh(force){
    if(!cloud()) return; paint('loading');
    publish(true);
    try{ await load(force); paint(''); }catch(e){ paint('err'); console.warn('board read',e&&e.message); }
  }
  async function open(){
    var P=window.__pg; if(!P) return;
    OPEN=Date.now();
    P.openSh('<div class="lbh"><div class="lbt">🏆 總排行榜</div><div class="lbs">讀取中…</div></div>');
    var box=function(){ return document.querySelector('.pgsh .pgshc'); };
    if(!cloud()){ box().innerHTML='<div class="lbh"><div class="lbt">🏆 總排行榜</div></div><div class="lbe">要登入並連上雲端才看得到排行榜。</div>'; return; }
    if(rowsC) paint('loading');
    refresh(!rowsC||Date.now()-fetchedAt>20000);
  }
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('[data-lb]')){ e.stopPropagation(); open(); return; }
    if(e.target.closest&&e.target.closest('[data-lbrf]')){ e.stopPropagation(); refresh(true); return; }
    var t=e.target.closest&&e.target.closest('[data-lbtog]');
    if(t){
      e.stopPropagation();
      if(isOff()){ lsSet(OFFK+pidv(),'0'); noWrite=false; last=''; lastT=0; publish(true); }
      else { lsSet(OFFK+pidv(),'1'); try{ writeOwn(function(p){ delete p[pidk()]; }); }catch(x){} if(rowsC){ var mid=docId(); rowsC=rowsC.filter(function(x){ return x.id!==mid; }); } }
      setTimeout(function(){ refresh(true); },500);
    }
  },true);
  var st=document.createElement('style');
  st.textContent='.lbh{text-align:center;margin-bottom:10px}.lbt{font-size:20px;font-weight:800}.lbs{font-size:12px;color:var(--muted,#777);margin-top:2px}.lbl{display:flex;flex-direction:column;gap:6px}.lbr{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;background:var(--bg);border:1px solid var(--line)}.lbr.me{border-color:var(--pri);background:var(--pri-soft)}.lbn{width:28px;text-align:center;font-weight:800;font-size:16px}.lba{font-size:24px}.lbm{flex:1;min-width:0;display:flex;flex-direction:column}.lbm b{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lbm small{font-size:11px;color:var(--muted,#777)}.lbx{font-weight:700;font-size:14px}.lbe,.lbnote,.lbme{text-align:center;font-size:13px;color:var(--muted,#777);margin:12px 0}.lbtog{display:block;margin:14px auto 0;border:0;background:none;color:var(--muted,#777);font-size:12px;text-decoration:underline}';
  st.textContent+='.lbu{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px}.lbst{font-size:11px;color:var(--muted,#777)}.lbst.bad{color:#c2410c}.lbrf{border:1px solid var(--line);background:var(--bg);border-radius:999px;padding:4px 12px;font-size:12px;font-weight:700;color:var(--pri)}.lbrf:disabled{opacity:.6}.lbspin{display:inline-block;animation:lbsp .8s linear infinite}@keyframes lbsp{to{transform:rotate(360deg)}}.lbm em{font-style:normal;font-size:10px;background:var(--pri);color:#fff;border-radius:6px;padding:1px 5px;margin-left:4px;vertical-align:1px}';
  document.head.appendChild(st);
  window.__board={publish:publish,open:open,mine:mine,load:load};
}catch(e){ console.error('wk.js',e); }
})();
