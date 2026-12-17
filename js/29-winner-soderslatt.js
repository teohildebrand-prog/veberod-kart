"use strict";
/* ───────── Söderslätt Mega Pachinko ───────── */
/* SKÅNE 99999!! WINNER CUP, round 4, the final: the flattest farmland in Sweden, tipped up on end
   into one giant pachinko board. A fictional Söderslätt, not a map. Two long laps: off the start in
   the ball tray at the bottom, up the launch rail along the east edge to the LED screen at the
   top, where Sälla-San watches every race, then zigzag down through the pin field like a ball:
   brass pins topped with sugar beets, windmill spinners, tulip catchers that open and close, and
   silver balls the size of a house rolling down across the road. A gold START hole in the
   middle of the board gives a jackpot boost to anyone who drives through it while it glows.
   BETKULLEN cuts the top hairpin through a beet field, on dirt. */
const SOD={sc:0.87,top:-290,bot:262,x0:-220,x1:236,balls:[455,640],hole:545,led:null};
/** the board: everything north of the start leaning back at about five degrees */
const sodY=z=>24.5-0.0915*z;
/** 1 on the board, 0 out on the plain, a 50 m fall-off round the frame */
function sodBoard(x,z){
  return Math.min(smooth(SOD.x0-50,SOD.x0,x),1-smooth(SOD.x1,SOD.x1+50,x),smooth(SOD.top-50,SOD.top,z),1-smooth(SOD.bot,SOD.bot+50,z));
}
GROUND.soderslatt={cell:22,stripe:1.2,verge:0x9a8a5a,cols:[0x6a8a3a,0x7a6a42,0x5e7e34,0x8a7a4a,0x749a40,0x6e5e3a]};
const SOD_C=[[-60,245],[0,252],[132,235],[183,188],[193,94],[193,0],[188,-94],[169,-179],[122,-226],[38,-240],[-40,-238],
  [-110,-237],[-144,-223],[-158,-189],[-144,-155],[-110,-141],[-40,-141],[30,-141],[64,-127],[78,-93],[64,-59],[30,-45],
  [-35,-45],[-100,-45],[-134,-31],[-148,3],[-134,37],[-100,51],[-40,51],[20,51],[54,65],[68,99],[54,133],[20,147],
  [-50,147],[-120,147],[-154,161],[-168,195],[-154,229],[-120,243]];

