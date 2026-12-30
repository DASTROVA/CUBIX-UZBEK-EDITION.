import {BLOCKS,STAIRS,icon} from './blocks.js';
import {ICONS} from './icons.js';
import {ICONS as NEW_ICONS} from './yangi_modellar.js';
Object.assign(ICONS,NEW_ICONS);
import {ICONS as BUYUM_ICONS} from './buyum_model.js';
Object.assign(ICONS,BUYUM_ICONS);
import {ICONS as BELGI_ICONS} from './belgi_icons.js';
Object.assign(ICONS,BELGI_ICONS);
const ITEMS={20:['Ko‘mir','#222'],21:['Xom go‘sht','#d96a6a'],22:['Pishgan go‘sht','#8a4b25'],23:['Tayoq','#8a6038'],25:['Temir quyma','#e4e6ea'],26:['Oltin quyma','#f6d33c'],27:['Olmos','#4ee6e0'],28:['Charm','#9b5f34'],
70:['Yulduz kristali','#57e6ff'],71:['Yoqut','#ff2d62'],72:['Aravacha','#aab0ba'],73:['Pat','#f4f4f4'],74:['Yulduz yadrosi','#fff27a'],75:['Yulduz qilichi','#9ff3ff'],
300:['Bug‘doy urug‘i','#b9d05a'],301:['Bug‘doy','#e8c33c'],302:['Non','#d99a45'],303:['Kamon','#8a6038'],304:['O‘q','#d8d3cb'],305:['Qovun tilimi','#f2c94c'],306:['Xamir','#f0ddb0']};
Object.assign(ITEMS,{
310:['Loy bo‘lagi','#a9806a',[6,10,12,12,8]],311:['Ko‘za','#c4713a',[4,2,8,12,12,10,6]],312:['Lagan','#2f7d8c',[10,14,16,10]],
313:['Xom ko‘za','#a9806a',[4,2,8,12,12,10,6]],314:['Xom lagan','#a9806a',[10,14,16,10]],315:['Pilla','#fbf6e2',[4,6,8,8,6,4]],
316:['Ipak','#f4ead0',[12,8,10,8,12]],317:['Atlas mato','#d63a7a',[14,14,14,14,14]],318:['Atlas chopon','#d63a7a',[6,16,16,10,10,10,12]],
319:['Karnay','#d9a63c',[2,2,4,4,8,12,14]],320:['O‘rik','#f59a23',[4,8,10,10,8,4]],321:['Uzum','#7b3fb0',[2,10,12,10,8,4,2]],
322:['O‘rik qoqi','#b8641c',[8,12,10,6]],323:['Mayiz','#4a2050',[6,10,8,10,4]],324:['Anor','#c0262e',[4,2,10,12,12,10,6]],
325:['Tut bargi','#4fa33c',[2,6,10,12,10,6,2]],326:['Asal','#f7b500',[6,4,10,12,12,10]],327:['Xarita bo‘lagi','#d9c08a',[8,10,8,12,6]],
328:['Xazina xaritasi','#e8cf8a',[14,12,12,12,14]],329:['Alpomish kamoni','#f6d33c',null],
330:['Qayiq','#b98f55'],331:['Qarmoq','#8a6038'],332:['Ip','#f4f4f4'],333:['Xom baliq','#6fa8c9'],334:['Pishgan baliq','#c98a4b'],
335:['Chelak','#c4cad4'],336:['Suvli chelak','#3a7ed4'],337:['Lavali chelak','#f0641c'],338:['Qalqon','#b98f55'],339:['Qaychi','#c4cad4']});
export const MATS=[['Yog‘och','#b98f55',8],['Tosh','#8c9096',3],['Temir','#e4e6ea',25],['Oltin','#f6d33c',26],['Olmos','#4ee6e0',27],['Yoqut','#ff2d62',71]];
const TOOLS=['kirka','qilich','lapatka','bolta'],WEAR=['shlem','ko‘krak zirhi','ishtoni','oyoq kiyimi'];
const ARMOR=[['Charm','#9b5f34',28],null,MATS[2],MATS[3],MATS[4],MATS[5]];
MATS.forEach((m,i)=>TOOLS.forEach((t,k)=>ITEMS[100+i*10+k]=[m[0]+' '+t,m[1]]));
ARMOR.forEach((m,i)=>m&&WEAR.forEach((t,k)=>ITEMS[200+i*10+k]=[m[0]+' '+t,m[1]]));
// 8x8 icon shapes: kirka, qilich, lapatka, bolta, shlem, ko‘krak, ishton, etik
const SHAPE=['.mmmmm../m...sm../....s.m./...s..m./..s...m./.s....../s......./........',
'......mm/.....mmm/....mmm./...mmm../s.mmm.../.smm..../.ss...../s..s....',
'.....mm./....mmmm/....mmmm/...s.mm./..s...../.s....../s......./........',
'...mmm../..mmmm../..mmsm../...s..../..s...../.s....../s......./........',
'......../.mmmmmm./mmmmmmmm/mm....mm/mm....mm/......../......../........',
'mm....mm/mmm..mmm/mmmmmmmm/.mmmmmm./.mmmmmm./.mmmmmm./.mmmmmm./........',
'.mmmmmm./.mmmmmm./.mm..mm./.mm..mm./.mm..mm./.mm..mm./.mm..mm./........',
'......../......../.mm..mm./.mm..mm./.mm..mm./mmm..mmm/mmm..mmm/........'];
const ART={
330:['......../......../w......w/ww....ww/wdwwwwdw/.wwwwww./..dddd../........',{w:'#b98f55',d:'#7a5128'}],
331:['......ss/.....s.l/....s..l/...s...l/..s....l/.s.....h/s......h/........',{s:'#8a6038',l:'#e8e8e8',h:'#9aa0a8'}],
332:['......../..ww..../.w..w.../..ww..w./....ww../...w..../..w...../.w......',{w:'#f4f4f4'}],
333:['......../......../..bbb..b/.bkbbbbb/bbbbbbbb/.bbbbb.b/..bbb.../........',{b:'#6fa8c9',k:'#14202a'}],
334:['......../......../..bbb..b/.bkbbbbb/bbbbbbbb/.bbbbb.b/..bbb.../........',{b:'#c98a4b',k:'#2a1608'}]};
export const armor=Array(4).fill(null);
export const kind=id=>id>=100&&id<154&&id%10<4?id%10:-1,tier=id=>Math.floor(id%100/10);
export const defence=()=>armor.reduce((a,s,k)=>a+(s?[1,0,2,2,3,4,5,6][tier(s.id)]*[1,1.5,1.25,1][k]:0),0);
export const ALL=[...Object.keys(BLOCKS).filter(k=>!BLOCKS[k].hidden),...Object.keys(ITEMS)].map(Number);
export const name=id=>BLOCKS[id]?.name??ITEMS[id][0];
const cache={};
export function pic(id){
  if(ICONS[id])return ICONS[id];
  if(cache[id])return cache[id];if(BLOCKS[id])return cache[id]=icon(id);
  const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.fillStyle=ITEMS[id][1];
  if(ART[id])ART[id][0].split('/').forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle=ART[id][1][ch];g.fillRect(x*2,y*2,2,2);}}));
  else if(id===75||(id>=100&&id<300))SHAPE[id===75?1:id<200?id%10:4+id%10].split('/').forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle=ch==='s'?'#7a5128':ITEMS[id][1];g.fillRect(x*2,y*2,2,2);}}));
  else if(ITEMS[id][2]){const r=ITEMS[id][2];r.forEach((w,y)=>g.fillRect(8-w/2,8-r.length+y*2,w,2));}
  else if(id===303||id===329){for(let i=2;i<14;i++){g.fillRect(i,15-i,1,1);g.fillRect(i,i<8?8-i/2|0:14-i,2,2);}g.fillStyle='#8a6038';for(const [x,y] of [[3,9],[4,6],[6,4],[9,3],[12,2]])g.fillRect(x,y,3,2);}
  else if(id===304){for(let i=2;i<13;i++)g.fillRect(i,15-i,2,2);g.fillStyle='#8c9096';g.fillRect(11,1,4,4);g.fillStyle='#d62828';g.fillRect(1,12,3,3);}
  else if(id===23){for(let i=2;i<14;i++)g.fillRect(i,15-i,2,2);}
  else{const rows={20:[6,9,11,11,10,7],21:[6,10,12,11,8,4],22:[6,10,12,11,8,4],25:[8,10,12,12],26:[8,10,12,12],27:[6,10,12,8,4,2],28:[10,8,10,12,10,6],70:[2,6,10,10,6,2],71:[6,10,8,6,4,2],72:[14,12,12,10,4],73:[2,4,6,6,4,2],74:[4,10,14,14,10,4],300:[2,6,4,8,6],301:[4,8,10,8,6,2],302:[8,12,14,14,10],305:[2,4,8,10,14,14],306:[6,10,12,12,8]}[id];rows.forEach((w,y)=>g.fillRect(8-w/2,8-rows.length+y*2,w,2));}
  const d=g.getImageData(0,0,16,16),a=d.data.slice(),on=(x,y)=>x>=0&&y>=0&&x<16&&y<16&&a[(y*16+x)*4+3]>0;
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){const i=(y*16+x)*4;
    if(on(x,y)){const f=!on(x-1,y)||!on(x,y-1)?1.35:!on(x+1,y)||!on(x,y+1)?.7:(x*7+y*3)%5?1:.9;for(let k=0;k<3;k++)d.data[i+k]=a[i+k]*f;}
    else if(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)){d.data.set([30,22,18,255],i);}}
  g.putImageData(d,0,0);
  return cache[id]=c.toDataURL();
}
const max=id=>(kind(id)>=0)||(id>=200&&id<300&&!BLOCKS[id])||[303,72,75,345,346,318,319,328,329,330,331,335,336,337,338,339].includes(id)?1:64;
// chidamlilik (Minecraft qiymatlari): necha marta ishlatiladi
export const durability=id=>kind(id)>=0?[59,131,250,32,1561,2031][tier(id)]:{303:384,331:64,...Object.fromEntries([80,80,240,112,363,430,520,700].flatMap((v,i)=>[0,1,2,3].map(k=>[200+i*10+k,v]))),338:336,339:238}[id]??0;
export function wear(i,n=1){
  const s=slots[i],top=s&&durability(s.id);if(!top)return;
  s.d=(s.d??top)-n;if(s.d<=0){slots[i]=null;hooks.broke(s.id);}
}
export const bar=s=>s.d===undefined?'':`<i class="dur"><b style="width:${Math.max(6,s.d/durability(s.id)*100)}%;background:hsl(${s.d/durability(s.id)*110},85%,50%)"></b></i>`;
export const slots=Array(36).fill(null);
export function give(id,n=1,d){
  for(const s of slots)if(s&&s.id===id){const k=Math.min(n,max(id)-s.n);s.n+=k;n-=k;}
  for(let i=0;i<36&&n>0;i++)if(!slots[i]){const k=Math.min(n,max(id));slots[i]={id,n:k};if(d!==undefined)slots[i].d=d;n-=k;}
  return n;
}
// sig'may qolgan buyumlar yo'qolmaydi: app.js ularni yerga tashlaydi
export const hooks={spill:()=>{},changed:()=>{},craft:()=>{},broke:()=>{}};
export const stash=(id,n,d)=>{const left=give(id,n,d);if(left)hooks.spill(id,left,d);};
export const count=id=>slots.reduce((a,s)=>a+(s?.id===id?s.n:0),0);
export function take(id,n){for(let k=0;k<36&&n;k++){const s=slots[k];if(s?.id!==id)continue;const t=Math.min(n,s.n);s.n-=t;n-=t;if(!s.n)slots[k]=null;}}
export function use(i){if(slots[i]&&!--slots[i].n)slots[i]=null;}
const R=(rows,out,n=1)=>[rows.map(r=>r.join()).join('/'),out,n];
const RECIPES=[R([[5]],8,4),R([[8],[8]],23,4),R([[8,8],[8,8]],14),R([[3,3,3],[3,0,3],[3,3,3]],15),
  R([[3,3],[3,3]],12,4),R([[4,4],[3,3]],10,4)];
