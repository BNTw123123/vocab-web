/* wyh.js：🏀 投籃對戰的球場（12-23）
   第三人稱：鏡頭在自己角色背後（wyc.js 的 drawBack），前面是籃框，其他人在左右兩邊各投各的。
   只負責畫面，分數和題目都在 wy.js。window.__wyh.Court(cv, opt)
   座標：籃框中心在原點，y 往上，單位公尺；鏡頭繞著籃框轉（th），所以換投籃點時整個球場會跟著轉 */
(function(){
'use strict';
var WYC=window.__wyc, PI=Math.PI, TAU=PI*2;
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function rnd(a,b){ return a+Math.random()*(b-a); }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function ease(x){ x=clamp(x,0,1); return x*x*(3-2*x); }
var RIM=3.45, RR=.46, R3=4.15, R2=3.2, BACK=3.4, CAMY=2.35, FLY=.78;
var SPOTS=[0,-.62,.5,-1.05,.95,-.28,.75,-.85,.25,1.15];
var OFF=[-.72,.72,1.9];
var CROWD=['#ff8fa3','#ffd166','#7bdff2','#b2f7ef','#cdb4ff','#ffadad','#9bf6ff','#fdffb6','#ffc6ff','#a0c4ff'];

/* 觀眾席先畫成一張長條圖，轉鏡頭時左右捲動就好，手機也跑得動 */
var PAN=null;
function pano(){ if(PAN) return PAN; var W=1200,H=260,a=document.createElement('canvas'),b=document.createElement('canvas'); a.width=b.width=W; a.height=b.height=H; var c=a.getContext('2d'), d=b.getContext('2d');
  var g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#140f33'); g.addColorStop(.55,'#2b1c5c'); g.addColorStop(1,'#4b2a78'); c.fillStyle=g; c.fillRect(0,0,W,H);
  for(var r=0;r<7;r++){ var k=r%2?d:c, y=74+r*21, s=7+r*.9; for(var x=(r%2)*11;x<W;x+=22+r*.0){ var jx=x+rnd(-3,3), jy=y+rnd(-3,3), col=pick(CROWD), dk=.62-r*.05; k.fillStyle='rgba(18,12,44,.55)'; k.fillRect(jx-s*1.05,jy+s*.7,s*2.1,20); k.fillStyle=col; k.globalAlpha=.42; k.fillRect(jx-s*.95,jy+s*.8,s*1.9,18); k.globalAlpha=1; k.fillStyle=pick(['#e9b48c','#c98a62','#f3cda8','#8d5a3b']); k.globalAlpha=.7; k.beginPath(); k.arc(jx,jy,s*.78,0,TAU); k.fill(); k.globalAlpha=dk; k.fillStyle=pick(['#1b1230','#3a2418','#54341c','#22223a']); k.beginPath(); k.arc(jx,jy-s*.18,s*.8,PI,TAU); k.fill(); k.globalAlpha=1; } }
  /* 暗一點，籃框才跳得出來 */
  c.fillStyle='rgba(16,10,44,.38)'; c.fillRect(0,0,W,H); d.globalCompositeOperation='source-atop'; d.fillStyle='rgba(16,10,44,.34)'; d.fillRect(0,0,W,H);
  return (PAN=[a,b,W,H]); }

function Court(cv,o){ o=o||{}; this.cv=cv; this.c=cv.getContext('2d'); this.o=o; this.demo=!!o.demo; this.snd=o.sfx||{}; this.t=0; this.last=0; this.th=SPOTS[0]; this.thTo=this.th; this.spot=0; this.shots=0;
  this.r=R3; this.rTo=R3; this.rc=R3; this.B=[]; this.P=[]; this.T=[]; this.F=[]; this.net=0; this.nx=0; this.rim=0; this.shake=0; this.flash=0; this.hype=0; this.pts=3; this.led=''; this.slow=0; this.dts=0; this.dn=0;
  this.me=this.actor(o.me||{av:0}); this.op=(o.op||[]).slice(0,3).map(this.actor); this.end=null; this.dm=.6; this.hold=true;
  this.resize(); pano(); var me=this; requestAnimationFrame(function f(ts){ if(!me.cv.isConnected){ me.dead=true; return; } try{ me.step(ts); }catch(e){ if(!me.err){ me.err=1; console.error(e); } } requestAnimationFrame(f); });
  if(window.ResizeObserver){ try{ var ro=new ResizeObserver(function(){ if(me.dead){ ro.disconnect(); return; } var r=cv.getBoundingClientRect(); if(r.height&&(Math.abs(r.width-me.w)>1||Math.abs(r.height-me.h)>1)) me.resize(); }); ro.observe(cv); }catch(_){} }
}
var CP=Court.prototype;
CP.actor=function(p){ return {id:p.id,av:p.av|0,n:p.n||'',num:p.num,left:!!p.left,sh:-1,oops:0,cb:0,ph:Math.random()*6}; };
CP.setOp=function(list){ var old=this.op, me=this; this.op=list.slice(0,3).map(function(p){ for(var i=0;i<old.length;i++) if(old[i].id===p.id){ old[i].av=p.av|0; old[i].n=p.n||''; old[i].left=!!p.left; return old[i]; } return me.actor(p); }); };
CP.resize=function(){ var r=this.cv.getBoundingClientRect(), d=Math.min(this.slow?1:2,window.devicePixelRatio||1); this.w=Math.max(200,r.width||340); this.h=r.height||240; this.cv.width=Math.round(this.w*d); this.cv.height=Math.round(this.h*d); this.dpr=d; this.f=Math.min(this.h*.8,this.w*.76); this.hy=this.f<this.h*.79?this.h*.975-this.f*.692:this.h*.425; };
/* 投影：鏡頭在籃框外 rc+BACK 的地方看向籃框，直線永遠是直的 */
CP.cam=function(){ var R=this.rc+BACK; this.cs=Math.cos(this.th); this.sn=Math.sin(this.th); this.cx=R*this.sn; this.cz=R*this.cs; };
CP.pj=function(x,y,z){ var dx=x-this.cx, dz=z-this.cz, dp=-(dx*this.sn+dz*this.cs), rt=dx*this.cs-dz*this.sn, k=this.f/Math.max(.12,dp); return [this.w/2+rt*k,this.hy-(y-CAMY)*k,k,dp]; };
CP.poly=function(pts,fill,stroke,lw,open){ /* 3D 折線；太靠近鏡頭的部分先切掉 */
  var c=this.c, q=[], N=.35, me=this, dep=function(p){ return -((p[0]-me.cx)*me.sn+(p[2]-me.cz)*me.cs); }, n=pts.length;
  for(var i=0;i<n;i++){ var a=pts[i], b=pts[(i+1)%n], da=dep(a), db=dep(b); if(da>=N) q.push(a); if((!open||i<n-1)&&(da>=N)!==(db>=N)){ var u=(N-da)/(db-da); q.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]); } }
  if(q.length<2) return; c.beginPath(); q.forEach(function(p,i){ var s=me.pj(p[0],p[1],p[2]); if(i) c.lineTo(s[0],s[1]); else c.moveTo(s[0],s[1]); }); if(!open) c.closePath(); if(fill){ c.fillStyle=fill; c.fill(); } if(stroke){ c.strokeStyle=stroke; c.lineWidth=lw||1.5; c.stroke(); } };
