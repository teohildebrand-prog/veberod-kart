"use strict";
/* ───────── Winner Cup kit ───────── */
/* SKÅNE 99999!! WINNER CUP (Teo, 2026-12-17): four Skåne places run through a gacha machine.
   Teo's reference was a mobile-game ad: neon purple sky, gold dragons, cherry blossom, floating
   temples with waterfalls, purple crystals, chests of gems, gold ingots, laurel VIP badges and
   "+99999!" spam everywhere. Everything here is an original pastiche of that look, shared by
   the four tracks (js/29-winner-*.js): the palette, the road, the gold rail, the props, the
   floating numbers, the lightning, the start arch, the loudspeaker and one rolling hazard.
   Coins are only decoration: a coin minigame is a later idea (Teo). */
const GKC={gold:0xf2c430,dgold:0xb8861a,red:0xd8202a,dred:0x7a1018,purple:0x7a2ad8,violet:0xb070ff,
  mag:0xff4ad8,cyan:0x4af0ff,jade:0x3ac89a,cream:0xfff6e0,ink:0x1a0a2a,pink:0xffa8d8};
const gkM=(c,o)=>psMat(Object.assign({color:c},o||{}));
const gkHex=n=>'#'+n.toString(16).padStart(6,'0');
/* everything that moves in the scenery; reset by gkBegin() in each track's scenery, run by the
   track's 'gkLife' hazard */
const GK={anim:[],pops:[],bolts:[],rollers:[],said:null,lap:0,pa:0};

/* the road: deep plum tarmac with gold flecks, a gold kerb */
ROADTEX.winner=()=>pixTex(64,64,g=>{
  g.fillStyle='#3a2a48';g.fillRect(0,0,64,64);
  for(let i=0;i<900;i++){g.fillStyle=Math.random()>.55?'rgba(120,100,150,.5)':'rgba(18,10,26,.5)';
    g.fillRect((Math.random()*64)|0,(Math.random()*64)|0,1,1);}
  g.fillStyle='rgba(242,196,48,.8)';for(let i=0;i<26;i++)g.fillRect((Math.random()*64)|0,(Math.random()*64)|0,1,1);   /* gold dust */
  g.fillStyle='rgba(20,10,30,.45)';for(let i=0;i<6;i++)g.fillRect(0,(Math.random()*64)|0,64,1);
});
/* polished jade-and-gold slabs for the temple plazas: grips like tarmac, rattles a little */
SURF.gkSten={top:o=>.9+.06*o,grip:o=>.84+.1*o,fuel:1.0,name:'GULDPLATTOR'};   /* polished gold: the wheels spin on it */
SFX.gkSten={dust:null,noise:{f:1100,g:.016}};
ROADTEX.gkSten=()=>pixTex(64,64,g=>{
  g.fillStyle='#2a6a5a';g.fillRect(0,0,64,64);
  for(let y=0;y<64;y+=16)for(let x=(y%32?8:0);x<72;x+=16){const v=((Math.random()*30)|0);
    g.fillStyle='rgb('+(40+v)+','+(120+v)+','+(100+v)+')';g.fillRect(x+1,y+1,14,14);}
  g.fillStyle='#f2c430';for(let y=0;y<64;y+=16)g.fillRect(0,y,64,1);
  for(let y=0;y<64;y+=16)for(let x=(y%32?8:0);x<72;x+=16)g.fillRect(x,y,1,16);
});
/* the grand stairs: steps the kart bounces up, slower than the road */
SURF.gkTrapp={top:o=>0.84+0.1*o,grip:o=>0.95,fuel:1.1,name:'TRAPPSTEG'};
SFX.gkTrapp={dust:null,noise:{f:700,g:.026},rattle:true};
ROADTEX.gkTrapp=()=>pixTex(64,64,g=>{
  for(let y=0;y<64;y+=8){g.fillStyle='#d8cfc0';g.fillRect(0,y,64,6);g.fillStyle='#8a7e70';g.fillRect(0,y+6,64,2);}
  g.fillStyle='#c8202a';g.fillRect(20,0,24,64);                                         /* the red carpet up the middle */
  g.fillStyle='#f2c430';g.fillRect(20,0,2,64);g.fillRect(42,0,2,64);
  for(let y=0;y<64;y+=8){g.fillStyle='rgba(60,10,10,.45)';g.fillRect(20,y+6,24,2);}
});
VERGEC.winner=['#c8202a','#f2c430','#8a1018'];

/* the roadside: red lacquer posts, a gold rail and a string of bulbs in turn, open at the forks
   and the fuel bays */
