"use strict";
/* ───────── Kärnan Jackpott ───────── */
/* SKÅNE 99999!! WINNER CUP, round 1: Helsingborg by night, run through the gacha machine.
   A fictional Helsingborg, not a street map. Three laps: along the neon harbour boulevard with
   the Sound and the far shore's lights to the south, round the harbour bend and up the long
   climb past the terraces, onto the jade-and-gold plaza that loops round Kärnan, the old keep,
   whose face is now one enormous slot machine stuck on 7-7-7, then down Jackpottbacken with a
   jump over the terrace wall and back to the quay. A gold dragon circles the tower, temples
   float overhead and the numbers never stop. KUNGSTRAPPAN, the grand stairs, climbs straight
   up through the terraces on a red carpet: shorter, but the steps shake the kart and slow it.
   MYNTET, a giant gold coin, rolls across the boulevard. */
const KAR_SC=1.45;
const KAR={sec:{quay:0,bend:141,climb:197,plaza:418,down:514,jump:566,west:608},coin:111,anim:null};
const karSea=(x,z)=>smooth(250,268,z);                     /* 0 on land, 1 out in the Sound */
GROUND.karnan={cell:26,stripe:0.9,verge:0x6a5a72,cols:[0x5a4a66,0x625270,0x54445e,0x6a5a76,0x4a6a52,0x5a4a6a]};

STAGES.push({ id:'karnan', group:'winner', name:'HELSINGBORG', sub:'KÄRNAN JACKPOTT', event:'gacha',
  order:30, modes:['race','tt','free','cup'],
  tag:'Kärnan har blivit en enarmad bandit som alltid visar 7-7-7. Kör längs neonkajen, uppför till tornet och ner för Jackpottbacken. Varje varv är en vinst. Det säger i alla fall skylten.',
  view:{i:436,lat:-4,h:6,to:{i:470,lat:18,h:14},fov:62},
  hw:8.6, bars:[0.85,0.6,0.85], laps:3, moon:true,
  blurb:'Helsingborg after dark, every surface gold. The neon harbour boulevard runs beside the Sound, then the road climbs past the lit terraces to a jade-and-gold plaza that loops round Kärnan, the old keep, now a slot machine three storeys tall, stuck on 7-7-7. Jackpottbacken drops back to the quay over a terrace wall. Kungstrappan, the grand stairs, cuts straight up through the terraces on a red carpet: shorter, but the steps shake you and slow you down. Mind the giant gold coin on the boulevard.',
  role:'Kajen och myntet, en lång stigning, torgslingan runt tornet och hoppet ner för Jackpottbacken.',
  sky:[0xff5ac8,0x1a0640], fog:[0x6a2a8a,80,500], amb:0x5a4a7a, dif:0xffc8f0,
  road:'winner', verge:'winner', edge:'winner', ground:'karnan', terrain:{size:1200,seg:110},
  shore:(x,z)=>-6*karSea(x,z),
  land:(x,z,out)=>{if(karSea(x,z)>.5)out.setHex(0x2a1a4a);},
  zones:[[420,510,'gkSten']],
  jumpSpec:[{at:566,h:3.0,drop:2.4,up:12,dn:7,rec:18}],
  stations:[[0.1,1],[0.86,-1]],
  ctrl:[[-261,2,218],[-116,2,229],[29,2,232],[160,2,220],[254,3,177],[297,5,104],[350,7,50],[392,9,-12],[382,12,-78],
        [322,15,-124],[249,17,-134],[186,20,-151],[110,23,-171],[80,25,-232],[36,26,-297],[-29,26,-307],[-80,25,-268],[-87,24,-203],
        [-80,20,-138],[-102,14,-65],[-138,9,7],[-196,5,65],[-276,3,102],[-331,2,152],[-319,2,203]],
  routes:[
    {id:'trappan',name:'KUNGSTRAPPAN',a:196,b:408,hw:5.5,side:-1,lead:12,leadLat:9,mid:[[0.5,0]],surface:'gkTrapp',tex:'gkTrapp',risk:0.3,
     blurb:'The grand stairs straight up through the terraces, on a red carpet between gold balustrades. Much shorter than the road round, but the steps shake the kart and take the speed off it.'}],
  stamps:[
    {id:'kar1',dish:'Bubbelte',ini:'B',kind:'intro',route:'main',i:137,lat:-6.2,
     hint:'Vid tebaren på kajen, innan vägen svänger upp.',
     story:'Sweet milk tea shaken with ice and served over chewy tapioca pearls, drunk through a straw as wide as a finger. The stand on the boulevard has a queue at any hour and a sign that promises a free cup for every ten, and nobody has ever seen anyone get the free one.'},
    {id:'kar2',dish:'Prinsesstårta',ini:'P',kind:'route',route:'trappan',f:0.55,lat:0,
     hint:'Halvvägs uppför den röda mattan.',
     story:'Layers of sponge, raspberry jam, vanilla custard and a dome of whipped cream, all wrapped in bright green marzipan with a pink rose on top. A cake for royalty, so it waits halfway up the royal stairs, on a gold plate with a VIP sign that says do not touch.'},
    {id:'kar3',dish:'Lyckokaka',ini:'L',kind:'air',route:'main',jump:0,after:5,lat:0,air:2.9,
     hint:'Lyckan finns högt över terrassmuren.',
     story:'A crisp folded biscuit with a paper fortune inside. Every one on the slot-machine plaza says the same thing: Du kommer att vinna stort. It is printed in gold, in nine languages, and it has never once been right.'}],
  postcard:{draw:(g,w,h)=>karnanPostcard(g,w,h),caption:'Vi vann! Enligt skylten.'},
  aiLook:0.8,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsKarnan(H), scenery:()=>sceneryKarnan()
});

