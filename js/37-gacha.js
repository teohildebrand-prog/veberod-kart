"use strict";
/* ───────── Gachalådan ───────── */
/* The Skåne 99999!! Winner Cup's own items (the four tracks with event:'gacha', js/29-winner-*.js).
   Teo (2026-12-17): a gacha/pachinko cup with a crazy item set of its own. Every box there is a
   loot box: it rolls a rarity tier, and the slot announces the tier with stars when it stops.
     ⭐ VANLIG        GRATIS-SNURR             a tiny boost, with an enormous fanfare
     ⭐⭐ OVANLIG      MYNTREGN                 gold coins pour down in front of the kart ahead; slow
     ⭐⭐⭐ SÄLLSYNT    DAGLIG INLOGGNING        a shield, and the login calendar counts the day
     ⭐⭐⭐ SÄLLSYNT    FEM-STJÄRNIG RECENSION   five gold stars home in on the karts ahead
     ⭐⭐⭐⭐ EPISK      PITY-TIMER               the next box is guaranteed Legendary
     ⭐⭐⭐⭐⭐ LEGENDARISK MIKROTRANSAKTION     steals the leader's item; they hit a paywall
     ⭐⭐⭐⭐⭐ LEGENDARISK TIDSLÅSET            Sälla-San's own: everyone else is stuck on a
                                              loading screen while she drives on
   TIDSLÅSET is Sälla-San's signature item (js/30-salla.js), so like every driver's item it also
   comes out of ordinary boxes elsewhere; in the Winner Cup it sits in the Legendary tier.
   Her quirk, INLOGGNINGSBONUS (k.login), lives here too. Tune it all here. */
const GACHA_TIERS=[null,
  {name:'VANLIG',col:'#c8d0dc'},{name:'OVANLIG',col:'#5ad86a'},{name:'SÄLLSYNT',col:'#4aa8ff'},
  {name:'EPISK',col:'#c070ff'},{name:'LEGENDARISK',col:'#f2c430'}];
/* tier and box weight of each item on a gacha track; the driver's own item still counts SIG_OWN times */
const GACHA_ODDS={gratis:[1,34],myntregn:[2,26],inlogg:[3,15],recension:[3,12],pity:[4,8],mikro:[5,3],salla:[5,2]};
const GRATIS={boost:0.55,confetti:40};
const COINS={ahead:6,r:9,time:3.6,top:0.62,n:36,behind:14};
const LOGIN={shield:6,week:7,bonus:1.8,plate:2.4};
const PITY={boost:0.6};
const MIKRO={pay:1.7,top:0.3};
const STARS={n:5,speed:40,min:56,life:2.8,gap:0.12,r:2.6,turn:9,shove:8,hop:3.6,keep:0.6,slow:0.45};
const TLOCK={time:1.7,boost:2.4,halo:2.6};
const LOGINBONUS={boost:0.9};                /* Sälla-San's quirk: a free boost at the start of every lap */

/* rolled on a gacha track's boxes (EVENT_PICK in js/37-sibylla-meny.js): a tier by weight, or
   straight to Legendary when the Pity-timer said so */
EVENT_PICK.gacha=(k,ids)=>{
  const pool=ids.concat(SIGS.salla?['salla']:[]);
  if(k&&k.pityNext){k.pityNext=false;const L=pool.filter(id=>gachaTier(id)===5);return L[(Math.random()*L.length)|0];}
  const w={};for(const id of pool)w[id]=(GACHA_ODDS[id]?GACHA_ODDS[id][1]:1)*(k&&id===k.sig?SIG_OWN:1);
  return pickWeighted(pool,w);
};
const gachaTier=id=>GACHA_ODDS[id]?GACHA_ODDS[id][0]:0;
const onGacha=()=>!!stage&&stage.event==='gacha';

