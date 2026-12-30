import bpy,struct,base64,json
W='#b8864e';D='#7a5128';P='#f7f5ee'
C={52:'#c23030',99:'#e9ecec',118:'#f07a1d',119:'#f4c430',138:'#4f8f2a',139:'#3350b8',148:'#7b3fb0',149:'#25252b'}
def box(x0,y0,z0,x1,y1,z1,col,bev=.025):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2))
    o=bpy.context.object;o.scale=(x1-x0,y1-y0,z1-z0);bpy.ops.object.transform_apply(location=False,scale=True)
    m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=2
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=e.to_mesh();me.calc_loop_triangles()
    out=[]
    for t in me.loop_triangles:
        n=t.normal;sh=.62+.38*max(0,n.y)+.14*abs(n.z)
        for i in t.vertices:
            v=e.matrix_world@me.vertices[i].co;out.append((v,[min(255,int(int(col[k:k+2],16)*min(1,sh))) for k in (1,3,5)]))
    bpy.data.objects.remove(o);return out
data={}
for bid,c in C.items():
    # o'yin o'qlari: y - balandlik; yostiq -z tomonda
    V=[]
    for x in (.02,.82):
        for z in (.02,1.82): V+=box(x,0,z,x+.16,.2,z+.16,D)
    V+=box(.03,.16,.03,.97,.33,1.97,W)+box(.05,.32,.05,.95,.48,1.95,P,.05)
    V+=box(.025,.34,.62,.975,.53,1.975,c,.05)+box(.02,.44,.62,.98,.55,.78,P,.03)
    V+=box(.14,.47,.1,.86,.62,.48,P,.06)+box(.02,.16,0,.98,.66,.06,D,.02)
    pos=b''.join(struct.pack('<3h',*[round(a*1000) for a in v]) for v,_ in V)
    col=bytes(x for _,k in V for x in k)
    data['yotoq_%d'%bid]=[[0,0,0,[0,0,0],base64.b64encode(pos).decode(),base64.b64encode(col).decode()]]
open('yotoq_model.js','w').write("// Blender'da yasalgan (tools/yotoq.py)\nexport const DATA="+json.dumps(data,separators=(',',':'))+';\n')
