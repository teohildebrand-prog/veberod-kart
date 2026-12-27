"use strict";
/* ───────── jul marknad ───────── */
/* The Christmas market (the Christmas pack; Teo 2026-12-27: "a christmas market where you can
   interact with the drivers and buy cosmetics", drive round it in 3D, presents pay, the calendar
   doors give rare things money can't buy). A snowy square you drive round in your own kart, from
   JULMARKNAD in the main menu while it's the season. Eight drivers keep a stall each; stop on the
   gold ring in front of one and they talk and sell you a paint and a part for presents
   (SAVE.julk.n, collected in the races, js/36-julklappar.js). The advent calendar house opens one
   door a day through December, all of them after Christmas Eve, each with a rare paint or part.
   The square is not a stage in STAGES: it is built and driven like the sandbox, with no AI, laps,
   clock, items or fuel, and the main menu puts the chosen stage back. */
const MK={on:false,open:null,hold:null,armed:true,zones:[],t:0};

/* what the drivers sell: a paint and a part each, for presents */
const JM_STALLS=[
  {who:'arne',title:'ARNES HALMBOD',col:'#c8a040',
   sells:[{t:'paint',id:'jm_halm',name:'HALMGUL',color:0xe0b850,price:15},{t:'part',id:'halmbock',name:'HALMBOCKEN',price:30}],
   say:['Halmbockar! Brinner inte, lovar. Nästan inte.','God jul! Traktorn har fått tomteluva i år.','Köp en halmbock, så slipper jag bära hem dem.'],
   thanks:'Tack ska du ha! Kör försiktigt med den, den är torr.'},
  {who:'britta',title:'FARMOR BRITTAS BAGERI',col:'#7a4a2a',
   sells:[{t:'paint',id:'jm_pepparkaka',name:'PEPPARKAKSBRUN',color:0x9a5624,price:15},{t:'part',id:'pkhjarta',name:'PEPPARKAKSHJÄRTAT',price:30}],
   say:['Har du ätit? Du ser hungrig ut. Ta en lussekatt.','Sju sorters kakor, som det ska vara.','Pepparkakorna är nybakade. Rör inte plåten, den är varm.'],
   thanks:'Så fint! Och ta en pepparkaka till vägen.'},
  {who:'cow',title:'MAJROS MJÖLKBAR',col:'#f0ece2',
   sells:[{t:'paint',id:'jm_risgryn',name:'RISGRYNSVIT',color:0xf6f0e0,price:15},{t:'part',id:'bjallror',name:'BJÄLLRORNA',price:30}],
   say:['Muu! Varm mjölk till gröten?','Bjällror låter fint. Jag har en själv.','Muuu. God jul.'],
   thanks:'Muu! (Det betyder tack.)'},
  {who:'teo',title:'TEOS GRANAR',col:'#1f7a3e',
   sells:[{t:'paint',id:'jm_julgron',name:'JULGRÖN',color:0x1f7a3e,price:15},{t:'part',id:'julgran',name:'JULGRANEN',price:35}],
   say:['Färska granar! Nästan inga barr på marken.','En gran på flaket, det är det nya.','Den här granen har jag huggit själv. Nästan.'],
   thanks:'Grym! Glöm inte vattna den.'},
  {who:'amanda',title:'AMANDAS GLÖGG',col:'#6e1f2c',
   sells:[{t:'paint',id:'jm_glogg',name:'GLÖGGRÖD',color:0x8a1428,price:15},{t:'part',id:'krans',name:'JULKRANSEN',price:30}],
   say:['Glögg? Den är alkoholfri, du ska ju köra.','Jag har lagt en karta över alla stånd. Vill du se?','Russin och mandel i? Klart.'],
   thanks:'Tack! Kransen sitter bäst fram.'},
  {who:'bjorn',title:'BJÖRNS SKIDBOD',col:'#3a6ad8',
   sells:[{t:'paint',id:'jm_frost',name:'FROSTBLÅ',color:0x9ac8e8,price:15},{t:'part',id:'renhorn',name:'RENHORNEN',price:35}],
   say:['Jag cyklade hit. I snön. Uppför.','Renhorn ger tio procent mer fart. Typ.','Kall luft är bra för lungorna!'],
   thanks:'Snyggt! Nu ser du ut som en ren.'},
  {who:'mehmet',title:'MEHMETS STJÄRNOR',col:'#e8a020',
   sells:[{t:'paint',id:'jm_guld',name:'GULDSTJÄRNA',color:0xe8c040,price:20},{t:'part',id:'stjarna',name:'STJÄRNAN',price:35}],
   say:['Stjärnor till fönstret, stjärnor till karten!','Mina kompisar har tänt alla lampor här. Alla.','Den lyser hela natten. Batteriet räcker. Tror jag.'],
   thanks:'Toppen! Nu syns du från rymden.'},
  {who:'bodil',title:'BODILS TOMTEBOD',col:'#d3202f',
   sells:[{t:'paint',id:'jm_tomte',name:'TOMTERÖD',color:0xd3202f,price:15},{t:'part',id:'tomteluva',name:'TOMTELUVAN',price:30}],
   say:['[Viftar på svansen och tittar på godiset.]','[Har en tomteluva. Har ätit på den.]','[Skäller glatt åt snön.]'],
   thanks:'[Glad! Mycket glad!]'}];

