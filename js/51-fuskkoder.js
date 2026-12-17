"use strict";
/* ───────── fuskkoder ───────── */
/* A hidden cheat sheet for fun, apart from the F1 debug menu (a testing tool). It opens from the
   start menu: type BODIL on a keyboard, or tap the VEBERÖD KART title five times fast on a phone.
   The toggles live in SAVE.fusk, so they stay on between visits; a FUSK badge shows in the race while
   any is on. Cheats that change the racing (not the look-only ones) keep time-trial ghosts and
   best times from being saved, see fuskRecords(). */
const FUSKEN=[
  {id:'jatte',name:'JÄTTEKÄRRA',txt:'Din kärra blir dubbelt så stor.',look:true},
  {id:'myra',name:'MYRKÄRROR',txt:'Alla andra krymper till leksaker.',look:true},
  {id:'pannkaka',name:'PANNKAKOR',txt:'Alla kärror plattas till som en pannkaka.',look:true},
  {id:'mane',name:'MÅNGRAVITATION',txt:'Hoppen tar nästan aldrig slut.'},
  {id:'soppa',name:'EVIG SOPPA',txt:'Tanken blir aldrig tom.'},
  {id:'raket',name:'RAKETKÄRRA',txt:'Din toppfart upp en tredjedel.'},
  {id:'sladd',name:'SUPERSLADD',txt:'Sladden laddar fyra gånger så fort.'},
  {id:'snigel',name:'SNIGELBOTAR',txt:'Datorförarna kör i söndagsfart.'},
  {id:'sig',name:'BARA SIGNATUR',txt:'Lådorna ger bara signaturföremål.'},
  {id:'disko',name:'DISKOHIMMEL',txt:'Himlen och dimman byter färg hela tiden.',look:true},
  {id:'potatis',name:'POTATISLÄGE',txt:'Ännu färre pixlar. Mycket färre.',look:true}];
const FUSK_CODE='BODIL',FUSK_TAPS=5;
/** the multipliers the physics reads; 1 when the cheat is off */
const fuskOn=id=>!!(SAVE.fusk&&SAVE.fusk[id]);
const fuskGrav=()=>fuskOn('mane')?0.3:1;
const fuskTop=k=>k===player?(fuskOn('raket')?1.33:1):(k.ai&&fuskOn('snigel')?0.6:1);
const fuskCharge=k=>k===player&&fuskOn('sladd')?4:1;
/** false while a cheat that changes the racing is on: no records or ghosts then */
const fuskRecords=()=>!FUSKEN.some(f=>!f.look&&fuskOn(f.id));
const fuskEl=document.getElementById('fusk'),fuskBadge=document.getElementById('fuskBadge');
let fuskBuf='',fuskTapN=0,fuskTapT=0,fuskDiskoT=0;
function renderFusk(){
  const n=FUSKEN.filter(f=>fuskOn(f.id)).length;
  document.getElementById('fuskSub').textContent=n?n+' FUSK PÅ':'INGET FUSK PÅ';
  document.getElementById('fuskList').innerHTML=FUSKEN.map(f=>'<button class="fcard'+(fuskOn(f.id)?' on':'')+
    '" data-f="'+f.id+'"><b>'+f.name+'</b><span>'+f.txt+'</span><i>'+(fuskOn(f.id)?'PÅ':'AV')+'</i></button>').join('');
  fuskBadge.hidden=!n;
}
function openFusk(){
  if(!SAVE.fusk)SAVE.fusk={};
  bootAudio();ping(300,1200,.2);renderFusk();openMenuSheet('fusk');
}
function fuskToggle(id){
  SAVE.fusk[id]=!SAVE.fusk[id];writeSave();
  ping(SAVE.fusk[id]?600:400,SAVE.fusk[id]?1000:300,.06);
  if(id==='potatis')resize();
  if(id==='disko'&&!SAVE.fusk.disko)fuskSkyBack();
  renderFusk();
}
/** everything the game locks: cups and their champions, mirrored tracks, paints and parts */
function fuskUnlockAll(){
  for(const C of CUPS)if(C.champ){SAVE.unlock['cup_'+C.id]=true;if(C.id!=='final')SAVE.unlock['win_'+C.id]=true;}
  SAVE.unlock.cup=true;SAVE.unlock.gold=true;
  for(const S of STAGES)SAVE.unlock['mirror_'+S.id]=true;
  for(const P of [...PAINTS,...PARTS])if(P.unlock)SAVE.unlock[P.unlock]=true;
  writeSave();refreshMenu();ping(400,1600,.35);toast('ALLT UPPLÅST!');
}
function fuskSkyBack(){
  if(DBG.sky>0)return dbgSky(DBG.sky);
  skyMat.uniforms.uLow.value.setHex(stage.sky[0]);skyMat.uniforms.uHigh.value.setHex(stage.sky[1]);
  U.fogColor.value.setHex(stage.fog[0]);
}
fuskEl.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  b.blur();
  if(b.dataset.f)fuskToggle(b.dataset.f);
  else if(b.id==='btnFuskAll')fuskUnlockAll();
  else if(b.id==='btnFuskOff'){SAVE.fusk={};writeSave();resize();fuskSkyBack();renderFusk();ping(500,200,.1);}
  else if(b.id==='btnFuskBack')showMenu();
});
/* the way in: the secret word on a keyboard, or five quick taps on the title */
const fuskMenuUp=()=>state==='menu'&&!sheetStart.classList.contains('hide');
addEventListener('keydown',e=>{
  if(!fuskMenuUp()||e.repeat||e.key.length!==1||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  fuskBuf=(fuskBuf+e.key.toUpperCase()).slice(-FUSK_CODE.length);
  if(fuskBuf===FUSK_CODE){fuskBuf='';openFusk();}
});
document.querySelector('#start h1').addEventListener('click',()=>{
  const t=performance.now();
  fuskTapN=t-fuskTapT<600?fuskTapN+1:1;fuskTapT=t;
  if(fuskTapN>=FUSK_TAPS){fuskTapN=0;openFusk();}
});
/** per frame, after the karts are drawn: the look cheats and the petrol */
function fuskFrame(dt){
  if(!SAVE.fusk)return;
  const big=fuskOn('jatte'),tiny=fuskOn('myra'),flat=fuskOn('pannkaka');
  if(big||tiny||flat||fuskFrame.scaled){
    for(const k of karts){const s=k===player?(big?1.9:1):(tiny?0.45:1);k.v.root.scale.set(s,flat?s*0.3:s,s);}
    fuskFrame.scaled=big||tiny||flat;
  }
  if(fuskOn('soppa')&&(state==='race'||state==='grid'))player.fuel=TANK;
  if(fuskOn('disko')){
    fuskDiskoT+=dt;const h=fuskDiskoT*0.35%1;
    skyMat.uniforms.uLow.value.setHSL(h,1,.6);skyMat.uniforms.uHigh.value.setHSL((h+.33)%1,1,.45);
    U.fogColor.value.setHSL((h+.15)%1,.9,.55);
  }
}
fuskBadge.hidden=!FUSKEN.some(f=>fuskOn(f.id));
