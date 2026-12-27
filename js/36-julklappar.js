"use strict";
/* ───────── julklappar ───────── */
/* Presents to collect (the Christmas pack, Teo 2026-12-25 and 2026-12-27): through the Christmas
   season wrapped presents lie on the road of every track. The player picks them up (the AI
   doesn't), they come back every lap, and the place at the finish adds a few more. They are
   the money at the Jul Marknad, where the drivers sell paints and parts for them.
   SAVE.julk = {n: presents to spend, total: ever collected}. Kept the moment they're touched,
   like the picnic stamps. Not in a time trial or the sandbox, and not out of season. */
const JULK={main:5,event:8,lane:1,bonus:[5,3,2],finish:1,r:2.4};
let julkObjs=[],julkRace=0,julkLap=-1,julkLine='';

function julkSave(){if(!SAVE.julk||typeof SAVE.julk!=='object')SAVE.julk={n:0,total:0};return SAVE.julk;}
/** presents are out while it's the season, in a race or a cup */
const julkOn=()=>typeof julOn==='function'&&julOn()&&!TT&&!FREE;

const julkMat=(()=>{
  const box=psMat({map:pixTex(16,16,g=>{g.fillStyle='#d3202f';g.fillRect(0,0,16,16);g.fillStyle='#ffd54a';g.fillRect(6,0,4,16);
    g.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<4;k++)g.fillRect(1+k*4,2,1,1);})});
  const box2=psMat({map:pixTex(16,16,g=>{g.fillStyle='#1f7a3e';g.fillRect(0,0,16,16);g.fillStyle='#f4f8ff';g.fillRect(6,0,4,16);})});
  return [box,box2];
})();
function julkMesh(n){
  const g=new THREE.Group(),m=julkMat[n%2],rib=psMat({color:n%2?0xf4f8ff:0xffd54a});
  g.add(new THREE.Mesh(flat(new THREE.BoxGeometry(1.1,.9,1.1)),m));
  const b=new THREE.Mesh(flat(new THREE.BoxGeometry(1.14,.94,.24)),rib);g.add(b);
  for(const sd of [-1,1]){const l=new THREE.Mesh(flat(new THREE.TorusGeometry(.22,.07,4,8)),rib);l.position.set(sd*.2,.58,0);l.rotation.y=Math.PI/2;l.rotation.x=sd*.5;g.add(l);}
  return g;
}

/** place this stage's presents: spread round the main road (more on a Christmas track), one on each shortcut */
function buildPresents(st){
  julkObjs=[];
  const n=st.event==='jul'?JULK.event:JULK.main;
  for(let k=0;k<n;k++){
    const i=Math.round((k+.5)/n*N+hash2(k*3.1,N*.01)*N*.06)%N,lat=(hash2(k,7.7)*2-1)*(HW-2.2);
    const x=sx[i]+rx[i]*lat,z=sz[i]+rz[i]*lat,y=groundAt(x,z,i)+1.3;
    julkObjs.push(julkMake(x,y,z,0,k));
  }
  for(const R of ALTS){
    const j=Math.round(R.n*.62);
    julkObjs.push(julkMake(R.X[j],R.Y[j]+1.1,R.Z[j],R.idx,n+R.idx));
  }
  julkShow();
}
function julkMake(x,y,z,rib,n){
  const m=julkMesh(n);m.scale.setScalar(1.5);m.position.set(x,y,z);m.rotation.y=n;world.add(m);
  return {x,y,z,rib,mesh:m,got:false};
}
/** all back on the road: at the start and every new lap */
function julkShow(){const on=julkOn();for(const o of julkObjs){o.got=false;o.mesh.visible=on;}}
function resetPresents(){julkRace=0;julkLap=-1;julkShow();}

function updatePresents(dt){
  for(const o of julkObjs)if(o.mesh.visible){o.mesh.rotation.y+=dt*1.4;o.mesh.position.y=o.y+Math.sin(clock*2.4+o.x)*.18;}
}
/** the player only, on the road the present is on */
function checkPresents(){
  if(state!=='race'||!julkOn()||!julkObjs.length)return;
  const k=player;
  if(k.lap!==julkLap){if(julkLap>=0&&!k.done)julkShow();julkLap=k.lap;}
  if(k.done)return;
  for(const o of julkObjs){
    if(o.got||k.rib!==o.rib)continue;
    const dx=k.x-o.x,dz=k.z-o.z;
    if(dx*dx+dz*dz>JULK.r*JULK.r||Math.abs(k.y-o.y)>3.2)continue;
    o.got=true;o.mesh.visible=false;julkGive(1);julkRace++;
    for(let p=0;p<12;p++)puff(o.x+rand(-.7,.7),o.y+rand(-.3,.7),o.z+rand(-.7,.7),.95,.25,.25,.5);
    if(typeof jkBells==='function')jkBells(.6);else klonk();
    toast('JULKLAPP! DU HAR '+julkSave().n);
  }
}
function julkGive(n){const J=julkSave();J.n+=n;J.total+=n;writeSave();}
/** the place at the finish adds a few more; returns the line for the results sheet */
function julkFinish(){
  if(!julkOn()||!player.done)return '';
  const add=JULK.bonus[player.place-1]||JULK.finish;
  julkGive(add);julkRace+=add;
  return 'JULKLAPPAR: +'+julkRace+' · DU HAR '+julkSave().n;
}
