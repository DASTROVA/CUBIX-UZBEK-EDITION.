// Qo'shimchalar: topshiriqlar, chat, yomg'ir/qor, musiqa, engashish tugmasi
import {makePeople} from './qishloq.js';
import {makeTrip,dress} from './sayohat.js';
import {makeLife} from './hayot.js';
import {makeVillage} from './village.js';
import {makeAdventure} from './sarguzasht.js';
import * as THREE from './lib/three.module.js';
const QUESTS=[ // [matn, sanash(I), kerak, mukofot id, soni]
  ['Daraxtdan taxta yasang',I=>I.n(8),8,304,3],
  ['Verstak yasang',I=>I.n(22),1,302,4],
  ['Tosh qazing',I=>I.n(3),16,305,4],
  ['Tayoq yasang',I=>I.n(25),8,303,2],
  ['Mob ovlang',(I,k)=>k,5,303,8]
];
export function makeExtras({scene,world,player,I,keys,net,send,toast,name,eat,mobs,others,isAuthority,human,night,freeze,save:saveWorld,time,panel,fog,sky,free,moreMarks}){
  const $=s=>document.querySelector(s),el=(tag,css,parent=document.body)=>{const e=parent.appendChild(document.createElement(tag));e.style.cssText=css;return e;};
  let q=0,kills=0;try{[q,kills]=JSON.parse(localStorage.getItem('cubix-quest'))??[0,0];}catch{}
  const save=()=>{try{localStorage.setItem('cubix-quest',JSON.stringify([q,kills]));}catch{}};
  const box='background:#241a15e6;color:#ffeccb;border:2px solid #c99a4b;border-radius:10px;font:700 11px system-ui,sans-serif;';
  const ui=el('div','position:fixed;left:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:5;width:170px;display:none');
  const quest=el('div',box+'padding:4px 7px',ui),row=el('div','display:flex;gap:4px;margin-top:4px',ui),log=el('div','margin-top:4px;font:700 12px system-ui;color:#fff;text-shadow:0 1px 3px #000',ui);
  const btn=(t,f)=>{const b=el('button',box+'padding:5px 7px',row);b.textContent=t;b.onclick=e=>{e.preventDefault();b.blur();f(b);};return b;};
  // chat
  const show=(who,text)=>{const d=el('div','',log);d.textContent=who+': '+text;while(log.children.length>5)log.firstChild.remove();setTimeout(()=>d.remove(),15000);};
  const input=el('input',box+'display:none;width:100%;box-sizing:border-box;padding:8px;margin-top:4px',ui);input.maxLength=80;input.placeholder='Xabar, keyin Enter';
  const chat=()=>{if(!net.mode)return toast('Chat do‘stlar bilan o‘ynaganda ishlaydi');document.exitPointerLock?.();input.style.display='block';input.focus();};
  input.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const text=input.value.trim();if(text){send({t:'chat',name:name(),text});show(name(),text);}}if(e.key==='Enter'||e.key==='Escape'){input.value='';input.style.display='none';input.blur();}};
  input.onkeyup=e=>e.stopPropagation();
  btn('Chat',chat);addEventListener('keydown',e=>{if(e.code==='KeyT'&&ui.style.display!=='none'){e.preventDefault();chat();}});
  const old=net.on;net.on=m=>{if(m.t==='chat')show(String(m.name).slice(0,14),String(m.text).slice(0,80));else old(m);};
  // musiqa
  let ac,tune;
  btn('♪',b=>{if(tune){clearInterval(tune);tune=0;b.style.opacity=1;return;}
    ac??=new AudioContext();ac.resume();b.style.opacity=.6;const S=[262,294,330,392,440,523];let i=2;
    tune=setInterval(()=>{if(document.hidden)return;i=Math.max(0,Math.min(5,i+(Math.random()*5|0)-2));const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.value=S[i];g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.05,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.5);},700);});
  if(matchMedia('(pointer:coarse)').matches)btn('Engash',b=>{keys.KeyC=!keys.KeyC;b.style.background=keys.KeyC?'#9c4f1c':'#241a15e6';});
  const people=makePeople({scene,world,player,I,toast,eat});let face=0,action=null,look=0;
  const village=makeVillage(world,toast,list=>{people.place(list);if(net.mode)send({t:'npc',list});});
  const prev=net.on;net.on=m=>{if(m.t==='npc'){if(Array.isArray(m.list))people.place(m.list.slice(0,3));}else prev(m);};
  row.style.flexWrap='wrap';
  const act=btn('',()=>action?.act()),back=btn('Qaytarish',()=>village.undo());act.style.display=back.style.display='none';
  btn('Qishloq',()=>village.ask(player.pos,face));
  const adventure=makeAdventure({scene,world,player,I,mobs,keys,toast,isAuthority,time,panel,fog,sky,free});
  const trip=makeTrip({marks:()=>[...adventure.marks(),...moreMarks()],scene,world,player,mobs,others,isAuthority,net,send,toast,human,btn,site:people.site,night});
  const prev2=net.on;net.on=m=>{if(m.t==='skin'){const o=others[m.from];if(o?.h&&Number.isInteger(m.i)&&m.i>=0&&m.i<6)dress(o.h,m.i);}else prev2(m);};
  // ekran to'lmasligi uchun: kerakli paytdagi tugmalar ko'rinadi, qolganlari "Yana" ostida
  const main=el('div','display:flex;gap:4px;margin-top:4px;flex-wrap:wrap',ui);ui.insertBefore(main,row);
  const more=el('button',box+'padding:5px 7px',main);more.textContent='☰ Yana';row.style.display='none';
  more.onclick=()=>{more.blur();row.style.display=row.style.display==='none'?'flex':'none';};
  main.append(act,trip.ride,...[...row.children].filter(b=>b.textContent==='Chat'||b.textContent==='Engash'));
  const life=makeLife({scene,world,player,I,mobs,isAuthority,net,toast,eat,btn,main,el,box,site:people.site,freeze,save:saveWorld});
  // yog'ingarchilik: hamma o'yinchida bir vaqtda (soat bo'yicha)
  const N=500,pos=new Float32Array(N*3).map((_,i)=>i%3===1?Math.random()*14:(Math.random()-.5)*28);
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const rain=new THREE.Points(geo,new THREE.PointsMaterial({color:'#9cc8ff',size:.09,transparent:true,opacity:.8}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
  let tick=0,biome='';
  return {
    kill(type){kills++;save();adventure.killed(type);},
    money:v=>life.money(v),goal:k=>life.goal(k),button:btn,
    weather:adventure.weather,sandstorm:adventure.sandstorm,
    update(dt,playing,yaw){
      face=yaw;adventure.update(dt,playing,yaw);village.update();trip.update(dt,playing,yaw);life(dt,playing,yaw);people.face();
      back.style.display=village.canUndo?'':'none';
      look-=dt;if(look<0){look=.4;action=people.near();act.style.display=action?'':'none';if(action)act.textContent=action.label;}
      ui.style.display=playing?'block':'none';
      const p=player.pos;tick-=dt;
      if(tick<0){tick=1;biome=world.biome(Math.floor(p.x),Math.floor(p.z));
        const Q=QUESTS[q],count={n:id=>I.slots.reduce((a,s)=>a+(s?.id===id?s.n:0),0)};
        if(!Q)quest.textContent='Barcha topshiriqlar bajarildi!';
        else{const have=Math.min(Q[2],Q[1](count,kills));quest.textContent=`Topshiriq ${q+1}/${QUESTS.length}: ${Q[0]} (${have}/${Q[2]})`;
          if(playing&&have>=Q[2]){I.stash(Q[3],Q[4]);q++;kills=0;save();toast('Topshiriq bajarildi! Mukofot inventarda.');}}
      }
      rain.visible=playing&&!world.dim&&biome!=='desert'&&Math.floor(Date.now()/180000)%3===2;
      if(!rain.visible)return;
      const snow=biome==='snow';rain.material.color.set(snow?'#ffffff':'#9cc8ff');
      for(let i=1;i<N*3;i+=3){pos[i]-=dt*(snow?2:14);if(pos[i]<0)pos[i]+=14;}
      geo.attributes.position.needsUpdate=true;rain.position.set(p.x,p.y-3,p.z);
    }
  };
}
