// Chelak, qaychi, skelet o'qlari va portlovchi qovoq portlashi
import * as THREE from './lib/three.module.js';
import {BLOCKS,isSolid,isDoor,color} from './blocks.js';
import {model} from './models3d.js';
import * as I from './items.js';
const WATER=7,LAVA=63;
// portlash tegmaydigan bloklar: sandiq, pechka, tandir, verstak, yotoq, darvozalar, rasta
const KEEP=new Set([7,63,14,15,29,49,52,53,54,98]);
export function makeNew({scene,world,player,mobs,drops3,fx,toast,send,net,sfx,held,sel,isAuthority,creative,hurtMe,shake,physics,opt,lootOf,others,hud}){
  const arrows=[];
  const swapSlot=id=>{if(creative())return;const i=sel();if(I.slots[i].n>1){I.use(i);I.stash(id,1);}else I.slots[i]={id,n:1};};
  // ---------- chelak va qaychi ----------
  function fluidAt(eye,dir){
    for(let t=0;t<6;t+=.05){const c=['x','y','z'].map(a=>Math.floor(eye[a]+dir[a]*t)),id=world.get(...c);// Minecraftdagidek faqat manbani olish mumkin, oqayotgan qismi o'tkazib yuboriladi
      if(id===WATER||id===LAVA){if(!physics.flowing(...c))return {c,id};}else if(id)return null;}
    return null;
  }
  function skin(m,name){
    for(const o of [...m.g.children])if(o.name!=='shadow'){m.g.remove(o);o.material.dispose();}
    for(const o of [...model(name).children])m.g.add(o);
  }
  // true: harakat bajarildi
  function use(id,eye,dir,r){
    if(id===339){
      const m=mobs.aim(eye,dir);if(!m||m.type!=='qoy')return false;
      if(m.sheared>Date.now()){toast('Bu qo‘yning yungi hali o‘smagan.');return true;}
      m.sheared=Date.now()+60000;skin(m,'qoy_yalang');const q=m.g.position;
      drops3.add(30,1+(Math.random()*3|0),q.x,q.y+1,q.z,(Math.random()-.5)*2,(Math.random()-.5)*2);
      if(!creative())I.wear(sel());sfx('dig');hud();return true;
    }
    if(id===335){
      const f=fluidAt(eye,dir);if(!f)return false;
      if(!world.set(...f.c,0))return true;
      physics.source(...f.c);swapSlot(f.id===WATER?336:337);sfx('splash');hud();return true;
    }
    if(id===336||id===337){
      // verstak, sandiq, eshik kabilarga tegilsa ular ochiladi
      if(!r?.prev||KEEP.has(r.id)||isDoor(r.id)||BLOCKS[r.id]?.door2)return false;
      const c=r.prev,at=world.get(...c);if(at&&at!==WATER&&at!==LAVA)return true;
      physics.source(...c);const fluid=id===336?WATER:LAVA;
      if(at!==fluid&&!world.set(...c,fluid))return true;
      swapSlot(335);sfx('splash');hud();return true;
    }
    return false;
  }
  // ---------- dushman o'qlari: har kim faqat o'ziga tekkanini hisoblaydi ----------
  function arrow(p,v){
    const m=new THREE.Group(),a=model('oq');a.rotation.x=Math.PI/2;a.scale.setScalar(.6);m.add(a);m.position.set(...p);scene.add(m);
    arrows.push({m,v:new THREE.Vector3(...v),t:0,d:world.dim});
  }
  mobs.shoot=(m,target)=>{
    const q=m.body.pos,from=new THREE.Vector3(q.x,q.y+1.35,q.z),to=new THREE.Vector3(target.pos.x,target.pos.y+1,target.pos.z);
    const dir=to.clone().sub(from),len=dir.length();dir.normalize();
    for(let t=.5;t<len-.5;t+=.25){const c=from.clone().addScaledVector(dir,t);if(isSolid(world.get(Math.floor(c.x),Math.floor(c.y),Math.floor(c.z))))return false;}
    const speed=16,fly=len/speed,v=dir.multiplyScalar(speed);v.y+=5*fly;
    const p=from.toArray(),vel=v.toArray();arrow(p,vel);send({t:'earrow',d:world.dim,p,v:vel});sfx('bow');return true;
  };
  // ---------- portlash ----------
  function boomFx(x,y,z){
    for(let i=0;i<14;i++)fx.burst([Math.floor(x+Math.random()*3-1.5),Math.floor(y+Math.random()*2.5-.5),Math.floor(z+Math.random()*3-1.5)],i%2?'#ffb020':'#6b6b6b');
    sfx('break');
    const d=Math.hypot(player.pos.x-x,player.pos.y-y,player.pos.z-z);
    if(d<12)shake(.5*(1-d/12));
    if(d<4.5)hurtMe(Math.round(13*(1-d/4.5)));
  }
  mobs.explode=m=>{
    const {x,y,z}=m.body.pos,cx=Math.floor(x),cy=Math.floor(y+.5),cz=Math.floor(z);
    if(opt.boom)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){
      if(a*a+b*b+c*c>5.5||cy+b<2)continue;
      const id=world.get(cx+a,cy+b,cz+c);
      if(!id||KEEP.has(id)||isDoor(id)||BLOCKS[id]?.door2||BLOCKS[id]?.prop)continue;
      if(world.set(cx+a,cy+b,cz+c,0)&&Math.random()<.3)for(const [i,n] of lootOf(id))drops3.add(i,n,cx+a+.5,cy+b+.3,cz+c+.5);
    }
    send({t:'boom',d:world.dim,x,y,z});boomFx(x,y,z);
  };
  const old=net.on;
  net.on=m=>{
    const nums=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);
    if(m.t==='earrow'){if(m.d===world.dim&&nums(m.p)&&nums(m.v))arrow(m.p,m.v);}
    else if(m.t==='boom'){if(m.d===world.dim&&nums([m.x,m.y,m.z]))boomFx(m.x,m.y,m.z);}
    else old(m);
  };
  return {
    use,
    update(dt){
      for(const m of mobs.list)if(m.sheared&&Date.now()>m.sheared){m.sheared=0;skin(m,'qoy');}
      for(let i=arrows.length-1;i>=0;i--){
        const a=arrows[i],q=a.m.position;a.t+=dt;a.v.y-=10*dt;
        let gone=a.t>3||a.d!==world.dim;
        for(let s=0;s<6&&!gone;s++){
          q.addScaledVector(a.v,dt/6);
          if(isSolid(world.get(Math.floor(q.x),Math.floor(q.y),Math.floor(q.z))))gone=true;
          else if(Math.hypot(q.x-player.pos.x,q.z-player.pos.z)<.45&&q.y>player.pos.y&&q.y<player.pos.y+1.85){hurtMe(3);gone=true;}
        }
        a.m.lookAt(q.x+a.v.x,q.y+a.v.y,q.z+a.v.z);
        if(gone){scene.remove(a.m);arrows.splice(i,1);}
      }
    }
  };
}