STAGES.push({ id:'soderslatt', group:'winner', name:'SÖDERSLÄTT', sub:'MEGA PACHINKO', event:'gacha',
  order:33, modes:['race','tt','free','cup'],
  tag:'Hela slätten är tippad på högkant till ett jättelikt pachinkobräde. Upp längs skjutrännan, sedan sicksack ner mellan betstift, spinnare och silverkulor stora som hus.',
  view:{i:640,lat:-3,h:5,to:{i:250,lat:0,h:38},fov:52},
  hw:9.5, bars:[0.8,0.7,0.85], laps:2,
  blurb:'The flattest farmland in Sweden, tipped up on end into a giant pachinko board. Up the launch rail along the east edge to the LED screen at the top, where Sälla-San watches, then zigzag down through the pin field like a ball: brass pins with sugar beets on top, windmill spinners, tulips opening and closing, and silver balls the size of a house rolling down across the road. The gold START hole in the middle of the board pays a jackpot boost when it glows. Betkullen cuts the top hairpin through a beet field.',
  role:'Skjutrännan upp, sicksack ner genom stiften, silverkulorna och START-hålet.',
  sky:[0xffe890,0x6a2aa8], fog:[0xf0c0d8,130,640], amb:0x6e5e8a, dif:0xfff2e0,
  road:'winner', verge:'winner', edge:'winner', ground:'soderslatt', terrain:{size:1150,seg:110},
  mod:(x,z,t)=>{const b=sodBoard(x,z);const i=nearestGlobal(x,z);return t*(b*sodY(z)-sy[i]-rolls(x,z)*b*.85);},
  land:(x,z,out)=>{const b=sodBoard(x,z);if(b<.6)return;
    const r=Math.hypot(x,(z-SOD.top)*.9),n=Math.floor(r/46)%4;
    out.setHex([0xd8b0f0,0xffc0e0,0xf6dc80,0xa8e0f0][n]);},
  jumpSpec:[],
  stations:[[0.17,1],[0.335,-1]],
  ctrl:SOD_C.map(([x,z])=>[x*SOD.sc,sodY(z*SOD.sc),z*SOD.sc]),
  routes:[
    {id:'betor',name:'BETKULLEN',a:272,b:359,hw:5.5,side:-1,lead:12,leadLat:9,mid:[[0.5,8]],surface:'dirt',risk:0.4,
     blurb:'Through the beet field inside the top hairpin, between the heaps of sugar beets waiting for the lorry. Shorter, but it is dirt all the way.'}],
  stamps:[
    {id:'so1',dish:'Sockerkaka',ini:'S',kind:'intro',route:'main',i:40,lat:6.2,
     hint:'I kultråget, efter starten.',
     story:'A plain sponge cake, baked in a fluted tin and dusted with icing sugar, and the sugar is the point: it comes from the beets on this plain, boiled down at the sugar works on the coast. Every grandmother on the plain bakes one when anyone visits, and there is always a slice left over.'},
    {id:'so2',dish:'Inlagda rödbetor',ini:'R',kind:'route',route:'betor',f:0.5,lat:0,
     hint:'Mitt i betfältet innanför den översta kurvan.',
     story:'Beetroot boiled, sliced and pickled in vinegar, sugar and cloves, then left in a jar until it turns everything on the plate pink. The red cousins of the sugar beet, eaten with meatballs, herring or just a fork straight from the jar.'},
    {id:'so3',dish:'Onigiri',ini:'O',kind:'line',route:'main',i:'tight',lat:'inside',
     hint:'Tätt intill innerkanten i den tvärare kurvan.',
     story:'A triangle of rice pressed round a filling of salted salmon or pickled plum and wrapped in a strip of seaweed. Pachinko halls sell them by the door, and players eat them one-handed without ever looking away from the balls.'}],
  postcard:{draw:(g,w,h)=>soderslattPostcard(g,w,h),caption:'Vi fick FEVER! Bönderna också.'},
  aiLook:0.7,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsSoderslatt(H), scenery:()=>scenerySoderslatt()
});

