/* ===== wsp.js（12-22）：男女聲夾雜＋題目／例句自動朗讀 =====
   ① 聲音：包住 speechSynthesis.speak，所有英文朗讀（🔊、自動念、單字集連播…）都照設定換聲音。
      設定 vocab.voice＝mix（預設，換一段文字就換男女）／f／m。裝置沒有男聲就把音調壓低代替。
   ② 自動念：看畫面上「現在看得到」的那一句（題目、卡片上的例句），挖空處停頓不念答案；
      畫面換掉就停。設定 vocab.autoq＝'0' 關（預設開）；自動發音整個關掉時也不念。
      新題型要自動念：把句子的選擇器加到 PICK。
   ③ 單字頁的考題原句／例句旁加 🔊（不自動念，因為通常在畫面下面）。 */
(function(){
'use strict';
try{
var SS=window.speechSynthesis; if(!SS||typeof SpeechSynthesisUtterance==='undefined') return;
function ls(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function put(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function voicePref(){ var v=ls('vocab.voice'); return v==='f'||v==='m'?v:'mix'; }
function autoQ(){ try{ if(window.__say&&__say.mode()==='off') return false; }catch(e){} return ls('vocab.autoq')!=='0'; }

/* ---------- ① 聲音 ---------- */
var NAMES={
  f:['Ava','Samantha','Zoe','Allison','Nicky','Joelle','Microsoft Aria','Microsoft Jenny','Microsoft Emma','Google US English','Microsoft Zira','Karen','Moira','Tessa','Kate','Serena','Martha','Matilda','Catherine','Google UK English Female','Microsoft Sonia','Microsoft Hazel','Microsoft Susan','en-us-x-tpf','en-us-x-iob','en-us-x-iog'],
  m:['Evan','Nathan','Tom','Alex','Aaron','Microsoft Guy','Microsoft Andrew','Microsoft Brian','Microsoft David','Microsoft Mark','Daniel','Arthur','Oliver','Jamie','Google UK English Male','Microsoft Ryan','Microsoft George','Rishi','Gordon','Lee','en-us-x-iom','en-us-x-iol','en-us-x-tpd','en-gb-x-rjs']
};
function pickVoice(g){
  var vs=[]; try{ vs=(SS.getVoices()||[]).filter(function(v){ return /^en([-_]|$)/i.test(v.lang)&&!/espeak|eloquence/i.test(v.name+' '+v.voiceURI); }); }catch(e){}
  var best=null, bs=1e9;
  vs.forEach(function(v){ if(BAD[v.voiceURI]) return; var s=v.name+' '+v.voiceURI;
    NAMES[g].forEach(function(n,i){ if(!new RegExp('(^|[^A-Za-z])'+n+'([^A-Za-z]|$)','i').test(s)) return;
      var sc=(/^en[-_]US/i.test(v.lang)?0:/^en[-_]GB/i.test(v.lang)?1000:2000)+i-(/premium|enhanced|natural/i.test(s)?100:0);
      if(sc<bs){ bs=sc; best=v; } }); });
  return best;
}
var GEN={}, GN=0, FLIP=Math.random()<.5?0:1;
function genderFor(t){ var p=voicePref(); if(p!=='mix') return p; if(!GEN[t]) GEN[t]=(FLIP+GN++)%2?'m':'f'; return GEN[t]; }
function norm(t){ return String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); }
var LOG=[], HOLD=[], lastU=null, SAMPLE=null;
/* iPhone 的規矩（12-23，🔊 按了沒聲音）：
   ・cancel() 之後約 0.25 秒內的 speak() 會被直接丟掉，沒有聲音也沒有事件 → 沒在念就不 cancel；真的 cancel 過就等一下再念。
   ・第一次 speak() 要在點擊當下叫，不能放在 setTimeout → 沒在念時立刻念。
   ・切到別的 App 再回來，引擎會卡在「念到一半」或暫停 → 回來時清一次。
   這裡包住 speak／cancel，所有檔案（wp.js 連播等）都一起適用。 */
var iOS=/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document;
var orig=SS.speak.bind(SS), origCancel=SS.cancel.bind(SS), GAP=iOS?260:40, cutAt=0, WAIT=[], wtm=null, BAD={}, EVER=false, unlockU=null;
function engineBusy(){ try{ return !!(SS.speaking||SS.pending); }catch(e){ return false; } }
function wake(){ try{ if(SS.paused) SS.resume(); }catch(e){} }
function cut(){ cutAt=Date.now(); try{ origCancel(); }catch(e){} wake(); }
SS.cancel=function(){ WAIT=[]; clearTimeout(wtm); wtm=null; if(engineBusy()) cut(); };
function flush(){ wtm=null; var L=WAIT; WAIT=[]; wake(); L.forEach(function(u){ orig(u); }); }
SS.speak=function(u){
  try{
    if(u&&u.addEventListener&&!EVER) u.addEventListener('start',function(){ EVER=true; });
    if(u&&u.volume!==0&&/^en/i.test(u.lang||'en')){
      var g=SAMPLE||genderFor(norm(u.text)), v=u._plain?null:pickVoice(g);
      if(v){ u.voice=v; u.lang=String(v.lang).replace('_','-'); u.pitch=1; }
      else if(u._plain){ u.lang='en-US'; u.pitch=1; }        /* 重試：不指定聲音，讓手機用自己的 */
      else { var f=pickVoice('f'); if(f) u.voice=f; u.pitch=g==='m'?0.7:1; }
      if(!u._auto&&!u._plain) LOG.push([Date.now(),norm(u.text)]); if(LOG.length>12) LOG.shift();
    }
    if(u&&u.volume!==0){ lastU=u; HOLD.push(u); if(HOLD.length>6) HOLD.shift(); /* 留住參照，免得念到一半被回收 */ }
    var left=EVER?cutAt+GAP-Date.now():0;                    /* 還沒出過聲：一定要在點擊當下叫，不能等 */
    if(left>0||WAIT.length){ WAIT.push(u); if(!wtm) wtm=setTimeout(flush,Math.max(left,1)); return; }
    wake();
  }catch(e){}
  return orig(u);
};

/* 念一段：沒出聲就換手機預設的聲音再試，最多三次 */
var pend=null, talkN=0, talkBtn=null, tap=null, toldAt=0;
function mark(b){ if(talkBtn&&talkBtn!==b) talkBtn.classList.remove('wsp-on'); talkBtn=b||null; if(b) b.classList.add('wsp-on'); }
function talk(t,rate,btn){
  t=String(t||'').trim(); if(!t) return; var my=++talkN, tries=0, cur=null; token++;   /* 自動念的句子不要接著念 */
  mark(btn);
  var mute=pend&&pend.t===t&&Date.now()-pend.at>1500&&pend.silent();   /* 上次按了到現在都沒動靜又按一次：直接換手機預設聲音 */
  pend=null;
  function end(){ if(my===talkN) mark(null); }
  function go(plain){
    if(my!==talkN) return;
    var u=cur=new SpeechSynthesisUtterance(t), on=false; u.lang='en-US'; u.rate=rate||0.9; if(plain) u._plain=1;
    var born=Date.now(), seen=false, max=3000+t.length*100;
    u.onstart=u.onboundary=function(){ on=true; EVER=true; if(plain&&bad) BAD[bad]=1; };
    u.onend=function(){ on=true; if(u===cur) end(); };   /* 念完了就不用重試（有些 iPhone 不送 start） */
    function again(){ if(my!==talkN||u!==cur||on) return;
      var busy=engineBusy(), paused=false; try{ paused=SS.paused; }catch(e){}
      /* 引擎說還在念：可能只是沒送 start，念到一半不要打斷重念 */
      if(busy&&!paused&&Date.now()-born<max){ seen=true; return setTimeout(again,500); }
      if(seen&&!busy){ end(); return; }
      if(tries++<2){ if(!plain&&u.voice) bad=u.voice.voiceURI; cur=null; WAIT=[]; cut(); setTimeout(function(){ go(true); },GAP); } else { end(); if(btn&&Date.now()-toldAt>60000){ toldAt=Date.now(); try{ toast('手機沒有回應發音，把這個網頁關掉再打開試試'); }catch(e){} } } }
    u.onerror=function(ev){ var k=ev&&ev.error; if(k==='canceled'||k==='interrupted'){ if(u===cur) end(); return; } again(); };
    pend={t:t,at:born,silent:function(){ return !on; }};
    SS.speak(u);
    setTimeout(again,2000);
  }
  var bad=null;
  if(unlockU&&!EVER) {} else SS.cancel();                    /* 只有解鎖用的空白在排隊時，接在後面就好 */
  go(!!mute);
}
window.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('button'); tap=b; setTimeout(function(){ if(tap===b) tap=null; },0); },true);
if(window.__say&&__say.now){
  var lastW={t:'',at:0};
  var dup=function(t){ var n=Date.now(); if(lastW.t===t&&n-lastW.at<2500) return true; lastW={t:t,at:n}; return false; };
  var off=function(){ return __say.mode()==='off'; };
  __say.now=function(t){ lastW={t:t,at:Date.now()}; talk(t,0.9,tap&&/發音|唸/.test(tap.getAttribute('aria-label')||'')?tap:null); };
  __say.auto=function(t){ if(!t||off()||dup(t)) return; talk(t,0.9); };
  __say.word=function(w){ if(!w||off()||dup(w)) return; talk(w,0.85); };
  __say.unlock=function(){ try{ if(EVER||engineBusy()||(navigator.userActivation&&!navigator.userActivation.isActive)) return; var u=unlockU=new SpeechSynthesisUtterance(' '); u.volume=0; u.onend=u.onerror=function(){ if(unlockU===u) unlockU=null; }; SS.speak(u); }catch(e){} };
  window.speak=__say.now;
}
/* 切出去再回來：把卡住的清掉 */
document.addEventListener('visibilitychange',function(){ talkN++; mark(null); WAIT=[]; if(document.hidden||engineBusy()||SS.paused) cut(); });

/* ---------- ② 畫面上看得到的句子 ---------- */
var PICK=[
  '#main .dq .dqsent:not(.wdpb)',     /* 練習中心：新字例句、克漏字、句型填空 */
  '#main .dq .dqpat.big',             /* 字詞搭配 */
  '#main .qbox .qsent',               /* 舊考題填空／一字多義 */
  '#main .qbox .ctx .txt',            /* 舊字卡翻面的例句 */
  '#main .wv .wvqc .wasen',           /* 作文題 */
  '#main .wv .wvqc .wvqs:not(.zh)',
  '#wyqbox .wq9s',                    /* 對戰 */
  '#main .wdpg .wdpe',                /* 今日句型 */
  '#main .vcard .exs .txt'            /* 滑卡、複習卡背面的例句 */
];
var BLANK='.dqbm.blank,span.blank,i.wabl,i.wdpc,.pp.q';
function visible(el){
  if(el.closest('.pend')) return false;
  var r=el.getBoundingClientRect(); if(!r.width||!r.height) return false;
  var top=Math.max(r.top,0), bot=Math.min(r.bottom,innerHeight-60); if(bot-top<14) return false;
  var hit=document.elementFromPoint(Math.min(Math.max(r.left+Math.min(r.width/2,60),1),innerWidth-2),top+7); /* 被面板、彈窗蓋住就不算 */
  return !!hit&&(el===hit||el.contains(hit)||hit.contains(el));
}
function find(){
  var sh=document.getElementById('sheet'); if(sh&&!sh.classList.contains('hidden')) return null;
  if(document.hidden) return null;
  for(var i=0;i<PICK.length;i++){ var L=document.querySelectorAll(PICK[i]); for(var j=0;j<L.length;j++) if(visible(L[j])) return L[j]; }
  return null;
}
/* 回傳要念的幾段；挖空處切開（中間停一下） */
function parts(el){
  var c=el.cloneNode(true);
  [].forEach.call(c.querySelectorAll(BLANK),function(b){ b.textContent=' ___ '; });
  [].forEach.call(c.querySelectorAll('button,small,rt,s.waold,.pend,.src,.dqzh2,.wsp-s,.gszh'),function(x){ x.remove(); });
  return c.textContent.split(/[_＿]{2,}/).map(function(t){
    return t.replace(/[⟦⟧*{}]/g,'').replace(/[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u3000-\u303F]+/g,' ').replace(/\s+/g,' ').trim();
  }).filter(function(t){ return /[A-Za-z]/.test(t); });
}
var last='', token=0, mine=[], cur=null, miss=0;   /* cur＝最近自動念的那一句 */
function stopMine(){ token++; if(lastU&&mine.indexOf(lastU)>=0){ try{ if(SS.speaking||SS.pending) SS.cancel(); }catch(e){} } mine=[]; }
function justSaid(all){ var n=Date.now(), a=norm(all); return LOG.some(function(x){
  if(n-x[0]>7000) return false;
  if(x[1].split(' ').length<3) return false;               /* 剛念的是單字，不算念過句子 */
  return x[1].indexOf(a)>=0||a.indexOf(x[1])>=0; }); }
function read(el,P){
  var my=++token, waited=0, k=0, g=null;
  function still(){ return my===token&&document.contains(el)&&visible(el); }
  function next(){
    if(!still()||k>=P.length) return;
    var u=new SpeechSynthesisUtterance(P[k++]); u._auto=1; u.lang='en-US'; u.rate=0.9;
    var done=false, go=function(){ if(done) return; done=true; if(k<P.length) setTimeout(next,650); };
    u.onend=go; u.onerror=go; mine.push(u);
    if(g===null) g=genderFor(norm(P.join(' ')));
    GEN[norm(u.text)]=g;                                    /* 同一句的前後兩段用同一個聲音 */
    try{ SS.speak(u); }catch(e){}
  }
  (function wait(){                                         /* 等單字念完再念句子 */
    if(!still()) return;
    var busy=false; try{ busy=engineBusy()||WAIT.length>0; }catch(e){}
    if(busy&&waited<4000){ waited+=200; return setTimeout(wait,200); }
    if(!justSaid(P.join(' '))) next();
  })();
}
var tm=null;
function scan(){
  tm=null;
  try{
    addButtons();
    var el=autoQ()?find():null, P=el?parts(el):[];
    if(!P.length||P.join(' ').split(' ').length<3){
      /* 句子只是被蓋住一下（提示、動畫）：先等一下，不要停掉又從頭念 */
      if(last){ if(cur&&document.contains(cur.el)&&miss++<2){ setTimeout(sched,300); return; } last=''; stopMine(); }
      return; }
    miss=0;
    var key=location.hash+'|'+P.join('|'); if(key===last) return;
    last=key;
    if(cur&&cur.el===el&&cur.key===key&&Date.now()-cur.at<20000) return;   /* 同一句剛念過 */
    cur={el:el,key:key,at:Date.now()}; stopMine(); read(el,P);
  }catch(e){}
}
function sched(){ if(!tm) tm=setTimeout(scan,380); }
new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
window.addEventListener('hashchange',function(){ last=''; stopMine(); sched(); });
document.addEventListener('visibilitychange',function(){ if(document.hidden){ stopMine(); } else sched(); });
document.addEventListener('scroll',sched,{capture:true,passive:true});

/* ---------- ③ 單字頁例句的 🔊 ---------- */
function addButtons(){
  [].forEach.call(document.querySelectorAll('#sheetInner .ctx .txt'),function(t){
    if(t.querySelector('.wsp-s')) return;
    var b=document.createElement('button'); b.type='button'; b.className='wsp-s'; b.setAttribute('aria-label','唸這句'); b.textContent='🔊'; t.appendChild(b);
  });
}
/* 例句一出現就加（畫出來之前），不要等 0.4 秒後才補上把版面推開 */
(function(){ var i=document.getElementById('sheetInner'); if(i) new MutationObserver(function(){ try{ addButtons(); }catch(e){} }).observe(i,{childList:true,subtree:true}); })();
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.wsp-s'); if(!b) return; e.stopPropagation(); e.preventDefault();
  var t=parts(b.parentNode).join(', '); if(t){ try{ __say.now(t); }catch(_){} }
},true);

