/* ============ REFLECTIONS AND SKY ============ */
/* Polished floors mirror the room. Every lit material writes how glossy its upward faces are into the picture's alpha
   (1 means "not a mirror", see litPatch); this pass follows a ray from each of those pixels through the depth buffer to
   whatever it hits, blurs it by roughness, and adds it back. It works at half size, only on floors, and only where
   depth is reversed (every current browser); without it, floors keep the soft general reflection. */
const SSR={
 trace:`uniform sampler2D tC,tD;uniform mat4 P;uniform mat3 VR;uniform vec2 nf,res;uniform float fr,open;uniform int steps;varying vec2 v;
 float dz(vec2 u){return nf.x*nf.y/(texture2D(tD,u).r*(nf.y-nf.x)+nf.x);}
 void main(){vec4 c=texture2D(tC,v);float g=1.-c.a;gl_FragColor=vec4(0.);if(g<.02)return;
  float z=dz(v);vec2 k=vec2(P[0][0],P[1][1]);vec3 p=vec3((v*2.-1.)*z/k,-z),V=normalize(p),N=VR*vec3(0.,1.,0.),R=reflect(V,N);
  float co=clamp(-dot(V,N),0.,1.),F=.05+.95*pow(1.-co,4.2);
  float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+fr*.618),s=.07+.02*z,t=s*(.4+j),pt=0.;bool hit=false;vec2 u=v;vec2 last=v;
  for(int i=0;i<40;i++){if(i>=steps)break;vec3 q=p+R*t;if(q.z>-.05)break;u=(q.xy*k/-q.z)*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;last=u;float d=-q.z-dz(u);
   if(d>0.&&d<max(.35,s*2.2)){float a=pt,b=t;for(int m=0;m<5;m++){float h=(a+b)*.5;vec3 y=p+R*h;vec2 w=(y.xy*k/-y.z)*.5+.5;if(-y.z-dz(w)>0.){b=h;u=w;}else a=h;}t=b;hit=true;break;}
   pt=t;t+=s;s*=1.24;}
  vec2 e=smoothstep(vec2(0.),vec2(.09,.05),u)*smoothstep(vec2(0.),vec2(.09,.05),1.-u);
  vec3 col;float w;
  if(hit){col=texture2D(tC,u).rgb;w=mix(.55*(1.-open),1.,e.x*e.y);}
  // the ray left the picture (a ceiling above the frame, a wall beside it): carry on with what was last at the edge
  // outdoors there is only sky up there, and wet things reflect that already
  else{col=texture2D(tC,clamp(last,.03,.97)).rgb;w=.5*(1.-open);}
  if(!(col.r+col.g+col.b<1e3))col=vec3(0.);col=clamp(col,vec3(0.),vec3(9.));gl_FragColor=vec4(col*F*w,g);}`,
 add:`uniform sampler2D tR;uniform vec2 res;varying vec2 v;void main(){float g=textureLod(tR,v,1.5).a/max(textureLod(tR,v,1.5).a,.001);vec4 q=textureLod(tR,v,0.);float gl=q.a,l=mix(3.6,.6,smoothstep(.15,.95,gl));
  float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,r=exp2(l)*.75;vec4 s=vec4(0.);float n=0.;for(int i=0;i<5;i++){float b=a+float(i)*2.5133,m=.35+.65*float(i)/4.;vec4 x=textureLod(tR,v+vec2(cos(b),sin(b)*1.6)*r*m/res,l);float w=x.a>.001?1.:0.;s+=vec4(x.rgb,1.)*w*x.a;}
  gl_FragColor=vec4(s.a>.001?s.rgb/s.a:vec3(0.),1.);}`
};
/* glows and light shafts add their colour but must leave the frame's alpha alone, or the mirror mask above goes negative */
function glowBlend(){const T=G.T;return{blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}}
function ssrPass(steps){
 const T=G.T,vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',o={vertexShader:vs,depthTest:false,depthWrite:false};
 const A=new T.ShaderMaterial(Object.assign({uniforms:{tC:{value:null},tD:{value:null},P:{value:null},VR:{value:new T.Matrix3()},nf:{value:new T.Vector2()},res:{value:new T.Vector2()},fr:{value:0},open:{value:0},steps:{value:steps}},fragmentShader:SSR.trace,blending:T.NoBlending},o));
 // alpha in the frame is 1 - gloss, so "one minus what's there" is the mask, at full size, for free
 const B=new T.ShaderMaterial(Object.assign({uniforms:{tR:{value:null},res:{value:new T.Vector2()}},fragmentShader:SSR.add,transparent:true,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneMinusDstAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor},o));
 const rt=new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});
 const q=new T.Mesh(new T.PlaneGeometry(2,2),A),sc=new T.Scene(),cam=new T.Camera();q.frustumCulled=false;sc.add(q);let fr=0;
 return{enabled:true,needsSwap:false,clear:false,renderToScreen:false,setSize(w,h){w=Math.max(8,w>>1);h=Math.max(8,h>>1);rt.setSize(w,h);A.uniforms.res.value.set(w,h);B.uniforms.res.value.set(w,h)},
  render(r,wb,rb){if(!G.glossU.value||!rb.depthTexture)return;const u=A.uniforms,c=G.cam;u.tC.value=rb.texture;u.tD.value=rb.depthTexture;u.P.value=c.projectionMatrix;u.VR.value.setFromMatrix4(c.matrixWorldInverse);u.nf.value.set(c.near,c.far);u.open.value=WD.reg==='city'||WD.reg==='world'?1:0;u.fr.value=G.post?(fr=(fr+1)%16):0;
   const ac=r.autoClear;r.autoClear=false;q.material=A;r.setRenderTarget(rt);r.render(sc,cam);B.uniforms.tR.value=rt.texture;q.material=B;r.setRenderTarget(rb);r.render(sc,cam);r.autoClear=ac},
  dispose(){rt.dispose();A.dispose();B.dispose()}}}
