/* wyvb.js：🏐 沙灘排球的球場（12-23）
   側面視角：自己這隊永遠在左邊。只負責畫面，分數、題目、輪到誰都在 wy.js（vol 開頭的函式）。
   window.__wyvb.Beach(cv,{P:[{id,av,n,side:-1|1,mine}],demo,sfx})
   座標：X 以網子為 0，左右各到 ±1（半個畫面）；Y 往上，單位跟角色一樣（一隻角色大約 90） */
(function(){
'use strict';
var WYC=window.__wyc, PI=Math.PI, TAU=PI*2;
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function rnd(a,b){ return a+Math.random()*(b-a); }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function ease(x){ x=clamp(x,0,1); return x*x*(3-2*x); }
var C=.38;                                   /* 答完到碰到球的秒數（wy.js 的 VC 要一樣） */
var RX=.72, FX=.42, SX=.36, BX=.13, SV=.86;  /* 接球、前排、起跳、扣球點、發球的位置 */
var NET=104, HIT=150;
var ZP=.55, ZG=.8;                           /* 完美／不錯的界線（占作答時間的比例） */
var ZC=['#ffc928','#4db5ff','#ff6b5e'];
var ARM={
  dig:[[[12,-28],[24,-17,37,-21]],[[-8,-27],[10,-9,36,-18]]],
  ready:[[[12,-28],[24,-24,28,-20]],[[-8,-27],[-8,-14,14,-15]]],
  wind:[[[12,-28],[30,-44,37,-68]],[[-8,-27],[-36,-36,-31,-66]]],
  smash:[[[12,-28],[24,-22,18,-12]],[[-8,-27],[-26,-104,38,-72]]],
  push:[[[12,-28],[36,-48,28,-88]],[[-8,-27],[-26,-62,12,-90]]],
  serve:[[[12,-28],[26,-26,33,-32]],[[-8,-27],[-22,-22,-20,-12]]]
};
var CROWD=['#ff6f91','#ffd166','#5ad1e6','#8ce99a','#b69cff','#ff9f68','#ffffff','#f78fb3'];

/* ---------- 背景：白天、黃昏各畫一次，賽末點時慢慢變黃昏 ---------- */
function mk(w,h){ var a=document.createElement('canvas'); a.width=Math.max(1,Math.round(w)); a.height=Math.max(1,Math.round(h)); return a; }
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function palm(c,x,y,s,dir,dusk){ c.save(); c.translate(x,y); c.scale(s*dir,s); var tr=dusk?'#5b3340':'#9a6a3c', lf=dusk?['#3c3154','#54406b']:['#1f8f5a','#38b775'];
  c.lineCap='round'; c.strokeStyle=tr; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(4,-60,26,-112); c.stroke(); c.strokeStyle='rgba(0,0,0,.16)'; c.lineWidth=1.6; for(var i=1;i<9;i++){ var u=i/9, px=2*(1-u)*u*4+u*u*26, py=2*(1-u)*u*-60+u*u*-112; c.beginPath(); c.moveTo(px-4,py+1); c.lineTo(px+4,py-1); c.stroke(); }
  [[-62,-104],[-50,-140],[-4,-164],[52,-150],[80,-116],[72,-84],[-38,-78]].forEach(function(p,k){ var mx=(26+p[0])/2+(p[0]<26?-6:6), my=Math.min(-112,p[1])-20; c.fillStyle=lf[k%2]; c.beginPath(); c.moveTo(26,-112); c.quadraticCurveTo(mx,my,p[0],p[1]); c.quadraticCurveTo(mx+(p[0]<26?9:-9),my+24,26,-106); c.fill(); });
  c.fillStyle=dusk?'#4a2a34':'#7a4a22'; [[20,-106],[30,-104],[25,-100]].forEach(function(p){ c.beginPath(); c.arc(p[0],p[1],4.6,0,TAU); c.fill(); }); c.restore(); }
function sky(w,h,hz,gy,s,dusk,d){ var a=mk(w*d,h*d), c=a.getContext('2d'); c.scale(d,d);
  var g=c.createLinearGradient(0,0,0,hz); (dusk?['#3b2a72','#c2527f','#ffb06a']:['#3aa7ee','#8fd6fb','#dff5ff']).forEach(function(k,i){ g.addColorStop(i/2,k); }); c.fillStyle=g; c.fillRect(0,0,w,hz+2);
  var sx=w*(dusk?.5:.8), sy=dusk?hz-8*s:hz*.3, R=(dusk?25:17)*s; g=c.createRadialGradient(sx,sy,R*.5,sx,sy,R*4.6); g.addColorStop(0,dusk?'rgba(255,226,150,.85)':'rgba(255,250,214,.9)'); g.addColorStop(1,'rgba(255,220,150,0)'); c.fillStyle=g; c.fillRect(0,0,w,hz); c.fillStyle=dusk?'#ffe39a':'#fff7cf'; c.beginPath(); c.arc(sx,sy,R,0,TAU); c.fill();
  /* 島 */
  c.fillStyle=dusk?'#6d4a86':'#74b7c9'; c.beginPath(); c.moveTo(w*.04,hz); c.quadraticCurveTo(w*.12,hz-26*s,w*.22,hz-13*s); c.quadraticCurveTo(w*.3,hz-24*s,w*.42,hz); c.fill(); c.fillStyle=dusk?'#573a74':'#5aa3a8'; c.beginPath(); c.moveTo(w*.66,hz); c.quadraticCurveTo(w*.76,hz-18*s,w*.9,hz); c.fill();
  /* 海 */
  var sb=gy-31*s; g=c.createLinearGradient(0,hz,0,sb); (dusk?['#e07a7a','#7a4a96']:['#2f9fd8','#4fd0d8']).forEach(function(k,i){ g.addColorStop(i,k); }); c.fillStyle=g; c.fillRect(0,hz,w,sb-hz+4); if(dusk){ c.fillStyle='rgba(255,226,150,.35)'; c.fillRect(sx-R*.9,hz,R*1.8,sb-hz); }
  c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(0,sb-1.6*s,w,2.4*s);
  /* 沙 */
  g=c.createLinearGradient(0,sb,0,h); (dusk?['#c98a6a','#e8ab7c','#c88860']:['#f0d9a4','#fae8bc','#e9c98a']).forEach(function(k,i){ g.addColorStop(i/2,k); }); c.fillStyle=g; c.fillRect(0,sb,w,h-sb);
  for(var i=0;i<w*.5;i++){ c.fillStyle=i%2?'rgba(160,110,50,.16)':'rgba(255,255,255,.3)'; c.fillRect(rnd(0,w),rnd(sb+3,h),rnd(1,2.6),1); }
  palm(c,w*.045,sb+7*s,.92*s,1,dusk); palm(c,w*.965,sb+5*s,.8*s,-1,dusk);
  /* 場地邊線 */
  var yb=gy-19*s, yf=gy+25*s, L=[[-.93,yb],[.93,yb],[1.02,yf],[-1.02,yf]].map(function(p){ return [w/2+p[0]*w/2*.985,p[1]]; }); c.strokeStyle=dusk?'#4b5fd0':'#2f6fe0'; c.lineWidth=3.2*s; c.lineJoin='round'; c.beginPath(); L.forEach(function(p,i){ i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]); }); c.closePath(); c.stroke();
  return a; }
