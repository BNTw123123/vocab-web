/* ===== wa.js（12-22）：作文題引擎＋學習紀錄（題庫在 wad.js；類名前綴 wa、屬性 data-wa）=====
   ① 題庫：字升級 up／詞性 wf／句型 pt／承轉 lk／搭配 cl。作文練功房（wv.js）、對戰（wy.js）、複習（wd.js）、單字頁、寫作板都用這一份。
   ② 紀錄 vocab.wa.<帳號> = { i:{題id:[看過,對,錯,連對,上次日,下次日]}, log:[[秒,題id,1/0,來源 q|dl|rv|bt,我選的]],
      x:{舊題型答錯的題目快照}, d:{日:{b,p,w:[題數,對,可計分題數], k:{技能:[題數,對]}}} }。併帳號規則在 wac.js addWa。
   ③ 複習規則：答錯過、還沒「隔天以上」連對 3 次的題目會排進作文複習（1→3→7→16→35 天）。
   ④ 學習紀錄頁：對戰、練習、作文三個來源放在一起看（openLog）。 */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
function lk(s){ try{ return linkText(String(s||'')); }catch(e){ return E(s); } }
function J(k,d){ try{ var v=JSON.parse(lsGet(k)||'null'); return v==null?d:v; }catch(e){ return d; } }
function shuf(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), x=a[i]; a[i]=a[j]; a[j]=x; } return a; }
function say(t){ try{ if(window.__say) __say.now(t); else speak(t); }catch(_){} }
function pid(){ try{ return String(currentProfile&&(currentProfile.id||currentProfile.name)||'x'); }catch(e){ return 'x'; } }
function hsh(s){ var h=5381; for(var i=0;i<s.length;i++) h=((h*33)^s.charCodeAt(i))>>>0; return h.toString(36); }

