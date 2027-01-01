/* ===== wyq.js（12-22）：對戰的題型（出題、檢查、畫面、作答、揭曉；規則和連線仍在 wy.js；類名前綴 wq9）=====
   一題＝[主角, 選項, 題型, 其他]。題型 0–3 是原本的英中／中英／拼字／中打（wy.js 畫）。
   4 作文：[題目id,'2031',4]                 5 考題填空：[字,[4 個字形],5,[句號,起,迄,考卷]]
   6 連連看：[字,[4 個字],6,'2031'（右欄順序）]  7 快速判斷：[字,[顯示誰的意思],7]    8 排句子：[字,'30214',8,句號]
   選錯可以再試的題型（6、8）：每錯一次 +2 秒，錯 3 次算答錯。 */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
function W(l){ return D.byL.get(l); }
function g(w){ try{ return (w&&window.__qz&&__qz.opt(w))||''; }catch(e){ return ''; } }
/* 連連看用的短解釋：去掉詞性，最多兩個意思 */
function gs(w){ var p=g(w).replace(/^[a-z./]+\s*/i,'').split(/[、，]/), o=p[0]||g(w); if(p[1]&&(o+p[1]).length<9) o+='、'+p[1]; return o; }
function shuf(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), x=a[i]; a[i]=a[j]; a[j]=x; } return a; }
function one(a){ return a[Math.floor(Math.random()*a.length)]; }
var QT={cloze:['📝','考題填空','真的考過的句子'],match:['🔗','連連看','四組配對'],judge:['⚡','快速判斷','意思對不對'],order:['🧱','排句子','把句子排好'],fun:['🎮','花式混合','三種輪流'],
  phr:['💬','片語混合','三種輪流'],phz:['🔤','看片語','選中文'],phe:['🀄','看中文','選片語'],php:['✏️','填一個字','介系詞等'],wr:['✍️','作文綜合','五種輪流'],up:['⬆️','字升級','換掉平凡字'],wf:['🔁','詞性','選對字形'],pt:['🧩','句型','句子怎麼接'],lk:['➰','承轉詞','前後怎麼連'],cl:['🧲','搭配詞','字配字'],all:['🌈','大亂鬥','全部題型']};
var GROUP=[['all','🌈','大亂鬥',['all']],['w','📖','單字',['mix','e2c','c2e','spell','e2ct']],['p','💬','片語',['phr','phz','phe','php']],['f','🎮','花式',['fun','cloze','match','judge']],['c','✍️','作文',['wr','up','wf','pt','lk','cl']]];
var WK=['up','wf','pt','lk','cl'], F={cloze:5,match:6,judge:7,order:8,phz:9,phe:10,php:11};
/* 大亂鬥：每 9 題一輪，同一種不連續出現 */
function plan(qt,n){
  var bag=qt==='all'?[0,5,7,4,6,1,4,5,2,9,11]:qt==='phr'?[9,10,11]:qt==='fun'?[5,6,7]:qt==='mix'?null:null, out=[];
  if(F[qt]) bag=[F[qt]]; if(qt==='wr'||WK.indexOf(qt)>=0) bag=[4]; if(!bag) return null;
  while(out.length<n){ var b=shuf(bag); if(out.length&&b.length>1&&b[0]===out[out.length-1]) b.push(b.shift()); out=out.concat(b); }
  return out.slice(0,n);
}
var TM={4:20000,5:18000,6:22000,7:7000,8:28000,9:12000,10:12000,11:12000}, FA={4:4000,5:4000,6:6000,7:2500,8:7000,9:3000,10:3000,11:3000}, RV={4:4600,5:3800,6:2800,7:2600,8:3400,9:2800,10:2800,11:3000};

