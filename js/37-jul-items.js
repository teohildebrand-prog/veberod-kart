"use strict";
/* ───────── Christmas items ───────── */
/* The Christmas pack's own items (Teo, 2026-12-25: all nine). On a Christmas track (event:'jul')
   every box hands out one of these; through the Christmas season (julOn(), js/52-jul.js) every
   other track's boxes give one JUL.mix of the time as well, so they can be played before the
   Christmas cups exist.
     JULKLAPPEN       a wrapped present: a big boost, a random driver's item, or a lump of coal
     SNÖBOLLEN        rolled up the road, it grows; small spins a kart, big packs it in a snowman
     ADVENTSLJUSEN    four candles circle you; each one that touches a kart knocks it aside
     RISGRYNSGRÖTEN   one bowl in four hides the almond (a long golden boost); otherwise you're
                      full, a bit slower, and the next hit bounces off
     SMÄLLKARAMELLEN  a cracker: a bang that knocks the karts round you aside, and a paper crown
                      on every head for the rest of the lap
     LUTFISKEN        a wobbly fish puddle left behind; whoever drives in slides without grip
     JULGRANEN        a decorated tree planted behind you, its baubles round it
     KLOCKAN TRE      everyone ahead stops for the three o'clock Christmas cartoons (rare)
     GLÖGGEN          a hot fruit drink: a warm boost, more grip, slick puddles and snowmen melt
   Any driver can get any of them. Knockbacks push sideways, never forward. Tune it all here. */
const JUL={mix:0.15};                        /* share of ordinary boxes that give a Christmas item in season */
const JUL_ODDS={julklapp:16,snoboll:14,ljus:12,grot:12,small:13,lutfisk:13,gran:11,glogg:12,klocka:3};
const KLAPP={boost:1.5,sig:0.25,coal:0.15,coalSlow:0.35};
const SNOW={speed:34,min:58,life:2.6,r0:0.7,r1:2.5,big:1.6,turn:8,spin:1.0,man:1.3,manTop:0.15,shove:7,hop:2,keep:0.5,slow:0.4};
const LJUS={n:4,time:10,ring:2.6,r:1.5,cool:0.8,shove:8,hop:3,keep:0.6,slow:0.35};
const GROT={almond:0.25,boost:2.8,full:3.0,fullTop:0.88,shield:5};
const SMALL={r:14,shove:9,hop:3.2,keep:0.6,slow:0.4};
const LUTF={back:7,r:2.6,life:18,slick:1.3,slow:0.3,own:1.0};
const GRAN={back:8,r:1.8,life:20,shove:9,hop:2.6,keep:0.45,slow:0.5,balls:3,ballR:0.9,ballSpin:0.7,own:1.0};
const KLOCKA={time:1.5,top:0.2};
const GLOGG={boost:2.0,warm:4.0,grip:1.3};

/* the event's roll: by weight (js/37-sibylla-meny.js calls it for a stage with event:'jul') */
EVENT_PICK.jul=(k,ids)=>{const w={};for(const id of ids)w[id]=JUL_ODDS[id]||1;return pickWeighted(ids,w);};
const julIds=()=>Object.keys(SIGS).filter(id=>SIGS[id].event==='jul');
/** in season, on a track without its own items: a Christmas item one box in JUL.mix (rollItem, js/35-pickups.js) */
function julMix(k){
  if(!k||sigMode||eventPool().length||typeof julOn!=='function'||!julOn()||Math.random()>=JUL.mix)return null;
  return EVENT_PICK.jul(k,julIds());
}

const JTXT='Juleföremål: på julbanorna, och i alla lådor i juletid.';
SIGS.julklapp={event:'jul',name:'JULKLAPPEN',
  text:'En inslagen julklapp. Öppna den: oftast en stor fartknuff, ibland någon förares signaturföremål, och ibland bara en kolbit. '+JTXT,
  use:openKlapp,ai:s=>s.behind||s.close||Math.random()<0.01,
  icon:`<svg viewBox="0 0 48 48">
    <rect x="7" y="18" width="34" height="25" rx="2" fill="#d3202f" stroke="#7a0e18" stroke-width="2"/>
    <rect x="5" y="12" width="38" height="8" rx="2" fill="#e8303e" stroke="#7a0e18" stroke-width="2"/>
    <path d="M24 12v31" stroke="#ffd54a" stroke-width="5"/>
    <path d="M24 12c-6-9-14-6-10-1 2 2 6 2 10 1Zm0 0c6-9 14-6 10-1-2 2-6 2-10 1Z" fill="#ffd54a" stroke="#b8861a" stroke-width="1.6"/></svg>`};
