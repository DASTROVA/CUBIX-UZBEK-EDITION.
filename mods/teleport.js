// Teleport tayoqchasi: qaragan tomonga 12 blokkacha sakraysiz. Yasash: olmos ustida tosh ko'mir.
export default function(cubix){
  cubix.addItem({id:403,name:'Teleport tayoqchasi',color:'#b36bff',recipe:[[27],[20]]});
  cubix.onUse(403,game=>{
    const {eye,dir}=game.aim(),w=game.world;let to=null;
    for(let d=1;d<=12;d+=.5){const x=eye.x+dir.x*d,y=eye.y+dir.y*d,z=eye.z+dir.z*d;
      if(w.get(Math.floor(x),Math.floor(y),Math.floor(z)))break;
      if(!w.get(Math.floor(x),Math.floor(y)+1,Math.floor(z)))to={x,y,z};}
    if(to){Object.assign(game.player.pos,to);game.player.vy=0;}
  });
}