RECIPES.push(R([[11,11],[11,11]],30),R([[2,2],[2,2]],38,4),R([[2,4],[4,2]],46,4),R([[6,6],[6,6]],47));
for(const b of [30,38])for(let i=0;i<8;i++)RECIPES.push(R([[b+i]],b+(i+1)%8));
RECIPES.push(R([[25,0,25],[25,23,25],[25,0,25]],50,16),R([[26,0,26],[26,23,26],[26,20,26]],51,6),R([[25,0,25],[25,25,25]],72),
  R([[11,11,11],[8,8,8]],52),R([[30,30,30],[8,8,8]],52),R([[12,12,12],[12,27,12],[12,12,12]],53),R([[12,12,12],[12,26,12],[12,12,12]],54),
  R([[70,70],[70,70]],58),R([[74],[27],[23]],75),R([[8,8],[8,8],[8,8]],80));
RECIPES.push(R([[8,8,8],[8,0,8],[8,8,8]],29),R([[20],[23]],48,4),R([[46,46,46],[46,0,46],[46,46,46]],49),R([[301,301,301]],306),
  R([[0,23,11],[23,0,11],[0,23,11]],303),R([[3],[23],[73]],304,4));
const make=(id,m,p)=>RECIPES.push(R(p.map(r=>[...r].map(c=>c==='m'?m:c==='s'?23:0)),id));
MATS.forEach((m,i)=>[['mmm','.s.','.s.'],['m','m','s'],['m','s','s'],['mm','ms','.s']].forEach((p,k)=>make(100+i*10+k,m[2],p)));
ARMOR.forEach((m,i)=>m&&[['mmm','m.m'],['m.m','mmm','mmm'],['mmm','m.m','m.m'],['m.m','m.m']].forEach((p,k)=>make(200+i*10+k,m[2],p)));
RECIPES.push(R([[310,0,310],[310,310,310]],313),R([[310,310,310]],314),R([[3,0,3],[3,3,3]],159,4),R([[8,8,8],[8,301,8]],172),
  R([[8,8,8],[23,0,23]],174),R([[23,23,23],[8,0,8]],177),R([[315,315]],316),R([[316,316],[316,316]],317),
  R([[317,0,317],[317,317,317],[317,317,317]],318),R([[25,25,26]],319));
