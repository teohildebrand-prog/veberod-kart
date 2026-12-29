"use strict";
/* ───────── Tomtens postterminal ───────── */
/* JULAFTONSCUPEN, round 1 (the Christmas pack, Teo 2026-12-25): the tomtar's parcel terminal in
   a Skåne harbour on the night before Christmas Eve, when every wish list in the country has to
   go out at once. Three laps: along the quay past the container stacks and the ships, north
   past the sorting hall and round the loading yard where the post sleighs wait, up the ramp to
   the loading dock and off it, home past the letter mountain. RULLBANDET cuts straight through
   the sorting hall on the big conveyor belt: shorter, and the belt carries you, but it is
   narrow and the rubber is slippery. A giant parcel tumbles off a trolley across the quay. */
const PT_S=.8;
const PT={sec:{quay:0,north:147,yard:194,dock:357,home:460},roll:60};

/* the conveyor belt: a little faster than the road, a little slippery */
SURF.julBand={top:o=>1.04,grip:o=>.8+.06*o,fuel:.9,name:'RULLBANDET'};
SFX.julBand={dust:[.5,.5,.55],noise:{f:300,g:.03},rattle:true};
ROADTEX.julBand=()=>pixTex(64,64,g=>{
  g.fillStyle='#3a3a40';g.fillRect(0,0,64,64);
  for(let y=0;y<64;y+=8){g.fillStyle='#2a2a30';g.fillRect(0,y,64,2);g.fillStyle='#4a4a52';g.fillRect(0,y+2,64,1);}
  g.fillStyle='#e8a020';g.fillRect(0,0,3,64);g.fillRect(61,0,3,64);                    /* yellow edges */
  for(let y=4;y<64;y+=16){g.fillStyle='#f2c430';g.fillRect(28,y,8,3);g.fillRect(30,y-2,4,2);}  /* arrows along the belt */
});

