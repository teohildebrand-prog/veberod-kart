"use strict";
/* ───────── Slädrutten över Veberöd ───────── */
/* JULAFTONSCUPEN, the finale (the Christmas pack, Teo 2026-12-25): Christmas Eve night, and
   the tomte's sleigh path runs through the sky over Veberöd. Three laps: off the snowy square
   under the Christmas tree, up the take-off ramp, over the rooftops and chimneys, round the
   church spire, out under the moon past Tomtefar's reindeer and back down to the square.
   MJÖLKVÄGEN cuts straight across on a path of starlight: much shorter, but stardust is
   slippery. Tomtefar's sleigh and reindeer sweep across the path. Tomtefar's home track. */
const SR_S=1.05;
const SR={y0:0,sec:{square:0,ramp:70,roofs:170,moon:300,church:470,down:600},roll:250};

/* the sleigh path: packed snow sparkling with frost */
ROADTEX.julSlad=()=>pixTex(64,64,g=>{
  g.fillStyle='#b0bcdc';g.fillRect(0,0,64,64);
  for(let k=0;k<260;k++){const v=(Math.random()*30)|0;g.fillStyle='rgb('+(165+v)+','+(178+v)+','+(212+v/2)+')';g.fillRect((Math.random()*64)|0,(Math.random()*64)|0,2,2);}
  g.fillStyle='rgba(150,165,205,.7)';g.fillRect(16,0,3,64);g.fillRect(45,0,3,64);                 /* the runners' tracks */
  for(let k=0;k<26;k++){g.fillStyle=k%3?'#ffffff':'#ffe58a';g.fillRect((Math.random()*64)|0,(Math.random()*64)|0,1,1);}
});
/* stardust on the Milky Way: fast and very slippery */
SURF.julStj={top:o=>.98+.02*o,grip:o=>.6+.1*o,fuel:.95,name:'STJÄRNSTOFT'};
SFX.julStj={dust:[1,.92,.55],noise:{f:2600,g:.012}};
ROADTEX.julStj=()=>pixTex(64,64,g=>{
  g.fillStyle='#24306a';g.fillRect(0,0,64,64);
  for(let k=0;k<200;k++){g.fillStyle=['#ffffff','#ffe58a','#9ab8ff','#c8a8ff'][k%4];const s=k%7?1:2;g.fillRect((Math.random()*64)|0,(Math.random()*64)|0,s,s);}
});
/* the edge of the path: gold posts with a star on each and a rope of light between */
EDGES.julSky=st=>{
  const step=3,post=rosInst(flat(new THREE.BoxGeometry(.22,1.3,.22)).translate(0,.65,0),jkM(0xd8a830),N*2);
  const star=rosInst(flat(new THREE.OctahedronGeometry(.36,0)).translate(0,1.6,0),psMat({unlit:true}),N*2,true);
  const rope=rosInst(flat(new THREE.BoxGeometry(.1,.1,SEG*step+.1)).translate(0,1.05,0),jkM(0xffe08a,{unlit:true}),N*2);
  const cols=[0xffe58a,0xffffff,0xff6a6a,0x9ad8ff];
  for(let i=0;i<N;i+=step)for(const side of [-1,1]){
    const o=side*(HW+2.4),x=sx[i]+rx[i]*o,z=sz[i]+rz[i]*o;
    if(nearAlt(x,z,2.6))continue;
    if(stations.some(S=>{let d=i-S.at;if(d<-N/2)d+=N;else if(d>N/2)d-=N;return S.side===side&&d>-3&&d<S.len+3;}))continue;
    const y=sy[i]+clamp(o,-BANKLAT,BANKLAT)*bank[i]-.05,yw=Math.atan2(fx[i],fz[i]);
    post.put(x,y,z,yw);rope.put(x,y,z,yw);star.put(x,y,z,yw,1,1,1,cols[(i/step+(side>0?2:0))%4]);
  }
  post.done();star.done();rope.done();
  GK.bulbs=star;
};