function crowd(w,s,odd,d){ var H=34*s, a=mk(w*d,H*d), c=a.getContext('2d'); c.scale(d,d); var st=17*s; for(var x=(odd?.5:0)*st+4,i=odd;x<w+st;x+=st,i+=2){ if(Math.abs(x-w/2)<15*s) continue; var jx=x+rnd(-2,2)*s, y=13*s+rnd(-2,2)*s, r=5.4*s; c.fillStyle=CROWD[(i*5+odd*3)%CROWD.length]; rr(c,jx-r*1.15,y+r*.7,r*2.3,20*s,r*.9); c.fill(); c.fillStyle=pick(['#f3cda8','#e9b48c','#c98a62','#8d5a3b']); c.beginPath(); c.arc(jx,y,r,0,TAU); c.fill(); c.fillStyle=pick(['#2a1c24','#5b3a22','#e8c45c','#f4f4f4','#d94f4f']); c.beginPath(); c.arc(jx,y-r*.2,r*1.02,PI,TAU); c.fill(); } return a; }

/* ---------- 建立 ---------- */
function Beach(cv,o){ o=o||{}; this.cv=cv; this.c=cv.getContext('2d'); this.demo=!!o.demo; this.snd=o.sfx||{}; this.t=0; this.last=0; this.F=[]; this.T=[]; this.S=[]; this.TR=[]; this.shake=0; this.flash=0; this.hype=0; this.dusk=0; this.duskTo=0; this.z=1; this.zx=0; this.zy=0; this.slow=0; this.dts=0; this.dn=0; this.cur=null; this.fin=null;
  this.P=(o.P||[]).slice(0,4).map(function(p,i){ return {id:p.id==null?i:p.id,av:p.av|0,n:String(p.n||''),side:p.side<0?-1:1,mine:!!p.mine,x:0,tx:0,jt:-1,act:'ready',at:0,ph:Math.random()*6,run:0,glad:0,sad:0}; });
  var c=[0,0]; this.P.forEach(function(p){ var k=p.side<0?0:1; p.sl=c[k]++; p.x=p.tx=p.side*(p.sl?RX:FX); });
  this.B={x:0,y:-50,st:'off',rot:0,vx:0,vy:0,sp:0,pw:0};
  this.resize(); var me=this; if(this.demo) this.dm={t:.5,k:-1};
  requestAnimationFrame(function f(ts){ if(!me.cv.isConnected){ me.dead=true; return; } try{ me.step(ts); }catch(e){ if(!me.err){ me.err=1; console.error(e); } } requestAnimationFrame(f); });
  if(window.ResizeObserver){ try{ var ro=new ResizeObserver(function(){ if(me.dead){ ro.disconnect(); return; } var r=cv.getBoundingClientRect(); if(r.height&&(Math.abs(r.width-me.w)>1||Math.abs(r.height-me.h)>1)) me.resize(); }); ro.observe(cv); }catch(_){} }
}
var BP=Beach.prototype;
BP.resize=function(){ var r=this.cv.getBoundingClientRect(), d=Math.min(this.slow?1:2,window.devicePixelRatio||1); this.w=Math.max(200,r.width||340); this.h=r.height||240; this.cv.width=Math.round(this.w*d); this.cv.height=Math.round(this.h*d); this.d=d; this.s=clamp(Math.min(this.h/230,this.w/334),.42,1.75); this.gy=this.h-34*this.s;
  var hz=this.gy-64*this.s; this.bg=[sky(this.w,this.h,hz,this.gy,this.s,0,d),sky(this.w,this.h,hz,this.gy,this.s,1,d)]; this.cr=[crowd(this.w,this.s,0,d),crowd(this.w,this.s,1,d)]; this.hz=hz; };
