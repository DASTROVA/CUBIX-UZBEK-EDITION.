// Har bir biomning o'z qishlog'i (dunyo yaratilganda paydo bo'ladi, faqat gen>=3 dunyolarda)
import {CFG} from './config.js';
const CELL=112,R=18;
// ko'cha, chiroq ustuni va quduq uchun har biomning materiallari
const STYLE={
  forest:{path:12,post:5,wall:8,corner:5,roof:46},
  desert:{path:12,post:46,wall:4,corner:46,roof:40},
  snow:{path:3,post:12,wall:12,corner:5,roof:9},
  cherry:{path:12,post:39,wall:30,corner:39,roof:45},
  savanna:{path:4,post:5,wall:40,corner:5,roof:47},
  jungle:{path:2,post:5,wall:8,corner:5,roof:42},
  tulip:{path:12,post:8,wall:38,corner:46,roof:31}
};
// uylar o'rni: [x, z, eshik tomoni (0=-z, 1=+x, 2=+z, 3=-x)] — eshiklar markazga qaraydi
const PLOTS=[[-11,-9,2],[0,-12,2],[11,-9,2],[-11,9,0],[11,9,0],[-12,0,1]];
const FARM=[12,0];

export function villageAt(world,gx,gz){
  if(world.vSeed!==world.seed){world.vSeed=world.seed;world.villages=new Map();}
  const key=gx+','+gz;if(world.villages.has(key))return world.villages.get(key);
  let v=null;
  if(world.rand(gx*19+4,gz*23+7)<.8)for(let t=0;t<8&&!v;t++){
    const x=gx*CELL+24+(world.rand(gx*17+t*5+1,gz*29+t)*64|0),z=gz*CELL+24+(world.rand(gx*37+t,gz*11+t*7+3)*64|0);
    if(fits(world,x,z)&&STYLE[world.biome(x,z)])v={x,z,h:world.heightAt(x,z),biome:world.biome(x,z)};
  }
  world.villages.set(key,v);return v;
}
function fits(world,x,z){
  if(Math.hypot(x-8,z-8)<34)return false; // boshlanish joyi bo'sh qoladi
  const h=world.heightAt(x,z);if(h<=CFG.sea+1||h>44)return false;
  for(const [a,b] of [...PLOTS,FARM]){const q=world.heightAt(x+a,z+b);if(q<=CFG.sea||Math.abs(q-h)>6)return false;}
  // choyxona va minoralar ustiga qurilmaydi
  const sx=Math.floor(x/96),sz=Math.floor(z/96);
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const s=world.site(sx+i,sz+j);if(s&&Math.abs(s.x-x)<R+9&&Math.abs(s.z-z)<R+9)return false;}
  return true;
}
// daraxtlar qishloq ichiga o'smaydi
export function inVillage(world,wx,wz){
  const v=villageAt(world,Math.floor(wx/CELL),Math.floor(wz/CELL));
  return !!v&&Math.abs(wx-v.x)<=R+1&&Math.abs(wz-v.z)<=R+1;
}
export function buildVillages(world,cx,cz,set){
  const S=CFG.size,seen=new Set();
  for(const wx of [cx*S,cx*S+S-1])for(const wz of [cz*S,cz*S+S-1]){
    const v=villageAt(world,Math.floor(wx/CELL),Math.floor(wz/CELL));
    if(!v||seen.has(v))continue;seen.add(v);
    v.chunks||=plan(world,v);
    for(const [x,y,z,id] of v.chunks.get(cx+','+cz)??[])set(x-cx*S,y,z-cz*S,id);
  }
}

