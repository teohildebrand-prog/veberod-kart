"use strict";
/* ───────── Julgransodlingen ───────── */
/* ADVENTSCUPEN, round 3 (the Christmas pack, Teo 2026-12-25): a Christmas tree farm on the
   rolling hills of inland Skåne, on the second Sunday of Advent when half the county comes out
   to cut its own tree. Three laps: out of the farmyard past the shop and the bonfire, round the
   east field and up Granbacken between the planted rows, through the big netting funnel at the
   top, down into the south plantation, home along the field road and over the frozen ditch.
   GRANRADERNA cuts straight through the young trees on the hilltop: much shorter than the road
   round the plantation, but the snow between the rows is deep. A netted tree, as round as a
   barrel, rolls down the hill across the road now and then. */
const JGO={sec:{yard:0,field:65,climb:173,top:291,plant:352,back:562,ditch:600},roll:250,net:300};

STAGES.push({ id:'julgransodlingen', group:'jul', name:'JULGRANSODLINGEN', sub:'GRANBACKEN', event:'jul',
  order:36, modes:['race','tt','free','cup'],
  tag:'Hugg din egen gran! Kör ut från gården, uppför Granbacken genom nättratten och runt planteringen, hem över det frusna diket.',
  view:{i:278,lat:-5,h:5,to:{i:312,lat:0,h:7},fov:62},
  hw:8.4, bars:[0.85,0.6,0.85], laps:3,
  blurb:'A Christmas tree farm on the rolling hills of inland Skåne on the second Sunday of Advent: the red farmyard with its shop and bonfire, Granbacken between the planted rows, the giant netting funnel on the hilltop, the deep south plantation and the frozen ditch on the field road home.',
  role:'Gården, Granbacken och den rullande granen, nättratten, planteringen och diket.',
  sky:[0xc8d8ea,0x3a5078], fog:[0xdce6ee,70,440], amb:0x8ea0b4, dif:0xfff0dc,
  road:'julVag', verge:'jul', edge:'jul', ground:'jul', terrain:{size:1200,seg:110},
  zones:[], stations:[[0.1,1],[0.9,1]], jumpSpec:[{at:600,h:2.6,drop:2.0,up:12,dn:7,rec:18}],
  ctrl:[[-280,2,200],[-100,2,212],[60,3,205],[190,6,165],[245,10,70],[235,15,-40],[170,18,-120],[80,15,-155],[10,12,-162],
        [-50,9,-200],[-70,6,-280],[-140,4,-330],[-215,4,-310],[-250,5,-250],[-275,6,-195],[-320,6,-160],[-390,5,-80],[-430,4,20],[-440,3,110],[-390,2,180]],
  routes:[
    {id:'granraderna',name:'GRANRADERNA',a:345,b:562,hw:6,side:-1,lead:20,leadLat:7,mid:[[0.5,0]],surface:'julSno',tex:'julSno',risk:0.3,
     blurb:'Straight through the rows of young trees on the hilltop. Much shorter than the road round the plantation, but nobody has ploughed between the rows.'}],
  stamps:[
    {id:'jgo1',dish:'Risgrynsgröt',ini:'R',kind:'intro',route:'main',i:40,lat:-6.4,
     hint:'Vid gårdsbutiken, där grytan står på.',
     story:'Rice porridge cooked slowly in milk with a cinnamon stick, eaten with more cinnamon, sugar and a pat of butter melting in the middle. One almond is hidden in the pot; whoever finds it will marry within the year, or has to make up a rhyme, depending on whose family you ask. The farm keeps a pot on for the tree buyers, and the almond is never found.'},
    {id:'jgo2',dish:'Glögg',ini:'G',kind:'route',route:'granraderna',f:0.5,lat:0,
     hint:'Mitt bland granraderna, hos skogshuggarna.',
     story:'Hot spiced wine, or for drivers the grape-juice kind, with cloves, cardamom, cinnamon and orange peel, served with raisins and blanched almonds in the cup and eaten with a teaspoon. The tree cutters out in the rows keep a thermos of it by the saw. They say it keeps you warm. It mostly keeps you cutting the wrong tree.'},
    {id:'jgo3',dish:'Kola',ini:'K',kind:'air',route:'main',jump:0,after:4,lat:-4.4,air:1.4,
     hint:'Högt över det frusna diket.',
     story:'Soft caramels of cream, sugar and syrup, cooked until a drop sets in cold water, cut into squares and twisted into waxed paper. They pull out fillings and nobody cares. The farmer\u2019s family sells them in paper bags at the shop, and the bags are always lighter than they look.'}],
  postcard:{draw:(g,w,h)=>julgransodlingenPostcard(g,w,h),caption:'God jul från granbacken!'},
  pa:{start:['Välkomna till julgransodlingen! Sågen lånar ni i butiken.','Hugg din egen gran! Men inte från vägkanten, tack.'],
      lap:['Ett varv till! Akta granen i backen.','Varvet klart. Har ni hittat en rak gran än?'],
      last:['Sista varvet! Nättratten väntar.']},
  aiLook:0.6,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsJulgransodlingen(H), scenery:()=>sceneryJulgransodlingen()
});

