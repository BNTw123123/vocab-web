/* wt.js (12-18f): 考題原句上方的黑色詞性/意思標籤 + 片語對應 */
(function(){
  'use strict';
  try{
    if(typeof D==='undefined' || typeof ctxHTML!=='function') return;
    var TAGPOS={n:'n.',N:'n.',v:'v.',j:'adj.',r:'adv.',p:'prep.',c:'conj.',i:'int.'};
    var KEYOF={'n':'n','na':'n','v':'v','vt':'v','vi':'v','aux':'v','modal':'v','verb':'v','adj':'adj','a':'adj','adv':'adv','prep':'prep','conj':'conj','pron':'pron','art':'art','num':'num','int':'int','interjection':'int','abbr':'abbr'};
    var NAME={n:'n.',v:'v.',adj:'adj.',adv:'adv.',prep:'prep.',conj:'conj.',pron:'pron.',art:'art.',num:'num.',int:'int.',abbr:'abbr.'};
    function keysOf(p){ var out=[]; String(p||'').toLowerCase().split(/[^a-z]+/).forEach(function(t){ if(KEYOF[t] && out.indexOf(KEYOF[t])<0) out.push(KEYOF[t]); }); return out; }
    var strip=function(s){ return String(s||'').replace(/[⟦⟧]/g,''); };
    var widx=null, phBySent=null;
    function build(){
      if(widx) return;
      widx=new Map(); D.words.forEach(function(w,i){ widx.set(w,i); });
      phBySent=new Map();
      (D.ph||[]).forEach(function(p){ (p.cx||[]).forEach(function(c){ var a=phBySent.get(c[0]); if(!a){ a=[]; phBySent.set(c[0],a); } a.push([p,c]); }); });
    }
    function meaningOf(w,key,all){
      var items=[];
      (w.zh||[]).forEach(function(z){ if(keysOf(z[0]).indexOf(key)>=0) (z[1]||[]).forEach(function(m){ String(m).split(/[，,；;]/).forEach(function(x){ x=x.trim(); if(x && items.indexOf(x)<0) items.push(x); }); }); });
      if(!items.length) return '';
      if(all) return items.join('、');
      var out=[], len=0, cut=false;
      for(var i=0;i<items.length;i++){
        if(out.length>=3 || (out.length && len+items[i].length>16)){ cut=true; break; }
        out.push(items[i]); len+=items[i].length;
      }
      return out.join('、')+(cut?'…':'');
    }
    function posList(w){ var l=[]; (w.zh||[]).forEach(function(z){ keysOf(z[0]).forEach(function(k){ if(l.indexOf(k)<0) l.push(k); }); }); return l; }
    function surfaceOf(cx){ return strip((D.sents[cx[0]]||'').slice(cx[1],cx[2])).toLowerCase(); }
    function senseOf(w,cx){
      var list=posList(w); if(!list.length) return null;
      var tag=TAGPOS[cx[7]]; var key=tag?KEYOF[tag.replace('.','')]||null:null;
      if(tag==='adj.') key='adj';
      var sf=surfaceOf(cx), note='';
      var partic=/(ing|ed)$/.test(sf) && sf!==w.l;
      if(list.length===1){
        if(key==='adj' && partic && list[0]==='v'){ note='（分詞當形容詞）'; key='v'; var label0='adj.'; return {pos:label0, m:meaningOf(w,'v'), note:note}; }
        key=list[0];
      } else if(!key || list.indexOf(key)<0){
        if(key==='adj' && partic && list.indexOf('v')>=0){ return {pos:'adj.', m:meaningOf(w,'v'), note:'（分詞當形容詞）'}; }
        if(key==='n' && /ing$/.test(sf) && list.indexOf('v')>=0){ return {pos:'v-ing', m:meaningOf(w,'v'), note:'（動名詞）'}; }
        var f=list[0]; note=key?'（此句當'+NAME[key].replace('.','')+'用）':''; key=f;
      }
      var m=meaningOf(w,key); if(!m) return null;
      return {pos:NAME[key], m:m, mf:meaningOf(w,key,true), note:note};
    }
    function nextPrep(cx){
      if(cx[9]){ for(var i=0;i<cx[9].length;i++){ var s=cx[9][i]; if(s[0]>=cx[2]-1 && s[0]-cx[2]<=3){ var t=strip((D.sents[cx[0]]||'').slice(s[0],s[1])).toLowerCase(); if(typeof PREPS!=='undefined' && PREPS.has(t)) return t; } } }
      var rest=strip((D.sents[cx[0]]||'').slice(cx[2])).toLowerCase().match(/^[\s,]*([a-z]+)/);
      if(rest && typeof PREPS!=='undefined' && PREPS.has(rest[1])) return rest[1];
      return '';
    }
    function phraseOf(w,cx){
      build();
      var out=[], arr=phBySent.get(cx[0])||[], wi=widx.get(w);
      arr.forEach(function(x){ var p=x[0], c=x[1]; if(c[1]<=cx[1] && cx[1]<c[2] && (p.w||[]).indexOf(wi)>=0 && out.every(function(o){ return o.p!==p.p; })) out.push(p); });
      if(out.length) return out.slice(0,2).map(function(p){ return {p:p.p, zh:p.zh||''}; });
      var pr=nextPrep(cx); if(!pr) return [];
      var sf=surfaceOf(cx), forms=[sf,w.l]; if(sf.slice(-1)==='s') forms.push(sf.slice(0,-1));
      var re=new RegExp('\\b('+forms.map(function(x){ return x.replace(/[^a-z]/g,''); }).filter(Boolean).join('|')+')\\s+'+pr+'\\b','i');
      var hit=null; (w.us||[]).forEach(function(u){ if(!hit && re.test(u[0])) hit=u[0]; });
      return hit?[{p:hit,zh:''}]:[];
    }
    function rowHTML(w,cx,hasPT){
      var h='', s=null;
      try{ s=hasPT?null:senseOf(w,cx); }catch(e){ s=null; }
      if(s) h+='<span class="ptag sn"'+((s.mf&&s.mf!==s.m)?' data-full="'+esc(s.pos+' '+s.mf)+'"':'')+'>'+esc(s.pos+' '+s.m)+'</span>'+(s.note?'<span class="snote">'+esc(s.note)+'</span>':'');
      var ph=[]; try{ ph=phraseOf(w,cx); }catch(e){ ph=[]; }
      ph.forEach(function(p){ h+='<span class="ptag sph"'+(p.zh.length>16?' data-full="'+esc('片語 '+p.p+' '+p.zh)+'"':'')+'>片語 '+esc(p.p)+(p.zh?' '+esc(p.zh.length>16?p.zh.slice(0,16)+'…':p.zh):'')+'</span>'; });
      return h?'<div class="snrow">'+h+'</div>':'';
    }
    var orig=ctxHTML;
    ctxHTML=function(w,cx,k){
      var html=orig(w,cx,k);
      try{
        if(w && w.pt && w.pt[k] && w.ps){ var fl=w.pt[k]+'. '+w.ps[w.pt[k]-1]; html=html.replace('<span class="ptag">','<span class="ptag" data-full="'+esc(fl)+'">'); }
        if(!w || !w.zh) return html;
        var row=rowHTML(w,cx,!!(w.pt && w.pt[k]));
        if(!row) return html;
        var i=html.indexOf('</div><div class="txt">');
        if(i<0) return html;
        return html.slice(0,i+6)+row+html.slice(i+6);
      }catch(e){ console.error(e); return html; }
    };
    window.__sense={senseOf:senseOf,phraseOf:phraseOf,rowHTML:rowHTML};
    var st=document.createElement('style');
    st.textContent='.snrow{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:5px 0 3px}.ptag.sn{font-size:13px;padding:2px 9px;border-radius:8px;font-weight:600}.snote{font-size:11px;color:var(--mute,#888)}.ptag.sph{font-size:12px;padding:2px 8px;border-radius:8px;background:#fde9c8;color:#8a3b00;border:1px solid #f1c27d}';
    document.head.appendChild(st);
    st.textContent+='.ptag[data-full]{cursor:pointer}.ptag[data-full]:not(.open)::after{content:" ▾";font-size:10px;opacity:.7}.ptag.open{white-space:normal;line-height:1.5}.ctx .src{flex-wrap:wrap}';
    document.addEventListener('click',function(e){
      var t=e.target.closest&&e.target.closest('.ptag[data-full]'); if(!t) return;
      if(t.classList.contains('open')){ t.textContent=t.dataset.short; t.classList.remove('open'); }
      else{ t.dataset.short=t.textContent; t.textContent=t.dataset.full; t.classList.add('open'); }
      e.stopPropagation();
    });
  }catch(e){ console.error('wt.js',e); }
})();