SIGS.snoboll={event:'jul',name:'SNÖBOLLEN',lane:false,
  text:'Rulla en snöboll framåt. Den växer medan den rullar: en liten snurrar den du träffar, en stor packar in bilen i en snögubbe en stund. '+JTXT,
  use:rollSnow,ai:s=>s.ahead,
  icon:`<svg viewBox="0 0 48 48">
    <circle cx="28" cy="26" r="15" fill="#f4f8ff" stroke="#8aa8c8" stroke-width="2.4"/>
    <path d="M18 18q5-4 10-3M34 34q-4 3-9 3" stroke="#c8daf0" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="9" cy="34" r="3" fill="#f4f8ff" stroke="#8aa8c8" stroke-width="1.6"/>
    <path d="M3 44h42" stroke="#c8daf0" stroke-width="3" stroke-linecap="round"/></svg>`};
SIGS.ljus={event:'jul',name:'ADVENTSLJUSEN',
  text:'Fyra adventsljus snurrar runt din bil en stund. Varje ljus som nuddar en annan bil knuffar undan den, och slocknar. '+JTXT,
  use:lightCandles,ai:s=>s.close||s.near,
  icon:`<svg viewBox="0 0 48 48">
    <rect x="4" y="34" width="40" height="7" rx="3" fill="#2a7a3e" stroke="#0d4a22" stroke-width="2"/>
    ${[0,1,2,3].map(n=>`<rect x="${7+n*10}" y="${16+n*2}" width="6" height="${18-n*2}" fill="#f4f0e4" stroke="#b8a888" stroke-width="1.2"/>
    <path d="M${10+n*10} ${8+n*2}q3 4 0 7q-3-3 0-7Z" fill="#ffb02a"/>`).join('')}</svg>`};
SIGS.grot={event:'jul',name:'RISGRYNSGRÖTEN',
  text:'Ät en skål julgröt. I var fjärde skål ligger mandeln: en lång gyllene fartknuff! Annars blir du proppmätt, lite långsammare, men nästa träff studsar av. '+JTXT,
  use:eatGrot,ai:s=>s.behind||s.close||Math.random()<0.006,
  icon:`<svg viewBox="0 0 48 48">
    <path d="M5 22h38q-2 20-19 20T5 22Z" fill="#3a6ad8" stroke="#1a3a88" stroke-width="2"/>
    <ellipse cx="24" cy="22" rx="19" ry="6" fill="#fbf6ea" stroke="#d8c8a8" stroke-width="1.6"/>
    <circle cx="20" cy="21" r="1.6" fill="#b8742a"/><circle cx="28" cy="22" r="1.2" fill="#b8742a"/>
    <ellipse cx="30" cy="19" rx="3.2" ry="1.8" fill="#f2d8a8" stroke="#b8861a" stroke-width="1"/>
    <path d="M18 12q2-4 0-7M26 12q2-4 0-7" stroke="#d8e4f0" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`};
SIGS.small={event:'jul',name:'SMÄLLKARAMELLEN',
  text:'Dra i smällkaramellen! Smällen knuffar undan bilarna runt dig, och alla som var med får en papperskrona på huvudet resten av varvet. '+JTXT,
  use:popCracker,ai:s=>s.close||s.near,
  icon:`<svg viewBox="0 0 48 48">
    <path d="M14 18h20v12H14Z" fill="#2a9a4a" stroke="#0d4a22" stroke-width="2"/>
    <path d="M14 18 4 12v24l10-6M34 18l10-6v24l-10-6" fill="#d3202f" stroke="#7a0e18" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20 18v12M28 18v12" stroke="#ffd54a" stroke-width="2"/>
    <path d="M24 4v6M18 6l2 4M30 6l-2 4" stroke="#ffd54a" stroke-width="2.4" stroke-linecap="round"/></svg>`};
SIGS.lutfisk={event:'jul',name:'LUTFISKEN',
  text:'Släpp en darrande lutfiskpöl bakom dig. Den luktar, och den som kör i den glider runt utan grepp. '+JTXT,
  use:dropLutfisk,ai:s=>s.behind||(s.close&&Math.random()<0.02),
  icon:`<svg viewBox="0 0 48 48">
    <ellipse cx="24" cy="36" rx="20" ry="7" fill="#dde6c8" stroke="#a8b888" stroke-width="2" opacity=".9"/>
    <path d="M10 30q12-14 26-4l6-5v14l-6-5q-14 10-26-0Z" fill="#f2f0e0" stroke="#b8b498" stroke-width="2"/>
    <circle cx="16" cy="29" r="1.6" fill="#2a2a2a"/>
    <path d="M14 14q3-5 0-9M24 16q3-5 0-9" stroke="#7ad86a" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`};