// Qayiq: 5 taxta (U shaklida). Qarmoq: 3 tayoq (qiya) + 2 ip, ikki tomonga ham.
RECIPES.push(R([[8,0,8],[8,8,8]],330),R([[0,0,23],[0,23,332],[23,0,332]],331),R([[23,0,0],[332,23,0],[332,0,23]],331),R([[11]],332,2));
// narvon, chelak, qalqon, qaychi va zinalar (ikki tomonga ham)
RECIPES.push(R([[23,0,23],[23,23,23],[23,0,23]],24,3),R([[25,0,25],[0,25,0]],335),R([[8,25,8],[8,8,8],[0,8,0]],338),R([[0,25],[25,0]],339));
for(const [p,base] of STAIRS)RECIPES.push(R([[p,0,0],[p,p,0],[p,p,p]],base,4),R([[0,0,p],[0,p,p],[p,p,p]],base,4));
function match(grid,w){
  const used=grid.map((s,i)=>s?i:-1).filter(i=>i>=0);if(!used.length)return;
  const xs=used.map(i=>i%w),ys=used.map(i=>i/w|0),rows=[];
  for(let y=Math.min(...ys);y<=Math.max(...ys);y++){const r=[];for(let x=Math.min(...xs);x<=Math.max(...xs);x++)r.push(grid[y*w+x]?.id??0);rows.push(r.join());}
  const key=rows.join('/'),find=k=>RECIPES.find(r=>r[0]===k);
  // har qanday yangi taxta eski retseptlarda ham ishlaydi
  return find(key)||find(key.replace(/\d+/g,n=>n>=182&&n<=212&&(n-182)%6===0?8:n));
}
for(let w=0;w<6;w++){const i=180+w*6,p=i+2;RECIPES.push(R([[i]],p,4),R([[p,p,p]],i+3,6),R([[p,p,p],[p,0,p]],i+4),R([[p,p],[23,23]],i+5));}
RECIPES.push(R([[204],[204]],23,4));
for(let w=0;w<6;w++){const p=182+w*6;RECIPES.push(R([[p,p],[p,p],[p,p]],224+w*4,3),R([[p,23,p],[p,23,p]],248+w,3));}
const SMELT={4:13,21:22,3:12,17:25,18:26,306:302,313:311,314:312,320:322,321:323,333:334},FUEL={20:8,5:2,8:1,180:2,182:1,186:2,188:1,192:2,194:1,198:2,200:1,204:1,206:1};
export function tickFurnace(f,dt){
  const [a,b,o]=f.s,out=a&&SMELT[a.id];
  if(!out||(o&&(o.id!==out||o.n>63))){f.t=0;return false;}
  if(!f.burn){if(!b||!FUEL[b.id])return false;f.burn=FUEL[b.id];if(!--b.n)f.s[1]=null;}
  f.t+=dt;if(f.t<3)return false;
  f.t=0;f.burn--;if(!--a.n)f.s[0]=null;if(o)o.n++;else f.s[2]={id:out,n:1};return true;
}
let book=!matchMedia('(pointer:coarse)').matches;
export const toggleBook=()=>{book=!book;render();};
let cur=null,grid=[],width=2,furnace=null,chest=null,creative=false,onChange;
export function open(kind,f,isCreative,changed){
  width=kind==='table'?3:2;furnace=kind==='furnace'||kind==='tandir'?f:null;chest=kind==='chest'?f:null;grid=Array(width*width).fill(null);creative=isCreative;onChange=changed;render();
}
export function close(){for(const s of [...grid,cur])if(s)stash(s.id,s.n,s.d);grid=[];cur=null;furnace=null;chest=null;}
function click(a,i,half){
  const s=a[i];
  if(!cur){if(!s)return;const k=half?Math.ceil(s.n/2):s.n;cur={...s,n:k};s.n-=k;if(!s.n)a[i]=null;}
  else if(!s||s.id===cur.id&&max(cur.id)>1){const k=Math.min(half?1:cur.n,max(cur.id)-(s?.n??0));a[i]={...cur,n:(s?.n??0)+k};cur.n-=k;if(!cur.n)cur=null;}
  else{a[i]=cur;cur=s;}
  if(a===chest?.s||(chest&&a===slots))hooks.changed();
  render();
}
function cell(s,fn,cls=''){
  const b=document.createElement('button');b.className='cell '+cls;
  if(s){b.innerHTML=`<img src="${pic(s.id)}" alt="">${s.n>1?`<em>${s.n}</em>`:''}${bar(s)}`;b.title=name(s.id);}
  b.onclick=()=>fn(false);b.oncontextmenu=()=>fn(true);return b;
}
const parse=k=>k.split('/').map(r=>r.split(',').map(Number));
function needs(key){const n={};for(const i of parse(key).flat())if(i)n[i]=(n[i]||0)+1;return n;}
function craftable([key,out,n]){
  const p=parse(key);if(p.length>width||p[0].length>width)return false;
  return Object.entries(needs(key)).every(([i,c])=>count(+i)>=c)&&slots.some(s=>!s||(s.id===out&&s.n+n<=max(out)));
}
function quick([key,out,n]){
  for(let [i,c] of Object.entries(needs(key)))for(let k=0;k<36&&c;k++){const s=slots[k];if(s?.id!==+i)continue;const t=Math.min(c,s.n);s.n-=t;c-=t;if(!s.n)slots[k]=null;}
  stash(out,n);hooks.craft();render();
}
function equip(){
  if(!cur||cur.id<200||cur.id>=300)return;const k=cur.id%10;[armor[k],cur]=[cur,armor[k]];render();
}
export function render(){
  const $=s=>document.querySelector(s),row=(a,from,to)=>a.slice(from,to).map((s,i)=>cell(s,h=>click(a,i+from,h)));
  $('#held').textContent=cur?`Qo‘lda: ${name(cur.id)} ${cur.n}`:'Bosing: olish yoki qo‘yish. Uzoq bosing yoki o‘ng tugma: yarmi. Zirhni slotga yoki qahramon ustiga qo‘ying.';
  const work=$('#work');work.style.gridTemplateColumns=`repeat(${chest?9:furnace?3:width},var(--s))`;
  $('#bk').hidden=!!chest;$('#res').previousElementSibling.hidden=!!chest;$('#res').hidden=!!chest;
  if(chest){work.replaceChildren(...row(chest.s,0,27));}
  else if(furnace){work.replaceChildren(...[0,1].map(i=>cell(furnace.s[i],h=>click(furnace.s,i,h))));
    $('#res').replaceChildren(cell(furnace.s[2],()=>{const o=furnace.s[2];if(o){stash(o.id,o.n);furnace.s[2]=null;render();}}));}
  else{
    work.replaceChildren(...row(grid,0,grid.length));const r=match(grid,width);
    $('#res').replaceChildren(cell(r&&{id:r[1],n:r[2]},()=>{
      if(!r||(cur&&(cur.id!==r[1]||cur.n+r[2]>max(r[1]))))return;
      cur={id:r[1],n:(cur?.n??0)+r[2]};grid.forEach((s,i)=>{if(s&&!--s.n)grid[i]=null;});hooks.craft();render();
    }));
  }
  $('#armor').replaceChildren(...armor.map((s,k)=>{const b=cell(s,()=>{
    if(cur&&!(cur.id>=200&&cur.id<300&&cur.id%10===k))return;[armor[k],cur]=[cur,armor[k]];render();});if(!s)b.textContent=WEAR[k].split(' ')[0];return b;}));
  $('#armor').append(Object.assign(cell(off[0],()=>{[off[0],cur]=[cur,off[0]];render();}),{title:'Ikkinchi qo‘l'}));
  if(!off[0])$('#armor').lastChild.textContent='2-qo‘l';
  $('#doll').onclick=equip;
  $('#grid').replaceChildren(...row(slots,9,36),...row(slots,0,9));
  sidePanel();
  onChange?.();
}

