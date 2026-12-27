"use strict";
/* ───────── Pepparkaksbyn ───────── */
/* ADVENTSCUPEN, round 2 (the Christmas pack, Teo 2026-12-25): a Skåne village where every house
   is baked. Gingerbread walls with white icing, gumdrops on the roof ridges, candy-cane posts
   along a cobbled main street. Three laps: down the main street, up the hill to the bakery
   with its smoking chimney, down past the church to Kanelsjön, the frozen pond, round its
   south shore, then west over the sugar-cube jump and home through the gingerbread woods.
   ISVÄGEN cuts straight across the pond on the ice: much shorter, very little grip. A giant
   gingerbread heart rolls across the road below the bakery now and then. */
const PKB={sec:{street:0,climb:150,bakery:268,down:300,pond:350,west:565,woods:630},roll:140,
  smoke:null};

STAGES.push({ id:'pepparkaksbyn', group:'jul', name:'PEPPARKAKSBYN', sub:'KANELSJÖN', event:'jul',
  order:35, modes:['race','tt','free','cup'],
  tag:'En by där allt är bakat. Kör längs kullerstensgatan, upp till bageriet, runt den frusna Kanelsjön och över sockerbitshoppet.',
  view:{i:60,lat:-4,h:6,to:{i:100,lat:-30,h:10},fov:62},
  hw:8.4, bars:[0.85,0.6,0.85], laps:3,
  blurb:'A Skåne village where every house is baked: gingerbread walls with white icing, gumdrops on the roofs, candy-cane posts along the cobbled main street. Up the hill to the bakery with its smoking chimney, round the frozen pond, over the sugar-cube jump and home through the gingerbread woods.',
  role:'Kullerstensgatan, backen till bageriet och pepparkakshjärtat, Kanelsjön och sockerbitshoppet.',
  sky:[0xf2c8d6,0x4a3a7a], fog:[0xf0d8e0,70,430], amb:0x9a8eb4, dif:0xffe0c8,
  road:'julVag', verge:'jul', edge:'jul', ground:'jul', terrain:{size:1200,seg:110},
  zones:[[18,112,'julSten']], stations:[[0.1,1],[0.95,1]], jumpSpec:[{at:604,h:2.6,drop:2.0,up:12,dn:7,rec:18}],
  ctrl:[[-300,2,205],[-120,2,212],[60,2,208],[200,4,180],[300,8,120],[345,12,30],[330,13,-50],[260,11,-100],[160,7,-115],[90,4,-124],
        [40,3,-168],[2,2,-262],[-70,2,-312],[-152,2,-288],[-196,2,-212],[-222,2,-138],[-275,3,-100],[-320,4,0],[-400,3,60],[-445,2,130],[-410,2,190]],
  routes:[
    {id:'isvagen',name:'ISVÄGEN',a:350,b:562,hw:6,side:-1,lead:20,leadLat:7,mid:[[0.5,0]],surface:'julIs',tex:'julIs',risk:0.3,
     blurb:'Straight across Kanelsjön on the ice, past the gingerbread skaters. Much shorter than the shore road, but the ice has almost no grip.'}],
  stamps:[
    {id:'pkb1',dish:'Pepparkaksdeg',ini:'P',kind:'intro',route:'main',i:60,lat:-6.4,
     hint:'Utanför bagarens fönster på kullerstensgatan.',
     story:'Raw gingerbread dough, dark with syrup, cinnamon, ginger and cloves, rested overnight in the cold. Every grown-up says you must not eat it raw, and every grown-up eats it raw while rolling it out. The village baker leaves a bowl on the windowsill to cool, which everybody knows is not an accident.'},
    {id:'pkb2',dish:'Varm choklad',ini:'C',kind:'route',route:'isvagen',f:0.5,lat:0,
     hint:'Mitt ute på isen, hos skridskoåkarna.',
     story:'Hot chocolate from a thermos on the ice, too sweet and with skin on top, drunk in mittens that make the cup impossible to hold. The gingerbread skaters on Kanelsjön keep a flask by the lantern in the middle. They never drink it themselves; gingerbread goes soft.'},
    {id:'pkb3',dish:'Polkagris',ini:'K',kind:'air',route:'main',jump:0,after:5,lat:0,air:2.6,
     hint:'Högt över sockerbitshoppet.',
     story:'A twisted stick of peppermint rock, white with a red stripe, pulled by hand while the sugar is still warm. Hung on the tree, broken in the pocket, sucked to a sharp point by Boxing Day. The sugar-cube jump at the edge of the village is said to be built from the leftovers of a very ambitious batch.'}],
  postcard:{draw:(g,w,h)=>pepparkaksbynPostcard(g,w,h),caption:'God jul från Pepparkaksbyn!'},
  pa:{start:['Välkomna till Pepparkaksbyn! Ät inte på husen.','Bagaren har ugnen på. Det luktar kanel hela vägen.'],
      lap:['Ett varv till! Akta isen på Kanelsjön.','Varvet klart. Bagaren har bakat ett nytt hus.'],
      last:['Sista varvet! Glasyren håller inte länge till.']},
  aiLook:0.8,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsPepparkaksbyn(H), scenery:()=>sceneryPepparkaksbyn()
});

