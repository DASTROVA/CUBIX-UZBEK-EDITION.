exec(open('tools/buyum.py').read().split('def anor')[0])
import bpy,math,base64
exec("S_=bpy.context.scene\n"+open('tools/buyum.py').read().split('S_=bpy.context.scene\n')[1].split('def mesh')[0])
exec("S_.render"+open('tools/buyum.py').read().split("\nS_.render",1)[1].split('data={}')[0])
def P(pts,c,d=.14,z=0):
    # 16x16 to'rdagi shakl, qalinlashtirilgan va qirralari yumshatilgan
    v=[((x-8)/16,(8-y)/16,z) for x,y in pts]
    me=bpy.data.meshes.new('p');n=len(v)
    me.from_pydata(v+[(a,b,c_-d) for a,b,c_ in v],[],[list(range(n))[::-1],list(range(n,2*n))]+[[i,(i+1)%n,(i+1)%n+n,i+n] for i in range(n)])
    bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    o=bpy.data.objects.new('p',me);S_.collection.objects.link(o);me.materials.append(mat(c))
    m=o.modifiers.new('b','BEVEL');m.width=.022;m.segments=2
def L(x0,y0,x1,y1,w,c,z=0):
    dx,dy=x1-x0,y1-y0;l=math.hypot(dx,dy);a,b=-dy/l*w/2,dx/l*w/2
    P([(x0+a,y0+b),(x1+a,y1+b),(x1-a,y1-b),(x0-a,y0-b)],c,.08,z)
def O(x,y,r,c,z=0,sy=1): S((x-8)/16,(8-y)/16,z,r/16,c,sy)
def R(x,y,w,h,c,z=0,d=.14): P([(x,y),(x+w,y),(x+w,y+h),(x,y+h)],c,d,z)
I={};BELGI=range(200,340)
ARM={0:('#a5663a','#d9a63c'),2:('#d5dae0','#3d6fd1'),3:('#f6cf3c','#e0313f'),4:('#43d9d3','#ffffff'),5:('#e8336a','#ffd1dd'),6:('#43302f','#ff7a10'),7:('#323a86','#ffe45c')}
for t,(a,b) in ARM.items():
    def helm(a=a,b=b): P([(2,12),(2,6),(5,3),(11,3),(14,6),(14,12),(11,12),(11,8),(5,8),(5,12)],a,.3);R(7,2,2,6,b,.04);R(2,11,3,1.5,b,.04);R(11,11,3,1.5,b,.04)
    def chest(a=a,b=b): P([(1,4),(5,2),(6,4),(10,4),(11,2),(15,4),(14,8),(12,7),(12,14),(4,14),(4,7),(2,8)],a,.22);O(8,8,1.5,b,.02);R(4,12,8,1.3,b,.04)
    def legs(a=a,b=b): P([(3,2),(13,2),(13,14),(9.5,14),(8,6),(6.5,14),(3,14)],a,.22);R(3,2,10,1.8,b,.04);R(3.5,9,2.5,1.5,b,.04);R(10,9,2.5,1.5,b,.04)
    def boots(a=a,b=b):
        for x,s in ((2,0),(9,1)):
            P([(x,4),(x+4,4),(x+4,10),(x+5,11),(x+5,14),(x,14)],a,.22);R(x,4,4,1.5,b,.04);R(x,12.6,5,1.4,b,.04)
    for k,f in enumerate((helm,chest,legs,boots)): I[200+t*10+k]=f
def don(c,l):
    def f():
        for x,y in [(5,5),(10,4),(7,9),(12,9),(4,12),(10,13)]: O(x,y,1.5,c,0,1.4);O(x-.4,y-.5,.5,l,.08)
    return f
def bugdoy():
    for x in (5,8,11):
        L(8,15,x,6,.7,'#a8861f')
        for y in (2,4,6):
            O(x-1,y,1.2,'#f0c63c',0,1.4);O(x+1,y+.6,1.2,'#d9a521',0,1.4)
    R(6,11,4,1.5,'#b5452f',.05)
