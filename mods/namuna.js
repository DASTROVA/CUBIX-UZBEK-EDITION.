// Namuna mod: uchar tayoq. Yasash: ko'mir ustida temir.
export default function(cubix){
  cubix.addItem({id:400,name:'Uchar tayoq',color:'#57e6ff',recipe:[[25],[20]]});
  cubix.onUse(400,game=>{game.player.vy=14;cubix.toast('Uchdik!');});
}