STAGES.push({ id:'sladrutten', group:'jul', name:'SLÄDRUTTEN ÖVER VEBERÖD', sub:'JULNATTEN', event:'jul',
  order:41, modes:['race','tt','free','cup'],
  tag:'Julnatten över Veberöd. Kör tomtens slädväg upp i himlen, över taken och runt kyrktornet. Tomtefars egen bana.',
  view:{i:245,lat:-3,h:3.5,to:{i:251,lat:1,h:2.5},fov:62,t:9.5},
  hw:8.4, bars:[0.9,0.7,0.95], laps:3,
  blurb:'Christmas Eve night over Veberöd: the tomte\u2019s sleigh path leaves the snowy square under the Christmas tree, climbs into the sky over the rooftops and smoking chimneys, swings round the church spire, runs out under the moon past Tomtefar\u2019s reindeer and comes back down to the square. Tomtefar\u2019s home track and the finale of the Julaftonscupen.',
  role:'Torget och granen, startrampen, taken och skorstenarna, kyrktornet, månen, Mjölkvägen och Tomtefars renar.',
  sky:[0x2a3a7a,0x05081a], fog:[0x1a2448,90,560], amb:0x7078b0, dif:0xb8c8ff,
  moon:true,
  road:'julSlad', verge:'glow', glow:['#7a0e18','#d3202f','#f4f8ff','#ffd54a','#f4f8ff','#1f7a3e','#0d4a22'],
  edge:'julSky', ground:'jul', terrain:{size:1300,seg:120}, stand:false,
  zones:[], stations:[[0.03,1],[0.1,-1]], jumpSpec:[{at:600,h:2.6,drop:2.0,up:12,dn:7,rec:18}],
  ctrl:[[-250,1,-200],[-120,1,-200],[0,3,-200],[110,10,-205],[210,20,-185],[290,28,-120],[320,34,-20],[300,38,70],[255,40,132],
        [190,40,152],[110,40,154],[40,41,154],[-25,43,210],[-40,45,250],[-110,46,262],[-165,44,236],[-188,42,196],[-214,40,156],
        [-300,38,152],[-345,28,80],[-348,18,-20],[-332,9,-120],[-295,3,-185]].map(p=>[p[0]*SR_S,p[1],p[2]*SR_S]),
  /* the town stays on the ground; wherever the path is up in the air, the ground keeps to the town */
  mod:(x,z,t)=>{
    const i=nearestGlobal(x,z),lat=Math.abs((x-sx[i])*rx[i]+(z-sz[i])*rz[i]);
    const w=Math.max(smooth(2.5,5.5,sy[i]-SR.y0),smooth(HW+3,HW+14,lat));
    return w?w*(SR.y0-groundAt(x,z,i)+DIP*(1-t)):0;
  },
  /* the town far below: snow in the moonlight, ploughed streets in a grid */
  land:(x,z,out)=>{
    const h=hash2(Math.floor(x/34),Math.floor(z/34));out.setHex(h>.8?0xb8c4e0:(h>.4?0xc8d2ea:0xd4dcf0));
    const gx=Math.abs(((x+17)%68+68)%68-34),gz=Math.abs(((z+17)%68+68)%68-34);
    if(Math.min(gx,gz)<3.2&&latAt(x,z)>HW+6)out.setHex(0x7a84a4);
  },
  routes:[
    {id:'mjolkvagen',name:'MJÖLKVÄGEN',a:376,b:556,hw:4.6,side:1,lead:20,leadLat:-2,mid:[[0.5,0]],surface:'julStj',tex:'julStj',risk:0.3,sky:true,
     blurb:'Straight across the sky on a path of starlight instead of out under the moon. Much shorter, but stardust is slippery.'}],
  stamps:[
    {id:'sr1',dish:'Prinskorv',ini:'P',kind:'intro',route:'main',i:40,lat:-6.4,
     hint:'Vid granen på torget.',
     story:'Small sausages fried in a pan until they split, a must on every Christmas table in Skåne. On Veberöd\u2019s square on Christmas Eve night there is a stall that sells them in a paper cone with mustard, for the drivers and for the tomte, who is said to take his without mustard.'},
    {id:'sr2',dish:'Ris à la Malta',ini:'R',kind:'route',route:'mjolkvagen',f:0.5,lat:0,
     hint:'Mitt på Mjölkvägen.',
     story:'Cold rice porridge folded with whipped cream and served with a red berry sauce: what is left of the Christmas porridge becomes dessert. Up on the Milky Way somebody has left a bowl of it on a cloud. Nobody knows who. The tomte has his suspicions.'},
    {id:'sr3',dish:'Mandelmusslor',ini:'M',kind:'air',route:'main',jump:0,after:4,lat:0,air:1.6,
     hint:'I luften över taken.',
     story:'Thin almond biscuits baked in little fluted tins, shaped like shells, served upside down with whipped cream and jam. Every grandmother in Skåne has a tin of the moulds. Every grandmother in Skåne is sure hers are the original ones.'}],
  postcard:{draw:(g,w,h)=>sladruttenPostcard(g,w,h),caption:'God jul från himlen över Veberöd!'},
  pa:{start:['God jul och välkomna till julnatten! Slädvägen är öppen.','Spänn fast er! Tomtefar har inte lämnat in sin körjournal.'],
      lap:['Ett varv till! Akta renarna.','Varvet klart. Tomtefar är inte glad.'],
      last:['Sista varvet! Den som kommer först får första julklappen.']},
  aiLook:0.6,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsSladrutten(H), scenery:()=>scenerySladrutten()
});

