// Ultra HDR: 16-bit float render -> AO, bloom, quyosh nurlari, filmik tone mapping
import * as THREE from './lib/three.module.js';
export function makeUltra(renderer){
  if(!renderer.extensions.has('EXT_color_buffer_float')&&!renderer.extensions.has('EXT_color_buffer_half_float'))return null;
  const target=(o={})=>new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:false,...o});
  const main=target({depthBuffer:true,samples:4,depthTexture:new THREE.DepthTexture(1,1)});
  const down=[0,1,2,3,4].map(()=>target()),up=[0,1,2,3].map(()=>target());
  const cam=new THREE.Camera(),scene=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;scene.add(quad);
  const mat=(uniforms,fs)=>new THREE.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+fs});
  // yorqin va to'yingan joylarni 1.0 dan yuqori HDR qiymatga kengaytiramiz
  const bright=mat({t:{value:null},px:{value:new THREE.Vector2()}},`uniform sampler2D t;uniform vec2 px;
    void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<1.?-1.:1.);c+=texture2D(t,v+o*px).rgb*.25;}
    float m=max(c.r,max(c.g,c.b)),s=m-min(c.r,min(c.g,c.b));c*=smoothstep(.7,1.,m)*smoothstep(.65,.9,s)+max(m-1.05,0.);gl_FragColor=vec4(min(c,vec3(12.)),1.);}`);
  const blur=mat({t:{value:null},a:{value:null},px:{value:new THREE.Vector2()},k:{value:0}},`uniform sampler2D t,a;uniform vec2 px;uniform float k;
    void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)c+=texture2D(t,v+vec2(i,j)*px).rgb;
    gl_FragColor=vec4(c/8.+texture2D(a,v).rgb*k,1.);}`);
  const final=mat({t:{value:null},d:{value:null},b:{value:null},px:{value:new THREE.Vector2()},sun:{value:new THREE.Vector2()},rays:{value:0},near:{value:.1},far:{value:500}},`
    uniform sampler2D t,d,b;uniform vec2 px,sun;uniform float rays,near,far;
    float z(vec2 p){return near*far/(far-texture2D(d,p).x*(far-near));}
    vec3 curve(vec3 x){vec3 h=.8+.2*(1.-exp(-(x-.8)/.2));return mix(x,h,step(.8,x));}
    void main(){
      vec3 c=texture2D(t,v).rgb;
      // tiniqlik (halo bermaydigan sharpen)
      vec3 n1=texture2D(t,v+vec2(px.x,0.)).rgb,n2=texture2D(t,v-vec2(px.x,0.)).rgb,n3=texture2D(t,v+vec2(0.,px.y)).rgb,n4=texture2D(t,v-vec2(0.,px.y)).rgb;
      vec3 lo=min(c,min(min(n1,n2),min(n3,n4))),hi=max(c,max(max(n1,n2),max(n3,n4)));
      c=clamp(c+(c*4.-n1-n2-n3-n4)*.45,lo*.9,hi*1.1);float c0=z(v),ao=0.;
      // kontakt soyalar (ambient occlusion)
      if(c0<60.)for(int i=0;i<6;i++){float a=float(i)*1.047;vec2 o=vec2(cos(a),sin(a))*px*min(28.,70./c0);
        float q=(z(v+o)+z(v-o))*.5,df=c0-q;ao+=smoothstep(.02,.25,df/c0*8.)*(1.-smoothstep(.6,1.4,df));}
      c*=1.-ao/6.*.55;
      c+=texture2D(b,v).rgb*.45;
      // quyosh nurlari
      if(rays>0.){vec2 p=v,s=(sun-v)/32.;float w=1.;vec3 g=vec3(0.);for(int i=0;i<32;i++){p+=s;g+=texture2D(b,p).rgb*w*step(far*.15,z(p));w*=.94;}c+=g*rays*.045;}
      c=curve(c*.98);
      float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.22),0.);
      c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);
      c*=1.-.28*pow(length(v-.5)*1.3,3.);
      gl_FragColor=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`);
  const size=new THREE.Vector2(),p=new THREE.Vector3(),f=new THREE.Vector3();let W=0,H=0;
  const pass=(m,out)=>{quad.material=m;renderer.setRenderTarget(out);renderer.render(scene,cam);};
  const resize=()=>{renderer.getDrawingBufferSize(size);if(size.x===W&&size.y===H)return;W=size.x;H=size.y;main.setSize(W,H);
    down.forEach((r,i)=>r.setSize(Math.max(1,W>>i+1),Math.max(1,H>>i+1)));up.forEach((r,i)=>r.setSize(down[i].width,down[i].height));};
  return (world,view,sun)=>{
    resize();renderer.setRenderTarget(main);renderer.render(world,view);
    bright.uniforms.t.value=main.texture;bright.uniforms.px.value.set(.5/W,.5/H);pass(bright,down[0]);
    const u=blur.uniforms;
    for(let i=1;i<5;i++){u.t.value=down[i-1].texture;u.a.value=down[i-1].texture;u.k.value=0;u.px.value.set(1/down[i-1].width,1/down[i-1].height);pass(blur,down[i]);}
    for(let i=3,src=down[4];i>=0;src=up[i--]){u.t.value=src.texture;u.a.value=down[i].texture;u.k.value=.75;u.px.value.set(1/src.width,1/src.height);pass(blur,up[i]);}
    const n=final.uniforms;n.t.value=main.texture;n.d.value=main.depthTexture;n.b.value=up[0].texture;n.px.value.set(1/W,1/H);n.near.value=view.near;n.far.value=view.far;
    n.rays.value=0;
    if(sun.visible){view.getWorldDirection(f);p.copy(sun.position).sub(view.position).normalize();const d=p.dot(f);
      if(d>.2){p.copy(sun.position).project(view);n.sun.value.set(p.x*.5+.5,p.y*.5+.5);n.rays.value=Math.min(1,(d-.2)*2);}}
    pass(final,null);
  };
}
