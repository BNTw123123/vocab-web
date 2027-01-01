/* ===== wup.js 12-23：升級字典頁（wv.js 的「升級字典 › 單字」）＋「我的常用」格子 =====
   字庫在 wupd.js（分類、搭配）與 wad.js；題目紀錄沿用 __wa。類名前綴 wup、屬性 data-wud。
   格子存在 vocab.upf.<帳號> = {字:[秒,1在／0拿掉,自己寫的升級,說明]}；同步規則在 wr.js RULE，併帳號在 wac.js。 */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
function lk(s){ try{ return linkText(String(s||'')); }catch(e){ return E(s); } }
function pid(){ try{ return String(currentProfile&&(currentProfile.id||currentProfile.name)||'x'); }catch(e){ return 'x'; } }
function pj(s){ try{ return JSON.parse(s||'null'); }catch(e){ return null; } }
function say(t){ try{ if(window.__say) __say.now(t); else speak(t); }catch(_){} }
function strip(a){ return String(a).replace(/^(an?|the) /,'').replace(/,$/,''); }
var MAX=12, CAT='say', Q='', PQ='';

/* ---------- 字庫：wudd 的常用字＋原本 wad 的基礎字 ---------- */
var ALL=null, BYB=null;
function lvOf(p){ var w=/\s/.test(p)?null:D.byL.get(p); return w&&typeof w.lv==='number'&&w.lv>0?w.lv:0; }
function all(){
  if(ALL) return ALL; var U=window.WUPD||{c:[],b:{},k:{}}; ALL=[]; BYB={};
  __wa.fams().forEach(function(f){ if(!f.it.length) return; var m=U.b[f.p], o={p:f.p,z:f.z,cat:m?m[0]:'base',it:f.it,lv:lvOf(f.p)}; ALL.push(o); BYB[f.p]=o; });
  /* 2–4 級排前面，1 級排後面 */
  ALL=ALL.map(function(o,i){ return [o,i]; }).sort(function(a,b){ return (a[0].lv===1?1:0)-(b[0].lv===1?1:0)||a[1]-b[1]; }).map(function(x){ return x[0]; });
  return ALL;
}
function cats(){ return ((window.WUPD||{}).c||[]).concat([['base','🧩','基礎字']]); }
function get(p){ all(); return BYB[p]||null; }

/* ---------- 我的常用 ---------- */
function key(){ return 'vocab.upf.'+pid(); }
function store(){ var o=pj(lsGet(key())); return o&&typeof o==='object'&&!Array.isArray(o)?o:{}; }
function put(p,on,up,note){ var s=store(), o=s[p]||[]; s[p]=[Math.floor(Date.now()/1000),on?1:0,String(up!=null?up:o[2]||'').slice(0,60),String(note!=null?note:o[3]||'').slice(0,80)]; if(on&&!(o[1])) s[p][4]=s[p][0]; else if(o[4]) s[p][4]=o[4]; lsSet(key(),JSON.stringify(s)); }
function pins(){ var s=store(); return Object.keys(s).filter(function(k){ return s[k]&&s[k][1]; }).sort(function(a,b){ return (s[a][4]||s[a][0])-(s[b][4]||s[b][0]); }).map(function(k){ return {p:k,up:s[k][2]||'',n:s[k][3]||'',b:get(k)}; }); }
function pinned(p){ var x=store()[p]; return !!(x&&x[1]); }
function toggle(p){ if(pinned(p)){ put(p,0); return true; } if(pins().length>=MAX){ toast('最多放 '+MAX+' 個，先拿掉一個'); return false; } put(p,1); return true; }

/* 從自己寫過的作文草稿、升級過的句子找出最常用的字 */
function mineWords(){
  var t=''; try{ var d=pj(lsGet('vocab.wvd'))||{}; Object.keys(d).forEach(function(k){ t+=' '+((d[k]&&d[k].t)||''); }); }catch(e){}
  try{ (pj(lsGet('vocab.wr.up'))||[]).forEach(function(m){ t+=' '+((m.L&&m.L[0]&&m.L[0][0])||''); }); }catch(e){}
  if(t.length<20) return []; var c={};
  (t.toLowerCase().match(/[a-z][a-z-]*/g)||[]).forEach(function(w){ var k=BYB[w]?w:null; if(!k){ try{ var l=lemmaOf(w); if(l&&BYB[l.l]) k=l.l; }catch(e){} } if(k) c[k]=(c[k]||0)+1; });
  return Object.keys(c).filter(function(k){ return !pinned(k); }).sort(function(a,b){ return c[b]-c[a]; }).slice(0,6).map(function(k){ return [k,c[k]]; });
}