/* the advent calendar: one door a day, each a rare paint, and a part on the 6th, 12th, 18th and 24th */
const JM_DOORS=[
  ['SNÖVIT',0xf4f8ff],['KANELBRUN',0x8a5a2a],['SAFFRANSGUL',0xf0c020],['LINGONRÖD',0xb0182a],['MARSIPANROSA',0xf0a8b8],
  ['mistel','MISTELN'],['GRANBARR',0x0d4a22],['ISBLÅ',0xbfe0f2],['KNÄCKBRUN',0x6a3a1a],['GLITTERSILVER',0xc8ccd8],
  ['POLKAGRISRÖD',0xe0203a],['lykta','STALLYKTAN'],['LJUSGULD',0xffe08a],['NORRSKENSGRÖN',0x3ae0a0],['MIDVINTERBLÅ',0x1a2a6a],
  ['TOMTEGRÅ',0x8a8a90],['PEPPARMYNTA',0x9ae0c8],['snogubbe','SNÖGUBBEN'],['JULROSRÖD',0xc0304a],['STJÄRNNATT',0x101830],
  ['KOLSVART',0x2a2a2a],['ÄPPELGRÖN',0x7ac83a],['GLÖGGLILA',0x6a2a5a],['tomtesack','TOMTESÄCKEN']];
const jmDoorItem=n=>{const d=JM_DOORS[n-1];return typeof d[1]==='number'?{t:'paint',id:'jk'+n,name:d[0],color:d[1]}:{t:'part',id:d[0],name:d[1]};};
const jmKey=(it,door)=>door?'jkd_'+door:it.id.startsWith('jm_')?it.id:'jm_'+it.id;

/* into the game's own paint and part lists, behind their unlock keys */
for(const S of JM_STALLS)for(const it of S.sells){
  if(it.t==='paint')PAINTS.push({id:it.id,name:it.name,color:it.color,unlock:jmKey(it)});
  else PARTS.push({id:it.id,name:it.name,unlock:jmKey(it)});
}
for(let n=1;n<=24;n++){const it=jmDoorItem(n);
  if(it.t==='paint')PAINTS.push({id:it.id,name:it.name,color:it.color,unlock:jmKey(it,n)});
  else PARTS.push({id:it.id,name:it.name,unlock:jmKey(it,n)});}

