/* ============ AIR, SHADOWS, FOCUS ============ */
/* What happens to the picture between the scene and the colour grade (medium and high; all of it needs reversed depth):
     1. the air   at half size: haze lit by the nearest lamps (each one's glow and cone worked out exactly along the
                  line of sight), sunlight marched through a shadow map so it comes in as shafts, mist near the
                  ground outdoors, and the shadows people throw on floors and walls
     2. steady    each frame is nudged by part of a pixel and blended into the ones before it, following the camera,
                  so thin things (glazing bars, railings, cables) stop crawling and the noise in the other passes
                  averages away
     3. focus     a lens that can blur what isn't being looked at: conversations, cutscenes, photo mode
   The people are flat cut-outs, so their shadows come from a capsule standing where they stand: soft at the head,
   sharp at the feet, falling away from the strongest light in the room. */
const AIRN=12,CAPN=12;
const POST={
 // rebuild a pixel's place in the world from its depth (jit: this frame's nudge, taken back out)
 lib:`uniform sampler2D tD;uniform mat4 cw;uniform vec2 pk,jit,nf;
 float zAt(vec2 u){return nf.x*nf.y/(texture2D(tD,u).r*(nf.y-nf.x)+nf.x);}
 vec3 rayV(vec2 u){return vec3((u*2.-1.+jit)/pk,-1.);}
 float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`,
 air:`uniform vec3 cp,sunD,sunC,mistC;uniform vec4 lp[${AIRN}],lc[${AIRN}],ca[${CAPN}],cb[${CAPN*3}];uniform float dens,fr,mist,mistY,mistH,sunK,sunS,capS,maxD,t;uniform int nl,nc,steps;uniform sampler2D sm;uniform mat4 smM;uniform vec3 smP;uniform float smF;varying vec2 v;
 uniform sampler2D sunFT;uniform mat4 sunFm,sunFm2;uniform vec3 sunFp,sunFp2,sunFd,sunFd2;uniform float sunFf,sunFf2,wide;
 /* near you the fine map, further off the two that cover the district (33_city) */
 float sunAt(vec3 p){vec4 c=smM*vec4(p,1.);vec2 u=c.xy*.5+.5;if(!(u.x<0.||u.x>1.||u.y<0.||u.y>1.))return texture2D(sm,u).r*smF>dot(smP-p,sunD)-.12?1.:0.;if(wide<.5)return 1.;
  if(sunFf2>0.){c=sunFm2*vec4(p,1.);u=c.xy*.5+.5;if(!(u.x<.01||u.x>.99||u.y<.01||u.y>.99))return textureLod(sunFT,vec2(u.x*.5+.5,u.y),0.).r*sunFf2>dot(sunFp2-p,sunFd2)-.3?1.:0.;}
  c=sunFm*vec4(p,1.);u=c.xy*.5+.5;if(u.x<.01||u.x>.99||u.y<.01||u.y>.99)return 1.;return textureLod(sunFT,vec2(u.x*.5,u.y),0.).r*sunFf>dot(sunFp-p,sunFd)-.9?1.:0.;}
 float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 // how much of a soft light a standing capsule hides from a point
 float cap(vec3 o,vec3 d,vec3 a,vec3 b,float r,float k){vec3 ba=b-a,oa=o-a;float od=dot(oa,d),db=dot(d,ba),bb=dot(ba,ba),ob=dot(oa,ba);vec2 h=vec2(-od*bb+db*ob,ob-od*db)/max(bb-db*db,1e-4);h.x=max(h.x,.02);h.y=clamp(h.y,0.,1.);
  h.x=max(dot(a+ba*h.y-o,d),.02);float s=clamp(k*(length(a+ba*h.y-(o+d*h.x))-r)/h.x+.5,0.,1.);return s*s*(3.-2.*s);}
 void main(){float z=zAt(v);vec3 rv=rayV(v),wd=mat3(cw)*rv;float L=length(wd);vec3 d=wd/L;float D=z*L;vec3 P=cp+d*D;float Dm=min(D,maxD);
  float j=ign(gl_FragCoord.xy+fr*5.588238);vec3 S=vec3(0.);float a=1.;
  // lamps: the light a haze sends back along the line of sight, in closed form
  if(dens>0.)for(int i=0;i<${AIRN};i++){if(i>=nl)break;vec3 q=lp[i].xyz-cp;float R=lp[i].w,b=dot(q,d),h2=max(dot(q,q)-b*b,0.),h=sqrt(h2);if(h>R)continue;
   float s=R*.055,k=sqrt(s*s+h2),w=1.-h/R,I=s*s/k*(atan((Dm-b)/k)+atan(b/k))*w*w*w,dn=lc[i].w;
   if(dn>0.){vec3 c=cp+d*clamp(b,0.,Dm)-lp[i].xyz;float y=-c.y/max(length(c),.05);I*=.08+2.4*smoothstep(.66,.94,y);}
   S+=lc[i].rgb*I;}
  S*=dens;
  // sunlight: march towards what you see, asking the shadow map at every step
  if(sunK>0.){float g=dot(d,sunD),ph=.16+1.7*pow(max(g*.5+.5,0.),6.),acc=0.,N=float(steps),pw=wide>.5?2.:1.,x0=0.;/* out of doors the steps lengthen as they go, so a few of them reach three hundred metres */for(int i=0;i<24;i++){if(i>=steps)break;float x1=Dm*pow((float(i)+1.)/N,pw),x=mix(x0,x1,j);acc+=sunAt(cp+d*x)*(x1-x0)*(wide>.5?exp(-x*.0035):1.);x0=x1;}S+=sunC*(acc*ph*sunK);}
  // mist: thicker near the ground, in slow drifts
  if(mist>0.){float H=mistH,y0=cp.y-mistY,dy=d.y,e;float k=abs(dy)<1e-3?1e-3:dy;e=exp(-max(y0,-1.)/H)*(1.-exp(-clamp(k*D/H,-40.,40.)))/(k/H);e=max(e,0.);vec3 q=cp+d*min(D*.5,14.);e*=.55+.9*vn(q*.16+vec3(t*.05,0.,t*.03));if(wide>.5||mistH>2.9){vec3 g=cp+d*min(D,180.);e*=.35+1.3*vn(vec3(g.x*.013+t*.012,g.y*.03,g.z*.013+t*.008));}/* and in banks, further off; from up above, the far end of it goes off into the haze with everything else */e*=mix(1.,exp(-max(D-500.,0.)/1300.),smoothstep(1.,4.,y0/H));float T=exp(-e*mist);float fa=smoothstep(.0,.6,1.-T);S+=mistC*(1.-T);a*=T;}
  // people's shadows
  if(capS>0.&&D<26.&&nc>0){vec3 nx=dFdx(P),ny=dFdy(P),n=normalize(cross(nx,ny));if(dot(n,d)>0.)n=-n;float sh=1.;
   for(int i=0;i<${CAPN};i++){if(i>=nc)break;vec3 b=ca[i].xyz;vec2 o=P.xz-b.xz;float r=length(o),H=ca[i].w;if(r>5.5||P.y<b.y-3.||P.y>b.y+H*1.1)continue;
    // not on their own flat picture
    float self=smoothstep(.5,.62,r)+step(P.y,b.y+.06);if(self<=0.)continue;self=min(self,1.);
    vec3 A=b+vec3(0.,.12,0.),B=b+vec3(0.,H-.16,0.);float f=1.-smoothstep(3.2,5.5,r);
    for(int q=0;q<3;q++){vec4 lb=cb[i*3+q];if(lb.w<=0.)continue;vec3 ld=normalize(lb.xyz-P);float nd=smoothstep(.02,.3,dot(n,ld));if(nd>0.)sh*=1.-lb.w*nd*f*self*(1.-cap(P+n*.03,ld,A,B,.19,3.2));}
    // in the sun they throw their own outline along the ground (cutLight); this is for whatever stands upright behind them
    if(sunK>0.&&abs(n.y)<.7){float ns=smoothstep(.02,.25,dot(n,sunD));if(ns>0.){float c=1.-cap(P+n*.03,sunD,A,B,.19,9.);if(c>0.)sh*=1.-.6*sunS*ns*c*self*sunAt(P+n*.12);}}
   }
   a*=mix(1.,sh,capS*(1.-smoothstep(18.,26.,D)));}
  if(!(dot(S,S)<1e8))S=vec3(0.);gl_FragColor=vec4(min(S,vec3(20.)),a);}`,
 // full size: the scene, with the air laid over it. Of the four nearest half-size pixels, the ones at this pixel's depth count
 mix:`uniform sampler2D tC,tA;uniform vec2 hs;uniform vec3 cp;uniform vec4 sea,seb;varying vec2 v;
 /* light through moving water: bright lines where it bunches */
 float ca(vec2 p,float t){float a=0.;vec2 q=p;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.3+t*.9),cos(q.x*1.2-t*.7))*.55;a+=1.-abs(sin(q.x*.9+float(i)))*abs(cos(q.y*.8));}return pow(a/3.,5.);}
 void main(){vec2 v0=v;float uw=sea.x,t=seb.z;if(uw>0.)v0+=uw*.0028*vec2(sin(v.y*17.+t*1.3),cos(v.x*15.+t*1.1));vec4 c=texture2D(tC,v0);vec3 x=clamp(c.rgb,0.,48.);if(!(x.r+x.g+x.b<200.))x=vec3(0.);float z=zAt(v0);
  vec2 p=v*hs-.5,f=fract(p),b=(floor(p)+.5)/hs;vec4 s=vec4(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1)),u=b+o/hs;float q=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)+.002,e=abs(zAt(u)-z)/max(z,.1);q/=1.+e*e*4000.;s+=texture2D(tA,u)*q;w+=q;}s/=w;
  /* under the water (43s_swim.js): red goes first, then everything; the light comes down in nets; and the top of it's a mirror until you're nearly under it */
  if(uw>0.){vec3 r=rayV(v0);float ln=length(r),d=z*ln;vec3 D=mat3(cw)*r/ln;float tp=D.y>.004?sea.y/D.y:1e5;bool up=d>tp-.05;d=min(d,tp);vec2 P=seb.xy+D.xz*d;float L=sea.z,dn=exp(-max(0.,sea.y-D.y*d)*.05);vec3 wc=mix(vec3(.004,.05,.085),vec3(.035,.30,.36),clamp(D.y*.6+.5,0.,1.))*L*exp(-sea.y*.03),y=x*(1.+(2.3*ca(P*1.1,t)-.25)*dn*step(D.y,.35));if(up){float rp=ca(P*.55+3.,t)*.9+.35*sin(P.x*2.1+t*1.2)*cos(P.y*1.9-t);y=(mix(vec3(.03,.22,.28),vec3(.85,1.25,1.3),smoothstep(.5,.78,D.y+rp*.16))+rp*.16)*L;}y=y*exp(-d*vec3(.16,.045,.036))+wc*(1.-exp(-d*.075));float az=atan(D.x,D.z);y+=vec3(.25,.75,.8)*L*.10*smoothstep(-.25,.9,D.y)*pow(.5+.5*sin(az*23.+sin(t*.31+az*7.)*2.),6.)*(1.-exp(-d*.09));x=mix(x,y,uw);s=mix(s,vec4(0.,0.,0.,1.),uw);z=min(z,mix(z,d/ln,uw));}
  /* half floats stop at 65504, and from the air you can see further than that */gl_FragColor=vec4(x*s.a+s.rgb,min(z,6e4));}`,
 taa:`uniform sampler2D tC,tH;uniform mat4 pv;uniform vec3 cp;uniform vec2 res;uniform float reset,fb,sw;varying vec2 v;
 vec3 yc(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 cy(vec3 c){float t=c.x-c.z;return vec3(t+c.y,c.x+c.z,t-c.y);}
 vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 it(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.004);}
 // the previous frames, sharply resampled
 vec3 hist(vec2 u){vec2 p=u*res,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),g=w1+w2,o=w2/g;vec2 a=(c-1.)/res,b=(c+o)/res,e=(c+2.)/res;
  vec4 s=vec4(texture2D(tH,vec2(b.x,a.y)).rgb,1.)*g.x*w0.y+vec4(texture2D(tH,vec2(a.x,b.y)).rgb,1.)*w0.x*g.y+vec4(texture2D(tH,b).rgb,1.)*g.x*g.y+vec4(texture2D(tH,vec2(e.x,b.y)).rgb,1.)*w3.x*g.y+vec4(texture2D(tH,vec2(b.x,e.y)).rgb,1.)*g.x*w3.y;return max(s.rgb/s.a,vec3(0.));}
 void main(){vec2 px=1./res;vec4 c0=texture2D(tC,v);float z=c0.a;vec2 cl=v;vec3 m=vec3(0.),m2=vec3(0.),lo=vec3(9.),hi=vec3(-9.),c=vec3(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 u=v+vec2(float(x),float(y))*px;vec4 q=texture2D(tC,u);if(q.a<z){z=q.a;cl=u;}vec3 k=yc(tm(q.rgb));if(x==0&&y==0)c=k;m+=k;m2+=k*k;lo=min(lo,k);hi=max(hi,k);}
  if(reset>.5){gl_FragColor=c0;return;}
  vec3 w=cp+mat3(cw)*(rayV(cl)*z);vec4 q=pv*vec4(w,1.);vec2 u=q.xy/q.w*.5+.5+(v-cl);
  if(q.w<=0.||u.x<0.||u.x>1.||u.y<0.||u.y>1.){gl_FragColor=c0;return;}
  m/=9.;vec3 sd=sqrt(max(m2/9.-m*m,0.))*1.35;vec3 h=yc(tm(hist(u))),a=max(lo,m-sd),b=min(hi,m+sd);/* land far off has just been swapped for a better drawing of itself: let the old one go slowly */float fs=sw*smoothstep(70.,170.,z);a-=fs*2.;b+=fs*2.;
  // pull a history that no longer fits back to the edge of what's around this pixel now
  vec3 md=(a+b)*.5,ex=(b-a)*.5+1e-4,dv=h-md,un=abs(dv/ex);float mx=max(un.x,max(un.y,un.z));if(mx>1.)h=md+dv/mx;
  float mv=length((u-v)*res),al=mix(fb,.16,clamp(mv/40.,0.,1.));
  // somebody has walked into this pixel, or out of it: what was here before is no use, so it goes quickly
  float hz=min(texture2D(tH,u).a,min(min(texture2D(tH,u+px).a,texture2D(tH,u-px).a),min(texture2D(tH,u+vec2(px.x,-px.y)).a,texture2D(tH,u-vec2(px.x,-px.y)).a)));al=max(al,(1.-fs)*.62*smoothstep(.035,.14,abs(hz-q.w)/max(min(hz,q.w),.1)));al=mix(al,min(al,.07),fs);
  gl_FragColor=vec4(it(cy(mix(h,c,al))),c0.a);if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e5))gl_FragColor=c0;}`,
 // exposure: a one-pixel light meter reads the finished light (before it's squeezed into what a screen can show), weighted
 // to the middle of the view, and the picture is scaled by it: outdoors at noon settles, a dim bar opens up, night stays night
 meter:`uniform sampler2D tC,tP;uniform float k,key,lo,hi,skW;varying vec2 v;void main(){float s=0.,w=0.;for(int y=0;y<10;y++)for(int x=0;x<16;x++){vec2 u=(vec2(float(x),float(y))+.5)/vec2(16.,10.);float l=dot(texture2D(tC,u).rgb,vec3(.2126,.7152,.0722));if(!(l<1e3))l=.2;vec2 q=u-vec2(.5,.45);float a=exp(-dot(q,q)*3.)/(1.+l*skW);s+=log(clamp(l,.004,6.))*a;w+=a;}
  float e=clamp(pow(key/exp(s/w),.72),lo,hi),p=texture2D(tP,vec2(.5)).r;gl_FragColor=vec4(p>.01&&p<50.?mix(p,e,k):e);}`,
 /* a photographer would hold the sky back and bring the shade up. This does it: a small, blurred picture of how bright each part of the view is, kept from spreading over edges, and each part is pulled towards the
    middle by it while the fine detail stays exactly as it was. tB log brightness, small */
 lum:`uniform sampler2D tC;uniform vec2 px;varying vec2 v;void main(){float s=0.;for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec3 c=texture2D(tC,v+(vec2(float(x),float(y))-1.5)*px).rgb;float l=dot(c,vec3(.2126,.7152,.0722));if(!(l<1e3))l=1.;s+=log2(clamp(l,.0008,40.));}gl_FragColor=vec4(s/16.,0.,0.,1.);}`,
 blr:`uniform sampler2D tC;uniform vec2 px;varying vec2 v;void main(){float c=texture2D(tC,v).r,s=c,w=1.;for(int i=0;i<28;i++){float f=float(i)+.5,r=sqrt(f/28.)*7.,a=f*2.39996;float q=texture2D(tC,v+vec2(cos(a),sin(a))*r*px).r,d=q-c,g=exp(-r*r*.030-d*d*.30);s+=q*g;w+=g;}gl_FragColor=vec4(s/w,0.,0.,1.);}`,
 copy:`uniform sampler2D tC,tE,tB;uniform vec4 le;uniform vec2 bs;varying vec2 v;void main(){vec4 c=texture2D(tC,v);float e=texture2D(tE,vec2(.5)).r;
  if(le.x+le.y>.001){float l=log2(clamp(dot(c.rgb,vec3(.2126,.7152,.0722)),.0008,40.));vec2 p=v*bs-.5,f=fract(p),b=(floor(p)+.5)/bs;float s=0.,w=0.;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1));float q=texture2D(tB,b+o/bs).r,g=(mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)+.01)*exp(-(q-l)*(q-l)*.10);s+=q*g;w+=g;}
   float B=s/w+log2(max(e,.001))-le.z;e*=exp2(clamp(B>0.?-B*le.x:-B*le.y,-2.4,1.7));}
  gl_FragColor=vec4(c.rgb*e,c.a);}`,
 // focus: how far out of focus each pixel is (signed: behind is positive), then a disc of samples that size
 coc:`uniform sampler2D tC;uniform vec2 px;uniform vec4 fo;varying vec2 v;float cc(float z){float n=fo.x,f=fo.y;return z>f?min((z-f)/z*fo.z,1.):z<n?-min((n-z)/z*fo.w,1.):0.;}
 void main(){vec4 s=vec4(0.);float w=0.;for(int i=0;i<4;i++){vec4 q=texture2D(tC,v+(vec2(float(i&1),float(i>>1))-.5)*px);float k=1./(1.+max(q.r,max(q.g,q.b)));s+=vec4(q.rgb,cc(q.a))*k;w+=k;}gl_FragColor=s/w;}`,
 dof:`uniform sampler2D tC;uniform vec2 px;uniform float R;uniform int n;varying vec2 v;
 void main(){vec4 c=texture2D(tC,v);vec3 s=c.rgb;float w=1.,g=ign_(gl_FragCoord.xy)*6.2832,nr=0.;for(int i=1;i<48;i++){if(i>=n)break;float r=sqrt(float(i)/float(n)),a=float(i)*2.39996+g;vec2 o=vec2(cos(a),sin(a))*r;vec4 q=texture2D(tC,v+o*R*px);
   // a sample reaches here if its own blur is wide enough, and what's sharp in front never smears over what's behind it
   float cq=abs(q.a),m=q.a<c.a?cq:min(cq,max(abs(c.a),.0)+.02),k=smoothstep(r-.12,r+.06,m)*(1.+1.6*max(dot(q.rgb,vec3(.33))-1.,0.));s+=q.rgb*k;w+=k;nr+=q.a<0.?k:0.;}
  gl_FragColor=vec4(s/w,max(abs(c.a),clamp(nr/float(n)*3.,0.,1.)));}`,
 dofMix:`uniform sampler2D tC,tB;uniform vec4 fo;varying vec2 v;void main(){vec4 c=texture2D(tC,v),b=texture2D(tB,v);float z=c.a,k=z>fo.y?min((z-fo.y)/z*fo.z,1.):z<fo.x?min((fo.x-z)/z*fo.w,1.):0.;if(fo.w>0.)k=max(k,b.a-.35);gl_FragColor=vec4(mix(c.rgb,b.rgb,smoothstep(.03,.22,k)),1.);}`
};
/* the shadow map the haze (and the rain) asks: the solid parts of the place round the camera, seen from the sun or from
   straight above. The buildings don't move, so it is only drawn again when the camera has walked some way */