EDGES.winner=st=>{
  const step=3,post=rosInst(flat(new THREE.BoxGeometry(.3,1.3,.3)).translate(0,.65,0),gkM(GKC.red),N*2);
  const cap=rosInst(flat(new THREE.BoxGeometry(.46,.18,.46)).translate(0,1.36,0),gkM(GKC.gold),N*2);
  const rail=rosInst(flat(new THREE.BoxGeometry(.14,.14,SEG*step+.1)).translate(0,1.05,0),gkM(GKC.gold),N*2);
  const bulb=rosInst(flat(new THREE.BoxGeometry(.26,.26,.26)).translate(0,1.6,0),psMat({unlit:true}),N*2,true);
  const cols=[GKC.mag,GKC.gold,GKC.cyan,0xffffff];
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
/** a multi-storey temple tower: red walls, gold flared roofs, a spire; base at y=0 */
function gkPagoda(levels,w,wall,roof){
  const g=new THREE.Group(),W=gkM(wall||GKC.red),R=gkM(roof||GKC.gold),D=gkM(GKC.dred),win=gkM(0xffe08a,{unlit:true});
  let y=0;
  for(let n=0;n<levels;n++){
    const s=w*(1-n*.14),h=s*.62;
    hoorBox(g,s,h,s,W,0,y+h/2,0);
    for(const r of [0,Math.PI/2])for(const sd of [-1,1]){const b=hoorBox(g,s*.4,h*.4,.1,win,0,y+h*.55,0);
      b.position.set(Math.sin(r)*sd*s*.51,y+h*.55,Math.cos(r)*sd*s*.51);b.rotation.y=r;}
    hoorBox(g,s*1.5,s*.08,s*1.5,R,0,y+h+s*.04,0);
    hoorBox(g,s*1.1,s*.16,s*1.1,D,0,y+h+s*.14,0);
    for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const t=hoorBox(g,s*.12,s*.24,s*.12,R,a*s*.72,y+h+s*.16,b*s*.72);t.rotation.z=a*.4;}
    y+=h+s*.22;
  }
  hoorBox(g,w*.08,w*.9,w*.08,R,0,y+w*.45,0);
  for(let n=0;n<3;n++)hoorBox(g,w*.22-n*w*.05,w*.06,w*.22-n*w*.05,R,0,y+w*(.25+n*.2),0);
  hoorMerge(g);
  return g;
}
/** a floating island: an upside-down crag with grass on top and a waterfall off one edge */
function gkIsland(r,fall){
  const g=new THREE.Group();
  const rock=new THREE.Mesh(flat(new THREE.ConeGeometry(r,r*1.7,7)),gkM(0x6a5a8a));rock.rotation.x=Math.PI;rock.position.y=-r*.85;g.add(rock);
  const top=new THREE.Mesh(flat(new THREE.CylinderGeometry(r*1.02,r*.98,r*.22,7)),gkM(0x5aa06a));top.position.y=r*.02;g.add(top);
  if(fall){
    const tex=pixTex(8,32,c=>{c.fillStyle='#bfe8ff';c.fillRect(0,0,8,32);c.fillStyle='#ffffff';
      for(let i=0;i<14;i++)c.fillRect((i*3)%8,(i*7)%32,1,4);});
    tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
    const wf=new THREE.Mesh(new THREE.PlaneGeometry(r*.5,r*2.6),psMat({map:tex,unlit:true,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));
    wf.position.set(0,-r*1.2,r*.92);g.add(wf);
    GK.anim.push(()=>{tex.offset.y=(clock*1.6)%1;});
  }
  return g;
}
/** cherry trees, all at once: [[x,y,z,scale],...] */
function gkCherries(list){
  const trunk=rosInst(flat(new THREE.CylinderGeometry(.22,.4,4,5)).translate(0,2,0),gkM(0x4a2a2a),list.length);
  const blos=rosInst(flat(new THREE.IcosahedronGeometry(1,0)),psMat({}),list.length*4,true);
  const pinks=[0xffb8e0,0xff9ad0,0xffd0ec,0xf080c0];
  list.forEach(([x,y,z,s],n)=>{trunk.put(x,y,z,hash2(n,1)*6,s,s,s);
    for(let k=0;k<4;k++){const a=k*1.7+n,rr=s*(k?1.3:0);
      blos.put(x+Math.cos(a)*rr,y+s*(4.4+(k?-.3:.6)),z+Math.sin(a)*rr,a,s*(k?1.5:1.9),s*(k?1.1:1.4),s*(k?1.5:1.9),pinks[(n+k)%4]);}});
  trunk.done();blos.done();
}
/** purple crystal clusters: [[x,y,z,scale],...] */
function gkCrystals(list){
  const c=rosInst(flat(new THREE.OctahedronGeometry(1,0)).scale(.45,1.6,.45),psMat({unlit:true}),list.length*4,true);
  list.forEach(([x,y,z,s],n)=>{for(let k=0;k<4;k++){const a=k*1.6+n;
    c.put(x+Math.cos(a)*s*.7*(k?1:0),y+s*(k?1:1.5),z+Math.sin(a)*s*.7*(k?1:0),a,s*(k?.7:1),s*(k?.8:1.2),s*(k?.7:1),
      [0xb070ff,0x8a40e8,0xd8a0ff,0x60d8ff][(n+k)%4],k?(k%2?.35:-.35):0,k?(k%3?.3:-.3):0);}});
  c.done();
}
/** a heap of gold: coins and boat-shaped ingots; [[x,y,z,scale],...] */
function gkGold(list){
  const coin=rosInst(flat(new THREE.CylinderGeometry(.5,.5,.12,10)),gkM(GKC.gold),list.length*10);
  const ing=rosInst(flat(new THREE.BoxGeometry(1.2,.45,.6)),gkM(0xffd54a),list.length*4);
  const knob=rosInst(flat(new THREE.SphereGeometry(.3,6,4)),gkM(0xffe08a),list.length*4);
  list.forEach(([x,y,z,s],n)=>{
    for(let k=0;k<10;k++){const a=k*2.4+n,r=s*(.2+(k%4)*.35);coin.put(x+Math.cos(a)*r,y+s*(.06+(k%3)*.13),z+Math.sin(a)*r,a,s,s,s,null,(k%2)*.4,0);}
    for(let k=0;k<4;k++){const a=k*1.6+n+.4,r=s*1.2;ing.put(x+Math.cos(a)*r,y+s*.22,z+Math.sin(a)*r,a,s,s,s);knob.put(x+Math.cos(a)*r,y+s*.5,z+Math.sin(a)*r,0,s,s,s);}});
  coin.done();ing.done();knob.done();
}
/** a treasure chest, lid open, gems spilling; nose along +z, base at y=0 */
function gkChest(s,shut){
  const g=new THREE.Group(),wood=gkM(0x8a2a1a),gold=gkM(GKC.gold),gem=gkM(0x5ad8ff,{unlit:true});
  hoorBox(g,2*s,1.1*s,1.3*s,wood,0,.55*s,0);
  for(const x of [-.8,0,.8])hoorBox(g,.16*s,1.14*s,1.34*s,gold,x*s,.55*s,0);
  hoorBox(g,2.04*s,.14*s,1.34*s,gold,0,1.1*s,0);
  hoorBox(g,.3*s,.36*s,.1*s,gold,0,.8*s,.68*s);
  if(!shut){
    const lid=hoorBox(g,2*s,.3*s,1.3*s,wood,0,1.5*s,-.75*s);lid.rotation.x=-1.1;
    for(let k=0;k<9;k++)hoorBox(g,.3*s,.3*s,.3*s,k%3?gem:gold,(-.7+(k%5)*.35)*s,(1.2+(k%2)*.18)*s,(-.3+((k*7)%5)*.15)*s).rotation.y=k;
  }else hoorBox(g,2*s,.3*s,1.3*s,wood,0,1.25*s,0);
  hoorMerge(g);return g;
}
/** a slot machine cabinet with three spinning reels; base at y=0, the reels face +z */
function gkSlot(s){
  const g=new THREE.Group(),body=gkM(GKC.red),gold=gkM(GKC.gold),dark=gkM(0x1a0a2a);
  hoorBox(g,3*s,4*s,2*s,body,0,2*s,0);
  hoorBox(g,3.2*s,.3*s,2.2*s,gold,0,4.1*s,0);
  hoorBox(g,2.6*s,1.4*s,.2*s,dark,0,2.6*s,1.02*s);
  hoorBox(g,.2*s,1.4*s,.2*s,gold,1.75*s,2.8*s,.2*s);
  hoorMerge(g);
  const sym=gkReelTex();
  const reels=[];
  for(let n=0;n<3;n++){const t=sym.clone();t.needsUpdate=true;t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,.34);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(.74*s,1.2*s),psMat({map:t,unlit:true}));m.position.set((n-1)*.84*s,2.6*s,1.14*s);g.add(m);reels.push(t);}
  const lamp=new THREE.Mesh(flat(new THREE.SphereGeometry(.45*s,8,6)),gkM(0xffe08a,{unlit:true}));lamp.position.set(0,4.6*s,0);g.add(lamp);
  const knob=new THREE.Mesh(flat(new THREE.SphereGeometry(.3*s,6,4)),gkM(GKC.red));knob.position.set(1.75*s,3.6*s,.2*s);g.add(knob);
  const ph=Math.random()*9;
  GK.anim.push(()=>{const c=(clock+ph)%6,spin=c<3.2;
    reels.forEach((t,n)=>{if(spin||c<3.2+n*.4)t.offset.y=((clock*4.5+n*.3+ph)%1);else t.offset.y=.66;});   /* stops on 7-7-7, every time */
    lamp.visible=spin||Math.floor(clock*8)%2===0;});
  return g;
}
let gkReelT=null;
/** the reel strip: a seven, a cherry, a bell, a star */
function gkReelTex(){
  if(gkReelT)return gkReelT;
  return gkReelT=pixTex(16,48,c=>{c.fillStyle='#fff6e0';c.fillRect(0,0,16,48);
    c.fillStyle='#d8202a';c.font='bold 10px monospace';c.textAlign='center';c.textBaseline='middle';
    c.fillText('7',8,40);c.fillStyle='#d8202a';c.fillRect(4,4,3,3);c.fillRect(9,5,3,3);c.fillStyle='#3a8a3a';c.fillRect(7,1,1,4);
    c.fillStyle='#f2c430';c.fillRect(5,18,6,6);c.fillRect(4,23,8,1);c.fillStyle='#b8861a';c.fillRect(7,25,2,1);
    c.fillStyle='#d8202a';c.fillText('7',8,40);
    c.fillStyle='#1a0a2a';c.fillRect(0,15,16,1);c.fillRect(0,31,16,1);c.fillRect(0,47,16,1);});
}
/** a giant gold dragon coiled through the air along path(t) (t 0..1 -> {x,y,z}); its body waves */
function gkDragon(path,size,segs){
  const n=segs||40,s=size||1;
  const body=rosInst(flat(new THREE.BoxGeometry(1.6,1.6,2.2)),psMat({}),n,true);
  const fin=rosInst(flat(new THREE.ConeGeometry(.4,1.2,4)),gkM(GKC.red),n);
  body.frustumCulled=false;fin.frustumCulled=false;
  const head=new THREE.Group(),G=gkM(GKC.gold),D=gkM(GKC.dgold),R=gkM(GKC.red),E=gkM(0xff3030,{unlit:true}),W=gkM(GKC.cream);
  hoorBox(head,2.4,1.8,3,G,0,0,0);hoorBox(head,2,1,1.8,D,0,-.6,1.8);hoorBox(head,1.9,.3,1.6,R,0,-.95,1.9);
  for(const sd of [-1,1]){hoorBox(head,.4,.4,.2,E,sd*.8,.5,1.4);
    const h=hoorBox(head,.25,1.8,.25,W,sd*.6,1.4,-1);h.rotation.x=-.7;h.rotation.z=sd*.3;
    const wh=hoorBox(head,.08,.08,2.6,G,sd*1.2,-.4,2.4);wh.rotation.y=sd*.5;}
  for(let k=0;k<4;k++)hoorBox(head,.3,.5,.3,W,-.6+k*.4,-1.15,2.6);
  hoorMerge(head);head.scale.setScalar(s);world.add(head);
  const P=new THREE.Vector3(),Q=new THREE.Vector3(),ph=Math.random()*6;
  const at=(t,o)=>{const p=path(((t%1)+1)%1);o.set(p.x,p.y,p.z);return o;};
  GK.anim.push(()=>{
    const sw=clock*.6+ph;
    for(let i=0;i<n;i++){const t=i/n;at(t,P);at(t+.004,Q);
      P.y+=Math.sin(sw*2+i*.45)*1.6*s;Q.y+=Math.sin(sw*2+(i+.2)*.45)*1.6*s;
      const yaw=Math.atan2(Q.x-P.x,Q.z-P.z),pitch=-Math.atan2(Q.y-P.y,Math.hypot(Q.x-P.x,Q.z-P.z));
      const sc=s*(1-Math.max(0,(i-n*.7)/(n*.3))*.6);                    /* the tail thins out */
      gkInstPut(body,i,P.x,P.y,P.z,yaw,sc,i%3?GKC.gold:GKC.dgold,pitch);
      gkInstPut(fin,i,P.x,P.y+1.1*sc,P.z,yaw,sc*.8,null,pitch);}
    body.count=n;fin.count=n;body.instanceMatrix.needsUpdate=true;fin.instanceMatrix.needsUpdate=true;
    if(body.instanceColor)body.instanceColor.needsUpdate=true;
    at(-.012,P);at(0,Q);P.y+=Math.sin(sw*2-.5)*1.6*s;Q.y+=Math.sin(sw*2)*1.6*s;
    head.position.set(P.x,P.y,P.z);head.rotation.set(0,Math.atan2(Q.x-P.x,Q.z-P.z)+Math.PI,0);
  });
  body.put(0,-999,0,0,1,1,1,GKC.gold);fin.put(0,-999,0,0);                /* so instanceColor exists */
  body.done();fin.done();
  return head;
}
const _gkm4=new THREE.Matrix4(),_gkq=new THREE.Quaternion(),_gke=new THREE.Euler(),_gkp=new THREE.Vector3(),_gks=new THREE.Vector3(),_gkc=new THREE.Color();
function gkInstPut(m,i,x,y,z,yaw,s,col,pitch){
  _gke.set(pitch||0,yaw,0,'YXZ');_gkq.setFromEuler(_gke);_gkp.set(x,y,z);_gks.set(s,s,s);
  _gkm4.compose(_gkp,_gkq,_gks);m.setMatrixAt(i,_gkm4);
  if(col!=null&&m.instanceColor){_gkc.setHex(col);m.setColorAt(i,_gkc);}
}
/** a gacha-ad billboard: gold lettering with a red outline on a purple-to-red board, gold frame */
function gkBoardTex(lines,w,h,theme){
  return pixTex(w,h,g=>{
    const T=theme||{};
    const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,T.top||'#5a1a9a');gr.addColorStop(1,T.bot||'#c8202a');
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<10;i++){g.beginPath();g.moveTo(w/2,h/2);g.arc(w/2,h/2,w,i*.628,i*.628+.3);g.fill();}   /* sun rays */
    g.fillStyle='#f2c430';g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3);g.fillRect(0,0,3,h);g.fillRect(w-3,0,3,h);
    g.fillStyle='#b8861a';g.fillRect(3,3,w-6,1);g.fillRect(3,h-4,w-6,1);
    const n=lines.length,lh=(h-10)/n;
    lines.forEach((L,k)=>{
      const px=Math.round(lh*(k===0?.78:.62));
      g.font='italic 900 '+px+'px "Titillium Web",sans-serif';g.textAlign='center';g.textBaseline='middle';
      const y=6+lh*(k+.5);
      g.lineWidth=Math.max(2,px/7);g.strokeStyle='#5a0a10';g.strokeText(L,w/2,y);
      const tg=g.createLinearGradient(0,y-px/2,0,y+px/2);tg.addColorStop(0,'#fff6c0');tg.addColorStop(.5,'#f2c430');tg.addColorStop(1,'#b8861a');
      g.fillStyle=tg;g.fillText(L,w/2,y);
    });
  });
}
/** a billboard on two gold posts; nose along +z (the face), base at y=0 */
function gkBoard(lines,pw,ph,theme){
  const g=new THREE.Group(),G=gkM(GKC.gold);
  hoorBox(g,.4,ph*.55+2,.4,G,-pw*.42,(ph*.55+2)/2,-.2);hoorBox(g,.4,ph*.55+2,.4,G,pw*.42,(ph*.55+2)/2,-.2);hoorMerge(g);
  const ratio=pw/ph,tw=ratio>=2?256:128,th=Math.round(tw/ratio);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),psMat({map:gkBoardTex(lines,tw,Math.max(16,th),theme),unlit:true,side:THREE.DoubleSide}));
  m.position.set(0,2+ph*.55,0);g.add(m);
  return g;
}
/** just the board face, no posts: for over a door or on a wall; faces +z */
function gkPlate(lines,pw,ph,theme){
  const ratio=pw/ph,tw=ratio>=2?256:128,th=Math.round(tw/ratio);
  return new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),psMat({map:gkBoardTex(lines,tw,Math.max(16,th),theme),unlit:true,side:THREE.DoubleSide}));
}
/** the laurel VIP badge: a gold wreath round a red disc, VIP 15 under a crown; a flat medallion */
function gkBadgeTex(){
  return pixTex(64,64,g=>{
    g.clearRect(0,0,64,64);
    g.fillStyle='#f2c430';for(let a=0;a<22;a++){const t=Math.PI*.55+a*.12,s=a%2?1:-1;
      for(const sd of [-1,1]){const x=32+sd*Math.cos(t)*26,y=34+Math.sin(t)*-26+22;g.beginPath();g.ellipse(x,y-20,4,2,sd*t,0,7);g.fill();}}
    g.fillStyle='#b8861a';g.beginPath();g.arc(32,32,19,0,7);g.fill();
    g.fillStyle='#7a1018';g.beginPath();g.arc(32,32,17,0,7);g.fill();
    g.fillStyle='#f2c430';g.fillRect(24,10,16,5);for(const x of [24,31,38])g.fillRect(x,6,3,5);
    g.font='bold 9px monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff6c0';
    g.fillText('VIP',32,28);g.font='bold 12px monospace';g.fillText('15',32,40);
    for(const x of [22,32,42]){g.fillStyle='#f2c430';g.fillRect(x-2,52,4,4);}
  });
}
/** a magic clock circle, huge and slow, up in the sky: roman numerals in two gold rings */
function gkClockTex(){
  return pixTex(128,128,g=>{
    g.clearRect(0,0,128,128);g.strokeStyle='rgba(255,216,96,.9)';g.lineWidth=2;
    for(const r of [62,54,40,30]){g.beginPath();g.arc(64,64,r,0,7);g.stroke();}
    const num=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
    g.fillStyle='rgba(255,230,140,.95)';g.font='bold 9px serif';g.textAlign='center';g.textBaseline='middle';
    num.forEach((t,k)=>{const a=k/12*6.283-1.571;g.save();g.translate(64+Math.cos(a)*47,64+Math.sin(a)*47);g.rotate(a+1.571);g.fillText(t,0,0);g.restore();});
    for(let k=0;k<60;k++){const a=k/60*6.283;g.fillRect(64+Math.cos(a)*58-1,64+Math.sin(a)*58-1,k%5?1:3,k%5?1:3);}
    g.strokeStyle='rgba(200,140,255,.8)';for(let k=0;k<6;k++){const a=k/6*6.283;g.beginPath();g.moveTo(64+Math.cos(a)*30,64+Math.sin(a)*30);
      g.lineTo(64+Math.cos(a+2.094)*30,64+Math.sin(a+2.094)*30);g.stroke();}
  });
}
function gkClock(r,x,y,z,yaw){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2*r,2*r),psMat({map:gkClockTex(),unlit:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:.8}));
  const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=yaw||0;g.add(m);world.add(g);
  GK.anim.push(()=>{m.rotation.z=clock*.05;});
  return g;
}
/** red paper lanterns hung in a sagging line from a to b (vectors) */
function gkLanterns(a,b,n,sag){
  const L=rosInst(flat(new THREE.SphereGeometry(.55,6,5)).scale(1,1.2,1),gkM(0xff4a3a,{unlit:true}),n);
  const T=rosInst(flat(new THREE.BoxGeometry(.5,.18,.5)),gkM(GKC.gold),n*2);
  for(let k=1;k<=n;k++){const t=k/(n+1),x=lerp(a.x,b.x,t),z=lerp(a.z,b.z,t),y=lerp(a.y,b.y,t)-Math.sin(Math.PI*t)*(sag||1.5);
    L.put(x,y-.8,z,0);T.put(x,y-.1,z,0);T.put(x,y-1.5,z,0);}
  L.done();T.done();
}
/** the start arch over the road at sample i: two red pillars, a gold double roof and the cup's name */
function gkArch(i,text){
  const q=mainPt(i,0),g=new THREE.Group();g.position.set(q.x,sy[((i%N)+N)%N],q.z);g.rotation.y=q.yaw;world.add(g);
  const R=gkM(GKC.red),G=gkM(GKC.gold),D=gkM(GKC.dred);
  for(const sd of [-1,1]){hoorBox(g,1.1,9,1.1,R,sd*(HW+2.4),4.5,0);hoorBox(g,1.6,.5,1.6,G,sd*(HW+2.4),.25,0);hoorBox(g,1.4,.4,1.4,G,sd*(HW+2.4),8.4,0);}
  hoorBox(g,2*HW+8,.7,1.6,D,0,9.2,0);hoorBox(g,2*HW+11,.4,3,G,0,9.8,0);
  hoorBox(g,2*HW+6,.5,1.8,D,0,10.6,0);hoorBox(g,2*HW+9,.35,2.6,G,0,11.1,0);
  for(const sd of [-1,1])hoorBox(g,.8,1.4,.8,G,sd*(HW+5.2),10.5,0).rotation.z=sd*.6;
  hoorMerge(g);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(2*HW+4,2.6),psMat({map:gkBoardTex([text||'SKÅNE 99999!! WINNER CUP'],256,32),unlit:true,side:THREE.DoubleSide}));
  b.position.set(0,7.2,0);b.rotation.y=Math.PI;g.add(b);
  return g;
}