/* ---------- 題庫 ---------- */
var KD={up:['⬆️','字升級','換掉平凡字'],wf:['🔁','詞性轉換','選對字形'],pt:['🧩','句型文法','句子怎麼接'],lk:['🔗','承轉詞','前後怎麼連'],cl:['🧲','搭配詞','字跟字怎麼配']};
var KS=['up','wf','pt','lk','cl'];
var IT={}, LIST={}, FAM=[], BYW=null;
/* 空格在句首時，答案第一個字母要大寫 */
function aOf(it){ return /^(\[|___)/.test(it.s)?it.a.charAt(0).toUpperCase()+it.a.slice(1):it.a; }
function fillE(it){ return it.k==='up'?it.s.replace(/\[[^\]]*\]/,aOf(it)):it.s.replace('___',aOf(it)); }
KS.forEach(function(k){
  LIST[k]=[]; var fam=null;
  String((window.WAD||{})[k]||'').split('\n').forEach(function(l){
    l=l.trim(); if(!l) return;
    if(l[0]==='>'){ var f=l.slice(1).split('|'); var fp=f[0].trim(); fam=FAM.filter(function(x){ return x.p===fp; })[0]; if(!fam){ fam={p:fp,z:(f[1]||'').trim(),it:[]}; FAM.push(fam); } return; }
    var c=l.split('|').map(function(x){ return x.trim(); }); if(c.length<6) return;
    var it={id:k+hsh(c[1]),k:k,lv:+c[0]||2,s:c[1],a:c[2],d:c[3].split('/').map(function(x){ return x.trim(); }).slice(0,3),z:c[4],n:c[5]};
    it.o=[it.a].concat(it.d); it.e=fillE(it);
    if(k==='up'){ it.p=(it.s.match(/\[([^\]]*)\]/)||[])[1]||'';
      /* 12-23：不再出「very＋字 → 強烈的字」這種題；舊題留著給紀錄頁看 */
      if(/\bvery\b/i.test(it.p)){ it.vy=1; IT[it.id]=it; return; }
      if(fam){ it.f=fam; fam.it.push(it); } }
    IT[it.id]=it; LIST[k].push(it);
  });
});
/* 換句子：同一題每考一次輪下一句（原句 → 第 2 句 → 第 3 句），紀錄仍記在同一個 id */
function alts(id){ return (window.WADV||{})[id]||[]; }
function ver(id,v){ var it=IT[id], a=it&&v&&alts(id)[v-1]; if(!a) return it; var o=Object.assign({},it,{s:a[0],z:a[1]}); o.e=fillE(o); if(it.k==='up') o.p=(o.s.match(/\[([^\]]*)\]/)||[])[1]||''; return o; }
function vi(id){ var r=load().i[id]; return r?r[0]%(alts(id).length+1):0; }
/* 上一次考的那一句（詳解小卡用） */
function seenVi(id){ var r=load().i[id], n=alts(id).length+1; return r&&r[0]?(r[0]-1)%n:0; }
/* 答案裡最重要的那個字（給熟悉度、單字頁用） */
var LITTLE={a:1,an:1,the:1,to:1,of:1,'in':1,on:1,'for':1,'with':1,at:1,by:1,from:1,be:1,is:1,are:1,was:1,were:1,make:1,made:1,take:1,took:1,have:1,has:1,had:1,'do':1,get:1,got:1,more:1,most:1,it:1,not:1,that:1,which:1,who:1,so:1,as:1,and:1};
function keyWord(it){
  if(it.w!==undefined) return it.w; var best=null, bs=-1;
  String(it.a).toLowerCase().split(/[^a-z'-]+/).forEach(function(t){ if(!t||LITTLE[t]) return; var w=lemmaOf(t); if(!w) return; var sc=(typeof w.lv==='number'?w.lv:w.dlv||3)*10+t.length; if(sc>bs){ bs=sc; best=w; } });
  return (it.w=best);
}
function byWord(l){ if(!BYW){ BYW={}; ['up','wf','cl'].forEach(function(k){ LIST[k].forEach(function(it){ var w=keyWord(it); if(w) (BYW[w.l]||(BYW[w.l]=[])).push(it); }); }); } return BYW[l]||[]; }

/* ---------- 紀錄 ---------- */
var ST=null, STK='';
function obj(x){ return x&&typeof x==='object'&&!Array.isArray(x)?x:{}; }
function load(){ var k='vocab.wa.'+pid(); if(ST&&STK===k&&lsGet(k)===ST._s) return ST; STK=k; var o=obj(J(k,{})); ST={i:obj(o.i),log:Array.isArray(o.log)?o.log:[],x:obj(o.x),d:obj(o.d),bf:o.bf|0}; Object.defineProperty(ST,'_s',{value:lsGet(k),writable:true,enumerable:false}); if(!ST.bf) backfill(); return ST; }
function save(){ if(!ST) return; if(ST.log.length>1500) ST.log=ST.log.slice(-1500); var ds=Object.keys(ST.d); if(ds.length>400) ds.sort(function(a,b){ return a-b; }).slice(0,ds.length-400).forEach(function(k){ delete ST.d[k]; });
  var xs=Object.keys(ST.x); if(xs.length>60) xs.slice(0,xs.length-60).forEach(function(k){ delete ST.x[k]; delete ST.i[k]; });
  var s=JSON.stringify(ST); try{ lsSet(STK,s); }catch(e){} ST._s=lsGet(STK); }
function dayOf(ms){ var d=new Date(ms); return Math.floor((ms-d.getTimezoneOffset()*60000)/864e5); }
function cell(day,src,n,ok,sc){ var d=ST.d[day]||(ST.d[day]={}), c=d[src]||(d[src]=[0,0,0]); c[0]+=n; c[1]+=ok; c[2]+=sc==null?n:sc; }
function skill(day,k,n,ok){ if(!k||!n) return; var d=ST.d[day]||(ST.d[day]={}), m=d.k||(d.k={}), c=m[k]||(m[k]=[0,0]); c[0]+=n; c[1]+=ok; }
var DIRK=['e2c','c2e','spell','e2ct',null,'cloze','match','judge','order'];
function skOf(id,dir){ if((dir|0)===4){ var it=IT[id]; return it?it.k:null; } return DIRK[dir|0]||null; }
/* 第一次使用：把以前的對戰、練習紀錄算進來，紀錄頁不會從零開始 */
function backfill(){
  ST.bf=1;
  try{ J('vocab.wy.hist.'+pid(),[]).forEach(function(h){ battle0(h); }); }catch(e){}
  try{ var M={'英翻中':'e2c','中翻英':'c2e','考題填空':'cloze','拼字':'spell','連連看':'match','排句子':'order'};
    J('vocab.plog.'+pid(),[]).forEach(function(e){ var d=dayOf(e.t); cell(d,'p',e.n|0,e.a?e.ok|0:0,e.a?e.n|0:0); var k=M[String(e.m||'').split('・')[0]]; if(k&&e.a) skill(d,k,e.n|0,e.ok|0); }); }catch(e){}
  save();
}
function battle0(h){ var d=dayOf(h.t||Date.now()), n=0, ok=0; (h.it||[]).forEach(function(x){ n++; if(x[2]) ok++; skill(d,skOf(x[0],x[1]),1,x[2]?1:0); }); if(n) cell(d,'b',n,ok); }
function logBattle(h){ load(); battle0(h); save(); }
/* 練習中心一輪結束（wq.js plAdd 呼叫） */
function logDrill(e,md,items){ load(); var d=dayOf(e.t), bad={}; (e.bad||[]).forEach(function(l){ bad[l]=1; }); cell(d,'p',e.n|0,e.a?e.ok|0:0,e.a?e.n|0:0);
  if(md==='match'||md==='order') skill(d,md,e.n|0,e.ok|0);
  else if(md==='lazy') (items||[]).forEach(function(i){ var k=i.type==='mc'?(i.dir==='c2e'?'c2e':'e2c'):i.type==='cloze'?'cloze':i.type==='spell'?'spell':i.type==='pt'?'pt':null; if(k) skill(d,k,1,i.type==='pt'?(i.ok?1:0):bad[i.l]?0:1); });
  save(); }
var GAP=[1,3,7,16,35];
function sched(id,ok,src){ var t=today(), r=ST.i[id]||(ST.i[id]=[0,0,0,0,0,0]); r[0]++; if(ok){ r[1]++; if(!(r[4]===t&&r[3]>0)) r[3]++; r[5]=t+GAP[Math.min(r[3],GAP.length)-1]; } else { r[2]++; r[3]=0; r[5]=src==='rv'?t+1:t; } r[4]=t; }
/* pk＝作答前查過字或看過翻譯：當作還不會，明天再考；答案那個字只算模糊，不當成答錯 */
function record(id,ok,src,label,pk){
  var it=IT[id]; if(!it) return; load(); sched(id,ok,pk?'rv':src);
  ST.log.push([Math.floor(Date.now()/1000),id,ok?1:0,src||'q',String(label||'').slice(0,28)]);
  if(src!=='bt'){ cell(today(),'w',1,ok?1:0); skill(today(),it.k,1,ok?1:0); }
  save();
  try{ if(window.__pg&&__pg.addXP&&typeof currentProfile!=='undefined'&&currentProfile) { var x=__pg.capXP(ok&&!pk?'word':'bad','wa:'+id,ok&&!pk?3:1); if(x) __pg.addXP(x); } }catch(e){}
  /* 字升級、詞性：答案那個字也進熟悉度，所以「懶人複習」會再考到 */
  if(it.k==='up'||it.k==='wf'){ var w=keyWord(it); if(w&&window.__mastery){ var c0=window.__waCtx; window.__waCtx='write'; window.__xpSkip=1; try{ if(pk) grade(w.l,1); else __mastery.answer(w.l,!!ok,'guess'); Store.touch(w.l); Store.flush(); }catch(e){} window.__xpSkip=0; window.__waCtx=c0; } }
}
/* 作文練功房原本的題型：一樣記對錯；答錯的選擇題存快照，之後複習會再考 */
var OLDK={fill:'pt',tr:'lk',para:'lk',up:'up',em:'up',tech:'up',err:'err',build:'sent',pat:'sent',tw:'sent',trs:'sent',lad:'up',ord:'sent',qt:'sent'};
function gymKind(Q,it){ if(it.kd) return it.kd; if(it.wrong) return 'err'; if(it.tech) return 'up'; if(it.pat&&it.t==='mc') return 'pt'; if(it.t==='mc'&&/^功能/.test(it.n||'')) return 'lk'; return OLDK[Q.k]||'sent'; }
function gym(Q,it,ok,pick,pk){
  if(it.wid&&IT[it.wid]){ record(it.wid,ok,Q.k==='wa:rv'?'rv':Q.k==='wa:daily'?'dl':'q',pick,pk); return; }
  load(); var k=gymKind(Q,it), id=it.wid||('x'+hsh((it.s||it.ti||it.z||'')+'|'+(it.e||it.a||'')));
  cell(today(),'w',1,ok?1:0); skill(today(),k,1,ok?1:0);
  if(it.t==='mc'&&it.s&&!it.ctx&&(!ok||ST.x[id])){
    if(!ST.x[id]) ST.x[id]={k:k,s:it.s,a:it.a,o:it.o,e:it.e,z:it.z||'',n:it.n||'',txt:it.txt||0,en:it.en||0,zh:it.zh||0,q2:it.q2||'',wrong:it.wrong||'',pat:it.pat||'',tech:it.tech||''};
    sched(id,ok,pk||Q.k==='wa:rv'?'rv':'q');
  }
  ST.log.push([Math.floor(Date.now()/1000),ST.x[id]?id:'~'+k,ok?1:0,'q',String(pick||'').slice(0,28)]); save();
}
function known(id){ return !!(IT[id]||(ST&&ST.x[id])); }
function due(){ load(); var t=today(); return Object.keys(ST.i).filter(function(id){ var r=ST.i[id]; return known(id)&&!(IT[id]&&IT[id].vy)&&r[2]>0&&r[3]<3&&r[5]<=t; }).sort(function(a,b){ return (ST.i[b][2]-ST.i[b][3])-(ST.i[a][2]-ST.i[a][3]); }); }
function doneToday(){ load(); var t=today(), n=0; for(var i=ST.log.length-1;i>=0;i--){ if(dayOf(ST.log[i][0]*1000)!==t) break; if(ST.log[i][3]!=='bt') n++; } return n; }

/* ---------- 選題：沒看過、該複習的優先；難度跟著房間設定 ---------- */
function pick(kinds,n,lv){
  load(); var t=today(), out=[], used={}, ks=kinds&&kinds.length?kinds:KS;
  var W=lv==='easy'?[0,10,2,0]:lv==='mid'?[0,4,10,3]:lv==='hard'?[0,0,5,10]:[0,6,8,5];
  var per={}; ks.forEach(function(k){ per[k]=LIST[k].map(function(it){ var r=ST.i[it.id], w=W[it.lv]; if(r) w*=(r[2]>0&&r[3]<3&&r[5]<=t)?2.5:r[4]===t?.08:r[5]>t?.25:.7; return [it,w]; }).filter(function(x){ return x[1]>0; }); });
  var usedF={}, guard=0, ord=shuf(ks);
  while(out.length<n&&guard++<n*20){ var k=ord[guard%ord.length], L=per[k].filter(function(x){ return !used[x[0].id]&&!(x[0].f&&usedF[x[0].f.p]&&guard<n*8); }); if(!L.length) continue;
    var tot=0; L.forEach(function(x){ tot+=x[1]; }); var r0=Math.random()*tot, c=L[0]; for(var i=0;i<L.length;i++){ r0-=L[i][1]; if(r0<=0){ c=L[i]; break; } } used[c[0].id]=1; if(c[0].f) usedF[c[0].f.p]=1; out.push(c[0].id); }
  return out;
}

/* ---------- 題目長相 ---------- */
function tag(k){ var K=KD[k]; return K?'<span class="wakd '+k+'">'+K[0]+' '+K[1]+'</span>':''; }
/* fill：''＝還沒作答；'ok'／'no'＝填入正解並上色 */
function sent(it,fill,link){
  var T=link?lk:E, m;
  if(it.k==='up'){ m=/^(.*?)\[([^\]]*)\](.*)$/.exec(it.s); if(!m) return T(it.s); return T(m[1])+(fill?'<s class="waold">'+E(m[2])+'</s> <b class="wafil '+fill+'">'+T(aOf(it))+'</b>':'<b class="watgt">'+T(m[2])+'</b>')+T(m[3]); }
  var p=it.s.split('___'); return T(p[0])+(fill?'<b class="wafil '+fill+'">'+T(aOf(it))+'</b>':'<i class="wabl"></i>')+T(p[1]||'');
}
function glossIn(txt){ if(/\s/.test(String(txt).trim())) return (window.__wph&&__wph.zh(txt))||''; var best=null; String(txt).toLowerCase().split(/[^a-z'-]+/).forEach(function(t){ if(!t||LITTLE[t]) return; var w=lemmaOf(t); if(w&&(!best||t.length>best[1])) best=[w,t.length]; }); if(!best) return ''; try{ return (window.__qz&&__qz.opt(best[0]))||best[0].gl||''; }catch(e){ return best[0].gl||''; } }
function optsHTML(it){ return '<div class="waops">'+it.o.map(function(o){ var ph=o.indexOf(' ')>0&&window.__wph&&__wph.entry(o); var g=ph?ph.zh:it.k==='pt'?'':glossIn(o); return '<div class="'+(o===it.a?'ok':'')+'"><b>'+(ph?'<button class="wphbtn" data-wph="'+E(o)+'">'+E(o)+'</button>':lk(o))+'</b>'+(g?'<small>'+E(g)+'</small>':'')+'</div>'; }).join('')+'</div>'; }
function toQuiz(id){
  var it=IT[id]?ver(id,vi(id)):null; if(it) return {t:'mc',wid:id,kd:it.k,ctx:'<div class="waq">'+tag(it.k)+'<p class="wasen">'+sent(it,'',true)+'</p></div>',s:'',a:it.a,o:shuf(it.o),e:it.e,z:it.z,n:it.n};
  var x=load().x[id]; if(!x) return null; return Object.assign({t:'mc',wid:id,kd:x.k},x,{o:shuf(x.o||[x.a])});
}
var QNAME={'wa:daily':'今天 5 題','wa:rv':'作文複習','wa:ids':'再練一次','wa:my':'字升級','wa:mix':'作文快練'}; KS.forEach(function(k){ QNAME['wa:'+k]=KD[k][1]; });
function quizItems(k,ids){
  var L; k=String(k).replace('wa:','');
  if(k==='rv') L=due().slice(0,12); else if(k==='ids'||k==='my') L=(ids||[]).slice(0,20);
  else if(k==='daily'){ L=due().slice(0,2); L=L.concat(pick(null,8).filter(function(x){ return L.indexOf(x)<0; }).slice(0,5-L.length)); }
  else if(KD[k]) L=pick([k],10); else L=pick(null,10);
  return shuf(L).map(toQuiz).filter(Boolean);
}

/* ---------- 詳解小卡 ---------- */
function statLine(id){ var r=load().i[id]; if(!r) return '<div class="wast">還沒做過</div>'; return '<div class="wast">✔ '+r[1]+'　✘ '+r[2]+(r[2]&&r[3]<3?'　🔁 '+(r[5]<=today()?'今天複習':(r[5]-today())+' 天後複習'):r[2]?'　🏅 已改正':'')+'</div>'; }
function ov(html,cls){ var d=document.createElement('div'); d.className='wash '+(cls||''); d.innerHTML='<div class="washin"><button class="washx" data-wa="shx" aria-label="關閉">✕</button>'+html+'</div>'; document.body.appendChild(d); d.addEventListener('click',function(e){ if(e.target===d||e.target.closest('[data-wa="shx"]')){ e.stopPropagation(); d.remove(); } }); return d; }
function sheet(id,mine){ var it=ver(id,seenVi(id)); if(!it) return; ov(tag(it.k)+'<p class="wasen">'+sent(it,'ok',true)+' <button class="wasay" data-wa="say" data-t="'+E(it.e)+'" aria-label="發音">🔊</button></p><p class="wazh">'+E(it.z)+'</p>'+(mine&&mine!==it.a?'<div class="wamy">我選的：<b>'+E(mine)+'</b></div>':'')+'<div class="wanote">💡 '+E(it.n)+'</div>'+optsHTML(it)+(it.f&&it.f.it.length>1?'<div class="walab">「'+E(it.f.p)+'」還可以換成</div><div class="wachips">'+it.f.it.filter(function(x){ return x.id!==it.id; }).map(function(x){ return '<button data-wa="sheet" data-id="'+x.id+'">'+E(x.a)+'</button>'; }).join('')+'</div>':'')+statLine(id)); }

/* ---------- 升級字典、寫作板 ---------- */
function famHTML(){ load(); return '<div class="wafams">'+FAM.map(function(f){ return '<details class="wafam"><summary><b>'+E(f.p)+'</b><small>'+E(f.z)+'</small><span>'+f.it.map(function(x){ return E(x.a.replace(/^(an?|the) /,'')); }).join('・')+'</span></summary>'+f.it.map(function(x){ var r=ST.i[x.id]; return '<div class="wafi"><div class="wasen">'+sent(x,'ok',true)+' <button class="wasay" data-wa="say" data-t="'+E(x.e)+'" aria-label="發音">🔊</button></div><small>'+E(x.z)+'</small><div class="wanote">💡 '+E(x.n)+(r?'<em>'+(r[3]?'✔':'✘')+'</em>':'')+'</div></div>'; }).join('')+'</details>'; }).join('')+'</div>'; }
function tips(s){ var out=[]; s=String(s||''); FAM.forEach(function(f){ if(!/^[a-z]+( [a-z]+)?$/i.test(f.p)) return; var m=new RegExp('\\b'+f.p+'\\b','i').exec(s); if(!m) return; if(!f.it.length) return; out.push([m[0],f.it.slice(0,3).map(function(x){ return x.a.replace(/^(an?|the) /,''); }).filter(function(x,i,a){ return a.indexOf(x)===i; }).join('／'),f.it[0].n]); }); return out; }
/* 寫作板：文章裡已經用到的升級字 */
function usedHTML(t){ t=' '+String(t||'').toLowerCase()+' '; if(t.length<30) return ''; var u=[]; LIST.up.concat(LIST.cl).forEach(function(it){ var a=it.a.toLowerCase().replace(/^(an?|the) /,''); if(a.length>5&&u.indexOf(a)<0&&new RegExp('[^a-z]'+a.replace(/[^a-z ]/g,'.')+'[^a-z]').test(t)) u.push(a); }); return u.length?'<div class="waused">✨ 用到 '+u.length+' 個高分說法：'+u.slice(0,8).map(E).join('、')+'</div>':''; }

/* ---------- 單字頁：這個字在哪裡練過、作文怎麼用 ---------- */
function srcOf(c){ c=String(c||''); return c==='battle'?'b':c==='write'?'w':/^(drill|quiz)/.test(c)?'p':null; }
function alMap(){ var a=[]; try{ a=window.__al?__al():J('vocab.up.al.'+pid(),[]); }catch(e){} var m={}; a.forEach(function(x){ var s=srcOf(x[3]), g=x[2]; if(!s||(g!==0&&g!==2&&g!==3)) return; var o=m[x[1]]||(m[x[1]]={b:[0,0],p:[0,0],w:[0,0],h:[]}); o[s][g?0:1]++; o.h.push(g?1:0); o.t=x[0]; }); return m; }
var SRC={b:['⚔️','對戰'],p:['🎮','練習'],w:['✍️','作文']};
function badges(o,all){ return ['b','p','w'].map(function(k){ var c=o[k]; return c[0]+c[1]&&(all||c[1])?'<span class="wabd '+k+'">'+SRC[k][0]+(all?' <i class="y">✔'+c[0]+'</i>':'')+' <i class="n">✘'+c[1]+'</i></span>':''; }).join(''); }
var _rw=renderWord;
renderWord=function(l){
  var r=_rw.apply(this,arguments);
  try{ var inner=document.getElementById('sheetInner'), w=D.byL.get(l); if(!inner||!w) return r; var old=inner.querySelector('.wacard'); if(old) old.remove();
    var L=byWord(w.l), o=alMap()[w.l]; if(!L.length&&!o) return r;
    var at=inner.querySelector('.wpin')||inner.querySelector('.wdt')||inner.querySelector('.mean'); if(!at) return r;
    var d=document.createElement('div'); d.className='wacard'; d.innerHTML=(o?'<div class="wacr"><span>📈 答題</span><div>'+badges(o,1)+'</div></div>':'')+(L.length?'<div class="wacr"><span>✍️ 作文</span><div>'+L.slice(0,3).map(function(it){ return '<button data-wa="sheet" data-id="'+it.id+'">'+(it.k==='up'?'<s>'+E(it.p)+'</s> → '+E(it.a):E(it.a))+'</button>'; }).join('')+'</div></div>':'');
    at.after(d);
  }catch(e){ console.error(e); }
  return r;
};

/* ---------- 學習紀錄 ---------- */
var SK={e2c:['🔤','英→中'],c2e:['🀄','中→英'],spell:['⌨️','拼字'],e2ct:['✍️','中打'],cloze:['📝','考題填空'],match:['🔗','連連看'],judge:['⚡','快速判斷'],order:['🧱','排句子'],up:['⬆️','字升級'],wf:['🔁','詞性'],pt:['🧩','句型'],lk:['➰','承轉'],cl:['🧲','搭配'],err:['🩺','找錯'],sent:['🖊️','造句翻譯']};
var LG={on:null,r:'7',from:'',max:12,open:{},n:50};
function rangeDays(){ var t=today(); return LG.r==='all'?[0,t]:LG.r[0]==='d'?[+LG.r.slice(1),+LG.r.slice(1)]:[t-(+LG.r)+1,t]; }
function dName(d){ var k=today()-d; if(k===0) return '今天'; if(k===1) return '昨天'; var x=new Date(d*864e5); return (x.getUTCMonth()+1)+'／'+x.getUTCDate(); }
function hm(ms){ var d=new Date(ms); return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); }
function events(a,b){
  var ev=[], inR=function(ms){ var d=dayOf(ms); return d>=a&&d<=b; };
  J('vocab.wy.hist.'+pid(),[]).forEach(function(h){ if(!inR(h.t)) return; var it=h.it||[], ok=it.filter(function(x){ return x[2]; }).length, q=window.__bt&&__bt.qname?__bt.qname(h.qt):''; ev.push({t:h.t,s:'b',n:(q||'對戰')+(h.m==='bot'?'・電腦':''),r:h.res>0?'勝':h.res<0?'敗':'和',ok:ok,c:it.length,bad:badOf(it),h:h.t}); });
  J('vocab.plog.'+pid(),[]).forEach(function(e){ if(!inR(e.t)) return; ev.push({t:e.t,s:'p',n:e.m,ok:e.a?e.ok:null,c:e.n,bad:(e.bad||[]).map(function(l){ return [l,0]; }),sec:e.sec,d:e.d}); });
  var g=null; load().log.forEach(function(x){ if(x[3]==='bt') return; var ms=x[0]*1000; if(!inR(ms)) return; if(!g||ms-g.t>6e5||g.src!==x[3]){ g={t:ms,t0:ms,all:[],s:'w',src:x[3],n:x[3]==='rv'?'作文複習':x[3]==='dl'?'今天 5 題':'作文練功',ok:0,c:0,bad:[]}; ev.push(g); } g.t=ms; g.all.push(x); g.c++; if(x[2]) g.ok++; else if(IT[x[1]]&&!g.bad.some(function(y){ return y[0]===x[1]; })) g.bad.push([x[1],1]); });
  try{ (J('vocab.wv',{}).mk||[]).forEach(function(m){ if(m.d>=a&&m.d<=b) ev.push({t:(m.d+.99)*864e5+new Date().getTimezoneOffset()*6e4,s:'w',n:'模擬考 '+m.y,score:m.s,c:m.n,bad:[],nt:1}); }); }catch(e){}
  return ev.sort(function(x,y){ return y.t-x.t; });
}
function badOf(items){ var o=[]; items.forEach(function(x){ if(x[1]===6&&x[5]){ x[5].forEach(function(l){ o.push([l,0]); }); return; } if(!x[2]) o.push([x[0],x[1]===4?1:0]); }); return o; }
function stubborn(){ var m=alMap(), out=[]; Object.keys(m).forEach(function(l){ var o=m[l], bad=o.b[1]+o.p[1]+o.w[1], h=o.h.slice(-2); if(bad<2||!D.byL.has(l)||(h.length===2&&h[0]&&h[1])) return; out.push({l:l,o:o,bad:bad}); }); return out.sort(function(a,b){ return b.bad-a.bad||b.o.t-a.o.t; }); }
function streak(){ var t=today(), n=0, d=ST.d; if(!d[t]) t--; while(d[t]){ n++; t--; } return n; }
function logHTML(){
  load(); var R=rangeDays(), tot=[0,0,0], by={b:0,p:0,w:0}, sk={}, t=today(), mx=1, cols='';
  Object.keys(ST.d).forEach(function(k){ if(+k<R[0]||+k>R[1]) return; var d=ST.d[k]; ['b','p','w'].forEach(function(s){ var c=d[s]; if(!c) return; tot[0]+=c[0]; tot[1]+=c[1]; tot[2]+=c[2]; by[s]+=c[0]; }); for(var s in (d.k||{})){ var x=sk[s]||(sk[s]=[0,0]); x[0]+=d.k[s][0]; x[1]+=d.k[s][1]; } });
  var days=[]; for(var i=13;i>=0;i--){ var d=ST.d[t-i]||{}, v=['b','p','w'].map(function(s){ return d[s]?d[s][0]:0; }); days.push([t-i,v]); mx=Math.max(mx,v[0]+v[1]+v[2]); }
  cols=days.map(function(x){ var n=x[1][0]+x[1][1]+x[1][2]; return '<button data-wa="day" data-d="'+x[0]+'" class="'+(LG.r==='d'+x[0]?'on':'')+'" aria-label="'+dName(x[0])+' '+n+' 題"><em>'+(LG.r==='d'+x[0]||n===mx&&n>1?n:'')+'</em><span style="height:'+(n?Math.max(4,Math.round(n/mx*74)):2)+'px">'+['w','p','b'].map(function(s,k){ var q=x[1][2-k]; return q?'<i class="'+s+'" style="flex:'+q+'"></i>':''; }).join('')+'</span><small>'+(x[0]===t?'今天':new Date(x[0]*864e5).getUTCDate())+'</small></button>'; }).join('');
  var rs=[['1','今天'],['7','7 天'],['30','30 天'],['all','全部']], sks=Object.keys(sk).filter(function(k){ return SK[k]; }).sort(function(a,b){ return sk[a][1]/sk[a][0]-sk[b][1]/sk[b][0]; });
  var weak=sks.filter(function(k){ return sk[k][0]>=5&&sk[k][1]/sk[k][0]<.8; })[0];
  var h='<div class="wahd"><button class="wabk" data-wa="close">‹<span>'+E(LG.from)+'</span></button><b>📈 學習紀錄</b></div>';
  h+='<div class="warg">'+rs.map(function(x){ return '<button data-wa="rng" data-r="'+x[0]+'" class="'+(LG.r===x[0]?'on':'')+'">'+x[1]+'</button>'; }).join('')+(LG.r[0]==='d'?'<button class="on">'+dName(R[0])+'</button>':'')+'</div>';
  h+='<div class="wabox watot"><div><b>'+tot[0]+'</b><small>題</small></div><div><b>'+(tot[2]?Math.round(tot[1]/tot[2]*100)+'%':'—')+'</b><small>答對率</small></div><div><b>'+streak()+'</b><small>連續天數</small></div></div>';
  h+='<div class="wabox"><div class="waleg"><b>最近 14 天</b><span><i class="b"></i>對戰 '+by.b+'</span><span><i class="p"></i>練習 '+by.p+'</span><span><i class="w"></i>作文 '+by.w+'</span></div><div class="wacol">'+cols+'</div></div>';
  if(sks.length) h+='<div class="wabox"><div class="walab">各題型答對率<small>點一列直接練</small></div>'+sks.map(function(k){ var p=Math.round(sk[k][1]/sk[k][0]*100); return '<button class="wask'+(k===weak?' weak':'')+'" data-wa="skill" data-k="'+k+'"><span>'+SK[k][0]+'</span><b>'+SK[k][1]+'</b><i><u style="width:'+p+'%"></u></i><em>'+p+'%</em><small>'+sk[k][0]+' 題</small></button>'; }).join('')+'</div>';
  var S=stubborn(), dq=due();
  if(S.length||dq.length){ h+='<div class="wabox"><div class="walab">一直錯的<small>連對兩次就會離開這裡</small></div>';
    if(S.length) h+='<div class="wabads">'+S.slice(0,LG.max).map(function(x){ var w=D.byL.get(x.l); return '<button data-wa="word" data-l="'+E(x.l)+'"><b>'+E(w.w)+'</b><small>'+E(w.gl||'')+'</small><span>'+badges(x.o)+'</span></button>'; }).join('')+'</div>'+(S.length>LG.max?'<button class="wamore" data-wa="more">再看 '+(S.length-LG.max)+' 個</button>':'')+'<button class="wago" data-wa="drill">🎮 練這 '+Math.min(12,S.length)+' 個字</button>';
    if(dq.length) h+='<button class="wago w" data-wa="rv">✍️ 複習 '+Math.min(12,dq.length)+' 題錯過的作文題</button>'; h+='</div>'; }
  var ev=events(R[0],R[1]), last='', n=0; h+='<div class="wabox"><div class="walab">每一次</div>';
  if(!ev.length) h+='<div class="waemp">這段時間還沒有紀錄</div>';
  ev.slice(0,LG.n).forEach(function(e){ var d=dName(dayOf(e.t)); if(d!==last){ h+='<div class="wadn">'+d+'</div>'; last=d; } var pc=e.ok!=null&&e.c?Math.round(e.ok/e.c*100):null;
    var key=e.s+(e.t0||e.t), can=e.score==null, op=can&&LG.open[key];
    h+='<div class="waev'+(can?' tap':'')+(op?' open':'')+'"'+(can?' data-wa="ev" data-k="'+key+'"':'')+'><span class="waei '+e.s+'">'+SRC[e.s][0]+'</span><div><div class="waet"><b>'+E(e.n)+'</b>'+(e.r?'<em class="'+(e.r==='勝'?'y':'n')+'">'+e.r+'</em>':'')+'<small>'+(e.nt?'':hm(e.t))+'</small><span>'+(e.score!=null?e.score+' / 20 分':pc==null?e.c+' 字':e.ok+' / '+e.c)+'</span>'+(can?'<i class="wachev" aria-hidden="true"></i>':'')+'</div>'
      +(e.bad.length&&!op?'<div class="wawd">'+e.bad.slice(0,8).map(function(x){ var it=x[1]&&IT[x[0]], w=!x[1]&&D.byL.get(x[0]); return it?'<button data-wa="sheet" data-id="'+x[0]+'" class="w">'+E(it.a)+'</button>':w?'<button data-wa="word" data-l="'+E(x[0])+'">'+E(w.w)+'</button>':''; }).join('')+(e.bad.length>8?'<i>+'+(e.bad.length-8)+'</i>':'')+'</div>':'')+(e.h?'<button class="walk" data-wa="hist" data-t="'+e.h+'">看逐題 ›</button>':'')+(op?detail(e):'')+'</div></div>'; });
  if(ev.length>LG.n) h+='<button class="wamore" data-wa="evmore">再看 '+(ev.length-LG.n)+' 次</button>';
  return h+'</div>';
}
/* ---------- 點開一次紀錄：整輪的每一題 ---------- */
var MARK={o:['✔','y','答對'],x:['✘','n','答錯'],k:['✓✓','y','熟'],r:['✓','y','認識'],v:['≈','m','大概'],'-':['－','s','沒選'],y:['✓','y','認識'],n:['✘','n','不認識'],m:['〜','m','模糊'],'new':['🌱','s','新字']};
function meaning(w){ try{ return (window.__qz&&__qz.opt(w))||w.gl||''; }catch(e){ return w.gl||''; } }
function wordRow(l,code,my,cx){
  var w=D.byL.get(l); if(!w) return ''; var M=MARK[code]||MARK['-'], sen='';
  if(typeof cx==='string'&&/^s\d+$/.test(cx)) sen=D.sents[+cx.slice(1)]||''; else if(typeof cx==='string'&&cx.indexOf(' ')>0) sen=cx;
  var mw=my&&D.byL.get(my);
  return '<div class="wadr"><em class="'+M[1]+'" title="'+M[2]+'">'+M[0]+'</em><div><button data-wa="word" data-l="'+E(l)+'"><b>'+E(w.w)+'</b><small>'+E(meaning(w))+'</small></button>'
    +(my?'<i class="wadmy">我的答案：'+E(mw?mw.w:my)+(mw&&my!==l?'　'+E(meaning(mw)):'')+'</i>':'')+(sen?'<p>'+lk(sen.replace(/[⟦⟧]/g,''))+'</p>':'')+'</div></div>';
}
/* 舊紀錄沒有存明細：用當時的逐題答題紀錄找回來 */
function oldDetail(e){
  var a=[]; try{ a=window.__al?__al():J('vocab.up.al.'+pid(),[]); }catch(x){} var end=e.t/1000+3, beg=e.t/1000-(e.sec||0)-5, seen={}, out=[];
  a.forEach(function(x){ if(x[0]<beg||x[0]>end||!/^(drill|quiz)/.test(String(x[3]))) return; var g=x[2], c=g===0||g==='u'?'x':g===1?'m':'o'; if(seen[x[1]]!=null){ out[seen[x[1]]][1]=c; return; } seen[x[1]]=out.length; out.push([x[1],c]); });
  return out;
}
function detail(e){
  var h='';
  if(e.s==='p'){
    var d=e.d, old=!d; if(old) d=oldDetail(e);
    if(!d.length) return '<div class="wadet"><div class="waemp">這一輪是更新以前做的，當時只記了分數，沒有存每一題。之後的每一輪都看得到。</div></div>';
    var cnt={}; d.forEach(function(x){ if(MARK[x[1]]) cnt[x[1]]=(cnt[x[1]]||0)+1; });
    h+='<div class="wadsum">'+Object.keys(MARK).filter(function(k){ return cnt[k]; }).map(function(k){ return '<span class="'+MARK[k][1]+'">'+MARK[k][0]+' '+MARK[k][2]+' '+cnt[k]+'</span>'; }).join('')+'</div>';
    if(old&&d.length<e.c) h+='<div class="wadnote">舊紀錄：'+e.c+' 個裡找得回 '+d.length+' 個</div>';
    h+=d.map(function(x){ if(x[1]==='pt'){ var it=window.__wdp&&__wdp.get(x[3]); var s=it?it.a+it.k+it.b:''; return '<div class="wadr"><em class="'+(x[2]==='o'?'y':'n')+'">'+(x[2]==='o'?'✔':'✘')+'</em><div><p>'+(s?lk(s):'🧩 今日句型的一句')+'</p></div></div>'; } return wordRow(x[0],x[1],x[2],x[3]); }).join('');
  } else if(e.s==='b'){
    var hb=J('vocab.wy.hist.'+pid(),[]).filter(function(x){ return x.t===e.h; })[0];
    ((hb&&hb.it)||[]).forEach(function(x){ if(x[1]===6&&x[5]){ x[5].forEach(function(l){ h+=wordRow(l,x[2]?'o':'x'); }); return; } if(x[1]===4){ var it=IT[x[0]]; if(it) h+='<div class="wadr"><em class="'+(x[2]?'y':'n')+'">'+(x[2]?'✔':'✘')+'</em><div><button data-wa="sheet" data-id="'+E(x[0])+'"><b>'+E(it.a)+'</b><small>'+E(it.z)+'</small></button></div></div>'; return; } h+=wordRow(x[0],x[2]?'o':'x'); });
  } else if(e.all){
    h+=e.all.map(function(x){ var ok=x[2], it=IT[x[1]], sn=!it&&ST.x[x[1]], m='<em class="'+(ok?'y':'n')+'">'+(ok?'✔':'✘')+'</em>';
      if(it) return '<div class="wadr">'+m+'<div><p>'+sent(it,'ok',true)+'</p><small>'+E(it.z)+'</small>'+(!ok&&x[4]?'<i class="wadmy">我的答案：'+E(x[4])+'</i>':'')+'<button class="walk" data-wa="sheet" data-id="'+E(x[1])+'">看解說 ›</button></div></div>';
      if(sn) return '<div class="wadr">'+m+'<div><p>'+lk(sn.e||sn.s)+'</p><small>'+E(sn.z||'')+'</small>'+(!ok&&x[4]?'<i class="wadmy">我的答案：'+E(x[4])+'</i>':'')+'</div></div>';
      var k=SK[String(x[1]).replace('~','')]; return '<div class="wadr">'+m+'<div><p>'+E(k?k[1]:'作文題')+(x[4]?'：'+E(x[4]):'')+'</p></div></div>'; }).join('');
  }
  return '<div class="wadet">'+(h||'<div class="waemp">這一次沒有存到每一題</div>')+'</div>';
}
function paintLog(y){ if(!LG.on) return; LG.on.innerHTML='<div class="walog">'+logHTML()+'</div>'; LG.on.scrollTop=y||0; }
function openLog(from){ if(LG.on) return; try{ LG.from=from||(window.__wg?__wg.placeName():'')||'返回'; }catch(e){ LG.from='返回'; } var d=document.createElement('div'); d.className='waov'; document.body.appendChild(d); LG.on=d; LG.max=12; LG.n=50; LG.open={}; document.documentElement.classList.add('walock'); paintLog(0); }
function closeLog(){ if(!LG.on) return; LG.on.remove(); LG.on=null; document.documentElement.classList.remove('walock'); try{ window.__wxBub&&__wxBub(); }catch(e){} }
window.addEventListener('hashchange',closeLog);

/* ---------- 開始作答（從哪裡開始就回哪裡：wg.js 會記住） ---------- */
function quiz(k,ids){ var it=quizItems(k,ids); if(!it.length){ toast(k==='wa:rv'?'今天沒有要複習的作文題':'沒有題目'); return; } closeLog(); try{ if(window.__say) __say.unlock(); }catch(e){} __wv.quiz(k,it,ids); }
function practice(k){ if(KD[k]){ quiz('wa:'+k); return; } if(k==='err'||k==='sent'){ closeLog(); __wv.gym(k==='err'?'err':'build'); return; } closeLog(); if(window.__drill) __drill.start(k==='e2ct'?'e2c':k); }
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-wa]'); if(!b) { if(LG.on&&e.target.closest&&e.target.closest('#nav')) closeLog(); return; }
  var a=b.dataset.wa; if(a==='shx') return; e.stopPropagation(); e.preventDefault();
  if(a==='say') say(b.dataset.t); else if(a==='sheet'){ var o=document.querySelector('.wash'); if(o) o.remove(); sheet(b.dataset.id,b.dataset.my); }
  else if(a==='log') openLog(); else if(a==='close') closeLog();
  else if(a==='rng'){ LG.r=b.dataset.r; paintLog(0); } else if(a==='day'){ LG.r=LG.r==='d'+b.dataset.d?'7':'d'+b.dataset.d; paintLog(LG.on.scrollTop); }
  else if(a==='ev'){ if(e.target.closest('.wadet')) return; LG.open[b.dataset.k]=!LG.open[b.dataset.k]; paintLog(LG.on.scrollTop); }
  else if(a==='evmore'){ LG.n+=50; paintLog(LG.on.scrollTop); }
  else if(a==='more'){ LG.max+=24; paintLog(LG.on.scrollTop); }
  else if(a==='word'){ try{ openWord(b.dataset.l,{noSeen:true}); }catch(_){} }
  else if(a==='skill') practice(b.dataset.k); else if(a==='drill'){ var ls=stubborn().slice(0,12).map(function(x){ return x.l; }); closeLog(); if(window.__drill) __drill.startWords(ls); }
  else if(a==='rv') quiz('wa:rv'); else if(a==='daily') quiz('wa:daily'); else if(a==='quiz') quiz(b.dataset.k); else if(a==='ids') quiz('wa:ids',String(b.dataset.ids||'').split(','));
  else if(a==='hist'){ if(window.__bt&&__bt.openHist&&__bt.openHist(+b.dataset.t)) closeLog(); else toast('先離開對戰房間再看'); }
  else if(a==='battle'){ closeLog(); if(window.__bt&&__bt.lobbyWith) __bt.lobbyWith('wr'); }
},true);
/* 字卡裡的英文字在小卡片中也能點 */
document.addEventListener('click',function(e){ var w=e.target.closest&&e.target.closest('.wash [data-w]'); if(!w) return; e.stopPropagation(); var o=document.querySelector('.wash'); if(o) o.remove(); openWord(w.dataset.w); },true);

