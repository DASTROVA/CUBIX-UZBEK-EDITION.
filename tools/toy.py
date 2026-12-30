# To'y, kurash va aholi (erkak, ayol) modellari -> toy_modellar.js
# Ishga tushirish: pip install bpy; python3 tools/toy.py . [ko'rik.png]
import bpy,bmesh,math,sys,base64,struct,json,random
from mathutils import Vector,Euler
from mathutils.bvhtree import BVHTree
OUT=sys.argv[1];PREVIEW=sys.argv[2] if len(sys.argv)>2 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(7)
MODELS={}
def rgb(h): h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
# koordinatalar o'yinniki: y - yuqori, -z - oldi
class Model:
    def __init__(s,n): s.tris={False:[],True:[]};MODELS[n]=s
    def add(s,bm,color,tint=False,flat=False):
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
        bmesh.ops.triangulate(bm,faces=bm.faces);bm.normal_update()
        for f in bm.faces:
            c=color(f.calc_center_median()) if callable(color) else color
            vs=[tuple(v.co) for v in f.verts]
            ns=[tuple(f.normal if flat else v.normal) for v in f.verts]
            s.tris[tint].append((vs,ns,rgb(c)))
        bm.free()
    # halqalardan silliq shakl: (y, rx, rz[, cx, cz])
    def loft(s,rings,color,seg=14,tint=False,caps=True):
        bm=bmesh.new();R=[]
        for r in rings:
            y,rx,rz=r[:3];cx,cz=(r[3],r[4]) if len(r)>3 else (0,0)
            R.append([bm.verts.new((cx+rx*math.cos(a),y,cz+rz*math.sin(a))) for a in (i*2*math.pi/seg for i in range(seg))])
        for a,b in zip(R,R[1:]):
            for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
        if caps: bm.faces.new(R[0]);bm.faces.new(R[-1][::-1])
        s.add(bm,color,tint)
    def ball(s,size,pos,color,rot=(0,0,0),sub=2,tint=False):
        bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=.5)
        m=Euler(rot).to_matrix()
        for v in bm.verts: v.co=m@Vector((v.co.x*size[0],v.co.y*size[1],v.co.z*size[2]))+Vector(pos)
        s.add(bm,color,tint)
    def box(s,size,pos,color,rot=(0,0,0),bevel=.012,tint=False):
        bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
        for v in bm.verts: v.co.x*=size[0];v.co.y*=size[1];v.co.z*=size[2]
        b=min(bevel,min(size)*.3)
        if b>.003: bmesh.ops.bevel(bm,geom=list(bm.edges),offset=b,segments=1,affect='EDGES',profile=.5)
        m=Euler(rot).to_matrix()
        for v in bm.verts: v.co=m@v.co+Vector(pos)
        bm.normal_update();s.add(bm,color,tint,flat=True)
    # ikki nuqta orasidagi naycha
    def tube(s,a,b,r1,r2,color,seg=8,tint=False):
        a,b=Vector(a),Vector(b);d=b-a;q=d.to_track_quat('Z','Y')
        bm=bmesh.new();R=[[bm.verts.new(p+q@Vector((r*math.cos(i*2*math.pi/seg),r*math.sin(i*2*math.pi/seg),0))) for i in range(seg)] for p,r in ((a,r1),(b,r2))]
        for i in range(seg): bm.faces.new((R[0][i],R[0][(i+1)%seg],R[1][(i+1)%seg],R[1][i]))
        bm.faces.new(R[0][::-1]);bm.faces.new(R[1]);s.add(bm,color,tint)

SKIN,SKIN2,LIP,HAIR,EYE='#d9a074','#c08058','#a8484a','#221711','#1c120c'
# Atlas matosining to'lqinsimon yo'llari
def atlas(cols,f=17.0):
    def c(p):
        a=math.atan2(p.z,p.x);k=a*f/(2*math.pi)*2+math.sin(p.y*38+a*5)*.45+math.sin(p.y*13)*.7
        return cols[int(math.floor(k))%len(cols)]
    return c

