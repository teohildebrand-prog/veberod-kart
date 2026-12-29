"use strict";
/* ───────── Torget med halmbocken ───────── */
/* ADVENTSCUPEN, round 4 (the Christmas pack, Teo 2026-12-25): a small Skåne market town in
   Advent, its square ruled by a straw goat as tall as the town hall. Every year somebody tries
   to set fire to it; every year the town guards it day and night. Three laps: up Storgatan,
   three quarters round the square and the goat, out past the station and up the hill to the
   church, back down along the river and over the canal bridge, then round the old town on
   Vallgatan and home. GRÄNDEN cuts straight through the old town down a narrow cobbled alley:
   much shorter, barely two karts wide. Straw bales come rolling off the goat's cart. */
const HBK_S=.85;
const HBK={sec:{storgatan:0,square:77,station:181,church:253,river:361,vall:505,home:648},roll:200,
  goat:{x:63,z:63}};

STAGES.push({ id:'halmbocken', group:'jul', name:'TORGET MED HALMBOCKEN', sub:'STORTORGET', event:'jul',
  order:37, modes:['race','tt','free','cup'],
  tag:'Kör runt torget och den jättelika halmbocken, upp till kyrkan, över kanalbron och genom gamla stan.',
  view:{i:140,lat:0,h:5,to:{x:63,z:63,h:9},fov:55},
  hw:8.4, bars:[0.85,0.6,0.85], laps:3,
  blurb:'A small Skåne market town in Advent, its square ruled by a straw goat as tall as the town hall, guarded day and night against the people who try to burn it every year. Up Storgatan, round the square and the goat, past the station to the church on the hill, back along the river, over the canal bridge and round the old town.',
  role:'Storgatan, torget och halmbocken, kyrkbacken, kanalbron och gränden genom gamla stan.',
  sky:[0xb8c8e4,0x2e3e6a], fog:[0xd4dcea,70,430], amb:0x8e98b4, dif:0xffe2c4,
  road:'julVag', verge:'jul', edge:'jul', ground:'jul', terrain:{size:1200,seg:110},
  zones:[[77,181,'julSten']], stations:[[0.1,1],[0.5,1]], jumpSpec:[{at:420,h:2.4,drop:1.8,up:12,dn:7,rec:18}],
  ctrl:[[5,2,-275],[0,2,-150],[10,2,-20],[15,2,50],[40,2,110],[100,2,120],[130,2,60],[140,2,-20],[240,3,-40],[360,6,20],[390,9,140],
        [320,8,230],[210,5,260],[90,3,280],[-40,2,270],[-190,2,215],[-200,2,140],[-212,2,85],[-262,2,38],[-310,2,-25],[-300,2,-95],[-245,2,-140],
        [-205,2,-170],[-200,2,-220],[-180,2,-262],[-85,2,-305]].map(p=>[p[0]*HBK_S,p[1],p[2]*HBK_S]),
  routes:[
    {id:'granden',name:'GRÄNDEN',a:505,b:648,hw:4.6,side:-1,lead:20,leadLat:2,mid:[[0.5,0]],surface:'julSten',tex:'julSten',risk:0.3,
     blurb:'Straight through the old town down a narrow cobbled alley between the merchants\u2019 houses. Much shorter than Vallgatan round the outside, but barely two karts wide.'}],
  stamps:[
    {id:'hbk1',dish:'Julskinka',ini:'J',kind:'intro',route:'main',i:40,lat:-6.4,
     hint:'Utanför slaktaren på Storgatan.',
     story:'The Christmas ham, salted, boiled, then brushed with egg, mustard and breadcrumbs and browned in the oven. The broth it was boiled in becomes dopp i grytan, bread dipped in the pot on Christmas Eve. The town butcher hangs his hams in the window from the first of Advent, and the goat on the square watches them all month.'},
    {id:'hbk2',dish:'Lutfisk',ini:'L',kind:'route',route:'granden',f:0.5,lat:0,
     hint:'Mitt i gränden, hos fiskaren.',
     story:'Dried cod soaked for days in lye until it turns to trembling jelly, then rinsed, boiled and served with white sauce, peas, potatoes and allspice. Half the family loves it, the other half eats the peas. The old fishmonger in the alley still prepares it the slow way, and the whole alley smells of it from the second of Advent.'},
    {id:'hbk3',dish:'Pepparkakshus',ini:'H',kind:'air',route:'main',jump:0,after:4,lat:0,air:1.6,
     hint:'Över kanalbron, i luften.',
     story:'A gingerbread house glued together with melted sugar and covered in icing, sweets and too much patience. Built on the first Sunday of Advent, admired for three weeks, smashed with a rolling pin on Knut. The town holds a contest on the canal bridge, and the winner is always a church.'}],
  postcard:{draw:(g,w,h)=>halmbockenPostcard(g,w,h),caption:'God jul från torget!'},
  pa:{start:['Välkomna till torget! Bocken står kvar. Än så länge.','God jul! Vakterna vid halmbocken har fått varm korv.'],
      lap:['Ett varv till! Akta halmbalarna.','Varvet klart. Bocken har inte brunnit. Bra jobbat alla.'],
      last:['Sista varvet! Inga tändstickor på torget, tack.']},
  aiLook:0.6,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsHalmbocken(H), scenery:()=>sceneryHalmbocken()
});
/** the straw goat: a straw body on four legs, a long neck, curled horns, red ribbons round
    everything; faces +z, hooves at y=0, s = metres per unit (13 m tall at s=1) */
