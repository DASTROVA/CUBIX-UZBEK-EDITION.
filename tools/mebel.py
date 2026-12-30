exec(open('tools/yotoq.py').read().split('data={}')[0])
import struct,base64,json
W='#b8864e';D='#7a5128';T='#ffffff';H='#9a5b2e';K='#2e1c10'
def part(boxes,tint=0,anim=0,sign=0,pivot=(0,0,0)):
    V=[v for b in boxes for v in box(*b)]
    pos=b''.join(struct.pack('<3h',*[round(a*1000) for a in v]) for v,_ in V)
    return [tint,anim,sign,list(pivot),base64.b64encode(pos).decode(),base64.b64encode(bytes(x for _,k in V for x in k)).decode()]
def legs(a,h,w=.1): return [(x,0,z,x+w,h,z+w,D) for x in (-a,a-w) for z in (-a,a-w)]
data={
 'stol':[part(legs(.42,.68)+[(-.5,.66,-.5,.5,.78,.5,W)])],
 'stul':[part(legs(.3,.42,.08)+[(-.32,.4,-.32,.32,.48,.32,W),(-.32,.48,.24,-.24,1.05,.32,D),(.24,.48,.24,.32,1.05,.32,D)]),part([(-.27,.47,-.27,.27,.55,.22,T),(-.24,.72,.25,.24,.98,.31,T)],1)],
 'shkaf':[part([(-.48,0,-.3,.48,1.8,.3,W),(-.5,1.8,-.33,.5,1.9,.33,D),(-.44,.1,-.33,-.02,1.72,-.3,H),(.02,.1,-.33,.44,1.72,-.3,H),(-.1,.9,-.37,-.05,1.05,-.33,K),(.05,.9,-.37,.1,1.05,-.33,K)])],
 'gilam':[part([(-.5,0,-.5,.5,.04,.5,T),(-.34,.04,-.34,.34,.05,.34,'#d8d8d8')],1)],
}
# ot: bosh -z tomonda
horse=[part([(-.3,.75,-.6,.3,1.3,.65,H),(-.16,1.1,-.85,.16,1.7,-.5,H),(-.17,1.5,-1.2,.17,1.8,-.72,H),(-.05,1.2,-.55,.05,1.85,-.42,K),(-.15,1.78,-.82,-.07,1.95,-.74,H),(.07,1.78,-.82,.15,1.95,-.74,H),(-.08,.65,.62,.08,1.25,.82,K),(-.18,1.62,-1.21,-.1,1.7,-1.14,K),(.1,1.62,-1.21,.18,1.7,-1.14,K)])]
for x,z,sg in [(-.2,-.45,1),(.2,-.45,-1),(-.2,.5,-1),(.2,.5,1)]:
    horse.append(part([(-.1,-.65,-.1,.1,.05,.1,H),(-.11,-.78,-.11,.11,-.65,.11,K)],0,'leg',sg,(x,.78,z)))
data['ot']=horse
open('mebel_model.js','w').write("// Blender'da yasalgan (tools/mebel.py)\nexport const DATA="+json.dumps(data,separators=(',',':'))+';\n')
