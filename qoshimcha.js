// eshik/panjara o'rnatish, qo'lga o'rgatish, fasllar, biom ovozlari, suv osti, FPS
import * as THREE from './lib/three.module.js';
import {BLOCKS,season} from './blocks.js';
const $=s=>document.querySelector(s),SEASONS=['Bahor','Yoz','Kuz','Qish'];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
export function makeExtra(c){
  const {world,player,mobs,scene}=c,petKey='cubix-pets-'+world.seed,pets=load(petKey,[]).map(type=>({type,m:null})),looted=load('cubix-loot-'+world.seed,[]);
  let now=-1,choice=load('cubix-fasl',-1),biteT=0,soundT=2,slowT=0,ac,wind,gain;
  const label=document.createElement('label');label.innerHTML='Fasl<select><option value="-1">O‘zi almashsin</option>'+SEASONS.map((n,i)=>`<option value="${i}">${n}</option>`).join('')+'</select>';
  const sel=label.querySelector('select');sel.value=choice;sel.onchange=()=>keep('cubix-fasl',choice=+sel.value);$('#back').before(label);
  const cloud=(color,sz)=>{const p=new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({length:300},()=>new THREE.Vector3(Math.random()*24-12,Math.random()*14,Math.random()*24-12))),new THREE.PointsMaterial({color,size:sz,transparent:true,opacity:.85}));p.frustumCulled=false;scene.add(p);return p;};
  const snow=cloud('#ffffff',.11),bubbles=cloud('#d8f6ff',.06);
  const fall=(p,v,dt)=>{const a=p.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+v*dt;if(y<0)y+=14;if(y>14)y-=14;a.setY(i,y);}a.needsUpdate=true;p.position.set(player.pos.x,player.pos.y-5,player.pos.z);};
  // ovozlar
  addEventListener('pointerdown',()=>{if(ac)return ac.resume();const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();
    const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const src=ac.createBufferSource();src.buffer=buf;src.loop=true;wind=ac.createBiquadFilter();wind.type='lowpass';gain=ac.createGain();gain.gain.value=0;src.connect(wind).connect(gain).connect(ac.destination);src.start();});
  const tone=(f,to,t,type,vol,delay=0)=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+delay;o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+t);g.gain.setValueAtTime(vol*c.volume(),s);g.gain.exponentialRampToValueAtTime(.0001,s+t);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+t);};
  function sounds(dt){
    if(!ac)return;const b=world.dim?'':world.biome(Math.floor(player.pos.x),Math.floor(player.pos.z));
    const level={badland:[.09,500],muzust:[.1,900],tayga:[.05,600],okean:[.08,350]}[b]??(player.pos.y>38?[.08,600]:[0,400]);
    gain.gain.setTargetAtTime(c.playing()?level[0]*c.volume():0,ac.currentTime,.8);wind.frequency.setTargetAtTime(level[1]*(1+Math.sin(ac.currentTime*.6)*.3),ac.currentTime,.5);
    if((soundT-=dt)>0||!c.playing())return;soundT=2+Math.random()*4;
    if(b==='botqoq')for(let i=0;i<3;i++)tone(180,90,.09,'square',.06,i*.13);
    else if(b==='qalin')for(let i=0;i<2;i++)tone(420,330,.35,'sine',.12,i*.45);
    else if(['qayin','forest','yaylov','bambuk','cherry'].includes(b))for(let i=0;i<3;i++)tone(2200+Math.random()*800,3200,.08,'sine',.05,i*.11);
  }
  const addPet=p=>{const q=player.pos,x=q.x+1.5,z=q.z+1.5;p.m=mobs.add(p.type,x,q.y+1,z);p.m.pet=p.m.keep=true;};
  return {
    use(id,eye,dir){
      const m=mobs.aim(eye,dir);if(!m||m.pet)return false;
      if(!(m.type==='panda'&&id===204||m.type==='bori'&&(id===21||id===22)))return false;
      c.consume();
      if(Math.random()<.5){c.toast('Yana bering…');return true;}
      m.pet=m.keep=true;pets.push({type:m.type,m});keep(petKey,pets.map(p=>p.type));c.toast(m.T.name+' endi do‘stingiz!');return true;
    },
    loot([x,y,z],chest){ // cho'kkan kema xazinasi, bir marta
      const k=x+','+z;if(world.biome(x,z)!=='okean'||((x%48+48)%48)!==22||((z%48+48)%48)!==20||looted.includes(k))return;
      looted.push(k);keep('cubix-loot-'+world.seed,looted);
      [[26,6],[27,3],[71,2],[25,8]].forEach(([id,n],i)=>chest.s[i*4+2]||={id,n});
    },
    update(dt){
      const s=choice<0?(1+Math.floor(c.time()/1800))%4:choice;
      if(s!==now){now=s;season(s);world.frozen=s===3;world.ice.value=s===3?1:0;c.toast('Fasl: '+SEASONS[s]);}
      snow.visible=s===3&&!world.dim;if(snow.visible)fall(snow,-1.6,dt);
      bubbles.visible=c.headWet();if(bubbles.visible)fall(bubbles,1.2,dt);
      sounds(dt);
      biteT-=dt;
      for(let i=pets.length-1;i>=0;i--){const p=pets[i];
        if(p.m?.dead){pets.splice(i,1);keep(petKey,pets.map(a=>a.type));continue;}
        if(!mobs.list.includes(p.m)){if(!world.dim&&c.playing())addPet(p);continue;}
        const q=p.m.body.pos,enemy=p.type==='bori'&&mobs.list.find(o=>o.T.bad&&!o.dead&&o.g.position.distanceTo(player.pos)<9);
        const g=enemy?enemy.body.pos:player.pos;p.m.goal={x:g.x,z:g.z};p.m.t=1;if(Math.hypot(g.x-q.x,g.z-q.z)<=3)p.m.go=false;
        if(enemy&&biteT<0&&Math.hypot(g.x-q.x,g.z-q.z)<3.2){biteT=1;c.hit(enemy,4);}
        if(Math.hypot(player.pos.x-q.x,player.pos.z-q.z)>18){q.x=player.pos.x;q.y=player.pos.y+1;q.z=player.pos.z;}
      }
      // FPS: uzoqdagi hayvonlar chizilmaydi, chunk matritsalari qayta hisoblanmaydi
      if((slowT-=dt)<0){slowT=.5;for(const m of mobs.list)m.g.visible=m.g.position.distanceTo(player.pos)<(c.touch?28:48);
        for(const list of world.meshes.values())for(const o of list.slice(0,2))if(o.matrixAutoUpdate){o.updateMatrix();o.matrixAutoUpdate=false;}}
    }
  };
}
