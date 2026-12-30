// Sarguzasht: qishloq nomi va aholisi, savdo, topshiriqlar, tungi hujum, bosslar, xazina, ot, ob-havo
import * as THREE from './lib/three.module.js';
import {makePerson} from './toy.js';
import {villageAt} from './biom_qishloq.js';
import {dungeonAt} from './xazina.js';
import {box,horse as horseModel} from './modellar.js';
import {TYPES} from './mobs.js';
import {play} from './sound.js';

// yuk: [bering, soni, oling, soni]; ish: ['olib', buyum, soni] yoki ['ov', mob, soni]; mukofot: [buyum, soni]
export const BIOME={
  forest:{title:'O‘rmon qishlog‘i',names:['Yashilobod','Chinorli','Archazor'],cloth:['#6d4a28','#3f7a2c'],
    offers:[[301,6,26,1],[5,8,302,3],[20,6,48,8],[28,3,25,1],[302,3,304,8]],
    quests:[['olib',5,12,[[302,5],[25,3]]],['ov','orgimchak',3,[[304,16],[303,1]]]],
    loot:[[302,4],[5,12],[300,6],[48,8],[25,3]]},
  desert:{title:'Cho‘l qishlog‘i',names:['Qumqo‘rg‘on','Oltinsoy','Sahrobod'],cloth:['#f4ead0','#c4713a'],
    offers:[[11,8,26,1],[302,3,26,1],[26,4,27,1],[301,8,26,2],[26,2,71,1]],
    quests:[['olib',11,10,[[26,4],[302,3]]],['ov','soya',3,[[26,6],[27,1]]]],
    loot:[[26,5],[302,3],[11,8],[27,1],[304,8]]},
  snow:{title:'Qorli qishloq',names:['Oqtepa','Muzbuloq','Qorbo‘ron'],cloth:['#4a6391','#7a5128'],
    offers:[[20,8,25,2],[21,3,25,1],[25,5,221,1],[25,3,26,1],[27,2,123,1]],
    quests:[['olib',20,10,[[25,6],[22,4]]],['ov','orgimchak',4,[[25,8],[27,1]]]],
    loot:[[25,5],[20,10],[22,4],[48,8],[30,6]]},
  cherry:{title:'Gilos qishlog‘i',names:['Sakurobod','Gulbahor','Gilosli'],cloth:['#e58fbb','#f4f1ea'],
    offers:[[69,12,302,3],[301,4,30,4],[30,6,26,1],[302,4,303,1],[26,3,69,32]],
    quests:[['olib',301,8,[[30,8],[26,3]]],['ov','soya',2,[[303,1],[304,24]]]],
    loot:[[69,16],[30,8],[302,4],[26,2],[303,1]]},
  savanna:{title:'Dasht qishlog‘i',names:['Keng Dasht','Somontepa','Quyoshli'],cloth:['#c0392b','#e8c33c'],
    offers:[[301,5,28,2],[28,4,25,2],[22,2,304,12],[25,2,47,16],[305,6,26,1]],
    quests:[['olib',301,12,[[22,6],[28,4]]],['ov','orgimchak',3,[[25,5],[301,10]]]],
    loot:[[301,10],[28,4],[22,5],[304,12],[97,4]]},
  jungle:{title:'Changalzor qishlog‘i',names:['Yovvoyisoy','Sharshara','Chakalak'],cloth:['#2e8b57','#8a6038'],
    offers:[[25,1,305,6],[20,4,305,4],[305,8,26,1],[302,2,97,3],[305,16,71,1]],
    quests:[['olib',305,6,[[71,2],[26,3]]],['ov','orgimchak',5,[[27,3],[304,16]]]],
    loot:[[305,12],[97,3],[71,1],[26,4],[304,8]]},
  tulip:{title:'Lolazor qishlog‘i',names:['Rangobod','Guliston','Lolaxon'],cloth:['#7b3fb0','#f2c522'],
    offers:[[66,8,26,1],[67,8,25,2],[301,4,30,4],[26,1,31,16],[302,3,33,16]],
    quests:[['olib',66,8,[[26,4],[31,16]]],['olib',11,8,[[302,8],[27,1]]]],
    loot:[[66,8],[67,8],[31,12],[302,4],[26,3]]}
};
const DEEP=[[27,4],[71,3],[26,8],[25,10],[304,24],[303,1],[302,6]];
const BOSSES={snow:'muzdev',desert:'qumilon',jungle:'changalorg'};
const HORSE_COST=5;
const nameOf=v=>{const list=BIOME[v.biome].names;return list[Math.abs(v.x*7+v.z*3)%list.length];};

