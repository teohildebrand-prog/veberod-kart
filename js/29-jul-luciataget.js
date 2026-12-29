"use strict";
/* ───────── Luciatåget ───────── */
/* JULAFTONSCUPEN, round 2 (the Christmas pack, Teo 2026-12-25): Lucia morning in the Skåne
   countryside, the thirteenth of December before dawn. A little old railway runs beside the
   road, and today its train is the Lucia train: a railcar dressed in candles, a Lucia with a
   crown of lights at the front and her procession singing in the carriage. Three laps: out of
   the village station, east along the line, up and over Ljusåsen, round the frozen lake and
   home past the farms with a star in every window. TUNNELN cuts straight under Ljusåsen on the
   old railway sleepers: much shorter, and very bumpy. At the level crossing the Lucia train
   crosses the road, and it does not stop. */
const LT_S=.72;
const LT={sec:{station:0,line:60,ridge:183,lake:336,farms:470},cross:45,rail:1};

ROADTEX.julRals=()=>pixTex(64,64,g=>{
  g.fillStyle='#8a8a90';g.fillRect(0,0,64,64);
  for(let k=0;k<160;k++){const v=(Math.random()*40)|0;g.fillStyle='rgb('+(100+v)+','+(100+v)+','+(106+v)+')';g.fillRect((Math.random()*64)|0,(Math.random()*64)|0,2,2);}
  for(let y=2;y<64;y+=10){g.fillStyle='#5a3a24';g.fillRect(6,y,52,5);g.fillStyle='rgba(240,245,250,.6)';g.fillRect(6,y,52,1);}   /* sleepers with snow on top */
  g.fillStyle='#4a4a52';g.fillRect(18,0,3,64);g.fillRect(43,0,3,64);                             /* the rails */
});