/** Tomtefar's sleigh and his reindeer, the team pulling towards -x; runners at y=0 */
function srTeam(){
  const g=new THREE.Group(),Rd=jkM(0xb0182a),Gd=jkM(JKC.gold),Br=jkM(0x7a5234),Bk=jkM(0x3a2418),W=jkM(0xf4f0e8);
  /* the sleigh: a red box with a curled front, gold runners, a sack of presents */
  hoorBox(g,3.6,1.3,2.2,Rd,2.2,1.2,0);hoorBox(g,.6,1.6,2.2,Rd,4.1,1.9,0);hoorBox(g,.6,.9,2.2,Rd,.3,1.6,0);
  for(const z of [-.9,.9]){hoorBox(g,4.6,.18,.18,Gd,2,.2,z);hoorBox(g,.18,.9,.18,Gd,-.2,.55,z);}
  hoorBox(g,1.4,1.2,1.4,jkM(0x6a4a2a),3.2,2.3,0);hoorBox(g,.7,.6,.7,jkM(JKC.red),2.6,2.6,.5);hoorBox(g,.6,.6,.6,jkM(JKC.green),3.6,3,-.4);
  /* the driver: a small, old, grumpy farm tomte; grey jacket, a red cap far too big, a beard to his knees */
  hoorBox(g,.9,1,.9,jkM(0x7a7a80),1.4,2.3,0);hoorBox(g,.6,.6,.6,jkM(0xf0c8a0),1.4,3.1,0);hoorBox(g,.5,1.2,.7,W,1.05,2.4,0);
  const cap=new THREE.Mesh(flat(new THREE.ConeGeometry(.6,1.6,6)),Rd);cap.position.set(1.5,4,0);cap.rotation.z=.6;g.add(cap);
  /* two pairs of reindeer, the lead one with a glowing red nose */
  for(let n=0;n<2;n++)for(const z of [-.8,.8]){const x=-2.2-n*3;
    hoorBox(g,2.2,1,.8,Br,x,1.9,z);for(const dx of [-.8,.8])hoorBox(g,.22,1.4,.22,Br,x+dx,.8,z);
    hoorBox(g,.6,.9,.5,Br,x-1.2,2.6,z);hoorBox(g,.7,.45,.45,Br,x-1.6,3,z);hoorBox(g,.3,.3,.4,W,x+1.1,2.2,z);
    for(const s of [-1,1]){const a=hoorBox(g,.12,1,.12,Bk,x-1.1,3.6,z+s*.25);a.rotation.x=s*.5;const b=hoorBox(g,.5,.12,.12,Bk,x-1.2,3.9,z+s*.45);b.rotation.z=.4;}}
  for(const z of [-.8,.8])hoorBox(g,6.6,.08,.08,jkM(0xd8c090),-1.6,1.8,z);                         /* the traces */
  hoorMerge(g);
  const nose=new THREE.Mesh(flat(new THREE.BoxGeometry(.3,.3,.3)),jkM(0xff2020,{unlit:true}));nose.position.set(-5.4,3,-.8);g.add(nose);
  for(const z of [-.9,.9]){const b=new THREE.Mesh(flat(new THREE.BoxGeometry(.3,.3,.3)),jkM(JKC.gold,{unlit:true}));b.position.set(-3.6,2.3,z);g.add(b);}
  return g;
}
/** a church in the snow: white nave, a tall tower with a clock, a green copper spire and a gold cross; faces +z */
function srChurch(){
  const g=new THREE.Group(),W=jkM(0xf0ece4),Sn=jkM(JKC.snow),Cu=jkM(0x3a8a6a),L=jkM(0xffd890,{unlit:true});
  hoorBox(g,14,13,30,W,0,6.5,-4);
  for(const sd of [-1,1]){const r=hoorBox(g,10,.5,31,Sn,sd*3.6,15.2,-4);r.rotation.z=-sd*.72;}
  for(let k=0;k<5;k++)for(const sd of [-1,1])hoorBox(g,.2,4,1.8,L,sd*7.05,6.5,-14+k*5);
  hoorBox(g,9,32,9,W,0,16,15);hoorBox(g,3,4.6,.2,L,0,4,19.55);
  hoorBox(g,3.4,3.4,.2,jkM(0xf8f0d0,{unlit:true}),0,26,19.6);hoorBox(g,.2,1.4,.25,jkM(0x1a1a1a),0,26.4,19.75);hoorBox(g,1,.2,.25,jkM(0x1a1a1a),.4,26,19.75);
  for(const sd of [-1,1])hoorBox(g,.2,3,1.6,L,sd*4.55,22,15);
  const sp=new THREE.Mesh(flat(new THREE.ConeGeometry(6,26,4)),Cu);sp.rotation.y=Math.PI/4;sp.position.set(0,45,15);g.add(sp);
  hoorBox(g,.5,5,.5,jkM(JKC.gold),0,60,15);hoorBox(g,2.6,.5,.5,jkM(JKC.gold),0,61,15);
  hoorMerge(g);return g;
}