/** a gingerbread house: brown walls with white icing round every edge, a scalloped icing roof,
    gumdrops on the ridge, lit windows with icing frames, a candy cane by the door; faces +z, base at y=0 */
function pkHouse(w,h,lit,tone){
  const g=new THREE.Group(),G=jkM(tone||0xa8622a),I=jkM(0xfffaf2),D=w*.62;
  const L=jkM(lit===false?0x3a2418:0xffd070,{unlit:lit!==false});
  hoorBox(g,w,h,D,G,0,h/2,0);
  for(const x of [-w/2,w/2])for(const z of [-D/2,D/2])hoorBox(g,.3,h,.3,I,x,h/2,z);      /* icing on the corners */
  hoorBox(g,w+.2,.3,.3,I,0,.15,D/2);hoorBox(g,w+.2,.3,.3,I,0,h,D/2);
  for(const sd of [-1,1]){const r=hoorBox(g,w*1.12,.5,D*.66,G,0,h+D*.2,sd*D*.24);r.rotation.x=sd*.66;
    const e=hoorBox(g,w*1.14,.35,.35,I,0,h+.05,sd*D*.5);e.rotation.x=sd*.66;                   /* the icing drip along the eaves */
    for(let k=0;k<6;k++){const x=-w*.5+w*(k+.5)/6;hoorBox(g,.5,.5,.3,I,x,h-.25,sd*(D*.5+.12));}}
  hoorBox(g,w*1.14,.4,.5,I,0,h+D*.42,0);                                                         /* the ridge */
  for(let k=0;k<5;k++)hoorBox(g,.55,.5,.55,jkM([0xff3a5a,0x4fe07a,0xffd54a,0x5ab4ff,0xff8a2a][k]),-w*.4+k*w*.2,h+D*.42+.4,0);
  hoorBox(g,w*.18,h*.5,.15,jkM(0x5a2a14),0,h*.25,D/2+.05);hoorBox(g,w*.22,.25,.2,I,0,h*.5,D/2+.08);  /* the door */
  for(const x of [-w*.32,w*.32]){hoorBox(g,w*.16,h*.24,.15,L,x,h*.55,D/2+.06);
    hoorBox(g,w*.2,.22,.2,I,x,h*.68,D/2+.1);hoorBox(g,w*.2,.22,.2,I,x,h*.42,D/2+.1);}
  hoorMerge(g);
  const c=pkCane(1.6);c.position.set(w*.16,0,D/2+.8);g.add(c);
  return g;
}
/** a candy cane: red and white rings up a post, the hook at the top; base at y=0 */
function pkCane(s){
  const g=new THREE.Group(),Rd=jkM(0xe0203a),W=jkM(0xfffaf2);
  for(let k=0;k<8;k++)hoorBox(g,.34*s,.5*s,.34*s,k%2?Rd:W,0,.25*s+k*.5*s,0);
  for(let k=0;k<5;k++){const a=k/4*Math.PI;hoorBox(g,.34*s,.34*s,.34*s,k%2?Rd:W,(1-Math.cos(a))*.45*s,4*s+Math.sin(a)*.45*s,0);}
  hoorMerge(g);return g;
}
/** a gingerbread man, arms out, icing buttons and smile; faces +z, feet at y=0 */
function pkMan(s){
  const g=new THREE.Group(),G=jkM(0xb06a2e),I=jkM(0xfffaf2);
  hoorBox(g,1.6*s,2*s,.5*s,G,0,2.4*s,0);
  const hd=new THREE.Mesh(flat(new THREE.CylinderGeometry(.85*s,.85*s,.5*s,10).rotateX(Math.PI/2)),G);hd.position.y=4.1*s;g.add(hd);
  for(const sd of [-1,1]){hoorBox(g,1.3*s,.6*s,.5*s,G,sd*1.3*s,2.9*s,0).rotation.z=sd*.35;hoorBox(g,.65*s,1.6*s,.5*s,G,sd*.5*s,.8*s,0).rotation.z=sd*.15;}
  for(let k=0;k<3;k++)hoorBox(g,.25*s,.25*s,.1*s,jkM([0xff3a5a,0x4fe07a,0xffd54a][k]),0,3*s-k*.55*s,.3*s);
  for(const sd of [-1,1])hoorBox(g,.18*s,.18*s,.1*s,I,sd*.3*s,4.3*s,.28*s);
  hoorBox(g,.7*s,.12*s,.1*s,I,0,3.8*s,.28*s);
  hoorMerge(g);return g;
}

