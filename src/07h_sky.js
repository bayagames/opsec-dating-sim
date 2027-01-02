/* ============ THE SKY, AND THE LIGHT IT SENDS DOWN ============
   Air scatters sunlight, blue most of all, and nearly everything you see out of doors follows from that: the pale rim of the sky, the
   deep top of it, a sun that goes red as it sets because its light has come the long way through, and shade that is blue and never
   black. This works it out instead of painting it: Rayleigh and Mie scattering and ozone over a round Earth, from wherever you are,
   street or cruising height.
     ATMO.at(D)     for an hour D: the colour of the sun, what the whole sky adds up to on a surface facing any way (nine numbers a
                    channel), and the colours of the horizon and the zenith
     ATMO.frame()   draws the sky into one small picture everybody reads: puddles, windows, the sea, the haze
     ATMO.dome()    the sky itself. Its clouds are solid: a slab of air, looked through a step at a time, each step asking how much
                    cloud stands between it and the sun. The same map of cloud throws the shadows that cross the ground */
const ATMO=(()=>{
const RG=6360,RT=6460,BR=[5.802e-3,13.558e-3,33.1e-3],BM=4.4e-3,BE=4.9e-3,OZ=[.65e-3,1.881e-3,.085e-3],E0=6.6,PI=Math.PI,exp=Math.exp,sqrt=Math.sqrt;
const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)};
/* ---------- the sums, for the processor ---------- */
/* how much light gets from the top of the air to height h, when the light stands at mu (the sine of how high it is) */
function trans(h,mu,out){const r=RG+h,b=r*mu,T=-b+sqrt(Math.max(0,b*b+RT*RT-r*r)),n=14;let R=0,M=0,O=0,t0=0;for(let i=1;i<=n;i++){const t1=T*i*i/n/n,t=(t0+t1)/2,d=t1-t0,q=sqrt(t*t+2*b*t+r*r)-RG;t0=t1;const k=Math.max(q,0);R+=exp(-k/8)*d;M+=exp(-k/1.2)*d;O+=Math.max(0,1-Math.abs(k-25)/15)*d}
 /* the ground gets in the way when the sun is down */
 const lo=mu<0?r*sqrt(1-mu*mu)-RG:9,v=sm(-1.5,1.5,lo+(mu<0?0:9));for(let c=0;c<3;c++)out[c]=v*exp(-(BR[c]*R+BE*MI[c]*M+OZ[c]*O));return out}
/* what's floating in it besides air: how much more or less than usual, and what colour it scatters. CLIME says (44d_clime.js) */
let MI=[1,1,1],MA=[1,1,1],mk='';const air=q=>{const k=q?q.k:'';if(k===mk)return;mk=k;MI=q?q.mi:[1,1,1];MA=q?q.al:[1,1,1];['x','y','z'].forEach((c,i)=>{U.mieE.value[c]=MI[i];U.mieS.value[c]=MI[i]*MA[i]})};
const tA=[0,0,0];
/* the sky in one direction */
function look(h,dx,dy,dz,S,out){const r=RG+h,b=r*dy,T=-b+sqrt(Math.max(0,b*b+RT*RT-r*r)),n=14,mu=dx*S[0]+dy*S[1]+dz*S[2],pR=.0596831*(1+mu*mu),g=.76,pM=.0795775*(1-g*g)/Math.pow(1+g*g-2*g*mu,1.5);let R=0,M=0,O=0,t0=0;out[0]=out[1]=out[2]=0;
 for(let i=1;i<=n;i++){const t1=T*i*i/n/n,t=(t0+t1)/2,d=t1-t0;t0=t1;const px=dx*t,py=r+dy*t,pz=dz*t,l=sqrt(px*px+py*py+pz*pz),q=Math.max(0,l-RG),eR=exp(-q/8),eM=exp(-q/1.2),eO=Math.max(0,1-Math.abs(q-25)/15);R+=eR*d*.5;M+=eM*d*.5;O+=eO*d*.5;const ms=(px*S[0]+py*S[1]+pz*S[2])/l;trans(q,ms,tA);const mm=sm(-.22,.3,ms);
  for(let c=0;c<3;c++){const e=exp(-(BR[c]*R+BE*MI[c]*M+OZ[c]*O)),sR=BR[c]*eR,sM=BM*eM*MI[c]*MA[c];out[c]+=E0*e*d*((sR*pR+sM*pM)*tA[c]+(sR+sM)*.0796*.62*mm*(.35+.65*tA[c]))}R+=eR*d*.5;M+=eM*d*.5;O+=eO*d*.5}return out}
