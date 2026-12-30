import bpy,bmesh,struct,base64,json,math
from mathutils import Vector,Matrix
def rgb(h): return [int(h[i:i+2],16)/255 for i in (1,3,5)]
def mat(h):
    m=bpy.data.materials.get(h)
    if m: return m
    m=bpy.data.materials.new(h);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=[c**2.2 for c in rgb(h)]+[1];b.inputs['Roughness'].default_value=.45;return m
def fin(col,bev=0):
    o=bpy.context.object;bpy.ops.object.transform_apply(location=False,scale=True)
    o.data.materials.append(mat(col))
    if bev:
        m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=2
def B(x,y,z,w,h,d,c,bev=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));bpy.context.object.scale=(w,h,d);fin(c,bev)
def S(x,y,z,r,c,sy=1):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=r,location=(x,y,z));bpy.context.object.scale=(1,sy,1);fin(c)
def anor():
    S(0,0,0,.36,'#c41f35',.92);S(-.13,.12,.25,.09,'#f0697a')
    for x in (-.1,0,.1): B(x,.38,0,.07,.16,.07,'#9c1528')
    B(.13,.42,0,.2,.05,.11,'#3f9a3a')
def orik(): S(0,0,0,.34,'#f59a23');S(-.1,.1,.24,.08,'#ffc766');B(0,.38,0,.05,.16,.05,'#6b4321');B(.14,.4,0,.22,.05,.12,'#4fa33c')
def uzum():
    for x,y in [(-.2,.2),(0,.22),(.2,.2),(-.1,.03),(.1,.03),(-.19,-.02),(.19,-.02),(0,-.14),(0,.08),(-.08,-.25),(.08,-.25),(0,-.36)]: S(x,y,(x*7+y*5)%.14,.12,'#7b3fb0')
    B(0,.4,0,.05,.18,.05,'#6b4321');B(.15,.38,0,.22,.05,.14,'#4fa33c')
def totem():
    g='#f6c93c';B(0,.28,0,.42,.4,.3,g,.07);B(0,-.12,0,.3,.42,.22,g,.05);B(0,-.43,0,.36,.2,.24,'#d9a022')
    for s in (-1,1):
        B(.27*s,-.02,0,.24,.13,.18,g);S(.1*s,.3,.16,.055,'#1fbf6a');B(.2*s,.5,0,.1,.1,.18,'#d9a022')
    B(0,.18,.17,.1,.1,.08,'#b8801a');B(0,-.08,.12,.12,.12,.04,'#e0313f')
def qalqon():
    B(0,.08,0,.72,.66,.1,'#dfe3e8');B(0,-.33,0,.5,.18,.1,'#dfe3e8');B(0,-.45,0,.24,.12,.1,'#dfe3e8')
    for z in (.05,-.05):
        B(0,.08,z,.6,.54,.05,'#8a5a2e');B(0,-.27,z,.38,.18,.05,'#8a5a2e');B(0,0,z*1.6,.1,.76,.04,'#b9c0c9');B(0,.14,z*1.6,.6,.1,.04,'#b9c0c9');S(0,.14,z*2,.1,'#f6c93c')
def iksir(c):
    def f():
        S(0,-.12,0,.3,c);B(0,.2,0,.16,.2,.16,'#e8f4f8');B(0,.34,0,.22,.07,.22,'#e8f4f8');B(0,.43,0,.13,.13,.13,'#8a5a2e');S(-.11,-.02,.25,.06,'#ffffff')
    return f
def tnt():
    B(0,0,0,.7,.6,.7,'#d8382c');B(0,0,0,.73,.22,.73,'#f4ead0');B(0,.38,0,.05,.18,.05,'#333333');S(0,.5,0,.07,'#ffb31a')
    for x in (-.14,0,.14): B(x,0,.37,.08,.12,.02,'#222222')
def kitob():
    B(0,0,0,.56,.72,.2,'#5b2a86');B(.04,0,0,.54,.64,.14,'#f4f0e0');B(0,0,.11,.52,.68,.03,'#7a3fb0');B(0,0,-.11,.56,.72,.03,'#5b2a86');S(0,.04,.14,.1,'#57e6ff')
    for x in (-.22,.22):
        for y in (-.3,.3): B(x,y,.13,.1,.1,.03,'#f6c93c')
def egar():
    B(0,0,0,.6,.22,.5,'#8a4b25',.1);B(-.24,.16,0,.14,.18,.46,'#6b3518',.06);B(.25,.14,0,.12,.14,.3,'#6b3518',.05)
    for z in (-.27,.27): B(0,-.2,z,.08,.3,.04,'#4a2a12');B(0,-.38,z,.18,.08,.06,'#dfe3e8')
def gilam(c,d):
    def f():
        B(0,0,0,.94,.03,.86,c,.008);B(0,.018,0,.74,.015,.66,d,0);B(0,.028,0,.62,.012,.54,c,0)
        bpy.ops.mesh.primitive_cube_add(size=1,location=(0,.038,0),rotation=(0,math.pi/4,0));bpy.context.object.scale=(.28,.012,.28);fin(d)
        for i in range(9):
            for z in (-.465,.465): B(-.42+i*.105,0,z,.035,.02,.07,d,0)
    return f