# ---------- bosh ----------
def face(m,female):
    m.loft([(1.43,.052,.05),(1.53,.05,.048)],SKIN2,10)
    jaw=.078 if female else .092
    m.loft([(1.50,.035,.04,0,-.02),(1.53,jaw*.78,.086,0,-.008),(1.57,jaw,.102),(1.63,.108,.11),(1.69,.108,.112),(1.74,.098,.104),(1.78,.072,.078),(1.80,.03,.032)],SKIN,18)
    for x in (-.04,.04):
        m.ball((.036,.021,.012),(x,1.645,-.104),'#f4eee6');m.ball((.017,.018,.01),(x,1.645,-.111),'#4a2c18');m.ball((.008,.009,.006),(x,1.645,-.116),EYE,sub=1)
        m.box((.05,.008 if female else .013,.012),(x,1.672,-.109),HAIR,rot=(0,0,-x*2.2),bevel=0)
        if female: m.box((.038,.005,.008),(x,1.658,-.113),EYE,bevel=0)
    m.loft([(1.592,.022,.02,0,-.108),(1.61,.017,.02,0,-.106),(1.65,.008,.01,0,-.102)],SKIN,8)
    m.ball((.046,.014,.016),(0,1.566,-.098),LIP if female else '#9a5c4a');m.ball((.038,.014,.014),(0,1.554,-.095),'#b85a58' if female else '#a86a54')
    for s in (-1,1):
        m.ball((.025,.045,.025),(s*.108,1.63,.005),SKIN2)
        if female: m.ball((.028,.018,.008),(s*.062,1.605,-.09),'#d68a70')

def male_head(n,beard=None,cap='doppi'):
    m=Model(n);face(m,False)
    m.loft([(1.585,.075,.07,0,.042),(1.66,.113,.095,0,.025),(1.72,.112,.114,0,.01),(1.765,.097,.104,0,.006),(1.79,.06,.064)],HAIR,18)
    for s in (-1,1): m.box((.016,.07,.035),(s*.104,1.65,-.045),HAIR)
    m.loft([(1.578,.05,.012,0,-.103),(1.588,.03,.012,0,-.106)],beard or HAIR,8)
    if beard:
        m.loft([(1.43,.025,.02,0,-.075),(1.49,.06,.04,0,-.075),(1.54,.078,.045,0,-.06)],beard,12)
    if cap=='doppi':  # chust do'ppisi: qora, oq qalampir naqshli
        m.loft([(1.735,.114,.119),(1.775,.11,.115),(1.825,.078,.082),(1.845,.02,.022)],'#161616',16)
        for i in range(8):
            a=i*math.pi/4+.39;m.ball((.022,.045,.012),(math.cos(a)*.109,1.772,math.sin(a)*.114),'#f4f1e8',rot=(0,-a+math.pi/2,.5),sub=1)
        m.loft([(1.732,.116,.121),(1.745,.116,.121)],'#e8e4da',16,caps=False)
    if cap=='salla':  # kuyov sallasi
        for i,(y,r) in enumerate(((1.74,.125),(1.775,.132),(1.81,.122),(1.843,.098))):
            m.loft([(y-.022,r*.92,r*.95),(y,r,r*1.04),(y+.022,r*.92,r*.95)],'#fbf8ef' if i%2==0 else '#e9e0c8',18)
        m.loft([(1.86,.075,.08),(1.89,.03,.033)],'#c9a23c',14)
        m.ball((.04,.05,.02),(0,1.79,-.138),'#e0b93e');m.ball((.018,.022,.014),(0,1.792,-.15),'#b3202a')
        m.tube((0,1.81,-.13),(.02,1.97,-.11),.012,.002,'#fbf8ef')

