// Mebel, ot minish, tungi hujum, ikki blokli yotoq yo'nalishi
import * as THREE from './lib/three.module.js';
import * as I from './items.js';
import {TYPES} from './mobs.js';
import {model} from './models3d.js';
const COLORS=['#e9ecec','#c23030','#f07a1d','#f4c430','#4f8f2a','#3350b8','#7b3fb0','#35353d'];
export function makeUy(c){
  const {world,player,mobs,scene,human,cam}=c,KEY='cubix-mebel';
  const list=JSON.parse(localStorage.getItem(KEY)||'[]');
  const save=()=>localStorage.setItem(KEY,JSON.stringify(list.map(({m,...f})=>f)));
  const spend=()=>{if(!c.creative()){I.use(c.sel());c.hud();}};
  const kindOf=id=>id===350?['stol']:id===351?['shkaf']:id>=360&&id<368?['stul',COLORS[id-360]]:id>=370&&id<378?['gilam',COLORS[id-370]]:null;
  function show(f){const [n,tint]=kindOf(f.id);f.m=model(n,tint);f.m.position.set(f.x,f.y,f.z);f.m.rotation.y=f.r;scene.add(f.m);}
  list.forEach(show);
  TYPES.ot={name:'Ot',dim:0,hp:20,h:1.4,special:1,drops:[[28,2]],make:()=>model('ot')};
  let horse=null,wait=5,raid=[],raidDay=-1;
  const off=document.createElement('button');off.textContent='🐎 Otdan tushish';off.style.cssText='position:fixed;left:12px;top:110px;z-index:5;padding:8px;border-radius:8px';document.body.append(off);
  function dismount(){
    if(!horse)return;scene.remove(horse);horse=null;player.horse=1;
    const p=player.pos,m=mobs.add('ot',p.x+1,p.y+.5,p.z);m.pet=true;m.tame=3;
  }
  off.onclick=e=>{e.stopPropagation();dismount();};
  let sit=null;
  const win=document.querySelector('#inv .win');
  // oyna ekrandan katta bo'lsa kichraytiriladi
  function fit(){
    if(document.querySelector('#inv').hidden)return;
    if(matchMedia('(pointer:coarse)').matches){win.style.zoom=1;return;} // telefonda o‘lcham CSS'da
    const z=Math.min(1,(innerHeight-24)/win.offsetHeight,(innerWidth-24)/win.offsetWidth);
    if(Math.abs(z-(+win.style.zoom||1))>.01)win.style.zoom=z;
  }
  function seat(playing){
    if(!sit)return;const p=player.pos;
    if(world.dim||!list.includes(sit)||horse||Math.hypot(p.x-sit.x,p.z-sit.z)>.03||p.y-sit.y>.05){sit=null;return;}
    p.x=sit.x;p.z=sit.z;const table=sit.id===350;
    cam.position.y+=table?.15:-.35;human.position.y+=table?.15:-.2;
    for(const i of [2,3])human.userData.limbs[i].rotation.x=1.45;
  }
  const aimed=(o,eye,dir,up)=>{const v=o.position.clone();v.y+=up;v.sub(eye);const d=v.length();return d<4.5&&v.normalize().dot(dir)>.93;};
  return {
    bed(at){
      const r=Math.round(c.yaw()/(Math.PI/2))*(Math.PI/2),[x,y,z]=at;
      if(world.get(x+Math.round(Math.sin(r)),y,z+Math.round(Math.cos(r)))){c.toast('Yotoqqa ikki blok joy kerak.');return false;}
      world.rot[[x,y,z].join()]=r;localStorage.setItem('cubix-bed',JSON.stringify(world.rot));return true;
    },
    use(id,r,eye,dir){
      if(world.dim)return false;
      const h=mobs.list.find(m=>m.type==='ot'&&!m.dead&&aimed(m.g,eye,dir,1));
      if(h){
        if(id===301){h.tame=(h.tame||0)+1;h.pet=h.tame>=3;spend();c.toast(h.pet?'Ot sizga o‘rgandi! Endi egar uring.':`Ot o‘rganyapti: ${h.tame}/3`);}
        else if(id===352&&h.pet&&!horse){mobs.remove(h);horse=model('ot');scene.add(horse);player.horse=2;}
        else c.toast(h.pet?'Minish uchun egar kerak.':'Avval 3 marta bug‘doy bering.');
        return true;
      }
      if(kindOf(id)){
        if(r?.prev){const [x,y,z]=r.prev,f={id,x:x+.5,y,z:z+.5,r:Math.round(c.yaw()/(Math.PI/2))*(Math.PI/2)+Math.PI};show(f);list.push(f);save();spend();}
        return true;
      }
      const s=list.find(f=>(f.id===350||f.id>=360&&f.id<368)&&aimed(f.m,eye,dir,.4));
      if(s&&!horse){sit=s;Object.assign(player.pos,{x:s.x,y:s.y,z:s.z});player.vy=0;c.toast('O‘tirdingiz. Turish uchun yuring yoki sakrang.');return true;}
      return false;
    },
    take(eye,dir){
      const i=list.findIndex(f=>!world.dim&&aimed(f.m,eye,dir,.4));if(i<0)return false;
      const [f]=list.splice(i,1);scene.remove(f.m);I.stash(f.id,1);save();c.hud();return true;
    },
    update(dt,playing){
      fit();if(playing)seat();
      off.hidden=!horse||!playing;
      for(const f of list)f.m.visible=!world.dim;
      if(horse){
        if(world.dim)return dismount();
        const p=player.pos,moved=Math.hypot(p.x-horse.position.x,p.z-horse.position.z)>.01;
        horse.position.set(p.x,p.y-.35,p.z);horse.rotation.y=c.yaw();
        for(const l of horse.children)if(l.userData.leg)l.rotation.x=moved?Math.sin(performance.now()/90)*.7*l.userData.leg:0;
      }
      if(!playing||world.dim||!c.host())return;
      wait-=dt;
      if(wait<0){wait=20;const p=player.pos;
        if(!horse&&!mobs.list.some(m=>m.type==='ot')){const x=p.x+10,z=p.z+6;mobs.add('ot',x,world.heightAt(Math.floor(x),Math.floor(z))+1.2,z);}}
      const t=c.time(),day=Math.floor(t/600),bed=c.bed(),home=bed?{x:bed[0],z:bed[2]}:{x:8,z:8};
      if(day%3===2&&t%600>370&&raidDay!==day&&Math.hypot(player.pos.x-home.x,player.pos.z-home.z)<40){
        raidDay=day;c.toast('⚔️ Tungi hujum! Uyni himoya qiling.');
        for(let i=0;i<6;i++){const x=home.x+Math.cos(i)*12,z=home.z+Math.sin(i)*12,m=mobs.add('zombi',x,world.heightAt(Math.floor(x),Math.floor(z))+1.2,z);m.keep=true;raid.push(m);}
      }
      if(raid.length&&raid.every(m=>m.dead||!mobs.list.includes(m))){
        const won=raid.every(m=>m.hp<=0);raid=[];if(won){I.stash(27,3);I.stash(26,5);c.hud();c.toast('Hujum qaytarildi! Mukofot: olmos va oltin.');}}
    }
  };
}