/* directions spread evenly over the upper half */
const DIRS=[];for(let i=0,n=72;i<n;i++){const y=(i+.5)/n,a=i*2.399963,s=sqrt(1-y*y);DIRS.push([Math.cos(a)*s,y,Math.sin(a)*s])}
const N0=[.066,.060,.100],N1=[.0050,.0066,.025];/* a night sky over a country with its lights on */
let cur=null,EC=0;const KEEP=new Map();/* what the sky is up to, filled in by 44e_skies.js */const EV={};for(const k of['tw','tn','wl2','cx','bw','cm','mn','g0','g1','g2'])EV[k]={value:{x:k==='mn'?.5:0,y:0,z:0,w:0,set(x,y,z,w){this.x=x;this.y=y;this.z=z;this.w=w}}};
/* D: {sd where the sun really is, day, cloud 0..1, ov, alt km} */
function at(D){const S=D.sd,cv=cl(D.cloud||0,0,1),alt=cl(D.alt||0,0,14),k=[S[0].toFixed(3),S[1].toFixed(3),S[2].toFixed(3),cv.toFixed(2),alt.toFixed(1),mk,EC].join(),was=KEEP.get(k);if(was)return cur=was;if(KEEP.size>12)KEEP.delete(KEEP.keys().next().value);
 const nk=1-sm(-.16,.02,S[1]),/* light falls away a thousandfold through dusk. An eye keeps up with most of that, so the low sun is given some of it back */gn=1+1.1*sm(.26,.03,S[1])*sm(-.3,-.02,S[1]),sun=trans(alt,Math.max(S[1],-.05),[0,0,0]).map(v=>v*E0*gn),sc=trans(alt+1.6,S[1],[0,0,0]).map(v=>v*E0*gn);
 const sh=Array.from({length:9},()=>[0,0,0]),hz=[0,0,0],up=[0,0,0],c=[0,0,0],w=2*PI/DIRS.length,sy=Math.max(S[1],0);let hn=0;const dirs=[];
 for(const d of DIRS){look(alt,d[0],d[1],d[2],S,c);const L=c.map((v,i)=>v*gn+(N1[i]+(N0[i]-N1[i])*Math.pow(1-d[1],3))*nk);dirs.push(L);for(let i=0;i<3;i++)up[i]+=L[i]*d[1]*w;if(d[1]<.12){hn++;for(let i=0;i<3;i++)hz[i]+=L[i]}}
 /* what a sky full of cloud lets through is grey, comes from everywhere, and is brightest overhead */
 const gE=[0,1,2].map(i=>(sun[i]*sy*.42+up[i]*.9)),gl=gE[0]*.27+gE[1]*.6+gE[2]*.13,cE=gE.map(v=>v+(gl-v)*.72);const cA=sm(.12,.95,cv);
 dirs.forEach((L,j)=>{const d=DIRS[j],B=[.282095*.282095*PI,.488603*.488603*2.0944*d[1],.488603*.488603*2.0944*d[2],.488603*.488603*2.0944*d[0],1.092548*1.092548*.785398*d[0]*d[1],1.092548*1.092548*.785398*d[1]*d[2],.315392*.315392*.785398*(3*d[2]*d[2]-1),1.092548*1.092548*.785398*d[0]*d[2],.546274*.546274*.785398*(d[0]*d[0]-d[1]*d[1])];for(let i=0;i<3;i++){const v=L[i]+(cE[i]/PI*(.72+.5*d[1])*1.05-L[i])*cA;for(let q=0;q<9;q++)sh[q][i]+=v*B[q]*w}});
 for(const s of sh)for(let i=0;i<3;i++)s[i]*=1.85;for(let i=0;i<3;i++){const k=sm(.02,.3,cv)*(1-cA)*sun[i]*sy*.10;sh[0][i]+=k*.7;sh[1][i]+=k*.3}
 const upE=[0,1,2].map(i=>sh[0][i]+sh[1][i]-sh[6][i]-sh[8][i]),zn=look(alt,0,1,0,S,[0,0,0]).map((v,i)=>v*gn+N1[i]*nk);
 cur={k,sun,sc,sh,up:upE,hz:hz.map(v=>v/hn),zn,cE,nk,gn,cA,S,alt};if(EC){/* the moon in the way */const e=EC*EC*EC,a=1-.985*e,b=1-.90*e,m=(A,q)=>{for(let i=0;i<A.length;i++)A[i]*=q};m(sun,a);m(sc,a);for(const s of sh)m(s,b);m(upE,b);m(cur.hz,1-.72*e);m(zn,1-.94*e);m(cE,b);cur.gn*=1-.95*e;cur.nk=Math.max(nk,sm(.93,1,EC)*.55)}KEEP.set(k,cur);return cur}