SIGS.gran={event:'jul',name:'JULGRANEN',
  text:'Ställ en julgran mitt i vägen bakom dig, med kulorna runtom. Den som kör på granen kastas åt sidan, kulorna snurrar runt den som träffar dem. '+JTXT,
  use:plantGran,ai:s=>s.behind||(s.close&&Math.random()<0.02),
  icon:`<svg viewBox="0 0 48 48">
    <path d="M24 4 36 20h-6l9 12h-8l9 10H8l9-10H9l9-12h-6Z" fill="#1f7a3e" stroke="#0d4a22" stroke-width="2" stroke-linejoin="round"/>
    <rect x="21" y="42" width="6" height="5" fill="#7a4a2a"/>
    <circle cx="19" cy="24" r="2.4" fill="#d3202f"/><circle cx="29" cy="32" r="2.4" fill="#ffd54a"/>
    <circle cx="17" cy="38" r="2.4" fill="#5ab4ff"/><circle cx="31" cy="39" r="2.4" fill="#d3202f"/>
    <path d="M24 0l1.6 3.4 3.6.4-2.7 2.4.8 3.6L24 8l-3.3 1.8.8-3.6-2.7-2.4 3.6-.4Z" fill="#ffd54a"/></svg>`};
SIGS.klocka={event:'jul',name:'KLOCKAN TRE',
  text:'Klockan är tre på julafton, och hela Sverige stannar för julens tecknade film. Alla framför dig tvärnitar och tittar på tv en stund. Sällsynt! '+JTXT,
  use:threeOClock,ai:(s,k)=>k.place>1,
  icon:`<svg viewBox="0 0 48 48">
    <rect x="4" y="10" width="40" height="28" rx="4" fill="#5a3a22" stroke="#2a1a0a" stroke-width="2"/>
    <rect x="8" y="14" width="26" height="20" rx="3" fill="#8ad8ff"/>
    <circle cx="21" cy="24" r="7" fill="#fff6e0" stroke="#2a1a0a" stroke-width="1.6"/>
    <path d="M21 24v-5M21 24h4" stroke="#2a1a0a" stroke-width="2" stroke-linecap="round"/>
    <circle cx="39" cy="18" r="2" fill="#d8c8a8"/><circle cx="39" cy="26" r="2" fill="#d8c8a8"/>
    <path d="M18 10 12 2M30 10l6-8" stroke="#2a1a0a" stroke-width="2" stroke-linecap="round"/></svg>`};
SIGS.glogg={event:'jul',name:'GLÖGGEN',
  text:'En kopp varm barnglögg: en varm fartknuff och bättre grepp en stund. Lutfisk och snögubbar smälter bort från en varm bil. '+JTXT,
  use:drinkGlogg,ai:s=>s.behind||s.close||Math.random()<0.012,
  icon:`<svg viewBox="0 0 48 48">
    <path d="M10 16h24v18q0 8-12 8T10 34Z" fill="#a3121f" stroke="#5a0610" stroke-width="2"/>
    <path d="M34 20h4q5 0 5 6t-5 6h-4" fill="none" stroke="#5a0610" stroke-width="3"/>
    <ellipse cx="22" cy="16" rx="12" ry="3" fill="#d8303e"/>
    <circle cx="17" cy="16" r="1.6" fill="#f2d8a8"/><circle cx="26" cy="15" r="1.4" fill="#2a1a0a"/>
    <path d="M16 10q2-4 0-8M24 10q2-4 0-8" stroke="#e8e8f0" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`};