SIGS.gratis={event:'gacha',name:'GRATIS-SNURR',
  text:'Bara i Winner Cup, vanlig: ett gratis snurr! Fyrverkerier, fanfar, konfetti och en alldeles pytteliten fartknuff.',
  use:freeSpin,ai:s=>s.close||s.behind||Math.random()<0.01,
  icon:`<svg viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="17" fill="#ff4ad8" stroke="#f2c430" stroke-width="3"/>
    <path d="M24 7v34M7 24h34M12 12l24 24M36 12 12 36" stroke="#fff6e0" stroke-width="2"/>
    <circle cx="24" cy="24" r="6" fill="#f2c430" stroke="#b8861a" stroke-width="2"/>
    <path d="M24 2l3 6h-6Z" fill="#d8202a"/>
    <text x="24" y="47" font-family="sans-serif" font-weight="900" font-size="8" text-anchor="middle" fill="#fff6c0">GRATIS</text></svg>`};
SIGS.myntregn={event:'gacha',name:'MYNTREGN',lane:false,
  text:'Bara i Winner Cup, ovanlig: guldmynt regnar ner framför bilen före dig. Den som kör in i regnet saktar in medan mynten smattrar.',
  use:coinRain,ai:s=>s.ahead||s.behind,
  icon:`<svg viewBox="0 0 48 48">
    <path d="M10 16q0-10 14-10t14 10q6 0 6 6t-8 6H12q-8 0-8-6t6-6Z" fill="#7a2ad8" stroke="#3a0a6a" stroke-width="2"/>
    <circle cx="14" cy="34" r="4" fill="#f2c430" stroke="#b8861a" stroke-width="1.6"/>
    <circle cx="26" cy="40" r="4" fill="#f2c430" stroke="#b8861a" stroke-width="1.6"/>
    <circle cx="36" cy="33" r="4" fill="#f2c430" stroke="#b8861a" stroke-width="1.6"/>
    <circle cx="21" cy="30" r="2.6" fill="#ffe08a"/></svg>`};
