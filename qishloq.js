// Qishloq odamlari, somsa va palov
import * as THREE from './lib/three.module.js';
import {makePerson} from './toy.js';
const WHEAT=301,MELON=305,COTTON=11,STONE=3;
function tag(text){
  const c=document.createElement('canvas');c.width=256;c.height=56;const g=c.getContext('2d');
  g.fillStyle='#241a15cc';g.fillRect(0,0,256,56);g.fillStyle='#ffd98a';g.font='bold 30px system-ui';g.textAlign='center';g.fillText(text,128,39);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(1.6,.35,1);s.position.y=2.25;return s;
}
export function makePeople({scene,world,player,I,toast,eat}){
  const count=id=>I.slots.reduce((a,s)=>a+(s?.id===id?s.n:0),0);
  const take=(id,n)=>{I.slots.forEach((s,i)=>{if(s?.id!==id||!n)return;const d=Math.min(n,s.n);s.n-=d;n-=d;if(!s.n)I.slots[i]=null;});};
  // [kerakli, soni] → amal
  const trade=(need,done,fail)=>{if(need.some(([id,n])=>count(id)<n))return toast(fail);need.forEach(([id,n])=>take(id,n));done();eat(0);};
  let data=null,npcs=[],met=false;
  try{data=JSON.parse(localStorage.getItem('cubix-npc'));met=!!localStorage.getItem('cubix-met');}catch{}
  function place(list){
    npcs.forEach(n=>scene.remove(n.g));npcs=[];data=list;
    try{localStorage.setItem('cubix-npc',JSON.stringify(list));}catch{}
    list?.slice(0,2).forEach(([x,y,z],i)=>{const g=makePerson(i?'erkak':'ayol0','#5a3a7a');g.add(tag(i?'Savdogar':'Choyxonachi'));g.position.set(x+.5,y,z+.5);scene.add(g);npcs.push({g,i});});
  }
  place(data);
  const near=()=>{
    if(world.dim)return null;const p=player.pos;
    const n=npcs.find(n=>n.g.position.distanceTo(p)<3);
    if(n)return n.i?{label:'Savdo',act:()=>trade([[STONE,5]],()=>{I.stash(WHEAT,4);toast('Savdogar: 4 ta bug‘doy oling!');},'Savdogar: 5 ta tosh olib keling, 4 bug‘doy beraman.')}
      :{label:'Gaplashish',act:()=>{
        if(!met){met=true;try{localStorage.setItem('cubix-met','1');}catch{}I.stash(WHEAT,5);I.stash(MELON,1);return toast('Xush kelibsiz! Mana 5 bug‘doy va qovun. Tandirda pishiring.');}
        trade([[COTTON,10]],()=>{I.stash(WHEAT,6);I.stash(MELON,2);toast('Rahmat! Mukofotingizni oling.');},'Choyxonachi: paxtazordan 10 ta paxta terib keling.');}};
    const x=Math.floor(p.x),y=Math.floor(p.y),z=Math.floor(p.z);
    for(let a=-2;a<=2;a++)for(let b=-1;b<=2;b++)for(let c=-2;c<=2;c++)if(world.get(x+a,y+b,z+c)===49){
      const palov=count(WHEAT)>=3&&count(MELON)>=1;
      return palov?{label:'Palov pishirish',act:()=>trade([[WHEAT,3],[MELON,1]],()=>{eat(20);toast('Palov tayyor! Qorningiz to‘ydi.');},'')}
        :{label:'Somsa pishirish',act:()=>trade([[WHEAT,2]],()=>{eat(8);toast('Issiq somsa yedingiz!');},'Somsaga 2, palovga 3 bug‘doy va 1 qovun kerak.')};
    }
    return null;
  };
  return {place,near,site:()=>data?.[2]??null,face(){for(const {g} of npcs)g.rotation.y=Math.atan2(g.position.x-player.pos.x,g.position.z-player.pos.z);}};
}
