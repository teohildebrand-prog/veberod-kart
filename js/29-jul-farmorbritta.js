"use strict";
/* ───────── Julafton hos Farmor Britta ───────── */
/* JULAFTONSCUPEN, round 3 (the Christmas pack, Teo 2026-12-25): Christmas Eve at Farmor
   Britta's farm in the Skåne countryside, three in the afternoon, the lights lit and the
   family on its way. Three laps: out of the farmyard past the house with the Christmas table
   in the window, round the south pasture and the frozen duck pond, past the hen house, up
   through the snowy orchard, over the root cellar and home past the woodshed. LADAN cuts
   straight through Britta's big barn over the hay, past Majros in her stall and the bowl of
   porridge left out for the tomte: much shorter, but the hay is loose. A ball of Britta's
   knitting wool as big as a car rolls across the yard. */
const FB_S=.8;
const FB={sec:{yard:0,pasture:101,hens:285,orchard:384,cellar:486,home:523},roll:34};

/* loose hay on the barn floor */
SURF.julHo={top:o=>.92+.05*o,grip:o=>.8+.1*o,fuel:1.05,name:'HÖ'};
SFX.julHo={dust:[.9,.8,.5],noise:{f:1100,g:.02}};
ROADTEX.julHo=()=>pixTex(64,64,g=>{
  g.fillStyle='#c8a050';g.fillRect(0,0,64,64);
  for(let k=0;k<220;k++){g.fillStyle=['#e0c070','#a88030','#f0d890','#b89040'][k%4];const x=(Math.random()*64)|0,y=(Math.random()*64)|0;
    if(k%2)g.fillRect(x,y,5,1);else g.fillRect(x,y,1,4);}
});