SIGS.inlogg={event:'gacha',name:'DAGLIG INLOGGNING',
  text:'Bara i Winner Cup, sällsynt: logga in för dagens belöning, en sköld i sex sekunder. Kalendern räknar dagarna, och dag sju ger veckobonus.',
  use:dailyLogin,ai:s=>s.behind||s.close||Math.random()<0.006,
  icon:`<svg viewBox="0 0 48 48">
    <rect x="6" y="9" width="36" height="33" rx="3" fill="#fff6e0" stroke="#7a2ad8" stroke-width="3"/>
    <rect x="6" y="9" width="36" height="9" fill="#7a2ad8"/>
    <path d="M14 5v8M34 5v8" stroke="#3a0a6a" stroke-width="3" stroke-linecap="round"/>
    <path d="M14 30l6 6 13-13" fill="none" stroke="#2ab84a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
SIGS.recension={event:'gacha',name:'FEM-STJÄRNIG RECENSION',lane:false,
  text:'Bara i Winner Cup, sällsynt: fem guldstjärnor far iväg och söker upp bilarna framför, en var. Den som träffas knuffas åt sidan.',
  use:fireStars,ai:s=>s.ahead,
  icon:`<svg viewBox="0 0 48 48">
    ${[0,1,2,3,4].map(n=>`<path transform="translate(${6+n*9} ${n%2?30:18}) scale(.38)" d="M12 0l3.5 8 8.5 1-6.5 5.8 2 8.6L12 19l-7.5 4.4 2-8.6L0 9l8.5-1Z" fill="#f2c430" stroke="#b8861a" stroke-width="2"/>`).join('')}
    <path d="M4 44h40" stroke="#fff6c0" stroke-width="2" stroke-dasharray="3 3"/></svg>`};
SIGS.pity={event:'gacha',name:'PITY-TIMER',
  text:'Bara i Winner Cup, episk: pity-räknaren slår i taket. Nästa låda du kör igenom är garanterat legendarisk.',
  use:pityTimer,ai:()=>true,
  icon:`<svg viewBox="0 0 48 48">
    <circle cx="24" cy="26" r="17" fill="#2a0a4a" stroke="#c070ff" stroke-width="3"/>
    <path d="M24 26V14M24 26l8 5" stroke="#fff6e0" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 4h12" stroke="#c070ff" stroke-width="4" stroke-linecap="round"/>
    <text x="24" y="44" font-family="monospace" font-weight="900" font-size="8" text-anchor="middle" fill="#f2c430">90/90</text></svg>`};
SIGS.mikro={event:'gacha',name:'MIKROTRANSAKTION',
  text:'Bara i Winner Cup, legendarisk: köp ledarens sak! Du tar det ledaren har i luckan, och ledaren kör in i en betalvägg: OTILLRÄCKLIGT MED ÄDELSTENAR.',
  use:microTx,ai:(s,k)=>k.place>1&&!!mikroTarget(k),
  icon:`<svg viewBox="0 0 48 48">
    <path d="M24 4 40 16 24 44 8 16Z" fill="#5ad8ff" stroke="#1a6aa8" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M8 16h32M24 4l-6 12 6 28 6-28Z" fill="none" stroke="#1a6aa8" stroke-width="1.6"/>
    <rect x="26" y="26" width="20" height="13" rx="3" fill="#d8202a" stroke="#7a1018" stroke-width="2"/>
    <text x="36" y="36" font-family="sans-serif" font-weight="900" font-size="9" text-anchor="middle" fill="#fff">KÖP</text></svg>`};
/* Sälla-San's own (js/30-salla.js); not an event item, so it comes out of ordinary boxes too */
SIGS.salla={name:'TIDSLÅSET',
  text:'Sälla-Sans eget: urtavlan tänds bakom hennes huvud och alla andra fastnar på en laddningsskärm en stund, medan hon själv kör vidare med fart.',
  use:timeLock,ai:(s,k)=>k.place>1||s.close||s.behind,
  icon:`<svg viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="19" fill="none" stroke="#f2c430" stroke-width="3"/>
    <circle cx="24" cy="24" r="13" fill="#3ac89a" stroke="#b8861a" stroke-width="2"/>
    ${[0,1,2,3,4,5,6,7,8,9,10,11].map(n=>{const a=n/12*6.283;return `<rect x="${(24+Math.sin(a)*16-1).toFixed(1)}" y="${(24-Math.cos(a)*16-1).toFixed(1)}" width="2" height="2" fill="#fff6c0"/>`;}).join('')}
    <path d="M24 24V14M24 24l7 4" stroke="#1a0a2a" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M17 8h14l-3-5h-8Z" fill="#f2c430"/></svg>`};

/* shared parts */
const GM=(c,o)=>psMat(Object.assign({color:c},o||{}));
const gGold=GM(0xf2c430),gGoldLit=GM(0xffe08a,{unlit:true});
const gachaEl={rare:document.getElementById('gachaRare'),pay:document.getElementById('gachaPay'),load:document.getElementById('gachaLoad')};
let rareT=0;
/** the rarity banner over the slot when the roulette stops: stars and the tier, in its colour */
function showRare(id){
  const t=gachaTier(id),T=GACHA_TIERS[t],E=gachaEl.rare;if(!T||!E)return;
  E.innerHTML=`<b>${'★'.repeat(t)}</b><span>${T.name}!</span><i>${SIGS[id].name}</i>`;
  E.style.setProperty('--tier',T.col);E.className='on t'+t;void E.offsetWidth;E.classList.add('pop');rareT=t>=4?2.2:1.5;
  const f=[0,520,660,780,990,1320][t];audioTone(f*.75,f,.12,.05,'triangle');
  for(let n=1;n<t;n++)audioTone(f,f*1.5,.12,.05,'triangle',n*.09);
  if(t===5)shake=Math.min(1,shake+.2);                     /* the banner says it: no flash on top */
}

/* GRATIS-SNURR */
function freeSpin(k){
  k.boost=Math.max(k.boost,GRATIS.boost);k.boostLvl=Math.max(k.boostLvl,1);
  pulse(k.x,k.y,k.z,10,.5,0xff4ad8);pulse(k.x,k.y,k.z,6,.4,0xf2c430);
  const C=[[1,.3,.85],[1,.85,.2],[.3,.95,1],[.7,.45,1],[.4,1,.5]];
  for(let p=0;p<GRATIS.confetti;p++){const c=C[p%5];puff(k.x+rand(-2,2),k.y+rand(1,4),k.z+rand(-2,2),c[0],c[1],c[2],.7);}
  if(k===player){flash('GRATIS-SNURR!');toast('★ GRATTIS! +1 FART ★');
    [660,830,990,1320,1660].forEach((f,n)=>audioTone(f,f*1.01,.14,.05,'square',n*.08));}
  else if(Math.hypot(player.x-k.x,player.z-k.z)<60)audioTone(990,1320,.1,.03,'square');
}

/* MYNTREGN */
const coinRains=[];
const coinGeo=flat(new THREE.CylinderGeometry(.55,.55,.14,10)),cloudGeo=flat(new THREE.IcosahedronGeometry(1,0));
function coinTarget(k){
  let best=null,bd=1e9;
  for(const o of karts){if(!sigHittable(o,k)||o.rib)continue;let d=o.mi-k.mi;if(d>N/2)d-=N;else if(d<-N/2)d+=N;
    if(d>2&&d<90&&d<bd){bd=d;best=o;}}
  return best;
}
function coinRain(k){
  const o=coinTarget(k);
  const i=((Math.round(o?o.mi+COINS.ahead:k.mi-COINS.behind)%N)+N)%N   /* in front of the kart ahead, or just behind you */,lat=o?clamp(o.lat,-HW*.6,HW*.6):clamp(k.lat,-HW*.6,HW*.6);
  const g=new THREE.Group();scene.add(g);
  const cl=new THREE.Mesh(cloudGeo,GM(0x7a2ad8));cl.scale.set(COINS.r*.9,2,COINS.r*.6);g.add(cl);
  const cl2=new THREE.Mesh(cloudGeo,GM(0xb070ff));cl2.scale.set(COINS.r*.6,1.6,COINS.r*.5);cl2.position.set(COINS.r*.4,.8,0);g.add(cl2);
  const coins=new THREE.InstancedMesh(coinGeo,gGold,COINS.n);g.add(coins);
  const p=roadPt(i,lat,0,new THREE.Vector3());
  coinRains.push({owner:k,i,lat,x:p.x,y:p.y,z:p.z,t:0,g,coins,cl,said:{}});
  if(k===player){toast(o?'MYNTREGN ÖVER '+o.name+'!':'MYNTREGN! (BAKOM DIG)');audioTone(1200,1600,.1,.05,'triangle');}
}
const _gcm=new THREE.Matrix4(),_gcq=new THREE.Quaternion(),_gce=new THREE.Euler(),_gcs=new THREE.Vector3(1,1,1),_gcp=new THREE.Vector3();
function updateCoins(dt){
  for(let n=coinRains.length-1;n>=0;n--){
    const C=coinRains[n];C.t+=dt;
    if(C.t>COINS.time){scene.remove(C.g);coinRains.splice(n,1);continue;}
    C.g.position.set(C.x,C.y+12,C.z);C.cl.rotation.y=clock*.4;
    for(let m=0;m<COINS.n;m++){
      const a=m*2.39996,r=COINS.r*Math.sqrt((m+.5)/COINS.n),f=((clock*1.4+m*.137)%1);
      _gcp.set(Math.cos(a)*r,-f*12,Math.sin(a)*r);_gce.set(clock*6+m,m,clock*4);_gcq.setFromEuler(_gce);
      _gcm.compose(_gcp,_gcq,_gcs);C.coins.setMatrixAt(m,_gcm);}
    C.coins.instanceMatrix.needsUpdate=true;
    for(const o of karts){
      if(o===C.owner||o.parked||o.done||o.rib||o.ghost>0)continue;
      if(Math.hypot(o.x-C.x,o.z-C.z)>COINS.r||Math.abs(o.y-C.y)>4)continue;
      if(!C.said[o.idx]){C.said[o.idx]=1;if(blockHit(o)){C.said[o.idx]=2;continue;}
        if(o===player){toast('MYNTREGN! +0 GULD');shake=Math.min(1,shake+.15);}}
      if(C.said[o.idx]===2)continue;
      o.coined=.25;
      if(Math.random()<.3)puff(o.x+rand(-1,1),o.y+rand(1,2),o.z+rand(-1,1),1,.85,.3,.3);
      if(o===player&&Math.random()<.25)audioTone(2400+Math.random()*800,2200,.04,.03,'square');
    }
  }
}

/* DAGLIG INLOGGNING */
const loginTex={};
function loginPlate(day){
  if(!loginTex[day])loginTex[day]=pixTex(64,40,g=>{
    g.fillStyle='#fff6e0';g.fillRect(0,0,64,40);g.fillStyle='#7a2ad8';g.fillRect(0,0,64,12);
    g.fillStyle='#fff6e0';g.font='bold 8px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('INLOGGNING',32,6);
    g.fillStyle='#1a0a2a';g.font='bold 15px monospace';g.fillText('DAG '+day,32,25);
    for(let n=0;n<7;n++){g.fillStyle=n<day?'#2ab84a':'#c8c0d8';g.fillRect(6+n*8,34,6,4);}});
  return loginTex[day];
}
function dailyLogin(k){
  let day;
  if(k===player){
    try{SAVE.gacha=SAVE.gacha||{};SAVE.gacha.days=(SAVE.gacha.days||0)+1;day=(SAVE.gacha.days-1)%LOGIN.week+1;writeSave();}
    catch(e){day=1;}
  }else{k.loginDay=(k.loginDay||0)+1;day=(k.loginDay-1)%LOGIN.week+1;}
  k.shield=Math.max(k.shield,LOGIN.shield*k.shieldMul);k.shieldLvl=1;k.pans=0;k.panHit={};
  k.loginShow=LOGIN.plate;k.loginD=day;
  if(!k.loginG){k.loginG=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.6),psMat({map:loginPlate(1),unlit:true,side:THREE.DoubleSide}));scene.add(k.loginG);}
  k.loginG.material.uniforms.uMap.value=loginPlate(day);
  for(let p=0;p<12;p++)puff(k.x+rand(-.9,.9),k.y+rand(.3,1.6),k.z+rand(-.9,.9),.7,.45,1,.5);
  const week=day===LOGIN.week;
  if(week){k.boost=Math.max(k.boost,LOGIN.bonus);k.boostLvl=Math.max(k.boostLvl,2);}
  if(k===player){toast(week?'DAG 7! VECKOBONUS: SKÖLD OCH FART':'DAGLIG INLOGGNING · DAG '+day+'/7 · SKÖLD');
    audioTone(880,1320,.14,.05,'triangle');if(week)flash('VECKOBONUS!');}
}