/* floating numbers, lightning, sparkle: the ad's noise */
const GK_POP=['+99999!','+500% EXP!','+300% FYND!','SSR!!','+1 VIP','JACKPOTT!','★★★★★','GRATIS!','LEGENDARISK!','+9999 KRAFT!','HÄMTA NU!»','x10 DRAG!'];
let gkPopTexes=null;
function gkPopTex(n){
  if(!gkPopTexes)gkPopTexes=GK_POP.map(t=>pixTex(128,32,g=>{g.clearRect(0,0,128,32);
    g.font='italic 900 20px "Titillium Web",sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.lineWidth=4;g.strokeStyle='#5a0a10';g.strokeText(t,64,17);
    const tg=g.createLinearGradient(0,6,0,28);tg.addColorStop(0,'#fff6c0');tg.addColorStop(.6,'#f2c430');tg.addColorStop(1,'#ff7a1a');
    g.fillStyle=tg;g.fillText(t,64,17);}));
  return gkPopTexes[n%gkPopTexes.length];
}
/** numbers that pop up beside the road every so often, rise and fade: n of them spread round the lap */
function gkPops(n){
  for(let k=0;k<n;k++){
    const mat=psMat({map:gkPopTex(k),unlit:true,transparent:true,depthWrite:false,side:THREE.DoubleSide});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(9,2.25),mat);m.visible=false;world.add(m);
    const i=Math.floor((k+.5)/n*N),side=k%2?1:-1,q=mainPt(i,side*(HW+7));
    GK.pops.push({m,mat,x:q.x,z:q.z,y:sy[i]+3,ph:hash2(k,3)*5,per:4+hash2(k,4)*3});
  }
}
/** lightning in the sky: zigzags that flash now and then, gold or violet */
function gkBolts(n,cx,cz,r,y){
  for(let k=0;k<n;k++){
    const g=new THREE.Group(),col=k%2?0xffe08a:0xd8a0ff,mat=gkM(col,{unlit:true});
    let px=0,py=0;for(let s=0;s<7;s++){const nx=px+(hash2(k,s)-.5)*16,ny=py-10;
      const L=Math.hypot(nx-px,ny-py),b=new THREE.Mesh(new THREE.BoxGeometry(.9,L,.9),mat);
      b.position.set((px+nx)/2,(py+ny)/2,0);b.rotation.z=-Math.atan2(nx-px,py-ny);g.add(b);px=nx;py=ny;}
    const a=k/n*6.283+hash2(k,9);g.position.set(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r);g.rotation.y=-a;g.visible=false;world.add(g);
    GK.bolts.push({g,ph:hash2(k,7)*7,per:5+hash2(k,8)*6});
  }
}
/** start a track's scenery: clear the old animation lists */
function gkBegin(){GK.anim=[];GK.pops=[];GK.bolts=[];GK.rollers=[];GK.bulbs=null;}
/** every frame: the props, the pops facing the camera, the lightning, the bulbs chasing */
function gkTick(dt){
  for(const f of GK.anim)f(dt);
  for(const P of GK.pops){
    const t=((clock+P.ph)%P.per)/P.per,on=t<.45;P.m.visible=on;
    if(!on)continue;const u=t/.45;
    P.m.position.set(P.x,P.y+u*6,P.z);P.m.rotation.y=Math.atan2(camera.position.x-P.x,camera.position.z-P.z);
    P.m.scale.setScalar(u<.15?u/.15*1.2:1.2-.2*Math.min(1,(u-.15)/.2));
    P.mat.uniforms.uOpacity.value=u<.7?1:1-(u-.7)/.3;
  }
  for(const B of GK.bolts){const t=(clock+B.ph)%B.per;B.g.visible=t<.12||(t>.2&&t<.28);}
}

