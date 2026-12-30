# Blender: tuya, do'ppi va chopon -> extra_models.js
import bpy,bmesh,json,sys
def build(parts):
    P=[];C=[]
    for x,y,z,sx,sy,sz,col in parts:
        bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(sx,sy,sz),verts=bm.verts);bmesh.ops.translate(bm,vec=(x,y,z),verts=bm.verts)
        bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(sx,sy,sz)*.18,affect='EDGES');bmesh.ops.triangulate(bm,faces=bm.faces[:]);bm.normal_update()
        for f in bm.faces:
            n=f.normal;k=.82+.18*n.y-.1*abs(n.x)
            for v in f.verts:P+=[round(a,3) for a in v.co];C+=[round(int(col[i:i+2],16)/255*k,2) for i in (0,2,4)]
        bm.free()
    return {'p':P,'c':C}
t='c8914f';d='9c6b36';r='b3242c';g='ffd54a'
camel=[(sx*.3,.35,sz*.55,.2,.75,.2,d) for sx in (-1,1) for sz in (-1,1)]+[(0,.95,0,.85,.55,1.5,t),(0,1.35,.15,.55,.4,.6,t),(0,1.25,-.85,.28,.8,.32,t),(0,1.72,-1.05,.36,.32,.62,'d9a262'),(-.19,1.78,-1.15,.03,.08,.08,'111111'),(.19,1.78,-1.15,.03,.08,.08,'111111'),(0,1.27,.15,.9,.06,.75,r),(0,1.31,.15,.92,.03,.5,g),(0,.9,.8,.1,.5,.1,d)]
w='ffffff';s='b0b0b0'
doppi=[(0,1.86,0,.54,.12,.54,w),(0,1.95,0,.42,.08,.42,w),(0,1.82,0,.56,.04,.56,s)]+[(x*.14,1.87,z*.275,.06,.06,.02,'222222') for x in (-1,0,1) for z in (-1,1)]
chopon=[(x*.2,1.0,0,.2,.72,.34,w) for x in (-1,1)]+[(0,1.0,.15,.24,.72,.05,w),(0,.86,0,.62,.1,.37,'e0b030')]+[(x*.24,1.0,-.175,.05,.68,.02,s) for x in (-1,1)]
open(sys.argv[-1],'w').write('// Blender: tools/extra_models.py\nexport const EXTRA='+json.dumps({'camel':build(camel),'doppi':build(doppi),'chopon':build(chopon)},separators=(',',':'))+';\n')