/* ---------- 畫面 ---------- */
function ups(o,n){ var seen={}, r=[]; o.it.forEach(function(x){ var a=strip(x.a); if(!seen[a]){ seen[a]=1; r.push(a); } }); return n?r.slice(0,n):r; }
function lvTag(p){ var l=lvOf(p); return l?'<i class="wudlv">L'+l+'</i>':''; }
function slotsHTML(){
  var P=pins(), n=Math.min(MAX,Math.max(6,Math.ceil((P.length+1)/3)*3)), h='';
  for(var i=0;i<n;i++){ var x=P[i];
    h+=x?'<button class="wudsl" data-wud="'+(x.b?'open':'mine')+'" data-p="'+E(x.p)+'"><b>'+E(x.p)+'</b><span>'+E(x.up||(x.b?ups(x.b,1)[0]:'')||'—')+'</span></button>':'<button class="wudsl e" data-wud="add" aria-label="加一個常用字">＋</button>'; }
  var ids=[]; P.forEach(function(x){ if(x.b) x.b.it.forEach(function(it){ ids.push(it.id); }); });
  return '<div class="wvcard wudmy"><div class="wudh"><b>⭐ 我的常用</b>'+(ids.length?'<button data-wud="quizmy">🎮 考我</button>':'')+'</div><div class="wudg">'+h+'</div></div>';
}
function rowHTML(o){
  var on=pinned(o.p);
  return '<div class="wudrow" data-wud="open" data-p="'+E(o.p)+'" role="button" tabindex="0"><div class="wudl"><b>'+E(o.p)+'</b>'+lvTag(o.p)+'<small>'+E(o.z)+'</small></div><div class="wudr">'+ups(o).map(function(a){ return '<span>'+E(a)+'</span>'; }).join('')+'</div><button class="wudst'+(on?' on':'')+'" data-wud="pin" data-p="'+E(o.p)+'" aria-label="'+(on?'從常用拿掉':'放進常用')+'">'+(on?'★':'☆')+'</button></div>';
}
function match(o,q){ q=q.trim().toLowerCase(); if(!q) return false; if(o.p.toLowerCase().indexOf(q)>=0||o.z.indexOf(q)>=0) return true; if(ups(o).some(function(a){ return a.toLowerCase().indexOf(q)===0; })) return true; try{ var l=lemmaOf(q); return !!l&&l.l===o.p; }catch(e){ return false; } }
function find(q){ return all().filter(function(o){ return match(o,q); }).sort(function(a,b){ q=q.toLowerCase(); return (a.p.indexOf(q)===0?0:1)-(b.p.indexOf(q)===0?0:1); }); }
function listHTML(){
  if(Q.trim()){ var R=find(Q); return '<div class="wvcard wudls">'+(R.length?R.slice(0,30).map(rowHTML).join(''):'<div class="wudno">字典裡還沒有「'+E(Q)+'」<button data-wud="own" data-p="'+E(Q.trim())+'">＋ 自己寫一個</button></div>')+'</div>'; }
  var L=all().filter(function(o){ return o.cat===CAT; });
  return '<div class="wvcard wudls">'+L.map(rowHTML).join('')+'</div><button class="wvnext" data-wud="quizcat">🎮 考這一類</button>'
   +(CAT==='base'&&MORE.length?'<div class="wvcard wudls"><div class="wudsec" style="margin-top:10px">更有畫面的說法</div>'+MORE.map(function(u){ return '<div class="wudmr"><span>'+E(u.a)+'</span><b>'+lk(u.b)+'</b><small>'+E(u.z)+'</small></div>'; }).join('')+'</div>':'');
}
var MORE=[];
function html(more){
  all(); if(more) MORE=more;
  return slotsHTML()
   +'<div class="wudf"><input id="wudq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="找字：improve 或 改善" value="'+E(Q)+'"></div>'
   +'<div class="wudc" id="wudc"'+(Q?' hidden':'')+'>'+cats().map(function(c){ return '<button data-wud="cat" data-c="'+c[0]+'" class="'+(c[0]===CAT?'on':'')+'"><i>'+c[1]+'</i>'+E(c[2])+'</button>'; }).join('')+'</div>'
   +'<div id="wudlist">'+listHTML()+'</div>';
}
function redo(){ var y=window.scrollY; try{ __hub.repaint(); }catch(e){} window.scrollTo(0,y); }
function relist(){ var b=document.getElementById('wudlist'), c=document.getElementById('wudc'); if(b) b.innerHTML=listHTML(); if(c) c.hidden=!!Q.trim(); }