/* shared parts */
const JM=(c,o)=>psMat(Object.assign({color:c},o||{}));
const jWhite=JM(0xf4f8ff),jRed=JM(0xd3202f),jGreen=JM(0x1f7a3e),jGold=JM(0xffd54a),jFlame=JM(0xffb02a,{unlit:true});
const jBall=flat(new THREE.IcosahedronGeometry(1,1));
const julNear=(o,x,y,z,r)=>Math.hypot(o.x-x,o.z-z)<r&&Math.abs(o.y-y)<4;
const julBehind=(k,back)=>{const i=((Math.round(k.mi-back)%N)+N)%N;return {i,lat:clamp(k.lat,-HW*.8,HW*.8)};};
function julBurst(x,y,z,n,c){for(let p=0;p<n;p++){const q=c[p%c.length];puff(x+rand(-1.2,1.2),y+rand(.4,2.4),z+rand(-1.2,1.2),q[0],q[1],q[2],.6);}}
const XMAS=[[1,.2,.25],[.2,.8,.35],[1,.85,.3],[1,1,1]];

/* JULKLAPPEN */
function openKlapp(k){
  const r=Math.random();
  julBurst(k.x,k.y,k.z,16,XMAS);
  if(r<KLAPP.coal){
    k.slow=Math.max(k.slow,KLAPP.coalSlow);
    for(let p=0;p<10;p++)puff(k.x+rand(-.8,.8),k.y+rand(.3,1.5),k.z+rand(-.8,.8),.15,.15,.15,.6);
    if(k===player){toast('KOL! DU HAR VARIT STYGG I ÅR');audioTone(220,110,.25,.05,'square');}
  }else if(r<KLAPP.coal+KLAPP.sig){
    const id=pickSig(k);giveItem(k,'sig',1,id);k.roll=ROLLT;
    if(k===player){toast('JULKLAPP: '+SIGS[id].name+'!');audioTone(660,990,.12,.05,'triangle');}
  }else{
    k.boost=Math.max(k.boost,KLAPP.boost);k.boostLvl=Math.max(k.boostLvl,2);
    if(k===player){toast('JULKLAPP: FULL FART!');[784,988,1175].forEach((f,n)=>audioTone(f,f,.1,.05,'triangle',n*.08));}
  }
}

/* SNÖBOLLEN */
const snowballs=[];
function snowTarget(k){
  let best=null,bd=1e9;
  for(const o of karts){if(!sigHittable(o,k)||o.rib)continue;const d=sigWrap(o.mi-k.mi);if(d>1&&d<140&&d<bd){bd=d;best=o;}}
  return best;
}
function rollSnow(k){
  const g=new THREE.Mesh(jBall,jWhite);g.visible=false;scene.add(g);
  snowballs.push({owner:k,s:(k.mi+2)%N,lat:k.lat,t:0,speed:Math.max(k.speed+SNOW.speed,SNOW.min),g,r:SNOW.r0,target:snowTarget(k)});
  if(k===player){toast('SNÖBOLL!');audioTone(330,180,.2,.05,'triangle');}
}
function snowHit(o,S){
  for(let p=0;p<14;p++)puff(o.x+rand(-1.4,1.4),o.y+rand(.3,2.4),o.z+rand(-1.4,1.4),1,1,1,.7);
  if(S.r<SNOW.big||o.warm>0){
    if(blockHit(o))return false;
    o.spun=Math.max(o.spun,SNOW.spin*o.spinResist);o.boost=0;o.drift=0;o.charge=0;
    if(o===player){toast(o.warm>0?'SNÖN SMÄLTE PÅ DIG':'PANG! SNÖBOLL I NACKEN');shake=Math.min(1,shake+.2);}
    return true;
  }
  const i=o.si;                                          /* across the road where the kart is: never a push up it */
  if(!knock(o,{x:S.g.position.x,z:S.g.position.z,yaw:Math.atan2(fx[i],fz[i])},SNOW.shove,SNOW.hop,SNOW.keep,SNOW.slow))return false;
  o.snowman=SNOW.man;
  if(!o.manG)o.manG=snowmanMesh();
  if(o===player){toast('INPACKAD I EN SNÖGUBBE!');shake=Math.min(1,shake+.3);audioTone(200,120,.3,.05,'square');}
  return true;
}
function snowmanMesh(){
  const g=new THREE.Group();
  sigMesh(g,jBall,jWhite,0,1.1,0).scale.set(1.7,1.4,1.7);
  sigMesh(g,jBall,jWhite,0,2.7,0).scale.setScalar(1.0);
  sigMesh(g,sigBox(.18,.18,.7),JM(0xff7a1a),0,2.7,1.15);                 /* the carrot */
  for(const s of [-1,1])sigMesh(g,sigBox(.18,.18,.1),JM(0x1a1a1a),s*.35,2.95,.95);
  sigMesh(g,sigBox(1.2,.7,1.2),JM(0x1a1a1a),0,3.75,0);                    /* the hat */
  g.visible=false;scene.add(g);return g;
}
function updateSnow(dt){
  for(let n=snowballs.length-1;n>=0;n--){
    const S=snowballs[n];S.t+=dt;
    const step=S.speed*dt/SEG;
    const [mb,md]=mouthAhead(S.s,SHOT_REACH,S.owner);
    if(mb&&steerToMouth(S,mb,md,step)){openPassage(mb,S.owner);scene.remove(S.g);snowballs.splice(n,1);continue;}
    S.s=(S.s+step)%N;S.r=SNOW.r0+(SNOW.r1-SNOW.r0)*Math.min(1,S.t/SNOW.life);
    const o=S.target;
    if(o&&sigHittable(o,S.owner)&&!o.rib){S.lat+=clamp(o.lat-S.lat,-SNOW.turn*dt,SNOW.turn*dt);if(sigWrap(o.mi-S.s)<-3)S.target=null;}
    S.lat=clamp(S.lat,-HW,HW);
    const i=Math.floor(S.s);S.g.visible=true;roadPt(i,S.lat,S.r,S.g.position);S.g.scale.setScalar(S.r);
    S.g.rotation.set(S.t*S.speed/Math.max(.5,S.r),Math.atan2(fx[i],fz[i]),0);
    if(Math.random()<.4)puff(S.g.position.x,S.g.position.y-S.r,S.g.position.z,1,1,1,.3);
    let hit=null;
    for(const q of karts){if(!sigHittable(q,S.owner)||q.rib)continue;
      if(Math.hypot(q.x-S.g.position.x,q.z-S.g.position.z)<S.r+1.2&&Math.abs(q.y+S.r-S.g.position.y)<S.r+2){hit=q;break;}}
    if(!hit&&S.t<SNOW.life)continue;
    scene.remove(S.g);snowballs.splice(n,1);
    if(!hit){for(let p=0;p<8;p++)puff(S.g.position.x+rand(-1,1),S.g.position.y,S.g.position.z+rand(-1,1),1,1,1,.5);continue;}
    if(!snowHit(hit,S)){if(S.owner===player)toast(hit.name+' SKYDDADE SIG');}
    else if(S.owner===player&&hit!==player)toast(S.r<SNOW.big?'TRÄFF! '+hit.name+' SNURRAR':hit.name+' BLEV SNÖGUBBE');
  }
}

