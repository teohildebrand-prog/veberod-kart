"use strict";
/* ───────── Christmas look ───────── */
/* From 1 December to Knut (13 January) the menus dress for Christmas: snow falls instead of the
   bokeh, a string of lights runs along the top of every glass sheet, the logo wears a tomte cap,
   the glass turns red and green and the menu theme gets sleigh bells (js/42-music.js).
   SAVE.jul 'on' / 'off' forces it from the settings; missing means by date.
   ?jul=1 or ?jul=0 in the address wins for that visit (tests, screenshots). */
function julSeason(d){const m=d.getMonth(),day=d.getDate();return m===11||(m===0&&day<=13);}
const JUL_URL=(()=>{try{const v=new URLSearchParams(location.search).get('jul');return v===null?null:v!=='0';}catch(_){return null;}})();
function julOn(){
  if(JUL_URL!==null)return JUL_URL;
  const s=SAVE.jul;return s==='on'?true:s==='off'?false:julSeason(new Date());
}
/** the greeting under the logo follows the Swedish calendar: advent, Christmas, New Year, then "god fortsättning" until Knut */
function julGreeting(d){
  const m=d.getMonth(),day=d.getDate();
  if(m===11&&day<24)return 'GLAD ADVENT!';
  if(m===11&&day<=26)return 'GOD JUL!';
  if(m===11)return 'GOTT NYTT ÅR!';
  if(m===0&&day<=13)return 'GOD FORTSÄTTNING!';
  return 'GOD JUL!';
}
const JUL_CAP='<svg viewBox="0 0 64 56" aria-hidden="true">'+
  '<path d="M8 44 C14 22 30 6 50 8 C58 9 60 18 56 24 C50 18 40 20 34 30 L30 44 Z" fill="#d3202f"/>'+
  '<path d="M20 30 C28 16 40 10 50 11" stroke="#ff6a6a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>'+
  '<rect x="2" y="40" width="40" height="11" rx="5.5" fill="#fbfbff"/>'+
  '<circle cx="57" cy="27" r="6.5" fill="#fbfbff"/></svg>';

(function julDress(){
  const on=julOn();
  document.body.classList.toggle('jul',on);
  if(!on)return;
  const snow=document.createElement('div');snow.id='snow';snow.setAttribute('aria-hidden','true');
  let html='';
  for(let i=0;i<44;i++){
    const d=rand(3,9).toFixed(1), x=rand(-2,100)|0;
    const dur=rand(9,19).toFixed(1), delay=(-rand(0,19)).toFixed(1), sway=(rand(-40,40)|0);
    html+='<i style="width:'+d+'px;height:'+d+'px;left:'+x+'%;--sway:'+sway+'px;'+
          'animation-duration:'+dur+'s;animation-delay:'+delay+'s"></i>';
  }
  snow.innerHTML=html;
  const bub=document.getElementById('bub');(bub?bub.parentNode:document.body).insertBefore(snow,bub?bub.nextSibling:null);
  for(const s of document.querySelectorAll('.sheet-in')){
    const l=document.createElement('i');l.className='jlights';l.setAttribute('aria-hidden','true');s.prepend(l);
  }
  const h1=document.querySelector('#start h1');
  if(h1){
    const cap=document.createElement('span');cap.className='julcap';cap.innerHTML=JUL_CAP;h1.prepend(cap);
    const g=document.createElement('div');g.className='julband';g.textContent=julGreeting(new Date());h1.after(g);
  }
})();

/** settings: JULTEMA cycles AUTO, PÅ, AV (takes effect at once by reloading the menus) */
function julLabel(){const s=SAVE.jul;return 'JULTEMA · '+(s==='on'?'PÅ':s==='off'?'AV':'AUTO');}
(function julSetting(){
  const b=document.getElementById('btnJul');if(!b)return;
  b.textContent=julLabel();
  b.addEventListener('click',()=>{
    SAVE.jul=SAVE.jul==='on'?'off':SAVE.jul==='off'?undefined:'on';
    if(SAVE.jul===undefined)delete SAVE.jul;
    writeSave();b.textContent=julLabel();
    if(JUL_URL===null&&julOn()!==document.body.classList.contains('jul'))location.reload();
  });
})();
