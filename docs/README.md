# CUBIX, 3-bosqich
Yangi: slotli inventar, verstak, pechka, rudalar, survival/creative, jon, ochlik, kun-tun, yomg‘ir, qo‘y va tungi Soya.
Yangi: qo‘l, qahramon (V), inventar (E), yangi teksturalar, koshin, paxta.
SPCK: ZIP'ni import qiling, index.html'ni preview qiling. Three.js CDN'dan olinadi, internet kerak.

Bor: chunk'li cheksiz dunyo (o'rmon, cho'l, qor, suv, tog'), daraxtlar, qazish, qo'yish, to'qnashuv, suzish,
blok inventari, taxta yasash, IndexedDB saqlash, sensorli boshqaruv.

Yo'q: greedy meshing, g'orlar, rudalar, sudrab tashlanadigan inventar, 3x3 crafting, pechka, sandiq, sog'liq/ochlik,
kun-tun, moblar, uchinchi shaxs, multiplayer, sozlamalar, PWA, Capacitor.

Test: faqat JavaScript sintaksisi tekshirilgan. Brauzerda va telefonda sinalmagan.

## 4-bosqich
Rudalar (ko‘mir, temir, oltin, olmos), 5 xil kirka, qilich, lapatka, bolta; 4 xil zirh; retseptlar kitobi.

## Hotspot rejimi (Termux + Node.js)
1. Host telefonda hotspot yoqing, do‘stlar ulansin.
2. Termux: pkg install nodejs, so‘ng CUBIX papkasida: node server.js
3. Ekranda chiqqan manzilni brauzerda oching.
Sinxron: o‘yinchilar harakati va bloklar. Mob, inventar, pechka sinxron emas. Server o‘chsa dunyo yo‘qoladi.

## 5-bosqich
Yangi kirish ekrani, yog‘och uslubidagi inventar, 18 ta blok, yorilish va parcha animatsiyalari, zarar effekti, tajriba.

## 6-bosqich
Yangi inventar oynasi, zirh slotlari va qahramon ko‘rinishi, o‘ng tomonda yasash mumkin bo‘lgan narsalar.

## 7-bosqich
Yerda turadigan predmetlar (Q yoki “Tashlash”), burchak va oyoq soyalari, sozlamalar, telefon joylashuvi.

## 8-bosqich
Blok teksturalari qayta chizildi, 3D inventar belgilari, soyali predmet belgilari, mob va oyna teksturalari.

## 9-bosqich
**Internetda birga o‘ynash:** Do‘stlar bilan → Xona ochish → 5 belgili kodni do‘stga ayting. Do‘st kodni yozib “Ulanish”ni bosadi (8 kishigacha).
- Ikkalasida ham o‘yin ochiq va internet bo‘lishi kerak. Xona egasi o‘yinni yopsa yoki fonga olsa, xona to‘xtaydi.
- PeerJS (WebRTC) bepul umumiy signal serveridan foydalanadi. Ba’zi mobil tarmoqlarda ulanmasligi mumkin; unda Wi‑Fi yoki hotspotda sinang.
- Mehmonning o‘z saqlangan dunyosiga tegilmaydi. Pechka va yerdagi predmetlar sinxron emas.

**Olamlar:** verstakda darvoza yasang (8 ta tosh g‘isht + olmos = Yulduz; + oltin quyma = Cho‘g‘). Darvozaga “Qo‘yish” bilan bosiladi. Yulduz olamida boss: Yulduz ajdari.
**Rels:** rels, tezlatkich rels, aravacha. Aravachaga “Qo‘yish” bilan minib, W/joystik bilan yuriladi.
**Yotoq:** 3 paxta (yoki oq jun) + 3 taxta. Tunda uxlash va qayta tug‘ilish joyi.
**Moblar:** sigir, tovuq, tuya, o‘rgimchak; Yulduz kiyigi, Bo‘shliq ko‘zi; Cho‘g‘ maxluq, Olov ruhi, Kul toshbaqasi.
Yoqutdan yangi asbob va zirh yasaladi.

## 12-bosqich (1.1)
- Moblar, qahramon, savdogar, asboblar, buyumlar, sandiq, tandir, rasta, mash‘ala va aravacha **Blender**’da yasalgan (`tools/gen.py`; natija: `models.js`, `icons.js`).
- Qayta yasash: `pip install bpy`, so‘ng loyiha papkasida `python3 tools/gen.py . /tmp`.
- Yangi musiqa (dutor va doira), tushayotgan barglar, yurganda chang, gradient osmon, quyosh va oy.
- Tiniqroq tasvir; telefon qiynalsa tiniqlik o‘zi pasayadi.