/* the loudspeaker: the west tracks' PA box, as the gacha voice */
const GK_PA={
  start:['Välkommen, äventyrare! Din dagliga inloggningsbonus väntar vid mållinjen.','GRATTIS! Du har valts ut att köra i SKÅNE 99999!! WINNER CUP.'],
  lap:['Varv avklarat! +99999 KRAFT! Det betyder ingenting.','Nytt varv! Begränsat erbjudande: ett varv till, helt gratis.'],
  last:['SISTA VARVET! Erbjudandet går ut om ett varv.'],
  win:['LEGENDARISK SEGER! Hämta din belöning i butiken. Butiken finns inte.'],
  lose:['Bättre lycka nästa dragning! Pity-räknaren står på 89.']};
/** one line from the voice, once a race per key */
function gkSay(key,n){
  if(!GK.said||GK.said[key])return;GK.said[key]=true;
  const L=GK_PA[key];if(L)vastPA(L[(n==null?Math.floor(Math.random()*L.length):n)%L.length]);
}
/** the race-long hazard: animation, the lap lines, a chime at every lap */
function gkLife(H){
  vastPA();
  GK.said={};GK.lap=0;
  H.push({id:'gkLife',period:1,phase:0,
    update(u,dt){
      if(!stage||!stage.event||stage.event!=='gacha')return;
      gkTick(dt||0);
      if(state!=='race'||!player)return;
      if(raceTime>1.2&&!GK.said.start)gkSay('start');
      if(player.lap>GK.lap){GK.lap=player.lap;
        if(player.lap===LAPS-1)gkSay('last');else if(player.lap>0&&player.lap<LAPS-1&&!GK.said['lap'+player.lap]){GK.said['lap'+player.lap]=true;vastPA(GK_PA.lap[player.lap%2]);}
        gkChime();}
      if(player.done&&!GK.said.end){GK.said.end=true;gkSay(player.place===1?'win':'lose');}
    }});
}
/** the slot-win chime: a rising arpeggio */
function gkChime(v){
  const s=v||1;[523,659,784,1047,1319].forEach((f,k)=>audioTone(f,f*1.01,.14,.05*s,'square',k*.06));
}