# ---------- erkak tanasi ----------
def male_body(pre,coat,trim,belt,tint,gold=False,short=False):
    m=Model(pre+'_tana')
    hem=.82 if short else .52
    rings=[(hem,.2,.14),(.78,.175,.125),(.95,.15,.105),(1.05,.165,.11),(1.25,.2,.125),(1.37,.215,.12),(1.43,.17,.1),(1.46,.07,.065)]
    col=coat
    if gold:
        def col(p): return '#e8c45a' if (math.sin(p.y*55)*math.sin(math.atan2(p.z,p.x)*14)>.55) else coat
        for i in range(len(rings)-1,0,-1):   # zar naqsh uchun halqalarni zichlash
            a,b=rings[i-1],rings[i]
            for k in (3,2,1): rings.insert(i,tuple(a[j]+(b[j]-a[j])*k/4 for j in range(3)))
    m.loft(rings,col,28 if gold else 18,tint=tint)
    # ko'ylak yoqasi va chopon jiyagi
    m.loft([(1.2,.012,.008,0,-.126),(1.40,.062,.01,0,-.112),(1.455,.05,.012,0,-.07)],'#f6f3ea',8)
    for s in (-1,1):
        m.tube((s*.02,1.19,-.132),(s*.075,1.44,-.095),.013,.013,trim,6)
        m.tube((s*.022,1.0,-.115),(s*.022,1.19,-.132),.011,.011,trim,6)
        m.tube((s*.022,.97,-.116),(s*.05,hem,-.146),.011,.011,trim,6)
    m.loft([(hem-.004,.204,.144),(hem+.03,.199,.139)],trim,18,caps=False)
    # belbog'
    m.loft([(.95,.157,.112),(.99,.168,.118),(1.035,.172,.118)],belt,18)
    m.ball((.07,.06,.04),(.05,.99,-.125),belt)
    for dx,l in ((.03,.2),(.075,.16)): m.box((.04,l,.012),(dx,.97-l/2,-.14),belt,rot=(.08,0,(dx-.05)*2))
    for s in (-1,1): m.ball((.13,.1,.14),(s*.2,1.385,0),coat,tint=tint)
    a=Model(pre+'_qol')   # pivot = yelka, pastga osilgan
    a.loft([(.04,.045,.05),(-.02,.068,.072),(-.28,.052,.055),(-.5,.04,.042),(-.56,.043,.045)],coat,12,tint=tint)
    a.loft([(-.575,.045,.047),(-.545,.045,.047)],trim,12)
    a.loft([(-.66,.022,.032),(-.62,.026,.042),(-.575,.024,.03)],SKIN,10);a.tube((-.0,-.59,-.028),(0,-.645,-.05),.011,.009,SKIN,6)
    l=Model(pre+'_oyoq')  # pivot = son
    if short:  # polvon: kalta ishton, yalang oyoq
        l.loft([(.04,.085,.09),(-.2,.075,.078),(-.45,.058,.062)],'#f1ede2',12)
        l.loft([(-.45,.048,.05),(-.62,.056,.06,0,.01),(-.83,.032,.034),(-.87,.036,.04)],SKIN,12)
        l.loft([(-.9,.052,.11,0,-.035),(-.875,.052,.105,0,-.035),(-.85,.03,.05)],SKIN2,12)
    else:      # ishton va mahsi-etik
        l.loft([(.04,.085,.09),(-.2,.072,.076),(-.45,.055,.058),(-.6,.048,.052)],'#2b2c35',12)
        l.loft([(-.47,.058,.062),(-.62,.06,.066),(-.84,.044,.048),(-.87,.05,.06)],'#1b1411',12)
        l.loft([(-.9,.056,.118,0,-.04),(-.875,.057,.115,0,-.04),(-.835,.04,.065,0,-.012)],'#241a14',14)

# ---------- ayol ----------
def female_head(n,scarf,kind='romol'):
    m=Model(n);face(m,True)
    m.loft([(1.55,.07,.06,0,.055),(1.64,.118,.092,0,.03),(1.71,.115,.11,0,.016),(1.765,.097,.104,0,.008),(1.795,.055,.06)],HAIR,18)
    for s in (-1,1):
        m.ball((.085,.035,.03),(s*.045,1.737,-.088),HAIR,rot=(0,0,-s*.55))
        for i in range(9):   # ikkita o'rim soch
            y=1.56-i*.052;m.ball((.048,.068,.045),(s*(.085+.004*(i%2)-.002*i),y,(.055,.015,-.035,-.085,-.11,-.12,-.125,-.125,-.12)[i]),HAIR,rot=(0,0,(-1)**i*.5),sub=1)
        m.ball((.028,.03,.028),(s*.07,1.095,-.12),'#c22b36')
        m.tube((s*.112,1.612,0),(s*.114,1.575,0),.004,.004,'#e0b93e',5);m.ball((.02,.026,.02),(s*.115,1.565,0),'#e0b93e',sub=1)
    if kind=='romol':
        m.loft([(1.6,.085,.03,0,.092),(1.68,.122,.07,0,.055),(1.725,.122,.115,0,.02),(1.775,.108,.113,0,.012),(1.825,.062,.068,0,.008),(1.84,.015,.018)],scarf,18)
        m.loft([(1.42,.02,.01,0,.14),(1.55,.09,.02,0,.125),(1.66,.11,.03,0,.092)],scarf,10)
        for i in range(9):
            a=-math.pi/2+(i-4)*.23;m.ball((.014,.014,.01),(math.cos(a)*.11,1.765-abs(i-4)*.006,math.sin(a)*.118),'#fbf3d8',sub=1)
    else:  # kelin: tillaqosh va uzun oq ro'mol (harir)
        m.loft([(1.735,.114,.117),(1.785,.106,.11),(1.835,.07,.074),(1.85,.02,.022)],'#c02434',18)
        for i in range(11):
            a=-math.pi/2+(i-5)*.19;x,z=math.cos(a)*.116,math.sin(a)*.121
            m.ball((.022,.03+.02*(i==5),.012),(x,1.756,z),'#f0c84a',sub=1);m.ball((.009,.016,.008),(x,1.728,z),'#f4e8b0' if i%2 else '#c22b36',sub=1)
        m.loft([(.98,.18,.02,0,.24),(1.3,.19,.035,0,.18),(1.55,.15,.04,0,.13),(1.72,.135,.07,0,.075),(1.8,.11,.1,0,.03),(1.855,.05,.055,0,.015)],'#fdfaf4',18)