/** the LED screen at the top of the board: Sälla-San, FEVER!, 7-7-7, flashing in turn */
function sodLedDraw(g,n){
  const w=128,h=48;g.fillStyle='#0a0418';g.fillRect(0,0,w,h);
  const f=n%4;
  if(f===0){                                  /* Sälla-San: green face, gold crown, starry eyes */
    g.fillStyle='#ff4ad8';g.fillRect(0,0,w,h);for(let k=0;k<12;k++){g.fillStyle=k%2?'#ffe08a':'#b070ff';g.fillRect(k*11,0,5,h);}
    g.fillStyle='#3ac89a';g.beginPath();g.arc(64,28,16,0,7);g.fill();
    g.fillStyle='#f2c430';g.fillRect(52,6,24,5);for(const x of [52,62,72])g.fillRect(x,2,4,6);
    g.fillStyle='#fff';for(const x of [57,71]){g.beginPath();g.arc(x,27,5,0,7);g.fill();}
    g.fillStyle='#2a1a6a';for(const x of [57,71]){g.beginPath();g.arc(x,28,3.4,0,7);g.fill();}
    g.fillStyle='#fff';for(const x of [56,70])g.fillRect(x,25,2,2);
    g.fillStyle='#ff8ab0';g.fillRect(52,33,4,2);g.fillRect(72,33,4,2);g.fillStyle='#1a0a2a';g.fillRect(61,36,6,1);
  }else if(f===1){
    g.fillStyle='#d8202a';g.fillRect(0,0,w,h);g.fillStyle='#ffe08a';g.font='bold 26px sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText('FEVER!',64,25);g.strokeStyle='#fff';g.lineWidth=1;g.strokeText('FEVER!',64,25);
  }else if(f===2){
    g.fillStyle='#1a0a2a';g.fillRect(0,0,w,h);
    for(let k=0;k<3;k++){g.fillStyle='#fff6e0';g.fillRect(14+k*36,6,28,36);g.fillStyle='#d8202a';g.font='bold 28px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('7',28+k*36,25);}
  }else{
    g.fillStyle='#7a2ad8';g.fillRect(0,0,w,h);g.fillStyle='#fff6c0';g.font='bold 13px sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText('SUPERCHANS!',64,16);g.fillStyle='#f2c430';g.fillText('+99999',64,34);
  }
}

function scenerySoderslatt(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad)return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.93+.7,b*.41-2.1);
  const BT=ALTS.find(r=>r.id==='betor');
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}
  {const q=mainPt(SOD.hole,0);res(q.x,q.z,HW+8);}

  /* the frame: a gold rail round the board with chasing bulbs, chrome corner posts */
  {const tl=sodY(SOD.top),rail=rosInst(flat(new THREE.BoxGeometry(1,1,1)),gkM(GKC.gold),200),bulb=rosInst(flat(new THREE.SphereGeometry(.7,6,4)),psMat({unlit:true}),400,true);
    const cols=[0xff4ad8,0x4af0ff,0xf2c430,0xb070ff];let n=0;
    const seg=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),k=Math.ceil(L/14);
      for(let s=0;s<k;s++){const x=lerp(ax,bx,(s+.5)/k),z=lerp(az,bz,(s+.5)/k),y=meshY(x,z);
        rail.put(x,y+1.6,z,Math.atan2(bx-ax,bz-az),2.2,3.2,L/k+.2);bulb.put(x,y+3.6,z,0,1,1,1,cols[n++%4]);}};
    seg(SOD.x0,SOD.top,SOD.x1,SOD.top);seg(SOD.x1,SOD.top,SOD.x1,SOD.bot);seg(SOD.x0,SOD.bot,SOD.x0,SOD.top);
    seg(SOD.x0,SOD.bot,-60,SOD.bot);seg(60,SOD.bot,SOD.x1,SOD.bot);
    rail.done();bulb.done();
    /* the LED screen up at the top, facing down the board, in a gold surround */
    const g=new THREE.Group();g.position.set(0,tl,SOD.top-8);world.add(g);
    hoorBox(g,176,70,6,gkM(GKC.ink),0,35,-4);hoorBox(g,184,6,10,gkM(GKC.gold),0,72,-4);hoorBox(g,184,4,10,gkM(GKC.gold),0,2,-4);
    for(const sd of [-1,1]){hoorBox(g,6,74,10,gkM(GKC.gold),sd*91,37,-4);hoorBox(g,10,10,10,gkM(GKC.red),sd*91,78,-4);}
    hoorMerge(g);
    const tex=pixTex(128,48,c=>sodLedDraw(c,0));
    const scr=new THREE.Mesh(new THREE.PlaneGeometry(168,63),psMat({map:tex,unlit:true}));scr.position.set(0,37,-.6);g.add(scr);
    let last=-1;GK.anim.push(()=>{const f=Math.floor(clock/1.6);if(f!==last){last=f;sodLedDraw(tex.image.getContext('2d'),f);tex.needsUpdate=true;}});
    const b=gkPlate(['SÖDERSLÄTT MEGA PACHINKO'],80,6);b.position.set(0,78,1.2);g.add(b);
    res(0,SOD.top,100);
    /* the plunger: a giant chrome handle at the bottom right, where the launch rail starts */
    const p=new THREE.Group();p.position.set(SOD.x1+16,meshY(SOD.x1+16,SOD.bot-30),SOD.bot-30);world.add(p);
    hoorBox(p,10,8,10,gkM(0xd8d8e8),0,4,0);hoorMerge(p);
    const arm=new THREE.Group();arm.position.y=8;p.add(arm);
    const rod=new THREE.Mesh(flat(new THREE.CylinderGeometry(1.2,1.2,18,8)).rotateZ(Math.PI/2).translate(-9,0,0),gkM(0xe8e8f4));arm.add(rod);
    const knob=new THREE.Mesh(flat(new THREE.SphereGeometry(3.4,10,8)),gkM(GKC.red));knob.position.x=-18;arm.add(knob);
    GK.anim.push(()=>{arm.rotation.y=Math.sin(clock*.7)*.6;});
  }

  /* the pins: brass posts in a staggered grid, every one topped with a sugar beet */
  {const post=rosInst(flat(new THREE.CylinderGeometry(.35,.45,3.4,6)).translate(0,1.7,0),gkM(0xd8a838),1600);
    const beet=rosInst(flat(new THREE.SphereGeometry(1,7,5)).scale(1,1.15,1).translate(0,4.4,0),psMat({}),1600,true);
    const leaf=rosInst(flat(new THREE.ConeGeometry(.7,2.2,4)).translate(0,6.2,0),gkM(0x4a9a3a),1600*2);
    let n=0;
    for(let z=SOD.top+70,r=0;z<SOD.bot-10;z+=13,r++)for(let x=SOD.x0+12+(r%2)*7;x<SOD.x1-10;x+=14){
      if(n>=1600)break;if(!free(x,z,3.5))continue;
      const y=meshY(x,z),a=H(x,z)*6;post.put(x,y,z,a);beet.put(x,y,z,a,1,1,1,H(z,x)>.5?0xf0e8d8:0xa01a4a);
      leaf.put(x,y,z,a,1,1,1,null,.4,0);leaf.put(x,y,z,a+2,1,1,1,null,-.4,0);n++;}
    post.done();beet.done();leaf.done();
  }

  /* windmill spinners: Skåne mills with four sails, spinning like the board's wheels */
  {const spots=[[150,-1],[300,1],[440,-1],[540,1],[620,-1],[700,1]];
    for(const [i,sd] of spots){const q=at(i,sd*(HW+12));if(!free(q.x,q.z,8))continue;
      const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);
      hoorBox(g,5,9,5,gkM(0xf4f0e8),0,4.5,0);hoorBox(g,6,1,6,gkM(GKC.red),0,9.5,0);hoorMerge(g);
      const cap=new THREE.Mesh(flat(new THREE.ConeGeometry(3.6,3.6,4)),gkM(GKC.red));cap.position.y=11.6;cap.rotation.y=Math.PI/4;g.add(cap);
      const hub=new THREE.Group();hub.position.set(0,9.6,3);g.add(hub);
      for(let k=0;k<4;k++){const s=new THREE.Mesh(flat(new THREE.BoxGeometry(1.4,8,.25)).translate(0,4.6,0),gkM(k%2?GKC.gold:GKC.mag));s.rotation.z=k*Math.PI/2;hub.add(s);}
      const ph=i*.1;GK.anim.push(()=>{hub.rotation.z=clock*1.6+ph;});res(q.x,q.z,7);}
  }

  /* tulips: gold catchers whose petals open and shut beside the road */
  {const spots=[[230,1],[350,-1],[470,1],[505,-1],[590,1],[680,-1],[120,1]];
    for(const [i,sd] of spots){const q=at(i,sd*(HW+6));if(!free(q.x,q.z,3))continue;
      const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i);world.add(g);
      const stem=new THREE.Mesh(flat(new THREE.CylinderGeometry(.3,.3,3,5)).translate(0,1.5,0),gkM(0x3a9a4a));g.add(stem);
      const cup=new THREE.Mesh(flat(new THREE.CylinderGeometry(1.4,.8,2,8)).translate(0,4,0),gkM(GKC.gold));g.add(cup);
      const P=[-1,1].map(s=>{const h=new THREE.Group();h.position.set(s*1.3,3.4,0);g.add(h);
        const pet=new THREE.Mesh(flat(new THREE.BoxGeometry(.3,4,2.2)).translate(0,2,0),gkM(s>0?GKC.mag:GKC.red));h.add(pet);return [h,s];});
      const ph=i*.07;GK.anim.push(()=>{const o=.2+.7*Math.max(0,Math.sin(clock*1.3+ph));for(const [h,s] of P)h.rotation.z=-s*o;});
      res(q.x,q.z,4);}
  }

  /* the ball tray at the bottom: heaps of silver balls each side of the start */
  {const ball=rosInst(flat(new THREE.SphereGeometry(1,10,8)),gkM(0xdcdcec),220);
    for(let i=0;i<95;i+=2)for(const sd of [-1,1]){const q=at(i,sd*(HW+5+H(i,sd)*6));if(!free(q.x,q.z,4))continue;
      for(let k=0;k<3;k++){const s=1.2+H(i+k,sd)*1.4;ball.put(q.x+H(i,k)*4-2,q.y+s*.8+k*.6,q.z+H(k,i)*4-2,0,s,s,s);}}
    ball.done();
    for(let i=12;i<90;i+=26){const a=at(i,-(HW+3.4)),b=at(i,HW+3.4);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.2,.26,8,6)),gkM(GKC.gold));pole.position.set(p.x,p.y+4,p.z);world.add(pole);}
      gkLanterns({x:a.x,y:a.y+7.6,z:a.z},{x:b.x,y:b.y+7.6,z:b.z},6,1.8);}
  }

  /* the plain outside: beet heaps, the sugar works with its chimneys, a few farms in rows */
  {const heap=rosInst(flat(new THREE.SphereGeometry(1,6,4)).scale(1,.45,1),gkM(0xb8a07a),60);
    for(let k=0;k<40;k++){const x=-520+H(k,1)*1040,z=-500+H(k,2)*1000;if(sodBoard(x,z)>0)continue;heap.put(x,meshY(x,z),z,H(k,3)*6,6+H(k,4)*6,6,8+H(k,5)*8);}
    heap.done();
    const f=new THREE.Group();f.position.set(-420,0,80);f.rotation.y=Math.PI/2;world.add(f);
    hoorBox(f,70,22,30,gkM(0x9a4a3a),0,11,0);hoorBox(f,72,2,32,gkM(0x5a2a2a),0,23,0);hoorBox(f,30,30,24,gkM(0x8a3a2e),-24,15,30);
    for(const x of [10,24])hoorBox(f,4,46,4,gkM(0x8a3a2e),x,23,-6);hoorMerge(f);
    const s=gkPlate(['SOCKERBRUKET','LOOTBOX-BETOR'],40,8);s.position.set(0,18,15.2);f.add(s);
    for(let k=0;k<10;k++){const x=-500+k*100+H(k,7)*30,z=k%2?-420:430;if(sodBoard(x,z)>0)continue;
      const g=new THREE.Group();g.position.set(x,meshY(x,z),z);g.rotation.y=H(k,8)*3;world.add(g);
      hoorBox(g,22,7,10,gkM(0xf2ecd8),0,3.5,0);const r=hoorBox(g,23,5,11,gkM(0x7a3a2a),0,9,0);r.scale.set(1,1,.6);hoorMerge(g);}
  }

  /* Betkullen: beet heaps either side of the dirt, and a tractor parked with a trailer full */
  if(BT){const heap=rosInst(flat(new THREE.SphereGeometry(.7,6,4)),psMat({}),BT.n*6,true);
    for(let j=6;j<BT.n-6;j+=2)for(const sd of [-1,1]){const l=sd*(BT.hw+2.6+H(j,sd)*3),x=BT.X[j]+BT.RX[j]*l,z=BT.Z[j]+BT.RZ[j]*l,y=meshY(x,z);
      for(let k=0;k<3;k++)heap.put(x+H(j,k)*2-1,y+.4+k*.3,z+H(k,j)*2-1,0,1,1,1,k%2?0xe8dcc0:0xb0204a);}
    heap.done();}

  /* gold, cherries, crystals, and the noise */
  {const tr=[];for(let i=100;i<N;i+=17){const sd=i%2?1:-1,q=at(i,sd*(HW+7.5));if(free(q.x,q.z,4)){tr.push([q.x,q.y,q.z,.85]);res(q.x,q.z,3);}}gkCherries(tr);
    const cr=[],gd=[];for(let i=260;i<N;i+=37){const q=at(i,(i%2?-1:1)*(HW+9));if(free(q.x,q.z,3))(i%3?cr:gd).push([q.x,q.y,q.z,1.2]);}
    gkCrystals(cr);gkGold(gd);}
  const boards=[['FEVER!','HELA SLÄTTEN'],['SUPERCHANS!'],['+99999 BETOR'],['PITY: 89/90']];
  [[100,1],[280,-1],[420,1],[600,-1]].forEach(([i,sd],n)=>{const q=at(i,sd*(HW+10));if(!free(q.x,q.z,4))return;
    const b=gkBoard(boards[n],12,4);b.position.set(q.x,q.y,q.z);b.rotation.y=yawAt(i)+Math.PI;world.add(b);res(q.x,q.z,6);});
  gkArch(20,'SÖDERSLÄTT · MEGA PACHINKO');
  gkPops(12);
  gkBolts(5,0,-80,480,150);
  {const I=gkIsland(22,true);I.position.set(300,120,-420);world.add(I);I.add(gkPagoda(3,15));GK.anim.push(()=>{I.position.y=120+Math.sin(clock*.5)*3;});}
}

