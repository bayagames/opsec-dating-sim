/* ============ BAKED LIGHTING ============ */
/* Every light in a region is baked into lightmaps on the GPU when the game loads:
   1. each lit quad already owns a patch of a lightmap page (packLM, uv1);
   2. per light, a cube shadow map is rendered from the light's position (distance to the nearest surface);
   3. the region's meshes are drawn again "flattened" into lightmap space, and each texel adds that light's
      contribution: N·L, the game's falloff curve, and a soft shadow test (12 jittered taps against the cube);
   4. gutters are dilated and the result is packed to 8-bit RGBM, which the materials read as a lightMap.
   So all light comes from the level's own sources, and every source casts shadows on everything in its reach.
   5. then the light bounces: each room's floor, walls and ceiling are split into patches, the light landing on each is
      worked out from the same list of lamps, and every texel gathers what those patches give back, in their own colour
      (bakeBounce). It's why a ceiling isn't black and a red carpet warms the wall above it.
   Next to each page of light is a second page: how much sky and sun a texel sees (places with a clock), and which way
   across the surface its light comes from, which is what lights the relief in 07d_surface.js.
   Characters and other moving things sample the same lights on the CPU (probeAt). */
const BAKE={cube:448,fill:.2,soft:.15,rgbm:8,knee:.85,white:2.4,dir:2.5,bounce:1.4};
const MRT2='layout(location=0) out highp vec4 oA;layout(location=1) out highp vec4 oB;\n';
const TBN='void tbn(vec3 n,out vec3 t,out vec3 b){vec3 u=abs(n.y)<.9?vec3(0.,1.,0.):vec3(0.,0.,1.);t=normalize(cross(u,n));b=cross(n,t);}\n';
const PD12='const vec2 PD[12]=vec2[](vec2(-.326,-.406),vec2(-.840,-.074),vec2(-.696,.457),vec2(-.203,.621),vec2(.962,-.195),vec2(.473,-.480),vec2(.519,.767),vec2(.185,-.893),vec2(.507,.064),vec2(.896,.412),vec2(-.322,-.933),vec2(-.792,-.598));';
/* a lamp's colour as light: eased towards white, because a room lit by pure amber or pure pink has no other colour in it */
function lcol(l){const r=lin(l[3]),g=lin(l[4]),b=lin(l[5]),m=(r*.3+g*.59+b*.11)*.35+Math.max(r,g,b)*.65,k=LOOK.lsat;return[m+(r-m)*k,m+(g-m)*k,m+(b-m)*k]}
function bakeOK(){const r=G.r;if(/[?&]nobake\b/.test(location.search))return false;return !!(r&&r.capabilities.isWebGL2&&(r.extensions.has('EXT_color_buffer_half_float')||r.extensions.has('EXT_color_buffer_float')))}
function bakeMats(){
 if(G.bk)return G.bk;const T=G.T;
 const vs='attribute vec2 lmuv;varying vec3 wp;varying vec3 wn;void main(){wp=position;wn=normal;gl_Position=vec4(lmuv*2.-1.,0.,1.);}';
 const cov=new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:vs,fragmentShader:MRT2+'varying vec3 wp;varying vec3 wn;void main(){oA=vec4(0.,0.,0.,1.);oB=vec4(0.);}',side:T.DoubleSide,depthTest:false,depthWrite:false,blending:T.NoBlending});
 const light=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{lp:{value:new T.Vector3()},lc:{value:new T.Vector3()},lr:{value:1},far:{value:1},cube:{value:null},soft:{value:BAKE.soft},fillk:{value:BAKE.fill},dn:{value:0}},
  vertexShader:vs,
  fragmentShader:MRT2+TBN+PD12+`uniform vec3 lp,lc;uniform float lr,far,soft,fillk,dn;uniform samplerCube cube;varying vec3 wp;varying vec3 wn;
  // the depth bias grows where the light grazes the surface: a cube texel covers a long strip of a wall seen edge-on,
  // and a flat bias there leaves rings of false shadow round every light (acne)
  float vis(vec3 p,float d,float ndl){vec3 dir=(p-lp)/d;vec3 t1=normalize(cross(dir,abs(dir.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));vec3 t2=cross(dir,t1);
   float r=soft*(.5+d*.08)/max(d,.3),bias=.02+d*.008+(1.-clamp(ndl,0.,1.))*(.025+d*.02),s=0.;for(int i=0;i<12;i++){vec2 o=PD[i]*r;vec2 c=textureCube(cube,dir+t1*o.x+t2*o.y).rg*far;s+=c.x>d-bias?(c.y>d-bias?1.:.6):0.;}return s/12.;}
  void main(){vec3 n=normalize(wn);vec3 L=lp-wp;float d=length(L);if(d>lr)discard;vec3 l=L/d;float x=clamp(1.-d/lr,0.,1.),fall=x*x,ndl=dot(n,l);if(length(wn)>1.5&&ndl<0.){n=-n;ndl=-ndl;}
   // ceiling fittings (downlights, panels) shine down: what's level with or above them only gets a little spill
   if(dn>.5)fall*=mix(.05,1.,smoothstep(.05,.55,l.y));
   vec3 p=wp+n*(.03+d*.006);float sh=vis(p,length(p-lp),ndl);
   // lamps that hang glow on their underside: a ceiling gets nothing straight from them (however faint, it lands as a pale oval over every lamp). Its light is what comes up off the whole floor (bakeBounce)
   float cl=dn<.5&&length(wn)<1.5?smoothstep(.6,.9,-n.y):0.,nl=max(ndl,0.)*(1.-cl);
   vec3 t,b;tbn(n,t,b);float w=dot(lc,vec3(.3,.59,.11))*fall*sh*step(0.,ndl)*(1.-.6*cl);
   oA=vec4(lc*(nl+fillk*(1.-.7*cl)*(ndl*.5+.5))*fall*sh,0.);oB=vec4(dot(l,t)*w,dot(l,b)*w,0.,0.);}`,
  side:T.DoubleSide,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
 const dist=new T.ShaderMaterial({uniforms:{lp:{value:new T.Vector3()},far:{value:1}},
  vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
  fragmentShader:'uniform vec3 lp;uniform float far;varying vec3 wp;void main(){gl_FragColor=vec4(length(wp-lp)/far,1.,0.,1.);}',side:T.DoubleSide});
 // gutter dilation + RGBM encode into an 8-bit page. A gutter texel takes the patch it touches, not the one across
 // the gap (that one counts a thousandth): mixing the two drew a faint line of the neighbour's light along every edge
 const fin=new T.ShaderMaterial({uniforms:{src:{value:null},px:{value:1},M:{value:BAKE.rgbm},kn:{value:BAKE.knee},wt:{value:BAKE.white}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D src;uniform float px,M,kn,wt;varying vec2 v;void main(){vec4 c=texture2D(src,v);
   if(c.a<.5){vec3 a=vec3(0.);float n=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec4 s=texture2D(src,v+vec2(float(x),float(y))*px);float w=max(abs(x),abs(y))<2?1.:.001;if(s.a>.5){a+=s.rgb*w;n+=w;}}if(n>0.)c.rgb=a/n;}
   // a soft shoulder on the brightest light: where several lamps overlap, the sum eases towards a white point instead of
   // blowing out flat; everything below the knee (mid-tones and shadow) is left exactly as it was
   vec3 h=max(c.rgb,0.);float Lm=max(max(h.r,h.g),h.b);if(Lm>kn){float e=Lm-kn,Ln=kn+e/(1.+e/(wt-kn));h*=Ln/Lm;}
   float m=clamp(max(max(h.r,h.g),max(h.b,1e-6))/M,1./255.,1.);m=ceil(m*255.)/255.;gl_FragColor=vec4(clamp(h/(m*M),0.,1.),m);}`,
  depthTest:false,depthWrite:false,blending:T.NoBlending});
 // the sun: one directional light with an orthographic shadow map over the area that matters (G.sun[reg])
 const sun=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{sd:{value:new T.Vector3()},lc:{value:new T.Vector3()},cp:{value:new T.Vector3()},far:{value:1},smat:{value:new T.Matrix4()},smap:{value:null},tx:{value:1}},
  vertexShader:vs,
  fragmentShader:MRT2+TBN+PD12+`uniform vec3 sd,lc,cp;uniform float far,tx;uniform mat4 smat;uniform sampler2D smap;varying vec3 wp;varying vec3 wn;
  void main(){vec3 n=normalize(wn);float ndl=dot(n,sd);if(length(wn)>1.5&&ndl<0.){n=-n;ndl=-ndl;}if(ndl<=0.)discard;vec3 p=wp+n*.04;vec4 c=smat*vec4(p,1.);vec2 uv=c.xy/c.w*.5+.5;float sh=1.;
   if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){float d=dot(cp-p,sd),s=0.;for(int i=0;i<12;i++){float z=texture2D(smap,uv+PD[i]*tx*1.6).r*far;s+=z>d-.05?1.:0.;}sh=s/12.;}
   vec3 t,b;tbn(n,t,b);float w=dot(lc,vec3(.3,.59,.11))*sh;oA=vec4(lc*ndl*sh,0.);oB=vec4(dot(sd,t)*w,dot(sd,b)*w,0.,0.);}`,
  side:T.DoubleSide,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
 const sdep=new T.ShaderMaterial({uniforms:{cp:{value:new T.Vector3()},sd:{value:new T.Vector3()},far:{value:1}},
  vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
  fragmentShader:'uniform vec3 cp,sd;uniform float far;varying vec3 wp;void main(){gl_FragColor=vec4(dot(cp-wp,sd)/far,0.,0.,1.);}',side:T.DoubleSide});
 // the sky: how much open sky a texel sees, from 13 directions, each one a shadowed visibility test. It is added into
 // the page's alpha (coverage is 1, so alpha becomes 1 + sky) and leaves the light in rgb alone
 const sky=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{sd:{value:new T.Vector3()},w:{value:0},cp:{value:new T.Vector3()},far:{value:1},smat:{value:new T.Matrix4()},smap:{value:null},tx:{value:1},tw:{value:.3}},
  vertexShader:vs,
  fragmentShader:MRT2+PD12+`uniform vec3 sd,cp;uniform float w,far,tx,tw;uniform mat4 smat;uniform sampler2D smap;varying vec3 wp;varying vec3 wn;
  void main(){vec3 n=normalize(wn);float ndl=dot(n,sd);
   /* a ceiling can't see the sky, but it sees the floor, and the floor does: look at the sky from two dozen places on the floor below */
   if(n.y<-.6&&length(wn)<1.5){float s=0.;for(int i=0;i<24;i++){vec2 o=PD[i%12];if(i>11)o=vec2(-o.y,o.x)*.55;vec3 p=wp+vec3(o.x*6.,-2.7,o.y*6.);vec4 c=smat*vec4(p,1.);vec2 uv=c.xy/c.w*.5+.5;s+=texture2D(smap,uv).r*far>dot(cp-p,sd)-tw?1.:0.;}
    oA=vec4(0.,0.,0.,w*clamp(sd.y*1.3,0.,1.)*.42*s/24.);oB=vec4(0.);return;}
   if(length(wn)>1.5&&ndl<0.){n=-n;ndl=-ndl;}float f=smoothstep(-.02,.2,ndl);if(f<=0.)discard;
   vec3 p=wp+n*(tw*1.2+.04);vec4 c=smat*vec4(p,1.);vec2 uv=c.xy/c.w*.5+.5;float s=1.;
   if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){float d=dot(cp-p,sd),b=tw*(1.+2.5*(1.-clamp(ndl,0.,1.)));s=0.;for(int i=0;i<12;i++){float z=texture2D(smap,uv+PD[i]*tx*1.5).r*far;s+=z>d-b?1.:0.;}s/=12.;}
   oA=vec4(0.,0.,0.,w*f*s);oB=vec4(0.);}`,
  side:T.DoubleSide,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.ZeroFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor});
 // light thrown back by a room's own surfaces: up to 64 patches at a time (pp: where and how big, pc: colour, which way it faces)
 const bnc=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{pp:{value:Array.from({length:64},()=>new T.Vector4())},pc:{value:Array.from({length:64},()=>new T.Vector4())},pn:{value:0},b0:{value:new T.Vector3()},b1:{value:new T.Vector3()},fe:{value:new T.Vector4()},cav:{value:new T.Vector3()},fa:{value:new T.Vector4()},fb:{value:new T.Vector4()}},
  vertexShader:vs,
  fragmentShader:MRT2+`uniform vec4 pp[64],pc[64];uniform int pn;uniform vec3 b0,b1;uniform vec4 fe,fa,fb;uniform vec3 cav;varying vec3 wp;varying vec3 wn;
  float op(float d,float f,float a,vec2 r){float s=step(0.,d);if(f<=0.)return s;return mix(s,smoothstep(-f,f,d),smoothstep(r.x-.6,r.x+.6,a)*(1.-smoothstep(r.y-.6,r.y+.6,a)));}
  // where two rooms run into each other without a wall, one room's light fades out as the other's comes in
  void main(){vec3 n=normalize(wn),q=wp+n*.22;if(any(lessThan(q,b0-vec3(fe.x,0.,fe.z)))||any(greaterThan(q,b1+vec3(fe.y,0.,fe.w))))discard;
   float fw=op(q.x-b0.x,fe.x,q.z,fa.xy)*op(b1.x-q.x,fe.y,q.z,fa.zw)*op(q.z-b0.z,fe.z,q.x,fb.xy)*op(b1.z-q.z,fe.w,q.x,fb.zw);if(fw<=0.)discard;vec3 e=vec3(0.);bool two=length(wn)>1.5;
   for(int i=0;i<64;i++){if(i>=pn)break;vec3 d=pp[i].xyz-wp;float r2=max(dot(d,d),.01),a=pp[i].w,k=pc[i].w;vec3 m=k<.5?vec3(0.,1.,0.):k<1.5?vec3(0.,-1.,0.):k<2.5?vec3(1.,0.,0.):k<3.5?vec3(-1.,0.,0.):k<4.5?vec3(0.,0.,1.):vec3(0.,0.,-1.);
    float ci=dot(n,d),cj=-dot(m,d);if(two)ci=abs(ci);if(ci<=0.||cj<=0.)continue;e+=pc[i].rgb*(a*ci*cj/(r2*(3.1416*r2+a)));}
   // light bounces more than the twice worked out here, and by then it has spread all over the ceiling
   e=mix(e,cav*1.12,smoothstep(.6,.9,-n.y)*(two?0.:1.));
   oA=vec4(e*fw,0.);oB=vec4(0.);}`,
  side:T.DoubleSide,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
 // the second page, dilated into gutters: sky (r), sun (g), and the light's direction across the surface (b, a)
 const fsky=new T.ShaderMaterial({uniforms:{src:{value:null},dir:{value:null},sun:{value:null},hs:{value:0},px:{value:1},dm:{value:BAKE.dir}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D src,sun,dir;uniform float px,hs,dm;varying vec2 v;vec4 at(vec2 o){vec4 c=texture2D(src,o);vec2 d=texture2D(dir,o).rg/max(dot(c.rgb,vec3(.3,.59,.11)),1e-4);return vec4(c.a-1.,hs>.5?texture2D(sun,o).r:0.,d);}
  void main(){vec4 k=vec4(0.);if(texture2D(src,v).a>.5)k=at(v);
   else{float n=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 o=v+vec2(float(x),float(y))*px;float w=max(abs(x),abs(y))<2?1.:.001;if(texture2D(src,o).a>.5){k+=at(o)*w;n+=w;}}k/=max(n,1e-6);}
   gl_FragColor=vec4(clamp(k.rg,0.,1.),clamp(k.ba/dm*.5+.5,0.,1.));}`,
  depthTest:false,depthWrite:false,blending:T.NoBlending});
 return G.bk={cov,light,dist,fin,sun,sdep,sky,fsky,bnc};
}
/* a shadow material that cuts holes where a texture is transparent (leaves), sharing the light's uniforms */
/* for point lights a leaf writes its distance to g and leaves r "far": leaves cast a light, dappled shadow instead of
   a solid one (a pot plant under a downlight otherwise throws huge dark blobs over the walls round it) */