/* one moving hazard, used on every track: something big rolls straight across the road */
/** cfg: {id,i (main sample),R (radius),mesh,period,phase,warn,cross (seconds across),span (lat each
    side),dir (+1 left to right),push,slow,say,lane:false,air (stays at the road's height beyond its edge)} */
function gkRoller(H,cfg){
  const C=Object.assign({period:8,phase:0,warn:1.2,cross:2.4,span:HW+8,dir:1,push:7,slow:.35,hop:3},cfg);
  const i=C.i,mesh=C.mesh;world.add(mesh);
  /* a warning light either side and a striped strip across the road */
  const lamp=[-1,1].map(sd=>{const q=mainPt(i,sd*(HW+3.6)),g=new THREE.Group();g.position.set(q.x,meshY(q.x,q.z),q.z);world.add(g);
    hoorBox(g,.3,4,.3,gkM(GKC.gold),0,2,0);hoorMerge(g);
    const l=new THREE.Mesh(flat(new THREE.SphereGeometry(.6,8,6)),gkM(0xff3a2a,{unlit:true}));l.position.y=4.4;g.add(l);return l;});
  const stripe=new THREE.Mesh(new THREE.PlaneGeometry(2*HW,2.2).rotateX(-Math.PI/2),psMat({map:pixTex(32,4,g=>{for(let x=0;x<32;x+=4){g.fillStyle='#f2c430';g.fillRect(x,0,2,4);g.fillStyle='#1a0a2a';g.fillRect(x+2,0,2,4);}}),unlit:true,transparent:true,opacity:.85,depthWrite:false}));
  {const sq=mainPt(i,0);stripe.position.set(sq.x,sy[((i%N)+N)%N]+.06,sq.z);stripe.rotation.y=sq.yaw;world.add(stripe);}
  const St={on:false,lat:-1e9,dir:C.dir,warn:false};
  GK.rollers.push({i,St,C});
  let tick=0;
  H.push({id:C.id,period:C.period,phase:C.phase,mesh,
    update(u,dt){
      u*=C.period;                                         /* hazU hands over the fraction of the period; the timings are seconds */
      const warn=u<C.warn,live=u>=C.warn&&u<C.warn+C.cross,v=clamp((u-C.warn)/C.cross,0,1);
      /* alternate the direction every pass, so neither side is always safe (alt:false keeps one way) */
      const pass=Math.floor((raceTime+C.phase)/C.period),dir=C.dir*(C.alt===false||pass%2===0?1:-1);
      const lat=dir*lerp(-C.span,C.span,v);
      const q=mainPt(i,clamp(lat,-HW-6,HW+6));
      const y=Math.abs(lat)<HW+1||C.air?q.y:meshY(q.x,q.z);      /* air:true stays at the road's height, off a sky road too */
      mesh.visible=warn||live;
      mesh.position.set(q.x,y+C.R*(C.ride||1),q.z);
      mesh.rotation.set(0,q.yaw+Math.PI/2*(C.face||1),0);
      if(C.spin)C.spin(mesh,v,dir,live);
      for(const l of lamp)l.visible=(warn||live)&&Math.floor(clock*6)%2===0;
      stripe.material.uniforms.uOpacity.value=warn||live?.85:.25;
      St.on=live;St.warn=warn;St.lat=lat;St.dir=dir;
      const near=player&&state==='race'&&Math.hypot(player.x-q.x,player.z-q.z)<140;
      tick-=dt||0;if(near&&warn&&tick<=0){tick=.5;audioTone(880,660,.12,.05,'square');}
      this.p={x:mesh.position.x,y:q.y,z:mesh.position.z};this.live=live;
      this.cyc=raceSeed+'/'+pass;
    },
    hit(k){if(TT&&!C.tt)return false;if(!this.live||k.rib||k.air||k['gk_'+C.id]===this.cyc)return false;
      const dx=k.x-this.p.x,dz=k.z-this.p.z;return dx*dx+dz*dz<(C.R+1.2)*(C.R+1.2)&&Math.abs(k.y-this.p.y)<3;},
    /* rolled over sideways, the way it rolls, never forward */
    effect(k){k['gk_'+C.id]=this.cyc;
      const j=((Math.round(k.si)%N)+N)%N,s=St.dir;
      k.vx=k.vx*.7+rx[j]*s*C.push;k.vz=k.vz*.7+rz[j]*s*C.push;k.vy=Math.max(k.vy,C.hop);k.air=true;
      k.slow=Math.max(k.slow,C.slow);k.boost=0;k.drift=0;k.charge=0;
      for(let n=0;n<14;n++)puff(k.x+rand(-1.2,1.2),k.y+rand(.4,1.8),k.z+rand(-1.2,1.2),1,.85,.2,.6);
      if(k===player){toast(C.say||'AJ!');shake=Math.min(1,shake+.35);gkChime(.6);}
    }});
}
/** the AI's line round a roller: where will it be when this kart gets there? Keep a ball's width
    on the side it has already crossed, or, if it has hardly started, ahead of it */