/** the START hole: a gold ring in the middle of the board, and the silver balls */
function hazardsSoderslatt(H){
  gkLife(H);
  /* the START hole glows for 2 s in every 5: through it, and the jackpot pays a boost */
  {const i=SOD.hole,q=mainPt(i,0),g=new THREE.Group();g.position.set(q.x,sy[i],q.z);g.rotation.y=q.yaw;world.add(g);
    const G=gkM(GKC.gold);for(const sd of [-1,1])hoorBox(g,1,7,1,G,sd*4.6,3.5,0);hoorBox(g,10.2,1,1.2,G,0,7.4,0);hoorMerge(g);
    const lamp=gkM(0xff4ad8,{unlit:true,transparent:true,opacity:.9});
    const ring=new THREE.Mesh(new THREE.RingGeometry(2.6,4.2,16),lamp);ring.position.y=3.8;ring.rotation.y=Math.PI;g.add(ring);
    const sign=gkPlate(['START'],7,1.6);sign.position.set(0,9.2,0);sign.rotation.y=Math.PI;g.add(sign);
    const lit=()=>((raceTime||0)+1)%5<2;
    H.push({id:'starthal',period:1,phase:0,unblockable:true,
      update(){const on=lit();lamp.uniforms.uOpacity.value=on?.95:.3;ring.scale.setScalar(on?1+.12*Math.sin(clock*12):1);},
      hit(k){if(!lit()||k.rib||k.air)return false;const d=((k.si-i)%N+N)%N;return (d<2||N-d<1)&&Math.abs(k.lat)<4.6;},
      effect(k){k.boost=Math.max(k.boost,1.4);k.boostLvl=Math.max(k.boostLvl,2);k.hazAt=raceTime-1.2;
        for(let p=0;p<14;p++)puff(k.x+rand(-1,1),k.y+rand(.3,1.8),k.z+rand(-1,1),1,.85,.3,.6);
        if(k===player){toast('JACKPOTT! +99999');gkChime(1);}}});}
  /* the silver balls: they roll down the board, across the road, always downhill */
  SOD.balls.forEach((i,n)=>{
    const R=3.4,m=new THREE.Mesh(flat(new THREE.SphereGeometry(R,14,10)),psMat({map:pixTex(16,16,c=>{c.fillStyle='#c8c8dc';c.fillRect(0,0,16,16);
      c.fillStyle='#ffffff';c.fillRect(3,3,4,3);c.fillStyle='#8a8aa8';c.fillRect(9,10,5,4);c.fillStyle='#f2c430';c.fillRect(0,7,16,1);})}));
    const dir=Math.sign(rz[i])||1;
    gkRoller(H,{id:'silverkula'+n,i,mesh:m,R,period:7+n*1.4,phase:n*3,warn:1.3,cross:2.6,span:HW+9,dir,alt:false,push:7,slow:.35,hop:3.2,say:'SILVERKULA!',
      spin:(o,v,d)=>{o.rotation.z=-d*v*14;}});
  });
}

function soderslattPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#6a2aa8');gr.addColorStop(.5,'#ffe890');g.fillStyle=gr;g.fillRect(0,0,w,h);
  /* the board, tipped up over the fields, with the LED screen and the pins */
  g.fillStyle='#d8b0f0';g.beginPath();g.moveTo(40,100);g.lineTo(70,24);g.lineTo(150,24);g.lineTo(180,100);g.fill();
  R('#1a0a2a',88,26,44,18);R('#d8202a',90,28,40,14);g.fillStyle='#ffe08a';g.font='bold 9px sans-serif';g.fillText('FEVER!',94,38);
  for(let y=50;y<96;y+=8)for(let x=60+((y/8)%2)*5;x<165;x+=10){R('#d8a838',x,y,1,3);R('#a01a4a',x-1,y-2,3,2);}
  g.fillStyle='#dcdcec';g.beginPath();g.arc(120,70,6,0,7);g.fill();
  R('#6a8a3a',0,100,w,20);for(let x=0;x<w;x+=12)R('#7a6a42',x,104,6,2);
  /* the gang watching from the field, the beet farmer with a beet held high */
  for(let k=0;k<4;k++){const x=8+k*12;R(['#d8362a','#3ac89a','#2f62d8','#f2d36b'][k],x,96,8,10);R('#e8bc98',x+1,89,6,7);}
  R('#a01a4a',52,82,5,5);R('#4a9a3a',53,79,3,3);
  g.fillStyle='#fff6c0';g.font='italic 900 11px sans-serif';g.fillText('MEGA PACHINKO!',8,16);
}
