// Yangi boss: Tosh gigant. Yasash: oltin ustida ko'mir.
export default function(cubix){
  const s='#7d7f86',d='#55575e';
  cubix.addMob({id:'gigant',name:'Tosh gigant',hp:160,damage:6,height:2.8,drops:[[27,8],[26,8]],boxes:[
    [1.3,1.3,.8,0,1.7,0,s],[.7,.6,.6,0,2.65,0,d],[.14,.1,.05,-.17,2.7,-.32,'#ff5a1f'],[.14,.1,.05,.17,2.7,-.32,'#ff5a1f'],
    [.4,1.4,.4,-.9,1.5,0,d],[.4,1.4,.4,.9,1.5,0,d],[.45,1.05,.45,-.35,0,0,d,1],[.45,1.05,.45,.35,0,0,d,-1]]});
  cubix.addItem({id:405,name:'Gigant toshi',color:'#ff5a1f',recipe:[[26],[20]]});
  cubix.onUse(405,()=>{if(cubix.spawn('gigant'))cubix.toast('Tosh gigant uyg‘ondi!');});
}
