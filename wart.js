/* ===== wart.js（01-01）：文章填字 =====
   用學測綜合測驗／文意選填原文（wexd.js），先把原題空格填回去，再挖掉自己還沒考過關的字。
   一篇最多 5 格、多給 1 個用不到的字；交卷才算分，算考古題鑑別 (__ev=2)。類名／屬性前綴 wart。
   做過的題目存 vocab.artlog.<pid>（跟著雲端同步，最多 40 篇；合併規則在 wr.js RULE、帳號合併在 wac.js）。詳解：每格的句子與字義、當年原題詳解、按了才請 AI 寫的整篇詳解。 */
(function(){
'use strict';
if(window.__wart) return;
var ov=null, S=null, MAX=5, HIST=false, KEEP=40;
function E(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function pid(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||'x'; }catch(e){ return 'x'; } }
function mean(w){ var z=w.zh&&w.zh[0]; return z?(z[1]||[]).slice(0,2).join('、'):(w.m||''); }
function used(){ try{ return JSON.parse(localStorage.getItem('vocabuse.art.'+pid())||'[]'); }catch(e){ return []; } }
function markUsed(id){ var a=used().filter(function(x){ return x!==id; }); a.push(id); try{ localStorage.setItem('vocabuse.art.'+pid(),JSON.stringify(a.slice(-60))); }catch(e){} }
function lemma(t){ var s=t.toLowerCase(); if(D.byL.has(s)) return s; var l=D.formL&&D.formL.get(s); return l&&D.byL.has(l)?l:null; }
function full(g){ return g.s.replace(/\{(\d+)\}/g,function(m,n){ var q=g.q.filter(function(x){ return x.n===+n; })[0]; var o=q&&(q.o||g.o); return o&&o[q.a]!=null?o[q.a]:m; }); }
function passages(){ return ((window.__EXD&&__EXD.g)||[]).filter(function(g){ return g.k==='c'||g.k==='b'; }); }
/* 要複習的字：1 = 等著考的，0.6 = 學習中／不熟 */
function wants(){
  var m={};
  Object.keys(Store.rec).forEach(function(l){ var k=__mastery.tier(l); if(k==='weak'||k==='learn'||k==='claim') m[l]=0.6; });
  try{ __drill.proveList().forEach(function(l){ m[l]=1; }); }catch(e){}
  return m;
}
/* 可以挖的位置：整篇只出現一次、4 個字母以上、不是專有名詞 */
function spots(text){
  var re=/[A-Za-z]+(?:['’-][A-Za-z]+)*/g, x, all=[], seen={};
  while((x=re.exec(text))){ var t=x[0], l=/['’-]/.test(t)?null:lemma(t);
    var pre=text.slice(0,x.index).replace(/["“”'‘\s]+$/,''), start=!pre||/[.!?\n]$/.test(pre+'')||/\n\s*$/.test(text.slice(0,x.index));
    if(l){ seen[l]=(seen[l]||0)+1; }
    all.push({t:t,l:l,i:x.index,n:all.length,proper:/^[A-Z]/.test(t)&&!start});
  }
  return all.filter(function(a){ var w=a.l&&D.byL.get(a.l); return w&&!a.proper&&a.t.length>=4&&seen[a.l]===1&&(w.lv>=2||w.lv===0); });
}
function same(a,b){ try{ return __qz.same(D.byL.get(a),D.byL.get(b)); }catch(e){ return false; } }
function choose(sp,want){
  var out=[];
  function add(a){ if(out.length<MAX&&!out.some(function(b){ return b.l===a.l||Math.abs(b.n-a.n)<8||same(a.l,b.l); })) out.push(a); }
  sp.filter(function(a){ return want[a.l]; }).sort(function(a,b){ return want[b.l]-want[a.l]||Math.random()-.5; }).forEach(add);
  var mine=out.length;
  /* 不夠 4 格：用 3 級以上的字補 */
  var rest=sp.filter(function(a){ var w=D.byL.get(a.l); return !want[a.l]&&w.lv>=3; }).sort(function(){ return Math.random()-.5; });
  for(var i=0;i<rest.length&&out.length<4;i++) add(rest[i]);
  out.sort(function(a,b){ return a.i-b.i; });
  return {b:out,mine:mine};
}
function make(){
  var want=wants(), old=used(), ps=passages(); if(!ps.length) return null;
  var scored=ps.map(function(g){ var text=full(g), sp=spots(text), s=0, got={}; sp.forEach(function(a){ if(want[a.l]&&!got[a.l]){ got[a.l]=1; s+=want[a.l]; } });
    return {g:g,text:text,sp:sp,s:Math.min(s,MAX)+Math.random(),old:old.indexOf(g.id)}; });
  var fresh=scored.filter(function(x){ return x.old<0; }); if(!fresh.length) fresh=scored;
  fresh.sort(function(a,b){ return b.s-a.s; });
  var p=fresh[0], c=choose(p.sp,want); if(c.b.length<3) return null;
  /* 干擾字：別篇文章裡、這篇沒出現的字 */
  var here={}; p.sp.forEach(function(a){ here[a.l]=1; });
  var low=p.text.toLowerCase(), ex=null;
  for(var i=0;i<20&&!ex;i++){ var o=scored[Math.floor(Math.random()*scored.length)];
    var cand=o.sp.filter(function(a){ return !here[a.l]&&D.byL.get(a.l).lv>=3&&low.indexOf(a.t.toLowerCase())<0&&!c.b.some(function(b){ return same(a.l,b.l); }); });
    if(cand.length) ex=cand[Math.floor(Math.random()*cand.length)].t.toLowerCase(); }
  var bank=c.b.map(function(a,k){ return {t:bankForm(a),k:k}; }); if(ex) bank.push({t:ex,k:-1});
  bank.sort(function(){ return Math.random()-.5; });
  return {g:p.g,text:p.text,blanks:c.b,mine:c.mine,bank:bank,fill:c.b.map(function(){ return -1; }),at:0,done:false};
}
/* 字庫裡的字不用大寫開頭露餡 */
function bankForm(a){ return a.t.toLowerCase(); }
var KIND={c:'綜合測驗',b:'文意選填'};
function logs(){ try{ var a=JSON.parse(lsGet('vocab.artlog.'+pid())||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
function merge(a,b){ var seen={}, o=[]; (Array.isArray(a)?a:[]).concat(Array.isArray(b)?b:[]).forEach(function(x){ if(x&&x.t&&!seen[x.t]){ seen[x.t]=1; o.push(x); } }); o.sort(function(x,y){ return y.t-x.t; }); return o.slice(0,KEEP); }
function saveLog(){
  var e={t:Date.now(),id:S.g.id,b:S.blanks.map(function(a,k){ return [a.i,a.l,a.t,S.fill[k]<0?'':S.bank[S.fill[k]].t]; })};
  lsSet('vocab.artlog.'+pid(),JSON.stringify(merge([e],logs()))); S.t=e.t;
}
function passage(id){ return passages().filter(function(g){ return g.id===id; })[0]||null; }
function fromLog(e){
  var g=passage(e.id); if(!g) return null;
  var blanks=e.b.map(function(x,k){ return {i:x[0],l:x[1],t:x[2],n:k}; }), bank=[], fill=[];
  e.b.forEach(function(x,k){ var ok=x[3]===x[2].toLowerCase(); bank.push({t:x[3],k:ok?k:-1}); fill.push(x[3]?k:-1); });
  return {g:g,text:full(g),blanks:blanks,mine:0,bank:bank,fill:fill,at:0,done:true,t:e.t,old:true};
}
function isOk(k){ var f=S.fill[k]; return f>=0&&S.bank[f].k===k; }
/* 當年原題：填回去的位置 → 題目 */
function origAt(g){
  var out={}, at=0, last=0;
  g.s.replace(/\{(\d+)\}/g,function(m,n,off){ var q=g.q.filter(function(x){ return x.n===+n; })[0], o=q&&(q.o||g.o), a=o&&o[q.a]!=null?o[q.a]:m; at+=off-last; if(q) out[at]={q:q,a:a}; at+=a.length; last=off+m.length; return m; });
  return out;
}
function sentence(i,len){
  var t=S.text, a=i, b=i+len;
  while(a>0&&!(/[.!?]["”']?\s+$/.test(t.slice(Math.max(0,a-4),a))||t[a-1]==='\n')) a--;
  while(b<t.length&&!(/[.!?]/.test(t[b-1])&&/["”'\s]/.test(t[b]))&&t[b]!=='\n') b++;
  var link=function(s){ return window.linkText?linkText(s):E(s); };
  return link(t.slice(a,i).replace(/^\s+/,''))+'<b>'+E(t.slice(i,i+len))+'</b>'+link(t.slice(i+len,b));
}
function explainHTML(){
  var o=origAt(S.g);
  return S.blanks.map(function(a,k){ var w=D.byL.get(a.l)||{w:a.l}, v=S.fill[k]<0?'':S.bank[S.fill[k]].t, ok=isOk(k), vl=v&&lemma(v), vw=vl&&D.byL.get(vl), q=o[a.i]&&o[a.i].q;
    return '<div class="wart-ex'+(ok?'':' bad')+'"><button class="wart-r" data-wart="w" data-v="'+E(a.l)+'"><i>'+(ok?'✓':'✗')+'</i><b>'+E(w.w)+'</b><span>'+E(mean(w))+'</span><em>查 ›</em></button>'
      +'<div class="wart-s">'+sentence(a.i,a.t.length)+'</div>'
      +(!ok&&v?'<div class="wart-y">你填的 <button data-wart="w" data-v="'+E(vl||v)+'">'+E(v)+'</button>'+(vw?'　'+E(mean(vw)):'')+'</div>':'')
      +(q&&q.x?'<div class="wart-x2">💬 '+E(q.x)+'</div>':'')+'</div>'; }).join('');
}
function origHTML(){
  var o=origAt(S.g), ks=Object.keys(o).sort(function(a,b){ return a-b; }); if(!ks.length) return '';
  return '<details class="wart-orig"><summary>當年原題詳解（'+ks.length+' 題）</summary>'+ks.map(function(i){ var x=o[i]; return '<div class="wart-o"><b>'+x.q.n+'. '+E(x.a)+'</b><span>'+E(x.q.x||'')+'</span></div>'; }).join('')+'</details>';
}
function aiKey(){ return 'vocabuse.artai.'+S.g.id+'.'+S.blanks.map(function(a){ return a.i; }).join('-'); }
function aiText(){ try{ return localStorage.getItem(aiKey())||''; }catch(e){ return ''; } }
function aiHTML(){
  var t=aiText();
  if(t) return '<div class="wart-ai"><b>✨ 整篇詳解</b><div>'+E(t).replace(/\n/g,'<br>')+'</div><small>AI 寫的，僅供參考</small></div>';
  return '<button class="wart-aib" data-wart="ai"'+(S.busy?' disabled':'')+'>'+(S.busy?'AI 正在寫，約十幾秒…':'✨ 看整篇翻譯和每格為什麼（AI）')+'</button>';
}
function askAI(){
  if(S.busy) return; if(typeof getSample!=='function'){ toast('這裡沒辦法用 AI'); return; }
  var me=S, key=aiKey(); me.busy=true; paint();
  var list=me.blanks.map(function(a,k){ var v=me.fill[k]<0?'':me.bank[me.fill[k]].t; return (k+1)+'. 答案 '+a.t+(isOk(k)?'':'（學生填了 '+(v||'空白')+'）'); }).join('\n');
  var prompt='你是台灣高中英文老師。下面是學測／指考文章，其中幾個字被挖空讓學生填。請用繁體中文、白話寫詳解，不要用 Markdown 符號。\n先寫「全文翻譯」，照段落翻。再寫「每一格」，每格說明前後文與詞性為什麼要填這個字；學生填錯的要說明他填的字為什麼不行。\n\n文章：\n'+me.text+'\n\n挖空的字：\n'+list;
  getSample().then(function(fn){ if(!fn) throw {code:'not_granted'}; return fn(prompt,{modelTier:'quick'}); }).then(function(r){
    var t=String(r&&r.text||'').replace(/\*\*|^#+\s*/gm,'').trim(); if(!t) throw new Error('empty'); try{ localStorage.setItem(key,t); }catch(e){}
  }).catch(function(e){ console.warn('wart ai',e&&(e.code||e.message)); toast(e&&e.code==='not_granted'?'要先允許使用 Claude 才能看 AI 詳解':'AI 詳解沒寫成，等一下再按一次'); }).then(function(){ me.busy=false; if(S===me) paint(); });
}
function histHTML(){
  var a=logs(), head='<div class="wart-top"><button class="wart-x" data-wart="back">‹ 回文章</button><b>🗂️ 做過的文章</b></div>';
  if(!a.length) return head+'<div class="wart-sum">還沒有紀錄。交卷過的文章會存在這裡。</div>';
  return head+'<div class="wart-sum">最近 '+a.length+' 篇（最多留 '+KEEP+' 篇），點一篇回去看答案和詳解。</div>'+a.map(function(e){ var g=passage(e.id); if(!g) return '';
    var n=e.b.filter(function(x){ return x[3]===x[2].toLowerCase(); }).length, d=new Date(e.t);
    return '<button class="wart-h" data-wart="open" data-v="'+e.t+'"><div><b>'+E(g.y+' '+g.e+' '+(KIND[g.k]||''))+'</b><small>'+(d.getMonth()+1)+'/'+d.getDate()+' '+d.getHours()+':'+('0'+d.getMinutes()).slice(-2)+'・'+E(e.b.map(function(x){ return x[1]; }).join('、'))+'</small></div><em>'+n+'/'+e.b.length+'</em></button>'; }).join('');
}
function textHTML(){
  var out='', at=0;
  var link=function(s){ return window.linkText?linkText(s):E(s); };
  S.blanks.forEach(function(a,k){
    out+=link(S.text.slice(at,a.i)); at=a.i+a.t.length;
    var f=S.fill[k], v=f<0?'':S.bank[f].t;
    if(!S.done) out+='<button class="wart-b'+(k===S.at?' on':'')+(v?' has':'')+'" data-wart="blank" data-v="'+k+'">'+(v?E(v):(k+1))+'</button>';
    else { var ok=f>=0&&S.bank[f].k===k; out+=(ok||!v?'':'<s class="wart-no">'+E(v)+'</s> ')+'<mark class="'+(ok?'wart-ok':'wart-fix')+'" data-w="'+E(a.l)+'">'+E(a.t)+'</mark>'; }
  });
  return (out+link(S.text.slice(at))).replace(/\n/g,'<br>');
}
function body(){
  if(HIST) return histHTML();
  var head='<div class="wart-top"><button class="wart-x" data-wart="'+(S&&S.old?'hist':'close')+'">‹ '+(S&&S.old?'回清單':'回複習')+'</button><b>📰 文章填字</b>'+(S&&S.old?'':'<button class="wart-hb" data-wart="hist">🗂️ 做過的</button>')+'</div>';
  if(!S) return head+'<div class="wart-sum">文章還在載入，過幾秒再按一次。</div>';
  var h=head+'<div class="wart-sum">'+E(S.g.y+' '+S.g.e+' '+(KIND[S.g.k]||''))+(S.mine?'・'+S.mine+' 個是你還沒考過關的字':'')+'</div>';
  h+='<div class="wart-text">'+textHTML()+'</div>';
  if(!S.done){
    var full_=S.fill.every(function(f){ return f>=0; });
    h+='<div class="wart-dock"><div class="wart-bank">'+S.bank.map(function(c,i){ return '<button data-wart="word" data-v="'+i+'"'+(S.fill.indexOf(i)>=0?' class="used"':'')+'>'+E(c.t)+'</button>'; }).join('')+'</div>'
      +'<div class="wart-act"><button data-wart="next">換一篇</button><button class="wart-go" data-wart="check"'+(full_?'':' disabled')+'>對答案</button></div></div>';
  } else {
    var n=S.blanks.filter(function(a,k){ return S.fill[k]>=0&&S.bank[S.fill[k]].k===k; }).length;
    h+='<div class="wart-res"><b>'+n+' / '+S.blanks.length+' 格答對</b>'+explainHTML()+'</div>'+aiHTML()+origHTML()
      +'<div class="wart-act">'+(S.old?'<button data-wart="hist">回清單</button><button class="wart-go" data-wart="next">做新的一篇</button>':'<button data-wart="close">先到這</button><button class="wart-go" data-wart="next">下一篇</button>')+'</div>';
  }
  return h;
}
function paint(){ if(!ov) return; var y=ov.scrollTop; ov.innerHTML='<div class="wart-in">'+body()+'</div>'; ov.scrollTop=y; }
function next(){ if(S&&S.g) markUsed(S.g.id); HIST=false; S=make(); paint(); if(ov) ov.scrollTop=0; }
function check(){
  if(S.done||S.fill.some(function(f){ return f<0; })) return;
  S.done=true; markUsed(S.g.id);
  S.blanks.forEach(function(a,k){ window.__ev=2; try{ __mastery.answer(a.l,S.bank[S.fill[k]].k===k,'guess'); }catch(e){ console.error(e); } window.__ev=0; });
  saveLog(); paint();
}
function close(){ if(ov){ ov.remove(); ov=null; } S=null; HIST=false; }
function open(){ close(); ov=document.createElement('div'); ov.className='wart-ov'; document.body.appendChild(ov); S=make(); paint();
  ov.addEventListener('click',function(e){ var b=e.target.closest('[data-wart]');
    if(!b){ var m=e.target.closest('[data-w]'); if(m){ e.stopPropagation(); try{ openWord(m.dataset.w,{noSeen:true}); }catch(_){} } return; }
    e.stopPropagation(); var a=b.dataset.wart, v=b.dataset.v;
    if(a==='close') close();
    else if(a==='next') next();
    else if(a==='hist'){ HIST=true; paint(); ov.scrollTop=0; }
    else if(a==='back'){ HIST=false; paint(); }
    else if(a==='open'){ var x=logs().filter(function(y){ return String(y.t)===v; })[0], o=x&&fromLog(x); if(o){ S=o; HIST=false; paint(); ov.scrollTop=0; } else toast('這篇找不到了'); }
    else if(a==='ai') askAI();
    else if(a==='check') check();
    else if(a==='w'){ try{ openWord(v,{noSeen:true}); }catch(_){} }
    else if(a==='blank'){ S.fill[+v]=-1; S.at=+v; paint(); }
    else if(a==='word'){ var i=+v, k=S.fill.indexOf(i);
      if(k>=0){ S.fill[k]=-1; S.at=k; }
      else { S.fill[S.at]=i; var n=S.fill.indexOf(-1); if(n>=0) S.at=n; }
      paint(); } });
}
window.addEventListener('hashchange',close);
var st=document.createElement('style'); st.textContent=''
+'.wart-ov{position:fixed;inset:0;z-index:40;background:var(--bg);color:var(--ink);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}'
+'.wart-in{max-width:600px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 14px 40px}'
+'.wart-top{display:flex;align-items:center;gap:10px}.wart-top b{font-size:18px}.wart-x{border:0;background:none;color:var(--pri);font:inherit;font-weight:700;padding:8px 4px}'
+'.wart-sum{font-size:13px;color:var(--muted);margin:6px 2px 8px}'
+'.wart-text{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:14px;font-size:17px;line-height:2.1}'
+'.wart-b{display:inline-block;min-width:76px;margin:0 2px;padding:0 8px;border:0;border-bottom:2px solid var(--pri);border-radius:6px 6px 0 0;background:var(--pri-soft);color:var(--pri);font:inherit;font-weight:700;line-height:1.6}.wart-b.on{outline:2px solid var(--pri)}.wart-b:not(.has){font-size:13px}'
+'.wart-text mark{border-radius:5px;padding:0 4px;font-weight:700;color:inherit}.wart-ok{background:rgba(46,160,90,.25)}.wart-fix{background:rgba(230,150,30,.3)}.wart-no{color:#d0453a}'
+'.wart-dock{position:sticky;bottom:0;background:var(--bg);padding:8px 0 calc(8px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}'
+'.wart-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.wart-bank button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:8px 13px;font:inherit;font-size:16px;font-weight:700}.wart-bank button.used{opacity:.35}'
+'.wart-act{display:flex;gap:8px;margin-top:10px}.wart-act button{flex:1;border:1px solid var(--pri);border-radius:12px;padding:11px;font:inherit;font-weight:700;background:none;color:var(--pri)}.wart-act .wart-go{background:var(--pri);color:#fff}.wart-act .wart-go:disabled{opacity:.4}'
+'.wart-res{margin-top:12px}.wart-res>b{display:block;margin:0 2px 6px}'
+'.wart-r{display:flex;gap:10px;width:100%;border:0;border-top:1px solid var(--line);background:none;color:inherit;font:inherit;text-align:left;padding:9px 4px}.wart-r span{flex:1;font-size:14px}';
st.textContent+='.wart-hb{margin-left:auto;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:7px 12px;font:inherit;font-size:14px;font-weight:700}'
+'.wart-text .lk,.wart-s .lk{cursor:pointer;color:inherit;text-decoration:underline dotted;text-decoration-color:var(--line);text-underline-offset:4px;border:0;background:none}'
+'.wart-ex{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:4px 12px 10px;margin-bottom:10px}.wart-ex .wart-r{border:0;align-items:baseline}.wart-ex .wart-r i{font-style:normal;color:#2ea05a;font-weight:700}.wart-ex.bad .wart-r i{color:#d0453a}.wart-r em{font-style:normal;color:var(--pri);font-size:13px;font-weight:700}'
+'.wart-s{font-size:15px;line-height:1.7}.wart-y{font-size:13.5px;color:var(--muted);margin-top:6px}.wart-y button{border:0;background:none;padding:0;font:inherit;font-weight:700;color:#d0453a;text-decoration:underline}.wart-x2{font-size:13.5px;margin-top:6px;color:var(--ink)}'
+'.wart-aib{width:100%;border:1px solid var(--pri);background:var(--pri-soft);color:var(--pri);border-radius:12px;padding:11px;font:inherit;font-weight:700;margin-bottom:10px}.wart-ai{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:12px;margin-bottom:10px;font-size:15px;line-height:1.8}.wart-ai small{display:block;color:var(--muted);font-size:12px;margin-top:6px}'
+'.wart-orig{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:10px 12px}.wart-orig summary{font-weight:700}.wart-o{border-top:1px solid var(--line);padding:8px 0;font-size:14px}.wart-o span{display:block}'
+'.wart-h{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit;text-align:left;border-radius:14px;padding:11px 13px;margin-bottom:8px}.wart-h div{flex:1;min-width:0}.wart-h small{display:block;font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wart-h em{font-style:normal;font-weight:700}';
document.head.appendChild(st);
window.__wart={merge:merge,isOpen:function(){ return !!ov; },open:open,close:close,state:function(){ return S; }};
})();
