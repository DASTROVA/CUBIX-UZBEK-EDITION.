def sub(f,a,b):
    s=open(f).read();assert a in s,(f,a);open(f,'w').write(s.replace(a,b,1))
sub('blocks.js','export const CURVE=56,TILES=101+EX.length;','''WOODS.forEach(([n],w)=>{const t=BLOCKS[182+w*6].t,id=224+w*4;
  [[0,.4,1,.6],[.4,0,.6,1],[0,0,.18,1],[0,0,1,.18]].forEach((b,v)=>BLOCKS[id+v]={name:n+' eshik',t,box:[...b,1],see:1,door2:id,hidden:v?1:0});
  BLOCKS[248+w]={name:n+' panjara',t,box:[.36,.36,.64,.64,1.5],see:1,fence:1};});
[[254,'Suv o‘ti','#2f9a55','vine'],[255,'Qizil marjon','#e8485a','coral'],[178,'Sariq marjon','#f2b822','coral'],[179,'Binafsha marjon','#a24ad0','coral']].forEach(([id,n,c,k])=>{const t=tile(c,k);BLOCKS[id]={name:n,t:[t,t,t],plant:1,see:1,aqua:1};});
export const CURVE=56,TILES=101+EX.length;''')
sub('blocks.js',"    if(k==='vine')","""    if(k==='coral'){px(14,10,col,4,22);for(const [x,y] of [[6,8],[22,5],[9,20],[23,17]]){px(x,y,col,4,10);px(Math.min(x,14),y+9,col,Math.abs(x-14)+4,3);}return;}
    if(k==='vine')""")
sub('blocks.js',"export const boxOf=id=>{\n","export const boxOf=id=>{\n  if(BLOCKS[id]?.box)return BLOCKS[id].box;\n")
s=open('blocks.js').read()+'''// fasl: barg va o't ranglarini almashtiradi (0 bahor, 1 yoz, 2 kuz, 3 qish)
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
'''
open('blocks.js','w').write(s)
sub('player.js',"b=Math.floor(y);b<=","b=Math.floor(y)-1;b<=")
sub('player.js',"if(!isSolid(id))continue;","if(!isSolid(id)&&!(this.w.frozen&&id===7&&this.w.get(a,b+1,c)!==7))continue;")
sub('player.js',"wet=at===7||at===63","wet=at===7&&!this.w.frozen||at===63||at===254||at===255||at===178||at===179")
sub('items.js',"const SMELT=","for(let w=0;w<6;w++){const p=182+w*6;RECIPES.push(R([[p,p],[p,p],[p,p]],224+w*4,3),R([[p,23,p],[p,23,p]],248+w,3));}\nconst SMELT=")
sub('world.js',"this.sunDir=new","this.ice={value:0};const ice=this.ice;\n    this.sunDir=new")
sub('world.js',"uSun:{value:this.sunDir}","uSun:{value:this.sunDir},uIce:ice")
sub('world.js',"uniform float uTime;uniform vec3 uSky,uSun;","uniform float uTime,uIce;uniform vec3 uSky,uSun;")
sub('world.js',"clamp(.8+fr*.2+spark,0.,.98));","clamp(.8+fr*.2+spark,0.,.98));\n        gl_FragColor=mix(gl_FragColor,vec4(vec3(.55,.72,.82)*uDay+spark,.97),uIce);")
sub('world.js',"      if(def.prop){","""      if(id===7&&BLOCKS[this.get(wx,y+1,wz)]?.aqua){}
      if(def.box){this.boxes(g,id,wx,y,wz,lightAt(wx,y,wz));continue;}
      if(def.prop){""")
sub('world.js',"      for(const [n,corners,shade] of FACES){\n        const nb=this.get(wx+n[0],y+n[1],wz+n[2]),","      for(const [n,corners,shade] of FACES){\n        const nb=this.get(wx+n[0],y+n[1],wz+n[2]);if(id===7&&BLOCKS[nb]?.aqua)continue;\n        const ")
sub('world.js',"  rand(x,z){","""  boxes(g,id,x,y,z,[sky,lamp]){
    const d=BLOCKS[id],tile=d.t[0],list=[];
    if(d.fence){list.push([.38,0,.38,.62,1,.62]);
      for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=this.get(x+dx,y,z+dz);if(!BLOCKS[n]?.fence&&!(isSolid(n)&&!BLOCKS[n]?.see))continue;
        for(const h of [.3,.7])list.push(dx?[dx>0?.62:0,h,.44,dx>0?1:.38,h+.16,.56]:[.44,h,dz>0?.62:0,.56,h+.16,dz>0?1:.38]);}
    }else{const [x0,z0,x1,z1]=d.box;list.push([x0,0,z0,x1,1,z1]);}
    for(const [x0,y0,z0,x1,y1,z1] of list)for(const [,corners,shade] of FACES){
      const s=g.p.length/3;
      corners.forEach((v,j)=>{g.p.push(x+(v[0]?x1:x0),y+(v[1]?y1:y0),z+(v[2]?z1:z0));g.u.push((tile+(j%2?.99:.01))/TILES,j>1?.99:.01);
        g.c.push(shade*sky,shade*sky,shade*sky);g.l.push(shade*lamp,shade*lamp,shade*lamp);});
      g.i.push(s,s+1,s+2,s+2,s+1,s+3);
    }
  }
  rand(x,z){""")
