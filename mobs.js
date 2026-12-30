import * as THREE from './lib/three.module.js';
import {BIOM} from './biom_models.js';
const geo={};
const biom=n=>()=>{const root=new THREE.Group();geo[n]||=BIOM[n].map(([leg,piv,p,c])=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return [leg,piv,g];});
  for(const [leg,piv,g] of geo[n]){const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true}));m.position.set(...piv);if(leg)m.userData.leg=leg;m.userData.base=m.material.color.clone();root.add(m);}return root;};
import {Player} from './player.js';
import {model} from './models3d.js';
import {iceGiant,sandWorm,jungleSpider,dev,ajdarho,bandit} from './modellar.js';
export const TYPES={
  qoy:{name:'Qo‘y',dim:0,hp:8,drops:[[21,2],[28,1]]},
  sigir:{name:'Sigir',dim:0,hp:12,drops:[[21,3],[28,2]]},
  tovuq:{name:'Tovuq',dim:0,hp:4,h:.4,drops:[[21,1],[73,2]]},
  tuya:{name:'Tuya',dim:0,hp:14,h:1.3,desert:1,drops:[[21,3],[28,3]]},
  soya:{name:'Soya',dim:0,bad:1,night:1,hp:12,dmg:3,h:1.2,drops:[[20,2]]},
  orgimchak:{name:'O‘rgimchak',dim:0,bad:1,night:1,hp:10,dmg:2,h:.4,fast:1,drops:[[11,1],[332,2]]},
  zombi:{name:'Zombi',dim:0,bad:1,night:1,hp:18,dmg:3,h:1.1,drops:[[20,1],[21,1]]},
  skelet:{name:'Skelet',dim:0,bad:1,night:1,ranged:1,hp:14,dmg:0,h:1.1,drops:[[304,3]]},
  portlovchi:{name:'Portlovchi qovoq',dim:0,bad:1,night:1,boom:1,hp:16,dmg:0,h:.7,drops:[[20,3]]},
  // Yulduz olami
  kiyik:{name:'Yulduz kiyigi',dim:1,hp:14,h:1,drops:[[21,2],[70,1]]},
  koz:{name:'Bo‘shliq ko‘zi',dim:1,bad:1,fly:1,hp:14,dmg:3,drops:[[70,2]]},
  ajdar:{name:'Yulduz ajdari',dim:1,bad:1,fly:1,boss:1,hp:220,dmg:5,r:2,drops:[[74,1],[70,16],[27,4]]},
  // Cho'g' olami
  chogmax:{name:'Cho‘g‘ maxluq',dim:2,bad:1,hp:18,dmg:4,h:1.2,drops:[[71,1],[20,2]]},
  ruh:{name:'Olov ruhi',dim:2,bad:1,fly:1,hp:10,dmg:3,drops:[[20,3]]},
  toshbaqa:{name:'Kul toshbaqasi',dim:2,hp:20,h:.5,drops:[[21,2],[64,2]]},
  // biom bosslari
  muzdev:{name:'Muz devi',dim:0,bad:1,special:1,big:1,make:iceGiant,hp:120,dmg:4,h:1.7,r:1.7,speed:.55,xp:60,drops:[[27,5],[231,1],[25,10]]},
  qumilon:{name:'Qum iloni',dim:0,bad:1,special:1,big:1,make:sandWorm,hp:100,dmg:4,h:.9,r:1.7,speed:.95,xp:60,drops:[[26,12],[71,3],[131,1]]},
  // ertak bosslari va karvon qaroqchilari
  dev:{name:'Dev',dim:0,bad:1,special:1,big:1,make:dev,hp:150,dmg:4,h:1.8,r:1.8,speed:.6,xp:80,drops:[[329,1],[304,32],[327,1],[26,6]]},
  ajdarho:{name:'Ajdarho',dim:0,bad:1,special:1,big:1,fly:1,make:ajdarho,hp:180,dmg:5,h:1,r:1.8,xp:120,drops:[[27,8],[71,5],[327,2]]},
  qaroqchi:{name:'Qaroqchi',dim:0,bad:1,special:1,make:bandit,hp:14,dmg:2,h:1,speed:.7,xp:8,drops:[[304,6],[327,1]]},
  changalorg:{name:'Changal o‘rgimchagi',dim:0,bad:1,special:1,big:1,make:jungleSpider,hp:110,dmg:4,h:.9,r:1.7,speed:.85,xp:60,drops:[[71,5],[27,3],[141,1]]}
};
for(const [k,name,bio,o] of [['panda','Panda','bambuk',{hp:16,h:1.2}],['bori','Bo‘ri','tayga',{hp:12,h:.9}],['baqa','Baqa','botqoq',{hp:4,h:.4}],['quyon','Quyon','qayin',{hp:4,h:.5}],['boyqush','Boyqush','qalin',{hp:5,h:.8}],['kaltakesak','Kaltakesak','badland',{hp:6,h:.4}],['qsigir','Qo‘ziqorin sigir','zamburug',{hp:12,h:1.3}],['pingvin','Pingvin','muzust',{hp:8,h:.9}],['ari','Ari','yaylov',{hp:2,h:.5,fly:1}],['baliq','Baliq','okean',{hp:3,h:.4,water:1}],['aksolotl','Aksolotl','gor',{hp:6,h:.4}]])
  TYPES[k]={name,bio,dim:0,drops:[[21,1]],make:biom(k),...o};