def female_body(pre,pattern,trim,sleeve,bride=False):
    m=Model(pre+'_tana')
    rings=[(.2,.265,.215),(.34,.248,.198),(.5,.222,.175),(.66,.2,.155),(.8,.178,.132),(.94,.145,.108),(1.04,.118,.09),(1.14,.128,.098),(1.24,.152,.118),(1.33,.162,.112),(1.39,.172,.095),(1.44,.11,.075),(1.47,.055,.052)]
    dense=[rings[0]]
    for a,b in zip(rings,rings[1:]):
        for k in range(1,4): dense.append(tuple(a[j]+(b[j]-a[j])*k/3 for j in range(3)))
    m.loft(dense,pattern,40)
    for s in (-1,1): m.ball((.085,.085,.085),(s*.052,1.25,-.078),pattern)
    m.loft([(.197,.269,.219),(.235,.264,.214)],trim,28,caps=False)
    m.loft([(1.025,.123,.095),(1.065,.123,.095)],trim,20,caps=False)
    for i in range(13):  # marjon
        a=-math.pi/2+(i-6)*.17;m.ball((.019,.019,.015),(math.cos(a)*.078,1.43-(6-abs(i-6))*.017,-.075-(6-abs(i-6))*.008),'#e0b93e' if bride or i%2 else '#c22b36',sub=1)
    if bride:
        for i in range(5): m.ball((.035,.04,.016),((i-2)*.042,1.285-(2-abs(i-2))*.03,-.128),'#f0c84a',sub=1)
    a=Model(pre+'_qol')
    a.loft([(.03,.04,.045),(-.03,.05,.055),(-.26,.042,.045),(-.48,.048,.05),(-.52,.044,.046)],sleeve,14)
    a.loft([(-.535,.046,.048),(-.505,.046,.048)],trim,12)
    a.loft([(-.62,.016,.026),(-.585,.022,.034),(-.53,.022,.026)],SKIN,10);a.tube((0,-.55,-.022),(0,-.6,-.04),.009,.007,SKIN,6)
    a.loft([(-.515,.03,.032),(-.5,.03,.032)],'#e0b93e',10)
    l=Model(pre+'_oyoq')
    l.loft([(0,.065,.07),(-.4,.05,.052),(-.76,.038,.04),(-.8,.05,.052)],pattern,14)
    l.loft([(-.8,.032,.035),(-.86,.03,.034)],SKIN,10)
    l.loft([(-.9,.045,.1,0,-.035),(-.875,.046,.095,0,-.035),(-.845,.03,.05,0,-.01)],'#8a1c2a',14)

male_head('bosh_erkak');male_head('bosh_chol','#d8d4cc');male_head('bosh_kuyov',cap='salla');male_head('bosh_polvon',cap=None)
male_body('erkak','#ffffff','#e3c15a','#b9222e',True)          # rangi o'yinda beriladi
male_body('kuyov','#1d2f6b','#e8c45a','#c99a2e',False,gold=True)
male_body('polvon','#ffffff','#e9e4d6','#c4222c',True,short=True)
female_head('bosh_ayol0','#c22b46');female_head('bosh_ayol1','#f4efe2');female_head('bosh_ayol2','#2f7a5a');female_head('bosh_kelin',None,'kelin')
P=[['#b9152f','#f4c430','#17845a','#f7f1e2','#3a2a7a'],['#6a2b8c','#e83e74','#f7f1e2','#1c8fb0','#f08a24'],['#0f6e54','#f7f1e2','#e3a21d','#8c1d40','#1b2a5c']]
for i,c in enumerate(P): female_body(f'ayol{i}',atlas(c),['#e3c15a','#f4efe2','#e3c15a'][i],atlas(c,8))
female_body('kelin',atlas(['#fbf6ea','#f7e2b0','#fbf6ea','#e9b7b0'],13),'#d9a93a',atlas(['#fbf6ea','#f7e2b0'],7),True)

# ---------- to'y jihozlari ----------
def ring(m,y,r,h,color,seg=20,r2=None): m.loft([(y,r,r),(y+h,r2 or r,r2 or r)],color,seg)
# O'choqda osh qozoni
m=Model('qozon')
for i in range(16):
    a=i*math.pi/8
    if i in (11,12,13): continue
    for j in range(3): m.box((.2,.13,.16),(math.cos(a+j*.2)*.55,.07+j*.135,math.sin(a+j*.2)*.55),['#b86a42','#a95a36','#c47a4e'][(i+j)%3],rot=(0,-a-j*.2+math.pi/2,0))
