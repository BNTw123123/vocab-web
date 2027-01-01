/* wy.js：⚔️ 對戰（第三版 12-21c）
   - 玩法：🪢 拔河（1 對 1）、🥊 混戰（2–8 人各自為戰，有血量）、🚩 組隊拔河（紅左藍右，最多 4 對 4，12-22 改版：沒有血量，全隊一起拉）
   - 角色與拔河舞台在 wyc.js（window.__wyc）；選好的角色跟著帳號（pref.wyav），重新整理不會變
   - 大廳只有開房／進房／房間列表；玩法、題型、難度、電腦數量在房間裡由房主調
   - 題型：混合／英→中／中→英／拼字／英→中打字（AI 判斷意思）
   - 連線用 room 能力，只用 presence（檢視者／留言者也能用）；房主是裁判
   - 對戰紀錄（逐題看錯哪）、排行榜（勝場，分玩法＋題型，共用資料庫 wyboard/）
*/
(function(){
'use strict';
function E(x){ return esc(String(x==null?'':x)); }
function now(){ return Date.now(); }
function main(){ return document.getElementById('main'); }
function say(t){ try{ if(window.__say) __say.now(t); else speak(t); }catch(_){} }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function rnd(a,b){ return a+Math.random()*(b-a); }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }

var KO=100;
/* 12-24：1 對 1 拔河拿掉，兩個人打就是拳擊（brawl）。舊紀錄裡的 tug 只在歷史清單顯示 */
var OLDG={tug:['🪢','拔河','1v1',2]};
var GAMES={brawl:['🥊','拳擊','1v1～8 人',8],team:['🚩','組隊拔河','最多 4v4',8],hoop:['🏀','投籃','最多 4 人',4],volley:['🏐','排球','2 對 2',4]};
var TEAMC=[['#ef4444','紅隊','🔴'],['#3b82f6','藍隊','🔵']];
var HPMAX=100, CAPHIT=26;
var QTS={mix:['🎲','混合','英↔中'],e2c:['🔤','英→中','選中文'],c2e:['🀄','中→英','選英文'],spell:['⌨️','拼字','打英文'],e2ct:['✍️','中打','打中文']};
var WQ=window.__wyq||null; if(WQ) for(var qk in WQ.QT) QTS[qk]=WQ.QT[qk]; /* 12-22 新題型都在 wyq.js */
var LV={easy:['簡單','L1–3'],mid:['中等','L3–5'],hard:['困難','L5–6'],mix:['綜合','L1–6＋衍生']};
function qtime(dir){ return dir>3?(WQ&&WQ.TM[dir]||18000):dir===2?28000:dir===3?30000:10000; }
function nq(game){ return game==='tug'?12:game==='team'?16:20; }
function arenaG(g){ return g==='brawl'; }
function ropeG(g){ return g==='tug'||g==='team'; }
var WYC=window.__wyc, avFix=WYC.fix;

/* ---------- 個人設定、戰績、歷史 ---------- */
function ls(k,d){ try{ var v=JSON.parse(lsGet(k)||'null'); return v==null?d:v; }catch(_){ return d; } }
function lss(k,v){ try{ lsSet(k,JSON.stringify(v)); }catch(_){} }
var ME0=ls('vocab.wy.me',{}), ME=Object.assign({},ME0); delete ME.av; ME=Object.assign({lv:'mix',snd:1,game:'brawl',qt:'mix',bots:1},ME);
if(!GAMES[ME.game]) ME.game='brawl'; if(!QTS[ME.qt]||ME.qt==='order') ME.qt='mix'; if(!LV[ME.lv]) ME.lv='mix';
function saveMe(){ lss('vocab.wy.me',ME); }
function myName(){ var n=''; try{ n=(currentProfile&&currentProfile.name)||''; }catch(_){} return String(n||'我').slice(0,12); }
function pidv(){ try{ return String(currentProfile&&(currentProfile.id||currentProfile.name)||'x'); }catch(_){ return 'x'; } }
/* 角色：每個帳號一份，存 currentProfile.pref.wyav（跟著帳號同步）＋本機 vocab.wy.av.<pid>。
   第一次沒選過：沿用這支手機以前選的 → 雲端排行榜上的 → 用帳號 id 算出固定的一隻；一決定就存起來，之後不會變 */
function hash(x){ var h=7; x=String(x); for(var i=0;i<x.length;i++) h=(h*31+x.charCodeAt(i))>>>0; return h; }
function prefAv(){ try{ var v=currentProfile&&currentProfile.pref&&currentProfile.pref.wyav; return typeof v==='number'?avFix(v):null; }catch(_){ return null; } }
function localAv(){ var v=ls('vocab.wy.av.'+pidv(),null); return typeof v==='number'?avFix(v):null; }
function getAv(){ var v=prefAv(); if(v==null) v=localAv(); if(v!=null) return v; if(pidv()==='x') return 0;
  var old=ls('vocab.wy.avown',null), p=pidv(), d;
  if(typeof ME0.av==='number'&&(!old||old===p)){ d=avFix(ME0.av); lss('vocab.wy.avown',p); lss('vocab.wy.av.'+p,d); } else { d=hash(p)%WYC.NB; lss('vocab.wy.av.'+p,d); lss('vocab.wy.avd.'+p,1); }
  return d; }
function setAv(v){ v=avFix(v); var p=pidv(); lss('vocab.wy.av.'+p,v); try{ lsRemove2('vocab.wy.avd.'+p); }catch(_){} try{ if(currentProfile&&(currentProfile.pref||{}).wyav!==v) savePref(v); }catch(e){ console.warn('wyav',e&&e.message); } }
function savePref(v){ currentProfile.pref=Object.assign({},currentProfile.pref||{}); currentProfile.pref.wyav=v; Store.saveProfiles(); }
function lsRemove2(k){ localStorage.removeItem(k); }
Object.defineProperty(ME,'av',{get:getAv,set:setAv,enumerable:false});
/* 等級與解鎖、每隻角色的出場／勝場（vocab.wy.ch.<pid> = {角色id:[場,勝]}） */
function myLv(){ try{ var P=window.__pg; return P.lvInfo(P.showTx(P.pg().tx)).L; }catch(_){ return 1; } }
function CH(){ var k='vocab.wy.ch.'+pidv(), o=ls(k,null); if(o&&typeof o==='object'&&!Array.isArray(o)) return o; o={}; HIST().forEach(function(h){ var p=(h.ps||[])[h.me|0]; if(!p) return; var id=WYC.idOf(p[1]), e=o[id]||(o[id]=[0,0]); e[0]++; if(h.res>0) e[1]++; }); lss(k,o); return o; }
function addCh(av,win){ var o=CH(), id=WYC.idOf(av), e=o[id]||(o[id]=[0,0]), a=e[0]; e[0]=(e[0]|0)+1; if(win) e[1]=(e[1]|0)+1; lss('vocab.wy.ch.'+pidv(),o); return COLN.filter(function(n){ return n>a&&n<=e[0]; }).length?e[0]:0; }
var COLN=[0,3,10];
function chOpen(id){ return myLv()>=WYC.LIST[id].lv; }
function colOpen(id,c){ return ((CH()[id]||[0])[0]|0)>=COLN[c]; }
/* 剛解鎖、還沒看過的精緻角色 */
function newCh(){ var s0=ls('vocab.wy.lvs.'+pidv(),0)|0, v2=s0>=100, seen=v2?s0-100:s0, L=myLv(); return WYC.LIST.map(function(a,i){ return i; }).filter(function(i){ var a=WYC.LIST[i]; return a.r&&a.lv<=L&&(a.lv>seen||(!v2&&i>=36)); }); }
function sawCh(){ lss('vocab.wy.lvs.'+pidv(),100+myLv()); } /* 100＋等級：看過 12-22 新增的角色 */
function recKey(){ return 'vocab.wy.rec.'+pidv(); }
function REC(){ var o=ls(recKey(),null)||{}; if(typeof o.w==='number'||o.w==null&&o.l!=null&&typeof o.l==='number'){ o={w:{'tug.mix':o.w|0},l:{'tug.mix':o.l|0},st:o.st|0,best:o.best|0}; }
  o.w=o.w&&typeof o.w==='object'?o.w:{}; o.l=o.l&&typeof o.l==='object'?o.l:{}; o.st=o.st|0; o.best=o.best|0; return o; }
function sum(m){ var s=0; for(var k in m) s+=(m[k]|0); return s; }
function addRec(key,r){ var o=REC(); if(r>0){ o.w[key]=(o.w[key]|0)+1; o.st=o.st+1; } else if(r<0){ o.l[key]=(o.l[key]|0)+1; o.st=0; } o.best=Math.max(o.best,o.st); lss(recKey(),o); try{ BOARD.pushMine(); }catch(_){} return o; }
function rankOf(o){ var w=sum(o.w); return w>=50?['👑','單字王者']:w>=25?['💎','鑽石鬥士']:w>=12?['🥇','黃金鬥士']:w>=5?['🥈','白銀挑戰者']:w>=1?['🥉','青銅新人']:['🌱','新手']; }
function histKey(){ return 'vocab.wy.hist.'+pidv(); }
function HIST(){ var h=ls(histKey(),[]); return Array.isArray(h)?h:[]; }
function addHist(x){ var h=HIST(); h.unshift(x); if(h.length>40) h.length=40; lss(histKey(),h); }

/* ---------- 音效（WebAudio 合成） ---------- */
var AC=null;
function ac(){ if(!ME.snd) return null; try{ if(!AC){ var C=window.AudioContext||window.webkitAudioContext; if(!C) return null; AC=new C(); } if(AC.state==='suspended') AC.resume(); }catch(_){ return null; } return AC; }
function tone(f,d,type,vol,f2,delay){ var a=ac(); if(!a) return; try{ var t=a.currentTime+(delay||0), o=a.createOscillator(), g=a.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||.18,t+.012); g.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t+d+.05); }catch(_){} }
function noise(d,vol,freq,delay){ var a=ac(); if(!a) return; try{ var t=a.currentTime+(delay||0), n=Math.floor(a.sampleRate*d), b=a.createBuffer(1,n,a.sampleRate), ch=b.getChannelData(0); for(var i=0;i<n;i++) ch[i]=(Math.random()*2-1)*(1-i/n); var s=a.createBufferSource(); s.buffer=b; var f=a.createBiquadFilter(); f.type='bandpass'; f.frequency.value=freq||900; f.Q.value=.8; var g=a.createGain(); g.gain.value=vol||.25; s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); }catch(_){} }
var SFX={
  tick:function(){ tone(660,.12,'square',.08); },
  go:function(){ tone(523,.1,'square',.1); tone(784,.1,'square',.1,null,.09); tone(1046,.25,'square',.12,null,.18); },
  ok:function(){ tone(880,.09,'triangle',.16); tone(1320,.16,'triangle',.16,null,.08); },
  bad:function(){ tone(180,.28,'sawtooth',.09,110); },
  pull:function(big){ noise(big?.45:.3,big?.35:.22,big?600:900); tone(big?120:160,.25,'sine',.2,60); },
  punch:function(big){ noise(.18,big?.5:.35,big?300:500); tone(big?90:130,.18,'sine',.3,50); },
  whoosh:function(){ noise(.15,.15,1800); },
  crit:function(){ tone(1600,.35,'sawtooth',.07,200); noise(.4,.3,2500); },
  tap:function(){ tone(520,.05,'triangle',.08); },
  streak:function(n){ var b=[523,587,659,784,880,1046,1175]; for(var i=0;i<Math.min(5,2+((n-1)>>1));i++) tone(b[Math.min(6,i+(n>=5?2:0))],.12,'square',.08,null,i*.06); noise(.18,.22,2200); },
  comeback:function(){ tone(392,.12,'triangle',.14,null,0); tone(523,.12,'triangle',.14,null,.09); tone(784,.2,'triangle',.16,null,.18); },
  ko:function(){ tone(300,.5,'sawtooth',.12,60); noise(.5,.4,250,.05); },
  win:function(){ [523,659,784,1046,784,1046].forEach(function(f,i){ tone(f,.18,'square',.09,null,i*.12); }); },
  lose:function(){ [392,349,311,262].forEach(function(f,i){ tone(f,.28,'triangle',.12,null,i*.2); }); },
  splash:function(){ noise(.6,.4,400); },
  shot:function(){ noise(.09,.12,2400); tone(420,.12,'sine',.07,760); },
  swish:function(p){ noise(.22,.3,3200); noise(.16,.18,5200,.05); if(p===3){ tone(988,.09,'triangle',.13,null,.03); tone(1319,.2,'triangle',.13,null,.11); } else tone(880,.12,'triangle',.11,null,.03); },
  bank:function(){ tone(170,.09,'square',.12,120); noise(.06,.2,500); },
  bump:function(g){ tone(g===3?250:g?210:150,.12,'sine',.3,110); noise(.05,.2,900); if(g===3) tone(1180,.16,'triangle',.1,null,.03); },
  spike:function(p,sv){ noise(.1,p===3?.6:.4,p===3?500:1100); tone(p===3?150:190,.16,'sine',.34,60); if(p>=2) noise(.3,.18,2600,.05); if(p===3){ tone(90,.45,'sawtooth',.14,45); [784,988,1319].forEach(function(f,i){ tone(f,.14,'square',.06,null,.04+i*.05); }); } },
  sand:function(){ noise(.28,.36,420); tone(95,.16,'sine',.22,50); },
  whistle:function(){ tone(2350,.16,'square',.035,2480); tone(2350,.3,'square',.035,2480,.2); },
  vpoint:function(){ [659,784,1046].forEach(function(f,i){ tone(f,.15,'square',.08,null,i*.08); }); noise(.7,.13,1500,.05); },
  vlost:function(){ tone(330,.2,'triangle',.11); tone(247,.3,'triangle',.11,null,.16); },
  buzzer:function(){ tone(196,.9,'sawtooth',.16); tone(147,.9,'square',.09); noise(.9,.12,1200,.15); }
};
function buzz(p){ try{ if(navigator.vibrate) navigator.vibrate(p); }catch(_){} }

/* ---------- 角色（畫法在 wyc.js） ---------- */
function ell(c,x,y,rx,ry,rot){ c.beginPath(); c.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2); }
var drawChar=WYC.draw;
function avTag(av,cls){ return '<img class="'+(cls||'wyav')+(WYC.pal(av).r?' el':'')+'" alt="" src="'+WYC.img(av)+'">'; }
function star(c,x,y,r){ c.beginPath(); for(var i=0;i<10;i++){ var a=i*Math.PI/5-Math.PI/2, rr=i%2?r*.45:r; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); }
var RSFX={splash:function(){ SFX.splash(); }};
function ropeOpt(L,R,team,demo){ return {L:L,R:R,team:team,demo:demo,cl:TEAMC[0][0],cr:TEAMC[1][0],sfx:RSFX}; }
/* ---------- 擂台（混戰／組隊，最多 8 人） ---------- */
function easeO(x){ x=clamp(x,0,1); return 1-(1-x)*(1-x); }
function mkPl(p){ var hp=p.hp==null?HPMAX:p.hp; return {av:p.av|0,n:p.n||'',me:!!p.me,tm:p.tm==null?-1:p.tm|0,hp:hp,hs:hp,trail:hp,ox:0,oy:0,ax:0,ay:0,rot:0,act:null,kb:0,dizzy:0,ko:hp<=0?2:0,koT:9,happy:0,combo:0,win:0,jump:0,heal:0,left:!!p.left}; }
function Arena(cv,opt){
  opt=opt||{}; this.cv=cv; this.c=cv.getContext('2d'); this.P=[]; this.T=[]; this.FX=[]; this.t=0; this.shake=0; this.flash=0; this.crit=0; this.tgt=-1; this.last=0;
  this.team=!!opt.team; this.demo=!!opt.demo; this.mute=!!opt.demo; this.dm=1;
  this.pl=(opt.players||[]).map(mkPl);
  this.crowd=[]; for(var i=0;i<54;i++) this.crowd.push([Math.random(),Math.random(),Math.random()]);
  this.resize(); var me=this; requestAnimationFrame(function f(ts){ if(!me.cv.isConnected){ me.dead=true; return; } me.step(ts); requestAnimationFrame(f); });
  /* 舞台高度之後才變（鍵盤彈出、換題型）時跟著重算，畫面才不會被壓扁或切掉 */
  if(window.ResizeObserver){ try{ var ro=new ResizeObserver(function(){ if(me.dead){ ro.disconnect(); return; } var r=cv.getBoundingClientRect(); if(r.height&&(Math.abs(r.width-me.w)>1||Math.abs(r.height-me.h)>1)) me.resize(); }); ro.observe(cv); }catch(_){} }
}
Arena.prototype.resize=function(){ var r=this.cv.getBoundingClientRect(), d=Math.min(2,window.devicePixelRatio||1); this.w=Math.max(260,r.width||340); this.h=r.height||190; this.cv.width=Math.round(this.w*d); this.cv.height=Math.round(this.h*d); this.c.setTransform(d,0,0,d,0,0); this.s=clamp(this.w/380,.72,1.12); };
Arena.prototype.burst=WYC.Rope.prototype.burst;
Arena.prototype.text=function(x,y,txt,col,big){ this.T.push({x:x,y:y,txt:txt,col:col,age:0,life:1.3,big:big?1:0}); };
Arena.prototype.setPlayers=function(list,team){ var old=this.pl; this.team=!!team; this.pl=list.map(function(p,i){ var o=mkPl(p); if(old[i]&&old[i].av===o.av){ o.hs=old[i].hs; } return o; }); };
Arena.prototype.confetti=function(){ for(var i=0;i<4;i++) this.burst(rnd(0,this.w),-10,12,{a:Math.PI/2,sp:.5,v:[40,160],life:[1.6,2.6],col:['#ef4444','#f59e0b','#10b981','#3b82f6','#a855f7','#ec4899'],sz:[3,6],g:120,ty:'r'}); };
Arena.prototype.lay=function(){
  var n=this.pl.length, w=this.w, gy=this.h-26, out=[], me=this, back=this.team||n>4, s0=Math.min(this.s,(this.h-44)/(back?168:112));
  /* 角色高＋血條＋名字約 108×s；舞台矮（打字題 136px）或人少放大時，先縮角色，名字才不會被切掉 */
  var fit=(this.h-46)/108, fitB=(this.h-46)/166;
  if(this.team){ var sides=[[],[]]; this.pl.forEach(function(p,i){ sides[p.tm===1?1:0].push(i); });
    var F={1:[[.30,0]],2:[[.36,0],[.17,0]],3:[[.38,0],[.18,0],[.28,1]],4:[[.39,0],[.19,0],[.31,1],[.11,1]]};
    var big=Math.max(sides[0].length,sides[1].length), sc=Math.min(s0*(big<=1?1.15:big===2?1.0:.84), big>2?fitB:fit);
    sides.forEach(function(ix,sd){ var f=F[Math.min(4,ix.length)]||F[4]; ix.forEach(function(i,k){ var q=f[k]||f[f.length-1], x=(sd?1-q[0]:q[0])*w, row=q[1]; out[i]={x:x,y:gy-row*58*sc,face:sd?-1:1,s:sc*(row?.86:1),row:row}; }); });
    return out; }
  if(n<=4){ var xs=n<=1?[.5]:n===2?[.27,.73]:n===3?[.17,.5,.83]:[.13,.37,.63,.87], sc=Math.min(fit, s0*(n>=4?.9:n===3?1.02:1.18));
    return this.pl.map(function(p,i){ var x=(xs[i]||.5)*w; return {x:x,y:gy,face:x<w/2-1?1:x>w/2+1?-1:1,s:sc,row:0}; }); }
  var front=Math.ceil(n/2), back=n-front, sc2=Math.min(fitB, s0*(n<=6?.8:.72));
  return this.pl.map(function(p,i){ var fr=i%2===0, k=Math.floor(i/2), cnt=fr?front:back, x=fr?(.1+.8*(cnt<=1?.5:k/(cnt-1))):(.2+.6*(cnt<=1?.5:k/(cnt-1)));
    x*=w; return {x:x,y:fr?gy:gy-58*sc2,face:x<w/2?1:-1,s:sc2*(fr?1:.86),row:fr?0:1}; });
};
Arena.prototype.setAuto=function(i){ this.atg=i; };
Arena.prototype.enemies=function(i){ var me=this, P=this.pl[i]; return this.pl.map(function(_,k){ return k; }).filter(function(k){ var p=me.pl[k]; return k!==i&&!p.ko&&!p.left&&(!me.team||p.tm!==P.tm); }); };
Arena.prototype.attack=function(a,b,dmg,o){ var A=this.pl[a]; if(!A||!this.pl[b]) return; A.act={to:b,t:0,dmg:dmg,o:o||{},hit:false}; A.combo=(o&&o.combo)|0; if(!this.mute) SFX.whoosh(); };
Arena.prototype.miss=function(i){ var p=this.pl[i]; if(!p||p.ko) return; p.dizzy=1.3; var L=this.lay()[i]; this.text(L.x,L.y-110*L.s,'MISS','#94a3b8'); };
Arena.prototype.healFx=function(i,amt,from,why){ var p=this.pl[i]; if(!p) return; var L=this.lay(), l=L[i]; p.heal=1; p.hp=Math.min(HPMAX,p.hp+amt);
  this.text(l.x,l.y-118*l.s,'+'+amt+(why?' '+why:''),'#16a34a');
  this.burst(l.x,l.y-40*l.s,12,{a:-Math.PI/2,sp:1,v:[30,90],life:[.6,1.1],col:['#4ade80','#86efac','#f472b6'],sz:[2.5,4.5],g:-60,ty:'h'});
  if(from!=null&&from>=0&&from!==i&&L[from]){ var f=L[from]; for(var k=0;k<14;k++){ var u=k/13; this.P.push({x:f.x+(l.x-f.x)*u,y:f.y-30*f.s+(l.y-40*l.s-(f.y-30*f.s))*u-Math.sin(u*Math.PI)*40,vx:0,vy:-10,g:0,life:.5+u*.5,age:0,col:'#a7f3d0',sz:3,ty:'c',rot:0,vr:0}); } }
  if(!this.mute) tone(660,.12,'sine',.12,990); };
Arena.prototype.streak=function(i,n){ var p=this.pl[i]; if(!p||p.ko) return; var L=this.lay(), l=L[i]; if(!l) return; p.glow=1.4; p.combo=n;
  this.text(l.x,l.y-172*l.s,'🔥 '+n+' 連擊!','#f97316',true);
  this.burst(l.x,l.y-40*l.s,10+Math.min(24,n*4),{a:-Math.PI/2,sp:1.4,v:[60,200],life:[.5,1],col:['#ffb300','#ff6f00','#ffd54f','#fff'],sz:[2.5,5],g:-30});
  this.shake=Math.max(this.shake,Math.min(12,5+n)); if(n>=5) this.flash=Math.max(this.flash,.45); if(!this.mute) SFX.streak(n); };
Arena.prototype.setHp=function(i,hp){ var p=this.pl[i]; if(p){ p.hp=hp; if(hp<=0&&!p.ko){ p.ko=1; p.koT=0; } } };
Arena.prototype.winner=function(i){ var p=this.pl[i]; if(p){ p.win=1; p.happy=99; } };
Arena.prototype.step=function(ts){
  var dt=this.last?Math.min(.05,(ts-this.last)/1000):.016; this.last=ts; this.t+=dt; var me=this, L=this.lay();
  if(this.demo&&this.pl.length>1){ this.dm-=dt; if(this.dm<=0){ this.dm=rnd(.9,1.8); var a=Math.floor(Math.random()*this.pl.length), en=this.enemies(a); if(en.length&&!this.pl[a].act){ var b=pick(en), d=Math.round(rnd(6,16)); this.attack(a,b,d,{demo:1,hp:this.pl[b].hp,crit:Math.random()<.15}); } if(Math.random()<.25){ var hh=Math.floor(Math.random()*this.pl.length); if(this.pl[hh]&&!this.pl[hh].ko) this.healFx(hh,5,null,''); } } }
  this.pl.forEach(function(p,i){
    var l=L[i]; if(!l) return;
    p.hs+=(p.hp-p.hs)*Math.min(1,dt*10); p.trail+=(p.hs-p.trail)*Math.min(1,dt*1.8); p.kb*=Math.pow(.004,dt); p.dizzy=Math.max(0,p.dizzy-dt); p.happy=Math.max(0,p.happy-dt); p.heal=Math.max(0,p.heal-dt*1.2); p.guard=Math.max(0,(p.guard||0)-dt); p.glow=Math.max(0,(p.glow||0)-dt);
    if(p.act){ var a=p.act; a.t+=dt; var T=L[a.to]; if(!T){ p.act=null; } else { var dx=(T.x-l.x)*.66, dy=(T.y-l.y)*.8, e=a.t<.2?easeO(a.t/.2):(1-easeO((a.t-.2)/.32));
      p.ax=dx*e; p.ay=dy*e; if(a.t>=.2&&!a.hit){ a.hit=true; me.impact(i,a.to,a.dmg,a.o); } if(a.t>.55){ p.act=null; p.ax=0; p.ay=0; } } }
    if(p.ko===1){ p.koT+=dt; var k=p.koT; p.oy=-Math.sin(Math.min(1,k/.7)*Math.PI)*60; p.rot=(l.face>0?-1:1)*Math.min(1,k/.7)*Math.PI/2; if(k>=.7){ p.ko=2; p.oy=0; me.burst(l.x,l.y,14,{a:-Math.PI/2,sp:1.2,v:[60,160],life:[.4,.8],col:['#cbd5e1','#94a3b8'],sz:[2,4],g:300}); me.shake=10; } }
    else if(p.ko===2){ p.rot=(l.face>0?-1:1)*Math.PI/2; p.oy=0; }
    if(p.win){ p.jump=Math.abs(Math.sin(me.t*6))*16; if(Math.floor(me.t*2.5)!==Math.floor((me.t-dt)*2.5)) me.confetti(); }
    if(p.combo>=3&&!p.ko&&Math.random()<dt*18) me.burst(l.x+rnd(-16,16)*l.s,l.y-rnd(10,60)*l.s,1,{a:-Math.PI/2,sp:.3,v:[30,70],life:[.4,.8],col:['#ffb300','#ff6f00','#ffd54f'],sz:[2,4],g:-40});
  });
  this.shake=Math.max(0,this.shake-dt*30); this.flash=Math.max(0,this.flash-dt*3);
  this.P=this.P.filter(function(p){ p.age+=dt; p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.rot+=p.vr*dt; return p.age<p.life; });
  this.T=this.T.filter(function(x){ x.age+=dt; return x.age<x.life; });
  this.FX=this.FX.filter(function(x){ x.age+=dt; return x.age<.6; });
  this.draw(L);
};
Arena.prototype.impact=function(a,b,dmg,o){
  var L=this.lay(), T=this.pl[b], l=L[b], x=l.x, y=l.y-40*l.s, dir=l.x>L[a].x?1:-1;
  T.kb=dir*22; T.dizzy=Math.max(T.dizzy,.35); if(o.hp!=null&&!o.demo) T.hp=o.hp;
  this.burst(x,y,14+(o.crit?16:0),{v:[80,260],life:[.3,.6],col:o.crit?['#fff59d','#ffd54f','#ff7043']:['#ffffff','#ffe082','#ffab91'],sz:[2,4.5],g:0,ty:'s'});
  this.FX.push({x:x-dir*10,y:y-10,age:0,txt:o.crit?'KA-POW!':dmg>=14?'BAM!':'POW!',big:o.crit||dmg>=14});
  this.text(x,l.y-120*l.s,'-'+dmg,'#ef4444',o.crit);
  if(o.fast) this.text(L[a].x,L[a].y-128*L[a].s,'⚡','#f59e0b');
  if((o.combo|0)>=3) this.text(L[a].x,L[a].y-146*L[a].s,'🔥×'+o.combo,'#ef4444');
  if((o.sh|0)>=12){ this.text(x,l.y-140*l.s,'🛡️-'+o.sh+'%','#2563eb'); T.guard=.5; this.burst(x,y,8,{v:[50,140],life:[.3,.5],col:['#93c5fd','#bfdbfe','#fff'],sz:[2,3.5],g:0,ty:'s'}); }
  this.shake=Math.min(14,4+dmg/2.5); if(o.crit) this.flash=.8; if(!this.mute){ SFX.punch(o.crit||dmg>=14); buzz(o.mine?60:20); }
  if(T.hp<=0&&!T.ko&&!o.demo){ T.ko=1; T.koT=0; this.text(x,l.y-160*l.s,'K.O.!','#7c3aed',true); if(!this.mute) SFX.ko(); }
};
Arena.prototype.draw=function(L){
  var c=this.c, w=this.w, h=this.h, t=this.t, gy=h-26, me=this;
  c.save(); if(this.shake>0) c.translate(rnd(-1,1)*this.shake*.6,rnd(-1,1)*this.shake*.4);
  var bg=c.createLinearGradient(0,0,0,h); bg.addColorStop(0,this.crit?'#5b1a1a':'#241a4f'); bg.addColorStop(.55,this.crit?'#b4452a':'#6f3c8c'); bg.addColorStop(1,'#e48a5c'); c.fillStyle=bg; c.fillRect(-20,-20,w+40,h+40);
  if(this.team){ c.save(); c.globalAlpha=.16; c.fillStyle=TEAMC[0][0]; c.fillRect(-20,-20,w/2+20,h+40); c.fillStyle=TEAMC[1][0]; c.fillRect(w/2,-20,w/2+20,h+40); c.restore(); }
  c.save(); c.globalCompositeOperation='lighter'; [[.25,1],[.75,-1]].forEach(function(sp){ var ang=Math.sin(t*.7*sp[1])*.35; c.save(); c.translate(w*sp[0],-10); c.rotate(ang); var g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'rgba(255,240,200,.26)'); g.addColorStop(1,'rgba(255,240,200,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(-8,0); c.lineTo(8,0); c.lineTo(70,h); c.lineTo(-70,h); c.fill(); c.restore(); }); c.restore();
  this.crowd.forEach(function(p,i){ var x=p[0]*w, row=p[1]<.5?0:1, y=h*.2+row*14+Math.abs(Math.sin(t*6+i))*3*(me.shake>2?2:1); c.fillStyle=row?'rgba(30,15,50,.75)':'rgba(55,30,80,.65)'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); c.fillRect(x-8,y+5,16,20); if(p[2]>.93&&Math.sin(t*9+i*3)>.9){ c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.arc(x+3,y-2,2.5,0,7); c.fill(); } });
  var top=Math.min(gy-34,h*.5), lx=w*.03, rx=w*.97;
  c.fillStyle='#1f4fb0'; c.beginPath(); c.moveTo(lx+18,top); c.lineTo(rx-18,top); c.lineTo(rx,gy+10); c.lineTo(lx,gy+10); c.fill();
  var mg=c.createLinearGradient(0,top,0,gy+10); mg.addColorStop(0,'#3f7fe6'); mg.addColorStop(1,'#2d63c9'); c.fillStyle=mg; c.beginPath(); c.moveTo(lx+22,top+3); c.lineTo(rx-22,top+3); c.lineTo(rx-6,gy+6); c.lineTo(lx+6,gy+6); c.fill();
  if(this.team){ c.strokeStyle='rgba(255,255,255,.35)'; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.moveTo(w/2,top+4); c.lineTo(w/2,gy+6); c.stroke(); c.setLineDash([]); }
  c.fillStyle='#183c88'; c.fillRect(lx,gy+10,rx-lx,h-gy);
  ['#ef4444','#f8fafc','#3b82f6'].forEach(function(col,k){ c.strokeStyle=col; c.lineWidth=2.5; c.beginPath(); c.moveTo(lx+18,top-14-k*11); c.lineTo(rx-18,top-14-k*11); c.stroke(); });
  c.fillStyle='#e5e7eb'; [lx+16,rx-20].forEach(function(x){ c.fillRect(x,top-48,5,50); });
  var order=this.pl.map(function(_,i){ return i; }).filter(function(i){ return L[i]; }).sort(function(a,b){ return (L[a].y-L[b].y)||((me.pl[a].act?1:0)-(me.pl[b].act?1:0)); });
  order.forEach(function(i){ var p=me.pl[i], l=L[i], s=l.s, x=l.x+p.ax+p.kb, y=l.y+p.ay-(p.jump||0)+p.oy, face=l.face;
    if(p.left&&!p.ko) return;
    if(p.act&&L[p.act.to]) face=L[p.act.to].x>l.x?1:-1;
    if(me.tgt<0&&i===me.atg&&!p.ko){ c.save(); c.translate(x,l.y+2); c.rotate(-t*1.2); c.strokeStyle='rgba(255,120,120,.55)'; c.lineWidth=2; c.setLineDash([3,7]); c.beginPath(); c.ellipse(0,0,28*s,8*s,0,0,7); c.stroke(); c.restore(); c.setLineDash([]); }
    if((p.glow||0)>0&&!p.ko){ c.save(); c.globalCompositeOperation='lighter'; var gg=c.createRadialGradient(x,l.y-40*s,4,x,l.y-40*s,70*s); gg.addColorStop(0,'rgba(255,170,40,'+Math.min(.7,p.glow*.5)+')'); gg.addColorStop(1,'rgba(255,90,0,0)'); c.fillStyle=gg; c.fillRect(x-80*s,l.y-120*s,160*s,130*s); c.restore(); }
    if((p.guard||0)>0&&!p.ko){ c.save(); c.strokeStyle='rgba(147,197,253,'+Math.min(1,p.guard*2)+')'; c.lineWidth=3; c.beginPath(); c.arc(x,l.y-38*s,34*s,0,7); c.stroke(); c.restore(); }
    if(i===me.tgt&&!p.ko){ c.save(); c.translate(x,l.y+2); c.rotate(t*2); c.strokeStyle='rgba(255,60,60,.95)'; c.lineWidth=2.5; c.setLineDash([6,5]); c.beginPath(); c.ellipse(0,0,30*s,9*s,0,0,7); c.stroke(); c.restore(); c.setLineDash([]); }
    if(p.me&&!p.ko){ c.fillStyle='rgba(253,224,71,.35)'; ell(c,x,l.y+1,28*s,8*s); c.fill(); }
    c.save(); c.globalAlpha=p.ko===2?.5:1; c.translate(x,y); c.rotate(p.rot);
    var mood=p.ko?'dizzy':p.win?'win':p.dizzy>0?'dizzy':p.happy>0?'happy':p.hp<30?'sad':'strain';
    drawChar(c,0,0,s,p.av,{face:face,lean:p.act?.18:-.05,mood:mood,t:t+i*1.3,combo:p.combo,heal:p.heal,band:me.team?TEAMC[p.tm===1?1:0][0]:null,pose:p.win?null:p.act&&p.act.t>.1&&p.act.t<.32?'punch':'fight',rope:p.win?false:undefined,calm:mood==='strain'&&!p.act});
    c.restore();
    if(p.ko===2&&me.team){ c.save(); c.globalAlpha=.55+Math.sin(t*3+i)*.15; c.font=Math.round(15*s)+'px system-ui'; c.textAlign='center'; c.fillText('👻',x,l.y-34*s+Math.sin(t*2+i)*4); c.restore(); }
    if(p.dizzy>0||p.ko===2){ for(var k=0;k<3;k++){ var an=t*5+k*2.1; c.fillStyle='#ffd400'; star(c,x+Math.cos(an)*14*s,(p.ko===2?l.y-26*s:y-80*s)+Math.sin(an)*4*s,4.5*s); } }
    var bw=54*s, by=l.y-104*s-(p.jump||0);
    c.fillStyle='rgba(0,0,0,.5)'; rr(c,x-bw/2-2,by-2,bw+4,10,5); c.fill();
    c.fillStyle='#fff'; rr(c,x-bw/2,by,bw*clamp(p.trail/HPMAX,0,1),6,3); c.fill();
    var hp=clamp(p.hs/HPMAX,0,1); c.fillStyle=hp>.5?'#22c55e':hp>.25?'#facc15':'#ef4444'; rr(c,x-bw/2,by,bw*hp,6,3); c.fill();
    if(me.team){ c.fillStyle=TEAMC[p.tm===1?1:0][0]; c.beginPath(); c.arc(x-bw/2-6,by+3,4,0,7); c.fill(); }
    c.font='800 '+Math.round(11*Math.max(.8,s))+'px system-ui,sans-serif'; c.textAlign='center'; c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.6)'; var nm=(p.me?'你':String(p.n||'').replace(/^電腦/,'').slice(0,me.pl.length>4?3:5))+' '+Math.max(0,Math.round(p.hs)); c.strokeText(nm,x,by-5); c.fillStyle=p.me?'#fde047':'#fff'; c.fillText(nm,x,by-5);
    if(i===me.tgt&&!p.ko){ c.font=Math.round(15*s)+'px system-ui'; c.fillText('🎯',x+bw/2+9,by+6); }
  });
  this.P.forEach(function(p){ var al=1-p.age/p.life; c.globalAlpha=Math.max(0,al); c.fillStyle=p.col;
    if(p.ty==='r'){ c.save(); c.translate(p.x,p.y); c.rotate(p.rot); c.fillRect(-p.sz/2,-p.sz,p.sz,p.sz*2); c.restore(); }
    else if(p.ty==='s'){ star(c,p.x,p.y,p.sz*1.5); }
    else if(p.ty==='h'){ var z=p.sz; c.beginPath(); c.moveTo(p.x,p.y+z); c.bezierCurveTo(p.x-z*2,p.y-z*.4,p.x-z*.6,p.y-z*1.8,p.x,p.y-z*.6); c.bezierCurveTo(p.x+z*.6,p.y-z*1.8,p.x+z*2,p.y-z*.4,p.x,p.y+z); c.fill(); }
    else { c.beginPath(); c.arc(p.x,p.y,p.sz,0,7); c.fill(); } });
  c.globalAlpha=1;
  this.FX.forEach(function(f){ var k=f.age/.6, sc=(k<.2?k/.2*1.2:1.2-(k-.2)*.3)*(f.big?1.25:.95); c.save(); c.globalAlpha=k>.75?(1-k)/.25:1; c.translate(f.x,f.y); c.rotate(-.12); c.scale(sc,sc);
    c.fillStyle='#ffeb3b'; c.strokeStyle='#d32f2f'; c.lineWidth=3; c.beginPath(); for(var i=0;i<16;i++){ var a=i*Math.PI/8, r=i%2?16:30; c.lineTo(Math.cos(a)*r*1.3,Math.sin(a)*r); } c.closePath(); c.fill(); c.stroke();
    c.font='900 15px system-ui,sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#d32f2f'; c.fillText(f.txt,0,1); c.restore(); });
  this.T.forEach(function(x){ var k=x.age/x.life, sc=x.big?1.5:1; var pop=k<.15?(k/.15)*1.25:1.25-Math.min(.25,(k-.15)); c.globalAlpha=k>.7?(1-k)/.3:1; c.font='900 '+Math.round(17*sc*pop*me.s)+'px system-ui,-apple-system,sans-serif'; c.textAlign='center'; c.textBaseline='alphabetic'; c.lineWidth=4; c.strokeStyle='#fff'; var ty=Math.max(Math.round(17*sc*pop*me.s)+3,x.y-k*28); c.strokeText(x.txt,x.x,ty); c.fillStyle=x.col; c.fillText(x.txt,x.x,ty); });
  c.globalAlpha=1; c.restore();
  if(this.flash>0){ c.fillStyle='rgba(255,255,255,'+(this.flash*.7)+')'; c.fillRect(0,0,w,h); }
};
Arena.prototype.pickAt=function(px,py){ var L=this.lay(), best=-1, bd=1e9; L.forEach(function(l,i){ if(!l) return; var dx=l.x-px, dy=(l.y-45*l.s)-py, d=Math.sqrt(dx*dx+dy*dy*.6); if(d<bd){ bd=d; best=i; } }); return bd<70?best:-1; };
function rr(c,x,y,w,h,r){ w=Math.max(0,w); r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }

/* ---------- 出題 ---------- */
var POOLC={};
function poolOf(lv){ if(POOLC[lv]) return POOLC[lv];
  var rg=lv==='easy'?[1,3]:lv==='mid'?[3,5]:lv==='hard'?[5,6]:[1,6], main=[], der=[];
  var QZ=window.__qz;
  D.words.forEach(function(w){ if(w.pr||!/^[a-z][a-z\-]*$/.test(w.l)||w.l.length<3) return; if(QZ?!QZ.qfit(w,'mc'):!w.gl) return;
    if(typeof w.lv==='number'&&w.lv>=rg[0]&&w.lv<=rg[1]) main.push(w);
    else if(lv!=='easy'&&!(typeof w.lv==='number'&&w.lv>0)&&w.dlv&&w.dlv>=rg[0]&&w.dlv<=rg[1]+1) der.push(w); });
  return (POOLC[lv]={m:main,d:der});
}
function glossOld(w){ var g=String(w.gl||zhOne(w)||'').replace(/^[a-z]+\.\s*/,'').replace(/[（(][^）)]*[）)]/g,'').split(/[；;，,]/)[0].trim(); var p=g.split('、').filter(Boolean); var out=p[0]||g; if(p[1]&&(out+'、'+p[1]).length<=9) out+='、'+p[1]; return out.slice(0,12); }
function glossOf(w){ try{ if(window.__qz){ var q=__qz.opt(w); if(q) return q; } }catch(_){} return glossOld(w); }
function lvNum(w){ return typeof w.lv==='number'&&w.lv>0?w.lv:(w.dlv||4); }
function dirOf(qt){ return qt==='e2c'?0:qt==='c2e'?1:qt==='spell'?2:qt==='e2ct'?3:(Math.random()<.6?0:1); }
function genQs(lv,n,qt){
  var P=poolOf(lv), used={}, out=[], all=P.m.concat(P.d), guard=0;
  var hotSet={}; ((G&&G.hot)||[]).forEach(function(l){ hotSet[l]=1; }); var hot=all.filter(function(w){ return hotSet[w.l]===1; });
  var fromHot=function(){ return hot.length>0&&Math.random()<.3; };
  var pl=WQ&&WQ.plan(qt,n), wids=pl&&window.__wa?__wa.pick(WQ.WK.indexOf(qt)>=0?[qt]:null,pl.filter(function(d){ return d===4; }).length,lv):[], wi=0;
  while(out.length<n&&guard++<n*(pl?60:6)){
    if(pl&&pl[out.length]>8){ var qp=window.__phb&&__phb.gen(pl[out.length],lv,used); if(qp){ out.push(qp); used[qp[0]]=1; } else pl[out.length]=0; continue; }
    if(pl&&pl[out.length]>3){ var d9=pl[out.length], w9=null, q9=null; if(d9===4){ q9=WQ.gen(4,null,null,wids[wi++]); if(!q9) pl[out.length]=0; } else { w9=pick(fromHot()?hot:P.d.length&&Math.random()<.2?P.d:P.m); if(used[w9.l]||!glossOf(w9)||(window.__qz&&!__qz.qfit(w9,'mc'))) continue; q9=WQ.gen(d9,w9,all); if(!q9&&guard>n*50) pl[out.length]=0; } if(q9){ out.push(q9); if(w9) used[w9.l]=1; if(d9===6) q9[1].forEach(function(l){ used[l]=1; }); } continue; }
    var dir=pl?pl[out.length]:dirOf(qt), src=fromHot()?hot:(P.d.length&&Math.random()<(lv==='mix'?.25:.15))?P.d:P.m, w=null, tries=0;
    while(tries++<60){ var c=pick(src); if(used[c.l]||!glossOf(c)) continue; if(dir===2&&(c.l.length>12||c.l.indexOf('-')>=0)) continue; if(window.__qz&&!__qz.qfit(c,dir===2?'spell':dir===1?'c2e':'e2c')) continue; w=c; break; } if(!w) continue;
    if(dir>=2){ used[w.l]=1; out.push([w.l,0,dir]); continue; }
    var pos=(w.pos||'')[0], g0=glossOf(w), ds=[], seenG={}; seenG[g0]=1; tries=0;
    if(window.__qz){ try{ var dq=__qz.dist(w,all,3).filter(function(x){ return glossOf(x); }); if(dq.length>=3){ out.push([w.l,shuffle([w.l].concat(dq.slice(0,3).map(function(x){ return x.l; }))),dir]); used[w.l]=1; continue; } }catch(_){} }
    while(ds.length<3&&tries++<400){ var x=pick(all); if(x.l===w.l||ds.indexOf(x.l)>=0) continue; var gx=glossOf(x); if(!gx||seenG[gx]) continue; if(tries<250&&((x.pos||'')[0]!==pos||Math.abs(lvNum(x)-lvNum(w))>1)) continue; if(x.l.slice(0,4)===w.l.slice(0,4)&&tries<300) continue; seenG[gx]=1; ds.push(x.l); }
    if(ds.length<3) continue; used[w.l]=1;
    out.push([w.l,shuffle([w.l].concat(ds)),dir]);
  }
  return out;
}
function sanitizeQs(qs,n){ if(!Array.isArray(qs)) return []; return qs.slice(0,n||20).map(function(q){ if(!Array.isArray(q)) return null; var a=String(q[0]), d=q[2]|0; if(d>3) return WQ?WQ.check(q):null; if(!D.byL.has(a)||d<0||d>3) return null; if(d>=2) return [a,0,d]; if(!Array.isArray(q[1])) return null; var o=q[1].slice(0,4).map(String); if(o.length!==4||o.indexOf(a)<0||!o.every(function(x){ return D.byL.has(x); })) return null; return [a,o,d]; }).filter(Boolean); }
function isCrit(i){ return i%4===3; }
function cbMul(cb){ return cb>=5?1.2:cb>=3?1.1:1; }
function powOf(ok,ms,QTm,cb,crit){ if(!ok) return 0; var sp=Math.max(0,1-ms/QTm); return Math.round((12+12*sp)*cbMul(cb)*(crit?2:1)); }

/* ---------- 判斷打字答案 ---------- */
function judgeSpell(w,txt){ var a=String(txt||'').trim().toLowerCase().replace(/\s+/g,' '); return !!a&&a===w.l; }
function zhList(w){ var out=[]; (w.zh||[]).forEach(function(z){ (z[1]||[]).forEach(function(m){ out.push(m); }); }); (w.tw||[]).forEach(function(t){ out.push(t[1]); }); if(w.gl) out.push(w.gl);
  var r=[]; out.forEach(function(s){ String(s||'').replace(/[（(][^）)]*[）)]/g,'').replace(/\[[^\]]*\]/g,'').replace(/\b[a-z]+\.\s*/g,'').split(/[，,、；;／\/]/).forEach(function(x){ x=x.trim(); if(x) r.push(x); }); }); return r; }
function zhNorm(s){ return String(s||'').replace(/[\s，,。.、；;！!？?（）()「」『』…\-~～：:的地得]/g,''); }
function judgeZhLocal(w,txt){
  var a=zhNorm(txt); if(!a||!/[\u3400-\u9fff]/.test(a)) return 0;
  var L=zhList(w);
  for(var i=0;i<L.length;i++){ var b=zhNorm(L[i]); if(!b) continue;
    if(a===b) return 1; if(a.length>=2&&b.indexOf(a)>=0) return 1; if(b.length>=2&&a.indexOf(b)>=0) return 1;
    var com=0; for(var k=0;k<a.length;k++) if(b.indexOf(a[k])>=0) com++; if(b.length>=2&&com>=2&&com/Math.max(a.length,b.length)>=.6) return 1; }
  return -1;
}
function judgeZh(w,txt){
  var loc=judgeZhLocal(w,txt); if(loc===1) return Promise.resolve({ok:true,by:'match'}); if(loc===0) return Promise.resolve({ok:false,by:'empty'});
  var to=new Promise(function(r){ setTimeout(function(){ r(null); },7000); });
  return Promise.resolve().then(function(){ return typeof getSample==='function'?getSample():null; }).then(function(fn){
    if(!fn) return {ok:false,by:'noai'};
    var p='你是英文老師，判斷學生寫的中文意思對不對。意思大致正確、同義、或只是錯字都算對；完全不同的意思算錯。\n英文單字：'+w.w+'\n參考意思：'+zhList(w).slice(0,10).join('、')+'\n學生寫：'+String(txt).slice(0,30)+'\n只回答一個字：對 或 錯';
    return Promise.race([Promise.resolve(fn(p,{modelTier:'quick'})).then(function(r){ var t=String(r&&r.text||'').trim(); return {ok:/^\s*(對|正確|yes|是)/i.test(t)||(t.indexOf('對')>=0&&!/錯|不對/.test(t)),by:'ai'}; }),to.then(function(){ return {ok:false,by:'timeout'}; })]);
  }).catch(function(){ return {ok:false,by:'err'}; });
}