function sceneryPepparkaksbyn(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||nearAlt(x,z,pad))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=PKB.sec,IV=ALTS.find(r=>r.id==='isvagen');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}
  const tones=[0xa8622a,0x9a5624,0xb87036,0x8e4e20];

  /* the main street: gingerbread houses shoulder to shoulder, candy canes, lights over the road */
  {let n=0;
    for(let i=8;i<S.climb-4;i+=7)for(const sd of [-1,1]){
      const q=at(i,sd*(HW+9+H(i,sd)*2));if(!free(q.x,q.z,7))continue;
      const g=pkHouse(8+H(i,sd+3)*4,4.5+H(i,sd+5)*2.5,true,tones[n++%4]);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);res(q.x,q.z,7);}
    for(let i=6;i<S.climb;i+=8)for(const sd of [-1,1]){const q=at(i,sd*(HW+3.4));if(nearAlt(q.x,q.z,2))continue;const c=pkCane(1);c.position.set(q.x,q.y,q.z);c.rotation.y=yawAt(i)+(sd>0?Math.PI:0);world.add(c);}
    for(let i=14;i<S.climb;i+=24){const a=at(i,-(HW+3)),b=at(i,HW+3);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.16,.2,7,6)),jkM(0x5a2a14));pole.position.set(p.x,p.y+3.5,p.z);world.add(pole);}
      jkLights({x:a.x,y:a.y+6.8,z:a.z},{x:b.x,y:b.y+6.8,z:b.z},12,1.4);}
    /* the village square on the left: the big tree and a gingerbread man the size of a house */
    {const q=at(64,-(HW+30));if(free(q.x,q.z,12)){jkSpruces([[q.x,q.y,q.z,3]]);const st=jkStar(2.2);st.position.set(q.x,q.y+21,q.z);world.add(st);GK.anim.push(()=>{st.rotation.y=clock;});res(q.x,q.z,10);}}
    {const q=at(96,HW+26);if(free(q.x,q.z,8)){const m=pkMan(2.6);m.position.set(q.x,q.y,q.z);m.rotation.y=yawAt(96)-Math.PI/2;world.add(m);res(q.x,q.z,6);}}
  }

  /* the bakery on the hill: a big gingerbread hall, a tall chimney, smoke rising */
  {const i=S.bakery,q=at(i,HW+34);
    if(free(q.x,q.z,20)){const g=pkHouse(26,10,true,0x9a5624);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)-Math.PI/2;world.add(g);
      const ch=new THREE.Group();g.add(ch);hoorBox(ch,3,14,3,jkM(0xb04a3a),7,14,0);hoorBox(ch,3.6,.6,3.6,jkM(0xfffaf2),7,21.2,0);hoorMerge(ch);
      const sg=sibSign('BAGERIET','#5a2a14','#fff6ec',128,16,10,1.3,9,'#ffd54a');sg.position.set(0,12.6,8.4);g.add(sg);
      const puffs=[];for(let k=0;k<7;k++){const p=new THREE.Mesh(flat(new THREE.IcosahedronGeometry(1.2,0)),jkM(0xf0f0f4));g.add(p);puffs.push(p);}
      GK.anim.push(()=>{for(let k=0;k<puffs.length;k++){const t=(clock*.25+k/puffs.length)%1;puffs[k].position.set(7+t*4,22+t*16,Math.sin(t*6+k)*1.5);puffs[k].scale.setScalar(.6+t*2.4);}});
      res(q.x,q.z,22);}
    /* the hill road: candy canes on the bends and a few cottages */
    for(let k=0;k<14;k++){const j=S.climb+k*11,sd=k%2?1:-1,p=at(j,sd*(HW+11+H(k,9)*6));if(!free(p.x,p.z,8))continue;
      const g=pkHouse(7+H(k,2)*3,4+H(k,3)*2,true,tones[k%4]);g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(j)+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);res(p.x,p.z,7);}
    for(let j=S.climb;j<S.pond;j+=10)for(const sd of [-1,1]){const p=at(j,sd*(HW+3.4));if(nearAlt(p.x,p.z,2))continue;const c=pkCane(.9);c.position.set(p.x,p.y,p.z);c.rotation.y=yawAt(j);world.add(c);}
  }

  /* the church on the way down: white walls, a gingerbread spire */
  {const q=at(S.down+20,-(HW+30));if(free(q.x,q.z,14)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(S.down+20)+Math.PI/2;world.add(g);
    hoorBox(g,10,8,20,jkM(0xf4f4f0),0,4,0);for(const sd of [-1,1]){const r=hoorBox(g,11,.4,7,jkM(JKC.snow),0,9.6,sd*5);r.rotation.x=sd*.7;}
    hoorBox(g,6,16,6,jkM(0xf4f4f0),0,8,11);const sp=hoorBox(g,4.6,7,4.6,jkM(0xa8622a),0,19,11);sp.rotation.y=.785;
    for(let k=0;k<3;k++)hoorBox(g,1.4,2.6,.2,jkM(0xffd890,{unlit:true}),-3+k*3,4.4,10.05);
    hoorMerge(g);res(q.x,q.z,16);}}

  /* Kanelsjön: the frozen pond under the ice road, lanterns round it, gingerbread skaters circling */
  if(IV){const m=IV.n>>1,cx=IV.X[m],cz=IV.Z[m],cy=IV.Y[m];
    let r=12;for(;r<80;r+=2){let ok=true;for(let a=0;a<6.283;a+=.3){if(latAt(cx+Math.cos(a)*r,cz+Math.sin(a)*r)<HW+4){ok=false;break;}}if(!ok)break;}
    const ice=new THREE.Mesh(new THREE.CircleGeometry(r,28).rotateX(-Math.PI/2),jkM(0xbfe0f2));ice.position.set(cx,cy-.12,cz);world.add(ice);
    const rim=new THREE.Mesh(new THREE.RingGeometry(r,r+2.5,28).rotateX(-Math.PI/2),jkM(JKC.snow));rim.position.set(cx,cy-.08,cz);world.add(rim);
    for(let k=0;k<12;k++){const a=k/12*6.283,x=cx+Math.cos(a)*(r+1.4),z=cz+Math.sin(a)*(r+1.4);
      const p=new THREE.Mesh(flat(new THREE.CylinderGeometry(.1,.1,3,4)),jkM(0x2a2a2a));p.position.set(x,cy+1.5,z);world.add(p);
      const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.5,.6,.5)),jkM(0xffd890,{unlit:true}));l.position.set(x,cy+3.2,z);world.add(l);}
    const sk=[];for(let k=0;k<5;k++){const s=pkMan(.55);world.add(s);sk.push(s);}
    const rs=Math.max(6,r*.55),side=-IV.side;
    GK.anim.push(()=>{for(let k=0;k<sk.length;k++){const a=clock*.4+k/sk.length*6.283;
      const x=cx+Math.cos(a)*rs+IV.RX[m]*side*0,z=cz+Math.sin(a)*rs;sk[k].position.set(x,cy,z);sk[k].rotation.y=-a;sk[k].rotation.z=Math.sin(clock*3+k)*.12;}});
    res(cx,cz,r+4);
    const j0=COMMIT+4,sg=jkBoard(['ISVÄGEN','HALT!'],7,2.4);
    sg.position.set(IV.X[j0]-IV.RX[j0]*(IV.hw+3.5),IV.Y[j0],IV.Z[j0]-IV.RZ[j0]*(IV.hw+3.5));sg.rotation.y=Math.atan2(IV.FX[j0],IV.FZ[j0])+Math.PI+.6;world.add(sg);
  }

  /* the shore road and the woods home: spruces, candy canes, gingerbread men in the snow */
  {const tr=[];
    for(let i=S.pond;i<N;i+=7)for(const sd of [-1,1]){const q=at(i,sd*(HW+7+H(i,sd)*6));if(free(q.x,q.z,3))tr.push([q.x,q.y,q.z,.8+H(i,sd+4)*.5]);}
    for(let i=S.climb;i<S.pond;i+=5)for(const sd of [-1,1]){const q=at(i,sd*(HW+8+H(i,sd)*16));if(free(q.x,q.z,3))tr.push([q.x,q.y,q.z,.9+H(i,sd+6)*.4]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);
    for(let n=0;n<10;n++){const i=S.west+n*24,sd=n%2?1:-1,q=at(i,sd*(HW+12+H(n,7)*6));if(!free(q.x,q.z,4))continue;
      const m=pkMan(.8+H(n,8)*.5);m.position.set(q.x,q.y,q.z);m.rotation.y=yawAt(i)+(sd>0?-Math.PI/2:Math.PI/2);world.add(m);res(q.x,q.z,3);}
  }

  /* the sugar-cube jump: white cubes stacked either side of the ramp, signs */
  {const J=JUMPS[0];
    if(J){const cube=rosInst(flat(new THREE.BoxGeometry(1.6,1.6,1.6)),jkM(0xfcfcfa),60);
      for(const sd of [-1,1]){for(let k=0;k<18;k++){const q=at(J.at-4+(k%6)*1.2,sd*(HW+2.5+Math.floor(k/6)*1.7));cube.put(q.x,q.y+.8+(k%3===2?1.6:0),q.z,yawAt(J.at)+H(k,sd)*.3);}
        const q=at(J.at+2,sd*(HW+8));const g=jkBoard([sd>0?'HOPPA!':'SOCKERBITEN'],6,2.2);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(J.at)+Math.PI;world.add(g);res(q.x,q.z,5);}
      cube.done();}
  }
  jkArch(18,'ADVENTSCUPEN · PEPPARKAKSBYN');
  jkSnowfall(220);
}

