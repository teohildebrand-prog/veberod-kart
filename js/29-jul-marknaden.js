"use strict";
/* ───────── Julmarknaden ───────── */
/* ADVENTSCUPEN, round 1 (the Christmas pack, Teo 2026-12-25): the Christmas market in the yard
   of an old Skåne castle, on a snowy December afternoon. A fictional castle, red brick with
   stepped gables, like the many manor castles round Skåne, not any one of them. Three laps: down
   the lit avenue past the village, round the east bend and in through the gatehouse, three
   quarters of the way round the cobbled castle yard between the market stalls, the carousel and
   the big tree, out through the west gate, over the jump at Slottsbacken and home along the
   frozen fields. MARKNADSTÄLTET, the big striped market tent, cuts straight across the yard
   through the stalls: much shorter, but the snow inside is deep. A giant snowball rolls across
   the avenue now and then. */
const JMK={sec:{avenue:0,bend:200,gate:332,yard:345,out:466,backen:515,fields:540},roll:122,anim:null,
  yard:{x:208,z:-62}};

STAGES.push({ id:'julmarknad', group:'jul', name:'JULMARKNADEN', sub:'SLOTTSGÅRDEN', event:'jul',
  order:34, modes:['race','tt','free','cup'],
  tag:'Julmarknad på slottsgården. Kör ner för allén, in genom porten och runt borggården mellan stånden, karusellen och den stora granen.',
  view:{i:352,lat:-3,h:6,to:{i:392,lat:-34,h:9},fov:62},
  hw:8.4, bars:[0.85,0.6,0.85], laps:3,
  blurb:'A Christmas market in the yard of an old red-brick Skåne castle, on a snowy December afternoon. The lit avenue runs past the village to the gatehouse; inside, the road goes three quarters of the way round the cobbled castle yard between the market stalls, the carousel and the big tree, then out through the west gate and over Slottsbacken. Marknadstältet, the big striped tent, cuts straight across the yard: much shorter, but the snow inside is deep. Mind the giant snowball on the avenue.',
  role:'Allén och snöbollen, porten, borggården runt karusellen och hoppet i Slottsbacken.',
  sky:[0xa8c4e0,0x34467a], fog:[0xd0dae8,70,430], amb:0x8e9ab4, dif:0xffe6cc,
  road:'julVag', verge:'jul', edge:'jul', ground:'jul', terrain:{size:1200,seg:110},
  zones:[[342,466,'julSten']], stations:[[0.12,1],[0.8,-1]], jumpSpec:[{at:515,h:2.6,drop:2.0,up:12,dn:7,rec:18}],
  ctrl:[[-338,2,260],[-130,2,280],[78,2,276],[260,2,254],[370,3,182],[403,4,78],[377,5,-13],[306,5,-58],[266,5,-130],[208,5,-153],[146,5,-130],[110,5,-58],[72,4,-6],[-26,3,32],[-143,2,72],[-260,2,104],[-377,2,130],[-440,2,170],[-458,2,225],[-410,2,262]],
  routes:[
    {id:'taltet',name:'MARKNADSTÄLTET',a:334,b:472,hw:6,side:-1,lead:20,leadLat:7,mid:[[0.5,0]],surface:'julSno',tex:'julSno',risk:0.3,
     blurb:'Straight across the castle yard through the big striped market tent, between the glögg pots and the gingerbread. Much shorter than the road round the carousel, but the snow in there has never been swept.'}],
  stamps:[
    {id:'jmk1',dish:'Pepparkakor',ini:'P',kind:'intro',route:'main',i:60,lat:-6.4,
     hint:'Vid pepparkaksståndet längs allén.',
     story:'Thin, dark ginger biscuits with cinnamon and cloves, cut as hearts, pigs and goats and baked until they snap. The rule is to put one in your palm and press the middle with a finger: if it breaks in three, you get a wish. Nobody agrees on what happens if it breaks in four.'},
    {id:'jmk2',dish:'Lussekatt',ini:'L',kind:'route',route:'taltet',f:0.5,lat:0,
     hint:'Mitt inne i marknadstältet.',
     story:'A soft saffron bun twisted into an S with a raisin in each curl, baked for Lucia on the thirteenth and then all through December. The saffron makes them yellow as the candles. The baker in the tent has a tray that is never empty, which is suspicious.'},
    {id:'jmk3',dish:'Knäck',ini:'K',kind:'air',route:'main',jump:0,after:5,lat:0,air:2.6,
     hint:'Högt över Slottsbacken.',
     story:'Christmas toffee boiled from syrup, sugar, cream and chopped almonds, poured into little paper cups to set. Too soft and it sticks to your teeth, too hard and it breaks them. Everybody tests it by dropping a little in cold water, and everybody burns their fingers anyway.'}],
  postcard:{draw:(g,w,h)=>julmarknadPostcard(g,w,h),caption:'God jul från slottsgården!'},
  aiLook:0.8,
  aiDodge:(k,t,L)=>gkDodge(k,t,L),
  hazards:H=>hazardsJulmarknad(H), scenery:()=>sceneryJulmarknad()
});

