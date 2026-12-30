// Chaqmoq qilichi: 8 blok ichidagi dushmanlarni uradi. Yasash: olmos ustida olmos.
export default function(cubix){
  let ready=0;
  cubix.addItem({id:404,name:'Chaqmoq qilichi',color:'#ffe23c',recipe:[[27],[27]]});
  cubix.onUse(404,game=>{
    if(performance.now()<ready)return;ready=performance.now()+3000;
    const near=game.mobs.list.filter(m=>!m.pet&&m.g.position.distanceTo(game.player.pos)<8);
    for(const m of near)game.hit(m,12);
    cubix.toast(near.length?'⚡ Chaqmoq urdi!':'Yaqinda hech kim yo‘q.');
  });
}
