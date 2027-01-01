/* ===== wfit.js（12-22）：版面不跑掉 =====
   ① 單字卡與整頁固定住，不能左右滑（以前字族表太寬會把整張卡撐開，右邊被切掉、右滑返回也失效）。
   ② 寬表格（字族）放不下時改成會換行的排法。
   ③ 兩欄的字格（選認識的、連連看…）欄寬固定各一半，長單字自動縮小字級。
   ④ 結算畫面的 ✕。
   由 wg.js 動態載入。類名前綴 wfit。 */
(function(){
'use strict';
try{
var st=document.createElement('style'); st.id='wfitst';
st.textContent=[
'html,body{overflow-x:hidden;overflow-x:clip;max-width:100%}',
'#sheetInner{overflow-x:hidden!important;overscroll-behavior-x:none}',
'#main,#main .view,#sheetInner .sbody{min-width:0;max-width:100%}',
'#sheetInner .sbody>*,#sheetInner .wcdg>*{min-width:0;max-width:100%}',
'#sheetInner .sbody{overflow-wrap:break-word}',
/* 兩欄／三欄：欄寬不能被長字撐開 */
'.dqgrid{grid-template-columns:repeat(2,minmax(0,1fr))!important}',
'.dqmt{grid-template-columns:repeat(2,minmax(0,1fr))}.dqmc,.dqmb,.dqgt,.dqo,.dqrz,.dqre,.wxg2>*{min-width:0}',
'.wxg2{grid-template-columns:repeat(2,minmax(0,1fr))!important}',
'.dqgt{position:relative;padding:12px 6px 12px 10px!important}.dqgt>span{flex:1;min-width:0;white-space:nowrap;overflow:hidden}.dqgt .dqgb{position:absolute;top:-7px;right:8px;margin:0;font-size:11px;font-style:normal;line-height:1.4;background:var(--card);border:1px solid currentColor;border-radius:99px;padding:0 6px}',
'@media (max-width:360px){.dqgt .dqsp{width:24px!important;height:24px!important;font-size:11px!important}.wsv .wss button{font-size:12.5px;padding-left:2px;padding-right:2px;gap:2px}}',
/* 一排一排：長單字不能壓到中文上面，放不下時中文換到下一行 */
'.dqrow{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px}.dqrow>.dqre{flex:0 0 auto!important;width:auto!important;max-width:100%}.dqrow>.dqrz{flex:1 1 9em!important;width:auto!important}.dqrow>.dqrm{margin-left:auto}',
'.dqmb:not(.zh){white-space:nowrap;overflow:hidden}',
'.dqo,.dqmb,.dqzq,.dqw,.dqrw small{overflow-wrap:anywhere}','.dqrw>b{flex:0 0 auto;max-width:60%;overflow-wrap:anywhere}',
'.dqrw{min-width:0}.dqrw small{min-width:0}',
/* 字族表放不下：一字一列，中文放不下就換到下一行 */
'table.fam.wfitw,table.fam.wfitw tbody{display:block;width:100%}',
'table.fam.wfitw tr{display:flex;flex-wrap:wrap;align-items:baseline;padding:4px 0}',
'.wfxt:not(.on) table.fam.wfitw tr.wfxh{display:none}',
'table.fam.wfitw td{display:block;width:auto;padding:0;white-space:normal;text-align:left;overflow-wrap:anywhere;min-width:0}',
'table.fam.wfitw td.ar{width:20px;flex:none}table.fam.wfitw td.ar.x{padding-left:0}table.fam.wfitw td.wd{padding-right:8px}',
'table.fam.wfitw td.zh{flex:1 1 9em}',
'@media (max-width:340px){table.wcpt{max-width:100%}table.wcpt td{overflow-wrap:anywhere}}',
/* 結算畫面 ✕ */
'.dqcard.res{position:relative;padding-top:52px!important}',
'.dqrx{position:absolute;right:10px;top:10px;width:36px;height:36px;border:1px solid var(--line);background:var(--card);border-radius:12px;font-size:16px;color:var(--muted)}',
/* 學習紀錄明細 */
'.waev.tap{cursor:pointer}.waev>div{min-width:0}.wachev{flex:none;width:7px;height:7px;margin-left:8px;border-right:2px solid var(--faint);border-bottom:2px solid var(--faint);transform:rotate(45deg);align-self:center}.waev.open .wachev{transform:rotate(-135deg)}',
'.wadet{margin-top:8px;cursor:auto;text-align:left}.wadsum{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px}.wadsum span{font-size:12.5px;font-weight:700;background:var(--sunk);border-radius:99px;padding:2px 10px}',
'.wadnote{font-size:12px;color:var(--faint)}',
'.wadr{display:flex;gap:8px;padding:7px 0;border-top:1px solid var(--line);min-width:0}.wadr>em{flex:none;width:24px;text-align:center;font-style:normal;font-weight:800}.wadr>div{flex:1;min-width:0;overflow-wrap:anywhere}',
'.wadr .y,.wadsum .y{color:#0a7a45}.wadr .n,.wadsum .n{color:var(--no)}.wadr .m,.wadsum .m{color:#b86a00}.wadr .s,.wadsum .s{color:var(--muted)}',
'.wadr button[data-wa="word"],.wadr button[data-wa="sheet"]:not(.walk){display:flex;flex-wrap:wrap;gap:4px 8px;align-items:baseline;border:0;background:none;padding:0;font:inherit;color:var(--ink);text-align:left}',
'.wadr b{font-family:var(--f-en);font-size:16px}.wadr small{font-size:13px;color:var(--muted)}.wadr p{margin:2px 0;font-family:var(--f-en);font-size:14.5px;line-height:1.55}.wadmy{display:block;font-style:normal;font-size:12.5px;color:var(--muted)}'
].join('');
document.head.appendChild(st);

/* 長單字：縮字級直到放得下（最小 11px） */
function fitText(el){
  if(!el.clientWidth) return;
  if(el.style.fontSize) el.style.fontSize='';
  var fs=parseFloat(getComputedStyle(el).fontSize)||16;
  while(el.scrollWidth>el.clientWidth+1&&fs>11){ fs-=1; el.style.fontSize=fs+'px'; }
  if(el.scrollWidth>el.clientWidth+1){ el.style.whiteSpace='normal'; el.style.overflowWrap='anywhere'; }
}
function fitTable(t){
  var box=t.parentElement; if(!box||!box.clientWidth) return;
  var cs=getComputedStyle(box), room=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  if(!t.classList.contains('wfitw')&&t.offsetWidth>room+1) t.classList.add('wfitw');
}
function run(){
  [].forEach.call(document.querySelectorAll('#main .dqgt>span,#main .dqmb:not(.zh),#main .dqre'),fitText);
  [].forEach.call(document.querySelectorAll('#main table.fam,#sheetInner table.fam'),fitTable);
  /* 複習做完：左上角是 ✕（按了才關；右滑只會縮小） */
  try{ var ss=window.__rvState&&__rvState().sess; if(ss&&ss.items&&ss.i>=ss.items.length){ var q=document.querySelector('#main [data-rv="quit"]'); if(q&&q.textContent!=='✕'){ q.textContent='✕'; q.setAttribute('aria-label','關閉'); } } }catch(e){}
  /* 保險：卡片絕不停在左右偏移的位置 */
  var si=document.getElementById('sheetInner'); if(si&&si.scrollLeft) si.scrollLeft=0;
}
var tm=0;
function sched(){ if(tm) return; tm=requestAnimationFrame(function(){ tm=0; try{ run(); }catch(e){ console.error('wfit',e); } }); }
var mo=new MutationObserver(sched);
['main','sheet'].forEach(function(id){ var n=document.getElementById(id); if(n) mo.observe(n,{childList:true,subtree:true}); });
window.addEventListener('resize',sched);
document.addEventListener('toggle',sched,true);
sched();
window.__wfit={run:run};
}catch(e){ console.error('wfit',e); }
})();