// Sehr, iksir va portlovchi sandiq
const BOTTLE='...ss.../...ww.../...ww.../..wmmw../.wmmmmw./.wmmmmw./..wwww../........';
[[340,'Tezlik iksiri','#4ecbff',[[301,73]]],[341,'Sakrash iksiri','#6ee05a',[[73,320]]],[342,'Suv iksiri','#3b63e8',[[333,301]]],
[343,'Portlovchi sandiq','#d8382c',[[20,332],[20,20]]],[344,'Sehr kitobi','#a24ee0',[[73,27],[8,8]]]].forEach(([id,n,c,r])=>{
  ITEMS[id]=[n,c];ART[id]=[BOTTLE,{s:'#8a6038',w:'#e8f0f4',m:c}];RECIPES.push(R(r,id));});
ART[343]=['......f./.....s../rrrrrrrr/rrrrrrrr/wwwwwwww/rrrrrrrr/rrrrrrrr/........',{r:'#d8382c',w:'#f4ead0',s:'#444',f:'#ffb31a'}];
ART[344]=['.cccccc./.cppppp./.cppgpp./.cpgggp./.cppgpp./.cppppp./.cccccc./.wwwwww.',{c:'#5b2a86',p:'#a24ee0',g:'#f6d33c',w:'#f4f4f4'}];
// zirh eskirishi: har zarbada 1 ga
export function wearArmor(){
  armor.forEach((s,k)=>{if(!s)return;const top=[80,80,240,112,363,430,520,700][tier(s.id)];s.d=(s.d??top)-1;if(s.d<=0){armor[k]=null;hooks.broke(s.id);}});
}

