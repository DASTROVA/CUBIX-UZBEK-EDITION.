# Yangi modellar (zombi, skelet, portlovchi qovoq, buyumlar) -> yangi_modellar.js
# Ishga tushirish: python3 tools/yangi.py . /tmp [ko'rik_papkasi]
import sys,os,math,base64
import bpy
SRC=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'gen.py'),encoding='utf-8').read()
def cut(a,b): return SRC[SRC.index(a):SRC.index(b)]
PREVIEW=sys.argv[3] if len(sys.argv)>3 else None
sys.argv=sys.argv[:3]
exec(SRC[:SRC.index('# ---------- MOBLAR')])   # prim, Model

def R(d): return math.radians(d)
# ---------- ZOMBI: yirtiq chopon kiygan, qo'llari oldinga cho'zilgan ----------
m=Model('zombi')
SK,SK2,VEST,SHIRT,PANT,DARK='#86a377','#6c8a60','#6d4b32','#c9bb93','#3a3f4a','#2a2119'
m.box((.52,.64,.3),(0,1.02,.02),SHIRT,.05,1.08,rot=(R(-8),0,0))
for s in (-1,1):
    m.box((.17,.66,.33),(s*.19,1.03,.02),VEST,.04,rot=(R(-8),0,0))
    for y in (.74,.9): m.box((.045,.13,.02),(s*.2+(y-.82)*.3,y-.03,-.14),VEST,0,.2,rot=(0,0,R(180)))
m.box((.55,.09,.34),(0,.74,.05),DARK,.015);m.box((.09,.1,.03),(.05,.74,-.135),'#a8863c',.01)
m.box((.2,.12,.02),(-.02,1.08,-.16),SK2,.004,rot=(0,0,R(14)))
for y in (1.05,1.11): m.box((.16,.018,.02),(-.02,y,-.175),'#c4c9a8',0,rot=(0,0,R(14)))
m.box((.46,.44,.44),(0,1.56,-.08),SK,.08,rot=(R(8),0,R(5)))
m.box((.48,.11,.46),(0,1.8,-.06),DARK,.03,rot=(R(8),0,R(5)))
for x,z,h,a in ((-.16,-.2,.11,25),(.02,-.24,.08,-10),(.17,-.1,.13,-30),(-.08,.08,.12,15),(.12,.12,.09,-20)):
    m.box((.08,h,.08),(x,1.87,z),DARK,.015,.3,rot=(0,0,R(a)))
for x,s in ((-.11,.12),(.11,.085)):
    m.box((s,s*.85,.03),(x,1.6,-.305),'#1b2416',.004);m.box((s*.45,s*.45,.02),(x,1.6,-.325),'#f4e04a',0)
m.box((.22,.075,.03),(.01,1.44,-.3),'#231510',.004,rot=(0,0,R(-6)))
for x in (-.05,.06): m.box((.04,.035,.02),(x,1.465,-.318),'#e8e2c4',0)
m.box((.07,.09,.06),(0,1.52,-.31),SK2,.012)
m.box((.1,.03,.02),(.14,1.72,-.3),'#4c5f42',0,rot=(0,0,R(35)))
for s in (-1,1):
    k=dict(part=f'arm{s}',pivot=(s*.36,1.24,-.02),anim='leg',sign=s*.14)
    m.box((.19,.2,.34),(s*.36,1.24,-.14),VEST,.05,**k)
    m.box((.14,.14,.34),(s*.36,1.22,-.45),SK,.035,**k)
    m.box((.17,.11,.16),(s*.36,1.19,-.68),SK2,.03,**k)
    for dx in (-.05,0,.05): m.box((.032,.05,.1),(s*.36+dx,1.16,-.79),SK2,.006,.5,**k)
for s in (-1,1):
    k=dict(part=f'leg{s}',pivot=(s*.14,.72,.03),anim='leg',sign=s)
    m.box((.22,.46,.23),(s*.14,.5,.03),PANT,.04,**k)
    m.box((.16,.2,.17),(s*.14,.2,.03),SK if s>0 else PANT,.03,**k)
    m.box((.23,.12,.32),(s*.14,.06,-.02),DARK,.04,**k)

