// To'y va kurash sahnalari, aholi (erkak va ayol) modellari. Modellar: tools/toy.py
import * as THREE from './lib/three.module.js';
import {model} from './models3d.js';

// ----- odam: gavda (bel atrofida egiladi), qo'llar va oyoqlar -----
export function makePerson(kind,tint){
  const f=/ayol|kelin/.test(kind),root=new THREE.Group(),hip=new THREE.Group();hip.position.y=.9;root.add(hip);
  const suit=kind==='chol'?'erkak':kind,head='bosh_'+kind,arm=f?.2:.255,leg=f?.08:.095;
  const part=(parent,name,x=0,y=0,color)=>{const m=model(name,color);m.position.set(x,y,0);parent.add(m);return m;};
  part(hip,suit+'_tana',0,-.9,tint);part(hip,head,0,-.9);
  const aL=part(hip,suit+'_qol',-arm,.485,tint),aR=part(hip,suit+'_qol',arm,.485,tint);
  const lL=part(root,suit+'_oyoq',-leg,.9,tint),lR=part(root,suit+'_oyoq',leg,.9,tint);
  root.userData={limbs:[aL,aR,lL,lR],hip,female:f};
  return root;
}
const CHOPON=['#2f6b4a','#5a3a7a','#8a2f2a','#2a4f8a','#7a5a2a','#1f6a70'];
const rest=p=>{const u=p.userData;u.hip.position.set(0,.9,0);u.hip.rotation.set(0,0,0);for(const l of u.limbs){l.rotation.set(0,0,0);l.visible=true;}};
const walkLegs=(p,t,k=.45)=>{const L=p.userData.limbs,s=Math.sin(t)*k*(p.userData.female?.5:1);L[2].rotation.x=s;L[3].rotation.x=-s;L[0].rotation.x=-s*.7;L[1].rotation.x=s*.7;};
const dance=(p,t)=>{const L=p.userData.limbs,h=p.userData.hip;
  L[0].rotation.set(.35+Math.sin(t*3)*.25,0,-1.9-Math.sin(t*6)*.35);L[1].rotation.set(.35-Math.sin(t*3)*.25,0,1.9-Math.sin(t*6)*.35);
  h.rotation.z=Math.sin(t*3)*.09;h.position.y=.9+Math.abs(Math.sin(t*6))*.035;L[2].rotation.x=Math.sin(t*6)*.12;L[3].rotation.x=-Math.sin(t*6)*.12;};
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const mix=(a,b,k)=>a+(b-a)*k;