/* the twelve Christmas parts on the kart (lean group: back at z -1.25, sides at x ±.62) */
const JM_PART_DRAW={
  halmbock(v,a){const s=jkM(0xe0b850),b=jkM(0xd3202f);a(new THREE.BoxGeometry(.24,.24,.62),s,0,(1.25+0.6),-1.3);
    for(const [x,z] of [[-.08,-1.5],[.08,-1.5],[-.08,-1.1],[.08,-1.1]])a(new THREE.BoxGeometry(.06,.36,.06),s,x,1.6,z);
    a(new THREE.BoxGeometry(.18,.24,.2),s,0,(1.42+0.6),-.98);a(new THREE.BoxGeometry(.26,.26,.05),b,0,(1.25+0.6),-1.3);},
  pkhjarta(v,a){a(new THREE.CylinderGeometry(.03,.03,1.4,4),jkM(0x5a2a14),.6,1.5,-1.25);
    const h=a(new THREE.BoxGeometry(.4,.4,.08),jkM(0xa8622a),.6,2.15,-1.25);h.rotation.z=.785;
    a(new THREE.BoxGeometry(.46,.06,.1),jkM(0xfffaf2),.6,2.15,-1.25).rotation.z=.785;},
  bjallror(v,a){for(const sd of [-1,1])for(let k=0;k<3;k++)a(new THREE.SphereGeometry(.1,6,4),jkM(0xffd54a),sd*.66,.82,.6-k*.5);
    for(const sd of [-1,1])a(new THREE.BoxGeometry(.04,.05,1.3),jkM(0xd3202f),sd*.66,.92,.1);},
  julgran(v,a){const g=jkM(0x1d5a34);a(new THREE.CylinderGeometry(.06,.06,.9,4),jkM(0x4a2a16),0,1.35,-1.35);
    for(let k=0;k<3;k++)a(new THREE.ConeGeometry(.42-k*.11,.45,6),g,0,(1.35+k*.3+0.6),-1.35);
    a(new THREE.BoxGeometry(.12,.12,.04),jkM(0xffd54a,{unlit:true}),0,(2.25+0.6),-1.35);
    for(let k=0;k<5;k++)a(new THREE.SphereGeometry(.05,4,3),jkM([0xff4050,0xffd54a,0x5ab4ff][k%3],{unlit:true}),Math.sin(k*2.4)*.28,1.95+k*.15,-1.35+Math.cos(k*2.4)*.28);},
  krans(v,a){const t=a(new THREE.TorusGeometry(.32,.09,5,10),jkM(0x1f7a3e),0,.9,1.55);
    a(new THREE.BoxGeometry(.16,.16,.06),jkM(0xd3202f),0,.62,1.6);
    for(let k=0;k<4;k++)a(new THREE.SphereGeometry(.05,4,3),jkM(0xd3202f),Math.cos(k*1.57+.8)*.32,.9+Math.sin(k*1.57+.8)*.32,1.6);},
  renhorn(v,a){const b=jkM(0x8a5a2a);for(const sd of [-1,1]){const m=a(new THREE.CylinderGeometry(.04,.05,.7,4),b,sd*.4,1.75,-.55);m.rotation.z=-sd*.4;
    for(let k=0;k<2;k++){const t=a(new THREE.CylinderGeometry(.03,.03,.3,4),b,sd*(.48+k*.08),1.8+k*.18,-.55);t.rotation.z=-sd*1.1;}}},
  stjarna(v,a){a(new THREE.CylinderGeometry(.03,.03,1.6,4),jkM(0xb8c4cc),-.58,1.6,-1.25);
    const s=jkStar(.32);s.position.set(-.58,2.55,-1.25);v.lean.add(s);},
  tomteluva(v,a){a(new THREE.CylinderGeometry(.03,.03,1.2,4),jkM(0x3a3e46),.58,1.45,-1.2);
    const c=a(new THREE.ConeGeometry(.3,.7,8),jkM(0xd3202f),.58,2.2,-1.2);c.rotation.z=-.4;
    a(new THREE.CylinderGeometry(.32,.32,.12,8),jkM(0xf4f8ff),.58,1.9,-1.2);a(new THREE.SphereGeometry(.1,5,4),jkM(0xf4f8ff),.72,2.5,-1.2);},
  mistel(v,a){a(new THREE.CylinderGeometry(.02,.02,1.2,4),jkM(0x3a3e46),0,1.7,.2);
    for(let k=0;k<6;k++){const l=a(new THREE.BoxGeometry(.22,.05,.1),jkM(0x5a9a3a),Math.cos(k)*.1,1.15,.2+Math.sin(k)*.1);l.rotation.y=k;}
    for(let k=0;k<3;k++)a(new THREE.SphereGeometry(.05,4,3),jkM(0xf4f8ff),(k-1)*.07,1.1,.2);},
  lykta(v,a){a(new THREE.CylinderGeometry(.03,.03,1.4,4),jkM(0x2a2a2a),-.6,1.5,-1.25);
    a(new THREE.BoxGeometry(.3,.36,.3),jkM(0xd3202f),-.6,2.3,-1.25);a(new THREE.BoxGeometry(.22,.26,.32),jkM(0xffd070,{unlit:true}),-.6,2.3,-1.25);
    a(new THREE.ConeGeometry(.24,.18,4),jkM(0x2a2a2a),-.6,2.56,-1.25).rotation.y=.785;},
  snogubbe(v,a){const w=jkM(0xf4f8ff);a(new THREE.SphereGeometry(.34,6,5),w,0,(1.2+0.6),-1.4);a(new THREE.SphereGeometry(.24,6,5),w,0,(1.65+0.6),-1.4);
    a(new THREE.SphereGeometry(.17,6,5),w,0,(1.98+0.6),-1.4);a(new THREE.ConeGeometry(.04,.2,4),jkM(0xf08a1c),0,(1.98+0.6),-1.2).rotation.x=Math.PI/2;
    a(new THREE.CylinderGeometry(.14,.14,.2,6),jkM(0x2a2a2a),0,2.8,-1.4);a(new THREE.BoxGeometry(.4,.06,.08),jkM(0xd3202f),0,(1.82+0.6),-1.3);},
  tomtesack(v,a){const s=a(new THREE.SphereGeometry(.42,7,5),jkM(0x8a5a3a),0,(1.25+0.6),-1.4);s.scale.set(1,1.15,.9);
    a(new THREE.CylinderGeometry(.12,.18,.2,6),jkM(0x6a3a1a),0,2.35,-1.4);
    for(let k=0;k<3;k++)a(new THREE.BoxGeometry(.2,.2,.2),jkM([0xd3202f,0x1f7a3e,0xffd54a][k]),(k-1)*.14,(1.92+0.6),-1.4+(k%2)*.08).rotation.y=k;}
};
const jmBasePart=addPart;
addPart=function(v,id){
  const D=JM_PART_DRAW[id];if(!D)return jmBasePart(v,id);
  D(v,(g,m,x,y,z)=>{const e=new THREE.Mesh(flat(g),m);e.position.set(x,y,z);v.lean.add(e);return e;});
};

