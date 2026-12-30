// Bitta yog'ochni kessangiz, ustidagilar ham tushadi.
export default function(cubix){
  cubix.onBreak((game,{id,x,y,z})=>{
    if(id!==5)return;let n=0;
    for(let k=1;k<20&&game.world.get(x,y+k,z)===5;k++){game.world.set(x,y+k,z,0);n++;}
    if(n)cubix.give(5,n);
  });
}