function sceneryKarnan(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||karSea(x,z)>.2)return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=KAR.sec,TR=ALTS.find(r=>r.id==='trappan');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}
  /* the tower: the middle of the plaza loop */
  let tx=0,tz=0;for(let i=429;i<504;i++){tx+=sx[i];tz+=sz[i];}tx/=75;tz/=75;
  const ty=sy[467];res(tx,tz,30);
  KAR.anim={tower:{x:tx,z:tz,y:ty}};

  /* the Sound: dark water, gold glints, the far shore's lights and a castle in silhouette */
  {const W=2400,g=new THREE.PlaneGeometry(W,900,60,20).rotateX(-Math.PI/2);
    const sea=new THREE.Mesh(g,psMat({color:0x2a1a5a,unlit:true}));sea.position.set(0,-1.2,700);world.add(sea);
    const gm=gkM(0xffd86a,{unlit:true,transparent:true,opacity:.7,depthWrite:false});
    for(let n=0;n<90;n++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2+H(n,1)*5,.3).rotateX(-Math.PI/2),gm);
      m.position.set(-500+H(n,2)*1000,-1.1,275+H(n,3)*360);world.add(m);const ph=H(n,4)*6;GK.anim.push(()=>{m.visible=Math.sin(clock*2+ph)>-.3;});}
    const far=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),psMat({}),80,true);
    for(let n=0;n<70;n++){const x=-900+n*26+H(n,5)*10;far.put(x,-1,900+H(n,6)*40,0,18,6+H(n,7)*22,14,[0x3a2a6a,0x4a3478,0x2e2258][n%3]);}
    far.done();
    const lights=rosInst(flat(new THREE.BoxGeometry(1.4,1.4,.2)),gkM(0xffe08a,{unlit:true}),300);
    for(let n=0;n<300;n++)lights.put(-900+H(n,8)*1800,2+H(n,9)*24,888+H(n,10)*10,0);
    lights.done();
    /* a castle on the far shore, as a dark shape with lit windows (no particular castle) */
    const c=new THREE.Group();c.position.set(160,-1,880);world.add(c);const cm=gkM(0x2a1e50);
    hoorBox(c,90,22,40,cm,0,11,0);for(const [x,z] of [[-45,-20],[45,-20],[-45,20],[45,20]])hoorBox(c,14,38,14,cm,x,19,z);
    hoorBox(c,10,58,10,cm,0,29,0);hoorMerge(c);
  }

  /* the harbour boulevard: neon shopfronts inland, lantern strings over the road, cherry trees */
  {const shops=[['LYCKOHALLEN','#ff4ad8'],['DRAGNING 24H','#4af0ff'],['GULDDRAKEN','#f2c430'],['VIP-LOUNGE 15','#b070ff'],['MYNTBANKEN','#ffd86a'],['SSR-BAREN','#ff6a3a']];
    let n=0;
    for(let i=12;i<S.bend;i+=19){const q=at(i,-(HW+17));if(!free(q.x,q.z,12))continue;
      const [nm,col]=shops[n++%shops.length],g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+Math.PI/2;world.add(g);
      const h=10+H(i,1)*10;
      hoorBox(g,14,h,10,gkM([0x3a2a5a,0x4a2a4a,0x2a2a4a][n%3]),0,h/2,0);
      hoorBox(g,12,3,.2,gkM(0xffe8c0,{unlit:true}),0,1.8,5.05);                              /* the lit shop window */
      for(let f=1;f<h/4;f++)for(let w=-1;w<=1;w++)if(H(i+f,w)>.35)hoorBox(g,2,1.4,.2,gkM(H(f,w+i)>.5?0xffd0a0:0xff9ad8,{unlit:true}),w*4,3+f*3.6,5.05);
      const aw=hoorBox(g,14,.2,3,gkM(GKC.red),0,3.9,6.2);aw.rotation.x=.25;
      hoorMerge(g);
      const t=sibSign(nm,'#1a0a2a',col,128,14,10,1.3,8,col);t.position.set(0,5.6,5.2);g.add(t);
      const nl=new THREE.Mesh(new THREE.PlaneGeometry(10.4,.16),gkM(parseInt(col.slice(1),16),{unlit:true}));nl.position.set(0,4.8,5.25);g.add(nl);
      res(q.x,q.z,10);
    }
    /* lantern strings over the road between gold poles */
    for(let i=20;i<S.bend;i+=24){const a=at(i,-(HW+3.4)),b=at(i,HW+3.4);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.2,.26,8,6)),gkM(GKC.gold));pole.position.set(p.x,p.y+4,p.z);world.add(pole);}
      gkLanterns({x:a.x,y:a.y+7.6,z:a.z},{x:b.x,y:b.y+7.6,z:b.z},6,1.8);}
    /* the quay side: cherry trees in planters, bollards, a gold rail along the water */
    const tr=[];for(let i=8;i<S.bend+20;i+=9){const q=at(i,HW+7+H(i,2)*3);if(free(q.x,q.z,5)){tr.push([q.x,q.y,q.z,.9+H(i,3)*.4]);res(q.x,q.z,3);}}
    for(let i=S.west+20;i<N;i+=11){const q=at(i,(i%22?1:-1)*(HW+8));if(free(q.x,q.z,5)){tr.push([q.x,q.y,q.z,.8+H(i,4)*.4]);res(q.x,q.z,3);}}
    gkCherries(tr);
    const quay=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),gkM(0x6a5a72),60);
    for(let x=-600;x<600;x+=20)quay.put(x,-2,258,0,20,4,8);quay.done();
    const rail=rosInst(flat(new THREE.BoxGeometry(20,.2,.2)),gkM(GKC.gold),60);for(let x=-600;x<600;x+=20)rail.put(x,2.8,255,0);rail.done();
    /* a docked gold junk, sails up */
    const jx=-60,jz=300,jg=new THREE.Group();jg.position.set(jx,-1,jz);world.add(jg);
    hoorBox(jg,40,6,10,gkM(0x5a2a1a),0,2,0);hoorBox(jg,10,6,9,gkM(0x5a2a1a),-17,6,0);hoorBox(jg,42,.6,10.6,gkM(GKC.gold),0,5.2,0);
    for(const [x,h] of [[-8,24],[8,20]]){hoorBox(jg,.6,h,.6,gkM(0x3a1a0a),x,5+h/2,0);
      for(let k=0;k<5;k++)hoorBox(jg,.3,h*.16,h*.6-k,gkM(k%2?GKC.red:0xd84a2a),x+.4,8+k*h*.17,0);}
    hoorMerge(jg);
  }

  /* the terraces: red-roofed houses stepping up the slope, lit windows, gold billboards */
  {const houses=[];
    for(let n=0;n<70;n++){
      const x=-160+H(n,11)*440,z=-200+H(n,12)*380;
      if(!free(x,z,14))continue;
      const g=new THREE.Group(),y=meshY(x,z);g.position.set(x,y,z);g.rotation.y=Math.round(H(n,13)*4)*Math.PI/2;world.add(g);
      const w=8+H(n,14)*8,h=6+H(n,15)*8;
      hoorBox(g,w,h,w*.8,gkM([0x6a3a4a,0x7a4a5a,0x5a3a5a,0x8a5a4a][n%4]),0,h/2,0);
      const roof=hoorBox(g,w*1.25,.5,w*1.05,gkM(GKC.red),0,h+.25,0);
      for(const sd of [-1,1])hoorBox(g,.6,.8,.6,gkM(GKC.gold),sd*w*.62,h+.6,w*.5).rotation.z=sd*.5;
      for(let f=0;f<h/3.4-1;f++)for(const sd of [-1,1])hoorBox(g,1.4,1.2,.2,gkM(H(n,f+sd)>.4?0xffd8a0:0x2a1a3a,{unlit:true}),sd*w*.25,2.4+f*3.4,w*.4+.05);
      hoorMerge(g);res(x,z,w*.7);houses.push([x,y,z]);
    }
    const boards=[['+99999 KRAFT!'],['+500% ERFARENHET!'],['+300% FYND!'],['EVIG VIP-STATUS!'],['HÄMTA NU!»'],['LEGENDARISK','HELSINGBORG']];
    let b=0;
    for(const i of [38,94,178,225,300,533,589,645]){const sd=i%3?1:-1,q=at(i,sd*(HW+14));if(!free(q.x,q.z,9))continue;
      const B=gkBoard(boards[b++%boards.length],12,4.2);B.position.set(q.x,q.y,q.z);B.rotation.y=yawAt(i)+Math.PI+sd*.5;world.add(B);res(q.x,q.z,7);}
  }

  /* Kungstrappan: white steps, gold balustrades, lantern posts, a VIP rope at the top */
  if(TR){
    const bal=rosInst(flat(new THREE.BoxGeometry(.5,1.2,2.8)).translate(0,.6,0),gkM(GKC.gold),TR.n*2);
    const post=rosInst(flat(new THREE.BoxGeometry(.5,3.4,.5)).translate(0,1.7,0),gkM(GKC.red),TR.n);
    const lamp=rosInst(flat(new THREE.SphereGeometry(.5,6,5)),gkM(0xff4a3a,{unlit:true}),TR.n);
    for(let j=COMMIT+4;j<TR.n-MERGE-4;j+=1)for(const sd of [-1,1]){
      const l=sd*(TR.hw+.9),x=TR.X[j]+TR.RX[j]*l,z=TR.Z[j]+TR.RZ[j]*l,yw=Math.atan2(TR.FX[j],TR.FZ[j]);
      {const i=nearestGlobal(x,z);if(Math.abs((x-sx[i])*rx[i]+(z-sz[i])*rz[i])<HW+1)continue;}         /* not out on the road at the ends */
      bal.put(x,TR.Y[j]-.1,z,yw);
      if(j%6===0){post.put(x,TR.Y[j],z,yw);lamp.put(x,TR.Y[j]+3.8,z,0);}
    }
    bal.done();post.done();lamp.done();
    const j0=COMMIT+3,q={x:TR.X[j0],z:TR.Z[j0]},g=gkBoard(['KUNGSTRAPPAN','ENDAST VIP'],8,2.6,{top:'#7a1018',bot:'#3a0a20'});
    g.position.set(q.x-TR.RX[j0]*(TR.hw+3),TR.Y[j0],q.z-TR.RZ[j0]*(TR.hw+3));g.rotation.y=Math.atan2(TR.FX[j0],TR.FZ[j0])+Math.PI+.6;world.add(g);
  }

  /* Kärnan: the keep, its face one giant slot machine on 7-7-7, a crown and the VIP badge */
  {const g=new THREE.Group();g.position.set(tx,ty-1,tz);g.scale.set(1.15,1.35,1.15);world.add(g);
    const brick=psMat({map:pixTex(16,16,c=>{c.fillStyle='#8a5a4a';c.fillRect(0,0,16,16);c.fillStyle='#6a4038';
      for(let y=0;y<16;y+=4){c.fillRect(0,y,16,1);for(let x=(y%8?0:4);x<16;x+=8)c.fillRect(x,y,1,4);}})});
    hoorBox(g,18,40,18,brick,0,20,0);hoorBox(g,20,1.2,20,gkM(GKC.gold),0,40.6,0);
    for(const [x,z] of [[-9,-9],[9,-9],[-9,9],[9,9]])hoorBox(g,3.2,3.4,3.2,brick,x,42.6,z);
    for(let k=0;k<6;k++)hoorBox(g,1.4,3,.3,gkM(GKC.gold),-7.5+k*3,44.6,0).rotation.z=.2*(k%2?1:-1);   /* the crown's points */
    hoorMerge(g);
    /* the slot machine on all four faces */
    for(let f=0;f<4;f++){const s=gkSlot(3.2);s.rotation.y=f*Math.PI/2;
      s.position.set(Math.sin(f*Math.PI/2)*9.4,8,Math.cos(f*Math.PI/2)*9.4);g.add(s);}
    const badge=new THREE.Mesh(new THREE.PlaneGeometry(14,14),psMat({map:gkBadgeTex(),unlit:true,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
    badge.position.set(0,56,0);g.add(badge);GK.anim.push(()=>{badge.rotation.y=clock*.6;});
    /* searchlights sweeping the sky from the crown */
    for(let k=0;k<3;k++){const beam=new THREE.Mesh(new THREE.CylinderGeometry(.4,6,160,6,1,true).translate(0,80,0),
        psMat({color:[0xff4ad8,0x4af0ff,0xf2c430][k],unlit:true,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));
      beam.position.y=44;g.add(beam);GK.anim.push(()=>{beam.rotation.set(.5+Math.sin(clock*.4+k)*.25,0,Math.sin(clock*.3+k*2.1)*.6);});}
    /* the dragon round the tower and the temples floating over the city */
    gkDragon(t=>({x:tx+Math.cos(t*6.283)*62,y:ty+48+Math.sin(t*12.566)*8,z:tz+Math.sin(t*6.283)*62}),1.5,46);
    for(let n=0;n<5;n++){const a=n*1.26+.4,r=140+n*30,ix=tx+Math.cos(a)*r,iz=tz-60+Math.sin(a)*r*.6;
      const I=gkIsland(14+n*2,n%2===0);I.position.set(ix,ty+70+n*12,iz);world.add(I);
      const P=gkPagoda(2+(n%3),12);P.position.set(0,1,0);I.add(P);const ph=n;GK.anim.push(()=>{I.position.y=ty+70+n*12+Math.sin(clock*.5+ph)*2;});}
    gkClock(120,tx,ty+90,tz-260,0);
    /* the plaza: slot machines, gold heaps, crystals, cherry blossom */
    const pl=[],gold=[],cry=[];
    for(let n=0;n<16;n++){const a=n/16*6.283,x=tx+Math.cos(a)*24,z=tz+Math.sin(a)*24;
      if(latAt(x,z)<HW+2.5)continue;                                      /* the road wraps close round the plaza */
      if(n%2){const s=gkSlot(1);s.position.set(x,meshY(x,z),z);s.rotation.y=Math.atan2(tx-x,tz-z)+Math.PI;world.add(s);}
      else if(n%4)gold.push([x,meshY(x,z),z,1.4]);else pl.push([x,meshY(x,z),z,1.1]);}
    for(let i=422;i<508;i+=10){const q=at(i,HW+9);if(free(q.x,q.z,4))cry.push([q.x,q.y,q.z,1.8+H(i,9)]);}
    gkCherries(pl);gkGold(gold);gkCrystals(cry);
    for(const i of [424,469])gkArch(i,i===424?'KÄRNAN · JACKPOTT':'★ 7 ★ 7 ★ 7 ★');
  }

  /* Jackpottbacken: the terrace wall under the jump, a gold heap below, the west sweep */
  {const J=JUMPS[0];
    if(J){for(const sd of [-1,1]){const q=at(J.at+2,sd*(HW+5));const g=gkBoard([sd>0?'HOPPA!':'x10 DRAG!'],6,2.2);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(J.at)+Math.PI;world.add(g);res(q.x,q.z,5);}
      const gp=[];for(let k=0;k<6;k++){const q=at(J.at+10+k*3,(k%2?1:-1)*(HW+7));if(free(q.x,q.z,4))gp.push([q.x,q.y,q.z,1.2]);}gkGold(gp);}
    const cr=[];for(let i=S.west;i<N-20;i+=14){const q=at(i,(i%28?-1:1)*(HW+10));if(free(q.x,q.z,5)){cr.push([q.x,q.y,q.z,1.4+H(i,5)]);res(q.x,q.z,3);}}
    gkCrystals(cr);
  }
  gkArch(24);
  gkPops(10);
  gkBolts(8,tx,tz,300,140);
}

function hazardsKarnan(H){
  gkLife(H);
  /* MYNTET: a gold coin the size of a house rolls across the boulevard, one way, then back */
  const coin=new THREE.Group(),C=new THREE.Group();coin.add(C);
  const face=psMat({map:pixTex(32,32,g=>{g.fillStyle='#f2c430';g.fillRect(0,0,32,32);g.fillStyle='#b8861a';g.beginPath();g.arc(16,16,13,0,7);g.fill();
    g.fillStyle='#ffe08a';g.beginPath();g.arc(16,16,11,0,7);g.fill();g.fillStyle='#b8861a';g.font='bold 12px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('99',16,17);})});
  const cy=new THREE.Mesh(flat(new THREE.CylinderGeometry(3.4,3.4,1.1,16)),[gkM(GKC.dgold),face,face]);
  cy.rotation.x=Math.PI/2;C.add(cy);
  gkRoller(H,{id:'myntet',i:KAR.coin,R:3.4,mesh:coin,period:9,phase:2,warn:1.3,cross:2.6,span:HW+9,push:7.5,slow:.4,hop:3.2,face:0,
    say:'MYNTET! +0 KRAFT',spin:(m,v,dir)=>{C.rotation.z=-dir*v*2*(HW+9)/3.4;}});
}

function karnanPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1a0640');gr.addColorStop(.6,'#ff5ac8');g.fillStyle=gr;g.fillRect(0,0,w,h);
  R('#fff6c0',150,10,14,14);                                                                     /* the moon */
  /* Kärnan: the keep with its slot machine face, 7 7 7 */
  R('#8a5a4a',70,24,44,66);R('#f2c430',66,20,52,5);for(let k=0;k<5;k++)R('#f2c430',68+k*11,14,4,7);
  R('#d8202a',74,40,36,26);R('#1a0a2a',77,46,30,12);for(let k=0;k<3;k++){R('#fff6e0',79+k*10,47,8,10);g.fillStyle='#d8202a';g.font='bold 9px monospace';g.fillText('7',81+k*10,56);}
  /* the dragon's coil */
  g.strokeStyle='#f2c430';g.lineWidth=4;g.beginPath();g.moveTo(10,60);g.bezierCurveTo(40,20,140,90,175,40);g.stroke();
  R('#f2c430',170,34,10,8);R('#ff3030',176,36,2,2);
  /* the quay and the gang on it: Sälla-San on her pillow, everyone holding a trophy that says 1 */
  R('#3a2a48',0,92,w,28);R('#f2c430',0,92,w,2);
  for(let k=0;k<5;k++){const x=18+k*30;R(['#d8362a','#2f62d8','#6e1f2c','#f2d36b','#3ac89a'][k],x,98,10,12);R('#e8bc98',x+1,90,8,8);R('#f2c430',x+3,84,4,6);}
  R('#f0f0f8',160,100,22,8);R('#3ac89a',165,86,10,14);R('#f2c430',164,82,12,4);                     /* Sälla-San */
  g.fillStyle='#fff6c0';g.font='italic 900 12px sans-serif';g.fillText('+99999!',8,16);
}
