"use strict";
/* ───────── Ystad Loothamnen ───────── */
/* SKÅNE 99999!! WINNER CUP, round 3: Ystad at sunset as a loot-box harbour. A fictional Ystad,
   not a map. Three laps: east along the quay, where two treasure chests stand open as ramps and
   the landings are strewn with gold, round the ferry terminal, north past the VIP lounge where a
   velvet rope swings across half the road, west through the half-timbered old town in a string
   of bends under lanterns and cherry blossom, and round the dock basin where the gold ferry lies
   moored. VIP-FÄRJAN drives straight through the ferry's car deck: a short cut for anyone who
   doesn't mind the ramps. Treasure chests bob in the harbour, the tower watchman blows his horn. */
const YST={sec:{quay:0,east:150,town:291,dock:495},rope:232,anim:null};
const ystSea=(x,z)=>smooth(176,196,z);                     /* the harbour mouth, south of the quay */
GROUND.ystad={cell:24,stripe:0.9,verge:0x8a7a6a,cols:[0x8a7a6a,0x7a6a5e,0x6a8a4a,0x948474,0x5e7a44,0x86766a]};

STAGES.push({ id:'ystad', group:'winner', name:'YSTAD', sub:'LOOTHAMNEN', event:'gacha',
  order:32, modes:['race','tt','free','cup'],
  tag:'Två skattkistor står öppna som hopp på kajen. VIP-repet svänger över halva vägen, gamla stan är full av lyktor och genvägen går rakt genom färjans bildäck.',
  view:{i:300,lat:-20,h:20,to:{i:390,lat:0,h:2},fov:60},
  hw:9, bars:[0.85,0.65,0.8], laps:3,
  blurb:'Ystad at sunset, turned into a loot-box harbour. Along the quay two treasure chests stand open as ramps, with gold all over the landings; round the ferry terminal and up past the VIP lounge, where a velvet rope swings across half the road; then west through the half-timbered old town in a string of bends under lanterns and cherry blossom, and round the dock basin where a gold ferry lies moored. VIP-färjan drives straight through its car deck, up one ramp and down the other.',
  role:'Kistorna på kajen, VIP-repet, kurvorna i gamla stan och färjan i dockan.',
  sky:[0xffb890,0x5a2a8a], fog:[0xe8a8b8,110,600], amb:0x6e5a7a, dif:0xffe2c0,
  road:'winner', verge:'winner', edge:'winner', ground:'ystad', terrain:{size:1200,seg:110},
  shore:(x,z)=>-6*ystSea(x,z),
  land:(x,z,out)=>{if(ystSea(x,z)>.5||ystBasin(x,z))out.setHex(0x3a4ab0);},
  zones:[[336,548,'cobble']],
  jumpSpec:[{at:35,h:3.2,drop:2.4,up:12,dn:7,rec:18},{at:93,h:3.6,drop:2.8,up:13,dn:7,rec:18}],
  stations:[[0.22,1],[0.68,-1]],
  ctrl:[[-270,2,138],[-90,2,144],[90,2,138],[255,3,105],[322,4,30],[308,6,-60],[240,8,-120],[165,9,-105],
        [90,9,-162],[0,9,-120],[-75,8,-172],[-150,6,-142],[-225,4,-108],[-315,3,-112],[-395,2,-72],[-470,2,-48],
        [-530,2,-30],[-562,2,0],[-552,2,36],[-505,2,52],[-440,2,70],[-390,2,100],[-350,2,130]],
  routes:[
    {id:'farjan',name:'VIP-FÄRJAN',a:548,b:680,hw:5.5,side:-1,lead:12,leadLat:10,mid:[[0.5,0]],hills:[[0.5,1.6,20]],surface:'road',tex:'concrete',risk:0.3,
     blurb:'Straight through the moored ferry: up the bow ramp, the length of the car deck under the lights, down the stern ramp. Shorter than the way round the dock, but the ramps cost a little.'}],
  stamps:[
    {id:'yst1',dish:'Smörgåstårta',ini:'S',kind:'intro',route:'main',i:129,lat:6.4,
     hint:'På kajen, där kistorna tar slut.',
     story:'A sandwich cake: layers of bread with egg, prawns, ham and mayonnaise, iced with cream cheese and decorated like a birthday cake with cucumber, lemon and dill. Every party in Skåne has one, and in the harbour it has gold leaf on top, because why not.'},
    {id:'yst2',dish:'Sol över Gudhjem',ini:'G',kind:'route',route:'farjan',f:0.5,lat:0,
     hint:'Mitt på färjans bildäck.',
     story:'The ferries from Ystad go to Bornholm, and this is what you eat there: smoked herring on rye bread with a raw egg yolk in a ring of onion, chives and radish. The sun over the island, on a plate. The ferry\'s VIP buffet serves it on gold plates.'},
    {id:'yst3',dish:'Gyoza',ini:'Y',kind:'air',route:'main',jump:1,after:5,lat:0,air:3.1,
     hint:'Högt över den andra kistan.',
     story:'Pan-fried dumplings, crisp underneath and steamed soft on top, filled with pork, cabbage and ginger and dipped in vinegar and soy. The night market on the quay sells them in paper boats, six to a box, and the gulls know exactly when the boxes come out.'}],
  postcard:{draw:(g,w,h)=>ystadPostcard(g,w,h),caption:'Kistan var tom. Men utsikten!'},
  aiLook:0.75,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsYstad(H), scenery:()=>sceneryYstad()
});
/** the dock basin inside the west loop, round the ferry: water, but not on the lane or near the road */
function ystDock(){
  if(YST.dockFor===ALTS)return YST.dock;
  const FJ=ALTS.find(r=>r.id==='farjan');YST.dockFor=ALTS;YST.dock=null;
  if(FJ&&stage&&stage.id==='ystad'){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
    for(let j=0;j<FJ.n;j++){x0=Math.min(x0,FJ.X[j]);x1=Math.max(x1,FJ.X[j]);z0=Math.min(z0,FJ.Z[j]);z1=Math.max(z1,FJ.Z[j]);}
    YST.dock={x0:x0-40,x1:x1+40,z0:z0+30,z1:z1-30};}
  return YST.dock;
}
function ystBasin(x,z){
  const D=ystDock();if(!D)return false;
  if(x<D.x0||x>D.x1||z<D.z0||z>D.z1)return false;
  const i=nearestGlobal(x,z);if(Math.abs((x-sx[i])*rx[i]+(z-sz[i])*rz[i])<HW+10)return false;
  return true;
}

