/* ===== wrv.js（12-31）：回顧前幾天 =====
   範圍內看過或答過的字，分成：急需複習／想比較久／還沒考過關／只看過／記得不錯。
   日期來源：答題紀錄 __al、看過清單 vocab.hist、紀錄的最後看過日；作答秒數只有這支手機的 __ans。類名／屬性前綴 wrv。 */
(function(){
'use strict';
if(window.__wrv) return;
var DAYS=+(function(){ try{ return localStorage.getItem('vocabuse.wrv.days'); }catch(e){ return 0; } })()||3, OPEN=null, ov=null, CUR=[];
var SLOW=7000;
function E(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function pid(){ try{ return currentProfile&&(currentProfile.id||currentProfile.name)||'x'; }catch(e){ return 'x'; } }
function mean(w){ var z=w.zh&&w.zh[0]; return z?(z[1]||[]).slice(0,2).join('、'):(w.m||''); }
function collect(days){
  var t=today(), from=days?t-days+1:0, m={};
  var off=new Date().getTimezoneOffset()*60000, day=function(ms){ return Math.floor((ms-off)/864e5); };
  function get(l){ if(!D.byL.has(l)) return null; return m[l]||(m[l]={l:l,last:0,ok:0,no:0,rt:[]}); }
  function see(l,d){ if(d<from||d>t) return null; var x=get(l); if(x&&d>x.last) x.last=d; return x; }
  try{ (window.__al?__al():[]).forEach(function(a){ var x=see(a[1],day(a[0]*1000)); if(!x) return; if(a[2]===0||a[2]==='u') x.no++; else x.ok++; }); }catch(e){}
  try{ JSON.parse(lsGet('vocab.hist.'+pid())||'[]').forEach(function(h){ var v=+h[1]; see(h[0], v>1e11?day(v):v>1e9?day(v*1000):v); }); }catch(e){}
  Object.keys(Store.rec).forEach(function(l){ var r=Store.rec[l]; if(r&&(r[1]>0)&&r[7]) see(l,r[7]); });
  try{ (window.__ans?__ans.all():[]).forEach(function(e){ var x=m[e.w]; if(x&&e.c!=='battle'&&day(e.t)>=from&&e.rt>0&&e.rt<120000) x.rt.push(e.rt); }); }catch(e){}
  var g={hot:[],slow:[],prove:[],seen:[],good:[]};
  Object.keys(m).forEach(function(l){
    var x=m[l], r=Store.rec[l]||[], k=__mastery.tier(l), rt=x.rt.slice().sort(function(a,b){ return a-b; });
    x.med=rt.length?rt[Math.floor(rt.length/2)]:0; x.k=k;
    x.score=(k==='weak'?6:0)+x.no*2+Math.min(4,(r[3]|0))+(r[4]&&r[4]<t?1:0);
    var good=k==='known'||k==='solid';
    if(k==='weak'||(x.no>0&&!good)||((r[3]|0)>=3&&!good)) g.hot.push(x);
    else if(x.med>=SLOW) g.slow.push(x);
    else if(k==='claim'||k==='learn') g.prove.push(x);
    else if(k==='new') g.seen.push(x);
    else g.good.push(x);
  });
  g.hot.sort(function(a,b){ return b.score-a.score||b.last-a.last; });
  g.slow.sort(function(a,b){ return b.med-a.med; });
  g.prove.forEach(function(x){ x.step=window.__drill&&__drill.steps?__drill.steps(x.l):9; });
  g.prove.sort(function(a,b){ return a.step-b.step||b.last-a.last; });
  ['seen','good'].forEach(function(k){ g[k].sort(function(a,b){ return b.last-a.last; }); });
  return g;
}
var GR=[['hot','🚨','急需複習','答錯過、還沒補回來'],['slow','🐢','想比較久','作答超過 7 秒（這支手機的紀錄）'],['prove','🌱','還沒考過關','學習中、待驗證，快升級的排前面'],['seen','👀','只看過','還沒考過'],['good','✅','記得不錯','熟悉、穩固']];
function ago(d){ var n=today()-d; return n<=0?'今天':n===1?'昨天':n+' 天前'; }
function body(){
  var g=collect(DAYS), total=0; GR.forEach(function(x){ total+=g[x[0]].length; }); CUR=g;
  if(!OPEN){ OPEN={}; var f=GR.filter(function(x){ return g[x[0]].length; })[0]; if(f) OPEN[f[0]]=1; }
  return '<div class="wrv-top"><button class="wrv-x" data-wrv="close">‹ 回複習</button><b>📅 回顧前幾天</b></div>'
   +'<div class="wrv-chips">'+[[1,'今天'],[3,'3 天'],[7,'7 天'],[14,'14 天'],[30,'30 天'],[0,'全部']].map(function(c){ return '<button data-wrv="d" data-v="'+c[0]+'"'+(c[0]===DAYS?' class="on"':'')+'>'+c[1]+'</button>'; }).join('')+'</div>'
   +'<div class="wrv-sum">'+(total?'共 '+total+' 個字':'這段時間沒有紀錄，換長一點的範圍')+'</div>'
   +GR.map(function(x){ var a=g[x[0]]; if(!a.length) return ''; var op=OPEN[x[0]], lim=op===2?a.length:30;
     return '<div class="wrv-g wrv-'+x[0]+'"><button class="wrv-h" data-wrv="o" data-v="'+x[0]+'"><span>'+x[1]+'</span><div><b>'+x[2]+' '+a.length+'</b><small>'+x[3]+'</small></div><i>'+(op?'▾':'▸')+'</i></button>'
      +(op?'<div class="wrv-act"><button data-wrv="prac" data-v="'+x[0]+'">練這些</button><button data-wrv="test" data-v="'+x[0]+'">考這些</button></div>'
        +a.slice(0,lim).map(function(y){ var w=D.byL.get(y.l); return '<button class="wrv-r" data-wrv="w" data-v="'+E(y.l)+'"><b>'+E(w.w)+'</b><span>'+E(mean(w))+'</span><small>'+ago(y.last)+(y.no?'・錯 '+y.no:'')+(x[0]==='prove'&&y.step<=1?'・差一步':'')+(x[0]==='slow'?'・'+Math.round(y.med/1000)+' 秒':'')+'</small></button>'; }).join('')
        +(a.length>lim?'<button class="wrv-more" data-wrv="all" data-v="'+x[0]+'">再看 '+(a.length-lim)+' 個</button>':''):'')+'</div>'; }).join('');
}
function paint(){ if(!ov) return; var y=ov.scrollTop; ov.innerHTML='<div class="wrv-in">'+body()+'</div>'; ov.scrollTop=y; }
function close(){ if(ov){ ov.remove(); ov=null; } }
function open(){ close(); OPEN=null; ov=document.createElement('div'); ov.className='wrv-ov'; document.body.appendChild(ov); paint();
  ov.addEventListener('click',function(e){ var b=e.target.closest('[data-wrv]'); if(!b) return; e.stopPropagation(); var a=b.dataset.wrv, v=b.dataset.v;
    if(a==='close') close();
    else if(a==='d'){ DAYS=+v; try{ localStorage.setItem('vocabuse.wrv.days',v); }catch(_){} OPEN=null; paint(); }
    else if(a==='o'){ OPEN[v]=OPEN[v]?0:1; paint(); }
    else if(a==='all'){ OPEN[v]=2; paint(); }
    else if(a==='w'){ try{ openWord(v,{noSeen:true}); }catch(_){} }
    else if(a==='prac'||a==='test'){ var ls=CUR[v].map(function(y){ return y.l; }).slice(0,30);
      if(a==='test'){ ls=ls.filter(function(l){ return __drill.canProve(l); }); if(!ls.length){ toast('這組字沒有可以考拼字或考古題的'); return; } close(); __drill.startProve(ls); }
      else { close(); __drill.startWords(ls); } } });
}
window.addEventListener('hashchange',close);
var st=document.createElement('style'); st.textContent=''
+'.wrv-ov{position:fixed;inset:0;z-index:40;background:var(--bg);color:var(--ink);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}'
+'.wrv-in{max-width:560px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 14px 120px}'
+'.wrv-top{display:flex;align-items:center;gap:10px}.wrv-top b{font-size:18px}.wrv-x{border:0;background:none;color:var(--pri);font:inherit;font-weight:700;padding:8px 4px}'
+'.wrv-chips{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.wrv-chips button{border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:99px;padding:7px 13px;font:inherit;font-size:14px;font-weight:700}.wrv-chips button.on{background:var(--pri-soft);color:var(--pri);border-color:var(--pri)}'
+'.wrv-sum{font-size:13px;color:var(--muted);margin:0 2px 8px}'
+'.wrv-g{border:1px solid var(--line);background:var(--card);border-radius:16px;margin-bottom:10px;overflow:hidden}'
+'.wrv-h,.wrv-r{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;color:inherit;font:inherit;text-align:left;padding:11px 13px}.wrv-h div{flex:1}.wrv-h small{display:block;font-size:12px;color:var(--muted)}.wrv-h i{font-style:normal;color:var(--muted)}'
+'.wrv-act{display:flex;gap:8px;padding:0 13px 10px}.wrv-act button{flex:1;border:1px solid var(--pri);border-radius:12px;padding:9px;font:inherit;font-weight:700;background:none;color:var(--pri)}.wrv-act button+button{background:var(--pri);color:#fff}'
+'.wrv-r{border-top:1px solid var(--line);padding:9px 13px}.wrv-r b{flex:none}.wrv-r span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px}.wrv-r small{flex:none;font-size:12px;color:var(--muted)}'
+'.wrv-more{width:100%;border:0;border-top:1px solid var(--line);background:none;color:var(--pri);font:inherit;padding:10px}';
document.head.appendChild(st);
window.__wrv={isOpen:function(){ return !!ov; },open:open,close:close,collect:collect};
})();