[[6,'Lava','#ff6a00'],[7,'Yulduz','#57e6ff']].forEach(([t,n,c])=>WEAR.forEach((w,k)=>{const id=200+t*10+k;ITEMS[id]=[n+' '+w,c];ALL.push(id);}));

export const off=[null];
export const fullSet=()=>armor.every(s=>s&&tier(s.id)===tier(armor[0].id))?tier(armor[0].id):-1;
function tidy(){
  const rest=slots.slice(9).filter(Boolean).sort((a,b)=>a.id-b.id);
  rest.forEach((s,i)=>{for(const p of rest.slice(0,i))if(p.id===s.id&&max(s.id)>1){const k=Math.min(s.n,max(s.id)-p.n);p.n+=k;s.n-=k;}});
  const left=rest.filter(s=>s.n);for(let i=9;i<36;i++)slots[i]=left[i-9]??null;render();
}
function quickStack(){
  if(!chest)return;
  for(let i=9;i<36;i++){const s=slots[i];if(!s||!chest.s.some(c=>c?.id===s.id))continue;
    for(const c of chest.s)if(c?.id===s.id){const k=Math.min(s.n,max(s.id)-c.n);c.n+=k;s.n-=k;}
    const free=chest.s.indexOf(null);if(s.n&&free>=0){chest.s[free]={...s};s.n=0;}
    if(!s.n)slots[i]=null;}
  hooks.changed();render();
}
const tools=Object.assign(document.createElement('div'),{className:'tools'});document.querySelector('#grid').before(tools);
for(const [text,fn] of [['Saralash',tidy],['Sandiqqa joylash',quickStack]]){
  const b=Object.assign(document.createElement('button'),{textContent:text,onclick:fn});b.style.cssText='margin:4px;padding:6px 10px';tools.append(b);
}