function cutMat(base,map){const T=G.T,u=Object.assign({},base.uniforms,{map:{value:map}});
 return new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec3 wp;varying vec2 vu;void main(){vu=uv;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
  fragmentShader:base.fragmentShader.replace('varying vec3 wp;','varying vec3 wp;varying vec2 vu;uniform sampler2D map;').replace('void main(){','void main(){if(texture2D(map,vu).a<.5)discard;').replace('gl_FragColor=vec4(length(wp-lp)/far,1.,0.,1.);','gl_FragColor=vec4(1.,length(wp-lp)/far,0.,1.);'),side:T.DoubleSide})}
/* prepare one region: float accumulation pages, the flattened bake scenes, and a shadow-caster scene */
function bakeSetup(reg){
 const T=G.T,r=G.r,R=G.regions[reg],LM=R.lm,BK=bakeMats();
 const opt={type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false,generateMipmaps:false};
 R.bk={rt:[],scn:[],sh:new T.Scene(),cam:new T.Camera()};
 for(let p=0;p<LM.pages;p++){const t=new T.WebGLRenderTarget(LM.S,LM.S,Object.assign({count:2},opt));t.textures[1].format=T.RGFormat;R.bk.rt.push(t);R.bk.scn.push(new T.Scene())}
 // a place with a clock and a sun keeps its sunlight apart from its lamps, so the clock can turn it down at night
 R.sunSep=!!(R.sky&&G.sun&&G.sun[reg]);if(R.sunSep){R.bk.srt=[];for(let p=0;p<LM.pages;p++)R.bk.srt.push(new T.WebGLRenderTarget(LM.S,LM.S,opt))}
 for(const m of R.obj.children){if(!m.isMesh||m.userData.ao)continue;const pg=m.userData.pg,kd=m.userData.mk.split('|')[1];
  if(pg>=0){const b=new T.Mesh(m.geometry,BK.light);b.frustumCulled=false;b.userData.bs=m.geometry.boundingSphere;b.userData.bb=m.geometry.boundingBox;R.bk.scn[pg].add(b)}
  if(kd==='lit'||kd==='cut'){const s=new T.Mesh(m.geometry,BK.dist);s.matrixAutoUpdate=false;
   if(kd==='cut'){const map=texObj(m.userData.mk.split('|')[0]);s.userData.dm=cutMat(BK.dist,map);s.userData.sm=cutMat(BK.sdep,map);s.material=s.userData.dm}else{s.userData.dm=BK.dist;s.userData.sm=BK.sdep}
   R.bk.sh.add(s)}}
 const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha();
 for(let p=0;p<LM.pages;p++){r.setRenderTarget(R.bk.rt[p]);r.setClearColor(0x000000,0);r.clear();R.bk.scn[p].overrideMaterial=BK.cov;r.render(R.bk.scn[p],R.bk.cam);R.bk.scn[p].overrideMaterial=null}
 if(R.bk.srt)for(const t of R.bk.srt){r.setRenderTarget(t);r.setClearColor(0x000000,0);r.clear()}
 r.setRenderTarget(null);r.setClearColor(cc,ca);r.autoClear=ac;
}
/* one light: render its cube shadow map, then add it into every page texel within its reach */
function bakeLight(reg,i){
 const T=G.T,r=G.r,R=G.regions[reg],l=G.lights[reg][i],BK=bakeMats();
 if(!G.bkCube){G.bkCubeRT=new T.WebGLCubeRenderTarget(BAKE.cube,{type:T.HalfFloatType,format:T.RGBAFormat,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});G.bkCube=new T.CubeCamera(.3,10,G.bkCubeRT)}
 const lr=l[6]*LOOK.reach,far=lr*1.05,cam=G.bkCube;
 for(const c of cam.children){c.far=far;c.near=.3;c.updateProjectionMatrix()}
 cam.position.set(l[0],l[1],l[2]);cam.updateMatrixWorld(true);
 BK.dist.uniforms.lp.value.set(l[0],l[1],l[2]);BK.dist.uniforms.far.value=far;
 const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha();
 r.setClearColor(0xffffff,1);r.autoClear=true;cam.update(r,R.bk.sh);
 const u=BK.light.uniforms;u.lp.value.set(l[0],l[1],l[2]);u.lc.value.set(...lcol(l)).multiplyScalar(l[7]*G.LK*(R.lk||1));u.lr.value=lr;u.far.value=far;u.cube.value=G.bkCubeRT.texture;u.dn.value=l[8]?1:0;
 r.autoClear=false;
 for(let p=0;p<R.bk.rt.length;p++){let any=false;for(const b of R.bk.scn[p].children){const s=b.userData.bs;b.visible=Math.hypot(s.center.x-l[0],s.center.y-l[1],s.center.z-l[2])<s.radius+lr;any=any||b.visible}
  if(!any)continue;r.setRenderTarget(R.bk.rt[p]);r.render(R.bk.scn[p],R.bk.cam)}
 r.setRenderTarget(null);r.autoClear=ac;r.setClearColor(cc,ca);
}
/* ---- bounced light ---- */
/* the rooms of a place: its zones, or for the small places whatever its ceilings cover. Each remembers how
   big its floor, ceiling and walls really are, what colour they are on average, and at what height they sit. A place
   without zones has a room under each of its ceilings */