// ----- musiqa: karnay, surnay, doira (joyida sintez qilinadi) -----
function makeMusic(volume){
  let ac,out,noise,next=0,step=0;
  const NOTES=[392,415,494,523,587,622,740,784];
  const TUNE=[4,4,5,4,3,2,3,4, 4,5,6,7,6,5,4,4, 3,4,3,2,1,2,1,0, 2,3,4,5,4,3,2,2];
  const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);};
  const voice=(type,f,to,t,v,a,d,filter)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+a+d);env(g,t,v,a,d);
    let n=o;if(filter){const q=ac.createBiquadFilter();q.type='bandpass';q.frequency.value=filter;q.Q.value=1.4;n.connect(q);n=q;}n.connect(g).connect(out);o.start(t);o.stop(t+a+d+.05);};
  const tak=(t,v)=>{const s=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();s.buffer=noise;q.type='highpass';q.frequency.value=2600;env(g,t,v,.002,.07);s.connect(q).connect(g).connect(out);s.start(t);s.stop(t+.12);};
  return {
    start(){
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      if(!ac){ac=new C();noise=ac.createBuffer(1,ac.sampleRate/5,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
      ac.resume();out=ac.createGain();out.connect(ac.destination);next=ac.currentTime+.1;step=0;
    },
    // melody=false: kurashda faqat doira
    tick(playing,melody){
      if(!ac||!out)return;out.gain.value=playing?volume():0;
      if(next<ac.currentTime)next=ac.currentTime+.05;
      while(next<ac.currentTime+.25){
        const b=step%6,t=next;
        if(b===0||b===4)voice('sine',150,55,t,.5,.005,.22);
        if(b===2||b===3||b===5)tak(t,b===5?.16:.26);
        if(melody){const n=NOTES[TUNE[step%TUNE.length]];voice('sawtooth',n*(step%4?1:1.03),n,t,.07,.02,.2,1500);
          if(step%48===0)for(const [d,f] of [[0,98],[1.3,147]])voice('sawtooth',f*.92,f,t+d,.22,.15,1.1,520);}
        next+=.17;step++;
      }
    },
    stop(){out?.disconnect();out=null;}
  };
}

export function makeScenes({scene,world,player,yaw,volume,sfx,toast}){
  const music=makeMusic(volume),root=new THREE.Group();scene.add(root);
  let S=null; // hozirgi sahna
  const css=document.head.appendChild(document.createElement('style'));
  css.textContent=`body.sahna>:not(#game):not(#sahna):not(#menu):not(#set):not(#fr):not(#xato):not(#inv):not(#trade):not(#intro){visibility:hidden!important}
#sahna{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:7;width:min(440px,94vw);text-align:center;color:#ffeccb;background:#241a15e6;border:2px solid #c99a4b;border-radius:14px;padding:8px 10px;font-weight:700}
#sahna[hidden]{display:none}#sahna .row{display:flex;gap:8px;margin-top:6px}#sahna button{flex:1;min-height:46px;font-size:15px;border:2px solid #ffd08a;border-radius:10px;background:#4a372c;color:#ffeccb}
#sahna button.asosiy{background:linear-gradient(#d9822f,#9c4f1c);flex:2;font-size:18px}
#sahna .iz{position:relative;height:30px;background:#3a2a1c;border:2px solid #c99a4b;border-radius:8px;margin-top:6px;overflow:hidden}
#sahna .iz i,#sahna .iz b{position:absolute;top:0;bottom:0}#sahna .iz i{background:#3f9a35}#sahna .iz b{width:7px;background:#fff}`;
  const panel=document.body.appendChild(document.createElement('div'));panel.id='sahna';panel.hidden=true;
  const el=(tag,parent,text='',cls='')=>{const e=parent.appendChild(document.createElement(tag));e.textContent=text;if(cls)e.className=cls;return e;};

  // Sahna o'yinchi ustida, bulutlardan baland alohida hovlida: devor va daraxtlar to'smaydi.
  // u = o'ngga, v = oldinga
  const Y=100;
  function stage(){
    const O={x:player.pos.x,y:Y,z:player.pos.z};
    const at=(u,v,y)=>new THREE.Vector3(O.x+u,y??O.y,O.z-v);
    const face=(o,du,dv)=>{o.rotation.y=Math.atan2(-du,dv);}; // (du,dv) yo'nalishiga qaratish
    return {at,face,O};
  }
  const add=o=>{root.add(o);return o;};
  function prop(name,st,u,v,y){const m=add(model(name));m.position.copy(st.at(u,v,y));st.face(m,0,-1);return m;}
  function person(st,kind,u,v,du=0,dv=-1,tint){const p=add(makePerson(kind,tint));p.position.copy(st.at(u,v));st.face(p,du,dv);return p;}
  function finish(msg){
    if(!S)return;S=null;root.clear();panel.hidden=true;panel.replaceChildren();document.body.classList.remove('sahna');music.stop();if(msg)toast(msg);
  }
  function begin(data){
    finish();S={t:0,...data};panel.hidden=false;document.body.classList.add('sahna');music.start();
  }

  // ----- TO'Y -----
  function wedding(){
    finish();
    const st=stage(),guests=[],dancers=[];
    prop('hovli',st,0,0).rotation.y=0;
    prop('ravoq',st,0,9.2);
    const groom=person(st,'kuyov',-.42,14),bride=person(st,'kelin',.42,14);
    for(const [kind,u,v,i] of [['ayol0',-2.3,5.6,0],['ayol1',2.3,5.6,1],['ayol2',-2.7,7.6,2],['erkak',2.7,7.6,3],['ayol1',-1.9,9.8,4],['ayol0',1.9,9.8,5]]){
      const p=person(st,kind,u,v,-u,-1,CHOPON[i%6]);dancers.push({p,i,base:p.position.clone()});}
    // cholg'uchilar
    const karnay=[];
    for(const [u,v] of [[-4.3,7],[-4.6,8.6]]){const p=person(st,'erkak',u,v,1,-.4,CHOPON[2]),k=model('karnay');k.position.set(0,.68,-.2);p.userData.hip.add(k);karnay.push(p);}
    const drum=person(st,'chol',-3.9,5.6,1,-.3,CHOPON[3]),d=model('doira');d.position.set(.05,.43,-.36);drum.userData.hip.add(d);
    const horn=person(st,'erkak',-4.2,4.4,1,0,CHOPON[4]),sur=model('surnay');sur.position.set(0,.67,-.14);sur.rotation.x=-.5;horn.userData.hip.add(sur);
    // osh va dasturxonlar
    prop('qozon',st,4.3,6);
    const cook=person(st,'chol',5.35,6,-1,0,CHOPON[0]);
    prop('dasturxon',st,-3.4,11.6);prop('dasturxon',st,3.4,11.6);prop('dasturxon',st,4.4,8.8);
    for(const [kind,u,v,du,dv,i] of [['erkak',-4.4,12.7,0,-1,1],['chol',-2.6,12.7,0,-1,2],['ayol2',2.6,12.7,0,-1,3],['ayol0',4.4,12.7,0,-1,4],['ayol1',5.9,8.8,-1,0,0],['erkak',-1,13.6,0,-1,5]])
      guests.push({p:person(st,kind,u,v,du,dv,CHOPON[i]),i});
    begin({type:'toy',st,groom,bride,dancers,guests,karnay,drum,cook,view:0,dur:45});
    const title=el('div',panel,'Kuyov va kelin kirib kelmoqda!'),row=el('div',panel,'','row');
    const view=el('button',row,'Kamera'),end=el('button',row,'Tugatish');
    view.onclick=()=>{S.view=(S.view+1)%3;};
    end.onclick=()=>finish('To‘y muborak!');
    S.title=title;
  }
  function runWedding(dt){
    const {st,groom,bride,dancers,guests,karnay,drum,cook,t}=S;
    // kelin-kuyov: ravoqdan o'tib, mehmonlarga qarab to'xtaydi
    const v=mix(14,7.4,Math.min(1,t/13));
    for(const [p,u] of [[groom,-.42],[bride,.42]]){
      p.position.copy(st.at(u,v));st.face(p,0,-1);
      if(t<13)walkLegs(p,t*5,.3);
      else{rest(p);
        if(t>30&&t<40){dance(p,t+(u>0?.5:0));st.face(p,-u*2+Math.sin(t*2)*.3,-1);}
        else{p.userData.hip.rotation.x=t>13&&t<16?-.35*Math.sin((t-13)/3*Math.PI):0;p.userData.limbs[u<0?1:0].rotation.z=(u<0?.25:-.25);}}  // ta'zim
    }
    for(const {p,i,base} of dancers){
      rest(p);
      if(t<13){const L=p.userData.limbs;L[0].rotation.x=L[1].rotation.x=1.15+Math.sin(t*9+i)*.25;L[0].rotation.z=.3;L[1].rotation.z=-.3;}   // qarsak
      else{dance(p,t+i*.7);p.position.copy(base);p.rotation.y+=dt*(t>22&&t<28?3.2:0);if(!(t>22&&t<28))st.face(p,-(i%2?1:-1)+Math.sin(t+i)*.8,-.6);}
    }
    for(const {p,i} of guests){rest(p);const L=p.userData.limbs;
      if(t>13&&i%2){L[0].rotation.x=L[1].rotation.x=1.15+Math.sin(t*9+i)*.25;L[0].rotation.z=.3;L[1].rotation.z=-.3;}
      else{L[1].rotation.x=.7+Math.max(0,Math.sin(t*1.4+i*2))*1.1;} }  // piyola
    for(const [i,p] of karnay.entries()){const L=p.userData.limbs;L[0].rotation.x=L[1].rotation.x=1.55;L[0].rotation.z=.3;L[1].rotation.z=-.3;p.userData.hip.rotation.x=.12+Math.sin(t*1.2+i*2)*.12;}
    {const L=drum.userData.limbs;L[0].rotation.x=1.1;L[1].rotation.x=1.1+Math.max(0,Math.sin(t*18))*.35;L[0].rotation.z=.25;L[1].rotation.z=-.3;}
    rest(cook);
    {const L=cook.userData.limbs;cook.userData.hip.rotation.x=-.28;L[0].rotation.x=L[1].rotation.x=1.05+Math.sin(t*3)*.25;L[0].rotation.z=Math.cos(t*3)*.2;L[1].rotation.z=-L[0].rotation.z;}
    S.title.textContent=t<13?'Kuyov va kelin kirib kelmoqda!':t<22?'Kelin salom berdi. Osh tortildi!':t<30?'Lazgi! Hamma o‘yinga!':t<40?'Kelin-kuyov raqsi':'To‘y muborak!';
    if(t>S.dur)finish('To‘y muborak! Baxtli bo‘lishsin!');
  }

  // ----- KURASH -----
  function kurash(onWin){
    finish();
    const st=stage(),y=st.O.y;
    prop('hovli',st,0,0).rotation.y=0;prop('gilam_maydon',st,0,5,y);
    const me=add(makePerson('polvon','#2a62c0')),him=add(makePerson('polvon','#2f8a4a'));
    const ref=add(makePerson('chol','#e9e4d6')),crowd=[];
    [['erkak',-4.2,5],['ayol0',-4.3,6.4],['chol',-3.9,7.8],['ayol2',-2.6,8.8],['erkak',-1.2,9.1],['erkak',1.3,9.1],['ayol1',2.7,8.8],['erkak',3.9,7.8],['ayol2',4.3,6.4],['chol',4.2,5]].forEach(([kind,u,v],i)=>
      crowd.push({p:person(st,kind,u,v,-u,5-v,CHOPON[i%6]),i,y:0}));
    for(const c of crowd)c.y=c.p.position.y;
    begin({type:'kurash',st,y,me,him,ref,crowd,score:[0,0],phase:'salom',pt:0,pos:0,a:.4,w:.24,meter:0,onWin});
    const info=el('div',panel),track=el('div',panel,'','iz'),zone=el('i',track),pin=el('b',track),row=el('div',panel,'','row');
    const go=el('button',row,'Tashlash!','asosiy'),out=el('button',row,'Chiqish');
    go.onpointerdown=e=>{e.preventDefault();throw_();};out.onclick=()=>finish();
    Object.assign(S,{info,zone,pin,go});aim();say('Ta’zim... Oq chiziq yashilga kelganda bosing.');
  }
  const aim=()=>{S.w=.24-(S.score[0]+S.score[1])*.04;S.a=.1+Math.random()*(.8-S.w);S.zone.style.left=S.a*100+'%';S.zone.style.width=S.w*100+'%';};
  const say=text=>S.info.textContent=`Siz (ko‘k) ${S.score[0]} : ${S.score[1]} Polvon (yashil). ${text}`;
  function throw_(){
    if(!S||S.type!=='kurash'||S.phase!=='tutish')return;
    const win=S.pos>=S.a&&S.pos<=S.a+S.w,k=win?0:1;S.score[k]++;
    S.phase='otish';S.pt=0;S.win=win;S.final=S.score[k]===2;S.go.disabled=true;
    say(S.final?(win?'Halol!':'Polvon halol oldi.'):(win?'Yonbosh! Chala!':'Polvon ustun keldi.'));
  }
  function runKurash(dt){
    const s=S,{st,y,me,him,ref,crowd}=s;s.pt+=dt;
    const speed=.7+(s.score[0]+s.score[1])*.2,p=(s.t*speed)%2;s.pos=p<1?p:2-p;s.pin.style.left=`calc(${s.pos*100}% - 3px)`;
    // aylanish: ikki polvon markaz atrofida
    const spin=Math.sin(s.t*.55)*.45,push=Math.sin(s.t*2.3)*.18;
    const put=(o,u,v,du,dv,h=0)=>{o.position.copy(st.at(u,v,y+.06+h));st.face(o,du,dv);};
    const L=o=>o.userData.limbs;
    rest(me);rest(him);rest(ref);put(ref,.9,6.9,-.2,-1);
    const grip=(sign,gap,lean)=>{const o=sign<0?me:him,u=sign*gap*Math.cos(spin)+push,v=5+sign*gap*Math.sin(spin);
      put(o,u,v,-sign*Math.cos(spin),-sign*Math.sin(spin));
      o.userData.hip.rotation.x=-lean;L(o)[0].rotation.x=L(o)[1].rotation.x=1.2+lean*.6;L(o)[0].rotation.z=.12;L(o)[1].rotation.z=-.12;
      const step=Math.sin(s.t*5+sign)*.14;L(o)[2].rotation.x=-.28+step;L(o)[3].rotation.x=.3-step;};
    if(s.phase==='salom'){
      for(const [o,sign] of [[me,-1],[him,1]]){put(o,sign*1.2,5,-sign,0);o.userData.hip.rotation.x=-.6*Math.sin(Math.min(1,s.pt/1.4)*Math.PI);L(o)[1].rotation.set(.7,0,-.5);}
      if(s.pt>1.8){s.phase='tutish';say('Oq chiziq yashilga kelganda bosing.');}
    }else if(s.phase==='tutish'){
      const k=ease(Math.min(1,s.pt/.6));grip(-1,mix(1.2,.42,k),.34+Math.sin(s.t*3)*.07);grip(1,mix(1.2,.42,k),.34-Math.sin(s.t*3)*.07);
    }else{
      // g'olib -1 (men) yoki +1 (polvon); mag'lub uning qarshisida
      const ws=s.win?-1:1,w=s.win?me:him,l=s.win?him:me,p=s.pt,full=s.final;
      const lift=ease((p-.3)/.45),fall=ease((p-.75)/.4),up=ease((p-(full?3.4:2))/.6);
      put(w,ws*mix(.42,.2,ease(p/.3)),5,-ws,0);put(l,-ws*mix(.42,.7,fall),5,ws,0);
      const wh=w.userData.hip,lh=l.userData.hip;
      wh.rotation.x=-.35-.55*ease(p/.35)*(1-ease((p-.9)/.5));wh.position.y=.9-.18*ease(p/.3)*(1-lift);
      L(w)[0].rotation.x=L(w)[1].rotation.x=mix(1.4,2.3,lift)*(1-ease((p-1)/.5));L(w)[2].rotation.x=-.4*(1-fall);L(w)[3].rotation.x=.45*(1-fall);
      // ko'tarish va orqaga (chalada yonga) yiqitish
      const down=(full?.17:.27),hy=mix(mix(.9,1.5,lift),down,fall);
      lh.position.y=mix(hy,.9,up);
      lh.rotation.x=mix(mix(-.35,.6,lift),1.57,fall)*(1-up);lh.rotation.z=full?0:fall*.55*(1-up);
      // oyoqlar gavda bilan birga ko'tariladi
      for(const [i,x] of [[2,-.095],[3,.095]]){const leg=L(l)[i];leg.position.set(x,lh.position.y,0);leg.rotation.x=(mix(mix(0,.3,lift),1.45+(i===2?.15:-.1),fall))*(1-up);}
      L(l)[0].rotation.set(mix(1.2,2.6,lift)*(1-up),0,-.6*fall*(1-up));L(l)[1].rotation.set(mix(1.2,2.6,lift)*(1-up),0,.6*fall*(1-up));
      if(p>1.1&&!s.thud){s.thud=true;sfx('hit');}
      if(full){
        const k=ease((p-1.5)/1);
        if(k>0){wh.rotation.x=0;wh.position.y=.9;L(w)[2].rotation.x=L(w)[3].rotation.x=0;
          put(ref,mix(.9,ws*.2+.55,k),mix(6.9,5,k),0,-1);st.face(w,0,-1);if(k<1)walkLegs(ref,p*8);
          if(k===1){L(w)[1].rotation.set(0,0,2.75);L(ref)[0].rotation.set(0,0,-2.3);L(w)[0].rotation.set(0,0,-2.5);}}
        if(p>2.5&&!s.done){s.done=true;say((s.win?'HALOL! G‘olib — siz! '+(s.onWin()||''):'Halol! Bu safar polvon yutdi.'));s.go.textContent='Yana kurashish';s.go.disabled=false;s.go.onpointerdown=e=>{e.preventDefault();kurash(s.onWin);};}
      }else if(p>2.9){s.phase='tutish';s.pt=0;s.thud=false;s.go.disabled=false;for(const [i,x] of [[2,-.095],[3,.095]])L(l)[i].position.set(x,.9,0);aim();say('Yana tutishdi!');}
    }
    for(const {p:o,i,y:by} of crowd){rest(o);o.position.y=by;const cheer=s.phase==='otish'&&s.pt>.8;
      if(cheer){L(o)[0].rotation.z=-2.4-Math.sin(s.t*12+i)*.3;L(o)[1].rotation.z=2.4+Math.sin(s.t*12+i)*.3;o.position.y=by+(s.final?Math.abs(Math.sin(s.t*7+i))*.16:0);}
      else if(i%3===0){L(o)[0].rotation.x=L(o)[1].rotation.x=1.15+Math.sin(s.t*9+i)*.25;L(o)[0].rotation.z=.3;L(o)[1].rotation.z=-.3;}}
  }
  addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&S?.type==='kurash'){e.preventDefault();throw_();}});

  return {
    wedding,kurash,
    get type(){return S?.type||null;},
    update(dt,playing){
      if(!S)return;
      music.tick(playing,S.type==='toy');
      panel.style.display=playing?'':'none';
      if(world.dim||Math.hypot(player.pos.x-S.st.O.x,player.pos.z-S.st.O.z)>6)return finish();
      if(!playing)return;
      S.t+=dt;S.type==='toy'?runWedding(dt):runKurash(dt);
    },
    // sahna markazi (salyut uchun)
    center:()=>S?S.st.at(0,9):null,
    // sahna paytida kamerani boshqaradi (true = boshqardi)
    camera(cam){
      if(!S)return false;
      const {st}=S,tall=cam.aspect<1;let from,to;
      if(S.type==='toy'){
        const t=S.t,sway=Math.sin(t*.16)*(tall?1.2:2.6),close=S.view===1||(S.view===0&&t>30&&t<40);
        if(S.view===2){to=st.at(0,8,Y+.8);from=st.at(Math.sin(t*.12)*8.5,1+Math.cos(t*.12)*1.5,Y+6);}
        else{to=st.at(0,close?7.4:8,Y+1.1);from=st.at(close?sway*.5:sway*.7,close?(tall?2.5:3.8):(tall?.5:3),Y+(close?2:2.7));}
      }else{to=st.at(0,5,Y+.85);from=st.at(Math.sin(S.t*.3)*.5,tall?-.2:1.3,Y+2);}
      cam.position.copy(from);cam.lookAt(to);
      return true;
    }
  };
}