## 11-bosqich (1.0)
- **Ovoz va musiqa:** Sozlamalarda balandligi alohida.
- **Sandiq:** verstakda 8 taxta.
- **Mash‘ala:** ko‘mir + tayoq (4 ta). G‘or va uylarni yoritadi.
- **Dehqonchilik:** chim qazisangiz ba’zan urug‘ tushadi. Lapatka bilan “Qo‘yish” yerni haydaydi, urug‘ ekiladi, taxminan 2 daqiqada yetiladi.
- **Tandir:** 8 g‘isht. Verstakda 3 bug‘doy = xamir, tandirda yoqilg‘i bilan yopib non qilinadi.
- **Kamon:** 3 tayoq + 3 paxta. O‘q: tosh + tayoq + pat (ustma-ust).
- **Choyxona va savdogar:** boshlanish joyi yonida va dunyo bo‘ylab. Cho‘lda xazinali minora.
- **Qovun:** dashtda o‘sadi.
- **PWA:** https orqali ochilganda telefonga o‘rnatiladi va oflayn ishlaydi.
- G‘or va choyxonalar faqat **yangi dunyoda** paydo bo‘ladi. Eski saqlangan dunyo o‘zgarmaydi.
- Tuzatildi: inventar to‘lganda buyum yo‘qolishi, do‘stlar bilan pechkaning tez ishlashi.

## 10-bosqich
Yangi biomlar: gilos bog‘i, lolazor, dasht, changalzor (cho‘lda kaktus). Eshik: 6 taxta (verstakda), “Qo‘yish” bilan ochiladi.
Animatsiyalar: moblar oyog‘i va qanoti, do‘stlarning yurishi va urishi, eshik, suv va lava oqishi, bulutlar, qo‘l tebranishi.

## Biom qishloqlari
- Har biomda o‘z qishlog‘i: o‘rmon, cho‘l, qor, gilos bog‘i, dasht, changalzor, lolazor.
- Faqat **yangi dunyoda** paydo bo‘ladi (Menyu → Yangi dunyo). Eski saqlangan dunyo o‘zgarmaydi.
- Kod: `biom_qishloq.js`.

## Sarguzasht
- Qishloqqa kirganda nomi chiqadi, xaritada “K” bilan belgilanadi.
- Aholi kunduzi ko‘chada, kechasi uyida. Savdogar va oqsoqol (topshiriqlar) bilan gaplashing (kompyuterda F).
- Kechasi qishloqqa hujum bo‘ladi (creative rejimda emas).
- Bosslar: qorli, cho‘l va changalzor qishlog‘i markazida chaqiriladi (G).
- Ot: qishloqdagi otga 5 bug‘doy bering, keyin istalgan joyda R.
- Cho‘lda qum bo‘roni, changalzorda momaqaldiroq (vaqti-vaqti bilan).
- Yer osti xazinalari (xaroba + zinapoya) faqat yangi dunyoda. Kod: `sarguzasht.js`, `xazina.js`, `modellar.js`.

## Meros yangilanishi
Kod: `meros.js`. Qo‘llanma o‘yin ichida: ☰ Yana → Hunar (kompyuterda H).
- **Kulolchilik:** suv bo‘yidan loy qazing. Verstakda xom ko‘za (5 loy) yoki xom lagan (3 loy), pechkada pishiring. Bozorda soting.
- **Gilam:** dastgoh = 3 tayoq + 2 taxta. 3 jun → 3 gilam, 4 xil naqsh.
- **Pillachilik:** pillaxona = 3 taxta + 2 tayoq. 4 tut bargi → 4 pilla → 2 ipak → (4 ipak) atlas mato → atlas chopon.
- **Ariq:** 5 tosh. Ariq yoki suv yonida ekin va ko‘chat 2 barobar tez o‘sadi.
- **Bog‘:** o‘rik, anor, uzum, tut. Ko‘chat: Hunar oynasida 3 bug‘doyga yoki barg sindirganda. Pishgan bargga “Qo‘yish” bilan hosil olinadi.
- **Asalari:** 5 taxta + bug‘doy. 4 blok ichida gul yoki meva daraxti kerak.
- **To‘y [J], Kurash [K], Karvon [L]:** qishloq ichida.
- **Oshiq [O]:** ☰ Yana menyusida.
- **Dev va Ajdarho:** karnay (2 temir + 1 oltin), kechasi chaling. Dev Alpomish kamonini tashlaydi.
- **Xazina xaritasi:** 4 bo‘lakni qo‘lga olib “Qo‘yish”, keyin xaritadagi X joyni qazing.
- Loy, ko‘chat va yangi bloklar eski dunyoda ham ishlaydi. To‘y, kurash va karvon uchun qishloqli dunyo kerak.

## Telefon interfeysi, to‘y va kurash
- Telefonda inventar butun ekranni egallaydi, kataklar kattalashdi. 📗 katalog/retseptlarni ochadi.
- **To‘y** va **Kurash** alohida hovlida o‘tadi (kod: `toy.js`). Kurash: oq chiziq yashilga kelganda “Tashlash!” (kompyuterda Space).
- Qishloq aholisi: erkaklar va ayollar.
- Modellar Blender’da: `python3 tools/toy.py .` → `toy_modellar.js`.