STAGES.push({ id:'postterminal', group:'jul', name:'TOMTENS POSTTERMINAL', sub:'HAMNEN', event:'jul',
  order:38, modes:['race','tt','free','cup'],
  tag:'Natten före julafton i tomtarnas postterminal. Kör längs kajen, runt lastgården och av lastkajen. Ta rullbandet genom sorteringshallen!',
  view:{i:10,lat:-2,h:5,to:{i:60,lat:10,h:8},fov:62},
  hw:8.4, bars:[0.85,0.6,0.85], laps:3,
  blurb:'The tomtar\u2019s parcel terminal in a Skåne harbour on the night before Christmas Eve: the quay with its container stacks and ships, the sorting hall full of conveyor belts, the loading yard where the post sleighs wait, the loading dock you drive off, and the mountain of letters to the tomte.',
  role:'Kajen och det rullande paketet, sorteringshallen och rullbandet, lastgården och lastkajen.',
  sky:[0x5a6a9a,0x141a3a], fog:[0x6a7494,60,400], amb:0x7a84a8, dif:0xffd8b0,
  road:'julVag', verge:'jul', edge:'jul', ground:'jul', terrain:{size:1200,seg:110},
  zones:[], stations:[[0.1,1],[0.75,1]], jumpSpec:[{at:420,h:2.6,drop:2.0,up:12,dn:7,rec:18}],
  ctrl:[[-300,2,-200],[-150,2,-210],[0,2,-205],[120,2,-180],[200,2,-120],[230,2,-20],[225,3,80],[232,3,120],[300,3,165],[330,3,250],
        [320,3,340],[275,3,395],[235,3,435],[228,3,475],[200,4,540],[100,6,590],[-20,6,600],[-150,4,580],[-250,3,520],[-320,2,420],
        [-340,2,280],[-300,2,150],[-360,2,40],[-380,2,-80],[-360,2,-170]].map(p=>[p[0]*PT_S,p[1],p[2]*PT_S]),
  routes:[
    {id:'rullbandet',name:'RULLBANDET',a:194,b:342,hw:4.6,side:-1,lead:20,leadLat:2,mid:[[0.5,0]],surface:'julBand',tex:'julBand',risk:0.3,
     blurb:'Straight through the sorting hall on the big conveyor belt, between the parcel chutes. The belt carries you, but it is narrow and the rubber is slippery.'}],
  stamps:[
    {id:'pt1',dish:'Skumtomtar',ini:'S',kind:'intro',route:'main',i:40,lat:-6.4,
     hint:'Vid kaffevagnen på kajen.',
     story:'Pink and white foam sweets shaped like little tomtar, soft as marshmallow and impossible to eat only one of. The terminal workers keep a bag at every sorting station; officially they are for counting parcels, which nobody has ever done with them.'},
    {id:'pt2',dish:'Ischoklad',ini:'I',kind:'route',route:'rullbandet',f:0.5,lat:0,
     hint:'På rullbandet, mitt i sorteringshallen.',
     story:'Chocolate melted with coconut fat and set in little foil cups in the cold, so it melts on your tongue and not in your hand. A batch goes into every parcel marked FRAGILE, which is why there are so many parcels marked FRAGILE.'},
    {id:'pt3',dish:'Dadlar',ini:'D',kind:'air',route:'main',jump:0,after:4,lat:0,air:1.6,
     hint:'I luften utanför lastkajen.',
     story:'A long box of sticky dried dates with a little plastic fork, which every Swedish Christmas table has and nobody remembers buying. The terminal ships thousands each year. Nobody has ever seen one arrive.'}],
  postcard:{draw:(g,w,h)=>postterminalPostcard(g,w,h),caption:'God jul från postterminalen!'},
  pa:{start:['Välkomna till postterminalen! Alla paket ska ut i natt.','Tomtarna sorterar. Kör inte på några paket, tack.'],
      lap:['Ett varv till! Akta paketen på kajen.','Varvet klart. Ett paket till Ystad har hamnat i Haparanda.'],
      last:['Sista varvet! Släden går om tio minuter.']},
  aiLook:0.6,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsPostterminal(H), scenery:()=>sceneryPostterminal()
});
/** a parcel: a box in wrapping paper with a ribbon cross and a bow; base at y=0 */
function ptParcel(w,h,d,col,rib){
  const g=new THREE.Group(),R=jkM(rib||JKC.gold);
  hoorBox(g,w,h,d,jkM(col),0,h/2,0);hoorBox(g,w+.04,h+.04,d*.16,R,0,h/2,0);hoorBox(g,w*.16,h+.04,d+.04,R,0,h/2,0);
  hoorBox(g,w*.3,h*.22,d*.3,R,0,h+h*.1,0);hoorMerge(g);return g;
}
/** a red post sleigh loaded with parcels, a reindeer in front; faces +z, runners at y=0 */
function ptSleigh(){
  const g=new THREE.Group(),Rd=jkM(0xc8281e),Gd=jkM(JKC.gold),Br=jkM(0x7a4a2a),W=jkM(0xf4f0e8);
  for(const x of [-1.2,1.2]){hoorBox(g,.2,.2,5,Gd,x,.1,0);hoorBox(g,.2,.9,.2,Gd,x,.5,2.5);}
  hoorBox(g,2.8,1.4,3.6,Rd,0,1.2,-.2);hoorBox(g,2.8,1.8,.5,Rd,0,1.9,-2);hoorBox(g,3,.2,3.8,Gd,0,1.95,-.2);
  hoorBox(g,1.2,1.4,2.2,Br,0,1.5,5);for(const x of [-.4,.4])for(const z of [4.3,5.7])hoorBox(g,.25,1,.25,Br,x,.5,z);
  hoorBox(g,.6,.9,.6,Br,0,2.4,6.2);hoorBox(g,.5,.4,.7,Br,0,2.6,6.7);hoorBox(g,.2,.2,.2,jkM(0xff2a2a,{unlit:true}),0,2.7,7.1);
  for(const sd of [-1,1]){hoorBox(g,.12,.9,.12,W,sd*.3,3.2,6.1);hoorBox(g,.5,.12,.12,W,sd*.5,3.5,6.1);}
  hoorBox(g,.1,.1,2,jkM(0x3a2418),0,1.6,3.4);
  hoorMerge(g);
  const cols=[0x3a6ad8,0x1f7a3e,0xe8a020,0xf4f0e8,0x6e1f2c];
  for(let k=0;k<5;k++){const p=ptParcel(.9+(k%2)*.3,.8,.9,cols[k]);p.position.set(-.7+(k%3)*.7,1.9+(k>2?.8:0),-.8+(k%2)*.9);p.rotation.y=k*.4;g.add(p);}
  return g;
}