STAGES.push({ id:'luciataget', group:'jul', name:'LUCIATÅGET', sub:'LJUSÅSEN', event:'jul',
  order:39, modes:['race','tt','free','cup'],
  tag:'Luciamorgon på landet. Kör längs den gamla järnvägen, över Ljusåsen och runt sjön. Akta luciatåget vid övergången!',
  view:{i:36,lat:-3,h:3.5,to:{i:45,lat:2,h:2.5},fov:62,t:8.0},
  hw:8.4, bars:[0.85,0.6,0.85], laps:3,
  blurb:'Lucia morning in the Skåne countryside before dawn: a little old railway beside the road, its railcar dressed in candles as the Lucia train with the procession singing inside, the village station, the climb over Ljusåsen, the frozen lake and the farms with a star in every window.',
  role:'Stationen, järnvägsövergången och luciatåget, Ljusåsen och tunneln, sjön och gårdarna.',
  sky:[0xe8a8b8,0x1a2050], fog:[0xb8a8c8,60,420], amb:0x8a84a8, dif:0xffc8a0,
  road:'julVag', verge:'jul', edge:'jul', ground:'jul', terrain:{size:1200,seg:110},
  zones:[], stations:[[0.15,1],[0.7,1]], jumpSpec:[{at:640,h:2.6,drop:2.0,up:12,dn:7,rec:18}],
  ctrl:[[-100,2,-300],[150,2,-300],[300,2,-270],[400,3,-180],[402,4,-60],[399,5,60],[404,6,100],[472,12,145],[502,18,230],[492,16,320],
        [447,9,375],[407,6,415],[400,5,455],[350,3,580],[220,2,620],[80,2,600],[-60,2,620],[-200,3,580],[-300,4,480],[-330,4,340],
        [-300,3,200],[-330,2,60],[-300,2,-80],[-220,2,-220]].map(p=>[p[0]*LT_S,p[1],p[2]*LT_S]),
  routes:[
    {id:'tunneln',name:'TUNNELN',a:183,b:310,hw:4.6,side:-1,lead:20,leadLat:2,mid:[[0.5,0]],surface:'julSten',tex:'julRals',risk:0.3,
     blurb:'Straight under Ljusåsen through the old railway tunnel, on the sleepers. Much shorter than the road over the ridge, but narrow and very bumpy.'}],
  stamps:[
    {id:'lt1',dish:'Lussebulle',ini:'L',kind:'intro',route:'main',i:40,lat:-6.4,
     hint:'På perrongen vid stationen.',
     story:'A saffron bun from the station café, still warm, handed out to everyone who comes to see the Lucia train leave before dawn. The café makes them through the night of the twelfth. By seven o\u2019clock there is not a crumb left and the whole platform smells of saffron.'},
    {id:'lt2',dish:'Pepparkakor',ini:'P',kind:'route',route:'tunneln',f:0.5,lat:0,
     hint:'Mitt i tunneln under Ljusåsen.',
     story:'A tin of ginger biscuits left on a ledge halfway through the old railway tunnel. The story goes that a train driver put it there in the fifties for anyone who had to walk the tunnel, and somebody has refilled it every Lucia since. Nobody admits to being the one.'},
    {id:'lt3',dish:'Glöggkaka',ini:'G',kind:'air',route:'main',jump:0,after:4,lat:0,air:1.6,
     hint:'I luften över bäcken vid gårdarna.',
     story:'A soft spiced cake baked with glögg, raisins and orange peel, served in squares at the farms on Lucia morning with coffee. Some families put a candle in the middle of it. Some families have had to buy a new tablecloth.'}],
  postcard:{draw:(g,w,h)=>luciatagetPostcard(g,w,h),caption:'God Lucia från Ljusåsen!'},
  pa:{start:['God morgon och glad Lucia! Tåget går klockan sju.','Välkomna till stationen! Lussebullarna är slut. Redan.'],
      lap:['Ett varv till! Akta tåget vid övergången.','Varvet klart. Luciakören sjunger fortfarande.'],
      last:['Sista varvet! Sankta Lucia, ljusklara hägring!']},
  aiLook:0.6,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsLuciataget(H), scenery:()=>sceneryLuciataget()
});
/** a Lucia girl or a star boy in a white gown: a crown of candles, or a tall cone hat with a star; faces +z */
function ltSinger(lucia,star){
  const g=new THREE.Group(),W=jkM(0xf8f8f4);
  hoorBox(g,1,2.2,.7,W,0,1.1,0);hoorBox(g,1.04,.2,.74,jkM(lucia?0xd3202f:0xf8f8f4),0,1.6,0);
  hoorBox(g,.6,.6,.6,jkM(0xf0c8a0),0,2.5,0);hoorBox(g,.66,.25,.66,jkM(0xe8d080),0,2.85,-.05);
  hoorBox(g,.3,.6,.3,jkM(0xf8f0d8),.45,1.7,.4);                                     /* a candle in the hands */
  if(star){const h=new THREE.Mesh(flat(new THREE.ConeGeometry(.35,1.4,6)),W);h.position.y=3.5;g.add(h);}
  hoorMerge(g);
  const fl=jkM(0xffd060,{unlit:true});
  const f=new THREE.Mesh(flat(new THREE.BoxGeometry(.12,.25,.12)),fl);f.position.set(.45,2.15,.4);g.add(f);
  if(lucia){const cr=new THREE.Mesh(flat(new THREE.TorusGeometry(.38,.08,4,10).rotateX(Math.PI/2)),jkM(0x2a6a3a));cr.position.y=2.95;g.add(cr);
    for(let k=0;k<5;k++){const a=k/5*6.283,c=new THREE.Mesh(flat(new THREE.BoxGeometry(.1,.45,.1)),jkM(0xf8f8f4));c.position.set(Math.cos(a)*.38,3.2,Math.sin(a)*.38);g.add(c);
      const ff=new THREE.Mesh(flat(new THREE.BoxGeometry(.1,.16,.1)),fl);ff.position.set(Math.cos(a)*.38,3.5,Math.sin(a)*.38);g.add(ff);}}
  if(star){const st=jkStar(.25);st.position.set(0,4.4,0);g.add(st);}
  return g;
}
/** the Lucia train: an old red railcar dressed in candles, a crown of lights on the front;
    long along x, wheels at y=0 */