function hbkGoat(s){
  const g=new THREE.Group(),St=psMat({map:pixTex(16,16,c=>{c.fillStyle='#d8b050';c.fillRect(0,0,16,16);
      for(let k=0;k<26;k++){c.fillStyle=k%2?'#b08830':'#f0d070';c.fillRect((k*7)%16,(k*5)%16,1,5);}})}),R=jkM(0xd3202f);
  const B=(w,h,d,x,y,z,m,rx,rz)=>{const o=hoorBox(g,w*s,h*s,d*s,m||St,x*s,y*s,z*s);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;return o;};
  for(const x of [-1.4,1.4])for(const z of [-2.6,2.6])B(1,5.2,1,x,2.6,z);           /* the legs */
  B(3.6,2.8,7.6,0,6.4,0);                                                            /* the body */
  B(1.8,5,1.8,0,9.4,3.4,null,-.35);                                                  /* the neck */
  B(2,2,3.2,0,11.6,4.9);                                                             /* the head */
  B(.6,1.6,.6,0,10.2,6.4);                                                           /* the beard */
  for(const sd of [-1,1]){B(.6,2.4,.6,sd*.8,13.2,4.2,null,-.5,sd*.3);B(.6,.6,1.8,sd*1.2,14,3.2,null,.4);B(.6,1.6,.6,sd*1.3,13.2,2.4);   /* the horns */
    B(1.2,.6,.3,sd*1.3,11.8,5.2,null,0,sd*.4);}                                          /* the ears */
  B(.8,3.6,.8,0,7.6,-4.2,null,.8);                                                   /* the tail */
  for(const y of [5.2,7.6])B(3.8,.35,7.8,0,y,0,R);                                   /* ribbons round the body */
  for(const z of [-2.6,2.6])for(const x of [-1.4,1.4])B(1.1,.35,1.1,x,3.4,z,R);
  B(2,.35,2,0,10,3.6,R,-.35);B(2.1,.35,1.4,0,11.6,3.6,R);
  hoorMerge(g);return g;
}
/** a straw bale on its round side: a straw cylinder with twine; axis along z */
function hbkBale(r,len){
  const g=new THREE.Group(),St=jkM(0xd8b050),T=jkM(0xa8281e);
  g.add(new THREE.Mesh(flat(new THREE.CylinderGeometry(r,r,len,10).rotateX(Math.PI/2)),St));
  for(const z of [-len*.3,len*.3]){const t=new THREE.Mesh(flat(new THREE.TorusGeometry(r+.04,.07,3,10)),T);t.position.z=z;g.add(t);}
  const c=new THREE.Mesh(flat(new THREE.CircleGeometry(r*.6,10)),jkM(0xb08830));c.position.z=len/2+.02;g.add(c);
  return g;
}
/** a little person in a winter coat; faces +z */
function hbkPerson(col,hat){
  const m=new THREE.Group();
  hoorBox(m,.9,1.4,.6,jkM(col),0,1.5,0);hoorBox(m,.6,.6,.6,jkM(0xf0c8a0),0,2.5,0);hoorBox(m,.66,.4,.66,jkM(hat||JKC.red),0,2.9,0);hoorBox(m,.7,.8,.5,jkM(0x2a2a3a),0,.4,0);
  hoorMerge(m);return m;
}