function hazardsPepparkaksbyn(H){
  jkLife(H);
  /* PEPPARKAKSHJÄRTAT: a gingerbread heart as tall as a house rolls across the road on its edge */
  const heart=new THREE.Group(),sh=new THREE.Shape();
  sh.moveTo(0,-1);sh.bezierCurveTo(-1.6,.1,-1.3,1.3,-.6,1.3);sh.bezierCurveTo(-.2,1.3,0,1,0,.8);sh.bezierCurveTo(0,1,.2,1.3,.6,1.3);sh.bezierCurveTo(1.3,1.3,1.6,.1,0,-1);
  const Hm=new THREE.Mesh(flat(new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false}).translate(0,-.15,-.25)),jkM(0xa8622a));Hm.scale.setScalar(2.4);heart.add(Hm);
  const ic=new THREE.Mesh(flat(new THREE.TorusGeometry(1.5,.12,4,16)),jkM(0xfffaf2));ic.position.set(0,.1,.62);heart.add(ic);
  gkRoller(H,{id:'hjartat',i:PKB.roll,R:3,mesh:heart,period:10,phase:4,warn:1.3,cross:2.6,span:HW+9,push:7,slow:.4,hop:3,face:0,
    say:'PEPPARKAKSHJÄRTAT! RAKT I SIDAN',spin:(m,v,dir)=>{Hm.rotation.z=-dir*v*2*(HW+9)/3;}});
}

function pepparkaksbynPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4a3a7a');gr.addColorStop(.7,'#f2c8d6');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<40;k++)R('#ffffff',(k*37)%w,(k*23)%90,2,2);
  R('#eef3f7',0,80,w,40);
  /* three gingerbread houses with icing and gumdrops */
  for(let k=0;k<3;k++){const x=18+k*58,y=52+(k%2)*8,W=44,Hh=30;
    R(['#a8622a','#9a5624','#b87036'][k],x,y,W,Hh);
    g.fillStyle='#8e4e20';g.beginPath();g.moveTo(x-4,y);g.lineTo(x+W/2,y-20);g.lineTo(x+W+4,y);g.fill();
    g.strokeStyle='#fffaf2';g.lineWidth=2;g.beginPath();g.moveTo(x-4,y);g.lineTo(x+W/2,y-20);g.lineTo(x+W+4,y);g.stroke();g.strokeRect(x,y,W,Hh);
    for(let j=0;j<3;j++)R(['#ff3a5a','#4fe07a','#ffd54a'][j],x+W/2-7+j*6,y-22,4,4);
    R('#ffd070',x+6,y+8,9,9);R('#ffd070',x+W-15,y+8,9,9);R('#5a2a14',x+W/2-4,y+Hh-14,8,14);}
  /* a candy cane */
  for(let k=0;k<6;k++)R(k%2?'#e0203a':'#fffaf2',w-14,62+k*7,4,7);R('#e0203a',w-14,58,8,4);
  g.fillStyle='#5a2a14';g.font='italic 900 12px sans-serif';g.fillText('GOD JUL!',8,16);
}