BP.px=function(x){ return this.w/2+x*this.w/2; };
BP.py=function(y){ return this.gy-y*this.s; };
BP.ux=function(n){ return n*this.s/(this.w/2); };     /* 角色單位換成 X */
BP.by=function(id){ for(var i=0;i<this.P.length;i++) if(this.P[i].id===id) return this.P[i]; return null; };
BP.mate=function(p){ return this.P.filter(function(q){ return q.side===p.side&&q!==p; })[0]; };

/* 球速 0 托、1 慢、2 普通、3 快、4 必殺 → 畫面特效等級 */
var VP=[0,0,1,2,3];
/* ---------- 事件（wy.js 呼叫） ----------
   touch：球飛向 p，開始作答。k 0 發球、1 接球、2 扣球；w 作答秒數；pw 來球球速 0–4；g 上一下的品質；rc 對面下一個接球的人 */
BP.touch=function(o){ var p=this.by(o.p); if(!p) return; var me=this, B=this.B, m=this.mate(p), sd=p.side, el=o.el||0, v=VP[o.pw|0]; this.fin=null;
  this.cur={k:o.k,p:p,w:o.w,t:el,pw:v,g:o.g|0,done:0,u:0};
  if(o.k===0||B.st==='off'||B.st==='dead'){ this.P.forEach(function(q){ q.act='ready'; q.glad=q.sad=0; q.tx=q.side*(q.sl?RX:FX); q.jt=-1; }); this.TR=[]; }
  var rc=o.rc!=null?this.by(o.rc):null; if(rc){ rc.tx=rc.side*RX; var rm=this.mate(rc); if(rm) rm.tx=rm.side*FX; }
  if(o.k===0){ p.tx=sd*SV; p.act='serve'; if(m){ m.tx=sd*FX; m.act='ready'; } B.st='hold'; B.own=p; B.pw=0; return; }
  if(o.k===1){ p.tx=sd*RX; p.act='ready'; if(m){ m.tx=sd*FX; if(m.act!=='ready') m.act='ready'; }
    if(B.st==='off'||B.st==='hold'||B.st==='dead'){ B.x=-sd*.6; B.y=110; }
    this.fly(B.x,B.y,sd*RX-sd*this.ux(37),25,(this.lastK===0?[92,78,58,26,26]:[96,72,32,4,4])[o.pw|0]); B.pw=v; B.sp=o.pw>=3?1:0; }
  else { p.tx=sd*(SX+.12); p.act='wind'; if(m){ m.tx=sd*RX; } if(B.st==='off'||B.st==='hold'||B.st==='dead'){ B.x=sd*.52; B.y=30; }
    this.fly(B.x,B.y,sd*BX,HIT,[0,16,32,44][o.g||2]); B.pw=0; B.sp=0; B.wob=o.g===1?1:0; } };
BP.fly=function(ax,ay,bx,by,ap){ var B=this.B; B.a=[ax,ay]; B.b=[bx,by]; B.ap=ap; B.st='fly'; B.u=0; };
/* 作答結果：再過 C 秒碰到球。ok、g 品質 1–3、pw 打出去的威力 */
BP.contact=function(r){ var U=this.cur; if(!U||U.done) return; U.done=1; r=U.r=Object.assign({},r,{pw:VP[r.pw|0]}); U.ct=0; U.u0=this.B.u||0; var p=U.p, sd=p.side; if(r.ok&&this.demo!==true&&this.snd.go) this.snd.go();
  if(U.k===2){ p.jt=0; p.jh=r.ok?46:30; p.tx=sd*SX; p.act=r.ok?'wind':'push'; var B=this.B; if(!r.ok){ B.b=[sd*BX,124]; }
    var rc=this.P.filter(function(q){ return q.side!==sd&&Math.abs(q.tx)<RX-.1; })[0]; if(rc&&r.ok){ rc.tx=rc.side*.2; rc.jt=-.1; rc.jh=26; rc.act='push'; rc.at=this.t; } }
  else if(U.k===1&&!r.ok){ p.act='dive'; p.at=this.t; this.B.b=[sd*(RX+.02)-sd*this.ux(64),5]; }
  else if(U.k===1){ p.act='dig'; p.at=this.t; }
  else { this.B.st='fly'; this.fly(p.x-sd*this.ux(33),40,p.x-sd*this.ux(22),118,26); p.act='wind'; } };