function sceneryHalmbocken(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||nearAlt(x,z,pad))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=HBK.sec,GD=ALTS.find(r=>r.id==='granden');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}
  const walls=[0xf2ece0,0xe8c890,0xc8d8e8,0xe8b0a0,0xd0e0c0,0xf0d8b0];
  const street=(i0,i1,step,o0,pad,sides)=>{let n=0;for(let i=i0;i<i1;i+=step)for(const sd of sides||[-1,1]){
      const q=at(i,sd*(o0+H(i,sd)*2));if(!free(q.x,q.z,pad))continue;
      const g=jkHouse(8+H(i,sd+3)*3,5+H(i,sd+5)*3,walls[n++%walls.length]);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);res(q.x,q.z,6.5);}};
  const lightsOver=(i0,i1,step)=>{for(let i=i0;i<i1;i+=step){const a=at(i,-(HW+3)),b=at(i,HW+3);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.16,.2,7,6)),jkM(0x2a2a2a));pole.position.set(p.x,p.y+3.5,p.z);world.add(pole);}
      jkLights({x:a.x,y:a.y+6.8,z:a.z},{x:b.x,y:b.y+6.8,z:b.z},12,1.4);}};

  /* the square: the goat in its fence with the guards, the town hall, stalls round the edge */
  {const G=HBK.goat,y=meshY(G.x,G.z);
    const goat=hbkGoat(1.25);goat.position.set(G.x,y,G.z);goat.rotation.y=-.6;world.add(goat);res(G.x,G.z,14);
    const fence=new THREE.Group();fence.position.set(G.x,y,G.z);world.add(fence);
    for(let k=0;k<18;k++){const a=k/18*6.283;hoorBox(fence,.25,1.4,.25,jkM(0x2a2a2a),Math.cos(a)*10,.7,Math.sin(a)*10);
      const r=hoorBox(fence,3.6,.18,.12,jkM(JKC.red),Math.cos(a+.175)*10,1.2,Math.sin(a+.175)*10);r.rotation.y=-(a+.175)-Math.PI/2;}
    hoorMerge(fence);
    /* a ring of stalls and people round the goat */
    for(let k=0;k<7;k++){const a=k/7*6.283+.2,x=G.x+Math.cos(a)*24,z=G.z+Math.sin(a)*24;if(latAt(x,z)<HW+6)continue;
      const st=jkStall(null,['#d3202f','#1f7a3e','#3a6ad8','#e8a020'][k%4]);st.position.set(x,meshY(x,z),z);st.rotation.y=Math.PI/2-a;world.add(st);res(x,z,4);}
    for(let k=0;k<12;k++){const a=k/12*6.283+.5,r=15+H(k,3)*5,x=G.x+Math.cos(a)*r,z=G.z+Math.sin(a)*r;if(latAt(x,z)<HW+4)continue;
      const m=hbkPerson([0xd3202f,0x3a6ad8,0x1f7a3e,0xe8a020,0x6e1f2c][k%5],[JKC.red,0xf4f4f0,0x1f7a3e][k%3]);m.position.set(x,meshY(x,z),z);m.rotation.y=Math.atan2(G.x-x,G.z-z);world.add(m);}
    for(let k=0;k<3;k++){const a=k/3*6.283+.5,m=hbkPerson(0x2a3a5a,0x1a1a1a);m.position.set(G.x+Math.cos(a)*11.5,y,G.z+Math.sin(a)*11.5);m.rotation.y=Math.PI/2-a;world.add(m);
      const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.4,.5,.4)),jkM(0xffd890,{unlit:true}));l.position.set(.6,1.4,.3);m.add(l);}
    const sg=jkBoard(['VAKTAD','DYGNET RUNT'],5,2);const q0=mainPt(Math.round((S.square+S.station)/2)-30,0);
    {const dx=q0.x-G.x,dz=q0.z-G.z,d=Math.hypot(dx,dz)||1;sg.position.set(G.x+dx/d*12.5,y,G.z+dz/d*12.5);sg.rotation.y=Math.atan2(dx,dz);world.add(sg);}
    /* the town hall across the square, with its clock tower */
    {const q=at(S.square+40,HW+26);if(free(q.x,q.z,12)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(S.square+40)-Math.PI/2;world.add(g);
      hoorBox(g,24,10,12,jkM(0xb04a3a),0,5,0);for(const sd of [-1,1]){const r=hoorBox(g,25,.5,8,jkM(JKC.snow),0,11.4,sd*3.2);r.rotation.x=sd*.6;}
      hoorBox(g,5,22,5,jkM(0xb04a3a),0,11,0);const sp=hoorBox(g,3.6,6,3.6,jkM(0x3a6a5a),0,25,0);sp.rotation.y=.785;
      for(let k=0;k<5;k++)hoorBox(g,2,3,.2,jkM(0xffd890,{unlit:true}),-9+k*4.5,5,6.05);
      hoorBox(g,2.4,2.4,.2,jkM(0xfff6ec,{unlit:true}),0,18,2.55);hoorMerge(g);
      const t=sibSign('RÅDHUSET','#5a1a12','#fff6ec',128,16,8,1,9,'#ffd54a');t.position.set(0,8.6,6.1);g.add(t);res(q.x,q.z,16);}}
    /* stalls and houses round the outside of the square */
    for(let n=0;n<8;n++){const i=S.square+6+n*13,q=at(i,HW+7);if(!free(q.x,q.z,4))continue;
      const st=jkStall(['GLÖGG','KORV','LJUS','POLKAGRIS','HALM','TOMTAR','KNÄCK','MANDLAR'][n],['#d3202f','#1f7a3e','#3a6ad8','#e8a020'][n%4]);st.position.set(q.x,q.y,q.z);st.rotation.y=yawAt(i)-Math.PI/2;world.add(st);res(q.x,q.z,4);}
    street(S.square,S.station,9,HW+16,7,[1]);              /* the outside only: the goat stands inside */
    /* the tree by the goat */
    {const q=at(S.square+60,HW+14);if(free(q.x,q.z,6)){jkSpruces([[q.x,q.y,q.z,2.4]]);const st=jkStar(1.8);st.position.set(q.x,q.y+17,q.z);world.add(st);GK.anim.push(()=>{st.rotation.y=clock;});res(q.x,q.z,7);}}
    /* the goat cart the bales roll off */
    {const q=at(HBK.roll,-(HW+10));if(free(q.x,q.z,4)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(HBK.roll);world.add(g);
      hoorBox(g,3.4,.4,6,jkM(JKC.wood),0,1.2,0);for(const z of [-2,2])for(const x of [-1.8,1.8])hoorBox(g,.3,1,1,jkM(0x2a2a2a),x,.5,z);hoorMerge(g);
      for(let k=0;k<4;k++){const b=hbkBale(.8,1.6);b.rotation.y=Math.PI/2;b.position.set(0,2.2+Math.floor(k/2)*1.5,-1.2+(k%2)*2.4);g.add(b);}res(q.x,q.z,5);}}
  }

  /* Storgatan: houses shoulder to shoulder, lights over the road */
  street(4,S.square,8,HW+9,6);lightsOver(10,S.square+10,20);

  /* the station: the building, a platform, a red carriage waiting */
  {const q=at(S.station+24,-(HW+18));if(free(q.x,q.z,10)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(S.station+24)+Math.PI/2;world.add(g);
      hoorBox(g,16,6,8,jkM(0xe8c890),0,3,0);for(const sd of [-1,1]){const r=hoorBox(g,17,.4,5.4,jkM(JKC.snow),0,6.8,sd*2.2);r.rotation.x=sd*.55;}
      hoorBox(g,22,.6,4,jkM(0x8a8a90),0,.3,-7);hoorBox(g,24,.3,.3,jkM(0x5a5a60),0,.2,-10);hoorBox(g,24,.3,.3,jkM(0x5a5a60),0,.2,-11.6);
      hoorBox(g,14,3.4,2.6,jkM(0xa8281e),0,2.2,-10.8);for(let k=0;k<5;k++)hoorBox(g,1.4,1,.1,jkM(0xffd890,{unlit:true}),-5+k*2.5,2.8,-9.45);
      for(let k=0;k<4;k++)hoorBox(g,1.4,2,.15,jkM(0xffd890,{unlit:true}),-6+k*4,3,4.05);hoorMerge(g);
      const t=sibSign('STATIONEN','#1a3a6a','#fff6ec',128,16,8,1,9,'#ffd54a');t.position.set(0,5,4.15);g.add(t);res(q.x,q.z,14);}}

  /* the church on the hill, with lanterns up the path */
  {const q=at(S.church+40,HW+30);if(free(q.x,q.z,14)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(S.church+40)-Math.PI/2;world.add(g);
    hoorBox(g,10,8,20,jkM(0xf4f4f0),0,4,0);for(const sd of [-1,1]){const r=hoorBox(g,11,.4,7,jkM(JKC.snow),0,9.6,sd*5);r.rotation.x=sd*.7;}
    hoorBox(g,6,18,6,jkM(0xf4f4f0),0,9,11);const sp=hoorBox(g,4.6,8,4.6,jkM(0x3a3a40),0,21,11);sp.rotation.y=.785;
    for(let k=0;k<3;k++)hoorBox(g,1.4,2.6,.2,jkM(0xffd890,{unlit:true}),-3+k*3,4.4,10.05);hoorMerge(g);res(q.x,q.z,18);}
    const tr=[];for(let i=S.station;i<S.river+10;i+=6)for(const sd of [-1,1]){const p=at(i,sd*(HW+8+H(i,sd)*14));if(free(p.x,p.z,3))tr.push([p.x,p.y,p.z,.8+H(i,sd+2)*.5]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}

  /* the river: a frozen band along the road, the canal bridge over it at the jump */
  {const J=JUMPS[0],side=-1;
    for(let i=S.river+6;i<S.vall-4;i+=3){const p=at(i,side*(HW+16)),m=new THREE.Mesh(new THREE.PlaneGeometry(14,SEG*3.4).rotateX(-Math.PI/2),jkM(0xbfe0f2));
      m.position.set(p.x,meshY(p.x,p.z)+.05,p.z);m.rotation.y=yawAt(i);world.add(m);res(p.x,p.z,7);}
    if(J){/* the canal runs under the bridge, across the road */
      for(let k=-6;k<=6;k++){if(Math.abs(k)<2)continue;const p=at(J.at+3,k*4.6),m=new THREE.Mesh(new THREE.PlaneGeometry(4.8,7).rotateX(-Math.PI/2),jkM(0xbfe0f2));m.position.set(p.x,meshY(p.x,p.z)+.05,p.z);m.rotation.y=yawAt(J.at);world.add(m);}
      for(const sd of [-1,1]){const g=new THREE.Group(),q=at(J.at+2,sd*(HW+.8));g.position.set(q.x,sy[J.at]+.2,q.z);g.rotation.y=yawAt(J.at);world.add(g);
        hoorBox(g,.5,1.2,14,jkM(0x8a8a90),0,.6,0);for(let k=0;k<5;k++)hoorBox(g,.6,1.8,.6,jkM(0x6a6a70),0,.9,-6+k*3);hoorMerge(g);
        const b=jkBoard([sd>0?'KANALBRON':'HOPPA!'],6,2.2),p=at(J.at-4,sd*(HW+6));b.position.set(p.x,p.y,p.z);b.rotation.y=yawAt(J.at)+Math.PI;world.add(b);res(p.x,p.z,5);}}
    street(S.river,S.vall,10,HW+10,6);lightsOver(S.river+10,S.vall,30);}

  /* the old town: merchants' houses packed along the alley inside Vallgatan, a brick wall outside */
  {if(GD){let n=0;for(let j=8;j<GD.n-8;j+=4)for(const sd of [-1,1]){const o=GD.hw+5.2,x=GD.X[j]+GD.RX[j]*sd*o,z=GD.Z[j]+GD.RZ[j]*sd*o;
        if(latAt(x,z)<HW+6)continue;let ok=true;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2]){ok=false;break;}if(!ok)continue;
        const g=jkHouse(7,6+H(j,sd)*3,walls[n++%walls.length]);g.position.set(x,meshY(x,z),z);g.rotation.y=Math.atan2(GD.FX[j],GD.FZ[j])+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);res(x,z,4.6);}
      for(let j=10;j<GD.n-10;j+=18){const a={x:GD.X[j]-GD.RX[j]*(GD.hw+1),y:GD.Y[j]+6.4,z:GD.Z[j]-GD.RZ[j]*(GD.hw+1)},b={x:GD.X[j]+GD.RX[j]*(GD.hw+1),y:GD.Y[j]+6.4,z:GD.Z[j]+GD.RZ[j]*(GD.hw+1)};jkLights(a,b,8,.6);}
      const j0=COMMIT+4,sg=jkBoard(['GRÄNDEN','SMALT!'],6,2.2);
      sg.position.set(GD.X[j0]-GD.RX[j0]*(GD.hw+3),GD.Y[j0],GD.Z[j0]-GD.RZ[j0]*(GD.hw+3));sg.rotation.y=Math.atan2(GD.FX[j0],GD.FZ[j0])+Math.PI+.6;world.add(sg);}
    const brick=jkM(0x9a4a3a),wall=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),brick,80);
    for(let i=S.vall+4;i<S.home-4;i+=2){const p=at(i,-(HW+4));if(nearAlt(p.x,p.z,3))continue;wall.put(p.x,p.y,p.z,yawAt(i),1.2,3,SEG*2.1);}wall.done();
    const tr=[];for(let i=S.vall;i<N;i+=6){const p=at(i,HW+10+H(i,4)*10);if(free(p.x,p.z,3))tr.push([p.x,p.y,p.z,.9+H(i,5)*.4]);}
    for(let i=S.home;i<N;i+=6){const p=at(i,-(HW+10+H(i,6)*10));if(free(p.x,p.z,3))tr.push([p.x,p.y,p.z,.9+H(i,7)*.4]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}
  jkArch(18,'ADVENTSCUPEN · TORGET');
  jkSnowfall(220);
}