sub('world.js',"if(!sx&&!sz){","if(sx===2&&!sz)set(x,y+1,z,29);if(!sx&&!sz){")
sub('world.js',"      let open=false;\n","      // suv osti o'simliklari va marjonlar\n      if(this.gen>4&&h<CFG.sea-1){const r=this.rand(wx*9+2,wz*5+3);if(r>.86)set(x,h+1,z,r>.97?179:r>.95?178:r>.93?255:254);}\n      let open=false;\n")
# ilova
sub('app.js',"import {makeUltra} from './ultra.js';","import {makeUltra} from './ultra.js';\nimport {makeExtra} from './qoshimcha.js';")
sub('app.js',"function act(place){","""let extra;
function act(place){""")
sub('app.js',"    if(carts.ride)return dismount();","    if(extra.use(id,eye,dir))return hud();\n    if(carts.ride)return dismount();")
sub('app.js',"if(world.set(...r.hit,0)){","if(world.set(...r.hit,BLOCKS[r.id]?.aqua?7:0)){\n      const d2=BLOCKS[r.id]?.door2;if(d2)for(const y of [hy-1,hy+1])if(BLOCKS[world.get(hx,y,hz)]?.door2===d2){world.set(hx,y,hz,0);break;}")
sub('app.js',"if(!creative&&drops)out(r.id,r.hit[1]);","if(!creative&&drops)out(BLOCKS[r.id]?.door2??r.id,r.hit[1]);")
sub('app.js',"  }else if(isDoor(r.id)){","""  }else if(BLOCKS[r.id]?.door2){
    const d2=BLOCKS[r.id].door2,[x,y,z]=r.hit;SFX.play('door');
    for(const j of [y-1,y,y+1]){const n=world.get(x,j,z);if(BLOCKS[n]?.door2===d2)world.set(x,j,z,d2+((n-d2)^2));}
  }else if(isDoor(r.id)){""")
sub('app.js',"openChest=chestKey(key);SFX","openChest=chestKey(key);extra.loot(r.hit,getChest(openChest));sendChest(openChest);SFX")
sub('app.js',"    if(!world.set(x,y,z,id))return;\n","""    const d2=BLOCKS[id].door2;
    if(d2){const top=world.get(x,y+1,z);if(top||!isSolid(world.get(x,y-1,z)))return;id2=d2+(Math.abs(Math.sin(yaw))>Math.abs(Math.cos(yaw))?1:0);
      if(!world.set(x,y,z,id2))return;world.set(x,y+1,z,id2);
      if(player.hits(player.pos.x,player.pos.y,player.pos.z)){world.set(x,y,z,old);world.set(x,y+1,z,top);}else if(!creative)I.use(sel);return hud();}
    if(!world.set(x,y,z,id))return;
""")
sub('app.js',"function act(place){\n","function act(place){\n  let id2;\n")
sub('app.js',"if(playing)drops3.update(","extra.update(dt);\n  if(playing)drops3.update(")
sub('app.js',"renderer.setAnimationLoop(now=>{","""extra=makeExtra({world,player,mobs,scene,toast,time:()=>time,playing:()=>playing,volume:()=>opt.sfx,touch:!fine,
  consume:()=>{if(!creative){I.use(sel);hud();}},hit:(m,n)=>hitMob(m,n,0,0),
  headWet:()=>{const id=world.get(Math.floor(player.pos.x),Math.floor(player.pos.y+1.6),Math.floor(player.pos.z));return id===7&&!world.frozen||!!BLOCKS[id]?.aqua;}});
renderer.setAnimationLoop(now=>{""")
if "BLOCKS" not in [w for l in open('app.js').read().split('\n') if l.startswith('import') and 'blocks.js' in l for w in l.replace('{',' ').replace('}',' ').replace(',',' ').split()]:
    sub('app.js',"import {color} from './blocks.js';","import {color,BLOCKS} from './blocks.js';")
sub('mobs.js',"if((!T.boss&&","if((!T.boss&&!m.pet&&")
sub('sw.js','cubix-v23','cubix-v24');sub('sw.js',"'ultra.js',","'ultra.js','qoshimcha.js',")