const PAX=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];
function ceilRooms(reg){const o=[],F=G.ftag&&G.ftag[reg]||[];for(const[x0,z0,x1,z1,y,fy]of(G.ceils&&G.ceils[reg]||[]).slice().sort((a,b)=>(b[2]-b[0])*(b[3]-b[1])-(a[2]-a[0])*(a[3]-a[1]))){if((x1-x0)*(z1-z0)<3)continue;const cx=(x0+x1)/2,cz=(z0+z1)/2;let f=fy;
  if(f===undefined)for(const q of F)if(cx>q[0]&&cx<q[2]&&cz>q[1]&&cz<q[3]&&q[4]<y-1.8&&(f===undefined||q[4]>f))f=q[4];if(f===undefined)continue;
  if(o.some(q=>cx>q.x0&&cx<q.x1&&cz>q.z0&&cz<q.z1&&f<q.y1-.5&&y>q.y0+.5))continue;o.push({x0,z0,x1,z1,y0:f-.15,y1:y+.15})}return o}
function roomScan(reg){const R=G.regions[reg];if(R.rooms)return R.rooms;const Z=(G.zones[reg]||[]).length?G.zones[reg]:null,src=Z?Z.map((q,i)=>Object.assign({zi:i},q)).filter(q=>!q.sky&&!q.bg):ceilRooms(reg);
 const mk=()=>({a:0,c:[0,0,0],h:{}});for(const q of src){q.f=[mk(),mk(),mk()]}const byZ={};for(const q of src)if(q.zi!==undefined)byZ[q.zi]=q;
 for(const o of R.obj.children){const u=o.userData;if(!u.mk||u.ao)continue;const[t,kind]=u.mk.split('|');if(kind!=='lit')continue;const av=texAvg(t),P=o.geometry.attributes.position.array,N=o.geometry.attributes.normal.array,C=o.geometry.attributes.color.array,d=o.geometry.drawRange,I=o.geometry.index.array;
  for(let v=d.start,e=v+d.count;v<e;v+=3){const i=I[v]*3,i1=I[v+1]*3,i2=I[v+2]*3,ax=P[i1]-P[i],ay=P[i1+1]-P[i+1],az=P[i1+2]-P[i+2],bx=P[i2]-P[i],by=P[i2+1]-P[i+1],bz=P[i2+2]-P[i+2],A=Math.hypot(ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx)/2;if(A<.05)continue;
   const x=(P[i]+P[i1]+P[i2])/3+N[i]*.3,y=(P[i+1]+P[i1+1]+P[i2+1])/3+N[i+1]*.3,z=(P[i+2]+P[i1+2]+P[i2+2])/3+N[i+2]*.3;let q=u.zone>=0?byZ[u.zone]:null;if(!q&&u.zone>=0)continue;
   if(!q)q=src.find(q=>x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1&&y>q.y0&&y<q.y1);if(!q)continue;const f=q.f[N[i+1]>.7?0:N[i+1]<-.7?1:2];f.a+=A;for(let k=0;k<3;k++)f.c[k]+=C[i+k]*av[k]*A;const hy=Math.round((y-N[i+1]*.3)*4);f.h[hy]=(f.h[hy]||0)+A}}
 for(const q of src){const top=f=>{let b=null,m=0;for(const k in f.h)if(f.h[k]>m){m=f.h[k];b=k/4}return b};q.fy=top(q.f[0]);q.cy=top(q.f[1]);if(q.fy===null)q.fy=q.y0;if(q.cy===null||q.cy<q.fy+1.5)q.cy=null;
  // (a coloured floor tints the room it's in, but only half as much as the sums say: eyes discount it)
  q.al=q.f.map(f=>{if(!f.a)return[.3,.3,.3];const c=f.c.map(v=>v/f.a),l=c[0]*.25+c[1]*.6+c[2]*.15;return c.map(v=>Math.min(.85,l+(v-l)*.35))});roomLight(reg,q)}
 return R.rooms=src}
