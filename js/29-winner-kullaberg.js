"use strict";
/* ───────── Kullaberg Legendary ───────── */
/* SKÅNE 99999!! WINNER CUP, round 2: Kullaberg as a legendary-tier gacha banner. A fictional
   headland, not a map. Three laps: west along the heath under a pink sky, round the tip past the
   lighthouse, whose beam now sweeps "+500% EXP!" over three gold plates in the road (drive over
   one while it is lit for a boost), up the cliff road along the sea, round the northern bluff
   where gold lightning strikes marked rings in the road, and down the east side over the crag.
   Temples float over the sea with waterfalls running off them. GRUVGÅNGEN, the old mine
   tunnel through the hill, is shut by the gold vault door of Skattkammaren: a shot opens it. */
const KUL={pads:[273,289,304],strike:466,beam:null,lh:null};
GROUND.kullaberg={cell:30,stripe:0.7,verge:0x7a6a5a,cols:[0x6a8a4a,0x7a6a8a,0x5a7a42,0x6e8a4e,0x627a46,0x8a7a9a,0x58703e]};
/** 1 out over the sea, 0 on the headland: beyond the outer side of the road, but never south of it */
function kulSea(x,z){
  if(z>150&&x>-380)return 0;
  const i=nearestGlobal(x,z),l=(x-sx[i])*rx[i]+(z-sz[i])*rz[i];      /* inside the lap is +, the sea side - */
  return l>0?0:smooth(HW+38,HW+70,-l);
}

STAGES.push({ id:'kullaberg', group:'winner', name:'KULLABERG', sub:'LEGENDARY', event:'gacha',
  order:31, modes:['race','tt','free','cup'],
  tag:'Fyren skjuter +500% ERFARENHET över vägen och blixtarna slår ner i guld. Klippvägen runt udden, tempel som svävar över havet och en hemlig gruvgång bakom ett valv.',
  view:{i:252,lat:-6,h:6,to:{i:289,lat:2,h:4},fov:62},
  hw:8.4, bars:[0.75,0.8,0.8], laps:3,
  blurb:'Kullaberg as a legendary banner. The road crosses the heath under a pink sky, rounds the tip past the lighthouse, whose beam now sweeps +500% EXP across three gold plates in the road (drive over one while it shines for a boost), climbs the cliff road above the sea and rounds the northern bluff, where gold lightning strikes marked rings in the tarmac. Temples float over the water with waterfalls pouring off them. Gruvgången, the old mine tunnel through the hill, is shut by the vault door of Skattkammaren: shoot it open.',
  role:'Fyrens boostplattor, klippvägen, blixtarna på udden och en gruvgång bakom ett valv.',
  sky:[0xffa0e0,0x3a1470], fog:[0xc888d8,110,620], amb:0x6a5a8a, dif:0xffe6f0,
  road:'winner', verge:'winner', edge:'winner', ground:'kullaberg', terrain:{size:1300,seg:120},
  mod:(x,z,t)=>{const s=kulSea(x,z);if(!s)return 0;const i=nearestGlobal(x,z);return -s*t*(sy[i]+rolls(x,z)+6);},
  land:(x,z,out)=>{const s=kulSea(x,z);if(s>.6)out.setHex(0x3a4ab0);else if(s>.05)out.setHex(0x8a7a6a);},
  jumpSpec:[{at:608,h:2.8,drop:2.2,up:12,dn:7,rec:16}],
  stations:[[0.08,-1],[0.9,-1]],
  ctrl:[[155,12,186],[0,14,198],[-155,18,186],[-294,22,147],[-388,26,78],[-434,28,0],[-406,30,-85],[-326,34,-140],
        [-217,38,-155],[-124,36,-127],[-70,33,-215],[0,30,-292],[92,27,-296],[172,23,-232],[248,18,-124],[294,15,-31],
        [287,13,62],[232,12,147]],
  routes:[
    {id:'gruvan',name:'GRUVGÅNGEN',a:389,b:566,hw:5.5,side:1,lead:12,leadLat:9,mouth:20,mid:[[0.35,-12],[0.65,-12]],surface:'road',tex:'gkSten',risk:0.35,
     hidden:true,shoot:true,blockMesh:(R,j)=>kulVault(R,j),blockAnim:(B,d)=>kulVaultAnim(B,d),
     blurb:'The old mine tunnel straight through the hill, under the bluff. The gold vault door of Skattkammaren is shut: shoot it open.'}],
  stamps:[
    {id:'kul1',dish:'Mochi',ini:'M',kind:'intro',route:'main',i:92,lat:-6.2,
     hint:'Vid tempelståndet på ljungen.',
     story:'Soft rice cakes pounded until they stretch, filled with sweet red bean paste and dusted with starch so they do not stick to your fingers. The stall on the heath sells them in boxes of five, one of each rarity, and the rarest one tastes exactly like the others.'},
    {id:'kul2',dish:'Hummer',ini:'H',kind:'route',route:'gruvan',f:0.55,lat:0,
     hint:'Längst in i skattkammaren. Valvet är låst: kanske ett skott?',
     story:'The Kattegat lobster, dark blue until it is cooked and bright red after, eaten cold with mayonnaise and a squeeze of lemon. Fishermen from the harbour below the headland land a few each autumn, and here one lies on a gold plate in the vault like any other treasure.'},
    {id:'kul3',dish:'Grillad makrill',ini:'G',kind:'line',route:'main',i:'tight',lat:'inside',
     hint:'Tätt intill innerkanten i den tvärare kurvan.',
     story:'Fresh mackerel split and grilled over embers on the rocks until the skin blisters, then eaten with a squeeze of lemon and a slice of rye bread. Mackerel season on the headland means smoke drifting along the cliff paths every summer evening.'}],
  postcard:{draw:(g,w,h)=>kullabergPostcard(g,w,h),caption:'Legendarisk utsikt. 0,6 % chans.'},
  aiLook:0.85,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsKullaberg(H), scenery:()=>sceneryKullaberg()
});