/* ---------- 小卡 ---------- */
function closeCard(){ var o=document.querySelector('.wash.wudsh'); if(o) o.remove(); }
function card(h){ closeCard(); var d=document.createElement('div'); d.className='wash wudsh'; d.innerHTML='<div class="washin"><button class="washx" data-wud="x" aria-label="關閉">✕</button>'+h+'</div>'; document.body.appendChild(d); d.addEventListener('click',function(e){ if(e.target===d) d.remove(); }); return d; }
function stat(id){ var r=__wa.state().i[id]; return r?'<em class="'+(r[3]?'y':'n')+'">'+(r[3]?'✔ 會了':'✘ 要再練')+'</em>':''; }
function openCard(p){
  var o=get(p); if(!o) return; var on=pinned(p), K=(window.WUPD||{}).k||{};
  card('<div class="wudt"><b>'+lk(o.p)+'</b>'+lvTag(o.p)+'<small>'+E(o.z)+'</small></div>'
   +'<button class="wudpin'+(on?' on':'')+'" data-wud="pin2" data-p="'+E(p)+'">'+(on?'★ 已放在我的常用':'☆ 放進我的常用')+'</button>'
   +o.it.map(function(x){ var a=strip(x.a), n=String(x.n).replace(x.a+'＝','').replace(a+'＝',''); return '<div class="wudu"><div class="wuda"><b>'+lk(a)+'</b>'+lvTag(a)+'<button class="wasay" data-wud="say" data-t="'+E(a)+'" aria-label="發音">🔊</button>'+stat(x.id)+'</div><div class="wudn">'+E(n)+'</div>'+(K[x.id]?'<div class="wudk">🧲 '+lk(K[x.id])+'</div>':'')+'<div class="wude"><div class="wasen">'+__wa.sent(x,'ok',true)+' <button class="wasay" data-wud="say" data-t="'+E(x.e)+'" aria-label="發音">🔊</button></div><small>'+E(x.z)+'</small></div></div>'; }).join('')
   +'<button class="wvnext" data-wud="quizb" data-p="'+E(p)+'">🎮 考我這'+(o.it.length>1?' '+o.it.length+' ':'')+'個</button>');
}
function pickHTML(){
  var q=PQ.trim(), h='';
  if(!q){ var M=mineWords(); if(M.length) h+='<div class="wudsec">你的作文常用</div><div class="wudch">'+M.map(function(m){ return '<button data-wud="put" data-p="'+E(m[0])+'">'+E(m[0])+' <i>×'+m[1]+'</i></button>'; }).join('')+'</div>';
    var C=['improve','increase','cause','provide','affect','useful','popular','serious','necessary','difficult','suddenly','advantage'].filter(function(p){ return get(p)&&!pinned(p)&&!M.some(function(m){ return m[0]===p; }); }); if(C.length) h+='<div class="wudsec">大家作文常寫</div><div class="wudch">'+C.map(function(p){ return '<button data-wud="put" data-p="'+E(p)+'">'+E(p)+'</button>'; }).join('')+'</div>'; return h; }
  var R=find(q).filter(function(o){ return !pinned(o.p); }).slice(0,12);
  if(R.length) h+='<div class="wudch">'+R.map(function(o){ return '<button data-wud="put" data-p="'+E(o.p)+'">'+E(o.p)+' <i>'+E(o.z)+'</i></button>'; }).join('')+'</div>';
  if(!get(q.toLowerCase())) h+='<button class="wudpin" data-wud="own" data-p="'+E(q)+'">✏️ 自己寫「'+E(q)+'」的升級</button>';
  return h;
}
function pickCard(){ if(pins().length>=MAX){ toast('最多放 '+MAX+' 個，先拿掉一個'); return; } PQ=''; var d=card('<div class="wudt"><b class="z">放一個常用字</b></div><div class="wudf"><input id="wudpq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="打你作文常寫的字"></div><div id="wudpl">'+pickHTML()+'</div>'); return d; }
function ownCard(p){
  p=String(p||'').trim().slice(0,30); var x=store()[p]||[], on=pinned(p);
  card('<div class="wudt"><b class="z">我自己的升級</b></div><label class="wudlb">平常寫<input id="wudo1" value="'+E(p)+'"'+(on?' readonly':'')+' autocapitalize="off" autocomplete="off" maxlength="30"></label><label class="wudlb">想換成<input id="wudo2" value="'+E(x[2]||'')+'" autocapitalize="off" autocomplete="off" maxlength="60" placeholder="例如 brilliant、of great help"></label><label class="wudlb">小提醒（可不填）<input id="wudo3" value="'+E(x[3]||'')+'" autocomplete="off" maxlength="80"></label>'
   +'<button class="wvnext" data-wud="ownsave">存起來</button>'+(on?'<button class="wudpin" data-wud="ownrm" data-p="'+E(p)+'">從我的常用拿掉</button>':''));
}
function onPage(){ return !!document.getElementById('wudlist'); }
function after(){ if(onPage()) redo(); }