/* What brass, chrome and glass reflect: the room itself. Walking into a new space takes a small picture in every
   direction from where you stand, one a frame, and blurs it into an environment map. High quality only; the general
   one from buildEnv stands in until the first is ready, and on medium. */
const ENVC={cur:null,job:null,at:[1e9,0,0],t:0};
function envCapture(){
 const T=G.T,r=G.r,Q=QUALITY[G.q],E=ENVC;if(!Q.env||!Q.envc||!G.baked||!G.regions[WD.reg].lmTex||S&&S.hz){if(E.cur){E.cur.dispose();E.cur=null}E.job=null;E.reg=null;return null}
 const now=performance.now(),x=G.cam.position.x,y=G.cam.position.y,z=G.cam.position.z,key=WD.reg+(G.regions[WD.reg].zkey||'')+(S?S.slot:'')+(TT.on?TT.i:'');
 if(E.reg!==WD.reg){if(E.cur){E.cur.dispose();E.cur=null}E.reg=WD.reg;E.job=null;E.key=null}
 if(!E.job&&(E.key!==key||Math.hypot(x-E.at[0],z-E.at[2])>11)&&now-E.t>700){E.job={f:0,p:[x,y+.25,z]};E.key=key;E.at=[x,y,z];E.t=now}
 if(E.job){if(!E.cam){E.rt=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType,generateMipmaps:false});E.cam=new T.CubeCamera(.1,300,E.rt);E.cam.coordinateSystem=r.coordinateSystem;E.cam.updateCoordinateSystem()}
  const J=E.job;if(J.f<6){E.cam.position.set(...J.p);E.cam.updateMatrixWorld(true);const o=r.getRenderTarget(),tm=r.toneMapping,gl=G.glossU.value,hid=[];r.toneMapping=T.NoToneMapping;G.glossU.value=0;
    for(const c of G.scene.children)if(c.visible&&c!==G.sky&&!c.isLight&&!(G.regions[WD.reg].obj===c)&&!c.userData.envOK){c.visible=false;hid.push(c)}
    G.sky.position.copy(E.cam.position);r.setRenderTarget(E.rt,J.f);r.clear();r.render(G.scene,E.cam.children[J.f]);r.setRenderTarget(o);r.toneMapping=tm;G.glossU.value=gl;for(const c of hid)c.visible=true;G.sky.position.copy(G.cam.position);J.f++}
  else{const gen=E.gen||(E.gen=new T.PMREMGenerator(r)),n=gen.fromCubemap(E.rt.texture);if(E.cur)E.cur.dispose();E.cur=n;E.job=null}}
 return E.cur?E.cur.texture:null}
/* ---- the sky: haze at the horizon, drifting clouds lit from the sun's side, a sun or a moon, and stars ---- */
function sky(){G.sky=ATMO.dome();G.scene.add(G.sky)}