/* PITY-TIMER */
function pityTimer(k){
  k.pityNext=true;k.boost=Math.max(k.boost,PITY.boost);
  pulse(k.x,k.y,k.z,8,.5,0xc070ff);
  for(let p=0;p<14;p++)puff(k.x+rand(-1,1),k.y+rand(.5,2.5),k.z+rand(-1,1),.75,.45,1,.6);
  if(k===player){toast('PITY 90/90! NÄSTA LÅDA ÄR LEGENDARISK');audioTone(440,880,.3,.05,'sawtooth');}
}

/* MIKROTRANSAKTION */
function mikroTarget(k){
  let best=null;
  for(const o of karts)if(sigHittable(o,k)&&!(o.paywall>0)&&(!best||o.place<best.place))best=o;
  return best;
}
const payTex=pixTex(64,32,g=>{g.fillStyle='#1a0a2a';g.fillRect(0,0,64,32);g.strokeStyle='#d8202a';g.lineWidth=2;g.strokeRect(1,1,62,30);
  g.fillStyle='#5ad8ff';g.beginPath();g.moveTo(10,8);g.lineTo(16,14);g.lineTo(10,24);g.lineTo(4,14);g.fill();
  g.fillStyle='#fff6e0';g.font='bold 7px monospace';g.textAlign='left';g.textBaseline='middle';g.fillText('BETALVÄGG',21,10);
  g.fillStyle='#f2c430';g.fillText('💎 ×99999',21,22);});