/* how the light settles in one room: what each patch gets from the lamps, then three rounds of passing it on */
function roomLight(reg,q){const R=G.regions[reg],L=(G.lights[reg]||[]).filter(l=>l[0]>q.x0-.4&&l[0]<q.x1+.4&&l[2]>q.z0-.4&&l[2]<q.z1+.4&&l[1]>q.y0&&l[1]<q.y1+.5);const W=q.x1-q.x0,D=q.z1-q.z0,H=(q.cy===null?q.y1:q.cy)-q.fy,P=[];q.P=P;q.amb=[0,0,0];if(!L.length||W<.5||D<.5||H<.5)return;
 const s=Math.max(Math.min(H,9)*1.15,Math.sqrt(W*D/110)),grid=(a,b,k)=>[Math.max(1,Math.round(a/k)),Math.max(1,Math.round(b/k))];
 const add=(ax,al,o,u,v,nu,nv)=>{const du=u.map(x=>x/nu),dv=v.map(x=>x/nv),A=Math.hypot(...du)*Math.hypot(...dv);for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)P.push({ax,al,A,du,dv,p:[0,1,2].map(k=>o[k]+du[k]*(i+.5)+dv[k]*(j+.5)),E:[0,0,0],B:[0,0,0]})};
 {const[a,b]=grid(W,D,s);add(0,q.al[0],[q.x0,q.fy,q.z0],[W,0,0],[0,0,D],a,b)}
 if(q.cy!==null){const[a,b]=grid(W,D,s*1.35);add(1,q.al[1],[q.x0,q.cy,q.z0],[W,0,0],[0,0,D],a,b)}
 const wh=Math.max(1,Math.round(H/(s*1.3)));{const n=Math.max(1,Math.round(D/(s*1.4)));add(2,q.al[2],[q.x0,q.fy,q.z0],[0,0,D],[0,H,0],n,wh);add(3,q.al[2],[q.x1,q.fy,q.z0],[0,0,D],[0,H,0],n,wh)}
 {const n=Math.max(1,Math.round(W/(s*1.4)));add(4,q.al[2],[q.x0,q.fy,q.z0],[W,0,0],[0,H,0],n,wh);add(5,q.al[2],[q.x0,q.fy,q.z1],[W,0,0],[0,H,0],n,wh)}
 const lc=L.map(l=>lcol(l).map(v=>v*l[7]*G.LK*(R.lk||1)));
 for(const p of P){const n=PAX[p.ax],a=Math.min(4,Math.max(1,Math.ceil(Math.hypot(...p.du)/2.5))),b=Math.min(4,Math.max(1,Math.ceil(Math.hypot(...p.dv)/2.5)));
  for(let i=0;i<a;i++)for(let j=0;j<b;j++){const x=[0,1,2].map(k=>p.p[k]+p.du[k]*((i+.5)/a-.5)+p.dv[k]*((j+.5)/b-.5)+n[k]*.05);
   L.forEach((l,m)=>{const dx=l[0]-x[0],dy=l[1]-x[1],dz=l[2]-x[2],d=Math.hypot(dx,dy,dz),lr=l[6]*LOOK.reach;if(d>=lr||d<.01)return;const nl=(dx*n[0]+dy*n[1]+dz*n[2])/d;const nc=p.ax===1&&!l[8]?(k=>.10*k*k*(3-2*k))(Math.min(1,Math.max(0,nl/.40))):Math.max(0,nl);let f=(1-d/lr)*(1-d/lr)*(nc+BAKE.fill*(p.ax===1&&!l[8]?.3:1)*(nl*.5+.5));if(l[8])f*=.05+.95*Math.min(1,Math.max(0,(dy/d-.05)/.5));for(let k=0;k<3;k++)p.E[k]+=lc[m][k]*f/(a*b)})}
  for(let k=0;k<3;k++)p.B[k]=p.E[k]*p.al[k]}
 for(let it=0;it<2;it++){const nb=P.map(p=>{const n=PAX[p.ax],e=[0,0,0];for(const o of P){if(o===p)continue;const d=[0,1,2].map(k=>o.p[k]-p.p[k]),r2=Math.max(.01,d[0]*d[0]+d[1]*d[1]+d[2]*d[2]),m=PAX[o.ax],ci=n[0]*d[0]+n[1]*d[1]+n[2]*d[2],cj=-(m[0]*d[0]+m[1]*d[1]+m[2]*d[2]);if(ci<=0||cj<=0)continue;const F=o.A*ci*cj/(r2*(Math.PI*r2+o.A));for(let k=0;k<3;k++)e[k]+=o.B[k]*F}return e});
  P.forEach((p,i)=>{p.I=nb[i];for(let k=0;k<3;k++)p.B[k]=(p.E[k]+nb[i][k])*p.al[k]})}
 // the colour of the light in here, taken over every surface: the eye gets used to most of it (see GRADE)
 {const t=[0,0,0];for(const p of P)for(let k=0;k<3;k++)t[k]+=(p.E[k]+(p.I?p.I[k]:0))*p.A;const l=t[0]*.3+t[1]*.59+t[2]*.11;q.ill=l>1e-5?t.map(v=>Math.min(1.8,Math.max(.4,v/l))):null}
 let A=0;for(const p of P){A+=p.A;for(let k=0;k<3;k++)q.amb[k]+=p.B[k]*p.A}for(let k=0;k<3;k++)q.amb[k]*=BAKE.bounce/A}