/* ---------- 排行榜（共用資料庫 wyboard/<uid>-<profile>） ---------- */
var KEYRE=/^(tug|brawl|team|hoop|volley)\.(phr|phz|phe|php|mix|e2c|c2e|spell|e2ct|cloze|match|judge|order|fun|wr|up|wf|pt|lk|cl|all)$/;
function cleanMap(m){ var o={}; if(m&&typeof m==='object') Object.keys(m).slice(0,60).forEach(function(k){ if(KEYRE.test(k)){ var v=Math.floor(+m[k]); if(v>0&&v<100000) o[k]=v; } }); return o; }
function mergeMax(a,b){ var o=Object.assign({},a||{}); for(var k in b) o[k]=Math.max(o[k]|0,b[k]|0); return o; }
var BOARD={rows:null,loading:false,noWrite:false,written:{},err:false};
function cloud(){ return typeof Store!=='undefined'&&Store.mode==='cloud'&&Store.db&&Store.uid; }
function docIdFor(uid,pid){ return String(uid+'-'+pid).replace(/[\/\s.#$\[\]]/g,'_').slice(0,120); }
/* 12-21c 防竄改：每人一份 wyboard2/<自己的uid>，裡面 p[<帳號>]（平台規則只讓本人寫）；舊路徑 wyboard/ 只讀作備援。
   不再替別人寫（以前會把大廳裡別人 presence 帶的戰績寫進他的文件，現在別人的戰績只能由本人寫） */
function pkey(pid){ return String(pid).replace(/[\/\s.#$\[\]]/g,'_').slice(0,60); }
/* 常錯的字：自己的前 80 個（不熟／學習中、答錯多的在前） */
function myMiss(){ var out=[]; try{ Object.keys(Store.rec).forEach(function(l){ var r=Store.rec[l]; if(!r||!r[0]||!D.byL.has(l)||!window.__mastery) return; var t=__mastery.tier(l); if(t!=='weak'&&t!=='learn') return; var x=r[3]|0; if(!x&&t!=='weak') return; out.push([l,x*2+(t==='weak'?2:1)]); }); }catch(_){}
  return out.sort(function(a,b){ return b[1]-a[1]; }).slice(0,80).map(function(a){ return a[0]; }); }
function withMiss(o,k){ var m=Object.assign({},o&&o.miss&&typeof o.miss==='object'?o.miss:{}), w=myMiss(); if(w.length) m[k]={n:myName(),w:w,ts:now()}; else delete m[k]; return m; }
/* 同一份文件的寫入排隊，免得互相蓋掉 */
function boardQ(f){ return (BOARD.q=(BOARD.q||Promise.resolve()).then(f,f)); }
BOARD.pushMiss=function(){ if(!cloud()||BOARD.noWrite) return Promise.resolve(); return boardQ(function(){ var ref=Store.db.doc('wyboard2/'+Store.uid), k=pkey(pidv()), w=myMiss(); if(!w.length) return; return Promise.resolve(ref.get()).then(function(s){ var o=s&&s.exists&&s.data?s.data():null, e=o&&o.miss&&o.miss[k]; if(e&&String(e.w)===String(w)&&now()-e.ts<864e5*3) return; return ref.set({p:(o&&o.p)||{},miss:withMiss(o,k),ts:now()}); }).catch(function(e){ console.warn('wyboard miss',e&&e.message); }); }); };
BOARD.loadMiss=function(){ if(!cloud()||now()-(BOARD.missAt||0)<3e5) return; BOARD.missAt=now(); BOARD.pushMiss().then(function(){ return Store.db.collection('wyboard2').get(); }).then(function(snap){ var out=[], me=Store.uid, mk=pkey(pidv());
    var f=function(d){ var x=d&&d.data?d.data():d; if(!x||!x.miss||typeof x.miss!=='object') return; Object.keys(x.miss).slice(0,20).forEach(function(k){ var y=x.miss[k]; if((d.id===me&&k===mk)||!y||!Array.isArray(y.w)||!(now()-y.ts<864e5*30)) return; out.push({n:cleanName(y.n),w:y.w.slice(0,80).map(String)}); }); };
    if(snap&&snap.docs) snap.docs.forEach(f); else if(snap&&snap.forEach) snap.forEach(f); BOARD.miss=out; }).catch(function(){ BOARD.missAt=0; }); };
setTimeout(function(){ try{ BOARD.pushMiss(); }catch(_){} },25000);
/* 開場挑 30 個常錯字：自己的最重，房裡的人其次，其他人再其次；最近 3 場考過的先不挑 */
function hotList(){ try{ var sc={}, P=poolOf(G.lv), ok={}, recent={}, names={};
    P.m.concat(P.d).forEach(function(w){ ok[w.l]=1; });
    HIST().slice(0,3).forEach(function(h){ (h.it||[]).forEach(function(x){ recent[x[0]]=1; }); });
    (G.seats||[]).forEach(function(s,i){ if(!s.bot&&i!==G.mySeat) names[s.n]=1; });
    var add=function(list,v){ list.forEach(function(l){ if(ok[l]===1&&!recent[l]) sc[l]=(sc[l]||0)+v; }); };
    add(myMiss(),2); (BOARD.miss||[]).forEach(function(r){ add(r.w,names[r.n]?1.5:.7); });
    return Object.keys(sc).map(function(l){ return [l,Math.pow(Math.random(),1/sc[l])]; }).sort(function(a,b){ return b[1]-a[1]; }).slice(0,30).map(function(a){ return a[0]; });
  }catch(e){ console.warn('hot',e); return []; } }
function cleanHot(a){ return Array.isArray(a)?a.slice(0,30).map(String).filter(function(l){ return D.byL.has(l); }):[]; }
BOARD.write=function(id,d){ if(!cloud()||BOARD.noWrite) return Promise.resolve(); var ref=Store.db.doc('wyboard2/'+Store.uid), k=pkey(pidv());
  return boardQ(function(){ return Promise.resolve(ref.get()).then(function(s){ var o=s&&s.exists&&s.data?s.data():null, p=(o&&o.p&&typeof o.p==='object')?Object.assign({},o.p):{}, e=p[k]; if(e&&typeof e==='object'){ d.w=mergeMax(cleanMap(e.w),d.w); d.l=mergeMax(cleanMap(e.l),d.l); d.hs=mergeMax(cleanHs(e.hs),d.hs); } p[k]=d; return ref.set({p:p,miss:withMiss(o,k),ts:now()}); }).catch(function(e){ BOARD.noWrite=true; console.warn('wyboard',e&&e.message); }); }); };
BOARD.pushMine=function(){ if(!cloud()) return; var o=REC(); var hs=HS(); if(!sum(o.w)&&!sum(o.l)&&!sum(hs)) return; BOARD.write(docIdFor(Store.uid,pidv()),{n:myName(),av:ME.av,w:cleanMap(o.w),l:cleanMap(o.l),hs:hs,ts:now()}); };
BOARD.pullMine=function(){ if(!cloud()||BOARD.pulled===pidv()) return; BOARD.pulled=pidv(); var k=pkey(pidv());
  Promise.resolve(Store.db.doc('wyboard2/'+Store.uid).get()).then(function(s){ var o=s&&s.exists&&s.data?s.data():null; var e=o&&o.p&&o.p[k]; if(e) return e; return Promise.resolve(Store.db.doc('wyboard/'+docIdFor(Store.uid,pidv())).get()).then(function(s2){ return s2&&s2.exists&&s2.data?s2.data():null; }); }).then(function(o){ if(!o) return; if(prefAv()==null&&ls('vocab.wy.avd.'+pidv(),0)&&typeof o.av==='number'){ ME.av=o.av; if(curHash==='battle'&&VIEW==='lobby') render(); } var r=REC(); r.w=mergeMax(r.w,cleanMap(o.w)); r.l=mergeMax(r.l,cleanMap(o.l)); lss(recKey(),r); var hc=cleanHs(o.hs); if(sum(hc)) lss(hsKey(),mergeMax(HS(),hc)); }).catch(function(){}); };
BOARD.fromLobby=function(){};
BOARD.load=function(){ if(!cloud()){ BOARD.rows=null; return Promise.resolve(); } BOARD.loading=true; BOARD.err=false;
  var T=function(p){ return Promise.race([Promise.resolve(p),new Promise(function(_,j){ setTimeout(function(){ j(new Error('timeout')); },10000); })]); };
  return T(Store.db.collection('wyboard2').get()).then(function(snap){
    var out=[], uids=[], seen={}; var f=function(d){ var x=d&&d.data?d.data():d, u=d.id||''; if(!x||!x.p||typeof x.p!=='object') return; if(Object.keys(x.p).length) uids.push(u); Object.keys(x.p).slice(0,20).forEach(function(k){ var y=x.p[k]; if(!y||typeof y!=='object') return; var id=docIdFor(u,k); seen[id]=1; out.push({id:id,n:cleanName(y.n),av:avFix(y.av),w:cleanMap(y.w),l:cleanMap(y.l),hs:cleanHs(y.hs)}); }); };
    if(snap&&snap.docs) snap.docs.forEach(f); else if(snap&&snap.forEach) snap.forEach(f);
    return T(Store.db.collection('wyboard').get()).then(function(sn){ var g=function(d){ var x=d&&d.data?d.data():d, id=d.id||''; if(!x||seen[id]) return; for(var i=0;i<uids.length;i++){ if(id.indexOf(uids[i]+'-')===0) return; } out.push({id:id,n:cleanName(x.n),av:avFix(x.av),w:cleanMap(x.w),l:cleanMap(x.l)}); }; if(sn&&sn.docs) sn.docs.forEach(g); else if(sn&&sn.forEach) sn.forEach(g); },function(){}).then(function(){ BOARD.rows=out; });
  }).catch(function(){ BOARD.err=true; }).then(function(){ BOARD.loading=false; }); };

/* ---------- 連線 ---------- */
var NET={room:null,state:'idle',lobby:[],conn:false};
function initRoom(){
  if(NET.state!=='idle') return; NET.state='wait';
  var cl=window.claude; if(!cl||typeof cl.use!=='function'){ NET.state='none'; paintLobbyList(); return; }
  cl.use('room').then(function(r){
    if(!r){ NET.state='none'; paintLobbyList(); return; }
    NET.room=r; NET.state='ok'; NET.updAt=now();
    try{ r.onPeers(function(ch){ NET.lobby=ch.peers; NET.updAt=now(); paintLobbyList(); try{ BOARD.fromLobby(ch.peers); }catch(_){} }, function(){ NET.state='none'; paintLobbyList(); }); }catch(e){ NET.state='none'; }
    try{ r.onConnection(function(c){ NET.conn=c; }); }catch(_){}
    lobbyPresence(); paintLobbyList();
  }).catch(function(){ NET.state='none'; paintLobbyList(); });
}
function inBattle(){ return curHash==='battle'||!!(G&&G.mode==='net'); }
function lobbyPresence(){ if(!NET.room) return; var o=REC(), p={n:myName(),av:ME.av,pid:pidv().slice(0,40),rec:{w:cleanMap(o.w),l:cleanMap(o.l)}};
  if(G&&G.mode==='net'&&G.role==='h'&&G.code){ var cap=GAMES[G.game][3], playing=G.st==='cd'||G.st==='q'||G.st==='rv'; var cs=playing?G.seats.filter(function(s){ return !s.left; }):candSeats(); if(G.game==='volley') cs=cs.filter(function(s){ return !s.bot; }); p.r={c:G.code,lv:G.lv,g:G.game,qt:G.qt,n:cs.length,cap:cap,st:playing?'play':(cs.length>=cap?'full':'open')}; }
  try{ NET.room.presence({wy:inBattle()?p:null}).catch(function(){}); }catch(_){} }
function cleanName(x){ return String(x==null?'':x).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,'').slice(0,12)||'玩家'; }
function openRooms(){ var out=[]; (NET.lobby||[]).forEach(function(p){ var w=p.presence&&p.presence.wy; if(!w||!w.r||p.sameTab) return; var c=String(w.r.c||''); if(!/^\d{3}$/.test(c)) return;
  out.push({code:c,n:cleanName(w.n),av:avFix(w.av),lv:LV[w.r.lv]?w.r.lv:'mix',g:GAMES[w.r.g]?w.r.g:'brawl',qt:QTS[w.r.qt]?w.r.qt:'mix',cnt:clamp(w.r.n|0,1,8),cap:clamp(w.r.cap|0,2,8),st:w.r.st==='play'?'play':w.r.st==='full'?'full':'open',me:p.isMe}); });
  out.sort(function(a,b){ return ((a.st!=='open')-(b.st!=='open'))||a.code.localeCompare(b.code); }); return out; }
function onlineHere(){ return (NET.lobby||[]).filter(function(p){ return p.presence&&p.presence.wy; }); }

/* ---------- 題目防漏答案 ---------- */
function mask(txt,ws){ try{ return window.__maskAns?__maskAns(txt,ws):txt; }catch(_){ return txt; } }

/* ---------- 遊戲狀態 ---------- */
var G=null, VIEW='lobby', TIMER=null, SC=null, SCP=null, HV=null;
function newG(o){ var g=Object.assign({mode:'net',role:'h',code:null,nr:null,myPeer:null,game:ME.game,qt:ME.qt,lv:ME.lv,gid:0,st:'wait',qs:[],q:-1,rs:[],seats:[],bots:[],mySeat:0,pos:0,hp:[],cb:[],dmg:[],koAt:[],ans:{},tgt:-1,pinfo:{},first:{},seen:{},rdMe:false,endR:null,rvDur:2700,myTxt:{},recd:{},tmPref:-1,tmN:0,tmMap:{},tmDone:{},swDone:{},saDone:{},swReq:null},o||{}); if((g.game==='hoop'||g.game==='volley')&&HQT.indexOf(g.qt)<0) g.qt='mix'; return g; }
function isArena(){ return G&&arenaG(G.game); }
function seatOn(i){ var s=G.seats[i]; return !!s&&!s.left; }
function alive(i){ if(!seatOn(i)) return false; return !arenaG(G.game)||(G.hp[i]|0)>0; }
function canAnswer(i){ return seatOn(i); }
function curDir(){ var it=G.qs[G.q]; return it?it[2]:0; }
function teamOf(i){ var s=G.seats[i]; return s&&s.tm===1?1:0; }
function E0(){ return [0,0,-1,0,-1,0,0,0,0,-1,0,0]; }
function hostState(){ if(hoopOn()) return hoopState(); if(volOn()) return volState(); var q=G.q, A=G.ans[q]||{}, lq=G.rs.length-1;
  return {role:'h',v:G.game==='team'?4:3,n:myName(),av:ME.av,game:G.game,qt:G.qt,lv:G.lv,gid:G.gid,st:G.st,
    seats:G.seats.map(function(s){ return [s.peer||s.id||'',s.n,s.av,s.left?1:0,s.bot?1:0,s.tm===1?1:0]; }),sq:G.swReq?[G.swReq.from,G.swReq.to]:null,
    qs:G.st==='wait'?null:G.qs,q:q,lq:lq,lr:lq>=0?G.rs[lq]:null,hb:G.hb||null,pos:G.pos,hp:G.hp,cb:G.cb,dm:G.dmg,
    fo:G.fAt&&G.fAt.q===G.q?Math.round(G.fAt.t-G.qAt):-1,ha:G.seats.map(function(_,i){ return A[i]?'1':'0'; }).join(''),rd:G.rdMe?1:0,end:G.endR,du:G.rvDur}; }
function publish(extra){ if(!G||G.mode!=='net'||!G.nr) return; var st=G.role==='h'?hostState():{role:'g',v:3,n:myName(),av:ME.av,rd:G.rdMe?1:0,gid:G.gid,a:G.lastA||null,tg:G.tgt,tm:G.tmPref,tn:G.tmN||0,sw:G.sw||null,sa:G.sa||null}; if(G.role==='g'&&hoopOn()) st.ho=hoopMine(); if(G.role==='g'&&volOn()) st.va=G.lastV||null;
  if(extra) Object.assign(st,extra);
  try{ G.nr.presence({wy:st}).catch(function(e){ console.warn('presence',e&&e.message); }); }catch(_){} }
function startTimer(){ stopTimer(); TIMER=setInterval(tick,120); }
function stopTimer(){ if(TIMER) clearInterval(TIMER); TIMER=null; }

function createRoom(){
  if(NET.state!=='ok'){ toast(NET.state==='wait'?'連線中，再等一下':'網頁版沒有連線對戰，先跟電腦玩吧'); return; }
  var used={}; openRooms().forEach(function(r){ used[r.code]=1; }); var code, k=0; do{ code=String(100+Math.floor(Math.random()*900)); }while(used[code]&&k++<50);
  enterRoom(code,'h');
}
function joinRoom(code){ code=String(code||''); if(!/^\d{3}$/.test(code)){ toast('房號是三位數字'); return; }
  if(NET.state!=='ok'){ toast(NET.state==='wait'?'連線中，再等一下':'網頁版沒有連線對戰'); return; } enterRoom(code,'g'); }
function enterRoom(code,role){
  leaveGame(true);
  G=newG({mode:'net',role:role,code:code,joining:true,t0:now()});
  G.seats=[{peer:null,n:myName(),av:ME.av,tm:0}];
  VIEW='room'; render();
  NET.room.join('wy-'+code).then(function(nr){
    if(!G||G.code!==code){ try{ nr.leave(); }catch(_){} return; }
    G.nr=nr; G.joining=false;
    G.unp=nr.onPeers(function(ch){ onRoomPeers(ch.peers); }, function(){ if(G&&G.nr===nr) roomLost(); });
    publish(); lobbyPresence(); refreshRoom();
    setTimeout(function(){ if(G&&G.nr===nr&&G.role==='h'){ var other=nr.peers().filter(function(p){ return !p.sameTab&&p.presence&&p.presence.wy&&p.presence.wy.role==='h'&&!p.presence.wy.bye; }); if(other.length&&G.st==='wait'&&G.seats.length<2){ toast('這個房號剛好有人用，換一個'); leaveGame(); createRoom(); } } },1600);
    if(role==='g') setTimeout(function(){ if(G&&G.nr===nr&&!G.hs){ toast('房號 '+code+' 沒有人，確認一下號碼'); leaveGame(); VIEW='lobby'; render(); } },6000);
  }).catch(function(){ toast('進不了房間，再試一次'); G=null; VIEW='lobby'; render(); });
  startTimer();
}
/* 電腦練習場：跟房間同一個畫面，只是全部在自己手機上跑 */
function enterLocal(){
  leaveGame(true);
  G=newG({mode:'bot',role:'h',code:null,rdMe:true});
  G.seats=[{peer:null,n:myName(),av:ME.av,tm:0}];
  var nb=G.game==='tug'?1:G.game==='hoop'?clamp(ME.bots|0,0,3):G.game==='volley'?3:clamp(ME.bots|0,1,7); for(var i=0;i<nb;i++) addBot(true);
  hostSeats(); VIEW='room'; startTimer(); render(); window.scrollTo(0,0);
}
function addBot(quiet){ var cap=GAMES[G.game][3], have=G.mode==='bot'?G.seats.length:candSeats().length; if(have>=cap){ if(!quiet) toast('人數滿了'); return; }
  var used=G.seats.map(function(s){ return WYC.idOf(s.av); }).concat(G.bots.map(function(b){ return b.av; })), av, k=0; do{ av=(hash(pidv())+3+k*7)%WYC.LIST.length; }while(used.indexOf(av)>=0&&k++<40); /* 電腦也固定：同一個帳號每次都是同一群 */
  var b={n:'電腦'+WYC.LIST[av].n,av:av,bot:1,id:'b'+now()+Math.floor(Math.random()*999)}; G.bots.push(b); if(G.mode==='bot') G.seats.push(b); }
function delBot(){ if(!G.bots.length) return; var b=G.bots.pop(); G.seats=G.seats.filter(function(s){ return s!==b&&s.id!==b.id; }); }
function roomLost(){ if(!G) return; if(hoopOn()&&(G.st==='cd'||G.st==='q')){ G.hostGone=G.gone=true; toast('連線中斷，這場可以繼續投完'); return; } if(G.st==='end'){ G.gone=true; paintEnd(); return; } if(G.st==='cd'||G.st==='q'||G.st==='rv'){ G.st='end'; G.endR={r:G.seats.map(function(_,i){ return i; }),why:'lost'}; finish(true); return; } toast('房間連線中斷'); leaveGame(); VIEW='lobby'; render(); }
function onRoomPeers(peers){
  if(!G||G.mode!=='net') return; var t=now();
  peers.forEach(function(p){ if(p.sameTab){ G.myPeer=p.peer; return; } var w=p.presence&&p.presence.wy; if(w&&w.bye){ G.seen[p.peer]=0; if(G.pinfo[p.peer]){ G.pinfo[p.peer].bye=1; if(w.sur) G.pinfo[p.peer].sur=1; } if(w.sur&&w.role==='h') G.hostSur=true; return; } G.seen[p.peer]=t; if(!G.first[p.peer]) G.first[p.peer]=t; if(w) G.pinfo[p.peer]={role:w.role,n:cleanName(w.n),av:avFix(w.av),rd:!!w.rd,gid:w.gid|0,a:w.a,tg:w.tg,tm:w.tm===0||w.tm===1?w.tm:-1,tn:+w.tn||0,sw:Array.isArray(w.sw)?w.sw:null,sa:Array.isArray(w.sa)?w.sa:null,ho:Array.isArray(w.ho)?w.ho:null,va:Array.isArray(w.va)?w.va:null,hs:w.role==='h'?w:null}; });
  if(hoopOn()&&G.hoop) hoopSync();
  if(G.role==='h'){
    if(G.seats[0]) G.seats[0].peer=G.myPeer;
    if(G.st==='wait') hostSeats();
    G.seats.forEach(function(s,i){ if(i===0||s.bot) return; var pi=G.pinfo[s.peer]; if(pi){ s.n=pi.n; s.av=pi.av; } if(pi&&pi.bye&&!s.left&&G.st!=='wait'&&G.st!=='end') seatLeft(i); });
    if(G.st==='q'){ var A=G.ans[G.q]||(G.ans[G.q]={}); G.seats.forEach(function(s,i){ if(i===0||s.bot||A[i]||!canAnswer(i)) return; var pi=G.pinfo[s.peer], a=pi&&pi.a; if(a&&a.length>=5&&(a[0]|0)===G.gid&&(a[1]|0)===G.q){ A[i]={ok:!!a[2],ms:clamp(+a[3]||0,0,qtime(curDir())),pick:clamp(a[4]|0,-1,3)}; paintOpState(); } }); }
    if(tmG()&&(G.st==='wait'||G.st==='end')) Object.keys(G.pinfo).forEach(function(pk){ var pi=G.pinfo[pk]; if(pi.role!=='g'||pi.bye) return;
      if(pi.tn&&pi.tn!==G.tmDone[pk]){ G.tmDone[pk]=pi.tn; if(pi.tm===0||pi.tm===1) hostMove(pk,pi.tm); }
      if(pi.sw&&pi.sw[1]!==G.swDone[pk]){ G.swDone[pk]=pi.sw[1]; hostReq(pk,String(pi.sw[0])); }
      if(pi.sa&&pi.sa[1]!==G.saDone[pk]){ G.saDone[pk]=pi.sa[1]; if(G.swReq&&G.swReq.from===String(pi.sa[0])&&G.swReq.to===pk) hostSwap(G.swReq.from,pk); } });
    if(!(hoopOn()&&(G.st==='cd'||G.st==='q'))&&!volLive()){ publish(); lobbyPresence(); } refreshRoom(); if(G.st==='end') paintEndBtns();
  } else {
    var h=null, bye=false; peers.forEach(function(p){ var w=!p.sameTab&&p.presence&&p.presence.wy; if(w&&w.role==='h'){ if(w.bye) bye=true; else h=p; } });
    if(h){ G.hostPeer=h.peer; applyHost(h.presence.wy); }
    else if(bye&&!G.hostGone) hostLeft();
  }
}
/* 房間裡誰坐哪：房主＋玩家（先來先坐）＋電腦補位；組隊照喜好分邊，人數平均 */
function candSeats(){
  if(G.mode==='bot') return G.seats;
  var cap=GAMES[G.game][3], me={peer:G.myPeer,n:myName(),av:ME.av};
  var cur=G.seats.slice(1).filter(function(s){ return !s.bot&&!s.left&&G.pinfo[s.peer]&&!G.pinfo[s.peer].bye&&now()-(G.seen[s.peer]||0)<4500; }).map(function(s){ return s.peer; });
  var gs=Object.keys(G.pinfo).filter(function(p){ return G.pinfo[p].role==='g'&&!G.pinfo[p].bye&&now()-(G.seen[p]||0)<4500; }).sort(function(a,b){ return G.first[a]-G.first[b]; });
  var order=cur.concat(gs.filter(function(p){ return cur.indexOf(p)<0; })).slice(0,cap-1);
  var out=[me].concat(order.map(function(p){ var pi=G.pinfo[p]; return {peer:p,n:pi.n,av:pi.av}; }));
  G.bots.forEach(function(b){ if(out.length<cap) out.push(b); });
  return out;
}
/* 隊伍：座位固定在自己的隊，新來的補人少的那隊；要換隊只能在換了仍平衡（差 ≤1）時直接過去，否則要向對面請求互換 */
function skey(s,i){ return s.peer||s.id||(i===0?'host':''); }
function teamUp(S){ if(!tmG()){ S.forEach(function(s){ s.tm=0; }); return S; }
  var half=GAMES[G.game][3]/2, cnt=[0,0]; G.tmMap=G.tmMap||{};
  S.forEach(function(s,i){ var m=G.tmMap[skey(s,i)]; s.tm=-1; if((m===0||m===1)&&cnt[m]<half){ s.tm=m; cnt[m]++; } });
  S.forEach(function(s,i){ if(s.tm<0){ var p=cnt[0]<=cnt[1]?0:1; s.tm=p; cnt[p]++; G.tmMap[skey(s,i)]=p; } });
  return S; }
function teamCnt(S){ var c=[0,0]; S.forEach(function(s){ c[s.tm===1?1:0]++; }); return c; }
function canMoveTo(S,mi,t){ var c=teamCnt(S), f=S[mi].tm===1?1:0; if(f===t) return false; c[f]--; c[t]++; return c[t]<=GAMES[G.game][3]/2&&Math.abs(c[0]-c[1])<=1; }
function hostMove(key,t){ if(!G||G.role!=='h'||(G.st!=='wait'&&G.st!=='end')) return false; var S=G.seats, mi=-1; S.forEach(function(s,i){ if(skey(s,i)===key) mi=i; }); if(mi<0||!canMoveTo(S,mi,t)) return false; G.tmMap[key]=t; if(G.st==='end') G.st='wait'; hostSeats(); G.swReq=null; publish(); G.prevSig=null; refreshRoom(); return true; }
function hostSwap(a,b){ var S=G.seats, ia=-1, ib=-1; S.forEach(function(s,i){ var k=skey(s,i); if(k===a) ia=i; if(k===b) ib=i; }); if(ia<0||ib<0||S[ia].tm===S[ib].tm) return; var t=S[ia].tm; G.tmMap[a]=S[ib].tm; G.tmMap[b]=t; G.swReq=null; if(G.st==='end') G.st='wait'; hostSeats(); publish(); SFX.tap(); G.prevSig=null; refreshRoom(); }
function hostReq(from,to){ if(!G||G.role!=='h') return; var S=G.seats, fs=null, ts=null, ti=-1; S.forEach(function(s,i){ var k=skey(s,i); if(k===from) fs=s; if(k===to){ ts=s; ti=i; } }); if(!fs||!ts||fs.tm===ts.tm) return;
  if(ts.bot){ hostSwap(from,to); return; }
  G.swReq={from:from,to:to,t:now()}; publish(); if(to===skey(S[0],0)) askSwap(from); else toast('📨 '+ts.n); }
function askSwap(fromKey){ var f=G.seats.filter(function(s,i){ return skey(s,i)===fromKey; })[0]; if(!f) return; ask('🔁',f.n+' 想跟你換隊','換','不換',function(){ if(!G) return; if(G.role==='h'){ if(G.swReq&&G.swReq.from===fromKey) hostSwap(fromKey,G.swReq.to); } else { G.sa=[fromKey,now()]; publish(); } },false); }
function hostSeats(){ volFill(); var nw=teamUp(G.mode==='bot'?G.seats:candSeats()), before=G.seats.map(function(s){ return s.peer||s.id; }).join(); G.seats=nw; if(nw.map(function(s){ return s.peer||s.id; }).join()!==before&&nw.length>1&&VIEW==='room'){ SFX.tap(); buzz(30); } }
function seatLeft(i){ var s=G.seats[i]; if(!s||s.left) return; s.left=true; var sur=G.pinfo[s.peer]&&G.pinfo[s.peer].sur; toast((sur?'🏳️ ':'🚪 ')+s.n+(sur?' 投降':' 離開了')); if(sur) G.lastSur=s.n; if(volLive()){ volLeft(i); return; }
  if(G.st==='cd'||G.st==='q'||G.st==='rv'){ if(G.game==='tug'||over()){ endGame('left'); return; } }
  if(G.st==='wait'){ hostSeats(); }
  publish(); lobbyPresence(); refreshRoom(); paintOpState(); if(G.st==='end') paintEnd(); }
function over(){ if(G.game==='brawl') return G.seats.filter(function(_,k){ return alive(k); }).length<=1;
  if(G.game==='team'){ var a=teamOn(); return !a[0]||!a[1]; } return false; }
function teamOn(){ var a=[0,0]; G.seats.forEach(function(_,k){ if(seatOn(k)) a[teamOf(k)]++; }); return a; }
function hostLeft(){ G.hostGone=true; if(hoopOn()&&(G.st==='cd'||G.st==='q')){ if(G.seats[0]) G.seats[0].left=true; toast('房主離開了，這場可以繼續投完'); if(SC&&SC.setOp) SC.setOp(hoopOps()); hoopHud(); return; } if(G.hostSur) G.endR0='sur'; if(G.st==='cd'||G.st==='q'||G.st==='rv'){ G.st='end'; var rr=G.seats.map(function(_,i){ return i; }); if(G.hostSur){ rr=rr.slice(1).concat([0]); } G.endR={r:rr,why:G.hostSur?'sur':'hostleft',wt:G.hostSur&&tmG()?1-teamOf(0):-1}; finish(true); } else if(G.st==='end'){ toast('房主離開了'); paintEnd(); } else { toast('房主離開了'); leaveGame(); VIEW='lobby'; render(); } }

/* 房主（或電腦練習）開始 */
function participants(){ var S=G.mode==='bot'?G.seats:candSeats(); return S.filter(function(s,i){ if(i===0||s.bot) return true; var pi=G.pinfo[s.peer]; return pi&&pi.rd&&pi.gid===G.gid; }); }
function waitN(){ if(!G||G.mode!=='net') return 0; var n=0; candSeats().forEach(function(s,i){ if(i===0||s.bot) return; var pi=G.pinfo[s.peer]; if(!(pi&&pi.rd&&pi.gid===G.gid)) n++; }); return n; }
function minP(){ return hoopOn()&&G.mode==='bot'?1:2; }
function canStart(){ var P=participants(); if(P.length<minP()) return false; if(waitN()>0) return false; return true; }
function hostStart(){ volFill();
  var P=participants(); if(P.length<minP()||waitN()>0) return;
  if(G.game==='tug') P=P.slice(0,2);
  P=P.map(function(s){ return Object.assign({},s,{left:false}); });
  if(tmG()){ teamUp(P); var c=[0,0]; P.forEach(function(s){ c[s.tm]++; }); if(!c[0]||!c[1]){ P.forEach(function(s,i){ s.tm=i%2; }); } }
  else P.forEach(function(s){ s.tm=0; });
  G.seats=P; G.mySeat=0; G.hot=hotList();
  if(hoopOn()){ G.gid=(G.gid|0)+1; G.tgt=-1; hoopStart(); return; }
  if(volOn()){ G.gid=(G.gid|0)+1; G.tgt=-1; volStart(); return; }
  G.gid=(G.gid|0)+1; G.hoop=G.vb=null; G.qs=genQs(G.lv,nq(G.game),G.qt); G.q=-1; G.rs=[]; G.ans={}; G.myTxt={}; G.pos=0; G.hp=P.map(function(){ return HPMAX; }); G.hb=G.hp.slice(); G.cb=P.map(function(){ return 0; }); G.mc=P.map(function(){ return 0; }); G.dmg=P.map(function(){ return 0; }); G.ph=[]; G.koAt=P.map(function(){ return -1; }); G.endR=null; G.rdMe=false; G.tgt=-1; G.saved=false; G.recd={};
  P.forEach(function(s){ s.plan=null; });
  G.st='cd'; G.cdAt=now(); G.lastA=null; publish(); lobbyPresence(); enterGame();
}
function autoStart(){ if(G.mode!=='net'||!G.rdMe) return false; var S=candSeats(), hum=S.filter(function(s,i){ return i>0&&!s.bot; }); if(!hum.length) return false; for(var i=0;i<hum.length;i++){ var pi=G.pinfo[hum[i].peer]; if(!pi||!pi.rd||pi.gid!==G.gid) return false; } return S.length>=2; }
/* 節奏：有人（真人）先答完，其他人最多再等 3 秒；全部答完立刻結算 */
var FAST=3000;
function limitMs(){ var QTm=qtime(curDir()), off=-1; if(G.role==='h'){ if(G.fAt&&G.fAt.q===G.q) off=G.fAt.t-G.qAt; } else if(G.fLoc&&G.fLoc.q===G.q) off=G.fLoc.o; return off<0?QTm:Math.min(QTm,Math.max(1200,off+(curDir()>3&&WQ?WQ.FA[curDir()]:FAST))); }
function noteFirst(){ var A=G.ans[G.q]||{}, any=false; G.seats.forEach(function(s,i){ if(!s.bot&&A[i]&&A[i].ok===true) any=true; }); if(any&&!(G.fAt&&G.fAt.q===G.q)) G.fAt={q:G.q,t:now()}; }
function tick(){
  if(!G) return; var t=now();
  if(G.mode==='net'&&G.nr){ try{ G.nr.peers().forEach(function(p){ if(!p.sameTab&&!(p.presence&&p.presence.wy&&p.presence.wy.bye)) G.seen[p.peer]=t; }); }catch(_){} }
  if(G.role==='h'){
    if(G.mode==='net') G.seats.forEach(function(s,i){ if(i>0&&!s.bot&&!s.left&&s.peer&&t-(G.seen[s.peer]||G.t0||t)>4500) seatLeft(i); });
    if(G.swReq&&t-G.swReq.t>20000){ G.swReq=null; publish(); }
    if((G.st==='wait'||G.st==='end')&&autoStart()){ hostStart(); return; }
    if(hoopOn()&&(G.st==='cd'||G.st==='q')){ hoopTick(t); return; }
    if(volLive()){ volTick(t); return; }
    if(G.st==='cd'&&t-G.cdAt>=3400){ G.st='q'; G.q=0; G.qAt=t; publish(); showQ(); }
    else if(G.st==='q'){
      var dir=curDir(), QTm=qtime(dir), A=G.ans[G.q]||(G.ans[G.q]={});
      botThink(t); noteFirst(); var LM=limitMs();
      if(!A[0]&&alive(0)&&!G.pend&&t-G.qAt>LM) answer({ok:false,pick:-1,txt:''});
      var late=t-G.qAt>LM+(G.mode==='bot'?300:dir===3?9000:1200), all=true;
      G.seats.forEach(function(_,i){ if(alive(i)&&!A[i]) all=false; });
      if(all||late) resolve();
    }
    else if(G.st==='rv'&&t-G.rvAt>G.rvDur){
      var last=G.q>=G.qs.length-1;
      var koR=ropeG(G.game)&&Math.abs(G.pos)>=KO; if(koR||over()||last) endGame(koR?'ko':over()?(G.game==='team'?'left':'ko'):'time');
      else { G.q++; G.st='q'; G.qAt=t; publish(); showQ(); }
    }
  } else {
    if(G.hostPeer&&t-(G.seen[G.hostPeer]||t)>5500&&!G.hostGone) hostLeft();
    if(!G) return;
    if(hoopOn()){ hoopTick(t); return; }
    if(volOn()){ volTick(t); return; }
    if(G.st==='q'&&G.qSeen===G.q&&G.mySeat>=0&&alive(G.mySeat)&&!(G.ans[G.q]||{})[G.mySeat]&&!G.pend&&t-G.qLocal>limitMs()) answer({ok:false,pick:-1,txt:''});
  }
  paintTimer();
}
function dmgOf(ms,QTm,cb,crit){ var sp=Math.max(0,1-ms/QTm); return Math.round((8+8*sp)*cbMul(cb)*(crit?1.5:1)); }
/* 減傷：被打的人若自己答得快就擋下大部分；快答對 ≤50%，沒答對／答太慢吃正常傷害。血少有保護，領先的人打落後的人會減 */
function guardOf(k,tg,ent,QTm){ var f=1, e=ent[tg], hv=G.hb||G.hp; if(e&&e[0]){ var sp=1-(e[1]*100)/QTm; f=sp>=.7?.5:sp>=.5?.7:sp>=.3?.85:1; }
  if((hv[tg]|0)<=30) f*=.85; if((hv[k]|0)-(hv[tg]|0)>=40) f*=.85; return f; }
function resolve(){
  var i=G.q, it=G.qs[i], dir=it[2], QTm=qtime(dir), crit=isCrit(i), A=G.ans[i]||{}, n=G.seats.length;
  var ent=[], al0=G.seats.map(function(_,k){ return alive(k); }), pm=[]; if(!G.mc) G.mc=G.seats.map(function(){ return 0; });
  for(var s=0;s<n;s++){ var a=A[s], ans=!!(seatOn(s)&&a&&a.ok!=null), ok=ans&&!!a.ok, ms=a&&a.ms!=null?a.ms:QTm; pm[s]=G.mc[s]|0; if(al0[s]){ G.cb[s]=ok?(G.cb[s]|0)+1:0; G.mc[s]=ok?0:pm[s]+1; } var e=E0(); e[0]=ok?1:0; e[1]=Math.round(ms/100); e[2]=a&&a.pick!=null?a.pick:-1; e[7]=al0[s]?(G.cb[s]|0):0; if(ok&&al0[s]){ e[3]=G.game==='tug'?powOf(true,ms,QTm,G.cb[s],crit):dmgOf(ms,QTm,G.cb[s],crit); if(G.game==='tug'&&(s===0?G.pos<=-40:G.pos>=40)){ e[3]=Math.round(e[3]*1.15); e[10]=1; } } ent.push(e); }
  G.hb=G.hp.slice();
  if(G.game==='tug'){ G.pos=clamp(G.pos+ent[0][3]-(ent[1]?ent[1][3]:0),-KO,KO); G.dmg=G.seats.map(function(_,k){ return (G.dmg[k]|0)+ent[k][3]; }); G.rvDur=2000; }
  else if(G.game==='team') teamPull(ent,QTm,crit);
  else {
    var oks=[]; ent.forEach(function(e,k){ if(e[0]&&al0[k]) oks.push(k); }); oks.sort(function(a,b){ return (ent[a][1]-ent[b][1])||(a-b); });
    if(oks.length>1) ent[oks[0]][6]=1;
    var taken=G.seats.map(function(){ return 0; }), hits=0, heals=0, anyKO=false;
    oks.forEach(function(k){ if((G.hp[k]|0)<=0&&G.koAt[k]>=0&&G.koAt[k]<i) return; var tg=tgtOf(k,taken); if(tg<0) return; var gf=guardOf(k,tg,ent,QTm), d=Math.min(Math.max(3,Math.round(ent[k][3]*gf)),CAPHIT-taken[tg]); if(d<=0) return; taken[tg]+=d; ent[k][4]=tg; ent[k][5]=d; ent[k][10]=Math.round((1-gf)*100); G.hp[tg]=Math.max(0,G.hp[tg]-d); G.dmg[k]=(G.dmg[k]|0)+d; hits++; if(G.hp[tg]<=0&&G.koAt[tg]<0){ G.koAt[tg]=i; anyKO=true; } });
    ent.forEach(function(e,k){ if(!al0[k]||G.hp[k]<=0) return; var h=0,m=0; if(e[6]){ h+=5; m|=1; } if(e[0]&&e[7]>0&&e[7]%3===0){ h+=8; m|=2; } if(e[0]&&pm[k]>0){ h+=pm[k]>=2?12:8; m|=4; } h=Math.min(h,16); if(h){ G.hp[k]=Math.min(HPMAX,G.hp[k]+h); e[8]=h; e[9]=k; e[11]=m; heals++; } });
    var step=n>4?330:480;
    G.rvDur=Math.min(6000,Math.max(1800,1200+hits*(step-80)+heals*100+(anyKO?900:0)));
  }
  if(dir>3&&WQ) G.rvDur=Math.max(G.rvDur,WQ.RV[dir]); /* 作文、填空要留時間看解釋 */
  G.rs.push(ent); if(!G.ph) G.ph=[]; G.ph[i]=G.pos; G.st='rv'; G.rvAt=now(); publish(); reveal();
}
/* 組隊拔河：每人的拉力 ÷ 隊伍人數，所以 2 打 3 也公平。全隊都答對「齊力」×1.2；一人隊沒有齊力，固定補 ×1.14；落後 40 以上 ×1.15
   e[3]＝這個人實際拉了多少（全隊加起來就是紅布條移動的量）、e[6] 全場最快、e[10] 追趕、e[11] 齊力 */
function teamPull(ent,QTm,crit){
  var on=teamOn(), ok=[0,0], fast=-1, sm=[0,0], K=1.6+.25*Math.max(on[0],on[1]);
  ent.forEach(function(e,k){ if(!e[0]||!seatOn(k)) return; ok[teamOf(k)]++; if(fast<0||e[1]<ent[fast][1]) fast=k; });
  ent.forEach(function(e,k){ e[3]=0; if(!e[0]||!seatOn(k)) return; var t=teamOf(k), n=on[t], syn=n>1&&ok[t]===n, back=t===0?G.pos<=-40:G.pos>=40, sp=Math.max(0,1-e[1]*100/QTm);
    e[3]=Math.max(1,Math.round((10+10*sp)*cbMul(e[7])*(crit?1.5:1)*K/n*(n===1?1.14:syn?1.2:1)*(back?1.15:1))); e[6]=k===fast?1:0; e[10]=back?1:0; e[11]=syn?1:0; sm[t]+=e[3]; G.dmg[k]=(G.dmg[k]|0)+e[3]; });
  G.pos=clamp(G.pos+sm[0]-sm[1],-KO,KO); G.rvDur=(ok[0]&&ok[0]===on[0])||(ok[1]&&ok[1]===on[1])?3000:2600;
}
function tgtOf(k,taken){ var want=k===G.mySeat?G.tgt:(G.seats[k].bot?G.seats[k].btg:(G.pinfo[G.seats[k].peer]||{}).tg); want=want==null?-1:want|0;
  var ok=function(x){ return x!==k&&seatOn(x)&&(G.hp[x]|0)>0&&(!taken||taken[x]<CAPHIT); };
  if(want>=0&&ok(want)) return want;
  var best=-1; G.seats.forEach(function(_,x){ if(!ok(x)) return; if(best<0) { best=x; return; } if(G.hp[x]>G.hp[best]||(G.hp[x]===G.hp[best]&&((x-k+16)%G.seats.length)<((best-k+16)%G.seats.length))) best=x; }); return best; }
function endGame(why){
  var r=G.seats.map(function(_,i){ return i; }), tie=false, wt=-1;
  if(G.game==='tug'){ var a=G.seats[0], b=G.seats[1]; if(a&&a.left) r=[1,0]; else if(b&&b.left) r=[0,1]; else if(G.pos<0) r=[1,0]; else { r=[0,1]; tie=G.pos===0; } }
  else if(G.game==='team'){
    var on=teamOn(); if(!on[0]&&on[1]) wt=1; else if(!on[1]&&on[0]) wt=0; else if(G.pos) wt=G.pos>0?0:1; else tie=true;
    r.sort(function(x,y){ var wx=teamOf(x)===wt?0:1, wy=teamOf(y)===wt?0:1; return (wx-wy)||((G.dmg[y]|0)-(G.dmg[x]|0))||(x-y); });
  }
  else r.sort(function(x,y){ var ax=alive(x)?1:0, ay=alive(y)?1:0; if(ax!==ay) return ay-ax; if(ax) return (G.hp[y]-G.hp[x])||((G.dmg[y]|0)-(G.dmg[x]|0))||(x-y); var lx=G.seats[x].left?1:0, ly=G.seats[y].left?1:0; if(lx!==ly) return lx-ly; return (G.koAt[y]-G.koAt[x])||((G.dmg[y]|0)-(G.dmg[x]|0))||(x-y); });
  G.st='end'; G.endR={r:r,why:why,tie:tie?1:0,wt:wt}; G.rdMe=false; publish(); lobbyPresence(); finish();
}
/* 其他玩家套用房主狀態 */
function numsN(a,n){ return Array.isArray(a)?a.slice(0,n||8).map(function(x){ return +x||0; }):[]; }
function cleanEnt(e){ return (Array.isArray(e)?e:[]).slice(0,8).map(function(x){ var a=(Array.isArray(x)?x:[]).slice(0,12).map(function(v){ return +v||0; }); while(a.length<12) a.push(a.length===2||a.length===4||a.length===9?-1:0); return a; }); }
function applyHost(hs){
  if(hs&&hs.v===5&&hs.game==='hoop'){ hoopApply(hs); return; }
  if(hs&&hs.v===6&&hs.game==='volley'){ volApply(hs); return; }
  if(!hs||(hs.v!==3&&hs.v!==4)) return; if(hs.game==='tug'||hs.v===3&&hs.game==='team'){ toast('房主的網頁是舊版，請房主重新整理'); leaveGame(); VIEW='lobby'; render(); return; } G.hs=hs; G.hostGone=false;
  G.game=GAMES[hs.game]?hs.game:'brawl'; G.qt=QTS[hs.qt]?hs.qt:'mix'; G.lv=LV[hs.lv]?hs.lv:'mix';
  G.seats=(Array.isArray(hs.seats)?hs.seats:[]).slice(0,8).map(function(a){ a=Array.isArray(a)?a:[]; return {peer:String(a[0]||''),n:cleanName(a[1]),av:avFix(a[2]),left:!!a[3],bot:!!a[4],tm:a[5]===1?1:0}; });
  var ms=-1; G.seats.forEach(function(s,i){ if(s.peer&&s.peer===G.myPeer) ms=i; }); G.mySeat=ms;
  var st=hs.st, gid=hs.gid|0;
  if((st==='wait'||st==='end')&&G.gid!==gid&&(G.st==='wait'||G.st==='end'||ms<0)){ G.gid=gid; }
  if(gid!==G.gid&&(st==='cd'||st==='q'||st==='rv')){ G.gid=gid; G.ans={}; G.myTxt={}; G.rdMe=false; G.lastA=null; G.rs=[]; G.ph=[]; G.pos=0; G.hp=G.seats.map(function(){ return HPMAX; }); G.endR=null; G.recd={}; G.saved=false; G.tgt=-1; G.qs=sanitizeQs(hs.qs,20); G.st='wait'; publish(); }
  if(ms<0&&st!=='wait'&&(st!=='end'||G.st!=='end')){ G.spect=true; G.spEnd=st==='end'; G.st=st==='end'?'wait':st; if(VIEW!=='room'){ VIEW='room'; render(); } refreshRoom(); return; }
  G.spect=false;
  if(hs.qs&&(!G.qs||!G.qs.length)) G.qs=sanitizeQs(hs.qs,20);
  if(Array.isArray(hs.sq)&&String(hs.sq[1])===G.myPeer&&G.askedSq!==hs.sq.join('>')){ G.askedSq=hs.sq.join('>'); askSwap(String(hs.sq[0])); } else if(!hs.sq) G.askedSq=null;
  var n=G.seats.length;
  if(Array.isArray(hs.dm)) G.dmg=numsN(hs.dm,n);
  if(st==='cd'&&G.st!=='cd'){ G.st='cd'; G.cdAt=now(); G.hp=numsN(hs.hp,n); G.pos=0; enterGame(); return; }
  if(st==='q'){ var q=hs.q|0; if(G.st!=='q'||G.q!==q){ G.st='q'; G.q=q; G.hp=numsN(hs.hp,n); G.cb=numsN(hs.cb,n); if(VIEW!=='game') enterGame(); else showQ(); }
    var A=G.ans[q]||(G.ans[q]={}); String(hs.ha||'').split('').forEach(function(c,i){ if(c==='1'&&i!==G.mySeat&&!A[i]) A[i]={x:1}; }); if(+hs.fo>=0&&!(G.fLoc&&G.fLoc.q===q)) G.fLoc={q:q,o:+hs.fo}; paintOpState(); }
  if(st==='rv'){ var lq=hs.lq|0; if(lq>=0&&lq<20&&(G.st!=='rv'||G.q!==lq)){ G.rs[lq]=cleanEnt(hs.lr); G.hb=numsN(hs.hb,n); G.pos=clamp(+hs.pos||0,-KO,KO); if(!G.ph) G.ph=[]; G.ph[lq]=G.pos; G.hpAfter=numsN(hs.hp,n); G.cb=numsN(hs.cb,n); G.q=lq; G.st='rv'; G.rvDur=+hs.du||2000; if(VIEW!=='game') enterGame(); reveal(); } }
  if(st==='end'&&G.st!=='end'){ var lq2=hs.lq|0; if(lq2>=0&&lq2<20&&!G.rs[lq2]) G.rs[lq2]=cleanEnt(hs.lr);
    G.pos=clamp(+hs.pos||0,-KO,KO); G.hp=numsN(hs.hp,n); var e=hs.end||{}; G.endR={r:(Array.isArray(e.r)?e.r:[]).slice(0,8).map(function(x){ return x|0; }),why:['ko','time','left'].indexOf(e.why)>=0?e.why:'time',tie:e.tie?1:0,wt:e.wt===0||e.wt===1?e.wt:-1}; G.st='end'; G.rdMe=false; publish(); finish(); }
  if(st==='wait'&&G.st!=='wait'&&G.st!=='end'){ G.st='wait'; VIEW='room'; render(); }
  if(st==='end') paintEndBtns();
  refreshRoom();
}

/* 電腦對手 */
function botThink(t){ var q=G.q, A=G.ans[q]||(G.ans[q]={}); G.seats.forEach(function(s,i){ if(!s.bot||A[i]||!canAnswer(i)) return; if(!alive(i)) return; if(!s.plan||s.plan.q!==q){ var dir=curDir(), acc=({easy:.8,mid:.7,hard:.6,mix:.68}[G.lv]||.68)*(dir>=2?.85:1), ok=Math.random()<acc, QTm=qtime(dir); s.plan={q:q,ok:ok,at:G.qAt+QTm*rnd(ok?.2:.25,ok?.7:.9)};
    var en=G.seats.map(function(_,k){ return k; }).filter(function(k){ return k!==i; }); s.btg=Math.random()<.5||!en.length?-1:pick(en); }
  if(t>=s.plan.at){ var it=G.qs[q], pk=-1, no=noptOf(it); if(no){ var ci=ciOf(it); pk=s.plan.ok?ci:pick([0,1,2,3].slice(0,no).filter(function(k){ return k!==ci; })); } A[i]={ok:s.plan.ok,ms:t-G.qAt,pick:pk}; paintOpState(); } }); }
function leaveGame(quiet,sur){ if(!G) return; try{ hoopCommit(); volCommit(); }catch(e){ console.error(e); } var g=G; G=null; stopTimer(); SCP=null;
  if(g.mode==='net'&&g.nr){ try{ g.nr.presence({wy:{role:g.role,v:3,bye:1,sur:sur?1:0}}).catch(function(){}); }catch(_){} setTimeout(function(){ try{ if(g.unp) g.unp(); }catch(_){} try{ g.nr.leave(); }catch(_){} },250); }
  lobbyPresence(); }

/* ---------- 作答 ---------- */
function ciOf(it){ return it[2]>3?(WQ?WQ.ci(it):-1):it[1]?it[1].indexOf(it[0]):-1; }
function noptOf(it){ return it[2]>3?(WQ?WQ.nopt(it):0):it[1]?4:0; }
function wqKey(q){ return (G.code||'b')+':'+G.gid+':'+(q==null?G.q:q); }
function wqBody(it,rv){ return WQ?WQ.body(it,{lv:G.lv,key:wqKey(),rv:rv}):''; }
function wqTap(b){ if(!G||G.st!=='q'||G.mySeat<0||!canAnswer(G.mySeat)) return; var A=(G.ans[G.q]||{})[G.mySeat]; if(A&&A.ok!=null) return; var it=G.qs[G.q], r=WQ.tap(b,it,wqKey(),G.role==='h'?G.qAt:G.qLocal,qtime(it[2])); if(!r.re) return; var box=document.getElementById('wyqb'); if(box) box.innerHTML=wqBody(it,false); if(r.bad){ SFX.bad(); buzz(50); if(!r.res) wqPen(); } else if(r.say) say(r.say); else SFX.tap(); if(r.res) answer(r.res); }
function wqPen(){ var s=document.getElementById('wywait'); if(s) s.innerHTML='<b class="wyno">+2s</b>'; }
function answer(res){
  if(!G||G.st!=='q') return; var q=G.q, ms0=G.mySeat; if(ms0<0||!canAnswer(ms0)) return; var A=G.ans[q]||(G.ans[q]={}); if(A[ms0]&&A[ms0].ok!=null) return;
  var t0=G.role==='h'?G.qAt:G.qLocal, QTm=qtime(curDir()), ms=res.ms!=null?res.ms:clamp(now()-t0,0,QTm);
  A[ms0]={ok:!!res.ok,ms:ms,pick:res.pick==null?-1:res.pick}; G.myTxt[q]=res.txt||''; G.pend=false;
  if(G.mode==='net'&&G.role==='g'){ G.lastA=[G.gid,q,res.ok?1:0,Math.round(ms),res.pick==null?-1:res.pick]; publish(); } else if(G.mode==='net') publish();
  var box=document.getElementById('wyopts'); if(box){ [].forEach.call(box.querySelectorAll('button'),function(b,k){ b.disabled=true; if(k===res.pick) b.classList.add('pick'); }); }
  var inp=document.getElementById('wyin'); if(inp){ inp.disabled=true; } var sb=document.getElementById('wysub'); if(sb) sb.disabled=true;
  SFX.tap(); paintOpState();
  var st=document.getElementById('wywait'); if(st) st.textContent=(!res.txt&&res.pick===-1)?'⏰':'⏳';
}
function submitTyped(){
  if(!G||G.st!=='q'||G.mySeat<0||G.pend) return; var mine=(G.ans[G.q]||{})[G.mySeat]; if(mine&&mine.ok!=null) return; var inp=document.getElementById('wyin'); if(!inp) return;
  var txt=String(inp.value||'').trim(); if(!txt){ inp.focus(); return; }
  var it=G.qs[G.q], w=D.byL.get(it[0]), q=G.q, t0=G.role==='h'?G.qAt:G.qLocal, ms=clamp(now()-t0,0,qtime(it[2]));
  if(it[2]===2){ answer({ok:judgeSpell(w,txt),pick:-1,txt:txt,ms:ms}); return; }
  G.pend=true; inp.disabled=true; var st=document.getElementById('wywait'); if(st) st.innerHTML='<span class="wyai">🤖 …</span>';
  judgeZh(w,txt).then(function(r){ if(!G||G.q!==q||G.st!=='q'){ if(G) G.pend=false; return; } G.pend=false; answer({ok:r.ok,pick:-1,txt:txt,ms:ms}); });
}

/* ---------- 畫面 ---------- */
var HOME=false;
/* 以前在這支手機選過的角色 → 補存進帳號，換裝置也一樣 */
function avSync(){ try{ if(!currentProfile||prefAv()!=null) return; var v=getAv(); if(!ls('vocab.wy.avd.'+pidv(),0)) savePref(v); }catch(_){} }
function view(m){
  avSync(); initRoom(); lobbyPresence(); BOARD.pullMine(); BOARD.loadMiss();
  if(HOME&&G) VIEW='lobby'; else if(G&&(G.st==='cd'||G.st==='q'||G.st==='rv')&&!G.spect) VIEW='game'; else if(G&&G.st==='end'&&VIEW!=='room') VIEW='game'; else if(G) VIEW='room'; else if(VIEW!=='hist'&&VIEW!=='histd'&&VIEW!=='board'&&VIEW!=='redo') VIEW='lobby';
  render();
}
function render(){
  if(curHash!=='battle') return; var m=main(); if(!m) return; m.onclick=click; SCP=null;
  if(VIEW==='game'&&G) return renderGame(m);
  if(VIEW==='room'&&G) return renderRoom(m);
  if(VIEW==='hist') return renderHist(m);
  if(VIEW==='histd') return renderHistD(m);
  if(VIEW==='board') return renderBoard(m);
  if(VIEW==='redo') return renderRedo(m);
  renderLobby(m);
}
function sheet(html,cls){ var d=document.createElement('div'); d.className='wypad'; d.innerHTML='<div class="wypadin '+(cls||'')+'">'+html+'</div>'; document.body.appendChild(d);
  d.addEventListener('click',function(e){ if(e.target===d||e.target.closest('[data-wyclose]')){ d.remove(); return; } }); return d; }
function ask(icon,title,yes,no,cb,danger){ var d=sheet('<div class="wyask"><i>'+icon+'</i><b>'+E(title)+'</b><div><button class="wyghost" data-wyno="1">'+E(no)+'</button><button class="wyready'+(danger?' dng':' go')+'" data-wyyes="1">'+E(yes)+'</button></div></div>');
  d.addEventListener('click',function(e){ if(e.target.closest('[data-wyyes]')){ d.remove(); cb(); } else if(e.target.closest('[data-wyno]')){ d.remove(); } }); return d; }
window.__wyAsk=function(msg,yes,no,cb){ ask('❓',msg,yes||'確定',no||'取消',cb); };
/* 選角色：上面大舞台預覽，按「用這隻」才會換；沒解鎖的也能先看 */
function pickerOpen(first){ var nw=newCh(), cur=ME.av, sel=first!=null?avFix(first):nw.length?nw[nw.length-1]:cur, L=myLv(), ch=CH();
  if(G&&(G.st==='cd'||G.st==='q'||G.st==='rv')){ toast('打完這場再換角色'); return; }
  var cell=function(i){ var a=WYC.LIST[i], op=L>=a.lv, c=WYC.idOf(cur)===i?WYC.colOf(cur):0; return '<button data-wyc="'+i+'" class="'+(a.r?'r ':'')+(op?'':'lk ')+(WYC.idOf(cur)===i?'on':'')+'">'+avTag(i+64*c,'wypki')+'<small>'+a.n+'</small>'+(op?(nw.indexOf(i)>=0?'<em class="nw">NEW</em>':''):'<em>Lv '+a.lv+'</em>')+'</button>'; };
  var ids=WYC.LIST.map(function(_,i){ return i; }), fam='all', FAM=WYC.FAM||[], by=function(k){ return ids.filter(function(i){ return WYC.LIST[i].f0===k; }).sort(function(a,b){ return WYC.LIST[a].lv-WYC.LIST[b].lv||a-b; }); };
  var grid=function(){ return FAM.filter(function(f){ return fam==='all'||fam===f[0]; }).map(function(f){ var li=by(f[0]); return '<div class="wysec">'+f[1]+' '+f[2]+' <i>'+li.filter(chOpen).length+'/'+li.length+'</i></div><div class="wypk">'+li.map(cell).join('')+'</div>'; }).join('')+'<div class="wynote">外觀不同，對戰能力都一樣。練習和對戰拿經驗 ⚡ 升級，就會解鎖更多角色。</div>'; };
  var d=sheet('<button class="wypx" data-wyclose="1" aria-label="關閉">✕</button><div class="wypod"><canvas></canvas><div class="wypoi"></div></div><div class="wypoc"></div><div class="wyfam">'+[['all','','全部']].concat(FAM).map(function(f){ return '<button data-wyfam="'+f[0]+'"'+(f[0]==='all'?' class="on"':'')+'>'+f[1]+' '+f[2]+(by(f[0]).some(function(i){ return nw.indexOf(i)>=0; })?'<u></u>':'')+'</button>'; }).join('')+'</div><div class="wypgs">'+grid()+'</div>','wypick2');
  var pod=new WYC.Pod(d.querySelector('canvas'),sel);
  function paint(){ var id=WYC.idOf(sel), c=WYC.colOf(sel), a=WYC.LIST[id], op=chOpen(id), co=colOpen(id,c), st=ch[id]||[0,0]; pod.set(sel,!op);
    d.querySelector('.wypoi').innerHTML='<b>'+E(a.n)+'</b>'+(a.t?'<i>'+E(a.t)+'</i>':'')+'<small>'+(st[0]|0)+' 場 · '+(st[1]|0)+' 勝</small>';
    var use=sel===cur, need=op?COLN[c]-(st[0]|0):0;
    d.querySelector('.wypoc').innerHTML='<div class="wycol">'+[0,1,2].map(function(k){ var P0=WYC.pal(id+64*k), o=colOpen(id,k); return '<button data-wycc="'+k+'" class="'+(k===c?'on':'')+'" aria-label="配色 '+(k+1)+'" style="background:linear-gradient(135deg,'+(a.r?P0.a:P0.c)+' 50%,'+(a.r?P0.g:P0.d)+' 50%)">'+(o?'':'🔒')+'</button>'; }).join('')+'</div><button class="wyready go" data-wyuse="1"'+(use||!op||!co?' disabled':'')+'>'+(use?'✓ 使用中':!op?'🔒 升到 Lv '+a.lv+' 解鎖':!co?'🔒 再出場 '+need+' 場解鎖配色':'用這隻')+'</button>';
    mark(); }
  function mark(){ var id=WYC.idOf(sel); [].forEach.call(d.querySelectorAll('[data-wyc]'),function(b){ b.classList.toggle('sel',+b.dataset.wyc===id); }); }
  paint(); if(nw.length) sawCh();
  d.addEventListener('click',function(e){ var b; if((b=e.target.closest('[data-wyfam]'))){ fam=b.dataset.wyfam; SFX.tap(); [].forEach.call(d.querySelectorAll('[data-wyfam]'),function(x){ x.classList.toggle('on',x===b); }); var g=d.querySelector('.wypgs'); g.innerHTML=grid(); g.scrollTop=0; mark(); }
    else if((b=e.target.closest('[data-wyc]'))){ var i=+b.dataset.wyc; sel=i===WYC.idOf(cur)?cur:i; SFX.tap(); paint(); }
    else if((b=e.target.closest('[data-wycc]'))){ sel=WYC.idOf(sel)+64*(+b.dataset.wycc); SFX.tap(); paint(); }
    else if((b=e.target.closest('[data-wyuse]'))&&!b.disabled){ ME.av=sel; SFX.ok(); d.remove(); lobbyPresence(); try{ BOARD.pushMine(); }catch(_){} if(G){ if(G.mode==='bot'&&G.seats[0]) G.seats[0].av=sel; if(G.role==='h'&&G.st==='wait') hostSeats(); publish(); G.prevSig=null; } if(G&&G.st==='end'&&VIEW==='game') paintEnd(); else render(); toast('換成「'+WYC.LIST[WYC.idOf(sel)].n+'」了'); } });
  return d; }
function rulesOpen(){ var R=[['⏱️','10s','選擇題'],['⌨️','28s','拼字'],['✍️','30s','中打 · AI'],['✔️','👊','答對出拳 8–16'],['🛡️','−30~50%','你答得快，少挨打'],['🐢','正常','太慢／答錯照常扣'],['⚡','💚+5','最快答對'],['🔥','×1.1~1.2','連對加成（封頂）'],['🔥','💚+8','每連對 3 題'],['💪','💚+8~12','答錯後答對回血'],['🆘','−15%','血少有保護'],['⚖️','−15%','領先者打落後者'],['💥','×1.5','每第 4 題'],['📏','≤26','每題最多被扣'],['🎯','👆','點對手鎖定；沒點＝打領先者'],['🚩','÷人數','組隊拔河：人少也公平'],['🤝','×1.2','全隊都答對＝齊力'],['🪢','+15%','拔河落後時追趕'],['🎭','＝','每隻角色能力都一樣'],['🔗','+2s','連連看：每錯一次，3 次出局'],['🏀','60 秒','投籃：各投各的，比總分'],['⚡','3 分','投籃：簡單 1.8、中等 2、綜合 2.2、困難 2.5 秒內答對'],['⛹️','2 分','投籃：超過時限才答對'],['🧱','等 1.6 秒','投籃：答錯沒得投，連錯等更久'],['🏐','2 對 2','排球：第一下接球，第二下扣球，先拿 5 分'],['⏳','約 3 秒','排球：普通球的作答時間，球飛過來前要先答對'],['💨','快球','排球：扣球答得越快，對面時間越短'],['🐢','慢球','排球：勉強打過去或托過去，對面時間變長'],['🙌','掉球','排球：接球答錯，對面得分'],['🤲','托過去','排球：扣球答錯，不能進攻'],['🔥','必殺','排球：接球和扣球都完美，對面時間最短'],['📚','✔✘','每題都記進熟悉度和學習紀錄']];
  sheet('<div class="wypadt">規則</div><div class="wyrules">'+R.map(function(r){ return '<div><i>'+r[0]+'</i><b>'+r[1]+'</b><small>'+r[2]+'</small></div>'; }).join('')+'</div><button class="wyghost" data-wyclose="1">好</button>'); }
function renderLobby(m){
  var o=REC(), rk=rankOf(o);
  m.innerHTML='<div class="view narrow wyv">'
   +'<div class="wyhero b"><canvas id="wydemo"></canvas><div class="wyttl"><b>單字對戰</b></div><div class="wyhb"><button data-wy="rules" aria-label="規則">❓</button><button data-wy="snd" aria-label="音效">'+(ME.snd?'🔊':'🔇')+'</button></div></div>'
   +'<div class="wyme"><button class="wymeav" data-wy="pickav">'+avTag(ME.av,'wyavbig')+(newCh().length?'<em class="nw">NEW</em>':'<em>✎</em>')+'</button><div class="wymei"><b>'+E(myName())+'</b><span class="wyrk">'+rk[0]+' '+rk[1]+'</span><span class="wywl">🏅 '+sum(o.w)+' · 💔 '+sum(o.l)+(o.st>=2?' · 🔥'+o.st:'')+'</span></div><div class="wymeb"><button data-wy="board">🏆</button><button data-wy="hist">📜</button></div></div>'
   +(G&&HOME?'<button class="wyback" data-wy="back">⚔️ 回到'+(G.mode==='bot'?'練習場':'房間 '+E(G.code))+' ›</button>':'')
   +'<div class="wybig"><button class="wyb1" data-wy="create"><span>＋</span>開房間</button><button class="wyb2" data-wy="pad"><span>#</span>進房間</button></div>'
   +'<div class="wysec">🏠 房間 <i id="wyonl"></i><span class="wyupd" id="wyupd"></span><button class="wyrf" data-wy="rf" aria-label="重新整理"><b id="wyrfi">↻</b></button></div><div id="wyrooms" class="wyrooms"></div>'
   +'<button class="wybot" data-wy="bot">🤖 跟電腦練習</button>'
   +(HIST().length?rdBtn('重考近幾場的題目','redo'):'')
   +'</div>';
  paintLobbyList();
  var cv=document.getElementById('wydemo'); if(cv){ var f=fixedMates(5); new WYC.Rope(cv,ropeOpt([{id:0,av:ME.av,me:true},{id:1,av:f[0]},{id:2,av:f[1]}],[{id:3,av:f[2]},{id:4,av:f[3]},{id:5,av:f[4]}],true,true)); }
}
/* 大廳舞台的隊友：固定的一群，不會每次重新整理都換 */
function fixedMates(n){ var out=[], h=hash(pidv()), k=0, me=WYC.idOf(ME.av); while(out.length<n&&k<60){ var a=(h+11+k*5)%WYC.LIST.length; k++; if(a!==me&&out.indexOf(a)<0) out.push(a); } return out; }
function agoTxt(t){ if(!t) return ''; var d=Math.round((now()-t)/1000); return d<4?'剛剛更新':d<60?d+' 秒前更新':Math.floor(d/60)+' 分鐘前更新'; }
function paintLobbyList(){
  var box=document.getElementById('wyrooms'); if(!box) return; var onl=document.getElementById('wyonl'), upd=document.getElementById('wyupd'), ri=document.getElementById('wyrfi');
  var busy=NET.spin||NET.state==='wait'||NET.state==='idle'; if(ri) ri.className=busy?'wyspin':'';
  if(upd) upd.textContent=busy?'更新中…':NET.state==='ok'?agoTxt(NET.updAt):'';
  if(NET.state==='wait'||NET.state==='idle'){ box.innerHTML='<div class="wyempty">📡 連線中…</div>'; return; }
  if(NET.state!=='ok'){ box.innerHTML='<div class="wyempty">📡✘ 這個網頁版沒有連線對戰<br><small>可以跟電腦練習</small></div>'; return; }
  var rs=openRooms(), here=onlineHere();
  if(onl) onl.textContent=here.length?('· 👤 '+here.length):'';
  box.innerHTML=rs.length?rs.map(function(r){ var can=r.st==='open'&&!r.me; var dots=''; for(var i=0;i<r.cap;i++) dots+='<i class="'+(i<r.cnt?'on':'')+'"></i>';
    return '<div class="wyroom'+(can?'':' full')+'" '+(can?'data-wyjoin="'+r.code+'"':'')+'>'+avTag(r.av)+'<div class="wyrmi"><b>'+E(r.n)+'</b><span class="wyrtags"><em>'+GAMES[r.g][0]+' '+GAMES[r.g][1]+'</em><em>'+QTS[r.qt][0]+' '+QTS[r.qt][1]+'</em><em>'+LV[r.lv][0]+'</em></span><span class="wyrdots">'+dots+(r.st==='play'?' <small>⚔️ 對戰中</small>':r.st==='full'?' <small>滿</small>':'')+'</span></div><span class="wycode">'+r.code+'</span>'+(can?'<span class="wyjoin">加入</span>':'')+'</div>'; }).join('')
    :'<div class="wyempty">🏠💤 還沒有房間<br><small>自己開一間，朋友就會看到</small></div>';
}
/* 大廳自動更新：每 4 秒重讀一次人員名單，並讓「幾秒前更新」跟著走；按 ↻ 立即重讀 */
function lobbyPoll(){ if(NET.state==='ok'&&NET.room){ try{ var l=NET.room.peers(); if(Array.isArray(l)) NET.lobby=l; }catch(_){} NET.updAt=now(); } paintLobbyList(); }
function lobbyRefresh(){ NET.spin=true; paintLobbyList(); if(NET.state==='none'||NET.state==='idle'){ NET.state='idle'; initRoom(); } lobbyPresence(); setTimeout(function(){ NET.spin=false; lobbyPoll(); },650); }
setInterval(function(){ if(document.getElementById('wyrooms')&&!document.hidden) lobbyPoll(); },4000);
function padOpen(){
  var d=document.createElement('div'); d.className='wypad'; var v='';
  function paint(){ d.innerHTML='<div class="wypadin"><div class="wypadt"># 房號</div><div class="wypadd">'+[0,1,2].map(function(i){ return '<i class="'+(i===v.length?'cur':'')+'">'+(v[i]||'')+'</i>'; }).join('')+'</div><div class="wypadk">'+[1,2,3,4,5,6,7,8,9,'✕',0,'⌫'].map(function(k){ return '<button data-k="'+k+'">'+k+'</button>'; }).join('')+'</div></div>'; }
  paint(); document.body.appendChild(d);
  d.onclick=function(e){ if(e.target===d){ d.remove(); return; } var b=e.target.closest('[data-k]'); if(!b) return; var k=b.dataset.k; SFX.tap();
    if(k==='✕'){ d.remove(); return; } if(k==='⌫'){ v=v.slice(0,-1); paint(); return; }
    if(v.length<3){ v+=k; paint(); } if(v.length===3){ var code=v; setTimeout(function(){ d.remove(); joinRoom(code); },180); } };
}

/* ---------- 房間 ---------- */
function roomSeats(){ if(G.role!=='h') return G.seats; if(G.mode==='bot') return G.seats; if(G.st==='wait') return G.seats; return teamUp(candSeats()); }
function seatRd(s,i){ if(s.bot) return true; if(i===0&&G.role==='h') return true; if(G.role==='g'&&s.peer===G.myPeer) return G.rdMe; if(i===0) return true; var pi=G.pinfo[s.peer]; return !!(pi&&pi.rd&&pi.gid===G.gid); }
function renderRoom(m){
  var bot=G.mode==='bot';
  m.innerHTML='<div class="view narrow wyv">'
   +'<div class="wyrbar"><button class="wyx" data-wy="leave">‹</button><div class="wyrc">'+(bot?'<b>🤖 練習場</b>':'<small>房號</small>'+String(G.code||'').split('').map(function(c){ return '<i>'+c+'</i>'; }).join(''))+'</div><span class="wyhb s"><button data-wy="rules">❓</button><button data-wy="snd">'+(ME.snd?'🔊':'🔇')+'</button></span></div>'
   +'<div class="wyprev" id="wyprev"></div>'
   +'<div id="wyseats"></div><div id="wyact" class="wyact"></div><div id="wyset" class="wyset"></div></div>';
  G.prevSig=null; paintRoom();
}
function paintRoom(){
  if(!G||VIEW!=='room') return; var box=document.getElementById('wyseats'); if(!box) return render();
  var host=G.role==='h', S=roomSeats(), cap=GAMES[G.game][3], team=tmG(), vol=volOn(), half=cap/2, bot=G.mode==='bot';
  var meIdx=-1; S.forEach(function(s,i){ if((host&&i===0)||(!host&&s.peer&&s.peer===G.myPeer)) meIdx=i; });
  // 預覽
  var sig=G.game+(hoopOn()?G.lv:'')+'|'+S.map(function(s){ return s.av+':'+(s.tm|0); }).join(',');
  if(G.prevSig!==sig){ G.prevSig=sig; var pv=document.getElementById('wyprev'); if(pv){ pv.innerHTML='<canvas></canvas>'; var cv=pv.firstChild; pv.className='wyprev'+(!team&&S.length>4?' big':'');
    var pl=S.map(function(s,i){ return {av:i===meIdx?ME.av:s.av,n:i===meIdx?'':s.n,me:i===meIdx,tm:s.tm}; });
    var rp=function(p,i){ return p?{id:i,av:p.av,n:p.n,me:p.me}:null; };
    if(vol){ var mt9=pl[meIdx]?pl[meIdx].tm|0:0; SCP=new window.__wyvb.Beach(cv,{demo:true,P:pl.slice(0,4).map(function(p,i){ return {id:i,av:p.av,n:p.me?'你':p.n,side:(p.tm|0)===mt9?-1:1,mine:p.me}; })}); }
    else if(G.game==='hoop'){ var m9=pl[meIdx<0?0:meIdx]||{av:ME.av}; SCP=new window.__wyh.Court(cv,{demo:true,lim:h3s(),me:{av:m9.av,num:myLv()},op:pl.filter(function(p){ return p!==m9; }).map(function(p,i){ return {id:i,av:p.av,n:p.n}; })}); }
    else if(G.game==='tug') SCP=new WYC.Rope(cv,ropeOpt([rp(pl[0]||{av:ME.av},0)],[rp(pl[1]||{av:fixedMates(1)[0],n:'?'},1)],false,true));
    else if(team){ var L0=[], R0=[]; pl.forEach(function(p,i){ (p.tm===1?R0:L0).push(rp(p,i)); }); if(!R0.length) R0.push({id:'q',av:fixedMates(1)[0],n:'?'}); SCP=new WYC.Rope(cv,ropeOpt(L0,R0,true,true)); }
    else SCP=new Arena(cv,{demo:true,players:pl.length>1?pl:pl.concat([{av:fixedMates(1)[0],n:'?',tm:1}])}); } }
  // 座位
  var card=function(s,i){ if(!s) return '<div class="wyst empty"><span>＋</span></div>'; var me=i===meIdx, rd=seatRd(s,i);
    return '<div class="wyst'+(me?' me':'')+(rd?' rd':'')+(s.bot?' bot':'')+'"'+(me?' data-wy="pickav"':'')+'>'+avTag(me?ME.av:s.av)+'<b>'+E(me?myName():s.n)+'</b><em>'+(i===0&&!bot?'👑':s.bot?'🤖':rd?'✅':'⏳')+'</em>'+(me?'<i class="wyed">✎ 換角色</i>':'')+(s.bot&&host&&!vol?'<button data-wy="delbot" aria-label="移除">✕</button>':'')+'</div>'; };
  var html='';
  if(team){ [0,1].forEach(function(t){ var col=S.map(function(s,i){ return [s,i]; }).filter(function(x){ return (x[0].tm|0)===t; }); html+='<div class="wytm t'+t+'"><div class="wytmh">'+TEAMC[t][2]+' '+TEAMC[t][1]+' <small>'+col.length+'/'+half+'</small></div>'+col.map(function(x){ return card(x[0],x[1]); }).join('')+(col.length<half?card(null):'')+'</div>'; }); html='<div class="wytms">'+html+'</div>'; }
  else { var cells=S.map(card); var show=G.game==='tug'?2:Math.min(cap,Math.max(S.length+1,2)); for(var k=S.length;k<show;k++) cells.push(card(null)); html='<div class="wysts'+(G.game==='tug'?' tug':'')+'">'+cells.join(G.game==='tug'?'':'')+'</div>'; if(G.game==='tug') html=html.replace('</div><div class="wyst','</div><span class="wyvsx">VS</span><div class="wyst'); }
  box.innerHTML=html;
  // 設定
  var set=document.getElementById('wyset');
  if(host){ var nb=G.bots.length, room=S.length<cap;
    set.innerHTML='<div class="wymodes">'+Object.keys(GAMES).map(function(k){ var g=GAMES[k]; return '<button data-wyrg="'+k+'" class="'+(G.game===k?'on':'')+'"><span>'+g[0]+'</span><b>'+g[1]+'</b><small>'+g[2]+'</small></button>'; }).join('')+'</div>'
     +(WQ&&G.game!=='hoop'&&!vol?'<div class="wq9seg">'+WQ.GROUP.map(function(x){ return '<button data-wqseg="'+x[0]+'" class="'+(x[3].indexOf(G.qt)>=0?'on':'')+'"><i>'+x[1]+'</i>'+x[2]+'</button>'; }).join('')+'</div>':'')
     +(G.game==='hoop'||vol?'<div class="wyrow"><div class="wychips whoopqt">'+HQT.map(function(k){ var q=QTS[k]; return '<button data-wyrq="'+k+'" class="'+(G.qt===k?'on':'')+'"><i>'+q[0]+'</i>'+q[1]+'</button>'; }).join('')+'</div></div>':WQ&&WQ.groupOf(G.qt)[3].length<2?'':'<div class="wyrow"><div class="wychips wq9wrap">'+(WQ?WQ.groupOf(G.qt)[3]:Object.keys(QTS)).map(function(k){ var q=QTS[k]; return '<button data-wyrq="'+k+'" class="'+(G.qt===k?'on':'')+'"><i>'+q[0]+'</i>'+q[1]+'</button>'; }).join('')+'</div></div>')
     +'<div class="wyrow"><span class="wyrl">📶</span><div class="wychips">'+Object.keys(LV).map(function(k){ return '<button data-wyrl="'+k+'" class="'+(G.lv===k?'on':'')+'">'+LV[k][0]+'<small>'+LV[k][1]+'</small></button>'; }).join('')+'</div></div>'
     +(vol?'<div class="wvolcov"><button data-wy="cov1" class="'+(ME.cov===0?'':'on')+'">🙋 隊友也我來答<small>沒有真人隊友時，兩個人都你打</small></button><button data-wy="cov0" class="'+(ME.cov===0?'on':'')+'">🤖 電腦當隊友<small>一人答一下</small></button></div><div class="whooplim">⏳ '+LV[G.lv][0]+'：🐢 慢球 <b>'+volS1(volW(1,1,0,0))+'</b>　🏐 普通 <b>'+volS1(volW(1,2,0,0))+'</b>　💨 快球 <b>'+volS1(volW(1,3,0,0))+'</b>　🔥 必殺 <b>'+volS1(volW(1,4,0,0))+' 秒</b></div>':G.game==='tug'&&!bot&&!nb?'':'<div class="wyrow"><span class="wyrl">🤖</span><div class="wystep"><button data-wy="botm"'+(nb?'':' disabled')+'>−</button><b>'+nb+'</b><button data-wy="botp"'+(room?'':' disabled')+'>＋</button></div></div>');
  if(hoopOn()) set.insertAdjacentHTML('beforeend','<div class="whooplim">⚡ '+LV[G.lv][0]+'：<b>'+h3s()+' 秒</b>內答對算 3 分</div>');
  } else set.innerHTML='<div class="wysum"><em>'+GAMES[G.game][0]+' '+GAMES[G.game][1]+'</em><em>'+QTS[G.qt][0]+' '+QTS[G.qt][1]+'</em><em>📶 '+LV[G.lv][0]+'</em>'+(hoopOn()?'<em>⚡ '+h3s()+' 秒內 3 分</em>':volOn()?'<em>⏳ 普通球 '+volSec()+' 秒</em><em>先拿 5 分</em>':'')+'</div>';
  // 動作
  var act=document.getElementById('wyact'), h='';
  if(G.spect&&!G.spEnd) h+='<div class="wyempty">⚔️ 對戰中 · 下一場就能加入</div>';
  if(team&&meIdx>=0){ var mt=S[meIdx].tm|0, tt=mt?0:1, direct=canMoveTo(S,meIdx,tt); h+='<button class="wyghost" data-wy="swap">'+(vol?'🔁 換隊友':(direct?'➡️ ':'🔁 ')+TEAMC[tt][2])+'</button>'; }
  if(host){ var P=participants().length, wn=waitN(); h+='<button class="wyready go" data-wy="start"'+(P>=minP()&&!wn?'':' disabled')+'>'+(wn?'⏳ 等 '+wn+' 人準備':P>=minP()?(P<2?'▶ 自己投 60 秒':'▶ 開始 · 👤'+P):(bot?'＋🤖':'⏳ 等人加入'))+'</button>'; }
  else if(!G.joining) h+='<button class="wyready'+(G.rdMe?' on':'')+'" data-wy="ready">'+(G.rdMe?'✅ 準備好了':'👆 準備')+'</button>';
  else h+='<div class="wyempty">📡 …</div>';
  act.innerHTML=h;
}
function refreshRoom(){ if(VIEW==='room'&&curHash==='battle'&&G) paintRoom(); }
function enterGame(){ VIEW='game'; G.dispQ=-1; if(curHash!=='battle') return; render(); }
function oppSeat(){ return G.mySeat===0?1:0; }
function seatInfo(i){ var s=G.seats[i]||{n:'對手',av:0}; return {n:i===G.mySeat?myName():s.n,av:i===G.mySeat?ME.av:s.av,tm:s.tm|0}; }
function arenaPlayers(hp0){ return G.seats.map(function(s,i){ var x=seatInfo(i); return {av:x.av,n:x.n,me:i===G.mySeat,tm:s.tm|0,left:!!s.left,hp:s.left?0:(hp0[i]==null?HPMAX:hp0[i])}; }); }
function renderGame(m){
  if(hoopOn()&&G.hoop) return hoopRender(m);
  if(volOn()&&G.vb) return volRender(m);
  var tug=G.game==='tug', rope=ropeG(G.game), me=seatInfo(G.mySeat<0?0:G.mySeat), op=seatInfo(oppSeat()), n=G.seats.length, big=n>4;
  m.innerHTML='<div class="view narrow wyv wyg">'
   +(tug?'<div class="wyhud">'+hudSide(me,'me')+'<div class="wyround" id="wyrnd"></div>'+hudSide(op,'op')+'</div>':G.game==='team'?'<div class="wyhud tm"><div class="wytc t0" id="wytc0"></div><div class="wyround" id="wyrnd"></div><div class="wytc t1" id="wytc1"></div></div>':'<div class="wyhud b"><div class="wyround" id="wyrnd"></div><div class="wyalive" id="wyalv"></div></div>')
   +'<div class="wystage'+(rope?' r'+(tug?'':' rt'):' b')+(big&&!rope?' b8':'')+((G.qt==='spell'||G.qt==='e2ct')&&TOUCH?' ty':'')+'"><canvas id="wycv"></canvas><div class="wyban" id="wyban"></div><button class="wyquit" data-wy="quit" aria-label="離開">✕</button></div>'
   +'<div class="wyqbox" id="wyqbox"></div></div>';
  var cv=document.getElementById('wycv');
  if(rope){ var rl=[], rr0=[]; if(tug){ rl.push({id:G.mySeat<0?0:G.mySeat,av:me.av,n:me.n,me:G.mySeat>=0}); rr0.push({id:oppSeat(),av:op.av,n:op.n}); } else G.seats.forEach(function(s,i){ var x=seatInfo(i); (teamOf(i)?rr0:rl).push({id:i,av:x.av,n:x.n,me:i===G.mySeat,left:!!s.left}); }); SC=new WYC.Rope(cv,ropeOpt(rl,rr0,!tug,false)); SC.pos=SC.target=scPos(); }
  else { var hp0=G.st==='rv'&&G.hpAfter&&G.role!=='h'?G.hpAfter:G.hp; SC=new Arena(cv,{players:arenaPlayers(hp0)}); SC.tgt=G.tgt; }
  if(G.st==='cd') countdown(); else if(G.st==='q') showQ(); else if(G.st==='rv'){ showQ(true); paintReveal(false); } else if(G.st==='end'){ showEndScene(); paintEnd(); }
  paintHud();
}
function hudSide(p,cls){ return '<div class="wyhs '+cls+'">'+avTag(p.av)+'<div><b>'+E(p.n)+'</b><small class="wycb"></small></div></div>'; }
function myPos(){ return G.mySeat===1?-G.pos:G.pos; }
/* 舞台上的位置：1 對 1 自己永遠在左邊；組隊固定紅左藍右 */
function scPos(){ return G.game==='team'?G.pos:myPos(); }
function curHp(){ return SC&&SC.pl?SC.pl.map(function(p){ return p.hp; }):G.hp; }
function paintHud(){
  if(!G) return; if(hoopOn()){ hoopHud(); return; } if(volOn()){ volHud(); return; } var r=document.getElementById('wyrnd'); if(r){ var i=Math.max(0,G.q); r.innerHTML=(G.st==='cd'?'⏳':'<b>'+(i+1)+'</b><small>／'+(G.qs.length||nq(G.game))+'</small>')+(G.st!=='cd'&&isCrit(i)?'<em>💥×'+(G.game==='tug'?2:1.5)+'</em>':''); }
  if(G.game==='team'){ [0,1].forEach(function(t){ var el=document.getElementById('wytc'+t); if(!el) return; var on=teamOn(), ds=0, mt=G.mySeat>=0&&teamOf(G.mySeat)===t; G.seats.forEach(function(_,k){ if(teamOf(k)===t) ds+=G.dmg[k]|0; }); el.className='wytc t'+t+(mt?' me':''); el.innerHTML='<b>'+TEAMC[t][1]+(mt?'<em>你的隊</em>':'')+'</b><small>'+on[t]+' 人 · 拉力 '+ds+'</small>'; }); return; }
  if(G.game==='tug'){
    var cbs=document.querySelectorAll('.wyhs .wycb'); var last=G.rs[G.rs.length-1]; if(cbs.length===2&&last){ var a=last[G.mySeat<0?0:G.mySeat]||[], b=last[oppSeat()]||[]; cbs[0].textContent=a[7]>=3?'🔥×'+a[7]:''; cbs[1].textContent=b[7]>=3?'🔥×'+b[7]:''; } return; }
  var hp=curHp(); if(SC&&SC.setAuto&&G.mySeat>=0&&G.st!=='end'&&G.st!=='cd'){ SC.setAuto(G.tgt<0&&alive(G.mySeat)?tgtOf(G.mySeat,null):-1); }
  var av=document.getElementById('wyalv'); if(av){ av.innerHTML=G.seats.map(function(s,k){ var dead=s.left||(hp[k]|0)<=0; return '<span class="'+(dead?'ko':'')+(k===G.mySeat?' me':'')+'">'+avTag(seatInfo(k).av,'wyavs')+'</span>'; }).join(''); }
}
function banner(txt,cls,ms){ var b=document.getElementById('wyban'); if(!b) return; b.className='wyban show '+(cls||''); b.innerHTML=txt; clearTimeout(banner._t); banner._t=setTimeout(function(){ b.className='wyban'; },ms||900); }
function countdown(){
  var qb=document.getElementById('wyqbox'); var team=G.game==='team';
  if(qb) qb.innerHTML='<div class="wycdq"><div class="wycdi"><span>'+GAMES[G.game][0]+'<small>'+GAMES[G.game][1]+'</small></span><span>'+QTS[G.qt][0]+'<small>'+QTS[G.qt][1]+'</small></span><span>📶<small>'+LV[G.lv][0]+'</small></span>'+(hoopOn()?'<span>⏱️<small>60 秒</small></span></div>':volOn()?'<span>⏳<small>'+volSec()+' 秒</small></span><span>🏆<small>先 5 分</small></span></div>':'<span>❓<small>'+nq(G.game)+' 題</small></span></div>')
    +(volOn()?'<div class="wvolcd"><span><b>🙌 接球</b>答錯就掉球，對面得分</span><span><b>💥 扣球</b>答錯只能托過去，對面很從容</span><span><b>⚡ 答越快</b>球越快，對面時間越少</span><span><b>🔥 必殺</b>接球和扣球都完美</span></div>':team?'<div class="wycdr"><span>✔️→💪 一起拉</span><span>🤝 全隊都對 ×1.2</span><span>⚡ 越快越大力</span><span>🚩 紅布條拉過自己的旗就贏</span></div>':hoopOn()?'<div class="whoopcd"><span class="a"><b>3 分</b>'+h3s()+' 秒內答對</span><span><b>2 分</b>超過 '+h3s()+' 秒</span><span class="x"><b>沒得投</b>答錯</span></div>':G.game==='tug'?'':'<div class="wycdr"><span>✔️→👊</span><span>⚡→💚5</span><span>🔥3→💚8</span><span>💪錯後對→💚</span><span>🛡️快答少挨打</span>'+'<span>🎯👆</span></div>')
    +(team&&G.mySeat>=0?'<div class="wycdt t'+teamOf(G.mySeat)+'">你在'+(teamOf(G.mySeat)?'右邊 ':'左邊 ')+TEAMC[teamOf(G.mySeat)][2]+' '+TEAMC[teamOf(G.mySeat)][1]+'</div>':'')+'</div>';
  paintHud(); var start=G.cdAt||now();
  [0,1,2].forEach(function(k){ setTimeout(function(){ if(!G||G.st!=='cd') return; banner(String(3-k),'cd',800); SFX.tick(); buzz(20); }, Math.max(0,k*1000-(now()-start))); });
  setTimeout(function(){ if(!G||G.st==='end') return; banner(hoopOn()?'開投！':volOn()?'開球！':ropeG(G.game)?'預備——拉！':'FIGHT!','go',900); SFX.go(); buzz([30,40,60]); }, Math.max(0,3000-(now()-start)));
}
function showQ(noReset){
  if(hoopOn()) return hoopShow();
  if(volOn()) return volShow();
  if(!G||VIEW!=='game'||curHash!=='battle') return;
  var q=G.q, it=G.qs[q]; if(!it) return;
  if(G.role==='g'&&G.qSeen!==q){ G.qSeen=q; G.qLocal=now(); }
  var qb=document.getElementById('wyqbox'); if(!qb) return; G.dispQ=q;
  var w=D.byL.get(it[0]), dir=it[2], crit=isCrit(q), body='', ows=(dir<2&&it[1]||[]).map(function(l){ return D.byL.get(l); }).filter(Boolean);
  if(dir>3) body='<div class="wyqb" id="wyqb">'+wqBody(it,false)+'</div>';
  else if(dir===0) body='<div class="wyw">'+E(w?w.w:it[0])+'</div><div class="wyk">'+(w&&w.kk?'['+E(w.kk[0])+'] ':'')+'🔤→🀄</div>';
  else if(dir===1) body='<div class="wyzh">'+E(w?mask(glossOf(w),ows.concat([w])):'')+'</div><div class="wyk">🀄→🔤</div>';
  else if(dir===2) body='<div class="wyzh">'+E(w?mask(glossOf(w),w):'')+'</div><div class="wyk">⌨️ '+E(it[0][0])+'… · '+it[0].length+'</div><div class="wyslots2">'+it[0].split('').map(function(c,k){ return '<i>'+(k===0?E(c):'')+'</i>'; }).join('')+'</div>';
  else body='<div class="wyw">'+E(w?w.w:it[0])+'</div><div class="wyk">'+(w&&w.kk?'['+E(w.kk[0])+'] ':'')+'✍️ 中文意思</div>';
  var ans=dir>3?'':dir<2?'<div class="wyopts" id="wyopts">'+it[1].map(function(l,k){ var x=D.byL.get(l); return '<button data-wyo="'+k+'"><span>'+E(dir===0?(x?mask(glossOf(x),[w,x]):l):(x?x.w:l))+'</span></button>'; }).join('')+'</div>'
    :'<div class="wyinr"><input id="wyin" class="wyin" '+(dir===2?'autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="latin" placeholder="type here"':'placeholder="中文" autocomplete="off"')+'><button id="wysub" data-wy="sub">➤</button></div>';
  qb.innerHTML='<div class="wytbar"><i id="wytb"></i></div>'+body+ans+'<div class="wyost" id="wyost"><span id="wywait"></span><span id="wyopa"></span></div>';
  if(crit&&!noReset){ banner('💥 ×'+(G.game==='tug'?2:1.5),'crit',1100); if(SC) SC.crit=1; SFX.crit(); } else if(SC&&!crit) SC.crit=0;
  var mine=(G.ans[q]||{})[G.mySeat]; if(mine&&mine.ok==null) mine=null;
  if(mine){ var bs=qb.querySelectorAll('#wyopts button'); [].forEach.call(bs,function(b,k){ b.disabled=true; if(k===mine.pick) b.classList.add('pick'); }); var inp=document.getElementById('wyin'); if(inp){ inp.value=G.myTxt[q]||''; inp.disabled=true; } }
  var st=document.getElementById('wywait');
  if(G.mySeat<0){ [].forEach.call(qb.querySelectorAll('button,input'),function(b){ b.disabled=true; }); if(st) st.textContent='👀'; }
  else if(G.game!=='tug'&&!alive(G.mySeat)&&st) st.innerHTML='👻 繼續練習';
  if((dir===0||dir===3||dir===7||dir===9)&&!noReset) setTimeout(function(){ say(it[0]); },120);
  if(dir>=2&&dir<4&&!noReset&&!mine){ var ip=document.getElementById('wyin'); if(ip) try{ ip.focus({preventScroll:true}); }catch(_){} }
  if(SC&&SC.waiting&&G.st==='q'&&!noReset) SC.waiting();
  paintHud(); paintOpState(); paintTimer();
}
function paintTimer(){ var tb=document.getElementById('wytb'); if(!tb||!G||G.st!=='q') return; var t0=G.role==='h'?G.qAt:G.qLocal; var left=clamp(1-(now()-(t0||now()))/limitMs(),0,1); tb.style.width=(left*100)+'%'; tb.className=left<.3?'low':''; }
function paintOpState(){ var el=document.getElementById('wyopa'); if(!el||!G) return; if(G.st!=='q'){ return; } var A=G.ans[G.q]||{};
  if(hoopOn()||volOn()) return; if(SC&&SC.setAns) G.seats.forEach(function(s,i){ SC.setAns(i,s.left?0:A[i]?2:1); if(s.left) SC.setLeft(i); });
  if(G.game==='team'){ var dn=0, all=0; G.seats.forEach(function(s,i){ if(s.left) return; all++; if(A[i]) dn++; }); el.innerHTML='<span class="wyop done">✓ '+dn+'/'+all+' 人</span>'; return; }
  el.innerHTML=G.seats.map(function(s,i){ if(i===G.mySeat||!alive(i)) return ''; return '<span class="wyop'+(A[i]?' done':'')+'">'+avTag(seatInfo(i).av,'wyavs')+(A[i]?'✓':'<i>…</i>')+'</span>'; }).join(''); }
function reveal(){ if(VIEW==='game'&&curHash==='battle'){ if(!document.getElementById('wyqbox')||G.dispQ!==G.q) showQ(true); paintReveal(true); } recordRound(); }
function recordRound(){ var it=G.qs[G.q], e=(G.rs[G.q]||[])[G.mySeat]; if(!it||!e||G.mySeat<0) return; if(it[2]===6){ if(!G.mis||!G.q) G.mis={}; G.mis[G.q]=WQ.missed(it,!!e[0],wqKey()); } var key=G.gid+':'+G.q; if(G.recd[key]) return;
  var mine=(G.ans[G.q]||{})[G.mySeat]; if(!(mine&&mine.ok!=null)&&!e[0]) return; G.recd[key]=1;
  var c0=window.__waCtx; window.__waCtx='battle';
  try{ if(it[2]===4){ window.__waCtx=c0; __wa.record(it[0],!!e[0],'bt',ansLabel(it,e,G.myTxt[G.q])); }
    else if(window.__mastery) (it[2]>3?WQ.words(it,!!e[0],wqKey()):[[it[0],!!e[0]]]).forEach(function(x){ if(x[2]==='soft'){ if(['new','weak','learn'].indexOf(__mastery.tier(x[0]))>=0) grade(x[0],1); return; } __mastery.answer(x[0],x[1],it[2]===2||it[2]===3?'bt':'guess'); }); }catch(err){ console.error(err); } window.__waCtx=c0; try{ Store.flush(); }catch(_){} }
function ansLabel(it,e,txt){ if(!e) return '—'; if(it[2]>3) return WQ?WQ.label(it,e[2],txt):'—'; if(it[2]<2){ var l=it[1]&&it[1][e[2]]; if(e[2]<0||!l) return '沒作答'; var x=D.byL.get(l); return it[2]===0?(x?glossOf(x):l):(x?x.w:l); } return txt||'沒作答'; }
function paintReveal(anim){
  var i=G.q, it=G.qs[i], ent=G.rs[i]; if(!it||!ent) return; var ms=G.mySeat, mine=ent[ms]||E0();
  var mok=!!mine[0], dir=it[2], ci=ciOf(it);
  if(dir>3){ var qx=document.getElementById('wyqb'); if(qx) qx.innerHTML=wqBody(it,true); if(anim&&(dir===4||dir===5)) setTimeout(function(){ if(G&&G.q===i&&G.st==='rv') say(WQ.sayOf(it)); },500); }
  if(noptOf(it)){ var bs=document.querySelectorAll('#wyopts button');
    [].forEach.call(bs,function(b,k){ b.disabled=true; if(k===ci) b.classList.add('right'); else if(ms>=0&&k===mine[2]) b.classList.add('wrong'); if(ms>=0&&k===mine[2]&&!b.querySelector('.wymine')) b.insertAdjacentHTML('beforeend','<em class="wymine">你</em>');
      var who=[]; ent.forEach(function(e,s){ if(s!==ms&&e&&e[2]===k&&seatOn(s)) who.push(avTag(seatInfo(s).av,'wyavop1')); }); if(who.length&&!b.querySelector('.wyavops')) b.insertAdjacentHTML('beforeend','<span class="wyavops">'+who.slice(0,5).join('')+'</span>'); }); }
  else if(dir<4){ var inp=document.getElementById('wyin'); if(inp){ inp.disabled=true; inp.classList.add(mok?'ok':'no'); } var qb=document.querySelector('.wyinr'); if(qb&&!document.getElementById('wyans')) qb.insertAdjacentHTML('afterend','<div class="wyans" id="wyans">✔ <b>'+E(dir===2?it[0]:zhList(D.byL.get(it[0])||{}).slice(0,3).join('、'))+'</b></div>'); }
  var st=document.getElementById('wywait'); if(st) st.innerHTML=ms<0?'':mok?'<b class="wyok">✔ '+(mine[1]/10).toFixed(1)+'s'+(mine[5]?' · 👊'+mine[5]:ropeG(G.game)&&mine[3]?' · 💪'+mine[3]:'')+(mine[8]&&mine[9]===ms?' · 💚'+mine[8]:mine[8]?' · 👻💚'+mine[8]:'')+'</b>':mine[2]<0&&!(G.myTxt[i])?'<b class="wyno">⏰</b>':'<b class="wyno">✘</b>';
  var hb=G.hb||G.seats.map(function(){ return HPMAX; });
  var oa=document.getElementById('wyopa'); if(oa) oa.innerHTML=G.game==='team'?[0,1].map(function(t){ var n=0, k=0; ent.forEach(function(e,s){ if(e&&seatOn(s)&&teamOf(s)===t){ n++; if(e[0]) k++; } }); return '<span class="wyop tmr t'+t+(k&&k===n?' all':'')+'">'+TEAMC[t][2]+' ✓ '+k+'/'+n+'</span>'; }).join(''):ent.map(function(e,s){ if(s===ms||!e||!seatOn(s)) return ''; if(!ropeG(G.game)&&(hb[s]|0)<=0&&!e[0]) return ''; return '<span class="wyop '+(e[0]?'okk':'nok')+'">'+avTag(seatInfo(s).av,'wyavs')+(e[0]?'✓':'✗')+'</span>'; }).join('');
  if(!SC){ return; }
  if(!anim){ if(ropeG(G.game)){ if(SC.clearAns) SC.clearAns(); SC.setPos(scPos()); } paintHud(); return; }
  if(ms>=0){ if(mok) SFX.ok(); else { SFX.bad(); buzz(80); } }
  var crit=isCrit(i);
  if(G.game==='team'){ revealTeam(ent,ms,mine,crit); return; }
  if(G.game==='tug'){ var o=ent[oppSeat()]||E0(), si=ms<0?0:ms, oi=oppSeat();
    if(mok&&mine[7]>=3) setTimeout(function(){ if(G&&SC&&!SC.dead){ banner('🔥 '+mine[7]+' 連擊','streak',900); SFX.streak(mine[7]); } },700); else if(mok&&mine[10]===1) setTimeout(function(){ if(G&&SC&&!SC.dead){ banner('💪 追趕 +15%','cb',900); SFX.comeback(); } },700);
    setTimeout(function(){ if(!SC||SC.dead) return; if(mine[3]>0) SC.pull(si,mine[3],{fast:mine[1]<30,combo:mine[7],crit:crit}); else SC.miss(si);
      setTimeout(function(){ if(!SC||SC.dead) return; if(o[3]>0) SC.pull(oi,o[3],{fast:o[1]<30,combo:o[7],crit:crit}); else SC.miss(oi); SC.setPos(myPos()); SFX.pull(Math.abs(mine[3]-o[3])>20||crit); paintHud(); },260); },380);
    return; }
  var hp=hb.slice(), order=[], step=G.seats.length>4?330:480; ent.forEach(function(e,s){ if(e&&e[5]>0&&e[4]>=0) order.push(s); }); order.sort(function(a,b){ return (ent[a][1]-ent[b][1])||(a-b); });
  var sc=SC; sc.pl.forEach(function(p,s){ p.combo=(ent[s]||[])[7]|0; if(p.hp!==hp[s]&&hp[s]!=null&&!p.left) p.hp=hp[s]; });
  ent.forEach(function(e,s){ if(e&&!e[0]&&hp[s]>0&&seatOn(s)) setTimeout(function(){ if(!sc.dead) sc.miss(s); },250); });
  order.forEach(function(s,k){ var e=ent[s]; setTimeout(function(){ if(sc.dead) return; hp[e[4]]=Math.max(0,hp[e[4]]-e[5]); sc.attack(s,e[4],e[5],{crit:crit,fast:!!e[6],combo:e[7],hp:hp[e[4]],mine:s===ms||e[4]===ms,sh:e[10]}); paintHud(); },400+k*step); });
  var tH=400+order.length*step+250;
  setTimeout(function(){ if(sc.dead) return; ent.forEach(function(e,s){ if(e&&e[8]>0&&e[9]>=0&&sc.pl[e[9]]){ var m=e[11]|0, why=e[9]!==s?'👻':(m&1?'⚡':'')+(m&2?'🔥':'')+(m&4?'💪':''); sc.healFx(e[9],e[8],e[9]!==s?s:null,why); if((m&4)&&e[9]===ms&&e[9]===s){ SFX.comeback(); banner('💪 回血 +'+e[8],'cb',1000); } } });
    ent.forEach(function(e,s){ if(e&&e[0]&&(e[7]|0)>=3&&sc.pl[s]&&!sc.pl[s].ko) sc.streak(s,e[7]); if(s===ms&&e&&e[0]&&(e[7]|0)>=3) banner('🔥 '+e[7]+' 連擊','streak',900); });
    paintHud(); },tH);
  setTimeout(function(){ if(sc.dead||!G) return; var fin=G.role==='h'?G.hp:(G.hpAfter||hp); fin.forEach(function(v,s){ sc.setHp(s,G.seats[s]&&G.seats[s].left?0:v); }); paintHud(); },tH+450);
}
/* 組隊揭曉：照作答快慢一個一個出力 → 全隊都對就齊力 → 繩子移動 */
function revealTeam(ent,ms,mine,crit){
  var sc=SC, ord=[], live=function(){ return G&&!sc.dead&&SC===sc; }; ent.forEach(function(e,s){ if(e&&e[3]>0&&seatOn(s)) ord.push(s); }); ord.sort(function(a,b){ return ent[a][1]-ent[b][1]; });
  var st=Math.min(170,900/Math.max(1,ord.length)); sc.clearAns();
  ent.forEach(function(e,s){ if(e&&!e[0]&&seatOn(s)) setTimeout(function(){ if(live()) sc.miss(s); },220); });
  ord.forEach(function(s,k){ var e=ent[s]; setTimeout(function(){ if(!live()) return; sc.pull(s,e[3],{fast:!!e[6],combo:e[7],crit:crit}); if(s===ms) SFX.pull(crit); else if(k%2===0) SFX.pull(false); },320+k*st); });
  var end=320+ord.length*st+120, syn=[-1,-1]; ord.forEach(function(s){ if(ent[s][11]) syn[teamOf(s)]=1; });
  setTimeout(function(){ if(!live()) return; [0,1].forEach(function(t){ if(syn[t]>0) sc.syn(t?'R':'L'); }); var mt=ms>=0?teamOf(ms):-1; if(mt>=0&&syn[mt]>0){ banner('🤝 齊力 ×1.2','cb',1100); SFX.streak(5); buzz([30,30,60]); } else if(mine[7]>=3){ banner('🔥 '+mine[7]+' 連擊','streak',900); SFX.streak(mine[7]); } else if(mine[10]&&mine[0]){ banner('💪 追趕 +15%','cb',900); SFX.comeback(); }
    sc.setPos(scPos()); SFX.pull(true); paintHud(); },end);
}
function myRes(){ var e=G.endR||{}, r=e.r||[]; if(G.mySeat<0) return {res:0,place:0}; var pl=r.indexOf(G.mySeat); if(e.tie&&!(hoopOn()&&pl>1)||hoopSolo()) return {res:0,place:hoopOn()?0:pl};
  if(tmG()) return {res:e.wt<0?0:teamOf(G.mySeat)===e.wt?1:-1,place:pl}; return {res:pl===0?1:-1,place:pl}; }
function humansIn(){ return G.seats.filter(function(s,i){ return i!==G.mySeat&&!s.bot; }).length; }
/* 12-28 對戰結算：打完 +10、每贏過一個真人 +10；投籃只給贏過人的 +5／人。
   電腦不算：場上沒有真人對手就不給（每題的經驗照給）。自己要答滿 5 題；中途認輸不給。 */
function matchXP(noRec,mr){
  if(noRec||G.mySeat<0||!G.endR||(G.endR.why==='left'&&mr.res<0)) return;
  var me=G.mySeat, e=G.endR, foes=[];
  G.seats.forEach(function(s,i){ if(i!==me&&!s.bot&&!(tmG()&&teamOf(i)===teamOf(me))) foes.push(i); });
  if(!foes.length) return;
  var pre=G.gid+':', n=Object.keys(G.recd||{}).filter(function(k){ return k.indexOf(pre)===0; }).length;
  if(n<5||!window.__pg||!__pg.addXP) return;
  var r=e.r||[], beat=foes.filter(function(i){
    if(hoopOn()) return (G.dmg[me]|0)>(G.dmg[i]|0);
    if(tmG()) return mr.res>0;
    return !e.tie&&r.indexOf(me)>=0&&r.indexOf(me)<r.indexOf(i); }).length;
  var x=hoopOn()?5*beat:10+10*beat; if(!x) return;
  /* 當天第 4 場起每場少一成，最少剩兩成。場數記在 pg.mr[日]，跟著雲端取大。 */
  var p=__pg.pg(), t=__pg.T(), h=p.mr||(p.mr={}), k=h[t]=(h[t]||0)+1, pct=Math.max(20,100-10*Math.max(0,k-3));
  x=Math.max(1,Math.round(x*pct/100)); __pg.addXP(x); toast('+'+x+' ⚡ '+(beat?'贏過 '+beat+' 位真人':'打完一場')+(pct<100?'（今天第 '+k+' 場，'+pct+'%）':''));
}
function finish(noRec){
  if(!G) return; var mr=myRes(), key=G.game+'.'+G.qt;
  if(G.saved!==G.gid){ G.saved=G.gid; G.res=mr.res; G.place=mr.place;
    var ok=!noRec&&G.mode==='net'&&G.mySeat>=0&&humansIn()>0&&G.endR&&G.endR.why!=='hostleft'&&G.endR.why!=='lost'&&!(volOn()&&!G.seats.some(function(s,i){ return !s.bot&&teamOf(i)!==teamOf(G.mySeat); })); /* 排球：對面要有真人才算勝敗 */
    if(ok&&!(G.endR.why==='left'&&mr.res<0)) G.recAfter=addRec(key,mr.res); else G.recAfter=REC();
    G.colNew=0; if(!noRec&&G.mySeat>=0&&G.endR&&!(G.endR.why==='left'&&mr.res<0)) G.colNew=addCh(ME.av,mr.res>0);
    try{ saveHist(); }catch(e){ console.error(e); }
    try{ matchXP(noRec,mr); }catch(e){ console.error(e); } }
  if(VIEW!=='game'||curHash!=='battle') return;
  try{ showEndScene(true); }catch(x){ console.error(x); }
  var e=G.endR||{};
  setTimeout(function(){ if(!G||G.st!=='end') return; var res=G.res; if(hoopSolo()){ SFX.win(); banner(G.dmg[G.mySeat]+' 分','win',2000); return; } if(res>0){ SFX.win(); banner(G.game==='team'?TEAMC[e.wt][1]+'勝利！':e.why==='ko'?'K.O.！你贏了':'你贏了！','win',2200); } else if(res<0){ SFX.lose(); banner(G.game==='team'?TEAMC[e.wt][1]+'獲勝':G.game==='brawl'||hoopOn()?'第 '+(G.place+1)+' 名':e.why==='ko'?'被 K.O. 了…':'差一點！','lose',2200); } else banner(G.mySeat<0?'結束':'平手','cd',1800); },e.why==='ko'?700:200);
  setTimeout(paintEnd, e.why==='ko'?1500:900);
}
function showEndScene(anim){ if(!SC||SC.dead||!G) return; if(hoopOn()) return hoopPodium(); if(volOn()){ if(SC.over&&G.vb&&(G.endR||{}).wt>=0) SC.over((G.endR.wt===volMt())?-1:1,G.res>0); return; } var e=G.endR||{}, r=e.r||[];
  if(SC.clearAns) SC.clearAns();
  if(G.game==='tug'){ SC.setPos(myPos()); if(!SC.ko){ var res=myRes().res; SC.koAnim(res>0?'L':res<0?'R':null); } }
  else if(G.game==='team'){ SC.setPos(G.pos); if(!SC.ko) SC.koAnim(e.wt===0?'L':e.wt===1?'R':null); }
  else if(r.length&&!e.tie){ SC.winner(r[0]); } }
function saveHist(){
  if(G.mySeat<0) return;
  var items=G.qs.map(function(it,q){ if(!it||q>G.q) return null; var ent=G.rs[q]||[], e=ent[G.mySeat], mine=(G.ans[q]||{})[G.mySeat]; if(!e&&!(mine&&mine.ok!=null)) return null; var ok=e?e[0]:(mine.ok?1:0); var ee=e||[ok,0,mine.pick];
    var row=[it[0],it[2],ok?1:0,ansLabel(it,ee,G.myTxt[q]),G.seats.map(function(_,s){ var x=ent[s]; return s===G.mySeat?-1:(x?(x[0]?1:0):-1); })]; if(it[2]===6&&G.mis&&G.mis[q]) row.push(G.mis[q],it[1]); return row; }).filter(Boolean);
  var hx={t:now(),g:G.game,qt:G.qt,lv:G.lv,m:G.mode,me:G.mySeat,ps:G.seats.map(function(s,i){ var x=seatInfo(i); return [x.n,x.av,s.tm|0]; }),res:G.res,pl:G.place,why:(G.endR||{}).why||'',it:items,wt:(G.endR||{}).wt,ph:ropeG(G.game)?(G.ph||[]).slice(0,G.q+1).map(function(v){ return v==null?null:Math.round(v); }):undefined,ct:G.seats.map(function(_,i){ return G.dmg[i]|0; })}; if(hoopOn()&&G.hoop){ hx.hb=G.hoop.best; hx.sh=G.hoop.S.map(function(x){ return x.slice(1,4); }); } if(volOn()&&G.vb){ hx.sc=G.vb.sc.slice(); hx.vs=G.vb.S; hx.own=G.vb.own; }
  addHist(hx); try{ if(window.__wa) __wa.logBattle(hx); }catch(e){ console.error(e); }
}
var MEDAL=['🥇','🥈','🥉'];
function placeList(){ var e=G.endR||{}, r=e.r||[]; if(G.game==='tug'||r.length<2) return ''; var hp=G.hp||[];
  if(G.game==='team') return teamCard(r,e.wt,function(i){ var x=seatInfo(i); return [x.n,x.av,teamOf(i)]; },G.dmg,G.mySeat,function(i){ return G.seats[i]&&G.seats[i].left; });
  return '<div class="wyplc">'+r.map(function(s,k){ var x=seatInfo(s); return '<div class="wypl'+(s===G.mySeat?' me':'')+'"><span>'+(MEDAL[k]||k+1)+'</span>'+avTag(x.av)+'<b>'+E(x.n)+'</b><small>👊'+(G.dmg[s]|0)+' · '+(G.seats[s]&&G.seats[s].left?'🚪':(hp[s]|0)>0?'❤️'+(hp[s]|0):'💀')+'</small></div>'; }).join('')+'</div>'; }
/* 組隊結果：兩隊並排，每人出了多少力，MVP 加皇冠 */
function teamCard(r,wt,info,ct,me,left){ var mx=1, mvp=-1; r.forEach(function(i){ var v=ct[i]|0; if(v>mx) mx=v; if(v>0&&(mvp<0||v>(ct[mvp]|0))) mvp=i; });
  return '<div class="wytr">'+[0,1].map(function(t){ var ix=r.filter(function(i){ return info(i)[2]===t; }).sort(function(a,b){ return (ct[b]|0)-(ct[a]|0); }), tot=ix.reduce(function(a,i){ return a+(ct[i]|0); },0);
    return '<div class="wytrc t'+t+(wt===t?' w':'')+'"><div class="wytrh">'+(wt===t?'🏆 ':'')+TEAMC[t][1]+'<small>💪'+tot+'</small></div>'+ix.map(function(i){ var x=info(i); return '<div class="wytrp'+(i===me?' me':'')+'">'+avTag(x[1])+'<div><b>'+(i===mvp?'👑 ':'')+E(x[0])+(left(i)?' 🚪':'')+'</b><i><u style="width:'+Math.round((ct[i]|0)/mx*100)+'%"></u></i></div><span>'+(ct[i]|0)+'</span></div>'; }).join('')+'</div>'; }).join('')+'</div>'; }
/* 每一題結束時紅布條在哪裡：往上＝自己這邊領先；點的顏色是自己那題對或錯 */
function ropeChart(ph,oks,g,me,h){ ph=(ph||[]).slice(0,20); if(ph.length<2) return ''; var sg=g==='team'?((h?((h.ps[me]||[])[2]|0):(me>=0?teamOf(me):0))===1?-1:1):(me===1?-1:1);
  var W=320, H=92, n=ph.length, last=0, pts=ph.map(function(v,i){ if(v==null) v=last; last=v; return [22+(W-34)*(i+1)/n, H/2-clamp(v*sg,-100,100)/100*(H/2-12), v*sg]; }), d='M22 '+H/2+pts.map(function(p){ return 'L'+p[0].toFixed(1)+' '+p[1].toFixed(1); }).join('');
  var big=0, bi=-1; pts.forEach(function(p,i){ var df=p[2]-(i?pts[i-1][2]:0); if(Math.abs(df)>Math.abs(big)){ big=df; bi=i; } });
  return '<div class="wyrpc"><div class="wyrpt"><b>繩子走勢</b><small>'+(bi>=0?'第 '+(bi+1)+' 題變化最大（'+(big>0?'+':'−')+Math.abs(Math.round(big))+'）':'')+'</small></div><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="每題後繩子的位置"><rect x="22" y="12" width="'+(W-34)+'" height="'+(H/2-12)+'" class="up"/><rect x="22" y="'+H/2+'" width="'+(W-34)+'" height="'+(H/2-12)+'" class="dn"/><line x1="22" x2="'+(W-12)+'" y1="'+H/2+'" y2="'+H/2+'" class="ax"/><text x="2" y="20">我們</text><text x="2" y="'+(H-14)+'">對方</text><path d="'+d+'"/>'+pts.map(function(p,i){ return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="4" class="'+(oks[i]?'ok':'no')+'"/>'; }).join('')+'</svg><div class="wyrpk"><span class="ok">你答對</span><span class="no">你答錯</span></div></div>'; }
function histTeam(h){ if(h.g!=='team'||!h.ct) return ''; var ps=h.ps||[]; return teamCard(ps.map(function(_,i){ return i; }),h.wt==null?-1:h.wt,function(i){ return [ps[i][0],ps[i][1],ps[i][2]|0]; },h.ct,h.me,function(){ return false; }); }
/* 紀錄頁上方：各玩法勝率＋最常用的角色 */
function histSum(H){ var by={}; H.forEach(function(h){ var e=by[h.g]||(by[h.g]=[0,0]); e[0]++; if(h.res>0) e[1]++; }); var ch=CH(), top=Object.keys(ch).filter(function(k){ return (ch[k][0]|0)>0&&WYC.LIST[k]; }).sort(function(a,b){ return ch[b][0]-ch[a][0]; }).slice(0,4);
  return '<div class="wyhsum"><div class="wyhsg">'+Object.keys(GAMES).filter(function(g){ return by[g]; }).map(function(g){ return '<div><i>'+GAMES[g][0]+'</i><b>'+(g==='hoop'?Math.max.apply(null,[0].concat(H.filter(function(h){ return h.g===g; }).map(function(h){ return (h.ct||[])[h.me]|0; })))+'<small> 分</small>':by[g][1]+'<small>/'+by[g][0]+' 勝</small>')+'</b><small>'+GAMES[g][1]+(g==='hoop'?'最高':'')+'</small></div>'; }).join('')+'</div>'+(top.length?'<div class="wyhsc">'+top.map(function(k){ return '<div>'+avTag(+k)+'<span><b>'+WYC.LIST[k].n+'</b><small>'+ch[k][0]+' 場 '+(ch[k][1]|0)+' 勝</small></span></div>'; }).join('')+'</div>':'')+'</div>'; }
/* 結算：新解鎖的角色／配色 */
function unlockCard(){ if(G.mySeat<0) return ''; var nw=newCh(), a=[]; if(nw.length){ var i=nw[nw.length-1]; a.push([i,'Lv '+WYC.LIST[i].lv+' 解鎖角色',WYC.LIST[i].n+(nw.length>1?' 等 '+nw.length+' 隻':'')]); } if(G.colNew){ var id=WYC.idOf(ME.av), c=G.colNew>=COLN[2]?2:1; a.push([id+64*c,'出場 '+G.colNew+' 場','新配色']); }
  return a.map(function(x){ return '<button class="wyunl" data-wy="pickav" data-av="'+x[0]+'">'+avTag(x[0],'wyunli')+'<span><small>🎉 '+x[1]+'</small><b>'+E(x[2])+'</b></span><em>去換 ›</em></button>'; }).join(''); }
function rvOthers(a,ps){ var o=a.filter(function(v){ return v>=0; }); if(o.length>3) return '<i class="ok wyrvc">👥 '+o.filter(function(v){ return v>0; }).length+'/'+o.length+'</i>'; return a.map(function(v,s){ return v<0||!ps[s]?'':'<i class="'+(v?'ok':'no')+'">'+avTag(ps[s][1],'wyavs')+'</i>'; }).join(''); }
function reviewRows(items,ps,me){ return '<div class="wyrv">'+items.map(function(x,k){ var w=D.byL.get(x[0]); return '<div class="wyrvr '+(x[2]?'ok':'no')+'"><span class="wyrvn">'+(k+1)+'</span>'+((x[1]|0)>3&&WQ&&WQ.rowName(x)||'<button class="wyrvw" data-w="'+E(x[0])+'"><b>'+E(w?w.w:x[0])+'</b><small>'+E(w?glossOf(w):'')+'</small></button>')+'<span class="wyrva"><small>'+(['🔤→🀄','🀄→🔤','⌨️','✍️'][x[1]|0]||(WQ&&WQ.IC[x[1]|0])||'')+'</small>'+(x[2]?'✔':'✘')+' '+E(String(x[3]||'').slice(0,22))+'</span><span class="wyrvo">'+rvOthers(x[4]||[],ps)+'</span></div>'; }).join('')+'</div>'; }
/* 錯的字、錯的作文題分開再練 */
function wrongOf(items,wr){ var b=window.__wa?__wa.badOf(items):items.filter(function(x){ return !x[2]; }).map(function(x){ return [x[0],0]; }), o=[]; b.forEach(function(x){ if(!!x[1]===!!wr&&o.indexOf(x[0])<0&&!(window.__phb&&__phb.has(x[0]))) o.push(x[0]); }); return o; }
function againBtns(items,a){ var w=wrongOf(items,0), c=wrongOf(items,1); return (w.length?'<button class="wyghost" data-wy="'+a+'">🎮 錯的 '+w.length+' 個字再練</button>':'')+(c.length?'<button class="wyghost" data-wa="ids" data-ids="'+E(c.join(','))+'">✍️ 錯的 '+c.length+' 題作文再練</button>':''); }
function paintEnd(){
  if(!G||G.st!=='end'||VIEW!=='game') return; var qb=document.getElementById('wyqbox'); if(!qb) return; if(hoopOn()&&G.hoop&&G.hoop.fin) return hoopPaintEnd(qb); if(volOn()&&G.vb) return volPaintEnd(qb);
  var res=G.res||0, my=0, ms=0, cnt=0, best=0, cb=0;
  var h=HIST()[0], items=h&&h.t&&h.g===G.game?h.it:[], ps=G.seats.map(function(s,i){ var x=seatInfo(i); return [x.n,x.av]; });
  items.forEach(function(x,q){ var e=(G.rs[q]||[])[G.mySeat]; if(x[2]){ my++; if(e){ ms+=e[1]*100; cnt++; } cb++; best=Math.max(best,cb); } else cb=0; });
  var wrong=items.filter(function(x){ return !x[2]; });
  var why=(G.endR||{}).why, o=G.recAfter||REC(), e=G.endR||{};
  var title=G.mySeat<0?'結束':G.game==='team'?(res>0?'🏆 勝利':res<0?'💪 輸了':'🤝 平手'):G.game==='brawl'?(res>0?'🏆 冠軍！':'第 '+((G.place|0)+1)+' 名'):(res>0?'🏆 勝利':res<0?'💪 再接再厲':'🤝 平手');
  qb.innerHTML='<div class="wyend '+(res>0?'win':res<0?'lose':'draw')+'"><div class="wyet">'+title+(why==='left'?'<small>'+(G.lastSur?'🏳️ '+E(G.lastSur)+' 投降':'🚪 有人離開')+'</small>':why==='sur'?'<small>🏳️ 房主投降</small>':why==='hostleft'?'<small>👑🚪 不算</small>':why==='lost'?'<small>📡✘ 不算</small>':'')+'</div>'
   +placeList()
   +(ropeG(G.game)?ropeChart(G.ph,items.map(function(x){ return x[2]; }),G.game,G.mySeat):'')
   +unlockCard()
   +'<div class="wystats"><div><b>'+my+'/'+items.length+'</b><small>✔</small></div><div><b>'+(cnt?(ms/cnt/1000).toFixed(1):'–')+'s</b><small>⚡</small></div><div><b>'+best+'</b><small>🔥</small></div>'+(G.mySeat>=0?'<div><b>'+(G.dmg[G.mySeat]|0)+'</b><small>'+(ropeG(G.game)?'💪':'👊')+'</small></div>':'')+'</div>'
   +(G.mode==='net'?'<div class="wyrecl">'+rankOf(o)[0]+' '+rankOf(o)[1]+' · 🏅'+sum(o.w)+' 💔'+sum(o.l)+(o.st>=2?' · 🔥'+o.st:'')+'</div>':'')
   +'<div class="wyend2" id="wyend2"></div>'
   +(wrong.length?againBtns(items,'drill'):'<div class="wysec">💯</div>')
   +reviewRows(items,ps,G.mySeat)+'</div>';
  paintEndBtns();
}
function paintEndBtns(){ var b=document.getElementById('wyend2'); if(!b||!G||G.st!=='end') return;
  var gone=G.mode==='net'&&(G.hostGone||G.gone);
  var anyRd=G.role==='h'?candSeats().some(function(s,i){ return i>0&&!s.bot&&G.pinfo[s.peer]&&G.pinfo[s.peer].rd&&G.pinfo[s.peer].gid===G.gid; }):!!(G.hs&&G.hs.rd);
  b.innerHTML='<button class="wyghost" data-wy="lobby">🚪</button><button class="wyghost" data-wy="room">🏠 房間</button><button class="wyready'+(G.rdMe?' on':'')+'" data-wy="again"'+(gone?' disabled':'')+'>'+(gone?'👑🚪':G.mode==='bot'?'🔁 再來':anyRd?'🔁 再來 · 有人在等！':'🔁 再來')+'</button>';
}

/* ---------- 🏀 投籃（12-23）：60 秒各投各的，答對投一顆；限時內答對算 3 分（看難度 1.8–2.5 秒），其他 2 分 ----------
   題目：房主給一個亂數種子，每個人照種子在自己手機上出題，所以大家的單字順序一樣、不用等對方
   分數：每人把自己的成績放在 presence（ho），電腦的成績由房主放（bs）；時間各自倒數，最後才比 */
var HTM=60000, H3S={easy:1.8,mid:2,hard:2.5,mix:2.2}, HCD=3400, HQT=['mix','e2c','c2e','phr'];
/* 投籃、排球的題目和四個選項（單字題、片語題共用） */
function hvQ(it){ var d=it[2];
  if(d>8){ var P=window.__phb; return {q:'<div class="whoopq wphbhv">'+P.ask(it,false)+'</div>',say:d===9?it[0]:null,o:P.opts(it),zh:d===9}; }
  var w=D.byL.get(it[0]), ows=(it[1]||[]).map(function(l){ return D.byL.get(l); }).filter(Boolean), txt=d===0?(w?w.w:it[0]):(w?mask(glossOf(w),ows.concat([w])):'');
  return {q:'<div class="whoopq"><div class="'+(d===0?'wyw':'wyzh')+'">'+E(txt)+'</div>'+(d===0&&w&&w.kk?'<small>['+E(w.kk[0])+']</small>':'')+'</div>',say:d===0?it[0]:null,zh:d===0,
    o:it[1].map(function(l){ var x=D.byL.get(l); return String(d===0?(x?mask(glossOf(x),[w,x]):l):(x?x.w:l)); })}; }
/* 三分球的時限：字越難給越久（秒），整場都是 60 秒 */
function h3s(lv){ return Math.round((H3S[lv||(G&&G.lv)]||2)*(G&&G.game==='hoop'&&G.qt==='phr'?15:10))/10; }
function h3(){ return h3s()*1000; }
function hoopOn(){ return !!G&&G.game==='hoop'; }
function hsKey(){ return 'vocab.wy.hs.'+pidv(); }
function cleanHs(m){ var o={}; if(m&&typeof m==='object') for(var k in LV){ var v=Math.floor(+m[k]); if(v>0&&v<=400) o[k]=v; } return o; }
function HS(){ return cleanHs(ls(hsKey(),{})); }
function seeded(seed,fn){ var r=Math.random, a=seed>>>0; Math.random=function(){ a=(a+0x6D2B79F5)>>>0; var t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; try{ return fn(); } finally{ Math.random=r; } }
function hoopQ(i){ var H=G.hoop; while(H.qs.length<=i){ var n=H.qs.length, it=null, last=null; for(var k=0;k<10&&!it;k++){ last=seeded(H.seed+n*7919+k*104729,function(){ return genQs(G.lv,1,G.qt); })[0]||last; if(last&&!H.used[last[0]]) it=last; } it=it||last; if(!it) return null; H.used[it[0]]=1; H.qs.push(it); } return H.qs[i]; }
/* S：[分數,三分,兩分,失誤,連進,第幾次出手,這次幾分,投完] */
function hoopInit(seed){ G.hoop={seed:seed>>>0,used:{},qs:[],i:-1,S:G.seats.map(function(){ return [0,0,0,0,0,0,0,0]; }),best:0,ms:0,wr:0,lock:0,bot:{},rec:0}; G.qs=G.hoop.qs; G.q=-1; G.rs=[]; G.ans={}; G.myTxt={}; G.recd={}; G.ph=[]; G.cb=[]; G.hp=[]; G.dmg=G.seats.map(function(){ return 0; }); G.endR=null; G.saved=false; G.lastA=null; G.rdMe=false; }
function hoopMine(){ return G.hoop&&G.mySeat>=0?[G.gid].concat(G.hoop.S[G.mySeat]):null; }
function hoopStart(){ hoopInit(Math.floor(Math.random()*4e9)); G.st='cd'; G.cdAt=now(); publish(); lobbyPresence(); enterGame(); }
function hoopState(){ var H=G.hoop; return {role:'h',v:5,n:myName(),av:ME.av,game:'hoop',qt:G.qt,lv:G.lv,gid:G.gid,st:G.st,seats:G.seats.map(function(s){ return [s.peer||s.id||'',s.n,s.av,s.left?1:0,s.bot?1:0,0]; }),seed:H?H.seed:0,hot:G.hot||[],el:G.st==='cd'?now()-G.cdAt:9999,ho:hoopMine(),bs:H?G.seats.map(function(s,i){ return s.bot?H.S[i]:0; }):null,rd:G.rdMe?1:0}; }
function hoopApply(hs){ G.hs=hs; G.hostGone=false; G.game='hoop'; var live=G.st==='cd'||G.st==='q', gid=hs.gid|0, st=hs.st, S=(Array.isArray(hs.seats)?hs.seats:[]).slice(0,4).map(function(a){ a=Array.isArray(a)?a:[]; return {peer:String(a[0]||''),n:cleanName(a[1]),av:avFix(a[2]),left:!!a[3],bot:!!a[4],tm:0}; });
  if(live&&G.hoop){ if(gid===G.gid) S.forEach(function(s,i){ var o=G.seats[i]; if(o&&o.peer===s.peer&&s.left&&!o.left){ o.left=true; toast('🚪 '+o.n+' 離開了'); if(SC&&SC.setOp) SC.setOp(hoopOps()); } }); hoopSync(); return; }
  G.qt=HQT.indexOf(hs.qt)>=0?hs.qt:'mix'; G.lv=LV[hs.lv]?hs.lv:'mix'; G.seats=S; var ms=-1; S.forEach(function(s,i){ if(s.peer&&s.peer===G.myPeer) ms=i; }); G.mySeat=ms;
  if((st==='cd'||st==='q')&&gid!==G.gid&&ms>=0){ G.gid=gid; G.spect=false; G.hot=cleanHot(hs.hot); hoopInit(+hs.seed||1); G.st='cd'; G.cdAt=now()-clamp(+hs.el||0,0,2300); publish(); enterGame(); return; }
  if((st==='wait'||st==='end')&&G.gid!==gid) G.gid=gid;
  if(ms<0&&st!=='wait'&&(st!=='end'||G.st!=='end')){ G.spect=true; G.spEnd=st==='end'; if(G.st!=='end') G.st='wait'; if(VIEW!=='room'){ VIEW='room'; render(); } refreshRoom(); return; }
  G.spect=false; if(G.st==='end') paintEndBtns(); refreshRoom(); }
/* 把別人（和電腦）的最新成績套進來；有新的出手就在場上投給你看 */
function hoopSync(){ var H=G&&G.hoop; if(!H||G.st==='wait'||H.fin) return; var ch=false; G.seats.forEach(function(s,i){ if(i===G.mySeat) return; var a=null; if(s.bot){ if(G.role==='h') return; a=G.hs&&Array.isArray(G.hs.bs)&&(G.hs.gid|0)===G.gid?G.hs.bs[i]:null; } else { var p=G.pinfo[s.peer]; a=p&&Array.isArray(p.ho)&&(p.ho[0]|0)===G.gid?p.ho.slice(1):null; } if(!Array.isArray(a)) return;
    a=a.slice(0,8).map(function(v){ return clamp(Math.floor(+v)||0,0,400); }); while(a.length<8) a.push(0); a[0]=a[1]*3+a[2]*2; var o=H.S[i]; if(a[5]<o[5]) return; if(a[5]>o[5]) hoopFx(i,a[6],a[4]); if(a.join()!==o.join()){ H.S[i]=a; ch=true; } }); if(ch) hoopHud(); }
function hoopFx(i,p,streak){ if(!SC||SC.dead||!SC.opShot) return; var k=hoopOps().findIndex(function(x){ return x.id===i; }); if(k<0) return; if(p>0) SC.opShot(k,p,streak); else SC.opMiss(k); }
function hoopOps(){ var o=[]; G.seats.forEach(function(s,i){ if(i!==G.mySeat) o.push({id:i,av:s.av,n:s.n,left:!!s.left}); }); return o; }
function hoopBots(t){ var H=G.hoop, ch=false, sk={easy:.88,mid:.82,hard:.74,mix:.8}[G.lv]||.8; G.seats.forEach(function(s,i){ if(!s.bot) return; var b=H.bot[i], S=H.S[i]; if(!b){ b=H.bot[i]={k:rnd(.82,1.2),wr:0}; b.t0=H.t0; plan(); }
    function plan(){ b.ok=Math.random()<sk; b.ms=clamp((1500+Math.pow(Math.random(),1.5)*3000)*b.k*h3s()/2,900,5200); }
    if(S[7]||t-b.t0<b.ms) return; if(b.t0+b.ms>H.t0+HTM){ S[7]=1; return; } var p=b.ok?(b.ms<=h3()?3:2):0; hoopAdd(S,p); hoopFx(i,p,S[4]); b.wr=p?0:b.wr+1; b.t0=b.t0+b.ms+(p?250:1600); plan(); ch=true; }); if(ch){ hoopHud(); if(G.mode==='net') publish(); } }
function hoopAdd(S,p){ if(p){ S[0]+=p; S[p===3?1:2]++; S[4]++; } else { S[3]++; S[4]=0; } S[5]++; S[6]=p; }
function hoopTick(t){ var H=G.hoop; if(!H) return;
  if(G.st==='cd'){ if(t-G.cdAt>=HCD){ G.st='q'; H.t0=t; if(G.role==='h') publish(); hoopNext(); } return; }
  if(G.st!=='q') return; if(G.role==='h') hoopBots(t); var el=t-H.t0;
  if(el>=HTM&&!H.over){ H.over=t; H.S[G.mySeat][7]=1; if(G.role==='h') G.seats.forEach(function(s,i){ if(s.bot) H.S[i][7]=1; }); publish(); SFX.buzzer(); buzz([80,40,120]); if(SC&&SC.buzzer) SC.buzzer(); if(VIEW==='game'&&curHash==='battle') banner('時間到！','go',1300); hoopShow(); hoopHud(); }
  if(H.over){ hoopSync(); var wait=G.seats.some(function(s,i){ return i!==G.mySeat&&!s.left&&!s.bot&&!H.S[i][7]; })&&!(G.gone); if(t-H.over>1700&&(!wait||t-H.over>9000)) hoopEnd(); } }
function hoopNext(){ if(!hoopOn()||G.st!=='q') return; var H=G.hoop; if(H.over) return; H.i++; var it=hoopQ(H.i); if(!it){ H.i--; return; } G.q=H.i; H.qAt=now(); H.lock=0; H.res=null; if(SC&&SC.ready) SC.ready(); hoopShow(true); setTimeout(function(){ if(hoopOn()&&G.hoop===H) try{ hoopQ(H.i+1); }catch(_){} },90); }
function hoopAns(k){ if(!hoopOn()||G.st!=='q') return; var H=G.hoop, t=now(), it=H.qs[H.i]; if(!it||H.over||H.lock||t-H.qAt<160||t-H.t0>=HTM) return; var ms=t-H.qAt, ok=k===ciOf(it), p=ok?(ms<=h3()?3:2):0, S=H.S[G.mySeat], q=H.i;
  hoopAdd(S,p); G.dmg[G.mySeat]=S[0]; if(ok){ H.best=Math.max(H.best,S[4]); H.ms+=ms; H.wr=0; } else H.wr++; H.lock=1; H.res={k:k,ok:ok,p:p};
  G.ans[q]={}; G.ans[q][G.mySeat]={ok:ok,ms:ms,pick:k}; var e=E0(); e[0]=ok?1:0; e[1]=Math.round(ms/100); e[2]=k; e[3]=p; e[7]=S[4]; G.rs[q]=[]; G.rs[q][G.mySeat]=e;
  if(ok){ SFX.shot(); buzz(p===3?[15,20,25]:15); if(SC&&SC.shoot) SC.shoot(p,S[4]); if(S[4]===3||S[4]>0&&S[4]%5===0) hoopStreak(S[4]); } else { SFX.bad(); buzz(70); if(SC&&SC.miss) SC.miss(); }
  hoopMark(); hoopHud(); if(G.mode==='net') publish(); var w=ok?230:Math.min(3200,800+800*H.wr); H.pen=ok?0:t+w; if(!ok) H.pw=w;
  setTimeout(function(){ if(hoopOn()&&G.hoop===H&&H.i===q&&!H.over) hoopNext(); },w); }
function hoopStreak(n){ if(VIEW==='game'&&curHash==='battle') banner('🔥 連進 '+n+' 球','streak',900); SFX.streak(Math.min(n,7)); }
/* 題目區：高度固定，換題時按鈕不會跑位 */
function hoopShow(fresh){ if(!hoopOn()||VIEW!=='game'||curHash!=='battle') return; var qb=document.getElementById('wyqbox'), H=G.hoop; if(!qb||!H) return;
  if(H.over){ qb.innerHTML='<div class="whoopov"><b>🏀 時間到</b><span>'+(G.seats.some(function(s,i){ return i!==G.mySeat&&!s.left&&!H.S[i][7]; })?'等其他人投完最後一球…':'結算中…')+'</span></div>'; return; }
  var it=H.qs[H.i]; if(!it) return; G.dispQ=H.i; var Q=hvQ(it);
  qb.innerHTML='<div class="whoopbar" id="whoopbar"><i id="whoopt"></i><b id="whoopl">3 分</b></div>'+Q.q
   +'<div class="wyopts whoopo" id="wyopts">'+Q.o.map(function(tx,k){ var L=tx.length*(Q.zh?1:.55); return '<button data-wyo="'+k+'" class="'+(L>19?'xs':L>9?'s':'')+'"><span>'+E(tx)+'</span></button>'; }).join('')+'</div>';
  if(H.res) hoopMark(); else if(fresh&&Q.say) say(Q.say); hoopLoop(); }
function hoopMark(){ var H=G.hoop, bs=document.querySelectorAll('#wyopts button'), it=H.qs[H.i], ci=ciOf(it); [].forEach.call(bs,function(b,k){ b.disabled=true; if(k===ci) b.classList.add('right'); else if(k===H.res.k) b.classList.add('wrong'); }); var l=document.getElementById('whoopl'), bar=document.getElementById('whoopbar'); if(bar) bar.className='whoopbar '+(H.res.ok?(H.res.p===3?'g3':'g2'):'no'); if(l) l.textContent=H.res.ok?'+'+H.res.p:'沒進'; }
var HL=0;
function hoopLoop(){ var id=++HL, H=G.hoop; requestAnimationFrame(function f(){ if(id!==HL||!G||G.hoop!==H||G.st!=='q'||curHash!=='battle'||VIEW!=='game') return; var t=now(), i=document.getElementById('whoopt'); 
    if(i&&!H.over){ var bar=i.parentNode; if(H.lock){ if(H.pen) i.style.width=clamp((H.pen-t)/H.pw*100,0,100)+'%'; } else { var u=(t-H.qAt)/h3(); i.style.width=clamp(1-u,0,1)*100+'%'; if(u>=1&&!bar.classList.contains('l2')){ bar.classList.add('l2'); document.getElementById('whoopl').textContent='2 分'; if(SC&&SC.late) SC.late(); } } }
    hoopClock(); requestAnimationFrame(f); }); }
function hoopClock(){ var el=document.getElementById('whoopc'), H=G.hoop; if(!el||!H) return; var left=G.st==='cd'||!H.t0?HTM:Math.max(0,HTM-(now()-H.t0)), s=Math.ceil(left/1000), tx=left<=10000&&left>0&&G.st==='q'?(left/1000).toFixed(1):String(s); if(el._t!==tx){ el._t=tx; el.textContent=tx; el.className='whoopc'+(left<=10000?' low':''); if(left<=5000&&left>0&&el._s!==s){ el._s=s; SFX.tick(); } } }
function hoopHud(){ var H=G&&G.hoop, el=document.getElementById('whooph'); if(!el||!H) return; hoopClock(); var top=Math.max.apply(null,H.S.map(function(x){ return x[0]; })), solo=G.seats.length<2, bs=HS()[G.lv]|0;
  var ord=G.seats.map(function(_,i){ return i; }).sort(function(a,b){ return (b===G.mySeat)-(a===G.mySeat)||a-b; });
  el.innerHTML=ord.map(function(i){ var s=G.seats[i], x=seatInfo(i), S=H.S[i]; return '<div class="whoopp'+(i===G.mySeat?' me':'')+(s.left?' out':'')+(top>0&&S[0]===top&&!solo?' top':'')+'">'+avTag(x.av,'wyav')+'<span><small>'+(i===G.mySeat?'你':E(x.n.replace(/^電腦/,'')))+'</small><b>'+S[0]+(S[4]>=3&&!s.left?'<em>🔥'+S[4]+'</em>':'')+'</b></span></div>'; }).join('')+(solo?'<div class="whoopp goal"><span><small>'+LV[G.lv][0]+'最高分</small><b>'+(bs||'–')+'</b></span></div>':''); el.style.setProperty('--n',Math.max(2,ord.length)); }
function hoopRender(m){ var x=seatInfo(G.mySeat);
  m.innerHTML='<div class="view narrow wyv wyg whoopv"><div class="whooph" id="whooph"></div><div class="wystage whoops"><canvas id="wycv"></canvas><div class="whoopc" id="whoopc">60</div><div class="wyban" id="wyban"></div><button class="wyquit" data-wy="quit" aria-label="離開">✕</button></div><div class="wyqbox whoopb" id="wyqbox"></div></div>';
  hoopHud(); hoopFit(); SC=new window.__wyh.Court(document.getElementById('wycv'),{lim:h3s(),me:{av:x.av,num:myLv()},op:hoopOps(),sfx:{swish:function(p){ SFX.swish(p); },bank:function(){ SFX.bank(); }}});
  if(G.st==='cd') countdown(); else if(G.st==='q'){ hoopShow(); if(G.hoop.over) SC.over=true; } else if(G.st==='end'){ showEndScene(); paintEnd(); } hoopHud(); }
/* 球場高度＝畫面剩下的空間：四個選項一定要露在底部導覽列上面 */
function hoopFit(){ var cv=document.getElementById('wycv'); if(!cv||!hoopOn()||!cv.closest('.whoops')) return; var vh=window.innerHeight, nv=document.getElementById('nav'), nr=nv?nv.getBoundingClientRect():null, bot=nr&&nr.top>vh*.6?nr.top:vh-14, y=cv.getBoundingClientRect().top+(window.scrollY||0); cv.parentNode.style.setProperty('--hh',Math.round(clamp(bot-y-(vh<=680?238:256)-8,140,460))+'px'); }
window.addEventListener('resize',function(){ if(hoopOn()&&VIEW==='game') hoopFit(); });
function hoopEnd(){ var H=G.hoop; if(H.fin) return; hoopSync(); var S=H.S, r=G.seats.map(function(_,i){ return i; }).sort(function(a,b){ return (G.seats[a].left?1:0)-(G.seats[b].left?1:0)||S[b][0]-S[a][0]||S[b][1]-S[a][1]||S[a][3]-S[b][3]||a-b; }), tie=r.length>1&&!G.seats[r[1]].left&&[0,1,3].every(function(k){ return S[r[0]][k]===S[r[1]][k]; })&&(r[0]===G.mySeat||r[1]===G.mySeat);
  G.dmg=S.map(function(x){ return x[0]; }); H.fin=r.map(function(i,k){ var x=seatInfo(i); return {i:i,n:x.n,av:x.av,me:i===G.mySeat,left:!!G.seats[i].left,S:S[i].slice(),pl:tie&&k===1?0:k}; });
  var my=S[G.mySeat][0], o=HS(), old=o[G.lv]|0; H.old=old; H.nr=my>old; if(H.nr){ o[G.lv]=my; lss(hsKey(),o); try{ BOARD.pushMine(); }catch(_){} }
  G.q=H.qs.length-1; G.st='end'; G.endR={r:r,why:'time',tie:tie?1:0,wt:-1}; G.rdMe=false; if(G.mode==='net'){ publish(); lobbyPresence(); } hoopCommit(); finish(); }
/* 熟悉度等整場結束（或中途離開）再一次記，投籃時才不會卡 */
function hoopCommit(){ var H=G&&G.hoop; if(!H||H.rec) return; H.rec=1; var q0=G.q; try{ hoopCap(); for(var q=0;q<H.qs.length;q++) if(G.rs[q]){ G.q=q; recordRound(); } } finally{ window.__xpHalf=null; G.q=q0; } }
/* 12-28 每天投籃前 10 局經驗照給，之後減半。局數記在 pg.hr[日]，跟著雲端逐格取大。 */
function hoopCap(){ try{ if(!window.__pg||!G.rs.some(Boolean)) return; var p=__pg.pg(), t=__pg.T(), h=p.hr||(p.hr={}); h[t]=(h[t]||0)+1; __pg.save(); if(h[t]>10){ window.__xpHalf={a:0}; toast('今天投籃超過 10 局，這局經驗減半'); } }catch(e){ console.error(e); } }
window.addEventListener('pagehide',function(){ try{ if(hoopOn()&&G.st==='q') hoopCommit(); }catch(_){} });
function hoopSolo(){ return hoopOn()&&G.seats.length<2; }
function hoopPodium(){ var H=G.hoop; if(H&&H.fin&&SC&&SC.podium){ var L=H.fin.filter(function(x){ return !x.left; }).map(function(x){ return {av:x.av,sc:x.S[0],pl:x.pl}; }); L.party=G.res>0||H.nr; SC.podium(L); } }
function hoopList(rows){ return '<div class="wyplc whoopl">'+rows.map(function(x){ return '<div class="wypl'+(x.me?' me':'')+'"><span>'+(MEDAL[x.pl]||x.pl+1)+'</span>'+avTag(x.av)+'<b>'+E(x.n)+(x.left?' 🚪':'')+'</b><small>3 分×'+x.S[1]+'<u>2 分×'+x.S[2]+'</u></small><strong>'+x.S[0]+'</strong></div>'; }).join('')+'</div>'; }
function hoopPaintEnd(qb){ var ck9=document.getElementById('whoopc'); if(ck9) ck9.style.display='none'; var H=G.hoop, h=HIST()[0], items=h&&h.g==='hoop'?h.it:[], my=G.dmg[G.mySeat]|0, S=H.S[G.mySeat], res=G.res||0, n=S[1]+S[2], tot=n+S[3], solo=H.fin.length<2, o=G.recAfter||REC(), wrong=items.filter(function(x){ return !x[2]; });
  qb.innerHTML='<div class="wyend '+(res>0||solo?'win':res<0?'lose':'draw')+'"><div class="wyet">'+(solo?'🏀 '+my+' 分':res>0?'🏆 第一名！':res<0?'第 '+((G.place|0)+1)+' 名':'🤝 平手')+'</div>'
   +(H.nr?'<div class="whoopnr">🎉 '+LV[G.lv][0]+'新紀錄 '+my+' 分'+(H.old?'<small>原本 '+H.old+'</small>':'')+'</div>':'<div class="whoopnr no">'+LV[G.lv][0]+'最高分 '+(HS()[G.lv]|0)+(H.old>my?'<small>差 '+(H.old-my)+' 分</small>':'')+'</div>')
   +(solo?'':hoopList(H.fin))+unlockCard()
   +'<div class="wystats whoopst"><div><b>'+S[1]+'</b><small>三分球</small></div><div><b>'+S[2]+'</b><small>兩分球</small></div><div><b>'+(tot?Math.round(n/tot*100):0)+'%</b><small>答對率</small></div><div><b>'+H.best+'</b><small>最多連進</small></div><div><b>'+(n?(H.ms/n/1000).toFixed(1):'–')+'</b><small>平均秒數</small></div></div>'
   +(G.mode==='net'?'<div class="wyrecl">'+rankOf(o)[0]+' '+rankOf(o)[1]+' · 🏅'+sum(o.w)+' 💔'+sum(o.l)+'</div>':'')
   +'<div class="wyend2" id="wyend2"></div>'+(wrong.length?againBtns(items,'drill'):'')+(items.length?reviewRows(items,[],0):'<div class="wyempty">這場沒有出手</div>')+'</div>';
  paintEndBtns(); }
document.addEventListener('keydown',function(e){ if(hoopOn()&&G.st==='q'&&VIEW==='game'&&curHash==='battle'&&/^[1-4]$/.test(e.key)&&!e.repeat&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')&&!document.querySelector('.wypad')) hoopAns(+e.key-1); });

/* ---------- 🏐 二對二排球（12-23）：先拿 5 分 ----------
   一次來回＝第一下接球舉起來、第二下扣球，兩個人每次輪流當接球和扣球。球飛過來的時間就是作答時間，碰到球之前要先答對。
   答越快品質越好（完美／不錯／勉強）。過網的球速 pw：0 托過去、1 慢球（勉強）、2 普通（不錯）、3 快球（完美）、4 必殺（接球也完美）；球越快，對面作答的時間越短（VSP）。
   接球的品質決定隊友扣球有多少時間（VST）。接球答錯＝掉球，對面得分；扣球答錯＝把球托過去；發球答錯＝軟發球。每過一次網，時間再少一點。
   房主當裁判：state v:6，T＝現在這一下（題目也在裡面），R＝上一下的結果；其他人把答案放 va。畫面在 wyvb.js */
var VWIN=5, VC=380, VPT=2700, VB={easy:3000,mid:3300,hard:3600,mix:3300}, VK=[['🏐','發球'],['🙌','接球'],['💥','扣球']], VG=['','勉強','不錯','完美'], VSP=[1.6,1.3,1,.74,.56], VST=[1,.8,1,1.2], VSN=['🎈 托過來','🐢 慢球','🏐 普通球','💨 快球','🔥 必殺'], VTN=['','😵 舉歪了','👌 舉得不錯','✨ 舉得漂亮'];
/* 這一下有幾毫秒：k 0 發球、1 接球、2 扣球；x＝過網幾次 */
function volW(k,pw,g,x){ var b=(VB[G.lv]||3300)*(G.qt==='phr'?1.35:1), m=k===0?1.15:k===1?VSP[pw|0]:VST[g|0]; return Math.round(Math.max(1500,b*m*(1-Math.min(8,x|0)*.03))); }
function volPw(T,g){ return T.k===1?0:T.k===2&&g===3&&T.g===3?4:g; }
function volS1(ms){ return (ms/1000).toFixed(1); }
function volOn(){ return !!G&&G.game==='volley'; }
function volLive(){ return volOn()&&(G.st==='cd'||G.st==='q'); }
function tmG(){ return !!G&&(G.game==='team'||G.game==='volley'); }
function volSec(lv){ return (VB[lv||(G&&G.lv)]||3300)/1000; }
/* 一定要有 4 個人，不夠的用電腦補 */
function volFill(){ if(!volOn()||G.role!=='h') return; var k=0; while(G.bots.length<3&&k++<4){ var n0=G.bots.length; addBot(true); if(G.bots.length===n0) break; } }
function volState(){ var V=G.vb, live=V&&G.st!=='wait'; return {role:'h',v:6,n:myName(),av:ME.av,game:'volley',qt:G.qt,lv:G.lv,cov:ME.cov===0?0:1,gid:G.gid,st:G.st,seats:G.seats.map(function(s){ return [s.peer||s.id||'',s.n,s.av,s.left?1:0,s.bot?1:0,s.tm===1?1:0]; }),sq:G.swReq?[G.swReq.from,G.swReq.to]:null,
  own:live?V.own:null,el:G.st==='cd'?now()-G.cdAt:9999,T:live?V.T:null,R:live?V.R:null,sc:live?V.sc:null,sts:live?V.S:null,end:G.endR,rd:G.rdMe?1:0}; }
function volInit(own){ G.vb={sc:[0,0],dsc:[0,0],n:-1,T:null,R:null,own:own,srv:0,si:[0,0],rc:[0,0],x:0,used:{},S:G.seats.map(function(){ return [0,0,0,0,0,0,0,0,0]; }),seenT:-1,seenR:-1,seenP:-1,mine:{},best:0,hits:0,rec:0}; G.hoop=null; G.qs=[]; G.q=-1; G.rs=[]; G.ans={}; G.myTxt={}; G.recd={}; G.ph=[]; G.cb=[]; G.hp=[]; G.dmg=G.seats.map(function(){ return 0; }); G.endR=null; G.saved=false; G.lastA=null; G.lastV=null; G.rdMe=false; G.lastSur=null; }
/* 每個位置由誰作答：真人答自己的；隊友是電腦時，可以選「隊友也我來答」 */
function volOwn(){ return G.seats.map(function(s,i){ if(!s.bot) return i; if(ME.cov===0) return i; var h=-1; G.seats.forEach(function(x,k){ if(!x.bot&&x.tm===s.tm) h=k; }); return h<0?i:h; }); }
function volStart(){ volInit(volOwn()); var V=G.vb; V.srv=Math.random()<.5?0:1; V.si=[Math.random()<.5?0:1,Math.random()<.5?0:1]; V.rc=[Math.random()<.5?0:1,Math.random()<.5?0:1]; G.st='cd'; G.cdAt=now(); publish(); lobbyPresence(); enterGame(); }
function volTeam(t){ var o=[]; G.seats.forEach(function(s,i){ if((s.tm===1?1:0)===t) o.push(i); }); return o; }
function volMt(){ return G.mySeat>=0?teamOf(G.mySeat):0; }
function volMine(p){ return G.mySeat>=0&&G.vb.own[p]===G.mySeat; }
function volAI(p){ var o=G.seats[G.vb.own[p]]; return !o||!!o.bot||!!o.left; }
function volQ(){ var V=G.vb, it=null, k=0; while(k++<12){ var q=genQs(G.lv,1,G.qt)[0]; if(!q) continue; it=q; if(!V.used[q[0]]) break; } if(it) V.used[it[0]]=1; return it; }
/* 房主：排下一下。k 0 發球 1 接球 2 扣球 */
function volNext(k,p,o,delay){ var V=G.vb, w=volW(k,o.pw,o.g,V.x); V.n++;
  V.T={n:V.n,k:k,p:p,w:w,pw:o.pw|0,g:o.g|0,x:V.x,it:volQ(),d:delay|0}; V.T0=now()+(delay|0); V.plan=null; }
function volServe(delay){ var V=G.vb; V.x=0; V.hits=0; V.last=-1; volNext(0,volTeam(V.srv)[V.si[V.srv]],{},delay); }
function volGrade(ms,w){ var u=ms/w; return u<=.55?3:u<=.8?2:1; }
/* 房主：這一下的結果 */
function volResolve(ok,ms,pick){ var V=G.vb, T=V.T, p=T.p, t=teamOf(p), S=V.S[p], g=ok?volGrade(ms,T.w):0, R={n:T.n,ok:ok?1:0,ms:Math.round(ms),pick:pick,g:g,pw:0,pt:null}, o=1-t; if(V.R&&V.R.n===T.n) return;
  if(ok){ S[7]+=Math.round(ms/100); S[8]++; if(g===3) S[5]++; V.hits++; } if(T.k){ S[T.k===1?1:3]++; if(ok) S[T.k===1?0:2]++; }
  if(T.k===1&&!ok){ var atk=V.last>=0&&T.pw>0; if(atk) V.S[V.last][4]++; V.sc[o]++; R.pt=[o,!atk?0:V.lastK===0?1:T.pw===4?3:2,V.last]; V.srv=o; V.si[o]^=1; V.R=R; V.ptAt=now()+VC; V.best=Math.max(V.best,V.hits); if(V.sc[o]>=VWIN) V.fin=o; }
  else { R.pw=ok?volPw(T,g):0; if(R.pw===4) S[6]++; V.R=R;
    if(T.k===1){ var tm=volTeam(t); volNext(2,tm[0]===p?tm[1]:tm[0],{g:g},VC); } else { V.last=ok?p:-1; V.lastK=T.k; if(T.k===2) V.x++; var r=volTeam(o)[V.rc[o]]; V.rc[o]^=1; volNext(1,r,{pw:R.pw},VC); } }
  volRes(R); if(R.pt) volPoint(R.pt); if(G.mode==='net') publish(); }
/* 所有人：播出這一下的結果 */
function volRes(R){ var V=G.vb; if(R.n<=V.seenR) return; V.seenR=R.n; V.cur=V.shown; if(!V.shown||V.shown.n!==R.n) return; V.res=R; V.hitAt=now()+VC; V.ptxt=null;
  if(SC&&SC.contact) SC.contact(R); volMark(); volHud(); }
function volPoint(pt){ var V=G.vb, n=V.seenR; if(V.seenP===n) return; V.seenP=n; V.pt=pt; var mt=volMt(), won=pt[0]===mt;
  setTimeout(function(){ if(!volOn()||G.vb!==V||G.st==='end') return; var mp=Math.max(V.sc[0],V.sc[1])>=VWIN-1; if(SC&&SC.point) SC.point(won?-1:1,mp); volHud(true); volMark(); if(VIEW!=='game'||curHash!=='battle') return;
    var who=pt[2]>=0&&volMine(pt[2]); banner(won?(['對面漏接！','發球得分！','扣球得分！','必殺得分！'][pt[1]]||'得分！'):'對面得分',won?'win':'lose',1500); if(won){ SFX.vpoint(); buzz(who?[30,40,60]:30); } else { SFX.vlost(); buzz(60); }
  },VC+350); }
/* 所有人：開始這一下 */
function volBegin(T,el){ var V=G.vb; V.seenT=T.n; V.shown=T; V.res=null; V.pt=null; V.dsc=V.sc.slice(); V.t0=now()-(el||0); G.q=T.n; G.qs[T.n]=T.it; volScene(T,el); if(T.k===0&&T.n>=0){ var mx=Math.max(V.sc[0],V.sc[1]); SFX.whistle(); if(mx===VWIN-1&&VIEW==='game'&&curHash==='battle') banner(V.sc[0]===V.sc[1]?'最後一分':V.sc[volMt()]===mx?'賽末點！':'對面賽末點','go',1100); }
  volShow(true); volHud(); }
function volScene(T,el){ if(!SC||SC.dead||!SC.touch) return; var o=1-teamOf(T.p); SC.touch({k:T.k,p:T.p,w:T.w/1000,el:(el||0)/1000,pw:T.pw,g:T.g}); }
function volTick(t){ var V=G.vb; if(!V) return; if(G.st==='cd'){ if(t-G.cdAt>=3400){ G.st='q'; if(G.role==='h'){ volServe(0); publish(); } } return; } if(G.st!=='q') return;
  if(V.shown&&!V.res&&volMine(V.shown.p)&&V.shown.n===V.seenT&&t-V.t0>V.shown.w) volAnsGo(-1);
  if(G.role==='h'){ if(V.ptAt){ if(t-V.ptAt>VPT){ V.ptAt=0; if(V.fin!=null){ volEnd(V.fin,'time'); return; } volServe(0); publish(); } return; }
    var T=V.T; if(!T) return; if(V.seenT<T.n){ if(t>=V.T0) volBegin(T,0); return; } if(V.R&&V.R.n===T.n) return; var el=t-V.t0;
    if(volAI(T.p)){ var P=V.plan; if(!P||P.n!==T.n) P=V.plan=volBot(T); if(el>=P.ms) volResolve(P.ok,P.ms,P.pick); }
    else if(!volMine(T.p)){ var pi=G.pinfo[(G.seats[V.own[T.p]]||{}).peer], a=pi&&pi.va; if(a&&(a[0]|0)===G.gid&&(a[1]|0)===T.n){ var pk=clamp(a[3]|0,-1,3); volResolve(pk>=0&&pk===ciOf(T.it),clamp(+a[2]||0,0,T.w),pk); } else if(el>T.w+1700) volResolve(false,T.w,-1); } }
  else if(V.T&&V.seenT<V.T.n&&t>=V.T0) volBegin(V.T,0); }
/* 電腦也要時間想：來球太快、想不完就漏接（想的時間不會因為球快而變短）。領先時想得慢一點、落後時快一點，比分才咬得住 */
function volBot(T){ var V=G.vb, a=({easy:.85,mid:.83,hard:.81,mix:.83}[G.lv]||.83)-V.x*.01, t=teamOf(T.p), need=(VB[G.lv]||3300)/3000*(1300+1850*Math.random())*(1+.08*(V.sc[t]-V.sc[1-t])), hu=G.seats.some(function(s,i){ return !s.bot&&!s.left&&teamOf(i)===teamOf(T.p); }); if(hu){ a+=.04; need*=.94; } if(need>T.w) return {n:T.n,ok:false,ms:T.w,pick:-1}; var ok=Math.random()<a, ci=ciOf(T.it);
  return {n:T.n,ok:ok,ms:Math.round(need),pick:ok?ci:pick([0,1,2,3].filter(function(k){ return k!==ci; }))}; }
function volAns(k){ var V=G&&G.vb; if(!V||G.st!=='q'||!V.shown||V.res||!volMine(V.shown.p)||now()-V.t0<170) return; volAnsGo(k); }
function volAnsGo(k){ var V=G.vb, T=V.shown, n=T.n; if(V.mine[n]) return; var ms=k<0?T.w:clamp(now()-V.t0,0,T.w), ok=k>=0&&k===ciOf(T.it), g=ok?volGrade(ms,T.w):0; V.mine[n]=1;
  G.ans[n]={}; G.ans[n][G.mySeat]={ok:ok,ms:ms,pick:k}; var e=E0(); e[0]=ok?1:0; e[1]=Math.round(ms/100); e[2]=k; e[3]=g; G.rs[n]=[]; G.rs[n][G.mySeat]=e; if(k<0) G.myTxt[n]='';
  if(ok) buzz(g===3?[15,20,25]:15); else { SFX.bad(); buzz(70); }
  if(G.role==='h'){ volResolve(ok,ms,k); return; }
  G.lastV=[G.gid,n,Math.round(ms),k]; publish(); var pw=ok?volPw(T,g):0; volRes({n:n,ok:ok?1:0,ms:ms,pick:k,g:g,pw:pw,pt:null}); }
/* 其他玩家套用房主狀態 */
function volCleanT(a){ if(!a||typeof a!=='object') return null; var it=sanitizeQs([a.it],1)[0], p=a.p|0; if(!it||(it[2]>1&&it[2]<9)||!G.seats[p]) return null; return {n:clamp(a.n|0,0,9999),k:clamp(a.k|0,0,2),p:p,w:clamp(+a.w||3000,1200,8000),pw:clamp(a.pw|0,0,4),g:clamp(a.g|0,0,3),x:clamp(a.x|0,0,99),it:it,d:clamp(a.d|0,0,2000)}; }
function volApply(hs){ G.hs=hs; G.hostGone=false; G.game='volley'; G.qt=HQT.indexOf(hs.qt)>=0?hs.qt:'mix'; G.lv=LV[hs.lv]?hs.lv:'mix'; G.cov=hs.cov?1:0; var st=hs.st, gid=hs.gid|0, live=G.st==='cd'||G.st==='q', ns=(Array.isArray(hs.seats)?hs.seats:[]).slice(0,4).map(function(a){ a=Array.isArray(a)?a:[]; return {peer:String(a[0]||''),n:cleanName(a[1]),av:avFix(a[2]),left:!!a[3],bot:!!a[4],tm:a[5]===1?1:0}; });
  if(live&&gid===G.gid) ns.forEach(function(s,i){ if(s.left&&G.seats[i]&&!G.seats[i].left) toast('🚪 '+s.n+' 離開了，電腦接手'); }); if(!(G.st==='end'&&st==='end'&&gid===G.gid)||!G.vb) G.seats=ns; var ms=-1; ns.forEach(function(s,i){ if(s.peer&&s.peer===G.myPeer) ms=i; }); G.mySeat=ms;
  if(Array.isArray(hs.sq)&&String(hs.sq[1])===G.myPeer&&G.askedSq!==hs.sq.join('>')){ G.askedSq=hs.sq.join('>'); askSwap(String(hs.sq[0])); } else if(!hs.sq) G.askedSq=null;
  if((st==='cd'||st==='q')&&gid!==G.gid&&ms>=0){ G.gid=gid; G.spect=false; volInit((Array.isArray(hs.own)?hs.own:[]).slice(0,4).map(function(x){ return clamp(x|0,0,3); })); G.st='cd'; G.cdAt=now()-(st==='cd'?clamp(+hs.el||0,0,2300):3400); publish(); enterGame(); }
  if((st==='wait'||st==='end')&&G.gid!==gid) G.gid=gid;
  if(ms<0&&st!=='wait'&&(st!=='end'||G.st!=='end')){ G.spect=true; G.spEnd=st==='end'; if(G.st!=='end') G.st='wait'; if(VIEW!=='room'){ VIEW='room'; render(); } refreshRoom(); return; }
  G.spect=false; var V=G.vb;
  if(V&&gid===G.gid&&(G.st==='cd'||G.st==='q')){
    if(Array.isArray(hs.sc)) V.sc=[clamp(hs.sc[0]|0,0,VWIN),clamp(hs.sc[1]|0,0,VWIN)]; if(Array.isArray(hs.sts)) V.S=hs.sts.slice(0,4).map(function(a){ return numsN(a,9).map(function(v){ return clamp(v|0,0,9999); }); }); if(Array.isArray(hs.own)) V.own=hs.own.slice(0,4).map(function(x){ return clamp(x|0,0,3); });
    if(st==='q'&&G.st==='cd') G.st='q';
    var T=volCleanT(hs.T), R=hs.R&&typeof hs.R==='object'?hs.R:null, rn=R?R.n|0:-1; if(T&&(!V.T||T.n>V.T.n)) { V.T=T; V.T0=Math.max(now()+(V.seenT<0?0:V.res&&V.res.n===T.n-1?0:T.d),V.hitAt||0); }
    if(R&&V.shown&&rn===V.shown.n){ volRes({n:rn,ok:R.ok?1:0,ms:+R.ms||0,pick:clamp(R.pick|0,-1,3),g:clamp(R.g|0,0,3),pw:clamp(R.pw|0,0,4),pt:null}); if(Array.isArray(R.pt)&&V.seenP!==rn) volPoint([R.pt[0]===1?1:0,clamp(R.pt[1]|0,0,3),clamp(R.pt[2]|0,-1,3)]); if(V.T&&V.T.n>rn) V.T0=Math.max(V.T0,V.hitAt||0); }
    if(st==='end'){ var e=hs.end||{}; volFinish({r:(Array.isArray(e.r)?e.r:[]).slice(0,4).map(function(x){ return clamp(x|0,0,3); }),why:e.why==='left'?'left':'time',tie:0,wt:e.wt===1?1:0}); return; } }
  if(st==='wait'&&G.st!=='wait'&&G.st!=='end'){ G.st='wait'; VIEW='room'; render(); }
  if(G.st==='end') paintEndBtns(); refreshRoom(); }
function volLeft(i){ var t=teamOf(i), hum=function(k){ return G.seats.some(function(s,j){ return !s.bot&&!s.left&&teamOf(j)===k; }); }, had=G.seats.some(function(s,j){ return !s.bot&&j!==i&&teamOf(j)!==t; }); if(had&&!hum(t)&&hum(1-t)){ volEnd(1-t,'left'); return; } toast(G.seats[i].n+' 的位置由電腦接手'); publish(); volHud(); }
function volEnd(wt,why){ var S=G.vb.S, r=G.seats.map(function(_,i){ return i; }).sort(function(a,b){ return (teamOf(a)===wt?0:1)-(teamOf(b)===wt?0:1)||S[b][4]-S[a][4]||S[b][5]-S[a][5]||a-b; }); volFinish({r:r,why:why,tie:0,wt:wt}); }
function volFinish(e){ var V=G.vb; G.st='end'; G.endR=e; G.rdMe=false; G.dmg=V.S.map(function(x){ return x[4]|0; }); if(G.mode==='net'){ publish(); if(G.role==='h') lobbyPresence(); } G.q=G.qs.length-1; volCommit(); finish(); }
/* 熟悉度整場結束再一起記；來不及作答的不算錯 */
function volCommit(){ var V=G&&G.vb; if(!V||V.rec||!volOn()) return; V.rec=1; var q0=G.q; Object.keys(V.mine).forEach(function(q){ var a=(G.ans[q]||{})[G.mySeat]; if(!a||a.pick<0) return; G.q=+q; recordRound(); }); G.q=q0; }
window.addEventListener('pagehide',function(){ try{ if(volLive()) volCommit(); }catch(_){} });
/* ---- 畫面 ---- */
function volName(i){ var V=G.vb, x=seatInfo(i); return i===G.mySeat?'你':volMine(i)?'你的隊友':x.n; }
function volRender(m){ var V=G.vb, mt=volMt();
  m.innerHTML='<div class="view narrow wyv wyg wvolv"><div class="wvolh" id="wvolh"></div><div class="wystage whoops wvols"><canvas id="wycv"></canvas><div class="wvolsp" id="wvolsp"></div><div class="wyban" id="wyban"></div><button class="wyquit" data-wy="quit" aria-label="離開">✕</button></div><div class="wyqbox whoopb wvolb" id="wyqbox"></div></div>';
  volHud(); volFit(); SC=new window.__wyvb.Beach(document.getElementById('wycv'),{P:G.seats.map(function(s,i){ var x=seatInfo(i); return {id:i,av:x.av,n:volName(i),side:teamOf(i)===mt?-1:1,mine:G.mySeat>=0&&volMine(i)}; }),sfx:{bump:function(g){ SFX.bump(g); },spike:function(p,s){ SFX.spike(p,s); },sand:function(){ SFX.sand(); }}});
  if(Math.max(V.sc[0],V.sc[1])>=VWIN-1) SC.dawn(1);
  if(G.st==='cd') countdown(); else if(G.st==='q'){ if(V.shown){ volScene(V.shown,now()-V.t0); if(V.res&&SC.contact) SC.contact(V.res); } volShow(); } else if(G.st==='end'){ showEndScene(); paintEnd(); } }
function volFit(){ var cv=document.getElementById('wycv'); if(!cv||!volOn()||!cv.closest('.wvols')) return; var vh=window.innerHeight, nv=document.getElementById('nav'), nr=nv?nv.getBoundingClientRect():null, bot=nr&&nr.top>vh*.6?nr.top:vh-14, y=cv.getBoundingClientRect().top+(window.scrollY||0); cv.parentNode.style.setProperty('--hh',Math.round(clamp(bot-y-(vh<=680?250:276)-8,140,440))+'px'); }
window.addEventListener('resize',function(){ if(volOn()&&VIEW==='game') volFit(); });
function volHud(pop){ var el=document.getElementById('wvolh'), V=G&&G.vb; if(!V) return; if(pop) V.ptShown=V.seenP; if(pop||G.st==='end') V.dsc=V.sc.slice(); if(!el) return; /* 分數等球落地才跳 */ var mt=volMt(), T=V.shown;
  var side=function(t){ var tm=volTeam(t), sc=V.dsc[t], pips=''; for(var i=0;i<VWIN;i++) pips+='<i class="'+(i<sc?'on':'')+'"></i>';
    return '<div class="wvolt t'+t+(t===mt?' me':' op')+(pop&&V.pt&&V.pt[0]===t?' pop':'')+'"><span class="wvola">'+tm.map(function(i){ return avTag(seatInfo(i).av,'wyav'); }).join('')+'</span><span class="wvoli"><small>'+(t===mt?'我們':'對手')+'</small><span class="wvolp">'+pips+'</span></span><b>'+sc+'</b></div>'; };
  el.innerHTML=side(mt)+side(1-mt); }
function volHead(T){ var mine=volMine(T.p), my=teamOf(T.p)===volMt(), nm=mine?(T.p===G.mySeat?'你':'隊友'):volName(T.p).replace(/^電腦/,''); return '<span class="wvolr '+(mine?'me':my?'my':'op')+'">'+VK[T.k][0]+' '+(mine?(T.p===G.mySeat?'你'+VK[T.k][1]:'幫隊友'+VK[T.k][1]):E(nm)+' '+VK[T.k][1])+'</span>'; }
/* 題目區：高度固定。輪到自己才能按；別人作答時變淡，可以先看題目 */
function volShow(fresh){ if(!volOn()||VIEW!=='game'||curHash!=='battle') return; var qb=document.getElementById('wyqbox'), V=G.vb, T=V&&V.shown; if(!qb||!T||G.st!=='q') return; var it=T.it, mine=volMine(T.p), Q=hvQ(it);
  G.dispQ=T.n; qb.className='wyqbox whoopb wvolb '+(mine?'mine':'oth');
  qb.innerHTML='<div class="wvoltop">'+volHead(T)+'<div class="wvoltk"><div class="wvolbar" id="wvolbar" style="width:'+Math.round(clamp(T.w/((VB[G.lv]||3300)*1.6)*100,35,100))+'%"><u class="z2"></u><u class="z1"></u><u class="z0"></u><i id="wvolcv"></i><b id="wvoll"></b></div></div></div>'+Q.q
   +'<div class="wyopts whoopo" id="wyopts">'+Q.o.map(function(tx,k){ var L=tx.length*(Q.zh?1:.55); return '<button data-wyo="'+k+'"'+(mine?'':' disabled')+' class="'+(L>19?'xs':L>9?'s':'')+'"><span>'+E(tx)+'</span></button>'; }).join('')+'</div>';
  volSpeed(T); if(V.res) volMark(); else { if(fresh&&mine&&Q.say) say(Q.say); if(fresh&&mine) SFX.tap(); volLoop(); } }
/* 球場左上角：這球多快、有幾秒 */
function volSpeed(T){ var e=document.getElementById('wvolsp'); if(!e) return; e.className='wvolsp '+(T.k===1?'p'+T.pw:T.k===2?'s'+T.g:'s2'); e.innerHTML=(T.k===1?VSN[T.pw]:T.k===2?VTN[T.g]||'💥 扣球':'🏐 發球')+' <b>'+volS1(T.w)+' 秒</b>'; }
/* 打過去以後，對面剩幾秒 */
function volAfter(T,R){ var mt=teamOf(T.p)===volMt(), w=volW(1,R.pw,0,(T.x|0)+(T.k===2?1:0)); return (R.pw===4?'🔥必殺':R.g?VG[R.g]:T.k===2?'托過去':'軟發球')+'！'+(mt?'對面':'我們')+(R.pw>=3?'只有 ':'有 ')+volS1(w)+' 秒'; }
function volMark(){ var V=G.vb, R=V.res, T=V.shown, bs=document.querySelectorAll('.wvolb #wyopts button'); if(!R||!T||!bs.length) return; var ci=ciOf(T.it); [].forEach.call(bs,function(b,k){ b.disabled=true; b.classList.toggle('right',k===ci); b.classList.toggle('wrong',k===R.pick&&k!==ci); });
  var bar=document.getElementById('wvolbar'), l=document.getElementById('wvoll'); if(!bar) return; bar.className='wvolbar done g'+R.g; var pt=V.pt&&V.ptShown===V.seenP; l.textContent=pt?(V.pt[0]===volMt()?'我們得分 ':'對面得分 ')+V.sc[volMt()]+'：'+V.sc[1-volMt()]:T.k!==1?volAfter(T,R):R.g?VG[R.g]+'！扣球有 '+volS1(volW(2,0,R.g,T.x))+' 秒':R.pick<0?'太慢，掉球了':'答錯，掉球了'; if(pt){ var qb=document.getElementById('wyqbox'); if(qb) qb.classList.add('pt'); } if(!pt&&R.pw===4) bar.classList.add('kill'); if(pt||!R.ok) bar.classList.add(pt&&V.pt[0]===volMt()?'gd':'no'); }
var VL=0;
function volLoop(){ var id=++VL, V=G.vb, T=V.shown; requestAnimationFrame(function f(){ if(id!==VL||!G||G.vb!==V||V.shown!==T||V.res||G.st!=='q'||curHash!=='battle'||VIEW!=='game') return; var u=clamp((now()-V.t0)/T.w,0,1), i=document.getElementById('wvolcv'), l=document.getElementById('wvoll'); if(i) i.style.width=(u*100).toFixed(1)+'%'; var z=u<1?(u<=.55?'完美':u<=.8?'不錯':'勉強')+' '+volS1(T.w*(1-u)):'…'; if(l&&l.textContent!==z) l.textContent=z; requestAnimationFrame(f); }); }
function volScore(sc,mt,tm){ return '<div class="wvolsc"><span class="'+(sc[mt]>sc[1-mt]?'w':'')+'"><small>我們</small><b>'+sc[mt]+'</b></span><i>：</i><span class="'+(sc[mt]<sc[1-mt]?'w':'')+'"><small>對手</small><b>'+sc[1-mt]+'</b></span></div>'; }
/* ps：[名字,角色,隊] S：[接成功,接球數,扣成功,扣球數,得分,完美,必殺,總時間(0.1s),答對數] */
function volTable(ps,S,me,mt,own){ var mvp=-1, val=function(x){ return x[4]*3+x[5]+x[6]*2+x[0]; }; S.forEach(function(x,i){ if(mvp<0||val(x)>val(S[mvp])) mvp=i; });
  return '<div class="wvoltb"><div class="h"><span></span><small>接球</small><small>扣球</small><small>完美</small><small>得分</small></div>'+[mt,1-mt].map(function(t){ return ps.map(function(p,i){ if((p[2]|0)!==t||!S[i]) return ''; var x=S[i]; return '<div class="t'+t+(i===me||(own&&own[i]===me)?' me':'')+'"><span>'+avTag(p[1])+'<b>'+(i===mvp?'👑 ':'')+E(i===me?p[0]:String(p[0]).replace(/^電腦/,''))+'</b></span><em>'+x[0]+'/'+x[1]+'</em><em>'+x[2]+'/'+x[3]+'</em><em>'+x[5]+'</em><strong>'+x[4]+'</strong></div>'; }).join(''); }).join('')+'</div>'; }
function volPaintEnd(qb){ var V=G.vb, mt=volMt(), h=HIST()[0], items=h&&h.g==='volley'?h.it:[], res=G.res||0, o=G.recAfter||REC(), e=G.endR||{}, wrong=items.filter(function(x){ return !x[2]; }), M=[0,0,0,0,0,0,0,0,0]; V.S.forEach(function(x,i){ if(volMine(i)) x.forEach(function(v,k){ M[k]+=v|0; }); });
  qb.className='wyqbox'; qb.innerHTML='<div class="wyend '+(res>0?'win':res<0?'lose':'draw')+'"><div class="wyet">'+(res>0?'🏆 贏了！':res<0?'💪 差一點':'結束')+(e.why==='left'?'<small>'+(G.lastSur?'🏳️ '+E(G.lastSur)+' 投降':'🚪 有人離開')+'</small>':e.why==='hostleft'||e.why==='sur'?'<small>👑🚪 房主離開</small>':e.why==='lost'?'<small>📡 連線中斷，不算</small>':'')+'</div>'
   +volScore(V.sc,mt)+volTable(G.seats.map(function(s,i){ var x=seatInfo(i); return [x.n,x.av,teamOf(i)]; }),V.S,G.mySeat,mt,V.own)+unlockCard()
   +'<div class="wystats whoopst"><div><b>'+M[0]+'/'+M[1]+'</b><small>接球</small></div><div><b>'+M[2]+'/'+M[3]+'</b><small>扣球</small></div><div><b>'+M[6]+'</b><small>必殺</small></div><div><b>'+M[5]+'</b><small>完美</small></div><div><b>'+(M[8]?(M[7]/M[8]/10).toFixed(1):'–')+'</b><small>平均秒數</small></div></div>'
   +(G.mode==='net'?'<div class="wyrecl">'+rankOf(o)[0]+' '+rankOf(o)[1]+' · 🏅'+sum(o.w)+' 💔'+sum(o.l)+'</div>':'')
   +'<div class="wyend2" id="wyend2"></div>'+(wrong.length?againBtns(items,'drill'):'')+(items.length?reviewRows(items,[],0):'<div class="wyempty">這場還沒輪到你作答</div>')+'</div>';
  paintEndBtns(); }
document.addEventListener('keydown',function(e){ if(volOn()&&G.st==='q'&&VIEW==='game'&&curHash==='battle'&&/^[1-4]$/.test(e.key)&&!e.repeat&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')&&!document.querySelector('.wypad')) volAns(+e.key-1); });

/* ---------- 點擊 ---------- */
function setRoom(k,v){ if(!G||G.role!=='h'||(G.st!=='wait'&&G.st!=='end')) return; if(G.st==='end') G.st='wait'; var was=G.game;
  if(k==='g'){ G.game=ME.game=v; var cap=GAMES[v][3]; if(v==='tug'){ while(G.bots.length>1) delBot(); if(G.mode==='bot'&&!G.bots.length) addBot(true); }
    if(G.mode==='bot'){ while(G.seats.length>cap) delBot(); if(v==='team'&&G.seats.length<2) addBot(true); } }
  if(k==='g'&&v==='hoop'){ while(G.bots.length>3) delBot(); if(HQT.indexOf(G.qt)<0) G.qt='mix'; } else if(k==='g') G.hoop=null;
  if(k==='g'){ G.vb=null; if(v==='volley'){ if(HQT.indexOf(G.qt)<0) G.qt='mix'; volFill(); } else if(was==='volley'){ var mb=Math.max(G.mode==='bot'&&v!=='hoop'?1:0,ME.bots|0); while(G.bots.length>mb) delBot(); } }
  if(k==='q') G.qt=ME.qt=v; if(k==='l') G.lv=ME.lv=v; saveMe(); hostSeats(); publish(); lobbyPresence(); G.prevSig=null; paintRoom(); }
function click(e){
  var t=e.target; if(!t.closest) return; var b;
  if(t.id==='wycv'&&G&&isArena()&&SC&&SC.pickAt&&G.st!=='end'){ var r=t.getBoundingClientRect(), s=SC.pickAt(e.clientX-r.left,e.clientY-r.top); if(s>=0&&s!==G.mySeat&&alive(s)&&(G.game!=='team'||teamOf(s)!==teamOf(G.mySeat))){ G.tgt=G.tgt===s?-1:s; SC.tgt=G.tgt; SFX.tap(); if(G.role==='g') publish(); toast(G.tgt<0?'🎯 自動':'🎯 '+seatInfo(s).n); } return; }
  if((b=t.closest('[data-wyo]'))){ if(!b.disabled&&G&&hoopOn()){ hoopAns(+b.dataset.wyo); return; } if(!b.disabled&&volOn()){ volAns(+b.dataset.wyo); return; } if(!b.disabled&&G){ var it=G.qs[G.q], k=+b.dataset.wyo; answer({ok:k===ciOf(it),pick:k}); } return; }
  if((b=t.closest('[data-wq9]'))){ if(!b.disabled) wqTap(b); return; }
  if((b=t.closest('[data-wqseg]'))){ SFX.tap(); var gk=b.dataset.wqseg, G9=WQ.GROUP.filter(function(x){ return x[0]===gk; })[0]; if(G9&&G9[3].indexOf(G.qt)<0) setRoom('q',G9[3][0]); return; }
  if((b=t.closest('[data-wyrg]'))){ SFX.tap(); setRoom('g',b.dataset.wyrg); return; }
  if((b=t.closest('[data-wyrq]'))){ SFX.tap(); setRoom('q',b.dataset.wyrq); return; }
  if((b=t.closest('[data-wyrl]'))){ SFX.tap(); setRoom('l',b.dataset.wyrl); return; }
  if((b=t.closest('[data-wyjoin]'))){ ac(); joinRoom(b.dataset.wyjoin); return; }
  if((b=t.closest('[data-wyh]'))){ HV=+b.dataset.wyh; VIEW='histd'; render(); window.scrollTo(0,0); return; }
  if((b=t.closest('[data-wybg]'))){ BV.g=b.dataset.wybg; render(); return; }
  if((b=t.closest('[data-wybl]'))){ BV.l=b.dataset.wybl; render(); return; }
  if((b=t.closest('[data-wybq]'))){ BV.q=b.dataset.wybq; render(); return; }
  if((b=t.closest('[data-w]'))){ try{ openWord(b.dataset.w,{noSeen:true}); }catch(_){} return; }
  if(!(b=t.closest('[data-wy]'))) return; var a=b.dataset.wy; ac();
  if(b.disabled) return;
  if(a==='snd'){ ME.snd=ME.snd?0:1; saveMe(); b.textContent=ME.snd?'🔊':'🔇'; if(ME.snd) SFX.tap(); return; }
  if(a==='rules'){ rulesOpen(); return; }
  if(a==='rf'){ lobbyRefresh(); return; }
  if(a==='pickav'){ pickerOpen(); return; }
  if(a==='create'){ HOME=false; createRoom(); return; }
  if(a==='pad'){ HOME=false; padOpen(); return; }
  if(a==='bot'){ HOME=false; enterLocal(); return; }
  if(a==='back'){ HOME=false; view(main()); return; }
  if(a==='botp'){ if(G&&G.role==='h'){ if(G.st==='end') G.st='wait'; addBot(); hostSeats(); publish(); lobbyPresence(); ME.bots=G.bots.length; saveMe(); paintRoom(); } return; }
  if(a==='botm'||a==='delbot'){ if(G&&G.role==='h'){ if(G.st==='end') G.st='wait'; delBot(); hostSeats(); publish(); lobbyPresence(); ME.bots=G.bots.length; saveMe(); paintRoom(); } return; }
  if(a==='swap'){ if(!G) return; var S=roomSeats(), mi=-1; S.forEach(function(s,i){ if(skey(s,i)===(G.role==='h'?skey(S[0],0):G.myPeer)) mi=i; }); if(mi<0) return; var to=S[mi].tm===1?0:1; SFX.tap();
    if(canMoveTo(S,mi,to)){ if(G.role==='h') hostMove(skey(S[0],0),to); else { G.tmPref=to; G.tmN=now(); publish(); } return; }
    var opp=S.map(function(s,i){ return [s,i]; }).filter(function(x){ return x[0].tm!==S[mi].tm&&!x[0].left; });
    if(!opp.length) return; var d=sheet('<div class="wypadt">🔁 '+TEAMC[to][2]+'</div><div class="wypk">'+opp.map(function(x){ return '<button data-wysw="'+E(skey(x[0],x[1]))+'">'+avTag(x[0].av,'wypki')+'<small>'+E(x[0].n)+'</small></button>'; }).join('')+'</div>');
    d.addEventListener('click',function(e){ var b=e.target.closest('[data-wysw]'); if(!b) return; var k=b.dataset.wysw; d.remove(); if(G.role==='h') hostReq(skey(S[0],0),k); else { G.sw=[k,now()]; publish(); toast('📨'); } }); return; }
  if(a==='cov1'||a==='cov0'){ if(G&&G.role==='h'){ ME.cov=a==='cov1'?1:0; saveMe(); SFX.tap(); publish(); paintRoom(); } return; }
  if(a==='start'){ if(G&&G.role==='h'){ if(G.mode==='net') hostSeats(); hostStart(); } return; }
  if(a==='sub'){ submitTyped(); return; }
  if(a==='hist'){ VIEW='hist'; render(); window.scrollTo(0,0); return; }
  if(a==='redo'){ SFX.tap(); rdOpen(); return; }
  if(a==='redo1'){ var h1=HIST()[HV|0]; if(h1){ SFX.tap(); rdOpen(h1.t); } return; }
  if(/^rdn\d+$/.test(a)){ RD.n=+a.slice(3); if(a!=='rdn0') RD.one=0; else if(!RD.one) RD.n=0; SFX.tap(); render(); return; }
  if(a==='rdw0'||a==='rdw1'){ RD.wr=a==='rdw1'?1:0; SFX.tap(); render(); return; }
  if(a.indexOf('rdm-')===0){ RD.m=a.slice(4); SFX.tap(); render(); return; }
  if(a==='rdgo'){ var c9=rdColl(rdGames()); if(c9.w.length&&window.__drill&&__drill.startSet){ try{ if(window.__say) __say.unlock(); }catch(_){} __drill.startSet({ls:c9.w,mode:RD.m,used:{}}); } return; }
  if(a==='board'||a==='bload'){ if(a==='board'){ var h0=HIST()[0]; if(h0&&h0.g==='hoop'){ BV.g='hoop'; BV.l=h0.lv; } } VIEW='board'; BOARD.pushMine(); render(); BOARD.load().then(function(){ if(VIEW==='board') render(); }); return; }
  if(a==='leave'||a==='lobby'){ HOME=false; leaveGame(false,false); VIEW='lobby'; render(); window.scrollTo(0,0); return; }
  if(a==='ready'){ if(!G) return; G.rdMe=!G.rdMe; publish(); SFX.tap(); paintRoom(); return; }
  if(a==='room'||a==='again'){ if(!G) return; SFX.tap();
    if(G.mode==='bot'){ G.st='wait'; G.seats=G.seats.filter(function(s,i){ return i===0||s.bot; }); G.seats.forEach(function(s){ s.left=false; }); hostSeats(); if(a==='again'){ hostStart(); return; } VIEW='room'; render(); return; }
    if(G.role==='h'){ G.st='wait'; G.rdMe=a==='again'; hostSeats(); publish(); lobbyPresence(); }
    else { G.rdMe=a==='again'; publish(); }
    VIEW='room'; render(); window.scrollTo(0,0); return; }
  if(a==='quit'){ if(!G) return; var mid=G.st!=='end'&&G.st!=='wait';
    var go=function(sur){ if(!G) return; if(sur&&G.mode==='net'&&G.mySeat>=0&&humansIn()>0) addRec(G.game+'.'+G.qt,-1); leaveGame(false,sur); VIEW='lobby'; render(); window.scrollTo(0,0); };
    if(!mid){ go(false); return; }
    ask('🏳️',G.mode==='bot'?'不玩了？':'投降？',G.mode==='bot'?'離開':'投降','繼續',function(){ go(true); },true); return; }
  if(a==='drill'||a==='hdrill'){ var h=a==='drill'?HIST()[0]:HIST()[HV|0]; var ls=wrongOf(h&&h.it||[],0); if(ls.length&&window.__drill) __drill.startWords(ls); return; }
}
document.addEventListener('keydown',function(e){ if(e.target&&e.target.id==='wyin'&&e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){ e.preventDefault(); submitTyped(); } },true);
/* ---------- 歷史紀錄 ---------- */
function fmtT(t){ var d=new Date(t); return (d.getMonth()+1)+'/'+d.getDate()+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); }
function renderHist(m){ var H=HIST();
  m.innerHTML='<div class="view narrow wyv"><div class="wyrbar"><button class="wyx" data-wy="lobby">‹ 對戰</button><span>📜 對戰紀錄</span>'+(window.__wa?'<button class="wyx" data-wa="log">📈 全部紀錄</button>':'<span></span>')+'</div>'
   +(H.length?rdBtn('重考近幾場的題目','redo')+histSum(H)+H.map(function(h,i){ var me=h.me|0, ok=(h.it||[]).filter(function(x){ return x[2]; }).length; var mt=h.g==='team'?((h.ps||[])[me]||[])[2]|0:-1; var opp=(h.ps||[]).filter(function(p,k){ return k!==me&&(mt<0||(p[2]|0)!==mt); }).map(function(p){ return avTag(p[1],'wyavs')+E(p[0]); }).join(' ');
     return '<button class="wyhrow '+(h.res>0?'w':h.res<0?'l':'d')+'" data-wyh="'+i+'"><span class="wyhr">'+(h.g==='hoop'&&(h.ps||[]).length<2?'🏀':h.res>0?'勝':h.res<0?(h.g==='brawl'||h.g==='hoop'?'#'+((h.pl|0)+1):'敗'):'和')+'</span><span class="wyhm"><b>'+(GAMES[h.g]||OLDG[h.g]||GAMES.brawl)[0]+' '+(GAMES[h.g]||OLDG[h.g]||GAMES.brawl)[1]+' · '+(QTS[h.qt]||QTS.mix)[1]+(h.m==='bot'?' · 電腦':'')+'</b><small>'+fmtT(h.t)+(opp?' · vs '+opp:' · 自己投')+'</small></span><span class="wyhs2">'+(h.g==='hoop'?((h.ct||[])[me]|0)+' 分':ok+'/'+(h.it||[]).length)+'</span></button>'; }).join(''):'<div class="wyempty">還沒有紀錄，打一場吧</div>')
   +'</div>'; }
function renderHistD(m){ var h=HIST()[HV|0]; if(!h){ VIEW='hist'; return renderHist(m); } var wrong=(h.it||[]).filter(function(x){ return !x[2]; });
  m.innerHTML='<div class="view narrow wyv"><div class="wyrbar"><button class="wyx" data-wy="hist">‹ 紀錄</button><span>'+fmtT(h.t)+'</span><span></span></div>'
   +'<div class="wyhd"><b>'+(GAMES[h.g]||OLDG[h.g]||GAMES.brawl)[0]+' '+(GAMES[h.g]||OLDG[h.g]||GAMES.brawl)[1]+' · '+(QTS[h.qt]||QTS.mix)[1]+' · '+(LV[h.lv]||LV.mix)[0]+'</b><div>'+(h.ps||[]).map(function(p,k){ return '<span class="wyppl'+(k===h.me?' me':'')+'">'+avTag(p[1])+E(p[0])+'</span>'; }).join('')+'</div><div class="wyet">'+(h.g==='hoop'&&(h.ps||[]).length<2?'🏀 '+((h.ct||[])[0]|0)+' 分':h.res>0?'🏆 勝利':h.res<0?(h.g==='brawl'||h.g==='hoop'?'第 '+((h.pl|0)+1)+' 名':'💪 輸了'):'🤝 平手')+'</div></div>'
   +histTeam(h)+(h.g==='volley'&&h.vs?volScore(h.sc||[0,0],((h.ps||[])[h.me]||[])[2]|0)+volTable(h.ps,h.vs,h.me,((h.ps||[])[h.me]||[])[2]|0,h.own):'')+(h.g==='hoop'&&h.sh?hoopList((h.ps||[]).map(function(p,i){ return {n:p[0],av:p[1],me:i===h.me,S:[(h.ct||[])[i]|0].concat(h.sh[i]||[0,0,0])}; }).sort(function(a,b){ return b.S[0]-a.S[0]||b.S[1]-a.S[1]||a.S[3]-b.S[3]; }).map(function(x,k){ x.pl=k; return x; })):'')+(h.ph&&h.ph.length>1?ropeChart(h.ph,(h.it||[]).map(function(x){ return x[2]; }),h.g,h.me,h):'')
   +((h.it||[]).length?rdBtn('這一場換題型重考','redo1'):'')
   +againBtns(h.it||[],'hdrill')
   +'<div class="wysec">逐題回顧</div>'+reviewRows(h.it||[],h.ps||[],h.me)+'</div>'; }

/* ---------- 重考：挑近幾場考過的字，換題型再考一次（出題和結算用練習中心） ---------- */
var RD={n:3,one:0,wr:0,m:'mix',from:'lobby'};
var RDM=[['mix','🎲','混合'],['e2c','EN→中','英翻中'],['c2e','中→EN','中翻英'],['cloze','📝','考題填空'],['spell','⌨️','拼字'],['match','🔗','連連看'],['judge','⚡','快速判斷'],['fill','🖋️','句子填字']];
function rdGames(){ var H=HIST().filter(function(h){ return (h.it||[]).length; }); if(RD.one){ var o=H.filter(function(h){ return h.t===RD.one; }); if(o.length) return o; RD.one=0; } return RD.n?H.slice(0,RD.n):H; }
/* 回傳這些場次考過的字（答錯的排前面）和作文題 */
function rdColl(gs){
  var W9={}, E9={};
  var add=function(m,k,was,bad){ var e=m[k]||(m[k]={was:was,bad:0}); if(bad) e.bad=1; };
  gs.forEach(function(h){ (h.it||[]).forEach(function(x){ var d=x[1]|0;
    if(d===4){ if(window.__wa&&__wa.has(x[0])) add(E9,x[0],4,!x[2]); return; }
    if(d===6&&Array.isArray(x[6])){ x[6].forEach(function(l){ if(D.byL.has(l)) add(W9,l,6,(x[5]||[]).indexOf(l)>=0); }); return; }
    if(D.byL.has(x[0])) add(W9,x[0],d,!x[2]); }); });
  var list=function(m){ var ks=Object.keys(m); ks.sort(function(){ return Math.random()-.5; }); return ks.filter(function(k){ return !RD.wr||m[k].bad; }).sort(function(a,b){ return m[b].bad-m[a].bad; }).map(function(k){ return [k,m[k].was]; }); };
  var cnt=function(m,bad){ return Object.keys(m).filter(function(k){ return !bad||m[k].bad; }).length; };
  return {w:list(W9),e:list(E9),all:cnt(W9)+cnt(E9),bad:cnt(W9,1)+cnt(E9,1)};
}
function rdOpen(one){ RD.from=VIEW==='hist'||VIEW==='histd'?VIEW:'lobby'; RD.one=one||0; VIEW='redo'; render(); window.scrollTo(0,0); }
function renderRedo(m){
  var H=HIST().filter(function(h){ return (h.it||[]).length; });
  var gs=rdGames(), c=rdColl(gs), back=RD.from==='lobby'?'<button class="wyx" data-wy="lobby">‹ 對戰</button>':'<button class="wyx" data-wy="hist">‹ 紀錄</button>';
  var chip=function(on,v,t){ return '<button class="'+(on?'on':'')+'" data-wy="'+v+'">'+t+'</button>'; };
  var ns=[1,3,5,10].filter(function(n){ return n<H.length; }); if(RD.n&&ns.indexOf(RD.n)<0) RD.n=0;
  var sc=function(h){ var it=h.it||[]; return it.filter(function(x){ return x[2]; }).length+'/'+it.length; };
  var rows=gs.slice(0,3).map(function(h){ return '<div class="wyrdg"><span>'+(GAMES[h.g]||OLDG[h.g]||GAMES.brawl)[0]+'</span><b>'+fmtT(h.t)+'</b><small>'+(QTS[h.qt]||QTS.mix)[1]+'</small><em>'+sc(h)+'</em></div>'; }).join('')+(gs.length>3?'<div class="wyrdmore">⋯ 共 '+gs.length+' 場</div>':'');
  m.innerHTML='<div class="view narrow wyv"><div class="wyrbar">'+back+'<span>🔁 重考</span><span></span></div>'
   +(!H.length?'<div class="wyempty">還沒有紀錄，打一場吧</div></div>':
    '<div class="wysec">哪幾場</div>'
   +(RD.one?'<div class="wyrdc">'+chip(true,'rdn0','只考這一場')+chip(false,'rdn3','改選近幾場')+'</div>':'<div class="wyrdc">'+ns.map(function(n){ return chip(RD.n===n,'rdn'+n,'近 '+n+' 場'); }).join('')+chip(!RD.n,'rdn0','全部 '+H.length+' 場')+'</div>')
   +'<div class="wyrdl">'+rows+'</div>'
   +'<div class="wyrdc two">'+chip(!RD.wr,'rdw0','全部考過的 '+c.all)+chip(!!RD.wr,'rdw1','只考答錯的 '+c.bad)+'</div>'
   +'<div class="wysec">用什麼題型考</div><div class="wyrdm">'+RDM.map(function(x){ return chip(RD.m===x[0],'rdm-'+x[0],'<i'+(/[A-Za-z]/.test(x[1])?' class="tx"':'')+'>'+x[1]+'</i>'+x[2]); }).join('')+'</div>'
   +(c.w.length?'<button class="wyready" data-wy="rdgo">開始重考 · '+c.w.length+' 個字</button>':'')
   +(c.e.length?'<button class="wyghost" data-wa="ids" data-ids="'+E(c.e.slice(0,20).map(function(x){ return x[0]; }).join(','))+'">✍️ 作文題 '+Math.min(20,c.e.length)+' 題（換句子考）</button>':'')
   +(!c.w.length&&!c.e.length?'<div class="wyempty">'+(RD.wr?'這幾場沒有答錯的，太強了':'這幾場沒有可以重考的題目')+'</div>':'')
   +(c.w.length&&RD.m==='cloze'?'<div class="wynote">考題填空只有大考詞彙題考過的字出得了，其他字改出選擇題</div>':'')
   +(c.w.length>20&&['order','match'].indexOf(RD.m)<0?'<div class="wynote">一批 20 個，答錯過的先考，考完可以接下一批</div>':'')
   +'</div>');
}
function rdBtn(t,v){ return '<button class="wybot wyrdbtn" data-wy="'+v+'">🔁 '+t+'</button>'; }

/* ---------- 排行榜 ---------- */
var BV={g:'all',q:'all',l:'mix'};
function renderBoard(m){
  var rows=(BOARD.rows||[]).slice(), mineId=cloud()?docIdFor(Store.uid,pidv()):'me', o=REC(), have=false;
  rows.forEach(function(r){ if(r.id===mineId){ have=true; r.w=mergeMax(r.w,cleanMap(o.w)); r.l=mergeMax(r.l,cleanMap(o.l)); r.me=true; } });
  var myHs=HS(); rows.forEach(function(r){ if(r.me) r.hs=mergeMax(r.hs,myHs); });
  if(!have) rows.push({hs:myHs,id:mineId,n:myName(),av:ME.av,w:cleanMap(o.w),l:cleanMap(o.l),me:true});
  var match=function(k){ var p=k.split('.'); return (BV.g==='all'||p[0]===BV.g)&&(BV.q==='all'||p[1]===BV.q||(WQ&&BV.q==='g:'+WQ.groupOf(p[1])[0])); };
  var sc=rows.map(function(r){ var w=0,l=0; for(var k in r.w) if(match(k)) w+=r.w[k]; for(k in r.l) if(match(k)) l+=r.l[k]; return {r:r,w:w,l:l}; }).filter(function(x){ return x.w+x.l>0||x.r.me; }).sort(function(a,b){ return (b.w-a.w)||(a.l-b.l); });
  var G2={all:['🏟️','全部']}; for(var k in GAMES) G2[k]=[GAMES[k][0],GAMES[k][1]]; var Q2={all:['✨','全部']}, Q3=null; if(WQ){ WQ.GROUP.forEach(function(x){ Q2['g:'+x[0]]=[x[1],x[2]]; }); var gg=BV.q==='all'?null:BV.q.slice(0,2)==='g:'?WQ.GROUP.filter(function(x){ return 'g:'+x[0]===BV.q; })[0]:WQ.groupOf(BV.q); if(gg&&gg[3].length>1){ Q3={}; Q3['g:'+gg[0]]=['','全部']; gg[3].forEach(function(k){ Q3[k]=[QTS[k][0],QTS[k][1]]; }); } } else for(k in QTS) Q2[k]=[QTS[k][0],QTS[k][1]];
  var tab=function(map,cur,attr){ return '<div class="wybt">'+Object.keys(map).map(function(k){ return '<button '+attr+'="'+k+'" class="'+(cur===k?'on':'')+'">'+map[k][0]+' '+map[k][1]+'</button>'; }).join('')+'</div>'; };
  if(BV.g==='hoop'){ var L2={}; for(k in LV) L2[k]=['',LV[k][0]]; var hr=rows.map(function(r){ return {r:r,s:(r.hs||{})[BV.l]|0}; }).filter(function(x){ return x.s>0; }).sort(function(a,b){ return b.s-a.s; }), rk=0;
    m.innerHTML='<div class="view narrow wyv"><div class="wyrbar"><button class="wyx" data-wy="lobby">‹ 對戰</button><span>🏆 對戰排行榜</span><button class="wyx" data-wy="bload">↻</button></div>'+tab(G2,BV.g,'data-wybg')
     +'<div class="whooplv">'+Object.keys(LV).map(function(k){ return '<button data-wybl="'+k+'" class="'+(BV.l===k?'on':'')+'"><b>'+LV[k][0]+'</b><small>'+(myHs[k]?'你 '+myHs[k]:LV[k][1])+'</small></button>'; }).join('')+'</div>'
     +(hr.length?'<div class="wylb">'+hr.map(function(x,i){ if(!i||hr[i-1].s!==x.s) rk=i; var r=x.r; return '<div class="wylbr'+(r.me?' me':'')+'"><span class="wylbn">'+(rk<3?MEDAL[rk]:rk+1)+'</span>'+avTag(r.av)+'<span class="wylbm"><b>'+E(r.me?myName():r.n)+'</b></span><span class="wylbw">'+x.s+'<small>分</small></span></div>'; }).join('')+'</div>':BOARD.loading?'':'<div class="wyempty">🏀 '+LV[BV.l][0]+'還沒有人投過，來當第一個</div>')
     +(BOARD.loading?'<div class="wyempty">讀取中…</div>':!cloud()?'<div class="wyempty">要連上雲端帳號才看得到大家的排行，現在只顯示你自己</div>':BOARD.err?'<div class="wyempty">暫時讀不到排行榜，按 ↻ 再試</div>':'')
     +'<div class="wynote">每人每個難度的最高分。自己投、跟電腦投、連線都算。'+LV[BV.l][0]+'：'+h3s(BV.l)+' 秒內答對算 3 分。</div></div>'; var on9=m.querySelector('.wybt .on'); if(on9) on9.parentNode.scrollLeft=on9.offsetLeft-40; return; }
  m.innerHTML='<div class="view narrow wyv"><div class="wyrbar"><button class="wyx" data-wy="lobby">‹ 對戰</button><span>🏆 對戰排行榜</span><button class="wyx" data-wy="bload">↻</button></div>'
   +tab(G2,BV.g,'data-wybg')+tab(Q2,WQ&&BV.q!=='all'&&BV.q.slice(0,2)!=='g:'?'g:'+WQ.groupOf(BV.q)[0]:BV.q,'data-wybq')+(Q3?tab(Q3,BV.q,'data-wybq'):'')
   +'<div class="wylb">'+sc.map(function(x,i){ var r=x.r, pct=x.w+x.l?Math.round(x.w/(x.w+x.l)*100):0; return '<div class="wylbr'+(r.me?' me':'')+'"><span class="wylbn">'+(i<3?['🥇','🥈','🥉'][i]:i+1)+'</span>'+avTag(r.av)+'<span class="wylbm"><b>'+E(r.me?myName():r.n)+'</b><small>'+x.l+' 敗 · 勝率 '+pct+'%</small></span><span class="wylbw">'+x.w+'<small>勝</small></span></div>'; }).join('')+'</div>'
   +(BOARD.loading?'<div class="wyempty">讀取中…</div>':!cloud()?'<div class="wyempty">要連上雲端帳號才看得到大家的排行，現在只顯示你自己</div>':BOARD.err?'<div class="wyempty">暫時讀不到排行榜，按 ↻ 再試</div>':'')
   +'<div class="wynote">只算連線對戰（跟電腦打不算）。勝場會在對戰後自動上榜。</div></div>';
}

/* ---------- 掛上導覽與路由 ---------- */
try{
  ICON.battle='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 6.5L13 3h3v3l-3.5 3.5" opacity=".9"/><path d="M5 14l-1 1"/><path d="M7 16l-3 3"/><path d="M3 19l2 2"/></svg>';
  var fi=-1; TABS.forEach(function(t,i){ if(t[0]==='fav') fi=i; });
  if(fi>=0) TABS[fi]=['battle','對戰']; else if(!TABS.some(function(t){ return t[0]==='battle'; })) TABS.splice(1,0,['battle','對戰']);
  if(VIEWS.indexOf('battle')<0) VIEWS.push('battle');
  if(document.querySelector('#nav button')){ buildNav(); try{ setNav(curHash==='battle'?'battle':(curHash||'dict')); }catch(_){} }
}catch(e){ console.error(e); }
var _route=route;
route=function(){
  var h=(location.hash||'').slice(1);
  if(h==='battle'){ if(BTRES){ BTRES=false; HOME=false; } var m=main(); setNav('battle'); curHash='battle'; m.onclick=null; window.scrollTo(0,0); view(m); return; }
  var r=_route.apply(this,arguments);
  lobbyPresence();
  return r;
};
window.addEventListener('resize',function(){ if(SC&&!SC.dead) SC.resize(); });
/* 手機鍵盤打開（打字題）：舞台縮小，題目和輸入框都看得到 */
var TOUCH=false, VH0={}; try{ TOUCH=matchMedia('(pointer:coarse)').matches; }catch(_){}
try{ window.visualViewport.addEventListener('resize',function(){ var v=window.visualViewport, wk=window.innerWidth, h0=VH0[wk]=Math.max(VH0[wk]||0,window.innerHeight,v.height); document.documentElement.classList.toggle('wykb',curHash==='battle'&&VIEW==='game'&&v.height<h0*.78); if(SC&&!SC.dead) setTimeout(function(){ if(SC&&!SC.dead) SC.resize(); },60); }); }catch(_){}
var BTRES=false;
window.__bt={busy:function(){ return curHash==='battle'&&!!G&&(VIEW==='room'||VIEW==='game'); },state:function(){ return G; },net:NET,_gen:genQs,_clean:sanitizeQs,qname:function(k){ return (QTS[k]||QTS.mix)[1]; },
  openHist:function(ts){ if(G) return false; var i=-1; HIST().forEach(function(h,k){ if(h.t===ts) i=k; }); if(i<0) return false; HV=i; VIEW='histd'; if(curHash==='battle') render(); else location.hash='battle'; return true; },
  lobbyWith:function(k){ if(!QTS[k]) return; if(!G){ ME.qt=k; saveMe(); VIEW='lobby'; } if(curHash==='battle') render(); else location.hash='battle'; if(!G) toast(QTS[k][0]+' 開房間就會考'+QTS[k][1]); },startBot:enterLocal,board:BOARD,_judgeZh:judgeZh,_judgeLocal:judgeZhLocal,
  room:function(){ if(!G) return null; return {label:G.mode==='bot'?'練習場':'房間 '+(G.code||''),live:G.st==='cd'||G.st==='q'||G.st==='rv',shown:curHash==='battle'&&!HOME&&(VIEW==='room'||VIEW==='game')}; },
  home:function(){ if(G) return; if(curHash==='battle'){ VIEW='lobby'; render(); } },
  resume:function(){ HOME=false; if(curHash==='battle'){ view(main()); } else { BTRES=true; location.hash='#battle'; } }};
try{ if((location.hash||'')==='#battle'&&currentProfile) route(); }catch(_){}

/* ---------- 樣式（全部 wy 前綴） ---------- */
var css=document.createElement('style'); css.id='wycss'; css.textContent=`
.whoopv{gap:8px}
.whooph{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:6px}
.whoopp{display:flex;align-items:center;gap:5px;min-width:0;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:3px 8px 3px 4px}
.whoopp .wyav{width:32px;height:32px}
.whoopp span{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.1}
.whoopp small{font-size:11px;font-weight:700;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.whoopp b{white-space:nowrap;font-size:21px;font-weight:900;color:var(--ink);font-variant-numeric:tabular-nums}
.whoopp.me{border-color:var(--pri);background:color-mix(in srgb,var(--pri) 9%,var(--card))}
.whoopp.top{border-color:#f5a623;background:color-mix(in srgb,#f5a623 14%,var(--card))}
.whoopp.out{opacity:.45}
.whoopp.goal{border-style:dashed}.whoopp.goal span{align-items:center}
.wystage.whoops canvas{height:var(--hh,240px)}
.whoopc{position:absolute;left:10px;top:10px;min-width:58px;text-align:center;font:900 26px/1.2 system-ui,-apple-system,sans-serif;font-variant-numeric:tabular-nums;color:#fff;background:rgba(14,8,38,.78);border:2px solid rgba(255,255,255,.28);border-radius:12px;padding:3px 8px}
.whoopc.low{color:#ffdf3f;border-color:#ff4d4d;background:rgba(120,14,24,.85)}
.whoops .wyquit{top:10px;right:10px;bottom:auto;width:32px;height:32px;background:rgba(14,8,38,.6)}
.whoops .wyban{font-size:44px;-webkit-text-stroke:6px #2a1050;paint-order:stroke fill;text-shadow:none}
.whoops .wyban.streak,.whoops .wyban.go,.whoops .wyban.win,.whoops .wyban.lose{font-size:32px}.whoops .wyban.streak{align-items:flex-end;padding-bottom:10px;font-size:24px}.whoops .wyban.win,.whoops .wyban.lose{align-items:flex-start;padding-top:12px}
.whoops .wyban.go{color:#ffdf3f}
.wyqbox.whoopb{min-height:236px;gap:8px;padding:10px 12px 12px}
.whoopbar{position:relative;height:24px;border-radius:12px;background:var(--sunk);overflow:hidden}
.whoopbar i{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,#ff9d2e,#ffc93c);border-radius:12px}
.whoopbar b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:900;color:#4a2600}
.whoopbar.l2 b{color:var(--muted)}
.whoopbar.g3{background:#ffc93c}.whoopbar.g2{background:#7cc4ff}.whoopbar.g3 i,.whoopbar.g2 i{display:none}.whoopbar.g2 b{color:#06315c}
.whoopbar.no{background:#fecaca}.whoopbar.no i{background:#f87171}.whoopbar.no b{color:#7f1d1d}
.whoopq.wphbhv .wphbq{font-size:23px;min-height:34px}.whoopq.wphbhv .wphbq.zh{font-size:21px}.whoopq.wphbhv .wphbz{font-size:13px}
.whoopq{min-height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
.whoopq .wyw,.whoopq .wyzh{margin:0;line-height:1.15}.whoopq small{font-size:13px;color:var(--muted)}
.whoopo{grid-auto-rows:minmax(56px,auto)}.whoopo button{touch-action:manipulation;line-height:1.2;min-height:56px;padding:4px 6px}
.whoopov{margin:auto;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}.whoopov b{font-size:24px}.whoopov span{color:var(--muted);font-size:14px}
.whoopcd{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}.whoopcd span{display:flex;flex-direction:column;gap:2px;font-size:12.5px;font-weight:600;color:var(--muted);background:var(--sunk);border-radius:12px;padding:10px 4px}.whoopcd b{font-size:19px;color:var(--ink)}.whoopcd .a{background:color-mix(in srgb,#ffb52e 26%,var(--card));color:var(--ink)}.whoopcd .x b{font-size:16px;line-height:23px}
.whoopnr{text-align:center;font-weight:900;font-size:17px;border-radius:14px;padding:10px;background:linear-gradient(120deg,#ff8a1f,#ff4d6d);color:#fff}.whoopnr small{margin-left:8px;font-size:12.5px;font-weight:700;opacity:.9}
.whoopnr.no{background:var(--sunk);color:var(--ink);font-size:14.5px}
.whoopl strong{font-size:22px;font-weight:900;margin-left:8px;min-width:34px;text-align:right;font-variant-numeric:tabular-nums}
.whoopl .wypl small{white-space:nowrap}
.whooplv{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.whooplv button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:8px 2px;font:inherit;display:flex;flex-direction:column;align-items:center;gap:1px}.whooplv b{font-size:15px}.whooplv small{font-size:11.5px;color:var(--muted)}.whooplv button.on{border-color:var(--pri);background:var(--pri-soft)}
.whoopp b em{font-style:normal;font-size:11px;margin-left:4px;color:#e8590c}
.whoopst{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:5px!important}.whoopst b{font-size:18px}.whoopst small{font-size:10.5px;white-space:nowrap}
.whoopl .wypl b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}.whoopl .wypl small u{text-decoration:none;margin-left:8px}
@media (max-height:680px){.wyqbox.whoopb{min-height:206px;padding:8px 10px 10px;gap:6px}.whoopq{min-height:48px}.whoopo{grid-auto-rows:minmax(50px,auto)}.whoopo button{min-height:48px}}
@media (max-width:560px){.whoopo button.s{font-size:14px}.whoopo button.xs{font-size:12.5px}}
@media (max-width:350px){.whoopo button.s{font-size:13px}.whoopo button.xs{font-size:11.5px}}
.whooplim{text-align:center;font-size:13px;color:var(--muted)}.whooplim b{color:var(--ink)}
.wvolv{gap:8px}
.wvolh{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.wvolt{display:flex;align-items:center;gap:6px;min-width:0;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:3px 10px 3px 4px}
.wvolt.op{flex-direction:row-reverse;padding:3px 4px 3px 10px;text-align:right}
.wvolt.me{border-color:#f5a623;background:color-mix(in srgb,#f5a623 12%,var(--card))}
.wvola{display:flex;flex:none}.wvola .wyav{width:32px;height:32px}.wvola .wyav+.wyav{margin-left:-9px}
.wvoli{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.wvoli small{font-size:11.5px;font-weight:700;color:var(--muted);line-height:1}
.wvolp{display:flex;gap:3px}.wvolt.op .wvolp{flex-direction:row-reverse}.wvolp i{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--ink) 16%,transparent)}.wvolp i.on{background:#f5a623}.wvolt.op .wvolp i.on{background:#3b82f6}
.wvolt>b{font-size:29px;line-height:1.1;font-weight:900;color:var(--ink);font-variant-numeric:tabular-nums}
.wvolt.pop>b{animation:wvolpop .5s ease-out}@keyframes wvolpop{0%{transform:scale(1)}40%{transform:scale(1.6)}100%{transform:scale(1)}}
.wvols .wyban{font-size:34px}.wvols .wyban.win,.wvols .wyban.lose,.wvols .wyban.go{align-items:flex-start;padding-top:14px}
.wyqbox.wvolb{border:2.5px solid var(--line)}.wyqbox.wvolb.mine{border-color:#f5a623;box-shadow:0 0 0 3px color-mix(in srgb,#f5a623 24%,transparent)}
.wvoltop{display:flex;align-items:center;gap:8px}
.wvolr{flex:none;max-width:50%;overflow:hidden;text-overflow:ellipsis;font-size:14.5px;font-weight:900;border-radius:12px;padding:3px 10px;white-space:nowrap;background:var(--sunk);color:var(--ink)}
.wvolr.me{background:#f5a623;color:#2a1a00}.wvolr.op{background:color-mix(in srgb,#3b82f6 20%,var(--card))}
.wvoltk{flex:1;min-width:0;height:26px;border-radius:13px;background:var(--sunk);overflow:hidden}
.wvolsp{position:absolute;left:8px;top:8px;z-index:3;font-size:14px;font-weight:800;line-height:1;padding:7px 11px;border-radius:14px;background:rgba(20,26,70,.72);color:#fff;white-space:nowrap;pointer-events:none}.wvolsp:empty{display:none}.wvolsp b{font-size:17px;font-weight:900;margin-left:3px;font-variant-numeric:tabular-nums}
.wvolsp.p0,.wvolsp.p1{background:#d9f2e3;color:#14532d}.wvolsp.p3{background:#ffc928;color:#2a1a00}.wvolsp.p4{background:#e5320f;color:#fff}.wvolsp.p3,.wvolsp.p4{animation:wvolpop2 .35s ease-out}@keyframes wvolpop2{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
.wvolbar.done{width:100%!important}.wvolbar.done.kill{background:#e5320f!important}.wvolbar.done.kill b{color:#fff}
.wvolbar{position:relative;height:26px;border-radius:13px;overflow:hidden;background:#ffc928}
.wvolbar u{position:absolute;top:0;bottom:0}.wvolbar .z0{left:0;width:55%;background:#ffc928}.wvolbar .z1{left:55%;width:25%;background:#6cc3ff}.wvolbar .z2{left:80%;width:20%;background:#ff8a7e}
.wvolbar i{position:absolute;left:0;top:0;bottom:0;width:0;background:color-mix(in srgb,var(--sunk) 94%,transparent);border-right:3px solid var(--ink)}
.wvolbar b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:900;color:#1d2140;white-space:nowrap;text-shadow:0 0 3px #fff,0 0 3px #fff}
.wvolbar.done u,.wvolbar.done i{display:none}.wvolbar.done b{text-shadow:none}.wvolbar.done.g3{background:#ffc928}.wvolbar.done.g2{background:#8ed0ff}.wvolbar.done.g1{background:#e2e5ee}.wvolbar.done.no{background:#fecaca}.wvolbar.done.no b{color:#7f1d1d}.wvolbar.done.gd{background:#86efac}.wvolbar.done.gd b{color:#14532d}
.wvolb.oth .whoopq,.wvolb.oth .whoopo{opacity:.62}.wvolb.oth .whoopo button{cursor:default}
.wvolb.pt .whoopq,.wvolb.pt .whoopo{opacity:1}
.wvolb .wycdi{gap:4px}.wvolb .wycdi>span{flex:1;min-width:0;padding-left:2px;padding-right:2px}
.wymodes b{font-size:clamp(11px,3.3vw,14px)!important;white-space:nowrap}
.wvolcd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:10px}.wvolcd span{display:flex;flex-direction:column;gap:1px;font-size:12.5px;font-weight:600;color:var(--muted);background:var(--sunk);border-radius:12px;padding:8px 6px;line-height:1.35}.wvolcd b{font-size:16px;color:var(--ink)}
.wvolcov{display:grid;grid-template-columns:1fr 1fr;gap:6px}.wvolcov button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:9px 4px;font:inherit;font-size:14px;font-weight:700}.wvolcov button small{display:block;font-size:11.5px;font-weight:500;color:var(--muted)}.wvolcov button.on{border-color:var(--pri);background:var(--pri-soft)}
.wvolsc{display:flex;justify-content:center;align-items:flex-end;gap:14px}.wvolsc span{display:flex;flex-direction:column;align-items:center;color:var(--muted)}.wvolsc small{font-size:12.5px;font-weight:700}.wvolsc b{font-size:46px;line-height:1;font-weight:900}.wvolsc .w b{color:#e08a00}.wvolsc i{font-style:normal;font-size:30px;font-weight:900;line-height:46px;color:var(--muted)}
.wvoltb{display:flex;flex-direction:column;gap:4px}.wvoltb>div{display:grid;grid-template-columns:minmax(0,1fr) 44px 44px 36px 36px;align-items:center;text-align:center;border-radius:12px;padding:3px 6px;background:color-mix(in srgb,#ef4444 9%,var(--card))}.wvoltb>.t1{background:color-mix(in srgb,#3b82f6 11%,var(--card))}.wvoltb>.h{background:none;padding:0 6px}.wvoltb .h small{font-size:11.5px;color:var(--muted)}
.wvoltb>.me{outline:2px solid #f5a623;outline-offset:-2px}.wvoltb span{display:flex;align-items:center;gap:6px;min-width:0;text-align:left}.wvoltb span b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wvoltb .wyav{width:32px;height:32px;flex:none}.wvoltb em{font-style:normal;font-size:14px;font-variant-numeric:tabular-nums}.wvoltb strong{font-size:20px;font-weight:900}
.wyrdbtn{border-style:solid;background:var(--card);width:100%}
.wyrdc{display:flex;flex-wrap:wrap;gap:6px}.wyrdc button,.wyrdm button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;font:inherit;font-weight:700}
.wyrdc button{flex:1 0 auto;padding:9px 10px;font-size:13.5px}.wyrdc button.on,.wyrdm button.on{border-color:var(--pri);background:var(--pri-soft);color:var(--pri)}
.wyrdl{display:flex;flex-direction:column;gap:4px;background:var(--sunk);border-radius:12px;padding:8px 10px}
.wyrdg{display:flex;align-items:center;gap:8px;font-size:13px}.wyrdg small{color:var(--muted);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wyrdg em{font-style:normal;font-weight:800;color:var(--muted)}
.wyrdmore{font-size:12px;color:var(--muted);text-align:center}
.wyrdm{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.wyrdm button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;padding:8px 2px;font-size:12.5px;min-height:58px}.wyrdm i{font-style:normal;font-size:20px;line-height:1.2}.wyrdm i.tx{font:800 13px var(--f-en);line-height:24px}
.wyv{gap:12px}
.wyhero{position:relative;border-radius:20px;overflow:hidden;box-shadow:var(--shadow);background:#9ad8ff}
.wyhero canvas{display:block;width:100%;height:170px}
.wyttl{position:absolute;left:14px;top:10px;display:flex;flex-direction:column;text-shadow:0 1px 0 #fff}
.wyttl b{font-size:24px;font-weight:900;color:#1f3b57;letter-spacing:1px}
.wyttl small{font-size:12px;color:#2d4f6b}
.wysnd{position:absolute;right:8px;top:8px;border:0;background:rgba(255,255,255,.75);border-radius:50%;width:34px;height:34px;font-size:16px}
.wyrbar .wysnd{position:static}
.wyme{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px 14px}
.wyavbig{width:64px;height:64px}
.wyav{width:34px;height:34px;flex:none}
.wyavs{width:20px;height:20px;vertical-align:-5px}
.wymei{display:flex;flex-direction:column;gap:2px}
.wymei b{font-size:18px}
.wyrk{font-size:13px;color:var(--gold);font-weight:700}
.wywl{font-size:12px;color:var(--muted)}
.wypick{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.wypick button{border:2px solid var(--line);background:var(--card);border-radius:14px;padding:4px 0 3px;display:flex;flex-direction:column;align-items:center;font:inherit;color:var(--muted)}
.wypick button.on{border-color:var(--pri);background:var(--pri-soft);color:var(--ink)}
.wypick img{width:40px;height:40px}
.wypick small{font-size:11px}
.wysec{font-size:13px;font-weight:800;color:var(--muted);margin:2px 2px -4px}
.wysec i{font-style:normal;font-weight:600}
.wysec{display:flex;align-items:center;gap:6px}.wyupd{font-size:11px;font-weight:600;color:var(--muted);margin-left:auto}.wyrf{border:1px solid var(--line);background:var(--card,#fff);border-radius:999px;width:30px;height:30px;font-size:16px;font-weight:800;color:var(--pri);display:flex;align-items:center;justify-content:center;padding:0}.wyrf b{display:block;line-height:1}.wyspin{animation:wyspin .8s linear infinite}@keyframes wyspin{to{transform:rotate(360deg)}}
.wylv{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.wylv button{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:7px 2px;display:flex;flex-direction:column;align-items:center;font:inherit;color:var(--ink)}
.wylv button small{font-size:10.5px;color:var(--muted)}
.wylv button.on{background:var(--pri);border-color:var(--pri);color:#fff}
.wylv button.on small{color:rgba(255,255,255,.85)}
.wybig{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.wybig button{border:0;border-radius:18px;padding:16px 8px;font:inherit;font-size:17px;font-weight:900;color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.wybig button:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.18)}
.wybig span{font-size:22px;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.25);display:inline-flex;align-items:center;justify-content:center}
.wyb1{background:linear-gradient(135deg,#ff7a45,#ff4d6d)}
.wyb2{background:linear-gradient(135deg,#4f8cff,#7a5cff)}
.wyrooms{display:flex;flex-direction:column;gap:8px}
.wyroom{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 10px}
.wyroom.full{opacity:.6}
.wyrmi{flex:1;display:flex;flex-direction:column;min-width:0}
.wyrmi b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wyrmi small{font-size:12px;color:var(--muted)}
.wycode{font:800 20px ui-monospace,Menlo,monospace;letter-spacing:2px;color:var(--pri)}
.wyroom button{border:0;background:var(--pri);color:#fff;border-radius:10px;padding:8px 14px;font:inherit;font-weight:800}
.wyempty{font-size:13px;color:var(--muted);background:var(--sunk);border-radius:12px;padding:14px;text-align:center}
.wyppls{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px}
.wyppls small{color:var(--muted);width:100%}
.wyppl{display:inline-flex;align-items:center;gap:3px;background:var(--sunk);border-radius:20px;padding:2px 8px 2px 2px}
.wyppl img{width:22px;height:22px}
.wybot{border:1px dashed var(--line);background:transparent;border-radius:14px;padding:12px;font:inherit;font-weight:700;color:var(--ink)}
.wyhow{font-size:13px;color:var(--muted);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 12px}
.wyhow summary{font-weight:700;color:var(--ink)}
.wyhow ul{margin:6px 0 2px;padding-left:18px;line-height:1.6}
.wypad{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:80;display:flex;align-items:flex-end;justify-content:center}
.wypadin{background:var(--card);border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));width:100%;max-width:440px;animation:wyup .2s ease-out}
@keyframes wyup{from{transform:translateY(40px);opacity:.4}}
.wypadt{text-align:center;font-weight:800;margin-bottom:10px}
.wypadd{display:flex;gap:10px;justify-content:center;margin-bottom:14px}
.wypadd i{width:54px;height:64px;border-radius:14px;border:2px solid var(--line);font:900 34px ui-monospace,Menlo,monospace;font-style:normal;display:flex;align-items:center;justify-content:center;color:var(--ink);background:var(--sunk)}
.wypadd i.cur{border-color:var(--pri);box-shadow:0 0 0 3px var(--pri-soft)}
.wypadk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.wypadk button{border:0;background:var(--sunk);border-radius:14px;padding:14px 0;font:800 22px system-ui;color:var(--ink)}
.wypadk button:active{background:var(--pri-soft)}
.wyrbar{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:var(--muted)}
.wyx{border:0;background:var(--sunk);border-radius:10px;padding:7px 12px;font:inherit;font-weight:700;color:var(--ink)}
.wyrcode{text-align:center;background:linear-gradient(135deg,#1f3b57,#36597a);color:#fff;border-radius:20px;padding:14px 10px}
.wyrcode small{display:block;font-size:12px;opacity:.85}
.wyrcode div{display:flex;justify-content:center;gap:10px;margin:8px 0}
.wyrcode i{font:900 40px ui-monospace,Menlo,monospace;font-style:normal;width:58px;height:70px;border-radius:14px;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2)}
.wyvs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}
.wyvsx{font:900 26px system-ui;color:#ff4d6d;font-style:italic;text-shadow:2px 2px 0 rgba(0,0,0,.1);animation:wypulse 1.2s infinite}
@keyframes wypulse{50%{transform:scale(1.15)}}
.wyslot{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:118px}
.wyslot.rd{border-color:#10b981;background:color-mix(in srgb,#10b981 8%,var(--card))}
.wyslot.empty{border-style:dashed}
.wyslot b{font-size:15px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wyslot small{font-size:12px;color:var(--muted)}
.wyq3{width:64px;height:64px;border-radius:50%;background:var(--sunk);display:flex;align-items:center;justify-content:center;font:900 28px system-ui;color:var(--faint)}
.wydots i{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--muted);margin:0 2px;animation:wydot 1s infinite}
.wydots i:nth-child(2){animation-delay:.15s}.wydots i:nth-child(3){animation-delay:.3s}
@keyframes wydot{50%{transform:translateY(-4px);opacity:.4}}
.wyrlvg{text-align:center;font-size:14px;color:var(--muted)}
.wyready{border:0;border-radius:18px;padding:16px;font:inherit;font-size:18px;font-weight:900;color:#fff;background:linear-gradient(135deg,#10b981,#0f766e);box-shadow:0 4px 0 rgba(0,0,0,.18)}
.wyready.on{background:var(--sunk);color:var(--muted);box-shadow:none}
.wyready:disabled{opacity:.5}
.wyg{gap:8px}
.wyhud{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px}
.wyhs{display:flex;align-items:center;gap:6px;min-width:0}
.wyhs.op{flex-direction:row-reverse;text-align:right}
.wyhs div{display:flex;flex-direction:column;min-width:0}
.wyhs b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wycb{font-size:12px;color:#ef4444;font-weight:800;min-height:15px}
.wyround{text-align:center;font-size:13px;color:var(--muted);display:flex;flex-direction:column;align-items:center;line-height:1.1}
.wyround b{font-size:22px;color:var(--ink)}
.wyround em{font-style:normal;font-size:11px;font-weight:900;color:#fff;background:#f59e0b;border-radius:8px;padding:1px 6px;margin-top:2px;animation:wypulse .8s infinite}
.wystage{position:relative;border-radius:18px;overflow:hidden;box-shadow:var(--shadow)}
.wystage canvas{display:block;width:100%;height:190px}
.wymeter{position:absolute;left:10px;right:10px;top:8px;height:6px;border-radius:3px;background:linear-gradient(90deg,rgba(16,185,129,.55),rgba(255,255,255,.6) 50%,rgba(239,68,68,.55))}
.wymeter i{position:absolute;top:-4px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff;border:3px solid #e53935;transition:left .5s cubic-bezier(.3,1.6,.5,1)}
.wymeter i.up{border-color:#10b981}
.wyquit{position:absolute;right:6px;bottom:6px;border:0;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.25);color:#fff;font-size:13px}
.wyban{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:900 54px system-ui,-apple-system,sans-serif;color:#fff;opacity:0;text-shadow:0 4px 0 rgba(0,0,0,.25),0 0 20px rgba(0,0,0,.2);-webkit-text-stroke:2px rgba(0,0,0,.15)}
.wyban.show{animation:wyban .9s ease-out forwards}
.wyban.crit{color:#ffd000;font-size:34px}
.wyban.go{color:#ff4d6d}
.wyban.streak{color:#ff8a00;font-size:40px;text-shadow:0 0 18px rgba(255,120,0,.7),0 3px 0 rgba(0,0,0,.3)}
.wyban.cb{color:#4ade80;font-size:32px;text-shadow:0 0 14px rgba(34,197,94,.6),0 3px 0 rgba(0,0,0,.3)}
.wyban.win{color:#ffd000;font-size:38px;animation-duration:2.2s}
.wyban.lose{color:#cbd5e1;font-size:34px;animation-duration:2.2s}
@keyframes wyban{0%{opacity:0;transform:scale(2.2) rotate(-6deg)}18%{opacity:1;transform:scale(.92) rotate(2deg)}28%{transform:scale(1.05)}75%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.9)}}
.wyqbox{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px 12px 10px;min-height:250px;display:flex;flex-direction:column;gap:8px}
.wytbar{height:7px;border-radius:4px;background:var(--sunk);overflow:hidden}
.wytbar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#10b981,#34d399);border-radius:4px}
.wytbar i.low{background:linear-gradient(90deg,#ef4444,#f97316);animation:wyblink .4s infinite}

.wyinr{margin-bottom:30px}.wyinr:has(+.wyans){margin-bottom:0}
.wyqb{display:flex;flex-direction:column;gap:9px}
@keyframes wyblink{50%{opacity:.5}}
.wyw{text-align:center;font-size:32px;font-weight:900;letter-spacing:.5px;color:var(--ink);margin-top:4px;word-break:break-word}
.wyzh{text-align:center;font-size:26px;font-weight:900;color:var(--ink);margin-top:6px}
.wyk{text-align:center;font-size:13px;color:var(--muted);margin-top:-6px}
.wyopts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wyopts button{position:relative;border:2px solid var(--line);background:var(--card);border-radius:14px;min-height:58px;padding:8px 6px;font:inherit;font-size:16px;font-weight:700;color:var(--ink);box-shadow:0 3px 0 var(--line);transition:transform .08s}
.wyopts button:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}
.wyopts button.pick{border-color:var(--pri);background:var(--pri-soft)}
.wyopts button.right{border-color:#10b981;background:#d1fae5;color:#065f46;animation:wypop .35s}
.wyopts button.wrong{border-color:#ef4444;background:#fee2e2;color:#991b1b;animation:wyshk .35s}
.wyopts button:disabled{opacity:1}
@keyframes wypop{50%{transform:scale(1.06)}}
@keyframes wyshk{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.wyavop{position:absolute;right:-6px;top:-10px;width:26px;height:26px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.2))}
.wymine{position:absolute;left:-6px;top:-9px;font-style:normal;font-size:11px;font-weight:900;background:var(--pri);color:#fff;border-radius:8px;padding:1px 6px}
.wyost{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted);min-height:24px}
.wyok{color:#059669}.wyno{color:#dc2626}
.wydone{color:#059669;font-weight:800}
.wythink i{font-style:normal;animation:wydot 1s infinite;display:inline-block}
.wythink i:nth-child(3){animation-delay:.15s}.wythink i:nth-child(4){animation-delay:.3s}
.wycdq{text-align:center;font-size:18px;font-weight:800;margin:auto;color:var(--ink)}
.wycdq small{font-size:13px;color:var(--muted);font-weight:500}
.wyend{display:flex;flex-direction:column;gap:10px}
.wyet{text-align:center;font-size:28px;font-weight:900}
.wyet small{display:block;font-size:13px;color:var(--muted);font-weight:600}
.wyend.win .wyet{color:#d97706}
.wystats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.wystats div{background:var(--sunk);border-radius:12px;padding:8px 4px;display:flex;flex-direction:column;align-items:center}
.wystats b{font-size:20px}.wystats small{font-size:11.5px;color:var(--muted)}
/* ---- 12-22 角色與組隊拔河 ---- */
.wypick2{position:relative;max-width:520px!important;max-height:92vh;display:flex;flex-direction:column;padding:0 0 env(safe-area-inset-bottom)!important;overflow:hidden}
.wypx{position:absolute;right:10px;top:10px;z-index:2;border:0;width:34px;height:34px;border-radius:50%;background:rgba(0,0,0,.35);color:#fff;font-size:15px}
.wypod{position:relative;flex:none}.wypod canvas{display:block;width:100%;height:clamp(150px,27vh,230px)}
.wypoi{position:absolute;left:14px;top:12px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;color:#1d2440;pointer-events:none}
.wypoi b{font-size:22px;line-height:1.1;background:rgba(255,255,255,.86);border-radius:10px;padding:3px 10px}
.wypoi i{font-style:normal;font-size:12px;font-weight:700;background:rgba(255,255,255,.86);border-radius:8px;padding:2px 8px}
.wypoi small{font-size:12px;background:rgba(255,255,255,.72);border-radius:8px;padding:2px 8px}
.wypoc{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line);flex:none}
.wypoc .wyready{flex:1;padding:12px;font-size:16px}
.wycol{display:flex;gap:8px}.wycol button{width:36px;height:36px;border-radius:50%;border:3px solid var(--card);box-shadow:0 0 0 2px var(--line);font-size:13px;padding:0}
.wycol button.on{box-shadow:0 0 0 3px var(--pri)}
.wyfam{display:flex;gap:6px;overflow-x:auto;padding:10px 14px 0;flex:none;scrollbar-width:none}.wyfam::-webkit-scrollbar{display:none}
.wyfam button{position:relative;flex:none;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 12px;font:inherit;font-size:13.5px;font-weight:700;white-space:nowrap}.wyfam button.on{background:var(--pri);border-color:var(--pri);color:#fff}
.wyfam u{position:absolute;right:3px;top:3px;width:8px;height:8px;border-radius:50%;background:#ef4444}
.wypgs{overflow-y:auto;padding:12px 14px 18px;display:flex;flex-direction:column;gap:10px;-webkit-overflow-scrolling:touch}
.wypgs .wypk{grid-template-columns:repeat(auto-fill,minmax(74px,1fr));margin:0}
.wypgs .wypk button{position:relative;padding:4px 0}
.wypgs .wypk button.r{background:linear-gradient(160deg,#241b4d,#47327f);border-color:#6a55b0;color:#fff}
.wypgs .wypk button.lk img{filter:grayscale(.75) brightness(.72)}
.wypgs .wypk button.on{border-color:#22c55e}
.wypgs .wypk button.sel{outline:3px solid var(--pri);outline-offset:1px}
.wypgs .wypk em{position:absolute;right:4px;top:4px;font-style:normal;font-size:10.5px;font-weight:800;background:rgba(10,8,30,.72);color:#ffe9a0;border-radius:7px;padding:1px 5px}
.wypgs .wypk em.nw,.wymeav em.nw{background:#ef4444;color:#fff}
.wymeav em.nw{width:auto;border-radius:8px;padding:0 5px;font-size:10px;font-weight:800}
.wyav,.wyavbig,.wyavs,.wypki{object-fit:contain}
.wystage.r canvas{height:clamp(128px,calc(100vh - 510px),245px)}
.wystage.rt canvas{height:clamp(132px,calc(100vh - 510px),260px)}
.wykb .wystage canvas{height:112px!important}
.wykb .wyhud{display:none}
.wyhud.tm{grid-template-columns:1fr auto 1fr}
.wytc{border-radius:12px;padding:5px 10px;display:flex;flex-direction:column;line-height:1.25;min-width:0;background:rgba(239,68,68,.12);color:#b91c1c}
.wytc.t1{background:rgba(59,130,246,.12);color:#1d4ed8;text-align:right;align-items:flex-end}
.wytc.me{box-shadow:inset 0 0 0 2px currentColor}
.wytc b{font-size:14px;display:flex;gap:5px;align-items:center;white-space:nowrap}
.wytc em{font-style:normal;font-size:10px;background:currentColor;border-radius:6px;padding:0 5px}
.wytc em{-webkit-text-fill-color:#fff}
.wytc small{font-size:11px;white-space:nowrap}
.wyed{font-style:normal;font-size:10.5px;font-weight:700;color:var(--pri)}
.wyst.me{cursor:pointer}
.wytr{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wytrc{border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:6px;background:rgba(239,68,68,.09);min-width:0}
.wytrc.t1{background:rgba(59,130,246,.09)}
.wytrc.w{box-shadow:inset 0 0 0 2px #f5b301}
.wytrh{display:flex;justify-content:space-between;font-weight:900;font-size:14px;color:#b91c1c}.t1 .wytrh{color:#1d4ed8}
.wytrh small{font-weight:700}
.wytrp{display:flex;align-items:center;gap:5px;min-width:0;font-size:13px}
.wytrp>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.wytrp b{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wytrp.me b{text-decoration:underline;text-underline-offset:3px}
.wytrp i{height:6px;border-radius:4px;background:var(--sunk);overflow:hidden}
.wytrp u{display:block;height:100%;border-radius:4px;background:#ef4444}.t1 .wytrp u{background:#3b82f6}
.wytrp span{font-weight:800;min-width:20px;text-align:right}
.wyrpc{border:1px solid var(--line);border-radius:14px;padding:8px 10px;background:var(--card)}
.wyrpt{display:flex;justify-content:space-between;align-items:baseline;font-size:13px}.wyrpt small{color:var(--muted)}
.wyrpc svg{display:block;width:100%;height:auto}
.wyrpc rect.up{fill:rgba(16,185,129,.1)}.wyrpc rect.dn{fill:rgba(239,68,68,.08)}
.wyrpc .ax{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3;opacity:.6}
.wyrpc text{font-size:9px;fill:var(--muted)}
.wyrpc path{fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round}
.wyrpc circle{stroke:var(--card);stroke-width:1.5}.wyrpc circle.ok{fill:#10b981}.wyrpc circle.no{fill:#ef4444}
.wyrpk{display:flex;gap:12px;font-size:11.5px;color:var(--muted)}
.wyrpk span:before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:4px;background:#ef4444}.wyrpk .ok:before{background:#10b981}
.wyunl{display:flex;align-items:center;gap:10px;border:0;border-radius:16px;padding:8px 14px 8px 8px;background:linear-gradient(120deg,#2a1f5c,#6a3fa0);color:#fff;font:inherit;text-align:left}
.wyunl span{flex:1;display:flex;flex-direction:column}.wyunl b{font-size:17px}.wyunl small{font-size:12px;color:#ffe9a0}.wyunl em{font-style:normal;font-weight:800;font-size:14px}
.wyunli{width:58px;height:58px}
.wyhsum{display:flex;flex-direction:column;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px}
.wyhsg{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:6px}
.wyhsg div{background:var(--sunk);border-radius:12px;padding:6px 4px;display:flex;flex-direction:column;align-items:center}
.wyhsg i{font-style:normal;font-size:18px}.wyhsg b{font-size:18px}.wyhsg small{font-size:11px;color:var(--muted);font-weight:600}
.wyhsc{display:grid;grid-template-columns:1fr 1fr;gap:6px}.wyhsc div{display:flex;align-items:center;gap:6px;min-width:0}.wyhsc span{display:flex;flex-direction:column;min-width:0}.wyhsc b{font-size:13px}.wyhsc small{font-size:11px;color:var(--muted)}

.wyhero.b div.wyttl{top:12px;bottom:auto;left:14px}
.wyban.win{color:#ffe04a;-webkit-text-stroke:6px #5b2a00;paint-order:stroke fill;font-size:42px}
.wyrvo i.wyrvc{border-radius:12px;padding:1px 7px;border-width:1px}
.wystage.ty canvas{height:136px!important}
.wystage.r .wyquit{top:24px;bottom:auto}
.wyop.tmr{font-weight:800;padding:2px 8px;border-radius:9px;background:var(--sunk);white-space:nowrap}.wyop.tmr.all{background:#f5b301;color:#3a2600}
html[data-theme=dark] .wytc,html[data-theme=dark] .wytrh{color:#ff9b93}html[data-theme=dark] .wytc.t1,html[data-theme=dark] .t1 .wytrh{color:#9cc3ff}
html[data-theme=dark] .wytc em{-webkit-text-fill-color:#1a1212}
.wyhud:not(.b) .wyround{height:42px;justify-content:center}.wyhud:not(.b) .wyround:has(em) small{display:none}.wyhud:not(.b) .wyround em{margin-top:0;white-space:nowrap}
@media (max-height:700px){.wystage.r .wyban{font-size:30px}.wystage.r .wyban.streak,.wystage.r .wyban.win,.wystage.r .wyban.crit{font-size:28px;align-items:flex-start;padding-top:22px}}
.wyrecl{text-align:center;font-size:13px;color:var(--gold);font-weight:700}
.wyrws{display:flex;flex-wrap:wrap;gap:6px}
.wyrw{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:6px 10px;display:flex;flex-direction:column;align-items:flex-start;font:inherit;text-align:left}
.wyrw.no{border-color:#fca5a5;background:#fff5f5;background:color-mix(in srgb,#ef4444 6%,var(--card))}
.wyrw b{font-size:15px;color:var(--ink)}.wyrw small{font-size:12px;color:var(--muted)}
.wyrok summary{font-size:13px;color:var(--muted);font-weight:700;margin-bottom:6px}
.wyghost{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:12px;font:inherit;font-weight:800;color:var(--ink)}
.wyend2{display:grid;grid-template-columns:1fr 1.4fr;gap:8px}
.wyend2 .wyready{padding:12px;font-size:16px}

.wymeb{margin-left:auto;display:flex;gap:6px}
.wymeb button{border:1px solid var(--line);background:var(--sunk);border-radius:12px;padding:6px 8px;display:flex;flex-direction:column;align-items:center;font:inherit;font-size:18px;color:var(--ink)}
.wymeb small{font-size:10.5px;color:var(--muted)}
.wygm{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wygm button{border:2px solid var(--line);background:var(--card);border-radius:16px;padding:10px 8px;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:8px;text-align:left;font:inherit;color:var(--ink)}
.wygm button span{grid-row:1/3;font-size:28px;align-self:center}
.wygm button b{font-size:16px}
.wygm button small{font-size:11px;color:var(--muted)}
.wygm button.on{border-color:#ff4d6d;background:color-mix(in srgb,#ff4d6d 9%,var(--card))}
.wyqt{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.wyqt button{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:6px 1px;display:flex;flex-direction:column;align-items:center;font:inherit;color:var(--ink)}
.wyqt button i{font-style:normal;font-size:18px}
.wyqt button b{font-size:11px;white-space:nowrap;letter-spacing:-.4px}
.wyqt button.on{background:var(--pri);border-color:var(--pri);color:#fff}
.wybotr{display:flex;gap:8px;align-items:stretch}
.wybotr .wybot{flex:1}
.wybn{display:flex;gap:4px}
.wybn button{width:38px;border:1px solid var(--line);background:var(--card);border-radius:12px;font:inherit;font-weight:800;color:var(--ink)}
.wybn button.on{background:var(--pri);color:#fff;border-color:var(--pri)}
.wyslots{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}
.wyslots.n4{grid-template-columns:1fr 1fr}
.wyslot.me{box-shadow:0 0 0 2px var(--pri-soft)}
.wyhud.b{display:flex;justify-content:space-between;align-items:center}
.wyhud.b .wyround{flex-direction:row;gap:6px;align-items:baseline}
.wyhint{font-size:12px;color:var(--muted)}
.wystage.b canvas{height:230px}
.wyslots2{display:flex;justify-content:center;gap:4px;flex-wrap:wrap;margin-top:2px}
.wyslots2 i{width:20px;height:26px;border-bottom:3px solid var(--line);font-style:normal;font-weight:900;text-align:center;color:var(--pri)}
.wyinr{display:flex;gap:8px}
.wyin{flex:1;min-width:0;border:2px solid var(--line);border-radius:14px;padding:12px;font:inherit;font-size:20px;font-weight:700;color:var(--ink);background:var(--card);text-align:center}
.wyin:focus{outline:none;border-color:var(--pri)}
.wyin.ok{border-color:#10b981;background:#d1fae5}
.wyin.no{border-color:#ef4444;background:#fee2e2;background:color-mix(in srgb,#ef4444 15%,var(--card))}
.wyinr button{border:0;border-radius:14px;background:var(--pri);color:#fff;font:inherit;font-weight:900;padding:0 18px}
.wyinr button:disabled{opacity:.5}
.wyans{text-align:center;font-size:15px;color:var(--muted)}
.wyans b{color:#059669;font-size:18px}
.wyai{color:#7c3aed;font-weight:800;animation:wyblink .8s infinite}
.wyop{display:inline-flex;align-items:center;gap:2px;margin-left:6px;font-weight:800;color:var(--muted)}
.wyop i{font-style:normal;animation:wyblink 1s infinite}
.wyop.done,.wyop.okk{color:#059669}.wyop.nok{color:#dc2626}
.wyavops{position:absolute;right:-6px;top:-12px;display:flex}
.wyavop1{width:24px;height:24px;margin-left:-8px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.wyplc{display:flex;flex-direction:column;gap:5px}
.wypl{display:flex;align-items:center;gap:8px;background:var(--sunk);border-radius:12px;padding:5px 10px}
.wypl.me{background:var(--pri-soft)}
.wypl span{width:22px;text-align:center;font-weight:900}
.wypl b{flex:1}.wypl small{color:var(--muted)}
.wyrv{display:flex;flex-direction:column;gap:5px}
.wyrvr{display:grid;grid-template-columns:22px 1fr auto;grid-template-rows:auto auto;column-gap:8px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:6px 8px;background:var(--card)}
.wyrvr.no{border-color:#fca5a5;background:#fff7f7;background:color-mix(in srgb,#ef4444 5%,var(--card))}
.wyrvn{grid-row:1/3;font-weight:900;color:var(--muted);text-align:center}
.wyrvw{border:0;background:none;padding:0;text-align:left;font:inherit;display:flex;gap:6px;align-items:baseline;flex-wrap:wrap}
.wyrvw b{font-size:15px;color:var(--ink)}.wyrvw small{font-size:12px;color:var(--muted)}
.wyrva{grid-column:2;font-size:12.5px;color:var(--ink)}
.wyrva small{font-size:10.5px;color:var(--muted);background:var(--sunk);border-radius:6px;padding:0 4px;margin-right:4px}
.wyrvr.ok .wyrva{color:#059669}.wyrvr.no .wyrva{color:#dc2626}
.wyrvo{grid-row:1/3;grid-column:3;display:flex;gap:2px}
.wyrvo i{font-style:normal;border-radius:50%;padding:1px;border:2px solid transparent}
.wyrvo i.ok{border-color:#10b981}.wyrvo i.no{border-color:#ef4444;opacity:.6}
.wyhrow{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:8px 10px;font:inherit;text-align:left;color:var(--ink)}
.wyhr{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;background:#94a3b8;flex:none}
.wyhrow.w .wyhr{background:#f59e0b}.wyhrow.l .wyhr{background:#64748b}
.wyhm{flex:1;display:flex;flex-direction:column;min-width:0}
.wyhm small{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wyhs2{font-weight:800;color:var(--muted)}
.wyhd{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;align-items:center}
.wyhd>div:first-of-type{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.wyppl.me{background:var(--pri-soft)}
.wybt{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}
.wybt button{flex:none;border:1px solid var(--line);background:var(--card);border-radius:20px;padding:6px 12px;font:inherit;font-size:13px;color:var(--ink);white-space:nowrap}
.wybt button.on{background:var(--pri);border-color:var(--pri);color:#fff}
.wylb{display:flex;flex-direction:column;gap:6px}
.wylbr{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:6px 10px}
.wylbr.me{border-color:var(--pri);background:var(--pri-soft)}
.wylbn{width:28px;text-align:center;font-weight:900;font-size:16px}
.wylbm{flex:1;display:flex;flex-direction:column;min-width:0}
.wylbm small{font-size:11.5px;color:var(--muted)}
.wylbw{font-size:22px;font-weight:900;color:var(--gold)}
.wylbw small{font-size:11px;margin-left:2px}
.wynote{font-size:12px;color:var(--muted);text-align:center}
/* ---- 第三版 ---- */
.wyhero.b{background:#2a1b55}
.wyhero.b canvas{height:180px}
.wyhero.b .wyttl b{color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35);font-size:26px}
.wyhb{position:absolute;right:8px;top:8px;display:flex;gap:6px}
.wyhb button{border:0;background:rgba(255,255,255,.8);border-radius:50%;width:34px;height:34px;font-size:16px;padding:0}
.wyhb.s{position:static}
.wyhb.s button{background:var(--sunk)}
.wymeav{position:relative;border:0;background:none;padding:0}
.wymeav em{position:absolute;right:-2px;bottom:2px;font-style:normal;font-size:11px;background:var(--pri);color:#fff;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center}
.wymeb button{font-size:22px;padding:8px 10px}
.wyback{border:0;border-radius:14px;padding:12px;font:inherit;font-weight:800;color:#fff;background:linear-gradient(135deg,#f59e0b,#ef4444);animation:wypulse 1.6s infinite}
.wyroom{cursor:pointer}
.wyrtags{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0}
.wyrtags em{font-style:normal;font-size:11.5px;background:var(--sunk);border-radius:8px;padding:1px 6px;color:var(--ink)}
.wyrdots{display:flex;gap:3px;align-items:center}
.wyrdots i{width:8px;height:8px;border-radius:50%;background:var(--line)}
.wyrdots i.on{background:#22c55e}
.wyrdots small{font-size:11px;color:var(--muted);margin-left:4px}
.wyjoin{background:var(--pri);color:#fff;border-radius:10px;padding:8px 12px;font-weight:800;font-size:14px}
.wypk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:6px}
.wypk button{border:2px solid var(--line);background:var(--card);border-radius:16px;padding:6px 0 4px;display:flex;flex-direction:column;align-items:center;font:inherit;color:var(--muted)}
.wypk button.on{border-color:var(--pri);background:var(--pri-soft);color:var(--ink)}
.wypki{width:62px;height:62px}
.wypk small{font-size:12px}
.wyrules{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
.wyrules div{background:var(--sunk);border-radius:14px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center}
.wyrules i{font-style:normal;font-size:24px}
.wyrules b{font-size:14px}
.wyrules small{font-size:11px;color:var(--muted);line-height:1.2}
.wypadin .wyghost{width:100%}
.wyrc{display:flex;align-items:center;gap:4px;font-weight:900;color:var(--ink)}
.wyrc small{font-size:11px;color:var(--muted);margin-right:2px}
.wyrc i{font:900 22px ui-monospace,Menlo,monospace;font-style:normal;background:var(--pri);color:#fff;border-radius:8px;width:28px;height:34px;display:flex;align-items:center;justify-content:center}
.wyprev{border-radius:18px;overflow:hidden;box-shadow:var(--shadow);background:#2a1b55}
.wyprev canvas{display:block;width:100%;height:170px}
.wyprev.t{background:#9ad8ff}
.wyprev.big canvas{height:220px}
.wysts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.wysts.tug{grid-template-columns:1fr auto 1fr;align-items:center}
.wyst{position:relative;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:6px 2px 4px;display:flex;flex-direction:column;align-items:center;min-width:0}
.wyst img{width:46px;height:46px}
.wyst b{font-size:12px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wyst em{font-style:normal;font-size:13px;position:absolute;top:2px;left:4px}
.wyst.me{border-color:#facc15;background:#fffbea;background:color-mix(in srgb,#facc15 10%,var(--card))}
.wyst.rd{box-shadow:inset 0 0 0 2px rgba(34,197,94,.35)}
.wyst.empty{border-style:dashed;color:var(--muted);justify-content:center;min-height:76px;font-size:22px}
.wyst button{position:absolute;top:0;right:2px;border:0;background:none;color:var(--muted);font-size:13px;padding:2px}
.wytms{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wytm{display:grid;grid-template-columns:1fr 1fr;gap:5px;border-radius:16px;padding:6px}
.wytm.t0{background:rgba(239,68,68,.1)}.wytm.t1{background:rgba(59,130,246,.1)}
.wytmh{grid-column:1/-1;font-weight:900;font-size:13px;text-align:center}
.wytmh small{color:var(--muted);font-weight:600}
.wymodes{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.wymodes button{border:2px solid var(--line);background:var(--card);border-radius:16px;padding:8px 2px;display:flex;flex-direction:column;align-items:center;font:inherit;color:var(--ink)}
.wymodes span{font-size:28px;line-height:1.1}
.wymodes b{font-size:14px}
.wymodes small{font-size:11px;color:var(--muted)}
.wymodes button.on{border-color:var(--pri);background:var(--pri-soft);box-shadow:0 3px 0 var(--pri)}
.wyrow{display:flex;align-items:center;gap:8px}
.wyrl{font-size:18px;width:26px;text-align:center;flex:none}
.wychips{display:flex;gap:5px;overflow-x:auto;flex:1;scrollbar-width:none}
.wychips::-webkit-scrollbar{display:none}
.wychips button{flex:none;border:1px solid var(--line);background:var(--card);border-radius:20px;padding:6px 10px;font:inherit;font-size:13px;color:var(--ink);display:flex;align-items:center;gap:3px}
.wychips button i{font-style:normal}
.wychips button small{font-size:10px;color:var(--muted);margin-left:2px}
.wychips button.on{background:var(--pri);border-color:var(--pri);color:#fff}
.wychips button.on small{color:rgba(255,255,255,.8)}
.wystep{display:flex;align-items:center;gap:10px}
.wystep button{width:36px;height:36px;border-radius:50%;border:1px solid var(--line);background:var(--card);font:800 18px system-ui;color:var(--ink)}
.wystep button:disabled{opacity:.35}
.wystep b{font-size:18px;min-width:18px;text-align:center}
.wysum{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
.wysum em{font-style:normal;background:var(--sunk);border-radius:12px;padding:6px 10px;font-weight:800;font-size:14px}
.wyready.go{background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;border:0}
.wyready.go:disabled{background:var(--sunk);color:var(--muted)}
.wystage.b8 canvas{height:280px}
.wytbars{display:flex;flex-direction:column;gap:3px;flex:1;max-width:62%}
.wytb{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:800}
.wytb i{flex:1;height:9px;border-radius:6px;background:var(--sunk);overflow:hidden}
.wytb u{display:block;height:100%;transition:width .4s;border-radius:6px}
.wytb.t0 u{background:#ef4444}.wytb.t1 u{background:#3b82f6}
.wytb.me span{text-decoration:underline}
.wyalive{display:flex;gap:2px;flex-wrap:wrap;justify-content:flex-end}
.wyalive span.ko{opacity:.3;filter:grayscale(1)}
.wyalive span.me img{outline:2px solid #facc15;border-radius:50%}
.wycdi{display:flex;justify-content:center;gap:10px;margin-bottom:8px}
.wycdi span{display:flex;flex-direction:column;align-items:center;font-size:26px;background:var(--sunk);border-radius:14px;padding:6px 8px;min-width:58px}
.wycdi small{font-size:11px;color:var(--muted)}
.wycdr{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}
.wycdr span{font-size:13px;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:3px 7px}
.wycdt{margin-top:8px;font-size:15px;border-radius:12px;padding:6px}
.wycdt.t0{background:rgba(239,68,68,.12);color:#b91c1c}.wycdt.t1{background:rgba(59,130,246,.12);color:#1d4ed8}
.wyteamw{text-align:center;font-weight:900;font-size:16px;padding:4px;border-radius:12px}
.wyteamw.t0{background:rgba(239,68,68,.12);color:#b91c1c}.wyteamw.t1{background:rgba(59,130,246,.12);color:#1d4ed8}
.wyend2{display:flex;gap:6px}
.wystats{display:grid;grid-template-columns:repeat(auto-fit,minmax(60px,1fr))!important}
.wyrvc{font-style:normal;font-size:12px;white-space:nowrap}
.wyhero.b .wyttl{top:auto;bottom:6px;left:12px}
.wyhero.b .wyttl b{font-size:22px}
.wyprev canvas{height:190px}
.wyact{display:flex;gap:8px;flex-wrap:wrap}
.wyact .wyready{flex:1;min-width:60%}
.wyact .wynote{width:100%}
.wyset{display:flex;flex-direction:column;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px}
.wyend2 .wyghost{flex:none;padding-left:14px;padding-right:14px}
.wyend2 .wyready{flex:1}
.wyask{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px 0 4px}
.wyask i{font-style:normal;font-size:44px}
.wyask b{font-size:18px}
.wyask div{display:flex;gap:10px;width:100%}
.wyask button{flex:1}
.wyready.dng{background:linear-gradient(135deg,#f87171,#dc2626);color:#fff;border:0}
`;
document.head.appendChild(css);
})();