function sceneryJulmarknad(){
  gkBegin();
  const RES=[],res=(x,z,r)=>RES.push([x,z,r]);
  const free=(x,z,pad)=>{if(latAt(x,z)<HW+pad||nearAlt(x,z,pad))return false;for(const r of RES)if(Math.hypot(x-r[0],z-r[1])<r[2])return false;return true;};
  const at=(i,o)=>{const q=mainPt(i,o);q.y=Math.abs(o)<HW+1?q.y:meshY(q.x,q.z);return q;};
  const yawAt=i=>{i=((Math.round(i)%N)+N)%N;return Math.atan2(fx[i],fz[i]);};
  const H=(a,b)=>hash2(a*1.37+5.1,b*.71-1.3);
  const S=JMK.sec,TL=ALTS.find(r=>r.id==='taltet'),Y=JMK.yard;
  for(const S_ of stations){const q=mainPt(S_.at+6,S_.side*(HW+13));res(q.x,q.z,22);}
  JMK.anim={};

  /* the castle: a ring wall round the yard, round towers, two gatehouses and the main house */
  {const brick=psMat({map:pixTex(16,16,c=>{c.fillStyle='#9a4a3a';c.fillRect(0,0,16,16);c.fillStyle='#7a3428';
      for(let y=0;y<16;y+=4){c.fillRect(0,y,16,1);for(let x=(y%8?0:4);x<16;x+=8)c.fillRect(x,y,1,4);}})});
    const snowM=jkM(JKC.snow),R0=132,wall=rosInst(flat(new THREE.BoxGeometry(1,1,1)).translate(0,.5,0),brick,120);
    const top=rosInst(flat(new THREE.BoxGeometry(1,1,1)),snowM,120);
    for(let n=0;n<96;n++){const a=n/96*6.283,x=Y.x+Math.cos(a)*R0,z=Y.z+Math.sin(a)*R0*.9;
      if(latAt(x,z)<HW+5||nearAlt(x,z,4))continue;
      const y=meshY(x,z),yw=-a,len=2*Math.PI*R0/96+.4;wall.put(x,y-1,z,yw,2.4,8,len);top.put(x,y+7.15,z,yw,2.8,.3,len);res(x,z,6);}
    wall.done();top.done();
    const tw=[];for(let n=0;n<8;n++){const a=n/8*6.283+.2,x=Y.x+Math.cos(a)*R0,z=Y.z+Math.sin(a)*R0*.9;if(latAt(x,z)>HW+8&&!nearAlt(x,z,8))tw.push([x,z]);}
    for(const [x,z] of tw){const g=new THREE.Group();g.position.set(x,meshY(x,z),z);world.add(g);
      const c=new THREE.Mesh(flat(new THREE.CylinderGeometry(4.2,4.6,13,10)),brick);c.position.y=5.5;g.add(c);
      const r=new THREE.Mesh(flat(new THREE.ConeGeometry(5.2,6,10)),jkM(0x2a5a4a));r.position.y=15;g.add(r);
      const s=new THREE.Mesh(flat(new THREE.ConeGeometry(4.4,3,10)),snowM);s.position.y=15.4;g.add(s);
      for(let k=0;k<4;k++){const w=new THREE.Mesh(flat(new THREE.BoxGeometry(.9,1.4,.3)),jkM(0xffd890,{unlit:true}));const a=k*1.57;w.position.set(Math.sin(a)*4.4,8,Math.cos(a)*4.4);w.rotation.y=a;g.add(w);}
      hoorMerge(g);res(x,z,7);}
    /* the gatehouses: brick towers either side, a beam over the road with the market's name */
    for(const [i,txt] of [[S.gate,'JULMARKNAD'],[S.out+4,'GOD JUL!']]){
      const q=mainPt(i,0),g=new THREE.Group();g.position.set(q.x,sy[i],q.z);g.rotation.y=q.yaw;world.add(g);
      for(const sd of [-1,1]){hoorBox(g,5,13,6,brick,sd*(HW+4),6.5,0);hoorBox(g,5.6,.5,6.6,snowM,sd*(HW+4),13.2,0);
        for(let k=-2;k<=2;k++)hoorBox(g,.9,1.2,6,brick,sd*(HW+4)+k*1.1,13.8,0);}
      hoorBox(g,2*HW+8,3,6,brick,0,11.5,0);hoorBox(g,2*HW+8.6,.5,6.6,snowM,0,13.2,0);
      hoorMerge(g);
      const b=new THREE.Mesh(new THREE.PlaneGeometry(2*HW,2),psMat({map:gkBoardTex([txt],256,32,{top:'#b8121f',bot:'#5a0610'}),unlit:true,side:THREE.DoubleSide}));
      b.position.set(0,11.5,-3.05);g.add(b);
      const w=new THREE.Mesh(flat(new THREE.TorusGeometry(1.6,.45,6,12)),jkM(JKC.green));w.position.set(0,11.5,3.2);g.add(w);   /* a wreath on the outside */
      const bw=new THREE.Mesh(flat(new THREE.BoxGeometry(.8,.8,.3)),jkM(JKC.red));bw.position.set(0,10,3.4);g.add(bw);
      jkLights({x:q.x-Math.cos(q.yaw)*(HW+2),y:sy[i]+9.6,z:q.z+Math.sin(q.yaw)*(HW+2)},{x:q.x+Math.cos(q.yaw)*(HW+2),y:sy[i]+9.6,z:q.z-Math.sin(q.yaw)*(HW+2)},14,.8);
    }
    /* the main house north of the yard: three storeys of brick, stepped gables, lit windows, a tower */
    {const x=Y.x,z=Y.z-R0-26,g=new THREE.Group();g.position.set(x,meshY(x,z),z);world.add(g);
      hoorBox(g,70,18,16,brick,0,9,0);
      for(const sd of [-1,1])for(let k=0;k<5;k++)hoorBox(g,2,4,16-k*3,brick,sd*35,18+k*2,0);           /* the stepped gables */
      const roof=hoorBox(g,66,.6,18,snowM,0,21,0);roof.scale.set(1,1,1);
      for(const sd of [-1,1]){const r=hoorBox(g,66,.5,10,snowM,0,20.5,sd*4);r.rotation.x=sd*.65;}
      for(let f=0;f<3;f++)for(let k=-7;k<=7;k++)hoorBox(g,1.8,2.4,.3,jkM((k+f)%4?0xffd890:0x2a2a3a,{unlit:(k+f)%4!==0}),k*4.4,3.6+f*5,8.1);
      hoorBox(g,10,34,10,brick,0,17,-4);
      hoorMerge(g);
      const sp=new THREE.Mesh(flat(new THREE.ConeGeometry(6.5,14,8)),jkM(0x2a5a4a));sp.position.set(0,41,-4);g.add(sp);
      const st=jkStar(2.2);st.position.set(0,50,-4);g.add(st);GK.anim.push(()=>{st.rotation.y=clock;});
      res(x,z,45);}
  }

  /* the castle yard: the carousel, the big tree, stalls round the road, the tent across it */
  {/* the carousel, turning, its lights chasing */
    const cx=Y.x,cz=Y.z-46,cy=meshY(cx,cz),car=new THREE.Group();car.position.set(cx,cy,cz);world.add(car);
    const base=new THREE.Mesh(flat(new THREE.CylinderGeometry(9,9.4,1,16)),jkM(0xc8a46a));base.position.y=.5;car.add(base);
    const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(1,1,8,8)),jkM(JKC.gold));pole.position.y=4.5;car.add(pole);
    const canopy=new THREE.Mesh(flat(new THREE.ConeGeometry(10.5,4,16)),psMat({map:pixTex(32,8,c=>{for(let x=0;x<32;x+=4){c.fillStyle='#d3202f';c.fillRect(x,0,2,8);c.fillStyle='#fff6ec';c.fillRect(x+2,0,2,8);}})}));
    canopy.position.y=10.4;car.add(canopy);
    const cs=new THREE.Mesh(flat(new THREE.ConeGeometry(9,2.2,16)),jkM(JKC.snow));cs.position.y=11.6;car.add(cs);
    const spin=new THREE.Group();spin.position.y=1;car.add(spin);
    for(let k=0;k<8;k++){const a=k/8*6.283,h=new THREE.Group();h.position.set(Math.sin(a)*6.6,1.6,Math.cos(a)*6.6);h.rotation.y=a+Math.PI/2;spin.add(h);
      hoorBox(h,.8,1,2.2,jkM([0xf4f0e4,0x7a4a2a,0xd3202f,0x5ab4ff][k%4]),0,0,0);hoorBox(h,.6,1.1,.6,jkM([0xf4f0e4,0x7a4a2a,0xd3202f,0x5ab4ff][k%4]),0,.8,1);
      hoorBox(h,.12,7,.12,jkM(JKC.gold),0,2.6,0);hoorMerge(h);}
    const ring=rosInst(flat(new THREE.SphereGeometry(.3,5,4)),psMat({unlit:true}),24,true);
    for(let k=0;k<24;k++){const a=k/24*6.283;ring.put(cx+Math.sin(a)*10.4,cy+8.4,cz+Math.cos(a)*10.4,0,1,1,1,[0xff4050,0xffd54a,0x4fe07a,0x5ab4ff][k%4]);}
    ring.done();
    GK.anim.push(dt=>{spin.rotation.y+=(dt||0)*.7;spin.children.forEach((h,k)=>{h.position.y=1.6+Math.sin(clock*2+k)*.5;});});
    res(cx,cz,14);
    /* the big tree, with a star and a spiral of lights */
    const tx=Y.x-48,tz=Y.z-20,ty=meshY(tx,tz);
    if(free(tx,tz,6)){jkSpruces([[tx,ty,tz,3.2]]);
      const st=jkStar(2.4);st.position.set(tx,ty+22,tz);world.add(st);GK.anim.push(()=>{st.rotation.y=clock*.8;});
      const sp=rosInst(flat(new THREE.SphereGeometry(.4,5,4)),psMat({unlit:true}),60,true);
      for(let k=0;k<60;k++){const t=k/60,a=t*6.283*5,r=7.4*(1-t)+.8;sp.put(tx+Math.sin(a)*r,ty+4+t*16,tz+Math.cos(a)*r,0,1,1,1,[0xff4050,0xffd54a,0x4fe07a,0x5ab4ff][k%4]);}
      sp.done();res(tx,tz,9);}
    /* the stalls, both sides of the road round the yard */
    const names=[['GLÖGG','#d3202f'],['PEPPARKAKOR','#7a4a2a'],['LUSSEKATTER','#e8b020'],['HALMBOCKAR','#c8a040'],['TOMTAR','#d3202f'],
      ['LJUS','#e8a020'],['KNÄCK','#7a4a2a'],['ÄPPLEN','#2a9a4a'],['JULKORT','#3a6ad8'],['KOLA','#a86a2a'],['SMÄLLARE','#d3202f'],['GRANAR','#1f7a3e']];
    let n=0;
    for(let i=S.yard+6;i<S.out-6;i+=9)for(const sd of [-1,1]){
      const q=at(i,sd*(HW+6.5));if(!free(q.x,q.z,5))continue;
      const [nm,col]=names[n++%names.length],g=jkStall(nm,col);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);res(q.x,q.z,4);}
    /* lantern strings across the yard road */
    for(let i=S.yard+12;i<S.out;i+=22){const a=at(i,-(HW+3)),b=at(i,HW+3);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.16,.2,7,6)),jkM(0x2a2a2a));pole.position.set(p.x,p.y+3.5,p.z);world.add(pole);}
      jkLights({x:a.x,y:a.y+6.8,z:a.z},{x:b.x,y:b.y+6.8,z:b.z},12,1.4);}
    /* Marknadstältet: a long striped tent over the lane, stalls inside down both sides */
    if(TL){
      const cloth=psMat({map:pixTex(16,16,c=>{for(let x=0;x<16;x+=8){c.fillStyle='#d3202f';c.fillRect(x,0,4,16);c.fillStyle='#fff6ec';c.fillRect(x+4,0,4,16);}}),side:THREE.DoubleSide});
      const j0=COMMIT+8,j1=TL.n-MERGE-8,post=rosInst(flat(new THREE.BoxGeometry(.3,6,.3)).translate(0,3,0),jkM(JKC.dwood),(j1-j0)*2);
      const roof=rosInst(flat(new THREE.BoxGeometry(1,.15,1)),cloth,j1-j0);
      const lamp=rosInst(flat(new THREE.SphereGeometry(.35,5,4)),jkM(0xffd890,{unlit:true}),j1-j0);
      for(let j=j0;j<j1;j++){const yw=Math.atan2(TL.FX[j],TL.FZ[j]),w=TL.hw+2.2;
        for(const sd of [-1,1]){const l=sd*w;if(j%3===0)post.put(TL.X[j]+TL.RX[j]*l,TL.Y[j],TL.Z[j]+TL.RZ[j]*l,yw);
          const r=sd*w*.5;roof.put(TL.X[j]+TL.RX[j]*r,TL.Y[j]+6.6+(1-Math.abs(sd))*0,TL.Z[j]+TL.RZ[j]*r,yw,w*1.08,1,SEG*1.05,null,0,sd*-.32);}
        if(j%5===0)lamp.put(TL.X[j],TL.Y[j]+6.4,TL.Z[j],0);}
      post.done();roof.done();lamp.done();
      const inner=[['GLÖGG','#d3202f'],['LUSSEKATTER','#e8b020'],['PEPPARKAKOR','#7a4a2a'],['KNÄCK','#7a4a2a']];
      for(let k=0;k<4;k++){const j=Math.round(j0+(j1-j0)*(.2+k*.2)),sd=k%2?1:-1,l=sd*(TL.hw+1.4),yw=Math.atan2(TL.FX[j],TL.FZ[j]);
        const g=jkStall(inner[k][0],inner[k][1]);g.scale.setScalar(.55);g.position.set(TL.X[j]+TL.RX[j]*l,TL.Y[j],TL.Z[j]+TL.RZ[j]*l);g.rotation.y=yw+(sd>0?-Math.PI/2:Math.PI/2);world.add(g);}
      const q={x:TL.X[j0],z:TL.Z[j0]},sg=jkBoard(['MARKNADSTÄLTET','DJUP SNÖ!'],8,2.6);
      sg.position.set(q.x-TL.RX[j0]*(TL.hw+3.5),TL.Y[j0],q.z-TL.RZ[j0]*(TL.hw+3.5));sg.rotation.y=Math.atan2(TL.FX[j0],TL.FZ[j0])+Math.PI+.6;world.add(sg);
    }
  }

  /* the avenue: snowy spruces both sides, light strings over the road, the village to the south */
  {const tr=[];
    for(let i=4;i<S.gate-8;i+=6)for(const sd of [-1,1]){const q=at(i,sd*(HW+5.5+H(i,sd)*1.5));if(free(q.x,q.z,3))tr.push([q.x,q.y,q.z,.9+H(i,sd+2)*.4]);}
    for(let i=S.out+12;i<N;i+=9)for(const sd of [-1,1]){const q=at(i,sd*(HW+7+H(i,sd)*5));if(free(q.x,q.z,3))tr.push([q.x,q.y,q.z,.8+H(i,sd+4)*.5]);}
    jkSpruces(tr);for(const t of tr)res(t[0],t[2],2.5);
    for(let i=16;i<S.bend;i+=26){const a=at(i,-(HW+3.4)),b=at(i,HW+3.4);
      for(const p of [a,b]){const pole=new THREE.Mesh(flat(new THREE.CylinderGeometry(.18,.24,8,6)),jkM(0x2a2a2a));pole.position.set(p.x,p.y+4,p.z);world.add(pole);}
      jkLights({x:a.x,y:a.y+7.6,z:a.z},{x:b.x,y:b.y+7.6,z:b.z},14,1.6);}
    /* the village: half-timbered houses and a little white church, south of the avenue */
    for(let n=0;n<26;n++){const i=10+n*7,q=at(i,HW+24+H(n,1)*30);if(!free(q.x,q.z,10))continue;
      const g=jkHouse(9+H(n,2)*5,4.5+H(n,3)*2,[0xf2ece0,0xf0d8a8,0xe8c8b8,0xf4e4c4][n%4],H(n,4)>.2);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+Math.PI+(H(n,5)-.5)*.3;world.add(g);res(q.x,q.z,9);}
    {const q=at(150,HW+60);if(free(q.x,q.z,14)){const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(150)+Math.PI;world.add(g);
      hoorBox(g,10,8,20,jkM(0xf4f4f0),0,4,0);for(const sd of [-1,1]){const r=hoorBox(g,11,.4,7,jkM(JKC.snow),0,9.6,sd*5);r.rotation.x=sd*.7;}
      hoorBox(g,6,16,6,jkM(0xf4f4f0),0,8,11);const sp=hoorBox(g,4.6,7,4.6,jkM(0x3a3a4a),0,19,11);sp.rotation.y=.785;
      for(let k=0;k<3;k++)hoorBox(g,1.4,2.6,.2,jkM(0xffd890,{unlit:true}),-3+k*3,4.4,10.05);
      hoorMerge(g);res(q.x,q.z,16);}}
    /* a frozen pond with skaters' lanterns, west of the fields */
    {const x=-220,z=-40;if(free(x,z,30)){const ice=new THREE.Mesh(new THREE.CircleGeometry(26,20).rotateX(-Math.PI/2),jkM(0xc8e4f4));ice.position.set(x,meshY(x,z)+.08,z);world.add(ice);
      for(let k=0;k<8;k++){const a=k/8*6.283;const p=new THREE.Mesh(flat(new THREE.CylinderGeometry(.1,.1,3,4)),jkM(0x2a2a2a));p.position.set(x+Math.cos(a)*28,meshY(x,z)+1.5,z+Math.sin(a)*28);world.add(p);
        const l=new THREE.Mesh(flat(new THREE.BoxGeometry(.5,.6,.5)),jkM(0xffd890,{unlit:true}));l.position.set(p.position.x,p.position.y+1.7,p.position.z);world.add(l);}
      res(x,z,32);}}
  }

  /* Slottsbacken: a sign either side of the ramp, straw goats in the fields */
  {const J=JUMPS[0];
    if(J){for(const sd of [-1,1]){const q=at(J.at+2,sd*(HW+5));const g=jkBoard([sd>0?'HOPPA!':'SLOTTSBACKEN'],6,2.2);g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(J.at)+Math.PI;world.add(g);res(q.x,q.z,5);}}
    const straw=jkM(0xe0b850),band=jkM(JKC.red);
    for(let n=0;n<6;n++){const i=S.fields+10+n*24,sd=n%2?1:-1,q=at(i,sd*(HW+16+H(n,7)*8));if(!free(q.x,q.z,6))continue;
      const g=new THREE.Group();g.position.set(q.x,q.y,q.z);g.rotation.y=yawAt(i)+sd*1.2;world.add(g);const s=1.4+H(n,8)*.8;
      hoorBox(g,1*s,1*s,3*s,straw,0,2.2*s,0);for(const [a,b] of [[-.4,-1.1],[.4,-1.1],[-.4,1.1],[.4,1.1]])hoorBox(g,.3*s,2*s,.3*s,straw,a*s,1*s,b*s);
      hoorBox(g,.8*s,1.2*s,1*s,straw,0,3.1*s,1.8*s);for(const sd2 of [-1,1])hoorBox(g,.2*s,.9*s,.2*s,straw,sd2*.3*s,4*s,1.6*s).rotation.x=-.6;
      for(const z of [-.8,0,.8])hoorBox(g,1.06*s,1.06*s,.2*s,band,0,2.2*s,z*s);hoorMerge(g);res(q.x,q.z,5);}
  }
  jkArch(18,'ADVENTSCUPEN · JULMARKNADEN');
  jkSnowfall(260);
}

