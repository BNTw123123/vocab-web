/* ===== wq.js 12-18b：練習中心（懶人複習、快速判斷、連連看、排一排…）＋熟悉度規則 =====
   由 wr.js 動態載入。路由 #drill。紀錄欄位延伸（Store.rec[l]）：
   [9]連續答對  [10]答對的不同天數  [11]上次答對日  [12]自評未驗證旗標  [13]漏網次數
   熟悉度階梯：新字→不熟→學習中→熟悉(自評，待驗證)→熟悉→穩固 */
(function(){
'use strict';
try{
var $m=function(){ return document.getElementById('main'); };
function E(x){ return esc(String(x==null?'':x)); }
function asay(t){ try{ if(window.__say&&__say.mode&&__say.mode()==='off') return; }catch(_){} say(t); }
function say(t){ try{ if(window.__say) window.__say.now(t); else speak(t); }catch(_){} }
function unlock(){ try{ if(window.__say) window.__say.unlock(); }catch(_){} }
function gloss(w){ return w.gl||zhOne(w)||''; }
function sg(w){ var q=qzh(w); if(q) return (q.lab?q.lab+' ':'')+q.z; var z=(w.zh||[])[0]; if(z&&z[1]&&z[1].length) return (z[0]?z[0]+' ':'')+z[1].slice(0,2).join('、'); return gloss(w); }
function W(l){ return D.byL.get(l); }
/* ---------- 題目品質 QZ（12-21e）----------
   規則（寫在交接文件「題目品質規則」）：
   Q1 題幹中文只用乾淨的意思：去掉〔…〕（…）(…)、[計] 這類領域標記、開頭的英文註解（modal verb、refer to）。
   Q2 沒有乾淨中文意思的字（縮寫 abbr.、只有註解的）不出題；助動詞／代名詞／冠詞／介系詞縮寫（FUNC_SKIP）不出選擇／拼字，因為中文提示太含糊。
   Q3 干擾選項：同詞性、程度相近、不同意思（中文意思不重疊、不同字族、不同字首）、不是功能字。
   Q4 例句：只用完整單句（6–30 字、無底線空格、無選項代號、不是閱讀題幹）；同一個字連著考不重複同一句。
   Q5 題幹／選項都不含答案（maskAns）。 */
var QC={};
function qclean(s){
  s=String(s==null?'':s);
  s=s.replace(/〔[^〕]*〕?/g,'').replace(/（[^）]*）?/g,'').replace(/\([^)]*\)?/g,'');
  s=s.replace(/[=＝][^，、；;,]*/g,'');
  return s.replace(/\s+/g,' ').trim();
}
function qitems(str){
  var raw=String(str==null?'':str);
  if(/^\s*\[[^\]]{1,8}\]/.test(raw)) return [];
  if(/[？?<>]/.test(raw.replace(/〔[^〕]*〕?|（[^）]*）?|\([^)]*\)?/g,''))) return [];
  var s=qclean(raw).replace(/^[^】]*】/,'').replace(/^[^\u3400-\u9fff…]+(?=[\u3400-\u9fff…])/,'');
  return s.split(/[，,；;、]/).map(function(x){ return x.trim(); }).filter(function(x){ return x&&/[\u3400-\u9fff]/.test(x)&&!/[A-Za-z\[\]【】〈〉）)〕]/.test(x); });
}
var QPOS=[[/^(abbr|pref|suf|symbol|neg)/i,'x'],[/^(modal|aux)/i,'aux'],[/^prep/i,'prep'],[/^conj/i,'conj'],[/^pron/i,'pron'],[/^(art|det)/i,'det'],[/^num/i,'num'],[/^int/i,'int'],[/^adv/i,'adv'],[/^(adj|a\b)/i,'adj'],[/^v/i,'v'],[/^n/i,'n']];
function qgrp(p){ p=String(p==null?'':p).trim(); for(var i=0;i<QPOS.length;i++) if(QPOS[i][0].test(p)) return QPOS[i][1]; return ''; }
var QLAB={v:'v.',n:'n.',adj:'adj.',adv:'adv.',prep:'prep.',conj:'conj.',aux:'aux.',pron:'pron.'};
function qzh(w){
  if(!w) return null; var c=QC[w.l]; if(c!==undefined) return c;
  var out=null, src=[];
  (w.zh||[]).forEach(function(p){ src.push([p[0],p[1]||[]]); });
  if(!src.length&&w.tw) w.tw.forEach(function(p){ src.push([p[0],[p[1]]]); });
  for(var i=0;i<src.length&&!out;i++){
    var g=qgrp(src[i][0]); if(g==='x'||!g) continue; /* 沒有詞性的不出題 */
    var lim=i===0&&w.q>0?w.q:3; /* w.q＝人工訂正過的前幾個意思，題目只用這幾個（src/zh-fix） */
    var it=[]; src[i][1].forEach(function(s){ qitems(s).forEach(function(x){ if(it.indexOf(x)<0) it.push(x); }); });
    if(!it.length) continue;
    var pick=[], len=0; it.forEach(function(x){ if(pick.length<lim&&(!pick.length||len+x.length<=12)){ pick.push(x); len+=x.length; } });
    out={g:g,z:pick.join('、'),items:it,lab:QLAB[g]||''};
  }
  QC[w.l]=out; return out;
}
function qfunc(w){ return typeof FUNC_SKIP!=='undefined'&&FUNC_SKIP.has(w.l); }
function qlv(w){ return typeof w.lv==='number'?w.lv:3; }
/* type: any | mc | e2c | c2e | spell | cloze */
function qfit(w,type){
  var q=qzh(w); if(!q||w.pr) return false;
  if(qfunc(w)||/^(aux|pron|det|num|int)$/.test(q.g)) return false;
  if((type==='c2e'||type==='spell')&&w.l.length<=2) return false;
  return true;
}
function qopt(w){ var q=qzh(w); return q?(q.lab?q.lab+' ':'')+q.z:''; }
function qsame(a,b){
  if(a.l===b.l) return true;
  var A=qzh(a), B=qzh(b); if(!A||!B) return false;
  if(A.z===B.z) return true;
  var ai=A.items.slice(0,4), bi=B.items.slice(0,4);
  for(var i=0;i<ai.length;i++) for(var j=0;j<bi.length;j++){
    var x=ai[i], y=bi[j]; if(x===y) return true;
    if(x.length>=2&&y.length>=2&&(x.indexOf(y)>=0||y.indexOf(x)>=0)) return true;
  }
  var a0=ai[0]||'', b0=bi[0]||'';
  if(a0.length>=3&&b0.length>=3) for(var k=0;k<a0.length-1;k++) if(b0.indexOf(a0.substr(k,2))>=0&&/[\u4e00-\u9fff]{2}/.test(a0.substr(k,2))&&!/^[的了是在有和與或之]/.test(a0.substr(k,2))) return true;
  try{ if(D.famOf&&a.i!=null&&b.i!=null&&D.famOf[a.i]>=0&&D.famOf[a.i]===D.famOf[b.i]) return true; }catch(e){}
  if(a.l.length>=5&&b.l.length>=5&&a.l.slice(0,5)===b.l.slice(0,5)) return true;
  return false;
}
/* ---------- 長得像的干擾選項（12-23）：讓「看字形猜」沒那麼好猜；同義或可能也對的一律不放 ---------- */
var SY=null, ZG=null, ITS={};
var SUF2=/^(e|y|s|ed|d|al|ly|er|or|ar|r|ion|tion|ation|ment|ness|ity|ive|ing|ance|ence|ant|ent|able|ible|ful|less|ous|ist|ism|ize|ate|ic|ical|ary|ery|ship|en|th|n|t|ty|cy|es|ies|ied|ier|iest|ially|ably|ally|ative)$/;
function lkData(){
  if(SY) return true; if(!(window.__wcp&&__wcp.raw)) return false;
  var raw=__wcp.raw(); SY={}; ZG={};
  raw.syn.split('\n').forEach(function(l){ var p=l.split('|'); if(!p[1]) return; var ws=p[1].split(';').map(function(x){ return x.split('=')[0]; }); ws.forEach(function(a){ var o=SY[a]=SY[a]||{}; ws.concat((p[2]||'').split(',')).forEach(function(b){ if(b&&a!==b){ o[b]=1; (SY[b]=SY[b]||{})[a]=1; } }); }); });
  String(window.__wsSyn||'').split('|').forEach(function(g,i){ g.split(' ').forEach(function(x){ if(x) (ZG[x]=ZG[x]||[]).push(i); }); });
  return true;
}
function lkItems(w){ var c=ITS[w.l]; if(c) return c; var a=[]; (w.zh||[]).forEach(function(p){ (p[1]||[]).forEach(function(s){ a=a.concat(qitems(s)); }); }); (w.tw||[]).forEach(function(p){ a=a.concat(qitems(p[1])); }); var q=qzh(w); return (ITS[w.l]=a.concat(q?q.items:[])); }
function lkRisk(a,b){ /* true＝可能兩個都對，不能當干擾 */
  lkData();
  if(window.__LKBAD&&__LKBAD[a.l<b.l?a.l+'|'+b.l:b.l+'|'+a.l]) return true;
  if(SY&&SY[a.l]&&SY[a.l][b.l]) return true;
  try{ if(D.famOf&&D.famOf[a.i]>=0&&D.famOf[a.i]===D.famOf[b.i]) return true; }catch(e){}
  var fa={}; [a.l].concat(a.f||[]).forEach(function(v){ fa[String(v).toLowerCase()]=1; }); if([b.l].concat(b.f||[]).some(function(v){ return fa[String(v).toLowerCase()]; })) return true;
  var x=a.l, y=b.l, n=0; while(n<x.length&&n<y.length&&x.charAt(n)===y.charAt(n)) n++;
  if(n>=4&&(n===x.length||SUF2.test(x.slice(n)))&&(n===y.length||SUF2.test(y.slice(n)))) return true;
  var A=lkItems(a), B=lkItems(b), seen={}, groups={};
  A.forEach(function(s){ ((ZG&&ZG[s])||[]).forEach(function(i){ groups[i]=1; }); s.replace(/[\u3400-\u9fff]/g,function(c){ if('的地得使性化者人物事之一不無於有可以被所其子兒頭'.indexOf(c)<0) seen[c]=1; return c; }); });
  return B.some(function(s){ if(((ZG&&ZG[s])||[]).some(function(i){ return groups[i]; })) return true; for(var i=0;i<s.length;i++) if(seen[s.charAt(i)]) return true; return false; });
}
/* 長得像的字只用審過的名單；名單還沒載入或沒有這個字，就照一般方式出 */
function looks(w){
  var L=window.__LKD&&__LKD[w.l]; if(!L) return [];
  return L.split(' ').map(function(l){ return D.byL.get(l); }).filter(function(x){ return x&&qfit(x,'mc'); });
}
/* 從候選裡依序挑彼此不會混淆的字，每 5 個一排 */
function lkRows(cand,rows){ var out=[], cur=[], used={}; for(var r=0;r<rows;r++){ cur=[]; for(var i=0;i<cand.length&&cur.length<5;i++){ var w=cand[i]; if(used[w.l]) continue; if(cur.some(function(o){ return qsame(o,w)||lkRisk(o,w); })) continue; cur.push(w); used[w.l]=1; } if(cur.length===5) out.push(cur.map(function(x){ return x.l; })); } return out; }
var HARD=0;
/* 干擾選項：長得像＞同詞性＞程度相近＞任何，永遠排除意思重疊／同字族／功能字 */
function distQ(w,pool,n,type){
  var q=qzh(w), g=q?q.g:'';
  var base=pool.filter(function(x){ return x.l!==w.l&&qfit(x,'mc')&&!qsame(w,x); });
  if(base.length<n*6){ var seen={}; base.forEach(function(x){ seen[x.l]=1; }); try{ poolWords(true).forEach(function(x){ if(!seen[x.l]&&x.l!==w.l&&qfit(x,'mc')&&!qsame(w,x)) base.push(x); }); }catch(e){} }
  var out=[], used={};
  var cap=1; try{ if(HARD||/^(claim|known|solid)$/.test(tier(w.l))) cap=2; }catch(e){}
  try{ shuffle(looks(w).slice()).forEach(function(x){ if(out.length<cap&&out.length<n&&!used[x.l]&&(!g||qzh(x).g===g)&&!clash(x)){ used[x.l]=1; out.push(x); } }); }catch(e){ console.error(e); }
  function clash(x){ return lkRisk(w,x)||out.some(function(o){ return qsame(o,x)||lkRisk(o,x); }); }
  function take(f){ if(out.length>=n) return; var c=shuffle(base.filter(function(x){ return !used[x.l]&&f(x); })); for(var i=0;i<c.length&&out.length<n;i++){ if(!clash(c[i])){ used[c[i].l]=1; out.push(c[i]); } } }
  var sg=function(x){ return !g||qzh(x).g===g; }, lv=function(x){ return Math.abs(qlv(x)-qlv(w))<=1; };
  take(function(x){ return sg(x)&&lv(x); }); take(sg); take(lv); take(function(){ return true; });
  return out;
}

