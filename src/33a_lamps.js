/* ============ EVERY LAMP THROWS SHADOWS ============
   The map of lamplight (33_city.js) says how bright the ground is, from above, and knows nothing about what stands in the way. So the nearest twenty lamps and shop windows each get a picture of
   what's in front of them, and wherever something is, that lamp's share of the light is taken off again. Nothing is ever brighter for it: a lamp gives what it always gave, less its shadows.
   Headlights, blue lights and the lamps in a train do the same. All the pictures are one texture of twenty-four squares, which takes over the one that people's shadows in the sun use by day
   (dynT): there are only sixteen to go round */
const NLN=20,NLD=4,NLX=6,NLY=4,NLS=512,NLF=40,TAN_L=2.3,TAN_W=1.9,TAN_S=.85;
const NLGL=`uniform vec4 nlP[${NLN}],nlC[${NLN}],nlD[${NLN}],nlQ[6];uniform float nlOn;
/* how much of a light gets through. z how far along the way it faces, s where that lands on its picture (-1..1), w how big the light is over how wide the picture is.
   A shadow is sharp where it starts and softer the further it falls */
float nlSh(float id,float z,vec2 s,float w,float jt){float e=max(abs(s.x),abs(s.y));if(id<0.||z<.35||e>.97)return 1.;vec2 tl=vec2(mod(id,${NLX}.),floor(id/${NLX}.+.01)),b=s*.5+.5,k=vec2(1./${NLX}.,1./${NLY}.);float d=(z-.045)/${NLF}.,B=0.,n=0.,R=clamp(w/z*2.,.006,.035);
 for(int i=0;i<4;i++){float a=jt+float(i)*1.571,r=R*(.35+.65*float(i)*.3333);float h=textureLod(dynT,(tl+clamp(b+vec2(cos(a),sin(a))*r,.004,.996))*k,0.).r;if(h<d){B+=h;n+=1.;}}if(n<.5)return 1.;
 B=B/n*${NLF}.;float rr=clamp(w*(z-B)/max(B*z,.05),.0016,R),g=0.;for(int i=0;i<7;i++){float a=jt+.6+float(i)*2.4,r=sqrt((float(i)+.5)/7.)*rr;g+=textureLod(dynT,(tl+clamp(b+vec2(cos(a),sin(a))*r,.004,.996))*k,0.).r>d?1.:0.;}return mix(g/7.,1.,smoothstep(.88,.97,e));}
float nlJ(){return fract(52.9829189*fract(dot(gl_FragCoord.xy+sunFr*5.59,vec2(.06711056,.00583715))))*6.2832;}
/* what the lamps would have given P, facing n, if nothing stood in the way. nlP where a lamp is and how far it reaches on the map, nlC its light there and its square, nlD which way a window
   faces and half its width (0: a lamp, which shines down) */
vec3 lampCut(vec3 P,vec3 n){vec3 s=vec3(0.);if(nlOn<.01)return s;vec2 mq=P.xz+n.xz*1.1;float jt=nlJ();
 for(int i=0;i<${NLN};i++){vec4 L=nlP[i];if(L.w<=0.)continue;float m=1.-length(L.xz-mq)/L.w;if(m<=.02)continue;vec4 D=nlD[i];vec3 o=P-L.xyz;float l=length(o),sh;
  if(D.z>0.){vec3 N=vec3(D.x,0.,D.y);float z=dot(o,N);if(z<.05)continue;o+=n*(.05+.02*z);z=dot(o,N);sh=nlSh(nlC[i].w,z,vec2(dot(o,vec3(-D.y,0.,D.x)),o.y)/(max(z,.01)*${TAN_W}),min(D.z,1.6)*.16,jt);}
  else{o+=n*((.03+.022*l)*(1.-.85*abs(n.y)));float z=-o.y;sh=nlSh(nlC[i].w,z,vec2(o.x,-o.z)/(max(z,.01)*${TAN_L}),.05,jt);}
  s+=nlC[i].rgb*(m*m*(1.-sh));}
 return s*.92;}
/* and the same for the lamps that move. nlQ: which way it points and its square */
float dynS(int i,vec3 P,vec3 n){vec4 Q=nlQ[i];if(nlOn<.01||Q.w<0.)return 1.;vec3 o=P-dlP[i].xyz;float l=length(o);o+=n*(.03+.012*l);
 if(dlD[i].w>-1.){vec3 N=Q.xyz,X=normalize(vec3(-N.z,0.,N.x)),Y=cross(X,N);float z=dot(o,N);return nlSh(Q.w,z,vec2(dot(o,X),dot(o,Y))/(max(z,.01)*${TAN_S}),.05,nlJ());}
 float z=-o.y;return nlSh(Q.w,z,vec2(o.x,-o.z)/(max(z,.01)*${TAN_L}),.05,nlJ());}
`;
const NL=(()=>{let T=null,rt=null,cam=null,t=0;const cur=[],tiles=new Array(NLN).fill(null),mov=[];const U={nlP:{value:[]},nlC:{value:[]},nlD:{value:[]},nlQ:{value:[]},nlOn:{value:0}};let up=null,sd=null;
function init(){T=G.T;for(let i=0;i<NLN;i++){U.nlP.value.push(new T.Vector4());U.nlC.value.push(new T.Vector4(0,0,0,-1));U.nlD.value.push(new T.Vector4());}for(let i=0;i<6;i++)U.nlQ.value.push(new T.Vector4(0,0,0,-1));sd=new T.Vector3();up=new T.Vector3()}
const FL={n:[0,1],s:[0,-1],e:[1,0],w:[-1,0]};
/* the lamps worth having as lights of their own: how much of your view each can matter to */
function pick(list,grp,x,y,z,fx,fz){const c=[];for(const l of list){const k=l.k*(l.g===undefined?1:grp[l.g])*(l.off?0:1);if(k<.5||l.y===undefined&&!l.sh)continue;const dx=l.x-x,dz=l.z-z,d=Math.hypot(dx,dz);if(d>95)continue;const a=(dx*fx+dz*fz)/(d||1);c.push([k*l.r*(l.p?1.5:l.sh?1.35:1)/(5+d)*(a>-.1||d<l.r*1.3?1:.35),l,d])}c.sort((a,b)=>b[0]-a[0]);return c.slice(0,NLN)}
/* one light's picture of what stands in front of it. d: the way it faces; none is straight down */
function draw(i,x,y,z,d,tan,dyn,sets){const r=G.r;if(!rt){rt=new T.WebGLRenderTarget(NLX*NLS,NLY*NLS,{type:T.HalfFloatType,format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});cam=new T.PerspectiveCamera(90,1,.35,NLF)}
 cam.fov=2*Math.atan(tan)*180/Math.PI;cam.near=d?.06:.45;cam.updateProjectionMatrix();cam.position.set(x,y,z);if(d){cam.up.set(0,1,0);cam.lookAt(x+d[0],y+d[1],z+d[2]);sd.set(-d[0],-d[1],-d[2])}else{cam.up.set(0,0,-1);cam.lookAt(x,y-1,z);sd.set(0,1,0)}cam.updateMatrixWorld(true);
 for(const m of sets){const u=m.uniforms;u.cp.value.copy(cam.position);u.sd.value.copy(sd);u.far.value=NLF;if(u.lpt)u.lpt.value.set(x,y,z,1)}
 const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha(),o=r.getRenderTarget(),rz=G.revZOn;G.revZOn=false;const X=(i%NLX)*NLS,Y=Math.floor(i/NLX)*NLS;rt.viewport.set(X,Y,NLS,NLS);rt.scissor.set(X,Y,NLS,NLS);rt.scissorTest=true;r.setRenderTarget(rt);r.setClearColor(0xffffff,1);r.autoClear=false;r.clear();r.render(castScene(WD.reg,1),cam);if(dyn)r.render(dyn,cam);r.setRenderTarget(o);r.setClearColor(cc,ca);r.autoClear=ac;G.revZOn=rz;for(const m of sets)if(m.uniforms.lpt)m.uniforms.lpt.value.w=0}
const shot=(q,dyn,sets)=>{const l=q.l;if(l.sh){const f=FL[l.sh.d]||FL.n,o=l.sh.o-.12;draw(q.tile,l.x-f[0]*o,q.y,l.z-f[1]*o,[f[0],0,f[1]],TAN_W,dyn,sets)}else draw(q.tile,l.x,q.y,l.z,null,TAN_L,dyn,sets);q.at=performance.now()};
/* LK how much the lamps are on, 0 to 1. floor(x,z) how high the ground is. DL the lamps that move, most important first */
function frame(dt,LK,list,grp,dyn,mats,floor,DL){if(!T)return;const Q=QUALITY[G.q],on=LK>.02&&Q.ao&&list;U.nlOn.value=on?1:0;for(const q of U.nlQ.value)q.w=-1;if(!on){off();return}
 const c=G.cam.position,e=G.cam.matrixWorld.elements,cut=G.meterCut;t-=dt;if(t<=0||cut){t=.25;const w=new Map(pick(list,grp,c.x,c.y,c.z,-e[8],-e[10]).map(q=>[q[1],q[2]]));for(const q of cur){q.on=w.has(q.l);if(q.on){q.d=w.get(q.l);w.delete(q.l)}}
  for(const[l,d]of w){if(cur.length>=NLN){const i=cur.findIndex(q=>!q.on&&(q.k<.03||cut));if(i<0)continue;tiles[cur[i].tile]=null;cur.splice(i,1)}const i=tiles.indexOf(null);if(i<0)break;const g=floor(l.x,l.z)||0,q={l,d,k:cut?1:0,on:true,tile:i,at:0,g,y:l.y===undefined?g+(l.sh?1.55:2.4):l.y};tiles[i]=q;cur.push(q)}}
 const sets=[bakeMats().sdep,...(mats||[])].filter(m=>m&&m.uniforms&&m.uniforms.cp);let n=cut?NLN:2;for(const q of cur.slice().sort((a,b)=>a.d-b.d))if(!q.at&&n>0){shot(q,dyn,sets);n--}
 /* whatever moves under the nearest few is drawn again, one lamp a frame */if(n>0){const s=cur.filter(q=>q.d<30).sort((a,b)=>a.at-b.at)[0];if(s)shot(s,dyn,sets)}
 /* and the lamps that move themselves, one a frame: they're drawn from where they are, so there's a square each and no more than four */
 {const D=(DL||[]).slice(0,6);let b=-1,ba=1e18;for(let i=0;i<NLD&&i<D.length;i++){const m=mov[i]||(mov[i]={at:0});if(m.at<ba){ba=m.at;b=i}const q=D[i],d=q.d;m.ok=m.at&&m.has===!!d;U.nlQ.value[i].set(d?d[0]:0,d?d[1]:-1,d?d[2]:0,m.ok?NLN+i:-1);if(d){const l=Math.hypot(...d)||1;U.nlQ.value[i].x/=l;U.nlQ.value[i].y/=l;U.nlQ.value[i].z/=l}}
  for(let i=0;i<NLD&&i<D.length;i++)if(cut||i===b){const q=D[i],m=mov[i];draw(NLN+i,q.p[0],q.p[1],q.p[2],q.d||null,q.d?TAN_S:TAN_L,dyn,sets);m.at=performance.now();m.has=!!q.d;U.nlQ.value[i].w=NLN+i}for(let i=D.length;i<mov.length;i++)mov[i].at=0}
 for(let i=0;i<NLN;i++){const q=cur[i],P=U.nlP.value[i];if(!q){P.w=0;continue}q.k+=((q.on?1:0)-q.k)*Math.min(1,dt*3.5);if(cut)q.k=q.on?1:0;const l=q.l,g=l.g===undefined?1:grp[l.g],k=l.k*g*(l.off?0:1)*q.k*(q.at?1:0),C=U.nlC.value[i],D=U.nlD.value[i];if(q.k<.004||k<=0){P.w=0;continue}
  const s=k*LK*2.1;C.set(l.c[0]*s,l.c[1]*s,l.c[2]*s,q.tile);
  if(l.sh){const f=FL[l.sh.d]||FL.n;P.set(l.x,q.y,l.z,l.r);D.set(f[0],f[1],l.sh.w/2,0)}else{P.set(l.x,q.y,l.z,l.r);D.set(0,0,0,0)}}
 if(rt){CGL.U.dynT.value=rt.texture;CGL.U.dynOn.value=0}}
function off(){cur.length=0;tiles.fill(null);mov.length=0;U.nlOn.value=0;t=0}
return{init,U,frame,cur,off,get rt(){return rt}}})();