function microTx(k){
  const o=mikroTarget(k);
  if(k===player||o===player)audioTone(1600,1200,.1,.05,'square');
  if(!o){sigMiss(k,'INGEN ATT KÖPA FRÅN');return;}
  if(blockHit(o)){if(k===player)toast(o.name+' BETALADE INTE');return;}
  const loot=o.held?[o.held,o.heldLvl,o.heldSig]:null;
  if(loot){o.held=null;o.heldLvl=0;o.heldSig=null;o.roll=0;
    k.held=loot[0];k.heldLvl=loot[1];k.heldSig=loot[2];k.roll=0;k.heldAt=raceTime;}
  o.paywall=MIKRO.pay;o.boost=0;o.drift=0;o.charge=0;o.launch=0;
  if(!o.payG){o.payG=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.7),psMat({map:payTex,unlit:true,side:THREE.DoubleSide}));scene.add(o.payG);}
  for(let p=0;p<12;p++)puff(o.x+rand(-1,1),o.y+rand(.5,2),o.z+rand(-1,1),.35,.85,1,.5);
  if(o===player){toast(loot?'DIN SAK SÅLDES!':'BETALVÄGG!');shake=Math.min(1,shake+.25);}
  if(k===player)toast(loot?'KÖPT! '+itemName(loot[0],loot[1],k).toUpperCase():'KÖPT... INGENTING. '+o.name+' FICK BETALVÄGG');
}

