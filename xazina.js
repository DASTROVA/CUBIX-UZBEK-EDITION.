// Yer osti xazinalari: xaroba, zinapoya, lava va kaktus tuzoqli xona (faqat gen>=4 dunyolarda)
import {CFG} from './config.js';
import {villageAt} from './biom_qishloq.js';
const CELL=96;
export function dungeonAt(world,gx,gz){
  if(world.dSeed!==world.seed){world.dSeed=world.seed;world.dungeons=new Map();}
  const key=gx+','+gz;if(world.dungeons.has(key))return world.dungeons.get(key);
  let d=null;
  if(world.rand(gx*43+9,gz*47+1)<.7)for(let t=0;t<6&&!d;t++){
    const x=gx*CELL+20+(world.rand(gx*53+t,gz*59+t*3)*40|0),z=gz*CELL+20+(world.rand(gx*61+t*7,gz*67+t)*56|0);
    d=fit(world,x,z);
  }
  world.dungeons.set(key,d);return d;
}
function fit(world,x,z){
  const h=world.heightAt(x,z);if(h<=CFG.sea+3||h>46||Math.hypot(x-8,z-8)<40)return null;
  const depth=Math.min(12,h-6);if(depth<8)return null;
  for(let i=-5;i<=4+depth;i++)for(const c of [-5,0,5]){const q=world.heightAt(x+i,z+c);if(q<=CFG.sea+1||(i>4&&c===0&&q<h-2))return null;}
  const vx=Math.floor(x/112),vz=Math.floor(z/112),sx=Math.floor(x/96),sz=Math.floor(z/96);
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const v=villageAt(world,vx+i,vz+j);if(v&&Math.abs(v.x-x-6)<34&&Math.abs(v.z-z)<26)return null;
    const s=world.site(sx+i,sz+j);if(s&&Math.abs(s.x-x-6)<24&&Math.abs(s.z-z)<16)return null;
  }
  return {x,z,h,y:h-depth,depth};
}
export function buildDungeons(world,cx,cz,set){
  const S=CFG.size,seen=new Set();
  for(const wx of [cx*S,cx*S+S-1])for(const wz of [cz*S,cz*S+S-1]){
    const d=dungeonAt(world,Math.floor(wx/CELL),Math.floor(wz/CELL));
    if(!d||seen.has(d))continue;seen.add(d);
    carve(world,d,(x,y,z,id)=>set(x-cx*S,y,z-cz*S,id));
  }
}
function carve(world,{x,z,y,depth},p){
  const wall=(a,j,c)=>world.rand((x+a)*3+j*7,(z+c)*5+j)>.8?3:12;
  for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){
    const edge=Math.abs(a)===5||Math.abs(c)===5;
    p(x+a,y-1,z+c,3);
    for(let j=0;j<=5;j++)p(x+a,y+j,z+c,edge||j===0||j===5?wall(a,j,c):0);
  }
  for(const [a,c] of [[1,-2],[1,-1],[0,2],[1,2],[-2,0],[-2,-1],[3,3]])p(x+a,y,z+c,63); // lava tuzoqlari
  for(const [a,c] of [[-4,-4],[-4,4],[2,-4]]){p(x+a,y+1,z+c,68);p(x+a,y+2,z+c,68);}
  for(const a of [-2,2])for(const c of [-3,3])for(let j=1;j<=4;j++)p(x+a,y+j,z+c,j===3?10:12);
  p(x-4,y+1,z-1,29);p(x-4,y+1,z+1,29);p(x-4,y+1,z,48);
  // zinapoya: xonadan yuqoriga
  for(let i=1;i<=depth;i++){
    const sx=x+4+i,sy=y+i;
    for(const c of [0,1]){p(sx,sy-1,z+c,12);p(sx,sy,z+c,12);for(let j=1;j<=3;j++)p(sx,sy+j,z+c,0);}
    if(i>1)for(const c of [-1,2])for(let j=0;j<=3;j++)if(sy+j<=world.heightAt(sx,z+c))p(sx,sy+j,z+c,12);
  }
  // yer ustidagi xaroba: kirish belgisi
  const ex=x+4+depth,top=y+depth;
  [[0,-2,4],[0,3,3],[-3,-2,2],[-3,3,4]].forEach(([a,c,n])=>{const base=world.heightAt(ex+a,z+c);for(let j=1;j<=n;j++)p(ex+a,base+j,z+c,wall(a,j,c));});
  p(ex,top+5,z-2,48);
}