BP.hit=function(){ var U=this.cur, r=U.r, p=U.p, B=this.B, x=this.px(B.x), y=this.py(B.y), sd=p.side; U.hit=1; this.lastK=U.k; p.at=this.t;
  if(U.k===1&&!r.ok){ B.st='dead'; B.vx=sd*rnd(.1,.25); B.vy=150; B.age=0; this.sand(x,this.gy,26); this.shake=Math.max(this.shake,U.pw===3?9:5); if(!this.demo&&this.snd.sand) this.snd.sand(U.pw); return; }
  var lab=r.ok?['','勉強','不錯','完美！'][r.g]:U.k===2?'托過去':'軟發球', col=r.ok?['','#ffffff','#9fe0ff','#ffe14a'][r.g]:'#ffb4a8', big=.62;
  if(U.k===2&&r.ok){ if(r.pw===3){ lab='必殺！'; col='#ff8a1f'; big=1.1; } else if(r.pw===2){ lab='強力扣球'; big=.8; } }
  this.T.push({x:clamp(x,46,this.w-46),y:y-18*this.s,txt:lab,col:col,big:big,age:0,life:r.pw===3?1.15:.85});
  if(U.k===1){ p.act='dig'; this.ringFx(x,y,r.g===3?'#ffe14a':'#ffffff',r.g===3?1:.6); if(r.g===3) this.spark(x,y,12,['#ffe14a','#ffffff']); if(!this.demo&&this.snd.bump) this.snd.bump(r.g); }
  else if(r.ok){ p.act='smash'; var pw=r.pw|0; this.ringFx(x,y,pw===3?'#ff7a1a':'#ffffff',.7+pw*.35); this.spark(x,y,6+pw*9,pw===3?['#ffb300','#ff5a00','#fff3b0']:['#ffffff','#ffe082']); this.shake=Math.max(this.shake,[0,2,5,11][pw]); if(pw===3){ this.flash=.4; this.hype=1.6; } if(!this.demo&&this.snd.spike) this.snd.spike(pw,U.k===0); }
  else { p.act='push'; if(!this.demo&&this.snd.bump) this.snd.bump(0); } };
/* 得分：side 哪一邊得分 */
BP.point=function(side,mp){ var me=this; this.fin=side; this.hype=2.2; this.duskTo=mp?1:this.duskTo; this.P.forEach(function(p){ if(p.side===side){ p.glad=2.4; if(p.act!=='dive') p.act='cheer'; p.at=me.t+rnd(0,.15); } else { p.sad=2.4; if(p.act!=='dive') p.act='sad'; } p.jt=-1; }); };
BP.dawn=function(k){ this.duskTo=this.dusk=k; };
BP.over=function(side,party){ this.end=side; this.party=party; this.hype=9; this.cur=null; this.B.st='off'; var me=this; this.et=0; this.P.forEach(function(p){ p.act=p.side===side?'cheer':'sad'; p.tx=p.side*(p.sl?.66:.32); p.at=me.t; p.jt=-1; }); };
BP.setLeft=function(id,n){ var p=this.by(id); if(p&&n!=null) p.n=n; };

/* ---------- 特效 ---------- */
BP.sand=function(x,y,n){ if(this.slow) n>>=1; for(var i=0;i<n;i++){ var a=-PI/2+rnd(-1.1,1.1), v=rnd(60,210)*this.s; this.S.push({x:x+rnd(-8,8),y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,age:0,life:rnd(.4,.8),sz:rnd(1.6,4.4)*this.s,col:pick(['#f3dca6','#e2c07f','#fff1cc'])}); } };
BP.spark=function(x,y,n,col){ if(this.slow) n>>=1; for(var i=0;i<n;i++){ var a=rnd(0,TAU), v=rnd(60,230)*this.s; this.S.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:180,age:0,life:rnd(.25,.6),sz:rnd(1.4,3.6)*this.s,col:pick(col)}); } };
BP.ringFx=function(x,y,col,k){ this.F.push({x:x,y:y,col:col,k:k,age:0}); };
BP.confetti=function(n){ for(var i=0;i<(this.slow?n>>1:n);i++) this.S.push({x:rnd(0,this.w),y:rnd(-30,-5),vx:rnd(-20,20),vy:rnd(40,130),g:50,age:0,life:rnd(1.8,3),sz:rnd(3,5.5),col:pick(['#ef4444','#f59e0b','#10b981','#3b82f6','#a855f7','#ec4899','#fde047']),r:rnd(0,6)}); };

