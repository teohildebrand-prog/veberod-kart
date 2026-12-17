"use strict";
/* ───────── Sälla-San ───────── */
/* The Skåne 99999!! Winner Cup's champion: SÄLLA-SAN, an original anime turtle deity. Teo
   (2026-12-17): the boss is a turtle, but more anime. Tall and slender for a turtle, a jade shell
   worn like armour with gold trim, a cream plastron, a flowing cape, a gold crown with gems, and
   huge sparkly eyes. She rides KUDDTRONEN, a floating pillow throne on four gold coins for wheels,
   with tassels and an alarm clock on a cord. Her item TIDSLÅSET and her quirk INLOGGNINGSBONUS
   are in js/37-gacha.js. Looks only here. */

Object.assign(VEHICLES,{
  /* Kuddtronen: a plump velvet floor cushion on a hidden chassis, gold piping, a tassel at each
     corner, a bolster for a backrest, a little alarm clock bobbing on a cord, and four gold coins
     for wheels that flip over as they roll */
  kuddtron(add,paint,dark,steel,A){
    const velvet=psMat({color:A.color}),deep=psMat({color:0x5a1a6a}),gold=psMat({color:0xf2c430}),
          dgold=psMat({color:0xb8861a}),glow=psMat({color:0xffe08a,unlit:true}),cream=psMat({color:0xfff6e0});
    add(VB(1.5,.2,2.8),dark,0,.52,0);                                    /* the chassis, out of sight */
    /* the cushion: a fat slab with the corners puffed out, buttoned down the middle */
    add(VB(2.3,.46,3.3),velvet,0,.86,-.1);
    add(VB(2.1,.2,3.1),velvet,0,1.14,-.1);
    for(const [x,z] of [[-1,1],[1,1],[-1,-1],[1,-1]])add(new THREE.SphereGeometry(.34,6,4),velvet,x*1.06,.9,-.1+z*1.56);
    for(const z of [-1.1,-.1,.9])add(VB(.14,.08,.14),gold,0,1.26,z);
    add(VB(2.36,.07,.07),gold,0,.66,1.55);add(VB(2.36,.07,.07),gold,0,.66,-1.75);   /* gold piping round the seam */
    for(const s of [-1,1])add(VB(.07,.07,3.36),gold,s*1.17,.66,-.1);
    /* the bolster behind her, with gold end caps */
    const bol=add(VC(.38,.38,2.0,10),deep,0,1.5,-1.55);bol.rotation.z=Math.PI/2;
    for(const s of [-1,1]){const c=add(VC(.4,.4,.08,10),gold,s*1.02,1.5,-1.55);c.rotation.z=Math.PI/2;}
    /* tassels at the four corners, swinging */
    const tassels=[];
    for(const [x,z] of [[-1,1],[1,1],[-1,-1],[1,-1]]){
      const t=A.grp(x*1.2,.86,-.1+z*1.66);A.put(t,VB(.1,.14,.1),dgold,0,0,0);
      A.put(t,VC(.04,.13,.36,6),gold,0,-.26,0);tassels.push(t);}
    /* the glow underneath: she floats, the coins only keep up appearances */
    const halo=add(new THREE.RingGeometry(.8,1.5,16),psMat({color:0xffe08a,unlit:true,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}),0,.12,-.1);
    halo.rotation.x=-Math.PI/2;
    /* the alarm clock on a cord off the front corner */
    const ck=A.grp(.9,1.2,1.4),bob=A.grp(0,0,0,ck);
    A.put(bob,VB(.02,.4,.02),dgold,0,-.2,0);
    const face=A.put(bob,VC(.2,.2,.1,10),cream,0,-.5,0);face.rotation.x=Math.PI/2;
    A.put(bob,VC(.22,.22,.06,10),gold,0,-.5,-.04).rotation.x=Math.PI/2;
    for(const s of [-1,1])A.put(bob,new THREE.SphereGeometry(.08,5,4),gold,s*.14,-.3,0);
    A.anim.push(k=>{
      const run=clamp(Math.abs(k.speed||0)/40,0,1),st=k.ai?k.aiSteer:input.steer;
      tassels.forEach((t,n)=>{t.rotation.x=run*.6+Math.sin(clock*7+n)*.15*(.4+run);t.rotation.z=-(st||0)*.4+Math.sin(clock*5+n*2)*.08;});
      bob.rotation.x=run*.5+Math.sin(clock*4)*.12;bob.rotation.z=-(st||0)*.3;
      halo.material.uniforms.uOpacity.value=.25+.15*Math.sin(clock*3)+(k.boost>0?.3:0);
      halo.scale.setScalar(1+.06*Math.sin(clock*3));
    });
    return {fx:1.12,fz:1.2,rx:1.12,rz:-1.3,r:.42,fw:.1,rw:.1,cy:.48,cz:-.15,
      /* the wheels are gold coins, a star stamped on each face */
      wheel:(w,r,wd)=>{w.material=dgold;for(const s of [-1,1]){const f=new THREE.Mesh(flat(new THREE.CylinderGeometry(r*.9,r*.9,.02,10)).rotateZ(Math.PI/2),gold);f.position.x=s*(wd/2+.01);w.add(f);
        const st=new THREE.Mesh(flat(new THREE.BoxGeometry(.03,r*.5,r*.5)),glow);st.position.x=s*(wd/2+.025);st.rotation.x=Math.PI/4;w.add(st);}}};
  }
});