TYPES.qoy.also='yaylov';
let serial=0;
export class Mobs{
  constructor(scene,world){this.scene=scene;this.w=world;this.list=[];this.wait=0;}
  add(type,x,y,z,mid){
    const T=TYPES[type],g=T.make?T.make():model(type);this.scene.add(g);g.position.set(x,y,z);
    const m={mid:mid??Math.floor(Math.random()*1e6)*100+serial++%100,type,T,g,hp:T.hp,body:new Player(this.w,{x,y,z}),yaw:Math.random()*6.28,t:0,cool:0,flash:0,dead:0};
    this.list.push(m);return m;
  }
  remove(m){this.scene.remove(m.g);m.g.traverse(o=>{o.material?.dispose();});const i=this.list.indexOf(m);if(i>=0)this.list.splice(i,1);}
  clear(){for(const m of [...this.list])this.remove(m);}
  spawn(p,night){
    const dim=this.w.dim,a=Math.random()*6.28,far=14+Math.random()*10,x=p.x+Math.cos(a)*far,z=p.z+Math.sin(a)*far;
    const bx=Math.floor(x),bz=Math.floor(z),ground=dim?this.w.surface(bx,bz):this.w.heightAt(bx,bz);
    if(!dim&&this.w.gen>4&&!night||!dim&&this.w.gen>4&&Math.random()<.4){
      const under=p.y<this.w.heightAt(Math.floor(p.x),Math.floor(p.z))-5,b=under?'gor':this.w.biome(bx,bz);
      const pool=Object.keys(TYPES).filter(k=>TYPES[k].bio===b||TYPES[k].also===b);
      if(pool.length){
        if(this.list.filter(m=>m.T.bio).length>=6)return;
        const type=pool[Math.random()*pool.length|0];let y=ground+1.1;
        if(b==='okean'){if(this.w.get(bx,ground+2,bz)!==7)return;y=ground+2;}
        else if(under){for(y=Math.floor(p.y)+3;y>2&&!(this.w.get(bx,y,bz)===0&&this.w.get(bx,y-1,bz));y--);if(y<=2)return;}
        else if(ground<19)return;
        this.add(type,x,y,z);return;
      }
    }
    if(ground<1||(dim===0&&ground<=20)||(dim===2&&ground<16))return;
    const bad=dim===0?night&&Math.random()<.7:Math.random()<.55;
    if(this.list.filter(m=>!!m.T.bad===bad&&!m.T.boss).length>=(bad?5:7))return;
    const desert=dim===0&&this.w.biome(bx,bz)==='desert';
    const pool=Object.keys(TYPES).filter(k=>{const t=TYPES[k];return t.dim===dim&&!t.boss&&!t.special&&!t.bio&&!!t.bad===bad&&(dim||bad||!!t.desert===desert);});
    if(!pool.length)return;
    const type=pool[Math.random()*pool.length|0];
    this.add(type,x,ground+(TYPES[type].fly?3:1.1),z);
    // zombilar to'da bo'lib keladi
    if(type==='zombi')for(const [a,c] of [[1.8,.6],[-.8,1.9]])this.add(type,x+a,this.w.heightAt(Math.floor(x+a),Math.floor(z+c))+1.1,z+c);
  }
  // players: [{id,pos,safe}] — faqat shu olamdagilar; hurt(id,zarar)
  update(dt,players,night,hurt,boss){
    this.wait-=dt;
    if(this.wait<0){
      this.wait=2.5;this.spawn(players[Math.random()*players.length|0].pos,night);
      if(boss&&this.w.dim===1&&!this.list.some(m=>m.T.boss)&&players.some(p=>Math.hypot(p.pos.x-8,p.pos.z-8)<40))this.add('ajdar',34,46,8);
    }
    for(const m of [...this.list]){
      this.paint(m,dt);
      if(m.dead){if(m.dead<0)this.remove(m);continue;}
      const T=m.T,q=m.body.pos;
      let near=null,d=Infinity,any=Infinity;
      for(const p of players){const v=Math.hypot(p.pos.x-q.x,p.pos.z-q.z);any=Math.min(any,v);if(!p.safe&&v<d){d=v;near=p;}}
      if((!T.boss&&!m.pet&&(any>(T.big?60:45)||(T.night&&!night&&!m.keep)))||q.y<-5){this.remove(m);continue;}
      m.t-=dt;m.cool-=dt;
      const chase=T.bad&&near&&d<(T.boss?40:T.big?30:16);
      if(chase)m.yaw=Math.atan2(q.x-near.pos.x,q.z-near.pos.z);else if(m.goal&&Math.hypot(m.goal.x-q.x,m.goal.z-q.z)>3){m.yaw=Math.atan2(q.x-m.goal.x,q.z-m.goal.z);m.go=true;}else if(m.t<0){m.t=2+Math.random()*4;m.yaw=Math.random()*6.28;m.go=Math.random()<.6;}
      if(T.boss){ // aylanib uchadi, vaqti-vaqti bilan hujum qiladi
        m.phase=(m.phase||0)+dt;const dive=chase&&m.phase%14>8;
        const a=m.phase*.35,tx=dive?near.pos.x:8+Math.cos(a)*20,ty=dive?near.pos.y:42+Math.sin(m.phase)*3,tz=dive?near.pos.z:8+Math.sin(a)*20;
        const vx=tx-q.x,vy=ty-q.y,vz=tz-q.z,l=Math.hypot(vx,vy,vz)||1,s=Math.min(l,(dive?9:7)*dt)/l;
        q.x+=vx*s;q.y+=vy*s;q.z+=vz*s;if(l>.5)m.yaw=Math.atan2(-vx,-vz);
      }else if(T.water){
        const nx=q.x-Math.sin(m.yaw)*1.4*dt,nz=q.z-Math.cos(m.yaw)*1.4*dt;
        if(this.w.get(Math.floor(nx),Math.floor(q.y),Math.floor(nz))===7){q.x=nx;q.z=nz;}else m.yaw+=2;
      }else if(T.fly){
        const ty=chase?near.pos.y+.3:q.y+Math.sin(performance.now()/500+m.mid);
        if(chase?d>1:m.go){m.body.move('x',-Math.sin(m.yaw)*2.2*dt);m.body.move('z',-Math.cos(m.yaw)*2.2*dt);}
        m.body.move('y',Math.max(-1.5,Math.min(1.5,ty-q.y))*dt);
      }else{
        let go=chase?d>1:m.go,mz=go?(chase?-(T.speed??(T.fast?.95:.6)):m.goal?-.45:-.25):0;
        if(chase&&T.ranged){mz=d>9?-.6:d<5?.45:0;go=mz!==0;}
        if(T.boom){
          const close=chase&&d<2.6&&Math.abs(near.pos.y-q.y)<2;
          m.fuse=close?(m.fuse||0)+dt:Math.max(0,(m.fuse||0)-dt);
          if(close){go=false;mz=0;}
          if(m.fuse>1.5){this.explode?.(m);this.remove(m);continue;}
        }
        const ox=q.x,oz=q.z;
        m.body.update(dt,0,mz,m.yaw,m.blocked,false);
        m.blocked=go&&Math.hypot(q.x-ox,q.z-oz)<.001;
        if(chase&&T.ranged&&d<14&&m.cool<0)m.cool=this.shoot?.(m,near)?2.2:.5;
      }
      if(chase&&T.dmg&&Math.hypot(near.pos.x-q.x,near.pos.z-q.z)<(T.r??1.3)&&Math.abs(near.pos.y-q.y)<(T.boss?3:1.6)&&m.cool<0){m.cool=T.big?1.8:1.2;hurt(near.id,T.dmg);}
      m.g.position.copy(q);m.g.rotation.y=m.yaw;
    }
  }
  paint(m,dt){
    // yurish, qanot qoqish va nafas olish
    const q=m.g.position,last=m.last||(m.last={x:q.x,z:q.z,phase:0,amp:0});
    const moved=Math.hypot(q.x-last.x,q.z-last.z);last.x=q.x;last.z=q.z;
    last.phase+=Math.min(moved,.5)*7;last.amp+=((moved>.002?.7:0)-last.amp)*Math.min(1,dt*10);
    const t=performance.now()/1000;
    for(const c of m.g.children){
      const u=c.userData;
      if(u.leg)c.rotation.x=Math.sin(last.phase)*last.amp*u.leg;
      else if(u.wing)c.rotation.z=Math.sin(t*4)*.45*u.wing;
    }
    m.g.scale.y=1+Math.sin(t*2+m.mid)*.015;
    m.flash-=dt;
    const red=m.flash>0||m.dead;
    if(red||m.red)for(const c of m.g.children){if(!c.userData.base||!c.material)continue;c.material.color.copy(c.userData.base);if(red)c.material.color.lerp(new THREE.Color('#f00'),.6);}
    m.red=red;
    if(m.T.boom){ // portlash oldidan shishib, oqarib lipillaydi
      const k=Math.min(1,(m.fuse||0)/1.5),white=k>0&&Math.floor(m.fuse*9)%2===0;
      m.g.scale.setScalar(1+k*.35);
      if(white||m.white)for(const c of m.g.children){if(!c.userData.base)continue;c.material.color.copy(c.userData.base);if(white)c.material.color.multiplyScalar(2.6);}
      m.white=white;
    }
    if(m.dead){m.dead-=dt;m.g.rotation.z=Math.min(1.57,(.6-m.dead)*4);}
  }
  // urilgan mobga zarar; o'lsa true
  damage(m,n,dx,dz){
    if(m.dead)return false;
    m.flash=.2;m.hp-=n;if(!m.T.boss&&!m.T.big){m.body.move('x',dx*.6);m.body.move('z',dz*.6);}
    if(m.hp>0)return false;m.dead=.6;return true;
  }
  snapshot(){const r=v=>Math.round(v*100)/100;return this.list.map(m=>[m.mid,m.type,r(m.body.pos.x),r(m.body.pos.y),r(m.body.pos.z),r(m.yaw),m.hp,m.dead?1:0,r(m.fuse||0)]);}
  // boshqa o'yinchi boshqarayotgan moblarni ko'rsatish
  apply(list){
    const seen=new Set();
    for(const [mid,type,x,y,z,yaw,hp,dead,fuse] of list){
      if(!Object.hasOwn(TYPES,type)||![x,y,z,yaw,hp].every(Number.isFinite))continue;
      seen.add(mid);let m=this.list.find(o=>o.mid===mid)||this.add(type,x,y,z,mid);
      m.fuse=+fuse||0;if(hp<m.hp)m.flash=.2;m.hp=hp;m.yaw=yaw;if(dead&&!m.dead)m.dead=.6;
      Object.assign(m.body.pos,{x,y,z});m.g.position.set(x,y,z);m.g.rotation.y=yaw;
    }
    for(const m of [...this.list])if(!seen.has(m.mid))this.remove(m);
  }
  aim(eye,dir){
    let best,bt=Infinity;
    for(const m of this.list){
      if(m.dead)continue;const v=new THREE.Vector3().copy(m.body.pos);v.y+=m.T.boss?1.1:m.T.big?m.T.h:m.T.fly?1:m.T.h??.7;v.sub(eye);
      const t=v.dot(dir),r=m.T.r??.6;if(t>0&&t<(m.T.boss?7:m.T.big?5.5:4)&&t<bt&&v.addScaledVector(dir,-t).length()<r){best=m;bt=t;}
    }
    return best;
  }
}