STAGES.push({ id:'farmorbritta', group:'jul', name:'JULAFTON HOS FARMOR BRITTA', sub:'GÅRDEN', event:'jul',
  order:40, modes:['race','tt','free','cup'],
  tag:'Julafton på Farmor Brittas gård. Kör runt gården, förbi ankdammen och upp genom fruktträdgården. Genvägen går rakt genom ladan!',
  view:{i:27,lat:3,h:3,to:{i:37,lat:-10,h:3},fov:60,t:7.6},
  hw:8.4, bars:[0.85,0.6,0.85], laps:3,
  blurb:'Christmas Eve at Farmor Britta\u2019s farm at three in the afternoon: the farmhouse with the Christmas table in the window, the south pasture and the frozen duck pond, the hen house, the snowy orchard, the root cellar and the woodshed, and the big barn where Majros has her stall and the tomte gets his porridge.',
  role:'Gården och garnnystanet, ankdammen, ladan, fruktträdgården och jordkällaren.',
  sky:[0xf0b890,0x3a3a6a], fog:[0xe8c8b0,70,430], amb:0x9a90a8, dif:0xffd8a8,
  road:'julVag', verge:'jul', edge:'jul', ground:'jul', terrain:{size:1200,seg:110},
  zones:[], stations:[[0.5,1],[0.85,1]], jumpSpec:[{at:497,h:2.4,drop:1.8,up:12,dn:7,rec:18}],
  ctrl:[[-325,2,-205],[-100,2,-222],[20,3,-225],[80,3,-225],[120,3,-232],[165,4,-300],[250,6,-330],[340,6,-320],[395,5,-275],[435,4,-235],
        [475,4,-228],[560,3,-200],[600,3,-100],[580,3,20],[500,4,90],[400,6,110],[300,7,180],[180,5,200],[60,3,160],[-60,2,170],
        [-180,2,140],[-300,2,60],[-345,2,-80]].map(p=>[p[0]*FB_S,p[1],p[2]*FB_S]),
  routes:[
    {id:'ladan',name:'LADAN',a:110,b:262,hw:4.6,side:-1,lead:20,leadLat:2,mid:[[0.5,0]],surface:'julHo',tex:'julHo',risk:0.3,
     blurb:'Straight through Farmor Britta\u2019s big barn over the hay, past Majros in her stall and the porridge left out for the tomte. Much shorter than the road round the pasture, but the hay is loose.'}],
  stamps:[
    {id:'fb1',dish:'Janssons frestelse',ini:'J',kind:'intro',route:'main',i:40,lat:-6.4,
     hint:'Under köksfönstret på gården.',
     story:'Potatoes in thin sticks, onions and sprats baked in cream until the top goes brown and crisp. Farmor Britta makes two dishes: one for the table and one that disappears from the kitchen bench while it cools. She always pretends not to know who took it.'},
    {id:'fb2',dish:'Tomtegröt',ini:'T',kind:'route',route:'ladan',f:0.5,lat:0,
     hint:'I ladan, vid skålen till tomten.',
     story:'A bowl of rice porridge with a knob of butter, left out in the barn on Christmas Eve for the farm\u2019s tomte, so he keeps the animals well and does not play tricks all year. Britta has done it every year since she was a girl. Every year the bowl is empty by morning, and Majros looks very pleased with herself.'},
    {id:'fb3',dish:'Rödkål',ini:'R',kind:'air',route:'main',jump:0,after:4,lat:0,air:1.6,
     hint:'I luften över jordkällaren.',
     story:'Red cabbage braised for hours with apple, vinegar, syrup and cloves until it is sweet, sour and dark purple. It keeps in the root cellar, and it tastes better on the second day, and best of all on the third, which in Britta\u2019s house is Annandag jul.'}],
  postcard:{draw:(g,w,h)=>farmorbrittaPostcard(g,w,h),caption:'God jul från Farmor Brittas gård!'},
  pa:{start:['God jul och välkomna till gården! Torka av hjulen innan ni går in.','Farmor Britta har dukat. Ingen äter förrän loppet är slut.'],
      lap:['Ett varv till! Akta garnnystanet.','Varvet klart. Snart är det dags för julklapparna.'],
      last:['Sista varvet! Skinkan står på bordet.']},
  aiLook:0.6,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsFarmorBritta(H), scenery:()=>sceneryFarmorBritta()
});
/** a cow lying in the straw: white with black patches, a pink nose, a bell; faces +z */
function fbCow(){
  const g=new THREE.Group(),W=jkM(0xf4f0e8),B=jkM(0x1a1a1a),P=jkM(0xe8a0a0);
  hoorBox(g,2,1.2,3.4,W,0,.8,0);hoorBox(g,1.2,.8,1.4,B,.5,1.2,-.6);hoorBox(g,.9,.7,.9,B,-.6,1.1,.8);
  hoorBox(g,1,1,1.2,W,0,1.4,2);hoorBox(g,.8,.5,.4,P,0,1.2,2.7);
  for(const sd of [-1,1]){hoorBox(g,.2,.5,.2,jkM(0xe8d8b0),sd*.4,2.1,1.8);hoorBox(g,.5,.25,.15,B,sd*.65,1.7,1.8);}
  hoorBox(g,.4,.4,.4,jkM(JKC.gold),0,.8,2.3);hoorMerge(g);return g;
}
/** a bare apple tree in snow: a short trunk, crooked branches, snow along the tops; base at y=0 */
function fbAppleTree(s){
  const g=new THREE.Group(),T=jkM(0x4a3020),S=jkM(JKC.snow);
  hoorBox(g,.5*s,2.4*s,.5*s,T,0,1.2*s,0);
  for(let k=0;k<5;k++){const a=k/5*6.283,b=hoorBox(g,.28*s,2.2*s,.28*s,T,Math.cos(a)*.7*s,2.9*s,Math.sin(a)*.7*s);b.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7);
    const c=hoorBox(g,.34*s,.16*s,.34*s,S,Math.cos(a)*1.3*s,3.85*s,Math.sin(a)*1.3*s);c.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7);}
  hoorMerge(g);return g;
}

