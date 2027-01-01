/* ===== wfx.js 12-22：衍生字擴充 =====
   資料在 wfxd.js（window.__FXD）。做四件事：
   1. 新字放進 EXT／D.ext（搜尋、例句連結、收藏都跟著有）  2. 併入 7000 字族（D.famx、XPARENT）
   3. 7000 以外的字自成一族（XF），在它的字頁多一張字族表  4. 補衍生字的音標
   新併入又超出「查字範圍」的字（冷僻）在字族表先收起來，按「＋N 個較少用」才展開。 */
(function(){
'use strict';
try{
var ZF=`warrantless|adj. 無搜索票的、未經授權的
discovered|adj. 被發現的
organisational|adj. 組織上的
organizationally|adv. 在組織上
pleaser|n. 討好別人的人
normalisation|n. 正常化、標準化
evolutionarily|adv. 就演化而言
billable|adj. 可開帳單收費的
postoperatively|adv. 在手術後
composter|n. 堆肥桶
forestal|adj. 森林的
ordinariness|n. 平凡、普通
perceiver|n. 感知者、察覺者
institutionally|adv. 在制度上
provocatively|adv. 挑釁地、挑逗地
polarised|adj. 兩極化的
moisturiser|n. 保溼乳液
randomised|adj. 隨機分配的
confusingly|adv. 令人困惑地
gravitationally|adv. 因重力作用
methodologically|adv. 就研究方法而言
janitorial|adj. 清潔管理工作的
demographically|adv. 就人口統計而言
futilely|adv. 徒勞地、白費力氣地
tantalisingly|adv. 吊人胃口地
viscerally|adv. 發自內心深處地`;
var XF=new Map(), ADD=new Set(), OPEN={}, READY=false, N={};
/* 字族表的詞性欄：以單字本身的詞性為準 */
function wpos(w,p){ var P=(w.zh||[]).map(function(x){ return x[0]; }).filter(Boolean); if(!P.length) return p||''; return p&&String(p).split('/').some(function(t){ return P.indexOf(t.replace(/\.?$/,'.'))>=0; })?p:P[0]; }
function lines(s){ return s?s.split('\n').map(function(x){ return x.split('|'); }):[]; }
function load(){
  var F=window.__FXD; if(!F||READY) return; READY=true;
  lines(F.n).forEach(function(r){ if(EXT.has(r[0])||D.byL.has(r[0])) return; var t=+r[3]; EXT.set(r[0],{l:r[0],kk:r[1],zh:r[2],tier:t}); D.ext.push([r[0],r[1],r[2],t]); ADD.add(r[0]); });
  N.words=ADD.size;
  lines(F.k).forEach(function(r){ var e=EXT.get(r[0]); if(e&&!e.kk) e.kk=r[1]; });
  /* 12-31：只寫「某某的變形」的意思改成真正的中文 */
  ZF.split('\n').forEach(function(s){ var r=s.split('|'), e=EXT.get(r[0]); if(!e) return; e.zh=r[1]; D.ext.forEach(function(x){ if(x[0]===r[0]) x[2]=r[1]; }); });
  var n=0;
  lines(F.w).forEach(function(r){
    var l=r[0], w=D.byL.get(r[1]); if(!w||XPARENT.has(l)||!EXT.has(l)) return;
    var fi=D.famOf[w.i];
    if(!(fi>=0)){ fi=D.fam.length; D.fam.push([[w.i,'h','',w.w,'',wpos(w)]]); D.famOf[w.i]=fi; D.famPos[w.i]=0; }
    (D.famx[fi]=D.famx[fi]||[]).push([l,w.i,r[2],r[3],r[4],r[5],r[6]]); XPARENT.set(l,w.l); ADD.add(l); n++;
  });
  N.joined=n; n=0;
  /* 主字庫裡本來沒歸族的衍生字（12-27） */
  lines(F.o).forEach(function(r){
    var c=D.byL.get(r[0]), w=D.byL.get(r[1]); if(!c||!w||(D.famOf[c.i]>=0&&D.fam[D.famOf[c.i]].length>1)) return;
    var fi=D.famOf[w.i];
    if(!(fi>=0)){ fi=D.fam.length; D.fam.push([[w.i,'h','',w.w,'',wpos(w)]]); D.famOf[w.i]=fi; D.famPos[w.i]=0; }
    D.famOf[c.i]=fi; D.famPos[c.i]=D.fam[fi].length; D.fam[fi].push([c.i,r[6],r[2],r[3],r[4],wpos(c,r[5])]); n++;
  });
  N.own=n; n=0;
  /* 12-31：字族表裡沒詞性的補上 */
  D.famx&&Object.keys(D.famx).forEach(function(k){ D.famx[k].forEach(function(r){ var e=EXT.get(r[0]), z=e&&/^([a-z]+\.)/.test(e.zh), m=posOf(r[0]); if(!r[5]||(z&&m&&String(r[5]).split('/').indexOf(m)<0)) r[5]=m||r[5]; }); });
  F.x.split('\n').forEach(function(s){ var g=s.split('~').map(function(x){ return x.split('|'); }).filter(function(r){ return EXT.has(r[0])&&!XPARENT.has(r[0]); }); if(g.length<2) return; n++; g.forEach(function(r){ XF.set(r[0],g); }); });
  N.xfam=n;
  try{ _res.clear(); }catch(e){}
  /* 字首、字尾的「外」字清單 */
  var P=[],S=[]; Object.keys(D.morph).forEach(function(k){ var m=D.morph[k]; if(m.t==='P'||m.t==='S') m.v.forEach(function(v){ if(v.length>1) (m.t==='P'?P:S).push([v,m.t+':'+k]); }); });
  function by(a,b){ return b[0].length-a[0].length; } P.sort(by); S.sort(by);
  lines(F.n).forEach(function(r){ var l=r[0]; [P,S].forEach(function(L,i){ var h=L.find(function(v){ return l.length>v[0].length+2&&(i?l.endsWith(v[0]):l.startsWith(v[0])&&l.length-v[0].length>=4&&(EXT.has(l.slice(v[0].length))||D.byL.has(l.slice(v[0].length)))); }); var s=h&&SEC.map.get(h[1]); if(s&&s.xw&&s.xw.indexOf(l)<0) s.xw.push(l); }); });
  window.__FXD=null;
  var c=document.createElement('script'); c.src='wcm.js'; document.head.appendChild(c);
}
function posOf(l){ var e=EXT.get(l), m=e&&/^(n|v|vt|vi|adj|a|adv|ad|prep|conj|num|pron|int)\./.exec(e.zh); if(m) return ({vt:'v',vi:'v',a:'adj',ad:'adv'}[m[1]]||m[1])+'.';
  if(/ly$/.test(l)&&e&&/地/.test(e.zh)) return 'adv.'; if(/(ness|ment|tion|sion|ity|ism|ist|ance|ence|ship|hood)$/.test(l)) return 'n.'; if(/(able|ible|ous|ive|ful|less|ical|al|ic)$/.test(l)) return 'adj.'; if(/(ize|ise|ify)$/.test(l)) return 'v.'; return ''; }
function zh1(l){ var e=EXT.get(l); return e?e.zh.replace(/^[a-z]+\.\s*/,'').split(/[、；，]/).slice(0,2).join('、'):''; }
var _ft=famTable;
famTable=function(fi,cur,max,curL){
  var h=_ft.apply(this,arguments); if(!(max>=99)||prefRange()>=3) return h;
  var n=0; h=h.replace(/<tr class="x ([^"]*)" data-w="([^"]+)"/g,function(m,c,l){ if(l===curL||!ADD.has(l)||extOK(EXT.get(l))) return m; n++; return '<tr class="x '+c+' wfxh" data-w="'+l+'"'; });
  if(!n) return h;
  if(n<=4) return h.replace(/ wfxh"/g,'"'); /* 只有少數幾個就直接顯示 */
  var o=OPEN[fi]; return '<div class="wfxt'+(o?' on':'')+'" data-wfx="'+fi+'">'+h+'<button type="button" class="wfxm">'+(o?'收起較少用的字':'＋'+n+' 個較少用的字')+'</button></div>';
};
document.addEventListener('click',function(ev){
  var b=ev.target&&ev.target.closest&&ev.target.closest('.wfxm'); if(!b) return; ev.stopPropagation(); ev.preventDefault();
  var t=b.parentNode, k=t.dataset.wfx; OPEN[k]=!OPEN[k]; t.classList.toggle('on',!!OPEN[k]);
  b.textContent=OPEN[k]?'收起較少用的字':'＋'+t.querySelectorAll('tr.wfxh').length+' 個較少用的字';
},true);
function xTable(l){
  return '<table class="fam">'+XF.get(l).map(function(r){ var a=r[5];
    return '<tr class="'+(r[0]===l?'cur':'')+'" data-w="'+esc(r[0])+'" tabindex="0"><td class="ar '+a+'">'+(a==='h'?'':a==='a'?'⇄':'→')+'</td><td class="pre">'+esc(r[1])+'</td><td class="wd">'+esc(r[2])+'<span class="suf">'+esc(r[3])+'</span></td><td class="pos">'+esc(r[4]||posOf(r[0]))+'</td><td class="zh">'+esc(zh1(r[0]))+'</td></tr>'; }).join('')+'</table>';
}
var _rx=renderExt;
renderExt=function(l){
  var r=_rx.apply(this,arguments);
  try{
    var sb=document.querySelector('#sheetInner .sbody'); if(!sb) return r;
    if(XF.has(l)&&!XPARENT.has(l)){
      var d=document.createElement('div'); d.innerHTML='<div class="sec">字族</div><div class="panel" style="padding:10px 12px">'+xTable(l)+'</div>';
      var at=[].find.call(sb.children,function(n){ return n.classList.contains('cmpwrap')||n.classList.contains('wcpext')||n.classList.contains('stline')||(n.classList.contains('sec')&&n.textContent.trim()==='換個角度看'); });
      [].slice.call(d.children).forEach(function(n){ sb.insertBefore(n,at||null); });
    }
    if(XPARENT.has(l)){ var w=D.byL.get(XPARENT.get(l)), t=document.querySelector('#sheetInner .shead .lv'); if(t&&w&&+w.lv>=1) t.textContent='衍生 L'+w.lv; }
  }catch(e){ console.error('wfx',e); }
  return r;
};
var st=document.createElement('style'); st.textContent='.wfxt:not(.on) tr.wfxh{display:none}.wfxm{display:block;margin:6px auto 0;padding:8px 14px;border:0;border-radius:999px;background:var(--sunk);color:var(--muted);font:inherit;font-size:13px}'; document.head.appendChild(st);
function ok(){ try{ return EXT.size>0&&XPARENT.size>0&&SEC.map.size>0; }catch(e){ return false; } }
var k=0; (function w(){ if(ok()){ try{ load(); }catch(e){ console.error('wfx',e); } return; } if(k++<1200) setTimeout(w,50); })();
window.__wfx={n:N,xf:XF,added:ADD};
}catch(e){ console.error('wfx',e); }
})();