/** the vault door of Skattkammaren: a round gold door in a stone frame; swings open */
function kulVault(R,j){
  const g=new THREE.Group();g.rotation.y=Math.atan2(R.FX[j],R.FZ[j]);
  const st=gkM(0x5a4a6a),gold=gkM(GKC.gold),dg=gkM(GKC.dgold);
  hoorBox(g,1.4,8,1.6,st,-(R.hw+.9),4,0);hoorBox(g,1.4,8,1.6,st,R.hw+.9,4,0);hoorBox(g,2*R.hw+3.2,1.6,1.6,st,0,8.6,0);hoorMerge(g);
  const hinge=new THREE.Group();hinge.position.set(-R.hw,0,0);g.add(hinge);
  const door=new THREE.Mesh(flat(new THREE.CylinderGeometry(R.hw,R.hw,.6,16)),[dg,psMat({map:pixTex(32,32,c=>{
      c.fillStyle='#f2c430';c.fillRect(0,0,32,32);c.strokeStyle='#b8861a';c.lineWidth=2;c.beginPath();c.arc(16,16,12,0,7);c.stroke();
      c.beginPath();c.arc(16,16,6,0,7);c.stroke();for(let k=0;k<6;k++){const a=k/6*6.283;c.beginPath();c.moveTo(16+Math.cos(a)*6,16+Math.sin(a)*6);c.lineTo(16+Math.cos(a)*12,16+Math.sin(a)*12);c.stroke();}
      c.fillStyle='#d8202a';c.font='bold 7px monospace';c.textAlign='center';c.fillText('SSR',16,19);})}),gold]);
  door.rotation.x=Math.PI/2;door.position.set(R.hw,R.hw*.95,0);hinge.add(door);
  g.userData.hinge=hinge;
  return g;
}
function kulVaultAnim(B,drop){const h=B.mesh.userData.hinge;if(h)h.rotation.y=-drop*1.9;}