/** half-timbering: white render, dark oak frame, crossed braces */
function ystTimberTex(col){
  const t=pixTex(16,16,c=>{c.fillStyle=col;c.fillRect(0,0,16,16);c.fillStyle='#3a2418';
    c.fillRect(0,0,16,1);c.fillRect(0,15,16,1);c.fillRect(0,0,1,16);c.fillRect(8,0,1,16);
    for(let k=0;k<8;k++){c.fillRect(k,k*2,1,1);c.fillRect(15-k,k*2,1,1);}
    c.fillStyle='#ffd890';c.fillRect(3,4,3,4);c.fillRect(11,4,3,4);});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
}

function sceneryYstad(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||ystSea(x,z)>.1||ystBasin(x,z))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*2.11+1.7,b*.37-3.3);
  const S=YST.sec,FJ=ALTS.find(r=>r.id==='farjan');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}

  /* the harbour: water, glints, chests bobbing, a lighthouse on the breakwater */
  {const sea=new THREE.Mesh(new THREE.PlaneGeometry(2400,900).rotateX(-Math.PI/2),psMat({color:0x4a5ac8,unlit:true}));sea.position.set(0,-1,640);world.add(sea);
    const gm=gkM(0xffe0b0,{unlit:true,transparent:true,opacity:.75,depthWrite:false});
    for(let n=0;n<90;n++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2+H(n,1)*6,.3).rotateX(-Math.PI/2),gm);m.position.set(-500+H(n,2)*1000,-.9,205+H(n,3)*400);world.add(m);
      const ph=H(n,4)*6;GK.anim.push(()=>{m.visible=Math.sin(clock*1.8+ph)>-.2;});}
    const quay=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),gkM(0x7a6a62),60);for(let x=-600;x<640;x+=20)quay.put(x,-3,186,0,20,5,10);quay.done();
    const rail=rosInst(flat(new THREE.BoxGeometry(20,.2,.2)),gkM(GKC.gold),70);for(let x=-600;x<640;x+=20)rail.put(x,2.9,182,0);rail.done();
    /* treasure chests bobbing in the harbour, gold coins floating round them */
    for(let n=0;n<7;n++){const c=gkChest(2+H(n,5)*1.4,n%3===2);const x=-320+n*110+H(n,6)*40,z=230+H(n,7)*120;c.position.set(x,-.4,z);c.rotation.y=H(n,8)*6;world.add(c);
      const ph=n*1.3;GK.anim.push(()=>{c.position.y=-.4+Math.sin(clock*1.2+ph)*.35;c.rotation.z=Math.sin(clock*.9+ph)*.06;});}
    /* the breakwater with its little lighthouse */
    const bw=rosInst(flat(new THREE.BoxGeometry(1,1,1)),gkM(0x6a6070),30);for(let k=0;k<26;k++)bw.put(-80+k*12,-1,330+Math.sin(k*.3)*8,0,12,3,8);bw.done();
    const lh=new THREE.Group();lh.position.set(240,0,340);world.add(lh);hoorBox(lh,4,14,4,gkM(0xd8202a),0,7,0);hoorBox(lh,3,2.4,3,gkM(0xfff0a0,{unlit:true}),0,15,0);hoorBox(lh,4,.8,4,gkM(GKC.gold),0,16.6,0);hoorMerge(lh);
    /* the gold ferry out in the roads, and the sun on the water */
    const sun=new THREE.Mesh(new THREE.CircleGeometry(60,24),gkM(0xffe0a0,{unlit:true}));sun.position.set(0,40,1050);sun.rotation.y=Math.PI;world.add(sun);
  }

  /* the quay: the night market's stalls, lanterns, cherry trees; chests open as ramps */
  {const stalls=[['GYOZA','#ff4ad8'],['LOOTBODEN','#f2c430'],['RÖKERIET','#4af0ff'],['DAGLIG BONUS','#b070ff'],['VÅFFLOR','#ff6a3a']];
    let n=0;
    for(let i=6;i<S.east;i+=13){const q=at(i,-(HW+9));if(!free(q.x,q.z,6))continue;
      const [nm,col]=stalls[n++%stalls.length],g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+Math.PI/2;world.add(g);
      hoorBox(g,6,2.4,3,gkM(0x8a4a2a),0,1.2,0);hoorBox(g,6.6,.3,3.6,gkM(GKC.red),0,3.6,.3);
      for(const sd of [-1,1])hoorBox(g,.2,3.6,.2,gkM(GKC.gold),sd*3,1.8,1.6);hoorMerge(g);
      const t=sibSign(nm,'#1a0a2a',col,96,14,5.4,.8,7,col);t.position.set(0,4.2,1.9);g.add(t);res(q.x,q.z,5);}
    const tr=[];for(let i=4;i<S.east+30;i+=10){const q=at(i,HW+6.5);if(free(q.x,q.z,4)&&ystSea(q.x,q.z)<.05){tr.push([q.x,q.y,q.z,.85]);res(q.x,q.z,3);}}
    for(let i=S.dock;i<N;i+=9){const q=at(i,HW+8);if(free(q.x,q.z,4))tr.push([q.x,q.y,q.z,.85]);}
    for(let i=S.town+10;i<S.dock;i+=23){const q=at(i,(i%2?1:-1)*(HW+6));if(free(q.x,q.z,4)){tr.push([q.x,q.y,q.z,.8]);res(q.x,q.z,3);}}
    gkCherries(tr);
    for(let i=14;i<S.east;i+=30){const a=at(i,-(HW+3.4)),b=at(i,HW+3.4);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.2,.26,8,6)),gkM(GKC.gold));pole.position.set(p.x,p.y+4,p.z);world.add(pole);}
      gkLanterns({x:a.x,y:a.y+7.6,z:a.z},{x:b.x,y:b.y+7.6,z:b.z},6,1.8);}
    /* the ramps: an open chest each side, its lid over your head, gold heaps on the landing */
    for(const J of JUMPS){for(const sd of [-1,1]){const q=at(J.at-3,sd*(HW+4.6)),c=gkChest(2.6);c.position.set(q.x,q.y,q.z);c.rotation.y=yawAt(J.at)+Math.PI;world.add(c);res(q.x,q.z,5);}
      const g=[];for(let k=0;k<4;k++){const q=at(J.at+J.dn+4+k*4,(k%2?1:-1)*(HW+5));if(free(q.x,q.z,2))g.push([q.x,q.y,q.z,1.1]);}gkGold(g);
      const b=gkPlate(['LOOTKISTA!'],8,1.6);const q=at(J.at-J.up,0);b.position.set(q.x,q.y+7.5,q.z);b.rotation.y=yawAt(J.at-J.up)+Math.PI;world.add(b);
      for(const sd of [-1,1]){const p=at(J.at-J.up,sd*(HW+2.6)),pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.2,.2,8,5)),gkM(GKC.gold));pole.position.set(p.x,p.y+4,p.z);world.add(pole);}}
  }

  /* the old town: half-timbered houses close to the road, gold trims, lanterns between them,
     the church tower where the watchman blows his horn */
  {const cols=['#f4ecd8','#f0d8b0','#e8c8d0','#d8e0c0','#f0e0a0'];
    const tex=cols.map(c=>ystTimberTex(c));
    for(let i=S.town-10;i<S.dock+10;i+=5)for(const sd of [-1,1]){
      const o=sd*(HW+11+H(i,sd)*4),q=at(i,o);if(!free(q.x,q.z,6))continue;
      const w=7+H(i,sd+3)*4,h=6+H(i,sd+5)*4,g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(sd>0?Math.PI/2:-Math.PI/2);world.add(g);
      const geo=new THREE.BoxGeometry(w,h,6).translate(0,h/2,0),uv=geo.attributes.uv;for(let v=0;v<uv.count;v++)uv.setXY(v,uv.getX(v)*Math.round(w/3.5),uv.getY(v)*Math.round(h/3.2));
      const body=new THREE.Mesh(flat(geo),psMat({map:tex[(i+sd)%tex.length]}));g.add(body);
      const roof=new THREE.Mesh(flat(new THREE.CylinderGeometry(.01,4.4,w+1,3)).rotateZ(Math.PI/2).translate(0,h+1.6,0),gkM(H(i,sd)>.5?0xb83a2a:0x8a3a3a));roof.scale.z=.9;g.add(roof);
      const trim=new THREE.Mesh(flat(new THREE.BoxGeometry(w+.2,.25,6.2)),gkM(GKC.gold));trim.position.y=h;g.add(trim);
      res(q.x,q.z,w*.6);
    }
    for(let i=S.town;i<S.dock;i+=18){const a=at(i,-(HW+5)),b=at(i,HW+5);gkLanterns({x:a.x,y:a.y+8,z:a.z},{x:b.x,y:b.y+8,z:b.z},7,1.6);}
    /* the church tower; the watchman's lantern swings at the top */
    {let cx=0,cz=0,n=0;for(let i=335;i<442;i++){cx+=sx[i];cz+=sz[i];n++;}cx/=n;cz/=n;cz+=40;
      if(free(cx,cz,10)){const g=new THREE.Group();g.position.set(cx,meshY(cx,cz),cz);world.add(g);
        const br=gkM(0x9a4a3a);hoorBox(g,16,16,26,br,0,8,0);hoorBox(g,9,40,9,br,0,20,-14);hoorBox(g,10,1,10,gkM(GKC.gold),0,40.5,-14);
        const sp=new THREE.Mesh(flat(new THREE.ConeGeometry(6.4,14,4)),gkM(0x3a6a5a));sp.position.set(0,48,-14);sp.rotation.y=.785;g.add(sp);
        hoorBox(g,1,4,1,gkM(GKC.gold),0,57,-14);hoorMerge(g);res(cx,cz,22);
        const lamp=new THREE.Mesh(flat(new THREE.SphereGeometry(.8,6,5)),gkM(0xffd070,{unlit:true}));lamp.position.set(0,38,-9);g.add(lamp);
        GK.anim.push(()=>{lamp.position.x=Math.sin(clock*1.4)*1.2;});}}
    const boards=[['VIP-LOUNGE','ENDAST LEGENDARISKA'],['+300% FYND!'],['LOOT VARJE VARV!'],['HÄMTA NU!»']];let b=0;
    for(const i of [200,236,300,580,640]){const sd=i%2?1:-1,q=at(i,sd*(HW+14));if(!free(q.x,q.z,9))continue;
      const B=gkBoard(boards[b++%boards.length],11,4);B.position.set(q.x,q.y,q.z);B.rotation.y=yawAt(i)+Math.PI+sd*.5;world.add(B);res(q.x,q.z,7);}
  }

  /* the VIP lounge beside the rope: a gold-and-velvet pavilion */
  {const i=YST.rope,q=at(i,HW+16);if(free(q.x,q.z,8)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)-Math.PI/2;world.add(g);
      hoorBox(g,16,6,10,gkM(0x5a0a2a),0,3,0);hoorBox(g,17,.6,11,gkM(GKC.gold),0,6.3,0);hoorBox(g,12,1.2,7,gkM(GKC.gold),0,7.2,0);
      for(const x of [-6,-2,2,6])hoorBox(g,.6,6,.6,gkM(GKC.gold),x,3,5.2);hoorMerge(g);
      const t=gkPlate(['VIP-LOUNGE 15'],10,1.8);t.position.set(0,8.8,0);t.rotation.y=Math.PI;g.add(t);res(q.x,q.z,10);}}

  /* the dock basin and the gold ferry over the lane */
  if(FJ){
    ystDock();
    const wq=rosInst(flat(new THREE.PlaneGeometry(6.2,6.2).rotateX(-Math.PI/2)),psMat({color:0x3a5ad0,unlit:true}),900);
    for(let x=YST.dock.x0;x<YST.dock.x1;x+=6)for(let z=YST.dock.z0;z<YST.dock.z1;z+=6){
      if(!ystBasin(x,z))continue;const j=nearestAltAll(FJ,x,z);if(Math.abs(altLat(FJ,j,x,z))<FJ.hw+2)continue;
      wq.put(x,Math.max(2.3,meshY(x,z)+.15),z,0);}
    wq.done();
    const j0=COMMIT+6,j1=FJ.n-MERGE-6,hull=gkM(0xf4f0e8),gold=gkM(GKC.gold),red=gkM(GKC.red),deck=gkM(0x3a3a48),win=gkM(0xffe0a0,{unlit:true});
    const wall=rosInst(flat(new THREE.BoxGeometry(1,12,1)).translate(0,4.6,0),hull,FJ.n*2),band=rosInst(flat(new THREE.BoxGeometry(1.1,.6,1)).translate(0,3.6,0),gold,FJ.n*2),
      roof=rosInst(flat(new THREE.BoxGeometry(1,.6,1)).translate(0,7.6,0),deck,FJ.n),wins=rosInst(flat(new THREE.BoxGeometry(1.15,1,.8)).translate(0,6,0),win,FJ.n*2),
      lamp=rosInst(flat(new THREE.BoxGeometry(1.6,.2,.6)).translate(0,7.2,0),win,FJ.n);
    for(let j=j0;j<j1;j++){const yw=Math.atan2(FJ.FX[j],FJ.FZ[j]),len=SEG*1.05,y=FJ.Y[j];
      for(const sd of [-1,1]){const l=sd*(FJ.hw+1.2),x=FJ.X[j]+FJ.RX[j]*l,z=FJ.Z[j]+FJ.RZ[j]*l;
        wall.put(x,y-3,z,yw,1.4,1,len);band.put(x,y-3,z,yw,1.4,1,len);if(j%2)wins.put(x,y-3,z,yw);}
      roof.put(FJ.X[j],y,FJ.Z[j],yw,2*FJ.hw+4,1,len);if(j%5===0)lamp.put(FJ.X[j],y,FJ.Z[j],yw);}
    wall.done();band.done();roof.done();wins.done();lamp.done();
    /* the funnels and the bridge on top */
    const jm=Math.round(FJ.n*.5),g=new THREE.Group();g.position.set(FJ.X[jm],FJ.Y[jm]+8,FJ.Z[jm]);g.rotation.y=Math.atan2(FJ.FX[jm],FJ.FZ[jm]);world.add(g);
    hoorBox(g,2*FJ.hw+4,4,22,hull,0,2,-10);for(const z of [-16,-4]){hoorBox(g,4,7,4,red,0,7.5,z);hoorBox(g,4.4,1,4.4,gold,0,11,z);}
    hoorBox(g,2*FJ.hw+4.4,.8,22.4,gold,0,4.2,-10);hoorMerge(g);
    const nm=gkPlate(['VIP-FÄRJAN'],10,1.8);nm.position.set(0,1.6,1.4);nm.rotation.y=0;g.add(nm);
    /* a gangway sign at the bow ramp */
    const jb=COMMIT+2,s=gkPlate(['VIP-FÄRJAN','PÅSTIGNING'],7,2.2);s.position.set(FJ.X[jb]+FJ.RX[jb]*(FJ.hw+3),FJ.Y[jb]+4,FJ.Z[jb]+FJ.RZ[jb]*(FJ.hw+3));s.rotation.y=Math.atan2(FJ.FX[jb],FJ.FZ[jb])+Math.PI;world.add(s);
  }
  gkArch(18,'YSTAD · LOOTHAMNEN');
  gkPops(10);
  gkBolts(6,0,-100,420,140);
  {const I=gkIsland(26,true);I.position.set(-80,110,-420);world.add(I);I.add(gkPagoda(3,18));GK.anim.push(()=>{I.position.y=110+Math.sin(clock*.4)*3;});}
  gkClock(110,0,130,-520,0);
}