# ---------- SKELET: yoyli, sadoqli ----------
m=Model('skelet')
B,B2,HOLE,RED,WD='#e6e0c9','#bfb598','#181210','#a5281e','#7a5128'
m.box((.1,.62,.1),(0,1.03,.04),B2,.02)
for i,(y,w) in enumerate(((1.28,.5),(1.16,.46),(1.04,.4),(.93,.3))):
    m.box((w,.055,.06),(0,y,-.11),B,.02)
    for s in (-1,1): m.box((.055,.055,.2),(s*(w/2-.02),y+.01,-.02),B,.015);m.box((w/2,.045,.055),(s*w/4,y+.02,.09),B2,.012)
m.box((.07,.36,.035),(0,1.13,-.14),B,.01)
m.box((.54,.09,.14),(0,1.37,0),B,.03);m.box((.34,.13,.18),(0,.7,.03),B,.04,1.3)
m.box((.4,.075,.22),(0,.77,.03),RED,.012);m.box((.14,.3,.03),(.12,.6,-.09),RED,.008,1.3)
m.box((.09,.14,.09),(0,1.45,.03),B2,.02)
m.box((.46,.38,.42),(0,1.7,0),B,.12);m.box((.32,.13,.3),(0,1.47,-.05),B2,.04,.8)
for s in (-1,1):
    m.box((.135,.13,.03),(s*.11,1.71,-.212),HOLE,.012);m.box((.04,.04,.02),(s*.11,1.7,-.233),'#ff5a2a',0)
m.box((.05,.07,.03),(0,1.6,-.212),HOLE,0,.3)
for x in (-.1,-.05,0,.05,.1): m.box((.032,.07,.02),(x,1.5,-.205),B,.004)
m.box((.012,.16,.02),(.09,1.84,-.205),B2,0,rot=(0,0,R(-30)))
m.box((.19,.52,.19),(.13,1.14,.22),'#6d4a28',.04,rot=(0,0,R(-28)))
for dx,dy in ((0,0),(.07,.02),(-.05,.04)):
    m.box((.025,.2,.025),(.27+dx,1.45+dy,.22),WD,0,rot=(0,0,R(-28)));m.box((.07,.09,.02),(.31+dx,1.53+dy,.22),RED,0,rot=(0,0,R(-28)))
for s in (-1,1):
    k=dict(part=f'arm{s}',pivot=(s*.31,1.34,0),anim='leg',sign=s*.12)
    m.box((.09,.09,.34),(s*.33,1.31,-.14),B,.025,**k);m.box((.11,.11,.09),(s*.33,1.3,-.31),B2,.03,**k)
    m.box((.075,.075,.3),(s*.33,1.29,-.48),B,.02,**k);m.box((.1,.09,.11),(s*.33,1.28,-.66),B2,.025,**k)
    if s<0:   # yoy chap qo'lda
        for i in range(-3,4):
            y=i*.14;m.box((.05,.17,.06),(-.33,1.28+y,-.72+i*i*.026),WD,.012,rot=(R(i*15),0,0),**k)
        m.box((.07,.15,.08),(-.33,1.28,-.72),RED,.015,**k);m.box((.012,.82,.012),(-.33,1.28,-.49),'#f4f1ea',0,**k)
for s in (-1,1):
    k=dict(part=f'leg{s}',pivot=(s*.12,.68,.03),anim='leg',sign=s)
    m.box((.095,.32,.095),(s*.12,.52,.03),B,.025,**k);m.box((.13,.1,.13),(s*.12,.35,.03),B2,.035,**k)
    m.box((.08,.28,.08),(s*.12,.19,.03),B,.02,**k);m.box((.16,.08,.26),(s*.12,.04,-.03),B2,.025,**k)

