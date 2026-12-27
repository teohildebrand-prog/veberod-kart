"use strict";
/* ───────── Christmas track kit ───────── */
/* The Christmas pack's tracks (Teo, 2026-12-25: eight Skåne-inspired tracks in two cups,
   Adventscupen and Julaftonscupen). What they share: snowy roads and cobbles, a snow-capped
   picket fence with coloured bulbs, snowy spruces, market stalls, half-timbered Skåne houses,
   strings of lights, stars, falling snow, the start arch, the Christmas loudspeaker and the
   race-long hazard that runs it all. The rolling hazards reuse gkRoller (js/29-winner-kit.js). */
const JKC={red:0xd3202f,dred:0x7a0e18,green:0x1f7a3e,dgreen:0x0d4a22,gold:0xffd54a,snow:0xf4f8ff,
  wood:0x7a4a2a,dwood:0x4a2a16,cream:0xfff2d8,ink:0x1a1a2a};
const jkM=(c,o)=>psMat(Object.assign({color:c},o||{}));
const JK={snow:null};

/* snowy asphalt: wheel tracks, slush between, a white crust at the edges */
ROADTEX.julVag=ROADTEX.romeleSno;
/* cobbles with snow in the joints, for the market squares and castle yards */
SURF.julSten={top:o=>.94+.04*o,grip:o=>.9+.06*o,fuel:1.0,name:'KULLERSTEN'};
SFX.julSten={dust:[.96,.98,1],noise:{f:900,g:.022},rattle:true};
ROADTEX.julSten=()=>pixTex(64,64,g=>{
  g.fillStyle='#dfe6ec';g.fillRect(0,0,64,64);
  for(let y=0;y<64;y+=8)for(let x=(y%16?4:0);x<68;x+=8){const v=(Math.random()*22)|0;
    g.fillStyle='rgb('+(138+v)+','+(136+v)+','+(140+v)+')';g.fillRect(x+1,y+1,6,6);
    if(Math.random()<.45){g.fillStyle='rgba(240,245,250,.75)';g.fillRect(x+1,y+1,6,2+((Math.random()*3)|0));}}
  g.fillStyle='rgba(90,96,110,.25)';for(const x of [12,20,42,50])g.fillRect(x,0,4,64);   /* where the wheels have worn it */
});
/* loose snow on the shortcuts: slow and slippery, worst for the road karts */
SURF.julSno={top:o=>.9+.06*o,grip:o=>.74+.12*o,fuel:1.1,name:'DJUPSNÖ'};
SFX.julSno={dust:[.98,.99,1],noise:{f:1500,g:.02}};
ROADTEX.julSno=()=>pixTex(64,64,g=>{
  g.fillStyle='#eef3f7';g.fillRect(0,0,64,64);
  for(let i=0;i<500;i++){g.fillStyle=Math.random()>.5?'rgba(200,214,228,.6)':'rgba(255,255,255,.8)';
    g.fillRect((Math.random()*64)|0,(Math.random()*64)|0,1+((Math.random()*2)|0),1);}
  g.fillStyle='rgba(150,170,190,.35)';for(const x of [14,22,40,48])g.fillRect(x,0,3,64);   /* sledge runners */
});
/* pond ice on the shortcuts: full speed, little grip */
SURF.julIs={top:o=>.97+.02*o,grip:o=>.62+.1*o,fuel:1.0,name:'ISEN'};
SFX.julIs={dust:[.9,.95,1],noise:{f:2400,g:.012}};
ROADTEX.julIs=()=>pixTex(64,64,g=>{
  g.fillStyle='#bfe0f2';g.fillRect(0,0,64,64);
  for(let i=0;i<40;i++){g.strokeStyle=Math.random()>.5?'rgba(255,255,255,.7)':'rgba(120,170,200,.5)';g.beginPath();
    const x=Math.random()*64,y=Math.random()*64;g.moveTo(x,y);g.lineTo(x+(Math.random()-.5)*30,y+(Math.random()-.5)*30);g.stroke();}   /* skate scratches */
});
VERGEC.jul=['#f4f8ff','#e2eaf0','#c8d4de'];
GROUND.jul={cell:40,stripe:0.5,verge:0xe6edf2,cols:[0xf4f7fa,0xeaf0f4,0xe0e8ee,0xf8fafc,0xd8e2e8,0xedf2f5]};

