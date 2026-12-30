// Meros: hunarmandchilik, bog', asalari, pillachilik, to'y, kurash, oshiq, karvon, ertak bosslari, xazina xaritasi
import * as THREE from './lib/three.module.js';
import {villageAt} from './biom_qishloq.js';
import {model} from './models3d.js';
import {wearSkin} from './sayohat.js';
import {makeScenes} from './toy.js';
import {TYPES} from './mobs.js';

// blok id -> [soniya, keyingi holat]; 'tree' = ko'chat daraxtga aylanadi
export const GROW={78:[40,79],79:[40,96],160:[90,'tree'],161:[90,'tree'],162:[90,'tree'],163:[90,'tree'],
  168:[80,164],169:[80,165],170:[80,166],171:[80,167],172:[90,173],175:[60,176]};
const FRUIT={164:[320,3],165:[324,2],166:[321,3],167:[325,3]};
const FOOD={320:[0,3],321:[0,3],322:[0,5],323:[0,5],324:[2,4],326:[8,2]};
const PIECES=4;

export function makeMeros({scene,world,player,I,mobs,net,send,toast,extras,isAuthority,timer,time,free,name,open,hud,sfx,fx,drop,heal,yaw,volume}){
  const sahna=makeScenes({scene,world,player,yaw,volume,sfx,toast});
  const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}};
  const keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
  let seed=null,S={};
  const state=()=>{if(seed!==world.seed){seed=world.seed;S=load('cubix-meros-'+seed,{});S.day||={};}return S;};
  const save=()=>keep('cubix-meros-'+seed,S);
  const day=()=>Math.floor(time()/600);
  const has=list=>free()||list.every(([id,n])=>I.count(id)>=n);
  const pay=list=>{if(!free())list.forEach(([id,n])=>I.take(id,n));};
  const need=list=>list.map(([id,n])=>`${n} ${I.name(id)}`).join(', ');

  // ----- oyna -----
  function menu(title,rows){
    const box=open(title);
    const draw=()=>box.replaceChildren(...rows().map(([text,act])=>{const b=document.createElement('button');b.textContent=text;b.disabled=!act;b.onclick=()=>{act();hud();if(box.isConnected&&b.isConnected)draw();};return b;}));
    draw();return box;
  }
  const close=()=>document.querySelector('#tclose').click();

  // ----- ekinlar -----
  const nearBlock=(x,y,z,r,ids,low=-1,high=1)=>{for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)for(let b=low;b<=high;b++)if(ids.includes(world.get(x+a,y+b,z+c)))return true;return false;};
  function speed(id,x,y,z){
    if(id===172)return nearBlock(x,y,z,4,[66,67,160,161,162,163,164,165,166,167])?1:0; // asalariga gul kerak
    if(id<=79||(id>=160&&id<=163))return nearBlock(x,y,z,4,[7,159],-2,0)?2:1;
    return 1;
  }
  function tree(kind,x,y,z){
    for(let dy=1;dy<=4;dy++)if(![0,6,168+kind,164+kind].includes(world.get(x,y+dy,z)))return false;
    for(let dy=0;dy<3;dy++)world.set(x,y+dy,z,5);
    for(let dy=2;dy<=4;dy++){const r=dy===4?1:2;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){
      if(Math.abs(a)===r&&Math.abs(c)===r)continue;if(dy<3&&!a&&!c)continue;
      if(world.get(x+a,y+dy,z+c))continue;
      const ripe=Math.random()<.3;world.set(x+a,y+dy,z+c,(ripe?164:168)+kind);if(!ripe)timer(x+a,y+dy,z+c);
    }}
    return true;
  }
  function ripen(id,x,y,z){
    const next=GROW[id][1];
    if(next==='tree'){if(!tree(id-160,x,y,z))timer(x,y,z);}
    else world.set(x,y,z,next);
  }
  // buzilganda nima tushadi (null = odatdagidek)
  function loot(id){
    if(FRUIT[id])return [[FRUIT[id][0],FRUIT[id][1]],...(Math.random()<.15?[[160+id-164,1]]:[])];
    if(id>=168&&id<=171)return Math.random()<.1?[[160+id-168,1]]:[];
    if(id===154)return [[310,3]];
    if(id===173)return [[172,1],[326,1]];
    if(id===175||id===176)return [[174,1]];
    if(id===6&&Math.random()<.04)return [[160+(Math.random()*4|0),1]];
    return null;
  }

  // ----- blok va buyumlarni ishlatish ("Qo'yish") -----
  function use(id,r){
    const b=r?.id,[x,y,z]=r?.hit??[];
    if(FRUIT[b]){const [item,n]=FRUIT[b];if(world.set(x,y,z,b+4)){I.stash(item,n);timer(x,y,z);sfx('pickup');}return true;}
    if(b===173){if(world.set(x,y,z,172)){I.stash(326,1);timer(x,y,z);sfx('pickup');toast('Asal oldingiz!');}return true;}
    if(b===172){toast(speed(172,x,y,z)?'Asalarilar ishlayapti, biroz kuting.':'Yaqinida gul yoki meva daraxti yo‘q.');return true;}
    if(b===174){
      if(!has([[325,4]]))toast('Qurtga 4 ta tut bargi kerak (tut daraxtidan).');
      else if(world.set(x,y,z,175)){pay([[325,4]]);timer(x,y,z);toast('Ipak qurtlari boqilyapti.');}
      return true;
    }
    if(b===175){toast('Qurtlar hali pilla o‘ramadi.');return true;}
    if(b===176){if(world.set(x,y,z,174)){I.stash(315,4);sfx('pickup');toast('4 ta pilla oldingiz!');}return true;}
    if(b===177){loom();return true;}
    if(FOOD[id]){heal(...FOOD[id]);if(!free())I.take(id,1);sfx('eat');return true;}
    if(id===318){wearSkin(5);keep('cubix-atlas',1);toast('Atlas chopon kiyildi! (V bilan ko‘ring)');return true;}
    if(id===319){horn();return true;}
    if(id===327){
      if(!has([[327,PIECES]]))toast(`Xarita ${PIECES} bo‘lakdan yig‘iladi. Bor: ${I.count(327)}.`);
      else{pay([[327,PIECES]]);I.stash(328,1);toast('Xazina xaritasi tayyor! Qo‘lga olib “Qo‘yish”ni bosing.');}
      return true;
    }
    if(id===328){mark();return true;}
    return false;
  }

  // ----- gilam dastgohi -----
  function loom(){
    const wool=()=>[30,31,32,33,34,35,36,37].find(w=>I.count(w)>=3);
    menu('To‘quv dastgohi: naqsh tanlang (3 jun → 3 gilam)',()=>[155,156,157,158].map(g=>
      [I.name(g),free()||wool()?()=>{const w=wool();if(!free())I.take(w,3);I.stash(g,3);sfx('craft');toast(I.name(g)+' to‘qildi!');}:null]));
  }

  // ----- xazina xaritasi -----
  function mark(){
    state();
    if(!S.gold){
      for(let t=0;t<40&&!S.gold;t++){
        const a=Math.random()*6.28,d=90+Math.random()*90,x=Math.floor(player.pos.x+Math.cos(a)*d),z=Math.floor(player.pos.z+Math.sin(a)*d);
        if(world.heightAt(x,z)>21)S.gold=[x,z];
      }
      if(!S.gold)return toast('Quruqlik topilmadi, boshqa joyda urinib ko‘ring.');
      save();
    }
    const [x,z]=S.gold;toast(`Xazina “X” bilan xaritada: ${Math.round(Math.hypot(x-player.pos.x,z-player.pos.z))} blok. O‘sha yerni qazing!`);
  }
  function broke([x,y,z]){
    state();if(world.dim||!S.gold||Math.hypot(x-S.gold[0],z-S.gold[1])>3)return;
    S.gold=null;save();I.take(328,1);
    for(const [id,n] of [[27,6],[26,12],[71,4],[317,2],[160,2],[161,2]])drop(id,n,x+.5,y+1.5,z+.5);
    fx.burst([x,y,z],'#ffd54a');sfx('trade');toast('XAZINA TOPILDI!');
  }

  // ----- ertak bosslari -----
  function horn(){
    state();
    if(world.dim)return toast('Karnay faqat asosiy dunyoda chalinadi.');
    if(!isAuthority())return toast('Bossni xona egasi chaqiradi.');
    if(mobs.list.some(m=>m.type==='dev'||m.type==='ajdarho'))return toast('Ertak maxluqi allaqachon shu yerda!');
    if(time()%600<=360&&!free())return toast('Dev faqat kechasi keladi.');
    const type=S.devDown?'ajdarho':'dev',a=Math.random()*6.28,x=player.pos.x+Math.cos(a)*14,z=player.pos.z+Math.sin(a)*14;
    mobs.add(type,x,Math.max(world.surface(Math.floor(x),Math.floor(z)),20)+2,z);sfx('monster');
    toast(type==='dev'?'Karnay sadosiga Dev keldi!':'Ajdarho uchib keldi!');
  }

  // ----- qishloq: to'y, kurash, oshiq, karvon -----
  const village=()=>{
    if(world.dim||world.gen<3)return null;const p=player.pos;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const v=villageAt(world,Math.floor(p.x/112)+i,Math.floor(p.z/112)+j);if(v&&Math.hypot(v.x-p.x,v.z-p.z)<24)return v;}
    return null;
  };
  const vkey=(what,v)=>what+v.x+','+v.z;

  const sparks=[];
  function firework(){
    const n=60,pos=new Float32Array(n*3),vel=Array.from({length:n},()=>new THREE.Vector3().randomDirection().multiplyScalar(3+Math.random()*3));
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const m=new THREE.Points(g,new THREE.PointsMaterial({color:new THREE.Color().setHSL(Math.random(),1,.6),size:.25,transparent:true}));
    const c=sahna.center()||player.pos;
    m.position.set(c.x+Math.random()*12-6,c.y+6+Math.random()*4,c.z+Math.random()*12-6);m.frustumCulled=false;scene.add(m);
    sparks.push({m,vel,t:0});
  }
  let party=0,boom=0;
  const WEDDING=[[301,10],[22,5],[312,1]];
  function wedding(v){
    state();
    menu('To‘y',()=>{
      const done=S.day[vkey('toy',v)]===day();
      return [[`Osh uchun: ${need(WEDDING)}`,null],[done?'Bugun to‘y bo‘lib o‘tdi':'To‘yni boshlash',done||!has(WEDDING)?null:()=>{
        pay(WEDDING);S.day[vkey('toy',v)]=day();save();party=45;boom=13;heal(20,20);
        I.stash(317,1);I.stash(160+(Math.random()*4|0),2);extras.money(20);close();sahna.wedding();toast('To‘y muborak! Sovg‘a: atlas mato, ko‘chatlar va 20 tanga.');}]];
    });
  }

  function kurash(v){
    state();
    sahna.kurash(()=>{
      if(S.day[vkey('kurash',v)]===day())return '(Mukofot kuniga bir marta)';
      S.day[vkey('kurash',v)]=day();save();extras.money(10);I.stash(327,1);
      if(isAuthority())mobs.add('qoy',player.pos.x+1.5,player.pos.y+.5,player.pos.z);
      hud();return 'Mukofot: qo‘chqor, 10 tanga va xarita bo‘lagi.';
    });
  }

  function oshiq(){
    const SIDES=[['Olchi',4,.15],['Tovva',3,.2],['Pukka',2,.35],['Chikka',1,.3]];
    const toss=()=>{let r=Math.random();return SIDES.find(s=>(r-=s[2])<0)??SIDES[3];};
    let mine=0,his=0,n=0;const log=[];
    menu('Oshiq o‘yini (3 marta otiladi)',()=>[...log.map(t=>[t,null]),
      [`Siz ${mine} : ${his} Raqib`,null],
      n<3?['Oshiq otish',()=>{const a=toss(),b=toss();mine+=a[1];his+=b[1];n++;log.push(`${n}) Siz: ${a[0]} +${a[1]} | Raqib: ${b[0]} +${b[1]}`);sfx('dig');
        if(n===3){log.push(mine>his?'Siz yutdingiz!':mine<his?'Raqib yutdi.':'Durang.');
          if(net.mode){send({t:'chat',name:name(),text:`Oshiqda ${mine} ochko to‘pladim. O‘tib ko‘ring!`});log.push('Natijangiz do‘stlarga yuborildi.');}}}]
      :['Yana o‘ynash',()=>{mine=his=n=0;log.length=0;}]]);
  }

  // ----- karvon -----
  const camel=model('tuya'),load_=new THREE.Mesh(new THREE.BoxGeometry(.9,.5,.7),new THREE.MeshBasicMaterial({color:'#b8322c'}));
  load_.position.set(0,1.75,.1);camel.add(load_);camel.visible=false;scene.add(camel);
  let bandits=[];
  function caravan(v){
    state();
    menu('Karvon',()=>{
      if(S.trip){const t=S.trip;return [[`Yuk yo‘lda. Manzilgacha ${Math.round(Math.hypot(t.x-player.pos.x,t.z-player.pos.z))} blok (xaritada “M”).`,null],['Karvonni bekor qilish',()=>{S.trip=null;save();clearBandits();}]];}
      const gx=Math.floor(v.x/112),gz=Math.floor(v.z/112),found=[];
      for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const q=villageAt(world,gx+i,gz+j);if(q&&(q.x!==v.x||q.z!==v.z))found.push([q,Math.hypot(q.x-v.x,q.z-v.z)]);}
      found.sort((a,b)=>a[1]-b[1]);
      if(!found.length)return [['Yaqinda boshqa qishloq yo‘q',null]];
      return [['Yuk: 8 bug‘doy + 2 ko‘za',null],...found.slice(0,3).map(([q,d])=>{const pay_=Math.round(d/5),cargo=[[301,8],[311,2]];
        return [`${Math.round(d)} blok naridagi qishloqqa → ${pay_} tanga`,has(cargo)?()=>{pay(cargo);S.trip={x:q.x,z:q.z,sx:v.x,sz:v.z,pay:pay_,raid:false};save();camel.position.copy(player.pos);close();toast('Karvon yo‘lga chiqdi! Xaritada “M” tomonga yuring.');}:null];})];
    });
  }
  const clearBandits=()=>{for(const m of bandits)if(mobs.list.includes(m))mobs.remove(m);bandits=[];};
  function travel(dt){
    state();const t=S.trip;camel.visible=!!t&&!world.dim;
    if(!t||world.dim)return;
    const p=player.pos,q=camel.position,dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz);
    if(d>30)q.set(p.x+2,p.y,p.z+2);
    else if(d>2.5){const s=Math.min(d-2.5,7*dt)/d;q.x+=dx*s;q.z+=dz*s;camel.rotation.y=Math.atan2(-dx,-dz);
      for(const c of camel.children)if(c.userData.leg)c.rotation.x=Math.sin(performance.now()/130)*.6*c.userData.leg;}
    const g=world.surface(Math.floor(q.x),Math.floor(q.z))+1;q.y+=(Math.max(g,19)-q.y)*Math.min(1,dt*8);
    const left=Math.hypot(t.x-p.x,t.z-p.z),total=Math.hypot(t.x-t.sx,t.z-t.sz);
    if(!t.raid&&left<total/2&&isAuthority()&&!free()){
      t.raid=true;save();
      for(let i=0;i<3;i++){const a=i*2.1+Math.random(),x=p.x+Math.cos(a)*9,z=p.z+Math.sin(a)*9;bandits.push(mobs.add('qaroqchi',x,world.surface(Math.floor(x),Math.floor(z))+1.2,z));}
      sfx('monster');toast('Qaroqchilar hujum qildi!');
    }
    bandits=bandits.filter(m=>!m.dead&&mobs.list.includes(m));
    if(left<16){
      if(bandits.some(m=>m.body.pos.x!==undefined&&Math.hypot(m.body.pos.x-p.x,m.body.pos.z-p.z)<20))return;
      extras.money(t.pay);I.stash(327,1);S.trip=null;save();sfx('trade');toast(`Karvon yetib keldi! +${t.pay} tanga va xarita bo‘lagi.`);
    }
  }

  // ----- qo'llanma va ko'chat do'koni -----
  const HELP=['Loy: suv bo‘yida. 4–5 loy → xom ko‘za/lagan → pechkada pishiring',
    'Gilam: 3 tayoq + 2 taxta = dastgoh; 3 jun = 3 gilam',
    'Bog‘: ko‘chatni chimga eking. Suv/ariq yaqinida 2 barobar tez',
    'Ariq: 5 tosh (U shaklida)',
    'Asalari: 5 taxta + bug‘doy. Yoniga gul kerak',
    'Pillaxona: 3 taxta + 2 tayoq. 4 tut bargi → 4 pilla → ipak → atlas',
    'Karnay: 2 temir + 1 oltin (kechasi chaling: Dev, keyin Ajdarho)',
    'Xarita: 4 bo‘lak (qaroqchi, sandiq, kurash, karvon)',
    'To‘y, kurash, karvon: qishloq ichida tugma chiqadi'];
  const help=()=>menu('Hunar qo‘llanmasi va ko‘chatlar',()=>[...HELP.map(t=>[t,null]),
    ...[160,161,162,163].map(id=>[`${I.name(id)} ×1 — ${free()?'bepul':'3 bug‘doy'}`,has([[301,3]])?()=>{pay([[301,3]]);I.stash(id,1);sfx('trade');}:null])]);
  extras.button('Hunar [H]',help);
  extras.button('Oshiq [O]',oshiq);

  // ----- qishloqdagi tugmalar -----
  const bar=document.body.appendChild(document.createElement('div'));bar.id='qishloqbar';
  bar.style.cssText='position:fixed;left:50%;bottom:calc(158px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:6;display:none;gap:6px';
  let here=null,check=0;
  // kompyuterda sichqoncha qulflangan bo'ladi, shuning uchun har birining harfi bor
  const fine=matchMedia('(pointer:fine)').matches,keys={};
  for(const [text,f,key] of [['To‘y',wedding,'J'],['Kurash',kurash,'K'],['Karvon',caravan,'L']]){
    const b=bar.appendChild(document.createElement('button'));b.textContent=fine?`${text} [${key}]`:text;keys['Key'+key]=()=>here&&f(here);
    b.style.cssText='background:#241a15e6;color:#ffeccb;border:2px solid #c99a4b;border-radius:10px;font:700 14px system-ui,sans-serif;padding:11px 16px';
    b.onclick=()=>{b.blur();if(here)f(here);};
  }

  keys.KeyH=help;keys.KeyO=oshiq;
  addEventListener('keydown',e=>{if(!e.repeat&&e.target.tagName!=='INPUT'&&playing_&&keys[e.code])keys[e.code]();});
  let playing_=false;

  return {
    speed,ripen,loot,use,broke,
    camera:cam=>sahna.camera(cam),
    busy:()=>!!sahna.type,
    marks(){state();if(world.dim)return [];return [...(S.gold?[[...S.gold,'#ff3030','X']]:[]),...(S.trip?[[S.trip.x,S.trip.z,'#ffffff','M']]:[])];},
    update(dt,playing){
      playing_=playing;state();
      if((check-=dt)<0){check=.5;here=playing?village():null;}
      bar.style.display=playing&&here&&!sahna.type?'flex':'none';
      // ajdar/dev yengilganini eslab qolamiz
      if(mobs.list.some(m=>m.type==='dev'&&m.dead&&!S.devDown)){S.devDown=true;save();}
      sahna.update(dt,playing);
      if(sahna.type!=='toy')party=0;
      if(party>0){party-=dt;if((boom-=dt)<0){boom=1.1;firework();sfx('pickup');}}
      for(let i=sparks.length-1;i>=0;i--){
        const s=sparks[i],a=s.m.geometry.attributes.position;s.t+=dt;
        s.vel.forEach((v,k)=>{v.y-=4*dt;a.setXYZ(k,a.getX(k)+v.x*dt,a.getY(k)+v.y*dt,a.getZ(k)+v.z*dt);});a.needsUpdate=true;s.m.material.opacity=1-s.t/1.6;
        if(s.t>1.6){scene.remove(s.m);s.m.geometry.dispose();s.m.material.dispose();sparks.splice(i,1);}
      }
      if(playing||net.mode)travel(dt);
    }
  };
}