/* 自己與對手站的位置 */
CP.pos=function(i){ if(i<0){ return [this.r*this.sn-.28*this.cs,0,this.r*this.cs+.28*this.sn]; } var n=this.op.length, wide=clamp(this.w/this.h/1.25,1,1.5), a=this.th+OFF[i]*(i<2?clamp(wide,1,1.2):1), R=i<2?3.05*clamp(wide,.92,1.35):1.4*clamp(wide,.95,1.5); if(n===1) a=this.th+.72*clamp(wide,.85,1.2); return [R*Math.sin(a),0,R*Math.cos(a)]; };

/* ---------- 事件 ---------- */
CP.ready=function(){ this.pts=3; this.rTo=R3; };
CP.late=function(){ if(this.pts===2) return; this.pts=2; this.rTo=R2; };
CP.shoot=function(p,streak){ var a=this.me; a.sh=0; a.cb=streak|0; a.oops=0; this.launch(-1,p,streak|0); this.shots++; if(this.shots%5===0) this.move=.42; };
CP.miss=function(){ var a=this.me, p=this.pos(-1); a.oops=1; a.cb=0; this.B.push({who:-1,st:'drop',x:p[0]+.35*this.cs,y:1,z:p[2]-.35*this.sn,vx:rnd(.8,1.5)*this.cs,vy:2.2,vz:-rnd(.8,1.5)*this.sn,age:0,rot:0,p:0}); this.shake=Math.max(this.shake,3); };
CP.opShot=function(i,p,streak){ var a=this.op[i]; if(!a) return; a.sh=0; a.cb=streak|0; a.oops=0; this.launch(i,p,streak|0); };
CP.opMiss=function(i){ var a=this.op[i]; if(a){ a.oops=1; a.cb=0; } };
CP.launch=function(i,p,st){ var s=this.pos(i), bank=p===2&&Math.random()<.45; this.B.push({who:i,st:'wait',w:.1,p:p,s0:[s[0],i<0?1.95:1.75,s[2]],age:0,rot:0,hot:st>=3,rb:st>=8,bank:bank,sw:Math.random()<.7,arc:p===3?1.55:1.15,T:p===3?FLY:FLY*.86}); if(this.B.length>22) this.B.shift(); };
CP.buzzer=function(){ this.flash=.7; this.shake=8; this.hype=2.5; this.over=true; };
CP.confetti=function(n){ for(var i=0;i<(this.slow?16:n||34);i++) this.P.push({x:rnd(0,this.w),y:rnd(-30,-5),vx:rnd(-20,20),vy:rnd(40,130),g:60,rot:rnd(0,6),vr:rnd(-8,8),age:0,life:rnd(1.8,3),sz:rnd(3,6),col:pick(['#ef4444','#f59e0b','#10b981','#3b82f6','#a855f7','#ec4899','#fde047']),ty:'r'}); };
CP.podium=function(list){ this.end=list; this.et=0; this.B=[]; this.T=[]; this.hype=9; };
CP.score=function(b){ var h=this.pj(0,RIM,0), mine=b.who<0; this.net=1; this.nx=rnd(-.3,.3); this.rim=b.sw?.25:1;
  if(mine){ this.hype=Math.max(this.hype,b.p===3?1.2:.7); this.T.push({x:h[0],y:h[1]-h[2]*.75,txt:'+'+b.p,col:b.rb?'#ff7bf0':b.p===3?'#ffd400':'#ffffff',big:b.p===3?1:.78,age:0,life:.95});
    this.shake=Math.max(this.shake,b.p===3?5:2.5); if(b.p===3) this.flash=Math.max(this.flash,.16); this.spark(h[0],h[1],b.p===3?20:10,b.rb?['#ff7bf0','#7bdfff','#fff27b','#8dffb0']:b.hot?['#ffb300','#ff6f00','#fff3b0']:['#ffffff','#ffe082','#ffd400']); if(!this.demo&&this.snd.swish) this.snd.swish(b.p,b.sw); }
  else { var a=this.op[b.who]; if(a){ var q=this.pos(b.who), s=this.pj(q[0],2.45,q[2]); this.T.push({x:clamp(s[0],20,this.w-20),y:s[1],txt:'+'+b.p,col:b.p===3?'#ffe27a':'#dfe7ff',big:.5,age:0,life:.8}); } } };