function gkDodge(k,t,L){
  for(const G of GK.rollers){
    const S=G.St,C=G.C;if(TT&&!C.tt)continue;if(!(S.on||S.warn))continue;
    if(G.gate){const d=((G.i-k.si)%N+N)%N;if(d>28&&N-d>2)continue;           /* a rope over one half: take the other */
      return S.side>0?Math.min(L,-2.2):Math.max(L,2.2);}
    if(G.strike){const d=((G.i-k.si)%N+N)%N;if(d>24&&N-d>3)continue;          /* a lightning ring: go round it */
      const R=C.r+2.6;if(Math.abs(L-S.lat)<R){const a=S.lat-R,b=S.lat+R,lim=HW-1.5;
        return Math.abs(L-a)<Math.abs(L-b)&&a>-lim||b>lim?Math.max(a,-lim):Math.min(b,lim);}continue;}
    const d=((G.i-k.si)%N+N)%N;if(d>30&&N-d>4)continue;
    const R=C.R+3.2,v=2*C.span/C.cross,ta=(d>N/2?0:d)*SEG/Math.max(12,k.speed||0);
    const lat=S.warn?-S.dir*C.span+S.dir*v*Math.max(0,ta-(C.warn-((raceTime+C.phase)%C.period))):S.lat+S.dir*v*ta;
    if(S.dir*lat>HW+R)continue;                                          /* gone by the time we get there */
    const back=lat-S.dir*R,front=lat+S.dir*R,lim=HW-1.5;
    if(Math.abs(L-lat)>=R)continue;
    return Math.abs(back)<=lim?back:clamp(front,-lim,lim);
  }
  return L;
}