function ltRailcar(){
  const g=new THREE.Group(),Rd=jkM(0xa8281e),Cr=jkM(0xe8d8b0),Bk=jkM(0x1a1a1a),L=jkM(0xffd890,{unlit:true}),Sn=jkM(JKC.snow);
  hoorBox(g,9,2.6,2.8,Rd,0,2.1,0);hoorBox(g,9,.9,2.82,Cr,0,3.2,0);hoorBox(g,9.2,.4,3,Sn,0,4,0);
  for(let k=0;k<5;k++)for(const sd of [-1,1])hoorBox(g,1.1,.8,.1,L,-3.6+k*1.8,3.1,sd*1.42);
  for(const sd of [-1,1]){hoorBox(g,.1,1,1.8,L,sd*4.52,3.1,0);hoorBox(g,.2,.3,.3,jkM(0xfff0c0,{unlit:true}),sd*4.55,1.6,.8);hoorBox(g,.2,.3,.3,jkM(0xfff0c0,{unlit:true}),sd*4.55,1.6,-.8);}
  for(const x of [-3,3])for(const z of [-1,1])hoorBox(g,1.2,.9,.3,Bk,x,.45,z*1.1);
  hoorMerge(g);
  const fl=jkM(0xffd060,{unlit:true}),W=jkM(0xf8f8f4);
  for(const sd of [-1,1]){for(let k=0;k<7;k++){const c=new THREE.Mesh(flat(new THREE.BoxGeometry(.16,.7,.16)),W);c.position.set(sd*4.4,4.4,-1.2+k*.4);g.add(c);
      const f=new THREE.Mesh(flat(new THREE.BoxGeometry(.14,.22,.14)),fl);f.position.set(sd*4.4,4.9,-1.2+k*.4);g.add(f);}
    const wr=new THREE.Mesh(flat(new THREE.TorusGeometry(.6,.15,4,10).rotateY(Math.PI/2)),jkM(0x2a6a3a));wr.position.set(sd*4.6,2.4,0);g.add(wr);}
  return g;
}