/* ---------- 每一格 ---------- */
BP.step=function(ts){ var raw=this.last?(ts-this.last)/1000:.016, dt=Math.min(.05,raw), me=this, B=this.B, U=this.cur; this.last=ts; this.t+=dt;
  if(!this.slow&&raw<.5){ this.dts+=raw; if(++this.dn>=60){ if(this.dts/this.dn>.036){ this.slow=1; this.resize(); } this.dts=0; this.dn=0; } }
  if(this.demo&&!this.end) this.play(dt);
  this.shake=Math.max(0,this.shake-dt*22); this.flash=Math.max(0,this.flash-dt*2); this.hype=Math.max(0,this.hype-dt); this.dusk+=(this.duskTo-this.dusk)*(1-Math.pow(.35,dt));
  if(U){ if(!U.done) U.t+=raw<1?raw:0; else if(!U.hit) U.ct+=dt; }
  /* 球 */
  if(B.st==='hold'){ var o=B.own; B.x=o.x-o.side*this.ux(34); B.y=36+Math.abs(Math.sin(this.t*3))*3; B.rot+=dt*2; }
  else if(B.st==='fly'&&U){ var tau=clamp(U.t/U.w,0,1.6), u;
    if(!U.done){ u=B.sp?.34*(1-Math.exp(-tau*11))+.46*Math.min(1,tau):.86*(1-Math.pow(1-Math.min(1,tau),1.45)); u+=Math.max(0,tau-1)*.08; B.u=u; } else if(!U.hit){ var q=clamp(U.ct/C,0,1); u=U.k===0?q:U.u0+(1-U.u0)*(q*q*.55+q*.45); B.u=u; }
    else u=B.u;
    var wb=B.wob?Math.sin(this.t*9)*2.4*(1-u):0; B.x=B.a[0]+(B.b[0]-B.a[0])*u; B.y=B.a[1]+(B.b[1]-B.a[1])*u+4*B.ap*u*(1-u)+wb; B.rot+=dt*(B.sp?(U.done?26:9):5)*(B.b[0]>B.a[0]?1:-1);
    if(U.done&&!U.hit&&U.ct>=C) this.hit();
    this.TR.push([B.x,B.y]); if(this.TR.length>(B.sp?16:9)) this.TR.shift(); }
  else if(B.st==='dead'){ B.age+=dt; B.vy-=620*dt; B.x+=B.vx*dt; B.y+=B.vy*dt; B.rot+=dt*4; if(B.y<8){ B.y=8; B.vy=Math.abs(B.vy)>60?-B.vy*.42:0; B.vx*=.6; } this.TR.shift(); }
  /* 人 */
  this.P.forEach(function(p){ var dx=p.tx-p.x, v=(p.jt>=0?1.1:1.9)*dt; if(Math.abs(dx)>.012){ p.x+=clamp(dx,-v,v); p.run=1; p.dir=dx>0?1:-1; } else { p.x=p.tx; p.run=0; } if(p.jt>=0||p.jt<0&&p.jt>-1){ p.jt+=dt; if(p.jt>C*2){ p.jt=-1; if(p.act==='smash'||p.act==='push'){ p.act='ready'; } if(Math.abs(p.tx)<SX+.02) p.tx=p.side*FX; } } if((p.act==='dig')&&me.t-p.at>.42&&!(U&&U.p===p&&!U.hit)) p.act='ready'; });
  this.S=this.S.filter(function(q){ q.age+=dt; q.vy+=q.g*dt; q.x+=q.vx*dt; q.y+=q.vy*dt; return q.age<q.life; }); this.T=this.T.filter(function(q){ q.age+=dt; return q.age<q.life; }); this.F=this.F.filter(function(q){ q.age+=dt; return q.age<.42; });
  if(this.end&&this.party){ this.et+=dt; if(this.et<8&&Math.floor(this.et*2.5)!==Math.floor((this.et-dt)*2.5)) this.confetti(12); }
  /* 鏡頭：強球飛過來時拉近 */
  var hot=U&&!U.hit&&U.k===1&&U.pw>=2?1:0, z=hot?1+.05*(U.pw-.6):1, k=1-Math.pow(hot?.02:.004,dt); this.z+=(z-this.z)*k; this.zx+=((hot?this.px(U.p.x):this.w/2)-this.zx)*(this.zx?k:1); 
  this.draw(); };
/* 房間裡的示範：自己打來打去 */
BP.play=function(dt){ var M=this.dm, me=this; M.t-=dt; if(M.t>0) return; var side=function(sd){ return me.P.filter(function(p){ return p.side===sd; }); };
  if(M.k<0){ M.sd=M.sd||-1; var p0=side(M.sd)[0]; if(!p0||!side(-M.sd)[0]){ M.t=1; return; } this.touch({k:0,p:p0.id,w:2}); M.k=0; M.t=.7; M.a=1; return; }
  if(M.a){ var ok=M.k===1?Math.random()<.86:true, g=pick([1,2,3,3]); M.pw=M.k===2&&g===3&&M.g===3?4:g; M.g=g; this.contact({ok:ok,g:g,pw:M.pw}); M.t=C+.02; M.a=0; M.ok=ok; return; }
  if(M.k===1&&!M.ok){ this.point(-M.sd); M.k=-1; M.t=1.9; return; }
  if(M.k===1){ var h=side(M.sd); this.touch({k:2,p:h[(M.r+1)%h.length].id,w:1.6,g:M.g}); M.k=2; M.t=.95; }
  else { M.sd=-M.sd; var hh=side(M.sd); M.r=hh.length>1?pick([0,1]):0; this.touch({k:1,p:hh[M.r].id,w:[2.6,2.3,1.8,1.3,1][M.pw],pw:M.pw}); M.k=1; M.t=[1.5,1.3,.95,.65,.5][M.pw]; } M.a=1; };