/* the sides of a room where there's no wall between it and the next (looked for above head height, so a balustrade or a counter doesn't count), and how far the light runs on there */
function roomOpen(reg,q,Q){const y=q.fy+1.7,side=(ax,at,s,a,b)=>{let best=null,cur=null,gap=0;const end=()=>{if(cur&&(!best||cur[1]-cur[0]>best[1]-best[0]))best=cur;cur=null};for(let k=a+.5;k<b;k+=1){const P=d=>ax?[k,at+s*d]:[at+s*d,k],[x,z]=P(.8),t=Q.find(t=>t!==q&&t.P.length&&x>t.x0&&x<t.x1&&z>t.z0&&z<t.z1&&y>t.y0&&y<t.y1);
   if(!t||[-.6,-.2,.2,.6].some(d=>{const p=P(d);return blockedAt(reg,p[0],p[1],y,.12,1)})){if(++gap>2)end();continue}gap=0;const w=.35*(ax?t.z1-t.z0:t.x1-t.x0);if(!cur)cur=[k-.5,k+.5,w];else{cur[1]=k+.5;cur[2]=Math.min(cur[2],w)}}end();
   if(!best||best[1]-best[0]<3)return[0,0,0];return[Math.min(6,best[2],(best[1]-best[0])*.4,.35*(ax?q.z1-q.z0:q.x1-q.x0)),best[0],best[1]]};
 return[side(0,q.x0,-1,q.z0,q.z1),side(0,q.x1,1,q.z0,q.z1),side(1,q.z0,-1,q.x0,q.x1),side(1,q.z1,1,q.x0,q.x1)]}
function bakeBounce(reg){const r=G.r,R=G.regions[reg],BK=bakeMats(),u=BK.bnc.uniforms,ac=r.autoClear;R.rooms=null;const Q=roomScan(reg);r.autoClear=false;
 for(const q of Q){if(!q.P.length||window.__near&&!window.__near.some(([x,z,d])=>x>q.x0-d/2&&x<q.x1+d/2&&z>q.z0-d/2&&z<q.z1+d/2))continue;// a room's light stops half way through the floor between it and the room above or below
  let lo=q.y0-.5,hi=q.y1+.5;for(const o of Q)if(o!==q&&Math.min(o.x1,q.x1)-Math.max(o.x0,q.x0)>1&&Math.min(o.z1,q.z1)-Math.max(o.z0,q.z0)>1){if(o.y0>=q.y1-.4)hi=Math.min(hi,(q.y1+o.y0)/2);if(o.y1<=q.y0+.4)lo=Math.max(lo,(o.y1+q.y0)/2)}
  u.b0.value.set(q.x0-.12,lo,q.z0-.12);u.b1.value.set(q.x1+.12,hi,q.z1+.12);const op=roomOpen(reg,q,Q),fe=q.fe=op.map(o=>o[0]);q.fr=op;u.fe.value.set(...fe);u.fa.value.set(op[0][1],op[0][2],op[1][1],op[1][2]);u.fb.value.set(op[2][1],op[2][2],op[3][1],op[3][2]);
  {const v=[0,0,0];let A=0;for(const p of q.P)if(p.ax===1&&p.I){A+=p.A;for(let k=0;k<3;k++)v[k]+=p.I[k]*p.A}const n=BAKE.bounce/Math.max(A,.01)/Math.ceil(q.P.length/64);u.cav.value.set(v[0]*n,v[1]*n,v[2]*n)}
  for(let s=0;s<q.P.length;s+=64){const n=Math.min(64,q.P.length-s);u.pn.value=n;for(let i=0;i<n;i++){const p=q.P[s+i];u.pp.value[i].set(p.p[0],p.p[1],p.p[2],p.A);u.pc.value[i].set(p.B[0]*BAKE.bounce,p.B[1]*BAKE.bounce,p.B[2]*BAKE.bounce,p.ax)}
   for(let k=0;k<R.bk.rt.length;k++){let any=false;for(const b of R.bk.scn[k].children){const B=b.userData.bb;b.visible=B.max.x>q.x0-.2-fe[0]&&B.min.x<q.x1+.2+fe[1]&&B.max.z>q.z0-.2-fe[2]&&B.min.z<q.z1+.2+fe[3]&&B.max.y>q.y0-.5&&B.min.y<q.y1+.5;any=any||b.visible}
    if(!any)continue;R.bk.scn[k].overrideMaterial=BK.bnc;r.setRenderTarget(R.bk.rt[k]);r.render(R.bk.scn[k],R.bk.cam);R.bk.scn[k].overrideMaterial=null}}}
 r.setRenderTarget(null);r.autoClear=ac}