/* ---------- 出題 ---------- */
function clean(t){ return String(t||'').replace(/[⟦⟧]/g,''); }
function chunks(sid){ var t=clean(D.sents[sid]).trim(), tk=t.split(/\s+/), n=tk.length; if(n<6||n>11||t.length>62) return null; var k=n<=7?4:5, out=[], i=0; for(var j=0;j<k;j++){ var s=Math.round((n-i)/(k-j)); out.push(tk.slice(i,i+s).join(' ')); i+=s; } var seen={}; return out.every(function(c){ var x=c.toLowerCase(); if(seen[x]) return false; return (seen[x]=1); })?out:null; }
function cxs(w){ try{ return __qz.examCx(w); }catch(e){ return []; } }
function gen(d,w,all,wid){
  if(d===4) return wid?[wid,shuf([0,1,2,3]).join(''),4,window.__wa?__wa.vi(wid):0]:null;
  if(d===5){ var o=__qz.clozeOf(w,all,null); if(!o) return null; var n=clean(D.sents[o.cx[0]]).length; return n>=30&&n<=160?[w.l,o.opts,5,[o.cx[0],o.cx[1],o.cx[2],o.cx[3]|0]]:null; }
  var ds=function(n){ var o=[], s={}; s[gs(w)]=1; __qz.dist(w,all,n+4).forEach(function(x){ var q=gs(x); if(o.length<n&&q&&!s[q]&&x.l!==w.l){ s[q]=1; o.push(x.l); } }); return o; };
  if(d===6){ var m=ds(3); if(m.length<3) return null; var ls=shuf([w.l].concat(m)), p; do{ p=shuf([0,1,2,3]).join(''); }while(p==='0123'); return [w.l,ls,6,p]; }
  if(d===7){ if(Math.random()<.5) return [w.l,[w.l],7]; var j=ds(1); return j.length?[w.l,[j[0]],7]:null; }
  if(d===8){ var L=shuf(cxs(w).filter(function(x){ return !!chunks(x[0]); })); if(!L.length) return null; var ch=chunks(L[0][0]), q, k=0; do{ q=shuf(ch.map(function(_,i){ return i; })).join(''); }while(k++<20&&/01|12|23|34/.test(q)); return [w.l,q,8,L[0][0]]; }
  return null;
}
function perm(s,n){ s=String(s); return s.length===n&&s.split('').sort().join('')==='01234567'.slice(0,n); }
/* 收到別人傳來的題目：每一欄都檢查，不合格回 null */
function check(q){
  var a=String(q[0]), d=q[2]|0, x=q[3];
  if(d>8) return window.__phb?__phb.check(q):null;
  if(d===4) return window.__wa&&__wa.has(a)&&perm(q[1],4)?[a,String(q[1]),4,Math.max(0,Math.min(2,x|0))]:null;
  if(!D.byL.has(a)) return null;
  if(d===5){ if(!Array.isArray(q[1])||!Array.isArray(x)) return null; var o=q[1].slice(0,4).map(String), s=x[0]|0, t=D.sents[s]; if(o.length!==4||!o.every(function(y){ return /^[A-Za-z-]{1,24}$/.test(y); })||!t) return null; var y=[s,x[1]|0,x[2]|0,x[3]|0]; if(y[1]<0||y[2]<=y[1]||y[2]>t.length||o.indexOf(clean(t.slice(y[1],y[2])))<0) return null; return [a,o,5,y]; }
  if(d===6){ if(!Array.isArray(q[1])) return null; var m=q[1].slice(0,4).map(String); return m.length===4&&m.indexOf(a)>=0&&m.every(function(l){ return D.byL.has(l); })&&perm(x,4)?[a,m,6,String(x)]:null; }
  if(d===7){ var z=Array.isArray(q[1])?String(q[1][0]):''; return D.byL.has(z)?[a,[z],7]:null; }
  if(d===8){ var c=chunks(x|0); return c&&perm(q[1],c.length)?[a,String(q[1]),8,x|0]:null; }
  return null;
}
/* 正解在第幾格（0–3；沒有選項的題型 -1） */
function ci(it){ var d=it[2]; if(d>8) return __phb.ci(it); return d<2?it[1].indexOf(it[0]):d===4?it[1].indexOf('0'):d===5?it[1].indexOf(form(it)):d===7?(it[1][0]===it[0]?0:1):-1; }
function form(it){ return clean(D.sents[it[3][0]].slice(it[3][1],it[3][2])); }
function nopt(it){ return it[2]>8?4:it[2]===7?2:it[2]<2||it[2]===4||it[2]===5?4:0; }