/* ADVENTSLJUSEN */
function candleGroup(){
  const g=new THREE.Group(),wax=JM(0xf4f0e4),cg=sigBox(.34,1.1,.34),fl=flat(new THREE.ConeGeometry(.16,.4,5));
  for(let n=0;n<LJUS.n;n++){const c=new THREE.Group();sigMesh(c,cg,wax,0,.55,0);sigMesh(c,fl,jFlame,0,1.3,0);g.add(c);}
  g.visible=false;scene.add(g);return g;
}
function lightCandles(k){
  k.ljus=LJUS.time;k.ljusN=LJUS.n;k.ljusHit={};
  if(!k.ljusG)k.ljusG=candleGroup();
  for(let p=0;p<10;p++)puff(k.x+rand(-1,1),k.y+rand(.5,2),k.z+rand(-1,1),1,.75,.3,.5);
  if(k===player){toast('FYRA LJUS TÄNDA!');audioTone(523,784,.2,.05,'triangle');}
}
const candlePos=(k,n,out)=>{const a=clock*3.2+n/LJUS.n*Math.PI*2;out.x=k.x+Math.sin(a)*LJUS.ring;out.z=k.z+Math.cos(a)*LJUS.ring;return out;};
const _jc={x:0,z:0};
function updateCandles(k,dt){
  if(!(k.ljus>0))return;
  k.ljus=Math.max(0,k.ljus-dt);
  if(k.ljus<=0||k.ljusN<=0||k.done){k.ljus=0;k.ljusN=0;return;}
  for(let n=0;n<LJUS.n&&k.ljusN>0;n++){
    if(n>=k.ljusN)break;
    candlePos(k,n,_jc);
    for(const o of karts){
      if(!sigHittable(o,k)||o.rib||(k.ljusHit[o.idx]||-9)>raceTime-LJUS.cool)continue;
      if(!julNear(o,_jc.x,k.y,_jc.z,LJUS.r+1))continue;
      k.ljusHit[o.idx]=raceTime;
      const hit=knock(o,k,LJUS.shove,LJUS.hop,LJUS.keep,LJUS.slow);
      k.ljusN--;
      for(let p=0;p<8;p++)puff(_jc.x+rand(-.6,.6),k.y+rand(.5,1.6),_jc.z+rand(-.6,.6),1,.7,.25,.4);
      if(o===player&&hit)toast('BRÄND PÅ ADVENTSLJUSEN!');
      if(k===player)toast(k.ljusN?k.ljusN+' LJUS KVAR':'ALLA LJUS SLOCKNADE');
      break;
    }
  }
}