function sceneryLuciataget(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||nearAlt(x,z,pad))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=LT.sec,TN=ALTS.find(r=>r.id==='tunneln');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}

  /* the railway: sleepers and rails beside the road, over the level crossing and into the tunnel */
  {const sl=rosInst(flat(new THREE.BoxGeometry(2.8,.22,.5)),jkM(0x5a3a24),1400),rl=rosInst(flat(new THREE.BoxGeometry(.16,.2,1)),jkM(0x6a6a74),1400);
    const piece=(x,y,z,yaw,len)=>{for(let k=0;k<len;k+=1.1){const px=x+Math.sin(yaw)*(k-len/2),pz=z+Math.cos(yaw)*(k-len/2);sl.put(px,y+.1,pz,yaw+Math.PI/2,1,1,1);}
      for(const o of [-.72,.72])rl.put(x+Math.cos(yaw)*o,y+.3,z-Math.sin(yaw)*o,yaw,1,1,len);};
    const run=(i0,i1,sd)=>{for(let i=i0;i<i1;i++){const p=at(i,sd*(HW+7));piece(p.x,meshY(p.x,p.z),p.z,yawAt(i),SEG*1.02);res(p.x,p.z,2.5);}};
    run(2,LT.cross-14,1);run(LT.cross+14,S.ridge-4,-1);
    /* the main line swings across the road at right angles, the branch to the tunnel leaves it on the far side */
    const bez=(A,C,B)=>{let px=A.x,pz=A.z;const n=14;for(let k=1;k<=n;k++){const t=k/n,u=1-t,x=u*u*A.x+2*u*t*C.x+t*t*B.x,z=u*u*A.z+2*u*t*C.z+t*t*B.z,L=Math.hypot(x-px,z-pz);
      piece((x+px)/2,meshY((x+px)/2,(z+pz)/2),(z+pz)/2,Math.atan2(x-px,z-pz),L*1.02);px=x;pz=z;}};
    bez(at(LT.cross-14,HW+7),at(LT.cross,HW+7),at(LT.cross,HW+18));
    bez(at(LT.cross,-(HW+18)),at(LT.cross,-(HW+7)),at(LT.cross+14,-(HW+7)));
    {const a=at(LT.cross,HW+18),b=at(LT.cross,-(HW+70)),L=Math.hypot(b.x-a.x,b.z-a.z),yaw=Math.atan2(b.x-a.x,b.z-a.z);
      const n=Math.ceil(L/2);for(let k=0;k<n;k++){const t=(k+.5)/n,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;
        const on=latAt(x,z)<HW+.5;piece(x,on?sy[LT.cross]-.08:meshY(x,z),z,yaw,L/n);if(!on)res(x,z,2.5);}
      /* barriers and crossbucks either side */
      for(const sd of [-1,1]){const q=at(LT.cross-sd*9,sd*(HW+2.2)),g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(LT.cross);world.add(g);
        hoorBox(g,.4,3,.4,jkM(0xf4f4f0),0,1.5,0);const X=jkM(0xf4f4f0),Rr=jkM(0xd3202f);
        const c1=hoorBox(g,2.6,.35,.1,X,0,3.4,.1);c1.rotation.z=.6;const c2=hoorBox(g,2.6,.35,.1,X,0,3.4,.1);c2.rotation.z=-.6;
        hoorMerge(g);
        const boom=new THREE.Group();boom.position.set(0,1.1,0);g.add(boom);
        for(let k=0;k<6;k++){const b2=new THREE.Mesh(flat(new THREE.BoxGeometry(.18,.18,1.2)),k%2?Rr:X);b2.position.set(0,0,0);b2.position.x=-sd*(.6+k*1.2);b2.rotation.y=Math.PI/2;boom.add(b2);}
        const lp=new THREE.Mesh(flat(new THREE.SphereGeometry(.3,6,4)),jkM(0xff3a2a,{unlit:true}));lp.position.set(0,2.4,.3);g.add(lp);
        LT.booms=(LT.booms||[]);LT.booms.push({boom,lp});res(q.x,q.z,3);}}
    sl.done();rl.done();
  }

  /* the station: the building, the platform with the Lucia procession waiting, lanterns */
  {const i=24,q=at(i,HW+19);if(free(q.x,q.z,10)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)-Math.PI/2;world.add(g);
      hoorBox(g,14,6,8,jkM(0xe8c890),0,3,0);for(const sd of [-1,1]){const r=hoorBox(g,15,.4,5.4,jkM(JKC.snow),0,6.8,sd*2.2);r.rotation.x=sd*.55;}
      for(let k=0;k<4;k++)hoorBox(g,1.4,2,.15,jkM(0xffd890,{unlit:true}),-5+k*3.4,3,-4.05);
      hoorBox(g,24,.8,4,jkM(0x8a8a90),0,.4,-7.2);hoorMerge(g);
      const t=sibSign('LJUSÅSEN','#1a3a6a','#fff6ec',128,16,8,1,9,'#ffd54a');t.position.set(0,5,-4.15);t.rotation.y=Math.PI;g.add(t);
      for(let k=0;k<7;k++){const m=ltSinger(k===3,k===1||k===5);m.position.set(-6+k*2,.8,-6.6);m.rotation.y=Math.PI;g.add(m);}
      res(q.x,q.z,15);}
    for(let i=4;i<S.ridge;i+=20){const p=at(i,-(HW+4));if(nearAlt(p.x,p.z,3))continue;const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.14,.18,5,6)),jkM(0x2a2a2a));pole.position.set(p.x,p.y+2.5,p.z);world.add(pole);
      const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.7,.8,.7)),jkM(0xffd890,{unlit:true}));l.position.set(p.x,p.y+5.2,p.z);world.add(l);}
  }

  /* Ljusåsen: tall candles along the ridge road, spruces, the tunnel's portals and shell */
  {const tr=[];for(let i=S.ridge;i<S.lake;i+=5)for(const sd of [-1,1]){const p=at(i,sd*(HW+9+H(i,sd)*16));if(free(p.x,p.z,3))tr.push([p.x,p.y,p.z,.9+H(i,sd+3)*.5]);}
    for(let i=S.ridge+6;i<S.lake-10;i+=9)for(const sd of [-1,1]){const p=at(i,sd*(HW+3.2));if(nearAlt(p.x,p.z,2))continue;
      const c=new THREE.Mesh(flat(new THREE.CylinderGeometry(.3,.3,3,6)),jkM(0xf8f8f4));c.position.set(p.x,p.y+1.5,p.z);world.add(c);
      const f=new THREE.Mesh(flat(new THREE.ConeGeometry(.25,.7,5)),jkM(0xffc040,{unlit:true}));f.position.set(p.x,p.y+3.4,p.z);world.add(f);}
    if(TN){const W=jkM(0x8a8078),Rf=jkM(0x6a6058),hw=TN.hw+1.6,top=6;
      const j0=Math.round(TN.n*.25),j1=Math.round(TN.n*.75);
      const wall=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),W,(j1-j0)*2+4),roof=rosInst(flat(new THREE.BoxGeometry(1,1,1)),Rf,(j1-j0)+4),mound=rosInst(flat(new THREE.SphereGeometry(1,8,5)),jkM(JKC.snow),(j1-j0));
      for(let j=j0;j<j1;j++){const y=TN.Y[j],yaw=Math.atan2(TN.FX[j],TN.FZ[j]);
        for(const sd of [-1,1])wall.put(TN.X[j]+TN.RX[j]*sd*hw,y-.2,TN.Z[j]+TN.RZ[j]*sd*hw,yaw,.8,top,SEG*1.15);
        roof.put(TN.X[j],y+top+.3,TN.Z[j],yaw,hw*2+1.6,.8,SEG*1.15);
        if(j%2===0)mound.put(TN.X[j],y+top-1,TN.Z[j],yaw,hw*2.6,5+Math.sin(j/(j1-j0)*Math.PI)*6,SEG*2.4);}
      wall.done();roof.done();mound.done();
      for(const jj of [j0,j1]){const yaw=Math.atan2(TN.FX[jj],TN.FZ[jj]),g=new THREE.Group();g.position.set(TN.X[jj],TN.Y[jj],TN.Z[jj]);g.rotation.y=yaw;world.add(g);
        const St=jkM(0x7a7068);for(const sd of [-1,1])hoorBox(g,2,top+1.4,1.6,St,sd*(hw+.6),(top+1.4)/2,0);hoorBox(g,hw*2+4,2,1.6,St,0,top+1.2,0);hoorBox(g,hw*2+4.4,.5,1.8,jkM(JKC.snow),0,top+2.4,0);hoorMerge(g);
        if(jj===j0){const t=sibSign('TUNNELN 1897','#3a3a40','#fff6ec',128,16,6,.9,9,'#ffd54a');t.position.set(0,top+1.2,-.85);t.rotation.y=Math.PI;g.add(t);}
        const lp=new THREE.Mesh(flat(new THREE.BoxGeometry(.5,.5,.5)),jkM(0xffd890,{unlit:true}));lp.position.set(0,top-.4,0);g.add(lp);}
      for(let j=j0;j<j1;j+=6){const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.6,.3,.6)),jkM(0xffd890,{unlit:true}));l.position.set(TN.X[j],TN.Y[j]+top-.2,TN.Z[j]);world.add(l);}
      for(let j=4;j<TN.n-4;j++){if(j>=j0&&j<j1)continue;res(TN.X[j],TN.Z[j],TN.hw+2);}
      for(let j=j0;j<j1;j++)res(TN.X[j],TN.Z[j],hw+6);
      const j=COMMIT+4,sg=jkBoard(['TUNNELN','GUPPIGT!'],6,2.2);
      sg.position.set(TN.X[j]-TN.RX[j]*(TN.hw+3),TN.Y[j],TN.Z[j]-TN.RZ[j]*(TN.hw+3));sg.rotation.y=Math.atan2(TN.FX[j],TN.FZ[j])+Math.PI+.6;world.add(sg);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}

  /* the lake: ice beside the road, a jetty, a few skaters' lanterns */
  {const i0=S.lake+50,c=at(i0,-(HW+48));let r=14;for(;r<60;r+=2){let ok=true;for(let a=0;a<6.283;a+=.3)if(latAt(c.x+Math.cos(a)*r,c.z+Math.sin(a)*r)<HW+5){ok=false;break;}if(!ok)break;}
    const y=meshY(c.x,c.z);const ice=new THREE.Mesh(new THREE.CircleGeometry(r,26).rotateX(-Math.PI/2),jkM(0xbfe0f2));ice.position.set(c.x,y+.15,c.z);world.add(ice);
    for(let k=0;k<10;k++){const a=k/10*6.283,x=c.x+Math.cos(a)*(r+1.5),z=c.z+Math.sin(a)*(r+1.5);const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.5,.6,.5)),jkM(0xffd890,{unlit:true}));l.position.set(x,meshY(x,z)+1.6,z);world.add(l);
      const p=new THREE.Mesh(flat(new THREE.CylinderGeometry(.08,.08,1.4,4)),jkM(0x2a2a2a));p.position.set(x,meshY(x,z)+.7,z);world.add(p);}
    res(c.x,c.z,r+3);
    const tr=[];for(let i=S.lake;i<S.farms;i+=6)for(const sd of [1]){const p=at(i,sd*(HW+8+H(i,sd)*14));if(free(p.x,p.z,3))tr.push([p.x,p.y,p.z,.9+H(i,2)*.5]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}

  /* the farms: red farmhouses with a star and a candle bridge in the windows, the brook at the jump */
  {for(let n=0;n<7;n++){const i=S.farms+10+n*30,sd=n%2?1:-1,q=at(i,sd*(HW+18+H(n,2)*8));if(!free(q.x,q.z,12))continue;
      const g=(typeof jgoFarm==='function'?jgoFarm(16+H(n,3)*8,5,[0xa8281e,0xe8d8b0,0xa8281e][n%3]):jkHouse(12,5));g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);
      const st=jkStar(.6);st.position.set(-2,3.4,5.3);g.add(st);
      for(let k=0;k<7;k++){const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.12,.3,.12)),jkM(0xffd060,{unlit:true}));l.position.set(2.4+(k-3)*.3,2.6+(3-Math.abs(k-3))*.12,5.3);g.add(l);}
      res(q.x,q.z,12);}
    const J=JUMPS[0];
    if(J){for(let k=-7;k<=7;k++){if(Math.abs(k)<2)continue;const p=at(J.at+4,k*4.4),m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,5).rotateX(-Math.PI/2),jkM(0xbfe0f2));m.position.set(p.x,meshY(p.x,p.z)+.08,p.z);m.rotation.y=yawAt(J.at);world.add(m);}
      for(const sd of [-1,1]){const q=at(J.at-2,sd*(HW+6));const g=jkBoard([sd>0?'HOPPA!':'BÄCKEN'],6,2.2);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(J.at)+Math.PI;world.add(g);res(q.x,q.z,5);}}
    const tr=[];for(let i=S.farms;i<N;i+=7)for(const sd of [-1,1]){const p=at(i,sd*(HW+10+H(i,sd)*16));if(free(p.x,p.z,3))tr.push([p.x,p.y,p.z,.8+H(i,sd+5)*.5]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}
  jkArch(14,'JULAFTONSCUPEN · LUCIATÅGET');
  jkSnowfall(220);
}