def non(c='#c9822f',l='#f3c172'):
    def f():
        O(8,9,6,c,0,.65)
        for x in (5,8,11): L(x-1,9,x+1,6,.9,l,.38)
    return f
def kamon(c,g):
    def f():
        p=[(3,2),(8,3),(12,6),(13,10),(14,14)]
        for a,b in zip(p,p[1:]): L(*a,*b,1.5,c)
        L(3,2,14,14,.35,'#eeeeee');O(11.3,5,1.2,g,.05)
    return f
def oq(): L(3,13,12,4,.8,'#8a5a2e');P([(10,3),(14,2),(13,6)],'#c5ccd4');P([(1,12),(4,11),(4,14),(2,15)],'#d8382c');P([(3,10),(6,10),(5,12)],'#f4f4f4')
def qovun(): P([(1,5),(15,5),(13,11),(8,14),(3,11)],'#f6c445');P([(1,5),(3,11),(8,14),(13,11),(15,5),(14,5),(12,10),(8,12.5),(4,10),(2,5)],'#5f9e3a',.06,.04);[O(x,y,.6,'#fff2c2',.03) for x,y in [(6,8),(9,9),(11,7)]]
def loy(): O(7,9,5,'#a9765f',0,.8);O(11,10,3.5,'#bb8a72',.1);O(5,7,2,'#c59a84',.2)
def koza(c,l):
    def f():
        P([(6,2),(10,2),(9.5,5),(13,8),(13,11),(11,14),(5,14),(3,11),(3,8),(6.5,5)],c,.3);R(5.5,1.5,5,1.4,l,.03);R(3,9,10,1.3,l,.03)
    return f
def lagan(c,l):
    def f(): O(8,9,6.5,c,0,.35);O(8,8,4.5,l,.05,.3);O(8,7.5,2,c,.12,.35)
    return f
def pilla(): O(8,8,4.5,'#fbf3da',0,1.35);[L(4.5,y,11.5,y-2,.35,'#d9c99c',.29) for y in (8,11)]
def mato(c,l):
    def f():
        for y,z in ((3,0),(7,.04),(11,.08)): R(2,y,12,3.6,c,z,.22);R(2,y+1.3,12,.7,l,z+.02,.05)
    return f
def chopon(): P([(1,5),(5,2),(11,2),(15,5),(14,9),(12,8),(13,15),(3,15),(4,8),(2,9)],'#c92c66',.2);L(6,2,8,7,1,'#f4c430',.03);L(10,2,8,7,1,'#f4c430',.03);R(7.6,7,.8,8,'#f4c430',.04);[O(x,y,.8,'#2f7d8c',.05) for x,y in [(5,6),(11,10),(5,12)]];R(3.6,10,9,1.2,'#3b2a7a',.05)
def karnay(): L(2,14,11,5,1.5,'#d9a63c');P([(9,3),(14,1),(15,2),(13,7)],'#f2c552');[O(x,16-x,1.1,'#a87722') for x in (4,8)]
def qoqi(): [O(x,y,2.8,c,z,.75) for x,y,c,z in [(6,6,'#c97a22',0),(10,9,'#b4641a',.1),(5,11,'#de8f2c',.15)]]
def mayiz(): [O(x,y,2,c,z,1.3) for x,y,c,z in [(5,5,'#4a2054',0),(10,5,'#622a6c',.05),(7,9,'#35163d',.12),(12,11,'#4a2054',.1),(5,12,'#622a6c',.05)]]
def tut(): P([(8,1),(13,5),(14,10),(10,13),(8,12),(6,13),(2,10),(3,5)],'#46a53a');L(8,15,8,3,.6,'#b8e08a',.04);[L(8,y,x,y-3,.4,'#b8e08a',.04) for y in (8,11) for x in (5,11)]
def asal(): R(3,5,10,10,'#f2a900',0,.4);R(4,2,8,3,'#8a5a2e',0,.45);R(4,8,8,4,'#fbe7a8',.03,.04);O(8,10,1.3,'#d98c00',.05)
def xarita(full):
    def f():
        P([(2,3),(6,2),(10,4),(14,2),(14,13),(10,15),(6,13),(2,14)] if full else [(3,3),(8,2),(13,6),(11,9),(13,14),(3,13)],'#e8cf8a',.08)
        for x,y in [(4,11),(5,9),(7,8),(8,6)]: O(x,y,.6,'#7a4a22',.04)
        if full: L(10,7,13,10,1,'#d8382c',.04);L(13,7,10,10,1,'#d8382c',.04)
    return f