/* ---------- the same sums, for the graphics card ---------- */
const ATM=`uniform vec3 mieE,mieS;const float RG=6360.,RT=6460.;const vec3 BR=vec3(5.802e-3,13.558e-3,33.1e-3),OZ=vec3(.65e-3,1.881e-3,.085e-3);
vec3 trans(float h,float mu){float r=RG+h,b=r*mu,T=-b+sqrt(max(0.,b*b+RT*RT-r*r)),t0=0.;vec3 O=vec3(0.);for(int i=1;i<=7;i++){float u=float(i)/7.,t1=T*u*u,t=(t0+t1)*.5,d=t1-t0,q=max(sqrt(t*t+2.*b*t+r*r)-RG,0.);t0=t1;O+=vec3(exp(-q/8.),exp(-q/1.2),max(0.,1.-abs(q-25.)/15.))*d;}float lo=mu<0.?r*sqrt(1.-mu*mu)-RG:18.;return smoothstep(-1.5,1.5,lo)*exp(-(BR*O.x+4.9e-3*mieE*O.y+OZ*O.z));}
vec3 airL(float h,vec3 d,vec3 S){float r=RG+h,b=r*d.y,T=-b+sqrt(max(0.,b*b+RT*RT-r*r)),mu=dot(d,S),pR=.0596831*(1.+mu*mu),pM=.0795775*.4224/pow(1.5776-1.52*mu,1.5),t0=0.;vec3 O=vec3(0.),L=vec3(0.);for(int i=1;i<=16;i++){float u=float(i)/16.,t1=T*u*u,t=(t0+t1)*.5,dt=t1-t0;t0=t1;vec3 p=vec3(0.,r,0.)+d*t;float l=length(p),q=max(l-RG,0.);vec3 e=vec3(exp(-q/8.),exp(-q/1.2),max(0.,1.-abs(q-25.)/15.));O+=e*dt*.5;float ms=dot(p,S)/l;vec3 s=trans(q,ms),sR=BR*e.x;vec3 sM=4.4e-3*e.y*mieS;L+=exp(-(BR*O.x+4.9e-3*mieE*O.y+OZ*O.z))*dt*((sR*pR+sM*pM)*s+(sR+sM)*.0494*smoothstep(-.22,.3,ms)*(.35+.65*s));O+=e*dt*.5;}return L*6.6;}
`;
/* clouds. w is metres on the map. cldMap is the plan of them, and the ground reads it for their shadows */
const CLD=`uniform vec4 cldK;uniform vec2 cldO;
float ch21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float cn21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ch21(i),ch21(i+vec2(1.,0.)),f.x),mix(ch21(i+vec2(0.,1.)),ch21(i+1.),f.x),f.y);}
/* 0 at the edge of a cloud, 1 well inside it */
float cnP(vec2 p){vec2 i=floor(p),f=p-i;i=mod(i,1024.);vec2 j=mod(i+1.,1024.);f=f*f*(3.-2.*f);return mix(mix(ch21(i),ch21(vec2(j.x,i.y)),f.x),mix(ch21(vec2(i.x,j.y)),ch21(j),f.x),f.y);}
float cldMap(vec2 w){vec2 q=w*.00058+cldO;float c=cnP(q)*.56+cnP(q*2.+vec2(9.,3.))*.33+cnP(q*5.+4.)*.11;return (c-cldK.x)*cldK.y;}
`;
const MARCH=`uniform highp sampler3D cn;uniform vec3 eyeW,cSun,cUp,cDn;uniform float cT,cHi;uniform int cN,cL;
/* how much cloud at a point: round heaps on a flat base, their sides eaten into by smaller and smaller lumps */
float cden(vec3 p,float h,float fine){if(h<=0.||h>=1.)return 0.;if(cldMap(p.xz)<=-.45)return 0.;vec2 m=p.xz*.00058+cldO;vec3 q=vec3(m.x,p.y*.00058+cT*.0003,m.y);/* walls that billow */vec2 w=vec2(texture(cn,q*1.31+.21).r,texture(cn,q.zxy*1.17+.57).r)-.5;float c=cldMap(p.xz+w*(330.+420.*h));if(c<=.02)return 0.;c=min(c,1.);
 
 /* a heap: flat underneath, round on top, as tall as there's cloud to hold it up; then big soft lumps push it out and in, more towards the top */
 float n=texture(cn,q*.74).r*.62+texture(cn,q*1.63+vec3(.37,.11,.73)).r*.38,top=.10+.86*sqrt(c),d=(top-h)*1.5*min(1.,c*5.)+(n-.62)*(.75+.55*h)-.10;d=min(d,h*9.+(n-.5)*.4);if(d<=0.)return 0.;d*=2.1;
 if(fine>0.){vec2 e=texture(cn,q*vec3(5.,4.7,5.)).rg;float k=1.-(e.r*.55+e.g*.45);if(fine>1.)k=k*.70+(1.-texture(cn,q*vec3(16.,14.,16.)).g)*.30;d-=k*mix(.75,.34,h)*(1.-min(d,1.))*(1.-.4*cldK.w);}
 return clamp(d*1.5,0.,1.);}
float dAt(vec3 d,float t,float f){float y=eyeW.y+d.y*t+t*t/12.72e6;return cden(vec3(eyeW.x+d.x*t,y,eyeW.z+d.z*t),(y-1150.)/1250.,f);}
/* rgb light, a how much gets past */
vec4 clouds(vec3 d,float j){if(d.y<.004||cldK.z<=0.)return vec4(0.,0.,0.,1.);const float B=1150.,H=1250.,RE=6.36e6;float b=RE*d.y,h0=B-eyeW.y,h1=h0+H;if(h0<60.)return vec4(0.,0.,0.,1.);
 float a0=(2.*RE*h0+h0*h0)/(b+sqrt(b*b+2.*RE*h0+h0*h0)),a1=(2.*RE*h1+h1*h1)/(b+sqrt(b*b+2.*RE*h1+h1*h1));a1=min(a1,a0+7000.);float st=(a1-a0)/float(cN>40?24:15),fs=st*(cN>40?.26:.2),t=a0+st*j,mu=dot(d,sunD);vec3 L=vec3(0.);float T=1.,tw=0.,w0=0.,ms=0.;bool on=false;
 /* light goes mostly straight on through a cloud, which is why its edges burn when the sun is behind it */
 float p1=.0795775*.36/pow(1.64-1.6*mu,1.5),p2=.0795775*.91/pow(1.09+.6*mu,1.5),ph=mix(p2,min(p1,1.6),.55),near=smoothstep(14000.,3500.,a0);
 /* long strides through clear air. On meeting a cloud, close in on exactly where it starts, then small steps for as long as it lasts */
 for(int i=0;i<64;i++){if(i>=cN||T<.02||t>a1)break;vec3 p=vec3(eyeW.x+d.x*t,0.,eyeW.z+d.z*t);float y=eyeW.y+d.y*t+t*t/(2.*RE),h=(y-B)/H;p.y=y;
  if(!on){if(cden(p,h,0.)>0.){on=true;ms=0.;float lo=max(t-st,a0),hi=t;for(int k=0;k<5;k++){float m=(lo+hi)*.5;if(dAt(d,m,0.)>0.)hi=m;else lo=m;}t=hi+fs*(.25+.5*j);}else t+=st;continue;}
  float de=cden(p,h,1.+near);if(de>.003){ms=0.;float od=0.,s0=42.;for(int k=0;k<5;k++){if(k>=cL)break;vec3 q=p+sunD*s0*(1.1+.9*float(k));od+=cden(q,(q.y-B)/H,k<2?1.:0.)*s0*1.7;s0*=1.9;}
   /* light that has bounced about inside: each bounce spreads it more and dims it less */
   float o=od*.036,pw=1.-.62*exp(-de*7.)*(1.-.7*max(mu,0.));vec3 S=cSun*(ph*exp(-o)+mix(.0796,ph,.35)*.62*exp(-o*.30)+.0796*.40*exp(-o*.075))*pw*2.1;vec3 A=mix(cDn,cUp,clamp(h*1.3+.02,0.,1.))*(.50+.34*h+.16*(1.-de));float e=exp(-de*fs*.020);L+=(S+A)*(1.-e)*T;tw+=t*(1.-e)*T;w0+=(1.-e)*T;T*=e;}
  else if(++ms>7.)on=false;t+=fs;}
 float far=w0>0.?tw/w0:a0,f=exp(-pow(far/38000.,1.3));return vec4(L*f*cldK.z,mix(1.,T,f*cldK.z));}
/* ice, very high up, in combed streaks */
float cirrus(vec3 d){if(d.y<.02)return 0.;vec2 p=d.xz/(d.y+.10)*.9+cldO*.007;p=mat2(.82,.57,-.57,.82)*p;vec2 w=vec2(cn21(p*1.1+3.),cn21(p*1.1+17.))-.5;float a=cn21(p*vec2(1.1,5.5)+w*3.4)*.5+cn21(p*vec2(2.6,14.)+w*6.)*.3+cn21(p*vec2(6.,34.)+w*11.)*.2,m=smoothstep(.42,.75,cn21(p*.55+31.));return smoothstep(.40,.86,a)*m*smoothstep(.02,.22,d.y);}
`;
/* the picture: 512 wide, the lower 160 rows are the sky with its clouds, the upper 96 the clear sky. Rows go as the square root of the height, because everything happens near the horizon */
const READ=`uniform sampler2D skyT;
vec3 skyAt(vec3 d){return textureLod(skyT,vec2(atan(d.z,d.x)*.1591549+.5,(.5+sqrt(clamp(d.y,0.,1.))*159.)/256.),0.).rgb;}
vec3 skyClr(vec3 d){return textureLod(skyT,vec2(atan(d.z,d.x)*.1591549+.5,(160.5+sqrt(clamp(d.y,0.,1.))*95.)/256.),0.).rgb;}
`;
const U={...EV,mieE:{value:{x:1,y:1,z:1}},mieS:{value:{x:1,y:1,z:1}},aur:{value:0},skyT:{value:null},cldK:{value:null},cldO:{value:null},sunD:{value:null},cn:{value:null},eyeW:{value:null},cSun:{value:null},cUp:{value:null},cDn:{value:null},cT:{value:0},cHi:{value:.5},cN:{value:12},cL:{value:4},gn:{value:1},nk:{value:0},alt:{value:0},ovK:{value:0},gry:{value:null},hN:{value:null},zN:{value:null},hzU:{value:null},znU:{value:null},pal:{value:0},wl:{value:0},t:{value:0},disc:{value:1},ecl:{value:0},shC:{value:Array.from({length:9},()=>({x:0,y:0,z:0}))},rz:{value:0},fr:{value:0}};
const SW=512,SH=256,SR=160;let T=null,rt=null,rc=null,sc=null,cam=null,q=null,mClr=null,mCld=null,strip=0,lk='',lut=0;
/* lumps for the clouds: round cells at three sizes, tiling, worked out once */
function noise3(){const n=40,D=new Uint8Array(n*n*n*2),rnd=s=>{let x=s;return()=>{x=Math.imul(x^x>>>15,1|x);x^=x+Math.imul(x^x>>>7,61|x);return((x^x>>>14)>>>0)/4294967296}},R=rnd(77);
 const cells=c=>{const P=new Float32Array(c*c*c*3);for(let i=0;i<P.length;i++)P[i]=R();return P},G3=[[4,cells(4)],[8,cells(8)],[13,cells(13)]];
 const wor=(x,y,z,[c,P])=>{const X=x*c,Y=y*c,Z=z*c,i=Math.floor(X),j=Math.floor(Y),k=Math.floor(Z);let m=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let e=-1;e<2;e++){const o=(((i+a+c)%c)*c+((j+b+c)%c))*c+((k+e+c)%c),dx=i+a+P[o*3]-X,dy=j+b+P[o*3+1]-Y,dz=k+e+P[o*3+2]-Z,d=dx*dx+dy*dy+dz*dz;if(d<m)m=d}return 1-Math.min(1,sqrt(m))};
 for(let z=0,o=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,o+=2){const u=x/n,v=y/n,w=z/n,a=wor(u,v,w,G3[0]),b=wor(u,v,w,G3[1]),c=wor(u,v,w,G3[2]);D[o]=255*cl((a*.60+b*.28+c*.12-.18)*1.35,0,1);D[o+1]=255*cl((b*.6+c*.4-.15)*1.3,0,1)}
 const t=new T.Data3DTexture(D,n,n,n);t.format=T.RGFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t}