/* ---------- 畫面 ---------- */
var ST={k:'',done:{},miss:{},n:0,cur:null,built:[],fin:0};
function st(key){ if(ST.k!==key) ST={k:key,done:{},miss:{},n:0,cur:null,built:[],fin:0}; return ST; }
function head(ic,t,r){ return '<div class="wq9h"><span>'+ic+' '+t+'</span>'+(r?'<em>'+r+'</em>':'')+'</div>'; }
function pips(n){ return '<b class="wq9p">'+[0,1,2].map(function(i){ return i<n?'✘':'♥'; }).join('')+'</b>'; }
function opts(a){ return '<div class="wyopts wq9o" id="wyopts">'+a.map(function(t,k){ return '<button data-wyo="'+k+'"><span>'+E(t)+'</span></button>'; }).join('')+'</div>'; }
/* o={lv,key,rv(揭曉),ok} */
function body(it,o){
  var d=it[2], w=W(it[0]), s=st(o.key), fill=o.rv?'ok':'';
  if(d>8) return __phb.body(it,o.rv);
  if(d===4){ var b=__wa.ver(it[0],it[3]); if(!b) return '';
    return '<div class="wq9 k4 '+b.k+'">'+'<div class="wq9h">'+__wa.tag(b.k)+'</div><div class="wq9s">'+__wa.sent(b,fill)+'</div><div class="wq9n">'+(o.rv?'<b class="wq9z">'+E(b.z)+'</b>💡 '+E(b.n):'')+'</div></div>'+opts(it[1].split('').map(function(k){ return b.o[+k]; })); }
  if(d===5){ var t=D.sents[it[3][0]], ex=D.exams[it[3][3]], M=window.__maskAns||function(x){ return x; };
    return '<div class="wq9 k5">'+head('📝','考題填空',ex?E(ex.label):'')+'<div class="wq9s">'+E(clean(M(t.slice(0,it[3][1]),w)))+(o.rv?'<b class="wafil">'+E(form(it))+'</b>':'<i class="wabl"></i>')+E(clean(M(t.slice(it[3][2]),w)))+'</div><div class="wq9n">'+(o.rv?'💡 '+E(w.w)+'　'+E(g(w)):'')+'</div></div>'+opts(it[1]); }
  if(d===6){ var full=o.rv, no={}; Object.keys(s.done).forEach(function(l,i){ no[l]=i+1; }); if(full) it[1].forEach(function(l){ if(!no[l]) no[l]=Object.keys(no).length+1; });
    var cell=function(l,side){ return '<button data-wq9="'+side+'" data-l="'+E(l)+'" class="'+(no[l]?'c'+no[l]:'')+(s.cur&&s.cur[0]===side&&s.cur[1]===l?' cur':'')+(s.bad&&s.bad[side]===l?' bad':'')+(full&&s.miss[l]?' ms':'')+'"'+(no[l]?' disabled':'')+'><span>'+E(side==='L'?W(l).w:gs(W(l)))+'</span></button>'; };
    return '<div class="wq9 k6">'+head('🔗','連連看',pips(s.n))+'<div class="wq9m"><div>'+it[1].map(function(l){ return cell(l,'L'); }).join('')+'</div><div>'+it[3].split('').map(function(k){ return cell(it[1][+k],'R'); }).join('')+'</div></div></div>'; }
  if(d===7){ var v=W(it[1][0]), tr=it[1][0]===it[0];
    return '<div class="wq9 k7">'+head('⚡','這個意思對嗎？')+'<div class="wq9j"><b>'+E(w.w)+'</b><i>＝</i><span class="'+(o.rv&&!tr?'x':'')+'">'+E(window.__maskAns?__maskAns(gs(v),[w,v]):gs(v))+'</span></div><div class="wq9n c">'+(o.rv?(tr?'✔ 沒錯':'正解：<b>'+E(g(w))+'</b>　（'+E(gs(v))+'＝'+E(v.w)+'）'):'')+'</div></div><div class="wyopts wq9yn" id="wyopts"><button data-wyo="0" class="y"><span>○</span></button><button data-wyo="1" class="n"><span>✕</span></button></div>'; }
  if(d===8){ var c=chunks(it[3]), fin=o.rv, built=fin?c.map(function(_,i){ return i; }):s.built;
    return '<div class="wq9 k8">'+head('🧱','排句子',pips(s.n))+'<div class="wq9n">'+(fin?'':E(w.w)+'　'+E(gs(w)))+'</div><div class="wq9b'+(fin?' fin':'')+'">'+c.map(function(x,i){ return i<built.length?'<span>'+E(c[built[i]])+'</span>':'<i class="'+(i===built.length?'nx':'')+'"></i>'; }).join('')+'</div></div><div class="wq9c">'+(fin?'<div class="wq9w"><b>'+E(w.w)+'</b><small>'+E(g(w))+'</small></div>':it[1].split('').map(function(k){ k=+k; var u=built.indexOf(k)>=0; return '<button data-wq9="C" data-l="'+k+'" class="'+(u?'used':'')+(s.bad===k?' bad':'')+'"'+(u||fin?' disabled':'')+'>'+E(c[k])+'</button>'; }).join(''))+'</div>'; }
  return '';
}
/* 連連看、排句子的點擊；回傳 {re:要重畫, res:答完了的結果} */
function tap(b,it,key,t0,lim){
  var s=st(key), l=b.dataset.l, side=b.dataset.wq9, now=Date.now(); if(s.fin) return {};
  var miss=function(){ s.n++; if(s.n>=3){ s.fin=1; return {re:1,bad:1,res:{ok:false,pick:-1,txt:'錯 3 次'}}; } return {re:1,bad:1}; };
  var win=function(){ s.fin=1; return {re:1,res:{ok:true,pick:-1,txt:s.n?'錯 '+s.n+' 次':'全對',ms:Math.min(lim,now-t0+s.n*2000)}}; };
  s.bad=null;
  if(it[2]===6){ if(!s.cur||s.cur[0]===side){ s.cur=[side,l]; return {re:1,say:side==='L'?l:null}; }
    var L=side==='L'?l:s.cur[1], R=side==='R'?l:s.cur[1]; s.cur=null;
    if(L===R){ s.done[L]=1; return Object.keys(s.done).length===4?win():{re:1,good:1}; } s.miss[L]=1; s.bad={L:L,R:R}; return miss(); }
  var c=chunks(it[3]), k=+l; if(k===s.built.length){ s.built.push(k); return s.built.length===c.length?win():{re:1,good:1}; } s.bad=k; return miss();
}
/* 熟悉度要記哪些字：[[字,對不對]]；選到的「猜對」不算會（快速判斷） */
function words(it,ok,key){ var d=it[2]; if(d>8) return __phb.words(it,ok); if(d===6){ var s=st(key), o=[]; it[1].forEach(function(l){ if(s.miss[l]) o.push([l,false]); else if(s.done[l]) o.push([l,true]); }); return o; } if(d===4) return []; if(d===7&&ok) return [[it[0],true,'soft']]; return [[it[0],ok]]; }
function missed(it,ok,key){ if(it[2]!==6) return null; var s=st(key); return it[1].filter(function(l){ return s.miss[l]||(!ok&&!s.done[l]); }); }
function label(it,pick,txt){ var d=it[2]; if(d>8) return __phb.label(it,pick); if(d===4){ var b=__wa.get(it[0]); return pick<0||!b?'沒作答':b.o[+it[1][pick]]; } if(d===5) return pick<0?'沒作答':it[1][pick]; if(d===7) return pick<0?'沒作答':(pick?'✕':'○'); return txt||'沒作答'; }
var IC={4:'✍️',5:'📝',6:'🔗',7:'⚡',8:'🧱',9:'💬',10:'💬',11:'💬'};
/* 回顧列的左半邊 */
function rowName(x){ var d=x[1]|0, b;
  if(d>8) return window.__phb?__phb.rowName(x):null;
  if(d===4){ b=window.__wa&&__wa.get(x[0]); return b?'<button class="wyrvw" data-wa="sheet" data-id="'+E(x[0])+'" data-my="'+E(x[2]?'':x[3]||'')+'"><b>'+E(b.a)+'</b><small>'+E(b.k==='up'?'← '+b.p:b.z.slice(0,16)+(b.z.length>16?'…':''))+'</small></button>':'<span class="wyrvw">—</span>'; }
  if(d===6&&Array.isArray(x[6])) return '<span class="wyrvw wq9ws">'+x[6].map(function(l){ var w=W(l); return w?'<button data-w="'+E(l)+'" class="'+((x[5]||[]).indexOf(l)>=0?'no':'')+'">'+E(w.w)+'</button>':''; }).join('')+'</span>';
  return null; }