# ---------- PORTLOVCHI QOVOQ: ildiz oyoqli, piligi yonib turadi ----------
m=Model('portlovchi')
O1,O2,GLOW,INK,STEM,ROOT='#e8701c','#c8520f','#ffd23a','#22100a','#4f7a2a','#6d4a28'
m.ball((.7,.62,.7),(0,.66,0),O2)
for i in range(8):
    a=i*math.pi/4
    m.ball((.36,.66,.36),(math.sin(a)*.24,.66,math.cos(a)*.24),O1 if i%2 else O2,rot=(0,a,0))
for s in (-1,1):
    m.box((.17,.11,.05),(s*.14,.77,-.425),INK,.006,.45,rot=(0,0,R(s*20+180)));m.box((.065,.05,.03),(s*.13,.755,-.455),GLOW,0)
    m.box((.21,.045,.05),(s*.14,.865,-.43),INK,.006,rot=(0,0,R(s*24)))
for i,x in enumerate((-.16,-.08,0,.08,.16)):
    m.box((.095,.08,.05),(x,.55+(i%2)*.04,-.43+abs(x)*.12),INK,.004);m.box((.04,.03,.02),(x,.55+(i%2)*.04,-.46+abs(x)*.12),GLOW,0)
m.cyl((.15,.2,.15),(0,1.04,0),STEM,.65,rot=(0,0,R(-12)),seg=6)
for s,c in ((-1,'#67a036'),(1,'#4f8a2a')): m.box((.24,.035,.14),(s*.17,.99,.04*s),c,.01,.5,rot=(0,R(s*25),R(-s*14)))
for p,a in (((.05,1.17,0),-30),((.12,1.25,0),-55),((.2,1.28,0),-85)): m.box((.03,.11,.03),p,'#3a3634',0,rot=(0,0,R(a)))
m.ball((.11,.11,.11),(.27,1.285,0),'#ff7a1a');m.ball((.065,.065,.065),(.27,1.29,-.05),'#fff6a8')
for i,(x,z) in enumerate(((-.23,-.2),(.23,-.2),(-.23,.22),(.23,.22))):
    k=dict(part=f'leg{i}',pivot=(x,.42,z),anim='leg',sign=(1 if i in (0,3) else -1)*.8)
    m.box((.12,.28,.12),(x*1.08,.26,z*1.08),ROOT,.03,1.3,**k);m.box((.17,.11,.22),(x*1.15,.075,z*1.15-.03),'#4a3018',.035,**k)
    m.box((.05,.05,.12),(x*1.15+(.08 if x>0 else -.08),.04,z*1.15),ROOT,.01,rot=(0,R(35 if x>0 else -35),0),**k)

# ---------- yungi qirqilgan qo'y ----------
m=Model('qoy_yalang')
SKIN,F='#e3c6ac','#6e5442'
m.box((.44,.38,.72),(0,.7,0),SKIN,.11);m.box((.3,.05,.5),(0,.9,.02),'#efd9c4',.015)
m.box((.32,.36,.34),(0,1.0,-.52),F,.09);m.box((.22,.18,.14),(0,.91,-.71),'#8a6c57',.05);m.ball((.3,.18,.24),(0,1.2,-.48),'#fbf6ea')
for s in (-1,1): m.box((.18,.07,.1),(s*.24,1.06,-.48),F,.02,rot=(0,0,-s*.4))
m.eyes(1.06,-.695,.09);m.box((.1,.03,.02),(0,.87,-.785),'#3b2a1c',0);m.ball((.13,.13,.13),(0,.76,.39),'#f1ead9')
m.legs('#5b4636',.53,.15,.25,.12)

