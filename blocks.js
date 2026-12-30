import * as THREE from './lib/three.module.js';
// tiles: [top, side, bottom]
export const BLOCKS={
1:{name:'Chim',t:[0,1,2]},2:{name:'Tuproq',t:[2,2,2]},3:{name:'Tosh',t:[3,3,3]},
4:{name:'Qum',t:[4,4,4]},5:{name:'Yog‘och',t:[6,5,6]},6:{name:'Barg',t:[7,7,7]},
7:{name:'Suv',t:[8,8,8]},8:{name:'Taxta',t:[9,9,9]},9:{name:'Qor',t:[10,10,10]},
10:{name:'Koshin',t:[11,11,11]},11:{name:'Paxta',t:[12,12,12]},
12:{name:'Tosh g‘isht',t:[17,17,17]},13:{name:'Shisha',t:[13,13,13]},14:{name:'Verstak',t:[14,14,9]},15:{name:'Pechka',t:[3,15,3]},16:{name:'Ko‘mir rudasi',t:[16,16,16]},
17:{name:'Temir rudasi',t:[18,18,18]},18:{name:'Oltin rudasi',t:[19,19,19]},19:{name:'Olmos rudasi',t:[20,20,20]}};
BLOCKS[30]={name:'Oq jun',t:[21,21,21]};BLOCKS[38]={name:'Oq sopol',t:[29,29,29]};
BLOCKS[31]={name:'Qizil jun',t:[22,22,22]};BLOCKS[39]={name:'Qizil sopol',t:[30,30,30]};
BLOCKS[32]={name:'To‘q sariq jun',t:[23,23,23]};BLOCKS[40]={name:'To‘q sariq sopol',t:[31,31,31]};
BLOCKS[33]={name:'Sariq jun',t:[24,24,24]};BLOCKS[41]={name:'Sariq sopol',t:[32,32,32]};
BLOCKS[34]={name:'Yashil jun',t:[25,25,25]};BLOCKS[42]={name:'Yashil sopol',t:[33,33,33]};
BLOCKS[35]={name:'Ko‘k jun',t:[26,26,26]};BLOCKS[43]={name:'Ko‘k sopol',t:[34,34,34]};
BLOCKS[36]={name:'Binafsha jun',t:[27,27,27]};BLOCKS[44]={name:'Binafsha sopol',t:[35,35,35]};
BLOCKS[37]={name:'Qora jun',t:[28,28,28]};BLOCKS[45]={name:'Qora sopol',t:[36,36,36]};
BLOCKS[46]={name:'G‘isht',t:[37,37,37]};BLOCKS[47]={name:'Somon',t:[38,38,38]};
// rail: yassi, o'tib bo'ladi; h: past blok
BLOCKS[50]={name:'Rels',t:[39,39,39],rail:1,see:1};BLOCKS[51]={name:'Tezlatkich rels',t:[40,40,40],rail:1,see:1};
BLOCKS[52]={name:'Yotoq',t:[41,42,9],h:.56,see:1};
BLOCKS[53]={name:'Yulduz darvozasi',t:[43,43,43]};BLOCKS[54]={name:'Cho‘g‘ darvozasi',t:[44,44,44]};
BLOCKS[55]={name:'Yulduz toshi',t:[45,45,45]};BLOCKS[56]={name:'Tun toshi',t:[46,46,46]};
BLOCKS[57]={name:'Kristall rudasi',t:[47,47,47]};BLOCKS[58]={name:'Nur kristali',t:[48,48,48]};
BLOCKS[59]={name:'Yulduz poyasi',t:[49,49,49]};BLOCKS[60]={name:'Yulduz bargi',t:[50,50,50]};
BLOCKS[61]={name:'Qizg‘ish tosh',t:[51,51,51]};BLOCKS[62]={name:'Kul',t:[52,52,52]};
BLOCKS[63]={name:'Lava',t:[53,53,53],fluid:1};BLOCKS[64]={name:'Cho‘g‘ tosh',t:[54,54,54]};
BLOCKS[65]={name:'Yoqut rudasi',t:[55,55,55]};
BLOCKS[66]={name:'Qizil lola',t:[59,59,59],plant:1,see:1};BLOCKS[67]={name:'Sariq lola',t:[60,60,60],plant:1,see:1};
BLOCKS[68]={name:'Kaktus',t:[62,61,62]};BLOCKS[69]={name:'Gilos bargi',t:[63,63,63]};BLOCKS[76]={name:'Quruq chim',t:[64,65,2]};
BLOCKS[29]={name:'Sandiq',t:[67,66,67],h:.74,see:1,prop:'sandiq'};
BLOCKS[48]={name:'Mash‘ala',t:[68,68,68],plant:1,see:1,prop:'mashala'};
BLOCKS[49]={name:'Tandir',t:[70,69,69],see:1,prop:'tandir'};
BLOCKS[77]={name:'Haydalgan yer',t:[71,2,2]};
BLOCKS[78]={name:'Bug‘doy niholi',t:[72,72,72],plant:1,see:1,hidden:1};
BLOCKS[79]={name:'Bug‘doy (o‘syapti)',t:[73,73,73],plant:1,see:1,hidden:1};
BLOCKS[96]={name:'Yetilgan bug‘doy',t:[74,74,74],plant:1,see:1,hidden:1};
BLOCKS[97]={name:'Qovun',t:[76,75,76]};
BLOCKS[98]={name:'Savdogar rastasi',t:[77,9,9],h:.9,see:1,prop:'rasta'};
// eshik: 80 + tomon(0..3) + ochiq*4 + yuqori*8
for(let i=0;i<16;i++)BLOCKS[80+i]={name:'Eshik',t:i<8?[57,57,57]:[58,58,58],door:1,see:1,hidden:i>0};
// Meros: loy, gilam, ariq, bog', asalari, pillaxona, dastgoh
BLOCKS[154]={name:'Loy',t:[78,78,78]};
['Anor nusxa gilam','Bodom nusxa gilam','Samarqand gilami','Buxoro gilami'].forEach((n,i)=>BLOCKS[155+i]={name:n,t:[79+i,79+i,79+i],h:.07,see:1,flat:1});
BLOCKS[159]={name:'Ariq',t:[83,3,3]};
['O‘rik','Anor','Uzum','Tut'].forEach((n,i)=>{
  BLOCKS[160+i]={name:n+' ko‘chati',t:[84+i,84+i,84+i],plant:1,see:1};
  BLOCKS[164+i]={name:n+' (mevali barg)',t:[88+i,88+i,88+i],hidden:1};
  BLOCKS[168+i]={name:n+' bargi',t:[92,92,92],hidden:1};
});
BLOCKS[172]={name:'Asalari uyasi',t:[93,94,93]};
BLOCKS[173]={name:'Asalli uya',t:[93,95,93],hidden:1};
BLOCKS[174]={name:'Pillaxona',t:[93,96,93]};
BLOCKS[175]={name:'Ipak qurti boqilyapti',t:[93,97,93],hidden:1};
BLOCKS[176]={name:'Pilla tayyor',t:[93,98,93],hidden:1};
BLOCKS[177]={name:'To‘quv dastgohi',t:[99,100,9]};
export const isDoor=id=>!!BLOCKS[id]?.door;
export const isFlat=id=>!!(BLOCKS[id]?.rail||BLOCKS[id]?.plant||BLOCKS[id]?.door||BLOCKS[id]?.ladder);
// blok egallagan joy: [x0,z0,x1,z1,balandlik]
const T=.19,SIDES=[[0,0,1,T],[1-T,0,1,1],[0,1-T,1,1],[0,0,T,1]];
export const boxOf=id=>{
  if(BLOCKS[id]?.box)return BLOCKS[id].box;
  if(isDoor(id)){const v=id-80;return [...SIDES[v&4?(v+3)%4:v%4],1];}
  return [0,0,1,1,BLOCKS[id]?.h??1];
};
// yangi biom yog'ochlari: [nom, po'stloq, taxta, barg]
export const WOODS=[['Tol','#5a5230','#8f8a4a','#6b8f3a'],['Archa','#3f2a1a','#7a5232','#1f4f3a'],['Qayin','#e8e6da','#e3d3a0','#8fc25a'],['Qora eman','#2b1c12','#5a3a22','#1d4a1c'],['Bambuk','#7fae3a','#d8c85a','#5fb83f'],['Qo‘ziqorin','#e9e1cc','#c98a7a','#c8342c']];
const EX=[],tile=(c,k)=>101+EX.push([c,k])-1;
WOODS.forEach(([n,bark,pl,leaf],w)=>{const i=180+w*6,L=tile(bark,w===4?'stem':w===2?'birch':'bark'),P=tile(pl,'plank'),F=tile(leaf,w===5?'cap':'leaf'),T=tile(pl,'table'),J=tile(pl,'shelf');
  BLOCKS[i]={name:n+(w===4?' poyasi':' g‘o‘lasi'),t:[P,L,P]};BLOCKS[i+1]={name:n+(w===5?' qalpog‘i':' bargi'),t:[F,F,F]};BLOCKS[i+2]={name:n+' taxta',t:[P,P,P]};
  BLOCKS[i+3]={name:n+' yarim taxta',t:[P,P,P],h:.5,see:1};BLOCKS[i+4]={name:n+' stol',t:[T,P,P],h:.8,see:1};BLOCKS[i+5]={name:n+' javon',t:[P,J,P]};});
