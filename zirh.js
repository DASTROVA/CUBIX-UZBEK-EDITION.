// Zirhning 3D ko'rinishi: har turga o'z rangi, bezagi va shakli
import * as THREE from './lib/three.module.js';
// [asosiy, bezak, tosh]
const LOOK={0:['#9b5f34','#5e3517','#d9a63c'],2:['#dfe3e8','#8b939e','#3d6fd1'],3:['#f6d33c','#b8860b','#e0313f'],4:['#4ee6e0','#1b8f99','#ffffff'],
5:['#ff2d62','#8c0f36','#ffd1dd'],6:['#3a2b2b','#ff6a00','#ffd000'],7:['#2b2f6b','#fff27a','#57e6ff']};
// [zirh qismi, qaysi tana, eni, bo'yi, qalinligi, x, y, z, rang, eng past tur, faqat shu tur]
const PARTS=[
 [0,-1,.56,.07,.56,0,1.75,0,1,0],[0,-1,.1,.14,.4,0,1.97,0,1,2],[0,-1,.1,.08,.03,0,1.84,-.28,2,2],
 [0,-1,.09,.26,.09,-.3,1.98,0,1,6,6],[0,-1,.09,.26,.09,.3,1.98,0,1,6,6],[0,-1,.7,.04,.7,0,2.14,0,2,7,7],
 [1,-1,.6,.09,.38,0,.76,0,1,0],[1,-1,.18,.18,.04,0,1.14,-.19,2,2],[1,-1,.3,.14,.42,-.38,1.32,0,1,2],[1,-1,.3,.14,.42,.38,1.32,0,1,2],
 [1,-1,.08,.18,.08,-.44,1.48,0,2,6],[1,-1,.08,.18,.08,.44,1.48,0,2,6],[1,-1,.52,.78,.05,0,.92,.22,1,5],
 [2,2,.2,.12,.05,0,-.3,-.16,1,2],[2,3,.2,.12,.05,0,-.3,-.16,1,2],
 [1,0,.3,.18,.3,0,-.5,0,1,2],[1,1,.3,.18,.3,0,-.5,0,1,2],[1,-1,.1,.5,.04,0,1.05,.19,1,2],
 [3,2,.3,.04,.38,0,-.72,-.03,2,2],[3,3,.3,.04,.38,0,-.72,-.03,2,2],[3,2,.3,.08,.36,0,-.66,-.03,1,0],[3,3,.3,.08,.36,0,-.66,-.03,1,0]];
export function wearLook(h,armor,tier){
  const u=h.userData;
  u.deco||=PARTS.map(([k,l,w,ht,d,x,y,z])=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,ht,d),new THREE.MeshBasicMaterial());
    o.position.set(x,y,z);(l<0?h:u.limbs[l]).add(o);return o;});
  const look=k=>armor[k]&&LOOK[tier(armor[k].id)];
  u.wear.forEach((w,k)=>{const L=look(k);w.list.forEach(o=>o.visible=!!L);if(L)w.m.color.set(L[0]);});
  PARTS.forEach((p,i)=>{const k=p[0],o=u.deco[i],L=look(k),t=L&&tier(armor[k].id);
    o.visible=!!L&&t>=p[9]&&(p[10]===undefined||t===p[10]);if(!o.visible)return;
    o.material.color.set(L[p[8]]);if(t>=6)o.material.color.multiplyScalar(.85+.3*Math.abs(Math.sin(performance.now()/400)));});
}
