/* ===== wex.js（12-25）：歷屆大題（綜合測驗／文意選填／篇章結構）＋仿題比較
   題目在 wexd.js：大考中心學測 100–115、指考 100–110 原題，答案與全國答對率用官方資料；解析是 Claude 寫的。
   仿題（window.__EXD.im）一律標「仿題」。路由 #exam；紀錄 vocab.ex.<pid> = {q:{題號:[次數,答對,上次對錯,時間]}} */
(function(){
'use strict';
if(window.__wex||!window.__EXD) return;
var X=window.__EXD, G=X.g, IM=X.im;
var KN={c:'綜合測驗',b:'文意選填',s:'篇章結構'};
var TN={'片':'片語・搭配','介':'介系詞','文':'文法','轉':'轉承邏輯','詞':'詞意','索':'上下文線索','代':'指代'};
var L='ABCDEFGHIJKL';
var ALL=[], BY={};
G.forEach(function(g){ g.q.forEach(function(q){ var u={g:g,q:q,key:g.id+':'+q.n}; ALL.push(u); BY[u.key]=u; }); });
IM.forEach(function(it,i){ var u={im:it,key:'im'+i}; BY[u.key]=u; });
var IMU=IM.map(function(it,i){ return BY['im'+i]; });
var S=null, VIEW={ex:'學測',y:0,page:'',rf:'bad',rt:'',rn:30,open:{}};
var N=window.__EXN||{};
var H=window.__EXG||{t:{},m:{}};
var QK=window.__EXQ||{};
function qk(u){ return !u.im&&QK[u.g.id]&&QK[u.g.id][u.q.n]||''; }
function topicOf(u){ return !u.im&&H.m[u.g.id]&&H.m[u.g.id][u.q.n]||null; }
function nx(u){ var g=u.g&&N[u.g.id]; return g&&g[u.q.n]||null; } /* [線索字[],重點,解析,舉一反三] */
function E(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function pid(){ try{ return (currentProfile&&(currentProfile.id||currentProfile.name))||'x'; }catch(e){ return 'x'; } }
function get(k){ try{ return lsGet(k); }catch(e){ try{ return localStorage.getItem(k); }catch(_){ return null; } } }
function set(k,v){ try{ lsSet(k,v); }catch(e){ try{ localStorage.setItem(k,v); }catch(_){} } }
function rec(){ try{ var o=JSON.parse(get('vocab.ex.'+pid())||'{}'); return o&&o.q?o:{q:{}}; }catch(e){ return {q:{}}; } }
function merge(a,b){ var o={q:{}}; [a,b].forEach(function(x){ var q=x&&x.q; if(!q||typeof q!=='object') return; Object.keys(q).forEach(function(k){ if(k==='__proto__'||!Array.isArray(q[k])) return; var c=o.q[k]; if(!c||(q[k][3]|0)>(c[3]|0)) o.q[k]=q[k]; }); }); return o; }
function note(key,ok,pk){ var r=rec(), c=r.q[key]||[0,0,0,0]; r.q[key]=[c[0]+1,c[1]+(ok?1:0),ok?1:0,Math.floor(Date.now()/1000),pk]; set('vocab.ex.'+pid(),JSON.stringify(r)); }
function viewMode(){ return get('vocab.exview')==='full'?'full':'near'; }
function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
/* 出題順序：上次答錯 → 沒做過 → 做對的（最久以前的先） */
function prio(list,n){ var r=rec().q; var bad=[],neu=[],old=[]; list.forEach(function(u){ var c=r[u.key]; if(!c) neu.push(u); else if(!c[2]) bad.push(u); else old.push(u); });
  shuffle(bad); shuffle(neu); old.sort(function(a,b){ return r[a.key][3]-r[b.key][3]; });
  return shuffle(bad.slice(0,Math.ceil(n*.4)).concat(neu,old,bad.slice(Math.ceil(n*.4))).slice(0,n)); }
function cloze(f){ return ALL.filter(function(u){ return u.g.k==='c'&&(!f||f(u)); }); }
function wrongs(){ var r=rec().q; return Object.keys(r).filter(function(k){ return !r[k][2]&&BY[k]; }).map(function(k){ return BY[k]; }); }
var MODES=[
  ['c','✏️','綜合測驗',function(){ return cloze(); }],
  ['b','🧩','文意選填',function(){ return ALL.filter(function(u){ return u.g.k==='b'; }); }],
  ['s','📑','篇章結構',function(){ return ALL.filter(function(u){ return u.g.k==='s'; }); }],
  ['hard','🔥','難題（答對率 40% 以下）',function(){ return ALL.filter(function(u){ return u.q.p!=null&&u.q.p<=40; }); }],
  ['片','🧷','片語・搭配',function(){ return ALL.filter(function(u){ return u.g.k!=='s'&&u.q.t==='片'; }); }],
  ['文','🔧','文法',function(){ return ALL.filter(function(u){ return u.g.k!=='s'&&u.q.t==='文'; }); }],
  ['轉','🔀','轉承・介系詞',function(){ return ALL.filter(function(u){ return u.g.k==='c'&&/[轉介代]/.test(u.q.t); }); }],
  ['im','⚖️','仿題比較（仿難題）',function(){ return IMU; }],
  ['wrong','❌','錯題再練',wrongs]
];
function modeOf(k){ return MODES.filter(function(m){ return m[0]===k; })[0]; }
/* 前後句裡剛好有兩個空格就排成同一頁一起做 */
function sat(u){ var a=sents(u.g); for(var i=0;i<a.length;i++) if(a[i].indexOf('{'+u.q.n+'}')>=0) return i; return 0; }
function near2(a,b){ return a.g&&a.g===b.g&&Math.abs(sat(a)-sat(b))<=1; }
function withPartners(list,n){
  var out=[], used={};
  list.forEach(function(u){
    if(out.length>=n||used[u.key]) return; used[u.key]=1; var two=[u];
    if(u.g) u.g.q.some(function(q){ var v=BY[u.g.id+':'+q.n]; if(!used[v.key]&&near2(u,v)){ used[v.key]=1; two.push(v); return true; } return false; });
    two.sort(function(a,b){ return a.q?a.q.n-b.q.n:0; }); out.push.apply(out,two);
  });
  return out;
}
function withPartnersOnly(list,n){ var x=list.slice(0,n); x.sort(function(a,b){ return a.g&&a.g===b.g?a.q.n-b.q.n:0; }); return x; }
function startMode(k){
  var m=modeOf(k), list=m[3](); if(!list.length){ toast(k==='wrong'?'目前沒有答錯的題目':'沒有題目'); return; }
  var units;
  if(k==='b'||k==='s'){ /* 文意選填、篇章結構一次做完一篇 */
    var one=prio(list,1)[0]; units=one.g.q.map(function(q){ return BY[one.g.id+':'+q.n]; });
  } else units=withPartners(prio(list,list.length),10);
  begin(units,m[2],{mode:k});
}
function startGroup(id){ var g=G.filter(function(x){ return x.id===id; })[0]; if(!g) return; begin(g.q.map(function(q){ return BY[g.id+':'+q.n]; }),g.y+' '+g.e+' '+KN[g.k],{group:id}); }
function startList(units,title){ if(!units.length){ toast('沒有題目了'); return; } begin(units,title,{list:units.slice()}); }
function begin(units,title,o){
  var pages=[];
  units.forEach(function(u,i){ var p=pages[pages.length-1]; if(p&&p.length===1&&near2(units[p[0]],u)) p.push(i); else pages.push([i]); });
  S=Object.assign({units:units,title:title,pages:pages,p:0,tab:0,pick:{},ord:{},t0:Date.now(),done:false},o||{});
  units.forEach(function(u,i){ if(u.im) S.ord[i]=shuffle([0,1,2,3]); });
  VIEW.page='';
  try{ window.__peek&&__peek.reset(); }catch(e){}
  render();
}
/* ---------- 選項與文章 ---------- */
function optsOf(u){ return u.im?u.im.o:u.g.k==='c'?u.q.o:u.g.o; }
function ansOf(u){ return u.im?0:u.q.a; }
function idxOf(key){ if(S&&!VIEW.page) for(var i=0;i<S.units.length;i++) if(S.units[i].key===key) return i; return -1; }
function blankHTML(g,n,cx){
  var q=g.q.filter(function(x){ return x.n===n; })[0], idx=idxOf(g.id+':'+n), isCur=cx.cur.indexOf(n)>=0;
  if((idx>=0&&S.pick[idx]!=null)||cx.show[n]){ var t=g.k==='c'?q.o[q.a]:g.o[q.a]; return '<b class="exfill'+(isCur?' cur':'')+'"><sup>'+n+'</sup> '+E(t)+'</b>'; }
  return '<b class="exbl'+(isCur?' cur':'')+'">'+n+'</b>';
}
/* 切成句子；篇章結構的空格本身就是一句 */
function sents(g){
  if(g._s) return g._s;
  var out=[];
  g.s.split('\n').forEach(function(p){
    if(g.k==='s') p=p.replace(/\{(\d+)\}/g,'\u0001{$1}\u0001');
    p.split('\u0001').forEach(function(chunk){
      chunk=chunk.trim(); if(!chunk) return;
      var a=chunk.replace(/([.!?]["”’]?)\s+(?=["“‘]?(?:[A-Z]|\{\d))/g,function(m,end){ return end+'\u0002'; }).split('\u0002');
      /* Mr. U.S. 這類縮寫黏回去 */
      for(var i=0;i<a.length;i++){ if(out.length&&i>0&&/(\b(Mr|Mrs|Ms|Dr|St|Mt|i\.e|e\.g)|\b[A-Z])\.$/.test(out[out.length-1])) out[out.length-1]+=' '+a[i]; else out.push(a[i]); }
    });
  });
  return g._s=out;
}
/* 線索字圈起來：在還沒代入空格前先做記號，每個只圈第一次出現 */
function mark(t,keys){
  keys.forEach(function(k){ if(k.done) return; var i=t.indexOf(k.w); if(i<0) return;
    var seg=t.slice(0,i); if(seg.lastIndexOf('\u0003')>seg.lastIndexOf('\u0004')) return;
    k.done=1; t=seg+'\u0003'+k.w+'\u0004'+t.slice(i+k.w.length); });
  return t;
}
function fillText(g,t,cx){ return E(mark(t,cx.keys)).replace(/\u0003/g,'<mark class="exkey">').replace(/\u0004/g,'</mark>').replace(/\{(\d+)\}/g,function(m,n){ return blankHTML(g,+n,cx); }); }
/* us＝這一頁要問的題（1 或 2 題同一篇）；keyed＝要圈線索的題；show＝直接填上答案 */
function passHTML(us,full,keyed,show){
  var g=us[0].g, cx={cur:us.map(function(u){ return u.q.n; }),keys:[],show:show||{}};
  (keyed||[]).forEach(function(u){ var x=nx(u); if(x) x[0].forEach(function(w){ cx.keys.push({w:w}); }); });
  var a=sents(g), ats=us.map(sat), from=Math.max(0,Math.min.apply(null,ats)-1), to=Math.min(a.length,Math.max.apply(null,ats)+2);
  if(full) return g.s.split('\n').map(function(p){ return '<p>'+fillText(g,p,cx)+'</p>'; }).join('');
  return '<p>'+(from>0?'<span class="exdots">… </span>':'')+a.slice(from,to).map(function(t){ return fillText(g,t,cx); }).join(' ')+(to<a.length?'<span class="exdots"> …</span>':'')+'</p>';
}
function usedSet(u){ var o={}; if(u.im||u.g.k==='c') return o; S.units.forEach(function(v,i){ if(v.g===u.g&&v!==u&&S.pick[i]!=null) o[v.q.a]=v.q.n; }); return o; }
/* 考點、單字、上課筆記的連結 */
function lemmaOf(w){ try{ var x=String(w).toLowerCase(); if(D.byL.get(x)) return x; var l=window.__wlk&&__wlk.lemma(x); return l&&D.byL.get(String(l).toLowerCase())?l:null; }catch(e){ return null; } }
var NIX=null;
function noteHits(ans){
  if(!NIX){ NIX={}; try{ (D.ng||[]).forEach(function(g){ g.i.forEach(function(it){ var k=String(it[0]).toLowerCase().replace(/\s*\(.*?\)/g,'').replace(/\s+(sth|sb|sb\.|sth\.|one|n|v-ing)\b.*$/,'').trim(); if(!k) return; (NIX[k]||(NIX[k]=[])).push([g,it]); }); }); }catch(e){} }
  var a=String(ans).toLowerCase(), keys=[a]; var sp=a.split(' '); var l=lemmaOf(sp[0]); if(l&&sp.length>1) keys.push([l].concat(sp.slice(1)).join(' ')); else if(l) keys.push(l);
  var out=[]; keys.forEach(function(k){ (NIX[k]||[]).forEach(function(h){ if(out.length<2&&!out.some(function(o){ return o[1]===h[1]||(o[1][0]===h[1][0]&&o[1][1]===h[1][1]); })) out.push(h); }); });
  return out;
}
function noteRow(it){ var r=it[3], attr=r?(r[0]==='p'?' data-exq="phr" data-v="'+r[1]+'"':' data-exq="word" data-v="'+E(r[0]==='w'?D.words[r[1]].l:r[1])+'"'):'';
  return '<div class="exni"'+attr+'><b'+(r?' class="ln"':'')+'>'+E(it[0])+'</b> '+E(it[1])+(it[2]?'<span>'+E(it[2])+'</span>':'')+'</div>'; }
function topicBtn(u){ var c=topicOf(u), t=c&&H.t[c]; return t?'<button class="exlk main" data-exq="topic" data-v="'+c+'">🧩 '+E(t.n)+'　快招 ›</button>':''; }
function links(u){
  var h='';
  var ws=[]; if(!u.im&&u.g.k!=='s') (u.g.k==='c'?u.q.o:[optsOf(u)[ansOf(u)]]).forEach(function(o){ var l=lemmaOf(o); if(!l&&/ /.test(o)) return; if(l&&ws.indexOf(l)<0) ws.push(l); });
  if(ws.length) h+='<div class="exlks">📖 '+ws.map(function(w){ return '<button class="exlk" data-exq="word" data-v="'+E(w)+'">'+E(w)+'</button>'; }).join('')+'</div>';
  if(!u.im&&u.g.k!=='s') noteHits(optsOf(u)[ansOf(u)]).forEach(function(x){ h+='<div class="exnote"><small>📝 你的筆記「'+E(x[0].t)+'」</small>'+noteRow(x[1])+'</div>'; });
  return h;
}
/* ---------- 文法・問法手冊 ---------- */
function ofTopic(c){ return ALL.filter(function(u){ return topicOf(u)===c; }); }
var GC={'文法':'#4f7cff','轉承詞':'#a45ee5','片語・搭配':'#e0862a','詞意':'#2e9e6a','篇章結構':'#d9534f'};
function mk(t){ return E(t).replace(/\[\[(.+?)\]\]/g,'<mark class="exkey">$1</mark>').replace(/\{\{(.+?)\}\}/g,'<mark class="exans">$1</mark>'); }
function rows(t){ return '<div class="exrows">'+t.q.map(function(r){ return '<div><span class="qc">'+E(r[0])+'</span><i>→</i><span class="qa">'+E(r[1])+'</span></div>'; }).join('')+'</div>'; }
function score(list){ var r=rec().q, n=0, ok=0; list.forEach(function(u){ var x=r[u.key]; if(x){ n+=x[0]; ok+=x[1]; } }); return n?{n:n,p:Math.round(ok/n*100)}:null; }
function meter(a){ return a?'<span class="exbar"><i style="width:'+a.p+'%;background:'+(a.p>=70?'#2e9e6a':a.p>=45?'#e0a800':'#d9534f')+'"></i></span><small>答對 '+a.p+'%</small>':'<span class="exbar"></span><small>還沒做</small>'; }
function guide(m){
  var c=VIEW.topic, t=c&&H.t[c], keys=Object.keys(H.t);
  if(c==='_sheet'){
    var h=head('⚡ 速查總表')+'<div class="exsum">考前看這一頁。<mark class="exkey">看到什麼</mark> → <mark class="exans">選什麼</mark></div>';
    keys.forEach(function(k){ var x=H.t[k]; h+='<div class="exsheet" style="--gc:'+GC[x.g]+'"><button data-exq="topic" data-v="'+k+'">'+E(x.n)+' <i>›</i></button>'+rows(x)+'</div>'; });
    m.innerHTML=h+'</div>'; window.scrollTo(0,0); return;
  }
  if(!t){
    var h2=head('🧩 文法・問法手冊')+'<button class="exbig" data-exq="topic" data-v="_sheet">⚡ 速查總表<small>30 個考點的快招，一頁看完</small></button>';
    var weak=keys.map(function(k){ return [k,score(ofTopic(k))]; }).filter(function(x){ return x[1]&&x[1].n>=2&&x[1].p<70; }).sort(function(a,b){ return a[1].p-b[1].p; }).slice(0,3);
    if(weak.length) h2+='<div class="dqsec">🎯 你現在最該補的</div>'+weak.map(function(w){ return '<button class="exweak" data-exq="topic" data-v="'+w[0]+'"><b>'+E(H.t[w[0]].n)+'</b><span>答對 '+w[1].p+'%</span></button>'; }).join('');
    var gs=[]; keys.forEach(function(k){ if(gs.indexOf(H.t[k].g)<0) gs.push(H.t[k].g); });
    gs.forEach(function(g){ h2+='<div class="dqsec" style="color:'+GC[g]+'">'+E(g)+'</div><div class="exgrid">'+keys.filter(function(k){ return H.t[k].g===g; }).map(function(k){ var l=ofTopic(k); return '<button style="--gc:'+GC[g]+'" data-exq="topic" data-v="'+k+'"><b>'+E(H.t[k].n.replace('詞意：',''))+'</b><small>歷屆 '+l.length+' 題</small>'+meter(score(l))+'</button>'; }).join('')+'</div>'; });
    m.innerHTML=h2+'</div>'; window.scrollTo(0,VIEW.gy||0); return;
  }
  var list=ofTopic(c), a=score(list);
  var h3=head(E(t.n))+'<div class="dqcard exhow" style="--gc:'+GC[t.g]+'">'
    +'<div class="exhd"><b>'+E(t.g)+'</b><span>歷屆 '+list.length+' 題</span>'+meter(a)+'</div>'
    +'<p class="exask">'+E(t.ask)+'</p>'
    +'<h4>⚡ 快招</h4>'+rows(t)
    +'<div class="extrap">⚠️ <b>陷阱</b><span>'+E(t.trap)+'</span></div>'
    +'<h4>例</h4><div class="exen">'+t.ex.map(function(x){ return '<p>'+mk(x)+'</p>'; }).join('')+'</div>';
  if(list.length){ h3+='<button class="exbig go" data-exq="drill" data-v="'+c+'">練這個考點<small>'+(list.length>10?'一次 10 題':list.length+' 題')+'</small></button>';
    var hard=list.filter(function(u){ return u.q.p!=null&&qk(u)&&u.g.k!=='s'; }).sort(function(x,y){ return x.q.p-y.q.p; }).slice(0,3);
    if(hard.length) h3+='<h4>🔥 大考最多人錯的</h4>'+hard.map(function(u){ return '<button class="exhard" data-exq="one" data-v="'+u.key+'"><span class="qc">'+E(qk(u))+'</span><small>'+u.g.y+' '+u.g.e+'・答對率 '+u.q.p+'%・點來做做看</small></button>'; }).join(''); }
  var ns=t.nt.map(function(n){ return (D.ng||[]).filter(function(g){ return g.t===n; })[0]; }).filter(Boolean);
  if(ns.length) h3+='<h4>📝 你的上課筆記</h4>'+ns.map(function(g){ return '<details class="exnd"><summary>'+E(g.t)+'（'+g.i.length+'）</summary>'+g.i.map(noteRow).join('')+'</details>'; }).join('');
  h3+='<details class="exnd"><summary>📖 完整說明</summary><ol>'+t.how.map(function(x){ return '<li>'+E(x)+'</li>'; }).join('')+'</ol><ul>'+t.rule.map(function(x){ return '<li>'+E(x)+'</li>'; }).join('')+'</ul></details>';
  m.innerHTML=h3+'</div></div>'; window.scrollTo(0,0);
}
/* 上色：正解綠、其他選項紅、「中文意思」加粗 */
function esre(x){ return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
function colorize(text,good,bad){
  var words=[good].concat(bad).filter(function(w){ return w&&String(w).length>1&&String(w).length<40; }).sort(function(a,b){ return b.length-a.length; });
  var re=new RegExp('(「[^」]*」)'+(words.length?'|\\b('+words.map(function(w){ return esre(String(w)); }).join('|')+')\\b':''),'gi');
  var t=String(text), out='', last=0, m;
  while((m=re.exec(t))){
    out+=E(t.slice(last,m.index))+'<b class="'+(m[1]?'cz':m[0].toLowerCase()===String(good).toLowerCase()?'cg':'cr')+'">'+E(m[0])+'</b>';
    last=m.index+m[0].length;
  }
  return out+E(t.slice(last));
}
/* 最多人掉進去的錯選項 */
function trapOf(u,why){
  if(u.im||!u.q.d) return null;
  var opts=optsOf(u), best=-1, pc=0; opts.forEach(function(o,i){ var v=u.q.d[L[i]]; if(i!==u.q.a&&v!=null&&v>pc){ pc=v; best=i; } });
  if(best<0||pc<15) return null;
  var w=String(opts[best]), say='';
  if(u.g.k!=='s'){ var parts=String(why).split(/(?<=[。；])/); for(var i=0;i<parts.length;i++) if(parts[i].toLowerCase().indexOf(w.toLowerCase())>=0){ say=parts[i]; break; } }
  return {l:L[best],w:w,p:Math.round(pc),say:say};
}
/* 詳解只先給重點：快招 → 一句重點 → 陷阱；完整解析收在裡面 */
function explain(u){
  var opts=optsOf(u), right=String(opts[ansOf(u)]), bad=opts.filter(function(o,i){ return i!==ansOf(u); });
  if(u.im) return '<div class="exkp2">'+colorize(u.im.x,right,bad)+'</div>';
  var x=nx(u), k=qk(u), s=u.g.k==='s';
  if(!x) return '<div class="exkp2">'+colorize(u.q.x,right,bad)+'</div>'+topicBtn(u);
  var zh=(x[1].match(/「([^」]{1,14})」/)||[])[1];
  var h=k?'<div class="exqk"><em>⚡</em><span class="qc">'+E(k)+'</span><span class="exar">→ <span class="qa">'+E(s?L[u.q.a]:right)+(zh&&!s?'<small>'+E(zh)+'</small>':'')+'</span></span></div>':'';
  h+='<div class="exkp2">'+colorize(x[1],s?'':right,s?[]:bad)+'</div>';
  var t=trapOf(u,x[2]);
  if(t) h+='<div class="extrap">⚠️ <b>'+t.p+'% 的考生錯選 '+E(s?t.l:t.w)+'</b>'+(t.say?'<span>'+colorize(t.say,right,bad)+'</span>':'')+'</div>';
  h+='<details class="exmorebox"><summary>完整解析・舉一反三</summary><p>'+colorize(x[2],s?'':right,s?[]:bad)+'</p>'+(x[3]?'<p class="exmore"><em>舉一反三</em>'+E(x[3])+'</p>':'')+links(u)+'</details>';
  return h+topicBtn(u);
}
function diff(p){ return p==null?'':'<span class="exdf'+(p<=40?' hard':p>=65?' easy':'')+'">全國答對率 '+p+'%'+(p<=40?'・難':'')+'</span>'; }
function srcLine(u){ if(u.im){ var r=u.im.ref.split('-'), ex=r[0].charAt(0)==='g'?'學測':'指考'; return '⚠️ 仿題（不是考古題）・考點仿 '+r[0].slice(1)+' '+ex+'第 '+r[1]+' 題'; } return u.g.y+' '+u.g.e+'・'+KN[u.g.k]+'・第 '+u.q.n+' 題'; }
/* ---------- 畫面 ---------- */
function host(){ return document.getElementById('main'); }
function on(){ try{ return curHash==='exam'; }catch(e){ return false; } }
function optBlock(i){
  var u=S.units[i], pick=S.pick[i], done=pick!=null, ans=ansOf(u), opts=optsOf(u), k=u.im?'c':u.g.k;
  var used=usedSet(u), order=u.im?S.ord[i]:opts.map(function(x,j){ return j; }), dist=!u.im&&u.q.d;
  var optH='<div class="exopts '+(k==='s'?'long':k==='b'?'bank':'four')+'">'+order.map(function(oi,pos){
    var cl=done?(oi===ans?' ok':oi===pick?' no':''):''; if(used[oi]!=null&&!cl) cl=' used';
    var pc=done&&dist&&dist[L[oi]]!=null?'<small>'+Math.round(dist[L[oi]])+'%</small>':'';
    var inner='<em>'+L[pos]+'</em><span>'+E(opts[oi])+'</span>'+pc+(used[oi]!=null?'<small class="exu">'+used[oi]+'</small>':'');
    return done?'<div class="exo'+cl+'">'+inner+'</div>':'<button class="exo'+cl+'" data-exq="pick" data-i="'+i+'" data-k="'+oi+'">'+inner+'</button>';
  }).join('')+'</div>';
  if(!done) return optH+'<button class="exidk" data-exq="pick" data-i="'+i+'" data-k="-1">不知道，看詳解</button>';
  var tag=u.im?u.im.t:u.q.t;
  var exp='<div class="exexp'+(pick===ans?'':' bad')+'"><div><b>'+(pick===ans?'✓ 答對':'✗ 正解 '+L[order.indexOf(ans)])+'</b><i>'+E(TN[tag]||tag)+'</i>'+(u.im?'':diff(u.q.p))+'</div>'+explain(u)+'</div>';
  return k==='c'?optH+exp:exp+optH;   /* 選項很多的大題，解析放在選項上面才看得到 */
}
function render(){
  if(!on()) return;
  var m=host(); if(!m) return;
  if(VIEW.page==='review') return review(m);
  if(VIEW.page==='how') return how(m);
  if(VIEW.page==='guide') return guide(m);
  if(!S) return menu(m);
  if(S.done) return result(m);
  var pg=S.pages[S.p], us=pg.map(function(i){ return S.units[i]; }), u=us[0];
  var all=pg.every(function(i){ return S.pick[i]!=null; }), k=u.im?'c':u.g.k;
  var cnt=(pg[0]+1)+(pg.length>1?'–'+(pg[pg.length-1]+1):'');
  var h='<div class="dq ex"><div class="dqh"><button class="dqx" data-exq="quit" aria-label="離開">✕</button><div class="dqbar"><i style="width:'+Math.round(pg[0]/S.units.length*100)+'%"></i></div><span class="dqc">'+cnt+'／'+S.units.length+'</span></div><div class="dqcard"><div class="extop"><span>'+E(srcLine(u)+(us[1]?'、'+us[1].q.n+' 題一起做':''))+'</span>';
  var full=viewMode()==='full';
  if(!u.im) h+='<button class="exview" data-exq="view">'+(full?'只看前後句':'看整篇')+'</button>';
  var keyed=us.filter(function(v,j){ return S.pick[pg[j]]!=null; });
  h+='</div><div class="expass'+(full&&!u.im?' full':'')+'">'+(u.im?'<p>'+E(u.im.s).replace('___','<b class="exbl cur">'+(all?E(u.im.o[0]):'　　')+'</b>')+'</p>':passHTML(us,full,keyed))+'</div>';
  if(pg.length===1) h+=optBlock(pg[0]);
  else if(k==='c') h+=pg.map(function(i){ return '<div class="exqn">第 '+S.units[i].q.n+' 題</div>'+optBlock(i); }).join('');
  else { var t=S.tab;
    h+='<div class="exseg">'+pg.map(function(i,j){ var p=S.pick[i]; return '<button data-exq="tab" data-v="'+j+'" class="'+(t===j?'on':'')+'">第 '+S.units[i].q.n+' 題'+(p==null?'':p===ansOf(S.units[i])?' ✓':' ✗')+'</button>'; }).join('')+'</div>'+optBlock(pg[t]);
    if(S.pick[pg[t]]!=null&&!all) h+='<button class="exidk go" data-exq="tab" data-v="'+(1-t)+'">接著做第 '+S.units[pg[1-t]].q.n+' 題</button>';
  }
  h+='<div class="dqfoot two">'+(S.p>0?'<button class="dqghost" data-exq="prev">‹ 上一題</button>':'<span></span>')+(all?'<button class="dqnext" data-exq="next">'+(S.p>=S.pages.length-1?'看結果':'下一題')+'</button>':'<span></span>')+'</div></div></div>';
  var y=window.scrollY, same=S._p===S.p; m.innerHTML=h; S._p=S.p; window.scrollTo(0,same?y:0);
  if(all&&k!=='c'){ var x=m.querySelector('.exexp'); if(x&&x.getBoundingClientRect().top>window.innerHeight*.6) x.scrollIntoView({block:'start'}); }
}
function choose(i,oi){
  if(!S||S.done||!S.units[i]||S.pick[i]!=null) return;
  var u=S.units[i], ok=oi===ansOf(u); S.pick[i]=oi; note(u.key,ok,oi);
  try{ if(window.__pg&&__pg.addXP) { var x=__pg.capXP(ok?'word':'bad','ex:'+u.key,ok?5:1); if(x) __pg.addXP(x); } }catch(e){}
  /* 考單字意思、正解是字典裡的一個字 → 算進那個字的熟悉度（用選的＝猜得到的題型；作答前查過只算模糊） */
  try{ if(!u.im&&u.g.k==='c'&&u.q.t==='詞'&&/^[A-Za-z-]+$/.test(u.q.o[u.q.a])&&window.__wlk&&window.__mastery){ var l=__wlk.lemma(u.q.o[u.q.a]); if(l){ window.__xpSkip=1; try{ __mastery.answer(l,ok,'guess'); } finally{ window.__xpSkip=0; } } } }catch(e){ console.error(e); }
  render();
}
function finish(){
  S.done=true;
  var n=0,ok=0; S.units.forEach(function(u,i){ if(S.pick[i]!=null){ n++; if(S.pick[i]===ansOf(u)) ok++; } });
  try{ var k='vocab.plog.'+pid(), a=JSON.parse(get(k)||'[]'); if(!Array.isArray(a)) a=[]; a.push({t:Date.now(),m:'歷屆大題・'+S.title,n:n,ok:ok,a:1,sec:Math.round((Date.now()-S.t0)/1000),bad:[]}); set(k,JSON.stringify(a.slice(-60))); }catch(e){ console.error(e); }
  try{ window.__peek&&__peek.reset(); Store.flush(); }catch(e){}
  render();
}
function result(m){
  var wrong=[], ok=0; S.units.forEach(function(u,i){ if(S.pick[i]===ansOf(u)) ok++; else wrong.push([u,i]); });
  var h='<div class="dq ex"><div class="dqcard res"><button class="dqrx" data-exq="quit" aria-label="關閉">✕</button><div class="dqbig">'+(wrong.length?'完成一輪！':'全對！')+'</div><div class="dqsub">'+E(S.title)+'・答對 '+ok+'／'+S.units.length+'</div>';
  if(wrong.length) h+='<div class="dqsec">要再看的題目</div>'+wrong.map(function(w){
    var u=w[0], right=optsOf(u)[ansOf(u)];
    return '<div class="exrv"><small>'+E(srcLine(u))+'</small><div class="expass">'+(u.im?'<p>'+E(u.im.s).replace('___','<b class="exbl cur">'+E(right)+'</b>')+'</p>':passHTML([u],false,[u]))+'</div><div class="exa">正解：<b>'+E(right)+'</b></div><div class="exexp">'+explain(u)+'</div></div>';
  }).join('');
  if(wrong.length) h+='<div class="exsum">錯的題目都記在檢討本，隨時可以回去看。</div><button class="exidk go" data-exq="page" data-v="review">📒 打開檢討本</button>';
  h+='<div class="dqfoot two"><button class="dqghost" data-exq="quit">回大題</button><button class="dqnext" data-exq="again">再來一輪</button></div></div></div>';
  m.innerHTML=h; window.scrollTo(0,0);
}
function stat(list){ var r=rec().q, d=0, ok=0; list.forEach(function(u){ var c=r[u.key]; if(c){ d++; if(c[2]) ok++; } }); return {d:d,ok:ok,n:list.length}; }
/* ---------- 檢討本 ---------- */
function head(t){ return '<div class="dq ex"><div class="dqh"><button class="dqx" data-exq="'+(VIEW.page==='guide'?'gback':'page')+'" data-v="" aria-label="返回">‹</button><b class="dqht">'+t+'</b></div>'; }
function tagOf(u){ return u.im?u.im.t:u.g.k==='s'?'結構':u.q.t; }
function tname(t){ return t==='結構'?'篇章組織':TN[t]||t; }
function reviewList(){
  var r=rec().q;
  return Object.keys(r).filter(function(k){ var c=r[k], u=BY[k]; if(!u) return false; if(VIEW.rt&&tagOf(u)!==VIEW.rt) return false; return VIEW.rf==='bad'?!c[2]:VIEW.rf==='ever'?c[0]>c[1]:true; })
    .sort(function(a,b){ return r[b][3]-r[a][3]; }).map(function(k){ return BY[k]; });
}
function review(m){
  var r=rec().q, tags={};
  Object.keys(r).forEach(function(k){ var u=BY[k]; if(!u) return; var t=tagOf(u), o=tags[t]||(tags[t]=[0,0]); o[0]+=r[k][0]; o[1]+=r[k][1]; });
  var h=head('📒 檢討本')+'<div class="exseg">'+[['bad','還沒弄懂'],['ever','錯過的'],['all','做過的']].map(function(f){ return '<button data-exq="rf" data-v="'+f[0]+'" class="'+(VIEW.rf===f[0]?'on':'')+'">'+f[1]+'</button>'; }).join('')+'</div>';
  var ks=Object.keys(tags).sort(function(a,b){ return tags[a][1]/tags[a][0]-tags[b][1]/tags[b][0]; });
  if(ks.length) h+='<div class="exsum">各考點正確率（由弱到強，點一下只看那類）</div><div class="extags">'+ks.map(function(t){ return '<button data-exq="rt" data-v="'+t+'" class="'+(VIEW.rt===t?'on':'')+'">'+E(tname(t))+' '+Math.round(tags[t][1]/tags[t][0]*100)+'%</button>'; }).join('')+'</div>';
  var list=reviewList();
  if(!list.length) return void (m.innerHTML=h+'<div class="exsum">'+(Object.keys(r).length?'這一類目前沒有題目。':'還沒有紀錄。做過的題目會自動記在這裡。')+'</div></div>');
  h+='<button class="exidk go" data-exq="redo">重做這些題（最多 10 題）</button>';
  h+=list.slice(0,VIEW.rn).map(function(u){
    var c=r[u.key], opts=optsOf(u), right=opts[ansOf(u)], mine=c[4]==null?null:c[4]<0?'不知道':opts[c[4]], open=!!VIEW.open[u.key];
    var x=nx(u), brief=u.im?u.im.s:(qk(u)||(x?x[1]:u.q.x));
    var d=new Date(c[3]*1000);
    var s='<div class="exrow exrvw"><button class="exrh" data-exq="open1" data-v="'+u.key+'"><b>'+(c[2]?'✓':'✗')+' '+E(right.length>46?right.slice(0,46)+'…':right)+'</b><small>'+E(brief)+'</small><i>'+E(tname(tagOf(u)))+'・做 '+c[0]+' 次對 '+c[1]+'・'+(d.getMonth()+1)+'/'+d.getDate()+'</i></button>';
    if(open){
      s+='<div class="extop"><span>'+E(srcLine(u))+'</span></div><div class="expass">'+(u.im?'<p>'+E(u.im.s).replace('___','<b class="exbl cur">'+E(right)+'</b>')+'</p>':passHTML([u],false,[u],(function(o){ o[u.q.n]=1; return o; })({})))+'</div>';
      if(mine!=null&&c[4]!==ansOf(u)) s+='<div class="exa">上次你選：<s>'+E(mine)+'</s></div>';
      s+='<div class="exa">正解：<b>'+E(right)+'</b></div><div class="exexp">'+(u.im?'':diff(u.q.p))+explain(u)+'</div><div class="exseg"><button data-exq="one" data-v="'+u.key+'">重做這題</button><button data-exq="same" data-v="'+u.key+'">同考點再練 5 題</button></div>';
    }
    return s+'</div>';
  }).join('');
  if(list.length>VIEW.rn) h+='<button class="exidk" data-exq="rmore">再顯示 30 題（共 '+list.length+'）</button>';
  var y=window.scrollY; m.innerHTML=h+'</div>'; window.scrollTo(0,y);
}
/* 舉一反三：同一個正解或同一個線索重點的沒做過的題排前面，再補同考點 */
function sameAs(u){
  var r=rec().q, t=tagOf(u), w=String(optsOf(u)[ansOf(u)]).toLowerCase();
  var pool=ALL.concat(IMU).filter(function(v){ return v!==u&&v.key!==u.key&&tagOf(v)===t; });
  var twin=pool.filter(function(v){ return optsOf(v).some(function(o){ return String(o).toLowerCase()===w; }); });
  var rest=shuffle(pool.filter(function(v){ return twin.indexOf(v)<0&&!r[v.key]; }));
  return shuffle(twin).concat(rest).slice(0,5);
}
/* ---------- 大考怎麼考（官方說法＋用題庫算的統計） ---------- */
function how(m){
  function tbl(f){
    var us=ALL.filter(f), by={}; us.forEach(function(u){ var t=tagOf(u), o=by[t]||(by[t]=[0,0,0]); o[0]++; if(u.q.p!=null){ o[1]+=u.q.p; o[2]++; } });
    return '<table class="extb"><tr><th>考點</th><th>題數</th><th>占比</th><th>平均答對率</th></tr>'+Object.keys(by).sort(function(a,b){ return by[b][0]-by[a][0]; }).map(function(t){ var o=by[t]; return '<tr><td>'+E(tname(t))+'</td><td>'+o[0]+'</td><td>'+Math.round(o[0]/us.length*100)+'%<span class="exbar"><i style="width:'+Math.round(o[0]/us.length*100)+'%"></i></span></td><td>'+(o[2]?Math.round(o[1]/o[2])+'%':'—')+'</td></tr>'; }).join('')+'</table>';
  }
  var h=head('📊 大考怎麼考')+'<div class="dqcard exhow">'
  +'<h4>大考中心的說法</h4><p class="exsum">引自《學科能力測驗英文考科考試說明（115 學年度起適用）》的測驗目標</p>'
  +'<p><b>綜合測驗</b>：評量考生參酌篇章文意發展，掌握各類語詞（含實詞、虛詞、詞組、慣用語及轉折詞等）及語法應用的能力。</p>'
  +'<p><b>文意選填</b>：評量考生依據篇章文意發展，掌握實詞詞彙（含慣用語及轉折詞）運用的能力。</p>'
  +'<p><b>篇章結構</b>：評量考生掌握篇章組織架構與理解文意脈絡的能力。</p>'
  +'<h4>綜合測驗實際考了什麼（學測 111–115）</h4>'+tbl(function(u){ return u.g.k==='c'&&u.g.e==='學測'&&u.g.y>=111; })
  +'<h4>綜合測驗（學測 100–110＋指考 100–110）</h4>'+tbl(function(u){ return u.g.k==='c'&&!(u.g.e==='學測'&&u.g.y>=111); })
  +'<p class="exsum">考點分類是 Claude 逐題標的，不是大考中心的分類。</p>'
  +'<h4>建議的解題順序</h4><p>1. 先看空格前後各一句，找指代詞、轉折詞和同義重述。<br>2. 看四個選項是哪一類：詞意看上下文線索，片語看後面接的介系詞，文法先找句子的主詞和動詞，轉承詞比較前後兩句是因果、對比還是舉例。<br>3. 文意選填先依詞性分組再填。<br>4. 篇章結構看句首的代名詞、this／such＋名詞和時間順序。</p><p class="exsum">這段是 Claude 的整理，僅供參考。</p></div></div>';
  m.innerHTML=h; window.scrollTo(0,0);
}
function menu(m){
  var all=stat(ALL), v=viewMode();
  var h='<div class="dq ex"><div class="dqh"><button class="dqx" data-exq="back" aria-label="返回">‹</button><b class="dqht">📝 歷屆大題</b></div>'
    +'<div class="exsum">學測 100–115、指考 100–110 原題 '+all.n+' 題・做過 '+all.d+(all.d?'・目前答對 '+Math.round(all.ok/all.d*100)+'%':'')+'</div>'
    +'<div class="exseg"><button data-exq="page" data-v="review">📒 檢討本'+(wrongs().length?'（'+wrongs().length+'）':'')+'</button><button data-exq="page" data-v="how">📊 大考怎麼考</button></div><button class="exidk go" data-exq="page" data-v="guide">🧩 文法・問法手冊（考點解法＋你的筆記）</button>'
    +'<div class="exseg"><button data-exq="setview" data-v="near" class="'+(v==='near'?'on':'')+'">只看空格前後句</button><button data-exq="setview" data-v="full" class="'+(v==='full'?'on':'')+'">看整篇</button></div><div class="exmenu">';
  MODES.forEach(function(md){
    var list=md[3](), s=stat(list);
    h+='<button class="extile" data-exq="mode" data-m="'+md[0]+'"><span>'+md[1]+'</span><b>'+md[2]+'</b><small>'+(md[0]==='wrong'?list.length+' 題':s.d+'／'+s.n)+'</small></button>';
  });
  h+='</div><div class="dqsec">整篇做（照年份）</div><div class="exseg">'+['學測','指考'].map(function(x){ return '<button data-exq="ex" data-v="'+x+'" class="'+(VIEW.ex===x?'on':'')+'">'+x+'</button>'; }).join('')+'</div>';
  var ys=[]; G.forEach(function(g){ if(g.e===VIEW.ex&&ys.indexOf(g.y)<0) ys.push(g.y); }); ys.sort(function(a,b){ return b-a; });
  if(ys.indexOf(VIEW.y)<0) VIEW.y=ys[0];
  h+='<div class="exyears">'+ys.map(function(y){ return '<button data-exq="yr" data-v="'+y+'" class="'+(VIEW.y===y?'on':'')+'">'+y+'</button>'; }).join('')+'</div>';
  G.filter(function(g){ return g.e===VIEW.ex&&g.y===VIEW.y; }).forEach(function(g){
    var us=g.q.map(function(q){ return BY[g.id+':'+q.n]; }), s=stat(us), ps=g.q.filter(function(q){ return q.p!=null; }), av=ps.length?Math.round(ps.reduce(function(a,q){ return a+q.p; },0)/ps.length):null;
    h+='<button class="exrow" data-exq="group" data-v="'+g.id+'"><b>'+KN[g.k]+' '+g.q[0].n+'–'+g.q[g.q.length-1].n+'</b><small>'+E(g.s.replace(/\{\d+\}/g,'___').slice(0,60))+'…</small><i>'+(av!=null?'答對率 '+av+'%':'')+(s.d?'・做過 '+s.d+'／'+s.n+'（對 '+s.ok+'）':'')+'</i></button>';
  });
  h+='<div class="exsum">題目與答對率：大考中心公開資料。解析與仿題是 Claude 寫的，仿題會標明。</div></div>';
  var y=window.scrollY; m.innerHTML=h; window.scrollTo(0,y);
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-exq]'); if(!b) return;
  e.preventDefault(); e.stopPropagation();
  var a=b.dataset.exq, v=b.dataset.v;
  if(a==='open'){ if(location.hash==='#exam') route(); else location.hash='exam'; return; }
  if(a==='back'){ location.hash='practice'; return; }
  if(a==='word'){ try{ openWord(v); }catch(_){} return; }
  if(a==='phr'){ try{ openPhrase(+v); }catch(_){} return; }
  if(a==='topic'){ if(VIEW.page==='guide'){ VIEW.list=true; VIEW.gy=window.scrollY; } else { VIEW.list=false; VIEW.from=VIEW.page; VIEW.fy=window.scrollY; } VIEW.page='guide'; VIEW.topic=v; render(); return; }
  if(a==='gback'){
    if(VIEW.topic&&VIEW.list){ VIEW.topic=null; VIEW.list=false; render(); return; }
    var back=VIEW.topic?VIEW.from||'':''; VIEW.page=back; var fy=VIEW.topic?VIEW.fy||0:0; VIEW.topic=null; VIEW.gy=0; if(S) S._p=S.p; render(); window.scrollTo(0,fy); return;
  }
  if(a==='drill'){ startList(withPartnersOnly(prio(ofTopic(v),10),10),H.t[v].n); return; }
  if(a==='page'){ if(v==='guide'){ VIEW.from=''; VIEW.topic=null; VIEW.gy=0; } VIEW.page=v; VIEW.open={}; VIEW.rn=30; if(S&&S.done) S=null; render(); window.scrollTo(0,0); return; }
  if(a==='rf'){ VIEW.rf=v; VIEW.rn=30; render(); return; }
  if(a==='rt'){ VIEW.rt=VIEW.rt===v?'':v; VIEW.rn=30; render(); return; }
  if(a==='open1'){ VIEW.open[v]=!VIEW.open[v]; render(); return; }
  if(a==='rmore'){ VIEW.rn+=30; render(); return; }
  if(a==='redo'){ startList(withPartnersOnly(reviewList(),10),'檢討本重做'); return; }
  if(a==='one'){ startList([BY[v]],'重做'); return; }
  if(a==='same'){ startList(sameAs(BY[v]),'同考點再練'); return; }
  if(a==='setview'){ set('vocab.exview',v); render(); return; }
  if(a==='view'){ set('vocab.exview',viewMode()==='full'?'near':'full'); render(); return; }
  if(a==='mode'){ startMode(b.dataset.m); return; }
  if(a==='group'){ startGroup(v); return; }
  if(a==='ex'){ VIEW.ex=v; VIEW.y=0; render(); return; }
  if(a==='yr'){ VIEW.y=+v; render(); return; }
  if(!S) return;
  if(a==='pick') choose(+b.dataset.i,+b.dataset.k);
  else if(a==='tab'){ S.tab=+v; render(); }
  else if(a==='next'){ if(S.p>=S.pages.length-1) finish(); else { S.p++; S.tab=0; render(); } }
  else if(a==='prev'){ if(S.p>0){ S.p--; S.tab=0; render(); } }
  else if(a==='quit'){ S=null; try{ window.__peek&&__peek.reset(); }catch(_){} S=null; render(); window.scrollTo(0,0); }
  else if(a==='again'){ var mode=S.mode, gr=S.group, ls=S.list; S=null; if(gr) startGroup(gr); else if(ls) startList(ls,'再練一次'); else startMode(mode); }
},true);
var _route=route;
route=function(){
  if((location.hash||'')==='#exam'){ var m=host(); try{ setNav('practice'); }catch(e){} curHash='exam'; if(m) m.onclick=null; render(); window.scrollTo(0,0); return; }
  return _route.apply(this,arguments);
};
try{ if(VIEWS.indexOf('exam')<0) VIEWS.push('exam'); }catch(e){}
/* 練習頁、練習中心最上面放入口 */
function entry(){
  var m=host(); if(!m) return;
  var t=m.querySelector('.dqentry')||(typeof curHash!=='undefined'&&curHash==='drill'&&m.querySelector('.dqmbar')); if(!t||m.querySelector('.exentry')) return;
  var b=document.createElement('button'); b.className='exentry'; b.setAttribute('data-exq','open');
  b.innerHTML='<span>📝</span><b>歷屆大題</b><small>'+(S&&!S.done?'繼續：'+E(S.title)+' '+(S.pages[S.p][0]+1)+'／'+S.units.length:'綜合測驗・文意選填・篇章結構')+'</small><i>›</i>';
  t.parentNode.insertBefore(b,t);
}
var host0=host(); if(host0) new MutationObserver(entry).observe(host0,{childList:true,subtree:true});
var st=document.createElement('style');
st.textContent='.exentry{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:12px 0 0;padding:14px;border:1px solid var(--line);border-radius:18px;background:var(--card);box-shadow:var(--shadow);color:inherit;font:inherit}.exentry span{font-size:26px}.exentry b{white-space:nowrap}.exentry small{flex:1;color:var(--muted);font-size:12.5px}.exentry i{font-style:normal;color:var(--faint);font-size:20px}'
+'.exsum{font-size:12.5px;color:var(--muted);margin:6px 2px 10px}.exseg{display:flex;gap:6px;margin:0 0 10px}.exseg button,.exyears button{flex:1;padding:9px 6px;border:1px solid var(--line);background:var(--card);border-radius:12px;color:var(--muted);font:inherit;font-size:14px}.exseg button.on,.exyears button.on{background:var(--pri);border-color:var(--pri);color:#fff}'
+'.exmenu{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.extile{display:flex;flex-direction:column;align-items:center;gap:3px;padding:12px 4px;border:1px solid var(--line);background:var(--card);border-radius:16px;color:inherit;font:inherit;box-shadow:var(--shadow)}.extile span{font-size:24px}.extile b{font-size:13px;line-height:1.35}.extile small{font-size:11.5px;color:var(--muted)}'
+'.exyears{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.exyears button{flex:0 0 46px;padding:7px 0}.exrow{display:block;width:100%;text-align:left;margin:0 0 8px;padding:12px 14px;border:1px solid var(--line);background:var(--card);border-radius:16px;color:inherit;font:inherit}.exrow>b,.exrh b{display:block;font-size:15px}.exrow>small,.exrh small{display:block;color:var(--muted);font-size:13px;font-family:var(--f-en);margin:3px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.exrow>i,.exrh i{font-style:normal;font-size:12px;color:var(--faint)}'
+'.extop{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;color:var(--muted);text-align:left;margin-bottom:10px}.exview{flex:none;border:1px solid var(--line);background:var(--sunk);border-radius:99px;padding:5px 10px;font-size:12px;color:var(--muted)}'
+'.expass{text-align:left;font-family:var(--f-en);font-size:17px;line-height:1.75}.expass p{margin:0 0 10px}.expass.full{max-height:44vh;overflow-y:auto;border:1px solid var(--line);border-radius:12px;padding:10px}.exdots{color:var(--faint)}'
+'.exbl{display:inline-block;min-width:2.6em;text-align:center;border-bottom:2px solid var(--line);color:var(--faint);font-weight:600;font-size:.85em}.exbl.cur{color:var(--pri);border-color:var(--pri);background:var(--sunk);border-radius:6px 6px 0 0;font-size:1em;padding:0 4px}.exfill{font-weight:700;color:var(--pri);border-bottom:1px solid var(--line)}.exfill sup{font-size:10px;color:var(--faint)}'
+'.exopts{display:grid;gap:8px;margin:12px 0}.exopts.four{grid-template-columns:1fr 1fr}.exopts.bank{grid-template-columns:1fr 1fr;gap:6px}.exopts.long{grid-template-columns:1fr}.exo{display:flex;align-items:center;gap:8px;text-align:left;padding:10px;border:1.5px solid var(--line);background:var(--card);border-radius:13px;color:inherit;font:inherit;font-family:var(--f-en);font-size:16px;line-height:1.35;min-height:46px}.exopts.bank .exo{min-height:40px;padding:7px 9px;font-size:15px}.exopts.long .exo{font-size:14.5px}.exopts.four .exo{position:relative}.exopts.four .exo small{position:absolute;top:2px;right:7px;font-size:10px}.exo em{font-style:normal;font-size:12px;color:var(--faint);flex:none}.exo span{flex:1;min-width:0;overflow-wrap:anywhere}.exo small{font-size:11px;color:var(--muted);flex:none}.exo.ok{border-color:#2e9e6a;background:color-mix(in srgb,#2e9e6a 16%,var(--card))}.exo.no{border-color:#d9534f;background:color-mix(in srgb,#d9534f 14%,var(--card))}.exo.used{opacity:.42}.exo .exu{border:1px solid var(--line);border-radius:6px;padding:0 4px}'
+'.exexp{text-align:left;border-radius:14px;padding:11px 12px;background:var(--sunk);margin-bottom:8px}.exexp>div:first-child,.exexp .exlks{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.exexp b{color:#2e9e6a}.exexp.bad b{color:#d9534f}.exexp i{font-style:normal;font-size:12px;border:1px solid var(--line);background:var(--card);border-radius:99px;padding:1px 8px}.exexp p{margin:8px 0 2px;font-size:15px;line-height:1.65}.exexp small{display:block;font-size:11.5px;color:var(--faint)}.exdf{font-size:12px;color:var(--muted)}.exdf.hard{color:#d9534f;font-weight:700}'
+'.exrv{border-top:1px solid var(--line);padding:10px 0}.exrv>small{color:var(--muted);font-size:12px}.exrv .expass{font-size:15px;margin-top:4px}.exrv .exa{font-size:14px;font-family:var(--f-en)}.exrv>p{font-size:14px;color:var(--muted);margin:4px 0 0}'
+'mark.exkey{background:color-mix(in srgb,#f5c518 34%,transparent);color:inherit;border:1.5px solid #e0a800;border-radius:9px;padding:0 3px;-webkit-box-decoration-break:clone;box-decoration-break:clone}'
+'.exexp p em{font-style:normal;font-size:11.5px;font-weight:700;border:1px solid var(--line);background:var(--card);border-radius:6px;padding:1px 6px;margin-right:6px}.exexp p.exkp{font-weight:700}.exexp p.exmore{border-top:1px dashed var(--line);padding-top:7px}'
+'.exqn{text-align:left;font-size:13px;font-weight:700;color:var(--muted);margin-top:14px}.exidk{display:block;width:100%;margin:0 0 10px;padding:9px;border:1px dashed var(--line);background:transparent;border-radius:12px;color:var(--muted);font:inherit;font-size:13.5px}.exidk.go{border-style:solid;background:var(--card);color:var(--pri);font-weight:700}'
+'.extags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.extags button{border:1px solid var(--line);background:var(--card);border-radius:99px;padding:6px 11px;font:inherit;font-size:13px;color:inherit}.extags button.on{background:var(--pri);border-color:var(--pri);color:#fff}'
+'.exrvw{cursor:default;text-align:left}.exrh{display:block;width:100%;text-align:left;border:0;background:none;padding:0;color:inherit;font:inherit}.exrvw .expass{font-size:15.5px;margin:4px 0}.exrvw .exa{font-size:14px}.exrvw .exexp{margin-top:8px}'
+'.exhow{text-align:left;font-size:14.5px;line-height:1.7}.exhow h4{margin:16px 0 6px}.extb{width:100%;border-collapse:collapse;font-size:13.5px}.extb th,.extb td{border-bottom:1px solid var(--line);padding:5px 3px;text-align:left}'
+'.exlk{border:1px solid var(--line);background:var(--card);border-radius:99px;padding:5px 11px;font:inherit;font-size:13px;color:var(--pri)}.exlk.main{display:block;margin:10px 0 6px;font-weight:700}.exlks{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.exnote{border:1px dashed var(--line);border-radius:10px;padding:7px 9px;margin-top:6px;background:var(--card)}.exnote>small{display:block;font-size:11.5px;color:var(--muted)}'
+'.exni{font-size:14px;line-height:1.55;padding:5px 0;border-bottom:1px solid var(--line);text-align:left}.exni b{font-family:var(--f-en);font-weight:600}.exni b.ln{color:var(--pri)}.exni span{display:block;font-size:12.5px;color:var(--muted)}.exnd{margin:6px 0}.exnd summary{padding:6px 0;font-weight:700;cursor:pointer}.exhow ul,.exhow ol{padding-left:20px;margin:4px 0}.exen p{font-family:var(--f-en);margin:4px 0}'
+'mark.exans{background:color-mix(in srgb,#2e9e6a 24%,transparent);color:inherit;border-radius:6px;padding:0 3px;font-weight:700}.exfill{color:#2e9e6a}.cg{color:#2e9e6a}.cr{color:#d9534f;font-weight:600}.cz{font-weight:800}'
+'.exqk,.exrows>div{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.exqk{margin:10px 0 6px;font-size:15px}.exqk em{font-style:normal}.exqk i,.exrows i{font-style:normal;color:var(--faint);flex:none}.qc{background:color-mix(in srgb,#f5c518 28%,transparent);border-radius:8px;padding:3px 8px;font-weight:600;line-height:1.45}.qa{background:color-mix(in srgb,#2e9e6a 20%,transparent);border-radius:8px;padding:3px 8px;font-weight:800;line-height:1.45}.qa small{display:inline;font-weight:500;margin-left:5px;font-size:12px;color:var(--muted)}'
+'.exar{color:var(--faint)}.exar .qa{color:var(--ink,CanvasText);display:inline-block}.exexp .qa small{display:inline;color:var(--muted)}.exexp .exnote{margin-top:6px}'
+'.exkp2{font-size:14.5px;line-height:1.65;margin:4px 0}.extrap{margin:8px 0;padding:7px 10px;border-left:4px solid #d9534f;border-radius:8px;background:color-mix(in srgb,#d9534f 9%,transparent);font-size:13.5px;line-height:1.55}.extrap span{display:block;margin-top:2px}.exexp .extrap b{color:#d9534f}'
+'.exexp .extrap b .cr,.exexp .exkp2 b.cg{color:#2e9e6a}.exexp .exkp2 b.cr,.exexp p b.cr,.exexp .extrap span b.cr{color:#d9534f}.exexp p b.cg,.exexp .extrap span b.cg{color:#2e9e6a}.exexp b.cz{color:inherit}.exmorebox{margin-top:8px;border-top:1px dashed var(--line);padding-top:6px}.exmorebox summary{cursor:pointer;font-size:13px;color:var(--muted);padding:3px 0}'
+'.exbig{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;border:0;border-radius:16px;padding:13px 14px;margin:8px 0;background:var(--pri);color:#fff;font:inherit;font-weight:800;text-align:left}.exbig small{font-weight:500;font-size:12px;opacity:.85}'
+'.exgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.exgrid button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;border:1px solid var(--line);border-top:4px solid var(--gc);background:var(--card);border-radius:14px;padding:10px;color:inherit;font:inherit}.exgrid b{font-size:14px;line-height:1.35}.exgrid small{font-size:11.5px;color:var(--muted)}'
+'.exbar{display:block;width:100%;height:5px;border-radius:9px;background:var(--sunk);overflow:hidden;margin-top:2px}.exbar i{display:block;height:100%;background:var(--pri);border-radius:9px}'
+'.exweak{display:flex;justify-content:space-between;width:100%;margin-bottom:6px;padding:10px 12px;border:1px solid #d9534f;border-radius:12px;background:color-mix(in srgb,#d9534f 8%,var(--card));color:inherit;font:inherit}.exweak span{color:#d9534f;font-weight:700}'
+'.exhd{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:12.5px;color:var(--muted)}.exhd b{background:var(--gc);color:#fff;border-radius:99px;padding:2px 10px}.exhd .exbar{width:70px}.exhd small{font-size:12px}.exhow .exask{margin:10px 0 0;font-size:13.5px;color:var(--muted)}'
+'.exrows{display:grid;gap:6px;font-size:14px}.exrows>div{padding:6px 0;border-bottom:1px solid var(--line)}.exrows>div:last-child{border-bottom:0}'
+'.exsheet{border:1px solid var(--line);border-left:5px solid var(--gc);background:var(--card);border-radius:14px;padding:8px 10px;margin-bottom:10px;text-align:left}.exsheet>button{border:0;background:none;padding:2px 0;font:inherit;font-weight:800;color:var(--gc)}.exsheet>button i{font-style:normal}'
+'.exhard{display:block;width:100%;text-align:left;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:9px 10px;margin-bottom:6px;color:inherit;font:inherit;font-size:13.5px}.exhard small{display:block;color:var(--muted);font-size:11.5px;margin-top:4px}'
+'@media (max-width:340px){.exgrid{grid-template-columns:1fr}}'
+'@media (max-width:340px){.exmenu{grid-template-columns:1fr 1fr}.exopts.four,.exopts.bank{grid-template-columns:1fr}}';
document.head.appendChild(st);
window.__wex={merge:merge,state:function(){ return S; },startMode:startMode,startGroup:startGroup};
if((location.hash||'')==='#exam') route(); else entry();
})();