/* ---------- 畫 ---------- */
function vball(c,x,y,r,rot,pw){ c.save(); c.translate(x,y); c.fillStyle='#ffffff'; c.beginPath(); c.arc(0,0,r,0,TAU); c.fill(); c.save(); c.clip(); c.rotate(rot); c.lineWidth=r*.62; ['#ffc21f','#2f6fe0','#ffc21f'].forEach(function(k,i){ c.save(); c.rotate(i*TAU/3); c.strokeStyle=k; c.beginPath(); c.arc(r*1.15,-r*.1,r*.95,PI*.62,PI*1.42); c.stroke(); c.restore(); }); c.strokeStyle='rgba(30,40,80,.45)'; c.lineWidth=Math.max(.6,r*.08); for(var i=0;i<3;i++){ c.rotate(TAU/3); c.beginPath(); c.arc(r*1.15,-r*.1,r*1.28,PI*.7,PI*1.3); c.stroke(); } c.restore();
  var g=c.createRadialGradient(-r*.35,-r*.45,r*.1,0,0,r*1.05); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.55,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(20,20,60,.36)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,r,0,TAU); c.fill(); c.strokeStyle=pw===3?'#b33a00':'#26315e'; c.lineWidth=Math.max(1,r*.12); c.stroke(); c.restore(); }