/* RISGRYNSGRÖTEN */
function eatGrot(k){
  for(let p=0;p<10;p++)puff(k.x+rand(-.8,.8),k.y+rand(.5,1.8),k.z+rand(-.8,.8),1,.97,.9,.5);
  if(Math.random()<GROT.almond){
    k.boost=Math.max(k.boost,GROT.boost);k.boostLvl=3;k.slow=0;
    pulse(k.x,k.y,k.z,10,.6,0xffd54a);julBurst(k.x,k.y,k.z,14,[[1,.85,.3],[1,.95,.6]]);
    if(k===player){flash('MANDELN!');[784,988,1175,1568].forEach((f,n)=>audioTone(f,f,.12,.05,'triangle',n*.09));}
  }else{
    k.grotFull=GROT.full;k.shield=Math.max(k.shield,GROT.shield*k.shieldMul);k.shieldLvl=1;k.pans=0;k.panHit={};
    if(k===player){toast('PROPPMÄTT. INGEN MANDEL, MEN NÄSTA TRÄFF STUDSAR');audioTone(392,330,.2,.05,'sine');}
  }
}

/* SMÄLLKARAMELLEN */
const crownGeo=flat(new THREE.CylinderGeometry(.55,.5,.4,8,1,true));
function crownOn(o){
  o.crownLap=o.lap;
  if(!o.crownG){o.crownG=new THREE.Mesh(crownGeo,JM([0xffd54a,0xe8303e,0x4fe07a,0x5ab4ff][o.idx%4],{side:THREE.DoubleSide}));scene.add(o.crownG);}
}
function popCracker(k){
  pulse(k.x,k.y,k.z,SMALL.r,.5,0xffd54a);pulse(k.x,k.y,k.z,SMALL.r*.6,.4,0xe8303e);
  julBurst(k.x,k.y,k.z,24,XMAS);crownOn(k);
  let hits=0;
  for(const o of karts){
    if(!sigHittable(o,k)||!julNear(o,k.x,k.y,k.z,SMALL.r))continue;
    if(!knock(o,k,SMALL.shove,SMALL.hop,SMALL.keep,SMALL.slow))continue;
    crownOn(o);hits++;
    if(o===player){toast('PANG! PAPPERSKRONA PÅ');shake=Math.min(1,shake+.25);}
  }
  if(k===player){audioTone(1400,200,.15,.07,'sawtooth');
    toast(hits?'PANG! '+hits+(hits>1?' KRONOR':' KRONA')+' UTDELADE':'PANG! EN KRONA TILL DIG');}
  else if(Math.hypot(player.x-k.x,player.z-k.z)<40)audioTone(1200,200,.12,.04,'sawtooth');
}