/* the square: a rounded rectangle of cobbles, stalls round the outside, the tree in the middle */
const MARKET={id:'marknadstorget',name:'JULMARKNADEN',sub:'TORGET',group:'market',event:'jul',hidden:true,
  hw:9, laps:1, modes:['free'],
  sky:[0xa8c4e0,0x34467a], fog:[0xd0dae8,60,320], amb:0x9aa4bc, dif:0xffe6cc,
  road:'julSten', verge:'jul', edge:'jul', ground:'jul', terrain:{size:700,seg:70},
  ctrl:[[-80,1,-46],[0,1,-50],[80,1,-46],[98,1,0],[80,1,46],[0,1,50],[-80,1,46],[-98,1,0]],
  routes:[], stamps:[], stations:[], jumpSpec:[], zones:[],
  hazards:H=>{jkLife(H);}, scenery:()=>jmScenery()};

function jmScenery(){
  gkBegin();
  MK.zones=[];
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  /* the outside of the loop is the side away from the middle */
  const out=(()=>{const a=mainPt(0,20),b=mainPt(0,-20);return Math.hypot(a.x,a.z)>Math.hypot(b.x,b.z)?1:-1;})();
  const ring=(i,lat,col)=>{const q=mainPt(i,lat);const m=new THREE.Mesh(new THREE.RingGeometry(2.4,3.1,20).rotateX(-Math.PI/2),
      psMat({color:col||0xffd54a,unlit:true,transparent:true,opacity:.85,depthWrite:false}));m.position.set(q.x,sy[((i%N)+N)%N]+.08,q.z);world.add(m);
    GK.anim.push(()=>{m.material.uniforms.uOpacity.value=.55+Math.sin(clock*4)*.3;});return {x:q.x,z:q.z,i,m};};
  /* stalls: four along each long side, the driver's kart parked beside, a gold ring to stop on */
  const slots=[];for(const c of [0.07,0.15,0.23,0.31,0.57,0.65,0.73,0.81])slots.push(Math.round(c*N));
  JM_STALLS.forEach((S,n)=>{
    const i=slots[n],q=at(i,out*(HW+7)),g=jkStall(S.title.length>14?S.title.split(' ').slice(-1)[0]:S.title,S.col);
    g.scale.setScalar(1.5);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(out>0?-Math.PI/2:Math.PI/2);world.add(g);
    const ci=CHARS.findIndex(c=>c.id===S.who),C=CHARS[ci];
    if(C){const v=buildKart(C.color,kindOf(C),CARS[ownCar(ci)].id),p=at(i+9,out*(HW+4.5));
      v.root.position.set(p.x,p.y,p.z);v.root.rotation.y=yawAt(i)+(out>0?-Math.PI/2:Math.PI/2)+Math.PI;world.add(v.root);
      GK.anim.push(()=>{v.lean.position.y=Math.abs(Math.sin(clock*2+n))*.12;});}
    const sg=jkBoard([S.title],Math.min(14,S.title.length*.8+2),2.4);const sq=at(i-8,out*(HW+3));sg.position.set(sq.x,sq.y,sq.z);sg.rotation.y=yawAt(i)+Math.PI;world.add(sg);
    MK.zones.push(Object.assign(ring(i,out*(HW-3.2)),{stall:S}));
  });
  /* the advent calendar house at the east end: 24 lit doors, a ring for the calendar */
  {const i=Math.round(.44*N),q=at(i,out*(HW+22)),g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(out>0?-Math.PI/2:Math.PI/2);world.add(g);
    hoorBox(g,22,12,8,jkM(0xd3202f),0,6,0);for(const sd of [-1,1]){const r=hoorBox(g,24,.5,6,jkM(JKC.snow),0,13.6,sd*2.3);r.rotation.x=sd*.6;}
    for(let r=0;r<4;r++)for(let c=0;c<6;c++)hoorBox(g,2.4,2,.2,jkM(r*6+c<new Date().getDate()&&new Date().getMonth()===11||new Date().getMonth()===0?0xffd070:0xf4f0e4,{unlit:true}),-7.5+c*3,2.4+r*2.6,4.05);
    hoorMerge(g);
    const st=jkStar(1.6);st.position.set(0,17,0);g.add(st);GK.anim.push(()=>{st.rotation.y=clock;});
    const sg=sibSign('JULKALENDERN','#7a0e18','#fff6ec',128,16,12,1.6,9,'#ffd54a');sg.position.set(0,12.6,4.2);g.add(sg);
    MK.zones.push(Object.assign(ring(i,out*(HW-3.2),0x5ab4ff),{cal:true}));}
  /* the middle: the big tree, a carousel's worth of lights, spruces and benches */
  {const ty=meshY(0,0);jkSpruces([[0,ty,0,3.6],[-40,ty,-8,1.4],[40,ty,8,1.4],[-30,ty,14,1.1],[30,ty,-14,1.1]]);
    const st=jkStar(2.6);st.position.set(0,ty+25,0);world.add(st);GK.anim.push(()=>{st.rotation.y=clock*.8;});
    const sp=rosInst(flat(new THREE.SphereGeometry(.45,5,4)),psMat({unlit:true}),70,true);
    for(let k=0;k<70;k++){const t=k/70,a=t*6.283*5,r=8.4*(1-t)+.9;sp.put(Math.sin(a)*r,ty+4+t*18,Math.cos(a)*r,0,1,1,1,[0xff4050,0xffd54a,0x4fe07a,0x5ab4ff][k%4]);}
    sp.done();}
  /* lights over the road and houses round the outside */
  for(let i=0;i<N;i+=40){const a=at(i,-(HW+2.6)),b=at(i,HW+2.6);
    for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.16,.2,7,6)),jkM(0x2a2a2a));pole.position.set(p.x,p.y+3.5,p.z);world.add(pole);}
    jkLights({x:a.x,y:a.y+6.8,z:a.z},{x:b.x,y:b.y+6.8,z:b.z},12,1.4);}
  for(let k=0;k<22;k++){const i=Math.round(k/22*N),q=at(i,out*(HW+26+hash2(k,3)*8));
    const g=jkHouse(9+hash2(k,1)*5,5+hash2(k,2)*2,[0xf2ece0,0xf0d8a8,0xe8c8b8,0xf4e4c4][k%4],true);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(out>0?-Math.PI/2:Math.PI/2);world.add(g);}
  jkArch(0,'GOD JUL · JULMARKNADEN');
  jkSnowfall(220);
}