/* the sun: render depth along its direction over the area of interest, then add sunlight (N·L, soft shadow) to every page */
function bakeSun(reg){
 const T=G.T,r=G.r,R=G.regions[reg],S=G.sun[reg],BK=bakeMats();
 const sd=new T.Vector3(...S.d).normalize(),c=new T.Vector3(...S.c0),D=S.half*2.5,far=D*2,cp=c.clone().addScaledVector(sd,D);
 const ft=r.extensions.has('EXT_color_buffer_float')?T.FloatType:T.HalfFloatType,res=S.res||4096;
 const rt=new T.WebGLRenderTarget(res,res,{type:ft,format:T.RGBAFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});
 const cam=new T.OrthographicCamera(-S.half,S.half,S.half,-S.half,.1,far);cam.position.copy(cp);cam.up.set(0,1,0);if(Math.abs(sd.y)>.95)cam.up.set(0,0,1);cam.lookAt(c);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();
 BK.sdep.uniforms.cp.value.copy(cp);BK.sdep.uniforms.sd.value.copy(sd);BK.sdep.uniforms.far.value=far;
 const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha();
 for(const o of R.bk.sh.children)o.material=o.userData.sm;r.setRenderTarget(rt);r.setClearColor(0xffffff,1);r.autoClear=true;r.clear();r.render(R.bk.sh,cam);for(const o of R.bk.sh.children)o.material=o.userData.dm;
 const u=BK.sun.uniforms;u.sd.value.copy(sd);u.cp.value.copy(cp);u.far.value=far;u.smap.value=rt.texture;u.tx.value=1/res;u.lc.value.set(lin(S.c[0]),lin(S.c[1]),lin(S.c[2])).multiplyScalar(S.k);
 u.smat.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);if(R.bk.srt)u.lc.value.set(1,1,1);
 r.autoClear=false;
 for(let p=0;p<R.bk.rt.length;p++){for(const b of R.bk.scn[p].children)b.visible=true;R.bk.scn[p].overrideMaterial=BK.sun;r.setRenderTarget(R.bk.srt?R.bk.srt[p]:R.bk.rt[p]);r.render(R.bk.scn[p],R.bk.cam);R.bk.scn[p].overrideMaterial=null}
 r.setRenderTarget(null);r.autoClear=ac;r.setClearColor(cc,ca);rt.dispose();
}
/* the sky, for places with a clock (the con, the 13th floor and its roof): a top-down pass, eight at 30 degrees and four
   low ones, each a depth map over the whole region and a shadowed visibility test per texel. Roofs block it, glass
   doesn't. At runtime the time of day decides how bright that sky is, so the plaza seen through the Foyer's glass
   is in daylight at noon and dark at night, whichever side of the glass you're on. */
const SKYDIRS=(()=>{const D=[[0,1,0,.15]];for(let i=0;i<8;i++){const a=i*Math.PI/4;D.push([Math.cos(a)*.866,.5,Math.sin(a)*.866,.075])}
 for(let i=0;i<4;i++){const a=Math.PI/8+i*Math.PI/2;D.push([Math.cos(a)*.978,.208,Math.sin(a)*.978,.0625])}return D})();
function bakeSky(reg){
 const T=G.T,r=G.r,R=G.regions[reg],BK=bakeMats();
 const box=new T.Box3();R.obj.traverse(o=>{if(o.isMesh&&o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();box.union(o.geometry.boundingBox)}});
 // skyBox: the part of a region where shadows from the sky matter; past it (the distant city) everything is in the open
 if(R.skyBox)box.set(new T.Vector3(...R.skyBox.slice(0,3)),new T.Vector3(...R.skyBox.slice(3)));
 const c=box.getCenter(new T.Vector3()),rad=box.getSize(new T.Vector3()).length()/2+2,res=2048,far=rad*2.2;
 const ft=r.extensions.has('EXT_color_buffer_float')?T.FloatType:T.HalfFloatType;
 const rt=new T.WebGLRenderTarget(res,res,{type:ft,format:T.RGBAFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});
 const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha(),u=BK.sky.uniforms;
 for(const[dx,dy,dz,w]of SKYDIRS){const sd=new T.Vector3(dx,dy,dz).normalize(),cp=c.clone().addScaledVector(sd,rad*1.1);
  const cam=new T.OrthographicCamera(-rad,rad,rad,-rad,.1,far);cam.position.copy(cp);cam.up.set(0,1,0);if(Math.abs(sd.y)>.95)cam.up.set(0,0,1);cam.lookAt(c);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();
  BK.sdep.uniforms.cp.value.copy(cp);BK.sdep.uniforms.sd.value.copy(sd);BK.sdep.uniforms.far.value=far;
  for(const o of R.bk.sh.children)o.material=o.userData.sm;r.setRenderTarget(rt);r.setClearColor(0xffffff,1);r.autoClear=true;r.clear();r.render(R.bk.sh,cam);for(const o of R.bk.sh.children)o.material=o.userData.dm;
  u.sd.value.copy(sd);u.cp.value.copy(cp);u.far.value=far;u.smap.value=rt.texture;u.tx.value=1/res;u.tw.value=rad*2/res;u.w.value=w;
  u.smat.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  r.autoClear=false;
  for(let p=0;p<R.bk.rt.length;p++){for(const b of R.bk.scn[p].children)b.visible=true;R.bk.scn[p].overrideMaterial=BK.sky;r.setRenderTarget(R.bk.rt[p]);r.render(R.bk.scn[p],R.bk.cam);R.bk.scn[p].overrideMaterial=null}
  bakeSync()}
 r.setRenderTarget(null);r.autoClear=ac;r.setClearColor(cc,ca);rt.dispose();
}
/* a finished page as a texture. The pixels are let go once they're on the graphics card */
function lmPage(px,S){const T=G.T,t=new T.DataTexture(px,S,S,T.RGBAFormat,T.UnsignedByteType);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.channel=1;t.colorSpace=T.NoColorSpace;t.needsUpdate=true;t.onUpdate=()=>{t.image={width:S,height:S,data:null}};return t}
/* dilate gutters, pack to RGBM, hand the pages to the materials, free the float targets */
function bakeFinish(reg){
 const T=G.T,r=G.r,R=G.regions[reg],LM=R.lm,BK=bakeMats();
 if(!G.bkQuad){G.bkQuad=new T.Mesh(new T.PlaneGeometry(2,2),BK.fin);G.bkQuad.frustumCulled=false;G.bkQS=new T.Scene();G.bkQS.add(G.bkQuad)}
 const px=[],px2=[],q=BK.fsky.uniforms;
 for(let p=0;p<LM.pages;p++){const out=new T.WebGLRenderTarget(LM.S,LM.S,{type:T.UnsignedByteType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,generateMipmaps:false});
  const rd=(m,to)=>{G.bkQuad.material=m;r.setRenderTarget(out);r.render(G.bkQS,R.bk.cam);
   // read the page back into a plain texture and delete the framebuffer: a texture still attached to a render target
   // and sampled every frame can make drivers copy it per draw (that leaked memory fast)
   const b=new Uint8Array(LM.S*LM.S*4);r.readRenderTargetPixels(out,0,0,LM.S,LM.S,b);to.push(b)};
  BK.fin.uniforms.src.value=R.bk.rt[p].textures[0];BK.fin.uniforms.px.value=1/LM.S;rd(BK.fin,px);
  q.src.value=R.bk.rt[p].textures[0];q.dir.value=R.bk.rt[p].textures[1];q.sun.value=R.bk.srt?R.bk.srt[p].texture:null;q.hs.value=R.bk.srt?1:0;q.px.value=1/LM.S;rd(BK.fsky,px2);
  out.dispose();R.bk.rt[p].dispose();if(R.bk.srt)R.bk.srt[p].dispose()}
 r.setRenderTarget(null);R.bk=null;const all=px.concat(px2);lmApply(reg,all);return all;
}
/* the finished pages are cached in IndexedDB, keyed by a fingerprint of the region's lights and lightmap layout,
   so only the first load on a device (or after the level changes) pays for the bake */