CP.spark=function(x,y,n,col){ if(this.slow) n=n>>1; for(var i=0;i<n;i++){ var a=rnd(0,TAU), v=rnd(50,190); this.P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,g:260,rot:0,vr:0,age:0,life:rnd(.35,.7),sz:rnd(1.6,3.6),col:pick(col),ty:'c'}); } };

/* ---------- 每一格 ---------- */
CP.step=function(ts){
  var raw=this.last?(ts-this.last)/1000:.016, dt=Math.min(.05,raw); this.last=ts; this.t+=dt; var me=this;
  /* 連續跑不動就降畫質 */
  if(!this.slow&&raw<.5){ this.dts+=raw; if(++this.dn>=50){ if(this.dts/this.dn>.034){ this.slow=1; this.resize(); } this.dts=0; this.dn=0; } }
  if(this.demo) this.play(dt);
  if(this.move>0){ this.move-=dt; if(this.move<=0){ this.spot=(this.spot+1)%SPOTS.length; this.thTo=SPOTS[this.spot]; } }
  var dth=this.thTo-this.th; this.th+=dth*(1-Math.pow(.0009,dt)); this.run=Math.abs(dth)>.05?Math.sin(this.t*22):Math.abs(this.rTo-this.r)>.08?Math.sin(this.t*22):0;
  this.r+=(this.rTo-this.r)*(1-Math.pow(.0004,dt)); this.rc+=((R3+(this.r-R3)*.45)-this.rc)*(1-Math.pow(.004,dt));
  if(this.demo&&!this.end) this.th+=Math.sin(this.t*.4)*.0008;
  this.cam();
  [this.me].concat(this.op).forEach(function(a){ if(a.sh>=0){ a.sh+=dt; if(a.sh>.62) a.sh=-1; } a.oops=Math.max(0,a.oops-dt*.8); });
  this.net=Math.max(0,this.net-dt*2.4); this.rim=Math.max(0,this.rim-dt*3); this.shake=Math.max(0,this.shake-dt*18); this.flash=Math.max(0,this.flash-dt*2.4); this.hype=Math.max(0,this.hype-dt);
  this.B=this.B.filter(function(b){ return me.ball(b,dt); });
  this.P=this.P.filter(function(p){ p.age+=dt; p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.rot+=p.vr*dt; return p.age<p.life; });
  this.T=this.T.filter(function(x){ x.age+=dt; return x.age<x.life; });
  if(this.end){ this.et+=dt; if(this.end.party&&this.et<9&&Math.floor(this.et*2)!==Math.floor((this.et-dt)*2)) this.confetti(14); }
  this.draw();
};
CP.play=function(dt){ var me=this; if(this.end) return; this.dm-=dt; if(this.dm<=0){ this.dm=rnd(1.1,1.9); var p=Math.random()<.6?3:2; if(p===2) this.late(); else this.ready(); this.shoot(p,Math.random()<.4?4:1); }
  this.op.forEach(function(a,i){ a.dm=(a.dm==null?rnd(.5,2):a.dm)-dt; if(a.dm<=0){ a.dm=rnd(1.3,2.8); me.opShot(i,Math.random()<.5?3:2,Math.random()<.2?3:1); } }); };
