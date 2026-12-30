// Baliq ovi, qayiq, chorva, bozor va tanga, uy jihozlari, yutuqlar, zaxira nusxa
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}};
const keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
// [nom, buyum id, soni, narx]
const BUY=[['Bug‘doy ×5',301,5,8],['Qovun ×2',305,2,6],['Oyna ×8 (deraza)',13,8,12],['Gilam ×9',31,9,15],['Yotoq',52,1,25],['Eshik',80,1,10],['So‘ri (tayyor)',0,0,30]];
const SELL=[['Jun',30,1,3],['Bug‘doy',301,1,1],['Tosh ×5',3,5,2],['Paxta ×5',11,5,4],['Ko‘za',311,1,4],['Lagan',312,1,5],['Gilam ×3',155,3,7],['Gilam ×3 (bodom)',156,3,7],['Gilam ×3 (Samarqand)',157,3,8],['Gilam ×3 (Buxoro)',158,3,8],['Asal',326,1,4],['O‘rik qoqi ×4',322,4,4],['Mayiz ×4',323,4,4],['Anor ×3',324,3,4],['Xom baliq',333,1,2],['Pishgan baliq',334,1,3],['Atlas mato',317,1,12]];
const GOALS=[['fish','Birinchi baliq'],['boat','Dengizchi'],['sheep','Cho‘pon'],['buy','Xaridor'],['village','Birinchi qishloq'],['camel','Tuya sayyohi'],['rich','50 tanga']];
const pack=(k,v)=>v instanceof Map?{_m:[...v]}:v instanceof Set?{_s:[...v]}:ArrayBuffer.isView(v)?{_t:v.constructor.name,d:Array.from(v)}:v;
const unpack=(k,v)=>v?._m?new Map(v._m):v?._s?new Set(v._s):v?._t?new globalThis[v._t](v.d):v;
const idb=(mode,fn)=>new Promise((ok,no)=>{const r=indexedDB.open('cubix',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onerror=no;r.onsuccess=()=>{const t=r.result.transaction('s',mode),q=fn(t.objectStore('s'));t.oncomplete=()=>ok(q.result);t.onerror=no;};});
export function makeLife({scene,world,player,I,mobs,isAuthority,net,toast,btn,main,el,box,site,freeze,save}){
  let coins=load('cubix-coins',0),done=load('cubix-goals',{}),face=0,fed=0,tick=0;
  const goal=k=>{if(done[k])return;done[k]=1;keep('cubix-goals',done);toast('Yutuq: '+GOALS.find(g=>g[0]===k)[1]+'!');};
  const count=id=>I.slots.reduce((a,s)=>a+(s?.id===id?s.n:0),0);
  const take=(id,n)=>{I.slots.forEach((s,i)=>{if(s?.id!==id||!n)return;const d=Math.min(n,s.n);s.n-=d;n-=d;if(!s.n)I.slots[i]=null;});};
  const money=v=>{coins+=v;keep('cubix-coins',coins);if(coins>=50)goal('rich');};
  // so'ri: faqat bo'sh joyga quriladi
  function sori(){
    const p=player.pos,fx=Math.round(-Math.sin(face)*3),fz=Math.round(-Math.cos(face)*3),x=Math.floor(p.x)+fx,y=Math.floor(p.y),z=Math.floor(p.z)+fz,cells=[];
    for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)cells.push([x+a,y,z+c,8],[x+a,y+1,z+c,a||c?0:31]);
    if(cells.some(([a,b,c,id])=>id&&world.get(a,b,c)!==0)){toast('So‘ri uchun bo‘sh, tekis joyga qarang');return false;}
    for(const [a,b,c,id] of cells)if(id)world.set(a,b,c,id);return true;
  }
  // oyna (bozor va yutuqlar)
  const win=document.body.appendChild(document.createElement('div'));
  win.style.cssText=box+'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:20;padding:10px;width:min(300px,90vw);max-height:80vh;overflow:auto;display:none';
  const open=(title,rows)=>{win.replaceChildren();win.style.display='block';el('b','display:block;margin-bottom:6px',win).textContent=title;
    for(const [text,f] of [...rows,['Yopish',()=>win.style.display='none']]){const b=el('button',box+'display:block;width:100%;margin-top:4px;padding:6px',win);b.textContent=text;b.disabled=!f;b.onclick=f;}};
  const shop=()=>open('Bozor — tangangiz: '+coins,[
    ...SELL.map(([n,id,q,c])=>[`Sotish: ${n} → ${c} tanga`,()=>{if(count(id)<q)return toast('Yetarli '+n+' yo‘q');take(id,q);money(c);shop();}]),
    ...BUY.map(([n,id,q,c])=>[`Olish: ${n} — ${c} tanga`,()=>{if(coins<c)return toast('Tanga yetmaydi');if(id)I.stash(id,q);else if(!sori())return;money(-c);goal('buy');shop();}])]);
  btn('Bozor',shop);
  btn('Yutuqlar',()=>open('Yutuqlar',GOALS.map(([k,n])=>[(done[k]?'✓ ':'○ ')+n,null])));
  btn('Zaxira',()=>open('Zaxira nusxa',[
    ['Dunyoni faylga saqlash',async()=>{if(net.mode)return toast('Avval yakka o‘yinga o‘ting');await save();
      const world_=await idb('readonly',s=>s.get('world'));if(!world_)return toast('Saqlangan dunyo yo‘q');
      const local=Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('cubix')).map(k=>[k,localStorage.getItem(k)]));
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({cubix:1,world:world_,local},pack)],{type:'application/json'}));a.download='cubix-dunyo.json';a.click();}],
    ['Fayldan tiklash (hozirgi dunyo o‘chadi)',()=>{if(net.mode)return toast('Avval yakka o‘yinga o‘ting');
      const f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{
        const d=JSON.parse(await f.files[0].text(),unpack);if(d.cubix!==1||!d.world?.pos)throw 0;
        freeze();await idb('readwrite',s=>s.put(d.world,'world'));for(const [k,v] of Object.entries(d.local??{}))if(k.startsWith('cubix'))localStorage.setItem(k,v);location.reload();
      }catch{toast('Fayl yaroqsiz');}};f.click();}]]));
  // tez tugmalar
  const feed=el('button',box+'padding:5px 7px;display:none',main);
  const near=()=>mobs.list.find(m=>/^Qo.y$/.test(m.T?.name)&&m.g.position.distanceTo(player.pos)<3);
  feed.onclick=()=>{feed.blur();const m=near();if(!m)return;if(!count(301))return toast('Qo‘yga bug‘doy kerak');
    if(m.fedAt>Date.now())return toast('Bu qo‘y hozircha to‘q');m.fedAt=Date.now()+30000;take(301,1);I.stash(30,1);goal('sheep');
    if(++fed%2===0&&isAuthority()&&mobs.list.length<20){const q=m.g.position;mobs.add('qoy',q.x+.8,q.y,q.z);toast('Qo‘zichoq tug‘ildi!');}else toast('Jun oldingiz');};
  const update=(dt,playing,yaw)=>{
    face=yaw;
    tick-=dt;if(tick>0)return;tick=.4;
    feed.style.display=near()?'':'none';feed.textContent='Qo‘yni boqish';
    if(site())goal('village');if(player.boost===1.8)goal('camel');
  };
  update.money=money;update.goal=goal;return update;
}