m.loft([(.22,.18,.18),(.34,.42,.42),(.5,.58,.58),(.64,.66,.66)],'#23211f',26,caps=False)
ring(m,.62,.68,.05,'#35322f',26)
m.ball((1.2,.26,1.2),(0,.66,0),'#d79a2b',sub=3)
for i in range(120):
    a,r=random.random()*6.28,math.sqrt(random.random())*.52;y=.66+.13*math.sqrt(max(0,1-(r/.6)**2))
    k=random.random()
    if k<.5: m.box((.085,.02,.022),(math.cos(a)*r,y,math.sin(a)*r),'#e8731c',rot=(0,random.random()*3,0),bevel=0)
    elif k<.62: m.box((.08,.055,.07),(math.cos(a)*r,y,math.sin(a)*r),'#7a4324',rot=(.2,random.random()*3,0))
    elif k<.75: m.ball((.028,.025,.028),(math.cos(a)*r,y,math.sin(a)*r),'#3b2014',sub=1)
    else: m.ball((.035,.025,.035),(math.cos(a)*r,y+.005,math.sin(a)*r),'#f2c75a',sub=1)
m.ball((.16,.14,.16),(0,.82,0),'#efe2c4')
for i in range(5): m.tube((-.2+i*.09,.03,-.62),(-.08+i*.04,.11,-.3),.035,.035,'#5a361c')
for i in range(9): x=random.uniform(-.2,.2);m.tube((x,.08,-.35),(x*.6,.24+random.random()*.14,-.36),.05,.004,['#ff7a18','#ffc21f','#ff4a12'][i%3],6)
# Dasturxonli so'ri
m=Model('dasturxon')
for x in (-1,1):
    for z in (-.55,.55):
        m.tube((x,0,z),(x,.46,z),.055,.055,'#6d4424')
m.box((2.2,.09,1.3),(0,.48,0),'#8a5a30')
m.box((1.9,.025,1.05),(0,.535,0),'#b5202e')
m.box((1.6,.012,.78),(0,.552,0),'#f4ead0')
for i in range(-7,8):
    for z in (-.46,.46): m.box((.06,.006,.06),(i*.12,.552,z),'#f4ead0' if i%2 else '#1f5c9a',rot=(0,.785,0),bevel=0)
ring(m,.558,.2,.035,'#f1f4f8',24,.3);ring(m,.585,.29,.008,'#1f4e9a',24,.3)
m.ball((.5,.14,.5),(0,.6,0),'#d79a2b',sub=3)
for i in range(46):
    a,r=random.random()*6.28,math.sqrt(random.random())*.2;y=.6+.07*math.sqrt(max(0,1-(r/.25)**2))
    m.box((.05,.014,.018),(math.cos(a)*r,y,math.sin(a)*r),'#e8731c' if i%4 else '#7a4324',rot=(0,a*3,0),bevel=0)
for x,z in ((-.62,.18),(.62,-.18)):   # non
    ring(m,.558,.17,.035,'#d99238',22,.19);
    m.loft([(.558,.16,.16,x,z),(.6,.175,.175,x,z),(.625,.13,.13,x,z)],'#d8933a',22)
    m.loft([(.62,.085,.085,x,z),(.628,.07,.07,x,z)],'#f0c478',18)
    for i in range(10): m.ball((.012,.006,.012),(x+random.uniform(-.05,.05),.63,z+random.uniform(-.05,.05)),'#8a5520',sub=1)
m.loft([(.558,.055,.055,-.55,-.22),(.6,.11,.11,-.55,-.22),(.67,.1,.1,-.55,-.22),(.71,.045,.045,-.55,-.22)],'#1f4e9a',18)
m.ball((.04,.04,.04),(-.55,.73,-.22),'#f4f1ea',sub=1);m.tube((-.46,.62,-.22),(-.36,.69,-.22),.022,.012,'#1f4e9a');m.ball((.035,.1,.035),(-.66,.645,-.22),'#f4f1ea')
for x,z in ((-.3,.27),(.28,.28),(.4,.02),(-.36,-.05)):
    m.loft([(.558,.028,.028,x,z),(.6,.05,.05,x,z)],'#f4f1ea',14);m.loft([(.59,.051,.051,x,z),(.601,.051,.051,x,z)],'#1f4e9a',14)
for i in range(16):
    x,z=.56+random.uniform(-.12,.12),.22+random.uniform(-.1,.1)
    m.ball((.09,.09,.09),(x,.6+random.random()*.05,z),['#c2242c','#e8871c','#7ab52e','#c2242c'][i%4])