CP.ball=function(b,dt){ b.age+=dt; b.rot+=dt*9;
  if(b.st==='wait'){ b.w-=dt; if(b.w<=0){ b.st='fly'; b.age=0; b.x=b.s0[0]; b.y=b.s0[1]; b.z=b.s0[2]; b.f=b.bank?[.22*this.cs*rnd(-1,1),RIM+.42,-.42]:[0,RIM+(b.sw?.05:.12),b.sw?0:RR*.5]; } return true; }
  if(b.st==='fly'){ var u=b.age/b.T, f=b.f, s=b.s0; if(u>=1){ if(b.bank){ b.st='bank'; b.age=0; b.x0=f; if(b.who<0&&!this.demo&&this.snd.bank) this.snd.bank(); this.rim=1; } else { b.st='in'; b.age=0; b.x0=[f[0],f[1],f[2]]; this.score(b); } b.x=f[0]; b.y=f[1]; b.z=f[2]; return true; }
    b.x=s[0]+(f[0]-s[0])*u; b.z=s[2]+(f[2]-s[2])*u; b.y=s[1]+(f[1]-s[1])*u+4*b.arc*u*(1-u);
    if(b.hot&&!this.slow){ var q=this.pj(b.x,b.y,b.z), r=.15*q[2]; for(var i=0;i<(b.who<0?2:1);i++) this.F.push({x:q[0]+rnd(-r,r)*.5,y:q[1]+rnd(-r,r)*.5,r:r*rnd(.6,1.1),age:0,life:rnd(.2,.38),h:b.rb?(b.age*900)%360:rnd(12,46)}); }
    return true; }
  if(b.st==='bank'){ var k=b.age/.17, x=b.x0; if(k>=1){ b.st='in'; b.age=0; b.x0=[0,RIM+.05,0]; this.score(b); return true; } b.x=x[0]*(1-k); b.y=x[1]+(RIM+.05-x[1])*k+.35*k*(1-k); b.z=x[2]*(1-k); return true; }
  if(b.st==='in'){ var v=b.age/.3; if(v>=1){ b.st='drop'; b.age=0; b.vx=rnd(-.5,.5); b.vz=rnd(-.1,.6); b.vy=-3; b.low=1; return true; } b.x=b.x0[0]*(1-v); b.z=b.x0[2]*(1-v); b.y=b.x0[1]-1.05*v*(.6+.4*v); return true; }
  b.vy-=9.8*dt; b.x+=b.vx*dt; b.y+=b.vy*dt; b.z+=b.vz*dt; if(b.y<.15&&b.vy<0){ b.y=.15; b.vy=-b.vy*.62; b.n=(b.n|0)+1; } return b.age<1.15; };

/* ---------- 畫 ---------- */
CP.drawBall=function(b){ if(b.st==='wait') return; var c=this.c, q=this.pj(b.x,b.y,b.z); if(q[3]<.3) return; var r=.155*q[2], al=b.st==='drop'?clamp((1.15-b.age)/.4,0,1):1; c.save(); c.globalAlpha=al*(b.who>=0?.92:1);
  if(b.y<2.4){ var g=this.pj(b.x,0,b.z); c.fillStyle='rgba(40,14,4,.28)'; c.beginPath(); c.ellipse(g[0],g[1],r*.95,r*.3,0,0,TAU); c.fill(); }
  orange(c,q[0],q[1],r,b.rot,b.rb); c.restore(); };