function sceneryKullaberg(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||kulSea(x,z)>.05)return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.91+2.3,b*.53-4.1);
  const GR=ALTS.find(r=>r.id==='gruvan');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}

  /* the sea round the headland, glints, far skerries, and the floating palace */
  {const sea=new THREE.Mesh(new THREE.PlaneGeometry(3000,3000,40,40).rotateX(-Math.PI/2),psMat({color:0x4a5ad0,unlit:true}));sea.position.set(0,-1,0);world.add(sea);
    const gm=gkM(0xffd8f0,{unlit:true,transparent:true,opacity:.7,depthWrite:false});
    for(let n=0;n<120;n++){const a=H(n,1)*6.283,r=420+H(n,2)*500,x=Math.cos(a)*r,z=Math.sin(a)*r-120;if(kulSea(x,z)<.9)continue;
      const m=new THREE.Mesh(new THREE.PlaneGeometry(3+H(n,3)*5,.3).rotateX(-Math.PI/2),gm);m.position.set(x,-.9,z);world.add(m);
      const ph=H(n,4)*6;GK.anim.push(()=>{m.visible=Math.sin(clock*1.6+ph)>-.2;});}
    const sk=rosInst(flat(new THREE.DodecahedronGeometry(1,0)),gkM(0x5a4a6a),30);
    for(let n=0;n<30;n++){const a=-2.6+H(n,5)*2.4,r=600+H(n,6)*300;sk.put(Math.cos(a)*r,-2,Math.sin(a)*r,H(n,7)*6,10+H(n,8)*18,4+H(n,9)*10,10+H(n,8)*14);}sk.done();
    /* the floating palace off the bluff, three temples on one island, waterfalls off every side */
    const big=gkIsland(70,true);big.position.set(-120,140,-560);world.add(big);
    for(const [x,z,l] of [[0,0,4],[-34,12,2],[34,10,3]]){const p=gkPagoda(l,x?16:24);p.position.set(x,0,z);big.add(p);}
    for(const sd of [-1,1]){const wf=gkIsland(1,true);wf.scale.set(30,60,30);wf.position.set(sd*40,-20,30);wf.children[0].visible=wf.children[1].visible=false;big.add(wf);}
    GK.anim.push(()=>{big.position.y=140+Math.sin(clock*.3)*4;});
    for(let n=0;n<7;n++){const a=-2.9+n*.42,r=380+n*40,I=gkIsland(12+n%3*5,n%2===0);I.position.set(Math.cos(a)*r,90+n*14,Math.sin(a)*r-60);world.add(I);
      if(n%2){const p=gkPagoda(2,10);I.add(p);}else gkCherriesOn(I,n);
      const ph=n*.9,y0=I.position.y;GK.anim.push(()=>{I.position.y=y0+Math.sin(clock*.45+ph)*3;});}
    gkClock(160,-150,170,-700,0);
    gkDragon(t=>({x:-120+Math.cos(t*6.283)*170,y:150+Math.sin(t*18.85)*14,z:-560+Math.sin(t*6.283)*110}),1.8,50);
  }

  /* the lighthouse at the tip: white tower, gold lantern, a beam that sweeps the plates */
  {const i=232,q=at(i,-(HW+34));const g=new THREE.Group();g.position.set(q.x,meshY(q.x,q.z),q.z);world.add(g);
    hoorBox(g,9,4,9,gkM(0xe8e0d8),0,2,0);
    for(let k=0;k<5;k++)hoorBox(g,6-k*.5,4.6,6-k*.5,gkM(k%2?0xd8202a:0xf4f0ea),0,6.3+k*4.6,0);
    hoorBox(g,5.4,.6,5.4,gkM(GKC.gold),0,29.4,0);hoorBox(g,3.6,3,3.6,gkM(0xfff0a0,{unlit:true}),0,31.2,0);
    hoorBox(g,4.4,.8,4.4,gkM(GKC.red),0,33.1,0);hoorBox(g,.6,2.6,.6,gkM(GKC.gold),0,34.8,0);hoorMerge(g);res(q.x,q.z,12);
    const beam=new THREE.Group();beam.position.set(q.x,g.position.y+31.2,q.z);world.add(beam);
    const bm=psMat({color:0xfff0a0,unlit:true,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide});
    const cone=new THREE.Mesh(new THREE.CylinderGeometry(.8,9,150,8,1,true).rotateZ(-Math.PI/2).translate(75,0,0),bm);beam.add(cone);
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(18,4.5),psMat({map:gkPopTex(1),unlit:true,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
    lab.position.set(60,6,0);beam.add(lab);
    KUL.lh={x:q.x,z:q.z,beam,cone};
    const b=gkBoard(['+500% ERFARENHET!','KÖR ÖVER NÄR DET LYSER'],12,4.4);const bq=at(270,HW+12);b.position.set(bq.x,bq.y,bq.z);b.rotation.y=yawAt(270)+Math.PI-.4;world.add(b);res(bq.x,bq.z,8);
  }

  /* the heath: cherry blossom, stone lanterns, purple crystals, gold heaps, boards */
  {const tr=[],cr=[],gp=[];
    for(let n=0;n<160;n++){const x=-460+H(n,11)*780,z=-300+H(n,12)*560;if(!free(x,z,7))continue;
      const y=meshY(x,z),r=H(n,13);
      if(r<.55){tr.push([x,y,z,.9+H(n,14)*.6]);res(x,z,3);}else if(r<.8){cr.push([x,y,z,1.4+H(n,15)*1.6]);res(x,z,3);}else{gp.push([x,y,z,1.2]);res(x,z,3);}}
    gkCherries(tr);gkCrystals(cr);gkGold(gp);
    const lan=rosInst(flat(new THREE.BoxGeometry(1,2.2,1)).translate(0,1.1,0),gkM(0x8a8090),80),top=rosInst(flat(new THREE.ConeGeometry(1.1,.9,4)).translate(0,2.6,0),gkM(0x6a6070),80),
      glow=rosInst(flat(new THREE.BoxGeometry(.7,.6,.7)).translate(0,1.7,0),gkM(0xffd070,{unlit:true}),80);
    for(let i=4;i<N;i+=17){const sd=(i/17|0)%2?1:-1,q=at(i,sd*(HW+5.2));if(!free(q.x,q.z,3))continue;lan.put(q.x,q.y,q.z,yawAt(i));top.put(q.x,q.y,q.z,yawAt(i)+.785);glow.put(q.x,q.y,q.z,yawAt(i));}
    lan.done();top.done();glow.done();
    const boards=[['LEGENDARISK','KULLABERG'],['+300% FYND!'],['0,6 % CHANS!'],['DAGLIG BONUS!'],['SSR!!!','GARANTERAD*']];let b=0;
    for(const i of [29,125,192,337,643,691]){const sd=i%2?1:-1,q=at(i,sd*(HW+14));if(!free(q.x,q.z,9))continue;
      const B=gkBoard(boards[b++%boards.length],11,4);B.position.set(q.x,q.y,q.z);B.rotation.y=yawAt(i)+Math.PI+sd*.5;world.add(B);res(q.x,q.z,7);}
    gkArch(22,'KULLABERG · LEGENDARY');gkArch(KUL.strike-24,'⚡ BLIXTZON ⚡');
  }

  /* Gruvgången: rock walls, timber arches, gold veins and glowing crystals in the dark */
  if(GR){
    const rock=gkM(0x4a3e5a),tim=gkM(0x6a4a2a),vein=gkM(GKC.gold,{unlit:true}),gem=rosInst(flat(new THREE.OctahedronGeometry(.6,0)),psMat({unlit:true}),GR.n*2,true);
    const wall=rosInst(flat(new THREE.BoxGeometry(2,7,1)).translate(0,3.5,0),rock,GR.n*2),roof=rosInst(flat(new THREE.BoxGeometry(1,1.4,1)).translate(0,7.4,0),rock,GR.n);
    const arch=rosInst(flat(new THREE.BoxGeometry(.6,6.4,.6)).translate(0,3.2,0),tim,GR.n),beam=rosInst(flat(new THREE.BoxGeometry(1,.6,.6)).translate(0,6.5,0),tim,GR.n),
      gv=rosInst(flat(new THREE.BoxGeometry(.2,.3,1.4)),vein,GR.n*2);
    const j0=(GR.mouth||COMMIT+3)+3,j1=GR.n-MERGE-6;
    for(let j=j0;j<j1;j++){const yw=Math.atan2(GR.FX[j],GR.FZ[j]),len=SEG*1.05;
      for(const sd of [-1,1]){const l=sd*(GR.hw+1.6),x=GR.X[j]+GR.RX[j]*l,z=GR.Z[j]+GR.RZ[j]*l;
        wall.put(x,GR.Y[j]-.2,z,yw,1,1,len);
        if(j%4===0){arch.put(GR.X[j]+GR.RX[j]*sd*(GR.hw+.4),GR.Y[j],GR.Z[j]+GR.RZ[j]*sd*(GR.hw+.4),yw);gv.put(x-GR.RX[j]*sd*.6,GR.Y[j]+2+H(j,sd)*3,z-GR.RZ[j]*sd*.6,yw);}
        if(j%3===0)gem.put(x-GR.RX[j]*sd*.8,GR.Y[j]+1+H(j,sd+2)*4,z-GR.RZ[j]*sd*.8,H(j,4)*6,1,1.6,1,[0xb070ff,0x4af0ff,0xff4ad8][j%3]);}
      roof.put(GR.X[j],GR.Y[j],GR.Z[j],yw,2*GR.hw+5,1,len);
      if(j%4===0)beam.put(GR.X[j],GR.Y[j],GR.Z[j],yw,2*GR.hw+1.6,1,1);}
    wall.done();roof.done();arch.done();beam.done();gv.done();gem.done();
    /* treasure piles in the vault, and a sign over the mouth */
    const ch=gkChest(1.2);const cj=Math.round(GR.n*.55),cx=GR.X[cj]+GR.RX[cj]*(GR.hw-.4),cz=GR.Z[cj]+GR.RZ[cj]*(GR.hw-.4);
    ch.position.set(cx,GR.Y[cj],cz);ch.rotation.y=Math.atan2(GR.FX[cj],GR.FZ[cj])-Math.PI/2;world.add(ch);
    const jm=GR.mouth||COMMIT+3,sg=gkPlate(['SKATTKAMMAREN'],9,1.6,{top:'#3a0a20',bot:'#7a1018'});
    sg.position.set(GR.X[jm],GR.Y[jm]+10.2,GR.Z[jm]);sg.rotation.y=Math.atan2(GR.FX[jm],GR.FZ[jm])+Math.PI;world.add(sg);
  }

  /* the plates: gold squares across the road that light up as the beam goes over */
  KUL.padM=KUL.pads.map(i=>{
    const tex=pixTex(32,16,c=>{c.fillStyle='#b8861a';c.fillRect(0,0,32,16);c.fillStyle='#f2c430';c.fillRect(1,1,30,14);
      c.fillStyle='#d8202a';c.font='bold 7px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText('+500%',16,8);});
    const m=psMat({map:tex,unlit:true,transparent:true,opacity:.6,depthWrite:false});
    const p=new THREE.Mesh(new THREE.PlaneGeometry(2*HW-1,3.6).rotateX(-Math.PI/2),m);const q=mainPt(i,0);
    p.position.set(q.x,sy[i]+.07,q.z);p.rotation.y=q.yaw;world.add(p);return m;});
  gkPops(9);
  gkBolts(10,-60,-120,420,150);
}
/** a little cherry tree or two on top of a floating island */
function gkCherriesOn(I,n){
  const t=new THREE.Mesh(flat(new THREE.CylinderGeometry(.5,.8,6,5)),gkM(0x4a2a2a));t.position.y=3;I.add(t);
  const b=new THREE.Mesh(flat(new THREE.IcosahedronGeometry(4,0)),gkM([0xffb8e0,0xff9ad0][n%2]));b.position.y=7.5;b.scale.y=.7;I.add(b);
}

/** is the beam over plate i right now? It sweeps round every 3.2 s; each plate in turn */
function kulLit(n){const t=((raceTime||0)/3.2+n*.18)%1;return t<.34;}
function hazardsKullaberg(H){
  gkLife(H);
  /* the lighthouse plates: drive over one while it is lit for +500% EXP (a short boost) */
  KUL.pads.forEach((i,n)=>{
    H.push({id:'fyren'+n,period:1,phase:0,unblockable:true,
      update(){const on=kulLit(n),m=KUL.padM&&KUL.padM[n];
        if(m)m.uniforms.uOpacity.value=on?.95:.35;
        if(n===0&&KUL.lh){const t=((raceTime||0)/3.2)%1;KUL.lh.beam.rotation.y=-t*6.283;}},
      hit(k){if(!kulLit(n)||k.rib||k.air)return false;const d=((k.si-i)%N+N)%N;return (d<2||N-d<1)&&Math.abs(k.lat)<HW;},
      effect(k){k.boost=Math.max(k.boost,1.1);k.boostLvl=Math.max(k.boostLvl,1);k.hazAt=raceTime-1.2;
        for(let p=0;p<10;p++)puff(k.x+rand(-1,1),k.y+rand(.3,1.6),k.z+rand(-1,1),1,.9,.4,.5);
        if(k===player){toast('+500% ERFARENHET!');gkChime(.7);}}});
  });
  /* the lightning on the bluff: a ring glows, then the bolt; one spot per strike, in turn */
  gkStrike(H,{id:'blixten',i:KUL.strike,period:4.6,phase:1,lats:[-4,3.5,0,-2,5],say:'BLIXTEN! LEGENDARISK TRÄFF'});
  gkStrike(H,{id:'blixten2',i:KUL.strike+26,period:5.4,phase:3,lats:[3,-4,1,-5],say:'BLIXTEN! KRITISK TRÄFF'});
}

function kullabergPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a1470');gr.addColorStop(.55,'#ffa0e0');g.fillStyle=gr;g.fillRect(0,0,w,h);
  R('#4a5ad0',0,70,w,50);                                                                          /* the sea */
  /* the headland and its lighthouse, the beam reading +500% */
  g.fillStyle='#6a8a4a';g.beginPath();g.moveTo(0,70);g.lineTo(60,46);g.lineTo(120,52);g.lineTo(150,70);g.fill();
  R('#f4f0ea',96,26,8,26);R('#d8202a',96,34,8,4);R('#d8202a',96,44,8,4);R('#fff0a0',95,20,10,6);
  g.fillStyle='rgba(255,240,160,.5)';g.beginPath();g.moveTo(100,22);g.lineTo(190,6);g.lineTo(190,30);g.fill();
  g.fillStyle='#d8202a';g.font='bold 8px monospace';g.fillText('+500%',150,22);
  /* a floating temple with its waterfall */
  g.fillStyle='#6a5a8a';g.beginPath();g.moveTo(20,20);g.lineTo(50,20);g.lineTo(35,40);g.fill();R('#d8202a',29,8,12,10);R('#f2c430',26,6,18,3);
  R('#bfe8ff',33,38,3,32);
  /* the gang on the cliff top in a row, every one of them pointing at the beam */
  for(let k=0;k<4;k++){const x=40+k*16;R(['#d8362a','#3ac89a','#2f62d8','#f2d36b'][k],x,58,8,10);R('#e8bc98',x+1,51,6,7);R('#e8bc98',x+7,48,6,2);}
  g.fillStyle='#fff6c0';g.font='italic 900 11px sans-serif';g.fillText('LEGENDARY!',8,112);
}