for i in range(22): m.ball((.045,.045,.045),(.5+random.uniform(-.08,.08)-.1*(i%3==0),.585+.04*(i%2),-.3+random.uniform(-.06,.06)),'#5a2a6a',sub=1)
# Karnay, doira, surnay (cholg'uchilar qo'lida)
m=Model('karnay')
m.tube((0,0,0),(0,0,-1.5),.017,.026,'#d9a838');m.tube((0,0,-1.5),(0,0,-1.66),.028,.1,'#e8bc48',16);m.tube((0,0,-1.66),(0,0,-1.67),.104,.104,'#a87a22',16)
for z in (-.02,-.45,-.95,-1.45): m.tube((0,0,z),(0,0,z-.04),.035,.035,'#8a6018')
m=Model('surnay')
m.tube((0,0,0),(0,0,-.36),.014,.022,'#7a4a22');m.tube((0,0,-.36),(0,0,-.46),.022,.06,'#8a5a2a',14);m.tube((0,0,.02),(0,0,-.02),.03,.03,'#e0b93e')
m=Model('doira')
m.tube((0,0,.035),(0,0,-.035),.215,.215,'#8a4a22',24);m.tube((0,0,-.035),(0,0,-.039),.195,.195,'#ecdcb4',24)
for i in range(16):
    a=i*math.pi/8;m.ball((.03,.03,.014),(math.cos(a)*.205,math.sin(a)*.205,-.04),'#2a1a10',sub=1)
    m.ball((.035,.035,.012),(math.cos(a+.2)*.17,math.sin(a+.2)*.17,.04),'#d8b04a',sub=1)
for r,c in ((.11,'#a8322a'),(.075,'#ecdcb4'),(.03,'#2f5f3a')): m.tube((0,0,-.039),(0,0,-.041-.001/r*.05),r,r,c,20)
# Gulli ravoq
m=Model('ravoq')
for s in (-1,1):
    m.tube((s*1.35,0,0),(s*1.35,2.1,0),.07,.07,'#f4efe2',10)
    m.loft([(0,.2,.2,s*1.35,0),(.16,.13,.13,s*1.35,0)],'#c9a23c',14)
pts=[(-1.35,y/10,0) for y in range(3,22,2)]+[(math.cos(math.pi-i*math.pi/28)*1.35,2.1+math.sin(i*math.pi/28)*.75,0) for i in range(29)]+[(1.35,y/10,0) for y in range(21,2,-2)]
for a,b in zip(pts,pts[1:]): m.tube(a,b,.045,.045,'#2f6a30',6)
for i,(x,y,z) in enumerate(pts):
    for k in range(3):
        p=(x+random.uniform(-.09,.09),y+random.uniform(-.08,.08),random.uniform(-.1,.1))
        if k==0: m.ball((.17,.06,.1),p,'#3f8a36',rot=(random.random(),random.random(),random.random()*3),sub=1)
        else:
            c=['#e0303c','#f7f1ea','#f27aa4','#f4c430'][(i+k*3)%4];m.ball((.11,.11,.09),p,c,sub=1);m.ball((.04,.04,.04),(p[0],p[1],p[2]-.05),'#f4c430' if c!='#f4c430' else '#a8501c',sub=1)
# Kurash gilami
m=Model('gilam_maydon')
for s,c,h in ((3.6,'#1f4e9a',.03),(3.2,'#f4c430',.036),(3.0,'#2f8a4a',.042)): m.box((s*2,h,s*2),(0,h/2,0),c,bevel=0)
def disc(r,y,c): m.loft([(y-.008,r,r),(y,r,r)],c,40)
disc(2.5,.052,'#f4efe2');disc(2.35,.056,'#b5202e');disc(1.0,.06,'#f4c430');disc(.9,.064,'#b5202e')
for i in range(12):
    a=i*math.pi/6;m.box((.24,.004,.24),(math.cos(a)*2.75,.046,math.sin(a)*2.75),'#f4efe2',rot=(0,-a+.785,0),bevel=0)

# O'zbekcha hovli (to'y va kurash shu yerda). u = x, v = -z
m=Model('hovli')
for i in range(-10,10):
    for j in range(-6,18):
        m.box((.98,.2,.98),(i+.5,-.1,-(j+.5)),['#c99a6a','#bd8a5c','#d2a878'][(i*7+j*3)%3],bevel=0)
m.box((20.6,.5,24.6),(0,-.45,-6),'#6a4a30',bevel=0)
def wall(x,z,w,d,h=2.6):
    m.box((w,h,d),(x,h/2,z),'#e8d3ac',bevel=0)
    m.box((w+.06,.35,d+.06),(x,.18,z),'#a9744a',bevel=0);m.box((w+.1,.16,d+.1),(x,h+.06,z),'#a9502f',bevel=0)
    m.box((w+.03,.24,d+.03),(x,h-.3,z),'#1f5c9a',bevel=0)