window.__wyq={QT:QT,GROUP:GROUP,plan:plan,WK:WK,TM:TM,FA:FA,RV:RV,gen:gen,check:check,ci:ci,nopt:nopt,body:body,tap:tap,words:words,missed:missed,label:label,rowName:rowName,IC:IC,
  groupOf:function(q){ for(var i=0;i<GROUP.length;i++) if(GROUP[i][3].indexOf(q)>=0) return GROUP[i]; return GROUP[1]; },
  sayOf:function(it){ var d=it[2]; return d>8?it[0]:d===4?__wa.ver(it[0],it[3]).e:d===5||d===8?clean(D.sents[d===5?it[3][0]:it[3]]):it[0]; }};

var c=document.createElement('style'); c.id='wq9css'; c.textContent=`
.wq9{display:flex;flex-direction:column;gap:7px}
.wq9h{display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:800;color:var(--muted);min-height:24px}.wq9h em{font-style:normal;font-size:12px;font-weight:700;background:var(--sunk);border-radius:8px;padding:2px 9px}.wq9p{letter-spacing:3px;font-size:13px;color:#e0566f}
.wq9s{font-family:var(--f-en);font-size:18px;line-height:1.5;font-weight:600;color:var(--ink);min-height:54px}
.wq9n{font-size:13.5px;line-height:1.45;color:var(--muted);min-height:39px}.wq9n.c{text-align:center;min-height:39px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap}.wq9n b{color:#0a8a55}
.wq9z{display:block;color:var(--ink);font-weight:700;margin-bottom:2px}
.k4{border-left:4px solid #7c5cc4;padding-left:11px}.k4.wf{border-color:#0f8a80}.k4.pt{border-color:#3569c9}.k4.lk{border-color:#b86a00}.k4.cl{border-color:#c2417c}
.k5 .wq9s{border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:17px;background:linear-gradient(var(--card),var(--card)) padding-box}.k5 .wq9n{min-height:20px}
.wyopts.wq9o button{font-family:var(--f-en);min-height:50px;padding:6px 8px;line-height:1.25}
.wq9m{display:grid;grid-template-columns:1fr 1fr;gap:16px}.wq9m>div{display:flex;flex-direction:column;gap:8px;min-width:0}
.wq9m button,.wq9c button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:13px;font:inherit;font-weight:700}
.wq9m button{height:50px;padding:2px 8px;font-size:16px;line-height:1.2;overflow:hidden}.wq9m>div:first-child button{font-family:var(--f-en);border-right-width:6px}.wq9m>div:last-child button{border-left-width:6px;font-size:15px}
.wq9m .cur{border-color:var(--pri);background:var(--pri-soft)}.wq9 .bad,.wq9c .bad{border-color:#ef4444!important;animation:wyshk .3s}
.wq9m .c1{border-color:#3b82f6}.wq9m .c2{border-color:#f59e0b}.wq9m .c3{border-color:#a855f7}.wq9m .c4{border-color:#10b981}.wq9m .c1,.wq9m .c2,.wq9m .c3,.wq9m .c4{background:var(--sunk);opacity:1}.wq9m .ms span{text-decoration:underline wavy #ef4444 1.5px;text-underline-offset:4px}
.wq9j{display:flex;flex-direction:column;align-items:center;gap:0;padding:6px 0 2px;text-align:center}.wq9j b{font-family:var(--f-en);font-size:34px;font-weight:900;word-break:break-word;line-height:1.2}.wq9j i{font-style:normal;color:var(--faint);font-size:18px;line-height:1.2}.wq9j span{font-size:25px;font-weight:800}.wq9j .x{text-decoration:line-through;color:var(--faint)}
.wyopts.wq9yn{gap:14px}.wyopts.wq9yn button{min-height:82px;border-radius:22px;font-size:40px;font-weight:900;line-height:1}.wq9yn .y{color:#10a36c}.wq9yn .n{color:#e5484d}
.wq9b{display:flex;flex-wrap:wrap;gap:5px;min-height:80px;box-sizing:border-box;align-content:flex-start;border-radius:13px;background:var(--sunk);padding:8px}.wq9b span{font-family:var(--f-en);font-size:15.5px;font-weight:700;background:var(--card);border-radius:9px;padding:0 9px;height:29px;line-height:29px;box-shadow:0 1px 0 var(--line)}.wq9b i{width:44px;height:29px;border:2px dashed var(--line);border-radius:9px;box-sizing:border-box}.wq9b .nx{border-color:var(--pri)}.wq9b.fin{box-shadow:inset 0 0 0 2px #10b981}
.k8 .wq9n{min-height:20px;font-weight:700}
.wq9c{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:124px;align-content:flex-start}.wq9c button{font-family:var(--f-en);font-size:15.5px;padding:8px 10px;box-shadow:0 3px 0 var(--line)}.wq9w{align-self:center;text-align:center;margin:auto}.wq9w b{display:block;font-family:var(--f-en);font-size:22px;color:var(--ink)}.wq9w small{font-size:14px;color:var(--muted)}.wq9c .used{visibility:hidden}
.wq9ws{gap:5px!important}.wq9ws button{border:0;background:var(--sunk);border-radius:8px;font:inherit;font-weight:700;font-size:13.5px;padding:2px 7px;color:var(--ink)}.wq9ws .no{color:#dc2626}
.wq9seg{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;background:var(--sunk);border-radius:14px;padding:4px}.wq9seg button{border:0;background:none;border-radius:11px;padding:7px 2px;font:inherit;font-size:12.5px;font-weight:700;color:var(--muted);white-space:nowrap;min-width:0}.wq9seg button{display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1.25}.wq9seg i{font-style:normal;font-size:17px}
.wq9seg .on{background:var(--card);color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.14)}
.wychips.wq9wrap{flex-wrap:wrap;overflow:visible}
@media (max-height:700px){.wq9s{font-size:16.5px;min-height:49px}.k5 .wq9s{padding:7px 10px;font-size:16px}.wq9m button{height:44px}.wyopts.wq9yn button{min-height:66px}.wyopts.wq9o button{min-height:44px;font-size:15px}.wq9c{min-height:120px}}
`; document.head.appendChild(c);
}catch(e){ console.error('wyq',e); }
})();