/* the roadside: white pickets with snow on top, a red rail and a string of bulbs, open at the forks and the bays */
EDGES.jul=st=>{
  const step=3,post=rosInst(flat(new THREE.BoxGeometry(.26,1.2,.26)).translate(0,.6,0),jkM(0xf0f0ec),N*2);
  const cap=rosInst(flat(new THREE.BoxGeometry(.5,.24,.5)).translate(0,1.3,0),jkM(JKC.snow),N*2);
  const rail=rosInst(flat(new THREE.BoxGeometry(.12,.12,SEG*step+.1)).translate(0,.95,0),jkM(JKC.red),N*2);
  const bulb=rosInst(flat(new THREE.BoxGeometry(.24,.3,.24)).translate(0,1.62,0),psMat({unlit:true}),N*2,true);
  const cols=[0xff4050,0xffd54a,0x4fe07a,0x5ab4ff];
  for(let i=0;i<N;i+=step)for(const side of [-1,1]){
    const o=side*(HW+2.4),x=sx[i]+rx[i]*o,z=sz[i]+rz[i]*o;
    if(nearAlt(x,z,2.6))continue;
    if(stations.some(S=>{let d=i-S.at;if(d<-N/2)d+=N;else if(d>N/2)d-=N;return S.side===side&&d>-3&&d<S.len+3;}))continue;
    const y=sy[i]+clamp(o,-BANKLAT,BANKLAT)*bank[i]-.05,yw=Math.atan2(fx[i],fz[i]);
    post.put(x,y,z,yw);cap.put(x,y,z,yw);rail.put(x,y,z,yw);bulb.put(x,y,z,yw,1,1,1,cols[(i/step+(side>0?2:0))%4]);
  }
  post.done();cap.done();rail.done();bulb.done();
  GK.bulbs=bulb;
};