/* the clear sky in one direction, night and overcast included */
const CLEAR=`uniform vec3 hN,zN,gry;uniform float gn,nk,alt,ovK;
vec3 clearSky(vec3 d){float y=clamp(d.y,0.,1.);vec3 c=airL(alt,normalize(vec3(d.x,max(d.y,.001),d.z)),sunD);
 /* down a long path the blue is scattered out, but light that has bounced many times in the air fills it back in. One bounce alone leaves the horizon green */
 float l=dot(c,vec3(.2126,.7152,.0722)),k=pow(1.-y,7.)*smoothstep(.02,.30,sunD.y);c=mix(c,l*vec3(.90,1.,1.17),k*.85);float gx=max(0.,c.g-.5*(c.r+c.b));c+=gx*vec3(.55,-.35,.55);
 c=c*gn+mix(zN,hN,pow(1.-y,3.))*nk;return mix(c,gry*(.72+.5*y),ovK);}
`;
function init(){if(rt)return;T=G.T;for(const[k,v]of Object.entries({cldK:new T.Vector4(.6,4,1,0),cldO:new T.Vector2(),sunD:new T.Vector3(0,1,0),eyeW:new T.Vector3(),cSun:new T.Vector3(),cUp:new T.Vector3(),cDn:new T.Vector3(),gry:new T.Vector3(),hN:new T.Vector3(...N0),zN:new T.Vector3(...N1),hzU:new T.Vector3(),znU:new T.Vector3()}))U[k].value=v;U.shC.value=Array.from({length:9},()=>new T.Vector3());
 const pic=()=>new T.WebGLRenderTarget(SW,SH,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.ClampToEdgeWrapping});rt=pic();/* the clear sky is kept apart as well: a picture can't be read while it's being drawn */rc=pic();U.skyT.value=rt.texture;U.cn.value=noise3();U.rz.value=G.revZ?1:0;
 const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',D='vec3 dirOf(float u,float y){float a=(u-.5)*6.2831853,s=sqrt(max(0.,1.-y*y));return vec3(cos(a)*s,y,sin(a)*s);}\n',M=(fs,own)=>new T.ShaderMaterial({uniforms:own?Object.assign({},U,own):U,vertexShader:vs,fragmentShader:fs,depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false});
 mClr=M('precision highp float;varying vec2 v;uniform vec3 sunD;'+ATM+CLEAR+D+'void main(){float y=clamp((v.y*256.-160.5)/95.,0.,1.);gl_FragColor=vec4(clearSky(dirOf(v.x,y*y)),1.);}');
 mCld=M('precision highp float;varying vec2 v;uniform vec3 sunD;'+READ+CLD+MARCH+D+'void main(){float y=clamp((v.y*256.-.5)/159.,0.,1.);vec3 d=dirOf(v.x,y*y),c=skyClr(d);c=mix(c,(cSun*.10+cUp)*1.3,cirrus(d)*cHi);vec4 k=clouds(d,fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))));gl_FragColor=vec4(c*k.a+k.rgb,1.);}',{skyT:{value:rc.texture}});
 q=new T.Mesh(new T.PlaneGeometry(2,2),mClr);q.frustumCulled=false;sc=new T.Scene();sc.add(q);cam=new T.Camera()}