/* LUTFISKEN and JULGRANEN: things left on the road */
const julTraps=[];
function julTrap(kind,owner,i,lat,r,life,mesh,dl){
  const p=roadPt(i,lat+(dl||0),0,new THREE.Vector3());mesh.position.copy(p);
  mesh.rotation.y=Math.atan2(fx[i],fz[i]);scene.add(mesh);
  const T={kind,owner,x:p.x,y:p.y,z:p.z,r,t:0,life,g:mesh,hit:{}};julTraps.push(T);return T;
}
function dropLutfisk(k){
  const {i,lat}=julBehind(k,LUTF.back),g=new THREE.Group();
  sigMesh(g,flat(new THREE.CylinderGeometry(LUTF.r,LUTF.r*1.05,.12,12)),JM(0xe6ecd0,{transparent:true,opacity:.85}),0,.08,0);
  const fish=sigMesh(g,jBall,JM(0xf2f0e0),0,.35,0);fish.scale.set(.5,.3,1.4);
  julTrap('lutfisk',k,i,lat,LUTF.r,LUTF.life,g);
  if(k===player){toast('LUTFISK BAKOM DIG. FY.');audioTone(140,90,.3,.05,'sine');}
}
function plantGran(k){
  const {i,lat}=julBehind(k,GRAN.back),g=new THREE.Group();
  sigMesh(g,sigBox(.4,1,.4),JM(0x7a4a2a),0,.5,0);
  for(let n=0;n<3;n++)sigMesh(g,flat(new THREE.ConeGeometry(1.8-n*.45,1.6,7)),jGreen,0,1.5+n*1.1,0);
  sigMesh(g,flat(new THREE.OctahedronGeometry(.4)),JM(0xffd54a,{unlit:true}),0,5.0,0);
  [[.9,1.6,.9,0xd3202f],[-.8,2.4,.7,0x5ab4ff],[.5,3.3,-.6,0xffd54a],[-.6,1.4,-.9,0xffd54a]].forEach(b=>sigMesh(g,jBall,JM(b[3]),b[0],b[1],b[2]).scale.setScalar(.22));
  julTrap('gran',k,i,lat,GRAN.r,GRAN.life,g);
  for(let n=0;n<GRAN.balls;n++){
    const b=new THREE.Mesh(jBall,JM([0xd3202f,0xffd54a,0x5ab4ff][n%3]));b.scale.setScalar(.45);
    const T=julTrap('kula',k,(i-2+n*2+N)%N,clamp(lat+(n-1)*2.4,-HW*.85,HW*.85),GRAN.ballR,GRAN.life,b);T.g.position.y+=.45;
  }
  if(k===player){toast('JULGRANEN STÅR!');audioTone(660,880,.15,.05,'triangle');}
}
function trapHit(T,o){
  if(T.kind==='lutfisk'){
    if(o.warm>0)return false;
    if(blockHit(o))return false;
    o.slick=Math.max(o.slick,LUTF.slick);o.slow=Math.max(o.slow,LUTF.slow);o.drift=0;o.charge=0;
    for(let p=0;p<6;p++)puff(o.x+rand(-1,1),o.y+rand(.5,1.5),o.z+rand(-1,1),.5,.85,.4,.6);
    if(o===player){toast('LUTFISK! INGET GREPP');shake=Math.min(1,shake+.15);}
    return true;
  }
  if(T.kind==='kula'){
    if(blockHit(o))return true;
    o.spun=Math.max(o.spun,GRAN.ballSpin*o.spinResist);o.boost=0;o.drift=0;o.charge=0;
    if(o===player)toast('JULGRANSKULA! SNURR');
    return true;
  }
  const i=o.si;                                          /* the tree: thrown sideways, the tree comes down */
  knock(o,{x:T.x,z:T.z,yaw:Math.atan2(fx[i],fz[i])},GRAN.shove,GRAN.hop,GRAN.keep,GRAN.slow);
  julBurst(T.x,T.y,T.z,18,[[.15,.55,.25],[1,.2,.25],[1,.85,.3]]);
  if(o===player){toast('RAKT IN I JULGRANEN!');shake=Math.min(1,shake+.3);}
  return true;
}
function updateTraps(dt){
  for(let n=julTraps.length-1;n>=0;n--){
    const T=julTraps[n];T.t+=dt;
    if(T.kind==='lutfisk'&&Math.random()<.25)puff(T.x+rand(-2,2),T.y+rand(.3,1.4),T.z+rand(-2,2),.5,.85,.35,.8);
    if(T.kind==='lutfisk')T.g.children[1].scale.y=.3+Math.sin(T.t*9)*.06;   /* it wobbles */
    let gone=T.t>T.life;
    if(!gone)for(const o of karts){
      if(o.parked||o.done||o.rib||o.ghost>0||T.hit[o.idx])continue;
      if(o===T.owner&&T.t<(T.kind==='lutfisk'?LUTF.own:GRAN.own))continue;
      if(!julNear(o,T.x,T.y,T.z,T.r+1))continue;
      T.hit[o.idx]=1;
      if(trapHit(T,o)&&T.kind!=='lutfisk'){gone=true;break;}
    }
    if(gone){scene.remove(T.g);julTraps.splice(n,1);}
  }
}

/* KLOCKAN TRE */
const tvTex=pixTex(48,36,g=>{g.fillStyle='#5a3a22';g.fillRect(0,0,48,36);g.fillStyle='#8ad8ff';g.fillRect(4,4,32,26);
  g.fillStyle='#fff6e0';g.beginPath();g.arc(20,17,9,0,Math.PI*2);g.fill();g.strokeStyle='#2a1a0a';g.lineWidth=2;
  g.beginPath();g.moveTo(20,17);g.lineTo(20,10);g.moveTo(20,17);g.lineTo(26,17);g.stroke();
  g.fillStyle='#d8c8a8';g.fillRect(39,8,5,5);g.fillRect(39,17,5,5);g.fillStyle='#ffd54a';g.font='bold 6px monospace';g.fillText('15:00',6,34);});