/* ---------- 操作 ---------- */
function quizIds(ids){ ids=ids.slice(); for(var i=ids.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=ids[i]; ids[i]=ids[j]; ids[j]=t; } closeCard(); __wa.quiz('wa:my',ids.slice(0,10)); }
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-wud]'); if(!b) return; var a=b.dataset.wud, p=b.dataset.p;
  if(e.target.closest('[data-w],.wphbtn')) return;
  if(a==='x') closeCard();
  else if(a==='say') say(b.dataset.t);
  else if(a==='cat'){ CAT=b.dataset.c; [].forEach.call(document.querySelectorAll('#wudc button'),function(x){ x.classList.toggle('on',x===b); }); relist(); }
  else if(a==='open') openCard(p);
  else if(a==='mine') ownCard(p);
  else if(a==='add') pickCard();
  else if(a==='pin'){ if(toggle(p)) after(); }
  else if(a==='pin2'){ if(toggle(p)){ var on=pinned(p); b.classList.toggle('on',on); b.textContent=on?'★ 已放在我的常用':'☆ 放進我的常用'; after(); } }
  else if(a==='put'){ if(toggle(p)){ closeCard(); after(); } }
  else if(a==='own') ownCard(p);
  else if(a==='ownsave'){ var v=function(i){ return document.getElementById(i).value.trim(); }, w=v('wudo1'), u=v('wudo2'); if(!w||!u){ toast('兩格都要填'); return; } if(!pinned(w)&&pins().length>=MAX){ toast('最多放 '+MAX+' 個，先拿掉一個'); return; } put(w,1,u,v('wudo3')); closeCard(); Q=''; after(); }
  else if(a==='ownrm'){ put(p,0); closeCard(); after(); }
  else if(a==='quizb'){ var o=get(p); if(o) quizIds(o.it.map(function(x){ return x.id; })); }
  else if(a==='quizmy'){ var ids=[]; pins().forEach(function(x){ if(x.b) x.b.it.forEach(function(it){ ids.push(it.id); }); }); quizIds(ids); }
  else if(a==='quizcat'){ var L=[]; all().forEach(function(x){ if(x.cat===CAT) x.it.forEach(function(it){ L.push(it.id); }); }); quizIds(L); }
});
document.addEventListener('input',function(e){ var t=e.target; if(t.id==='wudq'){ Q=t.value; relist(); } else if(t.id==='wudpq'){ PQ=t.value; var b=document.getElementById('wudpl'); if(b) b.innerHTML=pickHTML(); } });
document.addEventListener('keydown',function(e){ if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('wudrow')) openCard(e.target.dataset.p); });

/* 同一個字以後改的為準 */
function merge(a,b){ var o={}; [a,b].forEach(function(m){ if(!m||typeof m!=='object'||Array.isArray(m)) return; Object.keys(m).forEach(function(k){ if(k==='__proto__'||!Array.isArray(m[k])) return; if(!o[k]||(m[k][0]||0)>(o[k][0]||0)) o[k]=m[k]; }); }); return o; }
window.__wup={html:html,open:openCard,merge:merge,pins:pins,reset:function(){ Q=''; },n:function(){ return all().length; }};