const rcOr=()=>rt;
/* a piece of the picture: rows a to b */
function rows(m,a,b,rt0){const rt=rt0||rcOr();const r=G.r,o=r.getRenderTarget(),ac=r.autoClear,rz=G.revZOn;G.revZOn=false;r.autoClear=false;rt.scissorTest=true;rt.scissor.set(0,a,SW,b-a);q.material=m;r.setRenderTarget(rt);r.render(sc,cam);r.setRenderTarget(o);r.autoClear=ac;G.revZOn=rz}
/* the hour, the weather and where you are, once a frame */
const wnd=[0,0];
function frame(D,o){init();const A=at(D),c=G.cam.position,Q=QUALITY[G.q],cut=G.meterCut,cv=cl(D.cloud||0,0,1),v=(u,a,k)=>u.value.set(a[0]*(k||1),a[1]*(k||1),a[2]*(k||1));
 U.sunD.value.set(...A.S).normalize();U.gn.value=A.gn;U.nk.value=A.nk;U.fr.value=(U.fr.value+1)%64;U.alt.value=A.alt;U.ovK.value=sm(.55,1,cv)*.96;v(U.gry,A.cE,1/PI);U.t.value=performance.now()/1000%3600;U.cT.value=U.t.value;U.disc.value=1;U.pal.value=0;
 const w=WX.wind||[1,0];wnd[0]-=(w[0]*4+3)*(o.dt||0);wnd[1]-=(w[1]*4+1.2)*(o.dt||0);const og=o.org||[0,0];U.cldO.value.set(((((og[0]+wnd[0])*.00058)%1024)+1024)%1024,((((og[1]+wnd[1])*.00058)%1024)+1024)%1024);U.eyeW.value.set(c.x,o.y||0,c.z);{const q=typeof AIRY!=='undefined'&&AIRY.st.aur||0;U.aur.value+=(q-U.aur.value)*(cut?1:.02)}
 /* how much of the sky: a fine day has a quarter of it full of heaps, a dull one nearly all */
 const amt=cl(.10+.95*Math.pow(cv,1.35),0,1.05);U.cldK.value.set(.71-.50*amt,mix2(4.6,3.2,cv),o.puffs===undefined?1:o.puffs,cv);U.cN.value=Q.air>12?60:Q.air?28:14;U.cL.value=Q.air>12?5:3;U.cHi.value=(1-cv*.7)*.75;
 v(U.cSun,A.sc,1-.55*cv);const nf=A.nk*.6;v(U.cUp,A.up.map((q,i)=>q*(.95)+N0[i]*nf*.5),1/PI);v(U.cDn,A.up.map((q,i)=>q*.42+A.sun[i]*Math.max(A.S[1],0)*.10+N0[i]*nf*[1.5,1.15,.7][i]),1/PI);
 A.sh.forEach((s,i)=>U.shC.value[i].set(s[0],s[1],s[2]));
 if(lk!==A.k||cut){lk=A.k;rows(mClr,SR,SH);rows(mClr,SR,SH,rc)}
 if(cut)rows(mCld,0,SR);else{const n=Q.air>12?10:16,h=SR/n;rows(mCld,Math.floor(strip*h),Math.floor((strip+1)*h));strip=(strip+1)%n}return A}