/* props */
/** snowy spruces, all at once: [[x,y,z,scale],...] */
function jkSpruces(list){
  const trunk=rosInst(flat(new THREE.CylinderGeometry(.25,.35,1.6,5)).translate(0,.8,0),jkM(JKC.dwood),list.length);
  const tier=rosInst(flat(new THREE.ConeGeometry(1,1.8,7)),jkM(0x1d5a34),list.length*3);
  const snow=rosInst(flat(new THREE.ConeGeometry(.55,.7,7)),jkM(JKC.snow),list.length*3);
  list.forEach(([x,y,z,s],n)=>{trunk.put(x,y,z,n,s,s,s);
    for(let k=0;k<3;k++){const r=s*(2.3-k*.6),yy=y+s*(2.2+k*1.5);tier.put(x,yy,z,n+k,r,s*1.1,r);snow.put(x,yy+s*.75,z,n+k,r,s*.6,r);}});
  trunk.done();tier.done();snow.done();
}
/** coloured bulbs hung in a sagging line from a to b */
function jkLights(a,b,n,sag){
  const L=rosInst(flat(new THREE.SphereGeometry(.2,5,4)),psMat({unlit:true}),n,true);
  const cols=[0xff4050,0xffd54a,0x4fe07a,0x5ab4ff];
  for(let k=1;k<=n;k++){const t=k/(n+1);L.put(lerp(a.x,b.x,t),lerp(a.y,b.y,t)-Math.sin(Math.PI*t)*(sag||1.2)-.3,lerp(a.z,b.z,t),0,1,1,1,cols[k%4]);}
  L.done();
}
/** a wooden market stall with a striped roof under snow, a lit counter and a sign; faces +z, base at y=0 */
function jkStall(name,col){
  const g=new THREE.Group(),wood=jkM(JKC.wood),stripe=psMat({map:pixTex(16,8,c=>{for(let x=0;x<16;x+=4){c.fillStyle=col||'#d3202f';c.fillRect(x,0,2,8);c.fillStyle='#fff6ec';c.fillRect(x+2,0,2,8);}})});
  hoorBox(g,5,2.6,3,wood,0,1.3,0);hoorBox(g,5.2,.3,3.6,jkM(JKC.dwood),0,1.15,.4);
  hoorBox(g,4.4,1,.1,jkM(0xffe0a0,{unlit:true}),0,1.9,1.52);
  for(const sd of [-1,1])hoorBox(g,.22,3.6,.22,wood,sd*2.4,1.8,1.6);
  const r=hoorBox(g,5.8,.2,4.2,stripe,0,3.6,.3);r.rotation.x=-.25;
  const s=hoorBox(g,5.9,.35,4.3,jkM(JKC.snow),0,3.85,.25);s.rotation.x=-.25;
  hoorMerge(g);
  if(name){const t=sibSign(name,'#7a0e18','#fff6ec',128,16,4.6,.6,9,'#ffd54a');t.position.set(0,3.1,2.05);g.add(t);}
  return g;
}
/** a half-timbered Skåne house: white walls, dark beams, a snowy roof, lit windows; faces +z, base at y=0 */
function jkHouse(w,h,wall,lit){
  const g=new THREE.Group(),W=jkM(wall||0xf2ece0),B=jkM(0x3a2418),R=jkM(JKC.snow),L=jkM(lit===false?0x2a2a3a:0xffd890,{unlit:lit!==false});
  hoorBox(g,w,h,w*.6,W,0,h/2,0);
  for(let x=-w/2;x<=w/2+.01;x+=w/4)hoorBox(g,.18,h,.1,B,x,h/2,w*.3+.03);
  hoorBox(g,w,.18,.1,B,0,h*.55,w*.3+.03);
  for(const sd of [-1,1]){const r=hoorBox(g,w*1.1,.35,w*.48,R,0,h+w*.13,sd*w*.17);r.rotation.x=sd*.62;}
  for(const x of [-w*.37,-w*.12,w*.12,w*.37])hoorBox(g,w*.12,h*.22,.12,L,x,h*.3,w*.3+.06);
  hoorBox(g,.5,1.4,.5,jkM(0x8a3a2a),w*.3,h+w*.28,0);
  hoorMerge(g);return g;
}
/** a glowing star; base at its centre */
function jkStar(s,col){
  const sh=new THREE.Shape();for(let n=0;n<10;n++){const a=n/10*6.283,r=n%2?.42:1;const x=Math.sin(a)*r,y=Math.cos(a)*r;n?sh.lineTo(x,y):sh.moveTo(x,y);}
  const m=new THREE.Mesh(flat(new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:false}).translate(0,0,-.1)),jkM(col||JKC.gold,{unlit:true}));
  m.scale.setScalar(s);return m;
}
/** a sign board on a post pair, in the cup colours; faces +z, base at y=0 */
function jkBoard(lines,pw,ph){return gkBoard(lines,pw,ph,{top:'#b8121f',bot:'#5a0610'});}
/** the start arch at sample i: two snowy spruce-wrapped posts, a garland beam with bulbs, the cup's name */
function jkArch(i,text){
  const q=mainPt(i,0),g=new THREE.Group();g.position.set(q.x,sy[((i%N)+N)%N],q.z);g.rotation.y=q.yaw;world.add(g);
  const P=jkM(JKC.green),S=jkM(JKC.snow),Rd=jkM(JKC.red);
  for(const sd of [-1,1]){hoorBox(g,1.2,9,1.2,P,sd*(HW+2.4),4.5,0);hoorBox(g,1.4,.4,1.4,S,sd*(HW+2.4),9.1,0);
    for(let k=0;k<5;k++)hoorBox(g,1.3,.25,1.3,Rd,sd*(HW+2.4),1.4+k*1.7,0).rotation.y=.785;}
  hoorBox(g,2*HW+7,1.1,1.4,P,0,9.4,0);hoorBox(g,2*HW+7.4,.4,1.6,S,0,10.1,0);
  hoorMerge(g);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(2*HW+3,2.4),psMat({map:gkBoardTex([text||'ADVENTSCUPEN'],256,32,{top:'#b8121f',bot:'#5a0610'}),unlit:true,side:THREE.DoubleSide}));
  b.position.set(0,7.4,0);b.rotation.y=Math.PI;g.add(b);
  const st=jkStar(1.3);st.position.set(0,11.6,0);g.add(st);GK.anim.push(()=>{st.rotation.y=clock*1.2;});
  const lb=rosInst(flat(new THREE.SphereGeometry(.22,5,4)),psMat({unlit:true}),24,true);
  for(let k=0;k<24;k++){const x=-(HW+3)+k*(2*HW+6)/23,w=g.localToWorld(new THREE.Vector3(x,8.75-Math.sin(k/23*Math.PI)*.6,0));
    lb.put(w.x,w.y,w.z,0,1,1,1,[0xff4050,0xffd54a,0x4fe07a,0x5ab4ff][k%4]);}
  lb.done();
  return g;
}
/** falling snow round the camera: a few hundred flakes that wrap in a box as the camera moves */
function jkSnowfall(n,box){
  const B=box||70,flakes=rosInst(flat(new THREE.BoxGeometry(.16,.16,.16)),jkM(0xffffff,{unlit:true}),n);
  const P=[];for(let k=0;k<n;k++)P.push([hash2(k,1)*B,hash2(k,2)*B*.6,hash2(k,3)*B,.6+hash2(k,4)*.8]);
  flakes.done();flakes.count=n;
  const m4=new THREE.Matrix4();
  GK.anim.push(dt=>{
    const cx=camera.position.x,cy=camera.position.y,cz=camera.position.z;
    for(let k=0;k<n;k++){const p=P[k];p[1]-=(dt||0)*2.2*p[3];if(p[1]<0)p[1]+=B*.6;
      const x=cx-B/2+((p[0]-cx+Math.sin(clock*.6+k)*.8)%B+B)%B,z=cz-B/2+((p[2]-cz)%B+B)%B,y=cy-B*.2+p[1];
      m4.makeTranslation(x,y,z);flakes.setMatrixAt(k,m4);}
    flakes.instanceMatrix.needsUpdate=true;
  });
  JK.snow=flakes;
}