function hazardsHalmbocken(H){
  jkLife(H);
  /* HALMBALEN: a straw bale rolls off the goat cart and across the road */
  const g=new THREE.Group(),b=hbkBale(1.7,2.4);g.add(b);
  gkRoller(H,{id:'halmbal',i:HBK.roll,R:1.7,mesh:g,period:9,phase:2,warn:1.3,cross:2.2,span:HW+9,push:7,slow:.4,hop:3,face:0,
    say:'HALMBAL! RAKT I SIDAN',spin:(m,v,dir)=>{b.rotation.z=-dir*v*2*(HW+9)/1.7;}});
}

function halmbockenPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2e3e6a');gr.addColorStop(.7,'#b8c8e4');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<40;k++)R('#ffffff',(k*37)%w,(k*23)%90,2,2);
  R('#eef3f7',0,96,w,h-96);
  /* houses round the square */
  const cols=['#f2ece0','#e8c890','#c8d8e8','#e8b0a0','#d0e0c0'];
  for(let k=0;k<6;k++){const x=k*40,hh=26+(k%3)*6;R(cols[k%5],x,96-hh,36,hh);g.fillStyle='#f4f8ff';g.beginPath();g.moveTo(x-2,96-hh);g.lineTo(x+18,96-hh-12);g.lineTo(x+38,96-hh);g.fill();
    R('#ffd890',x+6,96-hh+8,6,6);R('#ffd890',x+22,96-hh+8,6,6);}
  /* the goat */
  const X=w/2-30,Y=118;g.fillStyle='#d8b050';
  R('#d8b050',X,Y-34,44,18);for(const dx of [2,12,28,38])R('#d8b050',X+dx,Y-16,5,18);
  g.beginPath();g.moveTo(X+40,Y-34);g.lineTo(X+50,Y-58);g.lineTo(X+58,Y-56);g.lineTo(X+50,Y-30);g.fill();R('#d8b050',X+48,Y-64,16,10);
  g.strokeStyle='#d8b050';g.lineWidth=4;g.beginPath();g.arc(X+50,Y-68,6,0,Math.PI*1.3);g.stroke();g.beginPath();g.arc(X+60,Y-68,6,Math.PI*1.7,Math.PI);g.stroke();
  R('#d3202f',X,Y-30,44,3);R('#d3202f',X,Y-22,44,3);R('#d3202f',X+48,Y-58,10,3);
  g.fillStyle='#7a0e18';g.font='italic 900 12px sans-serif';g.fillText('GOD JUL!',8,16);
}