/** Sälla-San herself: built into the kart's cab (z forward, the wheel at +.55) */
function buildSalla(cab,skin,dark,anim){
  const g=new THREE.Group();g.name='salla';cab.add(g);
  const M=c=>psMat({color:c});
  const jade=M(0x3ac89a),jadeD=M(0x1f8a6a),plast=M(0xf4e6b8),gold=M(0xf2c430),dgold=M(0xb8861a),
        green=M(0x7ad88a),white=M(0xfff6f0),robe=M(0xffffff),cape=M(0xb0102a),capeIn=M(0x7a2ad8),
        iris=M(0x3a2a9a),pink=M(0xff9ab8),gem=psMat({color:0xff4ad8,unlit:true}),gemB=psMat({color:0x4af0ff,unlit:true}),
        shine=psMat({color:0xffffff,unlit:true});
  const add=(geo,m,x,y,z,p)=>{const e=new THREE.Mesh(flat(geo),m);e.position.set(x,y,z);(p||g).add(e);return e;};
  const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  /* the shell, worn as armour: a domed carapace on her back with hex plates and a gold rim */
  const shell=add(new THREE.SphereGeometry(.62,10,7,0,Math.PI*2,0,Math.PI/2),jade,0,1.08,-.92);shell.scale.set(1,.62,1.25);shell.rotation.x=-Math.PI/2;
  for(const [x,y] of [[0,1.4],[-.3,1.2],[.3,1.2],[0,.96],[-.26,1.66],[.26,1.66],[0,1.82]]){                 /* hex plates on the dome */
    const u=x/.62,v=(y-1.08)/.775,d=Math.sqrt(Math.max(0,1-u*u-v*v))*.38;
    const p=add(new THREE.CylinderGeometry(.13,.13,.05,6),jadeD,x,y,-.92-d-.01);p.rotation.x=Math.PI/2-v*.5;p.rotation.z=u*.5;}
  add(new THREE.TorusGeometry(.6,.05,4,12),gold,0,1.36,-.92).scale.set(1,1.25,1);
  /* slender body: a white robe with gold edges and the cream plastron down the front */
  add(B(.64,.9,.44),robe,0,1.28,-.62);
  add(B(.46,.76,.06),plast,0,1.3,-.39);
  for(let n=0;n<3;n++)add(B(.4,.03,.07),dgold,0,1.06+n*.22,-.355);
  add(B(.68,.08,.48),gold,0,.86,-.62);add(B(.68,.06,.48),gold,0,1.72,-.62);
  /* shoulder plates of jade, and long sleeves to the wheel, green hands */
  for(const s of [-1,1]){
    add(new THREE.SphereGeometry(.2,6,4),jade,s*.4,1.66,-.6).scale.set(1.1,.7,1.2);
    add(B(.16,.04,.3),gold,s*.44,1.56,-.6);
    const arm=add(B(.18,.18,.7),robe,s*.36,1.36,-.26);arm.rotation.x=.55;
    add(B(.22,.2,.12),gold,s*.36,1.17,.06);
    add(B(.15,.13,.18),green,s*.34,1.12,.18);
  }
  /* the cape: two panels from the shoulders, rippling back over the shell */
  const capeG=new THREE.Group();capeG.position.set(0,1.86,-1.24);g.add(capeG);
  const panels=[];
  for(const s of [-1,1]){const p=new THREE.Group();p.position.x=s*.26;capeG.add(p);
    add(B(.5,1.1,.04),cape,0,-.55,0,p);add(B(.48,1.06,.02),capeIn,0,-.55,.03,p);add(B(.52,.06,.06),gold,0,-1.1,0,p);panels.push([p,s]);}
  /* a long slender neck and the head: big round turtle head, tall crown, the eyes */
  add(B(.18,.36,.18),green,0,1.92,-.56).rotation.x=-.12;
  const head=new THREE.Group();head.position.set(0,2.28,-.5);g.add(head);
  add(new THREE.SphereGeometry(.34,10,8),green,0,0,0,head).scale.set(1,.92,1);
  add(new THREE.SphereGeometry(.2,8,6),plast,0,-.12,.2,head).scale.set(1.2,.7,.8);          /* the pale muzzle */
  /* the eyes: huge, deep violet, two white sparkles each, lashes flicking out */
  const eyes=[];
  for(const s of [-1,1]){
    const e=new THREE.Group();e.position.set(s*.14,.04,.28);head.add(e);
    add(new THREE.SphereGeometry(.12,8,6),white,0,0,0,e).scale.set(1,1.15,.4);
    add(new THREE.SphereGeometry(.09,8,6),iris,0,-.01,.03,e).scale.set(1,1.2,.4);
    add(B(.04,.04,.02),shine,-.03,.04,.07,e);add(B(.02,.02,.02),shine,.03,-.03,.07,e);
    add(B(.08,.02,.02),dark,s*.09,.1,.04,e).rotation.z=-s*.6;                                  /* a lash */
    eyes.push(e);
  }
  for(const s of [-1,1])add(B(.08,.04,.02),pink,s*.2,-.1,.27,head);                           /* blush */
  add(B(.08,.02,.02),dark,0,-.16,.31,head);                                                    /* a small smile */
  /* the crown: a gold band, five tall points with gems, a jewel at the front */
  const crown=new THREE.Group();crown.position.set(0,.28,0);head.add(crown);
  add(new THREE.CylinderGeometry(.22,.24,.1,10),gold,0,0,0,crown);
  for(let n=0;n<5;n++){const a=(n-2)*.45;const p=add(new THREE.ConeGeometry(.05,.24,4),gold,Math.sin(a)*.21,.16,Math.cos(a)*.21,crown);
    add(new THREE.SphereGeometry(.035,5,4),n%2?gemB:gem,Math.sin(a)*.21,.3,Math.cos(a)*.21,crown);p.rotation.y=a;}
  add(new THREE.OctahedronGeometry(.07,0),gem,0,.02,.24,crown);
  const st={blink:0};
  anim.push((k,dt)=>{
    const run=clamp(Math.abs(k.speed||0)/40,0,1),steer=clamp(k.ai?(k.aiSteer||0):input.steer,-1,1);
    /* the cape streams back with speed and ripples; flat out in a boost */
    const lift=k.boost>0?1.15:run*.8;
    for(const [p,s] of panels){p.rotation.x=.15+lift+Math.sin(clock*9+s)*.08*(.3+run);p.rotation.z=s*.06*run+(steer||0)*.15;}
    head.rotation.y=-(steer||0)*.25;head.rotation.z=Math.sin(clock*1.3)*.04;
    crown.rotation.y=Math.sin(clock*.8)*.05;
    /* she blinks now and then; on the grid the eyes sparkle */
    st.blink=(clock%4.1)<.12?1:0;
    for(const e of eyes)e.scale.y=st.blink?.15:(state==='grid'?1+.08*Math.sin(clock*8):1);
    g.position.y=Math.sin(clock*2.2)*.03;                                                     /* she floats a little, even sitting */
  });
}