wall(-10.2,-6,.45,24.5);wall(10.2,-6,.45,24.5);wall(-6.4,-18.2,7.2,.45);wall(6.4,-18.2,7.2,.45)
for x in [i*.55 for i in range(-18,19)]:
    if abs(x)>3.2: m.box((.17,.17,.04),(x,2.3,-17.95),'#3fb0c8',rot=(0,0,.785),bevel=0)
# peshtoq: ko'k koshinli darvoza
for s in (-1,1):
    m.box((1.1,4.6,.8),(s*2.25,2.3,-18.2),'#d9bd8c',bevel=0)
    m.loft([(0,.42,.42,s*3.15,-18.1),(5.2,.34,.34,s*3.15,-18.1)],lambda p:'#1f5c9a' if (int(p.y*3.2)+int((math.atan2(p.z+18.1,p.x-s*3.15)+4)*3))%2 else '#3fb0c8',14)
    m.ball((.9,.8,.9),(s*3.15,5.4,-18.1),'#2a8fb0')
m.box((3.6,1.3,.8),(0,4.0,-18.2),'#d9bd8c',bevel=0)
for i in range(-8,9):
    for j in range(3):
        m.box((.2,.2,.04),(i*.33,3.6+j*.36,-17.77),['#1f5c9a','#3fb0c8','#f4efe2'][(i+j)%3],rot=(0,0,.785),bevel=0)
m.box((3.4,3.35,.3),(0,1.67,-18.5),'#5a361c')
for i in range(-4,5): m.box((.05,3.1,.04),(i*.37,1.65,-18.33),'#3a2210',bevel=0)
# devorlarda so'zana
def suzani(x,z,ax):
    def at(a,b,off): return (x+(off if ax else a),b,z+(a if ax else off))
    sign=(1 if x<0 else -1) if ax else 1
    def disc(a,b,r,off,c): m.tube(at(a,b,sign*off),at(a,b,sign*(off+.02)),r,r,c,20)
    m.box((.03,1.3,1.8) if ax else (1.8,1.3,.03),at(0,1.35,sign*.0),'#f4ead0',bevel=0)
    for a,b,r in ((0,1.35,.42),(-.6,1.75,.2),(.6,1.75,.2),(-.6,.95,.2),(.6,.95,.2)):
        disc(a,b,r,.02,'#b5202e');disc(a,b,r*.62,.04,'#1c1c24');disc(a,b,r*.3,.06,'#e8871c')
for z in (-3,-10,-15): suzani(-9.94,z,True);suzani(9.94,z,True)
suzani(-6.4,-17.94,False);suzani(6.4,-17.94,False)
# daraxtlar
for x,z in ((-8.6,-16.4),(8.6,-16.4),(-8.8,-6.5),(8.8,-6.5)):
    m.tube((x,0,z),(x,2.3,z),.2,.13,'#6d4a28',8)
    for dx,dy,dz,r in ((0,3.2,0,2.0),(-.7,2.8,.3,1.3),(.7,2.9,-.3,1.4),(.1,3.9,.2,1.3)):
        m.ball((r,r*.85,r),(x+dx,dy,z+dz),'#4f8f36')
    for i in range(14):
        a=random.random()*6.28;m.ball((.13,.13,.13),(x+math.cos(a)*random.uniform(.7,1.0),2.6+random.random()*1.3,z+math.sin(a)*random.uniform(.7,1.0)),'#d63a2a',sub=1)
# chiroqli arqon va bayroqchalar
for z in (-5.5,-11,-16):
    pts=[(i*1.02,3.9-1.1*(1-(i/10)**2),z) for i in range(-10,11)]
    for a,b in zip(pts,pts[1:]):
        m.tube(a,b,.012,.012,'#3a2a20',4)
    for i,(x,y,z_) in enumerate(pts[1:-1]):
        m.tube((x,y,z_),(x,y-.34,z_),.11,.004,['#e0303c','#f4c430','#1f8fb0','#2f9a4a','#f27aa4'][i%5],4)
        m.ball((.09,.11,.09),(x+.5,y-.05+(.02 if i<9 else 0),z_),'#fff2a8',sub=1)

