/* ============ LIGHT THAT HAS ALREADY LANDED SOMEWHERE ============
   Sunlight on a pavement lights the wall beside it; a red door turns the step under it red; a neon sign colours the whole corner; and
   under a parked car, where almost none of that can get in, it is dark. This finds both at once from the last finished picture: round
   every other pixel it walks out along a few lines, and for each thing it meets marks off how much of the view that thing takes up
   (32 slices of a half circle, one bit each). The share left over is how open the spot is; the colours met on the way are the light
   arriving from them. It's worked out a frame behind and looked up by place, so the materials can use it properly: it dims only the
   light of the sky and the room, never the sun or a lamp, and what bounces in is coloured by the thing it lands on.
     GIU     what a material needs to look it up
     GIL     how it does it: giAt(P) gives (light in, how open), nearSh(P,n,to) a short shadow for things too small for the big maps */
const GIU={giT:{value:null},giZ:{value:null},giM:{value:null},giOn:{value:0},giFr:{value:0}};
const GIL=`uniform sampler2D giT,giZ;uniform mat4 giM;uniform float giOn,giFr;
vec4 giAt(vec3 P){if(giOn<.5)return vec4(0.,0.,0.,1.);vec4 c=giM*vec4(P,1.);vec2 u=c.xy/c.w*.5+.5;if(c.w<=0.||min(u.x,u.y)<=0.||max(u.x,u.y)>=1.)return vec4(0.,0.,0.,1.);float z=textureLod(giZ,u,0.).a,k=1.-smoothstep(.03,.09,abs(z-c.w)/c.w-.04/c.w);vec4 g=textureLod(giT,u,0.);if(!(g.a>=0.))return vec4(0.,0.,0.,1.);return mix(vec4(0.,0.,0.,.86),g,k);}
float nearSh(vec3 P,vec3 n,vec3 to){if(giOn<.5)return 1.;float dn=length(P-cameraPosition);if(dn>150.)return 1.;float l=min(.30+dn*.045,3.4),bi=.006+dn*.0016;vec3 a=P+n*bi*1.6;vec4 c0=giM*vec4(a,1.),c1=giM*vec4(a+to*l,1.);if(c0.w<=0.||c1.w<=0.)return 1.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+giFr*5.588238,vec2(.06711056,.00583715)))),th=.14+dn*.022,o=0.;/* what's thin, like a blade of grass, only crosses the way to the sun for one step of it, and takes that much of the light */
 for(int i=0;i<9;i++){float k=(float(i)+j+.15)/9.;k*=mix(k,1.,.35);vec4 c=mix(c0,c1,k);vec2 u=c.xy/c.w*.5+.5;if(min(u.x,u.y)<=0.||max(u.x,u.y)>=1.)break;float d=c.w-textureLod(giZ,u,0.).a;if(d>bi*1.4&&d<th+bi){o+=.36;if(o>=1.)break;}}return 1.-min(o,1.)*(1.-smoothstep(110.,150.,dn));}
`;
const GIS={
 /* one look round from every other pixel */
 look:n=>`uniform sampler2D tC;uniform vec2 pk,res;uniform float fr;varying vec2 v;
 vec3 vp(vec2 u,float z){return vec3((u*2.-1.)/pk,-1.)*z;}
 float cnt(uint x){x=x-((x>>1)&0x55555555u);x=(x&0x33333333u)+((x>>2)&0x33333333u);return float((((x+(x>>4))&0x0F0F0F0Fu)*0x01010101u)>>24);}
 uint arc(float a,float b){uint s=uint(clamp(a,0.,1.)*32.),e=uint(ceil((clamp(b,0.,1.)-clamp(a,0.,1.))*32.));return e>0u?((e>=32u?0xFFFFFFFFu:((1u<<e)-1u))<<min(s,31u)):0u;}
 void main(){vec2 px=1./res,u=(floor(v*res)+.5)*px;vec4 c0=texture2D(tC,u);float z=c0.a;if(z>1500.||z<=0.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
  vec3 P=vp(u,z);float zl=texture2D(tC,u-vec2(px.x,0.)).a,zr=texture2D(tC,u+vec2(px.x,0.)).a,zd=texture2D(tC,u-vec2(0.,px.y)).a,zu=texture2D(tC,u+vec2(0.,px.y)).a;
  vec3 dx=abs(zl-z)<abs(zr-z)?P-vp(u-vec2(px.x,0.),zl):vp(u+vec2(px.x,0.),zr)-P,dy=abs(zd-z)<abs(zu-z)?P-vp(u-vec2(0.,px.y),zd):vp(u+vec2(0.,px.y),zu)-P,n=normalize(cross(dx,dy)),V=-normalize(P);if(dot(n,V)<0.)n=-n;
  P+=n*z*.0012;float R=clamp(.9+z*.11,.9,16.),rp=min(R/z*pk.y*.5,.34),g=fract(52.9829189*fract(dot(floor(v*res*.5)+fr*vec2(5.588238,3.71),vec2(.06711056,.00583715)))),h=fract(g*7.31+fr*.61803),vis=0.;vec3 gi=vec3(0.);
  for(int s=0;s<${n[0]};s++){float ph=(float(s)+g)*3.14159265/${n[0].toFixed(1)};vec2 o=vec2(cos(ph),sin(ph));vec3 sd=vec3(o,0.),od=sd-V*dot(sd,V),ax=cross(od,V),pn=n-ax*dot(n,ax)/max(dot(ax,ax),1e-5);float pl=length(pn),cn=clamp(dot(pn,V)/max(pl,1e-4),-1.,1.),N=sign(dot(od,pn))*acos(cn);uint oc=0u;vec2 asp=vec2(res.y/res.x,1.);
   for(int e=0;e<2;e++){float q=e==0?1.:-1.;for(int i=0;i<${n[1]};i++){float t=(float(i)+h)/${n[1].toFixed(1)};t=t*t*.92+.012;vec2 w=u+o*q*t*rp*asp;if(min(w.x,w.y)<=0.||max(w.x,w.y)>=1.)break;vec4 c=textureLod(tC,w,0.);if(c.a>1500.)continue;vec3 D=vp(w,c.a)-P;float l=length(D);if(l>R*2.2||l<1e-4)continue;vec3 F=D/l,B=normalize(D-V*(.22+z*.02+l*.25));
     vec2 a=(q*vec2(acos(clamp(dot(F,V),-1.,1.)),acos(clamp(dot(B,V),-1.,1.)))-N+1.5707963)/3.14159265;/* angles run from the eye, positive the way o points, and so does the surface's own */a=vec2(min(a.x,a.y),max(a.x,a.y));uint b=arc(a.x,a.y),nw=b&~oc;if(nw!=0u){float f=1.-smoothstep(R*1.1,R*2.2,l),k=cnt(nw)*.03125*f*clamp(dot(n,F),0.,1.);vec3 x=c.rgb;x/=1.+max(max(x.r,x.g),x.b)*.10;gi+=x*k;if(f>.35)oc|=b;}}}
   vis+=(1.-cnt(oc)*.03125);}
  gi/=${n[0].toFixed(1)};vis/=${n[0].toFixed(1)};float fa=smoothstep(900.,300.,z);gl_FragColor=vec4(gi*fa,mix(1.,vis,fa));if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e4))gl_FragColor=vec4(0.,0.,0.,1.);}`,
 /* rub the grain out with the neighbours that lie at the same depth, then with the frames before */
 calm:`uniform sampler2D tG,tC,tH,tZ;uniform mat4 cw,pv;uniform vec3 cp;uniform vec2 pk,hs;uniform float fr,reset;varying vec2 v;
 void main(){float z=texture2D(tC,v).a;vec2 px=1./hs;float g=fract(52.9829189*fract(dot(gl_FragCoord.xy+fr*7.13,vec2(.06711056,.00583715))))*6.2832,w=0.;vec4 s=vec4(0.),lo=vec4(99.),hi=vec4(-99.);float zx=texture2D(tC,v+vec2(px.x,0.)).a-texture2D(tC,v-vec2(px.x,0.)).a,zy=texture2D(tC,v+vec2(0.,px.y)).a-texture2D(tC,v-vec2(0.,px.y)).a;zx=abs(zx)>z*.12?0.:zx*.5;zy=abs(zy)>z*.12?0.:zy*.5;
  for(int i=0;i<13;i++){float a=float(i)*2.39996+g,r=sqrt(float(i)/13.)*4.6;vec2 o=vec2(cos(a),sin(a))*r;vec4 q=texture2D(tG,v+o*px);float e=(texture2D(tC,v+o*px).a-z-dot(o,vec2(zx,zy)))/max(z*.018,.012),k=exp(-e*e)+1e-4;s+=q*k;w+=k;if(i<9){lo=min(lo,q);hi=max(hi,q);}}s/=w;
  vec3 W=cp+mat3(cw)*(vec3((v*2.-1.)/pk,-1.)*z);vec4 c=pv*vec4(W,1.);vec2 u=c.xy/c.w*.5+.5;float al=1.;if(reset<.5&&c.w>0.&&min(u.x,u.y)>0.&&max(u.x,u.y)<1.){float zp=texture2D(tZ,u).a;al=mix(.07,1.,smoothstep(.02,.08,abs(zp-c.w)/max(c.w,.1)));vec4 h=texture2D(tH,u),m=(hi+lo)*.5,d=(hi-lo)*.75+.06;h=clamp(h,m-d,m+d);if(h.a>=0.)s=mix(h,s,al);}gl_FragColor=s;if(!(s.r+s.g+s.b<1e4))gl_FragColor=vec4(0.,0.,0.,1.);}`};