function threeOClock(k){
  let hits=0;
  for(const o of karts){
    if(!sigHittable(o,k)||!(o.place<k.place))continue;
    if(blockHit(o))continue;
    o.tv=KLOCKA.time;o.boost=0;o.drift=0;o.charge=0;hits++;
    if(!o.tvG){o.tvG=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.4),psMat({map:tvTex,unlit:true,side:THREE.DoubleSide}));scene.add(o.tvG);}
    if(o===player){flash('KLOCKAN TRE!');toast('ALLA TITTAR PÅ JULENS TECKNADE');}
  }
  if(k===player){[523,659,784,1047].forEach((f,n)=>audioTone(f,f,.14,.05,'triangle',n*.12));
    if(hits)toast(hits+(hits>1?' BILAR TITTAR':' BIL TITTAR')+' PÅ TV');else sigMiss(k,'ALLA HAR REDAN SETT DEN');}
}

/* GLÖGGEN */
function drinkGlogg(k){
  k.boost=Math.max(k.boost,GLOGG.boost);k.boostLvl=Math.max(k.boostLvl,2);k.warm=GLOGG.warm;k.slick=0;k.snowman=0;
  for(let p=0;p<12;p++)puff(k.x+rand(-.8,.8),k.y+rand(.6,2.2),k.z+rand(-.8,.8),.95,.95,1,.7);
  if(k===player){toast('VARM GLÖGG! SKÅL');audioTone(440,660,.18,.05,'sine');}
}

/* what physics reads, the timers, the drawing, the clean-up: called from 37-signature-items.js */
const julTop=k=>(k.snowman>0?SNOW.manTop:1)*(k.grotFull>0?GROT.fullTop:1)*(k.tv>0?KLOCKA.top:1);
const julGrip=k=>k.warm>0?GLOGG.grip:1;
function updateJul(dt){
  for(const k of karts){
    if(k.snowman>0)k.snowman=Math.max(0,k.snowman-dt);
    if(k.grotFull>0)k.grotFull=Math.max(0,k.grotFull-dt);
    if(k.tv>0){k.tv=Math.max(0,k.tv-dt);if(k.tv<=0&&k===player)toast('FILMEN SLUT. KÖR!');}
    if(k.warm>0){k.warm=Math.max(0,k.warm-dt);k.slick=0;if(Math.random()<.15)puff(k.x,k.y+1.6,k.z,.95,.95,1,.5);}
    if(k.crownG&&k.crownLap!==k.lap)k.crownLap=null;
    updateCandles(k,dt);
  }
  updateSnow(dt);updateTraps(dt);
}
function drawJul(){
  for(const k of karts){
    const live=!k.parked;
    if(k.manG){const on=live&&k.snowman>0;k.manG.visible=on;if(on){rideWith(k.manG,k,0,0,-.3);k.manG.rotation.y=k.yaw;}}
    if(k.crownG){const on=live&&k.crownLap!=null&&k.crownLap===k.lap;k.crownG.visible=on;if(on)rideWith(k.crownG,k,-.3,0,2.45);}
    if(k.tvG){const on=live&&k.tv>0;k.tvG.visible=on;
      if(on){rideWith(k.tvG,k,0,0,3.6+Math.sin(clock*3)*.1);k.tvG.rotation.y=Math.atan2(camera.position.x-k.x,camera.position.z-k.z);}}
    if(k.ljusG){const on=live&&k.ljus>0&&k.ljusN>0;k.ljusG.visible=on;
      if(on)k.ljusG.children.forEach((c,n)=>{c.visible=n<k.ljusN;candlePos(k,n,_jc);c.position.set(_jc.x,k.y+.4,_jc.z);});}
  }
}
function clearJul(){
  for(const k of karts){
    k.snowman=0;k.grotFull=0;k.tv=0;k.warm=0;k.ljus=0;k.ljusN=0;k.crownLap=null;
    for(const g of [k.manG,k.crownG,k.tvG,k.ljusG])if(g)g.visible=false;
  }
  for(const S of snowballs)scene.remove(S.g);
  for(const T of julTraps)scene.remove(T.g);
  snowballs.length=0;julTraps.length=0;
}