/** the velvet rope: two gold posts and a red rope that swings across one half of the road */
function hazardsYstad(H){
  gkLife(H);
  const i=YST.rope,C={period:7,phase:1.5,warn:1.1,up:2.6};
  const post=gkM(GKC.gold),rope=gkM(0xb0102a),g=new THREE.Group();world.add(g);
  const P=[-1,0,1].map(()=>{const p=new THREE.Mesh(flat(new THREE.CylinderGeometry(.24,.3,2.4,8)).translate(0,1.2,0),post);g.add(p);
    const k=new THREE.Mesh(flat(new THREE.SphereGeometry(.4,8,6)),post);k.position.y=2.5;p.add(k);return p;});
  const R=new THREE.Mesh(flat(new THREE.CylinderGeometry(.22,.22,1,6)).rotateZ(Math.PI/2),rope);g.add(R);
  const St={on:false,warn:false,side:1};
  GK.rollers.push({i,St,C,gate:true});
  H.push({id:'vipRepet',period:C.period,phase:C.phase,mesh:g,
    update(u){
      u*=C.period;                                         /* seconds into the period */
      const pass=Math.floor((raceTime+C.phase)/C.period),side=pass%2?1:-1;
      const warn=u<C.warn,live=u>=C.warn&&u<C.warn+C.up;
      const rise=warn?u/C.warn:live?1:Math.max(0,1-(u-C.warn-C.up)/.4);
      const lats=[side*(HW+.6),side*HW*.5,0];
      P.forEach((p,n)=>{const q=mainPt(i,lats[n]);p.position.set(q.x,q.y-2.4*(1-rise)*(n===0?0:1),q.z);p.visible=n===0||rise>0;});
      const a=P[0].position,b=P[2].position;R.visible=rise>.05;
      R.position.set((a.x+b.x)/2,Math.min(a.y,b.y)+1.9*rise,(a.z+b.z)/2);R.scale.set(Math.hypot(b.x-a.x,b.z-a.z),1,1);R.rotation.y=Math.atan2(-(b.z-a.z),b.x-a.x);
      St.on=live;St.warn=warn;St.side=side;this.live=live&&rise>.9;this.side=side;this.cyc=raceSeed+'/'+pass;
    },
    hit(k){if(TT||!this.live||k.rib||k.air||k.vipRope===this.cyc)return false;
      const d=((k.si-i)%N+N)%N;if(d>1&&N-d>1)return false;return k.lat*this.side>-.6;},
    /* the rope stops you and turns you out to the open half: a shove sideways, a hop, no spin */
    effect(k){k.vipRope=this.cyc;
      const j=((Math.round(k.si)%N)+N)%N,s=-this.side;
      k.vx=k.vx*.45+rx[j]*s*6;k.vz=k.vz*.45+rz[j]*s*6;k.vy=Math.max(k.vy,2.4);k.air=true;
      k.slow=Math.max(k.slow,.4);k.boost=0;k.drift=0;k.charge=0;
      if(k===player){toast('ENDAST VIP!');shake=Math.min(1,shake+.3);audioTone(220,180,.25,.06,'square');}
    }});
}

function ystadPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5a2a8a');gr.addColorStop(.6,'#ffb890');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#ffe0a0';g.beginPath();g.arc(140,64,22,0,7);g.fill();
  R('#4a5ac8',0,64,w,56);for(let k=0;k<12;k++)R('#ffe0b0',(k*37)%w,70+(k*11)%40,10,1);
  /* the gold ferry */
  R('#f4f0e8',20,52,90,16);R('#f2c430',20,58,90,2);R('#d8202a',50,40,8,12);R('#d8202a',70,40,8,12);
  for(let k=0;k<8;k++)R('#ffe0a0',26+k*10,62,5,3);
  /* a chest bobbing, open, and Kapten Mås making off with a gyoza */
  R('#8a2a1a',130,84,24,14);R('#f2c430',130,84,24,2);R('#f2c430',140,88,4,6);R('#5ad8ff',134,80,16,4);
  R('#f4f4f4',160,30,14,8);R('#f2a020',173,33,5,2);R('#e8d8b0',176,36,6,4);
  g.fillStyle='#fff6c0';g.font='italic 900 11px sans-serif';g.fillText('+300% FYND!',8,16);
}