/* ---------- 例句來源：考題原句＋手寫用法例句＋AI 例句，輪流用、不連著重複 ---------- */
var SXK='vocab.sx', SX=null;
function sxGet(){ if(!SX){ try{ SX=JSON.parse(lsGet(SXK)||'{}'); }catch(e){ SX={}; } } return SX; }
function sxMark(l,id){ try{ var o=sxGet(), a=(o[l]||[]).filter(function(x){ return x!==id; }); a.push(id); delete o[l]; o[l]=a.slice(-6); var ks=Object.keys(o); if(ks.length>700) ks.slice(0,ks.length-700).forEach(function(k){ delete o[k]; }); lsSet(SXK,JSON.stringify(o)); }catch(e){} }
function hsh(s){ var h=5381; for(var i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return (h>>>0).toString(36); }
function sentOK(t){
  t=String(t||'').replace(/[⟦⟧]/g,'').trim(); var n=t.split(/\s+/).length;
  if(n<6||n>30) return false;
  if(/_{2,}|＿|\(\d+\)|（\d+）|\[\d+\]|\([A-J]\)|\n|[\u3400-\u9fff]/.test(t)) return false;
  if(!/^[A-Za-z"“'‘]/.test(t)||!/[.!?"”']$/.test(t)) return false;
  if(/\b(according to the (passage|article|text|author)|which of the following|the passage|the author|the writer)\b/i.test(t)) return false;
  return true;
}
function examCx(w){ return (w.cx||[]).filter(function(x){ return x[1]>=0&&x[2]>x[1]&&x[4]!=='d'&&D.sents[x[0]]&&sentOK(D.sents[x[0]]); }); }
function formRe(w){
  var fs=[w.l].concat(w.f||[]).filter(function(x){ return x&&/^[A-Za-z'-]+$/.test(x); }).sort(function(a,b){ return b.length-a.length; });
  return fs.length?new RegExp('\\b('+fs.map(function(f){ return f.replace(/[-]/g,'\\-'); }).join('|')+')\\b','ig'):null;
}
/* 把一句自由文字變成挖空材料：目標字（含變化形）只能出現一次 */
function textCtx(w,en,zh,src){
  en=String(en||'').trim(); if(!sentOK(en)) return null;
  var re=formRe(w); if(!re) return null; var ms=[], m; while((m=re.exec(en))) ms.push(m);
  if(ms.length!==1) return null;
  return {id:'g'+hsh(en),t:en,a:ms[0].index,b:ms[0].index+ms[0][0].length,zh:zh||'',src:src};
}
function gsAll(l){ var a=[]; try{ a=JSON.parse(lsGet('vocab.gs.'+l)||'[]'); }catch(e){} return Array.isArray(a)?a:[]; }
function ctxPool(w){
  var out=examCx(w).map(function(cx){ return {id:'s'+cx[0],cx:cx,src:'x'}; });
  gsAll(w.l).forEach(function(g){ var c=g&&textCtx(w,g.en,g.zh,'g'); if(c) out.push(c); });
  try{ var u=window.WU&&window.WU[w.l]; if(u&&u.s) u.s.forEach(function(s){ (s.e||[]).forEach(function(e){ var c=e&&textCtx(w,e[0],e[1],'g'); if(c) out.push(c); }); }); }catch(e){}
  var seen={}; return out.filter(function(c){ if(seen[c.id]) return false; seen[c.id]=1; return true; });
}
function pickCtx(w,avoid){
  var all=ctxPool(w); if(!all.length) return null;
  var rec=sxGet()[w.l]||[], av=avoid||[];
  var ok=all.filter(function(c){ return av.indexOf(c.id)<0; }); if(!ok.length) ok=all;
  var fresh=ok.filter(function(c){ return rec.indexOf(c.id)<0; });
  if(fresh.length){ var gen=fresh.filter(function(c){ return c.src==='g'; }), from=(gen.length&&Math.random()<.6)?gen:fresh; return from[Math.floor(Math.random()*from.length)]; }
  ok.sort(function(a,b){ return rec.indexOf(a.id)-rec.indexOf(b.id); }); return ok[0];
}
function ctxCount(w){ return ctxPool(w).length; }

/* ---------- AI 補句：例句太少的字，背景一次請 AI 寫學測風格的新句（存進 vocab.gs.<字>，字頁「換一句」也看得到） ---------- */
var AIB={busy:false,rl:0};
function prefetchSents(ws){
  try{
    if(AIB.busy||Date.now()<AIB.rl||typeof getSample!=='function') return;
    try{ if(prefGet('qAiSent',true)===false) return; }catch(e){}
    var need=ws.filter(function(w){ return w&&/^[a-z-]+$/.test(w.l)&&qfit(w,'mc')&&ctxCount(w)<3&&gsAll(w.l).length<4; }).slice(0,6);
    if(!need.length) return;
    AIB.busy=true;
    var list=need.map(function(w,i){ var q=qzh(w); return (i+1)+'. '+w.w+'（'+(q?q.lab+' '+q.items.slice(0,3).join('、'):'')+'）'; }).join('\n');
    var prompt='你是台灣高中英文老師，要為學測考生出詞彙題的例句。請替下面每個單字各寫 1 句英文單句，風格像學測詞彙題：10–20 個英文字、語境清楚、光看句子就能判斷該字的意思、不是問句、不要片語、單字只出現一次（可用變化形）、用上面列的最常見意思。\n'+list+'\n只回傳 JSON 陣列，不要其他文字：[{"w":"單字","en":"英文句子","zh":"繁體中文翻譯（台灣用語）"}]';
    getSample().then(function(fn){ if(!fn) throw {code:'not_granted'}; return fn(prompt,{modelTier:'quick'}); }).then(function(r){
      var t=String(r&&r.text||''), a=t.indexOf('['), b=t.lastIndexOf(']'); if(a<0||b<a) throw new Error('parse');
      var arr=JSON.parse(t.slice(a,b+1)); var n=0;
      arr.forEach(function(o){ if(!o||!o.w||!o.en) return; var w=need.filter(function(x){ return x.w.toLowerCase()===String(o.w).toLowerCase()||x.l===String(o.w).toLowerCase(); })[0]; if(!w) return;
        var c=textCtx(w,o.en,o.zh,'g'); if(!c) return; var L=gsAll(w.l); if(L.some(function(x){ return x&&x.en===c.t; })) return; L.push({en:c.t,zh:String(o.zh||'').trim()}); try{ lsSet('vocab.gs.'+w.l,JSON.stringify(L)); n++; }catch(e){} });
      AIB.n=(AIB.n||0)+n;
    }).catch(function(e){ if(e&&e.code==='rate_limited') AIB.rl=Date.now()+120000; if(e&&e.code==='not_granted') AIB.rl=Date.now()+3600000; }).then(function(){ AIB.busy=false; });
  }catch(e){ AIB.busy=false; }
}
function safeOpts(w,cands,pool){ var o=[]; cands.concat(distQ(w,pool||poolWords(true),8)).forEach(function(x){ if(o.length<3&&x.l!==w.l&&!qsame(w,x)&&!lkRisk(w,x)&&!o.some(function(y){ return y.l===x.l||qsame(x,y)||lkRisk(x,y); })) o.push(x); }); return o.length===3?o:cands.slice(0,3); }
window.__qz={safe:safeOpts,looks:looks,risk:lkRisk,odds:odds,qzh:qzh,qfit:qfit,opt:qopt,dist:distQ,same:qsame,clean:qclean,ctx:pickCtx,count:ctxCount,prefetch:prefetchSents,mk:mkItem,seq:seqItems,clozeOf:clozeOf,examCx:examCx};
/* 題目防漏答案：中文提示裡出現答案本身（或它的變化形）就遮掉 */
function maskAns(text,ws){
  text=String(text||''); if(!ws) return text; if(!Array.isArray(ws)) ws=[ws];
  var set={}, stems=[];
  ws.forEach(function(w){ if(!w) return; [w.l,w.w].concat(w.f||[]).forEach(function(x){ if(x) set[String(x).toLowerCase()]=1; });
    String(w.l||'').split(/[\s-]+/).forEach(function(p){ var st=p.length>=6?p.replace(/(e|y|s)$/,''):p; if(st.length>=5) stems.push(st); else if(p.length>=3) set[p]=1; }); });
  function chk(t){ var tl=t.toLowerCase(); if(set[tl]) return '＿＿'; for(var i=0;i<stems.length;i++) if(tl.indexOf(stems[i])===0) return '＿＿'; return t; }
  return text.replace(/[A-Za-z][A-Za-z'’-]*/g,function(t){ if(t.indexOf('-')>0&&!set[t.toLowerCase()]) return t.split('-').map(function(x){ return x?chk(x):x; }).join('-'); return chk(t); });
}
window.__maskAns=maskAns;
/* 舊版「中→英」選擇題（闖關地圖用的 index startMC）：題目中文也遮掉選項裡的英文 */
(function(){ function fix(){ try{ var q=document.querySelector('.qbox .qzh:not([data-wqm])'); if(!q){ fix2(); return; } q.setAttribute('data-wqm','1'); var ws=[].map.call(document.querySelectorAll('.qbox .qopt.en span:last-child'),function(s){ var t=s.textContent.trim(); return (D.byL.get(t.toLowerCase())||{l:t.toLowerCase(),w:t}); }); var t0=q.textContent, t1=maskAns(t0,ws); if(t1!==t0) q.textContent=t1; }catch(e){} fix2(); }
  function fix2(){ try{ var qw=document.querySelector('.qbox .qword:not([data-wqm])'); if(!qw) return; qw.setAttribute('data-wqm','1'); var t=qw.textContent.trim(), w=D.byL.get(t.toLowerCase())||{l:t.toLowerCase(),w:t}; [].forEach.call(document.querySelectorAll('.qbox .qopt:not(.en) span:last-child'),function(sp){ var a=sp.textContent, b=maskAns(a,w); if(a!==b) sp.textContent=b; }); }catch(e){} }
  function hook(){ var mm=document.getElementById('main'); if(!mm){ setTimeout(hook,500); return; } new MutationObserver(fix).observe(mm,{childList:true,subtree:true}); }
  hook(); })();

/* ---------- 熟悉度規則 ---------- */
var TIERS={
  new:['新字','⚪','#8a8f98'], weak:['不熟','🔴','#c9472f'], learn:['學習中','🌱','#a8771a'],
  claim:['熟悉（待驗證）','🔍','#3f7d9f'], known:['熟悉','🟢','#0f766e'], solid:['穩固','🏅','#7a5e9a']
};
function tier(l){
  var r=Store.rec[l]; if(!r||!r[0]) return 'new';
  if(r[0]===1) return ((r[9]|0)>0||r[14]===1)?'learn':'weak';
  if(r[12]===1) return 'claim';
  if((r[5]|0)>=14 && (r[10]|0)>=(lvEasy(l)?2:3) && solidProof(l,r)) return 'solid';
  return 'known';
}
function tierLine(l){
  var r=Store.rec[l]||[], k=tier(l), s=(r[9]|0), can=canProve(l);
  if(r[24]&&k==='learn') return '模糊：之後會抓出來考，中翻英、英翻中都答對就升「熟悉」'+(isWrite(l)?'（這個字要拼對）':'');
  if(k==='learn'&&r[14]===1&&!(r[9]|0)) return '學習中：剛答錯一次，先留在學習中；連續再錯才會變「不熟」';
  if(k==='learn'){ var need=[]; if(fast(r,l)) return '學習中：常見字，再答對一次就升「熟悉」'+(proven(r,l)?'':'（這個字寫作常用，要拼對）'); if((r[10]|0)<2) need.push('不同天再答對'); if(!proven(r,l)) need.push('打字拼對一次（寫作常用字）'); if((r[3]|0)&&s<3) need.push('連續答對 3 次'); return '學習中：'+(need.length?'還要'+need.join('、')+'，才升「熟悉」':'再答對一次就升「熟悉」'); }
  if(k==='claim') return '待驗證：'+(proven(r,l)?'':'打字拼對一次（寫作常用字），加上')+'兩個不同天答對，才算通過';
  if(k==='weak') return '不熟：答對一次先升到「學習中」';
  if(k==='known') return '熟悉：升「穩固」要間隔 14 天以上、'+(isWrite(l)?'拼字':'')+'考過（對戰不算）';
  if(k==='solid') return '穩固：隔很久、用考的都還記得';
  return '新字';
}
/* 12-31 鑑別題：打字拼寫（r[19]&1）、考古題（r[19]&2）。r[20]＝通過鑑別題的不同天數，r[21]＝最後那天。對戰、用猜的選擇題、自評都不算。 */
function canSpell(w){ return qfit(w,'spell')&&w.l.length>=4&&w.l.length<=11&&!/[^a-z]/.test(w.l); }
function canProve(l){ try{ var w=D.byL.get(l); return !!w&&(canSpell(w)||vqOf(l).length>0); }catch(e){ return false; } }
var WRITE=' abstract academic accent access account accountant accurate achieve adapt admire adolescent adopt advanced advantage advertise afford agriculture aisle allergy alternative ambitious analyze ancestor ancient anxiety anxious apologize appearance appetite applause appliance architect argue arrest arrival arrogant article artificial ashamed assignment assist athlete atmosphere attract attraction audience authentic author authority automatic bankrupt bargain barrier belief benefit biography bloom board boil border brake breed breeze broadcast budget bully burden burglar calorie campaign candidate career carpenter casual celebrity cell century ceremony challenge champion chapter character charity cheat cheerful chemical cherish childhood chilly chore chronic citizen classical cliff climate coal coast collapse colleague collection colony comedy communicate community commute companion compassion competition composer compromise concentrate concert conductor confidence conflict consequence considerate consumer consumption contagious contaminate content continent contribute convenience convince corruption costume cough courageous craft creative creativity crime criminal critic crop cruel cuisine cure currency curriculum custom customs data deadline debt decline decorate decrease defeat defend delay delicious democracy departure dependent deposit desert destination destroy device devote diagnose dialect diet digital diligent dine director disaster discipline discount discovery disease dishonest display distract diversity divorce documentary donate donation download drought dynasty earthquake ecosystem editor efficient effort elderly election electricity elegant emission emphasize employer encourage enemy equality erupt essential ethical evaluate evidence exaggerate exception excitement exclude exhaust exhibition exotic expense experiment explore expression extinct fabric facility failure fare fashion fatigue faucet fertile fever fiction flavor flight flood fluent forecast forgive formal fortune fraud freedom fuel furious furniture galaxy gallery gender gene generate generation generous gesture global goal government graduate grain grateful gratitude gravity greedy greenhouse guilty habitat harbor harvest headline helmet heritage hesitation highway honesty hopeful horizon household housing humid humorous imaginary imagination immune impact income increase independent indicate indifferent infection influence ingredient inherit injury innocent innovation inspire instinct instructor instrument insurance interact interrupt invade invention invest issue jealous jewelry journalist judge justice labor laboratory landlord landmark landscape lantern laughter launch laundry leak librarian license lightning lipstick loan loyal luggage majority mammal marriage masterpiece mature mayor mechanic melody melt memorable memorize mental military minority mission moderate modest monument motivate murder muscle native needy negotiate neighbor novel nuclear nutrition obey observe obstacle opinion opponent opportunity oppose optimistic orbit orchard orchestra organic origin original orphan outfit overcome overwhelm panic participate passenger passport password patient peace pedestrian pension percentage perform perspective persuade pessimistic phenomenon platform plot plumber poet poetry policy pollute population portion portrait potential pottery poverty pray predator prejudice preserve president pressure prevent prey privacy privilege profession profit promote proportion protect protest prove publish punish purchase reasonable recall receipt recipe recognize recover recycle reduce reform refund region regret relax reliable religion religious rely remain rent repair replace rescue research resemble reservation resident resign resource respect responsible retire reunion review rhythm ritual roast route rude rumor rural sacrifice salary satellite scene scenery scholarship script sculpture selfish semester shelter shortage sibling sidewalk sigh significant sincere skyscraper slavery software soil solar sorrow source souvenir spare species spectator spicy spread stadium stage steam steep stereotype stir storm stress struggle stubborn subsidy substance success suggest support surface surgeon surgery surrender survey survivor suspect sustainable sweep symbol sympathy symptom tame tear technology telescope temperature theft theme theory thunder timid tolerance tomb tourism tournament tradition tragedy transfer translate treaty tremble trial tropical trust tuition typhoon universe update upset urban vacuum valley vegetarian vehicle victim victory violence violent virtual virus visual vitamin vocabulary volcano voluntary volunteer vote waste wealthy weapon welfare wildlife withdraw witness worship ';
function isWrite(l){ var w=D.byL.get(l); return !!w&&WRITE.indexOf(' '+l+' ')>=0&&canSpell(w); }
/* 一般字照原本的考法就能升；作文、翻譯常用字要打字拼對過 */
function proven(r,l){ return !isWrite(l)||((r[19]|0)&1)>0; }
/* L1–L2 常見字加速：從沒錯過的話，答對兩次（含一次鑑別題，同一天也行）或兩個不同天答對就升熟悉 */
function lvEasy(l){ var w=D.byL.get(l); return !!w&&w.lv>=1&&w.lv<=2; }
function fast(r,l){ return lvEasy(l)&&!(r[3]|0); }
function fastPass(r,l){ return fast(r,l)&&(r[2]|0)>=2&&proven(r,l)&&(!!(r[19]|0)||(r[10]|0)>=2); }
/* 學習中／待驗證還差幾步（一次答對可以同時補好幾項） */
function steps(l){ var r=Store.rec[l]; if(!r) return 9; if(fast(r,l)) return Math.max(1,(r[2]|0)>=2?1:2-(r[2]|0));
  var day=Math.max(0,2-(r[10]|0)), p=proven(r,l)?0:1, s=(r[0]===1&&(r[3]|0))?Math.max(0,3-(r[9]|0)):0; return Math.max(1,day,p,s); }
/* 符合加速條件的舊紀錄直接升（重複跑也沒差） */
function easyUp(){ try{ if(typeof currentProfile==='undefined'||!currentProfile||!Store.rec||(Store.pid&&Store.pid!==currentProfile.id)||(DR&&!DR._end)) return; var n=0, t=today();
  Object.keys(Store.rec).forEach(function(l){ var r=Store.rec[l]; if(!r||r[24]||!(r[0]===2&&r[12]===1||r[0]===1&&r[14]!==1)||(r[3]|0)||!D.byL.has(l)||!proven(r,l)||(r[2]|0)<2||(r[10]|0)<(D.byL.get(l).lv>=5?3:2)) return;
    r[0]=2; r[12]=0; r[5]=Math.max(r[5]|0,7); r[4]=Math.max(r[4]|0,t+7); r[18]=2; try{ Store.touch(l); }catch(_){} n++; });
  if(n){ try{ Store.flush(); }catch(_){} try{ toast(n+' 個沒錯過、跨天都答對的字升「熟悉」'); }catch(_){} } }catch(e){ console.error(e); } }
setTimeout(easyUp,9000); setInterval(easyUp,60000);
function solidProof(l,r){ if(r[22]||!canProve(l)) return true; /* r[22]＝改版前就有的紀錄，照舊 */
  return (r[20]|0)>=(lvEasy(l)?1:2) && proven(r,l); }
function credit(r,bits){ var t=today(); if(bits&1) bits|=4; r[19]=(r[19]|0)|bits; if(r[21]!==t){ r[20]=(r[20]|0)+1; r[21]=t; } }
/* 答錯不直接變不熟：第一次錯 → 學習中（r[14]=1 記一次失誤）；已經在失誤中又錯，或本來就不熟 → 不熟 */
function relKnown(w){
  var fi=D.famOf?D.famOf[w.i]:-1; if(!(fi>=0)) return false;
  var ks=(D.fam[fi]||[]).map(function(r){ return D.words[r[0]]&&D.words[r[0]].l; }).concat(((D.famx&&D.famx[fi])||[]).map(function(r){ return r[0]; }));
  return ks.some(function(x){ if(!x||x===w.l) return false; var r=Store.rec[x]; if(!r||r[0]!==2) return false;
    var s=x.length<w.l.length?x:w.l, g=s===x?w.l:x; return g.indexOf(s.slice(0,Math.min(4,s.length)))>=0; }); /* 要看得出是同一個字的變化，不是同義字 */
}
function odds(l){
  try{ var w=D.byL.get(l); if(!w){ var p=typeof XPARENT!=='undefined'&&XPARENT.get(l), pr=p&&Store.rec[p]; return pr&&pr[0]===2?'easy':'mid'; }
    if(relKnown(w)) return 'easy'; var n=w.lv>0?w.lv:(w.dlv||6); return n<=2?'easy':n<=4?'mid':'hard'; }catch(e){ return 'mid'; }
}
function slip(r,before){
  var again=(before==='weak')||(before==='learn'&&r[14]===1&&!(r[9]|0));
  r[9]=0; r[12]=0; r[0]=1; r[14]=again?0:1;
}
/* 01-01 作答秒數：只看練習裡的選擇、填字、拼字（對戰、限時、大題、文章不看）。超過門檻＝還在慢慢刪選項，答對但不算升級；超過 60 秒當作離開，不算慢。 */
function slowLimit(it){
  if(it.type==='mc') return 8;
  if(it.type==='cloze') return Math.min(30,Math.max(12,6+String(it.c&&it.c.full||'').split(/\s+/).length*.5));
  if(it.type==='spell') return 8+String(it.l).length*1.2+(it.fill?6:0);
  return 0;
}
function tooSlow(l){ try{ var it=DR&&DR.items[DR.i]; if(!it||it.l!==l||!it._t0||it._away) return false; var lim=slowLimit(it), s=(Date.now()-it._t0)/1000; if(lim&&s>lim&&s<=60){ it._slow=1; return true; } }catch(e){} return false; }
document.addEventListener('visibilitychange',function(){ try{ var it=DR&&DR.items[DR.i]; if(it&&document.visibilityState==='hidden') it._away=1; }catch(e){} });
/* 想太久：連續、跨天、間隔、層級都停在原地（熟悉的不掉），兩天內再考 */
function holdBack(r,s,t){
  var old=s||[];
  r[0]=old[0]===2?2:1; r[5]=old[5]||0; r[9]=old[0]===2?(old[9]|0):Math.max(1,old[9]|0); r[10]=old[10]|0; r[11]=old[11]||0; r[12]=old[12]||0; r[14]=0;
  r[4]=old[4]>t?Math.min(old[4],t+2):t+1;
}
function answer(l, ok, kind){
  window.__inAns=1; try{ return answer0(l,ok,kind); } finally{ window.__inAns=0; }
}
function answer0(l, ok, kind){
  var r0=Store.rec[l], before=tier(l), prevSt=r0?r0[0]:0, t=today();
  if(ok && window.__peek && __peek.take(l)){ try{ grade(l,1); }catch(e){} try{ Store.touch(l); }catch(e){} return {before:before, after:tier(l), peek:true}; }
  var slow=ok&&kind!=='claim'&&tooSlow(l), s0=r0?r0.slice():null;
  window.__guess=kind==='guess'?1:0; window.__xpKind=kind; try{ grade(l, ok?2:0); }catch(e){} window.__guess=0; window.__xpKind=null;
  var r=ensure(l), ev=window.__ev|0; window.__ev=0; r[18]=2;
  if(slow){ holdBack(r,s0,t); try{ Store.touch(l); }catch(e){} return {before:before, after:tier(l), slow:true}; }
  if(ok&&ev===8) r[19]=(r[19]|0)|8; else if(ok&&ev) credit(r,ev);
  if(!ok) r[19]=(r[19]|0)&~12; /* 答錯：兩個方向重新算 */
  var bonus=kind!=='claim'&&prevSt!==2&&r[15]>0&&r[15]<t&&t-r[15]<=7;
  if(ok){
    r[9]=(r[9]|0)+1; if(r[11]!==t){ r[10]=(r[10]|0)+1; r[11]=t; }
    if(bonus){ r[9]++; r[10]++; }
    if(r[15]>0&&r[15]<t) r[15]=0;
    if(kind==='claim'){ if(prevSt!==2||r[12]===1) claimed(l,r); }
    else {
      if(r[12]===1 && ((r[10]>=2 && proven(r,l)) || fastPass(r,l))){ r[12]=0; r[5]=Math.max(r[5]||0,7); r[4]=Math.max(r[4]||0,t+7); }
      if(prevSt!==2 && r[12]!==1){
        var hd=!(r[3]|0)&&odds(l)==='hard';
        if(!r[24] && (fastPass(r,l) || (proven(r,l) && (hd ? (r[9]>=3 && r[10]>=3) : ((r[9]>=3 || (!(r[3]|0) && r[9]>=2)) && r[10]>=2))))){ r[0]=2; r[5]=Math.max(r[5]||0,7); r[4]=t+r[5]; }
        else if(r[0]===2){ r[0]=1; }
      }
      if((ev&13) && (r[19]&4) && (r[19]&8) && proven(r,l) && (r[0]!==2||r[12]===1||r[24])){ r[0]=2; r[12]=0; r[24]=0; r[5]=Math.max(r[5]||0,7); r[4]=t+7; }
    }
  } else {
    if(r[12]===1) r[13]=(r[13]|0)+1;
    slip(r,before); r[15]=0;
  }
  if(ok&&r[0]!==2&&(r[16]|0)>=3&&r[4]>t+1) r[4]=t+1;   /* 好幾天一直回來查、還不熟：每天都考 */
  if(ok) r[14]=0;
  try{ Store.touch(l); }catch(e){}
  return {before:before, after:tier(l)};
}
window.__mastery={tier:tier, answer:answer, TIERS:TIERS};
/* 01-01 使用者回報「沒顯示答案」：翻卡的字沒有中文時（7000 字外的衍生字、專有名詞），補上拆解或提示。資料補上中文後這段就不會出現 */
function noZh(w){
  var z=zhOne(w); if(z) return E(z);
  var sg=w.sg||[], b=sg.filter(function(p){ return p[1]&&String(p[1]).indexOf('B:')===0; })[0], bw=b&&D.byL.get(String(b[1]).slice(2));
  if(bw&&gloss(bw)) return '<span data-w="'+E(bw.l)+'" style="text-decoration:underline">'+E(bw.w)+'</span>（'+E(gloss(bw))+'）的衍生字：'+E(sg.map(function(p){ return p[0]; }).join(' ＋ '));
  return '字庫還沒有這個字的中文，按「翻譯整句」看意思';
}
try{ var _rsZ=renderSession; renderSession=function(){ var out=_rsZ.apply(this,arguments); try{ if(session&&session.type==='flash'&&session.shown){ var q=document.querySelector('#main .flip .qzh'), w=D.byL.get(session.items[session.i]); if(q&&w&&!q.textContent.trim()) q.innerHTML=noZh(w); } }catch(e){ console.error(e); } return out; }; }catch(e){ console.error(e); }
/* 01-01 使用者要求「模糊」：看過、覺得熟又不太熟。先放回學習中，之後抓出來考。r[24]＝標的那天，r[25]＝標之前的狀態（再按一次還原） */
function markFuzzy(l){
  var r=ensure(l), t=today();
  if(r[24]){ var o=r[25]; r[24]=0; if(Array.isArray(o)){ r[0]=o[0]; r[4]=o[1]; r[5]=o[2]; r[9]=o[3]; r[12]=o[4]; r[14]=o[5]; } r[7]=t; Store.touch(l); return false; }
  for(var i=0;i<24;i++) if(r[i]==null) r[i]=i===6?250:0;
  r[25]=[r[0],r[4],r[5],r[9],r[12],r[14]];
  r[24]=t; r[0]=1; r[9]=1; r[12]=0; r[14]=0; r[5]=1; r[4]=t+1; r[7]=t; if(!r[1]) r[1]=1;
  r[18]=2; r[19]=(r[19]|0)&~12; r[22]=1; r[23]=0; Store.touch(l); return true;
}
function fzToast(on){ try{ toast(on?'標成模糊，明天起抓出來考':'取消模糊'); }catch(e){} }
window.__fuzzy={mark:markFuzzy,is:function(l){ return !!(Store.rec[l]||[])[24]; }};
/* 按「熟悉／不熟」就不算模糊了 */
var fzWord='';
document.addEventListener('click',function(e){ try{ if(e.target.closest&&e.target.closest('#knowBtn,#learnBtn')&&fzWord){ var r=Store.rec[fzWord]; if(r&&r[24]){ r[24]=0; Store.touch(fzWord); } } }catch(_){} },true);
try{ var _mfz=markEat; markEat=function(l){ var out=_mfz.apply(this,arguments); var r=Store.rec[l]; if(r&&r[24]){ r[24]=0; try{ Store.touch(l); }catch(e){} } return out; }; }catch(e){ console.error(e); }
/* 單字頁：熟悉／模糊／不熟 */
function fzButton(l){
  fzWord=l;
  var k=document.querySelector('#sheetInner #learnBtn'); if(!k||document.getElementById('fzBtn')||!D.byL.has(l)) return;
  var on=window.__fuzzy.is(l), b=document.createElement('button'); b.className='btn fz'+(on?' on':''); b.id='fzBtn'; b.textContent='模糊';
  k.parentNode.insertBefore(b,k); if(on) k.classList.remove('on');
  b.onclick=function(ev){ ev.stopPropagation(); fzToast(markFuzzy(l)); renderWord(l,{noSeen:true}); };
}
try{ var _rwF=renderWord; renderWord=function(l,o){ var out=_rwF.apply(this,arguments); try{ fzButton(l); }catch(e){ console.error(e); } return out; }; }catch(e){ console.error(e); }
/* 滑卡：熟悉｜↶｜模糊｜不熟 */
try{
  swipeBtnsHTML=function(){ return '<div class="swipebtns fz3" id="sbtns"><button class="k" id="bk">← 熟悉</button><button class="undo" id="bundo" aria-label="復原">↶</button><button class="fz" id="bf">模糊</button><button class="u" id="bu">不熟 →</button></div>'; };
  var _bsb=bindSwipeBtns; bindSwipeBtns=function(){ _bsb.apply(this,arguments); var f=document.getElementById('bf'); if(f) f.onclick=fzSwipe; };
}catch(e){ console.error(e); }
function fzSwipe(){
  var dk=ActiveDeck; if(!dk||swiping||dk.pos>=dk.items.length||!document.getElementById('vcard')) return;
  var it=dk.items[dk.pos], l=deckKey(dk,it); if(!D.byL.has(l)){ toast('這張不是單字，用熟悉／不熟'); return; }
  var t=today(), prev=Store.rec[l]?Store.rec[l].slice():null, prevLog=JSON.stringify(Store.log[dayKey(t)]||null);
  if(!window.__fuzzy.is(l)) markFuzzy(l); fzToast(true);
  dk.hist.push({l:l,prev:prev,prevLog:prevLog,ins:-1,again:false,it:it,day:dayKey(t)}); if(dk.hist.length>60) dk.hist.shift();
  dk.pos++; renderDeck();
}
try{ var fzs=document.createElement('style'); fzs.textContent='.swipebtns.fz3{grid-template-columns:1fr auto auto 1fr;gap:8px}.swipebtns .fz{background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line);padding:14px 14px}.actbar .btn.fz.on{background:#e8a23a;color:#fff;border-color:#e8a23a}'; document.head.appendChild(fzs); }catch(e){}
/* 12-23：單字卡按「熟悉」、右滑熟悉。本來就熟悉的不動；新標的：簡單字直接算，其他要抽考 */
function sure(l){ var r=Store.rec[l]; return !!r&&r[0]===2&&r[12]!==1; }
function claimed(l,r){ var t=today(); r[18]=2; if(r[24]) r[24]=0;
  if((r[2]|0)<2 && D.byL.has(l)){ r[0]=1; r[12]=0; r[9]=Math.max(r[9]|0,1); r[5]=2; r[4]=t+2; }
  else { r[0]=2; r[12]=1; r[5]=3; r[4]=t+3; } }
/* explicit＝單字頁按鈕「熟悉」：算待驗證（仍要考過才算通過） */
function selfMark(l,explicit){ var r=Store.rec[l]; if(!r||r[0]!==2||!D.byL.has(l)) return;
  if(explicit){ r[18]=2; r[12]=1; r[5]=3; r[4]=today()+3; } else claimed(l,r);
  try{ Store.touch(l); }catch(e){} }
try{ var _mkS=markEat; markEat=function(l,known){ var was=sure(l), n=((Store.rec[l]||[])[1])|0; var out=_mkS.apply(this,arguments); var r=Store.rec[l];
  if(r&&(r[1]|0)>n){ if(!known) r[12]=0; else if(!was) selfMark(l); } return out; }; }catch(e){ console.error(e); }
try{ var _skS=setKnown; setKnown=function(l,on){ var was=sure(l); var out=_skS.apply(this,arguments); if(!on){ var r=Store.rec[l]; if(r){ r[12]=0; try{ Store.touch(l); }catch(e){} } } else if(!was) selfMark(l,1); return out; }; }catch(e){ console.error(e); }
/* 12-31：答題（任何練習）第一次答對一律先「學習中」；舊版測驗的間隔算法也不能單獨把字升成熟悉 */
try{ var _gq=grade; grade=function(l,g){ var r0=Store.rec[l], wasNew=!r0||!r0[0], was2=!!r0&&r0[0]===2, bf=null, ses=''; try{ if(!window.__inAns&&typeof session!=='undefined'&&session) ses=String(session.type||''); if(g===0&&/^(mc|cloze|poly)$/.test(ses)) bf=tier(l); }catch(_){} var out=_gq.apply(this,arguments);
  try{ var r=ensure(l), t=today(); if(bf){ slip(r,bf); } else if(g>=2&&!window.__inAns){ r[14]=0; if(ses==='cloze') credit(r,2); }
    if(g>=2){ if(wasNew){ r[0]=1; r[12]=0; r[4]=t+2; if(!window.__inAns){ r[9]=1; r[10]=1; r[11]=t; } }
      else if(!window.__inAns&&!was2&&r[0]===2&&D.byL.has(l)&&!(proven(r,l)&&(r[10]|0)>=2)&&!fastPass(r,l)) r[0]=1; }
    Store.touch(l); }catch(e){ console.error(e); } return out; }; }catch(e){ console.error(e); }
/* 01-01 使用者要求：12-31 的重審讓熟悉掉太多 → 用備份（vocabuse.mig.rule3、雲端 bk-rule3-*）還原；重審之後又答錯的保留現況。r[22]=1＝已還原 */
var BK=null, bkBusy=0;
async function loadBk(pid){
  var o={}; try{ o=JSON.parse(localStorage.getItem('vocabuse.mig.rule3.'+pid)||'{}')||{}; }catch(e){}
  if(Store.mode==='cloud'&&Store.db){ var q=await Store.db.collection(Store.base()).get(); var ds=(q&&q.docs||[]).filter(function(x){ return String(x.id).indexOf('bk-rule3-'+pid+'-')===0; });
    ds.map(function(x){ return x.data(); }).sort(function(a,b){ return a.t-b.t; }).forEach(function(x){ try{ JSON.parse(x.w).forEach(function(p){ if(!o[p[0]]) o[p[0]]=p[1]; }); }catch(e){} }); }
  return o;
}
function restore(){ try{ if(typeof currentProfile==='undefined'||!currentProfile||!Store.rec||(Store.pid&&Store.pid!==currentProfile.id)||(DR&&!DR._end)) return;
  var pid=currentProfile.id||currentProfile.name;
  if(!BK||BK.pid!==pid){ if(bkBusy) return; bkBusy=1; loadBk(pid).then(function(o){ BK={pid:pid,o:o}; bkBusy=0; restore(); }).catch(function(e){ bkBusy=0; console.warn('restore',e&&e.message); }); return; }
  var n=0;
  Object.keys(BK.o).forEach(function(l){ var b=BK.o[l], r=Store.rec[l]; if(!Array.isArray(b)||!r||r[22]||(r[3]|0)>(b[3]|0)) return;
    for(var k=0;k<23;k++) if(r[k]==null) r[k]=k===6?250:0;
    var down=r[0]!==b[0]||(r[12]|0)!==(b[12]|0);
    if(down){ var up=r[0]===2&&r[12]!==1; if(!up){ r[0]=b[0]; r[12]=b[12]|0; r[4]=b[4]|0; r[14]=b[14]|0; } r[5]=Math.max(r[5]|0,b[5]|0); r[9]=Math.max(r[9]|0,b[9]|0); n++; }
    r[22]=1; r[18]=2; try{ Store.touch(l); }catch(_){} });
  if(n){ try{ Store.flush(); }catch(_){} try{ toast('已把 '+n+' 個字的熟悉度恢復成原本的'); }catch(_){} }
  spot();
}catch(e){ console.error(e); } }
setTimeout(restore,4000); setInterval(restore,15000);
/* 抽考：原本就熟悉、但總共只答對一次的 4–6 級字，熟悉度照舊，每天排 30 個出來考（考法照舊）；答錯才退。r[23]=1＝已排進 */
function isSpot(l){ var r=Store.rec[l]; return !!r&&r[23]===1&&r[0]===2&&(r[2]|0)<=1; }
function spot(){ try{ var t=today(), list=Object.keys(Store.rec).filter(function(l){ var r=Store.rec[l], w=D.byL.get(l); return r&&w&&w.lv>=4&&r[0]===2&&(r[2]|0)<=1&&!r[23]; });
  if(!list.length) return; list.sort(function(a,b){ return (Store.rec[a][7]|0)-(Store.rec[b][7]|0); });
  list.forEach(function(l,i){ var r=Store.rec[l]; for(var k=0;k<24;k++) if(r[k]==null) r[k]=k===6?250:0; r[23]=1; r[4]=t+Math.floor(i/30); r[18]=2; try{ Store.touch(l); }catch(_){} });
  try{ Store.flush(); }catch(_){} try{ toast(list.length+' 個只答對過一次的 4–6 級字，每天抽考 30 個'); }catch(_){} }catch(e){ console.error(e); } }
function rulesHTML(){
  var rows=[['⚪','新字','還沒看過'],['🔴','不熟','看過但沒記住，或答錯了'],['🌱','學習中','答對了，但還沒跨兩天都答對'],['🔍','待驗證','自己按熟悉／認識過兩次以上，考過就通過'],['🟢','熟悉','兩個不同天答對。作文、翻譯常用字還要打字拼對過。錯過的字要連續答對 3 次。1–2 級沒錯過的答對兩次就升'],['🏅','穩固','熟悉後間隔 14 天以上，還考得過（作文、翻譯常用字要會拼）']];
  return '<div class="dqrule"><div class="dqrt">熟悉度怎麼算？</div>'+rows.map(function(x){ return '<div class="dqrr"><span>'+x[0]+'</span><b>'+x[1]+'</b><small>'+x[2]+'</small></div>'; }).join('')+'<div class="dqrn">原本就熟悉、但只答對過一次的 4–6 級字，熟悉度照舊，每天抽 30 個考，答錯才退。<br>🔁 中翻英（選擇或拼字）和英翻中都答對，直接升「熟悉」；答錯就重新算。<br>〰️ 覺得熟又不太熟：按「模糊」，之後抓出來考。<br>⏱️ 練習裡的選擇、填字、拼字想太久才答對：不扣熟悉度，但這次不算升級，兩天內再考。對戰和限時的不看秒數。<br>🔍 選擇題、拼字題<b>作答前</b>點字查過，答對只算模糊。</div></div>';
}

/* ---------- 題目材料 ---------- */
function cfgPool(){ return poolWords().filter(function(w){ return !!gloss(w)&&qfit(w,'mc'); }); }
function byFreq(a,b){ return (b.np-a.np)||(b.t-a.t); }
function posOf(w){ return (w.pos||'')[0]||''; }
function dist(w,pool,n){ return distQ(w,pool,n); }
/* ---------- 出題單 ---------- */
/* 句子填空只出大考「詞彙題」原題：選項就是當年的四個，一定只有一個答案 */
var VQ=null;
function vqOf(l){
  if(!VQ){ VQ={}; D.q.forEach(function(q){ if(q.t!=='v'||!q.o||q.o.length!==4) return; var a=q.o[q.a].toLowerCase(), x=D.byL.get(a)||D.byL.get(D.formL.get(a)), t=D.sents[q.s];
    if(!x||!t||t.slice(q.fa,q.fb).replace(/[⟦⟧]/g,'').toLowerCase()!==a||!sentOK(t)||!q.o.every(function(o){ return /^[A-Za-z-]{1,24}$/.test(o); })) return; (VQ[x.l]=VQ[x.l]||[]).push(q); }); }
  return VQ[l]||[];
}
function vqItem(w,ctx){
  var qs=vqOf(w.l); if(!qs.length) return null;
  var want=ctx&&ctx.id, q=qs.filter(function(x){ return 's'+x.s===want; })[0];
  if(!q){ var rec=sxGet()[w.l]||[], fr=qs.filter(function(x){ return rec.indexOf('s'+x.s)<0; }), from=fr.length?fr:qs; q=from[Math.floor(Math.random()*from.length)]; }
  var t=D.sents[q.s], form=t.slice(q.fa,q.fb).replace(/[⟦⟧]/g,''), up=/^[A-Z]/.test(form);
  var opts=q.o.map(function(o,k){ if(k===q.a) return form; return up?o.charAt(0).toUpperCase()+o.slice(1):o; });
  return {sent:(maskAns(t.slice(0,q.fa),w)+'＿＿＿＿＿'+maskAns(t.slice(q.fb),w)).replace(/[⟦⟧]/g,''), ans:form, opts:shuffle(opts), full:t.replace(/[⟦⟧]/g,''), id:'s'+q.s, src:'x', zh:'', cx:[q.s,q.fa,q.fb,q.e]};
}
function clozeOf(w,pool,ctx){
  return vqItem(w,ctx);
}
function exCtx(w,avoid){
  var all=examCx(w); if(!all.length) return null;
  var rec=sxGet()[w.l]||[], av=avoid||[];
  var ok=all.filter(function(x){ return av.indexOf('s'+x[0])<0; }); if(!ok.length) ok=all;
  var fresh=ok.filter(function(x){ return rec.indexOf('s'+x[0])<0; }); var c=fresh.length?fresh:ok;
  return c[Math.floor(Math.random()*c.length)];
}
/* 句子填字：真的考過的句子挖掉一個字，看中文和字首把它打出來（要打句子裡的形式，例如 ended） */
function fillCx(w){
  if(!qfit(w,'spell')) return [];
  return examCx(w).filter(function(x){ var t=D.sents[x[0]], a=t.slice(x[1],x[2]).replace(/[⟦⟧]/g,''), n=t.replace(/[⟦⟧]/g,'').length;
    return /^[a-z]{4,13}$/.test(a)&&a[0]===w.l[0]&&n>=40&&n<=150&&!/\?\s*$|\b(passage|paragraph|following|the author)\b/i.test(t)&&(a===w.l||(w.f||[]).indexOf(a)>=0); });
}
function fillItem(w){
  var L=fillCx(w); if(!L.length) return null;
  var rc=sxGet()[w.l]||[], fr=L.filter(function(x){ return rc.indexOf('s'+x[0])<0; }), from=fr.length?fr:L, x=from[Math.floor(Math.random()*from.length)], t=D.sents[x[0]], C=function(s){ return s.replace(/[⟦⟧]/g,''); };
  return {l:w.l,type:'spell',s:{a:C(t.slice(x[1],x[2])),b:C(t.slice(0,x[1])),c:C(t.slice(x[2])),id:'s'+x[0],ex:x[3]}};
}
function fillItems(ws,n){ var out=[]; ws.forEach(function(w){ if(out.length>=n) return; var it=fillItem(w); if(it) out.push(it); }); return out; }
function mcItem(w,dir,pool){
  if(dir==='c2e'&&!qfit(w,'c2e')) dir='e2c';
  if(!qfit(w,'mc')) return null;
  var d=dist(w,pool,3); if(d.length<3) return null;
  return {l:w.l,type:'mc',dir:dir,opts:shuffle([w].concat(d)).map(function(x){ return x.l; })};
}
/* 題型做不出來（太含糊／沒有乾淨中文／沒有可用句子）→ 往下退：拼字→填空→選擇→自評翻卡 */
function mkItem(w,type,pool,o){
  o=o||{};
  if(!qfit(w,'cloze')) return {l:w.l,type:'flash'};
  if(type==='spell'){ if(qfit(w,'spell')&&w.l.length>=4&&w.l.length<=11&&!/[^a-z]/.test(w.l)) return {l:w.l,type:'spell'}; type='cloze'; }
  if(type==='cloze'){ var c=clozeOf(w,pool,pickCtx(w,o.avoid)); if(c) return {l:w.l,type:'cloze',c:c}; type='mc'; }
  if(type==='mc'){ var it=mcItem(w,o.dir||(Math.random()<.5?'e2c':'c2e'),pool); if(it) return it; }
  return {l:w.l,type:'flash'};
}
function mcI(w,dir,pool){ return mcItem(w,dir,pool); }
/* 同一個字不連著出；學習卡和對應測驗之間至少隔幾題 */
function spread(a){
  for(var i=1;i<a.length;i++){
    if(a[i].l!==a[i-1].l) continue;
    for(var j=i+1;j<a.length;j++){ if(a[j].l!==a[i-1].l&&(i+1>=a.length||a[j].l!==a[i+1].l||j===i+1)){ var t=a[i]; a[i]=a[j]; a[j]=t; break; } }
  }
  return a;
}
/* 要靠鑑別題才能升級的字：待驗證、答對過一天以上的學習中、到期的熟悉 */
function needProof(l){ var r=Store.rec[l], k=tier(l); if(r&&r[24]&&(r[4]|0)<=today()) return true; return !!r&&canProve(l)&&(k==='claim'||(k==='learn'&&((r[10]|0)>=1||fast(r,l)&&(r[2]|0)>=1))||((k==='known'||isSpot(l))&&(r[4]|0)<=today())); }
function proofItem(w,pool,force){
  var r=Store.rec[w.l]||[], ex=vqOf(w.l).length>0, t, write=isWrite(w.l)&&!isSpot(w.l);
  var hasC=!!((r[19]|0)&4), hasE=!!((r[19]|0)&8);
  if(force) t=force;
  else if(write&&(!((r[19]|0)&1)||Math.random()<.5)) t='spell';
  else if(!isSpot(w.l)&&hasC!==hasE) t=hasC?'e2c':(write?'spell':'c2e');
  else { var ty=['c2e','e2c']; if(ex) ty.push('cloze','cloze'); t=ty[Math.floor(Math.random()*ty.length)]; }
  HARD=1; try{ return t==='c2e'||t==='e2c'?mkItem(w,'mc',pool,{dir:t}):mkItem(w,t,pool); } finally{ HARD=0; }
}
/* 順序：模糊和抽考先、到期的先、差越少步的越前、答對越多次越前 */
function proveList(){ var t=today(); return Object.keys(Store.rec).filter(function(l){ return D.byL.has(l)&&needProof(l); }).sort(function(a,b){ var x=Store.rec[a], y=Store.rec[b];
  return (y[24]?1:0)-(x[24]?1:0)||(isSpot(b)?1:0)-(isSpot(a)?1:0)||steps(a)-steps(b)||((x[4]|0)>t)-((y[4]|0)>t)||(y[2]|0)-(x[2]|0)||(x[4]|0)-(y[4]|0); }); }
/* 還沒升熟悉的字：同一輪中→英、英→中各考一次（第二個方向排在後半段） */
function startProve(ls){
  var all=(ls||proveList()).filter(function(l){ return W(l)&&(canProve(l)||(Store.rec[l]||[])[24]); }); if(!all.length){ toast('目前沒有等著考試的字'); return false; }
  var pool=cfgPool(), P=pool.length>=8?pool:D.words.filter(function(w){ return okWord(w)&&gloss(w); });
  var A=[], B=[];
  shuffle(all.slice(0,15)).forEach(function(l){
    if(A.length+B.length>=16) return;
    var w=W(l), r=Store.rec[l]||[], k=tier(l);
    if((k==='learn'||k==='claim'||r[24])&&!isSpot(l)&&!((r[19]|0)&12)){
      var c2e=isWrite(l)?'spell':'c2e', first=Math.random()<.5;
      A.push(proofItem(w,P,first?c2e:'e2c')); B.push(proofItem(w,P,first?'e2c':c2e));
    } else A.push(proofItem(w,P));
  });
  begin('lazy',shuffle(A).concat(shuffle(B)),{title:'熟悉度考試'}); return true;
}
function seqItems(pick,pool){
  var learn=[], reg=[], tests=[];
  pick.forEach(function(w){
    var r=Store.rec[w.l], k=tier(w.l);
    if(k==='new'){
      var cx=exCtx(w); learn.push({l:w.l,type:'learn',cx:cx||null});
      var t=mkItem(w,Math.random()<.55?'cloze':'mc',pool,{avoid:cx?['s'+cx[0]]:[],dir:'e2c'}); if(t.type==='flash') t=mkItem(w,'mc',pool,{dir:'e2c'});
      t.later=1; tests.push(t); return;
    }
    if(needProof(w.l)){ reg.push(proofItem(w,pool)); return; }
    if(k==='claim'||k==='known'||k==='solid'){ reg.push(mkItem(w,['cloze','spell','mc','cloze'][Math.floor(Math.random()*4)],pool)); return; }
    var s=(r&&r[9])|0; reg.push(mkItem(w,s>=1?(Math.random()<.5?'cloze':'mc'):'mc',pool));
  });
  shuffle(reg);
  var out=[], L=learn.slice(), ri=0;
  while(L.length||ri<reg.length){ if(L.length&&(out.length%2===0||ri>=reg.length)) out.push(L.shift()); else if(ri<reg.length) out.push(reg[ri++]); else break; }
  tests.forEach(function(t){
    var at=-1; for(var i=0;i<out.length;i++) if(out[i].l===t.l&&out[i].type==='learn'){ at=i; break; }
    out.splice(Math.min(out.length,at+4),0,t);
  });
  return spread(out);
}
function lazyItems(n,opt){
  opt=opt||{}; var t=today(), pool=cfgPool(), P=pool;
  if(opt.only) P=opt.only(pool);
  var due=[],claim=[],learn=[],fresh=[];
  var hot=[];
  P.forEach(function(w){
    var r=Store.rec[w.l];
    if(r&&r[15]>0&&r[15]<t&&t-r[15]<=14&&(r[4]|0)<=t) hot.push(w);
    else if(!r||!r[0]) fresh.push(w);
    else if(r[0]===1){ if((r[4]|0)<=t) due.push(w); else learn.push(w); }
    else if(r[12]===1 || (r[4]|0)<=t){ if((r[4]|0)<=t) claim.push(w); }
  });
  fresh.sort(byFreq); due.sort(function(a,b){ return (Store.rec[a.l][4]-Store.rec[b.l][4]); });
  var pick=[], take=function(a,k){ shuffle(a.slice(0,Math.max(k,a.length>40?40:k))).slice(0,k).forEach(function(w){ pick.push(w); }); };
  var nf=opt.fresh!=null?opt.fresh:Math.min(4,Math.max(2,Math.round(n*.25)));
  hot.sort(function(a,b){ return (Store.rec[b.l][16]|0)-(Store.rec[a.l][16]|0); }).slice(0,Math.round(n*.35)).forEach(function(w){ pick.push(w); });
  [due,learn].forEach(function(a){ a.sort(function(x,y){ return steps(x.l)-steps(y.l)||(Store.rec[y.l][2]|0)-(Store.rec[x.l][2]|0); }); a.slice(0,Math.round(n*.2)).forEach(function(w){ if(steps(w.l)<=1&&pick.indexOf(w)<0&&pick.length<Math.round(n*.6)) pick.push(w); }); });
  due=due.filter(function(w){ return pick.indexOf(w)<0; }); learn=learn.filter(function(w){ return pick.indexOf(w)<0; });
  take(due,Math.round(n*.4)); take(claim,Math.round(n*.25));
  if(learn.length) take(learn,Math.max(0,Math.round(n*.2)));
  take(fresh,nf);
  if(pick.length<n){ var seen={}; pick.forEach(function(w){ seen[w.l]=1; });
    [].concat(shuffle(due.slice()),shuffle(learn.slice()),fresh.slice(nf)).forEach(function(w){ if(pick.length<n&&!seen[w.l]){ seen[w.l]=1; pick.push(w); } }); }
  pick=shuffle(pick.slice(0,n));
  return seqItems(pick,pool);
}

/* ---------- 執行 ---------- */
var DR=null;
function begin(mode,items,o){
  if(!items||!items.length){ toast('這個範圍沒有可練的字，到練習頁的設定多選幾級'); return; }
  try{ if(mode==='lazy'&&window.__wdp) items=__wdp.mix(items,o); }catch(e){ console.error(e); }
  unlock();
  DR=Object.assign({mode:mode,items:items,i:0,ok:0,bad:[],ch:[],t0:Date.now(),picked:null,shown:false,title:'',mh:{c:640,s:450},typed:'',_lg:0},o||{});
  if(mode==='lazy'){ try{ prefetchSents(items.map(function(it){ return it&&W(it.l); }).filter(Boolean)); }catch(e){} }
  if(location.hash!=='#drill') location.hash='drill'; else render();
}
function exit(){ var rv=DR&&DR.rv, fromSet=DR&&DR.set; DR=null; try{ Store.flush(); }catch(_){} var to=null; try{ to=window.__wgExit&&window.__wgExit('drill'); }catch(_){} if(to===false) return; to=to||(fromSet?'battle':rv?'dict':'practice'); if(location.hash==='#'+to) route(); else location.hash=to; }
/* DR.rv＝從字典→複習開始的（旗標）；DR.rvl＝結束時要再看的字。兩個不能共用（12-22：共用害結算畫面出錯、卡在最後一題） */
function rvAdd(l,tag){ if(!DR) return; if(!Array.isArray(DR.rvl)) DR.rvl=[]; for(var i=0;i<DR.rvl.length;i++) if(DR.rvl[i][0]===l) return; DR.rvl.push([l,tag]); }
function rec(l,ok,kind){ var r=answer(l,ok,kind); if(r.before!==r.after) DR.ch.push([l,r.before,r.after]); if(!ok && DR.bad.indexOf(l)<0) DR.bad.push(l); if(ok) DR.ok++; return r; }
function head(){ var n=DR.items.length; return '<div class="dqh"><button class="dqx" data-dq="exit" aria-label="離開">✕</button><div class="dqbar"><i style="width:'+Math.round(DR.i/n*100)+'%"></i></div><span class="dqc">'+Math.min(DR.i+1,n)+'／'+n+'</span></div>'; }
function tierChip(l,ch){ var k=tier(l), T=TIERS[k]; return '<div class="dqtier" style="--c:'+T[2]+'">'+T[1]+' '+T[0]+(ch&&ch[0]!==ch[1]?' <small>（'+TIERS[ch[0]][0]+' → '+TIERS[ch[1]][0]+'）</small>':'')+'</div><div class="dqtl">'+E(DR&&DR.items[DR.i]&&DR.items[DR.i].l===l&&DR.items[DR.i]._slow?'答對了，但想得比較久，這次不算升級，兩天內再考一次':tierLine(l))+'</div>'; }
function nextBtn(label){ return '<div class="dqfoot"><button class="dqnext" data-dq="next">'+(label||'下一題')+'</button></div>'; }
function wordHead(w){ return '<div class="dqw">'+E(w.w)+'</div><div class="dqkk">'+(w.kk?'['+E(w.kk[0])+'] ':'')+'<button class="dqsp" data-dq="say" data-t="'+E(w.w)+'" aria-label="發音">🔊</button></div>'; }
function detailBtn(l){ return '<button class="dqdet" data-w="'+E(l)+'">詳細</button>'; }

function tierSlot(l,show,ch){ return '<div class="dqrs'+(show?'':' pend')+'">'+tierChip(l,show?ch:null)+'</div>'; }
function footAns(l,show){ return '<div class="dqfoot two'+(show?'':' pend')+'">'+detailBtn(l)+'<button class="dqnext" data-dq="'+(show?'next':'noop')+'"'+(show?'':' tabindex="-1" aria-hidden="true"')+'>'+(isLast()?'看結果':'下一題')+'</button></div>'; }
function isLast(){ return !!DR&&DR.i>=DR.items.length-1; }
function blankW(ans){ return Math.max(3.4,String(ans||'').length*.56+.9).toFixed(1)+'em'; }
function renderItem(){
  var m=$m(), it=DR.items[DR.i];
  if(it.type==='pt'&&window.__wdp){ DR.mh=DR.mh||{}; m.innerHTML='<div class="dq">'+head()+'<div class="dqcard '+(DR.i%2?'dqf1':'dqf0')+'" style="min-height:'+(DR.mh.p||0)+'px">'+__wdp.item(DR,isLast())+'</div></div>'; var pc=m.querySelector('.dqcard'); if(pc) DR.mh.p=Math.max(DR.mh.p||0,pc.offsetHeight); return; }
  var w=W(it.l); if(!w){ DR.i++; return render(); }
  var h=head(), body='', pend=DR.picked==null, ty=it.type, grp='c';
  if(pend&&!it._t0) it._t0=Date.now();
  if(ty==='learn'){
    grp='l'; var cx=it.cx!==undefined?it.cx:(it.cx=exCtx(w));
    var zh=(w.zh||[]).slice(0,3).map(function(p){ return '<div class="dqzr"><span>'+E(p[0]||'')+'</span>'+E((p[1]||[]).slice(0,4).join('、'))+'</div>'; }).join('')||'<div class="dqzr">'+E(gloss(w))+'</div>';
    var wu=window.WU&&window.WU[w.l], pat=wu&&wu.s[0]&&wu.s[0].p[0];
    body='<div class="dqtag">🌱 NEW</div>'+wordHead(w)+'<div class="dqzh">'+zh+'</div>'+(pat?'<div class="dqpat">'+E(pat).replace(/\{([^}]+)\}/g,'<b class="pp">$1</b>')+'</div>':'')+(cx?'<div class="dqsent">'+sentHTML(cx)+'</div>':'')+'<div class="dqfoot two">'+detailBtn(w.l)+'<button class="dqnext" data-dq="learned">記住了 →</button></div>';
    if(!DR.said){ DR.said=1; setTimeout(function(){ asay(w.w); },150); }
  } else if(ty==='mc'){
    var e2c=it.dir==='e2c';
    var q=e2c?wordHead(w):'<div class="dqzq">'+E(maskAns(sg(w),it.opts.map(W)))+'</div>';
    body='<div class="dqtag">'+(e2c?'EN → 中':'中 → EN')+'</div>'+q+'<div class="dqopts">'+it.opts.map(function(l,k){ var x=W(l), c=''; if(!pend){ c=l===it.l?' ok':(DR.picked===k?' no':''); } return '<button class="dqo'+c+(e2c?'':' en')+'" data-dq="pick" data-k="'+k+'">'+E(e2c?maskAns(sg(x),[w,x]):x.w)+'</button>'; }).join('')+'</div>'
      +tierSlot(w.l,!pend,DR.lastCh)+footAns(w.l,!pend);
    if(e2c&&!it._s){ it._s=1; setTimeout(function(){ asay(w.w); },150); }
  } else if(ty==='cloze'){
    var c=it.c, bw=blankW(c.ans);
    if(!pend&&!c._m){ c._m=1; sxMark(w.l,c.id); }
    var sentH;
    if(!pend){ var mm=new RegExp('\\b'+c.ans.replace(/[-]/g,'\\-')+'\\b').exec(c.full); sentH=mm?linkText(c.full.slice(0,mm.index))+'<mark class="dqbm" style="min-width:'+bw+'">'+linkText(mm[0])+'</mark>'+linkText(c.full.slice(mm.index+mm[0].length)):linkText(c.full); }
    else sentH=linkText(c.sent).replace('＿＿＿＿＿','<span class="dqbm blank" style="min-width:'+bw+'">&nbsp;</span>');
    body='<div class="dqtag">📝 ＿＿＿</div><div class="dqsent big">'+sentH+'</div><div class="dqopts">'+c.opts.map(function(o,k){ var cl=''; if(!pend) cl=o===c.ans?' ok':(DR.picked===k?' no':''); return '<button class="dqo en'+cl+'" data-dq="pick" data-k="'+k+'">'+E(o)+'</button>'; }).join('')+'</div>'
      +'<div class="dqzh2'+(c.zh?' z':'')+(pend?' pend':'')+'">'+E(w.w)+'　'+E(gloss(w))+(c.zh?'<br><span class="dqzt">'+E(c.zh)+'</span>':'')+'</div>'+tierSlot(w.l,!pend,DR.lastCh)+footAns(w.l,!pend);
  } else if(ty==='spell'){
    grp='s';
    var q2=qzh(w), hint=w.l[0]+' '+Array(w.l.length).join('＿ ');
    var s=it.s, ex=s&&D.exams[s.ex]; if(s) hint=s.a[0]+' '+Array(s.a.length).join('＿ ');
    if(s&&!pend&&!s._m){ s._m=1; sxMark(w.l,s.id); }
    body=(s?'<div class="dqtag">🖋️ 句子填字'+(ex?'・'+E(ex.label):'')+'</div><div class="dqsent big dqfs">'+linkText(pend?maskAns(s.b,w):s.b)+(pend?'<span class="dqbm blank" style="min-width:'+blankW(s.a)+'">&nbsp;</span>':'<mark class="dqbm" style="min-width:'+blankW(s.a)+'">'+E(s.a)+'</mark>')+linkText(pend?maskAns(s.c,w):s.c)+'</div>':'<div class="dqtag">⌨️ ABC…</div>')+'<div class="dqzq'+(s?' dqfz':'')+'">'+E(maskAns(sg(w)||gloss(w),w))+'</div><div class="dqkk">'+E(hint)+'（'+(s?s.a:w.l).length+' 個字母'+(s&&s.a!==w.l?'・變化形':'')+'）</div>'
      +'<input id="dqin" class="dqin'+(pend?'':(DR.lastOk?' ok':' no'))+'" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="輸入英文"'+(pend?'':' readonly')+' value="'+E(pend?'':(DR.typed||''))+'">'
      +'<div class="dqans'+(pend?' pend':(DR.lastOk?' ok':' no'))+(s?' dqfl':'')+'">'+(pend?'&nbsp;':s?E(s.a)+(s.a!==w.l?'　（原形 '+E(w.w)+'）':''):E(w.w))+'</div>'+tierSlot(w.l,!pend,DR.lastCh)
      +(pend&&!s?'<div class="dqhint" style="text-align:center;margin:6px 0">'+(it.hint?hintHTML(w):'<button class="dqghost" data-dq="hint">💡 提示</button>')+'</div>':'')+(pend?'<div class="dqfoot two"><button class="dqghost" data-dq="skip">不知道</button><button class="dqnext" data-dq="check">確定</button></div>':footAns(w.l,true));
  } else if(ty==='flash'){
    grp='f';
    body='<div class="dqtag">👀 ？</div>'+wordHead(w)+(DR.shown?'<div class="dqzh">'+E(gloss(w))+'</div><div class="dqfoot three"><button class="dqg0" data-dq="g0">不認識</button><button class="dqg1" data-dq="g1">模糊</button><button class="dqg2" data-dq="g2">認識</button></div>':'<div class="dqfoot"><button class="dqnext" data-dq="flip">翻開看看</button></div>');
    if(!it._s){ it._s=1; setTimeout(function(){ asay(w.w); },150); }
  }
  DR.mh=DR.mh||{};
  m.innerHTML='<div class="dq">'+h+'<div class="dqcard '+(DR.i%2?'dqf1':'dqf0')+'" style="min-height:'+(DR.mh[grp]||0)+'px">'+body+'</div></div>';
  try{ var cd=m.querySelector('.dqcard'); if(cd){ var hh=cd.offsetHeight; if(hh>(DR.mh[grp]||0)) DR.mh[grp]=hh; } }catch(_){}
  if(ty==='spell'&&pend){ var inp=document.getElementById('dqin'); if(inp){ try{ inp.focus({preventScroll:true}); }catch(_){ inp.focus(); } inp.onkeydown=function(e){ if(e.key==='Enter'){ act('check'); } }; } }
}
/* 提示：一句挖空的考題或例句；沒有句子就多給一個字母 */
function hintHTML(w){ var t='';
  try{ var c=examCx(w)[0]; if(c) t=D.sents[c[0]].replace(/[⟦⟧]/g,''); }catch(e){}
  if(!t){ try{ var u=window.WU&&window.WU[w.l]; if(u) u.s.some(function(s){ var e=s.e&&s.e[0]; if(e) t=Array.isArray(e)?e[0]:String(e); return !!t; }); }catch(e){} }
  var m=t?maskAns(t,w):'';
  return '<div style="font-size:15px;line-height:1.55;color:var(--muted)">'+(m&&m!==t?E(m):'開頭是 <b>'+E(w.l.slice(0,2))+'</b>')+'</div>'; }
function act(a,el){
  var it=DR&&DR.items[DR.i], w=it&&W(it.l);
  if(a==='exit'){ exit(); return; }
  if(a==='say'){ say(el.dataset.t); return; }
  if(it&&it.type==='pt'&&window.__wdp&&__wdp.act(a,el,DR)){ renderItem(); return; }
  if(a==='hint'&&it){ it.hint=1; var hb=el.closest('.dqhint'); if(hb) hb.innerHTML=hintHTML(w); var ip=document.getElementById('dqin'); if(ip) ip.focus({preventScroll:true}); return; }
  if(a==='pick'&&DR.picked==null){
    var k=+el.dataset.k, ok;
    if(it.type==='mc'){ DR.picked=k; ok=it.opts[k]===it.l; } else { DR.picked=k; ok=it.c.opts[k]===it.c.ans; }
    DR.lastOk=ok; it._r=ok?1:0; it._my=it.type==='mc'?it.opts[k]:it.c.opts[k]; if(it.type==='cloze') window.__ev=2; else if(it.dir==='c2e') window.__ev=4; else if(it.dir==='e2c') window.__ev=8; var r=rec(it.l,ok,'guess'); DR.lastCh=[r.before,r.after];
    renderItem(); if(it.type==='mc'&&it.dir==='c2e') asay(w.w); if(it.type==='cloze') asay(it.c.full);
    return;
  }
  if(a==='check'||a==='skip'){
    var v=a==='skip'?'':((document.getElementById('dqin')||{}).value||'').trim().toLowerCase();
    var S1=it.s; if(S1&&a==='check'&&!v){ toast('先打字，或按「不知道」'); return; }
    /* 字對了、形式不對：提醒一次，讓他改 */
    if(S1&&v!==S1.a&&!S1.w&&(v===w.l||(w.f||[]).indexOf(v)>=0)){ S1.w=1; toast('字對了，這一格要換個形式，再改一下'); return; }
    var ok2=S1?v===S1.a:(v===w.l||(w.f||[]).indexOf(v)>=0); DR.picked=1; DR.typed=v; DR.lastOk=ok2; it._r=ok2?1:0; it._my=v; window.__xpTyped=1; window.__ev=S1?3:1; try{ var r2=rec(it.l,ok2,'test'); } finally{ window.__xpTyped=0; } DR.lastCh=[r2.before,r2.after]; renderItem(); say(S1?S1.b+S1.a+S1.c:w.w); return;
  }
  if(a==='learned'){ var r3=ensure(it.l); if(!r3[0]){ r3[0]=1; r3[4]=today(); } r3[1]++; r3[7]=today(); try{ logToday('n'); Store.touch(it.l); }catch(_){} DR.i++; DR.said=0; DR.picked=null; return render(); }
  if(a==='flip'){ DR.shown=true; renderItem(); return; }
  if(a==='g0'||a==='g1'||a==='g2'){ var g=+a[1]; it._r=g; if(g===1) rvAdd(it.l,'m'); window.__xpSelf=1; try{ if(g===0) rec(it.l,false); else rec(it.l,true,g===2?'claim':'test'); } finally{ window.__xpSelf=0; } DR.i++; DR.shown=false; DR.picked=null; return render(); }
  if(a==='next'){ DR.i++; DR.picked=null; DR.lastCh=null; DR.said=0; return render(); }
}

/* ---------- 其他玩法 ---------- */
// 快速判斷
function renderJudge(){
  var m=$m(), it=DR.items[DR.i], w=W(it.l);
  m.innerHTML='<div class="dq">'+head()+'<div class="dqcard"><div class="dqtag">⚡ 認識 = 綠色</div>'+wordHead(w)+'<div class="dqjb"><button class="dqno" data-dq="jn">不認識</button><button class="dqyes" data-dq="jy">認識</button></div><div class="dqhint">🔍 認識的字會抽考</div></div></div>';
  if(!it._s){ it._s=1; setTimeout(function(){ asay(w.w); },100); }
}
function judgeEnd(){
  var claimed=DR.items.filter(function(i){ return i.claimed; }).map(function(i){ return i.l; });
  return claimed;
}
// 直接選認識的
var GL={k:['✓✓','熟','k'],r:['✓','認識','r'],v:['≈','大概','v']};
function gridCount(pg){ var c={k:0,r:0,v:0}; Object.keys(pg.sel).forEach(function(l){ if(pg.sel[l]) c[pg.sel[l]]++; }); return c; }
function renderGrid(){
  var m=$m(), pg=DR.items[DR.i], c=gridCount(pg);
  var leg='<div class="dqleg"><span>👆</span>'+['k','r','v'].map(function(k,i){ return '<span class="dqlg s-'+k+'"><i>'+(i+1)+'</i>'+GL[k][0]+' '+GL[k][1]+'</span>'; }).join('')+'<span class="dqlg s-0"><i>4</i>✕</span></div>';
  m.innerHTML='<div class="dq">'+head()+'<div class="dqcard"><div class="dqtag">👆 點字：熟 → 認識 → 大概 → 清除</div>'+leg+'<div class="dqgrid">'+pg.ws.map(function(l){ var w=W(l), v=pg.sel[l]; return '<div class="dqgt'+(v?' on s-'+v:'')+'" data-dq="gsel" data-l="'+E(l)+'"><span>'+E(w.w)+'</span>'+(v?'<em class="dqgb">'+GL[v][0]+'</em>':'')+'<button class="dqsp" data-dq="say" data-t="'+E(w.w)+'" aria-label="發音">🔊</button></div>'; }).join('')+'</div><div class="dqfoot"><button class="dqnext" data-dq="gdone">完成　✓✓ '+c.k+'　✓ '+c.r+'　≈ '+c.v+'</button></div></div></div>';
}
function gradeGrid(l,v){
  var t=today();
  if(v==='k'){ answer(l,true,'claim'); var r=ensure(l); if(r[0]===2){ r[4]=t+7; r[5]=Math.max(r[5]||0,7); } try{ Store.touch(l); }catch(_){} DR.ok++; }
  else if(v==='r'){ answer(l,true,'claim'); DR.ok++; }
  else if(v==='v'){ var q=ensure(l); q[0]=1; q[9]=Math.max(q[9]|0,1); q[12]=0; q[4]=t+1; q[1]=(q[1]|0)+1; q[7]=t; try{ logToday('n'); Store.touch(l); }catch(_){} }
  else { var z=ensure(l); if(!z[0]){ z[0]=1; z[4]=t; z[1]=(z[1]|0)+1; z[7]=t; try{ logToday('n'); Store.touch(l); }catch(_){} } }
}
// 連連看
function renderMatch(){
  var m=$m(), pg=DR.items[DR.i];
  m.innerHTML='<div class="dq">'+head()+'<div class="dqcard"><div class="dqtag">🔗 英文 → 中文</div><div class="dqmt"><div class="dqmc">'+pg.ws.map(function(l){ var w=W(l); return '<button class="dqmb'+(pg.done[l]?' done':'')+(pg.cur===l?' cur':'')+'" data-dq="mL" data-l="'+E(l)+'">'+E(w.w)+'</button>'; }).join('')+'</div><div class="dqmc">'+pg.zs.map(function(l){ return '<button class="dqmb zh'+(pg.done[l]?' done':'')+(pg.bad===l?' bad':'')+'" data-dq="mR" data-l="'+E(l)+'">'+E(sg(W(l)))+'</button>'; }).join('')+'</div></div></div></div>';
}
// 一排一排
function renderRows(){
  var m=$m(), pg=DR.items[DR.i];
  m.innerHTML='<div class="dq">'+head()+'<div class="dqcard"><div class="dqtag">🔊 英文　👆 中文</div><div class="dqrows">'+pg.ws.map(function(l){ var w=W(l), st=pg.st[l]; return '<div class="dqrow"><button class="dqre" data-dq="say" data-t="'+E(w.w)+'">'+E(w.w)+'</button><button class="dqrz'+(pg.rev[l]?' on':'')+'" data-dq="rrev" data-l="'+E(l)+'">'+(pg.rev[l]?E(sg(w)):'點一下翻開')+'</button>'+(pg.rev[l]?'<span class="dqrm"><button class="'+(st==='y'?'on':'')+'" data-dq="ry" data-l="'+E(l)+'">✓</button><button class="'+(st==='n'?'on bad':'')+'" data-dq="rn" data-l="'+E(l)+'">✗</button></span>':'')+'<button class="dqdet" data-w="'+E(l)+'" aria-label="詳細">ⓘ</button></div>'; }).join('')+'</div><div class="dqfoot"><button class="dqnext" data-dq="rdone">'+(isLast()?'看結果':'下一排')+'</button></div></div></div>';
}
// 字詞搭配字卡
function collItems(){
  var out=[]; Object.keys(window.WU||{}).forEach(function(l){ var o=window.WU[l]; if(!W(l)) return;
    o.s.forEach(function(s){ s.p.forEach(function(p){ if(/\{[^}]+\}/.test(p)) out.push({l:l,type:'coll',m:s.m,p:p,e:s.e[0]||null}); }); }); });
  return shuffle(out).slice(0,20);
}
function renderColl(){
  var m=$m(), it=DR.items[DR.i], w=W(it.l), sh=DR.shown;
  var q=E(it.p).replace(/\{([^}]+)\}/g,function(_,x){ return sh?'<b class="pp">'+x+'</b>':'<b class="pp q">＿＿</b>'; });
  m.innerHTML='<div class="dq">'+head()+'<div class="dqcard"><div class="dqtag">字詞搭配・想一想空格是什麼</div>'+wordHead(w)+'<div class="dqmean">'+E(it.m)+'</div><div class="dqpat big">'+q+'</div>'+(sh&&it.e?'<div class="dqsent">'+linkText(it.e[0])+'<div class="dqzh2">'+E(it.e[1])+'</div></div>':'')+'<div class="dqfoot '+(sh?'three':'')+'">'+(sh?'<button class="dqg0" data-dq="c0">再看一次</button><button class="dqg2" data-dq="c1">記得了</button>'+detailBtn(w.l):'<button class="dqnext" data-dq="flip">看答案</button>')+'</div></div></div>';
  if(!it._s){ it._s=1; setTimeout(function(){ asay(w.w); },100); }
}

var RVT={x:['✗','答錯'],q:['？','沒選＝不認識'],v:['≈','大概'],m:['〜','模糊'],e:['👀','翻過沒標']};
function reviewList(){ var L=[], seen={}; (DR.bad||[]).forEach(function(l){ if(!seen[l]&&W(l)){ seen[l]=1; L.push([l,'x']); } }); (DR.rvl||[]).forEach(function(x){ if(!seen[x[0]]&&W(x[0])){ seen[x[0]]=1; L.push(x); } }); return L; }
function part(f){ try{ return f()||''; }catch(e){ console.error('drill result',e); return ''; } }
function reviewHTML(){
  var L=reviewList(); if(!L.length) return '';
  var row=function(x){ var w=W(x[0]), T=RVT[x[1]]||RVT.x; return '<button class="dqrw" data-w="'+E(x[0])+'"><span title="'+T[1]+'">'+T[0]+'</span><b>'+E(w.w)+'</b><small>'+E(gloss(w))+'　<i style="font-style:normal;color:var(--faint)">'+T[1]+'</i></small></button>'; };
  return '<div class="dqsec">📚 要再看看的字（'+L.length+'）<small style="font-weight:400;color:var(--muted)">　點字看詳細</small></div>'
    +'<button class="dqnext dqredo" data-dq="redo">🎮 用'+(L.length>12?'前 12':'這 '+L.length)+' 個字再練一輪</button>'
    +L.slice(0,12).map(row).join('')
    +(L.length>12?'<details class="dqmore"><summary>再顯示 '+(L.length-12)+' 個</summary>'+L.slice(12).map(row).join('')+'</details>':'');
}
function renderResult(){ if(DR._html){ $m().innerHTML=DR._html; return; } try{ plAdd(); }catch(e){ console.error(e); } setTimeout(function(){ try{ window.__peek&&__peek.reset(); }catch(e){} },0);
  var m=$m(), n=DR.items.filter(function(i){ return !i.later||1; }).length;
  try{ if(window.__warmMark) __warmMark(DR.again==='dp'?'x':DR.mode==='lazy'?'lazy':DR.mode==='judge'?'judge':DR.mode==='coll'?'coll':'x'); }catch(_){}
  var secs=Math.round((Date.now()-DR.t0)/1000);
  var up=DR.ch.filter(function(c){ var o=['new','weak','learn','claim','known','solid']; return o.indexOf(c[2])>o.indexOf(c[1]); });
  var down=DR.ch.filter(function(c){ var o=['new','weak','learn','claim','known','solid']; return o.indexOf(c[2])<o.indexOf(c[1]); });
  var rows=function(a,ic){ return a.map(function(c){ return '<button class="dqrw" data-w="'+E(c[0])+'"><span>'+ic+'</span><b>'+E(W(c[0]).w)+'</b><small>'+TIERS[c[1]][0]+' → '+TIERS[c[2]][0]+'</small></button>'; }).join(''); };
  var extra='';
  if(DR.claimed&&DR.claimed.length) extra='<button class="dqnext" data-dq="verify">抽考 '+Math.min(5,DR.claimed.length)+' 個你說認識的字</button>';
  m.innerHTML='<div class="dq"><div class="dqcard res"><button class="dqrx" data-dq="exit" aria-label="關閉">✕</button><div class="dqbig">'+((DR.bad.length||(DR.ptb||[]).length||['judge','grid','rows','coll'].indexOf(DR.mode)>=0)?'完成一輪！':'全對！')+'</div><div class="dqsub">'+(DR.mode==='judge'||DR.mode==='grid'?'自評完成':'答對 '+DR.ok+'，答錯 '+(DR.again==='dp'?DR.items.length-DR.ok:DR.bad.length+(DR.ptb||[]).length))+'　・　'+(secs>=60?Math.floor(secs/60)+' 分 ':'')+(secs%60)+' 秒</div>'
    +(up.length?'<div class="dqsec">升級的字</div>'+rows(up,'⬆️'):'')+(down.length?'<div class="dqsec">退回的字（漏網之魚）</div>'+rows(down,'⬇️'):'')
    +(window.__peek&&__peek.list().length?'<div class="dqsec">🔍 作答前查過（答對也只算模糊）</div>'+__peek.list().map(function(l){ var x=W(l); return x?'<button class="dqrw" data-w="'+E(l)+'"><span>🔍</span><b>'+E(x.w)+'</b><small>'+E(gloss(x))+'</small></button>':''; }).join(''):'')+part(function(){ return window.__wdp?__wdp.result(DR):''; })+part(reviewHTML)
    +part(function(){ return window.__wa?__wa.chain(DR.items.reduce(function(a,i){ return a.concat(i.ws||[i.l]); },[]),DR.bad):''; })+'<div class="dqfoot two">'+(extra||'<button class="dqghost" data-dq="exit">'+(DR.set?'回對戰':DR.rv?'回複習':'回練習')+'</button>')+'<button class="dqnext" data-dq="again">'+(DR.set&&setLeft(DR.set)?'下一批（還有 '+setLeft(DR.set)+' 字）':'再來一輪')+'</button></div>'+(extra?'<div class="dqfoot"><button class="dqghost" data-dq="exit">'+(DR.set?'回對戰':'回練習')+'</button></div>':'')+'<button class="dqrl" data-dq="rules">熟悉度怎麼算？</button></div></div>';
  DR._html=m.innerHTML;
}

/* 結算畫面萬一出錯，也一定要換到「完成」，不能停在最後一題 */
function resultSafe(){
  if(!DR._end) DR._end=Date.now();
  try{ renderResult(); }catch(e){ console.error('drill result',e);
    $m().innerHTML='<div class="dq"><div class="dqcard res"><div class="dqbig">完成一輪！</div><div class="dqsub">答對 '+(DR.ok|0)+'，答錯 '+((DR.bad||[]).length)+'</div><div class="dqfoot two"><button class="dqghost" data-dq="exit">'+(DR.set?'回對戰':DR.rv?'回複習':'回練習')+'</button><button class="dqnext" data-dq="again">再來一輪</button></div></div></div>'; }
}
/* ---------- 流程控制 ---------- */
function render(){
  if(!DR) return renderMenu($m());
  if(DR.i>DR.items.length) DR.i=DR.items.length;
  /* 某一題畫不出來就跳過那題，不會卡在上一題的畫面 */
  while(DR&&DR.i<DR.items.length){ try{ return render1(); }catch(e){ console.error('drill item',DR&&DR.i,e); if(!DR) return; DR.i++; DR.picked=null; DR.shown=false; DR.lastCh=null; } }
  return render1();
}
function render1(){
  var m=$m(); if(!DR){ return renderMenu(m); }
  window.scrollTo(0,0);
  if(DR.i>=DR.items.length){
    if(DR.mode==='judge'&&!DR.verified){ DR.claimed=DR.items.filter(function(i){ return i.claimed; }).map(function(i){ return i.l; }); }
    if(DR.mode==='grid'&&!DR.verified){ DR.claimed=[]; DR.items.forEach(function(p){ p.ws.forEach(function(l){ if(p.sel[l]==='k'||p.sel[l]==='r') DR.claimed.push(l); }); }); }
    return resultSafe();
  }
  var md=DR.mode;
  if(md==='judge') return renderJudge(); if(md==='grid') return renderGrid(); if(md==='match') return renderMatch();
  if(md==='rows') return renderRows(); if(md==='coll') return renderColl();
  return renderItem();
}
var MODES=[['lazy','🛋️','懶人複習'],['write','✍️','作文快練'],['judge','⚡','快速判斷'],['grid','👆','選認識的'],['e2c','EN→中','英翻中'],['c2e','中→EN','中翻英'],['cloze','📝','考題填空'],['spell','⌨️','拼字'],['match','🔗','連連看'],['rows','📑','一排一排'],['fill','🖋️','句子填字'],['coll','🧲','字詞搭配'],['new','🌱','認新字'],['freq','🔥','高頻單字'],['point','🎯','常見考點'],['boss','👑','魔王關']];
var OK='vocab.drill.order', EDIT=false;
function getOrder(){ var sv=[]; try{ sv=JSON.parse(lsGet(OK)||'[]').map(function(k){ return k==='order'?'fill':k; }); }catch(e){} var ids=MODES.map(function(x){ return x[0]; }); var out=sv.filter(function(k){ return ids.indexOf(k)>=0; }); ids.forEach(function(k){ if(out.indexOf(k)<0){ if(k==='write') out.splice(1,0,k); else out.push(k); } }); return out; }
function setOrder(o){ try{ lsSet(OK,JSON.stringify(o)); }catch(e){} try{ Store.saveProfilesSoon(); }catch(e){} }
function modeOf(k){ return MODES.filter(function(x){ return x[0]===k; })[0]; }
function icoHTML(ic){ return /[A-Za-z]/.test(ic)?'<span class="dqti tx">'+E(ic)+'</span>':'<span class="dqti">'+ic+'</span>'; }
function menuHTML(compact){
  var ord=getOrder();
  var h='<div class="dqmbar"><button class="dqedit'+(EDIT?' on':'')+'" data-dq="edit">'+(EDIT?'✓':'⇅')+'</button></div><div class="dqmenu">';
  h+=ord.map(function(k,i){
    var x=modeOf(k);
    if(EDIT) return '<div class="dqtile edit'+(i===0?' hero':'')+'">'+icoHTML(x[1])+'<b>'+x[2]+'</b><span class="dqctl"><button data-dq="mv" data-m="'+k+'" data-d="-1" aria-label="往前">‹</button><button data-dq="top" data-m="'+k+'" aria-label="放最上面">📌</button><button data-dq="mv" data-m="'+k+'" data-d="1" aria-label="往後">›</button></span></div>';
    return '<button class="dqtile'+(i===0?' hero':'')+'" data-dq="start" data-m="'+k+'">'+icoHTML(x[1])+'<b>'+x[2]+'</b></button>';
  }).join('');
  return h+'</div>'+plButton()+'<button class="dqrl" data-dq="rules">📏 ？熟悉度</button>';
}
function renderMenu(m){
  setNav('practice'); m.innerHTML='<div class="dq"><div class="dqh"><button class="dqx" data-dq="exit">‹</button><b class="dqht">🎮 練習中心</b></div>'+menuHTML()+'</div>';
}
/* 複習頁專用：只從「看過、還不熟」的字出題（新字只算有看過的；熟悉／穩固／自評待驗證不出） */
function rvPool(){ var out=[]; Object.keys(Store.rec).forEach(function(l){ var w=W(l), r=Store.rec[l]; if(!w||!r||!gloss(w)) return; var k=tier(l); if(k==='weak'||k==='learn'||(k==='new'&&(r[1]|0)>0)) out.push(w); }); return out; }
function start(mode,o){
  if(mode==='write'){ if(window.__wa) __wa.quiz('wa:mix'); return; }
  if(mode==='order') mode='fill'; /* 12-23：排句子換成句子填字 */
  if(mode==='dp'){ if(window.__wdp) __wdp.quiz(); return; }
  var pool=cfgPool(), n=15, t=today();
  if(o&&o.rv){ var RVP=rvPool(); if(!RVP.length){ toast('還沒有看過的不熟單字，先去字典看幾個字吧'); return; } return startRv(mode,RVP,pool,t); }
  try{ var uc=JSON.parse(lsGet('vocab.drill.use')||'{}'); uc[mode]=(uc[mode]|0)+1; lsSet('vocab.drill.use',JSON.stringify(uc)); }catch(e){}
  var baseCand=function(){ var c=pool.filter(function(w){ var k=tier(w.l); return k==='new'||k==='weak'||k==='learn'||((Store.rec[w.l]||[])[4]<=t); }).sort(byFreq); if(c.length<12) c=pool.slice().sort(byFreq); return c; };
  if(mode==='e2c'||mode==='c2e'){ var cc=shuffle(baseCand().slice(0,200)).slice(0,15); return begin('lazy',cc.map(function(w){ return mcI(w,mode,pool); }).filter(Boolean),{again:mode}); }
  if(mode==='cloze'||mode==='boss'){ var N=mode==='boss'?20:12, its=[]; shuffle(baseCand().slice(0,260)).forEach(function(w){ if(its.length>=N) return; var it=mkItem(w,'cloze',pool); if(it&&it.type==='cloze') its.push(it); }); return begin('lazy',its,{again:mode,title:mode==='boss'?'魔王':''}); }
  if(mode==='spell'){ var sp=[]; shuffle(baseCand().slice(0,260)).forEach(function(w){ if(sp.length>=10||!qfit(w,'spell')||w.l.length>11||/[^a-z]/.test(w.l)||w.l.length<4) return; sp.push({l:w.l,type:'spell'}); }); return begin('lazy',sp,{again:mode}); }
  if(mode==='new'){ var fr=pool.filter(function(w){ return tier(w.l)==='new'; }).sort(byFreq).slice(0,120); return begin('lazy',shuffle(fr).slice(0,10).map(function(w){ return {l:w.l,type:'flash'}; }),{again:mode}); }
  if(mode==='lazy') return begin('lazy',lazyItems(15),{again:'lazy'});
  if(mode==='freq') return begin('lazy',lazyItems(15,{fresh:5,only:function(p){ return p.filter(function(w){ return w.np>=3; }).sort(byFreq).slice(0,400); }}),{title:'高頻',again:'freq'});
  if(mode==='point') return begin('lazy',lazyItems(15,{fresh:5,only:function(p){ return p.filter(function(w){ return (w.va|0)+(w.ca|0)>=1; }).sort(function(a,b){ return ((b.va|0)+(b.ca|0))-((a.va|0)+(a.ca|0)); }).slice(0,400); }}),{title:'考點',again:'point'});
  var cand=pool.filter(function(w){ var k=tier(w.l); return k==='new'||k==='weak'||k==='learn'||((Store.rec[w.l]||[])[4]<=t); }).sort(byFreq);
  if(cand.length<12) cand=pool.slice().sort(byFreq);
  if(mode==='judge'){ var ws=shuffle(cand.slice(0,150)).slice(0,20); return begin('judge',ws.map(function(w){ return {l:w.l}; })); }
  if(mode==='grid'){ var g=shuffle(cand.slice(0,180)).slice(0,36), pgs=[]; for(var i=0;i<g.length;i+=12) pgs.push({ws:g.slice(i,i+12).map(function(w){ return w.l; }),sel:{}}); return begin('grid',pgs); }
  if(mode==='match'){ var p2=lkRows(shuffle(cand.slice(0,120)),3).map(function(ws2){ return {ws:ws2,zs:shuffle(ws2.slice()),done:{},miss:{},cur:null}; }); return begin('match',p2); }
  if(mode==='rows'){ var g3=cand.slice(0,160), p3=[]; shuffle(g3); for(var q=0;q<g3.length&&p3.length<4;q+=7) p3.push({ws:g3.slice(q,q+7).map(function(w){ return w.l; }),rev:{},st:{}}); return begin('rows',p3); }
  if(mode==='fill') return begin('lazy',fillItems(shuffle(cand.slice(0,320).slice()),10),{again:'fill',title:'句子填字'});
  if(mode==='coll'){ var ci=collItems(); if(!ci.length){ toast('搭配資料還沒載入，再試一次'); return; } return begin('coll',ci); }
}
function startRv(mode,RVP,pool,t){
  var B=function(md,its,op){ return begin(md,its,Object.assign({},op||{},{rv:1,again:mode})); };
  var P=pool.length>=8?pool:D.words.filter(function(w){ return okWord(w)&&gloss(w); });
  var srt=function(a){ return a.slice().sort(function(x,y){ var rx=Store.rec[x.l],ry=Store.rec[y.l]; return ((rx[4]|0)-(ry[4]|0))||byFreq(x,y); }); };
  var cand=srt(RVP);
  if(mode==='lazy'||mode==='freq'||mode==='point'){
    var only=mode==='freq'?function(){ var a=RVP.filter(function(w){ return w.np>=3; }); return a.length>=6?a:RVP; }:mode==='point'?function(){ var a=RVP.filter(function(w){ return (w.va|0)+(w.ca|0)>=1; }); return a.length>=6?a:RVP; }:function(){ return RVP; };
    var ws=shuffle(srt(only()).slice(0,60)).slice(0,15), items=[];
    ws.forEach(function(w){ var r=Store.rec[w.l], s=(r&&r[9])|0; if(needProof(w.l)){ items.push(proofItem(w,P)); return; } items.push(mkItem(w,s>=1?(Math.random()<.5?'cloze':'mc'):'mc',P)); });
    items=spread(items);
    return B('lazy',items,{title:mode==='freq'?'高頻':mode==='point'?'考點':'複習'});
  }
  if(mode==='judge') return B('judge',shuffle(cand.slice(0,150)).slice(0,20).map(function(w){ return {l:w.l}; }));
  if(mode==='grid'){ var g=shuffle(cand.slice(0,180)).slice(0,36), pgs=[]; for(var i=0;i<g.length;i+=12) pgs.push({ws:g.slice(i,i+12).map(function(w){ return w.l; }),sel:{}}); return B('grid',pgs); }
  if(mode==='match'){ if(cand.length<5){ toast('不熟的字還不到 5 個，先多看幾個字'); return; } var p2=lkRows(shuffle(cand.slice(0,120)),3).map(function(w2){ return {ws:w2,zs:shuffle(w2.slice()),done:{},miss:{},cur:null}; }); if(!p2.length){ toast('這些字意思太接近，換個玩法'); return; } return B('match',p2); }
  if(mode==='coll'){ var set={}; RVP.forEach(function(w){ set[w.l]=1; }); var ci=[]; Object.keys(window.WU||{}).forEach(function(l){ if(!set[l]) return; window.WU[l].s.forEach(function(s){ s.p.forEach(function(p){ if(/\{[^}]+\}/.test(p)) ci.push({l:l,type:'coll',m:s.m,p:p,e:s.e[0]||null}); }); }); });
    if(ci.length<6){ var has={}; ci.forEach(function(x){ has[x.l+x.p]=1; }); var more=collItems().filter(function(x){ return !has[x.l+x.p]; }).slice(0,10-ci.length); if(!ci.length) toast('你不熟的字還沒有搭配題，先練常考的搭配'); ci=ci.concat(more); } if(!ci.length){ toast('搭配資料還沒載入，再試一次'); return; } return B('coll',shuffle(ci).slice(0,20)); }
  if(mode==='fill'){ var fi=fillItems(shuffle(cand.slice()),10); if(fi.length) return B('lazy',fi,{title:'句子填字'}); }
  return B('lazy',shuffle(cand.slice(0,60)).slice(0,15).map(function(w){ return mkItem(w,'mc',P); }),{});
}
/* 對戰重考（wy.js 呼叫）：o={ls:[[字,對戰時考的題型]],mode,used:{}}。一批最多 20 個，沒考到的下一批先考；題型避開對戰時那一種。 */
function setLeft(o){ return o.ls.filter(function(x){ return W(x[0])&&!o.used[x[0]]; }).length; }
function startSet(o){
  var pool=cfgPool(), P=pool.length>=8?pool:D.words.filter(function(w){ return okWord(w)&&gloss(w); }), m=o.mode||'mix';
  var all=o.ls.filter(function(x){ return W(x[0]); }); if(!all.length){ toast('這幾場沒有可以重考的單字'); return false; }
  if(!o.used||!all.some(function(x){ return !o.used[x[0]]; })) o.used={};
  var rest=all.filter(function(x){ return !o.used[x[0]]; });
  var go=function(md,its,why){ if(!its.length){ toast(why||'這幾場的字出不了這種題，換一種題型'); return false; }
    its.forEach(function(i){ (i.ws||[i.l]).forEach(function(l){ o.used[l]=1; }); });
    begin(md,its,{set:o,again:'rm',title:'重考'}); return true; };
  if(m==='match'){ var c=rest.map(function(x){ return W(x[0]); });
    if(c.length<5) c=c.concat(shuffle(all.filter(function(x){ return o.used[x[0]]; }).map(function(x){ return W(x[0]); })));
    var rows=lkRows(c,Math.min(4,Math.floor(c.length/5)));
    return go('match',rows.map(function(ws){ return {ws:ws,zs:shuffle(ws.slice()),done:{},miss:{},cur:null}; }),'連連看要 5 個意思不重複的字，這幾場不夠'); }
  if(m==='judge') return go('judge',shuffle(rest.slice(0,20)).map(function(x){ return {l:x[0]}; }));
  if(m==='order'||m==='fill'){ var fi=fillItems(rest.map(function(x){ return W(x[0]); }),20);
    if(!fi.length&&rest.length<all.length){ o.used={}; return startSet(o); }
    return go('lazy',fi,'這幾場的字沒有適合填的句子'); }
  if(m==='cloze') rest=rest.filter(function(x){ return vqOf(x[0]).length; }).concat(rest.filter(function(x){ return !vqOf(x[0]).length; }));
  var items=rest.slice(0,20).map(function(x){
    var w=W(x[0]), was=x[1], t=m;
    if(m==='mix'){ var ks=[]; if(was!==0) ks.push('e2c','e2c'); if(was!==1) ks.push('c2e','c2e'); if(was!==5&&vqOf(w.l).length) ks.push('cloze','cloze'); if(was!==2&&qfit(w,'spell')&&w.l.length>=4&&w.l.length<=11&&!/[^a-z]/.test(w.l)) ks.push('spell'); t=ks[Math.floor(Math.random()*ks.length)]; }
    return t==='e2c'||t==='c2e'?mkItem(w,'mc',P,{dir:t}):mkItem(w,t,P);
  });
  return go('lazy',spread(shuffle(items)));
}
function verifyRun(){
  var pool=cfgPool(), ls=shuffle((DR.claimed||[]).slice()).slice(0,5), items=ls.map(function(l){ var w=W(l); return mkItem(w,['cloze','spell','mc'][Math.floor(Math.random()*3)],pool); });
  var mode='lazy'; DR=Object.assign({},DR,{mode:mode,items:items,i:0,ok:0,bad:[],ch:[],picked:null,shown:false,verified:1,claimed:[],_html:'',rvl:[],ptb:[],_end:0,t0:Date.now(),_lg:0,mh:{},typed:''}); render();
}

/* ---------- 練習紀錄（簡單版：每輪一筆，存在這台裝置）---------- */
function plKey(){ try{ return 'vocab.plog.'+((currentProfile&&(currentProfile.id||currentProfile.name))||'x'); }catch(e){ return 'vocab.plog.x'; } }
function plGet(){ try{ var a=JSON.parse(lsGet(plKey())||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
/* 這一輪的每一題：[字, 結果, 我選／打的, 考題句子編號]。學習紀錄點開就看得到整輪
   結果：o 對・x 錯・k 熟・r 認識・v 大概・- 沒選・y 認識・n 不認識・m 模糊 */
function plDetail(md){
  var out=[];
  DR.items.forEach(function(i){
    if(md==='grid') i.ws.forEach(function(l){ out.push([l,i.sel[l]||'-']); });
    else if(md==='match') i.ws.forEach(function(l){ out.push([l,i.miss[l]?'x':i.done[l]?'o':'-']); });
    else if(md==='rows') i.ws.forEach(function(l){ out.push([l,i.st[l]==='y'?'o':i.st[l]==='n'?'x':'-']); });
    else if(md==='judge') out.push([i.l,i.claimed?'y':'n']);
    else if(md==='coll') out.push([i.l,i._r===1?'o':i._r===0?'x':'-','',i.p.replace(/[{}]/g,'')]);
    else if(i.type==='pt'){ if(i.id) out.push(['','pt',(DR.ptb||[]).indexOf(i.id)>=0?'x':'o',i.id]); }
    else if(i.type==='learn') out.push([i.l,'new']);
    else { var c=i.type==='flash'?(i._r===0?'x':i._r===1?'m':i._r===2?'o':'-'):(i._r===1?'o':i._r===0?'x':'-');
      var row=[i.l,c]; if(i.type==='mc'&&i._r===0) row.push(i._my); if(i.type==='cloze'){ row.push(i._r===0?i._my:''); row.push(i.c&&i.c.id); } if(i.type==='spell'&&i._r===0) row.push(i._my||''); out.push(row); }
  });
  return out;
}
function plAdd(){
  if(!DR||DR._lg) return; DR._lg=1;
  var md=DR.mode, n=0, acc=false;
  if(md==='grid'||md==='match'||md==='rows'){ DR.items.forEach(function(p){ n+=p.ws.length; }); acc=(md==='match'); }
  else if(md==='judge'){ n=DR.items.length; }
  else if(md==='lazy'){ n=DR.items.filter(function(i){ return /^(mc|cloze|spell|flash|pt)$/.test(i.type); }).length; acc=n>0; }
  else n=DR.items.length;
  if(!n) return;
  var mo=modeOf(DR.again||md), lab=(mo?mo[2]:'')||(DR.title?DR.title+'練習':'練習');
  if(!mo&&DR.title) lab=DR.title+'練習'; else if(DR.title&&DR.title!==lab) lab=lab+'・'+DR.title;
  if(DR.verified) lab='抽考';
  var e={t:Date.now(),m:lab,n:n,ok:Math.min(DR.ok|0,n),a:acc?1:0,bad:(DR.bad||[]).slice(0,14),sec:Math.round((Date.now()-DR.t0)/1000)};
  try{ e.d=plDetail(md); }catch(x){ console.error(x); }
  var a=plGet(); a.push(e); try{ if(window.__wa) __wa.logDrill(e,md,DR.items); }catch(x){ console.error(x); } try{ lsSet(plKey(),JSON.stringify(a.slice(-60))); }catch(x){}
}
function plSummary(){
  var a=plGet(), d0=new Date(); d0.setHours(0,0,0,0); var t0=d0.getTime();
  var td=a.filter(function(e){ return e.t>=t0; }), wk=a.filter(function(e){ return e.t>=t0-6*864e5; });
  var sc=wk.filter(function(e){ return e.a; }), ok=0, nn=0; sc.forEach(function(e){ ok+=e.ok; nn+=e.n; });
  return {all:a,today:td.length,week:wk.length,pct:nn?Math.round(ok/nn*100):null};
}
function plButton(){
  var s=plSummary();
  return '<button class="dqlgb" data-dq="plog"><span>📒</span><b>學習紀錄</b><small>'+(s.all.length?('今天 '+s.today+' 輪'+(s.pct!=null?'・近 7 天答對率 '+s.pct+'%':'')):'還沒有紀錄')+'</small><i>›</i></button>';
}
function plDay(t){ var d=new Date(t), n=new Date(); n.setHours(0,0,0,0); var k=Math.round((n.getTime()-new Date(t).setHours(0,0,0,0))/864e5); return k===0?'今天':k===1?'昨天':(d.getMonth()+1)+'／'+d.getDate(); }
function plTime(t){ var d=new Date(t); return (d.getHours()<10?'0':'')+d.getHours()+':'+(d.getMinutes()<10?'0':'')+d.getMinutes(); }
function showLog(){
  if(window.__wa){ __wa.openLog(DR?'':'練習中心'); return; }
  var s=plSummary(), a=s.all.slice().reverse(), last='', rows='';
  a.forEach(function(e){
    var dy=plDay(e.t); if(dy!==last){ rows+='<div class="dqlgd">'+dy+'</div>'; last=dy; }
    var pc=e.a?Math.round(e.ok/e.n*100):null;
    rows+='<div class="dqlgr"><div class="dqlgh"><b>'+E(e.m)+'</b><small>'+plTime(e.t)+(e.sec?'・'+(e.sec>=60?Math.floor(e.sec/60)+' 分 ':'')+(e.sec%60)+' 秒':'')+'</small><span class="dqlgp'+(pc==null?' na':pc>=80?' hi':pc<50?' lo':'')+'">'+(pc==null?e.n+' 字':e.ok+'／'+e.n+'　'+pc+'%')+'</span></div>'
      +(e.bad&&e.bad.length?'<div class="dqlgw">'+e.bad.map(function(l){ var x=W(l); return x?'<button data-wl="'+E(l)+'">'+E(x.w)+'</button>':''; }).join('')+'</div>':'')+'</div>';
  });
  var d=document.createElement('div'); d.className='dqov';
  d.innerHTML='<div class="dqsheet dqlgs"><div class="dqrt">📒 練習紀錄</div>'+(a.length?'<div class="dqlgsum"><span><b>'+s.today+'</b>今天</span><span><b>'+s.week+'</b>近 7 天</span><span><b>'+(s.pct!=null?s.pct+'%':'—')+'</b>答對率</span></div><div class="dqlgl">'+rows+'</div>':'<div class="dqrn">練完一輪就會記在這裡：日期、題數、答對率和答錯的字。紀錄只存在這台裝置。</div>')+'<button class="dqnext" id="dqov">關閉</button></div>';
  document.body.appendChild(d);
  d.onclick=function(ev){ var b=ev.target.closest&&ev.target.closest('[data-wl]'); if(b){ ev.stopPropagation(); try{ openWord(b.dataset.wl,{noSeen:true}); }catch(_){} return; } if(ev.target===d||ev.target.id==='dqov') d.remove(); };
}
function showRules(){ var d=document.createElement('div'); d.className='dqov'; d.innerHTML='<div class="dqsheet">'+rulesHTML()+'<button class="dqnext" id="dqov">知道了</button></div>'; document.body.appendChild(d); d.onclick=function(ev){ if(ev.target===d||ev.target.id==='dqov') d.remove(); }; }
function startWords(ls){
  var pool=cfgPool(); var ws=ls.map(W).filter(Boolean); if(!ws.length){ toast('這組字還沒有在字庫裡'); return; }
  var P=pool.length>=8?pool:D.words.filter(function(w){ return okWord(w); }); var items=[];
  items=seqItems(shuffle(ws.slice()).slice(0,12),P);
  begin('lazy',items,{title:'情境'});
}
document.addEventListener('click',function(e){
  var dw=e.target.closest&&e.target.closest('.dq [data-w], .dqrw[data-w]'); if(dw&&DR){ e.stopPropagation(); try{ openWord(dw.dataset.w,{noSeen:true}); }catch(_){} return; }
  var el=e.target.closest&&e.target.closest('[data-dq]'); if(!el) return;
  var a=el.dataset.dq;
  if(/^(again|redo|verify)$/.test(a)&&DR&&DR._end&&Date.now()-DR._end<450){ e.stopPropagation(); return; } /* 連點「看結果」不會誤觸再來一輪 */
  if(a==='start'){ e.stopPropagation(); unlock(); start(el.dataset.m); return; }
  if(a==='redo'&&DR){ e.stopPropagation(); unlock(); var LL=reviewList().map(function(x){ return x[0]; }); if(LL.length) startWords(LL); return; }
  if(a==='rules'){ e.stopPropagation(); showRules(); return; }
  if(a==='plog'){ e.stopPropagation(); showLog(); return; }
  if(a==='edit'||a==='mv'||a==='top'){
    e.stopPropagation();
    if(a==='edit') EDIT=!EDIT;
    else { var o=getOrder(), k=el.dataset.m, i=o.indexOf(k); o.splice(i,1); if(a==='top') o.unshift(k); else o.splice(Math.max(0,Math.min(o.length,i+(+el.dataset.d))),0,k); setOrder(o); }
    renderMenu($m()); return;
  }
  if(!DR){ if(a==='exit'){ e.stopPropagation(); exit(); } return; }
  e.stopPropagation();
  var md=DR.mode;
  if(a==='again'&&DR.set){ var keep=DR, s9=DR.set; DR=null; try{ startSet(s9); }catch(x){ console.error(x); toast('這一輪開不起來，換個題型試試'); } if(!DR) DR=keep; return; }
  if(a==='again'){ var mm=DR.again||DR.title==='高頻'&&'freq'||DR.title==='考點'&&'point'||(['judge','grid','match','rows','coll'].indexOf(md)>=0?md:'lazy'); var wasRv=DR.rv, old=DR; DR=null; try{ start(mm,wasRv?{rv:1}:null); }catch(x){ console.error(x); toast('這一輪開不起來，換個玩法試試'); } if(!DR) DR=old; return; }
  if(a==='verify'){ verifyRun(); return; }
  if(a!=='say'&&a!=='exit'&&DR.i>=DR.items.length){ render(); return; } /* 已經做完了：任何作答鍵都只會回到結算畫面 */
  if(/^(gdone|rdone|onext|learned|next)$/.test(a)){ var nw=Date.now(); if(nw-(DR._nx||0)<250) return; DR._nx=nw; } /* 連點兩下不會跳過一題 */
  if(md==='judge'){
    var it=DR.items[DR.i];
    if(a==='jy'||a==='jn'){ if(a==='jy'){ it.claimed=1; answer(it.l,true,'claim'); DR.ok++; } else { answer(it.l,false); DR.bad.push(it.l); } DR.i++; render(); return; }
  }
  if(md==='grid'){
    var pg=DR.items[DR.i];
    if(a==='say'){ say(el.dataset.t); return; }
    if(a==='gsel'){ var l=el.dataset.l, cur=pg.sel[l], nx=!cur?'k':cur==='k'?'r':cur==='r'?'v':null; pg.sel[l]=nx; if(nx==='k') say(W(l).w); render0(); return; }
    if(a==='gdone'){ pg.ws.forEach(function(l){ gradeGrid(l,pg.sel[l]); if(!pg.sel[l]) rvAdd(l,'q'); else if(pg.sel[l]==='v') rvAdd(l,'v'); }); DR.i++; render(); return; }
  }
  if(md==='match'){
    var p=DR.items[DR.i];
    if(a==='mL'){ var l1=el.dataset.l; if(p.done[l1]) return; p.cur=l1; say(W(l1).w); render0(); return; }
    if(a==='mR'){ var l2=el.dataset.l; if(p.done[l2]||!p.cur) return;
      if(p.cur===l2){ p.done[l2]=1; p.cur=null; p.bad=null; var all=p.ws.every(function(x){ return p.done[x]; }); render0(); if(all){ p.ws.forEach(function(x){ if(p.miss[x]){ answer(x,false); DR.bad.push(x); } else { answer(x,true,'guess'); DR.ok++; } }); setTimeout(function(){ if(!DR||DR.items[DR.i]!==p) return; DR.i++; if(curHash==='drill') render(); },600); } }
      else { p.miss[p.cur]=1; p.bad=l2; render0(); setTimeout(function(){ if(DR&&DR.items[DR.i]===p){ p.bad=null; render0(); } },450); }
      return; }
  }
  if(md==='rows'){
    var pr=DR.items[DR.i];
    if(a==='say'){ say(el.dataset.t); return; }
    if(a==='rrev'){ pr.rev[el.dataset.l]=1; render0(); return; }
    if(a==='ry'){ pr.st[el.dataset.l]='y'; render0(); return; }
    if(a==='rn'){ pr.st[el.dataset.l]='n'; render0(); return; }
    if(a==='rdone'){ pr.ws.forEach(function(l){ var s=pr.st[l]; if(s==='y'){ answer(l,true,'claim'); DR.ok++; } else if(s==='n'){ answer(l,false); DR.bad.push(l); } else if(pr.rev[l]){ rvAdd(l,'e'); var r=ensure(l); if(!r[0]){ r[0]=1; r[4]=today(); Store.touch(l); } } }); DR.i++; render(); return; }
  }
  if(md==='coll'){
    if(a==='flip'){ DR.shown=true; render0(); return; }
    if(a==='c0'||a==='c1'){ var ci=DR.items[DR.i]; ci._r=a==='c1'?1:0; if(a==='c1') DR.ok++; else DR.bad.push(ci.l); try{ logToday('r'); }catch(_){} DR.i++; DR.shown=false; render(); return; }
  }
  act(a,el);
},true);
function render0(){ var y=window.scrollY; if(!DR) return; var m=DR.mode; (m==='grid'?renderGrid:m==='match'?renderMatch:m==='rows'?renderRows:m==='coll'?renderColl:render)(); window.scrollTo(0,y); }

/* ---------- 路由＋練習頁入口 ---------- */
var _route=route;
route=function(){
  var h=(location.hash||'').slice(1);
  if(h==='drill'){ var m=$m(); setNav('practice'); curHash='drill'; m.onclick=null; render(); return; }
  /* 12-19g：離開練習頁不再丟掉進度，只有按 ✕ 結束才清掉（wx.js 會顯示右下角「繼續」泡泡） */
  return _route.apply(this,arguments);
};
if(VIEWS.indexOf('drill')<0) VIEWS.push('drill');
var _vp=viewPractice;
viewPractice=function(m){
  var r=_vp.apply(this,arguments);
  try{
    if(typeof session!=='undefined'&&session&&!session.blk&&!session.sec) return r;
    if(m.querySelector('.qbox')) return r;
    var v=m.querySelector('.view'); if(!v||v.querySelector('.dqentry')) return r;
    var box=document.createElement('div'); box.className='dqentry';
    box.innerHTML='<div class="pgsec" style="margin:14px 0 8px">🎮 練習中心</div>'+menuHTML();
    var hero=v.querySelector('.pghero'); if(hero) hero.after(box); else v.insertBefore(box,v.children[3]||null);
  }catch(e){ console.error(e); }
  return r;
};
window.__drill={steps:steps,startProve:startProve,proveList:proveList,canProve:canProve,startSet:startSet,begin:begin,rvPool:rvPool,rules:showRules,startWords:startWords,state:function(){ return DR; },start:start,menu:menuHTML,tier:tier,answer:answer};

/* ---------- 樣式 ---------- */
var st=document.createElement('style'); st.id='dqst';
st.textContent=''
+'.dq{max-width:560px;margin:0 auto;padding:6px 4px 90px}.dqh{display:flex;align-items:center;gap:10px;margin:6px 0 12px}.dqht{font-size:18px}.dqx{flex:none;width:36px;height:36px;border:1px solid var(--line);background:var(--card);border-radius:12px;font-size:16px;color:var(--muted)}'
+'.dqbar{flex:1;height:8px;border-radius:99px;background:var(--sunk);overflow:hidden}.dqbar i{display:block;height:100%;background:var(--pri);border-radius:99px;transition:width .25s}.dqc{font-size:12.5px;color:var(--muted);min-width:42px;text-align:right}'
+'.dqcard{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px 16px 16px;box-shadow:var(--shadow);text-align:center}.dqcard.res{text-align:left}'
+'.dqtag{font-size:12.5px;font-weight:700;color:var(--pri);background:var(--pri-soft);border-radius:99px;display:inline-block;padding:3px 12px;margin-bottom:12px}'
+'.dqw{font-family:var(--f-en);font-size:38px;font-weight:700;line-height:1.15;word-break:break-word}.dqkk{font-size:14px;color:var(--muted);margin:6px 0 4px}.dqsp{border:0;background:var(--sunk);border-radius:50%;width:32px;height:32px;font-size:15px;vertical-align:middle}'
+'.dqzq{font-size:26px;font-weight:700;margin:6px 0}.dqzh{margin:14px 0 6px;text-align:left;font-size:16px;line-height:1.7}.dqzr span{color:var(--muted);font-family:var(--f-en);font-size:13px;margin-right:6px}.dqzh2{font-size:14px;color:var(--muted);margin:8px 0}'
+'.dqpat{font-family:var(--f-en);font-size:15px;background:var(--sunk);border-radius:10px;padding:8px 10px;margin:8px 0;text-align:left}.dqpat.big{font-size:19px;text-align:center;padding:14px 10px;margin:14px 0}.pp.q{background:var(--sunk);color:var(--muted);border:1px dashed var(--line)}.dqmean{font-size:16px;font-weight:700;margin:8px 0}'
+'.dqsent{text-align:left;font-family:var(--f-en);font-size:15px;line-height:1.65;background:var(--sunk);border-radius:12px;padding:10px 12px;margin:10px 0}.dqsent.big{font-size:18px;padding:14px;background:transparent;border:1px solid var(--line);margin:6px 0 14px}.dqsent mark{background:var(--pri-soft);color:var(--pri);border-radius:4px;padding:0 3px;font-weight:800}'
+'.dqfs{min-height:4.9em;box-sizing:border-box}.dqfz{font-size:17px!important;margin:2px 0!important}.dqans.dqfl{font-size:16px;margin:8px 0;min-height:24px}html.kbon .dqfs{min-height:0;font-size:16px!important;line-height:1.5!important;padding:8px 10px!important;margin:0 0 4px!important}'
+'.dqopts{display:flex;flex-direction:column;gap:9px;margin-top:14px}.dqo{border:1.5px solid var(--line);background:var(--bg);border-radius:14px;padding:13px 12px;font:inherit;font-size:16px;color:var(--ink);text-align:left;line-height:1.4}.dqo.en{font-family:var(--f-en);font-size:17px}.dqo.ok{border-color:#0f9d58;background:#e3f6ec;color:#0a7a45;font-weight:700}.dqo.no{border-color:var(--no);background:var(--no-soft);color:var(--no)}'
+'.dqfoot{display:flex;gap:10px;margin-top:16px}.dqfoot.two>*{flex:1}.dqfoot.three{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.dqfoot>.dqnext{flex:1}'
+'.dqnext{border:0;background:var(--pri);color:#fff;border-radius:14px;padding:14px;font:inherit;font-size:16px;font-weight:800;box-shadow:0 3px 0 rgba(0,0,0,.18);width:100%}.dqghost{border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:14px;padding:14px;font:inherit;font-size:15px}.dqdet{border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:12px;padding:6px 10px;font:inherit;font-size:12.5px}'
+'.dqg0,.dqg1,.dqg2{border:0;border-radius:14px;padding:14px 4px;font:inherit;font-weight:800;font-size:15px}.dqg0{background:var(--no-soft);color:var(--no)}.dqg1{background:#fdf1d6;color:#a8771a}.dqg2{background:#e3f6ec;color:#0a7a45}'
+'.dqtier{display:inline-block;margin-top:12px;border-radius:99px;padding:3px 12px;font-size:13px;font-weight:800;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}.dqtier small{font-weight:500}.dqtl{font-size:12.5px;color:var(--muted);margin-top:6px;line-height:1.5}'
+'.dqin{width:100%;box-sizing:border-box;border:1.5px solid var(--line);border-radius:14px;padding:13px;font-size:20px;font-family:var(--f-en);margin-top:14px;text-align:center;background:var(--bg);color:var(--ink)}.dqans{font-family:var(--f-en);font-size:30px;font-weight:800;margin:14px 0}.dqans.ok{color:#0a7a45}.dqans.no{color:var(--no)}'
+'.dqjb{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}.dqjb button{border:0;border-radius:18px;padding:22px 8px;font:inherit;font-size:20px;font-weight:800}.dqno{background:var(--no-soft);color:var(--no)}.dqyes{background:var(--pri);color:#fff}.dqhint{font-size:12px;color:var(--muted);margin-top:14px}'
+'.dqmenu{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px}.dqtile{align-items:center!important;text-align:center!important;padding:14px 6px!important;gap:4px!important;min-height:92px;justify-content:center}.dqtile b{font-size:14px}.dqtile.hero{grid-column:1/4!important;flex-direction:row!important;justify-content:center;min-height:72px}.dqtile.hero b{font-size:18px}.dqti.tx{font-size:15px;font-weight:800;font-family:var(--f-en);letter-spacing:-.02em;background:var(--pri-soft);color:var(--pri);border-radius:10px;padding:3px 7px;line-height:1.25}.dqtile.hero .dqti.tx{background:rgba(255,255,255,.22);color:#fff;font-size:16px}.dqmbar{display:flex;justify-content:flex-end;margin:-4px 0 6px}.dqedit{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:4px 14px;font-size:16px;color:var(--ink)}.dqedit.on{background:var(--pri);color:#fff;border-color:var(--pri)}.dqtile.edit{border-style:dashed;position:relative}.dqctl{display:flex;gap:4px;margin-top:2px}.dqctl button{border:1px solid var(--line);background:var(--bg);border-radius:9px;width:30px;height:28px;font-size:15px;color:var(--ink);padding:0}.dqrl{grid-column:auto!important;display:block;margin:12px auto 0}.dqleg{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:2px 0 10px;font-size:12px}.dqlg{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 9px 2px 3px;font-weight:700;border:1.5px solid var(--line)}.dqlg i{font-style:normal;background:var(--ink);color:var(--bg);border-radius:50%;width:16px;height:16px;display:inline-flex;align-items:center;justify-content:center;font-size:10px}.dqlg.s-k,.dqgt.on.s-k{border-color:#0b5d52;background:#d6efe9;color:#0b5d52}.dqlg.s-r,.dqgt.on.s-r{border-color:#2f7fb0;background:#dcecf7;color:#1f5f88}.dqlg.s-v,.dqgt.on.s-v{border-color:#c28a1a;background:#fbefd0;color:#8a5d00}.dqgt.on{font-weight:800}.dqgb{font-style:normal;font-family:var(--f-en);font-weight:800;font-size:13px;margin-left:auto;margin-right:4px}'
+'.dqgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.dqgt{display:flex;align-items:center;justify-content:space-between;gap:4px;border:1.5px solid var(--line);background:var(--bg);border-radius:14px;padding:12px 10px;font-family:var(--f-en);font-size:16px;text-align:left}.dqgt.on{border-color:var(--pri);background:var(--pri-soft);color:var(--pri);font-weight:800}.dqgt .dqsp{width:28px;height:28px;font-size:13px;flex:none}'
+'.dqmt{display:grid;grid-template-columns:1fr 1fr;gap:10px}.dqmc{display:flex;flex-direction:column;gap:9px}.dqmb{border:1.5px solid var(--line);background:var(--bg);border-radius:12px;padding:12px 6px;font:inherit;font-family:var(--f-en);font-size:16px;color:var(--ink);min-height:48px}.dqmb.zh{font-family:inherit;font-size:14.5px}.dqmb.cur{border-color:var(--pri);background:var(--pri-soft);color:var(--pri);font-weight:800}.dqmb.done{opacity:.35;border-color:#0f9d58;background:#e3f6ec}.dqmb.bad{border-color:var(--no);background:var(--no-soft);animation:dqsh .3s}@keyframes dqsh{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}'
+'.dqrows{display:flex;flex-direction:column;gap:8px}.dqrow{display:flex;align-items:center;gap:6px}.dqre{flex:0 0 38%;border:1px solid var(--line);background:var(--bg);border-radius:12px;padding:12px 8px;font-family:var(--f-en);font-size:16px;font-weight:700;text-align:left;color:var(--ink)}.dqrz{flex:1;border:1px dashed var(--line);background:var(--sunk);border-radius:12px;padding:12px 8px;font:inherit;font-size:14.5px;color:var(--muted);text-align:left;min-width:0}.dqrz.on{border-style:solid;background:var(--card);color:var(--ink)}'
+'.dqrm{display:flex;gap:3px}.dqrm button{border:1px solid var(--line);background:var(--card);border-radius:8px;width:28px;height:30px;font-size:13px}.dqrm button.on{background:#e3f6ec;border-color:#0f9d58;color:#0a7a45}.dqrm button.bad.on{background:var(--no-soft);border-color:var(--no);color:var(--no)}.dqrow .dqdet{padding:4px 7px;font-size:12px;border-radius:8px;opacity:.7}'
+'.dqbuilt{min-height:64px;border:1.5px dashed var(--line);border-radius:14px;padding:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;text-align:left}.dqph{color:var(--faint);font-size:14px}.dqpool{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;justify-content:center}.dqchip{border:1.5px solid var(--line);background:var(--bg);border-radius:12px;padding:9px 12px;font-family:var(--f-en);font-size:15px;color:var(--ink)}.dqchip.b{background:var(--pri-soft);border-color:var(--pri);color:var(--pri)}.dqchip.used{opacity:.25;pointer-events:none}.dqchip.bad{border-color:var(--no);background:var(--no-soft);animation:dqsh .3s}'
+'.dqmenu{display:grid;grid-template-columns:1fr 1fr;gap:10px}.dqtile{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:14px 13px;box-shadow:var(--shadow);font:inherit;color:var(--ink)}.dqtile b{font-size:15.5px}.dqtile small{font-size:12px;color:var(--muted);line-height:1.4}.dqti{font-size:26px;line-height:1.1;margin-bottom:4px}.dqtile.hero{grid-column:1/3;flex-direction:row;align-items:center;gap:12px;background:linear-gradient(135deg,var(--pri),color-mix(in srgb,var(--pri) 70%,#000));color:#fff;border:0}.dqtile.hero small{color:rgba(255,255,255,.85)}.dqtile.hero .dqti{font-size:34px;margin:0}.dqtile.hero b{font-size:19px}'
+'.dqrl{grid-column:1/3;border:0;background:transparent;color:var(--muted);font:inherit;font-size:13px;padding:8px;text-decoration:underline}'
+'.dqbig{font-size:26px;font-weight:800;text-align:center}.dqsub{text-align:center;color:var(--muted);font-size:14px;margin:6px 0 10px}.dqsec{font-size:13px;font-weight:800;color:var(--muted);margin:14px 0 6px}.dqrw{display:flex;align-items:center;gap:8px;width:100%;border:1px solid var(--line);background:var(--bg);border-radius:12px;padding:9px 10px;margin-bottom:6px;font:inherit;color:var(--ink);text-align:left}.dqrw b{font-family:var(--f-en);font-size:16px}.dqrw small{margin-left:auto;color:var(--muted);font-size:12px}'
+'.dqov{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:90;display:flex;align-items:flex-end;justify-content:center}.dqsheet{background:var(--card);width:100%;max-width:560px;border-radius:22px 22px 0 0;padding:18px 16px 24px}.dqrt{font-size:17px;font-weight:800;margin-bottom:8px}.dqrr{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px dashed var(--line);font-size:13.5px;line-height:1.5}.dqrr span{flex:none}.dqrr b{flex:none;min-width:60px}.dqrr small{color:var(--muted);font-size:13px}.dqrn{margin:10px 0 14px;font-size:13px;color:var(--muted);line-height:1.6;background:var(--sunk);border-radius:10px;padding:8px 10px}'
+'.dqf0{animation:dqfa0 .16s ease-out}.dqf1{animation:dqfa1 .16s ease-out}@keyframes dqfa0{from{opacity:.25}to{opacity:1}}@keyframes dqfa1{from{opacity:.25}to{opacity:1}}'
+'.dqo{transition:background-color .15s,border-color .15s,color .15s}.dqbar i{transition:width .3s ease}'
+'.pend{opacity:0!important;pointer-events:none!important}.dqrs,.dqfoot,.dqans,.dqzh2{transition:opacity .2s}.dqrs{min-height:92px}.dqans{min-height:50px}.dqzh2{min-height:2.9em}.dqzh2.z{min-height:4.6em}.dqzt{color:var(--muted);font-size:13px}'
+'.dqbm{display:inline-block;text-align:center;box-sizing:border-box;border-bottom:2px solid transparent}.dqbm.blank{border-bottom-color:var(--muted);vertical-align:baseline}'
+'.dqin.ok{border-color:#0f9d58;background:#e3f6ec;color:#0a7a45}.dqin.no{border-color:var(--no);background:var(--no-soft);color:var(--no)}.dqin{transition:background-color .15s,border-color .15s}'
+'.dqlgb{grid-column:1/-1;display:flex;align-items:center;gap:8px;width:100%;margin-top:12px;border:1px solid var(--line);background:var(--card);border-radius:16px;padding:12px 14px;font:inherit;color:var(--ink);text-align:left}.dqlgb b{font-size:15px}.dqlgb small{flex:1;color:var(--muted);font-size:12.5px}.dqlgb i{font-style:normal;color:var(--muted);font-size:20px}'
+'.dqlgs{max-height:82vh;display:flex;flex-direction:column}.dqlgl{overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1;margin:6px 0 12px;min-height:80px}.dqlgsum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 8px}.dqlgsum span{background:var(--sunk);border-radius:12px;padding:8px 4px;text-align:center;font-size:12px;color:var(--muted)}.dqlgsum b{display:block;font-size:20px;color:var(--ink)}'
+'.dqlgd{font-size:12.5px;font-weight:800;color:var(--muted);margin:12px 0 4px}.dqlgr{border:1px solid var(--line);border-radius:12px;padding:9px 11px;margin-bottom:6px;background:var(--bg)}.dqlgh{display:flex;align-items:baseline;gap:8px}.dqlgh b{font-size:14.5px}.dqlgh small{flex:1;color:var(--muted);font-size:12px}.dqlgp{font-size:12.5px;font-weight:800;border-radius:99px;padding:2px 10px;background:var(--sunk);color:var(--ink)}.dqlgp.hi{background:#e3f6ec;color:#0a7a45}.dqlgp.lo{background:var(--no-soft);color:var(--no)}.dqlgp.na{color:var(--muted);font-weight:600}'
+'.dqlgw{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}.dqlgw button{border:1px solid var(--line);background:var(--card);border-radius:99px;padding:3px 10px;font-family:var(--f-en);font-size:13px;color:var(--no)}'
+'.dqentry{margin:6px 0 14px}';
document.head.appendChild(st);
/* ---------- 作答中版面不跳：同一輪練習裡，題目卡片只長不縮（舊版練習／複習頁用；練習中心自己預留空間） ---------- */
(function(){
  var best=0, key='', busy=false;
  function K(){ return (location.hash||'')+'|'+((typeof session!=='undefined'&&session&&session.items)?session.type+session.items.length+(session.blk||session.sec||''):'')+'|'+(window.__rvState&&(function(){ try{ var s=__rvState().sess; return s?s.items.length+':'+s.items[0]:''; }catch(e){ return ''; } })()); }
  function run(){
    if(busy) return; busy=true;
    try{
      var mm=$m(); var el=mm&&mm.querySelector('.qbox:not(.result),.rvcard'); if(!el){ return; }
      var k=K(); if(k!==key){ key=k; best=0; }
      var cur=el.offsetHeight; if(cur>best) best=cur;
      if(best&&parseInt(el.style.minHeight||'0',10)!==best) el.style.minHeight=best+'px';
    }catch(e){} finally{ busy=false; }
  }
  function hook(){ var mm=$m(); if(!mm){ setTimeout(hook,500); return; } new MutationObserver(run).observe(mm,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']}); }
  hook();
})();
}catch(e){ console.error('wq',e); }
})();