/* in and out */
function enterMarket(){
  bootAudio();CUP=null;cupSetup=false;TT=false;FREE=true;MK.on=true;MK.open=null;MK.armed=false;
  stage=MARKET;buildWorld(MARKET);document.body.classList.add('market');
  startRace();
  for(const it of items){it.cool=1e9;it.mesh.visible=false;}
  jmWallet();
  setTimeout(()=>{if(MK.on)toast('JULMARKNADEN · STANNA PÅ EN GULDRING');},700);
}
function leaveMarket(){
  if(!MK.on)return;
  MK.on=false;MK.open=null;document.body.classList.remove('market');
  document.getElementById('stall').classList.add('hide');
  stage=STAGES[stageSel];buildWorld(stage);placeOnGrid();camInit=false;
}
function jmWallet(){const e=document.getElementById('mkWallet');if(e)e.querySelector('b').textContent=julkSave().n;}

/** after the physics: stop on a ring to open its stall; while one is open the kart stands still */
function updateMarket(dt){
  if(!MK.on||stage!==MARKET)return;
  const k=player;
  if(MK.open){if(MK.hold){k.x=MK.hold.x;k.z=MK.hold.z;}k.vx=k.vz=0;k.speed=0;k.boost=0;return;}
  let near=null,nd=1e9;
  for(const Z of MK.zones){const d=Math.hypot(k.x-Z.x,k.z-Z.z);if(d<nd){nd=d;near=Z;}}
  if(nd>7)MK.armed=true;
  if(!MK.armed||!near||nd>3.4)return;
  const v=Math.hypot(k.vx,k.vz);if(v>9)return;
  MK.armed=false;MK.hold={x:k.x,z:k.z};
  jmOpen(near);
}

