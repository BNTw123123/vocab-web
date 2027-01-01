/* ===== wst.js 12-21：設定頁重新排版 ＋ 看過的字清單與熟悉度記錄對齊 =====
   由 wr.js 載入清單最後載入。
   設定頁做法：先讓舊的 viewHome 照常畫完（它綁好 m.onclick、wr/wm/wo 加的區塊都在），再把整個 .view 換成新版排版，
   舊區塊裡要保留邏輯的節點（雲端同步列 .psync、研究資料入口 .wmup-row、新手教學按鈕、資料來源）直接搬過來，
   其他控制項沿用原本的 data-px / data-range / data-mnp / data-th / data-xpg 屬性，所以原本的處理程式照常運作。
   類名一律 ws／wrz 開頭（主程式有很多通用類名，不要用 .st .sec .btn 這類名字定義新樣式）。 */
(function(){
'use strict';
try{
function $(s,r){ return (r||document).querySelector(s); }
function E(x){ return esc(String(x==null?'':x)); }
function pk(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||'x'; }catch(e){ return 'x'; } }

/* ============ 看過的字清單（vocab.hist.<id>）跟熟悉度記錄對齊 ============
   原因：清單只有 openWord／openPhrase 會寫（index.html addonInit），練習、滑卡、對戰答題只改 Store.rec 不寫清單，
   而且清單上限 800 筆。修法：①答題（grade）時缺的補進清單 ②開設定頁時把 Store.rec 裡有紀錄卻不在清單的字補進去（只補不刪）。 */
function hKey(){ return 'vocab.hist.'+pk(); }
function hGet(){ try{ return JSON.parse(lsGet(hKey())||'[]'); }catch(e){ return []; } }
function prog(r){ return !!(r&&((r[0]|0)||(r[1]|0)||(r[2]|0)||(r[3]|0))); }
function validKey(k){ return k&&(k[0]==='~'?true:(D.byL.has(k)||EXT.has(k))); }
var HS={pid:null,set:null};
function hset(){ var id=pk(); if(HS.pid!==id||!HS.set){ HS.pid=id; HS.set=new Set(hGet().map(function(x){ return x[0]; })); } return HS.set; }
function syncHist(){
  try{
    if(typeof Store==='undefined'||!Store.rec||!currentProfile) return 0;
    var h=hGet(), have=new Set(h.map(function(x){ return x[0]; })), add=[];
    Object.keys(Store.rec).forEach(function(l){ var r=Store.rec[l]; if(!prog(r)||have.has(l)||!validKey(l)) return; add.push([l,(r[7]|0)>0?(r[7]*86400000):1]); });
    HS.pid=null;
    if(!add.length) return 0;
    h=h.concat(add).sort(function(a,b){ return b[1]-a[1]; });
    lsSet(hKey(),JSON.stringify(h));
    return add.length;
  }catch(e){ console.error('syncHist',e); return 0; }
}
function noteSeen(l){
  try{ if(!l||!currentProfile||!validKey(l)) return; var S=hset(); if(S.has(l)) return;
    var h=hGet(); h.unshift([l,Date.now()]); S.add(l); lsSet(hKey(),JSON.stringify(h)); }catch(e){}
}
try{ var _gr=grade; grade=function(l,g){ var r=_gr.apply(this,arguments); noteSeen(l); return r; }; }catch(e){ console.error(e); }
window.__histSync=syncHist;

/* ============ 設定頁 ============ */
var P={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 phone:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 18h.01"/>',
 vol:'<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
 mute:'<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6M16 9l6 6"/>',
 book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 tap:'<path d="M9 9a3 3 0 1 1 6 0v3l3 1v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-4-2l-3-4 2-1 2 2V9"/>',
 bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/>',
 rows:'<path d="M3 6h18M3 12h18M3 18h12"/>',
 scale:'<path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0L5 7zM19 7l-3 7a4 4 0 0 0 6 0l-3-7z"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/>',
 dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
 hist:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/>',
 bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
 user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 chev:'<path d="m9 18 6-6-6-6"/>'
};
function ic(k,s){ return '<svg class="wsi" viewBox="0 0 24 24" width="'+(s||18)+'" height="'+(s||18)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[k]+'</svg>'; }
/* 分段選擇：items = [[屬性字串, 內容 HTML, 是否選中]] */
function seg(items){ return '<div class="wss" style="--n:'+items.length+'">'+items.map(function(it){ return '<button class="'+(it[2]?'on':'')+'" '+it[0]+'>'+it[1]+'</button>'; }).join('')+'</div>'; }
function px(k,def,opts){ var cur=prefGet(k,def); return seg(opts.map(function(o){ return ['data-px="'+k+':'+o[0]+'"',o[1],String(cur)===String(o[0])]; })); }
function row(icon,name,right,body,hint){ return '<div class="wsr"><div class="wsl">'+ic(icon)+'<b>'+name+'</b>'+(hint?'<small>'+hint+'</small>':'')+(right||'')+'</div>'+(body||'')+'</div>'; }
function sw(on,attr){ return '<button class="wsw'+(on?' on':'')+'" role="switch" aria-checked="'+(on?'true':'false')+'" '+attr+'><i></i></button>'; }
function grp(t,body,cls){ return '<section class="wsg'+(cls?' '+cls:'')+'"><h3>'+t+'</h3><div class="wsc">'+body+'</div></section>'; }
var OPEN={};
function fold(key,icon,name,right,body){ return '<details class="wsf" data-wsk="'+key+'"'+(OPEN[key]?' open':'')+'><summary><span>'+ic(icon)+'<b>'+name+'</b></span>'+(right||'')+'<i class="wsch">'+ic('chev',16)+'</i></summary><div class="wsfb">'+body+'</div></details>'; }

function build(old){
  var th='light'; try{ th=window.__theme?__theme.get():'light'; }catch(e){}
  var sm='w'; try{ sm=window.__say&&__say.mode?__say.mode():'w'; }catch(e){}
  var rng=prefRange(), mn=mnPref();
  var xg=String(prefGet('xpG','F')||'');
  var nW=0; try{ nW=D.words.filter(function(w){ return okWord(w)&&visW(w); }).length+[...EXT.values()].filter(extOK).length; }catch(e){}
  var reco=+prefGet('reco',1)!==0;
  var p=currentProfile||{}, I=null, tx=0; try{ var pg=window.__pg&&__pg.pg(); if(pg){ tx=__pg.showTx(pg.tx); I=__pg.lvInfo(tx); } }catch(e){}
  var h='';
  /* 帳號 */
  h+='<div class="wsh"><span class="wsav" style="background:'+E(p.color||'var(--pri)')+'">'+E(Array.from(String(p.name||'?'))[0]||'?')+'</span><div class="wsht"><b>'+E(p.name||'')+'</b><small>'+(I?'Lv '+I.L+' · '+tx+' ⚡':'設定')+'</small></div><button class="wsab" data-wsa="acct">'+ic('user',16)+'<span>切換帳號</span></button></div>';
  /* 外觀與聲音 */
  h+=grp('外觀與聲音',
    (window.__skin?row('card','風格','',__skin.picker()):'')
   +row('sun','外觀','',seg([['data-th="light"',ic('sun',16)+'<span>淺色</span>',th==='light'],['data-th="dark"',ic('moon',16)+'<span>深色</span>',th==='dark'],['data-th="auto"',ic('phone',16)+'<span>跟手機</span>',th==='auto']]))
   +row('vol','自動發音','',seg([['data-wsp="off"',ic('mute',16)+'<span>關</span>',sm==='off'],['data-wsp="w"',ic('vol',16)+'<span>單字</span>',sm==='w'],['data-wsp="ws"',ic('vol',16)+'<span>單字＋例句</span>',sm==='ws']])));
  /* 查字與顯示 */
  h+=grp('單字怎麼顯示',
    row('search','查字範圍','<em class="wsnum">'+(window.fmt?fmt(nW):nW)+' 字</em>',seg([['data-range="0"','7000',rng===0],['data-range="1"','＋舊 7000',rng===1],['data-range="2"','＋進階',rng===2],['data-range="3"','＋冷僻',rng===3]]))
   +row('rows','單字頁內容量','',px('more','M',[['S','精簡'],['M','一般'],['L','全部']]))
   +row('tap','例句裡可點的字','',px('lk',2,[[3,'較難的'],[2,'多一點'],[1,'全部']]))
   +row('bulb','聯想自動展開','',seg([['data-mnp="1"','全部',mn===1],['data-mnp="3"','L3 以上',mn===3],['data-mnp="5"','L5 以上',mn===5],['data-mnp="9"','點開才看',mn===9]]))
   +row('scale','比較：藏簡單字','',px('cmpLv',2,[[2,'L1–2'],[3,'L1–3'],[0,'不藏']]))
   +row('card','字卡按熟悉後展開','',seg([['data-xpg="F"','字詞變化',xg.indexOf('F')>=0],['data-xpg="R"','同字根',xg.indexOf('R')>=0],['data-xpg="L"','長得像',xg.indexOf('L')>=0],['data-xpg="N"','意思相近',xg.indexOf('N')>=0]]).replace('class="wss"','class="wss wsm"')));
  /* 首頁推薦 */
  h+=grp('字典首頁',
    '<div class="wsr wsrs"><div class="wsl">'+ic('dice')+'<b>隨機推薦</b></div>'+sw(reco,'data-px="reco:'+(reco?0:1)+'"')+'</div>'
   +(reco?row('bulb','推薦難度','',px('diff',2,[[1,'簡單'],[2,'中等'],[3,'困難'],[4,'混合']])):''));
  /* 學習紀錄 */
  syncHist(); var hn=window.__seen?__seen().n:hGet().length;
  h+=grp('學習紀錄',
    (window.__wev?fold('use','phone','使用時間','<em class="wsnum">'+__wev.today()+'</em>',__wev.html()):'')+
    fold('hist','hist','看過的字','<em class="wsnum">'+hn+'</em>','<div class="wshist" data-wshist></div>'));
  /* 資料與備份 */
  h+=grp('資料與備份','<div class="wsr wsrx" data-wsslot="sync"></div><div class="wsr wsrx" data-wsslot="wmup"></div>');
  /* 其他 */
  h+=grp('其他','<button class="wsr wsrb" data-wsa="tour"><div class="wsl">'+ic('play')+'<b>重看新手教學</b></div><i class="wsch">'+ic('chev',16)+'</i></button>'+fold('about','info','資料來源','','<div data-wsslot="about" class="wsabout"></div>'));
  return h;
}

function restyle(m){
  var v=m&&m.querySelector&&m.querySelector('.view'); if(!v||v.dataset.wsdone) return;
  /* 先把要保留的節點拿出來 */
  var syncP=v.querySelector('.psync'), wm=v.querySelector('.wmup-row'), tour=v.querySelector('[data-wob="replay"]');
  var about=v.querySelector('details.about');
  v.innerHTML=build(); v.className='view wsv'; v.dataset.wsdone='1';
  var put=function(key,node){ var s=v.querySelector('[data-wsslot="'+key+'"]'); if(s&&node){ s.appendChild(node); } else if(s&&!node){ var r=s.closest('.wsr'); if(r) r.remove(); else s.remove(); } };
  if(syncP) syncP.classList.remove('panel');
  try{ var pl=syncP&&syncP.querySelector('.pill.ok'); if(pl&&window.__save&&__save.state().deny){ pl.className='pill no'; pl.textContent='⚠️ 只存在這台手機'; pl.insertAdjacentHTML('afterend','<small class="wsdeny">換手機會不見。請網站主人把你改成「編輯者」，或先按備份。</small>'); } }catch(e){}
  put('sync',syncP); put('wmup',wm);
  if(about){ var inner=document.createElement('div'); inner.innerHTML=about.innerHTML.replace(/^\s*<summary>[\s\S]*?<\/summary>/,''); var s=v.querySelector('[data-wsslot="about"]'); if(s) s.replaceWith(inner), inner.className='wsabout'; }
  /* 看過的字清單（舊的 histHTML，點擊由 m.onclick 的 histClick 處理） */
  try{ var hs=v.querySelector('[data-wshist]'); if(hs&&window.histHTML){ var tmp=document.createElement('div'); tmp.innerHTML=histHTML(); var sec=tmp.querySelector('.sec'); if(sec) sec.remove(); var pn=tmp.querySelector('.panel'); if(pn){ pn.classList.remove('panel'); pn.removeAttribute('style'); } hs.appendChild(tmp); } }catch(e){ console.error(e); }
  /* 摺疊狀態記住（重畫後不會收起來） */
  [].forEach.call(v.querySelectorAll('details[data-wsk]'),function(d){ d.addEventListener('toggle',function(){ OPEN[d.dataset.wsk]=d.open; }); });
  /* 我自己的控制項 */
  v.addEventListener('click',function(e){
    var b;
    if((b=e.target.closest('[data-wsp]'))){ e.stopPropagation(); var k=b.dataset.wsp; try{ __say.setMode(k); }catch(_){} [].forEach.call(b.parentNode.children,function(x){ x.classList.toggle('on',x===b); }); if(k!=='off'){ try{ __say.unlock(); __say.now('hello'); }catch(_){} } return; }
    if((b=e.target.closest('[data-th]'))){ e.stopPropagation(); try{ __theme.set(b.dataset.th); }catch(_){} [].forEach.call(b.parentNode.children,function(x){ x.classList.toggle('on',x===b); }); return; }
    if((b=e.target.closest('[data-wsa]'))){ e.stopPropagation(); if(b.dataset.wsa==='acct'){ var u=document.getElementById('userChip'); if(u) u.click(); } else if(b.dataset.wsa==='tour'){ try{ __wob.open(true); }catch(_){} } return; }
  });
}
var _vh=viewHome;
viewHome=function(m){
  var r=_vh.apply(this,arguments);
  try{ restyle(m); }catch(e){ console.error('wst restyle',e); }
  return r;
};

/* ============ 樣式 ============ */
var st=document.createElement('style'); st.id='wstcss';
st.textContent=''
+'.wsv{gap:0!important;padding-bottom:28px}'
+'.wsh{display:flex;align-items:center;gap:12px;padding:6px 2px 14px}.wsav{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:20px;font-weight:700;flex:none}'
+'.wsht{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.wsht b{font-size:19px;font-weight:700}.wsht small{font-size:12.5px;color:var(--muted)}'
+'.wsab{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--card);border-radius:99px;padding:8px 13px;font-size:13px;font-weight:600;color:var(--ink);flex:none}.wsab svg{color:var(--muted)}'
+'.wsg{margin-top:18px}.wsg>h3{margin:0 4px 7px;font-size:12px;font-weight:700;letter-spacing:.6px;color:var(--muted)}'
+'.wsc{background:var(--card);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);overflow:hidden}'
+'.wsr{padding:13px 14px;display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--line)}.wsc>.wsr:first-child,.wsc>.wsf:first-child,.wsc>.wsr:first-child{border-top:0}'
+'.wsl{display:flex;align-items:center;gap:9px;min-width:0}.wsl b{font-size:14.5px;font-weight:600}.wsl small{font-size:12px;color:var(--faint)}.wsi{color:var(--pri);flex:none}.wsnum{margin-left:auto;font-style:normal;font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}'
+'.wss{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));background:var(--sunk);border-radius:12px;padding:3px;gap:2px}.wss button{border:0;background:none;border-radius:9px;padding:8px 2px;font-size:13px;color:var(--muted);display:flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;min-width:0;transition:background .15s,color .15s}'
+'.wss button.on{background:var(--card);color:var(--ink);font-weight:700;box-shadow:var(--shadow)}.wss button.on svg{color:var(--pri)}.wss button svg{flex:none}'
+'.wss.wsm button{padding:8px 1px;font-size:12.5px}.wss.wsm button.on{background:var(--pri-soft);color:var(--pri)}'
+'.wsrs{flex-direction:row;align-items:center;justify-content:space-between}.wsrs .wsl{flex:1}'
+'.wsw{position:relative;width:46px;height:28px;border-radius:99px;border:0;background:var(--line);flex:none;transition:background .18s;padding:0}.wsw i{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.28);transition:transform .18s}.wsw.on{background:var(--pri)}.wsw.on i{transform:translateX(18px)}'
+'.wsf{border-top:1px solid var(--line)}.wsc>.wsf:first-child{border-top:0}.wsf>summary{list-style:none;display:flex;align-items:center;gap:8px;padding:13px 14px;cursor:pointer}.wsf>summary::-webkit-details-marker{display:none}.wsf>summary>span{display:flex;align-items:center;gap:9px;flex:1}.wsf>summary b{font-size:14.5px;font-weight:600}'
+'.wsch{display:inline-flex;color:var(--faint);transition:transform .18s}.wsf[open]>summary .wsch{transform:rotate(90deg)}.wsfb{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px}'
+'.wsrb{border:0;background:none;flex-direction:row;align-items:center;justify-content:space-between;width:100%;text-align:left;color:inherit;font:inherit}'
+'.wsrx{padding:12px 14px}.wsrx:empty{display:none}.wsrx .psync{border:0;padding:0;background:none;gap:6px}.wsrx .psync .btn{padding:6px 10px;font-size:13px}.wsrx .psync .pill{white-space:nowrap}'
+'.wsrx .wmup-row{margin:0;padding:6px 0;text-align:left;font-size:13.5px;color:var(--ink);text-decoration:none;display:flex;align-items:center;justify-content:space-between}'
+'.wsfb .muted{font-size:12px}.wsabout{font-size:12.5px;line-height:1.7;color:var(--muted);display:flex;flex-direction:column;gap:8px}'
+'.wshist .chiprow{margin-bottom:8px}.wshist .btn.pri{margin-right:6px}.wshist .wcs{margin-top:8px}'
;
document.head.appendChild(st);
try{ if((location.hash||'')==='#home') route(); }catch(e){}
}catch(e){ console.error('wst',e); }
})();
