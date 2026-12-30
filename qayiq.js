// Qayiq (dunyoda turadigan buyum) va qarmoq bilan baliq ovi
import * as THREE from './lib/three.module.js';
function boatModel(){
  const g=new THREE.Group(),add=(w,h,d,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);g.add(m);};
  add(1,.14,1.6,0,.07,0,'#8a5a36');
  for(const x of [-.55,.55])add(.14,.42,1.7,x,.21,0,'#b98f55');
  for(const z of [-.85,.85])add(1.24,.42,.14,0,.21,z,'#a67c48');
  return g;
}
// nur bo'ylab birinchi suv bloki; oldida qattiq blok bo'lsa yo'q
function waterAt(world,eye,dir,max){
  for(let t=0;t<max;t+=.1){const c=['x','y','z'].map(a=>Math.floor(eye[a]+dir[a]*t)),id=world.get(...c);if(id===7)return c;if(id&&id!==63)return null;}
  return null;
}
export class Boats{
  constructor(scene,world){this.scene=scene;this.w=world;this.map=new Map();this.ride=null;}
  set(b){
    let o=this.map.get(b.cid);
    if(!o){o={cid:b.cid,g:boatModel()};this.map.set(b.cid,o);this.scene.add(o.g);}
    Object.assign(o,{d:b.d,x:b.x,y:b.y,z:b.z,yaw:b.yaw});this.place(o);return o;
  }
  remove(cid){const o=this.map.get(cid);if(!o)return;this.scene.remove(o.g);this.map.delete(cid);if(this.ride===o)this.ride=null;}
  clear(){for(const k of [...this.map.keys()])this.remove(k);}
  data(o){return {cid:o.cid,d:o.d,x:o.x,y:o.y,z:o.z,yaw:o.yaw};}
  all(){return [...this.map.values()].map(o=>this.data(o));}
  place(o){o.g.position.set(o.x,o.y,o.z);o.g.rotation.y=o.yaw;o.g.visible=o.d===this.w.dim;}
  aim(eye,dir){
    return [...this.map.values()].find(o=>{if(o.d!==this.w.dim||o===this.ride)return false;const v=new THREE.Vector3(o.x,o.y+.25,o.z).sub(eye),t=v.dot(dir);return t>0&&t<5&&v.addScaledVector(dir,-t).length()<.8;});
  }
  water(eye,dir){return waterAt(this.w,eye,dir,8);}
  update(pos,yaw){
    for(const o of this.map.values())o.g.visible=o.d===this.w.dim;
    // minib turgan qayiq o'yinchi bilan yuradi
    if(this.ride){Object.assign(this.ride,{x:pos.x,y:pos.y,z:pos.z,yaw,d:this.w.dim});this.ride.g.visible=true;this.ride.g.position.set(pos.x,pos.y+.05,pos.z);this.ride.g.rotation.y=yaw;}
  }
}
// Minecraftdagidek: teging - tashlanadi, po'kak botganda yana teging - tortib olinadi
export function makeFishing({scene,world,player,held,aimWater,toast,sound,caught}){
  const bob=new THREE.Mesh(new THREE.BoxGeometry(.18,.22,.18),new THREE.MeshBasicMaterial({color:'#e03a2f'}));
  const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:'#eeeeee'}));
  line.frustumCulled=false;bob.visible=line.visible=false;scene.add(bob,line);
  let cast=null,wait=0,bite=0,t=0;
  const stop=()=>{cast=null;bite=0;bob.visible=line.visible=false;};
  const again=()=>{wait=4+Math.random()*8;bite=0;};
  return {
    stop,
    use(eye,dir){
      if(cast){const got=bite>0;stop();if(got){caught();sound('pickup');toast('Baliq tutdingiz!');}else toast('Qarmoq tortib olindi.');return;}
      const w=aimWater(eye,dir);if(!w)return toast('Qarmoqni suvga tashlang.');
      cast={x:w[0]+.5,y:w[1]+.9,z:w[2]+.5,d:world.dim};again();bob.visible=line.visible=true;sound('splash');toast('Kuting… Po‘kak botganda teging.');
    },
    update(dt,playing){
      if(!cast)return;
      const p=player.pos;
      if(held()!==331||world.dim!==cast.d||Math.hypot(p.x-cast.x,p.z-cast.z)>12)return stop();
      t+=dt;
      if(playing){
        if(bite>0){bite-=dt;if(bite<=0){again();toast('Baliq qochib ketdi.');}}
        else if((wait-=dt)<=0){bite=1.5;sound('splash');toast('Tortildi! Hozir teging!');}
      }
      bob.position.set(cast.x,cast.y+(bite>0?-.2:Math.sin(t*3)*.03),cast.z);
      line.geometry.setFromPoints([new THREE.Vector3(p.x,p.y+1.2,p.z),bob.position]);
    }
  };
}