/* ===== 12-18g：注音輸入不亂跳、返回更順 ===== */
(function(){
  'use strict';
  try{
    var comp=false;
    var isTxt=function(t){ return t && t.tagName==='INPUT' && /^(text|search|)$/i.test(t.type||''); };
    document.addEventListener('compositionstart',function(e){ if(isTxt(e.target)) comp=true; },true);
    document.addEventListener('compositionend',function(e){
      if(!comp) return; comp=false; var t=e.target;
      setTimeout(function(){ try{ t.dispatchEvent(new Event('input',{bubbles:true})); }catch(x){} },0);
    },true);
    document.addEventListener('input',function(e){
      if(!isTxt(e.target)) return;
      if(comp || e.isComposing || e.inputType==='insertCompositionText'){ e.stopImmediatePropagation(); e.stopPropagation(); return; }
      var m=document.getElementById('main'); if(m && !m.style.minHeight) m.style.minHeight=m.offsetHeight+'px';
    },true);
    document.addEventListener('focusout',function(e){ if(isTxt(e.target)){ comp=false; var m=document.getElementById('main'); if(m) m.style.minHeight=''; } },true);
    var st=document.createElement('style');
    st.textContent='input.inp,.search input{font-size:16px}#sheet:not(.hidden) #sheetInner{animation:wtin .22s cubic-bezier(.2,.8,.2,1)}@keyframes wtin{from{transform:translateX(28px);opacity:.4}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){#sheet:not(.hidden) #sheetInner{animation:none}}#sheetInner{will-change:transform}';
    document.head.appendChild(st);
    /* 保留上一個單字的捲動位置 */
    if(typeof openWord==='function'){
      var ow=openWord;
      openWord=function(l,o){
        try{ var sh=document.getElementById('sheet'), si=document.getElementById('sheetInner'); var top=SheetStack[SheetStack.length-1]; if(top && sh && !sh.classList.contains('hidden')) top.st=si.scrollTop; }catch(e){}
        return ow.apply(this,arguments);
      };
    }
    if(typeof sheetBack==='function'){
      var sb=sheetBack;
      sheetBack=function(){
        var r=sb.apply(this,arguments);
        try{ var top=SheetStack[SheetStack.length-1]; if(top && top.st!=null){ var y=top.st, si=document.getElementById('sheetInner'); var ap=function(){ si.scrollTop=y; }; ap(); requestAnimationFrame(ap); setTimeout(ap,120); setTimeout(ap,350); } }catch(e){}
        return r;
      };
    }
    /* 關閉面板後才更新背後頁面，避免卡頓 */
    if(typeof refreshBehind==='function'){
      var rb=refreshBehind;
      refreshBehind=function(){
        var y=window.scrollY, a=arguments, self=this;
        requestAnimationFrame(function(){ try{ rb.apply(self,a); window.scrollTo(0,y); }catch(e){ console.error(e); } });
      };
    }
    /* 滑動返回：背景跟著手指變淡，放開後順順滑出 */
    var sh0=function(){ return document.getElementById('sheet'); };
    document.addEventListener('touchmove',function(){
      var sh=sh0(), si=document.getElementById('sheetInner'); if(!sh||sh.classList.contains('hidden')||!si) return;
      var m=/translateX\(([-\d.]+)px\)/.exec(si.style.transform||''); if(!m) return;
      var p=Math.min(1,Math.max(0,parseFloat(m[1])/(window.innerWidth*0.9)));
      sh.style.background='rgba(8,20,18,'+(0.35*(1-p)).toFixed(3)+')'; si.style.animation='none';
    },{passive:true});
    var rst=function(){ var sh=sh0(); if(sh) setTimeout(function(){ sh.style.background=''; var si=document.getElementById('sheetInner'); if(si) si.style.animation=''; },260); };
    document.addEventListener('touchend',rst,{passive:true}); document.addEventListener('touchcancel',rst,{passive:true});
  }catch(e){ console.error('wt.js 12-18g',e); }
})();