/* the loudspeaker: the Christmas voice; a stage's own pa:{start,lap,last,win,lose} replaces any of these */
const JK_PA={
  start:['God jul och välkomna till julmarknaden! Kör försiktigt, glöggen är varm.','Tomten har ätit upp all gröt. Nu kör vi!'],
  lap:['Ett varv till! Ett ljus till i stakens!','Varvet klart. Pepparkakorna är slut i stånd fyra.'],
  last:['Sista varvet! Snart är det julafton.'],
  win:['En julklapp till vinnaren! Den är inslagen i tidningspapper.'],
  lose:['Bättre lycka nästa jul! Tomten har antecknat ditt namn.']};
function jkSay(key,n){
  if(!GK.said||GK.said[key])return;GK.said[key]=true;
  const L=(stage&&stage.pa&&stage.pa[key])||JK_PA[key];if(L)vastPA(L[(n==null?Math.floor(Math.random()*L.length):n)%L.length]);
}
/** the race-long hazard: animation, the snowfall, the lap lines, sleigh bells at every lap */
function jkLife(H){
  vastPA();
  GK.said={};GK.lap=0;
  H.push({id:'jkLife',period:1,phase:0,
    update(u,dt){
      if(!stage||stage.event!=='jul')return;
      gkTick(dt||0);
      if(state!=='race'||!player)return;
      if(raceTime>1.2&&!GK.said.start)jkSay('start');
      if(player.lap>GK.lap){GK.lap=player.lap;
        if(player.lap===LAPS-1)jkSay('last');else if(player.lap>0&&player.lap<LAPS-1&&!GK.said['lap'+player.lap]){GK.said['lap'+player.lap]=true;{const L=(stage.pa&&stage.pa.lap)||JK_PA.lap;vastPA(L[player.lap%L.length]);}}
        jkBells();}
      if(player.done&&!GK.said.end){GK.said.end=true;jkSay(player.place===1?'win':'lose');}
    }});
}
/** sleigh bells and a little run up */
function jkBells(v){
  const s=v||1;for(let k=0;k<6;k++)audioTone(2600+k*90,2500,.08,.035*s,'triangle',k*.05);
  [784,988,1175].forEach((f,k)=>audioTone(f,f,.14,.04*s,'sine',.3+k*.08));
}