function sceneryPostterminal(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||nearAlt(x,z,pad))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=PT.sec,RB=ALTS.find(r=>r.id==='rullbandet');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}
  const ccols=[0xc8281e,0x3a6ad8,0x1f7a3e,0xe8a020,0x6a6a70,0x8a2a5a];
  const lamp=(i,sd)=>{const p=at(i,sd*(HW+3));const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.18,.24,10,6)),jkM(0x5a5a60));pole.position.set(p.x,p.y+5,p.z);world.add(pole);
    const l=new THREE.Mesh(flat(new THREE.BoxGeometry(1.4,.4,.8)),jkM(0xffe0a0,{unlit:true}));l.position.set(p.x-rx[((Math.round(i)%N)+N)%N]*sd*1,p.y+10,p.z-rz[((Math.round(i)%N)+N)%N]*sd*1);world.add(l);};

  /* the quay: the sea on the south side, ships at the quay, cranes, container stacks inland */
  {const i0=70,sea=mainPt(i0,30).z<sz[i0]?1:-1,seaY=sy[i0]-2.2;
    const wM=jkM(0x1a2a4a),ice=jkM(0x8ab0d0);
    for(let i=4;i<S.north;i+=4){for(let r=0;r<5;r++){const p=at(i,sea*(HW+15+r*20)),m=new THREE.Mesh(new THREE.PlaneGeometry(SEG*4.6,26).rotateX(-Math.PI/2),wM);m.position.set(p.x,Math.max(meshY(p.x,p.z),sy[i]-1)+.5,p.z);m.rotation.y=yawAt(i);world.add(m);}
      const e=at(i,sea*(HW+9)),q=new THREE.Mesh(flat(new THREE.BoxGeometry(SEG*4.6,2.6,1.2)),jkM(0x8a8a90));q.position.set(e.x,sy[i]-1.2,e.z);q.rotation.y=yawAt(i);world.add(q);res(e.x,e.z,2);
      if(i%12===0){const f=at(i,sea*(HW+8.6)),b=new THREE.Mesh(flat(new THREE.CylinderGeometry(.35,.4,.8,6)),jkM(0x2a2a2a));b.position.set(f.x,sy[i]+.4,f.z);world.add(b);}
      if(H(i,3)<.3){const f=at(i,sea*(HW+20+H(i,4)*40)),c=new THREE.Mesh(flat(new THREE.BoxGeometry(3+H(i,5)*4,.3,2+H(i,6)*3)),ice);c.position.set(f.x,meshY(f.x,f.z)+.25,f.z);c.rotation.y=H(i,7)*3;world.add(c);}}
    /* two ships moored along the quay */
    for(const [i,len,col] of [[30,46,0x2a2a3a],[100,38,0x8a1a1a]]){const p=at(i,sea*(HW+17)),g=new THREE.Group();g.position.set(p.x,meshY(p.x,p.z)-1,p.z);g.rotation.y=yawAt(i);world.add(g);
      hoorBox(g,12,6,len,jkM(col),0,2,0);hoorBox(g,12.2,.6,len+.2,jkM(0xf4f0e8),0,5,0);
      hoorBox(g,9,5,8,jkM(0xf4f0e8),0,7.5,-len/2+6);hoorBox(g,9.2,.3,8.2,jkM(JKC.snow),0,10.1,-len/2+6);
      for(let k=0;k<6;k++)hoorBox(g,1,.8,.1,jkM(0xffd890,{unlit:true}),-3.5+k*1.4,8,-len/2+10.05);
      hoorBox(g,1.6,5,1.6,jkM(0xc8281e),0,12,-len/2+5);
      for(let k=0;k<Math.floor((len-16)/6.4);k++)for(let r=0;r<2;r++)hoorBox(g,2.4,2.4,6,jkM(ccols[(k+r*3)%ccols.length]),-2.6+r*5.2*((k%2)?1:.5),6.2+(k%3===0?2.4:0),-len/2+16+k*6.4);
      hoorMerge(g);
      const f=sibSign('TOMTEPOST','#c8281e','#ffffff',128,16,8,1.2,9,'#ffd54a');f.position.set(sea*-6.15,4,0);f.rotation.y=sea*-Math.PI/2;g.add(f);
      res(p.x,p.z,4);}
    /* gantry cranes on the quay */
    for(const i of [20,64,112]){const p=at(i,sea*(HW+4.5)),g=new THREE.Group();g.position.set(p.x,sy[i],p.z);g.rotation.y=yawAt(i);world.add(g);
      const Y=jkM(0xe8a020);for(const z of [-4,4])for(const x of [-1,1])hoorBox(g,.8,22,.8,Y,x*0+sea*0,11,z);
      hoorBox(g,1.2,1.4,9.6,Y,0,22,0);const arm=hoorBox(g,1,1,34,Y,0,23,0);arm.rotation.y=Math.PI/2;
      hoorBox(g,3,3,3,jkM(0x3a3a40),0,24.5,0);hoorMerge(g);res(p.x,p.z,3);}
    /* container stacks inland */
    const ctr=rosInst(flat(new THREE.BoxGeometry(2.4,2.5,6)).translate(0,1.25,0),jkM(0xffffff),300,true);
    for(let i=6;i<S.north;i+=3)for(let r=0;r<4;r++){const p=at(i,-sea*(HW+12+r*2.8));if(!free(p.x,p.z,4))continue;
      const n=1+Math.floor(H(i,r)*3);for(let h=0;h<n;h++)ctr.put(p.x,p.y+h*2.55,p.z,yawAt(i)+Math.PI/2,1,1,1,ccols[(i+r+h)%ccols.length]);}
    ctr.done();
    for(let i=8;i<S.north;i+=24){lamp(i,1);lamp(i+12,-1);}
    /* the coffee cart */
    {const p=at(40,-(HW+7));const st=jkStall('KAFFE','#3a6ad8');st.position.set(p.x,p.y,p.z);st.rotation.y=yawAt(40)+Math.PI/2;world.add(st);res(p.x,p.z,4);}
  }

  /* the sorting hall over the conveyor: walls, a dark roof, lamps inside, parcel chutes */
  if(RB){const W=jkM(0x7a4a3a),Rf=jkM(0x3a3a44),Gl=jkM(0xffe0a0,{unlit:true}),hw=RB.hw+3,top=8;
    const j0=Math.round(RB.n*.18),j1=Math.round(RB.n*.82);
    const wall=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),W,(j1-j0)*2+4),roof=rosInst(flat(new THREE.BoxGeometry(1,1,1)),Rf,(j1-j0)+4);
    for(let j=j0;j<j1;j+=1){const y=RB.Y[j],yaw=Math.atan2(RB.FX[j],RB.FZ[j]);
      for(const sd of [-1,1])wall.put(RB.X[j]+RB.RX[j]*sd*hw,y-.2,RB.Z[j]+RB.RZ[j]*sd*hw,yaw,.6,top,SEG*1.2);
      roof.put(RB.X[j],y+top+.3,RB.Z[j],yaw,hw*2+3,.6,SEG*1.2);}
    wall.done();roof.done();
    for(const jj of [j0,j1]){const yaw=Math.atan2(RB.FX[jj],RB.FZ[jj]),g=new THREE.Group();g.position.set(RB.X[jj],RB.Y[jj],RB.Z[jj]);g.rotation.y=yaw;world.add(g);
      hoorBox(g,hw*2+1.4,2,.6,W,0,top-.6,0);hoorBox(g,hw*2+2,.5,.8,jkM(JKC.snow),0,top+.9,0);hoorMerge(g);
      if(jj===j0){const t=sibSign('SORTERINGEN','#1a3a6a','#fff6ec',128,16,9,1.2,9,'#ffd54a');t.position.set(0,top-.6,-.4);t.rotation.y=Math.PI;g.add(t);}}
    const cols=[0xc8281e,0x3a6ad8,0x1f7a3e,0xe8a020,0xf4f0e8];
    for(let j=j0+3;j<j1-2;j+=5){const yaw=Math.atan2(RB.FX[j],RB.FZ[j]);
      const l=new THREE.Mesh(flat(new THREE.BoxGeometry(2,.3,1)),Gl);l.position.set(RB.X[j],RB.Y[j]+top-.3,RB.Z[j]);l.rotation.y=yaw;world.add(l);
      for(const sd of [-1,1]){const x=RB.X[j]+RB.RX[j]*sd*(RB.hw+1.4),z=RB.Z[j]+RB.RZ[j]*sd*(RB.hw+1.4),g=new THREE.Group();g.position.set(x,RB.Y[j],z);g.rotation.y=yaw;world.add(g);
        hoorBox(g,1.2,.8,3,jkM(0x5a5a60),0,.4,0);hoorMerge(g);
        for(let k=0;k<2;k++){const p=ptParcel(.8,.7,.8,cols[(j+k+(sd>0?2:0))%cols.length]);p.position.set(0,.8+k*.75,-.6+k*1.1);p.rotation.y=k*.6;g.add(p);}}}
    /* the conveyor's rollers peeping out at each end */
    const j=COMMIT+4,sg=jkBoard(['RULLBANDET','SMALT!'],6,2.2);
    sg.position.set(RB.X[j]-RB.RX[j]*(RB.hw+3),RB.Y[j],RB.Z[j]-RB.RZ[j]*(RB.hw+3));sg.rotation.y=Math.atan2(RB.FX[j],RB.FZ[j])+Math.PI+.6;world.add(sg);
    for(let jj=j0;jj<j1;jj+=2)res(RB.X[jj],RB.Z[jj],hw+2);
  }

  /* the loading yard round the outside of the hall: post sleighs in rows, reindeer, lamps */
  {for(let n=0;n<10;n++){const i=S.yard+12+n*12,p=at(i,HW+9+H(n,2)*4);if(!free(p.x,p.z,5))continue;
      const g=ptSleigh();g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(i)+(n%2?Math.PI/2:-Math.PI/2)+H(n,3)*.4;world.add(g);res(p.x,p.z,6);}
    for(let i=S.yard;i<S.dock;i+=22)lamp(i,1);
    const tr=[];for(let i=S.north;i<S.dock;i+=7){const p=at(i,HW+22+H(i,1)*12);if(free(p.x,p.z,3))tr.push([p.x,p.y,p.z,.9+H(i,2)*.4]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}

  /* the loading dock: a warehouse along the ramp, doors open, stacks of parcels, the drop */
  {const i=S.dock+40,p=at(i,-(HW+14));if(free(p.x,p.z,10)){const g=new THREE.Group();g.position.set(p.x,p.y,p.z);g.rotation.y=yawAt(i)+Math.PI/2;world.add(g);
      hoorBox(g,44,10,14,jkM(0x9a9aa4),0,5,0);hoorBox(g,44.4,.6,14.4,jkM(JKC.snow),0,10.3,0);
      for(let k=0;k<5;k++){hoorBox(g,5,5.6,.2,jkM(0xffe0a0,{unlit:true}),-16+k*8,3,7.05);hoorBox(g,5.4,.5,.4,jkM(0xe8a020),-16+k*8,6,7.1);}
      hoorMerge(g);const t=sibSign('LASTKAJ','#c8281e','#ffffff',128,16,10,1.4,9,'#ffd54a');t.position.set(0,8,7.2);g.add(t);res(p.x,p.z,26);}
    const J=JUMPS[0];
    if(J)for(const sd of [-1,1]){const q=at(J.at-2,sd*(HW+5));const g=jkBoard([sd>0?'HOPPA!':'LASTKAJEN'],6,2.2);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(J.at)+Math.PI;world.add(g);res(q.x,q.z,5);
      for(let k=0;k<6;k++){const r=at(J.at-10+k*2,sd*(HW+2.2)),pp=ptParcel(1.2,1,1.2,ccols[k%ccols.length]);pp.position.set(r.x,r.y,r.z);pp.rotation.y=k;world.add(pp);}}
  }

  /* home: the mountain of wish lists, lamps, a fence of parcels */
  {const i=S.home+70,p=at(i,HW+30);if(free(p.x,p.z,14)){const g=new THREE.Group();g.position.set(p.x,p.y,p.z);world.add(g);
      const L=jkM(0xf4f0e8),Rs=jkM(0xc8281e);
      for(let k=0;k<70;k++){const a=k*2.4,r=(1-k/70)*11,y=k/70*12;const b=hoorBox(g,1.6,.1,1.1,k%7===0?Rs:L,Math.cos(a)*r,y+.2,Math.sin(a)*r);b.rotation.set(H(k,1)*.6,a,H(k,2)*.6);}
      hoorMerge(g);const t=jkBoard(['ÖNSKELISTOR','EJ SORTERADE'],7,2.4);t.position.set(0,0,12);g.add(t);res(p.x,p.z,15);}
    for(let i=S.home;i<N;i+=26)lamp(i,-1);
    const tr=[];for(let i=S.home;i<N-10;i+=6)for(const sd of [-1,1]){const q=at(i,sd*(HW+9+H(i,sd)*12));if(free(q.x,q.z,3))tr.push([q.x,q.y,q.z,.8+H(i,sd+3)*.5]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);}
  jkArch(18,'JULAFTONSCUPEN · POSTTERMINALEN');
  jkSnowfall(220);
}

function hazardsPostterminal(H){
  jkLife(H);
  /* PAKETET: a parcel the size of a car tumbles off a trolley across the quay */
  const g=new THREE.Group(),p=ptParcel(3.2,3.2,3.2,0xc8281e);p.position.y=-1.6;const piv=new THREE.Group();piv.add(p);g.add(piv);
  gkRoller(H,{id:'paketet',i:PT.roll,R:1.7,mesh:g,period:9,phase:5,warn:1.3,cross:2.4,span:HW+9,push:7,slow:.4,hop:3,face:0,
    say:'ETT PAKET! RAKT I SIDAN',spin:(m,v,dir)=>{piv.rotation.z=-dir*v*2*(HW+9)/1.7;}});
}

function postterminalPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#141a3a');gr.addColorStop(.7,'#5a6a9a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<40;k++)R('#ffffff',(k*37)%w,(k*23)%90,2,2);
  R('#1a2a4a',0,100,w,h-100);R('#8a8a90',0,92,w,8);
  /* a crane and containers */
  R('#e8a020',30,20,4,72);R('#e8a020',10,20,90,4);R('#3a3a40',60,24,8,8);
  const cs=['#c8281e','#3a6ad8','#1f7a3e','#e8a020'];for(let k=0;k<8;k++)R(cs[k%4],110+(k%4)*22,80-Math.floor(k/4)*12,20,11);
  /* the sleigh flying off with the post */
  R('#c8281e',w-80,34,30,12);R('#ffd54a',w-82,46,34,2);for(let k=0;k<3;k++)R(['#3a6ad8','#1f7a3e','#f4f0e8'][k],w-76+k*9,26,7,8);
  R('#7a4a2a',w-44,36,12,6);R('#7a4a2a',w-34,30,4,6);R('#ff2a2a',w-31,31,2,2);
  g.fillStyle='#ffd54a';g.font='italic 900 12px sans-serif';g.fillText('GOD JUL!',8,16);
}