/* FEM-STJÄRNIG RECENSION */
const starsOut=[];
const starGeo=(function(){const s=new THREE.Shape();for(let n=0;n<10;n++){const a=n/10*6.283,r=n%2?.45:1.1;const x=Math.sin(a)*r,y=Math.cos(a)*r;n?s.lineTo(x,y):s.moveTo(x,y);}
  return flat(new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false}).translate(0,0,-.15));})();
function fireStars(k){
  /* the karts ahead, nearest first: one star each, the rest straight up the road */
  const ahead=[];
  for(const o of karts){if(!sigHittable(o,k)||o.rib)continue;let d=o.mi-k.mi;if(d>N/2)d-=N;else if(d<-N/2)d+=N;if(d>1&&d<140)ahead.push([d,o]);}
  ahead.sort((a,b)=>a[0]-b[0]);
  for(let n=0;n<STARS.n;n++){
    const g=new THREE.Mesh(starGeo,gGoldLit);g.visible=false;scene.add(g);
    starsOut.push({owner:k,s:(k.mi+1.5)%N,lat:k.lat+(n-2)*1.2,t:-n*STARS.gap,speed:Math.max(k.speed+STARS.speed,STARS.min),g,target:ahead[n]?ahead[n][1]:null,lead:n===0});
  }
  if(k===player){toast('★★★★★ FEM STJÄRNOR!');[990,1180,1320,1480,1760].forEach((f,n)=>audioTone(f,f*1.2,.08,.04,'triangle',n*STARS.gap));}
}
function updateStars(dt){
  for(let n=starsOut.length-1;n>=0;n--){
    const S=starsOut[n];S.t+=dt;if(S.t<0)continue;
    const step=S.speed*dt/SEG;
    if(S.lead){const [mb,md]=mouthAhead(S.s,SHOT_REACH,S.owner);
      if(mb&&steerToMouth(S,mb,md,step)){openPassage(mb,S.owner);scene.remove(S.g);starsOut.splice(n,1);continue;}}
    S.s=(S.s+step)%N;
    const o=S.target;
    if(o&&sigHittable(o,S.owner)&&!o.rib){                    /* home in: across toward its lane, and keep up */
      S.lat+=clamp(o.lat-S.lat,-STARS.turn*dt,STARS.turn*dt);
      let d=o.mi-S.s;if(d>N/2)d-=N;else if(d<-N/2)d+=N;
      if(d<-3)S.target=null;}
    S.lat=clamp(S.lat,-HW,HW);
    const i=Math.floor(S.s);S.g.visible=true;roadPt(i,S.lat,1.4+Math.sin(S.t*12)*.3,S.g.position);
    S.g.rotation.set(0,Math.atan2(fx[i],fz[i])+S.t*14,0);
    if(Math.random()<.5)puff(S.g.position.x,S.g.position.y,S.g.position.z,1,.9,.4,.3);
    let hit=null;
    for(const q of karts){
      if(!sigHittable(q,S.owner)||q.rib)continue;
      if(Math.hypot(q.x-S.g.position.x,q.z-S.g.position.z)<STARS.r&&Math.abs(q.y+1-S.g.position.y)<2.6){hit=q;break;}
    }
    if(!hit&&S.t<STARS.life)continue;
    scene.remove(S.g);starsOut.splice(n,1);
    if(!hit)continue;
    for(let p=0;p<10;p++)puff(hit.x+rand(-1,1),hit.y+rand(.3,1.8),hit.z+rand(-1,1),1,.85,.3,.5);
    if(!knock(hit,{x:S.g.position.x,z:S.g.position.z,yaw:Math.atan2(fx[i],fz[i])},STARS.shove,STARS.hop,STARS.keep,STARS.slow)){
      if(S.owner===player)toast(hit.name+' SKYDDADE SIG');continue;}
    if(hit===player){toast('★☆☆☆☆ HELT OKEJ UPPLEVELSE');shake=Math.min(1,shake+.3);audioTone(660,330,.15,.05,'square');}
    else if(S.owner===player)toast(hit.name+' FICK FEM STJÄRNOR');
  }
}

