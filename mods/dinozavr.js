// Yangi hayvon: kichik dinozavr. "Dino tuxumi"ni ishlatsangiz paydo bo'ladi.
export default function(cubix){
  const g='#4f9a3a',d='#2f6b25';
  cubix.addMob({id:'dino',name:'Dinozavr',hp:30,height:1.4,drops:[[27,1]],boxes:[
    [.6,.6,1.1,0,.9,0,g],[.4,.45,.6,0,1.5,-.75,g],[.07,.07,.07,-.21,1.6,-.85,'#111111'],[.07,.07,.07,.21,1.6,-.85,'#111111'],
    [.3,.3,.8,0,.9,.9,d],[.12,.2,.8,0,1.3,0,'#f4c430'],
    [.2,.6,.25,-.22,0,0,d,1],[.2,.6,.25,.22,0,0,d,-1]]});
  cubix.addItem({id:402,name:'Dino tuxumi',color:'#8fd46a',recipe:[[20],[8]]});
  cubix.onUse(402,()=>{if(cubix.spawn('dino'))cubix.toast('Dinozavr chiqdi!');});
}