# ---------- yorug'lik "pishirish": quyosh + osmon + soya bo'shliqlari (AO) ----------
SUN=Vector((.35,.75,-.55)).normalized()
DIRS=[Vector((math.cos(i*2.4)*math.sqrt(1-t*t),math.sin(i*2.4)*math.sqrt(1-t*t),t)) for i,t in ((i,(i+.5)/20) for i in range(20))]
def bake(tris):
    V=[Vector(v) for t in tris for v in t[0]]
    bvh=BVHTree.FromPolygons(V,[(i,i+1,i+2) for i in range(0,len(V),3)])
    cache={};out=[]
    for vs,ns,c in tris:
        cols=[]
        for v,n in zip(vs,ns):
            v,n=Vector(v),Vector(n).normalized();key=(tuple(round(x,3) for x in v),tuple(round(x,1) for x in n))
            if key not in cache:
                q=n.to_track_quat('Z','Y');o=v+n*.006
                hit=sum(1 for d in DIRS if bvh.ray_cast(o,q@d,.16)[0] is not None)
                ao=1-.45*hit/len(DIRS)
                if n.y>.99 and v.y<.01: ao=1
                cache[key]=(.66+.2*(n.y*.5+.5)+.24*max(0,n.dot(SUN)))*ao
            k=cache[key];cols.append(tuple(min(255,round(x*k)) for x in c))
        out.append((vs,cols))
    return out
data={};baked={}
for name,m in MODELS.items():
    all_=m.tris[False]+m.tris[True];b=bake(all_);n=len(m.tris[False]);parts=[]
    for tint,sub in ((0,b[:n]),(1,b[n:])):
        if not sub: continue
        pos=bytearray();col=bytearray()
        for vs,cs in sub:
            for v,c in zip(vs,cs): pos+=struct.pack('<3h',*[round(x*1000) for x in v]);col+=bytes(c)
        parts.append([tint,None,0,[0,0,0],base64.b64encode(pos).decode(),base64.b64encode(col).decode()])
    data[name]=parts;baked[name]=b
    print(name,len(all_))
open(OUT+'/toy_modellar.js','w').write('// Blender modellari (tools/toy.py): aholi, to‘y, kurash\nexport const DATA='+json.dumps(data,separators=(',',':'))+';\n')

# ---------- ko'rik rasmi (Cycles) ----------
if PREVIEW:
    sc=bpy.context.scene
    mat=bpy.data.materials.new('v');mat.use_nodes=True;nt=mat.node_tree;nt.nodes.clear()
    at=nt.nodes.new('ShaderNodeAttribute');at.attribute_name='c';em=nt.nodes.new('ShaderNodeEmission');op=nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(at.outputs['Color'],em.inputs['Color']);nt.links.new(em.outputs[0],op.inputs['Surface'])
    lin=lambda x:((x/255+.055)/1.055)**2.4 if x>10 else x/255/12.92
    def place(name,off,tint=None,rot=0):
        t=baked[name];n=len(MODELS[name].tris[False]);M=Euler((0,rot,0)).to_matrix()
        me=bpy.data.meshes.new(name);vs=[]
        for v3,_ in t:
            for v in v3:
                p=M@Vector(v)+Vector(off);vs.append((p.x,-p.z,p.y))
        me.from_pydata(vs,[],[(i,i+1,i+2) for i in range(0,len(vs),3)])
        a=me.color_attributes.new('c','FLOAT_COLOR','POINT');tc=rgb(tint) if tint else (255,255,255)
        for i,(v3,cs) in enumerate(t):
            for j,c in enumerate(cs):
                k=[lin(c[q])*(lin(tc[q]) if i>=n else 1) for q in range(3)];a.data[i*3+j].color=(*k,1)
        me.materials.append(mat);sc.collection.objects.link(bpy.data.objects.new(name,me))
    def person(pre,head,x,z,tint=None):
        f=pre.startswith(('ayol','kelin'))
        place(pre+'_tana',(x,0,z),tint);place(head,(x,0,z))
        for s in (-1,1):
            place(pre+'_qol',(x+s*(.2 if f else .255),1.385,z),tint);place(pre+'_oyoq',(x+s*(.08 if f else .095),.9,z),tint)
    row=[('erkak','bosh_erkak','#2f6b4a'),('erkak','bosh_chol','#5a3a7a'),('ayol0','bosh_ayol0',None),('ayol1','bosh_ayol1',None),('ayol2','bosh_ayol2',None),('kuyov','bosh_kuyov',None),('kelin','bosh_kelin',None),('polvon','bosh_polvon','#2a62c0')]
    for i,(p,h,t) in enumerate(row): person(p,h,(i-3.5)*-.72,0,t)
    place('qozon',(2.4,0,1.6));place('dasturxon',(0,0,1.9));place('ravoq',(-2.6,0,1.7));place('karnay',(1,1.9,1.4),rot=1.57);place('doira',(-1,1.55,1.4))
    cam=bpy.data.cameras.new('c');cam.lens=50;co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
    co.location=(0,7.6,2.4);co.rotation_euler=(math.radians(83),0,math.radians(180))
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.25,.4,.55,1)
    sc.render.engine='CYCLES';sc.cycles.samples=12;sc.view_settings.view_transform='Standard'
    sc.render.resolution_x,sc.render.resolution_y=1600,800;sc.render.filepath=PREVIEW
    bpy.ops.render.render(write_still=True)