/* gold lightning that strikes a marked spot on the road: a ring glows, then the bolt */
/** cfg: {id,i,lats:[..] (one spot per strike, in turn),r,period,phase,warn,time,say} */
function gkStrike(H,cfg){
  const C=Object.assign({r:3.4,period:5,phase:0,warn:1.3,time:.35,lats:[-4,3,-1,5]},cfg);
  const ringM=gkM(0xffe08a,{unlit:true,transparent:true,opacity:.9,depthWrite:false});
  const ring=new THREE.Mesh(new THREE.RingGeometry(C.r*.8,C.r,24).rotateX(-Math.PI/2),ringM);world.add(ring);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(C.r*.8,20).rotateX(-Math.PI/2),gkM(0xffd040,{unlit:true,transparent:true,opacity:.35,depthWrite:false}));world.add(disc);
  const bolt=new THREE.Group(),bm=gkM(0xfff0a0,{unlit:true});
  let px=0,py=60;for(let s=0;s<8;s++){const nx=(s===7?0:(hash2(s,C.i)-.5)*6),ny=py-60/8,L=Math.hypot(nx-px,ny-py);
    const b=new THREE.Mesh(new THREE.BoxGeometry(.7,L,.7),bm);b.position.set((px+nx)/2,(py+ny)/2,0);b.rotation.z=-Math.atan2(nx-px,py-ny);bolt.add(b);px=nx;py=ny;}
  world.add(bolt);
  const St={on:false,warn:false,lat:0};GK.rollers.push({i:C.i,St,C,strike:true});
  let rang=-1;
  H.push({id:C.id,period:C.period,phase:C.phase,mesh:bolt,
    update(u,dt){
      u*=C.period;                                         /* seconds into the period */
      const pass=Math.floor((raceTime+C.phase)/C.period),lat=C.lats[((pass%C.lats.length)+C.lats.length)%C.lats.length];
      const q=mainPt(C.i,lat),warn=u<C.warn,live=u>=C.warn&&u<C.warn+C.time;
      ring.position.set(q.x,q.y+.08,q.z);disc.position.set(q.x,q.y+.07,q.z);bolt.position.set(q.x,q.y,q.z);
      ring.visible=disc.visible=warn||live;bolt.visible=live&&Math.floor(clock*30)%2===0;
      ringM.uniforms.uOpacity.value=.5+.4*Math.abs(Math.sin(clock*(warn?6+8*u/C.warn:20)));
      St.on=live;St.warn=warn;St.lat=lat;
      if(live&&rang!==pass){rang=pass;
        const near=player&&state==='race'&&Math.hypot(player.x-q.x,player.z-q.z)<160;
        if(near){audioTone(140,40,.4,.09,'sawtooth');shake=Math.min(1,shake+.12);}
        for(let n=0;n<10;n++)puff(q.x+rand(-2,2),q.y+rand(.2,2),q.z+rand(-2,2),1,.9,.5,.5);}
      this.p=q;this.live=live;this.cyc=raceSeed+'/'+pass;
    },
    hit(k){if(TT||!this.live||k.rib||k['gk_'+C.id]===this.cyc)return false;
      const dx=k.x-this.p.x,dz=k.z-this.p.z;return dx*dx+dz*dz<(C.r+1)*(C.r+1)&&Math.abs(k.y-this.p.y)<4;},
    /* zapped: a hop, a shove out of the ring sideways, a short wobble, never a spin */
    effect(k){k['gk_'+C.id]=this.cyc;
      const j=((Math.round(k.si)%N)+N)%N,s=k.lat>=St.lat?1:-1;
      k.vx=k.vx*.75+rx[j]*s*5;k.vz=k.vz*.75+rz[j]*s*5;k.vy=Math.max(k.vy,4);k.air=true;
      k.slow=Math.max(k.slow,.45);k.boost=0;k.drift=0;k.charge=0;
      if(k===player){toast(C.say||'BLIXTEN! LEGENDARISK SKADA');shake=Math.min(1,shake+.3);}
    }});
}
