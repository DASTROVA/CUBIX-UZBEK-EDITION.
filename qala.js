// Yer osti qal'asi, topshiriqlar, ikkinchi qo'l
import * as I from './items.js';
import {TYPES} from './mobs.js';
import * as THREE from './lib/three.module.js';
import {hasItem,itemModel} from './models3d.js';
const X=40,Y=6,Z=40,MARK=`${X+22},${Y+1},${Z}`;
const QUESTS=[['10 ta bug‘doy olib keling',301,10,[[27,2]]],['5 ta zombini yo‘qoting','zombi',5,[[25,6]]],
  ['16 ta ko‘mir olib keling',20,16,[[26,4]]],['3 ta o‘rgimchakni yo‘qoting','orgimchak',3,[[70,3]]]];
export function makeQala(c){
  const {world,player,mobs,chests}=c;
  let q=JSON.parse(localStorage.getItem('cubix-quest')||'{"i":0,"n":0}'),t=0;
  const keep=()=>localStorage.setItem('cubix-quest',JSON.stringify(q));
  const el=(tag,css,text='')=>{const e=document.createElement(tag);e.style.cssText='position:fixed;z-index:5;'+css;e.textContent=text;document.body.append(e);return e;};
  const btn=(top,text,fn)=>{const b=el('button',`right:8px;top:${top}px;padding:6px 8px;border-radius:8px;border:0;background:#000a;color:#fff;font-size:13px`,text);b.onclick=e=>{e.stopPropagation();fn();};return b;};
  const task=btn(160,'📜 Topshiriq',()=>{
    const [text,need,n,reward]=QUESTS[q.i%QUESTS.length],have=typeof need==='number'?I.count(need):q.n;
    if(have<n)return c.toast(`${text}: ${have}/${n}`);
    if(typeof need==='number'){let left=n;I.slots.forEach((s,i)=>{if(s?.id===need&&left){const k=Math.min(left,s.n);s.n-=k;left-=k;if(!s.n)I.slots[i]=null;}});}
    reward.forEach(([id,k])=>I.stash(id,k));q={i:q.i+1,n:0};keep();c.hud();c.toast('Topshiriq bajarildi! Mukofot olindi.');});
  const swap=()=>{const i=c.sel();[I.slots[i],I.off[0]]=[I.off[0],I.slots[i]];c.hud();};
  const off=btn(198,'✋ 2-qo‘l',swap);
  addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&c.playing())swap();});
  const got=JSON.parse(localStorage.getItem('cubix-yutuq')||'[]'),icon=el('img','left:12px;bottom:90px;width:56px;height:56px;image-rendering:pixelated;pointer-events:none');
  const GOALS=[['Birinchi olmos',()=>I.count(27)>0],['Himoyachi: to‘liq zirh',()=>I.armor.every(Boolean)],['Qo‘riqchini yengdim',()=>chests[MARK]?.won],['Yulduz jangchisi',()=>I.fullSet()===7]];
  let shown=0,mesh=null;icon.hidden=true;
  function left(playing){
    const id=I.off[0]?.id??0;icon.hidden=!playing||!id;
    if(id===shown)return;shown=id;if(mesh)c.human.userData.limbs[0].remove(mesh);mesh=null;
    if(!id)return;icon.src=I.pic(id);
    mesh=hasItem(id)?itemModel(id):new THREE.Mesh(new THREE.BoxGeometry(.6,.6,.6),new THREE.MeshBasicMaterial({color:'#c9a46a'}));
    mesh.scale.setScalar(.36);mesh.position.set(0,-.62,-.14);c.human.userData.limbs[0].add(mesh);
  }
  function goals(){GOALS.forEach(([n,ok])=>{if(!got.includes(n)&&ok()){got.push(n);localStorage.setItem('cubix-yutuq',JSON.stringify(got));c.toast('🏆 Yutuq: '+n);}});}
  function build(){
    const set=(x,y,z,id)=>world.set(x,y,z,id);
    for(let x=0;x<=26;x++)for(let z=-4;z<=4;z++)for(let y=-1;y<=5;y++)
      set(X+x,Y+y,Z+z,x===0||x===26||Math.abs(z)===4||y<=0||y===5?12:0);
    // tuzoqlar: lava chuqurlari, chetida tor yo'l
    for(const x of [6,7,12,13])for(let z=-3;z<=3;z++)if(z!==(x<10?3:-3))set(X+x,Y,Z+z,63);
    // kirish shaxtasi va narvon
    const top=world.heightAt(X+2,Z)+1;
    for(let y=Y+1;y<=top;y++){set(X+1,y,Z,12);set(X+2,y,Z,24);}
    for(const x of [4,10,16,24])for(const z of [-3,3])set(X+x,Y+1,Z+z,48);
    [[[260,1],[261,1],[26,6]],[[262,1],[263,1],[27,3]]].forEach((loot,i)=>{
      const x=X+9+i*13,z=Z+(i?0:-3);set(x,Y+1,z,29);
      const s=Array(27).fill(null);loot.forEach(([id,n],k)=>s[k*4+2]={id,n});chests[`${x},${Y+1},${z}`]={s};});
    c.toast('Yaqinda qadimiy qal’a bor. Manzil: x=40, z=40.');
  }
  TYPES.qalaboss={name:'Qal’a qo‘riqchisi',dim:0,bad:1,special:1,big:1,hp:140,dmg:5,h:1.2,r:1.8,xp:80,drops:[[270,1],[271,1],[272,1],[273,1]]};
  function boss(){
    const chest=chests[MARK],p=player.pos;
    if(!c.host()||!chest||chest.won||p.y>Y+5||p.x<X+16||p.x>X+26||Math.abs(p.z-Z)>4||mobs.list.some(m=>m.type==='qalaboss'))return;
    const m=mobs.add('zombi',X+21.5,Y+1.2,Z+2.5);m.type='qalaboss';m.T=TYPES.qalaboss;m.hp=m.T.hp;m.g.scale.setScalar(1.7);c.toast('Qal’a qo‘riqchisi uyg‘ondi!');
  }
  return {
    die(){},
    kill(type){
      if(type==='qalaboss'&&chests[MARK])chests[MARK].won=true;
      if(QUESTS[q.i%QUESTS.length][1]===type){q.n++;keep();}
    },
    update(dt,playing){
      left(playing);
      for(const e of [task,off])e.hidden=!playing;
      off.textContent=I.off[0]?`✋ ${I.name(I.off[0].id)} ${I.off[0].n}`:'✋ 2-qo‘l';
      t-=dt;if(!playing||t>0)return;t=1;
      if(c.host()&&!world.dim&&!chests[MARK]&&Math.hypot(player.pos.x-X,player.pos.z-Z)<48)build();
      boss();goals();
    }
  };
}