/* the stall sheet: the driver's line, what they sell, the wallet; the calendar's 24 doors */
const jmEl=id=>document.getElementById(id);
function jmOpen(Z){
  MK.open=Z;ping(700,980,.05);
  const sh=jmEl('stall');sh.classList.remove('hide');
  if(Z.cal)jmCalendar();else jmStall(Z.stall,null);
}
function jmClose(){MK.open=null;MK.hold=null;jmEl('stall').classList.add('hide');jmWallet();}
function jmOwned(key){return !!SAVE.unlock[key];}
function jmWorn(it){return it.t==='paint'?paintSel===it.id:SAVE.part===it.id;}
function jmWear(it){
  if(it.t==='paint'){paintSel=it.id;SAVE.paint=it.id;}else{SAVE.part=it.id;}
  writeSave();showRig();
}
function jmStall(S,said){
  const C=CHARS.find(c=>c.id===S.who);
  jmEl('stTitle').textContent=S.title;
  jmEl('stWho').textContent=(C?C.name:'')+' · DU HAR '+julkSave().n+' JULKLAPPAR';
  jmEl('stSay').textContent='”'+(said||S.say[(Math.random()*S.say.length)|0])+'”';
  jmEl('stItems').innerHTML=S.sells.map((it,j)=>{const key=jmKey(it),own=jmOwned(key),worn=own&&jmWorn(it);
    return '<div class="stItem"><span class="stSw" style="'+(it.t==='paint'?'background:#'+it.color.toString(16).padStart(6,'0'):'')+'">'+(it.t==='part'?'★':'')+'</span>'+
      '<span class="stNm">'+it.name+'<small>'+(it.t==='paint'?'LACK':'DEL PÅ KARTEN')+'</small></span>'+
      '<button class="alt" data-j="'+j+'"'+(worn?' disabled':'')+'>'+(worn?'PÅ':own?'ANVÄND':'KÖP · '+it.price)+'</button></div>';}).join('');
  jmEl('stItems').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    const it=S.sells[+b.dataset.j],key=jmKey(it),J=julkSave();
    if(jmOwned(key)){jmWear(it);ping(700,980,.05);jmStall(S,jmEl('stSay').textContent.slice(1,-1));return;}
    if(J.n<it.price){ping(220,160,.08);jmStall(S,'Du har bara '+J.n+' julklappar. Kör ett lopp och plocka fler!');return;}
    J.n-=it.price;SAVE.unlock[key]=true;jmWear(it);klonk();
    if(typeof jkBells==='function')jkBells(1);
    jmStall(S,S.thanks);jmWallet();
  }));
}
/** which doors may open: in December up to today's date, all of them after Christmas Eve */
function jmDoorOpenable(n,d){d=d||new Date();const m=d.getMonth(),day=d.getDate();return m===0||(m===11&&(day>=n||day>24));}
function jmCalendar(msg){
  const J=julkSave();J.doors=J.doors||{};
  jmEl('stTitle').textContent='JULKALENDERN';
  jmEl('stWho').textContent='EN LUCKA OM DAGEN · SÄLLSYNTA SAKER SOM INTE GÅR ATT KÖPA';
  jmEl('stSay').textContent=msg||'”Lucka för lucka fram till julafton.”';
  jmEl('stItems').innerHTML='<div class="jmDoors">'+Array.from({length:24},(_,k)=>{const n=k+1,open=!!J.doors[n],can=jmDoorOpenable(n);
    return '<button class="jmDoor'+(open?' open':can?' ready':'')+'" data-n="'+n+'"'+(!open&&!can?' disabled':'')+'>'+n+'</button>';}).join('')+'</div>';
  jmEl('stItems').querySelectorAll('.jmDoor').forEach(b=>b.addEventListener('click',()=>{
    const n=+b.dataset.n,it=jmDoorItem(n);
    if(!J.doors[n]){if(!jmDoorOpenable(n))return;J.doors[n]=true;SAVE.unlock[jmKey(it,n)]=true;writeSave();klonk();if(typeof jkBells==='function')jkBells(1);}
    else jmWear(it);
    jmCalendar('Lucka '+n+': '+it.name+(it.t==='paint'?'-LACK':'')+(J.doors[n]?' · TRYCK IGEN FÖR ATT ANVÄNDA':''));
  }));
}

/* the menu button, only in the season; the main menu leaves the square */
{const b=document.getElementById('btnMarket');
  if(b){b.hidden=!julOn();b.addEventListener('click',()=>enterMarket());}
  const g=document.getElementById('btnStallGo');if(g)g.addEventListener('click',()=>{ping(700,980,.05);jmClose();});}