// yotoqlar, bo'yoq, qalqon va totem
[[30,99],[32,118],[33,119],[34,138],[35,139],[36,148],[37,149],[31,52]].forEach(([wool,bed])=>{
  for(let i=RECIPES.length-1;i>=0;i--)if(RECIPES[i][0]===R([[wool,wool,wool],[8,8,8]],0)[0])RECIPES.splice(i,1);
  RECIPES.push(R([[wool,wool,wool],[8,8,8]],bed));});
[[66,31],[320,32],[67,33],[325,34],[321,35],[324,36],[20,37]].forEach(([dye,wool])=>RECIPES.push(R([[30,dye]],wool)));
[[345,'Qalqon','#8a6038',['wwwwwwww/wiiiiiiw/wwwiiwww/wwwiiwww/.wwiiww./.wwiiww./..wwww../...ww...',{w:'#8a6038',i:'#dfe3e8'}],[[8,25,8],[8,8,8]]],
[346,'Totem','#f6d33c',['..gggg../..gege../..gggg../gggggggg/g.gggg.g/..gggg../..g..g../........',{g:'#f6d33c',e:'#1f9d4a'}],[[26,27,26],[26,26,26]]]
].forEach(([id,n,c,art,r])=>{ITEMS[id]=[n,c];ART[id]=art;ALL.push(id);RECIPES.push(R(r,id));});