function orange(c,x,y,r,rot,rb){ c.save(); c.translate(x,y); var g=c.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.05); g.addColorStop(0,rb?'#ffd6fb':'#ffc27a'); g.addColorStop(.45,rb?'#e66bff':'#f58a2c'); g.addColorStop(1,rb?'#6b2bd6':'#b84c0c'); c.fillStyle=g; c.beginPath(); c.arc(0,0,r,0,TAU); c.fill(); c.strokeStyle='#3a1606'; c.lineWidth=Math.max(.7,r*.09); c.stroke(); if(r>3.5){ c.rotate(rot||0); c.beginPath(); c.moveTo(-r,0); c.lineTo(r,0); c.moveTo(0,-r); c.lineTo(0,r); c.stroke(); c.beginPath(); c.arc(-r*1.25,0,r*.95,-.72,.72); c.stroke(); c.beginPath(); c.arc(r*1.25,0,r*.95,PI-.72,PI+.72); c.stroke(); } c.restore(); }
CP.draw=function(){
  var c=this.c, w=this.w, h=this.h, t=this.t, me=this, d=this.dpr; c.setTransform(d,0,0,d,0,0); c.globalAlpha=1; c.lineJoin='round'; c.lineCap='round';
  c.save(); if(this.shake>0) c.translate(rnd(-1,1)*this.shake*.5,rnd(-1,1)*this.shake*.4);
  /* 看台 */
  var wy=this.hy+CAMY*this.f/(this.rc+BACK+7.4), P=pano(), sc=(wy+8)/P[3]*1.02, pw=P[2]*sc, ox=((-this.th*this.f*1.05-t*(this.demo?4:0))%pw+pw)%pw, jp=this.hype>0?6:1.6;
  for(var L=0;L<2;L++){ var oy=wy-P[3]*sc+2+(L?Math.abs(Math.sin(t*(this.hype>0?9:2.4)))*jp:Math.abs(Math.cos(t*(this.hype>0?8:2.1)))*jp)-jp; if(!L) oy=Math.min(oy,0); for(var x=ox-pw;x<w+8;x+=pw) c.drawImage(P[L],x-4,oy,pw+1,P[3]*sc+(L?0:8)); }
  /* 閃光燈 */
  if(this.hype>0||this.demo) for(var i=0;i<3;i++){ var k=Math.floor(t*7+i*2.7); if((k*7+i*5)%5===0){ var fx=((k*97+i*331)%100)/100*w, fy=wy*(.25+((k*53+i*17)%50)/100); glow(c,fx,fy,16,'255,255,255',.8); } }
  /* 頂燈 */
  c.globalCompositeOperation='lighter'; [.2,.8].forEach(function(u,i){ var x=w*u, a=(i?-1:1)*(.32+Math.sin(t*.6+i)*.05); c.save(); c.translate(x,-14); c.rotate(-a*.9); var g=c.createLinearGradient(0,0,0,h*.9); g.addColorStop(0,'rgba(190,200,255,.26)'); g.addColorStop(1,'rgba(190,200,255,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(-6,0); c.lineTo(6,0); c.lineTo(h*.24,h*.9); c.lineTo(-h*.24,h*.9); c.fill(); c.restore(); }); c.globalCompositeOperation='source-over';
  /* 場邊 LED */
  var lh=Math.max(9,h*.05); c.fillStyle='#0b0822'; c.fillRect(-10,wy-lh,w+20,lh+2); c.font='900 '+Math.round(lh*.72)+'px system-ui,sans-serif'; c.textAlign='left'; c.textBaseline='middle'; var msg=this.led||'WORD HOOPS   ★   '+(this.o.lim||2)+' 秒內答對 = 3 分   ★   ', mw=c.measureText(msg).width||100; c.fillStyle=this.hype>.6?'#ffd400':'#7bdfff'; for(var lx=-((t*38+this.th*this.f)%mw+mw)%mw;lx<w+10;lx+=mw) c.fillText(msg,lx,wy-lh/2+.5); c.textBaseline='alphabetic';
  /* 地板 */
  var g=c.createLinearGradient(0,wy,0,h); g.addColorStop(0,'#8a4f22'); g.addColorStop(.3,'#c77f3c'); g.addColorStop(1,'#eab068'); c.fillStyle=g; c.fillRect(-10,wy,w+20,h-wy+10);
  for(var z=-9;z<=10;z+=1){ this.poly([[z*.95,0,-8],[z*.95,0,11]],null,'rgba(90,42,12,.2)',1,true); }
  this.poly([[-1.75,0,-1.3],[1.75,0,-1.3],[1.75,0,2.9],[-1.75,0,2.9]],'rgba(43,75,190,.72)','#ffffff',Math.max(1.4,h*.007));
  var arc=[], ft=[], j; for(j=-16;j<=16;j++){ var a=j/16*1.42; arc.push([3.72*Math.sin(a),0,3.72*Math.cos(a)]); } arc.unshift([-3.72,0,-1.3]); arc.push([3.72,0,-1.3]);
  this.poly(arc,'rgba(255,240,205,.10)',null,0,true); this.poly(arc,null,this.pts===3&&!this.end?'#ffe14a':'#ffffff',Math.max(2,h*.012),true);
  for(j=0;j<=14;j++){ a=j/14*PI; ft.push([1.15*Math.cos(a),0,2.9+1.15*Math.sin(a)]); } this.poly(ft,null,'rgba(255,255,255,.85)',1.6,true);
  this.poly([[-7,0,-1.3],[7,0,-1.3]],null,'#ffffff',Math.max(1.4,h*.007),true);
  if(this.end) this.drawEnd(); else this.drawPlay();
  c.globalAlpha=1; c.globalCompositeOperation='lighter'; this.F=this.F.filter(function(p){ p.age+=.016; var k=1-p.age/p.life; if(k<=0) return false; c.globalAlpha=k*.75; c.fillStyle='hsl('+p.h+',100%,'+(48+k*18)+'%)'; c.beginPath(); c.arc(p.x,p.y-p.age*18,p.r*k,0,TAU); c.fill(); return true; }); c.globalCompositeOperation='source-over';
  this.P.forEach(function(p){ c.globalAlpha=clamp((1-p.age/p.life)*1.6,0,1); c.fillStyle=p.col; if(p.ty==='r'){ c.save(); c.translate(p.x,p.y); c.rotate(p.rot); c.fillRect(-p.sz/2,-p.sz*.8,p.sz,p.sz*1.6); c.restore(); } else { c.beginPath(); c.arc(p.x,p.y,p.sz,0,TAU); c.fill(); } }); c.globalAlpha=1;
  this.T.forEach(function(x){ var k=x.age/x.life, pop=k<.14?.4+k/.14*.85:1.25-Math.min(.25,(k-.14)*1.2), z=Math.round(clamp(h*.15,22,46)*x.big*pop); c.globalAlpha=k>.65?(1-k)/.35:1; c.font='900 '+z+'px system-ui,-apple-system,sans-serif'; c.textAlign='center'; c.lineWidth=Math.max(3,z*.17); c.strokeStyle='#2a1050'; var y=Math.max(z,x.y-k*h*.09); c.strokeText(x.txt,x.x,y); c.fillStyle=x.col; c.fillText(x.txt,x.x,y); }); c.globalAlpha=1;
  c.restore();
  if(this.flash>0){ c.fillStyle='rgba(255,250,225,'+Math.min(.7,this.flash)+')'; c.fillRect(0,0,w,h); }
};
function glow(c,x,y,r,rgb,a){ var g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba('+rgb+','+a+')'); g.addColorStop(1,'rgba('+rgb+',0)'); c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2); }
CP.drawPlay=function(){ var c=this.c, me=this, hd=this.rc+BACK, far=[], near=[], list=[];
  this.op.forEach(function(a,i){ var p=me.pos(i), q=me.pj(p[0],0,p[2]); list.push([q[3],function(){ me.drawOp(a,i,p,q); }]); });
  list.push([hd,function(){ me.hoop(); }]);
  this.B.forEach(function(b){ if(b.st==='wait'||b.st==='in'||b.st==='bank') return; var q=me.pj(b.x,b.y,b.z); list.push([b.st==='fly'?Math.min(q[3],hd-.05):b.low?Math.min(q[3],hd-.02):q[3],function(){ me.drawBall(b); }]); });
  var m=this.pos(-1), mq=this.pj(m[0],0,m[2]); list.push([mq[3],function(){ me.drawMe(mq); }]);
  list.sort(function(a,b){ return b[0]-a[0]; }).forEach(function(x){ x[1](); }); };
CP.drawOp=function(a,i,p,q){ if(a.left) return; var c=this.c, s=q[2]*1.72/78, sh=a.sh, up=sh>=0?Math.sin(clamp(sh/.5,0,1)*PI):0, y=q[1]-up*.42*q[2], x=clamp(q[0],s*30,this.w-s*30), face=x<this.w/2?1:-1, t=this.t+a.ph;
  c.fillStyle='rgba(40,14,4,.26)'; c.beginPath(); c.ellipse(x,q[1],s*24,s*6,0,0,TAU); c.fill();
  WYC.draw(c,x,y,s,a.av,{face:face,t:t,mood:a.oops>.3?'sad':sh>=0?'happy':'idle',rope:false,ball:1,hold:sh<0,calm:sh<0,combo:a.cb>=3?3:0,lean:a.oops>0?Math.sin(t*22)*.08*a.oops:sh<0?Math.sin(t*3)*.03:-.06,lite:1});
  if(sh<0||sh>.34){ var by=Math.abs(Math.sin(t*6.4)); orange(c,x+face*s*31,q[1]-s*(5+by*22),s*7.4,t*5); } else if(sh<.1) orange(c,x+face*s*8,y-s*84,s*7.4,0);
  var fs=clamp(Math.round(s*17),9.5,14); c.font='800 '+fs+'px system-ui,sans-serif'; c.textAlign='center'; c.lineWidth=3; c.strokeStyle='rgba(20,8,40,.75)'; var ny=q[1]-s*102, nm=String(a.n).replace(/^電腦/,'').slice(0,6), hw=c.measureText(nm).width/2+3, nx=clamp(x,hw,this.w-hw); if(sh<0){ c.strokeText(nm,nx,ny); c.fillStyle='#ffffff'; c.fillText(nm,nx,ny); } };
CP.drawMe=function(q){ var c=this.c, a=this.me, s=q[2]*1.72/78, sh=a.sh, up=0, cr=0, jy=0, t=this.t;
  if(sh>=0){ up=sh<.09?sh/.09:sh<.42?1:clamp((.62-sh)/.2,0,1); jy=Math.sin(clamp((sh-.03)/.5,0,1)*PI)*.5; cr=sh<.05?.7:sh>.52?.6:0; } var y=q[1]-jy*q[2], x=q[0]+(a.oops>0?Math.sin(t*34)*a.oops*s*3:0);
  c.fillStyle='rgba(40,14,4,.3)'; c.beginPath(); c.ellipse(x,q[1],s*(25-jy*14),s*(6-jy*3),0,0,TAU); c.fill();
  if(a.cb>=3){ c.globalCompositeOperation='lighter'; glow(c,x,y-s*38,s*62,a.cb>=8?'255,90,240':'255,130,20',.42+Math.sin(t*11)*.08); c.globalCompositeOperation='source-over'; }
  var by=Math.abs(Math.sin(t*6.4)), drib=sh<0&&!this.over;
  if(up>0&&sh<.1) orange(c,x,y-s*92,s*9,0);
  WYC.drawBack(c,x,y,s,a.av,{t:t,lift:up,crouch:cr,run:this.run,num:a.num,lean:a.oops>0?.05*Math.sin(t*20):this.thTo-this.th>.05?.07:this.thTo-this.th<-.05?-.07:0,drib:drib?-by:null});
  if(drib&&a.oops<.35) orange(c,x+s*29,q[1]-s*(8+by*15),s*9,t*5); };
CP.hoop=function(){ var c=this.c, me=this, h=this.h, q=this.pj(0,RIM,0), k=q[2], bz=-RR-.2, vis=this.cs;
  /* 柱子與背板（跟著鏡頭角度變形） */
  this.poly([[-.09,0,-2.1],[.09,0,-2.1],[.09,RIM+.2,-2.1],[-.09,RIM+.2,-2.1]],'#39457a','#141a3a',1.2); this.poly([[0,RIM+.1,-2.1],[0,RIM+.35,bz]],null,'#39457a',Math.max(3,k*.1),true);
  this.poly([[-.24,.0,-2.1],[.24,0,-2.1],[.24,1.5,-2.1],[-.24,1.5,-2.1]],'#d8315b','#5a0f28',1.2);
  var B=function(x0,y0,x1,y1){ return [[x0,RIM+y0,bz],[x1,RIM+y0,bz],[x1,RIM+y1,bz],[x0,RIM+y1,bz]]; }, sk=this.rim*.03*Math.sin(this.t*60);
  this.poly(B(-1.2+sk,-.22,1.2+sk,1.38),'rgba(235,244,255,.86)','#e23a4e',Math.max(2.4,k*.075)); this.poly(B(-.4+sk,.1,.4+sk,.72),null,'#e23a4e',Math.max(1.8,k*.055));
  /* 籃板上的燈：現在投進算幾分 */
  var ld=this.pj(0,RIM+1.62,bz), z=clamp(k*.42,13,30); if(!this.demo&&!this.end){ c.fillStyle='#120b2c'; c.strokeStyle=this.pts===3?'#ffd400':'#8fa3d8'; c.lineWidth=1.8; rr(c,ld[0]-z*.95,ld[1]-z*.62,z*1.9,z*1.2,z*.25); c.fill(); c.stroke(); c.font='900 '+Math.round(z)+'px system-ui,sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=this.pts===3?'#ffd400':'#cfdcff'; c.fillText(this.pts+'分',ld[0],ld[1]+z*.02); c.textBaseline='alphabetic'; }
  /* 框與網 */
  var dip=this.rim*.05, N=14, ring=function(R,y,fz){ var o=[]; for(var i=0;i<=N;i++){ var a=i/N*TAU; o.push(me.pj(Math.sin(a)*R+(fz||0),y,Math.cos(a)*R)); } return o; };
  var A=ring(RR,RIM-dip), sw=this.net, bulge=Math.sin(sw*PI)*.14, M=ring(RR*.74+bulge,RIM-.33+sw*.05,this.nx*sw*.25), Z=ring(RR*.52+bulge*.4,RIM-.68+Math.sin(sw*PI*2)*.17,this.nx*sw*.5), lw=Math.max(2.4,k*.075);
  /* 前後半圈用離鏡頭的遠近分 */
  var half=function(front){ c.beginPath(); for(var i=0;i<N;i++){ var a=A[i], b=A[i+1], f=(a[3]+b[3])/2<q[3]; if(f!==front) continue; c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); } c.strokeStyle='#7a1c08'; c.lineWidth=lw+1.6; c.stroke(); c.strokeStyle='#ff5a1f'; c.lineWidth=lw; c.stroke(); };
  var web=function(front){ c.beginPath(); for(var i=0;i<N;i++){ var f=A[i][3]<q[3]; if(f!==front) continue; var n=(i+1)%N; c.moveTo(A[i][0],A[i][1]); c.lineTo((M[i][0]+M[n][0])/2,(M[i][1]+M[n][1])/2); c.lineTo(Z[i][0],Z[i][1]); c.moveTo(A[n][0],A[n][1]); c.lineTo((M[i][0]+M[n][0])/2,(M[i][1]+M[n][1])/2); c.lineTo(Z[n][0],Z[n][1]); } c.strokeStyle=front?'rgba(255,255,255,.95)':'rgba(220,228,255,.6)'; c.lineWidth=Math.max(1,k*.022); c.stroke(); };
  this.poly([[-.12,RIM-.04,bz],[.12,RIM-.04,bz],[.12,RIM-.04,-RR],[-.12,RIM-.04,-RR]],'#ff5a1f','#7a1c08',1); half(false); web(false); this.B.forEach(function(b){ if(b.st==='in'||b.st==='bank') me.drawBall(b); }); web(true); half(true); };
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
/* 結束：頒獎台，大家轉過來面對鏡頭 */
CP.drawEnd=function(){ var c=this.c, w=this.w, h=this.h, L=this.end, n=L.length, t=this.t, me=this, gy=h*.965, slot=Math.min(w/(n+.3),h*.62), s=Math.min(slot/74,h*.0056), order=n===1?[0]:n===2?[0,1]:n===3?[1,0,2]:[1,0,2,3], x0=w/2-slot*(n-1)/2;
  this.hoop();
  order.forEach(function(k,i){ var p=L[k]; if(!p) return; var x=x0+i*slot, H=h*([.2,.13,.09,.05][p.pl]||.05)*ease((me.et-.1*k)/.5), bw=slot*.86, top=gy-H, col=['#ffcf3f','#cfd8e6','#e39a5c','#8b9bd0'][p.pl]||'#8b9bd0';
    c.fillStyle='rgba(30,10,4,.3)'; c.fillRect(x-bw/2-3,gy-2,bw+6,6); var g=c.createLinearGradient(0,top,0,gy); g.addColorStop(0,col); g.addColorStop(1,'rgba(60,34,90,.95)'); c.fillStyle=g; rr(c,x-bw/2,top,bw,gy-top+4,6); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(x-bw/2+4,top+1.5,bw-8,2);
    var win=p.pl===0, jump=win?Math.abs(Math.sin(t*6))*s*12:0; WYC.draw(c,x,top-jump,s,p.av,{face:x>w/2+4?-1:1,t:t+k,mood:win?'win':p.pl===1?'happy':'idle',rope:false,hold:!win,calm:!win,lite:me.slow||n>2&&!win});
    var z=clamp(Math.round(h*.075),13,22); c.font='900 '+z+'px system-ui,sans-serif'; c.textAlign='center'; c.lineWidth=4; c.strokeStyle='rgba(30,12,60,.85)'; var ty=Math.max(z+2,top-s*112-jump); if(me.et>.35){ c.strokeText(p.sc,x,ty); c.fillStyle=win?'#ffe14a':'#ffffff'; c.fillText(p.sc,x,ty); } }); };
window.__wyh={Court:Court};
})();
