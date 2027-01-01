/* ===== wd.js 12-18c：字典最上層分流（單字／片語／寫作／筆記／複習）＋寫作中心（字卡化）＋複習中心 =====
   由 wr.js 動態載入；資料在 wc.js（轉承詞、模板、情境單字群）。 */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
function J(k,d){ try{ var v=lsGet(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function SV(k,v){ try{ lsSet(k,JSON.stringify(v)); }catch(e){} }
function say(t){ try{ if(window.__say) window.__say.now(t); else speak(t); }catch(_){} }
function slot(s){ return E(s).replace(/\{([^}]+)\}/g,'<b class="wslot">$1</b>'); }
function lk(s){ return linkText(String(s||'')); }

var TOPS=[['word','📖','單字'],['phrase','🔤','片語'],['sets','📑','單字集'],['fav','⭐','收藏'],['review','🔁','複習']];
var TOP=lsGet('vocab.top')||'word'; if(!TOPS.some(function(t){ return t[0]===TOP; })) TOP='word';
var WS={sub:'trans',cat:'全部',g:null,old:false};
function setTop(t){ TOP=t; try{ lsSet('vocab.top',t); }catch(_){} if(t==='phrase') DV.a='PH'; else if(t==='notes') DV.a='NT'; else if(t==='word'&&(DV.a==='PH'||DV.a==='NT')) DV.a='M'; DV.q=''; }
function segHTML(){ return '<div class="dtop">'+TOPS.map(function(t){ return '<button data-top="'+t[0]+'" class="'+(TOP===t[0]?'on':'')+'"><span>'+t[1]+'</span><b>'+t[2]+'</b></button>'; }).join('')+'</div>'; }

/* ---------- 字卡進度 ---------- */
function prog(){ return J('vocab.wcp',{}); }
function pk(c){ return c.cat+'|'+c.t; }
function badge(c){ var p=prog()[pk(c)]; if(!p) return ''; return p[1]>=3?'<span class="wcbd k">🟢 熟悉</span>':(p[1]>=1?'<span class="wcbd l">🌱 練習中</span>':''); }
function mark(c,ok){ var P=prog(), k=pk(c), p=P[k]||[0,0,0]; p[0]++; if(ok) p[1]++; else p[1]=0; p[2]=today(); P[k]=p; SV('vocab.wcp',P); try{ if(window.__warmMark) __warmMark('card'); }catch(_){} }

/* ---------- 字卡 ---------- */
function ladHTML(lines,cls){ return lines.map(function(x){ return '<div class="wcl '+cls+'">'+slot(x)+'</div>'; }).join(''); }
function cardHTML(c,i,open){
  var hasLad=c.b.length||c.m.length||c.h.length, id=E(pk(c));
  var h='<div class="wcc'+(open?' open':'')+'" data-ci="'+i+'"><button class="wcch" data-wcx="'+i+'"><span class="wcct">'+E(c.t)+'</span>'+badge(c)+'<span class="wcca">'+(open?'－':'＋')+'</span></button><div class="wccu">'+E(c.use)+'</div>';
  if(open){
    if(c.s.length) h+='<div class="wcsk"><div class="wcsl">骨架</div>'+c.s.map(function(x){ return '<div class="wcs1">'+slot(x)+'</div>'; }).join('')+'</div>';
    if(hasLad) h+='<div class="wclad"><div class="wclt"><button class="on" data-lad="b">基礎</button><button data-lad="m">進階</button><button data-lad="h">高階</button></div><div class="wclp" data-pane="b">'+ladHTML(c.b,'b')+'</div><div class="wclp hid" data-pane="m">'+ladHTML(c.m,'m')+'</div><div class="wclp hid" data-pane="h">'+ladHTML(c.h,'h')+'</div></div>';
    if(c.e.length) h+='<div class="wce"><div class="wcsl">實際例句</div>'+c.e.map(function(e){ return '<div class="wce1"><div class="wcen"><span class="wcet">'+lk(e[0])+'</span><button class="wcsp" data-wsay="'+E(e[0])+'" aria-label="發音">🔊</button></div><div class="wcez">'+E(e[1])+'</div></div>'; }).join('')+'</div>';
    if(c.r.length) h+='<div class="wcr"><div class="wcsl">可代換</div><div class="wcrc">'+c.r.map(function(x){ return '<button data-wsay="'+E(x)+'">'+E(x)+'</button>'; }).join('')+'</div></div>';
    if(c.n.length) h+='<div class="wcn">'+c.n.map(function(x){ return '<div>💡 '+E(x)+'</div>'; }).join('')+'</div>';
    h+='<div class="wcf"><button class="wcf0" data-wcm="0" data-ci="'+i+'">再練練</button><button class="wcf1" data-wcm="1" data-ci="'+i+'">我記得了</button></div>';
  } else if(c.b.length||c.m.length){ h+='<div class="wcpv">'+slot((c.m[0]||c.b[0]||'').replace(/ \/ .*/,''))+'</div>'; }
  return h+'</div>';
}
function cardsOf(cats){ var L=[]; (window.WC&&WC.cards||[]).forEach(function(c,i){ if(cats.indexOf(c.cat)>=0) L.push([c,i]); }); return L; }

/* ---------- 寫作中心 ---------- */
var SUBS=[['trans','轉承詞'],['tpl','模板'],['grp','情境單字群'],['wn','作文筆記'],['spk','口語'],['tool','造句・佳句']];
var OPEN={};
function writeHTML(){
  if(window.__wv&&!WS.old) return __wv.html();
  var h=(window.__wv?'<button class="wgb" data-wvback="1">‹ 回作文道場</button>':'')+'<div class="wsub">'+SUBS.map(function(s){ return '<button data-wsub="'+s[0]+'" class="'+(WS.sub===s[0]?'on':'')+'">'+s[1]+'</button>'; }).join('')+'</div>';
  if(!window.WC||!WC.cards.length) return h+'<div class="muted" style="padding:20px">資料載入中…（再點一次分頁）</div>';
  if(WS.sub==='trans'){
    var L=cardsOf(['轉承詞']);
    h+='<div class="wnote">常用轉承詞，每張卡有「基礎→進階→高階」三階，先用得出基礎，再慢慢換成高階。點標題展開。</div>'+L.map(function(x){ return cardHTML(x[0],x[1],!!OPEN[x[1]]); }).join('');
  } else if(WS.sub==='tpl'){
    var cats=['全部','說理','看圖','圖表','書信'];
    h+='<div class="wchips">'+cats.map(function(c){ return '<button data-wcat="'+c+'" class="'+(WS.cat===c?'on':'')+'">'+c+'</button>'; }).join('')+'</div>';
    var L2=cardsOf(['說理','看圖','圖表','書信']).filter(function(x){ return WS.cat==='全部'||x[0].cat===WS.cat; });
    h+='<div class="wnote">每個模板都有骨架（藍字是空格）、三種難度、實際例句和可代換的字。</div>'+L2.map(function(x){ return '<div class="wcat">'+E(x[0].cat)+'</div>'+cardHTML(x[0],x[1],!!OPEN[x[1]]); }).join('');
  } else if(WS.sub==='grp'){
    if(WS.g==null){
      h+='<div class="wnote">依作文情境整理的字群，一組 14 個左右，每個字附常見搭配。</div><div class="wgg">'+WC.groups.map(function(g,i){ var have=g.w.filter(function(x){ return D.byL.has(x.w.toLowerCase()); }).length; return '<button class="wgt" data-wg="'+i+'"><span>'+g.ic+'</span><b>'+E(g.t)+'</b><small>'+g.w.length+' 字</small></button>'; }).join('')+'</div>';
    } else {
      var g=WC.groups[WS.g];
      h+='<div class="wgh"><button class="wgb" data-wg="-1">‹ 全部情境</button></div><div class="wgti">'+g.ic+' '+E(g.t)+'</div><div class="wnote">'+E(g.d)+'</div>'
        +'<button class="wgprac" data-wgprac="'+WS.g+'">🎮 練這一組</button><div class="wgl">'+g.w.map(function(x){ var key=x.w.toLowerCase(), ex=D.byL.has(key); return '<div class="wgw"><div class="wgr"><button class="wgs" data-wsay="'+E(x.w)+'" aria-label="發音">🔊</button><b class="'+(ex?'lk':'')+'" '+(ex?'data-w="'+E(key)+'"':'')+'>'+E(x.w)+'</b><i>'+E(x.p)+'</i><span>'+E(x.z)+'</span></div>'+(x.c.length?'<div class="wgc">'+x.c.map(function(c){ return '<span>'+slot(c)+'</span>'; }).join('')+'</div>':'')+'</div>'; }).join('')+'</div>';
    }
  } else if(WS.sub==='spk'){
    var ids=window.__notes?__notes.idsOf('口語・說法'):[];
    h+='<div class="wnote">從上課筆記整理的口語與各種「說法」，講話和作文都能用。共 '+ids.length+' 組。</div>'+(ids.length?ids.slice(0,60).map(ngCard).join(''):'<div class="muted">還沒有</div>');
  } else if(WS.sub==='wn'){
    var ids2=window.__notes?__notes.idsOf('寫作・翻譯'):[];
    h+='<div class="wnote">作文句、主題翻譯、漫畫作文、連接詞筆記。共 '+ids2.length+' 組。</div>'+(ids2.length?ids2.slice(0,60).map(ngCard).join(''):'<div class="muted">還沒有</div>');
  } else {
    h+='<div class="wnote">造句檢查、佳句、升級對照原本的功能。</div><div class="wtools"><button data-wtool="sn"><span>✍️</span><b>造句檢查</b><small>寫一句，AI 幫你看</small></button><button data-wtool="mk"><span>📚</span><b>佳句模板</b><small>學好句子的寫法</small></button><button data-wtool="up"><span>⬆</span><b>升級對照</b><small>簡單字換成進階字</small></button></div>';
  }
  return h;
}
function toolTab(k){ try{ if(window.WR){ WR.tab=k; WR.word=''; WR.res=null; } }catch(_){} location.hash='write'; }

/* ---------- 複習中心 ---------- */
function reviewHTML(){
  var t=today(), cnt={new:0,weak:0,learn:0,claim:0,known:0,solid:0}, seenAll=0;
  (window.__seen?__seen().list:[]).forEach(function(l){ seenAll++; var k=window.__mastery?__mastery.tier(l):'new'; cnt[k]=(cnt[k]||0)+1; });
  var seen=cnt.weak+cnt.learn+cnt.claim+cnt.known+cnt.solid, T=window.__mastery?__mastery.TIERS:{};
  var KS=['weak','learn','claim','known','solid'];
  var bar=seen?KS.map(function(k){ return cnt[k]?'<i style="flex:'+cnt[k]+';background:'+T[k][2]+'" title="'+T[k][0]+'"></i>':''; }).join(''):'';
  var pool=0; try{ pool=__drill.rvPool().length; }catch(_){}
  return '<button class="rvhero" data-rvgo="lazy"><span>🛋️</span><div><b>懶人複習</b><small>'+(pool?'從學習中、不熟、只看過的 '+pool+' 個字出題':'還沒有看過的不熟單字，先去字典看幾個字')+'</small></div><i>▶</i></button>'
   +(window.__wa?__wa.review():'')
   +'<div class="rvbox"><div class="rvt">我的熟悉度<small>熟悉 '+(cnt.claim+cnt.known+cnt.solid)+' 字＝待驗證＋已驗證＋穩固</small></div>'
   +(seen?'<div class="rvbar">'+bar+'</div><div class="rvleg">'+KS.map(function(k){ return '<button data-rvpool="'+k+'"'+(cnt[k]?'':' disabled')+'><i style="background:'+T[k][2]+'"></i>'+({claim:'待驗證',known:'已驗證'}[k]||T[k][0])+'<b>'+cnt[k]+'</b></button>'; }).join('')+'</div>':'<div class="muted" style="font-size:13px">還沒有紀錄，先從懶人複習開始吧</div>')
   +'<button class="rvlink" data-rvgo="rules">熟悉度怎麼算？</button></div>'
   +'<button class="rvlist0" data-rvgo="table"><span>📋</span><div><b>複習清單</b><small>看過的 '+seenAll+' 個字・搜尋、遮蓋、標熟不熟</small></div><i>›</i></button>'
   +'<div class="rvmore"><div class="rvmh"><span>🎮 其他玩法</span><small>只考看過、還不熟的字</small></div><div class="rvgrid"><button data-rvgo="judge"><span>⚡</span><b>快速判斷</b><small>會不會，秒選</small></button><button data-rvgo="grid"><span>✅</span><b>選認識的</b><small>一次看 12 字</small></button><button data-rvgo="match"><span>🔗</span><b>連連看</b><small>英文配中文</small></button><button data-rvgo="coll"><span>🧷</span><b>字詞搭配</b><small>介係詞填空</small></button><button data-rvgo="freq"><span>🔥</span><b>高頻單字</b><small>考過 3 次以上</small></button><button data-rvgo="point"><span>🎯</span><b>常見考點</b><small>當過答案的字</small></button></div></div>'
;
}

/* ---------- 視圖包裝 ---------- */
var _vd=viewDict;
/* 收藏搬進字典：頂端多一格 ⭐收藏，舊的 #fav 網址自動轉過來 */
var _vf=viewFav;
viewFav=function(m){
  var r=_vf.apply(this,arguments);
  try{ if(curHash==='dict'&&TOP==='fav'&&!(typeof FavS!=='undefined'&&FavS&&FavS.on)){
    var v=m.querySelector('.view'); if(v&&!v.querySelector('.dtop')){ var d=document.createElement('div'); d.innerHTML=segHTML(); v.insertBefore(d.firstChild,v.firstChild); var h1=v.querySelector('.form-row .h1'); if(h1) h1.style.display='none'; }
    var inner=m.onclick; m.onclick=function(e){ if(hubClick(e,true)) return; if(inner) return inner.apply(this,arguments); };
  } }catch(e){ console.error(e); }
  return r;
};
var _rt=route;
route=function(){ if((location.hash||'')==='#fav'){ setTop('fav'); location.replace('#dict'); return; } return _rt.apply(this,arguments); };
viewDict=function(m){
  if(TOP==='fav'){ return viewFav(m); }
  if(TOP==='word'&&(DV.a==='PH')) TOP='phrase'; else if(TOP==='word'&&DV.a==='NT') TOP='notes';
  if(TOP==='write'||TOP==='review'||(TOP==='notes'&&window.__notes)||(TOP==='sets'&&window.__wp)){
    m.innerHTML='<div class="view">'+segHTML()+'<div id="dhub">'+(TOP==='write'?writeHTML():TOP==='notes'?__notes.html():TOP==='sets'?__wp.html():reviewHTML())+'</div></div>';
    m.onclick=function(e){ hubClick(e); }; /* 不能直接掛 hubClick：它回傳 false 會取消預設動作，收合列就點不開 */ return;
  }
  if(TOP==='phrase'&&DV.a!=='PH') DV.a='PH'; if(TOP==='notes'&&DV.a!=='NT') DV.a='NT';
  var r=_vd.apply(this,arguments);
  try{
    var v=m.querySelector('.view'); if(!v) return r;
    var old=v.querySelector('.dtop'); if(old) old.remove();
    var d=document.createElement('div'); d.innerHTML=segHTML(); v.insertBefore(d.firstChild,v.firstChild);
    var ang=v.querySelector('#angles');
    if(ang){ if(TOP==='phrase'||TOP==='notes') ang.style.display='none'; else [].slice.call(ang.querySelectorAll('button')).forEach(function(b){ if(['PH','NT','WR','SC','RV'].indexOf(b.dataset.a)>=0) b.style.display='none'; }); }
    var inner=m.onclick; m.onclick=function(e){ if(hubClick(e,true)) return; if(inner) return inner.apply(this,arguments); };
  }catch(e){ console.error(e); }
  return r;
};
function repaint(){ var m=document.getElementById('main'); if(m) viewDict(m); }
function hubClick(e,onlyTop){
  var t=e.target; if(!t.closest) return false;
  var tp=t.closest('[data-top]'); if(tp){ e.stopPropagation(); setTop(tp.dataset.top); repaint(); window.scrollTo(0,0); return true; }
  if(onlyTop) return false;
  var y=window.scrollY, b;
  if(TOP==='notes'&&window.__notes&&__notes.click(e)) return true;
  if(TOP==='sets'&&window.__wp&&__wp.click(e)) return true;
  if(TOP==='write'&&window.__wv){ if(t.closest('[data-wvback]')){ WS.old=false; repaint(); window.scrollTo(0,0); return true; } if(!WS.old&&__wv.click(e)) return true; }
  if((b=t.closest('[data-wsub]'))){ WS.sub=b.dataset.wsub; WS.g=null; repaint(); return true; }
  if((b=t.closest('[data-wcat]'))){ WS.cat=b.dataset.wcat; repaint(); return true; }
  if((b=t.closest('[data-wcx]'))){ var i=+b.dataset.wcx; OPEN[i]=!OPEN[i]; repaint(); window.scrollTo(0,y); return true; }
  if((b=t.closest('[data-lad]'))){ var card=b.closest('.wcc'); [].forEach.call(card.querySelectorAll('.wclt button'),function(x){ x.classList.toggle('on',x===b); }); [].forEach.call(card.querySelectorAll('.wclp'),function(p){ p.classList.toggle('hid',p.dataset.pane!==b.dataset.lad); }); return true; }
  if((b=t.closest('[data-wsay]'))){ e.stopPropagation(); say(b.dataset.wsay); return true; }
  if((b=t.closest('[data-wcm]'))){ var c=WC.cards[+b.dataset.ci]; mark(c,b.dataset.wcm==='1'); toast(b.dataset.wcm==='1'?'記起來了 ✓':'再多看幾次'); OPEN[+b.dataset.ci]=false; repaint(); window.scrollTo(0,y); return true; }
  if((b=t.closest('[data-wg]'))){ WS.g=+b.dataset.wg<0?null:+b.dataset.wg; repaint(); window.scrollTo(0,0); return true; }
  if((b=t.closest('[data-wgprac]'))){ var g=WC.groups[+b.dataset.wgprac]; var ls=g.w.map(function(x){ return x.w.toLowerCase(); }).filter(function(l){ return D.byL.has(l); }); if(window.__drill&&__drill.startWords) __drill.startWords(ls); return true; }
  if((b=t.closest('[data-wtool]'))){ toolTab(b.dataset.wtool); return true; }
  if((b=t.closest('[data-rvpool]'))){ try{ var RVs=__rvState(); RVs.pool=b.dataset.rvpool; RVs.tlim=80; RVs.tq=''; RVs.tset=false; }catch(_){} location.hash='review'; return true; }
  if((b=t.closest('[data-rvgo]'))){ var k=b.dataset.rvgo; try{ if(window.__say) __say.unlock(); }catch(_){}
    if(k==='table') location.hash='review'; else if(k==='prac') location.hash='practice'; else if(k==='rules'){ var d=document.querySelector('[data-dq=rules]'); if(window.__drill&&__drill.rules) __drill.rules(); } else if(window.__drill) __drill.start(k,{rv:1}); return true; }
  var w=t.closest('[data-w]'); if(w){ openWord(w.dataset.w); return true; }
  return false;
}
document.addEventListener('click',function(e){ var s=e.target.closest&&e.target.closest('[data-wsay]'); if(s&&!e.target.closest('#dhub')){ e.stopPropagation(); say(s.dataset.wsay); } },true);

/* ---------- 樣式 ---------- */
var st=document.createElement('style'); st.id='wdst';
st.textContent=''
+'.dtop{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:4px 0 12px}.dtop button{display:flex;flex-direction:column;align-items:center;gap:1px;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:8px 2px 7px;font:inherit;color:var(--muted)}.dtop button span{font-size:19px;line-height:1.2}.dtop button b{font-size:12px;font-weight:700;white-space:nowrap;letter-spacing:-.3px}.dtop button.on{background:var(--pri);border-color:var(--pri);color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.15)}'
+'.wsub::-webkit-scrollbar,.wchips::-webkit-scrollbar{display:none}.wsub,.wchips{scrollbar-width:none}.wsub{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px}.wsub button,.wchips button{flex:none;border:1px solid var(--line);background:var(--card);border-radius:99px;padding:7px 14px;font:inherit;font-size:14px;font-weight:700;color:var(--muted)}.wsub button.on,.wchips button.on{background:var(--pri-soft);color:var(--pri);border-color:var(--pri)}.wchips{display:flex;gap:6px;margin:4px 0 8px;overflow-x:auto}'
+'.wnote{font-size:13px;color:var(--muted);line-height:1.55;margin:4px 2px 10px}.wcat{font-size:13px;font-weight:800;color:var(--pri);margin:14px 2px 6px}'
+'.wcc{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px 14px;margin-bottom:10px;box-shadow:var(--shadow)}.wcc.open{border-color:var(--pri);border-left:4px solid var(--pri)}.wcch{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;font:inherit;padding:0;text-align:left;color:var(--ink)}.wcct{font-size:16px;font-weight:800;flex:1}.wcca{color:var(--muted);font-size:16px}.wcbd{font-size:11px;border-radius:99px;padding:1px 8px;font-weight:700}.wcbd.k{background:#e3f6ec;color:#0a7a45}.wcbd.l{background:#fdf1d6;color:#a8771a}'
+'.wccu{font-size:13px;color:var(--muted);margin:4px 0 2px}.wcpv{font-family:var(--f-en);font-size:14px;color:var(--ink);background:var(--sunk);border-radius:10px;padding:7px 10px;margin-top:8px}.wslot{background:var(--pri-soft);color:var(--pri);border-radius:5px;padding:0 4px;font-weight:700}'
+'.wcsl{font-size:12px;font-weight:800;color:var(--muted);margin:12px 0 5px;letter-spacing:.5px}.wcsk{margin-top:4px}.wcs1{font-family:var(--f-en);font-size:15px;line-height:1.7;background:var(--sunk);border-radius:10px;padding:8px 10px;margin-bottom:5px}'
+'.wclad{margin-top:12px}.wclt{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px}.wclt button{border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:8px 0;font:inherit;font-size:13.5px;font-weight:700;color:var(--muted)}.wclt button.on{background:var(--pri);color:#fff;border-color:var(--pri)}.wclp.hid{display:none}.wcl{font-family:var(--f-en);font-size:15px;line-height:1.65;padding:8px 10px;border-radius:10px;margin-bottom:5px;border-left:4px solid var(--line);background:var(--sunk)}.wcl.b{border-left-color:#b8c0c8}.wcl.m{border-left-color:#3f7d9f}.wcl.h{border-left-color:#7a5e9a}'
+'.wce1{background:var(--sunk);border-radius:12px;padding:9px 11px;margin-bottom:6px}.wcen{font-family:var(--f-en);font-size:15px;line-height:1.6;display:flex;gap:6px}.wcet{flex:1}.wcen .lk{border-bottom:1px dotted var(--faint)}.wcsp{flex:none;border:0;background:transparent;font-size:15px;opacity:.7;padding:0 2px}.wcez{font-size:13px;color:var(--muted);margin-top:3px;line-height:1.5}'
+'.wcrc{display:flex;flex-wrap:wrap;gap:6px}.wcrc button{border:1px solid var(--line);background:var(--bg);border-radius:99px;padding:5px 11px;font-family:var(--f-en);font-size:13.5px;color:var(--ink)}'
+'.wcn{margin-top:12px;background:var(--no-soft);color:var(--no);border-radius:12px;padding:9px 11px;font-size:13.5px;line-height:1.6}.wcf{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.wcf button{border:0;border-radius:12px;padding:12px;font:inherit;font-weight:800;font-size:14.5px}.wcf0{background:var(--no-soft);color:var(--no)}.wcf1{background:#e3f6ec;color:#0a7a45}'
+'.wgg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.wgt{display:flex;flex-direction:column;align-items:flex-start;gap:2px;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:14px;font:inherit;color:var(--ink);box-shadow:var(--shadow);text-align:left}.wgt span{font-size:28px}.wgt b{font-size:15px}.wgt small{color:var(--muted);font-size:12px}'
+'.wgh{margin-bottom:6px}.wgb{border:0;background:transparent;color:var(--pri);font:inherit;font-weight:700;padding:6px 0}.wgti{font-size:20px;font-weight:800;margin:2px 2px 4px}.wgprac{width:100%;border:0;background:var(--pri);color:#fff;border-radius:14px;padding:13px;font:inherit;font-size:15px;font-weight:800;margin:4px 0 12px;box-shadow:0 3px 0 rgba(0,0,0,.18)}'
+'.wgl{display:flex;flex-direction:column;gap:8px}.wgw{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}.wgr{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.wgr b{font-family:var(--f-en);font-size:17px}.wgr b.lk{color:var(--pri)}.wgr i{font-style:normal;font-size:12px;color:var(--muted)}.wgr span{font-size:14px}.wgs{border:0;background:var(--sunk);border-radius:50%;width:26px;height:26px;font-size:12px;align-self:center}.wgc{display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 0 34px}.wgc span{font-family:var(--f-en);font-size:13px;background:var(--sunk);border-radius:8px;padding:3px 8px}'
+'.wtools{display:grid;grid-template-columns:1fr;gap:10px}.wtools button{display:flex;align-items:center;gap:12px;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:14px;font:inherit;color:var(--ink);text-align:left}.wtools span{font-size:26px}.wtools b{font-size:15.5px}.wtools small{color:var(--muted);margin-left:auto;font-size:12.5px}'
+'.rvhero{display:flex;align-items:center;gap:14px;width:100%;border:0;border-radius:22px;padding:18px;background:linear-gradient(135deg,var(--pri),color-mix(in srgb,var(--pri) 70%,#000));color:#fff;text-align:left;font:inherit;box-shadow:var(--shadow);margin-bottom:12px}.rvhero>span{font-size:40px}.rvhero div{flex:1}.rvhero b{font-size:20px;display:block}.rvhero small{font-size:13px;opacity:.9}.rvhero>i{font-style:normal;font-size:22px;background:rgba(255,255,255,.2);width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center}'
+'.rvbox{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px;margin-bottom:12px}.rvt{font-size:14px;font-weight:800;margin-bottom:8px}.rvbar{display:flex;height:12px;border-radius:99px;overflow:hidden;gap:2px}.rvbar i{display:block}.rvleg{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:8px;font-size:12.5px;color:var(--muted)}.rvleg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px}.rvlink{border:0;background:transparent;color:var(--muted);text-decoration:underline;font:inherit;font-size:12.5px;padding:8px 0 0}'
+'.rvgrid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px}.rvgrid button{display:flex;flex-direction:column;align-items:center;gap:3px;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:12px 4px;font:inherit;color:var(--ink)}.rvgrid span{font-size:24px}.rvgrid b{font-size:12.5px}.rvrow{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rvrow button{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:12px;font:inherit;font-size:14px;color:var(--ink)}'
+'.rvt small{font-weight:500;font-size:12px;color:var(--faint);margin-left:8px}.rvleg button{display:inline-flex;align-items:center;gap:5px;border:0;background:var(--sunk);border-radius:99px;padding:6px 11px;font:inherit;font-size:13px;color:var(--ink)}.rvleg button i{display:inline-block;width:9px;height:9px;border-radius:50%}.rvleg button b{font-weight:700;font-variant-numeric:tabular-nums;color:var(--muted)}.rvleg button[disabled]{opacity:.45}.rvleg{gap:6px!important}'
+'.rvlist0{display:flex;align-items:center;gap:12px;width:100%;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:13px 15px;font:inherit;color:var(--ink);text-align:left;margin-bottom:10px;box-shadow:var(--shadow)}.rvlist0>span{font-size:26px}.rvlist0 div{flex:1;display:flex;flex-direction:column;gap:1px}.rvlist0 b{font-size:15.5px}.rvlist0 small{font-size:12.5px;color:var(--muted)}.rvlist0 i{font-style:normal;font-size:22px;color:var(--faint)}'
+'.rvmore{border:1px solid var(--line);background:var(--card);border-radius:18px;padding:0 14px;margin-bottom:12px}.rvmore>summary{list-style:none;display:flex;align-items:baseline;gap:10px;padding:13px 0;cursor:pointer;font-weight:700;font-size:15px}.rvmore>summary::-webkit-details-marker{display:none}.rvmore>summary small{font-weight:500;font-size:12.5px;color:var(--muted);flex:1}.rvmore>summary::after{content:"›";font-size:20px;color:var(--faint);transition:transform .18s}.rvmore[open]>summary::after{transform:rotate(90deg)}.rvmore .rvgrid{padding-bottom:14px;margin-bottom:0}.rvmh{display:flex;align-items:baseline;gap:10px;padding:13px 0 10px;font-weight:700;font-size:15px}.rvmh small{font-weight:500;font-size:12.5px;color:var(--muted)}.rvmore .rvgrid button{background:var(--bg);min-width:0}.rvmore .rvgrid small{font-size:11px;color:var(--muted);white-space:nowrap}.rvmore .rvgrid button:active{border-color:var(--pri);background:var(--pri-soft)}';
document.head.appendChild(st);
try{ if(curHash==='dict') route(); }catch(_){}
function openWrite(i){ var c=window.WC&&WC.cards[i]; if(!c) return; if(window.__wv&&__wv.openCard){ TOP='write'; WS.old=false; try{ lsSet('vocab.top','write'); }catch(_){} __wv.openCard(c); if(location.hash!=='#dict') location.hash='dict'; else repaint(); window.scrollTo(0,0); return; } TOP='write'; WS.old=true; try{ lsSet('vocab.top','write'); }catch(_){} WS.sub=(c.cat==='轉承詞')?'trans':'tpl'; WS.cat='全部'; WS.g=null; OPEN[i]=true; if(location.hash!=='#dict') location.hash='dict'; else repaint(); setTimeout(function(){ var el=document.querySelector('[data-ci="'+i+'"]'); if(el&&el.scrollIntoView) el.scrollIntoView({block:'start'}); },300); }
function oldSub(k){ WS.old=true; WS.sub=k; WS.g=null; repaint(); window.scrollTo(0,0); }
window.__hub={oldSub:oldSub,openWrite:openWrite,setTop:setTop,repaint:repaint,top:function(){ return TOP; }};
}catch(e){ console.error('wd',e); }
})();