/** a netted tree on its side: a tapered green bundle wrapped in white netting; axis along z */
function jgoBundle(len,r){
  const g=new THREE.Group(),G=jkM(0x1d5a34),W=jkM(0xf4f4ec),T=jkM(JKC.dwood);
  const body=new THREE.Mesh(flat(new THREE.CylinderGeometry(r*.35,r,len,8).rotateX(Math.PI/2)),G);g.add(body);
  for(let k=0;k<5;k++){const t=(k+.5)/5,rr=r*(1-t*.65)+.08;const ring=new THREE.Mesh(flat(new THREE.TorusGeometry(rr,.08,3,8)),W);ring.position.z=-len/2+t*len;g.add(ring);}
  for(let a=0;a<8;a++){const st=new THREE.Mesh(flat(new THREE.BoxGeometry(.1,.1,len)),W);const c=Math.cos(a*.785),sn=Math.sin(a*.785);st.position.set(c*r*.7,sn*r*.7,0);st.rotation.set(-sn*.25,c*.25,0);g.add(st);}
  const tr=new THREE.Mesh(flat(new THREE.CylinderGeometry(.22,.22,1.2,6).rotateX(Math.PI/2)),T);tr.position.z=-len/2-.5;g.add(tr);
  return g;
}
/** a tractor pulling a flat trailer stacked with netted trees; faces +z, wheels at y=0 */
function jgoTractor(){
  const g=new THREE.Group(),Rd=jkM(0xc8281e),Bk=jkM(0x1a1a1a),Gl=jkM(0x9ac8e8),W=jkM(JKC.snow);
  hoorBox(g,2,1.4,3.2,Rd,0,1.6,1.6);hoorBox(g,1.9,1.9,1.8,Gl,0,3,-.2);hoorBox(g,2.1,.2,2,Rd,0,4,-.2);hoorBox(g,2.1,.25,2,W,0,4.2,-.2);
  hoorBox(g,.25,1,.25,Bk,.5,2.6,2.6);
  hoorBox(g,3,.3,6,jkM(0x6a4a2a),0,1.1,-5.6);hoorBox(g,.3,.3,2,Bk,0,1,-2.4);
  hoorMerge(g);
  for(const [x,z,r] of [[-1.15,2.3,.7],[1.15,2.3,.7],[-1.25,-.4,1.2],[1.25,-.4,1.2],[-1.6,-4.4,.6],[1.6,-4.4,.6],[-1.6,-6.8,.6],[1.6,-6.8,.6]]){
    const w=new THREE.Mesh(flat(new THREE.CylinderGeometry(r,r,.6,10).rotateZ(Math.PI/2)),Bk);w.position.set(x,r,z);g.add(w);}
  for(let k=0;k<5;k++){const b=jgoBundle(4.4,.75);b.position.set(-1+(k%3)*1,1.9+Math.floor(k/3)*1.2,-5.6);g.add(b);}
  return g;
}
/** a Skåne farmhouse: long, low, red with white corners and a snowy roof, lit windows; faces +z */
function jgoFarm(w,h,col){
  const g=new THREE.Group(),Wl=jkM(col||0xa8281e),C=jkM(0xf4f0e8),Sn=jkM(JKC.snow),L=jkM(0xffd890,{unlit:true});
  const D=Math.min(9,w*.5);hoorBox(g,w,h,D,Wl,0,h/2,0);
  for(const x of [-w/2,w/2])for(const z of [-D/2,D/2])hoorBox(g,.4,h,.4,C,x,h/2,z);
  for(const sd of [-1,1]){const r=hoorBox(g,w+.8,.5,D*.72,Sn,0,h+D*.24,sd*D*.27);r.rotation.x=sd*.72;}
  for(let k=0;k<Math.floor(w/4);k++){const x=-w/2+2+k*4;hoorBox(g,1.2,1.4,.15,L,x,h*.55,D/2+.05);hoorBox(g,1.5,.18,.2,C,x,h*.55+.8,D/2+.08);}
  hoorMerge(g);return g;
}

