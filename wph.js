/* ===== wph.js（12-22）：片語整個翻譯、整個連結 =====
   片語不能拆開猜：can't stand 是「受不了」，不是 stand「站立」。
   這裡有一份片語字典（考題片語 D.ph、龍騰課本片語、作文題選項），提供：
   __wph.zh(片語) 整個片語的中文；點到句子裡屬於片語的任何一個字，開整個片語（裡面再列出組成的單字）。 */
(function(){
'use strict';
if(window.__wph) return;
/* 選項與常見寫作片語。行首 ~ ＝ 只拿來翻選項，不在句子裡當片語抓 */
var HAND=`so that|以便；好讓
account for|是…的原因；說明
take into account|把…列入考量
refer to|提到；指涉
touch on|稍微談到
become aware of|意識到
be skeptical of|對…存疑
object to|反對
cut down on|減少（用量）
take the place of|取代
substitute for|代替
fade away|慢慢淡去
have an impact on|對…有影響
give rise to|引起；產生
wipe out|徹底消滅
hinge on|取決於
factor in|…的因素
back up|支持；佐證
opt for|決定選擇
steer clear of|遠離；避開
refrain from|忍住不做
ward off|抵擋；預防
turn a blind eye to|對…視而不見
look up to|敬仰
insight into|對…的深刻了解
on edge|神經緊繃
at ease|自在；放鬆
weary of|厭倦
fed up with|受夠了
in recent years|近年來
most likely|很有可能
even though|即使；雖然
as if|彷彿；好像
even if|即使
as long as|只要
in case|以防；萬一
now that|既然
not until|直到…才
no sooner|一…就…
owing to|由於
due to|由於
because of|因為
thanks to|多虧；幸虧
by contrast|相較之下
in contrast|相對地；對比之下
on the contrary|相反地
on the other hand|另一方面
as a result|結果；因此
for example|例如
for instance|例如
in other words|換句話說
in short|簡而言之
in conclusion|總之；最後
in addition|此外
what's more|而且；更重要的是
according to|根據
instead of|而不是
in spite of|儘管
regardless of|不管；不論
such as|例如；像是
at first|起初
in the end|最後
ever since|從那時起一直
to make matters worse|更糟的是
on the bright side|往好處想
harmful to|對…有害
rude to|對…無禮
ashamed of|以…為恥
jealous of|嫉妒…
in this day and age|在當今這個時代
in no time|很快；立刻
once upon a time|很久很久以前
from time to time|偶爾；有時
~pressing issue|迫切的問題
~minor detail|次要的小細節
~pleasant surprise|令人開心的驚喜
~distant relative|遠房親戚
beneficial to|對…有益
delicious to|對…來說很美味
generous to|對…慷慨大方
skillful at|擅長…
in favor of|贊成；支持
can't stand|無法忍受；受不了
can't help|忍不住（後面接 V-ing）
can't afford|負擔不起
can't wait|等不及
packed with|塞滿了…
short of|缺少；不足
free from|沒有…的；免於
similar to|和…相似
figure out|想出；弄清楚
give out|分發
carry out|執行；實行
run out|用完；耗盡
with reluctance|不情願地
with enthusiasm|熱情地
on purpose|故意地
in public|公開地；當眾
burst into tears|突然哭起來
burst out laughing|突然大笑起來
fell asleep|睡著了
~kept her promise|她遵守了諾言
the elderly|年長者；老人們
the wealthy|有錢人
the unemployed|失業者
~the famous|名人
~i firmly believe|我堅信
~i secretly doubt|我暗自懷疑
~i totally forget|我完全忘了
~i hardly agree|我很難同意
~a brilliant|一個聰明絕頂的
~a clumsy|一個笨手笨腳的
~a stubborn|一個固執的
~a timid|一個膽小的
renowned for|以…聞名
responsible for|對…負責
grateful for|感激…
eligible for|有資格獲得…
is eager|很渴望（後面接 to V）
is reluctant|不情願（後面接 to V）
is unlikely|不太可能
is forbidden|被禁止
am passionate about|我對…充滿熱忱
am anxious about|我為…焦慮
am guilty of|我犯了…的毛病
am allergic to|我對…過敏
make the most of|充分利用
get rid of|擺脫；除掉
run out of|用完；耗盡
look forward to|期待
of great significance|意義重大
of little use|沒什麼用處
out of date|過時的
beyond repair|無法修復
it is widely believed|一般普遍認為
it is strictly forbidden|嚴格禁止
~it is hardly noticed|幾乎沒有人注意到
~it is rarely possible|很少有可能
is fond of|喜歡
is ashamed of|以…為恥
is tired of|厭倦了…
is short of|缺少
points out|指出
turns down|拒絕；把音量調小
gives up|放棄
puts off|延後；拖延
a great deal of|大量的（接不可數名詞）
a great many|很多（接可數複數名詞）
a number of|一些；好幾個
a couple of|兩三個；幾個
a lot of|很多
~an outstanding|一個傑出的
~an edible|一個可以吃的
~an obedient|一個聽話的
~an affordable|一個負擔得起的
all of a sudden|突然間
after all|畢竟；終究
as usual|像往常一樣
in the long run|長遠來看
nearly impossible|幾乎不可能
~perfectly legal|完全合法
~truly harmless|真的無害
~fairly cheap|相當便宜
it is common knowledge|眾所周知
~it is a complete mystery|完全是個謎
~it is a common mistake|是個常見的錯誤
~it is pure luck|純粹是運氣
from my perspective|從我的角度來看
to my surprise|令我驚訝的是
~in my absence|我不在的時候
~on my behalf|代表我
~a crucial|一個極重要的
~a costly|一個代價高昂的
~a brief|一個簡短的
~a minor|一個次要的
lend me a hand|幫我一把
turn me down|拒絕我
let me down|讓我失望
look down on me|看不起我
a large crowd of|一大群
a slice of|一片
a pair of|一雙；一副
a drop of|一滴
to begin with|首先
first and foremost|首要的是
for one thing|一來；首先
all in all|總而言之
to sum up|總結來說
on the whole|整體而言
in a nutshell|簡單地說
in my opinion|依我看
as far as i am concerned|就我而言
by the same token|同樣地
in the same way|同樣地
in order to|為了
so as to|為了
provided that|只要；假如
on condition that|條件是
that is to say|也就是說
cannot help but|不得不；忍不住
take … into account|把…考慮在內
take … into consideration|把…考慮在內
take … for granted|把…視為理所當然
take … seriously|認真看待…
prevent … from|阻止…（做某事）
remind … of|使…想起
deprive … of|剝奪…的…
blame … for|為…責怪…`;
var IRR={am:'be',is:'be',are:'be',was:'be',were:'be',been:'be',being:'be',has:'have',had:'have',having:'have',did:'do',does:'do',done:'do',fell:'fall',fallen:'fall',took:'take',taken:'take',gave:'give',given:'give',got:'get',gotten:'get',made:'make',went:'go',gone:'go',came:'come',ran:'run',kept:'keep',brought:'bring',found:'find',left:'leave',set:'set',held:'hold',told:'tell',said:'say',broke:'break',broken:'break',grew:'grow',grown:'grow',stood:'stand',thought:'think',led:'lead',paid:'pay',dealt:'deal',built:'build',rose:'rise',won:'win',lent:'lend',"one's":'one',cannot:"can't",sat:'sit',sought:'seek',laid:'lay',saw:'see',seen:'see',knew:'know',known:'know',wrote:'write',written:'write',spoke:'speak',spoken:'speak',chose:'choose',chosen:'choose',drew:'draw',drawn:'draw',drove:'drive',driven:'drive',ate:'eat',eaten:'eat',flew:'fly',hung:'hang',heard:'hear',lost:'lose',meant:'mean',met:'meet',sent:'send',slept:'sleep',spent:'spend',sold:'sell',taught:'teach',threw:'throw',thrown:'throw',wore:'wear',worn:'wear',began:'begin',begun:'begin',bought:'buy',caught:'catch',fought:'fight',felt:'feel',forgot:'forget',forgotten:'forget',hid:'hide',hidden:'hide',rode:'ride',rang:'ring',shook:'shake',shaken:'shake',stole:'steal',stuck:'stick',woke:'wake',blew:'blow',blown:'blow',dug:'dig',fed:'feed',froze:'freeze',shown:'show',lives:'life'};
var PRON=/^(it|them|me|him|her|us|you|this|that|these|those|myself|yourself|himself|herself|itself|ourselves|themselves)$/, PART=/^(up|down|off|out|away|back)$/;
var OWN={my:1,your:1,his:1,her:1,its:1,our:1,their:1,"one's":1};
var MAP=null, BY=null, LIST=[];
function norm(s){ return String(s||'').toLowerCase().replace(/[‘’]/g,"'").replace(/\s*(\.{2,}|…)\s*/g,' … ').replace(/cannot help(?! but)/g,"can't help").replace(/\s+/g,' ').replace(/^[\s,.;:!?]+|[\s,.;:!?]+$/g,''); }
function forms(t){
  var o=[t], add=function(x){ if(x&&x.length>1&&o.indexOf(x)<0) o.push(x); };
  add(IRR[t]); try{ var w=lemmaOf(t); if(w) add(w.l); deinflect(t).forEach(add); }catch(e){} return o;
}
function add(p,zh,src,noText,i){
  var k=norm(p); if(!k||k.indexOf(' ')<0||!zh) return;
  if(MAP.has(k)){ var h=MAP.get(k); if(i!=null&&h.i==null) h.i=i; return; }
  var e={p:p,k:k,zh:zh,src:src,i:i==null?null:i}; MAP.set(k,e); LIST.push(e);
  if(noText||/[()~]/.test(k)) return;
  var tk=k.replace(/…/g,'*').split(' ').filter(Boolean);
  while(tk[0]==='*') tk.shift(); while(tk[tk.length-1]==='*') tk.pop();
  if(tk.length<2||tk.some(function(t){ return t!=='*'&&/[.…]/.test(t); })) return;
  if(tk[0]==='is'||tk[0]==='am'||tk[0]==='are') tk[0]='be';
  put(tk,e);
  if(tk[0]==='be'&&tk.length>=3&&!/^(used|in|on|at|a|an|the|to|\*)$/.test(tk[1])) put(tk.slice(1),e);
}
function put(tk,e){ if(!BY.has(tk[0])) BY.set(tk[0],[]); BY.get(tk[0]).push({t:tk,e:e}); }
function gapOnly(s){ return /^\s+$/.test(s); }
/* 從第 i 個字比對片語；回傳用到的字的位置，比不上回傳 null。片語中間的 * 可以插 0～5 個字 */
function match(s,T,i,tk){
  var at=[i], k=i, n=tk.length;
  for(var q=1;q<n;q++){
    var gap=0; if(tk[q]==='*'){ gap=5; q++; }
    else if(n===2&&PART.test(tk[1])&&T[k+1]&&PRON.test(T[k+1].w)) gap=1; /* turn it down */
    var ok=-1;
    for(var g=0;g<=gap;g++){
      var j=k+1+g, x=T[j]; if(!x||!gapOnly(s.slice(T[j-1].b,x.a))) break;
      if(x.w===tk[q]||(tk[q]==="one's"&&(OWN[x.w]||/'s$/.test(x.w)))||(tk[q]==='oneself'&&/(self|selves)$/.test(x.w))||(q===n-1&&(x.w===tk[q]+'s'||x.w===tk[q]+'es'||IRR[x.w]===tk[q]))){ ok=j; break; }
    }
    if(ok<0) return null; k=ok; at.push(ok);
  }
  return at;
}
function walkWL(o){
  if(!o||typeof o!=='object') return;
  if(Array.isArray(o)){ if(o[0]==='片語'&&Array.isArray(o[1])) o[1].forEach(function(s){ var a=String(s).split('|'); add(a[0],a[1],'課本片語'); }); else o.forEach(walkWL); return; }
  for(var k in o) walkWL(o[k]);
}
var wlDone=false, phbDone=false;
function build(){
  if(!MAP){
    if(typeof D==='undefined'||!D.ph) return false;
    MAP=new Map(); BY=new Map();
    HAND.split('\n').forEach(function(l){ var no=l[0]==='~', a=(no?l.slice(1):l).split('|'); add(a[0],a[1],'常用片語',no); });
    var idx={}; D.ph.forEach(function(p,i){ idx[norm(p.p)]=i; });
    MAP.forEach(function(e){ var i=idx[e.k]; if(i==null) i=idx[e.k.replace(/^(is|am|are) /,'be ')]; if(i!=null) e.i=i; });
    D.ph.forEach(function(p,i){ add(p.p,p.zh,'考題片語',false,i); });
    try{ ((window.WVD&&WVD.TT)||[]).forEach(function(t){ (t.e||[]).forEach(function(x){ add(x,t.z,'常用片語'); }); }); }catch(e){}
  }
  if(!phbDone&&window.__phb&&__phb.list){ phbDone=true; try{ __phb.list.forEach(function(x){ add(x.p,x.z,'考題片語'); }); }catch(e){} }
  if(!wlDone&&window.WTB){ wlDone=true; try{ walkWL(window.WTB); }catch(e){} }
  return true;
}
/* 一串字裡的片語：回傳 [{a,b,e}]（a、b 是字元位置） */
function scan(text){
  if(!build()) return [];
  var s=String(text).replace(/[‘’]/g,"'"), re=/[A-Za-z]+(?:'[A-Za-z]+)?/g, m, T=[], out=[];
  while((m=re.exec(s))) T.push({w:m[0].toLowerCase(),a:m.index,b:m.index+m[0].length});
  for(var i=0;i<T.length;i++){
    var F=forms(T[i].w);
    for(var f=0;f<F.length;f++){
      var c=BY.get(F[f]); if(!c) continue;
      for(var j=0;j<c.length;j++){
        var at=match(s,T,i,c[j].t); if(!at) continue;
        out.push({a:T[i].a,b:T[at[at.length-1]].b,e:c[j].e,n:at.length,at:at.map(function(k){ return [T[k].a,T[k].b]; })});
      }
    }
  }
  return out;
}
function entry(p){
  if(!build()) return null;
  var k=norm(p); if(MAP.has(k)) return MAP.get(k);
  var best=null; scan(k).forEach(function(h){ if(h.a===0&&h.b===k.length&&(!best||h.n>best.n)) best=h; });
  return best&&best.e;
}
function zh(p){ var e=entry(p); return e?e.zh:''; }

/* ---------- 片語小卡（考題片語有自己的整頁，其他的用這張） ---------- */
function E(x){ return esc(String(x==null?'':x)); }
function examples(e){
  var out=[], first=e.k.split(' ')[0];
  try{ var S=D.sents; for(var i=0;i<S.length&&out.length<3;i++){ var t=String(S[i]).replace(/[⟦⟧]/g,''); if(t.length>260) continue;
    var h=scan(t).filter(function(x){ return x.e===e; })[0]; if(h) out.push(linkText(t.slice(0,h.a))+'<b class="wphhit">'+linkText(t.slice(h.a,h.b))+'</b>'+linkText(t.slice(h.b))); } }catch(x){}
  return out;
}
function close(){ var o=document.getElementById('wphov'); if(o) o.remove(); }
/* 單字頁、片語頁在這些彈出層下面，打開前要先收掉 */
function uncover(){ [].forEach.call(document.querySelectorAll('.wash,.dqov,#wvsheet'),function(o){ o.remove(); }); }
function card(e){
  close();
  var parts=e.p.split(/\s+/).map(function(w){ var l=window.__wlk&&__wlk.lemma(w.replace(/[^A-Za-z'’-]/g,'')); return l?'<button class="wphw" data-w="'+E(l)+'">'+E(w)+'</button>':'<span class="wphw off">'+E(w)+'</span>'; }).join('');
  var ex=examples(e);
  var o=document.createElement('div'); o.id='wphov'; o.className='wphov';
  o.innerHTML='<div class="wphbox" role="dialog"><div class="wphtop"><span>'+E(e.src)+'</span><button class="wphx" aria-label="關閉">✕</button></div>'
    +'<div class="wphp">'+E(e.p)+' <button class="wphsay" aria-label="發音">🔊</button></div><div class="wphz">'+E(e.zh)+'</div>'
    +'<div class="wphl">組成的字（想單看某個字按這裡）</div><div class="wphws">'+parts+'</div>'
    +(ex.length?'<div class="wphl">考題裡這樣用</div>'+ex.map(function(x){ return '<p class="wphex">'+x+'</p>'; }).join(''):'')+'</div>';
  o.addEventListener('click',function(ev){
    ev.stopPropagation();
    if(ev.target===o||ev.target.closest('.wphx')){ close(); return; }
    if(ev.target.closest('.wphsay')){ try{ speak(e.p); }catch(x){} return; }
    var w=ev.target.closest('[data-w]'); if(!w||w.closest('.wphhit,.wphp')) return;
    close(); uncover();
    try{ openWord(w.dataset.w,{noSeen:true}); }catch(x){ console.error('wph',x); }
  });
  document.body.appendChild(o);
}
function open(p){
  var e=typeof p==='string'?entry(p):p; if(!e) return false;
  if(e.i!=null&&D.ph[e.i]&&norm(D.ph[e.i].p)===e.k){ close(); uncover(); openPhrase(e.i); }
  else card(e);
  return true;
}

/* ---------- 點到片語裡的字 → 開整個片語 ---------- */
var SKIP='button,a,input,textarea,select,option,label,summary,[contenteditable="true"],[data-xp],[data-dq],[data-wyo],[data-wq9],.qopt,.hlw,.hlwE,.pgsh,.hlsnack,#nav,.topbar,.wob,.wxbub,.wphov,canvas,svg';
function locked(){ try{ if(typeof curHash==='undefined'||curHash!=='battle') return false; var g=window.__bt&&__bt.state&&__bt.state(); return !!(g&&g.st!=='end'); }catch(e){ return false; } }
function blockOf(el){ while(el&&el!==document.body){ var d=getComputedStyle(el).display; if(d!=='inline'&&d!=='contents') return el; el=el.parentElement; } return el; }
function find(x,y,t){
  if(!t||!t.closest||t.closest(SKIP)) return null;
  var w=t.closest('[data-w]'); if(w&&w.tagName!=='SPAN'&&w.tagName!=='B') return null;
  if(!w&&getComputedStyle(t).cursor==='pointer') return null;
  var h=window.__wlk&&__wlk.at(x,y); if(!h||!h.el||h.el.closest(SKIP)) return null;
  var b=blockOf(h.el); if(!b) return null;
  var r=null, n, o;
  try{ if(document.caretRangeFromPoint){ r=document.caretRangeFromPoint(x,y); n=r.startContainer; o=r.startOffset; } else { var c=document.caretPositionFromPoint(x,y); n=c.offsetNode; o=c.offset; } }catch(e){ return null; }
  if(!n||!b.contains(n)) return null;
  var rr=document.createRange(); rr.setStart(b,0); rr.setEnd(n,o); var at=rr.toString().length;
  var best=null; scan(b.textContent).forEach(function(m){ var on=m.at.some(function(p){ return at>=p[0]&&at<=p[1]; })||(m.b-m.a<=24&&at>=m.a&&at<=m.b); if(on&&(!best||m.n>best.n||(m.n===best.n&&m.b-m.a<best.b-best.a))) best=m; });
  return best&&best.e;
}
window.addEventListener('click',function(e){
  if(e.defaultPrevented||!e.isTrusted&&!e.__wlk||typeof D==='undefined'||!D.byL||locked()) return;
  if(typeof currentProfile==='undefined'||!currentProfile) return;
  try{ if(String(getSelection())) return; }catch(x){}
  var f=find(e.clientX,e.clientY,e.target); if(!f) return;
  e.stopPropagation(); e.preventDefault();
  /* 已經在這個片語的頁面上：吃掉這一下，不要掉進單一單字 */
  try{ var top=SheetStack[SheetStack.length-1]; if(top&&top.p!=null&&top.p===f.i&&e.target.closest('#sheet')) return; }catch(x){}
  /* 作答前查片語也算查過 */
  try{ if(window.__peek&&__peek.mark&&e.target.closest('#main,.waov')) f.p.split(' ').forEach(function(w){ var l=window.__wlk&&__wlk.lemma(w); if(l) __peek.mark(l); }); }catch(x){}
  try{ open(f); }catch(x){ console.error('wph',x); }
},true);

var st=document.createElement('style');
st.textContent='.wphov{position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.4);display:flex;align-items:flex-end;justify-content:center}'
+'.wphbox{background:var(--card);color:var(--ink);width:100%;max-width:560px;max-height:82vh;overflow-y:auto;border-radius:20px 20px 0 0;padding:14px 18px calc(28px + env(safe-area-inset-bottom));box-shadow:0 -6px 30px rgba(0,0,0,.25)}'
+'.wphtop{display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:12px;font-weight:700}'
+'.wphx{border:0;background:var(--sunk);color:var(--ink);border-radius:999px;width:32px;height:32px;font-size:14px;cursor:pointer}'
+'.wphp{font-size:26px;font-weight:800;line-height:1.3;margin-top:4px}.wphsay{border:0;background:none;font-size:18px;cursor:pointer}'
+'.wphz{font-size:18px;font-weight:700;color:var(--pri);margin-top:2px}.wphl{font-size:12px;color:var(--muted);font-weight:700;margin:16px 0 6px}'
+'.wphws{display:flex;flex-wrap:wrap;gap:8px}.wphw{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:8px 14px;font-size:16px;font-weight:700;cursor:pointer}.wphw.off{opacity:.55;cursor:default}'
+'.wphex{font-size:15px;line-height:1.65;margin:0 0 10px}.wphhit{background:var(--pri-soft);border-radius:4px}'
+'.wphbtn{border:0;background:none;padding:0;font:inherit;color:inherit;border-bottom:2px solid var(--pri);cursor:pointer}';
document.head.appendChild(st);
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-wph]'); if(b){ e.stopPropagation(); e.preventDefault(); open(b.dataset.wph); } },true);
window.__wph={zh:zh,entry:entry,scan:scan,open:open,close:close,size:function(){ build(); return MAP?MAP.size:0; }};
window.addEventListener('hashchange',close);
})();