const mix2=(a,b,t)=>a+(b-a)*t;
/* the dome: the clear sky from the picture, and everything sharp drawn fresh. pal=1 is a painted sky, for the places that aren't really anywhere */
function dome(){init();const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:Object.assign({hz:{value:new T.Color(.1,.06,.16)},zn:{value:new T.Color(.012,.012,.05)},st:{value:1},sd:{value:new T.Vector3(.4,.5,.3)},sc:{value:new T.Color(1,.95,.85)},cv:{value:.5},ov:{value:0}},U),
 vertexShader:'varying vec3 vp;uniform float rz;void main(){vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*(rz>.5?1e-7:.9999999);}',
 fragmentShader:`precision highp float;uniform vec3 hz,zn,sd,sc,sunD;uniform float t,st,cv,ov,pal,disc,nk,fr,wl,aur,ecl;uniform vec4 tw,tn,wl2,cx,bw,cm,mn,g0,g1,g2;varying vec3 vp;${READ}${CLD}${MARCH}
  float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*cn21(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(3.1,1.7);a*=.5;}return s;}
  void main(){float gcl=0.,tns=0.;vec3 d=normalize(vp),S=pal>.5?normalize(sd):sunD;float y=clamp(d.y,0.,1.),nt=pal>.5?st:nk;vec3 c=pal>.5?mix(hz,zn,pow(y,.5))+hz*.3*pow(max(1.-y,0.),9.):skyClr(d);float mu=dot(d,S);
   if(nt>.02){vec2 q=vec2(atan(d.z,d.x)*60.,asin(clamp(d.y,-1.,1.))*60.);vec2 i=floor(q);float r=ch21(i);if(r>.88-.10*wl*(1.-pal)){vec2 o=fract(q)-.5-(vec2(ch21(i+7.),ch21(i+19.))-.5)*.7;o.x*=cos(asin(clamp(d.y,-1.,1.)));float b=pow(fract(r*91.7),5.);c+=nt*mix(vec3(.75,.85,1.),vec3(1.,.88,.7),ch21(i+3.))*smoothstep(.09+.07*b,0.,length(o))*(.22+1.1*b)*(.75+.25*sin(t*1.5+r*400.))*smoothstep(.03,.25,d.y);}
    /* the far side of the galaxy, on a clear night */float mw=exp(-pow(dot(d,normalize(vec3(.62,.30,-.72)))*4.2,2.));{float ga=dot(d,normalize(vec3(.62,.30,-.72))),f1=fb(d.xz*5.+d.y*3.),w1=wl*(1.-pal);c*=1.-.22*w1*nt*y;/* away from town lights: its bright middle, and the dust that cuts it in two */float du=smoothstep(.10,.0,abs(ga+.05*(f1-.5)*3.))*smoothstep(.35,.7,fb(d.zx*7.+d.y*4.+3.));c+=nt*mix(vec3(.030,.030,.046),vec3(.056,.050,.062),w1*f1)*mw*(.35+1.1*f1)*(1.+1.7*w1*(1.-.85*du))*smoothstep(.05,.5,d.y);}
    /* the aurora: curtains that hang along slow folds, green at the hem and rose higher up */if(aur>.01&&d.y>.03){vec2 p=d.xz/(d.y+.20);float az=atan(d.z,d.x);vec3 A=vec3(0.);for(int i=0;i<3;i++){float fi=float(i);/* each curtain is a line on the plan, drawn seven times one above another, so that it hangs */for(int k=0;k<7;k++){float h=float(k)/6.,z=1.-.42*h;vec2 u=p*z*(.30+.07*fi)+vec2(t*.008+fi*7.3,fi*3.1-t*.005);float f=cn21(u)*.75+cn21(u*2.1+4.)*.25-.48-.03*fi,ln=exp(-f*f*(900.-500.*h)),ray=.35+.65*cn21(vec2(dot(u,vec2(37.,29.)),t*.5+fi*5.));
      A+=ln*ray*mix(vec3(.05,.36,.15),vec3(.24,.07,.27),smoothstep(.25,1.,h))*exp(-h*1.5)*(.6+.4*sin(t*.19+f*9.+fi*2.+az*2.));}}
     float w=smoothstep(.04,.18,d.y)*smoothstep(1.,.45,d.y);c+=nt*aur*A*w*.42;}
    /* and now and then a star comes down */{float n=floor(t/11.),f=fract(t/11.)*11.;if(f<.7&&wl>.5&&pal<.5){float a=ch21(vec2(n,3.))*6.28;vec3 A=normalize(vec3(cos(a),.55+.5*ch21(vec2(n,5.)),sin(a))),B=normalize(cross(A,vec3(ch21(vec2(n,7.))-.5,-1.,.3))),q=d-A;float x=dot(q,B)-f*.42,y=length(q-B*dot(q,B));c+=nt*vec3(.9,.95,1.)*1.3*exp(-y*y*9.e5)*smoothstep(-.16,0.,x)*step(x,0.)*smoothstep(.7,.35,f);}}
    vec3 M=normalize(vec3(-.46,.5,-.55));float md=dot(d,M),mo=smoothstep(.99955,.99968,md);vec2 k=(d-M).xy*46.;/* how much of it there is tonight, and now and then the whole world's shadow on it */float ph=mn.x*6.2832,tx=dot(d-M,normalize(vec3(.77,0.,-.64)))/.0262,ty=(d.y-M.y)/.0262*1.15,lim=sqrt(max(0.,1.-ty*ty)),lt=ph<3.1416?smoothstep(-.10,.10,tx-lim*cos(ph)):smoothstep(-.10,.10,-tx-lim*cos(ph));lt=max(lt,.03);vec3 mcl=mix(vec3(1.,.96,.86),vec3(.80,.20,.08)*.62,mn.y);c=mix(c,mcl*(.62+.5*fb(k*2.6+4.))*1.5*lt,mo*nt);c+=vec3(.5,.54,.72)*(pow(max(md,0.),260.)*.24+pow(max(md,0.),18.)*.022)*nt*mix(.35,1.,.5-.5*cos(mn.x*6.2832))*mix(1.,.3,mn.y);}
   /* the sun's own disc, darker at its rim, and the bright air close round it */
   if(pal<.5&&disc>0.){float r=acos(clamp(mu,-1.,1.)),k=smoothstep(.0105,.0092,r);c+=cSun*(k*9.*(.55+.45*sqrt(max(0.,1.-r*r*9500.)))+.22*exp(-r*42.)+.035*exp(-r*9.))*disc*(1.-ov);}else if(pal>.5)c+=sc*smoothstep(.99955,.9998,mu)*7.*(1.-st);
   if(pal<.5){c=mix(c,(cSun*.10+cUp)*1.3+cSun*.05*pow(max(mu,0.),12.),cirrus(d)*cHi);
   /* ---- what the sky is up to (44e_skies.js) ---- */
   if(pal<.5){
    /* the light of towns, low down, in whichever direction they are */
    if(nt>.02){vec2 dh=d.xz/max(length(d.xz),.001);float g=0.;for(int i=0;i<3;i++){vec4 G=i==0?g0:i==1?g1:g2;if(G.z<=0.)continue;float l=length(G.xy),w=dot(dh,G.xy/max(l,.001));g+=G.z*mix(1.,pow(max(.5+.5*w,0.),6.+14.*l),l)*(exp(-y*(5.+5.*l))+.12*exp(-y*1.6));}c+=vec3(.30,.19,.105)*g*(.55+.45*cldK.w);gcl=g;}
    /* a comet, with two tails: dust that curves and gas that doesn't */
    if(cm.z>.01&&nt>.05){vec3 H=vec3(cos(cm.x)*cos(cm.y),sin(cm.y),sin(cm.x)*cos(cm.y)),B=normalize(cross(H,vec3(.3,1.,.1))),N=cross(B,H);vec3 q=d-H;float x=dot(q,N),z=dot(q,B),h=length(q);if(dot(d,H)>.4){float t1=x*.62+z*.78,w1=x*.78-z*.62;float gas=exp(-pow(w1/(.004+.045*max(t1,0.)),2.))*smoothstep(0.,.02,t1)*exp(-t1*4.2)*(.7+.5*fb(vec2(t1*9.-t*.02,w1*60.)));float k2=w1-.9*t1*t1,dust=exp(-pow(k2/(.006+.14*max(t1,0.)),2.))*smoothstep(0.,.02,t1)*exp(-t1*5.5);c+=nt*cm.z*(vec3(.20,.38,.80)*gas*.9+vec3(.95,.82,.58)*dust*1.0+vec3(.8,1.,.92)*(exp(-h*h*60000.)*5.+exp(-h*130.)*.9));}}
    /* a night of shooting stars, all from the same place */
    if(cm.w>.05&&nt>.3){vec3 R=normalize(vec3(.55,.62,.55));for(int i=0;i<3;i++){float T=1.7+.9*float(i),n=floor(t/T),f=fract(t/T)*T;if(f>.6)continue;float a=ch21(vec2(n,float(i)*7.+3.))*6.28,o=.15+.75*ch21(vec2(n,float(i)*3.+5.));vec3 U1=normalize(cross(R,vec3(0.,1.,0.))),U2=cross(R,U1),B=cos(a)*U1+sin(a)*U2,A=normalize(R+B*o),D=normalize(B-A*dot(A,B)),q=d-A;float x=dot(q,D)-f*.5,yy=length(q-D*dot(q,D));c+=nt*cm.w*mix(vec3(.9,.95,1.),vec3(.6,1.,.75),ch21(vec2(n,9.)))*(.8+1.6*ch21(vec2(n,8.)))*exp(-yy*yy*7.e5)*smoothstep(-.22,0.,x)*step(x,0.)*smoothstep(.6,.3,f);}}
    float dayl=smoothstep(-.12,.06,S.y);
    /* ice: a ring at twenty-two degrees, a bright patch either side, a pillar over a low sun */
    if(cx.z>.01&&dayl>.05){float an=acos(clamp(mu,-1.,1.)),r=(an-.384);float ring=exp(-r*r*(r<0.?9000.:900.));vec3 rc=mix(vec3(1.,.62,.42),vec3(.72,.86,1.),smoothstep(-.012,.03,r));float dy=(d.y-S.y),dog=exp(-dy*dy*700.)*exp(-pow((an-.40)/.026,2.));c+=cSun*cx.z*dayl*(ring*rc*.030+dog*rc*.16)*smoothstep(0.,.05,d.y+.02);c*=1.-.06*cx.z*dayl*smoothstep(.384,.37,an);}
    if(cx.w>.01&&abs(S.y)<.14){float az=atan(d.z,d.x)-atan(S.z,S.x);az=mod(az+3.14159,6.28318)-3.14159;c+=cSun*cx.w*.17*exp(-az*az*3200.)*exp(-max(d.y-S.y,0.)*7.)*smoothstep(-.14,-.03,S.y)*step(S.y-.02,d.y);}
    /* the last edge of the sun goes green */
    if(bw.z>.01&&S.y<.010&&S.y>-.016){float k=smoothstep(-.016,-.008,S.y)*smoothstep(.010,.002,S.y);vec3 q=d-normalize(vec3(S.x,.0045,S.z));c=mix(c,vec3(.10,1.,.42)*(1.2+max(cSun.r,.6)*1.5),k*bw.z*exp(-dot(q,q)*(d.y>.004?30000.:60000.)));}
    /* stacked plates, sitting still over high ground */
    if(cx.y>.01&&d.y>.02){float A=0.;vec3 L=vec3(0.);for(int i=0;i<4;i++){float fi=float(i);vec2 o=vec2(tw.x+2.2+fi*.72+.3*sin(fi*5.),.17+.10*fract(fi*.618+.2)+.07*fi);float az=atan(d.z,d.x)-o.x;az=mod(az+3.14159,6.28318)-3.14159;for(int k=0;k<3;k++){float fk=float(k);vec2 w=vec2((.24+.05*sin(fi*3.))*(1.-.2*fk),.020-.002*fk),q=vec2(az-.03*fk,asin(y)-o.y-.021*fk)/w;q.y+=q.x*q.x*.5-.10*fb(vec2(az*9.+fi,fk*3.));float e=1.-dot(q,q),a=smoothstep(0.,.55,e)*.93;vec3 s=mix(cUp*1.25+cDn*.3,cSun*.24+cUp*1.1,smoothstep(-.9,.9,q.y+.4*dot(normalize(d.xz),normalize(S.xz+.0001))));L=mix(L,s,a*(1.-A));L=mix(L,s,a*.0);A=max(A,a);}}c=mix(c,L,A*cx.y*smoothstep(.02,.10,d.y));}
    /* rows and rows of small cloud, high up */
    if(cx.x>.01&&d.y>.03){vec2 p=d.xz/(d.y+.09)*1.7+cldO*.02;p=mat2(.8,.6,-.6,.8)*p;vec2 w=vec2(cn21(p*.9+3.),cn21(p*.9+17.))-.5;float cv0=smoothstep(.34,.68,cn21(p*.42+9.)*.65+cn21(p*1.1+5.)*.35),r1=.5+.5*sin(p.x*11.+w.x*9.),r2=cn21(p*vec2(5.5,8.)+w*5.);float a=smoothstep(.42,.80,r1*.5+r2*.62)*cv0;float sh=smoothstep(.35,1.05,r1*.5+r2*.62);c=mix(c,cSun*(.10+.10*pow(max(mu,0.),5.))+cUp*mix(1.05,1.45,sh),a*.80*cx.x*smoothstep(.03,.2,d.y));}
    /* a thunderhead: a column as tall as the sky, flat across the top, lit from wherever the sun is */
    if(tw.z>.01&&d.y<.72){float az=atan(d.z,d.x)-tw.x;az=mod(az+3.14159,6.28318)-3.14159;if(abs(az)<1.3){float H=tw.y*1.15,e=asin(y)/H;vec2 q=vec2(az/H,e);if(e<1.12){float sx=sign(sin(atan(S.z,S.x)-tw.x)),mvt=t*.006;
      #define TS(u) (max(max(.40+.13*sin(u.y*8.+1.)*(1.-u.y)-abs(u.x)-.12*u.y*(1.-u.y)+.26*smoothstep(.5,1.,u.y),.0-1.)*step(u.y,.985),min((.115+.02*u.x-abs(u.y-.90))*2.6,(1.32-abs(u.x-.28))*.42)))
      float n1=fb(q*2.9+vec2(tw.x*9.,-mvt)),n2=cn21(q*13.+n1*3.+vec2(3.,-mvt*3.)),n3=cn21(q*31.+n1*5.);float top=smoothstep(.72,.9,q.y),nn=(n1-.5)*mix(.62,.20,top)+(n2-.5)*mix(.15,.05,top)+(n3-.5)*mix(.05,.02,top);float f=TS(q)+nn,a=smoothstep(.0,mix(.045,.14,top),f);
      if(a>.003){vec2 o=q+vec2(sx*.07,.09);float g1=fb(o*2.9+vec2(tw.x*9.,-mvt)),g2=cn21(o*13.+g1*3.+vec2(3.,-mvt*3.));float f2=TS(o)+(g1-.5)*mix(.62,.20,top)+(g2-.5)*.15;float lit=clamp(.55+(f-f2)*3.0+.22*(q.y-.4)-.25*smoothstep(.2,.9,f),.03,1.),bk=max(dot(normalize(d.xz),normalize(S.xz+.0001)),0.);vec3 s=cSun*(lit*lit*.30*(1.-.55*bk)+.20*bk*smoothstep(.22,.0,f))+cUp*(.55+.6*lit)+cDn*.4*(1.-q.y);s*=mix(.5,1.,smoothstep(.0,.35,q.y));
       float fx=tw.w*exp(-dot((q-vec2(.18*sin(floor(t*.7)*9.),.42))*vec2(2.2,1.9),(q-vec2(.18*sin(floor(t*.7)*9.),.42))*vec2(2.2,1.9))*2.4);s+=vec3(.75,.78,1.)*fx*(.5+n2)*(nt>.4?1.5:.8);c=mix(c,mix(s,c,.16+.34*exp(-d.y*16.)),a*tw.z);}
      /* what's coming out of the bottom of it */float rn=smoothstep(.40,.1,abs(q.x+.05))*smoothstep(.16,.05,q.y)*(.55+.45*cn21(vec2(az*130.+q.y*14.,2.)));c=mix(c,cUp*.50,rn*tw.z*.62);}}}
    /* a tornado. It hangs out of its own piece of dark sky */
    if(tn.z>.01&&d.y<.5){float az=atan(d.z,d.x)-tn.x;az=mod(az+3.14159,6.28318)-3.14159;float H=tn.y,e=asin(y)/H;float sb=smoothstep(1.05,.55,abs(az)/.62),low=(fb(vec2(az*5.+t*.02,e*2.-t*.01))-.5);float dk=sb*smoothstep(.72,1.15,e+low*.5)*smoothstep(4.6,1.5,e);c=mix(c,mix(cUp,vec3(dot(cUp,vec3(.33))),.5)*(.30+.25*low+.12*e),dk*.94*tn.z);
     float wb=.016*sin(e*5.+t*.7)+.012*sin(e*11.-t*1.1),w=mix(.011,.105,pow(clamp(e,0.,1.3),2.2)),u=(az-wb+.05*(1.-e))/w;float tx=cn21(vec2(u*1.6+e*9.-t*5.,e*10.-t*1.5));float a=smoothstep(1.,.72,abs(u)+(tx-.5)*.35)*smoothstep(1.35,1.,e);tns=max(a,dk*.75)*tn.z;c=mix(c,cUp*mix(.15,.46,smoothstep(-.9,.9,u*sign(sin(atan(S.z,S.x)-tn.x))+.5*(tx-.5))),a*tn.z*.96);float db=exp(-pow((az-wb+.05)/.060,2.))*smoothstep(.20,.0,e+(fb(vec2(az*60.-t*1.3,e*5.-t*.4))-.5)*.26);c=mix(c,cUp*vec3(.62,.50,.38),db*tn.z*.85);}
    /* sand, standing up */
    if(wl2.y>.004){float az=atan(d.z,d.x)-wl2.x;az=mod(az+3.14159,6.28318)-3.14159;float span=smoothstep(1.55,.9,abs(az)),h=wl2.y*span;vec2 p=vec2(az*3.4/max(wl2.y*2.6+.35,.3),asin(y)/max(wl2.y,.02)*1.15);float n=fb(p*vec2(2.2,1.7)+vec2(t*.010,-t*.02)),n2=fb(p*vec2(6.,5.)+n*2.+vec2(0.,-t*.05)),e=asin(y)/max(h,.001),a=smoothstep(1.,.90,e+(n-.5)*.75+(n2-.5)*.25);vec3 s=vec3(.80,.52,.29)*(cSun*(.06+.20*n2*n)+cUp*(.55+.55*n2)*(.45+.6*e));c=mix(c,s,a*wl2.z*step(.02,span));}
   }float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+fr*5.588238,vec2(.06711056,.00583715))));vec4 k=clouds(d,j);/* nothing drifts in front of a tornado */k=mix(k,vec4(0.,0.,0.,1.),tns*.92);c=c*k.a+k.rgb;
    /* clouds over a town catch its light from below */if(gcl>0.)c+=vec3(.26,.155,.080)*gcl*(1.-k.a)*exp(-y*1.7)*.8;
    /* a bow, forty-two degrees from the shadow of your own head, and the second one outside it with its colours the other way round */
    if(bw.x>.01&&S.y>-.01&&S.y<.68){float an=acos(clamp(-mu,-1.,1.))*57.2958,w=smoothstep(.0,.05,S.y+.02)*smoothstep(-.03,.06,d.y)*(.65+.35*cn21(d.xz*3.+t*.02));float u=(an-40.2)/2.5,v=(an-50.2)/3.4;vec3 b=vec3(exp(-pow((u-.86)/.20,2.)),exp(-pow((u-.56)/.20,2.)),exp(-pow((u-.26)/.20,2.))+.28*exp(-pow((u-.98)/.12,2.)))*.95,b2=vec3(exp(-pow((v-.20)/.22,2.)),exp(-pow((v-.50)/.22,2.)),exp(-pow((v-.80)/.22,2.)))*.42;c*=1.+.10*bw.x*w*smoothstep(41.,36.,an)-.13*bw.x*w*smoothstep(42.6,43.6,an)*smoothstep(50.,49.,an);c+=(cSun*.10+cUp*.12)*w*(b*bw.x+b2*bw.y);}
    /* the sun put out: black, with white hair */
    if(ecl>.001){float r=acos(clamp(mu,-1.,1.)),e3=pow(ecl,3.);vec3 P1=normalize(cross(S,vec3(0.,1.,0.)));vec2 mo2=vec2(dot(d,P1),dot(d,cross(P1,S)))-vec2(1.,.35)*.026*(1.-ecl)*1.05;float m2=smoothstep(.0112,.0102,length(mo2));vec2 pr=vec2(dot(d,P1),dot(d,cross(P1,S)));float th=atan(pr.y,pr.x),ray=.45+.35*sin(th*2.+.7)+.35*cn21(vec2(th*3.+9.,2.))+.3*cn21(vec2(th*11.,7.));float tot=smoothstep(.965,1.,ecl);if(mu>0.){c+=vec3(.86,.92,1.)*tot*ray*(1.5*exp(-max(r-.0102,0.)*105.)+.28*exp(-max(r-.0102,0.)*26.))*1.1;c=mix(c,vec3(.003,.004,.008),m2*smoothstep(.0,.03,ecl)*mix(1.,1.,tot));c+=vec3(1.,.95,.85)*9.*smoothstep(.985,.965,ecl)*smoothstep(.93,.96,ecl)*exp(-dot(pr+vec2(.0098,.0035),pr+vec2(.0098,.0035))*250000.);}
     /* and sunset, all the way round */c+=vec3(.95,.42,.16)*.30*e3*exp(-y*9.);}}
   else if(d.y>.01){vec2 p=d.xz/(d.y+.16)*1.5+vec2(t*.006,t*.002);float w=fb(p*.6+9.),f=fb(p+w*1.1),e=1.-cv*.55,a=smoothstep(e-.16,e+.16,f+.12*(w-.5));c=mix(c,mix(hz*1.2,zn*2.,smoothstep(0.,.5,d.y))*(.7+.6*f),a*smoothstep(.02,.2,d.y)*.6);}
   gl_FragColor=vec4(min(c,vec3(60.)),1.);}`});
 const M=new T.Mesh(new T.SphereGeometry(300,48,24),m);M.userData.noAO=1;M.renderOrder=2;M.frustumCulled=false;/* drawn last, at the very back, whichever way round the depth runs in this pass */M.onBeforeRender=()=>{U.rz.value=G.revZOn?1:0};return M}
return{at,air,frame,dome,U,READ,CLD,look,trans,get cur(){return cur},EV,get ecl(){return EC},set ecl(v){EC=v;U.ecl.value=v},redo(){lk=''}}})();