const LMDB={db:null,open(){return new Promise(res=>{try{const q=indexedDB.open('opsec_lightmaps',1);q.onupgradeneeded=()=>q.result.createObjectStore('lm');q.onsuccess=()=>{LMDB.db=q.result;res()};q.onerror=()=>res()}catch(e){res()}})},
 get(k){return new Promise(res=>{if(!LMDB.db)return res(null);try{const q=LMDB.db.transaction('lm').objectStore('lm').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})},
 put(k,v){if(!LMDB.db)return;try{const t=LMDB.db.transaction('lm','readwrite');t.objectStore('lm').put(v,k)}catch(e){}}};
/* a graphics card that dropped out half way hands back black pages. Never keep those, and never trust one kept before */
const lmBlank=all=>{let n=0,k=0;for(const p of all.slice(0,all.length>>1))for(let i=0;i<p.length;i+=1604){n++;if(p[i]+p[i+1]+p[i+2]>6)k++}return k<n*.004};
/* changing how light is worked out makes every kept page out of date, without anybody having to remember to say so */
let BSIG='';const bakeSig=()=>{if(BSIG)return BSIG;let h=7;for(const f of[bakeMats,bakeSetup,bakeLight,bakeBounce,bakeSun,bakeSky,bakeFinish]){const t=f.toString();for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))|0}return BSIG=h.toString(36)};
function lmKey(reg){const R=G.regions[reg],L=G.lights[reg]||[];let h=0;const add=v=>{h=(h*31+Math.round(v*100))|0};
 for(const l of L)l.forEach(add);const SU=G.sun&&G.sun[reg];if(SU)[...SU.d,...SU.c,SU.k,SU.half,...SU.c0].forEach(add);let verts=0;R.obj.traverse(o=>{if(o.isMesh&&o.userData.pg>=0){const a=o.geometry.attributes.lmuv.array,d=o.geometry.drawRange,I=o.geometry.index.array;verts+=d.count;for(let i=d.start,e=i+d.count;i<e;i+=53)add(a[I[i]*2])}});
 return['v17',bakeSig(),reg,R.skyBox||'',R.sky?(G.sun&&G.sun[reg]?'sky1sun':'sky1'):'',R.lm.S,R.lm.pages,R.lm.D.toFixed(3),verts,h,G.LK,R.lk||1,LOOK.reach,BAKE.fill,BAKE.soft,BAKE.cube,BAKE.knee,BAKE.white,BAKE.bounce,LOOK.lsat].join('|')}
function lmApply(reg,all){const R=G.regions[reg],S=R.lm.S,n=R.lm.pages;R.sunSep=!!(R.sky&&G.sun&&G.sun[reg]);R.lmTex=all.slice(0,n).map(p=>lmPage(p,S));R.lm2=all.slice(n).map(p=>lmPage(p,S));roomScan(reg);
 R.obj.traverse(o=>{if(o.isMesh&&o.userData.mk&&o.userData.pg>=0)o.userData.lmk=reg+':'+o.userData.pg});regionMats(reg)}
/* Lightmaps live per region, and only the place you're in (plus the one you just left, so hopping between the
   lobby and the 13th floor is instant) is held on the GPU. The first visit bakes a region and caches the pages in
   IndexedDB; later visits just load them. Leaving frees the textures and vertex buffers (they re-upload from memory
   if you come back), so the huge convention centre never shares the GPU with the station and the flat. */