function castScene(reg,gl){const T=G.T,R=G.regions[reg],ky=gl?'castG':'cast';if(R[ky])return R[ky];const sc=new T.Scene(),BK=bakeMats();R[ky]=sc;
 for(const m of R.obj.children){if(!m.isMesh||m.userData.ao)continue;const[t,kd]=m.userData.mk.split('|');if(kd!=='lit'&&kd!=='cut'&&!(gl&&kd==='glass'))continue;const s=new T.Mesh(m.geometry,kd==='cut'?cutMat(BK.sdep,texObj(t)):BK.sdep);s.matrixAutoUpdate=false;sc.add(s)}
 return sc}
function depthFrom(slot,dir,half,res,gl){
 const T=G.T,r=G.r,reg=WD.reg,P=G.cam.position,E=G.dmaps=G.dmaps||{};let M=E[slot];
 const key=reg+dir.join();if(M&&M.key===key&&Math.hypot(P.x-M.at.x,P.y-M.at.y,P.z-M.at.z)<half*.22)return M;
 if(M&&M.res!==res){M.rt.dispose();M=null}
 if(!M){M=E[slot]={res,rt:new T.WebGLRenderTarget(res,res,{type:T.HalfFloatType,format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false}),m:new T.Matrix4(),p:new T.Vector3(),d:new T.Vector3(),at:new T.Vector3()}}
 M.key=key;M.at.copy(P);M.d.set(...dir).normalize();const back=half*1.6+30,far=back*2;M.f=far;M.p.copy(P).addScaledVector(M.d,back);
 const cam=new T.OrthographicCamera(-half,half,half,-half,.1,far);cam.position.copy(M.p);cam.up.set(0,1,0);if(Math.abs(M.d.y)>.95)cam.up.set(0,0,1);cam.lookAt(P);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();
 M.m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 M.p.copy(P);/* depth is counted from the middle, where half precision is finest */const u=bakeMats().sdep.uniforms;u.cp.value.copy(M.p);u.sd.value.copy(M.d);u.far.value=far;
 const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha(),o=r.getRenderTarget(),rz=G.revZOn;G.revZOn=false;
 r.setRenderTarget(M.rt);r.setClearColor(0xffffff,1);r.autoClear=true;r.clear();r.render(castScene(reg,gl),cam);r.setRenderTarget(o);r.setClearColor(cc,ca);r.autoClear=ac;G.revZOn=rz;return M}
