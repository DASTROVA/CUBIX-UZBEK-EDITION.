// O'zbek qishlog'i: choyxona, paxtazor, tandir, karvonsaroy. u = yon tomon, v = oldinga
export function plan(){
  const out=[],p=(u,y,v,id)=>out.push([u,y,v,id]);
  const box=(u1,u2,y1,y2,v1,v2,id)=>{for(let u=u1;u<=u2;u++)for(let y=y1;y<=y2;y++)for(let v=v1;v<=v2;v++)p(u,y,v,id);};
  // yer va bo'sh joy
  box(-12,12,-2,-1,0,21,2);box(-12,12,0,0,0,21,1);box(-12,12,1,11,0,21,0);
  box(-1,1,0,0,0,21,12); // yo'lak
  // choyxona: so'ri, ustunlar, koshinli tom
  box(-10,-4,1,1,4,9,8);for(const u of [-10,-4])for(const v of [4,9])box(u,u,2,4,v,v,5);
  box(-11,-3,5,5,3,10,43);box(-10,-4,6,6,4,9,10);box(-8,-6,7,7,6,7,43);
  box(-8,-6,1,1,6,7,31);p(-7,2,6,97);p(-9,2,8,48);
  // tandir va rasta
  p(-4,1,13,49);p(-5,1,13,46);p(-3,1,13,46);p(-9,1,13,98);p(-8,1,13,97);
  // paxtazor
  for(let u=3;u<=10;u+=2)for(let v=2;v<=9;v++){p(u,0,v,2);p(u,1,v,6);p(u,2,v,11);}
  // karvonsaroy: peshtoq, minoralar, gumbaz
  box(-7,7,1,6,17,17,46);box(-2,2,1,4,17,17,0);box(-3,3,6,6,17,17,10);
  for(const u of [-8,8]){box(u,u,1,9,17,17,41);p(u,10,17,43);}
  for(let a=-3;a<=3;a++)for(let b=-2;b<=2;b++)for(let c=0;c<=3;c++){const r=a*a+b*b*1.6+c*c;if(r>5&&r<=12)p(a,7+c,19+b,43);}
  p(0,11,19,33);
  return out;
}
export function makeVillage(world,toast,people){
  let queue=[],armed=0,old=[],done='';
  return {
    get canUndo(){return old.length>0&&!queue.length;},
    undo(){
      if(!old.length||queue.length)return;if(world.dim!==0)return toast('Asosiy dunyoga qayting');
      queue=old.reverse();old=[];queue.undo=true;done='Eski joy qaytarildi';people([]);toast('Qaytarilmoqda...');
    },
    ask(pos,yaw){
      if(world.dim)return toast('Qishloq faqat asosiy dunyoda quriladi');
      if(queue.length)return toast('Qurilyapti, kuting...');
      if(Date.now()>armed){armed=Date.now()+5000;return toast('Diqqat: oldingizdagi 25×22 joy tozalanadi. Yana bosing.');}
      armed=0;const y=Math.max(3,Math.min(36,Math.floor(pos.y)-1));
      // qarab turgan tomonga (4 yo'nalishdan biri)
      const s=-Math.sin(yaw),c=-Math.cos(yaw),f=Math.abs(s)>Math.abs(c)?[Math.sign(s),0]:[0,Math.sign(c)];
      const x=Math.floor(pos.x),z=Math.floor(pos.z);
      const at=(u,dy,v)=>[x+f[0]*(v+3)-f[1]*u,y+dy,z+f[1]*(v+3)+f[0]*u];
      old=[];done='Qishloq tayyor!';people([at(-6,2,5),at(-9,1,11),at(4,1,14)]);
      queue=plan().map(([u,dy,v,id])=>[x+f[0]*(v+3)-f[1]*u,y+dy,z+f[1]*(v+3)+f[0]*u,id]);
      toast('Qishloq qurilyapti...');
    },
    update(){
      for(let n=0,seen=0;queue.length&&n<40&&seen<600;seen++){
        const [x,y,z,id]=queue.shift();
        const was=world.get(x,y,z);
        if(was!==id){if(!queue.undo)old.push([x,y,z,was]);world.set(x,y,z,id);n++;}
        if(!queue.length)toast(done);
      }
    }
  };
}