/* ---------- 設定頁 ---------- */
try{ if(window.__say&&__say.mode()==='ws') __say.setMode('w'); }catch(e){}
function rows(){
  var b=document.querySelector('#main [data-wsp="w"]'); if(!b) return;
  var row=b.closest('.wsr'); if(!row||document.querySelector('#main [data-wspv]')) return;
  var ws=row.querySelector('[data-wsp="ws"]'); if(ws){ ws.remove(); b.parentNode.style.setProperty('--n',2); b.lastElementChild&&(b.lastElementChild.textContent='開'); }
  var on=ls('vocab.autoq')!=='0', v=voicePref();
  var a=document.createElement('div'); a.className='wsr wsrs';
  a.innerHTML='<div class="wsl"><b>題目・例句自動念</b></div><button class="wsw'+(on?' on':'')+'" role="switch" aria-checked="'+on+'" data-wspq="1" aria-label="題目・例句自動念"><i></i></button>';
  var c=document.createElement('div'); c.className='wsr';
  var noM=false; try{ noM=(SS.getVoices()||[]).length>0&&!pickVoice('m'); }catch(e){}
  c.innerHTML='<div class="wsl"><b>聲音</b>'+(noM?'<small>這台沒有男聲，用低音代替</small>':'')+'</div><div class="wss" style="--n:3">'+[['mix','男女輪流'],['f','女聲'],['m','男聲']].map(function(o){ return '<button data-wspv="'+o[0]+'"'+(o[0]===v?' class="on"':'')+'>'+o[1]+'</button>'; }).join('')+'</div>';
  row.after(a,c);
}
function sample(g,t){ try{ SAMPLE=g; SS.cancel(); var u=new SpeechSynthesisUtterance(t); u._auto=1; u.lang='en-US'; u.rate=0.9; SS.speak(u); }catch(e){} SAMPLE=null; }
function queue(g,t){ try{ SAMPLE=g; var u=new SpeechSynthesisUtterance(t); u._auto=1; u.lang='en-US'; u.rate=0.9; SS.speak(u); }catch(e){} SAMPLE=null; }
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-wspv],[data-wspq]'); if(!b) return; e.stopPropagation();
  if(b.dataset.wspq){ var on=ls('vocab.autoq')==='0'; put('vocab.autoq',on?'1':'0'); b.classList.toggle('on',on); b.setAttribute('aria-checked',on); return; }
  var k=b.dataset.wspv; put('vocab.voice',k); [].forEach.call(b.parentNode.children,function(x){ x.classList.toggle('on',x===b); });
  if(k==='mix'){ sample('f','Nice to meet you.'); queue('m','Nice to meet you, too.'); } else sample(k,'Nice to meet you.');
},true);
var _vh=viewHome;
viewHome=function(m){ var r=_vh.apply(this,arguments); try{ rows(); }catch(e){ console.error('wsp rows',e); } return r; };

var st=document.createElement('style'); st.id='wspcss';
st.textContent='.wsp-s{border:0;background:var(--sunk);border-radius:50%;width:28px;height:28px;font-size:13px;line-height:1;padding:0;margin:-4px 0 -4px 6px;vertical-align:middle;cursor:pointer}.wsp-on{color:var(--pri)!important;border-color:var(--pri)!important;box-shadow:0 0 0 3px var(--pri-soft)!important}';
document.head.appendChild(st);
try{ if((location.hash||'')==='#home') route(); }catch(e){}
sched();
window.__wsp={talk:talk,parts:parts,find:find,pickVoice:pickVoice,log:LOG};
}catch(e){ console.error('wsp',e); }
})();