/* 練習中心結束頁：這輪的字有作文題可以接著考（答錯的優先） */
function chain(ls,bad){ var ids=[], seen={}; (bad||[]).concat(ls||[]).forEach(function(l){ if(!l||seen[l]) return; seen[l]=1; var L=byWord(l); if(L.length) ids.push(L[Math.floor(Math.random()*L.length)].id); }); return ids.length?'<button class="wago w" data-wa="ids" data-ids="'+ids.slice(0,8).join(',')+'">✍️ 這輪的字換作文題考（'+Math.min(8,ids.length)+'）</button>':''; }
/* 複習頁那一列 */
function reviewCard(){ var n=due().length, k=doneToday(); return '<div class="warv"><button data-wa="'+(n?'rv':'daily')+'"><span>✍️</span><b>'+(n?'作文複習':'作文 5 題')+'</b><small>'+(n?n+' 題錯過的':k?'今天做了 '+k+' 題':'今天還沒做')+'</small></button><button data-wa="log"><span>📈</span><b>學習紀錄</b><small>對戰・練習・作文</small></button></div>'; }
/* 作文首頁 */
function homeCard(){ var n=due().length, k=doneToday(), t=0; KS.forEach(function(x){ t+=LIST[x].length; }); load(); var seen=Object.keys(ST.i).filter(function(id){ return IT[id]; }).length;
  return '<div class="wahome"><button class="big" data-wa="daily"><span>🔥</span><div><b>今天 5 題</b><small>'+(k?'今天做了 '+k+' 題':'字升級・詞性・句型・承轉・搭配')+'</small></div><em>'+seen+'/'+t+'</em></button><button data-wa="'+(n?'rv':'log')+'"><span>'+(n?'🔁':'📈')+'</span><b>'+(n?'複習 '+n+' 題':'紀錄')+'</b></button><button data-wa="battle"><span>⚔️</span><b>作文對戰</b></button></div>'; }

