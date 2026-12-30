// Mod tizimi. Mod — `export default function(cubix){...}` ko'rinishidagi .js fayl.
import {addItem,stash} from './items.js';
import {TYPES} from './mobs.js';
import * as THREE from './lib/three.module.js';
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}};
const uses={},ticks=[],breaks=[],known=read('cubix-moditems',{});
let game=null;
// mod o'chirilsa ham saqlangan buyumlar o'yinni buzmasin
for(const d of Object.values(known))addItem(d);
const api={
  addItem(d){addItem(d);known[d.id]={id:d.id,name:d.name,color:d.color};localStorage.setItem('cubix-moditems',JSON.stringify(known));},
  onUse(id,fn){uses[id]=fn;},
  onTick(fn){ticks.push(fn);},
  onBreak(fn){breaks.push(fn);},
  // boxes: [eni, bo'yi, qalinligi, x, y, z, rang, oyoq(1 yoki -1)]
  addMob({id,name,boxes,hp=10,damage=0,height=1,drops=[]}){
    const make=()=>{const g=new THREE.Group();for(const [w,h,d,x,y,z,c,leg] of boxes){
      const geo=new THREE.BoxGeometry(w,h,d);if(leg)geo.translate(0,-h/2,0);
      const o=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c}));o.position.set(x,leg?y+h/2:y,z);if(leg)o.userData.leg=leg;g.add(o);}return g;};
    TYPES['mod_'+id]={name,dim:0,hp,h:height,dmg:damage,bad:damage>0?1:0,special:1,drops,make};
  },
  spawn(id){
    if(!game||!game.host()||game.world.dim)return false;
    const p=game.player.pos,x=p.x+3,z=p.z+3;game.mobs.add('mod_'+id,x,game.world.heightAt(Math.floor(x),Math.floor(z))+1.2,z);return true;
  },
  give:(id,n=1)=>{stash(id,n);game?.hud();},
  toast:t=>game?.toast(t),
  get game(){return game;}
};
const mods=read('cubix-mods',[]),errors=[];
for(const m of mods.filter(m=>!m.off)){
  const url=URL.createObjectURL(new Blob([m.code],{type:'text/javascript'}));
  try{await (await import(url)).default(api);}catch(e){errors.push(m.name+': '+e.message);}
  URL.revokeObjectURL(url);
}
export function useMod(id){
  if(!uses[id])return false;
  try{uses[id](game);}catch(e){game.toast('Mod xatosi: '+e.message);}
  return true;
}
export function brokeMods(info){for(const f of breaks)try{f(game,info);}catch(e){console.error(e);}}
export function tickMods(dt){for(const f of ticks)try{f(dt,game);}catch(e){console.error(e);ticks.splice(ticks.indexOf(f),1);game.toast('Mod to‘xtatildi: '+e.message);}}
export function startMods(g){
  game=g;
  const save=()=>{localStorage.setItem('cubix-mods',JSON.stringify(mods));location.reload();};
  const file=Object.assign(document.createElement('input'),{type:'file',accept:'.js',hidden:true});
  const el=(tag,props)=>Object.assign(document.createElement(tag),props);
  const win=el('div',{});win.style.cssText='position:fixed;inset:0;z-index:50;background:#000c;display:none;align-items:center;justify-content:center';
  const box=el('div',{});box.style.cssText='background:#c6c6c6;color:#222;padding:14px;border-radius:8px;width:min(360px,92vw);max-height:90vh;overflow:auto';
  win.append(box);document.body.append(win,file);
  function draw(){
    box.replaceChildren(el('h2',{textContent:'🧩 Modlar'}));
    mods.forEach((m,i)=>{const row=el('div',{});row.style.cssText='display:flex;gap:6px;align-items:center;margin:6px 0';
      const name=el('span',{textContent:m.name});name.style.flex='1';
      row.append(name,el('button',{textContent:m.off?'O‘chiq':'Yoqilgan',onclick:()=>{m.off=!m.off;save();}}),
        el('button',{textContent:'✕',onclick:()=>{if(confirm(m.name+' o‘chirilsinmi?')){mods.splice(i,1);save();}}}));box.append(row);});
    if(!mods.length)box.append(el('p',{textContent:'Hali mod yo‘q. Pastdan tayyorini tanlang.'}));
    for(const n of ['teleport','chaqmoq','boss','dinozavr','daraxtkes'])if(!mods.some(m=>m.name===n+'.js'))
      box.append(el('button',{textContent:'⬇ '+n,onclick:async()=>{const r=await fetch('mods/'+n+'.js');if(!r.ok)return g.toast('Fayl topilmadi');mods.push({name:n+'.js',code:await r.text()});save();}}),' ');
    box.append(el('br',{}),el('button',{textContent:'+ Mod qo‘shish',onclick:()=>file.click()}),' ',el('button',{textContent:'Yopish',onclick:()=>win.style.display='none'}));
  }
  file.onchange=async()=>{
    const f=file.files[0];if(!f||!confirm('Mod o‘yin ma’lumotlariga to‘liq kira oladi. Faqat ishonchli modni yuklang. Davom etasizmi?'))return;
    const i=mods.findIndex(m=>m.name===f.name);if(i>=0)mods.splice(i,1);mods.push({name:f.name,code:await f.text()});save();};
  document.querySelector('#mode').after(el('button',{textContent:'🧩 Modlar',onclick:()=>{draw();win.style.display='flex';}}));
  if(errors.length)g.toast('Mod yuklanmadi — '+errors.join('; '));
}