/* TIDSLÅSET */
const loadTex=pixTex(64,24,g=>{g.fillStyle='rgba(10,4,24,.85)';g.fillRect(0,0,64,24);g.fillStyle='#fff6e0';g.font='bold 9px monospace';
  g.textAlign='center';g.textBaseline='middle';g.fillText('LADDAR...',32,8);g.fillStyle='#3a2a5a';g.fillRect(6,16,52,4);g.fillStyle='#f2c430';g.fillRect(6,16,50,4);});
function timeLock(k){
  k.tlock=TLOCK.halo;k.boost=Math.max(k.boost,TLOCK.boost);k.boostLvl=Math.max(k.boostLvl,2);
  if(!k.haloG){k.haloG=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),psMat({map:gkClockTex(),unlit:true,transparent:true,depthWrite:false,side:THREE.DoubleSide}));scene.add(k.haloG);}
  pulse(k.x,k.y,k.z,30,.6,0xf2c430);
  let hits=0;
  for(const o of karts){
    if(!sigHittable(o,k))continue;
    if(blockHit(o))continue;
    o.frozen=TLOCK.time;o.loadLock=TLOCK.time;o.vx=0;o.vz=0;o.speed=0;o.boost=0;o.drift=0;o.charge=0;o.launch=0;hits++;
    if(!o.loadG){o.loadG=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.35),psMat({map:loadTex,unlit:true,transparent:true,depthWrite:false,side:THREE.DoubleSide}));scene.add(o.loadG);}
    if(o===player){shake=Math.min(1,shake+.2);}
  }
  if(k===player){flash('TIDSLÅSET!');[1320,990,660,1320].forEach((f,n)=>audioTone(f,f,.1,.05,'sine',n*.12));
    setTimeout(()=>{if(state==='race')toast(hits?hits+' FAST PÅ LADDNINGSSKÄRMEN':'INGEN ATT LÅSA');},500);}
}