window.__wa={ver:ver,vi:vi,KD:KD,KS:KS,get:function(id){ return IT[id]; },has:function(id){ return !!IT[id]; },pick:pick,record:record,gym:gym,due:due,quizItems:quizItems,qname:function(k){ return QNAME[k]; },quiz:quiz,sent:sent,tag:tag,opts:optsHTML,toQuiz:toQuiz,sheet:sheet,fam:famHTML,fams:function(){ return FAM; },tips:tips,used:usedHTML,logBattle:logBattle,logDrill:logDrill,openLog:openLog,closeLog:closeLog,logOpen:function(){ return LG.on?LG.from:null; },
  /* 從紀錄裡的單字卡跳去別頁再回來：wg.js 先存、回來再打開（範圍、展開的紀錄、捲動位置照舊） */
  logSave:function(){ return LG.on?{from:LG.from,r:LG.r,max:LG.max,n:LG.n,open:LG.open,y:LG.on.scrollTop}:null; },
  logLoad:function(o){ if(!o||LG.on) return; openLog(o.from); LG.r=o.r; LG.max=o.max; LG.n=o.n; LG.open=o.open; paintLog(o.y); },review:reviewCard,home:homeCard,chain:chain,keyWord:keyWord,badOf:badOf,state:load,
  after:function(it){ var b=IT[it.wid]; return b?optsHTML(b):''; }};