function bouncePass(Q){const T=G.T,vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(fs,u)=>{const o={};for(const k in u)o[k]={value:u[k]};return new T.ShaderMaterial({vertexShader:vs,fragmentShader:'precision highp float;precision highp int;'+fs,uniforms:o,depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false})},v2=()=>new T.Vector2();
 const A=M(GIS.look(Q.air>12?[2,6]:[1,6]),{tC:null,pk:v2(),res:v2(),fr:0}),B=M(GIS.calm,{tG:null,tC:null,tH:null,tZ:null,cw:new T.Matrix4(),pv:new T.Matrix4(),cp:new T.Vector3(),pk:v2(),hs:v2(),fr:0,reset:1}),o={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter},rt=()=>new T.WebGLRenderTarget(8,8,o);let g=rt(),h0=rt(),h1=rt(),n=0,ok=0;const pvN=new T.Matrix4(),iv=new T.Matrix4();
 GIU.giM.value=GIU.giM.value||new T.Matrix4();
 return{setSize(w,h){const a=Math.max(8,w>>1),b=Math.max(8,h>>1);for(const x of[g,h0,h1])x.setSize(a,b);ok=0},reset(){ok=0;GIU.giOn.value=0},off(){GIU.giOn.value=0;ok=0},
  /* C: this frame's picture with depth in its alpha. Z: the last one's. pv: where the camera was then */
  render(draw,r,C,Z,un,cam,pv,w,h){n=(n+1)%64;const a=A.uniforms,b=B.uniforms;a.tC.value=C;a.pk.value.set(un.elements[0],un.elements[5]);a.res.value.set(w,h);a.fr.value=n;draw(r,A,g);
   b.tG.value=g.texture;b.tC.value=C;b.tH.value=h0.texture;b.tZ.value=Z;b.cw.value.copy(cam.matrixWorld);b.pv.value.copy(pv);b.cp.value.setFromMatrixPosition(cam.matrixWorld);b.pk.value.copy(a.pk.value);b.hs.value.set(g.width,g.height);b.fr.value=n;b.reset.value=ok?0:1;draw(r,B,h1);const q=h0;h0=h1;h1=q;ok=1},
  /* once the frame is done: what the next one will look things up in */
  hand(zt,un,cam){GIU.giT.value=h0.texture;GIU.giZ.value=zt;pvN.multiplyMatrices(un,iv.copy(cam.matrixWorld).invert());GIU.giM.value.copy(pvN);GIU.giFr.value=n;GIU.giOn.value=1},
  shift(m){GIU.giM.value.multiply(m)},dispose(){for(const x of[g,h0,h1,A,B])x.dispose();GIU.giOn.value=0;GIU.giT.value=GIU.giZ.value=null}}}