function hazardsJulmarknad(H){
  jkLife(H);
  /* SNÖBOLLEN: a snowball the size of a car rolls across the avenue, one way, then back */
  const ball=new THREE.Group(),B=new THREE.Mesh(flat(new THREE.IcosahedronGeometry(3,1)),jkM(JKC.snow));ball.add(B);
  gkRoller(H,{id:'snoboll',i:JMK.roll,R:3,mesh:ball,period:9,phase:3,warn:1.3,cross:2.6,span:HW+9,push:7,slow:.4,hop:3,face:0,
    say:'SNÖBOLLEN! RAKT I SIDAN',spin:(m,v,dir)=>{B.rotation.x=dir*v*2*(HW+9)/3;}});
}

function julmarknadPostcard(g,w,h){
  const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b);};
  const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#34467a');gr.addColorStop(.7,'#a8c4e0');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=0;k<40;k++)R('#ffffff',(k*37)%w,(k*23)%90,2,2);                                   /* snow in the air */
  /* the castle: brick house with stepped gables and a green spire */
  R('#9a4a3a',40,36,110,44);for(let k=0;k<4;k++){R('#9a4a3a',36+k*3,30-k*4,4,6+k*4);R('#9a4a3a',150-k*3,30-k*4,4,6+k*4);}
  R('#9a4a3a',88,14,14,40);g.fillStyle='#2a5a4a';g.beginPath();g.moveTo(84,14);g.lineTo(95,0);g.lineTo(106,14);g.fill();
  for(let r=0;r<2;r++)for(let k=0;k<9;k++)R(k%3?'#ffd890':'#2a2a3a',46+k*11,44+r*14,5,7);
  R('#f4f8ff',38,32,114,3);
  /* the yard: snow, the carousel, the tree, stalls */
  R('#eef3f7',0,80,w,40);
  g.fillStyle='#1d5a34';g.beginPath();g.moveTo(22,92);g.lineTo(34,46);g.lineTo(46,92);g.fill();R('#ffd54a',32,42,4,4);
  for(let k=0;k<6;k++)R(['#ff4050','#ffd54a','#4fe07a','#5ab4ff'][k%4],27+k*3,60+k*5,2,2);
  R('#c8a46a',150,88,30,4);g.fillStyle='#d3202f';g.beginPath();g.moveTo(148,78);g.lineTo(165,66);g.lineTo(182,78);g.fill();R('#ffd54a',164,78,2,10);
  for(let k=0;k<4;k++){R('#7a4a2a',60+k*20,92,16,10);R(k%2?'#d3202f':'#2a9a4a',58+k*20,88,20,4);R('#f4f8ff',58+k*20,86,20,2);}
  g.fillStyle='#7a0e18';g.font='italic 900 12px sans-serif';g.fillText('GOD JUL!',8,16);
}