function sceneryFarmorBritta(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||nearAlt(x,z,pad))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=FB.sec,LD=ALTS.find(r=>r.id==='ladan');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}
  const fence=(i0,i1,sd,o)=>{const post=rosInst(flat(new THREE.BoxGeometry(.25,1.3,.25)).translate(0,.65,0),jkM(0x6a4a2a),Math.ceil((i1-i0)/2)+2),rail=rosInst(flat(new THREE.BoxGeometry(.12,.16,1)),jkM(0x6a4a2a),(i1-i0)*2+4);
    for(let i=i0;i<i1;i++){const p=at(i,sd*o);if(nearAlt(p.x,p.z,2))continue;if(i%2===0)post.put(p.x,p.y,p.z,yawAt(i));for(const h of [.6,1.1])rail.put(p.x,p.y+h,p.z,yawAt(i),1,1,SEG*1.05);}
    post.done();rail.done();};

  /* the farmyard: Britta's yellow house with the Christmas table in the window, the yard tree, cars of the family */
  {const i=40,q=at(i,-(HW+18));if(free(q.x,q.z,12)){const g=(typeof jgoFarm==='function'?jgoFarm(24,5.5,0xf0d070):jkHouse(16,5,0xf0d070));g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+Math.PI/2;world.add(g);
      /* the big window and the table behind it */
      const win=new THREE.Group();win.position.set(0,0,5.2);g.add(win);
      hoorBox(win,6,3,.1,jkM(0xffe0a0,{unlit:true}),0,2.8,0);hoorBox(win,6.4,.3,.3,jkM(0xf4f0e8),0,4.4,.1);hoorBox(win,.2,3,.2,jkM(0xf4f0e8),0,2.8,.1);
      hoorBox(win,5,.2,1.4,jkM(0xd3202f),0,1.9,.6);for(let k=0;k<5;k++)hoorBox(win,.5,.3,.5,jkM([0xe8a080,0xf4f0e8,0x9a5624,0xe8d050,0xb0182a][k]),-2+k,2.15,.6);
      hoorBox(win,.16,.6,.16,jkM(0xf4f0e8),-1.5,2.4,.4);hoorBox(win,.16,.6,.16,jkM(0xf4f0e8),1.5,2.4,.4);hoorMerge(win);
      const sg=sibSign('FARMOR BRITTA','#7a4a2a','#fff6ec',128,16,9,1.2,9,'#ffd54a');sg.position.set(0,7.6,5.4);g.add(sg);
      res(q.x,q.z,16);}
    {const p=at(70,HW+16);if(free(p.x,p.z,7)){jkSpruces([[p.x,p.y,p.z,2]]);const st=jkStar(1.4);st.position.set(p.x,p.y+14.5,p.z);world.add(st);GK.anim.push(()=>{st.rotation.y=clock;});
      jkLights({x:p.x-4,y:p.y+3,z:p.z},{x:p.x+4,y:p.y+9,z:p.z},10,.4);jkLights({x:p.x+4,y:p.y+4,z:p.z+1},{x:p.x-3,y:p.y+11,z:p.z-1},10,.4);res(p.x,p.z,7);}}
    /* the family's cars, parked in a row along the yard */
    for(let n=0;n<4;n++){const i=12+n*7,p=at(i,HW+8);if(!free(p.x,p.z,3))continue;const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(i)+Math.PI/2;world.add(g);
      const C=jkM([0x3a6ad8,0x6e1f2c,0x1f7a3e,0xe8e8e8][n]);hoorBox(g,2,1,4.2,C,0,.8,0);hoorBox(g,1.8,.8,2.2,jkM(0x9ac8e8),0,1.7,-.2);hoorBox(g,1.9,.2,2.3,jkM(JKC.snow),0,2.2,-.2);
      for(const x of [-1,1])for(const z of [-1.3,1.3])hoorBox(g,.3,.7,.7,jkM(0x1a1a1a),x,.35,z);hoorMerge(g);res(p.x,p.z,3.4);}
    /* the woodshed and a sign at the gate */
    {const p=at(4,-(HW+6));const b=jkBoard(['GOD JUL','VÄLKOMNA!'],6,2.4);b.position.set(p.x,p.y,p.z);b.rotation.y=yawAt(4)+Math.PI;world.add(b);res(p.x,p.z,4);}
    fence(S.pasture-10,S.pasture+8,1,HW+4);
  }

  /* the barn over the hay: red walls, a gable roof, Majros in her stall, the tomte's porridge */
  if(LD){const W=jkM(0xa8281e),Rf=jkM(0x5a2418),hw=LD.hw+2.6,top=7;
    const j0=Math.round(LD.n*.3),j1=Math.round(LD.n*.7);
    const wall=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),W,(j1-j0)*2+4),roof=rosInst(flat(new THREE.BoxGeometry(1,1,1)),Rf,(j1-j0)*2+4),sn=rosInst(flat(new THREE.BoxGeometry(1,1,1)),jkM(JKC.snow),(j1-j0)*2+4);
    for(let j=j0;j<j1;j++){const y=LD.Y[j],yaw=Math.atan2(LD.FX[j],LD.FZ[j]);
      for(const sd of [-1,1]){wall.put(LD.X[j]+LD.RX[j]*sd*hw,y-.2,LD.Z[j]+LD.RZ[j]*sd*hw,yaw,.6,top,SEG*1.15);
        const rx=LD.RX[j]*sd*hw*.5,rz=LD.RZ[j]*sd*hw*.5;
        roof.put(LD.X[j]+rx,y+top+hw*.38,LD.Z[j]+rz,yaw,hw*1.25,.5,SEG*1.15,null,0,-sd*.62);
        sn.put(LD.X[j]+rx,y+top+hw*.38+.35,LD.Z[j]+rz,yaw,hw*1.25,.3,SEG*1.15,null,0,-sd*.62);}}
    wall.done();roof.done();sn.done();
    for(const jj of [j0,j1]){const yaw=Math.atan2(LD.FX[jj],LD.FZ[jj]),g=new THREE.Group();g.position.set(LD.X[jj],LD.Y[jj],LD.Z[jj]);g.rotation.y=yaw;world.add(g);
      for(const sd of [-1,1])hoorBox(g,1.6,top,.6,jkM(0xf4f0e8),sd*(hw-.4),top/2,0);hoorBox(g,hw*2,1,.6,jkM(0xf4f0e8),0,top,0);
      hoorMerge(g);
      if(jj===j0){const t=sibSign('LADAN','#7a0e18','#fff6ec',128,16,5,1,9,'#ffd54a');t.position.set(0,top+1.6,-.4);t.rotation.y=Math.PI;g.add(t);}}
    /* hay bales along the walls, the cow, the porridge bowl, a lantern */
    for(let j=j0+2;j<j1-2;j+=4)for(const sd of [-1,1]){const x=LD.X[j]+LD.RX[j]*sd*(hw-1.4),z=LD.Z[j]+LD.RZ[j]*sd*(hw-1.4);
      if((j/4|0)===((j0+j1)/8|0)&&sd>0)continue;
      const b=new THREE.Mesh(flat(new THREE.BoxGeometry(1.6,1.2,2.4)),jkM(0xd8b050));b.position.set(x,LD.Y[j]+.6,z);b.rotation.y=Math.atan2(LD.FX[j],LD.FZ[j]);world.add(b);}
    {const jm=Math.round((j0+j1)/2),x=LD.X[jm]+LD.RX[jm]*(hw-1.8),z=LD.Z[jm]+LD.RZ[jm]*(hw-1.8);const c=fbCow();c.position.set(x,LD.Y[jm],z);c.rotation.y=Math.atan2(LD.FX[jm],LD.FZ[jm])-Math.PI/2;world.add(c);
      const sg=sibSign('MAJROS','#5a3a24','#fff6ec',96,16,2.4,.5,9,'#ffd54a');sg.position.set(x+LD.RX[jm]*.9,LD.Y[jm]+3,z+LD.RZ[jm]*.9);sg.rotation.y=Math.atan2(LD.FX[jm],LD.FZ[jm])-Math.PI/2;world.add(sg);}
    {const jb=Math.round(LD.n*.5)-6,x=LD.X[jb]-LD.RX[jb]*(hw-1.2),z=LD.Z[jb]-LD.RZ[jb]*(hw-1.2);
      const bowl=new THREE.Mesh(flat(new THREE.CylinderGeometry(.5,.3,.35,8)),jkM(0x3a6ad8));bowl.position.set(x,LD.Y[jb]+.2,z);world.add(bowl);
      const gr=new THREE.Mesh(flat(new THREE.CylinderGeometry(.42,.42,.06,8)),jkM(0xf4f0e0));gr.position.set(x,LD.Y[jb]+.38,z);world.add(gr);}
    for(let j=j0+3;j<j1;j+=7){const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.5,.6,.5)),jkM(0xffd890,{unlit:true}));l.position.set(LD.X[j],LD.Y[j]+top-.6,LD.Z[j]);world.add(l);}
    for(let j=j0-2;j<j1+2;j++)res(LD.X[j],LD.Z[j],hw+3);
    for(let j=4;j<LD.n-4;j++)res(LD.X[j],LD.Z[j],LD.hw+2);
    const j=COMMIT+4,sg=jkBoard(['LADAN','LÖST HÖ!'],6,2.2);
    sg.position.set(LD.X[j]-LD.RX[j]*(LD.hw+3),LD.Y[j],LD.Z[j]-LD.RZ[j]*(LD.hw+3));sg.rotation.y=Math.atan2(LD.FX[j],LD.FZ[j])+Math.PI+.6;world.add(sg);
  }

  /* the south pasture: fences, the frozen duck pond outside the bend, ducks on the ice */
  {fence(S.pasture+10,S.hens-6,1,HW+4);
    const i0=Math.round((S.pasture+S.hens)/2),c=at(i0,HW+44);let r=12;for(;r<50;r+=2){let ok=true;for(let a=0;a<6.283;a+=.3)if(latAt(c.x+Math.cos(a)*r,c.z+Math.sin(a)*r)<HW+8){ok=false;break;}if(!ok)break;}
    const y=meshY(c.x,c.z),ice=new THREE.Mesh(new THREE.CircleGeometry(r,24).rotateX(-Math.PI/2),jkM(0xbfe0f2));ice.position.set(c.x,y+.15,c.z);world.add(ice);
    for(let k=0;k<6;k++){const a=k*1.1,d=r*.5,dk=new THREE.Group();dk.position.set(c.x+Math.cos(a)*d,y+.2,c.z+Math.sin(a)*d);dk.rotation.y=a;world.add(dk);
      hoorBox(dk,.5,.4,.8,jkM(0xf4f0e8),0,.3,0);hoorBox(dk,.3,.3,.3,jkM(k%2?0x1f6a3a:0xf4f0e8),0,.6,.35);hoorBox(dk,.15,.08,.25,jkM(0xe8a020),0,.6,.6);hoorMerge(dk);}
    res(c.x,c.z,r+3);}

  /* the hen house */
  {const i=S.hens+30,p=at(i,-(HW+14));if(free(p.x,p.z,8)){const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(i)+Math.PI/2;world.add(g);
      hoorBox(g,8,3.4,5,jkM(0xa8281e),0,1.7,0);for(const sd of [-1,1]){const r=hoorBox(g,8.6,.3,3.4,jkM(JKC.snow),0,3.9,sd*1.4);r.rotation.x=sd*.5;}
      hoorBox(g,1.2,1.4,.1,jkM(0x3a2418),0,.7,2.55);hoorBox(g,.3,.1,2,jkM(0x6a4a2a),0,.4,3.4);hoorMerge(g);
      for(let k=0;k<6;k++){const h=new THREE.Group();h.position.set(-3+k*1.2,0,3.6+(k%2)*1.2);g.add(h);hoorBox(h,.4,.4,.55,jkM(k%3?0xf4f0e8:0x9a5624),0,.35,0);hoorBox(h,.12,.15,.12,jkM(0xd3202f),0,.65,.2);hoorMerge(h);}
      res(p.x,p.z,8);}}

  /* the orchard on the hill: apple trees in rows */
  {const at0=S.orchard,list=[];for(let i=at0;i<S.cellar;i+=5)for(const sd of [-1,1])for(let r=0;r<3;r++){const p=at(i,sd*(HW+8+r*8));if(free(p.x,p.z,3))list.push([p,i,sd,r]);}
    for(const [p,i,sd,r] of list){const t=fbAppleTree(1+H(i,r)*.3);t.position.set(p.x,p.y,p.z);t.rotation.y=H(i,sd)*6;world.add(t);res(p.x,p.z,2.5);}}

  /* the root cellar under the jump: an earth mound with a stone front and a door */
  {const J=JUMPS[0];if(J){for(const sd of [-1,1]){const p=at(J.at+3,sd*(HW+6)),g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(J.at)+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);
        const m=new THREE.Mesh(flat(new THREE.SphereGeometry(4,8,5,0,6.283,0,1.6)),jkM(JKC.snow));m.scale.set(1,.6,1.4);g.add(m);
        hoorBox(g,3,2.6,.6,jkM(0x8a8078),0,1.3,3.6);hoorBox(g,1.2,1.8,.2,jkM(0x5a3a24),0,.9,3.95);hoorMerge(g);res(p.x,p.z,6);}
      const q=at(J.at-3,-(HW+4));const b=jkBoard(['JORDKÄLLAREN'],6,2.2);b.position.set(q.x,q.y,q.z);b.rotation.y=yawAt(J.at)+Math.PI;world.add(b);res(q.x,q.z,4);}}

  /* home: the woodshed with its stacks, spruces and lights */
  {const i=S.home+60,p=at(i,HW+12);if(free(p.x,p.z,8)){const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(i)-Math.PI/2;world.add(g);
      hoorBox(g,9,3.4,4,jkM(0x6a4a2a),0,1.7,-1);const r=hoorBox(g,9.6,.4,5,jkM(JKC.snow),0,3.8,-.6);r.rotation.x=-.25;
      for(let y=0;y<4;y++)for(let x=0;x<12;x++){const l=new THREE.Mesh(flat(new THREE.CylinderGeometry(.3,.3,1.6,6).rotateX(Math.PI/2)),jkM(0x9a7a5a));l.position.set(-4+x*.72,.35+y*.6,1.4);g.add(l);}
      hoorMerge(g);res(p.x,p.z,8);}
    const tr=[];for(let i=S.home;i<N-6;i+=6)for(const sd of [-1,1]){const q=at(i,sd*(HW+9+H(i,sd)*14));if(free(q.x,q.z,3))tr.push([q.x,q.y,q.z,.8+H(i,sd+4)*.5]);}
    for(let i=S.pasture;i<S.orchard;i+=8){const q=at(i,-(HW+12+H(i,1)*16));if(free(q.x,q.z,3))tr.push([q.x,q.y,q.z,.9+H(i,2)*.4]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}
  jkArch(14,'JULAFTONSCUPEN · FARMOR BRITTA');
  jkSnowfall(200);
}

function hazardsFarmorBritta(H){
  jkLife(H);
  /* GARNNYSTANET: a ball of Britta's knitting wool as big as a car rolls across the yard */
  const g=new THREE.Group(),b=new THREE.Group();g.add(b);
  b.add(new THREE.Mesh(flat(new THREE.IcosahedronGeometry(1.9,1)),jkM(0xc8283a)));
  for(let k=0;k<5;k++){const t=new THREE.Mesh(flat(new THREE.TorusGeometry(1.92,.09,3,14)),jkM(0xa81828));t.rotation.set(k*.63,k*1.1,0);b.add(t);}
  for(const sd of [-1,1]){const n=new THREE.Mesh(flat(new THREE.CylinderGeometry(.08,.08,3.6,4)),jkM(0xd8c8a0));n.position.set(sd*.4,.6,0);n.rotation.z=sd*.5;b.add(n);}
  gkRoller(H,{id:'nystan',i:FB.roll,R:1.9,mesh:g,period:9,phase:4,warn:1.3,cross:2.4,span:HW+9,push:7,slow:.4,hop:3,face:0,
    say:'GARNNYSTANET! RAKT I SIDAN',spin:(m,v,dir)=>{b.rotation.z=-dir*v*2*(HW+9)/1.9;}});
}

function farmorbrittaPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a3a6a');gr.addColorStop(.75,'#f0b890');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<30;k++)R('#ffffff',(k*37)%w,(k*23)%70,2,2);
  R('#eef3f7',0,96,w,h-96);
  /* the yellow farmhouse with its window lit */
  R('#f0d070',20,66,120,32);g.fillStyle='#f4f8ff';g.beginPath();g.moveTo(14,66);g.lineTo(80,44);g.lineTo(146,66);g.fill();
  R('#ffe0a0',60,72,40,16);R('#d3202f',62,82,36,4);R('#f4f0e8',79,72,2,16);for(const x of [30,118])R('#ffe0a0',x,74,10,10);
  /* the red barn */
  R('#a8281e',170,62,60,36);g.fillStyle='#5a2418';g.beginPath();g.moveTo(164,62);g.lineTo(200,40);g.lineTo(236,62);g.fill();R('#f4f0e8',190,76,20,22);
  /* the yarn ball */
  g.fillStyle='#c8283a';g.beginPath();g.arc(150,108,10,0,6.283);g.fill();g.strokeStyle='#a81828';g.lineWidth=2;g.beginPath();g.arc(150,108,6,0,4);g.stroke();
  g.fillStyle='#7a0e18';g.font='italic 900 12px sans-serif';g.fillText('GOD JUL!',8,16);
}