# ---------- BUYUMLAR ----------
T,IRON,IR2,DW,WOOD='#ffffff','#c4cad4','#8b919c','#6d4a28','#a8763f'
def bucket(n,fill=None):
    mm=Model(n)
    mm.cyl((.56,.58,.56),(0,-.08,0),IRON,1.36,seg=12)
    mm.cyl((.6,.06,.6),(0,-.34,0),IR2,1.05,seg=12);mm.cyl((.8,.08,.8),(0,.22,0),IR2,1.0,seg=12)
    mm.cyl((.68,.025,.68),(0,.27,0),fill or '#2a2d33',seg=12)
    if fill:
        for x,z,c in ((-.12,-.08,'#ffffff' if fill.startswith('#3') else '#ffd23a'),(.14,.06,'#8cc4f5' if fill.startswith('#3') else '#ffb020')): mm.box((.16,.012,.06),(x,.29,z),c,0)
    for s in (-1,1):
        mm.box((.045,.26,.045),(s*.39,.36,0),DW,.01,rot=(0,0,R(s*22)));mm.box((.09,.09,.09),(s*.39,.23,0),IR2,.02)
    mm.box((.56,.05,.05),(0,.49,0),DW,.012)
bucket('chelak');bucket('chelak_suv','#3a7ed4');bucket('chelak_lava','#f0641c')
m=Model('qalqon')
for i,x in enumerate((-.25,0,.25)): m.box((.24,.82,.1),(x,.06,0),WOOD if i!=1 else '#bb8a50',.02)
m.box((.62,.2,.1),(0,-.42,0),WOOD,.03,.5,rot=(0,0,R(180)))
m.box((.8,.08,.13),(0,.49,0),IRON,.02)
for s in (-1,1): m.box((.07,.84,.13),(s*.385,.07,0),IRON,.015);m.box((.37,.07,.13),(s*.22,-.45,0),IRON,.015,rot=(0,0,R(s*30)))
m.box((.34,.34,.05),(0,.07,-.07),'#1f4e8c',.01,rot=(0,0,R(45)));m.box((.22,.22,.05),(0,.07,-.095),'#f2c522',.01,rot=(0,0,R(45)));m.ball((.19,.19,.14),(0,.07,-.12),IRON)
for x in (-.28,.28):
    for y in (-.28,.38): m.ball((.07,.07,.05),(x,y,-.065),IR2)
m=Model('qaychi')
for s in (-1,1):
    a=R(s*24)
    m.box((.1,.58,.05),(-math.sin(a)*.28,math.cos(a)*.28,s*.025),IRON,.012,.35,rot=(0,0,a))
    m.box((.09,.3,.07),(math.sin(a)*.17,-math.cos(a)*.17,s*.02),IR2,.015,rot=(0,0,a))
    cx,cy=math.sin(a)*.44,-math.cos(a)*.44
    for i in range(8):
        b=i*math.pi/4;m.box((.1,.07,.09),(cx+math.cos(b)*.13,cy+math.sin(b)*.13,s*.02),'#b8322c',.02,rot=(0,0,b+math.pi/2))
m.ball((.13,.13,.14),(0,0,0),'#f2c522')
m=Model('narvon')
for x in (-.3,.3): m.box((.1,1.0,.1),(x,0,0),DW,.015)
for y in (-.36,-.12,.12,.36): m.box((.54,.08,.07),(0,y,0),'#c49a62',.015)
def stair(n,c):
    mm=Model(n);mm.box((1,.5,1),(0,-.25,0),c,.025);mm.box((1,.5,.5),(0,.25,.25),c,.025)
    for y,z in ((-.25,-.502),(.25,-.002)): mm.box((.96,.018,.006),(0,y,z),DW,0)
    for x,y,z in ((-.2,-.12,-.503),(.25,-.37,-.503),(.05,.37,-.003),(-.3,.13,-.003)): mm.box((.02,.22,.006),(x,y,z),DW,0)