function sceneryJulgransodlingen(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||nearAlt(x,z,pad))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=JGO.sec,GR=ALTS.find(r=>r.id==='granraderna');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}

  /* the farmyard: the shop, the farmhouse and the barn, the bonfire, stacks of netted trees */
  {const q=at(40,-(HW+22));if(free(q.x,q.z,12)){const g=jgoFarm(22,5);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(40)+Math.PI/2;world.add(g);
      const sg=sibSign('GÅRDSBUTIK','#7a0e18','#fff6ec',128,16,11,1.4,9,'#ffd54a');sg.position.set(0,6.6,5.2);g.add(sg);res(q.x,q.z,14);}
    const b=at(72,-(HW+34));if(free(b.x,b.z,14)){const g=jgoFarm(30,8,0x8a2018);g.position.set(b.x,b.y,b.z);g.rotation.y=yawAt(72)+Math.PI/2;world.add(g);res(b.x,b.z,18);}
    const f=at(14,HW+24);if(free(f.x,f.z,10)){const g=jgoFarm(18,5,0xe8d8b0);g.position.set(f.x,f.y,f.z);g.rotation.y=yawAt(14)-Math.PI/2;world.add(g);res(f.x,f.z,12);}
    /* the sign by the road */
    {const p=at(4,HW+6);const g=jkBoard(['JULGRANAR','HUGG SJÄLV!'],7,2.6);g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(4)+Math.PI;world.add(g);res(p.x,p.z,4);}
    /* the bonfire: logs, flickering flames, people round it */
    {const p=at(58,HW+16);if(free(p.x,p.z,6)){const g=new THREE.Group();g.position.set(p.x,p.y,p.z);world.add(g);
      for(let k=0;k<5;k++){const l=hoorBox(g,.5,.5,3.4,jkM(JKC.dwood),0,.3,0);l.rotation.y=k*.63;}
      for(let k=0;k<8;k++){const a=k/8*6.283;hoorBox(g,.8,.5,.8,jkM(0x8a8a90),Math.cos(a)*2,.25,Math.sin(a)*2);}
      hoorMerge(g);
      const fl=[0xffd54a,0xff8a2a,0xff3a1a].map((c,k)=>{const m=new THREE.Mesh(flat(new THREE.ConeGeometry(1.1-k*.25,2.6-k*.4,6)),jkM(c,{unlit:true}));m.position.y=1.5+k*.3;g.add(m);return m;});
      GK.anim.push(()=>{fl.forEach((m,k)=>{m.scale.set(1,1+Math.sin(clock*9+k*2)*.18,1);m.rotation.y=clock*(k+1);});});
      for(let k=0;k<5;k++){const a=k/5*6.283+.4,m=new THREE.Group();m.position.set(Math.cos(a)*4.2,0,Math.sin(a)*4.2);m.rotation.y=-a-Math.PI/2;g.add(m);
        hoorBox(m,.9,1.4,.6,jkM([0xd3202f,0x3a6ad8,0x1f7a3e,0xe8a020,0x6e1f2c][k]),0,1.5,0);hoorBox(m,.6,.6,.6,jkM(0xf0c8a0),0,2.5,0);hoorBox(m,.66,.4,.66,jkM(JKC.red),0,2.9,0);hoorBox(m,.7,.8,.5,jkM(0x2a2a3a),0,.4,0);hoorMerge(m);}
      res(p.x,p.z,7);}}
    /* stacks of netted trees leaning on racks along the yard */
    for(let n=0;n<6;n++){const i=22+n*9,p=at(i,-(HW+6));if(!free(p.x,p.z,3))continue;const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(i);world.add(g);
      hoorBox(g,.2,2,6,jkM(JKC.dwood),-.8,1,0);hoorMerge(g);
      for(let k=0;k<4;k++){const b=jgoBundle(3.6,.6);b.rotation.x=-1.1;b.position.set(-.2,1.6,-2.2+k*1.4);g.add(b);}res(p.x,p.z,4);}
    /* the tractor parked by the barn */
    {const p=at(96,-(HW+14));if(free(p.x,p.z,8)){const t=jgoTractor();t.position.set(p.x,p.y,p.z);t.rotation.y=yawAt(96);world.add(t);res(p.x,p.z,9);}}
    /* lights across the yard road */
    for(let i=10;i<110;i+=25){const a=at(i,-(HW+3)),b=at(i,HW+3);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.16,.2,7,6)),jkM(JKC.dwood));pole.position.set(p.x,p.y+3.5,p.z);world.add(pole);}
      jkLights({x:a.x,y:a.y+6.8,z:a.z},{x:b.x,y:b.y+6.8,z:b.z},12,1.4);}
  }

  /* NÄTTRATTEN: the netting funnel on the hilltop, a red steel ring you drive through, strung with netting */
  {const i0=JGO.net,R=HW+3.2,Rd=jkM(0xc8281e),W=jkM(0xf4f4ec);
    for(let r=0;r<3;r++){const i=i0+r*4,q=mainPt(i,0),g=new THREE.Group();g.position.set(q.x,sy[((i%N)+N)%N],q.z);g.rotation.y=q.yaw;world.add(g);
      const rr=R+(2-r)*1.2;
      for(let k=0;k<10;k++){const a=k/10*Math.PI;const x=Math.cos(a)*rr,y=Math.sin(a)*rr*.75+.2;const b=hoorBox(g,.8,rr*.34,.8,Rd,x,y,0);b.rotation.z=a;}
      hoorBox(g,.9,.9,.9,Rd,-rr,0,0);hoorBox(g,.9,.9,.9,Rd,rr,0,0);
      if(r===0){const sg=sibSign('NÄTTRATTEN','#c8281e','#ffffff',128,16,10,1.3,9,'#ffd54a');sg.position.set(0,rr*.75+1.4,.5);g.add(sg);}
      hoorMerge(g);}
    /* netting strands between the rings */
    for(let k=1;k<10;k++){const a=k/10*Math.PI;const p0=mainPt(i0,0),p1=mainPt(i0+8,0),r0=R+2.4,r1=R;
      const lat0=Math.cos(a)*r0,lat1=Math.cos(a)*r1,y0=Math.sin(a)*r0*.75+.2,y1=Math.sin(a)*r1*.75+.2;
      const A=mainPt(i0,lat0),B=mainPt(i0+8,lat1),ya=sy[i0%N]+y0,yb=sy[(i0+8)%N]+y1;
      const L=Math.hypot(B.x-A.x,yb-ya,B.z-A.z),m=new THREE.Mesh(flat(new THREE.BoxGeometry(.12,.12,L)),W);
      m.position.set((A.x+B.x)/2,(ya+yb)/2,(A.z+B.z)/2);m.lookAt(B.x,yb,B.z);world.add(m);}
    for(const sd of [-1,1]){const p=at(i0+2,sd*(HW+12));if(free(p.x,p.z,6)){const b=jgoBundle(5,.9);b.position.set(p.x,p.y+.9,p.z);b.rotation.y=yawAt(i0)+sd*.4;world.add(b);res(p.x,p.z,4);}}
  }

  /* the plantation: trees in straight planted rows, each block its own age, all over the hills */
  {const tr=[],blk=(x,z)=>H(Math.floor(x/60)+.37,Math.floor(z/60)+.61);
    for(let x=-520;x<=320;x+=8)for(let z=-380;z<=260;z+=8){
      const d=latAt(x,z);if(d>90)continue;
      const b=blk(x,z),s=.45+b*.9+H(x,z)*.12;if(b<.05)continue;           /* a cleared block now and then */
      if(!free(x,z,4+s*2))continue;
      const y=meshY(x,z);if(!isFinite(y))continue;tr.push([x,y,z,s]);}
    /* the young trees inside the plantation lobe, close to the lane on both sides */
    if(GR)for(let j=6;j<GR.n-6;j+=2)for(const sd of [-1,1])for(const o of [GR.hw+4,GR.hw+9]){
      const x=GR.X[j]+GR.RX[j]*sd*o,z=GR.Z[j]+GR.RZ[j]*sd*o;if(latAt(x,z)<HW+4)continue;tr.push([x,meshY(x,z),z,.55+H(j,sd)*.25]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2);
  }

  /* the tree cutters in the rows with their saws, and a sign at the lane's mouth */
  if(GR){for(let n=0;n<6;n++){const j=Math.round(GR.n*(.15+n*.14)),sd=n%2?1:-1,o=GR.hw+2.6;
      const x=GR.X[j]+GR.RX[j]*sd*o,z=GR.Z[j]+GR.RZ[j]*sd*o,m=new THREE.Group();m.position.set(x,meshY(x,z),z);m.rotation.y=Math.atan2(GR.FX[j],GR.FZ[j])+sd*Math.PI/2;world.add(m);
      hoorBox(m,.9,1.4,.6,jkM(n%2?0xc8281e:0x2a5a3a),0,1.5,0);hoorBox(m,.6,.6,.6,jkM(0xf0c8a0),0,2.5,0);hoorBox(m,.66,.4,.66,jkM(0x3a3a5a),0,2.9,0);hoorBox(m,.7,.8,.5,jkM(0x2a2a3a),0,.4,0);
      hoorBox(m,.1,.5,1.4,jkM(0xe8a020),.5,1.4,.6);hoorMerge(m);}
    const j0=COMMIT+4,sg=jkBoard(['GRANRADERNA','DJUPSNÖ!'],7,2.4);
    sg.position.set(GR.X[j0]-GR.RX[j0]*(GR.hw+3.5),GR.Y[j0],GR.Z[j0]-GR.RZ[j0]*(GR.hw+3.5));sg.rotation.y=Math.atan2(GR.FX[j0],GR.FZ[j0])+Math.PI+.6;world.add(sg);}

  /* the frozen ditch under the jump: a strip of blue ice off both sides, reeds, warning boards */
  {const J=JUMPS[0];
    if(J){for(const sd of [-1,1]){for(let k=0;k<6;k++){const o=sd*(HW+3+k*8),p=at(J.at+6,o),m=new THREE.Mesh(new THREE.PlaneGeometry(8.4,5).rotateX(-Math.PI/2),jkM(0xbfe0f2));
          m.position.set(p.x,p.y+.06,p.z);m.rotation.y=yawAt(J.at);world.add(m);res(p.x,p.z,4);}
        const q=at(J.at,sd*(HW+6));const g=jkBoard([sd>0?'HOPPA!':'DIKET'],6,2.2);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(J.at)+Math.PI;world.add(g);res(q.x,q.z,5);}}
  }
  jkArch(18,'ADVENTSCUPEN · JULGRANSODLINGEN');
  jkSnowfall(220);
}