/* INLOGGNINGSBONUS: Sälla-San gets a free boost at the start of each lap after the first */
function loginBonus(k){
  if(k.loginLap==null)k.loginLap=k.lap;
  if(k.lap>k.loginLap){k.loginLap=k.lap;if(k.done||state!=='race')return;
    k.boost=Math.max(k.boost,LOGINBONUS.boost);k.boostLvl=Math.max(k.boostLvl,1);
    for(let p=0;p<10;p++)puff(k.x+rand(-1,1),k.y+rand(.3,1.6),k.z+rand(-1,1),.4,.9,.6,.5);
    if(k===player){toast('INLOGGNINGSBONUS! NYTT VARV');audioTone(880,1320,.12,.04,'triangle');}}
}

/* what physics reads, the timers, the drawing, the clean-up: called from 37-signature-items.js */
const gachaTop=k=>(k.coined>0?COINS.top:1)*(k.paywall>0?MIKRO.top:1);
function updateGacha(dt){
  for(const k of karts){
    if(k.coined>0)k.coined=Math.max(0,k.coined-dt);
    if(k.paywall>0){k.paywall=Math.max(0,k.paywall-dt);if(k.paywall<=0&&k===player)toast('KÖP AVBRUTET. KÖR VIDARE');}
    if(k.loginShow>0)k.loginShow=Math.max(0,k.loginShow-dt);
    if(k.tlock>0)k.tlock=Math.max(0,k.tlock-dt);
    if(k.loadLock>0)k.loadLock=Math.max(0,k.loadLock-dt);
    if(k.login&&!k.parked)loginBonus(k);
  }
  updateCoins(dt);updateStars(dt);
  /* the slot stopped on a gacha item: announce its tier */
  const P=player;
  if(onGacha()&&P.held==='sig'&&P.roll<=0&&gachaTier(P.heldSig)&&P.rareAt!==P.heldAt){P.rareAt=P.heldAt;showRare(P.heldSig);}
  if(rareT>0){rareT-=dt;if(rareT<=0&&gachaEl.rare)gachaEl.rare.className='';}
  if(gachaEl.pay)gachaEl.pay.classList.toggle('on',P.paywall>0);
  if(gachaEl.load){const on=P.loadLock>0;gachaEl.load.classList.toggle('on',on);
    if(on){const b=gachaEl.load.querySelector('b');if(b)b.textContent=Math.min(99,Math.floor((1-P.loadLock/TLOCK.time)*100))+' %';}}
}
function drawGacha(){
  for(const k of karts){
    const live=!k.parked;
    if(k.loginG){const on=live&&k.loginShow>0;k.loginG.visible=on;
      if(on){rideWith(k.loginG,k,0,0,3.4+Math.sin(clock*4)*.1);k.loginG.rotation.y=Math.atan2(camera.position.x-k.x,camera.position.z-k.z);}}
    if(k.payG){const on=live&&k.paywall>0;k.payG.visible=on;
      if(on){rideWith(k.payG,k,2.6,0,1.6);}}
    if(k.haloG){const on=live&&k.tlock>0;k.haloG.visible=on;
      if(on){rideWith(k.haloG,k,-1.1,0,2.7);k.haloG.rotation.z=-clock*3;}}
    if(k.loadG){const on=live&&k.loadLock>0;k.loadG.visible=on;
      if(on){rideWith(k.loadG,k,0,0,3.2);k.loadG.rotation.y=Math.atan2(camera.position.x-k.x,camera.position.z-k.z);}
      if(on&&k.iceG)k.iceG.visible=false;}                     /* a loading screen, not Victor's ice */
  }
}
function clearGacha(){
  for(const k of karts){
    k.coined=0;k.paywall=0;k.loginShow=0;k.tlock=0;k.loadLock=0;k.pityNext=false;k.loginLap=null;
    for(const g of [k.loginG,k.payG,k.haloG,k.loadG])if(g)g.visible=false;
  }
  for(const C of coinRains)scene.remove(C.g);
  for(const S of starsOut)scene.remove(S.g);
  coinRains.length=0;starsOut.length=0;rareT=0;
  for(const e of [gachaEl.rare,gachaEl.pay,gachaEl.load])if(e)e.className='';
}
