// Ko'paytirish, iksirlar, sehrlash, portlovchi sandiq, o'lim narsalari, qo'llanma
import * as THREE from './lib/three.module.js';
import * as I from './items.js';
export function makeSehr(c){
  const {world,player,mobs,scene}=c,fx={},bombs=[],babies=[];
  const spend=()=>{if(!c.creative()){I.use(c.sel());c.hud();}};
  const guide=document.createElement('div');
  guide.style.cssText='position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:5;padding:6px 14px;border-radius:8px;background:#1d2b1fdd;color:#ffe9a8;font:600 13px sans-serif;pointer-events:none;white-space:nowrap';
  document.body.append(guide);
  let step=+localStorage.getItem('cubix-guide')||0;
  const STEPS=['1/3: Daraxt kesing','2/3: Verstak yasang','3/3: Yog‘och kirka yasang'];
  const has=f=>I.slots.some(s=>s&&f(s.id));
  function learn(playing){
    const was=step;
    if(step<1&&has(id=>id===5||id===8||id===14))step=1;
    if(step<2&&has(id=>id===14))step=2;
    if(has(id=>id>=100&&id<200&&id%10===0))step=3;
    if(step!==was){localStorage.setItem('cubix-guide',step);if(step===3)c.toast('Zo‘r! Endi kon qazishga tayyorsiz.');}
    guide.hidden=!playing||c.creative()||step>2;guide.textContent=STEPS[step]??'';
  }
  function enchant(){
    const t=I.slots.slice(0,9).find(s=>s&&!s.e&&I.kind(s.id)>=0&&I.kind(s.id)<2);
    if(!t)return c.toast('Pastki panelda sehrlanmagan qilich yoki kirka bo‘lsin.');
    if(c.xp()<30&&!c.creative())return c.toast(`30 tajriba kerak (sizda ${c.xp()}).`);
    if(!c.creative())c.spendXp(30);t.e=true;spend();c.toast('✨ '+I.name(t.id)+' sehrlandi!');
  }
  function feed(id,eye,dir){
    const type=id===301?'sigir':id===300?'tovuq':null;if(!type||!c.host())return false;
    const v=new THREE.Vector3();
    const m=mobs.list.find(m=>{if(m.type!==type||m.baby||m.dead||(m.love??0)>performance.now())return false;
      v.copy(m.g.position).sub(eye);v.y+=.5;const d=v.length();return d<4&&v.normalize().dot(dir)>.9;});
    if(!m)return false;
    m.love=performance.now()+30000;m.fed=true;spend();c.fx.burst(m.g.position.toArray().map(Math.floor),'#ff5a8a');
    const mate=mobs.list.find(o=>o!==m&&o.type===type&&o.fed&&o.love>performance.now()&&o.g.position.distanceTo(m.g.position)<8);
    if(!mate){c.toast('Endi yaqindagi ikkinchisiga ham don bering.');return true;}
    m.fed=mate.fed=false;m.love=mate.love=performance.now()+120000;
    const p=m.g.position,b=mobs.add(type,p.x,p.y+.3,p.z);b.baby=true;b.g.scale.setScalar(.55);babies.push({b,t:120});c.toast('Bolasi tug‘ildi!');return true;
  }
  function boom(b){
    const [x,y,z]=b.at;scene.remove(b.m);
    for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
      if(i*i+j*j+k*k>10||y+j<2)continue;const id=world.get(x+i,y+j,z+k);
      if(id&&![7,15,29,49,52,53,54,63].includes(id))world.set(x+i,y+j,z+k,0);}
    const p=b.m.position,d=player.pos.distanceTo(p);if(d<5)c.hurt(Math.ceil((5-d)*3));
    for(const m of [...mobs.list])if(c.host()&&m.g.position.distanceTo(p)<5)c.hit(m,15);
    c.boomFx(b.at);
  }
  let keep=localStorage.getItem('cubix-keep')==='1';
  const kb=document.createElement('button'),label=()=>kb.textContent='KeepInventory: '+(keep?'yoqilgan':'o‘chiq');
  kb.onclick=()=>{keep=!keep;localStorage.setItem('cubix-keep',keep?'1':'0');label();};label();document.querySelector('#mode').after(kb);
  return {
    keep:()=>keep,
    use(id,r,eye,dir){
      if(id>=340&&id<=342){const k=['fast','high','water'][id-340];fx[k]=60;spend();c.toast(['Tezlik','Sakrash','Suvda nafas'][id-340]+': 60 soniya');return true;}
      if(id===344){enchant();return true;}
      if(id===343){
        if(!r?.prev)return true;const [x,y,z]=r.prev;
        const m=new THREE.Mesh(new THREE.BoxGeometry(.9,.9,.9),new THREE.MeshBasicMaterial({color:'#d8382c'}));
        m.position.set(x+.5,y+.45,z+.5);scene.add(m);bombs.push({m,at:[x,y,z],t:3,d:world.dim});spend();c.toast('Qoching! 3 soniya…');return true;}
      return feed(id,eye,dir);
    },
    water:()=>fx.water>0,
    // o'limda narsalar yerga tushadi (boshqa olamda va sehrlanganlar qoladi)
    die(){
      if(keep||world.dim)return;const p=player.pos;
      for(const a of [I.slots,I.armor,I.off])a.forEach((s,i)=>{if(!s||s.e)return;c.drops.add(s.id,s.n,p.x,p.y+.8,p.z,Math.random()-.5,Math.random()-.5,s.d);a[i]=null;});
    },
    update(dt,playing){
      learn(playing);if(!playing)return;
      for(const k in fx)fx[k]-=dt;
      player.fast=fx.fast>0?1.5:1;player.high=fx.high>0?1.35:1;
      for(let i=bombs.length-1;i>=0;i--){const b=bombs[i];if(b.d!==world.dim){scene.remove(b.m);bombs.splice(i,1);continue;}
        b.t-=dt;b.m.material.color.set(b.t*4%1>.5?'#fff':'#d8382c');if(b.t<=0){bombs.splice(i,1);boom(b);}}
      for(let i=babies.length-1;i>=0;i--){const o=babies[i];o.t-=dt;if(o.t<=0){o.b.baby=false;o.b.g.scale.setScalar(1);babies.splice(i,1);}}
    }
  };
}