var st=document.createElement('style'); st.id='wast0'; st.textContent=`
.wakd{display:inline-flex;align-items:center;gap:4px;border-radius:99px;padding:3px 11px;font-size:12.5px;font-weight:800;color:#fff;background:#7c5cc4;--k:#7c5cc4}
.wakd.wf{background:#0f8a80}.wakd.pt{background:#3569c9}.wakd.lk{background:#b86a00}.wakd.cl{background:#c2417c}
.waq{text-align:left}.wasen{font-family:var(--f-en);font-size:18px;line-height:1.65;margin:8px 0 4px;color:var(--ink)}
.watgt{background:linear-gradient(transparent 62%,#ffd86b 62%);font-weight:800;padding:0 2px}
.wabl{display:inline-block;width:64px;border-bottom:3px solid var(--pri);vertical-align:-2px;margin:0 2px}
.waold{color:var(--faint);font-weight:500}.wafil{color:#0a7a45;font-weight:800}.wafil.no{color:#0a7a45}
.wazh{margin:0;font-size:14px;line-height:1.55;color:var(--muted)}
.wanote{font-size:14px;line-height:1.6;background:var(--sunk);border-radius:12px;padding:8px 11px;margin-top:8px}.wanote em{float:right;font-style:normal}
.waops{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}.waops div{border:1px solid var(--line);border-radius:12px;padding:7px 10px;min-width:0}.waops b{display:block;font-family:var(--f-en);font-size:14.5px}.waops small{font-size:12px;color:var(--muted)}.waops .ok{border-color:#10b981;box-shadow:inset 3px 0 0 #10b981}
.wasay{border:0;background:var(--sunk);border-radius:50%;width:28px;height:28px;font-size:13px;padding:0}
.wash{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.4);display:flex;align-items:flex-end;justify-content:center}.washin{position:relative;background:var(--card);color:var(--ink);width:100%;max-width:560px;max-height:82vh;overflow-y:auto;border-radius:22px 22px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box}.washx{position:absolute;right:12px;top:12px;border:0;background:var(--sunk);color:var(--ink);border-radius:50%;width:32px;height:32px;font-size:14px}
.wamy{font-size:14px;color:var(--muted);margin-top:6px}.wamy b{color:var(--no)}.wast{margin-top:12px;font-size:13px;color:var(--muted);font-weight:700}
.walab{font-size:14.5px;font-weight:800;margin:0 0 8px;color:var(--ink)}.walab small{font-weight:500;font-size:12px;color:var(--muted);margin-left:8px}.washin .walab{margin-top:14px}
.wachips{display:flex;flex-wrap:wrap;gap:6px}.wachips button{border:1px solid var(--line);background:var(--bg);border-radius:99px;padding:6px 12px;font-family:var(--f-en);font-size:14px;color:var(--ink)}
.wafams{display:flex;flex-direction:column;gap:8px}.wafam{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:11px 14px}.wafam summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:auto 1fr;column-gap:8px;align-items:baseline}.wafam summary::-webkit-details-marker{display:none}.wafam summary b{font-family:var(--f-en);font-size:17px;color:var(--faint);text-decoration:line-through}.wafam summary small{font-size:12.5px;color:var(--muted)}.wafam summary span{grid-column:1/3;font-family:var(--f-en);font-size:14.5px;font-weight:700;color:var(--pri);line-height:1.5}
.wafi{border-top:1px solid var(--line);padding:8px 0 10px;margin-top:8px}.wafi .wasen{font-size:16px;margin:0}.wafi small{font-size:13px;color:var(--muted)}
.waused{font-size:13px;color:#0a7a45;font-weight:700;margin-top:6px;width:100%}
.wacard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 12px;margin:8px 0;display:flex;flex-direction:column;gap:7px}.wacr{display:flex;gap:10px;align-items:flex-start;font-size:13px}.wacr>span{flex:none;color:var(--muted);font-weight:700;padding-top:3px}.wacr>div{display:flex;flex-wrap:wrap;gap:6px}.wacr button{border:1px solid var(--line);background:var(--bg);border-radius:99px;padding:4px 10px;font-family:var(--f-en);font-size:13.5px;color:var(--ink)}.wacr s{color:var(--faint)}
.wabd{display:inline-flex;gap:4px;align-items:center;background:var(--sunk);border-radius:99px;padding:3px 9px;font-size:12px;font-weight:700;white-space:nowrap}.wabd i{font-style:normal}.wabd .y{color:#0a7a45}.wabd .n{color:var(--no)}
.waov{position:fixed;inset:0;z-index:29;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;color:var(--ink)}html.walock{overflow:hidden}html.walock .wxbub{display:none}
.walog{max-width:640px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 14px calc(100px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}.walog button{font:inherit;color:inherit}
.wahd{display:flex;align-items:center;gap:10px}.wahd>b{font-size:19px;flex:1;text-align:center;margin-right:60px}.wabk{border:0;background:var(--sunk);border-radius:12px;padding:8px 12px;font-weight:700;display:flex;gap:5px;font-size:15px!important;white-space:nowrap}
.warg{display:flex;gap:6px;flex-wrap:wrap}.warg button{border:1px solid var(--line);background:var(--card);border-radius:99px;padding:7px 15px;font-size:14px;font-weight:700;color:var(--muted)}.warg .on{background:var(--pri);border-color:var(--pri);color:#fff}
.wabox{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px;box-shadow:var(--shadow)}
.watot{display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center}.watot b{display:block;font-size:25px;line-height:1.2}.watot small{font-size:12.5px;color:var(--muted)}
.waleg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12.5px;color:var(--muted);align-items:center}.waleg b{color:var(--ink);font-size:14.5px;margin-right:auto}.waleg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px}.walog i.b{background:#eb6834}.walog i.p{background:#2a78d6}.walog i.w{background:#1baf7a}
.wacol{display:grid;grid-template-columns:repeat(14,1fr);gap:3px;align-items:end;margin-top:8px}.wacol button{border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:112px;border-radius:8px}.wacol em{font-style:normal;font-size:11px;font-weight:800;height:16px}.wacol span{width:72%;max-width:20px;display:flex;flex-direction:column;gap:2px;border-radius:4px 4px 0 0;overflow:hidden;background:var(--line)}.wacol span:has(i){background:none}.wacol span i{display:block;min-height:2px}.wacol small{font-size:10.5px;color:var(--muted);height:18px;line-height:18px;white-space:nowrap}.wacol .on{background:var(--sunk)}.wacol .on small{color:var(--ink);font-weight:800}
.wask{display:grid;grid-template-columns:24px 66px 1fr 42px 48px;align-items:center;gap:6px;width:100%;border:0;background:none;padding:7px 0;text-align:left}.wask b{font-size:13.5px;white-space:nowrap}.wask i{height:9px;border-radius:99px;background:var(--sunk);overflow:hidden}.wask u{display:block;height:100%;border-radius:99px;background:var(--pri)}.wask em{font-style:normal;font-weight:800;font-size:13.5px;text-align:right}.wask small{font-size:11.5px;color:var(--muted);text-align:right}.wask.weak u{background:var(--no)}.wask.weak em{color:var(--no)}
.wabads{display:flex;flex-direction:column}.wabads button{display:flex;align-items:center;gap:8px;border:0;border-bottom:1px solid var(--line);background:none;padding:9px 0;text-align:left;min-width:0}.wabads b{font-family:var(--f-en);font-size:16px}.wabads small{flex:1;min-width:0;font-size:13px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wabads span{display:flex;gap:4px}
.wago{width:100%;border:0;background:var(--pri);color:#fff!important;border-radius:14px;padding:13px;font-weight:800!important;font-size:15px!important;margin-top:10px}.wago.w{background:#17875f}.wamore{width:100%;border:0;background:var(--sunk);border-radius:12px;padding:9px;margin-top:8px;font-size:13.5px!important}
.wadn{font-size:12.5px;font-weight:800;color:var(--muted);margin:12px 0 2px}.waev{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.waev:last-child{border:0}.waev>div{flex:1;min-width:0}.waei{flex:none;width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,#2a78d6 16%,var(--card))}.waei.b{background:color-mix(in srgb,#eb6834 18%,var(--card))}.waei.w{background:color-mix(in srgb,#1baf7a 18%,var(--card))}
.waet{display:flex;align-items:center;gap:7px}.waet b{font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.waet small{color:var(--muted);font-size:12px}.waet span{margin-left:auto;font-weight:800;font-size:13.5px;white-space:nowrap}.waet em{font-style:normal;font-size:12px;font-weight:800}.waet em.y{color:#0a7a45}.waet em.n{color:var(--no)}
.wawd{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.wawd button{border:1px solid var(--line);background:var(--bg);border-radius:99px;padding:3px 10px;font-family:var(--f-en);font-size:13px}.wawd .w{border-style:dashed}.wawd i{font-style:normal;font-size:12px;color:var(--muted);align-self:center}.walk{border:0;background:none;color:var(--pri)!important;font-size:13px!important;font-weight:700!important;padding:7px 0 0}.waemp{color:var(--muted);font-size:14px;padding:14px 0;text-align:center}
.warv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}.warv button,.wahome button{display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:12px 13px;font:inherit;color:var(--ink);box-shadow:var(--shadow)}.warv span{grid-row:1/3;font-size:25px}.warv b{font-size:15px;white-space:nowrap}.warv small{font-size:12px;color:var(--muted);white-space:nowrap}
.wahome{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}.wahome .big{grid-column:1/3;grid-template-columns:auto 1fr auto;border:0;background:linear-gradient(135deg,#f0803c,#e2506e);color:#fff!important;padding:14px 16px}.wahome span{font-size:22px}.wahome .big span{font-size:30px}.wahome b{font-size:15px}.wahome .big b{display:block;font-size:18px}.wahome small{font-size:12.5px;opacity:.95}.wahome em{font-style:normal;font-weight:800;font-size:13px;background:rgba(255,255,255,.22);border-radius:99px;padding:3px 10px}
`; document.head.appendChild(st);
}catch(e){ console.error('wa',e); }
})();