/* which lamps light the haze: the ones that matter most from here, eased in and out as you move */
const AIR={L:[],t:0,reg:null};
function airLamps(dt){const reg=WD.reg,cam=G.cam.position,A=AIR;A.t-=dt;
 if(A.reg!==reg){A.reg=reg;A.L=[];A.t=0;A.cut=1}
 if(A.t<=0||G.meterCut){A.t=.3;const R=G.regions[reg],Z=G.zones[reg]||[],at=zonesAt(reg,cam.x,cam.y,cam.z,1.2).filter((q,i,a)=>a.length<2||!Z[q].bg);let vis=null;if(at.length){vis=new Set();for(const i of at)for(const j of Z[i].vs)vis.add(j)}
  const e=G.cam.matrixWorld.elements,fx=-e[8],fy=-e[9],fz=-e[10],c=[];
  for(const l of G.lights[reg]||[]){const dx=l[0]-cam.x,dy=l[1]-cam.y,dz=l[2]-cam.z,d=Math.hypot(dx,dy,dz),R=l[6];if(d>R*1.4+28)continue;const ah=(dx*fx+dy*fy+dz*fz);if(ah<-R)continue;
   if(vis&&l.zi===undefined)l.zi=zoneOf(reg,l[0],l[1],l[2]);if(vis&&l.zi>=0&&!vis.has(l.zi))continue;
   c.push([l[7]*R*R/(9+d*d)*(ah>0?1:.4),l])}
  c.sort((a,b)=>b[0]-a[0]);const want=new Set(c.slice(0,AIRN).map(q=>q[1]));for(const q of A.L)q.tk=want.delete(q.l)?1:0;for(const l of want)A.L.push({l,k:A.cut||G.meterCut?1:0,tk:1});A.cut=0}
 for(const q of A.L)q.k+=(q.tk-q.k)*Math.min(1,dt*3);A.L=A.L.filter(q=>q.tk||q.k>.02).sort((a,b)=>b.k-a.k||0);return A.L.slice(0,AIRN)}
