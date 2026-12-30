# CUBIX modlari
Mod — bitta `.js` fayl (boshqa fayl import qilmaydi). Menyu → "Mod yuklash". Namuna: `mods/namuna.js`.

- `cubix.addItem({id, name, color, recipe})` — id 400–999, recipe: qatorlar, masalan `[[25],[20]]`
- `cubix.onUse(id, game => {})` — buyum ishlatilganda
- `cubix.onTick((dt, game) => {})` — har kadrda
- `cubix.give(id, soni)`, `cubix.toast(matn)`
- `game.player`, `game.world.set(x,y,z,id)`, `game.mobs`

## Yangi imkoniyatlar
- `cubix.addMob({id, name, hp, damage, height, drops, boxes})`, so‘ng `cubix.spawn(id)`
- `cubix.onBreak((game, {id,x,y,z}) => {})`
- `addItem` ichida `icon: 'data:image/png;base64,...'`