// butun qishloq bir marta rejalanadi va chunklarga bo'linadi
function plan(world,v){
  const S=CFG.size,chunks=new Map(),st=STYLE[v.biome],b=v.biome;
  const p=(x,y,z,id)=>{const k=Math.floor(x/S)+','+Math.floor(z/S);let l=chunks.get(k);if(!l)chunks.set(k,l=[]);l.push([x,y,z,id]);};
  const ground=(x,z)=>Math.max(world.heightAt(x,z),CFG.sea);
  // tekis maydoncha: poydevor to'ldiriladi, ustidagi joy bo'shatiladi
  const pad=(x,z,r,y,top,fill=2)=>{for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){
    for(let j=y-7;j<y;j++)p(x+a,j,z+c,fill);p(x+a,y,z+c,top);for(let j=y+1;j<=y+12;j++)p(x+a,j,z+c,0);}};
  const soil=b==='desert'?4:b==='snow'?9:b==='savanna'?76:1,fill=b==='desert'?4:2;

  // ko'chalar yer relyefiga moslashadi
  const road=(x,z)=>{const y=ground(x,z);for(let j=y-3;j<y;j++)p(x,j,z,fill);p(x,y,z,world.heightAt(x,z)<=CFG.sea?8:st.path);for(let j=y+1;j<=y+4;j++)p(x,j,z,0);};
  for(let i=-12;i<=12;i++){road(v.x+i,v.z);road(v.x+i,v.z+1);}
  for(let i=-12;i<=9;i++){road(v.x,v.z+i);road(v.x+1,v.z+i);}
  for(const i of [-11,11])for(let j=-9;j<=9;j++)road(v.x+i,v.z+j);
  for(const [a,c] of [[-6,-2],[6,-2],[-6,3],[6,3]]){const x=v.x+a,z=v.z+c,y=ground(x,z);p(x,y,z,st.path);p(x,y+1,z,st.post);p(x,y+2,z,st.post);p(x,y+3,z,48);}

  center(p,pad,v,st,soil,fill);
  PLOTS.forEach(([a,c,side],i)=>{
    const x=v.x+a,z=v.z+c,y=ground(x,z);
    pad(x,z,3,y,soil,fill);
    house(p,b,st,x,y,z,side,i);
  });
  farm(p,pad,b,v.x+FARM[0],ground(v.x+FARM[0],v.z+FARM[1]),v.z+FARM[1],fill);
  return chunks;
}

// qishloq markazi: har biomda boshqa inshoot
function center(p,pad,v,st,soil,fill){
  const {x,z,h:y,biome:b}=v;
  pad(x,z,3,y,st.path,fill);
  const ring=(r,f)=>{for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(Math.max(Math.abs(a),Math.abs(c))===r)f(a,c);};
  const disc=(r,j,id)=>{for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(Math.abs(a)+Math.abs(c)<=r+(r>1?1:0))p(x+a,y+j,z+c,id);};
  const corners=(r,f)=>{for(const a of [-r,r])for(const c of [-r,r])f(a,c);};
  if(b==='forest'||b==='desert'){ // quduq
    ring(1,(a,c)=>p(x+a,y+1,z+c,b==='desert'?10:12));p(x,y,z,7);p(x,y-1,z,7);
    corners(1,(a,c)=>{for(let j=2;j<=3;j++)p(x+a,y+j,z+c,st.post);});
    disc(1,4,st.roof);ring(1,(a,c)=>p(x+a,y+4,z+c,st.roof));p(x,y+5,z,st.roof);
    if(b==='desert')for(const [a,c] of [[-3,-3],[3,3]])for(let j=1;j<=3;j++)p(x+a,y+j,z+c,68);
  }else if(b==='snow'){ // gulxan va qor odam
    ring(1,(a,c)=>p(x+a,y+1,z+c,a&&c?12:0));p(x,y,z,64);p(x,y+1,z,48);
    p(x-3,y+1,z-3,9);p(x-3,y+2,z-3,9);p(x-3,y+3,z-3,40);
  }else if(b==='cherry'){ // qizil darvoza va gilos daraxti
    for(const a of [-2,2])for(let j=1;j<=4;j++)p(x+a,y+j,z+3,39);
    for(let a=-3;a<=3;a++)p(x+a,y+5,z+3,39);
    for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){p(x+a,y+4,z-1+c,69);if(Math.abs(a)<2&&Math.abs(c)<2)p(x+a,y+5,z-1+c,69);}
    for(let j=1;j<=4;j++)p(x,y+j,z-1,5);
  }else if(b==='savanna'){ // katta soyabon
    corners(2,(a,c)=>{for(let j=1;j<=3;j++)p(x+a,y+j,z+c,5);});
    disc(3,4,47);disc(1,5,47);p(x,y+1,z,97);p(x+1,y+1,z,29);
  }else if(b==='jungle'){ // toshdan zinapoyali ibodatxona
    for(let j=1;j<=3;j++){const r=4-j;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)p(x+a,y+j,z+c,(a+c+j)&1?12:34);}
    p(x,y+4,z,29);corners(1,(a,c)=>p(x+a,y+4,z+c,48));
  }else{ // lolazor: shamol tegirmoni
    for(let j=1;j<=7;j++)ring(1,(a,c)=>p(x+a,y+j,z+c,j%3?38:46));
    for(let j=1;j<=2;j++)p(x,y+j,z-1,0);
    disc(2,8,31);disc(1,9,31);p(x,y+10,z,31);
    p(x,y+6,z-2,5);for(let i=1;i<=3;i++)for(const [a,c] of [[i,i],[-i,i],[i,-i],[-i,-i]])p(x+a,y+6+c,z-2,30);
    for(const [a,c] of [[-3,-3],[3,-3],[-3,3],[3,3]])p(x+a,y+1,z+c,(a+c)?66:67);
  }
}