/* which way a person's shadow falls: away from the lamps around them, pulled towards the strongest */
function lampDir(o,reg,x,y,z){const u=o.userData;if(u.sd&&Math.abs(u.sx-x)+Math.abs(u.sz-z)<.25)return u.sd;u.sx=x;u.sz=z;let X=0,Y=0,Z=0,s=0;
 for(const l of G.lights[reg]||[]){const dx=l[0]-x,dy=l[1]-y,dz=l[2]-z,d=Math.hypot(dx,dy,dz),R=l[6]*LOOK.reach;if(d>=R||dy<.2)continue;let f=(1-d/R)*(1-d/R)*l[7];if(l[8])f*=.05+.95*Math.min(1,Math.max(0,(dy/d-.05)/.5));f*=f;X+=dx/d*f;Y+=dy/d*f;Z+=dz/d*f;s+=f}
 if(!s)return u.sd=[0,1,0,0];const m=Math.hypot(X,Y,Z)||1,k=m/s;Y=Math.max(Y,m*.35);const n=Math.hypot(X,Y,Z);return u.sd=[X/n,Y/n,Z/n,Math.min(.7,.95*k*k)]}
/* the three lamps that matter most to somebody standing there, and how much of the light on them each one is */
function lampTop(o,reg,x,y,z){const u=o.userData;if(u.tl&&Math.abs(u.tx-x)+Math.abs(u.tz-z)<.12)return u.tl;u.tx=x;u.tz=z;const c=[];let s=0;for(const l of G.lights[reg]||[]){const dx=l[0]-x,dy=l[1]-y,dz=l[2]-z,d=Math.hypot(dx,dy,dz),R=l[6]*LOOK.reach;if(d>=R||dy<.2)continue;let f=(1-d/R)*(1-d/R)*l[7];if(l[8])f*=.05+.95*Math.min(1,Math.max(0,(dy/d-.05)/.5));s+=f;c.push([f,l])}
 c.sort((a,b)=>b[0]-a[0]);return u.tl=[0,1,2].map(i=>c[i]&&c[i][0]>s*.06?[c[i][1][0],c[i][1][1],c[i][1][2],Math.min(.78,1.25*c[i][0]/s+.10)]:[0,0,0,0])}