COL=['#e9ecec','#c23030','#f07a1d','#f4c430','#4f8f2a','#3350b8','#7b3fb0','#35353d']
def stul(c):
    def f():
        for x in (-.26,.26):
            for z in (-.26,.26): B(x,-.3,z,.08,.4,.08,'#7a5128')
        B(0,-.07,0,.64,.08,.64,'#b8864e');B(0,0,0,.54,.08,.5,c);B(-.27,.24,-.27,.08,.6,.08,'#7a5128');B(.27,.24,-.27,.08,.6,.08,'#7a5128');B(0,.36,-.27,.5,.26,.07,c)
    return f
def stol():
    for x in (-.34,.34):
        for z in (-.34,.34): B(x,-.15,z,.1,.56,.1,'#7a5128')
    B(0,.18,0,.9,.1,.9,'#b8864e')
def shkaf():
    B(0,0,0,.52,.84,.3,'#b8864e');B(0,.45,0,.6,.08,.36,'#7a5128')
    for x in (-.12,.12): B(x,-.01,.16,.22,.74,.03,'#9a5b2e');B(x*.3,0,.19,.03,.12,.03,'#2e1c10')
ITEMS={320:orik,321:uzum,324:anor,340:iksir('#4ecbff'),341:iksir('#6ee05a'),342:iksir('#3b63e8'),343:tnt,344:kitob,345:qalqon,346:totem,350:stol,351:shkaf,352:egar}
for i,c in enumerate(COL): ITEMS[360+i]=stul(c);ITEMS[370+i]=gilam(c,'#f4e2b0' if i!=3 else '#8a3a2a')
S_=bpy.context.scene
def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
def look(o,pos):
    o.location=pos;z=Vector(pos).normalized();x=Vector((0,1,0)).cross(z).normalized()
    o.rotation_euler=Matrix((x,z.cross(x),z)).transposed().to_euler()
BELGI=globals().get('BELGI',())
def icon(i):
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=1.15;o=bpy.data.objects.new('c',cam);S_.collection.objects.link(o)
    look(o,(1.2,2.4 if i>=370 else 1.1,3) if i>=320 and i not in BELGI else (.7,.5,3));S_.camera=o
    for pos,e in [((-2,3,3),3),((3,1,1),1.2)]:
        l=bpy.data.lights.new('l','SUN');l.energy=e;q=bpy.data.objects.new('l',l);S_.collection.objects.link(q);look(q,pos)
    S_.render.filepath='/tmp/i%d.png'%i;bpy.ops.render.render(write_still=True)
    return 'data:image/png;base64,'+base64.b64encode(open('/tmp/i%d.png'%i,'rb').read()).decode()
def mesh():
    pos=b'';col=b'';dg=bpy.context.evaluated_depsgraph_get()
    for o in [o for o in bpy.data.objects if o.type=='MESH']:
        e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();c=rgb(o.data.materials[0].name);R=e.matrix_world
        for t in me.loop_triangles:
            n=(R.to_3x3()@t.normal).normalized();sh=.66+.3*max(0,n.y)+.14*max(0,n.z)-.08*max(0,n.x)
            for v in t.vertices:
                p=R@me.vertices[v].co;pos+=struct.pack('<3h',*[round(a*1000) for a in p]);col+=bytes(min(255,int(a*sh*255)) for a in c)
    return [0,0,0,[0,0,0],base64.b64encode(pos).decode(),base64.b64encode(col).decode()]
S_.render.engine='CYCLES';S_.cycles.samples=24;S_.cycles.use_denoising=False;S_.render.film_transparent=True;S_.view_settings.view_transform='Standard'
S_.render.resolution_x=S_.render.resolution_y=64
S_.world=bpy.data.worlds.new('w');S_.world.use_nodes=True;bg=S_.world.node_tree.nodes['Background'];bg.inputs[0].default_value=(1,1,1,1);bg.inputs[1].default_value=.35
data={};icons={};item={}
for i,f in ITEMS.items():
    clear();f();bpy.context.view_layer.update();icons[i]=icon(i)
    if i<350: data['b%d'%i]=[mesh()];item[i]=['b%d'%i]
# dunyodagi gilam: rangi tint bilan beriladi
clear();gilam('#ffffff','#c9c0a8')();bpy.context.view_layer.update();m=mesh();m[0]=1
import array
p=array.array('h',base64.b64decode(m[4]));
for k in range(1,len(p),3): p[k]+=18
m[4]=base64.b64encode(p.tobytes()).decode()
for k in (0,2):
    pass
data['gilam']=[m]
open('buyum_model.js','w').write("// Blender'da yasalgan (tools/buyum.py)\nexport const DATA=%s;\nexport const ITEM3D=%s;\nexport const ICONS=%s;\n"%tuple(json.dumps(v,separators=(',',':')) for v in (data,item,icons)))
# ko'rib chiqish uchun