// uy: (u,w) mahalliy koordinata, w=-2 eshik tomoni
function house(p,b,st,x,y,z,side,i){
  const turn=[(u,w)=>[u,w],(u,w)=>[-w,u],(u,w)=>[-u,-w],(u,w)=>[w,-u]][side];
  const put=(u,j,w,id)=>{const [a,c]=turn(u,w);p(x+a,y+j,z+c,id);};
  const each=(r,f)=>{for(let u=-r;u<=r;u++)for(let w=-r;w<=r;w++)f(u,w,Math.max(Math.abs(u),Math.abs(w)));};
  const base=b==='jungle'?2:0; // changalzorda uylar ustunlarda
  const tall=3,top=base+tall+1;
  if(base){
    for(const u of [-2,2])for(const w of [-2,2])for(let j=1;j<=base;j++)put(u,j,w,5);
    put(0,1,-3,8);put(0,2,-2,8); // zina
  }
  each(2,(u,w,m)=>{
    put(u,base,w,b==='desert'?12:8);
    if(m<2)return;
    const corner=Math.abs(u)===2&&Math.abs(w)===2;
    for(let j=1;j<=tall;j++)put(u,base+j,w,corner?st.corner:st.wall);
    if(!corner&&(u===0||w===0))put(u,base+2,w,b==='jungle'?0:13); // derazalar
  });
  put(0,base+1,-2,80+side);put(0,base+2,-2,88+side);put(0,base+3,-2,st.wall);
  put(0,base,-2,b==='desert'?12:8);
  // ichki jihozlar
  put(-1,base+1,1,52);put(1,base+1,1,i%3===0?29:i%3===1?14:49);
  put(1,base+3,0,48);
  if(b==='desert'){ // yassi tom, panjara va gumbaz
    each(2,(u,w,m)=>{put(u,top,w,4);if(m===2&&(u+w)%2===0)put(u,top+1,w,st.corner);});
    if(i%2===0)each(1,(u,w,m)=>{put(u,top+1,w,st.roof);if(!m)put(u,top+2,w,st.roof);});
  }else if(b==='savanna'){ // somonli konus tom
    each(3,(u,w,m)=>{if(Math.abs(u)+Math.abs(w)<6)put(u,top,w,47);});
    each(2,(u,w,m)=>{if(Math.abs(u)+Math.abs(w)<4)put(u,top+1,w,47);});
    each(1,(u,w)=>{if(!u||!w)put(u,top+2,w,47);});put(0,top+3,0,5);
  }else if(b==='cherry'){ // keng ikki qavatli tom
    each(3,(u,w,m)=>{put(u,top,w,m===3?39:st.roof);});
    each(2,(u,w,m)=>{put(u,top+1,w,m===2?39:st.roof);});each(1,(u,w)=>put(u,top+2,w,st.roof));
  }else{ // uchli tom
    const roof=b==='tulip'?[31,33,36,35,32,39][i]:st.roof;
    for(let u=-3;u<=3;u++)for(let w=-3;w<=3;w++)put(u,top+3-Math.abs(u),w,roof);
    for(let u=-2;u<=2;u++)for(const w of [-2,2])for(let j=top;j<top+3-Math.abs(u);j++)put(u,j,w,st.wall);
    if(b==='snow'){put(-2,top+2,1,12);put(-2,top+3,1,12);} // mo'ri
    if(b==='tulip')for(const u of [-2,-1,1,2])put(u,1,-3,u&1?66:67);
  }
}

function farm(p,pad,b,x,y,z,fill){
  pad(x,z,3,y,b==='snow'?9:b==='desert'?4:1,fill);
  for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){
    if(Math.max(Math.abs(a),Math.abs(c))===3){if(Math.abs(a)===3&&Math.abs(c)===3)p(x+a,y+1,z+c,5);continue;}
    if(b==='snow'){if((a+c*3&3)===0){p(x+a,y+1,z+c,5);p(x+a,y+2,z+c,9);}continue;} // o'tin g'arami
    if(a===0){p(x,y,z+c,7);continue;} // ariq
    p(x+a,y,z+c,77);
    if(b==='forest')p(x+a,y+1,z+c,96);
    else if(b==='desert'){p(x+a,y+1,z+c,6);p(x+a,y+2,z+c,11);}
    else if(b==='savanna'){if((a+c)&1)p(x+a,y+1,z+c,97);else p(x+a,y+1,z+c,96);}
    else if(b==='jungle'){if((a+c)&1)p(x+a,y+1,z+c,97);}
    else if(b==='tulip')p(x+a,y+1,z+c,a<0?66:67);
    else p(x+a,y+1,z+c,c&1?67:96);
  }
}