/* per place: how thick the air is, on top of the time of day and the weather. dens lights up round lamps, sun lights up
   in shafts, mist lies on the ground */
const AIRK={def:{dens:.04,sun:.0022},home:{dens:.03,sun:.02},office:{dens:.014,sun:.007},station:{dens:.04,sun:.0085},train:{dens:.015,sun:.004},under:{dens:.16,sun:0,dim:1.6},f13:{dens:.05,sun:.004},con:{dens:.03,sun:.0024}};
/* is a point in the sun? (four looks at the shadow map; everything past its edge counts as lit) */
const SUNPT=`uniform sampler2D sunSM;uniform mat4 sunSMm;uniform vec3 sunSMp,sunDir;uniform float sunSMf,sunOn,sunS;
 float sunPt(vec3 p){if(sunOn<.5)return 0.;vec4 c=sunSMm*vec4(p,1.);if(max(abs(c.x),abs(c.y))>.98)return 1.;vec2 u=c.xy*.5+.5;float d=dot(sunSMp-p,sunDir)-.14,s=0.;for(int i=0;i<4;i++)s+=texture2D(sunSM,u+(vec2(float(i&1),float(i>>1))-.5)*.0012).r*sunSMf>d?.25:0.;return s;}
`;
/* light on the people you can talk to. They stay the flat drawings they are; this only sits them in the room: a touch
   brighter on the side the light comes from, a thin rim of it along that edge, sunlight where the sun reaches them, and
   their own outline laid along the ground as a shadow */