def qayiq(): P([(1,8),(15,8),(12,13),(4,13)],'#a9713c',.4);R(1,7,14,1.5,'#7a4a22',.03);L(3,14,13,3,.8,'#d9b47a',.1);P([(12,4),(14,1),(15,3)],'#d9b47a',.08,.1)
def qarmoq(): L(2,15,13,2,.9,'#8a5a2e');L(13,2,13,11,.3,'#eeeeee');O(13,11,1.3,'#d8382c');L(13,12,11.5,13.5,.5,'#aab0ba');O(5,11.5,1.4,'#5c636b',.08)
def ip(): O(8,8,5,'#e9e6dc');[L(3,y+2,13,y-2,.6,'#ffffff',.31) for y in (5,8,11)];L(11,12,15,15,.6,'#e9e6dc')
def baliq(c,l):
    def f(): P([(1,8),(4,5),(8,4),(11,7),(15,4),(14,8),(15,12),(11,9),(8,12),(4,11)],c,.22);P([(3,9),(8,11),(10,9)],l,.04,.03);O(4.5,7,.8,'#14202a',.03)
    return f
def chelak(w):
    def f():
        P([(2,5),(14,5),(12,15),(4,15)],'#cfd5dc',.4);R(2,4.5,12,1.5,'#8d959e',.03);R(3.5,11,9,1,'#8d959e',.03)
        for a,b in [((3,5),(5,1)),((5,1),(11,1)),((11,1),(13,5))]: L(*a,*b,.7,'#8d959e')
        if w: P([(3,5.6),(6,4),(10,5),(13,4.5),(12.5,8),(3.5,8)],w,.08,.04)
    return f
def qaychi():
    L(4,2,10,11,1.3,'#d5dae0');L(12,2,6,11,1.3,'#aeb6bf',.05);O(8,8,.8,'#555555',.1)
    for x in (4.5,11.5): O(x,13,2.6,'#d8382c',0,1);O(x,13,1.2,'#5c1512',.12)
I.update({300:don('#b9d05a','#e6f59a'),301:bugdoy,302:non(),303:kamon('#9a6a3a','#d8382c'),304:oq,305:qovun,306:non('#e6cf94','#fff0c8'),310:loy,311:koza('#c4713a','#f0d29a'),312:lagan('#2f7d8c','#f4ead0'),313:koza('#a9806a','#c59a84'),314:lagan('#a9806a','#c59a84'),315:pilla,316:mato('#f4ead0','#d9c08a'),317:mato('#d63a7a','#f4c430'),318:chopon,319:karnay,322:qoqi,323:mayiz,325:tut,326:asal,327:xarita(False),328:xarita(True),329:kamon('#f6d33c','#43d9d3'),330:qayiq,331:qarmoq,332:ip,333:baliq('#5f9fc4','#cfe8f4'),334:baliq('#c4813f','#f0c088'),335:chelak(None),336:chelak('#3b8ee8'),337:chelak('#ff7a10'),339:qaychi})
out={}
for i,f in I.items():
    clear();f();bpy.context.view_layer.update();out[i]=icon(i)
open('belgi_icons.js','w').write("// Blender'da chizilgan (tools/belgilar.py)\nexport const ICONS="+json.dumps(out)+';\n')