function glow(c,x,y,r,rgb,a){ var g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba('+rgb+','+a+')'); g.addColorStop(1,'rgba('+rgb+',0)'); c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2); }
BP.draw=function(){ var c=this.c, w=this.w, h=this.h, s=this.s, t=this.t, me=this, d=this.d, U=this.cur, B=this.B; c.setTransform(d,0,0,d,0,0); c.globalAlpha=1; c.lineJoin='round'; c.lineCap='round';
  c.save(); if(this.shake>0) c.translate(rnd(-1,1)*this.shake*.5,rnd(-1,1)*this.shake*.5); if(this.z>1.002){ c.translate(this.zx,this.gy); c.scale(this.z,this.z); c.translate(-this.zx,-this.gy); }
  c.drawImage(this.bg[0],0,0,w,h); if(this.dusk>.02){ c.globalAlpha=this.dusk; c.drawImage(this.bg[1],0,0,w,h); c.globalAlpha=1; }
  /* 雲、浪、帆船 */
  c.fillStyle=this.dusk>.5?'rgba(255,196,190,.55)':'rgba(255,255,255,.85)'; [[.1,.2,1],[.55,.12,.8],[.85,.34,.6]].forEach(function(q){ var x=((q[0]*w+t*5*q[2])%(w+90))-45, y=q[1]*me.hz+4, r=9*s*q[2]; c.beginPath(); c.ellipse(x,y,r*2.6,r*.8,0,0,TAU); c.ellipse(x-r*.5,y-r*.6,r*1.1,r*.95,0,0,TAU); c.ellipse(x+r*.9,y-r*.4,r*.9,r*.7,0,0,TAU); c.fill(); });
  c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=1.3; for(var i=0;i<9;i++){ var wx=((i*.137+t*.006)%1)*w, wy=this.hz+4*s+(i%4)*5.5*s, L=(8+Math.sin(t*1.4+i)*4)*s; c.beginPath(); c.moveTo(wx-L,wy); c.lineTo(wx+L,wy); c.stroke(); }
  var bx=((t*3+w*.3)%(w+60))-30, bb=this.hz+3*s; c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(bx,bb-17*s); c.lineTo(bx+9*s,bb-3*s); c.lineTo(bx,bb-3*s); c.fill(); c.fillStyle='#ef5b5b'; c.beginPath(); c.moveTo(bx-1.5*s,bb-14*s); c.lineTo(bx-8*s,bb-3*s); c.lineTo(bx-1.5*s,bb-3*s); c.fill(); c.fillStyle='#4a3350'; c.fillRect(bx-9*s,bb-2.4*s,19*s,3*s);
  /* 觀眾 */
  var hy=this.hype>0, cy=this.gy-56*s; [0,1].forEach(function(k){ var j=Math.abs(Math.sin(t*(hy?9:2.2)+k*1.4))*(hy?6:1.4)*s; c.drawImage(me.cr[k],0,cy+k*3*s-j,w,34*s); });
  /* 看板 */
  var by=this.gy-31*s, bh=12*s; c.fillStyle='#173a8c'; c.fillRect(0,by,w,bh); c.fillStyle='#ffd23f'; c.fillRect(0,by,w,1.6*s); c.font='900 '+(7.6*s).toFixed(1)+'px system-ui,sans-serif'; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle='#ffffff'; var tx='BEACH WORDS   ★   先拿 5 分   ★   ', tw=c.measureText(tx).width||90; for(var lx=-((t*14)%tw);lx<w;lx+=tw) c.fillText(tx,lx,by+bh*.58); c.textBaseline='alphabetic';
  /* 落點 */
  if(U&&U.k===1&&!U.hit){ var gx=this.px(U.p.side*RX-U.p.side*this.ux(20)), pu=1+Math.sin(t*9)*.08; c.strokeStyle=U.p.mine?'#ffb300':'rgba(255,255,255,.9)'; c.lineWidth=2.6*s; c.beginPath(); c.ellipse(gx,this.gy+3*s,38*s*pu,9*s*pu,0,0,TAU); c.stroke(); c.fillStyle=U.p.mine?'rgba(255,190,30,.28)':'rgba(255,255,255,.2)'; c.fill(); }
  this.net(); 
  if(this.z>1.03&&U&&U.pw===3&&!U.hit){ c.fillStyle='rgba(20,8,60,.26)'; c.fillRect(-20,-20,w+40,h+40); }
  if(B.st!=='off'&&B.y>0){ var sh=clamp(1-B.y/260,.25,1); c.fillStyle='rgba(90,55,20,'+(.34*sh)+')'; c.beginPath(); c.ellipse(this.px(B.x),this.gy+4*s,10*s*sh+3,3.2*s*sh+1,0,0,TAU); c.fill(); }
  this.P.slice().sort(function(a,b){ return a.sl-b.sl; }).forEach(function(p){ me.man(p); });
  this.ball();
  this.F.forEach(function(q){ var k=q.age/.42; c.globalAlpha=1-k; c.strokeStyle=q.col; c.lineWidth=(1-k)*7*s*q.k+1; c.beginPath(); c.arc(q.x,q.y,(10+48*q.k*(1-Math.pow(1-k,2)))*s,0,TAU); c.stroke(); }); c.globalAlpha=1;
  this.S.forEach(function(q){ c.globalAlpha=clamp((1-q.age/q.life)*1.7,0,1); c.fillStyle=q.col; if(q.r!=null){ c.save(); c.translate(q.x,q.y); c.rotate(q.r+q.age*5); c.fillRect(-q.sz/2,-q.sz*.8,q.sz,q.sz*1.6); c.restore(); } else { c.beginPath(); c.arc(q.x,q.y,q.sz,0,TAU); c.fill(); } }); c.globalAlpha=1;
  c.restore();
  this.T.forEach(function(q){ var k=q.age/q.life, pop=k<.14?.5+k/.14*.7:1.2-Math.min(.2,(k-.14)*1.1), z=Math.round(clamp(36*s,20,54)*q.big*pop); c.globalAlpha=k>.65?(1-k)/.35:1; c.font='900 '+z+'px system-ui,-apple-system,sans-serif'; c.textAlign='center'; c.lineWidth=Math.max(3,z*.19); c.strokeStyle='#1c2350'; var y=Math.max(z+(me.demo?2:38),q.y-k*20*s); c.strokeText(q.txt,q.x,y); c.fillStyle=q.col; c.fillText(q.txt,q.x,y); }); c.globalAlpha=1;
  if(this.flash>0){ c.fillStyle='rgba(255,240,205,'+Math.min(.6,this.flash)+')'; c.fillRect(0,0,w,h); } };
BP.net=function(){ var c=this.c, s=this.s, x0=this.px(0)+8*s, y0=this.gy-19*s, x1=this.px(0)-9*s, y1=this.gy+23*s, H=NET*s, D=46*s; 
  var post=function(x,y,r){ c.fillStyle='#e23a4e'; c.strokeStyle='#7d1022'; c.lineWidth=1.2; rr(c,x-r,y-H-5*s,r*2,H+5*s,r*.6); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(x-r*.5,y-H,r*.5,H-4*s); };
  c.fillStyle='rgba(90,55,20,.22)'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.lineTo(x1+20*s,y1); c.lineTo(x0+20*s,y0); c.fill();
  post(x0,y0,2.6*s); c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(x0,y0-H); c.lineTo(x1,y1-H); c.lineTo(x1,y1-H+D); c.lineTo(x0,y0-H+D); c.fill(); c.strokeStyle='rgba(30,40,90,.5)'; c.lineWidth=.9; c.beginPath(); for(var i=1;i<6;i++){ var k=i/6; c.moveTo(x0,y0-H+D*k); c.lineTo(x1,y1-H+D*k); var xx=x0+(x1-x0)*k, yy=y0+(y1-y0)*k; c.moveTo(xx,yy-H); c.lineTo(xx,yy-H+D); } c.stroke();
  c.strokeStyle='#ffffff'; c.lineWidth=4.6*s; c.beginPath(); c.moveTo(x0,y0-H); c.lineTo(x1,y1-H); c.stroke(); c.lineWidth=2.4*s; c.beginPath(); c.moveTo(x0,y0-H+D); c.lineTo(x1,y1-H+D); c.stroke(); post(x1,y1,3.2*s); };
BP.man=function(p){ var c=this.c, s=this.s, t=this.t, U=this.cur, dy=p.sl?7*s:-3*s, on=U&&U.p===p&&!U.hit&&!this.end, face=-p.side, jy=0, lean=0, act=p.act, mood='idle', arms=null, X=this.px(p.x), Y=this.gy+dy, ls=s*.98;
  if(p.jt>0) jy=Math.sin(clamp(p.jt/(C*2),0,1)*PI)*(p.jh||30)*s;
  if(act==='cheer'){ jy=Math.abs(Math.sin((t-p.at)*6))*15*s; mood='win'; if(this.end) face=X>this.w/2?-1:1; }
  else if(act==='sad') mood='sad'; else if(act==='dive'){ var k=ease((t-p.at)/.24); lean=1.12*k; jy=Math.sin(clamp((t-p.at)/.3,0,1)*PI)*12*s; arms=ARM.dig; mood=k>.9?'sad':'strain'; X+=face*14*s*k; }
  else { arms=ARM[act]||ARM.ready; if(act==='ready'&&on) arms=ARM.ready; if(act==='smash'||act==='wind'&&p.jt>0) mood='strain'; if(act==='smash') lean=.2; else if(act==='wind'&&p.jt>0) lean=-.16; else if(act==='dig') lean=-.05; else if(act==='ready') lean=.07+Math.sin(t*3+p.ph)*.015; }
  if(p.run&&act!=='dive'){ jy+=Math.abs(Math.sin(t*16))*3*s; if(act==='ready') lean=(p.dir===face?.14:-.1); }
  c.fillStyle='rgba(90,55,20,.3)'; c.beginPath(); c.ellipse(X+(act==='dive'?face*24*s:0),Y+1,(act==='dive'?38:24)*s*(1-jy/(120*s)),5.6*s,0,0,TAU); c.fill();
  if(on&&p.mine){ glowRing(c,X,Y,s,t); }
  WYC.draw(c,X,Y-jy,ls,p.av,{face:face,t:t+p.ph,mood:mood,rope:false,hold:arms?1:act==='sad'?1:0,calm:1,lite:1,nosh:1,arms:arms,ball:1,run:p.run?1:0,lean:lean});
  /* 名字寫在腳下，輪到的人頭上有箭頭 */
  if(!this.end){ var z=clamp(10.5*s,9.5,14), nm=p.mine?p.n:p.n.replace(/^電腦/,'').slice(0,6); c.font='800 '+z.toFixed(1)+'px system-ui,sans-serif'; c.textAlign='center'; var tw=c.measureText(nm).width+9, ny=Y+15*s, NX=clamp(X,tw/2+3,this.w-tw/2-3); c.fillStyle=p.mine?'#ffb300':'rgba(28,35,80,.72)'; rr(c,NX-tw/2,ny-z*.72,tw,z*1.34,z*.6); c.fill(); c.fillStyle=p.mine?'#2a1a00':'#ffffff'; c.fillText(nm,NX,ny+z*.3); }
  if(on){ var ay=Y-jy-(U.k===2?98:104)*s+Math.sin(t*8)*3*s; c.fillStyle=p.mine?'#ffc928':'#ffffff'; c.strokeStyle='#1c2350'; c.lineWidth=2.4; c.beginPath(); c.moveTo(X-9*s,ay-9*s); c.lineTo(X+9*s,ay-9*s); c.lineTo(X,ay+3*s); c.closePath(); c.stroke(); c.fill(); } };
function glowRing(c,x,y,s,t){ c.strokeStyle='rgba(255,190,30,'+(.7+Math.sin(t*8)*.25)+')'; c.lineWidth=3*s; c.beginPath(); c.ellipse(x,y+1,30*s,7.6*s,0,0,TAU); c.stroke(); }
BP.ball=function(){ var B=this.B, c=this.c, s=this.s, U=this.cur, me=this; if(B.st==='off') return; var x=this.px(B.x), y=this.py(B.y), r=9.6*s, pw=B.sp?B.pw:0;
  if(this.TR.length>2){ var n=this.TR.length; for(var i=0;i<n;i++){ var q=this.TR[i], k=(i+1)/n; c.globalAlpha=k*(pw?.55:.28); c.fillStyle=pw===3?'hsl('+(14+k*34)+',100%,55%)':pw===2?'#ffd23f':'#ffffff'; c.beginPath(); c.arc(this.px(q[0]),this.py(q[1]),r*(.35+.65*k)*(pw===3?1.25:1),0,TAU); c.fill(); } c.globalAlpha=1; }
  if(pw===3){ c.globalCompositeOperation='lighter'; glow(c,x,y,r*3.6,'255,120,20',.75+Math.sin(this.t*24)*.12); c.globalCompositeOperation='source-over'; }
  /* 強球：速度線 */
  if(pw>=2&&U&&!U.hit){ var an=Math.atan2(-(B.b[1]-B.a[1])*s,(B.b[0]-B.a[0])*this.w/2); c.save(); c.translate(x,y); c.rotate(an); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=2*s; for(i=0;i<5;i++){ var o=(i-2)*7*s, l=(26+((i*37+Math.floor(this.t*18)*13)%28))*s; c.beginPath(); c.moveTo(-r*1.5,o); c.lineTo(-r*1.5-l,o); c.stroke(); } c.restore(); }
  vball(c,x,y,r,B.rot,pw);
  /* 球外面那圈＝還剩多少時間 */
  if(U&&!U.done&&!this.demo){ var tau=clamp(U.t/U.w,0,1), z=tau<ZP?0:tau<ZG?1:2; c.lineWidth=5.4*s; c.strokeStyle='rgba(20,26,70,.55)'; c.beginPath(); c.arc(x,y,r+7*s,0,TAU); c.stroke(); c.lineWidth=3.8*s; c.strokeStyle=ZC[z]; c.beginPath(); c.arc(x,y,r+7*s,-PI/2,-PI/2+TAU*(1-tau)); c.stroke(); } };
window.__wyvb={Beach:Beach,C:C,ZP:ZP,ZG:ZG};
})();