const LMKEEP=2;
async function regionLM(reg,prog){
 const R=G.regions[reg];if(!R||!R.obj)return false;
 if(R.lmTex){lmTouch(reg);return true}
 if(window.__bakeOnly&&!window.__bakeOnly.includes(reg)){R.lmSkip=1;return false}
 if(!bakeOK())return false;
 await LMDB.open();const key=lmKey(reg),hit=window.__noLMCache||window.__near?null:await LMDB.get(key);
 if(hit&&hit.length===R.lm.pages*2&&!lmBlank(hit)){prog&&prog(1,true);lmApply(reg,hit);lmTouch(reg);return true}
 const L=G.lights[reg].map((l,i)=>i).filter(i=>!window.__near||window.__near.some(([x,z,d])=>Math.hypot(G.lights[reg][i][0]-x,G.lights[reg][i][2]-z)<d)),total=L.length+(G.sun&&G.sun[reg]?1:0)+(R.sky?1:0)+2;let done=0;
 try{bakeSetup(reg)}catch(e){console.error('bake failed',e);return false}
 let i=0,ok=true;
 await new Promise(res=>{const step=()=>{const t0=performance.now();
  try{let k=0;while(i<L.length&&k<4&&(k===0||performance.now()-t0<30)){bakeLight(reg,L[i]);i++;done++;k++}}catch(e){console.error('bake failed',e);ok=false;res();return}
  // wait for the GPU to really finish this batch (reading one pixel forces it): honest progress, no piled-up work
  bakeSync();prog&&prog(done/total,false);if(i<L.length)setTimeout(step,0);else res()};setTimeout(step,0)});
 if(!ok)return false;
 if(G.sun&&G.sun[reg]){try{bakeSun(reg)}catch(e){console.error('sun bake failed',e)}bakeSync();done++;prog&&prog(done/total,false)}
 try{bakeBounce(reg)}catch(e){console.error('bounce failed',e)}bakeSync();done++;prog&&prog(done/total,false);
 if(R.sky&&!window.__noSky){try{bakeSky(reg)}catch(e){console.error('sky bake failed',e)}done++;prog&&prog(done/total,false)}
 {const px=bakeFinish(reg);/* rooms made up behind a door in the world (43i_rooms.js) aren't kept: there are more of them than anybody has disk */if(!window.__near&&!window.__noSky&&!/^wr/.test(reg)&&!lmBlank(px))LMDB.put(key,px)}
 if(G.bkCubeRT){G.bkCubeRT.dispose();G.bkCube=null}
 lmTouch(reg);if(window.__bkLog)console.log('# c '+G.lmRes.join(','));prog&&prog(1,false);return true;
}
function lmTouch(reg){G.lmRes=(G.lmRes||[]).filter(r=>r!==reg);G.lmRes.push(reg);while(G.lmRes.length>LMKEEP){const r=G.lmRes.shift();if(r!==WD.reg)regionRelease(r);else G.lmRes.push(r)}}
/* hand a region's GPU memory back: lightmap pages, the materials that use them, and its vertex buffers */
function regionRelease(reg){const R=G.regions[reg];if(!R||!R.obj)return;
 if(R.lmTex){for(const t of R.lmTex)t.dispose();R.lmTex=null}
 if(R.lm2){for(const t of R.lm2)t.dispose();R.lm2=null}
 const rx=new RegExp('\\|'+reg+':\\d+$');for(const k in G.mats)if(rx.test(k)){G.mats[k].dispose();delete G.mats[k]}
 R.obj.traverse(o=>{if(o.isMesh&&o.userData.mk){o.userData.lmk=null;o.geometry.dispose()}else if(o.userData.ao)o.geometry.dispose()});regionMats(reg,reg!==WD.reg);surfTrim();
 G.lmRes=(G.lmRes||[]).filter(r=>r!==reg)}
/* one region at a time: the loop asks for the region the player is in; a prefetch at boot warms the likely one */
function regionNeed(reg,show){
 const R=G.regions[reg];if(!R||R.lmTex||R.lmSkip||!G.baked)return;if(G.lmBusy)return;
 G.lmBusy=reg;G.baking=true;
 // let go of the mouse while the loading screen is up (it's taken back when the bake is done, or on any click/key)
 const hadLock=false;// the mouse stays captured through a loading screen: letting go made the cursor jump
 lmUI(show,reg,null);
 regionLM(reg,(f,cached)=>{G.bakeP=f;lmUI(show,reg,cached,f)}).then(ok=>{
  if(!ok&&!R.lmSkip){G.baked=false;setQuality(G.q)}
  G.lmBusy=null;G.baking=false;G.lmDoneAt=performance.now();lmUI(false);G.forceFrame=true;if(hadLock&&typeof relock==='function')setTimeout(relock,50)});
}
/* what the loading screen says: where you're going, and a tip, changed every few seconds */
const LDNAME={con:'The Conference Quarter',f13:'The Halcyon · Thirteenth floor',home:'Linden Street',station:'Central Station',office:'Brindle & Co',train:'The Quarterline',under:'The Undercroft'};
const LDTIPS=['A free app is paid for somehow. Check what it asks to see before you tap Allow.','Bluetooth left on is a little beacon. Turn it off when you\'re not using it.','Your email resets every other account you have. Give it its own long password and two-factor.','A photo carries more than its subject: a street sign, a window, sometimes the exact place it was taken.','Urgent, scary, and asking you to log in: that\'s the shape of most phishing.','People who know your handle and your face can usually find your door. Keep the two apart where you can.','A password manager means you only have to remember one good password. Make it a long sentence.','Location history is a diary you didn\'t know you were keeping. You can switch it off.','Public Wi-Fi with a login page asking for your socials is collecting more than a login.','The hotel will never call your room to ask for your card number.','The people around you can be a risk to your privacy without meaning to be. So can you, to theirs.'];
function lmUI(on,reg,cached,f){const e=$('loading');if(!e)return;const was=e.classList.contains('on');e.classList.toggle('on',!!on);
 if(on&&!was){$('loadT').textContent=LDNAME[reg]||'Loading';$('loadK').textContent=cached?'Getting there':'Lighting it, the first time';
  const tip=()=>{const el=$('loadTip');if(!el)return;el.style.opacity=0;setTimeout(()=>{el.textContent=LDTIPS[(Math.random()*LDTIPS.length)|0];el.style.opacity=1},300)};tip();clearInterval(lmUI.t);lmUI.t=setInterval(()=>{if(!e.classList.contains('on')){clearInterval(lmUI.t);return}tip()},7000)}
 // the game view stays hidden while a bake runs: compositing a live canvas the GPU is busy baking into is slow and,
 // in some drivers, piles up memory
 const gl=$('gl');if(gl)gl.style.visibility=on?'hidden':'';if(!on)return;
 const p=Math.round((f||0)*100),bar=$('loadBar'),t=$('loadPct');if(bar)bar.style.width=p+'%';if(t)t.textContent=p+'%'}
/* wait for the GPU to finish everything queued so far: finish() is a real round trip; the 1-pixel read alone isn't
   (it only waits for work on its own target), and without a true sync the queued bake work can pile up into gigabytes */
function bakeSync(){const T=G.T,r=G.r;if(!G.bkSyncRT){G.bkSyncRT=new T.WebGLRenderTarget(1,1,{depthBuffer:false});G.bkSyncBuf=new Uint8Array(4)}
 try{r.getContext().finish()}catch(e){}r.readRenderTargetPixels(G.bkSyncRT,0,0,1,1,G.bkSyncBuf)}
/* light at a point, for things that move (characters, crowds, doors): every nearby source, no shadows, plus what the
   room itself gives back */
function probeAt(reg,x,y,z,out){
 const L=G.lights[reg]||[];let r=0,g=0,b=0;
 for(const l of L){const dx=l[0]-x,dy=l[1]-y,dz=l[2]-z,d=Math.hypot(dx,dy,dz),R=l[6]*LOOK.reach;if(d>=R)continue;let f=(1-d/R)*(1-d/R)*l[7]*G.LK*.55;if(l[8])f*=.05+.95*Math.min(1,Math.max(0,(dy/(d||1)-.05)/.5));const c=lcol(l);r+=c[0]*f;g+=c[1]*f;b+=c[2]*f}
 const Q=G.regions[reg]&&G.regions[reg].rooms;if(Q)for(const q of Q)if(x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1&&y>q.y0-.5&&y<q.y1){r+=q.amb[0];g+=q.amb[1];b+=q.amb[2];break}
 out.r=r;out.g=g;out.b=b;return out;
}