PLANKS=['#bd9156','#8f8a4a','#7a5232','#e3d3a0','#5a3a22','#d8c85a','#c98a7a']
for i,c in enumerate(PLANKS): stair(f'zina{i}',c)
m=Model('qayiq_b')
m.box((.6,.1,1.0),(0,-.14,0),DW,.02)
for x in (-.34,.34): m.box((.1,.3,1.04),(x,.02,0),'#b98f55',.025);m.box((.13,.06,1.08),(x,.19,0),DW,.012)
for z in (-.54,.54): m.box((.76,.3,.1),(0,.02,z),'#a67c48',.025);m.box((.8,.06,.13),(0,.19,z),DW,.012)
for z in (-.18,.22): m.box((.58,.06,.14),(0,.06,z),'#c49a62',.012)
m=Model('qarmoq')
m.box((.075,1.15,.075),(-.08,0,0),DW,.015,.7,rot=(0,0,R(-40)));m.box((.1,.26,.1),(-.38,-.36,0),WOOD,.025,rot=(0,0,R(-40)))
m.box((.014,.74,.014),(.29,.07,0),'#eeeeee',0);m.ball((.13,.16,.13),(.29,-.33,0),'#e03a2f');m.ball((.13,.08,.13),(.29,-.28,0),'#ffffff')
m=Model('ip')
m.ball((.6,.55,.55),(0,0,0),'#e9e6dc')
for i in range(5):
    a=R(-60+i*30);m.box((.66,.035,.035),(0,math.sin(a)*.14,-.27),'#ffffff',.006,rot=(0,0,a*.6))
m.box((.035,.4,.035),(.3,-.26,0),'#ffffff',.006,rot=(0,0,R(35)))
def fish(n,c,c2,cooked):
    mm=Model(n);mm.ball((.82,.46,.26),(-.08,0,0),c);mm.ball((.6,.24,.27),(-.1,-.09,0),c2)
    mm.box((.26,.4,.08),(.4,0,0),c,.02,.3,rot=(0,0,R(90)));mm.box((.26,.14,.06),(-.05,.24,0),c,.02,.4)
    mm.box((.1,.1,.03),(-.34,.05,-.13),'#ffffff',0);mm.box((.05,.05,.03),(-.35,.05,-.15),'#14202a',0)
    if cooked:
        for x in (-.16,0,.16): mm.box((.04,.3,.02),(x,0,-.135),'#4a2410',0,rot=(0,0,.5))
fish('baliq_xom','#5f9cc4','#d8e8ef',False);fish('baliq_pishgan','#b9752f','#e0b06a',True)

# ---------- eksport ----------
exec(cut('# ---------- eksport ----------',"open(OUT+'/models.js'"))
exec(cut('# ---------- ikonkalar','MATS=['))
ITEMS={24:('narvon',None),330:('qayiq_b',None),331:('qarmoq',None),332:('ip',None),333:('baliq_xom',None),334:('baliq_pishgan',None),
 335:('chelak',None),336:('chelak_suv',None),337:('chelak_lava',None),338:('qalqon',None),339:('qaychi',None)}
STAIRS=[104,114,124,134,144,108,128]   # har biri 4 ta raqam: blocks.js bilan bir xil
for i,b in enumerate(STAIRS): ITEMS[b]=(f'zina{i}',None)
# ikonka kamerasi modelning orqasidan qaraydi: old tomoni muhimlarini 180° buramiz
def front(n,tint='#ffffff'):
    parts=MODELS[n].parts;old={k:p['tris'] for k,p in parts.items()}
    for p in parts.values(): p['tris']=[([(-q[0],q[1],-q[2]) for q in v],nn,c) for v,nn,c in p['tris']]
    out=icon(n,tint)
    for k,p in parts.items(): p['tris']=old[k]
    return out
ic={k:front(n) for k,(n,t) in ITEMS.items()}
open(OUT+'/yangi_modellar.js','w').write('// Blender modellari (tools/yangi.py)\nexport const DATA='+json.dumps(data,separators=(',',':'))+';\nexport const ICONS='+json.dumps(ic,separators=(',',':'))+';\nexport const ITEM3D='+json.dumps({k:list(v) for k,v in ITEMS.items()},separators=(',',':'))+';\n')
print('models',len(data),'tris',total,'icons',len(ic))
if PREVIEW:
    sc.render.resolution_x=sc.render.resolution_y=360
    for n in ('zombi','skelet','portlovchi','qoy_yalang'):
        open(f'{PREVIEW}/{n}.png','wb').write(base64.b64decode(front(n).split(',')[1]))
    for k,(n,t) in ITEMS.items(): open(f'{PREVIEW}/i{k}.png','wb').write(base64.b64decode(ic[k].split(',')[1]))
