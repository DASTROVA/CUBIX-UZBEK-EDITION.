// Xarita, uy belgisi, skin, tuya va tungi himoya
import * as THREE from './lib/three.module.js';
import {EXTRA} from './extra_models.js';
import {TYPES} from './mobs.js';
import {makeHuman} from './model.js';
const SKINS=[null,['#ffffff','#2e5fb0'],['#1d1d1d','#2e8b57'],['#2e8b57','#b3242c'],['#b3242c','#6a3fa0'],['#f2c522','#d63a7a']];
const geo={};
function mesh(name,color='#ffffff'){
  if(!geo[name]){const g=geo[name]=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(EXTRA[name].p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(EXTRA[name].c,3));}
  return new THREE.Mesh(geo[name],new THREE.MeshBasicMaterial({vertexColors:true,color,side:THREE.DoubleSide}));
}
let skin=0;try{skin=(+localStorage.getItem('cubix-skin')||0)%SKINS.length;}catch{}
export const mySkin=()=>skin;
export const wearSkin=i=>{skin=i;try{localStorage.setItem('cubix-skin',i);}catch{}};
const ATLAS=SKINS.length-1,hasAtlas=()=>{try{return !!localStorage.getItem('cubix-atlas');}catch{return false;}};
export function dress(h,i){
  if(h.userData.skin===i)return;h.userData.skin=i;h.userData.cloth?.forEach(m=>h.remove(m));
  const s=SKINS[i];h.userData.cloth=s?[mesh('doppi',s[0]),mesh('chopon',s[1])]:[];h.userData.cloth.forEach(m=>h.add(m));
}
export function makeTrip({scene,world,player,mobs,others,isAuthority,net,send,toast,human,btn,site,night,marks}){
  const map=document.body.appendChild(document.createElement('canvas'));map.width=map.height=96;
  map.style.cssText='position:fixed;right:8px;top:calc(60px + env(safe-area-inset-top,0px));width:104px;height:104px;z-index:4;pointer-events:none;border:2px solid #c99a4b;border-radius:10px;opacity:.85;display:none';
  const g=map.getContext('2d');let show=true,home=null;try{home=JSON.parse(localStorage.getItem('cubix-home'));}catch{}
  const colors={1:'#5aa83a',2:'#8a5a36',3:'#888e94',4:'#e0cb8a',6:'#2f7a2a',7:'#2b8fd0',9:'#f4f8ff',11:'#ffffff',43:'#2e5fb0',46:'#b0503a',63:'#ff6a10',69:'#ee9cc2'};
  btn('Xarita',()=>show=!show);
  btn('Uy',()=>{const p=player.pos;home={x:p.x,z:p.z};try{localStorage.setItem('cubix-home',JSON.stringify(home));}catch{}toast('Uy shu yerda deb belgilandi');});
  btn('Skin',()=>{skin=(skin+1)%(hasAtlas()?SKINS.length:ATLAS);try{localStorage.setItem('cubix-skin',skin);}catch{}toast(skin?'Do‘ppi va chopon: '+skin:'Oddiy kiyim');});
  // tuya
  const camel=mesh('camel');scene.add(camel);let riding=false;
  const ride=btn('Tuya minish',()=>{riding=!riding;player.boost=riding?1.8:1;});
  // tungi himoya
  let wave=0,foes=[],pause=0;
  btn('Himoya',()=>{
    if(world.dim||!isAuthority())return toast('Himoyani asosiy dunyoda xona egasi boshlaydi');
    if(wave)return;wave=1;pause=3;foes=[];night();toast('Tun tushdi! 3 ta to‘lqinga tayyorlaning.');
  });
  const bad=Object.keys(TYPES).filter(k=>TYPES[k].bad&&!TYPES[k].dim&&!TYPES[k].boss&&!TYPES[k].special);
  function ground(x,z){let y=46;while(y>1&&!world.get(x,y,z))y--;return y+1;}
  let tick=0,sync=0,base=null;
  return {
    ride,
    update(dt,playing,yaw){
      dress(human,skin);
      sync-=dt;if(net.mode&&sync<0){sync=3;send({t:'skin',i:skin});}
      // tuya
      const c=site(),p=player.pos,close=c&&!world.dim&&Math.hypot(c[0]-p.x,c[2]-p.z)<4;
      if(riding&&world.dim){riding=false;player.boost=1;}
      camel.visible=!world.dim&&(riding||!!c);
      if(riding){camel.position.set(p.x,p.y-.35,p.z);camel.rotation.y=yaw;}else if(c)camel.position.set(c[0]+.5,c[1],c[2]+.5);
      ride.style.display=riding||close?'':'none';ride.textContent=riding?'Tuyadan tushish':'Tuya minish';
      // to'lqinlar
      if(wave){
        foes=foes.filter(m=>mobs.list.includes(m));
        if(!foes.length){pause-=dt;if(pause<0){
          if(wave>3){wave=0;toast('G‘alaba! Qishloq himoya qilindi.');}
          else{for(let i=0;i<wave+2;i++){const a=Math.random()*6.3,x=Math.floor(p.x+Math.cos(a)*11),z=Math.floor(p.z+Math.sin(a)*11);const m=mobs.add(bad[i%bad.length],x+.5,ground(x,z),z+.5);if(m)foes.push(m);}
            toast(wave+'-to‘lqin!');wave++;pause=5;}
        }}
      }
      // xarita
      map.style.display=playing&&show?'block':'none';tick-=dt;
      if(!playing||!show||tick>0)return;tick=.5;
      const px=Math.floor(p.x),pz=Math.floor(p.z),k=base?.join()===[world.dim,px>>2,pz>>2].join();
      if(!k){base=[world.dim,px>>2,pz>>2];this.img=document.createElement('canvas');this.img.width=this.img.height=40;this.at=[(px>>2)*4-40,(pz>>2)*4-40];
        const t=this.img.getContext('2d');for(let i=0;i<40;i++)for(let j=0;j<40;j++){const x=this.at[0]+i*2,z=this.at[1]+j*2,id=world.get(x,ground(x,z)-1,z);t.fillStyle=colors[id]??'#6d7a5a';t.fillRect(i,j,1,1);}}
      g.imageSmoothingEnabled=false;g.fillStyle='#222';g.fillRect(0,0,96,96);
      const S=1.2,sx=x=>48+(x-p.x)*S,sz=z=>48+(z-p.z)*S;
      g.drawImage(this.img,sx(this.at[0]),sz(this.at[1]),80*S,80*S);
      const dot=(x,z,col,label)=>{const X=Math.max(6,Math.min(90,sx(x))),Z=Math.max(6,Math.min(90,sz(z)));g.fillStyle=col;g.beginPath();g.arc(X,Z,4.5,0,7);g.fill();g.fillStyle='#000';g.font='bold 7px sans-serif';g.textAlign='center';g.fillText(label,X,Z+2.5);};
      if(!world.dim){if(c)dot(c[0],c[2],'#ffd54a','Q');if(home)dot(home.x,home.z,'#ff7a5a','U');for(const m of marks?.()??[])dot(...m);}
      for(const o of Object.values(others))if(o.d===world.dim)dot(o.g.position.x,o.g.position.z,'#4ee6e0','D');
      g.save();g.translate(48,48);g.rotate(-yaw);g.fillStyle='#fff';g.strokeStyle='#000';g.beginPath();g.moveTo(0,-7);g.lineTo(4.5,5);g.lineTo(-4.5,5);g.closePath();g.fill();g.stroke();g.restore();
    }
  };
}