function scenerySladrutten(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=SR.sec,MJ=ALTS.find(r=>r.id==='mjolkvagen');
  /* is there room for something h metres tall here: clear of the path where it runs low */
  const clear=(x,z,r,h)=>{
    const i=nearestGlobal(x,z),lat=Math.abs((x-sx[i])*rx[i]+(z-sz[i])*rz[i]);
    if(lat<HW+r+4&&sy[i]<h+8)return false;
    for(const q of RES)if(Math.hypot(x-q[0],z-q[1])<q[2]+r)return false;
    return true;};
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,24);}

  /* the path up in the air: a glowing gold edge and a deep blue underside */
  {const E=HW+3,gold=jkM(0xffc84a,{unlit:true,side:THREE.DoubleSide}),under=jkM(0x1a2250,{side:THREE.DoubleSide});
    sweep(0,N,-E,-.6,E,-.6,under);sweep(0,N,-E,-.05,-E,-.6,gold);sweep(0,N,E,-.05,E,-.6,gold);}
  /* the square: the big Christmas tree, stalls, the sign at the take-off ramp */
  {const p=at(40,-(HW+16));jkSpruces([[p.x,p.y,p.z,3.2]]);const st=jkStar(2.2);st.position.set(p.x,p.y+24,p.z);world.add(st);GK.anim.push(()=>{st.rotation.y=clock*.8;});
    for(let k=0;k<4;k++)jkLights({x:p.x+Math.cos(k*1.57)*7,y:p.y+3,z:p.z+Math.sin(k*1.57)*7},{x:p.x+Math.cos(k*1.57+1.2)*2,y:p.y+19,z:p.z+Math.sin(k*1.57+1.2)*2},12,.3);
    res(p.x,p.z,14);
    const names=[['KORV',JKC.red],['GLÖGG',JKC.green],['KNÄCK',0x3a6ad8]];
    names.forEach(([n,c],k)=>{const i=4+k*12,q=at(i,-(HW+9));if(!clear(q.x,q.z,4,4))return;const t=jkStall(n,c);t.position.set(q.x,q.y,q.z);t.rotation.y=yawAt(i);world.add(t);res(q.x,q.z,5);});
    const q=at(S.ramp+6,HW+7);const b=jkBoard(['SLÄDRUTTEN','UPPFÖR!'],7,2.6);b.position.set(q.x,q.y,q.z);b.rotation.y=yawAt(S.ramp)+Math.PI;world.add(b);res(q.x,q.z,5);}

  /* the church, out on the bend where the path swings round its spire */
  {const i=505;let best=null;for(const sd of [-1,1]){const q=at(i,sd*(HW+30)),l=latAt(q.x,q.z);if(!best||l>best.l)best={q,l,sd};}
    const c=srChurch();c.position.set(best.q.x,meshY(best.q.x,best.q.z),best.q.z);c.rotation.y=yawAt(i)+(best.sd>0?Math.PI/2:-Math.PI/2);world.add(c);res(best.q.x,best.q.z,26);
    const sg=sibSign('VEBERÖDS KYRKA','#1a2250','#fff6ec',160,16,10,1.4,9,'#ffd54a');const q=at(i-14,best.sd*(HW+4));sg.position.set(q.x,sy[i-14]+4,q.z);sg.rotation.y=yawAt(i)+Math.PI;world.add(sg);}

  /* Veberöd below: snowy houses with lit windows and smoking chimneys, in rows along the streets */
  {const n0=1400,wall=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),jkM(0xffffff),n0,true),
      roof=rosInst(flat(new THREE.BoxGeometry(1,1,1)),jkM(JKC.snow),n0*2),chim=rosInst(flat(new THREE.BoxGeometry(.9,2,.9)),jkM(0x6a3a2a),n0),
      win=rosInst(flat(new THREE.BoxGeometry(1,1,1)),jkM(0xffd890,{unlit:true}),n0*4),
      smoke=rosInst(flat(new THREE.BoxGeometry(1.2,1.2,1.2)),jkM(0x8a90a8,{transparent:true,opacity:.5,depthWrite:false}),n0*2);
    const cols=[0xa8281e,0xf0d070,0xf4f0e8,0x6a8ab0,0xe8a070,0xf4f0e8];let n=0;
    for(let gx=-9;gx<=9;gx++)for(let gz=-8;gz<=9;gz++)for(const [ox,oz,yw] of [[13,17,0],[-13,-17,0],[17,-13,1.5708],[-17,13,1.5708]]){
      const x=gx*68+ox+(H(gx,gz)-.5)*6,z=gz*68+oz+(H(gz,gx)-.5)*6;
      if(Math.hypot(x+40,z-40)>520)continue;
      const w=8+H(x,z)*5,d=7+H(z,x)*2,h=4+H(x+1,z)*2.5;
      if(!clear(x,z,w*.7,h+4))continue;
      const y=meshY(x,z),c=cols[(H(x*2,z)*cols.length)|0],X=!yw;   /* X: the ridge runs along x */
      wall.put(x,y-.4,z,0,X?w:d,h+.4,X?d:w,c);
      for(const sd of [-1,1]){const o=sd*d*.26;
        if(X)roof.put(x,y+h+d*.18,z+o,0,w*1.06,.4,d*.62,null,sd*.62,0);else roof.put(x+o,y+h+d*.18,z,0,d*.62,.4,w*1.06,null,0,-sd*.62);}
      const cx=x+(X?w*.28:0),cz=z+(X?0:w*.28);chim.put(cx,y+h+1.6,cz,0);
      if(H(x,z+3)>.4){smoke.put(cx,y+h+3.6,cz,H(x,z)*3);smoke.put(cx+.6,y+h+5.4,cz+.4,H(z,x)*3,1.5,1.5,1.5);}
      for(const sd of [-1,1])for(const f of [-.25,.25])if(H(x+f,z+sd)>.25)
        win.put(x+(X?f*w:sd*(d/2+.05)),y+h*.45,z+(X?sd*(d/2+.05):f*w),0,X?1.4:.1,1.2,X?.1:1.4);
      res(x,z,w*.7);n++;}
    wall.done();roof.done();chim.done();win.done();smoke.done();}

  /* spruces between the houses and round the square, glittering with snow */
  {const tr=[];for(let k=0;k<160;k++){const x=(H(k,1)-.5)*900-40,z=(H(1,k)-.5)*900+40;if(clear(x,z,3,12))tr.push([x,meshY(x,z),z,.9+H(k,k)*.7]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],3);}

  /* the Milky Way: a path of stardust, sparkling on both sides */
  if(MJ){const st=rosInst(flat(new THREE.OctahedronGeometry(.4,0)),psMat({unlit:true}),MJ.n*6,true);
    const sc=[0xffffff,0xffe58a,0x9ab8ff,0xc8a8ff];
    for(let j=2;j<MJ.n-2;j++)for(let k=0;k<3;k++){const sd=k%2?1:-1,o=sd*(MJ.hw+1.6+H(j,k)*5),yy=MJ.Y[j]+(H(k,j)-.5)*3;
      st.put(MJ.X[j]+MJ.RX[j]*o,yy,MJ.Z[j]+MJ.RZ[j]*o,H(j,k)*6,.6+H(j+k,1),null,null,sc[(j+k)%4]);}
    st.done();
    const u=new THREE.Mesh(altRibbon(MJ,-MJ.hw-1,MJ.hw+1,-.25,8,0,MJ.n-1),jkM(0x141a40,{side:THREE.DoubleSide}));world.add(u);
    const j=COMMIT+4,sg=jkBoard(['MJÖLKVÄGEN','HALT!'],6,2.2);
    sg.position.set(MJ.X[j]-MJ.RX[j]*(MJ.hw+3),MJ.Y[j],MJ.Z[j]-MJ.RZ[j]*(MJ.hw+3));sg.rotation.y=Math.atan2(MJ.FX[j],MJ.FZ[j])+Math.PI;world.add(sg);}

  /* the sky: stars all round, a few gold ones close enough to pass */
  {const P=[];for(let k=0;k<900;k++){const a=H(k,3)*6.283,e=.08+H(3,k)*1.3,r=480;P.push(Math.cos(a)*Math.cos(e)*r-40,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r+40);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
    const pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false}));world.add(pts);
    for(let i=S.roofs;i<S.down;i+=22){const sd=(i/22|0)%2?1:-1,q=mainPt(i,sd*(HW+12+H(i,2)*10)),s=jkStar(1+H(i,5));s.position.set(q.x,sy[i]+6+H(i,4)*10,q.z);world.add(s);
      GK.anim.push(()=>{s.rotation.y=clock*.6+i;});}}
  jkArch(14,'JULAFTONSCUPEN · FINALEN');
  jkSnowfall(160);
}
function hazardsSladrutten(H){
  jkLife(H);
  /* RENSPANNET: Tomtefar's sleigh and reindeer sweep across the path, and they do not give way */
  const g=new THREE.Group(),t=srTeam();g.add(t);
  gkRoller(H,{id:'renspannet',i:SR.roll,R:2.4,mesh:g,ride:.2,air:true,period:10,phase:3,warn:1.4,cross:2.4,span:HW+12,push:7.5,slow:.4,hop:3,face:0,
    say:'RENSPANNET! TOMTEFAR VÄJER INTE',spin:(m,v,dir)=>{t.rotation.y=dir>0?-Math.PI/2:Math.PI/2;t.position.y=Math.sin(v*Math.PI)*1.6;}});
}

function sladruttenPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#05081a');gr.addColorStop(1,'#2a3a7a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<50;k++)R(k%5?'#ffffff':'#ffe58a',(k*53)%w,(k*29)%(h-40),k%7?1:2,k%7?1:2);
  g.fillStyle='#f4f0dc';g.beginPath();g.arc(w-40,30,14,0,6.283);g.fill();
  /* the town and the church spire */
  R('#c8d2ea',0,h-22,w,22);
  for(let k=0;k<9;k++){const x=6+k*26,hh=10+(k%3)*3;R(['#a8281e','#f0d070','#f4f0e8','#6a8ab0'][k%4],x,h-22-hh,18,hh);R('#f4f8ff',x-1,h-24-hh,20,3);R('#ffd890',x+4,h-17-hh,4,4);}
  R('#f0ece4',w-70,h-70,12,48);g.fillStyle='#3a8a6a';g.beginPath();g.moveTo(w-73,h-70);g.lineTo(w-64,h-100);g.lineTo(w-55,h-70);g.fill();R('#ffd54a',w-65,h-108,2,8);
  /* the sleigh path arching across the sky */
  g.strokeStyle='#ffd54a';g.lineWidth=5;g.beginPath();g.moveTo(-5,h-30);g.quadraticCurveTo(w*.45,-10,w+5,h-50);g.stroke();
  g.strokeStyle='#d3202f';g.lineWidth=2;g.beginPath();g.moveTo(-5,h-26);g.quadraticCurveTo(w*.45,-6,w+5,h-46);g.stroke();
  /* the reindeer and the sleigh */
  g.fillStyle='#3a2418';for(let k=0;k<3;k++){g.fillRect(70+k*14,40-k*3,10,4);g.fillRect(77+k*14,36-k*3,3,4);}R('#ff2020',108,33,2,2);R('#b0182a',46,44,16,7);
  g.fillStyle='#ffd54a';g.font='italic 900 12px sans-serif';g.fillText('GOD JUL!',8,16);
}