function cutLight(g,w,h){const T=G.T,b=g.userData.body,m=b.material,U=g.userData.lu={rimD:{value:new T.Vector3()},rimC:{value:new T.Color(0,0,0)},px:{value:new T.Vector2(.013,.013*w/h)}};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U,G.sunU,{sunDir:G.skyU.dir,sunCol:G.skyU.sun});
  sh.vertexShader=SUNPT+'varying float vSn,vSd;varying vec2 vRm;uniform vec3 rimD;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 o=modelMatrix[3].xyz,r=normalize(modelMatrix[0].xyz),u=vec3(0.,1.,0.);vSn=sunPt(o+vec3(0.,1.25,0.))*sunS;vec3 L=mix(rimD,sunDir,vSn);vSd=dot(L,r)*position.x*'+(2/w).toFixed(3)+'*(.12+.2*vSn);vRm=vec2(dot(L,r),dot(L,u)*.7);}');
  sh.fragmentShader='uniform vec3 rimC,sunCol;uniform vec2 px;varying float vSn,vSd;varying vec2 vRm;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`{float l=length(vRm);vec2 d=vRm/max(l,.01);float e=1.-.5*(texture2D(map,vMapUv+d*px).a+texture2D(map,vMapUv+d*px*.5).a);vec3 K=rimC+sunCol*(vSn*.3);
   outgoingLight*=1.+vSd;outgoingLight+=diffuseColor.rgb*sunCol*(vSn*.09)+(diffuseColor.rgb*.85+.05)*K*(e*min(l,1.));}
   #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'cut';
 const s=new T.Mesh(b.geometry,new T.ShaderMaterial({uniforms:Object.assign({map:{value:null},fog0:{value:80}},G.sunU,{sunDir:G.skyU.dir}),transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:SUNPT+`varying vec2 vU;varying vec3 vP;varying float vL;void main(){vec3 o=modelMatrix[3].xyz;vec2 d=-normalize(sunDir.xz);float y=position.y/${h.toFixed(3)},H=${h.toFixed(3)}*length(sunDir.xz)/max(sunDir.y,.15);vec3 p=o+vec3(d.x,0.,d.y)*(y*H-.05)+vec3(d.y,0.,-d.x)*(position.x*.85)+vec3(0.,.026,0.);vP=p;vL=y;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:SUNPT+`uniform sampler2D map;varying vec2 vU;varying vec3 vP;varying float vL;void main(){float a=texture2D(map,vU,vL*2.6).a*.64*sunS*(1.-.35*vL);if(a<.01)discard;a*=sunPt(vP);gl_FragColor=vec4(0.,0.,.01,a);}`}));
 s.frustumCulled=false;s.renderOrder=1;s.userData.noAO=1;s.onBeforeRender=()=>{s.material.uniforms.map.value=m.map};g.add(s);g.userData.sunSh=s}
/* the lamps' share of that, once every time a person's light is worked out */
function cutRim(o,reg,x,y,z,r,g,b){const u=o.userData;if(!u.lu)return;const d=lampDir(o,reg,x,y,z),k=1.5*d[3];u.lu.rimD.value.set(d[0],d[1],d[2]);u.lu.rimC.value.setRGB(r*k,g*k,b*k)}
/* before the scene is drawn: the shadow map the sun's light needs, if there's any sun */
function sunStep(){const Q=QUALITY[G.q],SU=G.sun&&G.sun[WD.reg],R=G.regions[WD.reg],TOD=todNow(),U=G.sunU;AIR.sun=null;if(WD.reg==='city'&&!TT.on)return CTY.sun();if(WD.reg==='world')return WORLD.sun();
 if(!G.post||!SU||!TOD||TOD.sun1<.02||!R.lmTex||!R.sunSep||S&&S.hz){U.sunOn.value=0;U.sunS.value=0;return}
 const m=AIR.sun=depthFrom('sun',SU.d,WD.reg==='con'?56:42,Q.air>12?2048:1024);U.sunSM.value=m.rt.texture;U.sunSMm.value.copy(m.m);U.sunSMp.value.copy(m.p);U.sunSMf.value=m.f;U.sunOn.value=1;U.sunS.value=Math.min(1,TOD.sun1*1.15);U.sunFr.value=G.post.n||0}
function airOf(A){return Object.assign({},AIRK[WD.reg]||AIRK.def,A&&A.air||null)}
function postPass(Q){
 const T=G.T,vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(fs,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false});
 const U=(...a)=>{const o={};for(let i=0;i<a.length;i+=2)o[a[i]]={value:a[i+1]};return o},v2=()=>new T.Vector2(),v3=()=>new T.Vector3(),v4=()=>new T.Vector4(),m4=()=>new T.Matrix4();
 const rec=U('tD',null,'cw',m4(),'pk',v2(),'jit',v2(),'nf',v2(),'cp',v3()),arr=(n)=>Array.from({length:n},v4);
 const air=M(POST.lib+POST.air,Object.assign({},rec,U('sunD',v3(),'sunC',v3(),'mistC',v3(),'lp',arr(AIRN),'lc',arr(AIRN),'ca',arr(CAPN),'cb',arr(CAPN*3),'dens',0,'fr',0,'mist',0,'mistY',0,'mistH',2,'sunK',0,'sunS',0,'capS',1,'maxD',60,'t',0,'nl',0,'nc',0,'steps',Q.air,'sm',null,'smM',m4(),'smP',v3(),'smF',1,'wide',0),(()=>{CGL.init();const o={};for(const k of['sunFT','sunFm','sunFm2','sunFp','sunFp2','sunFd','sunFd2','sunFf','sunFf2'])o[k]=CGL.U[k];return o})()));
 const mixM=M(POST.lib+POST.mix,Object.assign({},rec,U('tC',null,'tA',null,'hs',v2(),'sea',v4(),'seb',v4()))),taa=M(POST.lib+POST.taa,Object.assign({},rec,U('tC',null,'tH',null,'pv',m4(),'res',v2(),'reset',1,'fb',.085,'sw',0))),copy=M(POST.copy,U('tC',null,'tE',null,'tB',null,'le',v4(),'bs',v2())),lumM=M(POST.lum,U('tC',null,'px',v2())),blr=M(POST.blr,U('tC',null,'px',v2())),met=M(POST.meter,U('tC',null,'tP',null,'k',1,'key',.2,'lo',.4,'hi',1.9,'skW',0));
 const ho={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter},rt=()=>new T.WebGLRenderTarget(8,8,ho),hf=rt(),full=rt(),b0=rt(),b1=rt();const one=()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});let h0=rt(),h1=rt(),e0=one(),e1=one(),w=8,h=8,n=0,age=0;
 const gi=Q.ao?bouncePass(Q):null;const mesh=new T.Mesh(new T.PlaneGeometry(2,2),copy),sc=new T.Scene(),cam=new T.Camera(),pv=m4(),inv=m4(),lastP=v3(),lastQ=new T.Quaternion();mesh.frustumCulled=false;sc.add(mesh);
 const draw=(r,m,to)=>{mesh.material=m;r.setRenderTarget(to);r.render(sc,cam)};
 const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
 const P={enabled:true,needsSwap:true,clear:false,renderToScreen:false,reset:true,
  setSize(a,b){w=Math.max(8,a|0);h=Math.max(8,b|0);hf.setSize(w>>1,h>>1);full.setSize(w,h);b0.setSize(Math.ceil(w/8),Math.ceil(h/8));b1.setSize(b0.width,b0.height);h0.setSize(w,h);h1.setSize(w,h);if(gi){gi.setSize(w,h);gi.off()}P.reset=true},
  // nudge the camera by part of a pixel for this frame (and put it back afterwards)
  before(){n=(n+1)%16;P.n=n;const c=G.cam,x=(hal(n+1,2)-.5)*2/w,y=(hal(n+1,3)-.5)*2/h;c.updateMatrixWorld(true);P.un=c.projectionMatrix.clone();rec.jit.value.set(x,y);if(window.__noTAA)rec.jit.value.set(0,0);const e=c.projectionMatrix.elements;e[8]+=rec.jit.value.x;e[9]+=rec.jit.value.y;c.projectionMatrixInverse.copy(c.projectionMatrix).invert()},
  after(){const c=G.cam;if(P.un){c.projectionMatrix.copy(P.un);c.projectionMatrixInverse.copy(P.un).invert()}},
  render(r,wb,rb){const c=G.cam,dep=P.depth;const ac=r.autoClear;r.autoClear=false;
   rec.tD.value=dep;rec.cw.value.copy(c.matrixWorld);rec.pk.value.set(P.un.elements[0],P.un.elements[5]);rec.nf.value.set(c.near,c.far);rec.cp.value.setFromMatrixPosition(c.matrixWorld);
   const cp=rec.cp.value;if(cp.distanceTo(lastP)>2.5||G.meterCut)P.reset=true;lastP.copy(cp);
   airSet(air.uniforms,n,Q);draw(r,air,hf);
   mixM.uniforms.tC.value=rb.texture;mixM.uniforms.tA.value=hf.texture;mixM.uniforms.hs.value.set(hf.width,hf.height);draw(r,mixM,full);
   const u=taa.uniforms;u.tC.value=full.texture;u.tH.value=h0.texture;u.pv.value.copy(pv);u.res.value.set(w,h);if(P.reset||window.__noTAA)age=0;if(gi){if(P.reset)gi.reset();if(!(S&&S.hz)&&!window.__noGI)gi.render(draw,r,full.texture,h0.texture,P.un,c,pv,w,h)}u.reset.value=age?0:1;u.sw.value=P.swap=Math.max(0,(P.swap||0)-Math.min(.1,G.dtL||.016)*1.7);u.fb.value=Math.max(.085,1/(++age));P.reset=false;draw(r,taa,h1);if(gi){if(!(S&&S.hz)&&!window.__noGI)gi.hand(h1.texture,P.un,c);else gi.off()}
   pv.multiplyMatrices(P.un,inv.copy(c.matrixWorld).invert());
   {const m=met.uniforms,K=WD.areaA&&WD.areaA.ex||{};m.tC.value=h1.texture;m.tP.value=e0.texture;m.k.value=G.meterCut||!P.met?1:1-Math.exp(-Math.min(.25,G.dtL||.016)*1.9);P.met=1;{const D=WD.areaA&&WD.areaA.out&&todNow();m.key.value=(K.key||LOOK.key*(D?.72+.72*D.day:WD.reg==='home'?eveK():1))*(S&&S.hz?.35:1);/* a camera left to itself makes snow grey */if(D&&typeof WORLD!=='undefined'&&WORLD.on){if(!(P.snT>performance.now())){P.snT=performance.now()+700;let k=0;const c=G.cam.position;for(let i=0;i<5;i++){const q=WORLD.stuff(c.x-Math.sin(WD.yaw)*i*22,c.z-Math.cos(WD.yaw)*i*22);k+=q?Math.min(1,q.sn*1.6):0}P.snw=k/5}P.snK=(P.snK||0)+((P.snw||0)-(P.snK||0))*.06;m.key.value*=1+.85*P.snK*D.day}}m.lo.value=LOOK.exLo;{/* outdoors by day it's the land that has to come out right, not the clouds over it */const o=WD.areaA&&WD.areaA.out,t=o&&todNow(),d=t?t.day:0;m.skW.value=o?2.2*d:0;m.hi.value=S&&S.hz?1:K.hi||LOOK.exHi*(1+.55*d)}draw(r,met,e1);const q=e0;e0=e1;e1=q}
   {const u=copy.uniforms,A=WD.areaA,o=!!(A&&A.out),t=o&&todNow(),d=t?Math.min(1,t.day*1.6):0,hz=S&&S.hz;/* x how far bright parts come down, y how far dark ones come up, z the middle, in stops */u.le.value.set(hz?0:o?.30+.26*d:.24,hz?0:o?.12+.26*d:.10,Math.log2(met.uniforms.key.value*1.05),0);
    if(Q.ao&&u.le.value.x>0){const bw=b0.width,bh=b0.height;lumM.uniforms.tC.value=h1.texture;lumM.uniforms.px.value.set(2/w,2/h);draw(r,lumM,b0);const B=blr.uniforms;B.tC.value=b0.texture;B.px.value.set(1/bw,1/bh);draw(r,blr,b1);B.tC.value=b1.texture;B.px.value.set(1.9/bw,1.9/bh);draw(r,blr,b0);u.tB.value=b0.texture;u.bs.value.set(bw,bh)}else u.le.value.set(0,0,0,0)}
   copy.uniforms.tC.value=h1.texture;copy.uniforms.tE.value=e0.texture;draw(r,copy,wb);const q=h0;h0=h1;h1=q;r.autoClear=ac},
  dispose(){if(gi)gi.dispose();for(const x of[hf,full,b0,b1,h0,h1,e0,e1,air,mixM,taa,copy,met,lumM,blr])x.dispose();mesh.geometry.dispose()}};
 /* the place was measured from somewhere else a moment ago: the last picture still fits */P.shift=d=>{const m=m4().makeTranslation(d[0],d[1],d[2]);pv.multiply(m);if(gi)gi.shift(m)};
 P.sea=(k,d,l,x,z)=>{const u=mixM.uniforms;u.sea.value.set(k,d||1,l||0,0);u.seb.value.set(x||0,z||0,performance.now()/1000%3600,0)};
 P.exp=()=>{const b=new Uint16Array(4);G.r.readRenderTargetPixels(e0,0,0,1,1,b);return T.DataUtils?T.DataUtils.fromHalfFloat(b[0]):b[0]};return P}
/* at home the evening looks like evening: lamps, corners left dark */
const eveK=()=>{const t=todNow();return t?.62+.38*Math.min(1,t.day*2.4):1};
/* how much of the evening is let in: [contrast, warmth]. Rooms people go to for the light keep it all day */
const MOODA={undercroft:[.3,.5],undstairs:[.3,.5],bar:[.42,.6],grill:[.42,.6],pdining:[.45,.7],lounge:[.45,.3],naps:[.5,.4],film:[.4,0],arcade:[.3,0],hallA:[.32,.2],hallC:[.25,0],library:[.3,.5],spa:[.35,.4],pool:[.3,0]},MOODE={home:[.6,.7],lobby:[.34,.5],promenade:[.3,.4],lifts:[.3,.4],cafe:[.34,.5],mezz:[.34,.5],hotelL1:[.3,.4],hotelL2:[.3,.4],corridor:[.3,.3],room1337:[.45,.5],room1336:[.4,.3],ballroom:[.3,.4],lumenlounge:[.4,.4],speakers:[.35,.4],quiet:[.45,.5],skygarden:[.35,.4],boutique:[.2,.3]};
function moodStep(dt){const u=G.moodU;if(!u)return;const t=todNow(),A=WD.areaA,k=A&&A.k,ev=t?1-Math.min(1,t.day*2.4):0,a=MOODA[k]||[0,0],e=MOODE[k]||(WD.reg==='home'&&!(A&&A.out)?MOODE.home:[0,0]),c=S&&S.hz?0:Math.max(a[0],e[0]*ev),w=S&&S.hz?0:Math.max(a[1],e[1]*ev),s=G.meterCut?1:Math.min(1,dt*2),v=u.value,l=(p,q)=>p+(q-p)*s;m=MOODE[k]||WD.reg!=='home'?1:1-.5*ev;{const g=typeof CLIME!=='undefined'&&CLIME.on?CLIME.gr:[1,1,1];v.set(l(v.x,m*g[0]*(1+.06*w)),l(v.y,m*g[1]*(1-.02*w)),l(v.z,m*g[2]*(1-.17*w)),l(v.w,c))}G.moodR.value=WD.reg==='home'?.34:.85}
/* what the air pass needs to know this frame */
function airSet(u,n,Q){const T=G.T,A=WD.areaA,K=airOf(A),R=G.regions[WD.reg],TOD=todNow(),dt=G.dtL||.016,WX=typeof wxNow==='function'?wxNow():null,out=!!(A&&A.out);
 u.fr.value=n;u.t.value=performance.now()/1000%3600;
 const L=airLamps(dt),nt=R.hAt?CGL.lit:out&&TOD?1-TOD.day*.92:1;let i=0;for(const q of L){const l=q.l,c=lcol(l),k=l[7]*q.k;u.lp.value[i].set(l[0],l[1],l[2],l[6]);u.lc.value[i].set(c[0]*k,c[1]*k,c[2]*k,l[8]?1:0);i++}
 u.nl.value=i;const hz=S&&S.hz?.35:1,fogy=WX?1+WX.fog*1.2:1;AIR.d=AIR.d===undefined||G.meterCut?K.dens*nt*fogy:AIR.d+(K.dens*nt*fogy-AIR.d)*Math.min(1,dt*1.5);u.dens.value=AIR.d*hz;
 // sun
 const SU=G.sun&&G.sun[WD.reg],sun=SU&&TOD&&(R.lmTex||R.hAt)?TOD.sun1*(WX?1-WX.cloud:1):0;
 const m=AIR.sun;if(sun>.02&&m){u.sm.value=m.rt.texture;u.smM.value.copy(m.m);u.smP.value.copy(m.p);u.smF.value=m.f;u.sunD.value.copy(m.d);u.sunC.value.set(lin(TOD.sc[0]),lin(TOD.sc[1]),lin(TOD.sc[2])).multiplyScalar(SU.k);u.sunK.value=K.sun*sun;u.sunS.value=Math.min(1,sun*1.2)}else u.sunK.value=u.sunS.value=0;
 u.wide.value=R.hAt&&CGL.U.sunFon.value>.5?1:0;u.maxD.value=u.wide.value?320:out?60:46;if(out)u.sunK.value*=.32;if(R.hAt&&TOD.sunC){const c=TOD.sunC;u.sunC.value.set(c[0],c[1],c[2]).multiplyScalar(.42);/* a low sun has more air to show itself in */u.sunK.value*=.55+.9*(1-Math.min(1,Math.max(0,TOD.sd[1]*2.6)))+(WX?WX.fog*1.6:0)}
 /* what's in the air where there's little else (44c_air.js) */const land=!!R.hAt,AY=typeof AIRY!=='undefined'?AIRY:null;if(AY){AY.set(u,dt,A,K,TOD,WX,L,land);if(land&&u.sunK.value>0)u.sunK.value*=1+AY.shaft*3.2;else if(land&&AY.moon>.02&&m){/* moonlight comes through the trees too */u.sm.value=m.rt.texture;u.smM.value.copy(m.m);u.smP.value.copy(m.p);u.smF.value=m.f;u.sunD.value.copy(m.d);u.sunC.value.set(.10,.13,.20);u.sunK.value=K.sun*4*AY.moon;u.sunS.value=0}}
 // mist
 const mi=(out?(WX?WX.mist:0)+(TOD?(1-TOD.day)*.006:.004):0)+(K.mist||0)+(AY?land?AY.m:out?0:.010*AY.st.few*(K.mist?0:1)*(K.dim||0):0);AIR.m=AIR.m===undefined||G.meterCut?mi:AIR.m+(mi-AIR.m)*Math.min(1,dt*1.2);u.mist.value=AIR.m;u.mistY.value=AY&&land?AY.y:K.mistY!==undefined?K.mistY:out?(R.streetY||0):WD.y;u.mistH.value=AY&&land?AY.h:K.mistH||2.2;const f=G.fog.color,sk=G.skyU.col.value;u.mistC.value.set(f.r+sk.r*.12,f.g+sk.g*.12,f.b+sk.b*.12);if(R.hAt&&TOD.A){const s=CGL.U.skyC.value,q=TOD.sunC;/* mist is lit from every side at once: by the whole sky, and by the sun */u.mistC.value.set(s.x*.27+q[0]*.045,s.y*.27+q[1]*.045,s.z*.27+q[2]*.045)}
 // people nearby
 let c=0;const cx=G.cam.position.x,cz=G.cam.position.z,add=(o,x,y,z,H)=>{if(c>=CAPN)return;const d=lampTop(o,WD.reg,x,y+1.2,z),q=R.hAt&&NL.U.nlOn.value?0:out&&TOD?1-TOD.day*.85:1;u.ca.value[c].set(x,y,z,H);for(let i=0;i<3;i++)u.cb.value[c*3+i].set(d[i][0],d[i][1],d[i][2],d[i][3]*q);c++};
 const C=[];for(const q of WCH)if(q.obj&&q.obj.visible&&!q.sit)C.push([q.obj.position,q.obj,1.65*PSC*(typeof hScale==='function'?hScale(q.id):1)]);for(const q of WD.npcs)if(q.obj&&q.obj.visible)C.push([q.obj.position,q.obj,1.7*PSC]);
 for(const q of C)q.push(Math.hypot(q[0].x-cx,q[0].z-cz));C.sort((a,b)=>a[3]-b[3]);for(const q of C){if(q[3]>22||c>=CAPN)break;add(q[1],q[0].x,q[0].y,q[0].z,q[2])}
 u.nc.value=c}
/* ---- focus ---- */
/* G.focus={d: what's sharp (metres), far: how soft things behind get, near: how soft things in front get} or null */
function dofPass(Q){const T=G.T,vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(fs,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false});
 const fo={value:new T.Vector4(1,2,0,0)},px={value:new T.Vector2()},A=M(POST.coc,{tC:{value:null},px:{value:new T.Vector2()},fo}),B=M(POST.dof.replace('void main(){','float ign_(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){'),{tC:{value:null},px,R:{value:9},n:{value:Q.air>12?40:24}}),C=M(POST.dofMix,{tC:{value:null},tB:{value:null},fo});
 const o={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter},a=new T.WebGLRenderTarget(8,8,o),b=new T.WebGLRenderTarget(8,8,o),mesh=new T.Mesh(new T.PlaneGeometry(2,2),A),sc=new T.Scene(),cam=new T.Camera();mesh.frustumCulled=false;sc.add(mesh);let H=8;const cur={d:4,far:0,near:0};
 const P={enabled:false,needsSwap:true,clear:false,renderToScreen:false,cur,
  tick(dt){const F=G.focus,k=Math.min(1,dt*(G.meterCut?999:4.5));cur.far+=((F?F.far:0)-cur.far)*k;cur.near+=((F?F.near||0:0)-cur.near)*k;if(F)cur.d=cur.far<.02&&cur.near<.02?F.d:cur.d+(F.d-cur.d)*Math.min(1,dt*6);P.enabled=cur.far>.015||cur.near>.015},
  setSize(w,h){H=Math.max(8,h);a.setSize(Math.max(8,w>>1),Math.max(8,h>>1));b.setSize(Math.max(8,w>>1),Math.max(8,h>>1));px.value.set(2/w,2/h);A.uniforms.px.value.set(1/w,1/h)},
  render(r,wb,rb){const ac=r.autoClear;r.autoClear=false;const s=cur.d*.12;fo.value.set(cur.d-s,cur.d+s,cur.far,cur.near);B.uniforms.R.value=H*.5*.03;const dr=(m,t)=>{mesh.material=m;r.setRenderTarget(t);r.render(sc,cam)};A.uniforms.tC.value=rb.texture;dr(A,a);B.uniforms.tC.value=a.texture;dr(B,b);C.uniforms.tC.value=rb.texture;C.uniforms.tB.value=b.texture;dr(C,wb);r.autoClear=ac},
  dispose(){for(const x of[a,b,A,B,C])x.dispose();mesh.geometry.dispose()}};return P}
