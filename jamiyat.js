// It va mushuk, ob-havo, ovozlar, chat, emotsiyalar, do'stlar zirhi
import * as THREE from './lib/three.module.js';
import * as I from './items.js';
import {TYPES} from './mobs.js';
import {wearLook} from './zirh.js';
let ac;
addEventListener('pointerdown',()=>{ac||=new AudioContext();ac.resume();});
// ovozlar fayl emas, joyida sintez qilinadi: [shakl, boshlang'ich Hz, oxirgi Hz, soniya]
const SND={sigir:['sawtooth',160,95,.8],tovuq:['square',900,500,.12],qoy:['sawtooth',330,300,.5],it:['square',420,180,.14],mushuk:['triangle',750,1100,.45],ot:['sawtooth',600,250,.6],boss:['sawtooth',110,40,1.6],boom:['square',90,25,.9]};
export function sound(name,vol=.12){
  const s=SND[name];if(!ac||!s)return;const [type,a,b,t]=s,o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;
  o.type=type;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+t);g.gain.setValueAtTime(vol,n);g.gain.exponentialRampToValueAtTime(.001,n+t);
  o.connect(g).connect(ac.destination);o.start(n);o.stop(n+t);
}
function pet(body,dark,s){
  return ()=>{const g=new THREE.Group(),add=(w,h,d,x,y,z,c,leg)=>{const geo=new THREE.BoxGeometry(w*s,h*s,d*s);if(leg)geo.translate(0,-h*s/2,0);
    const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c}));m.position.set(x*s,y*s,z*s);if(leg)m.userData.leg=leg;g.add(m);};
    add(.4,.36,.8,0,.5,0,body);add(.38,.36,.34,0,.76,-.5,body);add(.2,.14,.16,0,.68,-.73,dark);add(.1,.16,.08,-.13,1,-.48,dark);add(.1,.16,.08,.13,1,-.48,dark);
    add(.05,.05,.02,-.09,.82,-.68,'#111');add(.05,.05,.02,.09,.82,-.68,'#111');add(.09,.09,.45,0,.68,.6,dark);
    for(const [x,z,l] of [[-.13,-.28,1],[.13,-.28,-1],[-.13,.28,-1],[.13,.28,1]])add(.12,.34,.12,x,.34,z,dark,l);return g;};
}
const PETS={it:['It',302,'non','#c8a06a','#7a5530',1],mushuk:['Mushuk',333,'baliq','#e8913a','#f4e8d8',.75]};
export function makeJamiyat(c){
  const {world,player,mobs,scene,net,send}=c;
  for(const [k,[name,,,b,d,s]] of Object.entries(PETS))TYPES[k]={name,dim:0,hp:30,h:.9*s,special:1,drops:[],make:pet(b,d,s)};
  const mine=JSON.parse(localStorage.getItem('cubix-pets')||'[]'),live={};
  let wait=4,voice=3,bite=0,flash=6,emo='',emoT=0,bossSeen=false;
  const el=(css,text='')=>{const e=document.createElement('div');e.style.cssText='position:fixed;z-index:6;'+css;e.textContent=text;document.body.append(e);return e;};
  const log=el('left:12px;bottom:160px;color:#fff;font:13px sans-serif;text-shadow:1px 1px #000;white-space:pre-line;pointer-events:none');
  const bar=el('left:12px;top:150px;display:flex;gap:4px');
  const lines=[];
  const say=t=>{lines.push(t);if(lines.length>5)lines.shift();log.textContent=lines.join('\n');setTimeout(()=>{lines.shift();log.textContent=lines.join('\n');},12000);};
  for(const [icon,fn] of [['💬',()=>{const s=prompt('Xabar:')?.trim().slice(0,80);if(!s)return;say(c.name()+': '+s);send({t:'chat',name:c.name(),s});}],
    ['👋',()=>{emo='wave';emoT=3;}],['💃',()=>{emo='dance';emoT=4;}]]){
    const b=document.createElement('button');b.textContent=icon;b.style.cssText='padding:6px 8px;border:0;border-radius:8px;background:#000a;font-size:16px';b.onclick=e=>{e.stopPropagation();fn();};bar.append(b);}
  function pose(h,e){
    if(!e)return;const t=performance.now()/150,l=h.userData.limbs;
    if(e==='wave')l[1].rotation.set(0,0,2.6+Math.sin(t)*.4);
    else{l[0].rotation.z=-2+Math.sin(t)*.7;l[1].rotation.z=2+Math.sin(t)*.7;h.rotation.y+=Math.sin(t/2)*.6;h.position.y+=Math.abs(Math.sin(t))*.12;}
  }
  // yomg'ir yoki qor
  const N=700,pos=new Float32Array(N*3).map((v,i)=>i%3===1?Math.random()*16:Math.random()*30-15);
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const rain=new THREE.Points(geo,new THREE.PointsMaterial({size:.09,transparent:true,opacity:.7}));rain.frustumCulled=false;scene.add(rain);
  const white=el('inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .15s');
  function weather(dt,playing){
    const wet=!world.dim&&Math.floor(c.time()/150)%4===3,snow=world.frozen||player.pos.y>45;
    rain.visible=wet;if(!wet||!playing)return;
    rain.material.color.set(snow?'#ffffff':'#7fb2ff');
    for(let i=1;i<N*3;i+=3){pos[i]-=dt*(snow?3:18);if(pos[i]<0)pos[i]+=16;}
    geo.attributes.position.needsUpdate=true;rain.position.set(player.pos.x,player.pos.y-4,player.pos.z);
    flash-=dt;if(!snow&&flash<0){flash=8+Math.random()*12;white.style.opacity=.6;setTimeout(()=>white.style.opacity=0,120);setTimeout(()=>sound('boom',.2),600);}
  }
  function pets(dt){
    wait-=dt;bite-=dt;
    for(const k in PETS){
      const m=live[k],have=mine.includes(k);
      if(m&&mobs.list.includes(m)&&!m.dead){
        if(!have)continue;
        const p=m.g.position,foe=k==='it'&&mobs.list.find(o=>TYPES[o.type]?.bad&&!o.dead&&o.g.position.distanceTo(player.pos)<9);
        const goal=foe?foe.g.position:player.pos,d=Math.hypot(goal.x-p.x,goal.z-p.z);
        if(p.distanceTo(player.pos)>18)p.copy(player.pos);
        else if(d>(foe?1.2:2.5)){const v=Math.min(d,dt*5)/d;p.x+=(goal.x-p.x)*v;p.z+=(goal.z-p.z)*v;p.y+=(goal.y-p.y)*Math.min(1,dt*4);m.g.rotation.y=Math.atan2(p.x-goal.x,p.z-goal.z);}
        else if(foe&&bite<0){bite=1;c.hit(foe,4);sound('it');}
      }else if(wait<0){
        const x=player.pos.x+(have?1:k==='it'?-8:7),z=player.pos.z+(have?1:8);
        live[k]=mobs.add(k,x,have?player.pos.y+.5:world.heightAt(Math.floor(x),Math.floor(z))+1.2,z);live[k].pet=have;
      }
    }
    if(wait<0)wait=15;
  }
  return {
    use(id,eye,dir){
      for(const k in PETS){
        const m=live[k];if(!m||mine.includes(k)||!mobs.list.includes(m))continue;
        const v=m.g.position.clone();v.y+=.5;v.sub(eye);if(v.length()>4||v.normalize().dot(dir)<.9)continue;
        const [name,food,word]=PETS[k];
        if(id!==food){c.toast(`${name}ni o‘rgatish uchun ${word} bering.`);return true;}
        if(!c.creative()){I.use(c.sel());c.hud();}
        mine.push(k);localStorage.setItem('cubix-pets',JSON.stringify(mine));m.pet=true;sound(k);c.toast(name+' endi sizniki!');return true;
      }
      return false;
    },
    send:()=>({armor:I.armor.map(s=>s?.id||0),emo}),
    peer(o,m){
      if(Array.isArray(m.armor))wearLook(o.h,[0,1,2,3].map(k=>m.armor[k]>=200&&m.armor[k]<280?{id:m.armor[k]}:null),I.tier);
      o.emo=m.emo==='wave'||m.emo==='dance'?m.emo:'';
    },
    chat(m){say(String(m.name).slice(0,14)+': '+String(m.s).slice(0,80));},
    update(dt,playing,others){
      bar.hidden=!playing;bar.style.display=playing?'flex':'none';
      emoT-=dt;if(emoT<0)emo='';pose(c.human,emo);
      for(const o of Object.values(others)){o.h.position.y=0;const l=o.h.userData.limbs;l[0].rotation.z=l[1].rotation.z=0;pose(o.h,o.emo);}
      weather(dt,playing);if(!playing||world.dim)return;
      if(c.host())pets(dt);
      voice-=dt;
      if(voice<0){voice=4+Math.random()*6;const m=mobs.list.find(o=>SND[o.type]&&o.g.position.distanceTo(player.pos)<12);if(m)sound(m.type,.07);}
      const boss=mobs.list.some(o=>o.type==='qalaboss');if(boss&&!bossSeen)sound('boss',.25);bossSeen=boss;
    }
  };
}