function hazardsLuciataget(H){
  jkLife(H);
  /* LUCIATÅGET: the candle-lit railcar crosses the road at the level crossing, barriers down */
  const g=ltRailcar();
  gkRoller(H,{id:'luciataget',i:LT.cross,R:3,mesh:g,ride:.01,period:11,phase:6,warn:1.8,cross:2.6,span:HW+12,push:8,slow:.45,hop:3,face:0,
    say:'LUCIATÅGET! DET STANNAR INTE',spin:(m,v,dir,live)=>{
      const on=live||(m.visible);for(const B of LT.booms||[]){B.boom.rotation.z=on?0:1.35*Math.sign(B.boom.children[0].position.x||1);}}});
}

function luciatagetPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1a2050');gr.addColorStop(.75,'#e8a8b8');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<30;k++)R('#ffffff',(k*37)%w,(k*23)%70,2,2);
  R('#eef3f7',0,96,w,h-96);
  /* the ridge and the tunnel */
  g.fillStyle='#dce4ee';g.beginPath();g.moveTo(0,96);g.quadraticCurveTo(w*.5,40,w,96);g.fill();
  g.fillStyle='#3a3a40';g.beginPath();g.arc(w*.5,96,14,Math.PI,0);g.fill();
  /* the railcar with candles */
  R('#a8281e',30,76,70,18);R('#e8d8b0',30,72,70,5);for(let k=0;k<5;k++)R('#ffd890',36+k*13,79,8,6);
  for(let k=0;k<6;k++){R('#f8f8f4',34+k*12,62,3,10);R('#ffd060',34+k*12,58,3,4);}
  R('#1a1a1a',36,94,12,4);R('#1a1a1a',80,94,12,4);
  R('#5a3a24',0,98,w,3);
  g.fillStyle='#fff6ec';g.font='italic 900 12px sans-serif';g.fillText('GOD LUCIA!',8,16);
}