// mebel va egar (rang tartibi: oq, qizil, to‘q sariq, sariq, yashil, ko‘k, binafsha, qora)
[[350,'Stol','#b8864e',[[8,8,8],[23,0,23]]],[351,'Shkaf','#9a5b2e',[[8,8,8],[8,0,8],[8,8,8]]],[352,'Egar','#8a4b25',[[28,28,28],[25,0,25]]],
...[30,31,32,33,34,35,36,37].flatMap((w,i)=>{const n=BLOCKS[w].name.replace(' jun','');return [[360+i,n+' stul',['#e9ecec','#c23030','#f07a1d','#f4c430','#4f8f2a','#3350b8','#7b3fb0','#35353d'][i],[[w,0],[8,8]]],
[370+i,n+' gilam',['#e9ecec','#c23030','#f07a1d','#f4c430','#4f8f2a','#3350b8','#7b3fb0','#35353d'][i],[[w,w]]]];})
].forEach(([id,n,col,r])=>{ITEMS[id]=[n,col,[14,14,12,12,8]];ALL.push(id);RECIPES.push(R(r,id));});

// o'ng panel: Creative'da hamma buyum, Survival'da yasash mumkin bo'lganlar
let page=0,query='',side=null,note='';
function sidePanel(){
  const q=e=>document.querySelector(e),all=q('#all');
  if(!side){
    side=document.createElement('div');side.id='side';
    side.innerHTML='<div class="pg"><button type="button">‹</button><b></b><button type="button">›</button></div><input type="text" placeholder="Qidirish…"><small></small>';
    side.querySelector('input').before(all);q('#inv .win').append(side);
    const [prev,next]=side.querySelectorAll('button');prev.onclick=()=>{page--;sidePanel();};next.onclick=()=>{page++;sidePanel();};
    side.querySelector('input').oninput=e=>{query=e.target.value.toLowerCase();page=0;sidePanel();};
    const x=Object.assign(document.createElement('button'),{type:'button',className:'yop',textContent:'✕',onclick:toggleBook});side.querySelector('.pg').append(x);
    addEventListener('resize',()=>{if(!q('#inv').hidden)sidePanel();});
  }
  q('#book').hidden=true;all.hidden=false;
  // telefonda katalog butun ekranni egallaydi va 📗 bilan ochiladi
  const phone=matchMedia('(pointer:coarse)').matches;
  side.hidden=phone?!book||!!furnace||!!chest:!creative&&(!book||!!furnace||!!chest);
  let per=63;
  if(phone){const cols=Math.max(5,Math.floor((innerWidth-24)/52)),rows=Math.max(2,Math.floor((innerHeight-132)/52));per=cols*rows;side.style.setProperty('--cols',cols);}
  const list=(creative?ALL.map(id=>[id]):RECIPES.filter(craftable)).filter(r=>name(creative?r[0]:r[1]).toLowerCase().includes(query));
  const pages=Math.max(1,Math.ceil(list.length/per));page=(page+pages)%pages;
  side.querySelector('b').textContent=(page+1)+'/'+pages;
  side.querySelector('small').textContent=note||(creative?'':list.length?'Bosing: yasaladi':'Hozircha material yetmaydi');
  all.replaceChildren(...list.slice(page*per,page*per+per).map(r=>creative
    ?cell({id:r[0],n:1},()=>{if(phone){stash(r[0],max(r[0]));note=name(r[0])+' inventarga qo‘shildi';}else cur={id:r[0],n:max(r[0])};render();})
    :cell({id:r[1],n:r[2]},()=>{note=name(r[1])+': '+Object.entries(needs(r[0])).map(([i,c])=>c+' '+name(+i)).join(', ');quick(r);})));
  const off=q('#armor').children[4];
  if(off&&!phone){q('#offslot')?.remove();off.id='offslot';q('#doll').after(off);}
}

// modlar uchun buyum qo'shish (ID 400 dan 999 gacha)
export function addItem({id,name:title,color='#c65cff',art,recipe,icon}){
  if(!Number.isInteger(id)||id<400||id>999)throw new Error('ID 400–999 oralig‘ida bo‘lsin');
  ITEMS[id]=[String(title),color];
  ART[id]=art||['......g./.....gg./....mg../...mm.../..mm..../.mm...../.m....../........',{m:color,g:'#fff27a'}];
  if(icon)ICONS[id]=icon;
  if(!ALL.includes(id))ALL.push(id);
  if(recipe)RECIPES.push(R(recipe,id));
}
