import {CFG} from './config.js';
import {BLOCKS,isSolid,boxesOf} from './blocks.js';
export class Player{
  constructor(world,pos){this.w=world;this.pos=pos;this.vy=0;this.ground=false;}
  hits(x,y,z){
    for(let a=Math.floor(x-.3);a<=Math.floor(x+.3);a++)
    for(let b=Math.floor(y)-1;b<=Math.floor(y+1.79);b++)
    for(let c=Math.floor(z-.3);c<=Math.floor(z+.3);c++){const id=this.w.get(a,b,c);if(!isSolid(id)&&!(this.w.frozen&&id===7&&this.w.get(a,b+1,c)!==7))continue;for(const [x0,z0,x1,z1,h] of boxesOf(id))if(y<b+h&&x+.3>a+x0&&x-.3<a+x1&&z+.3>c+z0&&z-.3<c+z1)return true;}
    return false;
  }
  move(axis,d){
    const p={...this.pos};p[axis]+=d;
    if(this.hits(p.x,p.y,p.z))return false;
    this.pos[axis]=p[axis];return true;
  }
  update(dt,mx,mz,yaw,jump,run){
    const at=this.w.get(Math.floor(this.pos.x),Math.floor(this.pos.y+.5),Math.floor(this.pos.z)),wet=at===7&&!this.w.frozen||at===63||at===254||at===255||at===178||at===179;
    const len=Math.max(1,Math.hypot(mx,mz)),sp=(this.sneak?CFG.walk*.4:run?CFG.run:CFG.walk)*(wet?.6:1)*(this.boost??1)*(this.fast??1)*(this.horse??1)/len;
    const dx=(mx*Math.cos(yaw)+mz*Math.sin(yaw))*sp*dt,dz=(mz*Math.cos(yaw)-mx*Math.sin(yaw))*sp*dt;
    if(wet){this.vy=Math.max(-3,this.vy-8*dt);if(jump)this.vy=4;}
    else{this.vy=Math.max(-30,this.vy-CFG.gravity*dt);if(jump&&this.ground){this.vy=CFG.jump*(this.high??1);this.extra=true;}
      else if(jump&&!this.was&&this.double&&this.extra){this.vy=CFG.jump;this.extra=false;}
      this.was=jump;}
    const has=h=>BLOCKS[this.w.get(Math.floor(this.pos.x),Math.floor(this.pos.y+h),Math.floor(this.pos.z))]?.ladder;
    if(this.assist&&!wet&&(has(.1)||has(.9))){ // narvon: oldinga yoki Sakrash bilan chiqiladi
      this.vy=jump||mz<-.3?3:this.sneak?0:Math.max(-2,this.vy);
    }
    // engashganda chetdan tushib ketmaydi
    const edge=this.sneak&&this.ground&&!wet&&this.vy<=0;
    for(const [a,d] of [['x',dx],['z',dz]]){const old=this.pos[a];const ok=this.move(a,d);
      if(ok){if(edge&&!this.hits(this.pos.x,this.pos.y-.6,this.pos.z))this.pos[a]=old;continue;}
      // yarim blok va zinaga sakramasdan chiqadi, to'liq blokka avto-sakrash
      if(this.assist&&this.ground&&!wet&&!this.sneak&&this.vy<=0){
        const q={...this.pos};q[a]+=d;
        const half=Math.floor(this.pos.y*2+1.001)/2;
        if(half-this.pos.y<=.55&&!this.hits(this.pos.x,half,this.pos.z)&&!this.hits(q.x,half,q.z)){Object.assign(this.pos,q,{y:half});continue;}
        const full=Math.floor(this.pos.y+.001)+1;
        if(this.auto&&full-this.pos.y<=1.05&&!this.hits(this.pos.x,full+.05,this.pos.z)&&!this.hits(q.x,full+.05,q.z)){this.vy=CFG.jump;jump=false;}
      }
      // sakrayotganda blok chetiga ilinib qolmay, ustiga chiqib oladi
      const top=Math.floor(this.pos.y)+1,p={...this.pos,y:top};p[a]+=d;
      if(jump&&this.vy>-6&&top-this.pos.y<=(wet?1.05:.65)&&!this.hits(this.pos.x,top,this.pos.z)&&!this.hits(p.x,p.y,p.z)){Object.assign(this.pos,p);this.vy=Math.max(0,this.vy);}}
    this.ground=false;
    const steps=Math.ceil(Math.abs(this.vy*dt)/.2)||1;
    for(let i=0;i<steps;i++)if(!this.move('y',this.vy*dt/steps)){this.ground=this.vy<0;this.vy=0;break;}
  }
}