[['Botqoq o‘ti','#5c7a32'],['Tayga o‘ti','#4f8a6a'],['Yaylov o‘ti','#7ccc3a'],['Mitseliy','#8a6f8f'],['Loy','#5a4632'],['Muz','#a8dcf5']].forEach(([n,c],k)=>{const t=tile(c,'ground');BLOCKS[216+k]={name:n,t:[t,t,t]};});
[['Nilufar','#3f9a45','lily'],['Liana','#3f8a2f','vine']].forEach(([n,c,k],j)=>{const t=tile(c,k);BLOCKS[222+j]={name:n,t:[t,t,t],plant:1,see:1};});
WOODS.forEach(([n],w)=>{const t=BLOCKS[182+w*6].t,id=224+w*4;
  [[0,.4,1,.6],[.4,0,.6,1],[0,0,.18,1],[0,0,1,.18]].forEach((b,v)=>BLOCKS[id+v]={name:n+' eshik',t,box:[...b,1],see:1,door2:id,hidden:v?1:0});
  BLOCKS[248+w]={name:n+' panjara',t,box:[.36,.36,.64,.64,1.5],see:1,fence:1};});
[[254,'Suv o‘ti','#2f9a55','vine'],[255,'Qizil marjon','#e8485a','coral'],[178,'Sariq marjon','#f2b822','coral'],[179,'Binafsha marjon','#a24ad0','coral']].forEach(([id,n,c,k])=>{const t=tile(c,k);BLOCKS[id]={name:n,t:[t,t,t],plant:1,see:1,aqua:1};});
// narvon (24) va zinalar: zina bloki = asos + yo'nalish (0:-z, 1:+z, 2:-x, 3:+x)
BLOCKS[24]={name:'Narvon',t:[5,5,5],see:1,ladder:1};
export const STAIRS=[[8,104],[182,114],[188,124],[194,134],[200,144],[206,108],[212,128]];
const HALF=[[0,0,1,.5],[0,.5,1,1],[0,0,.5,1],[.5,0,1,1]];
for(const [p,base] of STAIRS)HALF.forEach((half,v)=>BLOCKS[base+v]={name:BLOCKS[p].name.replace(/ ?taxta/i,'')+(p===8?'Taxta zina':' zina'),t:BLOCKS[p].t,see:1,stairs:base,half,hidden:v?1:0});
// to'qnashuv qutilari: [x0,z0,x1,z1,balandlik]
export const boxesOf=id=>BLOCKS[id]?.stairs?[[0,0,1,1,.5],[...BLOCKS[id].half,1]]:[boxOf(id)];
export const CURVE=56,TILES=101+EX.length;
export const isSolid=id=>id!==0&&id!==7&&!BLOCKS[id]?.fluid&&!BLOCKS[id]?.rail&&!BLOCKS[id]?.plant&&!BLOCKS[id]?.flat&&!BLOCKS[id]?.ladder;
export const isRail=id=>!!BLOCKS[id]?.rail;
let atlas;
const hash=(x,y,s)=>{const r=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return r-Math.floor(r);};
// tileable value noise
function noise(x,y,cell,s){
  const n=32/cell,X=Math.floor(x/cell),Y=Math.floor(y/cell),f=t=>t*t*(3-2*t),u=f(x/cell-X),v=f(y/cell-Y),h=(a,b)=>hash(a%n,b%n,s);
  return (h(X,Y)*(1-u)+h(X+1,Y)*u)*(1-v)+(h(X,Y+1)*(1-u)+h(X+1,Y+1)*u)*v;
}
const tone=(hex,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(hex.slice(i,i+2),16)*f|0)).toString(16).padStart(2,'0')).join('');
export function makeAtlas(){
  if(atlas)return atlas.tex;
  const c=document.createElement('canvas');c.width=TILES*32;c.height=32;
  const g=c.getContext('2d',{willReadFrequently:true});
  const base=['#5fae3f','#8a5c3a','#8a5c3a','#84898f','#e2cf8e','#6d4728','#bb9157','#2f6b28','#3a7ed4','#bd9156','#edf3f8','#1763a6','#4f8a35','#bfe6ee','#b0814a','#777b80','#84898f','#8d9096','#84898f','#84898f','#84898f',
  '#e9ecef','#b8322c','#e8791e','#f2c522','#4f8f2f','#2f5fbf','#7b3fb0','#2a2c31','#d8d3cb','#a4483a','#c4713a','#cfa140','#6b8440','#4a6391','#7d5580','#3d3431','#a94e3b','#d3ac3c'];
  base.push('#8a6038','#8a6038','#c0392b','#8a4a32','#1d1440','#3a0f0a','#d9d7a3','#241b33','#d9d7a3','#8ff0ff','#6f4a8e','#c66ad0','#7c2f2a','#5b5654','#f0641c','#e8a13a','#7c2f2a','#8a6038',
    '#a8763f','#a8763f','#3f8a2f','#3f8a2f','#3d8b4a','#4a9a55','#e58fbb','#b9a94a','#8a5c3a');
  base.push('#a8763f','#a8763f','#000000','#c98a52','#c98a52','#5a3a22','#000000','#000000','#000000','#d9b53c','#d9b53c','#b8322c');
  // 78+: meros bloklari
  base.push('#a9806a','#a32f2a','#1f4a6b','#2f7d8c','#7a2038','#7d8287','#000000','#000000','#000000','#000000','#3f8a2f','#3f8a2f','#3f8a2f','#3f8a2f','#3f8a2f','#b0814a','#c99a4b','#c99a4b','#b0814a','#b0814a','#b0814a','#b0814a','#b0814a');
  base.forEach((col,i)=>{
    const px=(x,y,color,w=1,h=1)=>{g.fillStyle=color;g.fillRect(i*32+x,y,w,h);};
    const grain=(color,amt,y0=0,y1=32)=>{for(let y=y0;y<y1;y++)for(let x=0;x<32;x++){const v=noise(x,y,8,i)*.45+noise(x,y,4,i+9)*.3+hash(x,y,i)*.25-.5;px(x,y,tone(color,1+Math.round(v*6)/6*amt));}};
    const stones=(n,color,rx,ry,seed)=>{for(let k=0;k<n;k++){const x=hash(k,1,seed)*(32-rx)|0,y=hash(k,2,seed)*(32-ry)|0;px(x,y+1,tone(color,.65),rx,ry);px(x,y,color,rx,ry);px(x,y,tone(color,1.3),rx-1,1);}};
    if(i>=79&&i<=82){const [a,b]=[['#f2d27a','#2f5a3a'],['#f4f1ea','#d9822b'],['#f4ead0','#c0392b'],['#e8c33c','#1d2a5a']][i-79];
      px(0,0,col,32,32);px(2,2,a,28,28);px(4,4,col,24,24);for(let k=0;k<6;k++)px(16-k,10+k,a,k*2,1);for(let k=0;k<6;k++)px(11+k,16+k,a,10-k*2,1);
      px(13,13,b,6,6);for(const [x,y] of [[6,6],[22,6],[6,22],[22,22]]){px(x,y,b,4,4);px(x+1,y+1,a,2,2);}return;}
    if(i>=84&&i<=87){const c=['#f59a23','#c0262e','#7b3fb0','#2a1a40'][i-84];px(15,14,'#6d4a28',3,18);for(const [x,y] of [[6,10],[18,8],[11,3],[8,18],[19,17]]){px(x,y,'#3f9a35',8,6);px(x+2,y+2,c,3,3);}return;}
    if(i===13){for(const [x,y,w,h] of [[0,0,32,2],[0,30,32,2],[0,0,2,32],[30,0,2,32]])px(x,y,'#d8f4fb',w,h);for(let k=0;k<9;k++){px(5+k,14-k,'#fff',2,1);px(18+k,27-k,'#fff');}return;}
    if(i===39||i===40){ // to'g'ri rels, shaffof fon
      for(let y=2;y<32;y+=8){px(3,y,'#6d4a28',26,4);px(3,y,'#a47c47',26,1);}
      for(const x of [7,22]){px(x,0,i===40?'#f7cf2e':'#c9ced6',3,32);px(x+2,0,i===40?'#9c7a10':'#6b7079',1,32);}
      if(i===40)for(let y=1;y<32;y+=8)px(14,y,'#e0362c',4,5);return;}
    if(i===CURVE){ // burilish: pastki va o'ng tomonni ulaydi
      const arc=(r,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(i*32+32,32,r,Math.PI,Math.PI*1.5);g.stroke();};
      for(let k=0;k<4;k++){const a=Math.PI+.2+k*.39;g.strokeStyle='#6d4a28';g.lineWidth=4;g.beginPath();g.moveTo(i*32+32+Math.cos(a)*4,32+Math.sin(a)*4);g.lineTo(i*32+32+Math.cos(a)*28,32+Math.sin(a)*28);g.stroke();}
      arc(9,'#c9ced6',3);arc(23,'#c9ced6',3);return;}
    if(i===57||i===58){ // eshik
      px(0,0,'#a8763f',32,32);for(let x=0;x<32;x+=8)px(x,0,'#8a5c2e',1,32);px(0,0,'#5d3c20',3,32);px(29,0,'#5d3c20',3,32);
      if(i===57){px(0,29,'#5d3c20',32,3);for(const y of [3,16]){px(6,y,'#5d3c20',20,11);px(7,y+1,'#b98a50',18,9);}px(24,0,'#f2c522',3,4);}
      else{px(0,0,'#5d3c20',32,3);for(const x of [6,18])for(const y of [6,18]){px(x-1,y-1,'#5d3c20',10,10);g.clearRect(i*32+x,y,8,8);}px(24,29,'#f2c522',3,3);}
      return;}
    if(i===59||i===60){const c=i===59?'#e0262e':'#ffd21f';px(15,14,'#2f7a2a',3,18);px(9,22,'#3f9a35',6,3);px(18,19,'#3f9a35',6,3);px(10,5,c,13,10);px(10,2,c,3,4);px(15,1,c,3,5);px(20,2,c,3,4);px(12,7,'#ffffff66',2,6);return;}
    if(i===68){px(14,12,'#6d4a28',4,20);px(14,12,'#8a6038',2,20);px(13,6,'#f0641c',6,7);px(14,4,'#ffc23a',4,7);px(15,7,'#fff6c8',2,4);return;}
    if(i>=72&&i<=74){const h=[8,17,27][i-72],c=['#6fbf4a','#8fbf3a','#e8c33c'][i-72];for(let x=2;x<31;x+=5){const t=h-(x*7%5);px(x,32-t,c,2,t);if(i===74)px(x-1,32-t-2,'#f7dc6f',4,8);else px(x+1,32-t+3,c,3,2);}return;}
    grain(col,i===8||(i>28&&i<37)?.14:i>20&&i<29?.18:.34);
    if(i>=88&&i<=92){for(let k=0;k<50;k++)px(hash(k,1,i)*29|0,hash(k,2,i)*30|0,k%2?'#55a843':'#2c6a24',3,2);
      if(i<92){const c=['#ffa126','#d9202c','#8e44c8','#2a1038'][i-88];for(const [x,y] of [[4,5],[20,3],[12,13],[23,19],[5,22],[16,25]]){px(x,y,c,5,5);px(x+1,y+1,'#ffffff77',2,2);}}}
    if(i===83){px(0,0,'#8a5c3a',32,32);px(7,0,'#3a7ed4',18,32);px(7,0,'#d5ab6e',2,32);px(23,0,'#5d3c20',2,32);for(let y=3;y<32;y+=7)px(11+y%8,y,'#a9d4f7',7,2);}
    if(i===93){for(let y=0;y<32;y+=8)px(0,y,'#6d4a28',32,1);}
    if(i>=94&&i<=98){px(0,0,'#6d4a28',32,3);px(0,29,'#6d4a28',32,3);
      if(i<=95){for(let y=7;y<28;y+=6)px(3,y,'#7a5128',26,2);px(12,20,'#2a1a10',8,5);if(i===95){px(6,4,'#f7b500',5,9);px(20,4,'#f7b500',6,12);px(21,16,'#f7b500',3,4);}}
      else{px(3,6,'#5d3c20',26,20);px(5,8,'#d9c08a',22,16);if(i===97)for(let k=0;k<6;k++){px(6+k*3,10+(k%3)*4,'#3f9a35',5,3);px(8+k*3,14+(k%2)*5,'#f4f1ea',5,2);}if(i===98)for(const [x,y] of [[7,10],[17,9],[12,17],[21,18]]){px(x,y,'#fff',5,6);px(x+1,y+1,'#f2e4b0',2,2);}}}
    if(i===99){px(2,2,'#6d4a28',28,3);px(2,27,'#6d4a28',28,3);for(let x=4;x<29;x+=3)px(x,5,x%2?'#c0392b':'#f4ead0',1,22);px(2,18,'#c0392b',28,6);}
    if(i===100){px(2,0,'#6d4a28',4,32);px(26,0,'#6d4a28',4,32);px(6,3,'#6d4a28',20,3);for(let x=7;x<26;x+=3)px(x,6,'#f4ead0',1,14);px(6,20,'#c0392b',20,7);px(6,22,'#f2c522',20,2);}
    if(i===0)for(let k=0;k<60;k++){const x=hash(k,3,1)*31|0,y=hash(k,4,1)*29|0;px(x,y,k%3?'#7cc653':'#468a30',1,3);}
    if(i===1){grain('#5fae3f',.3,0,7);for(let x=0;x<32;x+=2){const h=hash(x,5,2)*6|0;px(x,7,'#55a038',2,h);px(x,7+h,'#3d7829',2,2);}}
    if(i===1||i===2)stones(7,'#a98260',3,2,i+4);
    if(i===3){stones(6,'#979ca2',7,4,31);for(const [x,y] of [[3,9],[17,20],[21,5]])for(let k=0;k<7;k++)px(x+k,y+(k>>1),'#5b6066');}
    if(i===4)for(let y=5;y<32;y+=8)for(let x=0;x<32;x++)px(x,y+Math.round(Math.sin(x*.4)*1.5),'#cdb773');
    if(i===5)for(let x=1;x<32;x+=5)for(let y=0;y<32;y++){const dx=noise(x,y,8,3)>.5?1:0;px(x+dx,y,'#3f2916',2,1);px(x+dx+2,y,'#8a5e37');}
    if(i===6){for(let r=2;r<14;r+=4){g.strokeStyle='#7d5a32';g.lineWidth=2;g.strokeRect(i*32+r+2,r+2,28-2*r,28-2*r);}g.strokeStyle='#5c3b20';g.lineWidth=4;g.strokeRect(i*32+2,2,28,28);}
    if(i===7)for(let k=0;k<70;k++){const x=hash(k,6,7)*28|0,y=hash(k,8,7)*29|0,l=['#3f8a33','#55a843','#79c455'][k%3];px(x+1,y,l,3,1);px(x,y+1,l,4,1);px(x+1,y+2,'#1d4a19',3,1);}
    if(i===8)for(let k=0;k<7;k++){const x=hash(k,1,8)*22|0,y=k*4+2;px(x,y,'#8cc4f5',7,1);px(x+2,y+1,'#2c66b4',8,1);}
    if(i===9||i===14)for(let y=0;y<32;y+=8){px(0,y+7,'#6d4a28',32,1);px(0,y,'#d5ab6e',32,1);px((y*3+5)%30,y,'#6d4a28',1,7);px((y*3+8)%30,y+3,'#55391f',2,2);for(let k=0;k<3;k++)px((k*11+y)%26,y+3+k%2*2,'#a47c47',6,1);}
    if(i===10)for(let k=0;k<12;k++)px(hash(k,2,10)*31|0,hash(k,3,10)*31|0,'#c3d9ea',2,1);
    if(i===11){px(0,0,'#eee6d0',32,2);px(0,0,'#eee6d0',2,32);g.save();g.translate(i*32+17,17);for(const [r,cl] of [[11,'#35c0cc'],[7,'#f4ead0'],[4,'#d07c2c']]){g.fillStyle=cl;for(const a of [0,Math.PI/4]){g.save();g.rotate(a);g.fillRect(-r*.75,-r*.75,r*1.5,r*1.5);g.restore();}}g.restore();}
    if(i===12)for(const [x,y] of [[4,4],[19,3],[11,14],[22,19],[4,22]]){px(x+3,y+6,'#6b4526',2,5);px(x,y+2,'#dfe6ea',9,5);px(x+2,y,'#fff',5,8);px(x+1,y+1,'#fff',4,4);}
    if(i===14){px(2,2,'#5d3c20',28,2);px(2,28,'#5d3c20',28,2);px(2,2,'#5d3c20',2,28);px(28,2,'#5d3c20',2,28);px(11,4,'#5d3c20',1,24);px(20,4,'#5d3c20',1,24);px(4,11,'#5d3c20',24,1);px(4,20,'#5d3c20',24,1);}
    if(i===15){px(2,2,'#575b61',28,6);px(6,14,'#1c1c1e',20,14);px(8,12,'#1c1c1e',16,2);for(let x=8;x<24;x+=2){const h=3+(hash(x,1,15)*6|0);px(x,28-h,'#e8641c',2,h);px(x,28-(h>>1),'#ffc23a',2,h>>1);}}
    if(i===16||(i>17&&i<21)){const gem={16:'#232427',18:'#d9a17a',19:'#f7cf2e',20:'#4fe3df'}[i];for(const [x,y] of [[4,5],[19,4],[11,14],[22,19],[5,22]]){px(x,y+1,'#3f4349',7,5);px(x+1,y,gem,4,5);px(x+4,y+2,tone(gem,.75),3,3);px(x+1,y+1,tone(gem,1.7),2,1);}}
    if(i===17||i===37){const m=i===17?'#53575d':'#dccdb8';for(let y=0;y<32;y+=8){px(0,y+7,m,32,1);px(y%16?8:22,y,m,1,8);px(0,y,tone(col,1.3),32,1);}}
    if(i>20&&i<29)for(let y=0;y<32;y+=4)for(let x=(y%8)/2;x<32;x+=4){px(x,y,tone(col,1.16),2,2);px(x+1,y+2,tone(col,.82),2,1);}
    if(i>28&&i<37){px(0,0,tone(col,1.25),32,2);px(0,30,tone(col,.7),32,2);px(30,0,tone(col,.75),2,32);px(4,4,tone(col,1.35),8,2);px(4,6,tone(col,1.35),2,4);}
    if(i===41){px(0,0,'#8a4a32',32,2);px(0,30,'#8a4a32',32,2);px(3,3,'#f4f1ea',26,9);px(3,11,'#cfcabc',26,1);px(2,14,'#d5473a',28,15);px(2,14,'#f08a7d',28,2);for(let x=5;x<28;x+=7)px(x,20,'#f2c522',3,3);}
    if(i===42){px(0,0,'#c0392b',32,16);px(0,0,'#e8695c',32,3);px(0,16,'#b0814a',32,8);px(0,24,'#000000aa',32,8);px(1,24,'#6d4a28',5,8);px(26,24,'#6d4a28',5,8);}
    if(i===43||i===44){const c=i===43?['#3b2a7a','#7b5cf0','#c9f6ff']:['#8a1f10','#f0641c','#ffe08a'];for(let r=13;r>2;r-=4){g.strokeStyle=c[r>9?0:r>5?1:2];g.lineWidth=3;g.beginPath();g.arc(i*32+16,16,r,0,6.3);g.stroke();}for(let k=0;k<14;k++)px(hash(k,1,i)*31|0,hash(k,2,i)*31|0,c[2]);}
    if(i===45){stones(5,'#ecebc0',7,4,45);for(let k=0;k<12;k++)px(hash(k,5,45)*31|0,hash(k,6,45)*31|0,'#a9a66e',2,2);}
    if(i===46)for(let k=0;k<14;k++)px(hash(k,2,46)*28|0,hash(k,3,46)*30|0,'#5d3f8f',4,1);
    if(i===47||i===55){const gem=i===47?'#57e6ff':'#ff2d62';for(const [x,y] of [[5,4],[20,8],[9,19],[21,22]]){px(x+2,y,gem,2,9);px(x,y+2,gem,6,4);px(x+2,y+2,'#fff',1,3);}}
    if(i===48){for(const x of [3,13,23]){px(x+2,3,'#fff',3,26);px(x,8,'#c9fbff',7,16);px(x+5,8,'#3bb9d6',2,16);}}
    if(i===49)for(let x=2;x<32;x+=6)px(x,0,'#c29ae0',2,32);
    if(i===50)for(let k=0;k<40;k++)px(hash(k,1,50)*30|0,hash(k,2,50)*30|0,k%3?'#f0a8f4':'#8a2f94',2,2);
    if(i===51){stones(7,'#9a4038',6,3,51);for(let k=0;k<6;k++)px(hash(k,7,51)*26|0,hash(k,8,51)*30|0,'#3d1210',6,1);}
    if(i===52)for(let k=0;k<30;k++)px(hash(k,1,52)*31|0,hash(k,2,52)*31|0,k%2?'#8b8480':'#3a3634',2,1);
    if(i===53)for(let k=0;k<12;k++){const x=hash(k,1,53)*24|0,y=hash(k,2,53)*29|0;px(x,y,'#ffc23a',7,2);px(x+2,y+2,'#b8320c',7,1);}
    if(i===54)for(const [x,y] of [[2,3],[18,2],[10,13],[22,19],[3,21]]){px(x,y,'#ffd873',9,7);px(x+2,y+1,'#fff6c8',4,3);}
    if(i===61)for(let x=3;x<32;x+=7){px(x,0,'#2c6b36',2,32);for(let y=x%5;y<32;y+=7)px(x+3,y,'#e9f2c0',1,2);}
    if(i===62){px(0,0,'#2c6b36',32,2);px(0,30,'#2c6b36',32,2);px(0,0,'#2c6b36',2,32);px(30,0,'#2c6b36',2,32);px(12,12,'#e58fbb',8,8);}
    if(i===63)for(let k=0;k<60;k++)px(hash(k,1,63)*29|0,hash(k,2,63)*29|0,['#ffd0e6','#f7aacd','#b85a85','#ffffff'][k%4],3,2);
    if(i===66||i===67){px(0,0,'#5d3c20',32,2);px(0,30,'#5d3c20',32,2);px(0,0,'#5d3c20',2,32);px(30,0,'#5d3c20',2,32);if(i===66){px(0,11,'#4a2f18',32,2);px(13,9,'#d8d3cb',6,8);px(15,12,'#3a3634',2,3);}else px(4,15,'#8a5c2e',24,2);}
    if(i===69){px(0,0,'#a9693a',32,4);for(let y=10;y<32;y+=9)px(0,y,'#a9693a',32,1);px(9,16,'#2a1410',14,16);px(12,24,'#f0641c',8,8);px(14,27,'#ffc23a',4,5);}
    if(i===70){g.fillStyle='#8a4a2a';g.beginPath();g.arc(i*32+16,16,12,0,6.3);g.fill();g.fillStyle='#2a1410';g.beginPath();g.arc(i*32+16,16,8,0,6.3);g.fill();px(13,14,'#f0641c',6,4);}
    if(i===71)for(let y=3;y<32;y+=7){px(0,y,'#3a2414',32,3);px(0,y+3,'#7a5232',32,1);}
    if(i===75)for(let x=3;x<32;x+=6)px(x,0,'#8a9a2e',2,32);
    if(i===76){px(13,13,'#6d4a28',6,6);for(let x=2;x<32;x+=7)px(x,0,'#b8912a',1,32);}
    if(i===77){for(let x=0;x<32;x+=8){px(x,0,'#f4ead0',4,32);}px(0,0,'#1f4e8c',32,3);px(0,29,'#1f4e8c',32,3);px(12,12,'#e8a13a',8,8);}
    if(i===65){grain('#b9a94a',.3,0,8);for(let x=0;x<32;x+=2)px(x,8,'#a09038',2,hash(x,5,65)*5|0);}
    if(i===38){for(let x=0;x<32;x+=3){px(x,0,'#a9821f',1,32);px(x+1,0,'#efd06a',1,32);}px(0,7,'#8a3b22',32,4);px(0,22,'#8a3b22',32,4);}
  });
  EX.forEach(([col,k],n)=>{const i=101+n,px=(x,y,cl,w=1,h=1)=>{g.fillStyle=cl;g.fillRect(i*32+x,y,w,h);};
    if(k==='lily'){px(4,12,col,24,12);px(8,8,col,16,20);px(14,13,'#f4a6c0',7,7);return;}
    if(k==='coral'){px(14,10,col,4,22);for(const [x,y] of [[6,8],[22,5],[9,20],[23,17]]){px(x,y,col,4,10);px(Math.min(x,14),y+9,col,Math.abs(x-14)+4,3);}return;}
    if(k==='vine'){for(const x of [5,14,24]){px(x,0,'#2c6a24',2,32);for(let y=x%6;y<30;y+=6)px(x-2,y,col,6,3);}return;}
    for(let y=0;y<32;y+=2)for(let x=0;x<32;x+=2)px(x,y,tone(col,.86+hash(x,y,i)*.28),2,2);
    if(k==='bark')for(let x=2;x<32;x+=6)px(x,0,tone(col,.6),2,32);
    if(k==='birch')for(let q=0;q<11;q++)px(hash(q,1,i)*24|0,q*3,'#2a2a28',5+q%4,2);
    if(k==='stem')for(let y=6;y<32;y+=10){px(0,y,tone(col,.6),32,2);px(0,y+2,tone(col,1.3),32,1);}
    if(k==='plank'||k==='table'||k==='shelf')for(let y=7;y<32;y+=8)px(0,y,tone(col,.6),32,1);
    if(k==='leaf')for(let q=0;q<40;q++)px(hash(q,2,i)*29|0,hash(q,3,i)*30|0,tone(col,q%2?1.35:.65),3,2);
    if(k==='cap')for(const [x,y] of [[3,4],[20,7],[10,19],[24,23]])px(x,y,'#f4f1ea',6,5);
    if(k==='table'){px(0,0,tone(col,.6),32,3);px(0,29,tone(col,.6),32,3);px(10,10,tone(col,1.3),12,12);}
    if(k==='shelf')for(const y of [3,18]){px(2,y,'#3a2414',28,12);for(let x=3;x<29;x+=4)px(x,y+2+x%3,['#c0392b','#2f5fbf','#4f8f2f','#f2c522'][x%4],3,10-x%3);}
  });
  const tex=new THREE.CanvasTexture(c);
  tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;tex.colorSpace=THREE.SRGBColorSpace;
  atlas={tex,c};return tex;
}
// suv va lava oqishi
export function flow(){
  if(!atlas)return;const g=atlas.c.getContext('2d');
  for(const i of [8,53]){const d=g.getImageData(i*32,0,32,32);g.putImageData(d,i*32,1);g.putImageData(d,i*32,-31,0,31,32,1);}
  atlas.tex.needsUpdate=true;
}
export function color(id){
  makeAtlas();const d=atlas.c.getContext('2d').getImageData(BLOCKS[id].t[1]*32+16,18,1,1).data;return `rgb(${d[0]},${d[1]},${d[2]})`;
}
export function icon(id){
  makeAtlas();const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),t=BLOCKS[id].t;
  g.imageSmoothingEnabled=false;
  if(BLOCKS[id].door){g.drawImage(atlas.c,58*32,0,32,32,16,0,32,32);g.drawImage(atlas.c,57*32,0,32,32,16,32,32,32);return c.toDataURL();}
  if(BLOCKS[id].rail||BLOCKS[id].plant){g.drawImage(atlas.c,t[0]*32,0,32,32,0,0,64,64);return c.toDataURL();}
  const face=(tile,a,b,cc,d,e,f,dark)=>{g.setTransform(a,b,cc,d,e,f);g.drawImage(atlas.c,tile*32,0,32,32,0,0,32,32);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(0,0,0,${dark})`;g.fillRect(0,0,32,32);g.globalCompositeOperation='source-over';};
  face(t[1],.875,.44,0,.94,4,16,.18);face(t[1],.875,-.44,0,.94,32,30,.38);face(t[0],.875,.44,-.875,.44,32,2,0);
  return c.toDataURL();
}
// fasl: barg va o't ranglarini almashtiradi (0 bahor, 1 yoz, 2 kuz, 3 qish)
let originals;
export function season(s){
  if(!atlas)return;const g=atlas.c.getContext('2d');
  originals||=[...new Set([1,6,181,187,193,199,205,216,217,218].flatMap(id=>[BLOCKS[id].t[0],BLOCKS[id].t[1]]))].map(i=>[i,g.getImageData(i*32,0,32,32)]);
  for(const [i,src] of originals){const d=new ImageData(new Uint8ClampedArray(src.data),32,32),p=d.data;
    for(let k=0;k<p.length;k+=4){const r=p[k],v=p[k+1],b=p[k+2];if(v<=r||v<=b)continue;
      if(s===0){p[k]=r*1.1+8;p[k+1]=v*1.12+8;if(k%388===0){p[k]=255;p[k+1]=190;p[k+2]=220;}}
      if(s===2){p[k]=v*1.35;p[k+1]=v*.8;p[k+2]=b*.5;}
      if(s===3){p[k]=r*.3+170;p[k+1]=v*.3+175;p[k+2]=b*.3+185;}}
    g.putImageData(d,i*32,0);}
  atlas.tex.needsUpdate=true;
}

// Rangli yotoqlar: har biri o'z junidan
[[52,'Qizil',22],[99,'Oq',21],[118,'To‘q sariq',23],[119,'Sariq',24],[138,'Yashil',25],[139,'Ko‘k',26],[148,'Binafsha',27],[149,'Qora',28]].forEach(([id,n,t])=>{
  BLOCKS[id]={name:n+' yotoq',t:[t,t,9],h:.56,see:1,bed:1,prop:'yotoq_'+id};});