var st=document.createElement('style'); st.textContent=`
.wudh{display:flex;align-items:center;justify-content:space-between;margin:0 0 8px;min-height:30px}.wudh b{font-size:15px}.wudh button{border:0;background:var(--pri-soft);color:var(--pri);border-radius:99px;padding:6px 12px;font-size:13px;font-weight:700}
.wudg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.wudsl{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;min-height:54px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:0}
.wudsl b,.wudsl span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wudsl b{font-size:14px}.wudsl span{font-size:12px;color:var(--pri);font-weight:600}
.wudsl.e{border-style:dashed;background:transparent;color:var(--faint);font-size:20px}
.wudf input{width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:11px 14px;font-size:16px;margin:0 0 10px;-webkit-appearance:none;appearance:none}
.wudc{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:0 0 10px}.wudc[hidden]{display:none}
.wudc button{border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:12px;padding:6px 0;font-size:12px;font-weight:700;white-space:nowrap}.wudc i{display:block;font-style:normal;font-size:18px;line-height:1.3}.wudc button.on{background:var(--pri-soft);border-color:var(--pri);color:var(--pri)}
.wudls{padding:2px 14px}
.wudrow{display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line);cursor:pointer}.wudrow:last-child{border-bottom:0}
.wudl{flex:0 0 37%;min-width:0;line-height:1.35}.wudl b{font-size:16px;overflow-wrap:anywhere}.wudl small{display:block;font-size:12px;color:var(--muted)}
.wudlv{font-style:normal;font-size:10.5px;font-weight:700;color:var(--muted);background:var(--sunk);border-radius:5px;padding:1px 4px;margin-left:5px;vertical-align:2px}
.wudr{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:3px 5px}.wudr span{font-size:13.5px;font-weight:700;color:var(--pri);background:var(--pri-soft);border-radius:8px;padding:3px 8px}
.wudmr{display:grid;grid-template-columns:37% 1fr;gap:0 8px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}.wudmr:last-child{border-bottom:0}.wudmr b{color:var(--pri)}.wudmr small{grid-column:2;color:var(--muted);font-size:12px}
.wudst{flex:none;border:0;background:transparent;font-size:21px;line-height:1;color:var(--faint);width:36px;height:40px;margin-right:-8px}.wudst.on{color:#e0a100}
.wudno{padding:16px 0;text-align:center;color:var(--muted);font-size:14px}.wudno button{display:block;margin:10px auto 0;border:0;background:var(--pri-soft);color:var(--pri);border-radius:99px;padding:8px 16px;font-weight:700}
.wudt{padding-right:40px;margin-bottom:10px}.wudt b{font-family:var(--f-en,var(--f-body));font-size:24px}.wudt b.z{font-size:18px}.wudt small{margin-left:8px;color:var(--muted);font-size:14px}
.wudpin{width:100%;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;padding:10px;font-size:14px;font-weight:700;margin:0 0 6px}.wudpin.on{border-color:#e0a100;color:#b98500}
.wudu{border-top:1px solid var(--line);padding:12px 0}.wuda{display:flex;align-items:center;gap:4px;flex-wrap:wrap}.wuda b{font-size:19px;color:var(--pri)}.wuda em{margin-left:auto;font-style:normal;font-size:12px;font-weight:700}.wuda em.y{color:#0f9d58}.wuda em.n{color:#d9534f}
.wudn{font-size:14px;margin:2px 0}.wudk{font-size:13.5px;color:var(--muted)}.wude{background:var(--bg);border-radius:12px;padding:8px 12px;margin-top:6px}.wude .wasen{font-size:15.5px;line-height:1.6}.wude small{color:var(--muted);font-size:13px}
.wudsec{font-size:13px;font-weight:700;color:var(--muted);margin:6px 0}.wudch{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.wudch button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:8px 14px;font-size:14.5px;font-weight:700}.wudch i{font-style:normal;font-weight:500;font-size:12px;color:var(--muted)}
.wudlb{display:block;font-size:13px;color:var(--muted);margin-bottom:10px}.wudlb input{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;padding:11px 12px;font-size:16px}
.wudsh .washin{min-height:44vh}
`; document.head.appendChild(st);
}catch(e){ console.error('wup',e); }
})();