function hazardsJulgransodlingen(H){
  jkLife(H);
  /* DEN RULLANDE GRANEN: a netted tree, as round as a barrel, rolls down Granbacken across the road */
  const g=new THREE.Group(),b=jgoBundle(5.4,1.9);g.add(b);
  gkRoller(H,{id:'granen',i:JGO.roll,R:1.9,mesh:g,period:9,phase:3,warn:1.3,cross:2.4,span:HW+9,push:7,slow:.4,hop:3,face:0,
    say:'EN JULGRAN! RAKT I SIDAN',spin:(m,v,dir)=>{b.rotation.z=-dir*v*2*(HW+9)/1.9;}});
}

function julgransodlingenPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a5078');gr.addColorStop(.7,'#c8d8ea');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<40;k++)R('#ffffff',(k*37)%w,(k*23)%90,2,2);
  /* the hills */
  g.fillStyle='#eef3f7';g.beginPath();g.moveTo(0,h);g.lineTo(0,70);g.quadraticCurveTo(w*.3,40,w*.6,66);g.quadraticCurveTo(w*.8,80,w,58);g.lineTo(w,h);g.fill();
  /* rows of trees */
  const tree=(x,y,s)=>{g.fillStyle='#1d5a34';g.beginPath();g.moveTo(x,y-s*2.2);g.lineTo(x-s,y);g.lineTo(x+s,y);g.fill();g.fillStyle='#fff';g.fillRect(x-1,y-s*2.2,2,2);};
  for(let r=0;r<4;r++)for(let k=0;k<12;k++)tree(8+k*18+(r%2)*9,72+r*13,4+r*1.6);
  /* the red farmhouse */
  R('#a8281e',w-70,92,52,22);g.fillStyle='#f4f8ff';g.beginPath();g.moveTo(w-74,92);g.lineTo(w-44,80);g.lineTo(w-14,92);g.fill();
  R('#ffd890',w-62,99,7,7);R('#ffd890',w-48,99,7,7);R('#ffd890',w-34,99,7,7);
  g.fillStyle='#7a0e18';g.font='italic 900 12px sans-serif';g.fillText('GOD JUL!',8,16);
}