// tabiiy sandiq sovg'asi: qishloqda biomga xos, yer ostida boy
export function chestLoot(world,x,y,z){
  if(world.dim)return null;
  if(world.gen>3)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const d=dungeonAt(world,Math.floor(x/96)+i,Math.floor(z/96)+j);if(d&&Math.abs(x-d.x)<=5&&Math.abs(z-d.z)<=5&&y<d.y+5)return DEEP;}
  if(world.gen>2){const v=villageAt(world,Math.floor(x/112),Math.floor(z/112));if(v&&Math.abs(x-v.x)<=18&&Math.abs(z-v.z)<=18)return BIOME[v.biome].loot;}
  return null;
}

export function makeAdventure({scene,world,player,I,mobs,keys,toast,isAuthority,time,panel,fog,sky,free}){
  const el=(css,parent=document.body)=>{const e=parent.appendChild(document.createElement(parent===document.body?'div':'button'));e.style.cssText=css;return e;};
  const look='background:#241a15e6;color:#ffeccb;border:2px solid #c99a4b;border-radius:10px;font:700 12px system-ui,sans-serif;';
  const banner=el(look+'position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:6;padding:8px 18px;text-align:center;white-space:pre;font-size:18px;display:none;pointer-events:none');
  const bar=el('position:fixed;left:50%;bottom:calc(112px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:6;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;width:max-content;max-width:60vw');
  const button=code=>{const b=el(look+'padding:8px 10px;display:none',bar);b.onclick=e=>{e.preventDefault();b.blur();b.act?.();};b.code=code;return b;};
  const talk=button('KeyF'),call=button('KeyG'),ride=button('KeyR');
  const fine=matchMedia('(pointer:fine)').matches;
  const show=(b,text,act)=>{b.style.display=text?'':'none';b.act=act;if(text)b.textContent=fine?`${text} [${b.code.slice(3)}]`:text;};
  addEventListener('keydown',e=>{if(e.repeat||e.target.tagName==='INPUT'||bar.style.display==='none')return;for(const b of [talk,call,ride])if(b.code===e.code&&b.style.display!=='none')b.act?.();});

  // ----- saqlanadigan holat (har bir dunyo uchun alohida) -----
  let seed=null,save={};
  const load=()=>{
    if(seed===world.seed)return;seed=world.seed;
    try{save=JSON.parse(localStorage.getItem('cubix-adv-'+seed))||{};}catch{save={};}
    save.seen||={};save.quest||={};save.raid||={};
  };
  const keep=()=>{try{localStorage.setItem('cubix-adv-'+seed,JSON.stringify(save));}catch{}};
  const give=list=>list.forEach(([id,n])=>I.stash(id,n));
  const listText=list=>list.map(([id,n])=>`${n} ${I.name(id)}`).join(', ');

  // ----- qishloq odamlari -----
  // aholi: erkaklar va ayollar navbatma-navbat
  const KIND=['erkak','ayol0','erkak','ayol1','chol','ayol2'];
  const folk=KIND.map((kind,i)=>{const g=makePerson(kind,'#2f6b4a');g.visible=false;scene.add(g);return {g,i,kind,s:0,hat:null,last:0};});
  const HOMES=[[-11,-9,2],[0,-12,2],[11,-9,2],[-11,9,0],[11,9,0],[-12,0,1]];
  const WAY=[[[-11,-6],[-11,0],[-4,0]],[[0,-9],[0,-4]],[[11,-6],[11,0],[4,0]],[[-11,6],[-11,1],[-4,1]],[[11,6],[11,1],[4,1]],[[-9,0],[-4,0]]];
  let here=null,paths=[],stable=null;
  function hat(v){
    const [main,trim]=BIOME[v.biome].cloth,g=new THREE.Group(),b=v.biome;
    if(b==='savanna'){g.add(box(.85,.08,.85,'#d9b53c',0,1.82,0),box(.4,.2,.4,'#d9b53c',0,1.95,0));}
    else if(b==='desert'){g.add(box(.56,.2,.56,'#f4f1ea',0,1.86,0),box(.4,.14,.4,trim,0,2,0),box(.12,.4,.06,'#f4f1ea',.22,1.65,.27));}
    else if(b==='snow'){g.add(box(.6,.28,.6,trim,0,1.86,0),box(.62,.1,.62,'#f4f8ff',0,1.76,0));}
    else if(b==='jungle'){g.add(box(.5,.08,.5,main,0,1.82,0),box(.08,.35,.08,'#d9342a',0,2,0.1));}
    else if(b==='tulip'){g.add(box(.52,.14,.52,main,0,1.82,0),box(.16,.16,.16,trim,.16,1.96,0));}
    else g.add(box(.5,.14,.5,trim,0,1.83,0),box(.52,.05,.52,main,0,1.78,0));
    return g;
  }
  function settle(v){
    here=v;for(const f of folk){f.hat=null;f.g.visible=false;}
    if(!v)return;
    const base=v.biome==='jungle'?2:0;
    paths=HOMES.map(([a,c,side],i)=>{
      const hy=Math.max(world.heightAt(v.x+a,v.z+c),20),home=[v.x+a+.5,hy+1+base,v.z+c+.5];
      return [home,...WAY[i].map(([x,z],n)=>[v.x+x+.5,n?null:hy+1,v.z+z+.5])];
    });
    for(const f of folk){
      // chopon rangi qishloqqa mos; erkaklar bosh kiyimi ham
      scene.remove(f.g);f.g=makePerson(f.kind,BIOME[v.biome].cloth[0]);scene.add(f.g);
      if(!f.g.userData.female){f.hat=hat(v);f.g.add(f.hat);}f.g.visible=true;
      f.s=night()?0:1+(f.i%3)*.6;
    }
    const x=v.x-5,z=v.z-4;stable=[x+.5,world.heightAt(x,z)+1,z+.5];
  }
  const night=()=>time()%600>360;
  function walk(f,dt){
    const path=paths[f.i],end=path.length-1;
    // kunduzi markazga borib-keladi, kechasi uyida
    const goal=night()?0:((time()+f.i*17)%70<45?end:1);
    const k=Math.min(Math.floor(f.s),end-1),a=path[k],b=path[k+1],len=Math.hypot(b[0]-a[0],b[2]-a[2])||1;
    const near=f.g.position.distanceTo(player.pos)<2.2,step=near&&!night()?0:dt*1.3/len,old=f.s;
    f.s+=Math.max(-step,Math.min(step,goal-f.s));
    const i=Math.min(Math.floor(f.s),end-1),u=f.s-i,p=path[i],q=path[i+1];
    const x=p[0]+(q[0]-p[0])*u,z=p[2]+(q[2]-p[2])*u;
    const y=i?world.heightAt(Math.floor(x),Math.floor(z))+1:p[1]+(q[1]-p[1])*Math.min(1,u*1.5);
    const moving=Math.abs(f.s-old)>1e-5,dir=Math.sign(f.s-old)||1;
    f.g.position.set(x,y,z);
    f.g.rotation.y=moving?Math.atan2(-(q[0]-p[0])*dir,-(q[2]-p[2])*dir):near?Math.atan2(x-player.pos.x,z-player.pos.z):f.g.rotation.y;
    f.last=moving?f.last+dt*7:0;
    f.g.userData.limbs.forEach((l,n)=>l.rotation.x=moving?(n===0||n===3?1:-1)*Math.sin(f.last)*.6:0);
  }

  // ----- savdo va topshiriqlar -----
  const trade=v=>panel(`${nameOf(v)} savdogari`,()=>BIOME[v.biome].offers.map(([a,n,b,m])=>
    [`${n} ${I.name(a)} → ${m} ${I.name(b)}`,!free()&&I.count(a)<n?null:()=>{if(!free())I.take(a,n);I.stash(b,m);play('trade');}]));
  function elder(v){
    const key=v.x+','+v.z,list=BIOME[v.biome].quests;
    panel(`${nameOf(v)} oqsoqoli`,()=>{
      const q=save.quest[key]||={i:0,on:false,have:0},[type,what,n,reward]=list[q.i%list.length];
      const task=type==='olib'?`${n} ta ${I.name(what)} olib keling`:`${n} ta ${TYPES[what].name} yo‘qoting (kechasi chiqadi)`;
      if(!q.on)return [[`Topshiriq: ${task}. Mukofot: ${listText(reward)}`,null],['Qabul qilaman',()=>{q.on=true;q.have=0;keep();}]];
      const have=type==='olib'?Math.min(n,I.count(what)):q.have;
      return [[`${task} (${have}/${n})`,null],['Topshirish',have<n?null:()=>{
        if(type==='olib')I.take(what,n);give(reward);q.i++;q.on=false;keep();play('trade');toast('Rahmat! Mukofot: '+listText(reward));}]];
    });
  }
  function killed(type){
    load();let done=false;
    for(const [key,q] of Object.entries(save.quest)){
      if(!q.on)continue;const [x,z]=key.split(',').map(Number),v=villageAt(world,Math.floor(x/112),Math.floor(z/112));if(!v)continue;
      const list=BIOME[v.biome].quests,[kind,what,n]=list[q.i%list.length];
      if(kind==='ov'&&what===type&&q.have<n){q.have++;done=true;if(q.have===n)toast('Topshiriq bajarildi! Oqsoqolga boring.');}
    }
    if(done)keep();
  }

  // ----- tungi hujum -----
  let raid=null,wait=8;
  const ground=(x,z)=>world.surface(x,z)+1.1; // g'or ochilgan joyni ham hisobga oladi
  function attack(dt){
    if(raid){
      raid.foes=raid.foes.filter(m=>{if(m.dead){raid.kills++;return false;}return mobs.list.includes(m);});
      if(raid.foes.length)return;
      if(raid.kills>=raid.size){const prize=[[25,3],[26,3],[302,4]];give(prize);play('trade');toast('G‘alaba! Qishliqlar minnatdor: '+listText(prize));}
      else toast('Dushmanlar chekindi.');
      raid=null;return;
    }
    const day=Math.floor(time()/600),key=here&&here.x+','+here.z;
    if(!here||!night()||time()%600>520||save.raid[key]===day||!isAuthority()||free()){wait=8;return;}
    if((wait-=dt)>0)return;
    save.raid[key]=day;keep();
    raid={foes:[],kills:0,size:0};
    for(let i=0;i<5;i++){
      const a=i*1.26+Math.random(),x=here.x+Math.cos(a)*19,z=here.z+Math.sin(a)*19;
      const m=mobs.add(i%2?'orgimchak':'soya',x,ground(Math.floor(x),Math.floor(z)),z);m.goal={x:here.x+.5,z:here.z+.5};raid.foes.push(m);
    }
    raid.size=raid.foes.length;toast('⚔ Qishloqqa hujum! Dushmanlarni qaytaring!');play('monster');
  }

  // ----- biom bossi -----
  let boss=null,summoned=false;
  function summon(type){
    if(!isAuthority())return toast('Bossni xona egasi chaqiradi');
    if(mobs.list.some(m=>m.type===type))return toast('Boss allaqachon shu yerda!');
    // markazdan 13 blok narida, quruq va tekisroq joy
    const [x,z]=[[0,13],[13,0],[-13,0],[0,-13],[9,9],[-9,9]].map(([a,c])=>[here.x+a,here.z+c])
      .sort((p,q)=>Math.abs(world.surface(...p)-here.h)-Math.abs(world.surface(...q)-here.h))[0];
    boss=mobs.add(type,x+.5,ground(x,z),z+.5);summoned=false;
    toast(TYPES[type].name+' uyg‘ondi! Tayyorlaning!');play('monster');
  }
  function minions(){
    if(!boss||!mobs.list.includes(boss)||boss.dead){boss=null;return;}
    if(summoned||boss.hp>boss.T.hp/2||!isAuthority())return;
    summoned=true;const q=boss.body.pos;
    for(let i=0;i<3;i++){const m=mobs.add(boss.type==='changalorg'?'orgimchak':'soya',q.x+i-1,q.y+.5,q.z+1);m.keep=1;}
    toast(boss.T.name+' yordamchilarini chaqirdi!');
  }

  // ----- yer osti xazinasi -----
  let hinted='',guarded=new Set();
  function deep(){
    if(world.gen<4)return;
    const p=player.pos;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const d=dungeonAt(world,Math.floor(p.x/96)+i,Math.floor(p.z/96)+j);if(!d)continue;
      const key=d.x+','+d.z;
      if(Math.hypot(p.x-d.x-4-d.depth,p.z-d.z)<22&&hinted!==key&&p.y>d.h-4){hinted=key;toast('Yaqin atrofda qadimiy xaroba bor...');}
      if(Math.abs(p.x-d.x)<5&&Math.abs(p.z-d.z)<5&&p.y<d.y+5&&!guarded.has(key)&&isAuthority()&&!free()){
        guarded.add(key);
        for(const [a,c] of [[-3,-2],[-3,2]]){const m=mobs.add(a<0?'soya':'orgimchak',d.x+a+.5,d.y+1.1,d.z+c+.5);m.keep=1;m.cool=2.5;}
        toast('Xazina qo‘riqchilari uyg‘ondi!');play('monster');
      }
    }
  }

  // ----- ot -----
  const steed=horseModel();steed.visible=false;scene.add(steed);
  let riding=false,gallop=0,px=0,pz=0;
  const dismount=()=>{riding=false;player.boost=1;};
  function horseStep(dt,yaw){
    const p=player.pos,moved=Math.hypot(p.x-px,p.z-pz);px=p.x;pz=p.z;
    if(riding&&world.dim)dismount();
    if(riding){
      player.boost=2.3;
      // ot bir blok balandlikka o'zi sakraydi
      if(player.ground&&moved<.01&&(keys.KeyW||keys.stick))player.vy=8.2;
      steed.visible=true;steed.position.set(p.x,p.y-.42,p.z);steed.rotation.y=yaw;gallop+=Math.min(moved,1)*3;
    }else{
      steed.visible=!!stable&&!!here&&!world.dim;if(stable){steed.position.set(...stable);steed.rotation.y=2.4;}
    }
    for(const c of steed.children)if(c.userData.leg)c.rotation.x=riding&&moved>.002?Math.sin(gallop)*.7*c.userData.leg:0;
  }
  function horseButton(){
    if(world.dim)return show(ride);
    if(riding)return show(ride,'Otdan tushish',dismount);
    if(save.horse)return show(ride,'Otni minish',()=>{riding=true;});
    if(stable&&here&&steed.position.distanceTo(player.pos)<3.5)return show(ride,`Otni qo‘lga o‘rgatish (${HORSE_COST} bug‘doy)`,()=>{
      if(!free()){if(I.count(301)<HORSE_COST)return toast(`Otga ${HORSE_COST} ta bug‘doy kerak`);I.take(301,HORSE_COST);}
      save.horse=true;keep();riding=true;toast('Ot endi sizniki! Istalgan joyda minishingiz mumkin.');});
    show(ride);
  }

  // ----- ob-havo: cho'lda qum bo'roni, changalzorda momaqaldiroq -----
  const N=1400,pos=new Float32Array(N*3).map((_,i)=>i%3===1?Math.random()*12:(Math.random()-.5)*30);
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const dust=new THREE.Points(geo,new THREE.PointsMaterial({size:.09,transparent:true,opacity:.85}));dust.frustumCulled=false;dust.visible=false;scene.add(dust);
  let storm='',power=0,flash=0,next=4,check=0,biome='';
  const SAND=new THREE.Color(),GREY=new THREE.Color(),WHITE=new THREE.Color('#ffffff');
  function weather(dt,playing,light){
    const p=player.pos;
    if((check-=dt)<0){check=1;biome=world.dim?'':world.biome(Math.floor(p.x),Math.floor(p.z));}
    const on=Math.floor(time()/150)%3===1,want=!on?'':biome==='desert'?'sand':biome==='jungle'?'thunder':'';
    if(want&&want!==storm){storm=want;power=0;toast(want==='sand'?'Qum bo‘roni boshlandi!':'Momaqaldiroq!');}
    power=Math.max(0,Math.min(1,power+(want?dt:-dt)/4));
    if(world.dim)power=0;
    const [near,far]=fog();
    if(!power){if(storm){storm='';scene.fog.near=near;scene.fog.far=far;}dust.visible=false;return;}
    const sand=storm==='sand';
    dust.visible=playing;dust.material.color.set(sand?'#e8c884':'#9cc8ff');dust.position.set(p.x,p.y-3,p.z);
    for(let i=0;i<N*3;i+=3){
      pos[i]+=dt*(sand?14:2)*(.6+i%7/10);pos[i+1]-=dt*(sand?.6:18);
      if(pos[i]>15)pos[i]-=30;if(pos[i+1]<0)pos[i+1]+=12;
    }
    geo.attributes.position.needsUpdate=true;
    const target=sand?SAND.set('#d2ac6c').multiplyScalar(light):GREY.set('#3b4654').multiplyScalar(light);
    for(const c of [scene.fog.color,scene.background,sky.top.value,sky.bottom.value])c.lerp(target,power*.85);
    scene.fog.near=near+((sand?3:12)-near)*power;scene.fog.far=far+((sand?26:44)-far)*power;
    if(!sand&&playing){
      if((next-=dt)<0){next=4+Math.random()*9;flash=.35;play('thunder');}
      if((flash-=dt)>0&&(flash>.25||flash<.15))for(const c of [scene.fog.color,scene.background,sky.top.value,sky.bottom.value])c.lerp(WHITE,.75);
    }
  }

  let shown=0,inside='',tick=0;
  return {
    killed,weather,
    sandstorm:()=>storm==='sand'&&power>.2,
    marks(){load();return world.dim?[]:Object.values(save.seen).map(([x,z])=>[x,z,'#b06ae8','K']);},
    update(dt,playing,yaw){
      load();
      bar.style.display=playing?'flex':'none';
      if(!playing){banner.style.display='none';return;}
      const p=player.pos;
      if((tick-=dt)<0){
        tick=.5;let v=null;
        if(!world.dim&&world.gen>2)for(let i=-1;i<=1&&!v;i++)for(let j=-1;j<=1;j++){
          const q=villageAt(world,Math.floor(p.x/112)+i,Math.floor(p.z/112)+j);
          if(q&&Math.hypot(q.x-p.x,q.z-p.z)<(q===here?48:34)){v=q;break;}
        }
        if(v!==here)settle(v);
        const at=here&&Math.hypot(here.x-p.x,here.z-p.z)<24?here.x+','+here.z:'';
        if(at&&at!==inside){
          banner.textContent=`${nameOf(here)}\n${BIOME[here.biome].title}`;shown=4;
          save.seen[at]=[here.x,here.z];keep();
        }
        inside=at;deep();
      }
      banner.style.display=(shown-=dt)>0?'block':'none';
      if(here){for(const f of folk)walk(f,dt);}
      // yaqin odam bilan gaplashish
      const f=here&&folk.find(f=>f.g.position.distanceTo(p)<2.6);
      if(!f)show(talk);
      else if(f.i===0)show(talk,'Savdo',()=>trade(here));
      else if(f.i===1)show(talk,'Oqsoqol',()=>elder(here));
      else show(talk,'Salomlashish',()=>toast(night()?'Uxlash vaqti bo‘ldi...':`Assalomu alaykum! ${nameOf(here)}ga xush kelibsiz.`));
      const type=here&&BOSSES[here.biome];
      show(call,type&&Math.hypot(here.x-p.x,here.z-p.z)<8&&!mobs.list.some(m=>m.type===type)?TYPES[type].name+'ni chaqirish':'',()=>summon(type));
      horseStep(dt,yaw);horseButton();
      attack(dt);minions();
    }
  };
}
