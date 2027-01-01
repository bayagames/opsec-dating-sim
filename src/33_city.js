/* ============ THE CITY: LIGHT AND MATERIALS ============
   The open city is far bigger than any place in the story, so it isn't baked. Everything out here shares one small
   lighting model instead: the sky (with how much of it you can see from the bottom of a street), the sun with two shadow
   maps (one round you, one over the whole city), and the street lamps, stamped into a map of the city from above.
     CGL.init()            once, makes the materials
     CGL.mat(class)        sf:<surface> textured, pl plain, fc facades, em lamps and neon, cut leaves and railings,
                           sg signs, scr screens, wa water, gl glass, mk paint on the road
     CGL.Geo               collects faces for one piece of the city and turns them into meshes
     CGL.frame(dt)         the hour's light, shadows and lamps, before the frame is drawn */
const CGL=(()=>{
let T=null;const U={},M={};
const v3=(a,b,c)=>new T.Vector3(a||0,b||0,c||0);
/* ---------- shared shader pieces ---------- */
const LIB=()=>`
uniform vec3 skyC,hzC,znC,gndC,sunDir,sunCol,sunTn;uniform float day,tm,wetC,rainC,glossK,flashC,lampK,warmK,snoK;uniform vec4 fogP,occ;
uniform sampler2D lampT,lampT2,landT;uniform vec4 lampR,lampR2,landR,hallR,hallS;uniform float cloudK;uniform sampler2D sunFT;uniform mat4 sunFm;uniform vec3 sunFp;uniform float sunFf,sunFon;
uniform vec4 dlP[6],dlD[6];uniform vec3 dlC[6],shC[9],gndA;uniform mat4 sunFm2;uniform vec3 sunFp2,sunFd,sunFd2;uniform float sunFf2;uniform vec2 orgC;
${MACRO}${SUNLIVE}${ATMO.READ}${ATMO.CLD}${GIL}
/* the ring road and everything inside it is level. Past it the ground has a height of its own */
bool town(vec2 p){return abs(p.x)<472.&&p.y>-352.&&p.y<384.;}
float landH(vec2 p){return texture2D(landT,(p-landR.xy)*landR.zw).r;}
float gh(vec3 P){return town(P.xz)?0.:landH(P.xz);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){return vec2(h21(p),h21(p+17.31));}
float n21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+1.),f.x),f.y);}
/* everything the sky sends to a surface facing n: blue from overhead, paler from the rim, warm from the side the sun is on */
vec3 skyE(vec3 n){return max(shC[0]+shC[1]*n.y+shC[2]*n.z+shC[3]*n.x+shC[4]*n.x*n.y+shC[5]*n.y*n.z+shC[6]*(3.*n.z*n.z-1.)+shC[7]*n.x*n.z+shC[8]*(n.x*n.x-n.y*n.y),vec3(0.));}
float dith(float k){return fract(52.9829189*fract(dot(gl_FragCoord.xy+(giFr+k*13.)*5.588238,vec2(.06711056,.00583715))));}
/* what a window or a wet road sees at the end of the street: sky above a jagged line of roofs, lit windows after dark */
vec3 envR(vec3 R,vec3 P,vec3 lm){float a=atan(R.x,R.z),tw=smoothstep(60.,-10.,max(abs(P.x)-467.,max(-347.-P.z,P.z-377.)));float e=mix(.045+.05*sin(a*3.+1.)+.035*sin(a*7.),.10+.22*h21(vec2(floor(a*9.),3.))+.1*h21(vec2(floor(a*23.),7.)),tw),sf=mix(.07,.025,tw);float b=smoothstep(e+sf,e-sf,R.y);vec3 w=(skyC*.16+hzC*.1)*(.6+.5*h21(vec2(floor(a*9.),1.)))+lm*.10;
 vec2 g=vec2(a*70.,R.y*42.);float o=step(.72,h21(floor(g)))*smoothstep(.18,.36,fract(g.x))*smoothstep(1.,.84,fract(g.x))*smoothstep(.2,.42,fract(g.y))*smoothstep(1.,.84,fract(g.y));vec2 fg=fwidth(g);w+=vec3(1.,.68,.36)*o*.42*tw*(1.-day)*(1.-smoothstep(.2,.8,max(fg.x,fg.y)));return mix(skyAt(R),R.y<0.?w*.7:w,b);}
float farSun(vec3 p,vec3 n,float nl){if(sunFon<.5)return 1.;p+=n*(.5+1.1*(1.-nl));float s=0.,g=fract(52.98*fract(dot(gl_FragCoord.xy+sunFr*5.59,vec2(.0671,.00584))))*6.283;
 /* the middle map, for the next couple of hundred metres: soft as the thing throwing it is far away */
 /* each map only sees so deep: from an aircraft the ground is past the end of the near one, and past the end isn't shade */if(sunFf2>0.&&dot(sunFp2-p,sunFd2)<sunFf2*.5){vec4 m=sunFm2*vec4(p-n*.3,1.);if(max(abs(m.x),abs(m.y))<.97){vec2 u=m.xy*.5+.5;float d=dot(sunFp2-p,sunFd2)-.22,b=0.,w=0.;for(int i=0;i<3;i++){float a=g+float(i)*2.1,z=d-textureLod(sunFT,vec2(u.x*.5+.5,u.y)+vec2(cos(a)*.5,sin(a))*.0035,0.).r*sunFf2;if(z>0.){b+=z;w+=1.;}}
   float R=w>0.?clamp(b/w*.000038,.00045,.0045):.00045;for(int i=0;i<6;i++){float a=g+1.+float(i)*2.4,r=sqrt((float(i)+.5)/6.)*R;s+=textureLod(sunFT,vec2(u.x*.5+.5,u.y)+vec2(cos(a)*.5,sin(a))*r,0.).r*sunFf2>d?1.:0.;}return s/6.;}}
 vec4 c=sunFm*vec4(p,1.);if(max(abs(c.x),abs(c.y))>.99)return 1.;vec2 u=c.xy*.5+.5;float d=dot(sunFp-p,sunFd)-.7;if(d>sunFf*.5)return 1.;
 for(int i=0;i<4;i++){float a=g+float(i)*1.5708;s+=textureLod(sunFT,vec2(u.x*.5,u.y)+vec2(cos(a)*.5,sin(a))*.00065,0.).r*sunFf>d?.25:0.;}return s;}
/* people and cars: their own small map, drawn every frame */
uniform sampler2D dynT;uniform mat4 dynM;uniform vec3 dynP;uniform float dynF,dynOn;
float dynSh(vec3 p,vec3 n,float nl){if(dynOn<.5)return 1.;p+=n*(.02+.05*(1.-nl));vec4 c=dynM*vec4(p,1.);if(max(abs(c.x),abs(c.y))>.98)return 1.;vec2 u=c.xy*.5+.5;float d=dot(dynP-p,sunDir)-.05;if(d>dynF)return 1.;float s=0.,g=fract(52.98*fract(dot(gl_FragCoord.xy+sunFr*5.59,vec2(.0671,.00584))))*6.283;
 for(int i=0;i<5;i++){float a=g+float(i)*2.4,r=sqrt((float(i)+.5)/5.)*.0011;s+=texture2D(dynT,u+vec2(cos(a),sin(a))*r).r*dynF>d?.2:0.;}return s;}
/* the shadows of clouds, going over */
float cldS(vec3 p){if(cloudK<.01)return 1.;return 1.-cloudK*smoothstep(.34,.85,cldMap(p.xz+sunDir.xz/max(sunDir.y,.14)*(1500.-p.y)));}
float sunAll(vec3 p,vec3 n){float nl=dot(n,sunDir);if(nl<=0.||sunCol.r+sunCol.g+sunCol.b<.002)return 0.;float s=sunLive(p,n,farSun(p,n,nl)*nl);s=s>0.?s*dynSh(p,n,nl)*cldS(p):0.;return s>.004?s*nearSh(p,n,sunDir):0.;}
vec4 lampS(vec3 p,vec3 n){vec2 q=p.xz+n.xz*1.1;vec4 c=town(p.xz)?textureLod(lampT,(q-lampR.xy)*lampR.zw,0.):textureLod(lampT2,(q-lampR2.xy)*lampR2.zw,0.);return vec4(c.rgb*c.rgb*(6.*lampK),c.a);}
/* headlights, blue lights, a torch: a handful of moving lamps */
float ggx(vec3 n,vec3 v,vec3 l,float r){vec3 h=normalize(l+v);float a=r*r,a2=a*a,nh=max(dot(n,h),0.),nl=max(dot(n,l),0.),nv=max(dot(n,v),.05),k=(r+1.)*(r+1.)/8.,d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d)*nl/(4.*(nl*(1.-k)+k)*(nv*(1.-k)+k));}
${NLGL}vec3 dynE(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){float R=dlP[i].w;if(R<=0.)continue;vec3 d=dlP[i].xyz-p;float l=length(d);if(l>R)continue;d/=l;float f=1.-l/R;f*=f;f*=clamp(dot(n,d)*.8+.2,0.,1.);if(dlD[i].w>-1.)f*=smoothstep(dlD[i].w,mix(dlD[i].w,1.,.55),dot(-d,dlD[i].xyz));if(f>.004)f*=dynS(i,p,n);s+=dlC[i]*f;}return s;}
/* the colour of grass, from the river meadows up to the tops */
vec3 turf(vec2 p,float y,float m3){float m1=vm(vec3(p*.011,1.)),m2=vm(vec3(p*.063,4.)),ds=smoothstep(.05,.4,(y-22.)/160.);vec3 t=mix(vec3(.105,.170,.036),vec3(.255,.225,.085),smoothstep(.42,.86,m1*.55+m2*.30+m3*.2));return mix(t,mix(vec3(.150,.128,.062),vec3(.165,.085,.128),smoothstep(.5,.68,m2*.6+m3*.45)*.8),ds*smoothstep(.25,.6,m1*.4+m2*.6+ds*.35))*(.82+.36*m3);}
/* no field is one green. Damp hollows are cool and deep, high dry ground is straw, and it changes over a couple of hundred metres, then over a stone's throw, then from tussock to tussock */
vec3 gtone(vec2 p,float m3){float a=vm(vec3(p*.0047,2.)),b=vm(vec3(p*.019+3.,4.)),w=smoothstep(.30,.72,a*.52+b*.36+m3*.12);return mix(vec3(.70,.90,.80),vec3(1.42,1.16,.80),w)*(.70+.13*m3+.34*b);}
/* what comes back up off the ground in front of a wall, or under a bridge: the ground's own colour, lit by however much sun is on it just there */
vec3 upE(vec3 P,vec3 g,float py,float sv){float k=.5-.5*g.y;if(k<.02)return vec3(0.);float s=0.;if(sunFon>.5&&sunCol.r+sunCol.g>.01){vec2 f=g.xz/max(length(g.xz),.05);float r=(.5+1.7*dith(1.))*clamp(py*.8,.9,16.)+.3;vec2 q=P.xz+f*r+vec2(-f.y,f.x)*(dith(2.)-.5)*r*1.6;float y=town(q)?0.:landH(q);s=farSun(vec3(q.x,y+.05,q.y),vec3(0.,1.,0.),1.)*cldS(P);}return gndA*(sunCol*max(sunDir.y,.03)*s+(shC[0]+shC[1])*.8*sv)*k;}
/* under a very big roof (an airport's, 48_fly.js): the light in there has been off a pale floor and a pale ceiling a few times, and there are lamps on all day. 0 outside, 1 well inside */
float hallK(vec3 P){if(hallS.w<=0.)return 0.;vec2 q=P.xz-hallR.xy,e=hallS.xy-abs(vec2(q.x*hallR.z+q.y*hallR.w,q.y*hallR.z-q.x*hallR.w));return smoothstep(0.,9.,min(e.x,e.y))*step(hallS.z,P.y)*step(P.y,hallS.w);}
/* n bent normal, g true normal, V from the eye */
vec3 shade(vec3 P,vec3 n,vec3 g,vec3 V,vec3 alb,float ro,float me,float ao){
 vec4 L=lampS(P,g);L.rgb=max(L.rgb-lampCut(P,g),0.);float py=P.y-gh(P),hi=smoothstep(0.,26.,py),sv=mix(L.a,1.,hi)*(g.y<-.5?.45:1.);if(py<-.25)sv=max(sv,.62);if(snoK>.01&&g.y>.3){/* last night's snow, on anything that faces up and nobody's swept */float a=smoothstep(.32,.72,g.y)*smoothstep(.45,.85,sv)*smoothstep(1.02-snoK,1.22-snoK,vm(P*vec3(.31,.31,.31))*.55+vm(P*1.9)*.30+.22);alb=mix(alb,vec3(.80,.845,.91),a*.94);ro=mix(ro,.78,a);me*=1.-a;}float lv=py<6.5?1.:exp(-(py-6.5)*.26);
 vec3 lm=L.rgb*lv*(n.y>0.?mix(.55,1.,n.y):mix(.55,.14,-n.y)),ld=vec3(0.,1.,0.);
 /* the lamps are a map of light on the ground. The way it gets brighter is the way to the lamp, and that's enough to give brick its courses and wet stone its streaks */
 if(lampK>.02&&L.r+L.g>.01){float q0=dot(L.rgb,vec3(.4,.5,.1));vec2 gd=vec2(dot(lampS(P+vec3(1.6,0.,0.),g).rgb,vec3(.4,.5,.1)),dot(lampS(P+vec3(0.,0.,1.6),g).rgb,vec3(.4,.5,.1)))-q0;ld=normalize(vec3(gd.x,q0*.42,gd.y)+vec3(0.,1e-4,0.));lm*=clamp(.42+dot(n,ld)*.95,.06,1.5);}
 lm+=dynE(P,n);
 float nl=sunAll(P,g),gl=max(dot(g,sunDir),.12);vec3 su=sunCol*nl*clamp(dot(n,sunDir)/gl,0.,2.2);
 vec4 gi=giAt(P);float op=ao*mix(1.,gi.a,.85);
 /* where the sky is hidden something else is standing there with daylight on it, and that is most of what lights a side street */
 float so=sv*mix(sv,1.,.5);vec3 E=skyE(n)*so+upE(P,g,py,sv)+(1.-so)*gndA*(sunCol*(.10+.42*max(sunDir.y,0.))+(shC[0]+shC[1])*.55)*(.75+.25*n.y)+flashC*vec3(.8,.85,1.)*(.4+.6*n.y);
 float hk=hallK(P);vec3 hE=vec3(0.);if(hk>0.){hE=vec3(1.05,.95,.80)*(dot(skyC,vec3(.3,.5,.2))*.58+.85)*(.88+.12*n.y);E=mix(E,hE,hk*.82);}
 vec3 c=alb*(1.-me)*(E*op+gi.rgb*3.0*ao+su+lm*mix(1.,op,.6))*.3183;
 vec3 F0=mix(vec3(.04),alb,me);float nv=clamp(dot(n,-V),0.,1.);vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);vec3 R=reflect(V,n);
 float gk=glossK*smoothstep(.6,.12,ro)*smoothstep(.9,.97,g.y);
 c+=mix(envR(R,P,lm),mix(R.y>0.?mix(skyClr(vec3(R.x,R.y*.7+.25,R.z)),skyE(R)*.3183,.6):gndA*skyC*.35,hE*.3183,hk*.8)+lm*.3,smoothstep(.12,.55,ro))*F*(1.-ro*.55)*mix(op,1.,.2)*(.25+.75*sv)*(1.-gk*.75);
 if(lampK>.02)c+=lm*min(ggx(n,-V,ld,max(ro,.10)),6.)*F*.55;
 if(nl>0.)c+=sunCol*nl/gl*min(ggx(n,-V,sunDir,max(ro,.14)),7.)*F*1.1;
 return c;}
/* a crown of leaves. n which way that part of the crown faces, ao how far in among the others it is, s how much sun reaches it. Leaves pass light on: the far side of a tree glows, and
   the whole of it does when the sun is behind */
vec3 leafy(vec3 P,vec3 n,vec3 V,vec3 al,float ao,float s,vec4 L){if(snoK>.01)al=mix(al,vec3(.78,.83,.90),smoothstep(.15,.75,n.y+.5*(vm(P*2.3)-.5))*snoK*.85*smoothstep(.3,.8,ao));L.rgb=max(L.rgb-lampCut(P,vec3(0.)),0.);float nl=dot(n,sunDir),tw=max(dot(V,sunDir),0.),a2=ao*ao;vec3 su=sunCol*s;
 vec3 E=skyE(n)*ao*mix(.35,1.,L.a)+gndC*(.5-.5*n.y)*1.6*(.3+.7*ao)+L.rgb*(.25+.35*ao)*(.7-.5*n.y)+dynE(P,n)+flashC*.4*ao+su*(clamp(nl*.86+.14,0.,1.)*mix(.55,1.05,ao));
 vec3 Tr=su*vec3(1.30,1.12,.30)*(.20*clamp(.5-nl*.5,0.,1.)*ao+.62*tw*tw*tw*tw*(.35+.65*ao));
 /* what a leaf passes on lands on the next one */E+=su*vec3(.30,.36,.10)*.34*ao;vec3 c=al*(E+Tr)*.3183;vec3 R=reflect(V,n);float F=.04+.5*pow(1.-clamp(dot(n,-V),0.,1.),5.);return c+(skyE(R)*.3183*.55*a2+su*min(ggx(n,-V,sunDir,.48),2.)*.8*a2)*F;}
/* how open the ground under grass is. The blades shade it themselves, near you and a mile off alike, so what they do is a fixed share and only bigger things count beyond it */
float grOp(vec3 P){return .88*smoothstep(.02,.40,giAt(P).a);}
/* standing grass, h up the blade from the ground (0) to the tip (1), s how much sun gets there. Blades stand up, so a low sun lights them better than it lights the ground, and shines through them when you look towards it */
vec3 leafL(vec3 P,vec3 V,vec3 al,float h,float s,float op){vec4 L=lampS(P,vec3(0.));L.rgb=max(L.rgb-lampCut(P,vec3(0.)),0.);float y=max(sunDir.y,0.),sd=sqrt(max(1.-y*y,0.)),tw=max(dot(V,sunDir),0.);vec3 up=vec3(0.,1.,0.),su=sunCol*s,
 E=skyE(up)*(.30+.62*h)*L.a*mix(1.,op,.8)+su*(y*(.30+.72*h)+sd*.17*h)+(L.rgb*(.35+.45*h)+dynE(P,up))+flashC*.5*h,Tr=su*h*(.10*sd+.50*tw*tw*tw*tw)*vec3(1.20,1.08,.42);
 float gz=pow(1.-clamp(-V.y,0.,1.),4.);return al*(E+Tr)*.3183+skyE(vec3(V.x*.6,.8,V.z*.6))*.3183*.030*gz*h*L.a;}
/* the air between you and it. Clean air takes the blue out of what's behind it and puts the sky's own light in, thinning with height; fog is grey, lies low and takes everything */
vec3 haze(vec3 c,vec3 P){if(!(c.r+c.g+c.b<1e4))c=vec3(0.);c=max(c,vec3(0.));vec3 d=P-cameraPosition;float l=length(d);d/=max(l,.01);
 float hf=fogP.z>0.?exp(-max(P.y,0.)*fogP.z):1.,o=pow(l*fogP.x,1.3)*mix(.75,1.,hf),a=max(cameraPosition.y,0.)*1.5e-4,b=max(P.y,0.)*1.5e-4,q=abs(b-a)<.004?exp(-a):(exp(-a)-exp(-b))/(b-a);
 vec3 T=exp(-o-l*q*fogP.y*vec3(.62,.95,1.55));float mu=max(dot(d,sunDir),0.);vec3 fc=skyClr(normalize(vec3(d.x,max(d.y,0.)*.35+.035,d.z)))+sunCol*(.006*pow(mu,6.)+.0012)*cldK.x;return c*T+fc*(1.-T);}
/* rain on the ground: x how wet, y standing water */
vec2 wetAt(vec3 P,vec3 n){if(wetC<.01||n.y<.3)return vec2(0.);float pu=smoothstep(1.02-.5*wetC,1.12-.5*wetC,vm(vec3(P.x,0.,P.z)*.36+3.)*.75+vm(vec3(P.x,0.,P.z)*1.5)*.35)*step(.97,n.y);return vec2(wetC*(n.y>.6?1.:.55),pu*wetC);}
vec2 rip(vec2 p){vec2 s=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?3.1:4.3)+float(k)*17.,i=floor(q),f=fract(q)-.5;vec2 h=h22(i);float a=fract(tm*(.9+.5*h.x)+h.y*7.),r=a*.42;vec2 d=f-(h-.5)*.5;float l=length(d);s+=d/max(l,.01)*sin((l-r)*42.)*smoothstep(.09,0.,abs(l-r))*(1.-a);}return s;}
`;
/* ---- a town from the air, for the land far off (ed) and the roofs far off (ar) ---- */
const WAVES=`uniform vec2 windC;
/* moving water. Waves of every length run downwind, each a little aside from the last, sharper at the top than the bottom and pulling the smaller ones along with them.
   xy the slope, z how near the top of a wave (0..1), w how rough the ones too fine to draw leave it. big: 1 out at sea, where the longest are forty metres */
vec4 waveS(vec2 p,float t,float amp,float big,float px){float f=mix(1.05,.155,big),a=mix(.050,.62,big),k=atan(windC.y,windC.x+.001),H=0.,W=0.,va=0.;vec2 g=vec2(0.),q=mod(p,vec2(8192.));
 for(int i=0;i<17;i++){float an=k+(fract(float(i)*.6180340+.13)-.5)*mix(2.6,2.1,big);vec2 d=vec2(cos(an),sin(an));float x=dot(d,q)*f-t*sqrt(9.81*f)*.85+float(i)*1.7,v=exp(sin(x)-1.),dv=v*cos(x)*a*f,ln=6.283/f,vis=smoothstep(px*1.6,px*4.5,ln);g+=d*dv*vis;va+=(1.-vis)*a*a*f*f*.11;q-=d*v*a*cos(x)*.55*vis;if(i<7){H+=v*a;W+=a;}f*=1.31;a*=mix(.735,.700,big);}
 return vec4(g*amp,H/W,(va+.0006)*amp*amp);}
`;
const AERIAL=`
float hq(vec2 i){vec3 q=fract(vec3(mod(i,4096.).xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/* one building plot: x covered or not, y which one. l is metres within the block, B how big the block is */
vec2 plotAt(vec2 l,vec2 B,vec2 bi,float pw,float dp){vec2 e=min(l,B-l);if(e.x<6.||e.y<6.)return vec2(0.);float r=step(B.y*.5,l.y),i=floor(l.x/pw),id=hq(bi*vec2(3.,5.)+vec2(i*17.+r*7.,i));float fx=l.x-i*pw,d=dp*(.7+.6*fract(id*31.));return vec2(e.y<6.+d&&min(fx,pw-fx)>.7*step(.45,fract(id*17.))&&id>.05?1.:0.,id);}
/* a town as you'd see it from an aircraft: quarters that each lie their own way, blocks, roofs and the shade beside them, a park here and
   there, and after dark the lamps along every street. w is metres on the map, so it stays put when the origin moves */
vec3 aerial(vec2 w,vec3 tint,float nt,out vec3 em){float px=max(length(dFdx(w)),length(dFdy(w)));vec2 b=w+300.*(vec2(n21(w/830.),n21(w/830.+31.))-.5);vec2 Q=floor(b/1024.),o=b-(Q+.5)*1024.;float h1=hq(Q),h2=hq(Q+91.),h3=hq(Q+43.),th=(h1-.5)*1.5,c=cos(th),s=sin(th);vec2 l=vec2(o.x*c+o.y*s,o.y*c-o.x*s);
 bool ind=h2>.88;vec2 B=ind?vec2(210.,150.):vec2(mix(92.,176.,h2),mix(62.,96.,h3));vec2 lb=l/B+64.,bi=floor(lb),bf=(lb-bi)*B;bi+=Q*vec2(37.,59.);float bh=hq(bi),e=min(min(bf.x,B.x-bf.x),min(bf.y,B.y-bf.y)),av=512.-max(abs(o.x),abs(o.y));
 float dens=smoothstep(.3,.7,n21(w/2600.)*.75+h3*.25),pw=ind?52.:mix(20.,11.,h1)+dens*8.,dp=ind?58.:mix(11.,B.y*.5-7.,dens*.8);
 vec3 warm=mix(vec3(.21,.105,.07),vec3(.30,.24,.17),smoothstep(.95,1.5,tint.r/max(tint.g,.01))),slate=vec3(.085,.09,.105),pale=vec3(.31,.30,.285);float mixr=.25+.6*fract(h1*7.);
 vec3 mean=mix(slate,warm,mixr)*.75+pale*.2,yard=mix(mix(tint*.85,vec3(.10,.105,.085),.4),vec3(.12,.115,.105),clamp(dens*.9+(ind?.6:0.),0.,1.));vec3 col=mix(yard,mean,mix(.42,.72,dens))*(.82+.36*bh);
 bool park=bh<.045&&!ind;if(park)col=tint*(.75+.5*n21(w/14.));
 float k1=1.-smoothstep(3.,11.,px);if(k1>0.&&!park){vec2 a=plotAt(bf,B,bi,pw,dp);float r=fract(a.y*61.);vec3 rf=(ind?mix(pale,vec3(.15,.17,.19),r):r<mixr?warm:r<.86?slate*1.25:pale)*(.72+.56*fract(a.y*7.));
  /* the ridge: one half of a pitched roof faces the sun and the other doesn't */vec2 sd=vec2(sunDir.x*c+sunDir.z*s,sunDir.z*c-sunDir.x*s);float ey=min(bf.y,B.y-bf.y)-6.,side=(ey<dp*.45?-1.:1.)*(bf.y<B.y*.5?1.:-1.);if(!ind&&r<.86)rf*=1.+.42*side*sd.y;
  vec3 f=mix(yard*(.8+.4*fract(a.y*13.+bh)),rf,a.x);if(a.x<.5&&px<6.){vec2 q=plotAt(bf+sd/max(sunDir.y,.25)*(5.+8.*dens),B,bi,pw,dp);f*=1.-.5*q.x*day;}col=mix(col,f,k1);}
 float hs=6.,sw=max(hs,px*.6),st=(1.-smoothstep(sw-px*.5,sw+px*.5+.5,e))*min(1.,hs*1.6/sw),ln0=abs(o.x)>abs(o.y)?Q.x+step(0.,o.x):Q.y+step(0.,o.y)+77.,mj=step(.52,hq(vec2(ln0,abs(o.x)>abs(o.y)?3.:9.))),aw=max(mix(6.,15.,mj),px*.7),ae=(1.-smoothstep(aw-px*.5,aw+px*.5+1.,av))*min(1.,mix(10.,26.,mj)/aw);/* and the big roads that go round and through it all */vec2 hw=w/4700.+13.;float hn=n21(hw),hy=abs(hn-.5)/max(length(vec2(n21(hw+vec2(.01,0.)),n21(hw+vec2(0.,.01)))-hn)*100./4700.,5e-5),hw2=max(17.,px*.7),he=(1.-smoothstep(hw2-px*.5,hw2+px*.5+2.,hy))*min(1.,30./hw2);col=mix(col,vec3(.062,.063,.067),st*.9);col=mix(col,vec3(.085,.085,.088),max(ae*mix(.6,.9,mj),he));
 col*=.8+.4*n21(w/410.);
 em=vec3(0.);if(nt>.02){vec3 lc=mix(vec3(1.,.55,.20),vec3(1.,.84,.62),step(.55,h2));bool vx=min(bf.x,B.x-bf.x)<min(bf.y,B.y-bf.y);float al2=(vx?bf.y:bf.x)/34.,sp=smoothstep(.30,.04,abs(fract(al2)-.5)),pk=1.-smoothstep(5.,16.,px);float ln=(1.-smoothstep(sw*.35,sw+px*.4,e))*min(1.,7./sw);
  em+=lc*ln*mix(.42,sp*1.5,pk)*(park?0.:1.);float lv=(1.-smoothstep(aw*.3,aw+px*.4,av))*min(1.,mix(7.,20.,mj)/aw)*mix(.45,1.,mj);em+=vec3(1.,.66,.34)*(1.-smoothstep(hw2*.3,hw2+px*.4,hy))*min(1.,22./hw2)*.62;em+=mix(vec3(1.,.62,.28),vec3(1.,.9,.75),h3)*lv*mix(.8,1.4*smoothstep(.42,.08,abs(fract((abs(o.x)>abs(o.y)?o.y:o.x)/42.)-.5)),pk);
  if(k1>0.&&!park){vec2 g=fract(bf/vec2(5.5,6.5))-.5;float id=hq(floor(bf/vec2(5.5,6.5))+bi*vec2(11.,3.));em+=mix(vec3(1.,.74,.42),vec3(.82,.9,1.),step(.8,fract(id*9.)))*step(ind?.985:.94,id)*smoothstep(.4,.1,length(g))*step(6.,e)*.9*k1;}
  em+=vec3(1.,.72,.45)*.045*(.5+dens)*(park?.2:1.);em*=nt*(.55+.9*n21(w/1900.+5.));}
 return col;}
`;
const VS=`attribute vec4 aC,aD;varying vec3 vP,vN;varying vec4 vC;varying vec2 vU;varying float vW;flat varying vec4 vD;uniform float tm,bendK;uniform vec2 windC;
#ifdef WATER
uniform float mirK,tide;
#endif
#ifdef EARTH
attribute vec4 aF,aQ,aR,aW;varying vec4 vE,vF,vR,vB;flat varying vec4 vQ;
#endif
#ifdef CAR
attribute vec3 iC;attribute vec4 iS;flat varying vec4 vS;varying vec3 vL;
#endif
#ifdef CABIN
varying vec3 vL,vG;
#endif
void main(){vec3 p=position,n=normal;
#ifdef GROUND
 vC=aC;
#else
 vC=vec4(pow(aC.rgb,vec3(2.2)),aC.a);
#endif
 vU=uv;vD=aD;vW=aD.w;/* how ragged the ground is here: this one has to run smoothly from one side to the other */
#ifdef EARTH
 vE=aD;vF=aF;vQ=aQ;vR=aR;vB=aW;
#endif
#ifdef SWAY
 {float k=aD.x;
#ifdef USE_INSTANCING
 vec3 o=(instanceMatrix*vec4(p,1.)).xyz;
#else
 vec3 o=(modelMatrix*vec4(p,1.)).xyz;
#endif
p.xz+=windC*k*(sin(tm*1.3+o.x*.35+o.z*.3)*.5+sin(tm*2.9+aD.y*6.3+o.y)*.35)*.09;p.y+=sin(tm*2.1+aD.y*6.3)*k*.02;}
#endif
#ifdef CAR
 vS=iS;vL=position;if(aC.a<.5)vC.rgb=iC;
#endif
#ifdef CABIN
 vL=position;vG=normal;
#endif
#ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;n=normalize(mat3(instanceMatrix)*n);
#endif
#ifdef WATER
 if(aD.x<-2.5&&aD.x>-3.5)p.y+=tide;/* the sea goes up and down (W.tide in 43_world.js). Rivers and ponds don't */
#endif
#ifdef USE_INSTANCING_COLOR
 vC.rgb*=instanceColor;
#endif
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=mat3(modelMatrix)*n;if(bendK>0.){vec2 e=w.xz-cameraPosition.xz;w.y-=bendK*dot(e,e);}gl_Position=projectionMatrix*viewMatrix*w;
#ifdef WATER
 if(mirK>.5)gl_Position=vec4(2.,2.,2.,1.);
#endif
}`;
const HEAD=`varying vec3 vP,vN;varying vec4 vC;varying vec2 vU;varying float vW;flat varying vec4 vD;
`;
/* bend a normal by a texture's slope, using the way the texture lies on the wall */
const BEND=`vec3 bend(vec3 g,vec2 s,vec2 uv){vec3 t=vec3(s,sqrt(max(0.,1.-dot(s,s))));vec3 q0=dFdx(vP),q1=dFdy(vP);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,g),b=cross(g,q0),X=a*s0.x+b*s1.x,Y=a*s0.y+b*s1.y;float d=max(dot(X,X),dot(Y,Y));d=d>0.?inversesqrt(d):0.;return normalize(X*d*t.x+Y*d*t.y+g*t.z);}
`;
const FS={
/* a painted surface: road, paving, brick, grass. dat.x road wear, dat.y how much the vertex colour replaces its own */
sf:`uniform sampler2D sfA,sfB;uniform float kd;${BEND}
void main(){vec3 g=normalize(vN)*(gl_FrontFacing?1.:-1.),V=normalize(vP-cameraPosition);float dn=length(vP-cameraPosition);vec4 a=texture2D(sfA,vU),b=texture2D(sfB,vU);
 if(vW>0.){float q=vm(vP*vec3(1.7,1.,1.7))*.42+vm(vP*vec3(7.,1.,7.)+5.)*.26+b.a*.46;if(q<vW*.92+.04)discard;}
 if(vD.z>0.){vec2 q=vec2(vU.x*.8-vU.y*.6,vU.x*.6+vU.y*.8)*.57+.37;float k=smoothstep(.3,.7,vm(vP*vec3(.8,1.,.8)+3.));a=mix(a,texture2D(sfA,q),k);b=mix(b,texture2D(sfB,q),k);a.rgb=mix(a.rgb,textureLod(sfA,vec2(.5),12.).rgb,.75*smoothstep(30.,110.,dn))*(.8+.4*vm(vP*vec3(.37,1.,.37)));}
 float mc=vm(vP*.21)*.6+vm(vP*.83+7.)*.4;a.rgb*=.8+.4*mc;a.a+=(mc-.5)*.16;vec3 al=a.rgb;if(vD.y>0.){vec3 m=textureLod(sfA,vec2(.5),12.).rgb;al=mix(al,al/max(m,vec3(.01))*vC.rgb,vD.y);}else al*=vC.rgb;
 if(g.y>.9&&kd>.5){float m4=vm(vec3(vP.xz*.047,11.)),m5=vm(vec3(vP.xz*.013,3.)),m6=vm(vec3(vP.xz*.37,21.));al*=(.74+.52*mix(m4,m5,.4))*mix(vec3(1.06,1.,.90),vec3(.95,1.,1.05),m5);
  if(kd>.5&&kd<1.5){// loose stone: the same picture larger and turned, so no two yards match; packed where feet go, weeds where they don't
   vec2 u2=vec2(vU.x*.6+vU.y*.8,vU.y*.6-vU.x*.8)*.29;vec3 a2=texture2D(sfA,u2).rgb/max(textureLod(sfA,vec2(.5),12.).rgb,vec3(.01));al*=mix(vec3(1.),a2,.55*smoothstep(3.,16.,dn));
   float pk=smoothstep(.50,.66,m4*.7+m6*.3);al=mix(al,vec3(dot(al,vec3(.3,.55,.15)))*vec3(1.16,1.08,.94),pk*.5);a.a-=pk*.08;b.xy=mix(b.xy,vec2(.5),pk*.45);
   float dp2=smoothstep(.40,.26,m4*.6+m5*.25+m6*.15);al*=1.-.42*dp2;a.a-=.3*dp2;
   float wd=smoothstep(.62,.74,m6*.55+vm(vec3(vP.xz*2.3,5.))*.45)*smoothstep(.45,.62,1.-m4)*smoothstep(.35,.6,vm(vec3(vP.xz*7.3,2.)));al=mix(al,vec3(.075,.115,.036)*(.7+.6*m6),wd*.8);}
  else if(kd>1.5&&kd<2.5){vec2 u2=vec2(vU.x*.8+vU.y*.6,vU.y*.8-vU.x*.6)*.23;vec3 a2=texture2D(sfA,u2).rgb/max(textureLod(sfA,vec2(.5),12.).rgb,vec3(.01));al*=mix(vec3(1.),a2,.6*smoothstep(2.,14.,dn));al*=mix(vec3(1.10,1.02,.72),vec3(.92,1.04,.96),smoothstep(.3,.7,m4));}}
 {float nr=smoothstep(7.,1.,dn);if(nr>0.){float d2=texture2D(sfB,vU*4.7+.31).a-textureLod(sfB,vU*4.7+.31,5.).a;al*=1.+d2*.22*nr;}}
 float ro=clamp(a.a,.08,1.);
 if(vD.x>0.){// a road: tyres polish two tracks to a lane, tar patches, oil where cars wait
  float n1=vm(vP*vec3(.05,1.,.05)+2.),pt=step(.72,h21(floor(vP.xz/vec2(5.,3.7))+31.))*step(.5,n1);al*=mix(1.,.74,pt)*(.92+.2*n1);ro=mix(ro,ro*.82,pt);float oil=smoothstep(.72,.9,vm(vP*vec3(1.1,1.,1.1)+9.));al*=1.-.28*oil*vD.x;ro-=.12*oil;
  float ck=abs(vm(vP*vec3(.55,1.,.55)+40.)-.5);al*=1.-.35*smoothstep(.012,.0,ck)*smoothstep(60.,20.,dn);}
 vec3 n=bend(g,b.xy*2.-1.,vU);n=normalize(mix(g,n,smoothstep(90.,25.,dn)));float ao=mix(1.,b.z,.85);
 vec2 wt=wetAt(vP,g);if(wt.x>0.){al*=mix(1.,.5,wt.x*smoothstep(.15,.8,ro));al*=1.-.3*wt.y;ro=mix(ro,min(ro,.36),wt.x*.85);ro=mix(ro,.05,wt.y);n=normalize(mix(n,g,wt.y*.96+wt.x*.25));if(rainC>.02&&wt.y>.05&&dn<18.){vec2 r=rip(vP.xz)*rainC*.22*wt.y*smoothstep(18.,5.,dn);n=normalize(n+vec3(r.x,0.,r.y));}}
 vec3 c=shade(vP,n,g,V,al,ro,0.,ao);gl_FragColor=vec4(haze(c,vP),1.-glossK*smoothstep(.6,.12,ro)*smoothstep(.9,.97,n.y));}`,
/* plain things: colour from the vertex, uv = roughness, metalness */
pl:`void main(){vec3 g=normalize(vN)*(gl_FrontFacing?1.:-1.),V=normalize(vP-cameraPosition),al=vC.rgb;float mc=vm(vP*2.1)*.5+vm(vP*9.)*.5,ro=clamp(vU.x+(mc-.5)*.14*(1.-vU.y*.5),.1,1.);al*=.92+.16*mc;al*=mix(.78,1.,smoothstep(0.,.5,vP.y-gh(vP)+(mc-.5)*.4));
 vec2 wt=wetAt(vP,g);if(wt.x>0.){al*=mix(1.,.62,wt.x*(1.-vU.y));ro=mix(ro,.2,wt.x*.8);}
 vec3 c=shade(vP,g,g,V,al,ro,vU.y,1.);
 #ifdef CLOTH
 c+=al*.3183*(sunCol*sunAll(vP,-g)*.42+skyC*max(0.,-g.y)*.5*lampS(vP,vec3(0.)).a);
 #endif
 gl_FragColor=vec4(haze(c,vP),1.);}`,
/* inside an aircraft. It has its own light: strips over the lockers, day coming in at the windows, and the sun through each of them, worked out in the cabin's own space so it swings across the seats as you turn */
cb:`uniform vec4 cabS,cabW;uniform vec3 cabX,cabL;varying vec3 vL,vG;
float pane(vec3 p,vec3 d){float a=dot(d.yz,d.yz),b=dot(p.yz,d.yz),c=dot(p.yz,p.yz)-cabW.x*cabW.x;if(a<1e-4)return 0.;float q=(-b+sqrt(max(0.,b*b-a*c)))/a;vec3 h=p+d*q;float y=h.y/cabW.x,k=(cabX.x-h.x)/.8,i=floor(k+.5),e=.012+q*.012,x=abs(k-i)*.8;
 return smoothstep(cabW.z-e,cabW.z+e,y)*smoothstep(cabW.w+e,cabW.w-e,y)*smoothstep(.17+e,.17-e,x)*step(-.5,i)*step(i,cabX.y-.5);}
void main(){float fs=gl_FrontFacing?1.:-1.;vec3 V=normalize(vP-cameraPosition),n=normalize(vG)*fs,g=normalize(vN)*fs,al=vC.rgb,p=vec3(vL.x,vL.y-cabW.y,vL.z);float ro=clamp(vU.x,.1,1.),w=cabW.x,y=p.y/w,m=vm(vL*3.1);
 if(vD.x>.5){/* cloth */float f=vm(vL*vec3(61.,61.,61.))*.6+vm(vL*vec3(23.,140.,140.))*.4;al*=.72+.5*f;al*=.93+.14*m;ro=1.;}else al*=.965+.07*m;
 float in1=smoothstep(cabX.x+2.4,cabX.x+.6,p.x)*smoothstep(cabX.x-cabX.y*.8-1.8,cabX.x-cabX.y*.8,p.x),h=max(p.y-cabX.z,0.);
 vec3 E=cabL*(.60+.34*n.y)+cabL*1.25*smoothstep(.45,.80,y)*(1.-.35*smoothstep(.55,.0,abs(p.z)/w));
 float wy=(cabW.z+cabW.w)*.5*w;for(int s=0;s<2;s++){vec2 d=vec2(wy,s==0?w:-w)-p.yz;float l=length(d);float f=clamp(dot(n.yz,d/max(l,.01))*.65+.35,0.,1.)/(.55+l*l*1.5);E+=(skyC*.85+gndC*.15)*f*in1*.5;}
 E*=mix(.5,1.,smoothstep(0.,1.05,h));
 float nl=dot(n,cabS.xyz);vec3 su=vec3(0.);if(nl>0.&&cabS.w>0.&&in1>0.)su=sunCol*cabS.w*nl*pane(p,cabS.xyz);
 vec3 c=al*(1.-vU.y*.7)*(E+su*1.15)*.3183;float nv=clamp(dot(g,-V),0.,1.);vec3 R=reflect(V,g);c+=(cabL*(.10+.22*smoothstep(.2,.9,R.y))+skyC*.05*in1)*mix(vec3(1.),al*2.,vU.y)*(.05+vU.y*.5+.5*pow(1.-nv,5.))*(1.-ro)*mix(.5,1.,smoothstep(0.,1.05,h));
 gl_FragColor=vec4(c,1.);}`,
/* paint on the road, worn where tyres run over it */
mk:`void main(){float w=vm(vP*vec3(2.3,1.,2.3))*.55+vm(vP*vec3(11.,1.,11.))*.45,dn=length(vP-cameraPosition);if(w<vD.x*smoothstep(70.,20.,dn))discard;vec3 V=normalize(vP-cameraPosition),g=vec3(0.,1.,0.);float ro=.7;vec2 wt=wetAt(vP,g);vec3 al=vC.rgb*(.72+.28*w);if(wt.x>0.){al*=mix(1.,.7,wt.x);ro=mix(ro,.2,wt.x);if(wt.y>.6)discard;}
 vec3 c=shade(vP,g,g,V,al,ro,0.,1.);gl_FragColor=vec4(haze(c,vP),1.-glossK*smoothstep(.6,.12,ro));}`,
/* things that shine. dat.x: 0 always, 1 after dark, 2 when the street lamps are on (group in dat.y); dat.z brightness; dat.w flicker */
em:`uniform float lampOn[10];void main(){float k=1.,m=vD.x;if(m>1.5)k=lampOn[int(vD.y+.5)];else if(m>.5)k=max(1.-smoothstep(.2,.58,day),min(1.,lampK*.476));if(vD.w>0.)k*=step(.08+.1*vD.w,h21(vec2(floor(tm*11.),vD.w*91.)))*(.85+.15*sin(tm*50.));
 vec3 V=normalize(vP-cameraPosition),g=normalize(vN);vec3 c=shade(vP,g,g,V,mix(vec3(.55),vC.rgb,.5)*.8,.4,0.,1.)+vC.rgb*vD.z*k;gl_FragColor=vec4(haze(c,vP),1.);}`,
/* leaves, railings, wire: a cut-out picture. dat.z 1 = leaves (light comes through them) */
cut:`uniform sampler2D map;void main(){vec4 t=texture2D(map,vU);float dn=length(vP-cameraPosition);if(t.a<.45)discard;vec3 V=normalize(vP-cameraPosition),g=normalize(vN);float leaf=vD.z;if(leaf<.5&&dot(g,V)>0.)g=-g;vec3 al=t.rgb*vC.rgb;vec3 c;
 if(leaf>.5){/* the picture has dark leaves under light ones: use that to sort near from deep */float dp=dot(t.rgb,vec3(.33)),ao=(vD.w>0.?vD.w:.86)*mix(.72,1.08,smoothstep(.12,.62,dp));vec2 j=vec2(fract(vU.x*61.+dp*17.),fract(vU.y*53.+dp*29.))-.5;vec3 n=normalize(g+(vec3(j.x,0.,j.y)*.5+V*-.12)*smoothstep(60.,8.,dn));
  c=leafy(vP,n,V,al,clamp(ao*mix(1.,giAt(vP).a,.5),0.,1.),sunAll(vP,sunDir),lampS(vP,vec3(0.)));}
 else c=shade(vP,g,g,V,al,.5,0.,1.);gl_FragColor=vec4(haze(c,vP),1.);}`,
/* signs. dat.x how brightly it is lit after dark, dat.y 1 = lamps behind the letters, 2 = neon */
sg:`uniform sampler2D map;void main(){vec4 t=texture2D(map,vU);if(t.a<.4)discard;vec3 V=normalize(vP-cameraPosition),g=normalize(vN)*(gl_FrontFacing?1.:-1.);float nt=1.-smoothstep(.1,.55,day);vec3 al=t.rgb*vC.rgb;vec3 c=shade(vP,g,g,V,al,.42,0.,1.);
 c+=al*vD.x*(vD.y>1.5?mix(.35,1.,nt):max(nt,.17*step(.5,vD.x)));gl_FragColor=vec4(haze(c,vP),1.);}`,
/* advertising screens: rows of diodes close up */
/* a screen the size of a block of flats, showing whatever it's been paid to. uv in metres; dat: which to start with, a number of its own, how wide, how high */
led:`void main(){vec2 p=vU/vD.zw;float a=vD.z/vD.w,t=tm*.42+vD.y*3.7,n=floor(t/3.),f=fract(t/3.),m=mod(vD.x+n*5.+floor(vD.y),7.);vec2 q=(p-.5)*vec2(a,1.);float s=n+vD.y*.37;
 vec3 A=.5+.5*cos(6.283*(h21(vec2(s,1.3))+vec3(0.,.33,.67))),B=.5+.5*cos(6.283*(h21(vec2(s,7.1))+vec3(.1,.45,.6))),c=mix(A*.25,A,p.y);float w=0.;
 if(m<1.){float r=length(q-vec2(sin(t*1.3)*a*.25,cos(t)*.16));w=smoothstep(.02,0.,abs(fract(r*4.-t)-.5)-.22);c=mix(A,B,w);}
 else if(m<2.){w=step(.5,fract((q.x+q.y)*3.-t*.8));c=mix(A*.8,vec3(1.),w*.8);c=mix(c,B,smoothstep(.27,.26,length(q)));}
 else if(m<3.){for(int i=0;i<4;i++){float e=float(i);c=mix(c,mix(A,B,e/3.),smoothstep(0.,.01,.5-.16*e+.09*sin(p.x*5.+t*(1.+e*.4)+e*2.)-p.y));}}
 else if(m<4.){/* something in a bottle */vec2 b=q-vec2(a*.18,-.02);float d=max(abs(b.x)-.12*(b.y>.14?.38:1.),abs(b.y)-.34);c=mix(c*.5+.1,vec3(1.),.25*smoothstep(.5,0.,length(b)));c=mix(c,B,smoothstep(.005,0.,d));c=mix(c,vec3(1.),smoothstep(.005,0.,max(abs(b.x)-.12,abs(b.y+.1)-.07)));}
 else if(m<5.){vec2 g=floor(q*9.+vec2(0.,t*2.));c=mix(A*.3,mix(A,B,h21(g+s)),step(.45,h21(g*1.7+floor(t*2.))));}
 else if(m<6.){float r=length(q),th=atan(q.y,q.x);w=step(.5,fract(th*1.91+t*.3+1./max(r,.08)*.12));c=mix(A,B*.5,w)*smoothstep(0.,.3,r);}
 else{/* somebody's face, or near enough */float d=length(q*vec2(1.15,1.)-vec2(0.,.05));c=mix(A,vec3(.9,.66,.5)*(.6+.5*h21(vec2(s,4.))),smoothstep(.3,.295,d));c=mix(c,B*.4,smoothstep(.3,.295,d)*smoothstep(.16,.17,q.y+.05*sin(q.x*9.)));vec2 e=vec2(abs(q.x)-.1,q.y-.06);c=mix(c,vec3(.06),smoothstep(.035,.03,length(e)));c=mix(c,vec3(.7,.1,.15),smoothstep(.01,0.,abs(length(q-vec2(0.,-.03))-.1)-.012)*step(q.y,-.07));}
 /* words, for anybody near enough to wish they weren't */vec2 k=vec2(p.x*a*11.-t*1.6,(p.y-.07)*13.);if(k.y>0.&&k.y<1.&&m!=1.){vec2 g=floor(vec2(k.x*4.,k.y*5.));float on=step(.48,h21(g+s))*step(.2,fract(k.x))*step(.12,h21(vec2(floor(k.x),s)));c=mix(c*.35,vec3(1.),on);}
 c*=smoothstep(0.,.06,f)*smoothstep(1.,.94,f)*.9+.1;vec2 px=vU*14.;float fw=max(fwidth(px.x),fwidth(px.y));vec2 o=abs(fract(px)-.5);c*=mix(smoothstep(.5,.3,max(o.x,o.y))*1.3,1.,smoothstep(.2,.7,fw));
 vec3 V=normalize(vP-cameraPosition),g=normalize(vN);c=c*c*mix(1.5,1.6,day)+skyAt(reflect(V,g))*.04;gl_FragColor=vec4(haze(c,vP),1.);}`,
scr:`uniform sampler2D map;void main(){vec3 V=normalize(vP-cameraPosition),g=normalize(vN);vec2 px=vU*vD.zw;float fw=max(fwidth(px.x),fwidth(px.y));vec3 t=texture2D(map,vU).rgb;vec2 q=abs(fract(px)-.5);float d=vD.z<.5?1.:mix(smoothstep(.48,.3,max(q.x,q.y))*1.35,1.,smoothstep(.25,.7,fw));vec3 c=t*d*mix(.75,1.9,day)*vD.x;c+=skyAt(reflect(V,g))*.05;gl_FragColor=vec4(haze(c,vP),1.);}`,
wa:`${WAVES}${MIRGL}
void main(){vec3 V=normalize(vP-cameraPosition),g=vec3(0.,1.,0.);float dn=length(vP-cameraPosition);bool ct=town(vP.xz);float lake=step(5.,vP.y),d=ct?9.:max(0.,vP.y-landH(vP.xz)),sea=ct?0.:smoothstep(480.,620.,vP.x)*(1.-lake),op=sea*smoothstep(1.5,7.,d);float lk=0.;bool wo=vD.x<-.5;if(wo){vec2 lq=(vP.xz-landR.xy)*landR.zw;bool nr=max(abs(lq.x-.5),abs(lq.y-.5))<.49;lake=vD.x<-1.5&&vD.x>-2.5?1.:0.;sea=vD.x<-2.5?1.:0.;if(vD.x<-2.1&&lake>.5)lk=vD.x<-2.3?2.:1.;d=lk>.5?(lk>1.5?.12:nr?max(.05,vP.y-landH(vP.xz)):6.):lake>.5?1.2:sea>.5?(nr?max(0.,vP.y-landH(vP.xz)):max(vU.x,.0)):(nr?max(.0,vP.y-landH(vP.xz)):2.5);op=sea*smoothstep(1.5,7.,d);}bool pd=vD.x>.5;if(pd){sea=0.;lake=1.;d=vD.y;op=0.;}
 /* how wide a pixel is on the water, seen this flat: waves finer than that are left to the roughness */
 float px=dn*.0011/max(.05,abs(V.y))*.6,wK=1.+.8*wetC;vec2 fl=sea>.5?vec2(0.):vec2(tm*.42*(1.-lake),tm*.03);
 /* ripples in the shallows and rollers further out: both, faded one into the other. Stretching one into the other tears it into stripes */vec2 wp=vP.xz+orgC*step(.5,sea)+fl;float wa=wK*(1.+.5*rainC);vec4 w=vec4(0.);if(op<.99)w=waveS(wp,tm,mix(.30,.12,lake)*wa,0.,px);if(op>.01){vec4 w1=waveS(wp,tm,wa,1.,px);w=op<.99?mix(w,w1,op):w1;}vec2 s=w.xy;
 if(rainC>.02&&dn<26.)s+=rip(vP.xz)*rainC*.10*smoothstep(26.,8.,dn);
 // waves coming in: they follow the depth, so they follow the beach
 float fo=0.;if(sea>.01&&d<2.6){float wb=vm(vec3(vP.xz*.045,tm*.03))*5.,ph=fract(d*1.35+tm*.115+wb*.35),rg=vm(vec3(vP.xz*1.7,tm*.35))*.6+vm(vec3(vP.xz*5.1,tm*.5))*.4;float cr=smoothstep(.0,.10,ph)*smoothstep(.62,.10,ph);/* they break in lengths, close to the beach; every sandbank ringed in white looks like a map */fo=cr*smoothstep(1.5,.35,d)*smoothstep(.34,.62,rg+cr*.22)*smoothstep(.46,.66,vm(vec3(vP.xz*.021,tm*.021+3.)))*smoothstep(420.,90.,dn);fo=max(fo,smoothstep(.22,.02,d-rg*.12)*.75*smoothstep(.25,.6,rg+.15));s+=vec2(1.,.2)*(smoothstep(.0,.06,ph)-smoothstep(.06,.4,ph))*.22*smoothstep(1.7,.6,d)*smoothstep(420.,90.,dn);fo*=sea;}
 #ifdef WAKE
 fo=max(fo,wakeF(vP.xz,s));
 #endif
 /* the tops of the biggest waves break, more of them the harder it blows */
 float wd=length(windC),cap=0.;if(op>.3){cap=smoothstep(mix(.93,.62,clamp(wd*.34,0.,1.)),1.02,w.z)*op;float ft=vm(vec3((vP.xz+orgC)*.9,tm*.25))*.55+vm(vec3((vP.xz+orgC)*3.7,tm*.4))*.45;fo=max(fo,cap*smoothstep(.42,.60,ft+cap*.16)*smoothstep(1500.,300.,dn));}
 /* what the pixel is too coarse to show still matters: it spreads the sun's path and it dulls the far water */
 float va=clamp(w.w,.0004,.09),ro=clamp(sqrt(sqrt(va*2.)),.07,.52);vec3 n=normalize(vec3(-s.x,1.,-s.y));if(dot(n,V)>-.02)n=normalize(n-V*(dot(n,V)+.02));
 vec4 L=ct?mix(lampS(vec3(vP.x,0.,-26.),vec3(0.)),lampS(vec3(vP.x,0.,66.),vec3(0.)),smoothstep(-14.,54.,vP.z)):lampS(vP,vec3(0.));float nv=max(dot(n,-V),0.),F=.02+.98*pow(1.-nv,5.*exp(-2.69*sqrt(va)))/(1.+22.7*pow(va,.75));vec3 R=reflect(V,n);R.y=abs(R.y)+sqrt(va)*.55;R=normalize(R);
 float su=sunAll(vP,g),sy=max(sunDir.y,0.);vec3 dw=(shC[0]+shC[1])*.9+sunCol*su*sy*.8,li=skyC*.8+sunCol*.35*sy+.04;
 /* light that has been down into it and come back: green-blue, and brighter through a wave with the sun behind it */
 vec3 up=mix(vec3(.0085,.017,.0125),mix(vec3(.0050,.0215,.0290),vec3(.0070,.0150,.0130),lake),sea+lake);vec3 bed=up*dw*(.75+.5*nv);
 if(lk>.5)bed=vC.rgb*dw*(lk>1.5?.30:.155)*(.8+.4*nv);bed+=vec3(.010,.052,.046)*sunCol*su*op*pow(clamp(dot(V,sunDir)*.5+.5,0.,1.),4.)*smoothstep(.25,1.,w.z)*(.35+2.4*max(dot(n,normalize(vec3(-V.x,.15,-V.z))),0.))*.55;
 // you can see the bottom where it's shallow
 if(!ct){float t=lk>1.5?0.:lk>.5?exp(-d*.9):exp(-d*mix(1.5,.62,sea));vec3 sh=mix(vec3(.10,.085,.05),vec3(.38,.31,.20),sea)*(.75+.35*vm(vec3(vP.xz*.6,2.)));if(vD.x>1.5){t=.94;vec2 bq=vP.xz+V.xz/max(-V.y,.25)*1.1+s*.5;float cu=pow(1.-abs(vm(vec3(bq*1.5+s*.4,tm*.45))*2.-1.),5.)+.6*pow(1.-abs(vm(vec3(bq*2.6,tm*.6+4.))*2.-1.),6.);sh=mix(vec3(.10,.40,.44),vec3(.012,.06,.17),smoothstep(.16,.10,abs(fract((bq.y-vD.z)/2.5)-.5)*2.5))*(.72+.85*cu*(.35+.65*day));sh/=.42;d=0.;}else if(sea>.5&&d<3.){vec2 bq=vP.xz+V.xz/max(-V.y,.25)*d*.7+s*d;sh*=1.+1.1*su*(pow(1.-abs(vm(vec3(bq*1.1,tm*.4))*2.-1.),5.)-.12);}vec3 tn=mix(vec3(.5,.62,.4),vec3(.42,.86,.78),sea);bed=mix(bed,sh*pow(tn,vec3(min(d,4.)*1.1))*li*.42,t);
  /* a warm sea over white sand: clear enough to glow a long way down */if(sea>.5&&warmK>.01){float tw=warmK*exp(-d*.075);vec3 wc=vec3(.46,.62,.52)*pow(vec3(.30,.90,.90),vec3(min(d,30.)*.42+.35));bed=mix(bed,(wc+vec3(.0,.035,.045))*li*.52*(.86+.3*vm(vec3(vP.xz*.013,3.))),tw*.92);}}
 vec3 wr;bool mr=refOn>.5&&abs(vP.y-refY)<.6;
 if(mr)wr=mirAt(vP,R,clamp(6.+dn*.35,6.,220.),sqrt(va)*2.2,dith(3.));
 else{wr=skyAt(R);/* no mirror in use for this one: a soft dark bank all round, and the sky over it */float az=atan(R.x,R.z),bk=wo&&sea>.5?0.:!ct&&sea>.5?smoothstep(.1,-.45,R.x/max(length(R.xz),.01)):1.,e=(vD.x>1.5?.05:ct?.12:mix(.06,.075,lake)+.13*vm(vec3(az*3.1,vP.x*.004,vP.z*.004)))*bk;vec3 tl=ct?gndA*(skyC*.5+sunCol*.25)*.32+L.rgb*.03:mix(vec3(.050,.066,.028),vec3(.034,.050,.030),vm(vec3(az*9.,5.,2.)))*(skyC*.5+sunCol*.22)+L.rgb*.02;tl=mix(tl,hzC*.8,sea>.5&&!ct?.45:.12);wr=mix(wr,tl,smoothstep(e+.09,e-.05,R.y)*bk);}
 vec3 c=mix(bed,wr,F);if(su>0.)c+=sunCol*su*min(ggx(n,-V,sunDir,ro),mix(60.,9.,smoothstep(.1,.4,ro)))*(.02+.98*pow(1.-max(dot(normalize(sunDir-V),-V),0.),5.));c+=L.rgb*.02*F;
 if(fo>0.)c=mix(c,vec3(.80,.85,.87)*((shC[0]+shC[1])*.95+sunCol*su*max(sunDir.y,.1)+L.rgb*.5)*.3183,clamp(fo,0.,1.)*.88);gl_FragColor=vec4(haze(c,vP),1.-(mr?0.:glossK*.8*(1.-fo)*(1.-smoothstep(.2,.4,ro))));}`,
/* the ground anywhere on the planet. vE rock, sand, snow, town. vF how wooded and the colour of it from above. vC what grows (square roots), and how farmed.
   vU metres in the parish, vQ the parish: seed, turn, crops and shape of field, width of field. The same sums as in 42_earth.js */
ar:AERIAL+`void main(){vec3 g=vec3(0.,1.,0.),V=normalize(vP-cameraPosition),em;vec3 al=aerial(vP.xz+orgC,vC.rgb,lampK*.476,em);vec3 c=shade(vP,g,g,V,al,.85,0.,1.);gl_FragColor=vec4(haze(c+em,vP),1.);}`,
ed:AERIAL+`uniform float seaY,tide;uniform sampler2D gA,gB,rA,rB,sA,sB;varying vec4 vE,vF,vR,vB;flat varying vec4 vQ;const vec3 CC[36]=vec3[36](vec3(0.34,0.27,0.09),vec3(0.14,0.2,0.045),vec3(0.2,0.14,0.08),vec3(0.12,0.19,0.05),vec3(0.45,0.38,0.05),vec3(0.16,0.22,0.055),vec3(0.17,0.17,0.07),vec3(0.3,0.24,0.11),vec3(0.12,0.15,0.05),vec3(0.26,0.18,0.11),vec3(0.36,0.29,0.12),vec3(0.15,0.17,0.06),vec3(0.11,0.21,0.05),vec3(0.15,0.24,0.06),vec3(0.08,0.13,0.07),vec3(0.13,0.22,0.05),vec3(0.24,0.23,0.08),vec3(0.1,0.19,0.05),vec3(0.09,0.17,0.04),vec3(0.12,0.19,0.05),vec3(0.18,0.13,0.07),vec3(0.07,0.14,0.03),vec3(0.16,0.2,0.06),vec3(0.1,0.16,0.04),vec3(0.3,0.23,0.12),vec3(0.24,0.19,0.09),vec3(0.34,0.25,0.14),vec3(0.2,0.18,0.08),vec3(0.28,0.2,0.11),vec3(0.15,0.17,0.06),vec3(0.38,0.3,0.11),vec3(0.3,0.25,0.1),vec3(0.17,0.21,0.06),vec3(0.24,0.17,0.1),vec3(0.42,0.35,0.13),vec3(0.14,0.2,0.05));
float ih(int x,int y,int s){uint h=uint(x)*0x27d4eb2du^uint(y)*0x165667b1u^uint(s)*0x1e3779b1u;h=(h^(h>>15))*0x05ebca6bu;h=(h^(h>>13))*0x42b2ae35u;return float(h^(h>>16))/4294967296.;}
void main(){vec3 g=normalize(vN),V=normalize(vP-cameraPosition);float dn=length(vP-cameraPosition);vec2 p=vP.xz;
 float m2=vm(vec3(p*.063,4.)),m3=vm(vec3(p*.43,9.)),m1=vm(vec3(p*.0071,2.)),q=(m3-.5)*.5+(m2-.5)*.4,st=1.-g.y,far=smoothstep(10.,70.,dn);
 float rk=smoothstep(.34,.62,vE.x+q*.55),sa=smoothstep(.25,.65,vE.y+q*.35)*(1.-rk*.75),sn=smoothstep(.3,.62,vE.z+q*.6-st*.35),ub=vE.w;
 vec3 tint=vC.rgb*vC.rgb;vec2 u=p*.5,ur=mat2(.8,-.6,.6,.8)*p*.103,dx=dFdx(p),dy=dFdy(p);vec4 a=texture2D(gA,u),b=texture2D(gB,u);vec3 gm=textureLod(gA,vec2(.5),12.).rgb,a2=texture2D(gA,ur).rgb;
 vec3 dt=mix(a.rgb/max(gm,vec3(.01)),(a2/max(gm,vec3(.01))-1.)*.8*smoothstep(260.,60.,dn)+1.,far);vec3 al=dt*tint*gtone(p,m3);float ro=mix(a.a,.92,far),hB=b.a,ao=mix(1.,b.z,.8*(1.-far));vec2 s=(b.xy*2.-1.)*(1.-far*.85);
 vec4 so=texture2D(sA,p*.4),sb=texture2D(sB,p*.4);vec3 sm0=max(textureLod(sA,vec2(.5),12.).rgb,vec3(.01)),sd=mix(so.rgb/sm0,texture2D(sA,ur*.7).rgb/sm0,far*.8);
 float gw=1.;/* how much of this is standing grass */
 // where it's dry the earth shows between the tussocks
 {float dry=smoothstep(.16,.34,tint.r-tint.g*.35+q*.10);float f=smoothstep(.35,.65,dry*.75+q*.5);al=mix(al,sd*tint*vec3(1.12,.95,.80),f*.85);s=mix(s,(sb.xy*2.-1.)*(1.-far*.7),f*.8);gw*=1.-f*.45;}
 float pd=0.,fp=max(length(dx),length(dy)),hi=smoothstep(500.,1600.,dn);
 if(vC.a>.03&&vQ.w>0.){float th=vQ.y*.01227184630308513,ca=cos(th),sn2=sin(th),W=vQ.w*4.,cs=mod(vQ.z,8.),H=W*floor(vQ.z/8.)/31.;vec2 o=fract(vU/2048.)*2048.-1024.,r=vec2(o.x*ca+o.y*sn2,o.y*ca-o.x*sn2);float jy=r.y/H+64.,j=floor(jy),qx=r.x/W+ih(int(j),7,int(vQ.x+.5))+64.,i=floor(qx),e=min(min(qx-i,1.-qx+i)*W,min(jy-j,1.-jy+j)*H),id=ih(int(i),int(j),int(vQ.x+.5));
  int c=int(id*5.999),S=int(cs+.5);vec3 C=CC[S*6+c]*(.80+.40*m3)*mix(vec3(1.),dt,.5);/* no two fields of wheat are the same wheat */C=mix(C,mix(C,tint,.12+.36*fract(id*53.3))*(.70+.55*fract(id*91.7)),hi);float al2=fract(id*37.)>.5?r.x:r.y,pt=c==2||c==3?.8:c==0?3.1:1.9,fw=smoothstep(.55,.12,fwidth(al2/pt));if(S==1&&c>1&&c<5){pt=5.5;}
  if(S==1&&(c==2||c==4)||S==3&&c>2){pt=S==3?2.8:3.;fw=smoothstep(.6,.15,fwidth(al2/pt));float k2=smoothstep(.62,.34,abs(fract(al2/pt)-.5)*2.);C=mix(tint*sd*.9,C,mix(.55,k2,fw));}else C*=1.-.22*fw*(.5+.5*cos(al2/pt*6.2832));
  float tr=min(abs(fract(al2/18.)-.45),abs(fract(al2/18.)-.55))*18.;C=mix(C*.62,C,mix(1.,max(smoothstep(.2,.45,tr),smoothstep(.5,2.,fp)),c==0||c==4?1.:0.));if(S==2&&(c==2||c==0)&&e>1.4){pd=smoothstep(1.4,2.,e);C=mix(vec3(.045,.05,.032),C,.25+.3*smoothstep(.5,.2,abs(fract(r.x*2.4)-.5)));}
  float w=smoothstep(.3,.62,vC.a+q*.25)*(1.-rk),ed=S==2?1.1:S==5?2.6:1.9,aw=max(.45,fp*.7);vec3 vg=al*mix(.8,1.05,m3);if(S==2)vg=mix(tint,vec3(.20,.17,.08),.4)*sd;else{/* from up here a hedge is its trees */ed*=1.+1.1*hi;vg=mix(vg,tint*.4,hi*.85);}
  /* and when a field is smaller than a dot, it's the colour of all of them */float fd=smoothstep(.75,.22,fp/min(W,H));if(fd<1.){vec3 av=vec3(0.);for(int z=0;z<6;z++)av+=CC[S*6+z];C=mix(av/6.*(.80+.40*m3),C,fd);}al=mix(al,mix(vg,C,mix(.93,smoothstep(ed-aw,ed+aw,e),fd)),w);s=mix(s,(sb.xy*2.-1.)*(1.-far),w*.7);pd*=w;gw=mix(gw,S==2||c==3&&S==0?.2:.75,w);hB=mix(hB,.5,w);}
 // under the trees
 float cw=smoothstep(.32,.68,vF.x+(m2-.5)*.22+(m1-.5)*.5)*smoothstep(650.,1700.,dn);if(vF.x>.02){float lt=smoothstep(.2,.75,vF.x+q*.6)*(1.-cw);vec3 lc=mix(sd*mix(vec3(.070,.046,.024),vec3(.135,.090,.042),m3),vF.yzw*vF.yzw*mix(1.1,2.3,m1),(.12+.80*smoothstep(.55,.25,(vF.y*vF.y+.004)/(vF.z*vF.z+.004)))*smoothstep(.30,.62,vm(vec3(p*.33,17.))*.6+m2*.4))*mix(1.,.55+.9*vm(vec3(p*5.3,7.)),1.-far*.7);float nl=smoothstep(30.,7.,dn);if(nl>0.)for(int i=0;i<3;i++){vec2 q2=mat2(.8,-.6,.6,.8)*p*(i==0?9.:i==1?13.:19.)+float(i)*5.3,c2=floor(q2),f2=fract(q2)-.5;float h2=h21(c2),a2=h2*40.;f2+=vec2(h21(c2+3.1)-.5,h21(c2+7.7)-.5)*.5;f2=mat2(cos(a2),sin(a2),-sin(a2),cos(a2))*f2;float e2=length(f2*vec2(1.,2.1+h2));if(h2>.42&&e2<.34){lc=mix(lc,mix(mix(vec3(.16,.085,.030),vec3(.34,.20,.06),fract(h2*17.)),vec3(.10,.055,.030),step(.7,fract(h2*31.)))*(.65+1.1*e2),nl);}}al=mix(al,lc,lt*.88);gw*=1.-max(lt*.8,cw);
  if(cw>.01){float lp=vm(vec3(p*.071,3.))*.55+vm(vec3(p*.19,6.))*.45,k=smoothstep(4500.,900.,dn);vec3 cc=vF.yzw*vF.yzw*mix(1.,.45+1.1*lp,k);/* old woods and young ones, so a forest isn't one flat green from the air */{float o1=vm(vec3(p*.0021,11.)),o2=smoothstep(26000.,5000.,dn);cc*=mix(vec3(1.),mix(vec3(.72,.80,.86),vec3(1.38,1.26,1.02),smoothstep(.25,.75,o1*.6+m1*.4)),o2);}al=mix(al,cc,cw);s=mix(s,vec2(0.),cw);ro=mix(ro,.95,cw);ao=mix(ao,mix(.8,.45+.8*lp,k),cw);}}
 /* flowers: heads you can count close to, drifts of colour from the next field, a stain on the hillside from the air */
 if(vB.a>.01){float fk=vB.a*(1.-sa)*(1.-rk)*(1.-sn)*(1.-smoothstep(.1,.4,vF.x))*mix(1.,.35,smoothstep(.3,.6,vC.a));if(fk>.01){vec3 fc=vB.rgb*vB.rgb;float dr=smoothstep(.42,.72,vm(vec3(p*.21,31.))*.55+m2*.25+m3*.30+(fk-.5)*.42),near=smoothstep(.11,.03,fp);float hd=0.;vec3 c1=fc;if(near>0.)for(int i=0;i<2;i++){vec2 q3=p*(i==0?4.3:6.1)+float(i)*9.7,c3=floor(q3),f3=fract(q3)-.5;float h3=h21(c3);f3+=vec2(h21(c3+2.3)-.5,h21(c3+5.9)-.5)*.6;float e3=length(f3);if(h3<.25+.6*dr&&e3<.24){hd=max(hd,smoothstep(.24,.15,e3));c1=mix(fc*(.65+.7*fract(h3*31.)),vec3(.75,.55,.08),step(e3,.06));}}
  al=mix(al,mix(fc*.62+al*.30,al,.12),dr*fk*mix(.62,.16,near));al=mix(al,c1,hd*near*fk);gw*=1.-hd*near*fk*.85;gw*=1.-dr*fk*(1.-near)*.35;}}
 vec3 n=normalize(vec3(s.x,0.,s.y)+g*sqrt(max(0.,1.-dot(s,s))));
 vec3 em=vec3(0.);
 if(sa>.01){float rp=sin((dot(p,vec2(.93,.36))+m2*3.2)*5.)*smoothstep(38.,8.,dn)*(1.-smoothstep(.2,.5,st));vec3 sc=mix(mix(vec3(.50,.39,.24),tint*.92,smoothstep(3.,9.,vP.y-seaY)*.85),mix(vec3(.62,.50,.33),tint*1.12,mix(.35,.9,smoothstep(3.,9.,vP.y-seaY))),m2)*(.84+.2*m3+.12*m1);/* dry at the top, a line of weed where the last tide stopped, dark and firm below it, and a skin of water at the very edge */float ht=vP.y-seaY+(m3-.5)*.22+(m1-.5)*.9,near=smoothstep(60.,12.,dn),wl=smoothstep(1.25,.55,ht),fm=smoothstep(.42,.10,ht),wd=smoothstep(.16,.02,abs(ht-1.42-(m2-.5)*.3))*smoothstep(.42,.70,vm(vec3(p*2.3,7.)));
  float du=smoothstep(3.,9.,ht);vec3 gr=mix(vec3(1.),sd,.30*(1.-du));float dm=vm(vec3(p*1.15,12.))-.5;sc*=gr*(1.+dm*.16*near);sc=mix(sc*mix(1.,.50,wl),vec3(.045,.040,.022),wd*.75);al=mix(al,sc,sa);ro=mix(ro,mix(mix(.93,.55,wl),.13,fm),sa);vec2 dn2=vec2(vm(vec3(p*1.15+vec2(.35,0.),12.)),vm(vec3(p*1.15+vec2(0.,.35),12.)))-.5-dm;n=normalize(mix(n,normalize(g+(vec3(.93,0.,.36)*rp*.10-vec3(dn2.x,0.,dn2.y)*.55*near+vec3(sb.x-.5,0.,sb.y-.5)*.5*near)*(1.-wl*.7)*(1.-fm)*(1.-du*.85)),sa));ao=mix(ao,1.,sa);
  /* the open desert: the wind combs it into ripples a hand apart, with longer swells under them, and there's quartz in it */
  if(du*sa>.01){vec2 wv=vec2(.932,.362);float wb=(vm(vec3(p*.31,5.))-.5)*2.6+(m2-.5)*7.,wc=vm(vec3(p*vec2(1.7,1.7),15.))-.5,s1=dot(p,wv)*1.+wb*.42+wc*.34+(vm(vec3(p*5.1,16.))-.5)*.07,r1=fract(s1/.125),r2=fract((s1+vm(vec3(p*.9,8.))*.5)/2.3),k1=smoothstep(.040,.010,fp)*smoothstep(.22,.62,vm(vec3(p*.62,18.))*.7+m3*.35)*(.55+.9*abs(wc+.2)),k2=smoothstep(.75,.20,fp),sl=(smoothstep(0.,.12,r1)*smoothstep(.66,.56,r1)*.34-smoothstep(.62,.72,r1)*smoothstep(1.,.9,r1)*.85)*k1+(smoothstep(0.,.2,r2)*smoothstep(.72,.6,r2)*.06-smoothstep(.62,.78,r2)*smoothstep(1.,.84,r2)*.12)*k2*(.4+.9*vm(vec3(p*.17,19.)));
   sl*=1.-smoothstep(.10,.24,st);vec3 dc=mix(vec3(.66,.44,.22),tint*vec3(1.22,1.16,1.10),.80)*(.90+.12*m2+.10*(m1-.5)+.05*(m3-.5))*(1.+.10*(r1-.5)*k1);/* finer, paler sand on the lee side */dc=mix(dc,dc*vec3(1.09,1.10,1.13),smoothstep(.02,.12,st));float w=du*sa;al=mix(al,dc,w);ro=mix(ro,.82,w);n=normalize(mix(n,normalize(g+vec3(-wv.x,0.,-wv.y)*sl),w));
   float gk=smoothstep(16.,2.,dn)*w;if(gk>.01){vec2 gc=floor(p*120.);float gh=h21(gc);if(gh>.955){vec3 gn=normalize(vec3(h21(gc+1.7)-.5,.4,h21(gc+4.3)-.5)*2.),hv=normalize(sunDir-V);em+=sunCol*sunAll(vP,g)*vec3(1.,.86,.62)*pow(max(dot(gn,hv),0.),70.)*1.6*gk;}}}}
 if(rk>.01){vec3 w=abs(g);w=w*w*w;w/=w.x+w.y+w.z;float k=.21;vec4 rc=texture2D(rA,p*k)*w.y+texture2D(rA,vP.zy*k)*w.x+texture2D(rA,vP.xy*k)*w.z,rc2=texture2D(rA,p*k*.13)*w.y+texture2D(rA,vP.zy*k*.13)*w.x+texture2D(rA,vP.xy*k*.13)*w.z;vec3 rb=texture2D(rB,p*k).xyz*w.y+texture2D(rB,vP.zy*k).xyz*w.x+texture2D(rB,vP.xy*k).xyz*w.z;vec3 rm=max(textureLod(rA,vec2(.5),12.).rgb,vec3(.01));
  float ly=.86+.28*vm(vec3(vP.y*.23,p*.012));vec3 rh=vR.rgb*vR.rgb,col=mix(rc.rgb,rc2.rgb*1.05,far*.7)/rm*rh*mix(vec3(1.),tint/max(dot(tint,vec3(.333)),.02),.14)*ly;/* laid down a bed at a time: some hard, some soft, some a different colour altogether */if(vR.a>.02){float yb=vP.y-seaY+vm(vec3(p*.006,9.))*22.+(m3-.5)*2.,b1=vm(vec3(yb*.052,2.,5.)),b2=vm(vec3(yb*.31,7.,1.)),b3=smoothstep(.56,.62,vm(vec3(yb*.13,4.,3.)));vec3 bc=mix(rh*.62,mix(rh*1.45,vec3(dot(rh,vec3(.34)))*1.9+.03,.35),smoothstep(.25,.75,b1*.6+b2*.4));bc=mix(bc,rh*vec3(1.35,.92,.75),b3*.6);col=mix(col,col*bc/max(rh,vec3(.02)),vR.a);}/* where water runs down it */col*=1.-.30*smoothstep(.50,.72,vm(vec3((abs(g.x)>abs(g.z)?p.y:p.x)*.23,vP.y*.012,3.)))*st*2.*(1.-vR.a*.5);float f=smoothstep(-.1,.1,rk-.5+(rb.z-hB)*.25*(1.-far)+(rk-.5)*.6);al=mix(al,col,f);ro=mix(ro,.86,f);vec3 rn=normalize(g+vec3(rb.x*2.-1.,0.,rb.y*2.-1.)*.7*(1.-far*.6));n=normalize(mix(n,rn,f));ao=mix(ao,.75+.25*rb.z,f);}

 if(ub>.02){float f=smoothstep(.12,.5,ub+q*.25),cb=vm(vec3(p*.031,8.)),nt=lampK*.476,df=smoothstep(1100.,2300.,dn);vec3 tc=mix(vec3(.062,.063,.066)*(.75+.5*vm(vec3(p*9.,3.))),mix(vec3(.125,.118,.108),tint*.8+.035,.35)*(.7+.6*cb),smoothstep(260.,900.,dn));if(df>0.){vec3 le;tc=mix(tc,aerial(p+orgC,tint,nt,le),df);em=le*f*df;}al=mix(al,tc,f);ro=mix(ro,.85,f);n=normalize(mix(n,g,f*.8));ao=mix(ao,1.,f);}
 if(sn>.01){/* wind has been over it: long soft drifts, hard little ridges across them, and a crust that glints a grain at a time */
  float k1=smoothstep(2.2,.5,fp),k2=smoothstep(.34,.07,fp);vec2 w=mat2(.86,.51,-.51,.86)*p;w.x+=vm(vec3(w*.045,3.))*9.;vec2 a1=w*vec2(.21,.050),a2=w*vec2(1.5,.21);float b0=vm(vec3(a1,21.)),bx=vm(vec3(a1+vec2(.12,0.),21.))-b0,by=vm(vec3(a1+vec2(0.,.12),21.))-b0,c0=vm(vec3(a2,23.)),cx=vm(vec3(a2+vec2(.12,0.),23.))-c0,cy=vm(vec3(a2+vec2(0.,.12),23.))-c0;
  vec2 sl=vec2(bx*.21,by*.05)*10.*k1+vec2(cx*1.5,cy*.21)*.75*k2*smoothstep(.25,.6,b0);sl=mat2(.86,-.51,.51,.86)*sl;vec3 ns=normalize(g+vec3(-sl.x,0.,-sl.y));al=mix(al,vec3(.86,.89,.93)*(.93+.07*m3)*mix(1.,.90+.22*(b0-.3),k1),sn);ro=mix(ro,.58,sn);n=normalize(mix(n,ns,sn));ao=mix(ao,mix(1.,.86+.18*c0,k2),sn);pd*=1.-sn;
  float gk=smoothstep(26.,3.,dn)*sn;if(gk>.01){vec2 gc=floor(p*70.);float gh=h21(gc);if(gh>.93){vec3 gn=normalize(vec3(h21(gc+1.7)-.5,.35,h21(gc+4.3)-.5)*2.),hv=normalize(sunDir-V);em+=sunCol*sunAll(vP,g)*pow(max(dot(gn,hv),0.),90.)*5.*gk;}}}
 if(vP.y<seaY)al*=exp((vP.y-seaY)*.16);/* what the last tide left wet */{float th=vP.y-seaY-tide,wk2=(1.-smoothstep(.02,.16,vP.y-seaY-.42))*smoothstep(-.02,.05,th)*(1.-ub)*(1.-sn)*smoothstep(.7,.95,g.y);al*=1.-.34*wk2;ro=mix(ro,.30,wk2*.75);}vec2 wt=wetAt(vP,g);if(wt.x>0.){al*=mix(1.,.62,wt.x*(1.-sn));ro=mix(ro,.45,wt.x*.6);}
 gw*=(1.-sa)*(1.-rk)*(1.-sn)*(1.-smoothstep(.08,.4,ub+q*.25))*step(seaY-.05,vP.y);
 vec3 c=vec3(0.);if(gw<.99)c=shade(vP,n,g,V,al,clamp(ro,.12,1.),0.,ao);
 if(gw>.01){/* what the tufts thin out into: their own light, at the height you'd see them at from here, with the clumps showing until they're too small to */
  float cl=vm(vec3(p*1.7,5.))*.6+vm(vec3(p*.62,1.))*.4,k=smoothstep(.62,.12,sqrt(fp*min(length(dx),length(dy)))*1.4),h=mix(.30+.30*a.g/max(gm.g,.01)*.6,.70+(cl-.5)*1.5*k,smoothstep(8.,34.,dn));float s=sunCol.r+sunCol.g>.004?min(sunAll(vP,g)/max(dot(g,sunDir),.03),1.):0.;c=mix(c,leafL(vP,V,al,clamp(h,.08,1.),s,grOp(vP)*mix(ao,1.,far)),gw);}
 if(pd>.01){vec3 R=reflect(V,normalize(vec3((m3-.5)*.05,1.,(vm(vec3(p*2.,tm*.3))-.5)*.05)));float F=.03+.97*pow(1.-max(-V.y,0.),5.);c=mix(c,skyAt(R),clamp(F+.06,0.,1.)*pd);}
 gl_FragColor=vec4(haze(c+em,vP),1.);}`,
/* open country. The corners say how much rock, sand, bare earth and leaf litter there is, and the rest is grass; the
   fields are looked up by the square, so a crop stops dead at the hedge */
gd:`uniform sampler2D gA,gB,rA,rB,sA,sB,cropT;uniform vec4 cropR;
void main(){vec3 g=normalize(vN),V=normalize(vP-cameraPosition);float dn=length(vP-cameraPosition);vec2 p=vP.xz;
 float m2=vm(vec3(p*.063,4.)),m3=vm(vec3(p*.43,9.)),q=(m3-.5)*.5+(m2-.5)*.4,st=1.-g.y;
 float rk=smoothstep(.36,.62,vC.r+q*.55+smoothstep(.14,.36,st)*.9),sa=smoothstep(.3,.6,vC.g+q*.3)*(1.-rk*.8),so=smoothstep(.34,.62,vC.b+q*.8),lt=smoothstep(.2,.75,vC.a+q*.7);
 vec2 u=p*.5,ur=mat2(.8,-.6,.6,.8)*p*.103;vec4 a=texture2D(gA,u),b=texture2D(gB,u);vec3 gm=textureLod(gA,vec2(.5),12.).rgb,a2=texture2D(gA,ur).rgb;vec2 dx=dFdx(p),dy=dFdy(p);
 float far=smoothstep(10.,70.,dn);vec3 dt=mix(a.rgb/max(gm,vec3(.01)),(a2/max(gm,vec3(.01))-1.)*1.5+1.,far*.8);
 vec3 tint=turf(p,vP.y,m3);
 vec3 al=dt*tint;float ro=mix(a.a,.92,far),hB=b.a,ao=mix(1.,b.z,.8*(1.-far));vec2 s=(b.xy*2.-1.)*(1.-far*.85);
 // litter under trees
 if(lt>.01){vec3 lc=mix(vec3(.085,.055,.028),vec3(.17,.10,.042),vm(vec3(p*3.1,2.)))*(.7+.6*vm(vec3(p*11.,5.)));float nl2=smoothstep(26.,5.,dn);{vec3 e2=min(textureGrad(sA,p*.83,dx*.83,dy*.83).rgb/max(textureLod(sA,vec2(.5),12.).rgb,vec3(.01)),vec3(1.35));lc*=mix(vec3(1.),e2,.75);for(int i=0;i<2;i++){vec2 q2=p*(i==0?13.:21.)+float(i)*5.3,c2=floor(q2),f2=fract(q2)-.5;float h2=h21(c2);if(h2>.45){float an=h2*41.;vec2 r2=vec2(f2.x*cos(an)-f2.y*sin(an),f2.x*sin(an)+f2.y*cos(an));float in2=smoothstep(.02,-.05,length(r2*vec2(1.,2.3))-.36);lc=mix(lc,mix(vec3(.150,.075,.026),mix(vec3(.20,.115,.034),vec3(.075,.038,.020),fract(h2*57.)),fract(h2*23.))*(.7+.7*r2.x+.3*fract(h2*91.)),in2*nl2*.85);}}}al=mix(al,lc,lt*(.55+.4*smoothstep(.3,.6,m3)));}
 int k=int(texture2D(cropT,(p-cropR.xy)*cropR.zw).r*255.+.5);if(k>0&&rk<.5){float ns=k>15?1.:0.;k=k-(k/16)*16;float t=ns>.5?p.x:p.y,o=ns>.5?p.y:p.x,sgn=1.;vec3 c1=al;float pt=.8,am=0.;
  if(k==1){pt=.42;c1=mix(vec3(.46,.31,.10),vec3(.62,.45,.17),m3)*(.82+.3*vm(vec3(p*vec2(9.,9.),1.)));float tr=min(abs(fract(t/12.)-.42),abs(fract(t/12.)-.56))*12.;c1=mix(vec3(.16,.115,.06),c1,smoothstep(.18,.42,tr));am=.5;}
  else if(k==2){pt=.6;c1=mix(vec3(.62,.50,.035),vec3(.36,.38,.05),smoothstep(.42,.8,vm(vec3(p*2.7,3.))+.2*m3));float tr=min(abs(fract(t/12.)-.42),abs(fract(t/12.)-.56))*12.;c1=mix(vec3(.10,.13,.035),c1,smoothstep(.18,.42,tr));am=.4;}
  else if(k==3){pt=.75;c1=mix(vec3(.105,.066,.038),vec3(.175,.115,.068),m3)*(.75+.5*vm(vec3(p*7.,1.)));am=1.5;}
  else if(k==5){pt=.85;float r=abs(fract(t/pt)-.5)*2.;c1=mix(vec3(.12,.075,.042),mix(vec3(.07,.16,.045),vec3(.14,.24,.07),h21(vec2(floor(t/3.4),7.)))*(.7+.6*vm(vec3(p*5.,1.))),smoothstep(.75,.45,r)*mix(1.,.6,smoothstep(.2,.7,fwidth(t/pt))));am=1.;}
  else if(k==6){pt=2.4;c1=mix(al,vec3(.17,.12,.07),.6*smoothstep(.7,.3,abs(fract(t/pt)-.5)*2.));am=.3;}
  else if(k==9){pt=9.;c1=dt*vec3(.090,.200,.040)*(.86+.28*step(.5,fract(t/pt)));am=0.;}
  else if(k==4){pt=6.;c1=dt*vec3(.150,.205,.055)*(.90+.2*step(.5,fract(t/pt)));am=0.;}
  float fw=smoothstep(.55,.12,fwidth(t/pt));float sl=sin(t/pt*6.2832)*am*fw;al=c1*(1.-.30*min(am,1.)*fw*(.5+.5*cos(t/pt*6.2832)));s=s*.5+(ns>.5?vec2(sl,0.):vec2(0.,sl))*.4;ro=.9;ao=mix(ao,1.,.5);}
 // bare earth
 if(so>.01){vec4 c=textureGrad(sA,p*.4,dx*.4,dy*.4),e=textureGrad(sB,p*.4,dx*.4,dy*.4);float f=smoothstep(-.12,.12,so-.5+(e.a-hB)*.35+(so-.5)*.8);al=mix(al,c.rgb*(.75+.5*m2),f);ro=mix(ro,c.a,f);s=mix(s,e.xy*2.-1.,f);ao=mix(ao,e.z,f);}
 vec3 n=normalize(vec3(s.x,0.,s.y)+g*sqrt(max(0.,1.-dot(s,s))));
 if(sa>.01){float wv=dot(p,vec2(.93,.36))+vm(vec3(p*.35,2.))*3.2,rp=sin(wv*7.)*smoothstep(38.,8.,dn)*(1.-smoothstep(.2,.5,st));vec3 sc=mix(vec3(.56,.43,.255),vec3(.68,.55,.36),m2)*(.86+.2*m3)*(.95+.1*h21(floor(p*90.)));float wl=vP.x>470.?smoothstep(-3.0,-4.1,vP.y+(m3-.5)*.5):smoothstep(-2.6,-3.6,vP.y);sc*=mix(1.,.52,wl);al=mix(al,sc,sa);ro=mix(ro,mix(.93,.24,wl),sa);n=normalize(mix(n,normalize(g+vec3(.93,0.,.36)*rp*.13*(1.-wl)),sa));ao=mix(ao,1.,sa);
  float wrk=smoothstep(.35,.0,abs(vP.y+3.25+(m2-.5)*.7+(m3-.5)*.4))*step(470.,vP.x);al=mix(al,vec3(.055,.05,.03),sa*wrk*smoothstep(.45,.7,vm(vec3(p*3.3,8.))));}
 if(rk>.01){vec2 rx=abs(g.x)>abs(g.z)?vec2(vP.z,vP.y):vec2(vP.x,vP.y);if(st<.22)rx=p;vec3 dX=dFdx(vP),dY=dFdy(vP);vec2 rdx=abs(g.x)>abs(g.z)?dX.zy:dX.xy,rdy=abs(g.x)>abs(g.z)?dY.zy:dY.xy;if(st<.22){rdx=dx;rdy=dy;}vec4 c=textureGrad(rA,rx*.21,rdx*.21,rdy*.21),e=textureGrad(rB,rx*.21,rdx*.21,rdy*.21);vec3 c2=textureGrad(rA,rx*.047,rdx*.047,rdy*.047).rgb;float f=smoothstep(-.16,.16,rk-.5+(e.a-.5)*.45+(rk-.5)*.9);vec3 rc=c.rgb*mix(vec3(.86),c2*2.6,.55);rc=mix(rc,rc*vec3(.78,.86,.62),smoothstep(.5,.75,m3)*smoothstep(.5,.2,st));al=mix(al,rc,f);ro=mix(ro,c.a,f);vec2 rs=(e.xy*2.-1.);vec3 rn=st<.22?normalize(g+vec3(rs.x,0.,rs.y)):normalize(g+(abs(g.x)>abs(g.z)?vec3(0.,rs.y,rs.x):vec3(rs.x,rs.y,0.))*.9);n=normalize(mix(n,rn,f));ao=mix(ao,mix(1.,e.z,.85),f);}
 n=normalize(mix(n,g,smoothstep(40.,160.,dn)*(1.-rk*.7)));
 vec2 wt=wetAt(vP,g);if(wt.x>0.){al*=mix(1.,.62,wt.x);ro=mix(ro,min(ro,.5),wt.x*.6);wt.y*=max(so,.25);al*=1.-.3*wt.y;ro=mix(ro,.06,wt.y);n=normalize(mix(n,g,wt.y*.95));}
 vec3 c=shade(vP,n,g,V,al,clamp(ro,.08,1.),0.,ao);
 // low sun through blades of grass
 {float gr=(1.-rk)*(1.-sa)*(1.-so);if(gr>.05)c+=al*vec3(1.1,1.1,.5)*sunCol*pow(max(dot(V,sunDir),0.),4.)*.10*gr*lampS(vP,g).a*cldS(vP);}
 gl_FragColor=vec4(haze(c,vP),1.);}`,
/* clear glass: only its reflection is drawn */
/* water that's in the air, and smoke. dat.x: 0 falling (uv metres across and down; seed, how wide, how far), 1 hanging about, 2 thrown up every dat.w seconds, 3 smoke (dat.w how thick) */
fa:`void main(){vec3 V=normalize(vP-cameraPosition);float k=vD.x,a=0.,l=1.,s=vD.y;vec2 p=vU;
 if(k<.5){float q=sqrt(p.y+3.),e=p.x/vD.z,far=smoothstep(60.,900.,length(vP-cameraPosition));float n=vm(vec3(p.x*.9+s,q*3.1-tm*3.4,s)),f=vm(vec3(p.x*4.2,q*6.5-tm*7.4,s+9.)),b=vm(vec3(p.x*.28+s*3.,q*1.2-tm*1.3,4.));float v=p.y/max(vD.w,1.);a=smoothstep(.16+.30*v,.60+.16*v,mix(n*.55+f*.45,.56,far*.6)+.30*(1.-v)*b+.06)*smoothstep(0.,.10,e+.05*(n-.5))*smoothstep(1.,.90,e+.05*(f-.5));l=mix(.62,1.08,f)*mix(.85,1.,b);a*=.94;}
 else if(k<1.5){vec2 c=p*2.-1.;float r=length(c*vec2(1.,1.1));float n=vm(vec3(p*3.1+vec2(s,-tm*.22),tm*.18+s))*.6+vm(vec3(p*7.3+vec2(s,-tm*.5),tm*.3))*.4;a=smoothstep(1.,.15,r)*smoothstep(.22,.75,n)*.62*smoothstep(0.,.12,p.y+.05);}
 else if(k<2.5){float T=max(vD.w,2.),c=fract(tm/T+s*7.31),d=c*T,up=1.-exp(-d*1.9),ht=up*smoothstep(1.,.30,c)*(.86+.14*sin(d*9.));float x=abs(p.x*2.-1.),w=.10+.62*p.y*p.y+.10*c;float n=vm(vec3(p.x*6.,p.y*5.-tm*4.5,s*9.)),f=vm(vec3(p.x*15.,p.y*12.-tm*9.,s*9.+3.));a=smoothstep(w,w*.25,x+(n-.5)*.24)*smoothstep(ht,ht*.72-.02,p.y+(f-.5)*.12)*smoothstep(.2,.55,n*.5+f*.5+.16);a=max(a,smoothstep(.95,.1,length(vec2((p.x*2.-1.)*(1.1-.4*p.y),p.y*1.6-.5-.4*c)))*smoothstep(.3,.8,vm(vec3(p*4.+vec2(-tm*.1,-tm*.5),s)))*.45*smoothstep(0.,.12,c)*smoothstep(1.,.4,c));}
 else{float w=.10+.34*pow(p.y,.8),x=abs(p.x*2.-1.-.5*p.y*p.y*.5)/w*.5;float n=vm(vec3(p.x*4.-s,p.y*6.-tm*.16,tm*.05+s))*.6+vm(vec3(p.x*10.,p.y*14.-tm*.3,tm*.08))*.4;a=smoothstep(1.,.2,x+(n-.5)*.9)*smoothstep(.25,.7,n+.22*(1.-p.y))*smoothstep(1.,.35,p.y)*smoothstep(0.,.03,p.y)*.85*min(vD.w,1.);l=.55+.75*n;}
 if(a<.012)discard;vec3 g=vec3(0.,1.,0.);vec4 L=lampS(vP,g);float su=sunAll(vP,g);vec3 c=vC.rgb*((shC[0]+shC[1])*.86+sunCol*su*(.30+.55*max(sunDir.y,0.)+.9*pow(max(dot(V,sunDir),0.),6.))+L.rgb*.7)*.3183*1.12*l;gl_FragColor=vec4(haze(c,vP),a);}`,
/* rock that hasn't set. uv metres; dat.x 1 if it's going somewhere, dat.y how hot */
lv:`void main(){vec2 p=vU+vec2(0.,-tm*.35*vD.x)+vD.z;float n=vm(vec3(p*.23,tm*.03))*.55+vm(vec3(p*.71+3.,tm*.05))*.3+vm(vec3(p*2.3,tm*.07))*.15;vec2 i=floor(p*.34),f=fract(p*.34);float d1=9.,d2=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),o=.5+.42*sin(6.28*h21(i+g)+vec2(0.,1.7)+tm*.12);float d=length(g+o-f);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}float cr=smoothstep(.16,.0,d2-d1),h=clamp(vD.y*(cr*1.1+smoothstep(.52,.72,n)*.9)+.05,0.,1.4);vec3 V=normalize(vP-cameraPosition),g=normalize(vN);vec3 c=shade(vP,g,g,V,vec3(.028,.024,.022)*(.6+n),.55,0.,1.);c+=vec3(1.,.20*h+.03,.016*h*h)*h*h*(4.2+3.*(1.-day));gl_FragColor=vec4(haze(c,vP),1.);}`,
/* a beam of light in the air: bright down the middle, nothing by day */
bm:`void main(){float e=sin(vU.x*3.1416);gl_FragColor=vec4(vC.rgb*vU.y*e*e*(.5+.5*rainC)*.55*(1.-smoothstep(.15,.5,day)),1.);}`,
gl:`void main(){vec3 V=normalize(vP-cameraPosition),g=normalize(vN);if(dot(g,V)>0.)g=-g;float nv=max(dot(g,-V),0.),F=.05+.95*pow(1.-nv,5.);vec4 L=lampS(vP,g);vec3 R=reflect(V,g),c=envR(R,vP,L.rgb)*(.35+.65*L.a);float su=sunAll(vP,g);vec3 s=sunCol*min(ggx(g,-V,sunDir,.12),8.)*su*.3;float a=clamp(F*.9+.08*vC.a,0.,.9);c=(c*F+s+vC.rgb*.05*(skyC*.3+L.rgb))/a;gl_FragColor=vec4(haze(c,vP),a);}`,
/* walls of buildings. uv counts windows across and storeys up; dat = style, seed, size of one of those cells in metres */
fc:`uniform sampler2D bA,bB,cA,cB;${BEND}
float cv(float f,float a,float b,float w){return mix(clamp((f-a)/w+.5,0.,1.)*clamp((b-f)/w+.5,0.,1.),b-a,smoothstep(.45,1.2,w));}
/* op: the hole (left, bottom, right, top) as a share of the cell. fr: how deep it's set, frame width, bars across, bars up.
   wl: wall (0 brick 1 render 2 stone 3 metal panel 4 corrugated 5 boards 6 glass spandrel 7 concrete 8 mud), who's inside (0 home 1 office 2 works), rooms per light, dressing (1 sill+lintel 2 surround 3 slab edge) */
void sty(int s,out vec4 op,out vec4 fr,out vec4 wl){
 if(s==0){op=vec4(.03,.17,.97,.985);fr=vec4(.04,.035,1.,1.);wl=vec4(6.,1.,4.,0.);}
 else if(s==1){op=vec4(.27,.2,.73,.82);fr=vec4(.22,.06,2.,2.);wl=vec4(2.,0.,1.,2.);}
 else if(s==2){op=vec4(.29,.2,.71,.8);fr=vec4(.13,.06,2.,2.);wl=vec4(0.,0.,1.,1.);}
 else if(s==3){op=vec4(.3,.18,.7,.82);fr=vec4(.12,.06,2.,2.);wl=vec4(1.,0.,1.,2.);}
 else if(s==4){op=vec4(.0,.32,1.,.84);fr=vec4(.12,.05,2.,1.);wl=vec4(7.,1.,3.,3.);}
 else if(s==5){op=vec4(.1,.3,.9,.86);fr=vec4(.1,.06,3.,1.);wl=vec4(7.,0.,1.,3.);}
 else if(s==6){op=vec4(.2,.08,.62,.88);fr=vec4(.2,.05,1.,1.);wl=vec4(0.,0.,1.,0.);}
 else if(s==7){op=vec4(.14,.2,.86,.84);fr=vec4(.24,.04,5.,5.);wl=vec4(0.,2.,2.,1.);}
 else if(s==8){op=vec4(2.,2.,3.,3.);fr=vec4(.1,.05,1.,1.);wl=vec4(4.,2.,1.,0.);}
 else if(s==9){op=vec4(.2,.1,.8,.94);fr=vec4(.3,.04,1.,1.);wl=vec4(3.,1.,4.,0.);}
 else if(s==10){op=vec4(.06,.06,.94,.9);fr=vec4(.12,.05,2.,1.);wl=vec4(1.,0.,2.,0.);}
 else if(s==11){op=vec4(2.,2.,3.,3.);fr=vec4(.1,.05,1.,1.);wl=vec4(0.,0.,1.,0.);}
 else if(s==12){op=vec4(2.,2.,3.,3.);fr=vec4(.1,.05,1.,1.);wl=vec4(7.,0.,1.,0.);}
 else if(s==13){op=vec4(2.,2.,3.,3.);fr=vec4(.1,.05,1.,1.);wl=vec4(1.,0.,1.,0.);}
 else if(s==14){op=vec4(.24,.16,.76,.86);fr=vec4(.16,.05,1.,2.);wl=vec4(7.,1.,3.,0.);}
 else if(s==15){op=vec4(.12,.62,.88,.86);fr=vec4(.1,.05,4.,1.);wl=vec4(4.,2.,3.,0.);}
 else if(s==17){op=vec4(.35,.38,.65,.74);fr=vec4(.36,.07,2.,2.);wl=vec4(8.,0.,1.,0.);}
 else if(s==18){op=vec4(.33,.24,.67,.8);fr=vec4(.24,.06,2.,2.);wl=vec4(1.,0.,1.,2.);}
 else if(s==19){op=vec4(2.,2.,3.,3.);fr=vec4(.1,.05,1.,1.);wl=vec4(8.,0.,1.,0.);}
 else{op=vec4(2.,2.,3.,3.);fr=vec4(.1,.05,1.,1.);wl=vec4(2.,0.,1.,0.);}}
/* a room behind a window, found by following your line of sight in: walls, floor, a lamp, a few shapes of furniture */
vec3 room(vec3 ro,vec3 d,vec3 B,vec2 id,float use,float on,vec3 lc,vec3 dayE){vec3 dd=d+vec3(1e-4);float tx=((dd.x>0.?B.x:0.)-ro.x)/dd.x,ty=((dd.y>0.?B.y:0.)-ro.y)/dd.y,tz=B.z/dd.z,t=min(tx,min(ty,tz));vec3 h=ro+dd*t;float r1=h21(id+1.7),r2=h21(id+8.3),r3=h21(id+21.);
 vec3 pal=use>.5?mix(vec3(.62,.63,.62),vec3(.50,.55,.60),r1):r1<.3?vec3(.66,.58,.46):r1<.55?vec3(.52,.58,.52):r1<.75?vec3(.60,.46,.42):vec3(.68,.66,.62);vec3 c;vec3 n;
 if(t==ty){if(dd.y>0.){c=vec3(.7);n=vec3(0.,-1.,0.);if(use>.5){vec2 q=fract(h.xz/vec2(1.8,2.4));c+=on*lc*2.6*step(.2,q.x)*step(q.x,.8)*step(.4,q.y)*step(q.y,.6);}}else{c=use>.5?vec3(.24,.26,.30):mix(vec3(.30,.19,.11),vec3(.36,.30,.27),r2);n=vec3(0.,1.,0.);}}
 else if(t==tx){c=pal*.9;n=vec3(-sign(dd.x),0.,0.);float pc=step(.3,fract(h.z*.6+r2))*step(fract(h.z*.6+r2),.62)*step(1.25,h.y)*step(h.y,2.05);c=mix(c,mix(vec3(.12,.2,.3),vec3(.6,.3,.2),r3),pc*step(.4,r2));}
 else{c=pal;n=vec3(0.,0.,-1.);float dr=step(r2*(B.x-1.),h.x)*step(h.x,r2*(B.x-1.)+.85)*step(h.y,2.05);c=mix(c,use>.5?vec3(.33,.25,.18):vec3(.72,.7,.66),dr);if(use<.5&&r3>.45){float sx=h.x-r3*B.x*.5;float bk=step(0.,sx)*step(sx,1.1)*step(h.y,2.);c=mix(c,mix(vec3(.2,.13,.08),vec3(h21(floor(h.xy*vec2(22.,3.2))+id),h21(floor(h.xy*vec2(22.,3.2))+id+3.),.4)*.6,step(.12,fract(h.y*3.2))),bk*(1.-dr));}}
 vec3 lp=vec3(B.x*.5,B.y-(use>.5?.15:.55),B.z*.5),ld=lp-h;float l2=dot(ld,ld);float li=(.35+.65*max(dot(n,normalize(ld)),0.))/(1.+l2*(use>.5?.05:.16));
 vec3 L=lc*on*li*(use>.5?1.25:1.5)+dayE*.16*exp(-h.z*.45);c*=L;
 // one layer of things standing about, halfway in
 float zf=B.z*(.3+.25*r2);vec3 f=ro+dd*(zf/dd.z);if(zf/dd.z<t&&f.y>0.&&f.x>0.&&f.x<B.x){float k=0.;vec3 fc=vec3(.1);if(use>.5){float q=fract(f.x/1.6),i=floor(f.x/1.6);k=step(f.y,.74)*step(.68,f.y)+step(.12,q)*step(q,.16)*step(f.y,.74);float mo=step(.3,q)*step(q,.72)*step(.86,f.y)*step(f.y,1.22);k=max(k,mo);fc=mix(vec3(.16),vec3(.35,.55,.75)*(.8+.6*h21(vec2(i,id.y)))*on*2.2,mo*step(.5,h21(id+i)));float pe=step(.93,h21(id+i*3.1))*max(step(length(vec2((f.x-(i+.5)*1.6),f.y-1.62)),.12),step(abs(f.x-(i+.5)*1.6),.21)*step(f.y,1.48));k=max(k,pe);fc=mix(fc,vec3(.12,.12,.16),pe);}
  else{float x=f.x-B.x*.5+(r1-.5);k=step(abs(x),.95)*step(f.y,.42)+step(abs(x),1.05)*step(f.y,.8)*step(.3,r3);fc=mix(vec3(.28,.17,.14),vec3(.18,.24,.28),r2);float la=step(abs(f.x-.5),.02)*step(f.y,1.4)+step(abs(f.x-.5),.17-.1*(f.y-1.4))*step(1.4,f.y)*step(f.y,1.75);if(r2>.5){k=max(k,la);fc=mix(fc,lc*on*1.6+.05,step(1.4,f.y));}float pe=step(.9,r3)*max(step(length(vec2(f.x-B.x*.7,f.y-1.6)),.12),step(abs(f.x-B.x*.7),.2)*step(f.y,1.46));k=max(k,pe);fc=mix(fc,vec3(.14,.11,.12),pe);}
  if(k>.5)c=fc*(lc*on*.55+dayE*.12*exp(-zf*.45)+.015);}
 return c;}
/* shop windows. Your line of sight is followed in: walls, floor and ceiling, then three sheets of things standing about.
   kind: 0 clothes 1 food 2 gadgets 3 books 4 lobby 5 bar 6 cafe 7 barber 8 launderette 9 chemist 10 flowers and veg 11 cars 12 gym */
float who(vec2 p){float b=0.,tw=p.y>1.2?sqrt(max(0.,1.-pow((p.y-1.2)/.27,2.)))*.23:.17+.06*smoothstep(.9,1.2,p.y);if(p.y<1.47&&p.y>0.&&abs(p.x)<tw&&!(p.y<.8&&abs(p.x)<.018))b=1.;if(length((p-vec2(0.,1.60))*vec2(9.4,7.4))<1.)b=2.;if(length((p-vec2(0.,1.655))*vec2(8.3,8.8))<1.&&p.y>1.635)b=3.;return b;}
vec3 dye(float g);vec3 whoC(float b,vec2 id){float g=h21(id+31.);return b>2.5?mix(vec3(.05,.035,.03),vec3(.34,.20,.09),g*g):b>1.5?mix(vec3(.62,.42,.31),vec3(.20,.12,.08),h21(id+47.)):dye(h21(id+3.));}
vec3 dye(float g){float i=floor(fract(g)*10.);vec3 c=i<1.?vec3(.055,.08,.17):i<2.?vec3(.62,.57,.47):i<3.?vec3(.42,.14,.07):i<4.?vec3(.17,.20,.10):i<5.?vec3(.07,.07,.075):i<6.?vec3(.52,.34,.09):i<7.?vec3(.26,.05,.08):i<8.?vec3(.18,.26,.33):i<9.?vec3(.70,.68,.63):vec3(.33,.22,.14);return c*(.75+.5*fract(g*97.));}
vec3 goods(int K,vec2 s,float sd,vec3 tint,vec3 wc){vec2 i=floor(s),f=fract(s);float g=h21(i+sd),g2=h21(i+sd+7.),m;vec3 pc;
 if(K==1){pc=mix(vec3(.50,.25,.08),vec3(.70,.48,.22),g);if(g2>.8)pc=vec3(.34,.16,.07);m=step(length((f-vec2(.5,.24))/vec2(.42,.30)),1.)+step(f.y,.10)*.0;}
 else if(K==2){pc=mix(vec3(.05),vec3(.16),g);m=step(.12,f.x)*step(f.x,.88)*step(f.y,.62);pc+=vec3(.15,.45,.75)*(.5+g)*step(.2,f.x)*step(f.x,.8)*step(.1,f.y)*step(f.y,.52)*step(.35,g2);}
 else if(K==3){pc=dye(g);m=step(.06,f.x)*step(f.x,.94)*step(f.y,.60+.26*g2);pc*=.75+.5*step(.45,f.y)*step(f.y,.55);}
 else if(K==5){pc=mix(vec3(.45,.20,.05),vec3(.07,.28,.14),g);if(g2>.75)pc=vec3(.55,.52,.42);float w=f.y>.55?.13:.33;m=step(abs(f.x-.5),w)*step(f.y,.80);pc+=pc*2.*step(abs(f.x-.38),.05);}
 else{pc=mix(vec3(.72),dye(g)*1.3,.62);m=step(.08,f.x)*step(f.x,.92)*step(f.y,.42+.4*g2);pc=mix(pc,vec3(.9),step(.3,f.y)*step(f.y,.42)*.7);}
 vec3 bg=wc*.42;return mix(mix(bg,wc*.9,step(.93,f.y)),pc,clamp(m,0.,1.)*step(f.y,.93));}
/* a car seen from the side: 0 nothing 1 paint 2 glass 3 tyre 4 wheel 5 lamp */
float auto_(vec2 p){float w=min(length(p-vec2(-1.28,.33)),length(p-vec2(1.32,.33)));if(w<.20)return 4.;if(w<.33)return 3.;float x=p.x,y=p.y,t=.86-.10*smoothstep(.5,2.1,x)-.03*smoothstep(-1.2,-2.1,x),c=min(1.42,min(1.42-(x-.10)*1.1*step(.10,x),1.42-(-x-.85)*1.25*step(.85,-x)));if(abs(x)<2.12&&y>.20&&y<t)return abs(x)>1.94&&y>.52&&y<.68?5.:1.;if(y>=t&&y<c)return y>c-.07||abs(x+.38)<.045||y<t+.03?1.:2.;return 0.;}
vec3 shop(vec3 ro,vec3 d,vec3 B,float k,float sd,float on,vec3 tint,vec3 dayE){int K=int(k+.5);vec3 dd=d+vec3(1e-4);float tx=((dd.x>0.?B.x:0.)-ro.x)/dd.x,ty=((dd.y>0.?B.y:0.)-ro.y)/dd.y,tz=B.z/dd.z,t=min(tx,min(ty,tz));vec3 h=ro+dd*t,c,em=vec3(0.);
 float r1=h21(vec2(sd,3.)),r2=h21(vec2(sd,11.)),r3=h21(vec2(sd,23.)),lm=on*mix(1.,.40,day);
 vec3 lc=K==2||K==8||K==9?vec3(.84,.93,1.):K==5?vec3(1.,.54,.27):mix(vec3(1.,.74,.46),vec3(1.,.88,.68),r1);
 vec3 bs=r1<.25?vec3(.74,.70,.63):r1<.5?vec3(.44,.54,.50):r1<.72?vec3(.62,.46,.37):vec3(.36,.42,.53),wc=mix(bs,tint,K==4?.22:.38);if(K==5)wc*=.42;if(K==9)wc=mix(vec3(.80,.82,.82),tint,.12);
 if(t==ty){if(dd.y>0.){c=wc*.35+.22;if(K==4){vec2 q=fract(h.xz/vec2(2.6,1.7));em=lc*lm*2.6*step(.1,q.x)*step(q.x,.9)*step(.44,q.y)*step(q.y,.56);c*=.8+.2*step(.03,q.x)*step(.05,q.y);}else{vec2 q=fract(h.xz/vec2(1.35,1.5))-.5;em=lc*lm*3.6*smoothstep(.10,.055,length(q))*step(float(K==5||K==6),.5);if(K==5||K==6)c*=.45;}}
  else{if(K==0||K==3||K==5){float b=floor(h.x/.15);c=mix(vec3(.40,.25,.14),vec3(.22,.13,.075),h21(vec2(b,floor(h.z/1.3+h21(vec2(b,2.))*3.))));}
   else if(K==4){vec2 q=h.xz/.95;c=mix(vec3(.58,.55,.50),vec3(.40,.38,.37),h21(floor(q)+sd)*.7);c*=1.-.3*step(.975,max(fract(q.x),fract(q.y)));}
   else if(K==6||K==7){vec2 q=floor(h.xz/.34);c=mix(vec3(.62,.60,.55),mix(vec3(.09),tint*.42,step(.5,r2)),mod(q.x+q.y,2.));}
   else c=vec3(.50,.50,.49)*(1.-.18*step(.97,max(fract(h.x/.6),fract(h.z/.6))));
   vec2 q=vec2(fract(h.x/1.35)-.5,fract(h.z/1.5)-.5);c+=.10*lm*smoothstep(.34,.0,length(q));}}
 else{bool bk=t==tz;float u=bk?h.x:h.z,y=h.y;c=wc*(bk?1.:.86);
  if(K<=3||K==5||K==9){float cw=K==0?.30:K==1?.25:K==2?.34:K==3?.058:K==5?.115:.15,ch=K==5?.38:K==9?.30:.41;
   if(K==0){if(y>.75&&y<2.05){float i=floor(u/.085),g=h21(vec2(i,sd)),top=1.78+.05*sin(fract(u/.085)*3.14);vec3 pc=mix(tint*.5,dye(h21(vec2(floor(i/3.),sd+4.))+g*.004),.75);if(y<top&&y>.82+.5*h21(vec2(floor(i/7.),sd)))c=pc*(.65+.5*sin(fract(u/.085)*3.14));else c*=.72;if(abs(y-1.84)<.02)c=vec3(.55);}else if(y>2.05&&y<2.4)c=mix(c,goods(9,vec2(u/.42,(y-2.05)/.35),sd,tint,wc),.9);}
   else if(y>.28&&y<2.42){c=goods(K,vec2(u/cw,(y-.28)/ch),sd,tint,K==3||K==5?vec3(.30,.18,.10):wc);if(fract(u/1.25)>.965)c=K==3||K==5?vec3(.22,.13,.07):wc*.7;if(K==9||K==5||K==2)em=lc*lm*.30*step(.86,fract((y-.28)/ch))*step(fract((y-.28)/ch),.93);}}
  else if(K==4){float s=fract(u/.11);bool mid=bk&&abs(u-B.x*.5)<min(2.6,B.x*.34);if(mid){c=mix(vec3(.34,.21,.12),vec3(.17,.10,.06),step(.62,s));float hz=smoothstep(.55,.0,abs(y-B.y+.75));em=lc*lm*.42*hz*c*3.;if(abs(y-2.05)<.17&&abs(u-B.x*.5)<.95)em+=mix(vec3(.9),tint,.35)*lm*.9*step(.30,n21(vec2(u*17.,y*6.)));}
   else{float q=fract(u/2.1+r2),i=floor(u/2.1+r2);if(q>.2&&q<.72&&y>1.15&&y<2.15){bool ed=q<.225||q>.695||y<1.20||y>2.10;vec2 a=vec2((q-.2)*4.,(y-1.15)*2.);float g=h21(vec2(i,sd));c=ed?vec3(.12,.09,.07):mix(mix(vec3(.75,.35,.25),vec3(.2,.35,.55),g),mix(vec3(.9,.8,.5),vec3(.15,.3,.25),g),step(.5+.35*sin(a.x*2.+g*9.),a.y));em+=c*lc*lm*.35;}else c*=1.+.5*smoothstep(B.y-1.5,B.y,y)*exp(-pow((fract(u/1.4)-.5)*4.,2.));if(y<.95)c*=.62;if(abs(y-.95)<.03)c=vec3(.3,.2,.13);}}
  else if(K==6){if(y<1.25&&y>.0&&bk){vec2 q=vec2(u/.2+.5*mod(floor(y/.1),2.),y/.1);c=mix(vec3(.72),tint,.45)*(step(.05,fract(q.x))*step(.08,fract(q.y))*.35+.65);}if(bk&&y>1.55&&y<2.45){float q=fract(u/2.2);if(q>.06&&q<.94){c=vec3(.045,.05,.05);float ln=step(.5,fract((y-1.55)/.13))*step(.14,q)*step(q,.42+.3*h21(vec2(floor((y-1.55)/.13),floor(u/2.2)+sd)));ln+=step(2.27,y)*step(y,2.36)*step(.3,q)*step(q,.7)*1.4;ln*=step(.25,h21(floor(vec2(u*24.,(y-1.55)/.13))));c+=vec3(.62,.60,.52)*ln;}else c=vec3(.25,.15,.09);}else if(!bk){float q=fract(u/1.9+r3);if(q>.3&&q<.7&&y>1.2&&y<1.95)c=mix(vec3(.12,.1,.08),mix(tint,vec3(.85,.7,.45),h21(vec2(floor(u/1.9),y>1.6?1.:2.))),step(.33,q)*step(q,.67)*step(1.25,y)*step(y,1.9));}}
  else if(K==7){float q=fract(u/1.45)-.5;vec2 a=vec2(abs(q*1.45),y-1.55);float e=max(a.x-.42,abs(a.y)-.56);if(e<0.){c=mix(vec3(.30,.36,.40),lc*.75,.3+.4*n21(vec2(u*2.,y*1.6)))*(.4+lm);}else if(e<.075){em=lc*lm*2.2*step(length(fract(vec2(u,y)/.16)-.5),.27);c=vec3(.6);}if(y<.86&&y>.78)c=vec3(.55,.52,.48);if(y>.86&&y<1.0){float i=floor(u/.09);c=mix(c,dye(h21(vec2(i,1.))),step(.45,h21(vec2(i,sd)))*step(.2,fract(u/.09)));}}
  else if(K==8){if(y>.12&&y<2.02){vec2 q=vec2(u/.72,(y-.12)/.95),i=floor(q),f=fract(q)-.5;f*=vec2(.72,.95);c=vec3(.74,.76,.78);float r=length(f+vec2(0.,.07));if(r<.25)c=vec3(.42,.45,.48);if(r<.205){float sp=n21(f*9.+tm*vec2(sin(i.x+tm),cos(i.y*3.+tm))*.6+i*5.);c=mix(vec3(.05,.07,.10),dye(h21(i+2.)),step(.45,h21(i+sd))*smoothstep(.35,.65,sp));c+=.12*step(.1,f.x)*step(f.y,.0);}if(f.y>.30){c=vec3(.88);if(f.x>.1&&f.x<.26&&f.y>.35)em=vec3(.2,.9,.5)*lm*.5;}if(max(abs(f.x)-.345,abs(f.y)-.46)>0.)c*=.45;}}
  else if(K==10){if(y<2.3){float ti=fract(y/.56),i=floor(u/.42),j=floor(y/.56),g=h21(vec2(i,j)+sd),n=n21(vec2(u*17.,y*17.)+g*9.);c=wc*.4;if(ti<.10)c=vec3(.30,.19,.10);else if(ti<.34&&abs(fract(u/.42)-.5)<.38)c=g<.5?vec3(.36,.17,.09):vec3(.30,.33,.33);else if(length(vec2((fract(u/.42)-.5)*.9,(ti-.56)*.8))+n*.22<.46){c=vec3(.07,.15,.05)*(.6+n);if(n>.60&&g>.3)c=g<.5?vec3(.70,.60,.52):g<.68?vec3(.62,.22,.26):g<.84?vec3(.66,.43,.09):vec3(.40,.27,.50);}}}
  else if(K==11){c=mix(vec3(.62,.64,.66),tint,.1);if(bk){float q=fract(u/6.);if(q>.12&&q<.88&&y>1.5&&y<3.2){float n=n21(vec2(u*.7,y*1.3)+sd);c=mix(vec3(.05,.10,.17),vec3(.16,.30,.42),n);em=c*lm*1.2;if(abs(y-2.1)<.10&&q>.2&&q<.6)em+=vec3(.75)*lm*step(.3,n21(vec2(u*11.,1.)));}}if(abs(y-.5)<.05)c=vec3(.12,.23,.36);}
  else if(K==12){c=vec3(.13,.13,.14);float q=fract(u/2.4);if(y>.35&&y<2.5&&q>.02&&q<.98){c=mix(vec3(.20,.22,.24),vec3(.34,.36,.38),n21(vec2(u*1.3,y*.8)));c+=.1*step(.9,n21(vec2(u*.6+y*.5,1.)));}if(y>2.7&&y<2.9)em=vec3(1.,.30,.12)*lm*.9;}
  c*=1.-.45*step(y,.11);}
 float cr=min(min(h.y,B.y-h.y),min(h.z+.4,B.z-h.z));c*=.68+.32*smoothstep(0.,.45,t==ty?min(h.x,min(B.x-h.x,B.z-h.z)):min(h.y,B.y-h.y));
 vec3 L=lc*lm*(.95/(1.+h.z*.05))+dayE*.20*exp(-h.z*.32);c=c*L+em;
 // the counter, and somebody behind it
 {float z=B.z*.64;vec3 f=ro+dd*(z/dd.z);if(z/dd.z<t&&f.y>0.&&K!=8&&K!=7&&K<11){float w0=K==4?B.x*.5-1.3:B.x*.14,w1=K==4?B.x*.5+1.3:B.x*.76;if(f.x>w0-.3&&f.x<w1+.3){float px=f.x-mix(w0,w1,.3+.4*r2),b=on>.4?who(vec2(px,f.y)):0.;if(f.x>w0&&f.x<w1&&f.y<1.04){c=mix(vec3(.26,.16,.10),tint*.62,.55)*(f.y>.97?1.8:.75+.25*step(.12,fract(f.x/.55)))*L;if(K==1&&f.y>.42&&f.y<.94)c=mix(goods(1,vec2(f.x/.24,(f.y-.42)/.26),sd,tint,vec3(.8)),vec3(1.),.05)*lc*lm*1.5;if(K==4)c+=lc*lm*.5*smoothstep(.07,.0,abs(f.y-.14));}
    else if(b>.5)c=whoC(b,vec2(sd,2.))*(L+.02);else if(K==1&&f.y<1.42&&f.x>w1-.5&&f.x<w1-.1)c=vec3(.10,.10,.12)*L;else if(K==6&&f.y<1.48&&f.x>w1-1.1&&f.x<w1-.35)c=mix(vec3(.62,.60,.58),vec3(.15),step(.6,fract(f.y*4.)))*L;}}}
 // a sheet of furniture halfway in
 {float z=B.z*.36;vec3 f=ro+dd*(z/dd.z);if(z/dd.z<t&&f.y>0.&&f.x>.15&&f.x<B.x-.15){float m=0.;vec3 pc=vec3(.2);vec3 L2=lc*lm*.95+dayE*.10;
   if(K==6||K==5){float q=f.x/1.75+r3,i=floor(q),x=(fract(q)-.5)*1.75,g=h21(vec2(i,sd));m=step(abs(x),.40)*step(.70,f.y)*step(f.y,.745)+step(abs(x),.03)*step(f.y,.7)+step(abs(x),.2)*step(f.y,.03);pc=vec3(.42,.27,.16);float a=abs(x)-.62;if(m<.5&&abs(a)<.17){float cb=step(.42,f.y)*step(f.y,.86)*step(.1,fract(f.y*7.))+step(f.y,.42)*step(.13,abs(a));if(cb>.5){m=1.;pc=mix(vec3(.10,.09,.09),tint*.55,step(.5,r1));}}
     float si=x<0.?-1.:1.,b=g+si*.22>.62&&on>.4?who(vec2(x-si*.60,f.y+.42)):0.;if(b>.5&&f.y>.44){m=1.;pc=whoC(b,vec2(i,si+sd));}if(f.y>.745&&f.y<.84&&abs(x-.12)<.04&&g>.3){m=1.;pc=vec3(.85);}}
   else if(K==4){float x=f.x-(r3>.5?B.x*.14:B.x*.86);if(abs(x)<.6){float n=n21(vec2(x*8.,f.y*8.)+sd),l=length(vec2(x/.52,(f.y-1.28)/.72));if(l+n*.65<1.12){m=1.;pc=mix(vec3(.05,.15,.06),vec3(.20,.36,.13),n21(vec2(x*19.,f.y*19.)));}if(f.y<.52&&abs(x)<.24+.06*f.y){m=1.;pc=mix(vec3(.75,.72,.66),tint,.3);}if(m<.5&&abs(x)<.025&&f.y<1.){m=1.;pc=vec3(.2,.13,.08);}}
     float s=f.x-(r3>.5?B.x*.70:B.x*.30);if(m<.5&&abs(s)<1.05&&B.x>4.5){float sy=f.y;if(sy>.12&&sy<.44||(sy<.84&&sy>=.44&&abs(fract(s/.7+.5)-.5)<.485)||(sy<.62&&sy>.12&&abs(s)>.92)){m=1.;pc=mix(tint,vec3(.30,.34,.38),.45)*(sy>.44?1.15:.9);}else if(sy<.12&&abs(abs(s)-.9)<.03){m=1.;pc=vec3(.1);}float b=r2>.45&&on>.4?who(vec2(s-.35,sy+.42)):0.;if(b>.5&&sy>.42){m=1.;pc=whoC(b,vec2(sd,8.));}}}
   else if(K==0){float x=abs(f.x-B.x*.5);if(x<B.x*.3&&f.y<1.42){float i=floor(f.x/.075),g=h21(vec2(i,sd+2.));if(f.y>1.38){m=1.;pc=vec3(.6);}else if(f.y>.55+.25*h21(vec2(floor(i/6.),sd))&&f.y<1.33){m=1.;pc=mix(tint*.5,dye(h21(vec2(floor(i/4.),sd+5.))+g*.004),.75)*1.2*(.55+.5*sin(fract(f.x/.075)*3.14));}else if(abs(x-B.x*.29)<.02){m=1.;pc=vec3(.6);}}}
   else if(K==7){float q=f.x/1.45,i=floor(q),x=(fract(q)-.5)*1.45;m=step(abs(x),.27)*step(.45,f.y)*step(f.y,1.12)+step(abs(x),.33)*step(.42,f.y)*step(f.y,.60)+step(abs(x),.05)*step(f.y,.45)+step(abs(x),.24)*step(f.y,.05)+step(abs(x),.13)*step(1.12,f.y)*step(f.y,1.3);pc=f.y<.42?vec3(.6):mix(vec3(.08),tint*.6,.5);float b=h21(vec2(i,sd))>.55&&on>.4?who(vec2(x,f.y+.34)):0.;if(b>.5&&f.y>.6){m=1.;pc=b<1.5?vec3(.75):whoC(b,vec2(i,sd));}b=h21(vec2(i,sd+1.))>.6&&on>.4?who(vec2(x-.5,f.y)):0.;if(b>.5&&m<.5){m=1.;pc=whoC(b,vec2(i,sd+1.));}}
   else if(K==8){m=step(.40,f.y)*step(f.y,.46)+step(f.y,.4)*step(.92,fract(f.x/1.3));pc=vec3(.52,.36,.2);float i=floor(f.x/1.1),x=fract(f.x/1.1)-.5;if(f.y>.46&&f.y<.78&&abs(x)<.24&&h21(vec2(i,sd))>.55){m=1.;pc=mix(vec3(.62),dye(h21(vec2(i,3.))),.5)*(.6+.4*step(.4,fract(f.x*14.)));}}
   else if(K==1||K==2||K==3||K==9){float x=abs(f.x-B.x*.42);if(x<B.x*.22&&f.y<1.02){m=1.;pc=f.y<.72?wc*.55:goods(K==3?3:K,vec2(f.x/(K==3?.05:.2),(f.y-.72)/.31),sd+2.,tint,wc);if(f.y>.68&&f.y<.73)pc=vec3(.5,.38,.26);}}
   if(m>.5)c=pc*L2;}}
 if(K==11)for(int j=1;j>=0;j--){float z=B.z*(j==1?.62:.27);vec3 f=ro+dd*(z/dd.z);if(z/dd.z<t&&f.y>0.&&f.x>.4&&f.x<B.x-.4){float q=f.x/6.2+r2+.47*float(j),i=floor(q),x=(fract(q)-.5)*6.2,g=h21(vec2(i,sd+float(j)));if(g>.9)x=-x;float m=auto_(vec2(x*(fract(g*7.)>.5?1.:-1.),f.y));vec3 pc=g<.2?vec3(.55,.05,.05):g<.4?vec3(.62):g<.55?vec3(.04,.14,.34):g<.7?vec3(.05):g<.85?vec3(.66,.42,.05):vec3(.10,.25,.20);
  if(m>.5){float sh=.62+.55*smoothstep(.25,.85,f.y);c=m<1.5?pc*sh+.16*lm*smoothstep(.03,.0,abs(f.y-.80))+.05:m<2.5?vec3(.05,.07,.09)+.10*step(.5,fract(x*.8+f.y)):m<3.5?vec3(.02):m<4.5?vec3(.50)*(.5+.5*step(.0,sin(atan(f.y-.33,x)*10.))):vec3(.9,.88,.8);c*=lc*lm+dayE*.14;}else if(f.y<.05&&abs(x)<2.3)c*=.45;
  float b=g>.62&&on>.4?who(vec2(x-2.75,f.y)):0.;if(b>.5)c=whoC(b,vec2(i,sd+4.))*(lc*lm+dayE*.1);}}
 if(K==12)for(int j=1;j>=0;j--){float z=B.z*(j==1?.60:.26);vec3 f=ro+dd*(z/dd.z);if(z/dd.z<t&&f.y>0.&&f.x>.4&&f.x<B.x-.4){float q=f.x/1.9+r2+.5*float(j),i=floor(q),x=(fract(q)-.5)*1.9,y=f.y,g=h21(vec2(i,sd+float(j)));float m=0.;vec3 pc=vec3(.08);
  if(j==0){m=step(y,.20)*step(abs(x),.62)+step(abs(x-.52+.10*(y-.2)),.045)*step(y,1.18)+step(abs(y-1.16),.05)*step(abs(x-.36),.20)+step(abs(y-.92),.02)*step(abs(x-.22),.25);if(abs(y-1.24)<.09&&abs(x-.40)<.11){m=1.;pc=vec3(.2,.6,.8);}if(y<.20&&y>.15)pc=vec3(.30);}
  else{m=step(abs(abs(x)-.62),.04)*step(y,2.1)+step(abs(y-2.08),.04)*step(abs(x),.64)+step(abs(y-1.32),.02)*step(abs(x),.86);float d=length(vec2((abs(x)-.80)*3.2,y-1.32));if(d<.23){m=1.;pc=d>.08?vec3(.03):vec3(.5);}else if(m>.5)pc=g>.5?vec3(.45,.10,.05):vec3(.30);}
  if(m>.5)c=pc*(lc*lm+dayE*.14);float b=g>.42&&on>.4?who(vec2(x+.02,y-(j==0?.20:0.))):0.;if(b>.5)c=whoC(b,vec2(i,sd+9.*float(j)))*(lc*lm+dayE*.12);}}
 // lamps on wires
 if(K==4||K==5||K==6||K==3){float z=B.z*.27;vec3 f=ro+dd*(z/dd.z);if(z/dd.z<t){float q=f.x/1.55+r2,x=(fract(q)-.5)*1.55,yb=min(2.25,B.y-.75),y=f.y-yb;if(abs(x)<.008&&y>.16)c=vec3(.03);else if(y>0.&&y<.17&&abs(x)<.2*sqrt(max(0.,1.-pow(y/.17,2.)))){c=mix(vec3(.06),tint*.5,r3)*(L+.1);}else if(length(vec2(x,y+.015))<.062)c=lc*(lm*4.+.12);c+=lc*lm*.16*exp(-length(vec2(x,y))*5.);}}
 // the display, right behind the glass
 {float z=.5;vec3 f=ro+dd*(z/dd.z);if(z/dd.z<t&&f.y>0.&&f.x>.1&&f.x<B.x-.1&&K!=4&&K!=5&&K!=6&&K!=8&&K!=7&&K<11){float q=f.x/(K==0?1.25:K==3?.30:K==10?.34:.50)+sd,i=floor(q),x=fract(q)-.5,g=h21(vec2(i,sd));float m=0.;vec3 pc=dye(g);
   if(K==0){float y=f.y-.35;x*=1.25;float ax=abs(x),wa=mix(.128,.185,smoothstep(1.0,1.30,y))+.05*smoothstep(1.0,.84,y);wa-=.13*smoothstep(1.32,1.42,y);m=max(step(length(vec2(x,y-1.60)*vec2(1.3,1.)),.105),max(step(ax,.04)*step(1.38,y)*step(y,1.54),step(ax,wa)*step(.80,y)*step(y,1.42)));m=max(m,step(abs(ax-.205+.05*(1.35-y)),.034)*step(.86,y)*step(y,1.35));float sk=step(.5,h21(vec2(i,sd+9.)));m=max(m,mix(step(abs(ax-.085),.062-.02*(.85-y))*step(y,.84)*step(0.,y),step(ax,.18+.13*(.84-y))*step(y,.84)*step(.34,y)+step(abs(ax-.07),.035)*step(y,.35),sk));m=max(m,step(f.y,.35)*step(ax,.46));vec3 a1=dye(g),a2=dye(h21(vec2(i,sd+4.)));pc=f.y<.35?vec3(.56,.53,.48)*(.8+.3*step(.31,f.y)):y>1.40?vec3(.66,.63,.58):y<.84?(sk>.5&&y<.35?vec3(.66,.63,.58):a2):mix(a1,tint*.6,.2);if(y>.0)pc*=.72+.38*smoothstep(.22,-.16,x);}
   else if(K==10){float ti=f.y<.62?0.:1.,y=f.y-ti*.42;m=step(y,.40)*step(abs(x),.40-.10*(.4-y));pc=vec3(.32,.36,.38)*(.8+.4*step(.1,x));float n=n21(vec2(f.x*21.,f.y*21.)+i*3.),l=length(vec2(x/.56,(y-.52)/.30));if(l+n*.5<1.05){m=1.;vec3 bl=g<.25?vec3(.72,.62,.55):g<.45?vec3(.62,.20,.24):g<.65?vec3(.68,.44,.08):g<.85?vec3(.42,.28,.52):vec3(.60,.30,.34);pc=n>.52?bl*(.7+.6*n):vec3(.06,.14,.045)*(.6+n);}}
   else{float y=f.y-.55;m=step(f.y,.55);float hh=.12+.34*g,b=step(abs(x),K==3?.40:.36)*step(0.,y)*step(y,K==3?.24+.06*g:hh);if(K==1)b=step(length(vec2(x/.40,(y-.02)/(.10+.10*g))),1.)*step(0.,y)+step(abs(x),.44)*step(0.,y)*step(y,.025);pc=m>.5?wc*.62*(1.-.3*step(.5,f.y)):K==1?mix(vec3(.72,.42,.16),vec3(.92,.76,.50),g)*(.7+.3*step(.0,sin(x*40.))):K==2?vec3(.05)+vec3(.2,.5,.8)*step(abs(x),.3)*step(.03,y)*step(y,hh-.03)*(.3+lm):K==9?mix(vec3(.70),pc,.55):pc;m=max(m,b);}
   if(m>.5)c=pc*(lc*lm*1.15+dayE*.34);}}
 return c;}
void main(){vec3 g=normalize(vN),V=normalize(vP-cameraPosition);float dn=length(vP-cameraPosition);int S=int(vD.x+.5);float sd=vD.y;vec2 sz=vD.zw,c=vU,w=max(fwidth(c),vec2(1e-4)),id=floor(c),f=c-id;vec3 tn=vec3(g.z,0.,-g.x),vt=vec3(dot(V,tn),V.y,max(-dot(V,g),.04));vec4 LS=lampS(vP,g);float py=vP.y-gh(vP);vec3 dayE=skyC*(.35+.65*mix(LS.a,1.,smoothstep(0.,26.,py)))+sunCol*max(dot(g,sunDir),0.)*.5;
 vec3 col;float al=1.;
 if(S>=20){// a shop's window: the whole pane is one cell
  float k=float(S-20);vec2 p=f*sz;float on=step(h21(vec2(sd,5.)),occ.z)*.95+.05;vec3 r=shop(vec3(p.x,p.y+.45,0.),vt,vec3(sz.x,sz.y+.75,7.),k,sd,on,vC.rgb,dayE);
  vec3 n=normalize(g+vec3(0.,1.,0.)*(n21(p*.6+sd)-.5)*.02),R=reflect(V,n);float F=.06+.05*day+.89*pow(1.-clamp(vt.z,0.,1.),5.);col=r*(1.-F)*.93+envR(R,vP,LS.rgb)*F*(.3+.7*LS.a);float su=sunAll(vP,g);if(su>0.)col+=sunCol*su*min(ggx(n,-V,sunDir,.1),8.)*.25;gl_FragColor=vec4(haze(col,vP),1.);return;}
 vec4 op,fr,wl;sty(S,op,fr,wl);/* an end wall: nothing much, but there's always one small window going up the stairs. ws is this wall and no other */bool bl=op.x>1.;vec3 cq=floor(vC.rgb*48.+.5);float ws=h21(vec2(sd*1.31+cq.x*3.7,cq.y+cq.z*7.1));
 if(bl&&S!=8&&id.y>=0.){float q=h21(vec2(ws*91.,id.x+3.));if(q<.36&&h21(vec2(ws*77.+id.y,id.x))>.12){op=q<.15?vec4(.38,.36,.62,.8):q<.27?vec4(.41,.56,.59,.8):vec4(.3,.3,.7,.78);fr=vec4(S==19?.34:.13,.05,q<.27?1.:2.,1.);wl.w=S==19?0.:1.;}}
 float nr=1.-smoothstep(.1,.32,max(w.x,w.y));float win=cv(f.x,op.x,op.z,w.x)*cv(f.y,op.y,op.w,w.y);if(op.x>1.||id.y<0.)win=0.;
 vec3 glass=vec3(0.),wall=vec3(0.);
 if(win>0.){vec2 p=f*sz,a=op.xy*sz,b=op.zw*sz,q=p+vt.xy/vt.z*fr.x*nr;bool ins=q.x>a.x&&q.x<b.x&&q.y>a.y&&q.y<b.y;
  if(!ins&&nr>.02){// the side of the hole
   float tx=vt.x==0.?9.:((q.x<=a.x?a.x:b.x)-p.x)/vt.x,ty=((q.y<=a.y?a.y:b.y)-p.y)/vt.y;bool sx=(q.x<=a.x||q.x>=b.x)&&!((q.y<=a.y||q.y>=b.y)&&ty<tx);vec3 n=sx?-tn*sign(vt.x):vec3(0.,-sign(vt.y),0.);vec3 rc=wl.w>1.5?vC.rgb*1.1:wl.w>.5&&!sx?vec3(.55,.52,.47):vC.rgb*.85;float dp=clamp((sx?tx:ty)*vt.z/fr.x,0.,1.);vec3 E=skyC*(.5+.5*n.y)*(.75-.35*dp)*mix(LS.a,1.,smoothstep(0.,26.,py))+LS.rgb*.45*exp(-max(py-6.5,0.)*.26);float s=sunAll(vP,g);if(s>0.)E+=sunCol*max(dot(n,sunDir),0.)*s/max(dot(g,sunDir),.12)*(n.y>.5?1.:.8);glass=rc*E*.3183;}
  else{q=clamp(q,a,b);vec2 G2=b-a,gm=q-a,e=min(gm,G2-gm);float fe=min(e.x,e.y);vec2 bb=(.5-abs(fract(gm/G2*fr.zw)-.5))*G2/fr.zw;if(fr.z>1.5)fe=min(fe,bb.x+fr.y*.45);if(fr.w>1.5)fe=min(fe,bb.y+fr.y*.45);float fm=(1.-smoothstep(fr.y-.012-w.x*sz.x*.5,fr.y+w.x*sz.x*.5,fe))*nr;
   float use=wl.y,span=wl.z;vec2 rid=vec2(floor(id.x/span),id.y)+sd*13.7;float hr=h21(rid),oc=use<.5?occ.x:use<1.5?occ.y:occ.w,on=step(hr,oc),wv=h21(id+sd*3.1);
   float tv=use<.5&&on>.5&&hr<oc*.16?1.:0.;vec3 lc=use>.5?mix(vec3(.80,.90,1.),vec3(1.,.90,.74),step(.55,h21(rid+4.))):mix(vec3(1.,.62,.30),vec3(1.,.82,.58),h21(rid+4.));if(tv>.5)lc=vec3(.35,.5,1.)*(.5+.5*n21(vec2(tm*3.,rid.x)));lc*=(.55+.6*h21(rid+9.))*mix(1.,.5,day);
   vec3 r;if(nr>.05){r=room(vec3(q.x+mod(id.x,span)*sz.x,q.y,0.),vt,vec3(sz.x*span,sz.y-.25,use>.5?8.:4.4),rid,use,on,lc,dayE);}else r=mix(vec3(.05)*dayE,vec3(.42)*lc,on);r=mix(mix(vec3(.05)*dayE,vec3(.42)*lc,on),r,nr);
   // curtains and blinds
   if(use<1.5){vec2 gq=gm/G2;float cvr=0.;vec3 cc=mix(vec3(.72,.68,.6),vec3(h21(id+2.+sd),h21(id+3.+sd),h21(id+5.+sd))*.6+.2,.45);if(use<.5){float sc=wv<.25?.5:.08+.2*wv;if(on>.5&&day<.2&&wv>.45)sc=.5;float ed=min(gq.x,1.-gq.x);cvr=step(ed,sc);cc*=.72+.28*sin(gq.x*G2.x*46.);if(wv>.88)cvr=max(cvr,step(.35,gq.y));}else{float bd=step(1.-wv*.8,gq.y)*step(.55,h21(rid+31.));cvr=bd;cc=vec3(.66)*(.7+.3*step(.3,fract(gq.y*G2.y*14.)));}
    r=mix(r,cc*(dayE*.30+lc*on*.42+LS.rgb*.1*exp(-max(py-6.5,0.)*.26)),cvr*mix(.6,1.,nr));}
   vec3 n=normalize(g+(vec3(h21(id+sd),h21(id+sd+5.),0.).x-.5)*tn*.012+vec3(0.,1.,0.)*(wv-.5)*.02),R=reflect(V,n);float tint=S==0||S==9?1.:0.;float F=mix(.05,.24,tint)+mix(.95,.76,tint)*pow(1.-clamp(vt.z,0.,1.),5.);
   vec3 ev=envR(R,vP,LS.rgb*.3);{float cl=n21(R.xz/(abs(R.y)+.3)*2.+sd*.01)*.6+n21(R.xz/(abs(R.y)+.3)*5.)*.4;ev=mix(ev,vec3(1.)*dot(skyC,vec3(.32)),smoothstep(.5,.85,cl)*.4*day*step(.0,R.y));}if(tint>.5)ev*=mix(vec3(1.),vC.rgb*1.6+.2,.55);
   glass=r*(1.-F)*mix(vec3(.94),vC.rgb*.7+.35,tint)+ev*F;float su=sunAll(vP,g);if(su>0.)glass+=sunCol*su*min(ggx(n,-V,sunDir,.09),9.)*(.12+F*.5);
   vec3 fcx=S==2||S==3||S==1?vec3(.72,.70,.66):S==7?vec3(.05,.07,.07):S==5?vec3(.62):vec3(.07,.075,.085);if(fm>0.)glass=mix(glass,shade(vP,g,g,V,fcx,.45,0.,.85),fm);
   glass*=1.-.3*nr*smoothstep(.12,.0,(G2.y-gm.y))*step(.5,fr.x*8.);}}
 if(win<1.){vec2 wm=vec2(c.x*sz.x,vP.y);vec3 b=vC.rgb,n=g;float ro=.85,me=0.,ao=1.;int W=int(wl.x+.5);vec2 uv;vec4 ta,tb;
  if(W==0){uv=wm/1.8;ta=texture2D(bA,uv);tb=texture2D(bB,uv);vec3 m=textureLod(bA,vec2(.5),12.).rgb;b*=mix(vec3(1.),ta.rgb/max(m,vec3(.01)),.95);ro=ta.a;}
  else{uv=wm/2.4;ta=texture2D(cA,uv);tb=texture2D(cB,uv);vec3 m=textureLod(cA,vec2(.5),12.).rgb;float k=W==7?.9:W==3||W==6?.15:W==1||W==8?.1:.5;b*=mix(vec3(1.),ta.rgb/max(m,vec3(.01)),k);ro=W==3?.38:W==6?.25:W==4?.5:ta.a;me=W==3?.35:0.;}
  float fd=smoothstep(70.,18.,dn);n=normalize(mix(g,bend(g,(tb.xy*2.-1.)*(W==0?1.:W==1||W==8?.14:.6),uv),fd));ao=mix(1.,tb.z,.8*fd);
  if(W==2){vec2 q=wm/vec2(.95,.42);q.x+=.5*mod(floor(q.y),2.);vec2 e=min(fract(q),1.-fract(q))*vec2(.95,.42);float j=smoothstep(.004,.02,min(e.x,e.y)),bw=smoothstep(.12,.02,max(fwidth(q.x),fwidth(q.y)));b*=mix(1.,(.62+.38*j)*(.92+.16*h21(floor(q)+sd)),bw);}
  if(W==4){float s=sin(wm.x*31.4),bw=smoothstep(.6,.1,fwidth(wm.x)*5.);n=normalize(n+tn*s*.55*bw);b*=mix(1.,.86+.14*cos(wm.x*31.4),bw);float pj=smoothstep(.02,.0,abs(fract(wm.y/3.)-.0)*3.);b*=1.-.3*pj*bw;}
  if(W==5){float q=wm.y/.15,bw=smoothstep(.4,.08,fwidth(q));b*=mix(1.,(.78+.34*h21(vec2(floor(q),floor(wm.x/2.6+h21(vec2(floor(q),sd))*3.))))*smoothstep(.0,.08,fract(q)),bw);}
  if(W==3||W==6||W==7){vec2 q=W==7?wm/vec2(sz.x,sz.y):c;vec2 e=min(fract(q),1.-fract(q))*sz;float bw=smoothstep(.12,.02,max(w.x,w.y));b*=1.-.4*(1.-smoothstep(.004,.022,min(e.x,e.y)))*bw;}
  if(W==1){/* render: a trowel, some rain, and what's under it where it has come off */float a=n21(wm*vec2(1.1,.8)+ws*40.),e=n21(wm*vec2(6.,5.)+ws*9.);b*=.9+.14*a+.07*e*fd;ro=.9;if(ws>.62||bl&&ws>.4){float pt=n21(wm*.36+ws*70.)*.74+n21(wm*2.1+ws*20.)*.26,m=smoothstep(.735,.755,pt);if(m>0.){vec2 q=wm/vec2(.235,.075);q.x+=.5*mod(floor(q.y),2.);vec2 z=min(fract(q),1.-fract(q))*vec2(.235,.075);float bw=smoothstep(.06,.012,fwidth(wm.y));vec3 br=mix(vec3(.42,.23,.16),vec3(.52,.36,.26),h21(floor(q)))*mix(.88,.62+.38*smoothstep(.003,.012,min(z.x,z.y)),bw);b=mix(b,br,m);b*=1.-.35*smoothstep(.70,.735,pt)*(1.-m);}}}
  if(W==8){/* mud, put on by hand, with the ends of the beams left sticking out to climb up next time */float a=n21(wm*vec2(.55,.9)+ws*40.),h=n21(vec2(wm.x*2.3,wm.y*7.)+ws*9.),st=n21(wm*vec2(21.,34.));b*=.78+.24*a+.12*h+.1*st*fd;ro=.96;n=normalize(n+(tn*(n21(wm*3.+ws)-.5)+vec3(0.,1.,0.)*(n21(wm*3.4+7.)-.5))*.5*fd);float bw=smoothstep(.09,.02,fwidth(wm.x));if(ws<.72&&id.y>=0.){vec2 q=vec2((fract(wm.x/1.3)-.5)*1.3,(f.y-.915)*sz.y);float r=length(q),sh=step(abs(q.x-.03),.05)*smoothstep(-.62,-.04,q.y)*step(q.y,-.03);b*=1.-.5*sh*bw*day*step(.02,dot(g,sunDir));if(r<.075){b=mix(b,vec3(.16,.10,.06)*(1.+.6*step(r,.05)),bw);n=g;}}}
  if(W==0||W==2){/* ivy, where it has got a hold */if(ws>.9){float iv=n21(wm*vec2(.5,.42)+ws*50.)*.75+n21(wm*2.6)*.35-py*.07;float m=smoothstep(.36,.42,iv);if(m>0.){float lf=n21(wm*15.+3.);b=mix(b,mix(vec3(.05,.11,.03),vec3(.16,.26,.08),lf),m);n=normalize(mix(n,g+(vec3(h21(floor(wm*13.)),.5,h21(floor(wm*13.)+4.))-.35)*.9,m*fd));ro=mix(ro,.7,m);}}}
  if(bl&&S!=8&&id.y>=0.){float mu=fract(ws*17.);vec2 p=vec2(wm.x,c.y*sz.y);float age=.55+.35*n21(p*vec2(.7,.5)+ws*30.);if(mu>.945){/* somebody was paid to paint this */float k=floor(fract(ws*53.)*4.),aa=max(w.x*sz.x,.004);vec3 A=dye(ws*3.1)*1.2,B=dye(ws*7.7+.31)*1.3,C2=dye(ws*5.3+.62)*1.3,m;
     if(k<1.){float r=length(p-vec2(3.6+ws*2.,sz.y*1.5)),j=floor(r/1.1);m=mod(j,3.)<1.?A:mod(j,3.)<2.?B:C2;}
     else if(k<2.){vec2 q=p/2.4,i=floor(q),e=fract(q);bool t=h21(i+ws*9.)>.5?e.x>e.y:e.x>1.-e.y;m=dye(h21(i*1.7+(t?3.:9.)+ws*31.))*1.25;}
     else if(k<3.){float y=p.y+sin(p.x*.7+ws*9.)*.8+sin(p.x*.31)*.9;m=dye(h21(vec2(floor(y/1.25),ws*50.)))*1.25;}
     else{float y=p.y/sz.y;m=mix(B,A,step(.0,sin(p.x*1.1+floor(y*2.)*2.1)*.35+.5-fract(y*2.)));if(length(vec2(fract(p.x/4.2)*4.2-2.1,p.y-sz.y*1.45))<1.1)m=C2;}
     b=mix(b,m,age*1.05);}
    else if(mu>.87){/* and this was an advertisement, once: nobody can read it now */vec2 q=(p-vec2(.7,sz.y*1.05))/vec2(.62,1.05);vec2 i=floor(q);bool in_=q.x>0.&&i.x<7.&&i.y>=0.&&i.y<3.;vec3 pn=mix(b,dye(ws*9.)*.9,.5*age);if(in_||p.x>.3&&p.x<5.4&&p.y>sz.y*1.05-.4&&p.y<sz.y*1.05+3.5)b=pn;if(in_&&h21(vec2(i.y,ws*60.))*9.>i.x-2.){vec2 e=fract(q);e=(e-vec2(.12,.12))/vec2(.76,.76);if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec2 z=floor(e*vec2(3.,5.));float on2=z.x<.5?1.:step(.42,h21(z+i*5.+ws*40.));b=mix(b,vec3(.72,.68,.58),on2*age*.8);}}}}
  if((S==3||S==18)&&op.x<1.&&h21(vec2(ws*31.,4.))>(S==18?.2:.5)){/* shutters */float u=f.x,sw=(op.z-op.x)*.5,a=cv(u,op.x-sw-.01,op.x-.01,w.x)+cv(u,op.z+.01,op.z+sw+.01,w.x);a*=cv(f.y,op.y,op.w,w.y);if(a>0.){float g1=fract(ws*23.);vec3 sc=g1<.25?vec3(.10,.22,.17):g1<.45?vec3(.12,.22,.36):g1<.6?vec3(.36,.12,.08):g1<.75?vec3(.42,.47,.46):g1<.88?vec3(.30,.20,.12):vec3(.20,.42,.44);sc*=mix(.86,.7+.32*step(.35,fract(wm.y/.075)),smoothstep(.04,.012,fwidth(wm.y)));b=mix(b,sc,a);ro=mix(ro,.55,a);n=mix(n,g,a);}b*=1.-.35*(cv(u,op.x-sw*.02-.03,op.x+.005,w.x))*a;}
  if(id.y>=0.&&h21(vec2(ws*13.,8.))>.55){/* a drainpipe */float x=abs(wm.x-.32)/.055,bw=smoothstep(.07,.02,fwidth(wm.x));if(x<1.){b=mix(b,vec3(.20,.20,.20)*(1.15-.5*x*x),bw);ro=.5;}else b*=1.-.25*smoothstep(3.2,1.,(wm.x-.32)/.055)*step(.32,wm.x)*bw;}
  if(wl.w>0.&&op.x<1.){// stone under and over each window
   float sx=cv(f.x,op.x-.05,op.z+.05,w.x),lo=cv(f.y,op.y-.045,op.y,w.y)*sx,up=cv(f.y,op.w,op.w+(wl.w<1.5?.07:.05),w.y)*sx,ds=cv(f.y,op.y-.1,op.y-.045,w.y)*sx;float k=wl.w<1.5?1.:wl.w<2.5?1.:0.;vec3 sc=wl.w<1.5?vec3(.52,.49,.43):b*1.12;b=mix(b,sc,max(lo,up)*k);b*=1.-.42*ds*k*nr;if(wl.w>1.5&&wl.w<2.5){float sr=(cv(f.x,op.x-.045,op.x,w.x)+cv(f.x,op.z,op.z+.045,w.x))*cv(f.y,op.y-.045,op.w+.05,w.y);b=mix(b,b*1.12,sr);}
   if(wl.w>2.5){float sl=cv(f.y,.0,.07,w.y);b=mix(b,vec3(.46,.45,.43),sl*.8);b*=1.-.3*cv(f.y,.93,1.,w.y);}
   float st=n21(vec2(wm.x*7.,floor(c.y)))*smoothstep(op.y-.5,op.y,f.y)*step(f.y,op.y)*sx;b*=1.-.22*st;}
  float dt=n21(wm*vec2(.35,.13)+sd)*.6+n21(wm*vec2(3.,.4)+sd)*.4;b*=.80+.34*dt;b*=mix(.66,1.,smoothstep(0.,1.4,py+dt*.6-.2));
  wall=shade(vP,n,g,V,b,clamp(ro,.12,1.),me,ao);}
 col=mix(wall,glass,win);gl_FragColor=vec4(haze(col,vP),1.);}`,
/* vehicles. uv = roughness, metalness; dat.x part: 0 body 1 glass 2 plain 3 headlamp 4 tail lamp 5 indicator L 6 R 7 blue light 8 plate.
   iS: lights on, braking, indicator (-1 0 1), siren */
car:`flat varying vec4 vS;varying vec3 vL;void main(){vec3 g=normalize(vN),V=normalize(vP-cameraPosition);if(!gl_FrontFacing)g=-g;int k=int(vD.x+.5);vec3 al=vC.rgb;float ro=vU.x,me=vU.y;vec3 em=vec3(0.);
 if(k==0){float fl=h21(floor(vL.xy*380.)+floor(vL.z*380.));al*=.93+.14*fl;al*=mix(.7,1.,smoothstep(.2,.55,vL.y));}
 vec3 c=shade(vP,g,g,V,al,ro,me,k==2?.8:1.);vec3 R=reflect(V,g);float nv=max(dot(g,-V),0.);
 if(k==0){float F=.05+.95*pow(1.-nv,5.);vec4 L=lampS(vP,g);c=c*(1.-F)+envR(R,vP,L.rgb)*F*(.3+.7*L.a);float s=sunAll(vP,g);if(s>0.)c+=sunCol*s*min(ggx(g,-V,sunDir,.13),9.)*.12;}
 if(k==1){float F=.09+.91*pow(1.-nv,5.);vec4 L=lampS(vP,g);c=vec3(.012,.014,.017)*(skyC+L.rgb*2.)+envR(R,vP,L.rgb)*F*(.35+.65*L.a);float s=sunAll(vP,g);if(s>0.)c+=sunCol*s*min(ggx(g,-V,sunDir,.09),9.)*.2;}
 if(k==3)em=vec3(1.,.95,.84)*(.12+7.*vS.x)*pow(max(dot(g,-V),0.),.5);if(k==4)em=vec3(1.,.03,.02)*(.06+.9*vS.x+5.*vS.y);
 if(k==5||k==6){float w=k==5?-1.:1.;em=vec3(1.,.42,.02)*4.*step(.5,vS.z*w)*step(.5,fract(tm*1.5));if(vS.z>1.5)em=vec3(1.,.42,.02)*4.*step(.5,fract(tm*1.5));}
 if(k==7){float a=fract(tm*2.2),L=step(0.,vL.z);float on=mix(step(.5,a)*step(.25,fract(a*4.)),step(a,.5)*step(.25,fract(a*4.)),L);em=vec3(.05,.22,1.)*vS.w*(.4+14.*on);}
 gl_FragColor=vec4(haze(c+em,vP),1.);}`
};
/* ---------- setting up ---------- */
let ready=false;
function init(){if(ready)return;T=G.T;ready=true;GIU.giM.value=GIU.giM.value||new T.Matrix4();WMIR.U.refM.value=WMIR.U.refM.value||new T.Matrix4();const u=v=>({value:v});
 NL.init();Object.assign(U,NL.U,{skyC:u(v3(1,1,1)),hzC:u(v3()),znC:u(v3()),gndC:u(v3()),sunDir:G.skyU.dir,sunCol:u(v3()),sunTn:u(v3()),day:u(1),tm:u(0),warmK:u(0),snoK:u(0),wetC:G.wetU.wetK,rainC:G.wetU.rainK,glossK:G.glossU,flashC:u(0),lampK:u(1),fogP:u(new T.Vector4(.0021,0,.02,0)),occ:u(new T.Vector4(.3,.3,.9,.3)),windC:u(new T.Vector2(.4,.2)),bendK:u(0),
  cabS:u(new T.Vector4(0,1,0,0)),cabW:u(new T.Vector4(1.8,4.3,.1,.4)),cabX:u(v3()),cabL:u(v3()),dynT:u(null),dynM:u(new T.Matrix4()),dynP:u(v3()),dynF:u(1),dynOn:u(0),lampT:u(null),lampR:u(new T.Vector4(0,0,1,1)),lampT2:u(null),lampR2:u(new T.Vector4(0,0,1,1)),hallR:u(new T.Vector4(0,0,1,0)),hallS:u(new T.Vector4(0,0,0,0)),landT:u(null),landR:u(new T.Vector4(0,0,1,1)),cropT:u(null),cropR:u(new T.Vector4(0,0,1,1)),orgC:u(new T.Vector2()),cloudK:u(0),sunFT:u(null),sunFm:u(new T.Matrix4()),sunFp:u(v3()),sunFf:u(1),sunFd:u(v3(0,1,0)),sunFm2:u(new T.Matrix4()),sunFp2:u(v3()),sunFd2:u(v3(0,1,0)),sunFf2:u(0),gndA:u(v3(.25,.24,.21)),sunFon:u(0),seaY:u(0),tide:u(0),trd:u(Array.from({length:10},()=>new T.Vector3(1e6,1e6,0))),lampOn:u(new Float32Array(10).fill(0)),
  dlP:u(Array.from({length:6},()=>new T.Vector4())),dlD:u(Array.from({length:6},()=>new T.Vector4(0,0,0,-2))),dlC:u(Array.from({length:6},()=>v3()))},G.sunU,GIU,WMIR.U);for(const k of['skyT','cldK','cldO','shC'])U[k]=ATMO.U[k]}
const tex2=(c,o)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=G.aniso;t.wrapS=t.wrapT=o&&o.rep?T.RepeatWrapping:T.ClampToEdgeWrapping;return t};
/* pictures with holes in them: leaves, grass, railings. Shrunk the ordinary way they fade to nothing in the distance and go dark at the edges, because the empty part gets
   mixed in. So the smaller copies are made here: colour only from where there is some, and each copy kept as full as the first. o.n how many pictures side by side; o.lum how
   bright each of the first few should be on average */
function cutTex(c,o){o=o||{};let w=c.width,h=c.height;const n=o.n||1,th=(o.th||.45)*255,s=c.getContext('2d').getImageData(0,0,w,h).data;let C=new Float32Array(w*h*3),A=new Float32Array(w*h);const cw=w/n,cov=[],mips=[],av=[],lin=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);
 for(let k=0;k<n;k++){let R=0,G2=0,B=0,W=0,f=0,L=0;for(let y=0;y<h;y++)for(let x=k*cw|0;x<((k+1)*cw|0);x++){const i=(y*w+x)*4,a=s[i+3];if(a>=th){f++;L+=lin(s[i]/255)*.3+lin(s[i+1]/255)*.6+lin(s[i+2]/255)*.1}R+=s[i]*a;G2+=s[i+1]*a;B+=s[i+2]*a;W+=a}cov.push(f/(cw*h));const g=o.lum&&o.lum[k]&&f?Math.pow(o.lum[k]/(L/f),1/2.3):1;av.push([R/(W||1),G2/(W||1),B/(W||1),g])}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=((h-1-y)*w+x)*4,j=y*w+x,q=av[Math.min(n-1,x/cw|0)],a=s[i+3],m=Math.min(1,a/40);for(let e=0;e<3;e++)C[j*3+e]=(q[e]+(s[i+e]-q[e])*m)*q[3];A[j]=a}
 for(let l=0;;l++){const D=new Uint8Array(w*h*4),N=w/n;for(let k=0;k<n;k++){const x0=Math.floor(k*N),x1=Math.max(x0+1,Math.floor((k+1)*N));let g=1;if(l&&cov[k]>.002){let lo=.4,hi=6;for(let it=0;it<9;it++){g=(lo+hi)/2;let f=0;for(let y=0;y<h;y++)for(let x=x0;x<x1;x++)if(A[y*w+x]*g>=th)f++;if(f/((x1-x0)*h)>cov[k])hi=g;else lo=g}}
   for(let y=0;y<h;y++)for(let x=x0;x<x1;x++){const j=y*w+x,i=j*4;D[i]=Math.min(255,C[j*3]);D[i+1]=Math.min(255,C[j*3+1]);D[i+2]=Math.min(255,C[j*3+2]);D[i+3]=Math.min(255,A[j]*g)}}
  mips.push({data:D,width:w,height:h});if(w===1&&h===1)break;const w2=Math.max(1,w>>1),h2=Math.max(1,h>>1),sx=w/w2,sy=h/h2,C2=new Float32Array(w2*h2*3),A2=new Float32Array(w2*h2);
  for(let y=0;y<h2;y++)for(let x=0;x<w2;x++){let a=0,W=0,r0=0,g0=0,b0=0;for(let v=0;v<sy;v++)for(let u=0;u<sx;u++){const j=(y*sy+v)*w+x*sx+u,q=A[j]+1;a+=A[j];W+=q;r0+=C[j*3]*q;g0+=C[j*3+1]*q;b0+=C[j*3+2]*q}const j=y*w2+x;A2[j]=a/(sx*sy);C2[j*3]=r0/W;C2[j*3+1]=g0/W;C2[j*3+2]=b0/W}w=w2;h=h2;C=C2;A=A2}
 const t=new T.DataTexture(mips[0].data,mips[0].width,mips[0].height,T.RGBAFormat,T.UnsignedByteType);t.mipmaps=mips;t.generateMipmaps=false;t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=G.aniso;t.wrapS=t.wrapT=o.rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.needsUpdate=true;return t}
const TX={};const setTex=(k,t)=>{TX[k]=t;for(const q in M)if(M[q].userData.tk===k)M[q].uniforms.map.value=t};
function mat(cls){if(M[cls]&&M[cls].userData.q===G.q)return M[cls];const old=M[cls],[k,s,x]=cls.split(':'),uni=Object.assign({},U),def={};
 if(k==='sf'){const t=surfTex(s);SURF[s].keep=1;uni.sfA={value:t.a};uni.sfB={value:t.n};uni.kd={value:/^gravel|^soil|^shingle/.test(s)?1:/^grass|^turf|^lawn/.test(s)?2:/^(asphalt|tarmac|road|paving|slab|cobble|sett|concrete|decking|deck|limestone|pavers|setts)/.test(s)?3:0}}
 if(k==='fc'){const b=surfTex('brick'),c=surfTex('concrete');SURF.brick.keep=SURF.concrete.keep=1;uni.bA={value:b.a};uni.bB={value:b.n};uni.cA={value:c.a};uni.cB={value:c.n}}
 if(k==='wa')def.WATER=1;if(k==='ed')def.EARTH=1;if(k==='gd'||k==='ed'){def.GROUND=1;for(const[q,n]of[['g','grass'],['r','rock'],['s','soil']]){const t=surfTex(n);SURF[n].keep=1;uni[q+'A']={value:t.a};uni[q+'B']={value:t.n}}}
 if(['cut','sg','scr'].includes(k))uni.map={value:TX[s||k]||null};if(k==='cut')def.SWAY=1;if(k==='car')def.CAR=1;if(k==='cb')def.CABIN=1;if(s==='t')def.CLOTH=1;
 const fs='precision highp float;\n'+HEAD+LIB()+FS[k];if(old){/* the same material with new pictures in it, so nothing anywhere is left holding the old ones */for(const q in uni)if(old.uniforms[q])old.uniforms[q].value=uni[q].value;else old.uniforms[q]=uni[q];if(old.fragmentShader!==fs){old.fragmentShader=fs;old.needsUpdate=true}old.userData.q=G.q;return old}
 const m=new T.ShaderMaterial({uniforms:uni,defines:def,vertexShader:VS,fragmentShader:fs,side:k==='cut'||k==='gl'||k==='bm'||k==='fa'||x==='2'||cls.endsWith(':2')?T.DoubleSide:T.FrontSide,transparent:k==='gl'||k==='bm'||k==='fa',blending:k==='bm'?T.AdditiveBlending:T.NormalBlending,depthWrite:k!=='gl'&&k!=='bm'&&k!=='fa',toneMapped:true});
 m.userData={q:G.q,tk:s||k};m.name=cls;if(k==='mk'||k==='sg'&&0){m.polygonOffset=true;m.polygonOffsetFactor=m.polygonOffsetUnits=G.revZ?1:-1}
 M[cls]=m;return m}
const roots=new Set();
function requal(){for(const k of Object.keys(M))if(M[k].userData.q!==G.q)mat(k)}
/* ---------- faces ---------- */
const HEXC=new Map();const hex=c=>{if(typeof c!=='string')return c;let v=HEXC.get(c);if(!v){if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];const n=parseInt(c.slice(1),16);HEXC.set(c,v=[n>>16&255,n>>8&255,n&255])}return v};
const D0=[0,0,0,0],PLN={pl:1,em:1,car:1,cb:1};
class Buf{constructor(){this.n=0;this.c=256;this.p=new Float32Array(768);this.nn=new Int8Array(1024);this.u=new Float32Array(512);this.k=new Uint8Array(1024);this.d=new Float32Array(1024);this.i=[]}
 room(k){if(this.n+k<=this.c)return;while(this.n+k>this.c)this.c*=2;const g=(a,s)=>{const b=new a.constructor(this.c*s);b.set(a);return b};this.p=g(this.p,3);this.nn=g(this.nn,4);this.u=g(this.u,2);this.k=g(this.k,4);this.d=g(this.d,4)}
 v(x,y,z,nx,ny,nz,u,w,c,a,d){const i=this.n++,O=Buf.off;if(O){if(O[3]!==undefined){const X=x,N=nx;x=X*O[3]+z*O[4];z=z*O[3]-X*O[4];nx=N*O[3]+nz*O[4];nz=nz*O[3]-N*O[4]}x+=O[0];y+=O[1];z+=O[2]}this.p[i*3]=x;this.p[i*3+1]=y;this.p[i*3+2]=z;this.nn[i*4]=nx*127;this.nn[i*4+1]=ny*127;this.nn[i*4+2]=nz*127;this.u[i*2]=u;this.u[i*2+1]=w;const k=i*4;this.k[k]=c[0];this.k[k+1]=c[1];this.k[k+2]=c[2];this.k[k+3]=a;this.d[k]=d[0];this.d[k+1]=d[1];this.d[k+2]=d[2];this.d[k+3]=d[3];return i}
 geo(){const g=new T.BufferGeometry(),n=this.n;g.setAttribute('position',new T.BufferAttribute(this.p.slice(0,n*3),3));g.setAttribute('normal',new T.BufferAttribute(this.nn.slice(0,n*4),4,true));g.setAttribute('uv',new T.BufferAttribute(this.u.slice(0,n*2),2));g.setAttribute('aC',new T.BufferAttribute(this.k.slice(0,n*4),4,true));g.setAttribute('aD',new T.BufferAttribute(this.d.slice(0,n*4),4));g.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(this.i):new Uint16Array(this.i),1));return g}}
class Geo{constructor(){this.b={};this.ox=0;this.oz=0}
 buf(c){return this.b[c]||(this.b[c]=new Buf())}
 /* four corners, anticlockwise seen from the front */
 q(cls,a,b,c,d,uv,col,dat,nm){const B=this.buf(cls);B.room(4);col=hex(col||'#ffffff');dat=dat||D0;let n=nm;if(!n){const x1=b[0]-a[0],y1=b[1]-a[1],z1=b[2]-a[2],x2=d[0]-a[0],y2=d[1]-a[1],z2=d[2]-a[2];let nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;const l=Math.hypot(nx,ny,nz)||1;n=[nx/l,ny/l,nz/l]}
  const al=col[3]===undefined?255:col[3],i=B.v(a[0],a[1],a[2],n[0],n[1],n[2],uv[0],uv[1],col,al,dat);B.v(b[0],b[1],b[2],n[0],n[1],n[2],uv[2],uv[1],col,al,dat);B.v(c[0],c[1],c[2],n[0],n[1],n[2],uv[2],uv[3],col,al,dat);B.v(d[0],d[1],d[2],n[0],n[1],n[2],uv[0],uv[3],col,al,dat);B.i.push(i,i+1,i+2,i,i+2,i+3)}
 tri(cls,a,b,c,uv,col,dat,ns){const B=this.buf(cls);B.room(3);col=hex(col||'#ffffff');dat=dat||D0;const x1=b[0]-a[0],y1=b[1]-a[1],z1=b[2]-a[2],x2=c[0]-a[0],y2=c[1]-a[1],z2=c[2]-a[2];let nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;const l=Math.hypot(nx,ny,nz)||1,n=[nx/l,ny/l,nz/l],al=col[3]===undefined?255:col[3];ns=ns||[n,n,n];const i=B.v(...a,...ns[0],uv[0],uv[1],col,al,dat);B.v(...b,...ns[1],uv[2],uv[3],col,al,dat);B.v(...c,...ns[2],uv[4],uv[5],col,al,dat);B.i.push(i,i+1,i+2)}
 /* ground: a surface seen from above. s = metres in one tile of the texture */
 flat(cls,x0,z0,x1,z1,y,col,dat,s){if(y<.4&&y>-.4&&cls.startsWith('sf:'))cover(cls,x0,z0,x1,z1,y);const k=PLN[cls]?0:1/(s||tileOf(cls));this.q(cls,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],PLN[cls]?[.7,0,.7,0]:[x0*k,-z1*k,x1*k,-z0*k],col,dat,UP)}
 under(cls,x0,z0,x1,z1,y,col,dat){const k=1/tileOf(cls);this.q(cls,[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],cls==='pl'?[.8,0,.8,0]:[x0*k,z0*k,x1*k,z1*k],col,dat,DOWN)}
 /* a box. o.f which faces (default all but the bottom): n s e w t b. o.r roughness, o.m metal for plain ones */
 box(cls,x0,y0,z0,x1,y1,z1,col,o){o=o||{};if(x0>x1){const t=x0;x0=x1;x1=t}if(z0>z1){const t=z0;z0=z1;z1=t}const F=o.f||'nsewt',d=o.d||D0,pl=PLN[cls],k=pl?0:1/(o.s||tileOf(cls)),R=o.r===undefined?.7:o.r,E=o.m||0,uv=(a,b,c,e)=>pl?[R,E,R,E]:[a*k,b*k,c*k,e*k];
  if(F.includes('s'))this.q(cls,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],uv(x0,y0,x1,y1),col,d,SO);if(F.includes('n'))this.q(cls,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],uv(-x1,y0,-x0,y1),col,d,NO);
  if(F.includes('e'))this.q(cls,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],uv(-z1,y0,-z0,y1),col,d,EA);if(F.includes('w'))this.q(cls,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],uv(z0,y0,z1,y1),col,d,WE);
  if(F.includes('t'))this.q(cls,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],uv(x0,-z1,x1,-z0),o.top||col,d,UP);if(F.includes('b'))this.q(cls,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],uv(x0,z0,x1,z1),col,d,DOWN)}
 /* a post: round, or tapering, standing up */
 cyl(cls,x,y0,z,r0,y1,r1,n,col,o){o=o||{};const R=o.r===undefined?.5:o.r,E=o.m||0,B=this.buf(cls),d=o.d||D0,c=hex(col),pl=PLN[cls],k=pl?0:1/tileOf(cls);B.room((n+1)*2+n+2);const i0=B.n;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,s=Math.sin(a),q=Math.cos(a),u=a*r0*k;B.v(x+s*r0,y0,z+q*r0,s,0,q,pl?R:u,pl?E:y0*k,c,255,d);B.v(x+s*r1,y1,z+q*r1,s,0,q,pl?R:u,pl?E:y1*k,c,255,d)}for(let i=0;i<n;i++){const a=i0+i*2;B.i.push(a,a+2,a+3,a,a+3,a+1)}
  if(!o.open){const t=B.n;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,X=x+Math.sin(a)*r1,Z=z+Math.cos(a)*r1;B.v(X,y1,Z,0,1,0,pl?R:X*k,pl?E:-Z*k,c,255,d)}for(let i=1;i<n-1;i++)B.i.push(t,t+i,t+i+1)}}
 /* a branch: round, and thinner at one end */
 limb(cls,a,b,ra,rb,col,o){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz)||1,d=[dx/l,dy/l,dz/l],up=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],cr=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];let s=cr(d,up);const sl=Math.hypot(...s)||1;s=s.map(v=>v/sl);const t=cr(s,d),n=ra>.12?8:ra>.05?6:5,B=this.buf(cls),k=1/tileOf(cls),c=hex(col),D=(o&&o.d)||D0;B.room((n+1)*2);const i0=B.n;
  for(let i=0;i<=n;i++){const e=i/n*Math.PI*2,x=Math.cos(e),y=Math.sin(e),N=[s[0]*x+t[0]*y,s[1]*x+t[1]*y,s[2]*x+t[2]*y];B.v(a[0]+N[0]*ra,a[1]+N[1]*ra,a[2]+N[2]*ra,...N,e*ra*k,0,c,255,D);B.v(b[0]+N[0]*rb,b[1]+N[1]*rb,b[2]+N[2]*rb,...N,e*ra*k,l*k,c,255,D)}
  for(let i=0;i<n;i++){const q=i0+i*2;B.i.push(q,q+3,q+2,q,q+1,q+3)}}
 /* a rod between two points, square in section */
 rod(cls,a,b,r,col,o){o=o||{};if(cls==='sf:bark')return this.limb(cls,a,b,r*1.12,r*(o.e||.78),col,o);const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz)||1,d=[dx/l,dy/l,dz/l],up=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];const cr=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],nm=p=>{const m=Math.hypot(...p)||1;return[p[0]/m,p[1]/m,p[2]/m]};const s=nm(cr(d,up)),t=cr(s,d),R=o.r===undefined?.5:o.r,E=o.m||0,at=(p,i,j)=>[p[0]+s[0]*i*r+t[0]*j*r,p[1]+s[1]*i*r+t[1]*j*r,p[2]+s[2]*i*r+t[2]*j*r];for(const[i0,j0,i1,j1]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])this.q(cls,at(a,i0,j0),at(b,i0,j0),at(b,i1,j1),at(a,i1,j1),[R,E,R,E],col,o.d)}
 get empty(){for(const k in this.b)return false;return true}
 group(o){o=o||{};const g=new T.Group();for(const k in this.b){const B=this.b[k];if(!B.n)continue;const m=new T.Mesh(B.geo(),mat(k));m.matrixAutoUpdate=false;const c=k.split(':')[0];m.userData.cls=c;if(c==='cut'||c==='gl'||c==='mk'||c==='sg'||c==='wa'||c==='scr'||c==='bm')m.userData.noAO=1;if(c==='gl')m.renderOrder=3;if(c==='bm')m.renderOrder=6;if(c==='mk')m.renderOrder=0;g.add(m)}this.b={};roots.add(g);return g}}
const UP=[0,1,0],DOWN=[0,-1,0],SO=[0,0,1],NO=[0,0,-1],EA=[1,0,0],WE=[-1,0,0];
const tileOf=c=>{const s=SURF[c.split(':')[1]];return s?s.M:1};
/* where the pieces now being made will stand: [x,y,z] or, turned round, [x,y,z,cos,sin] */
Buf.off=null;
/* every flat piece of ground, by the 16 metres it lies in: [x0,z0,x1,z1,y,is it grass] */
const COV=new Map();function cover(cls,x0,z0,x1,z1,y,R0,R1){if(COV.off)return;const P=Buf.off;if(P){const c=P[3]===undefined?1:P[3],s=P[4]||0,q=(x,z)=>[P[0]+x*c+z*s,P[2]+z*c-x*s],a=[q(x0,z0),q(x1,z0),q(x1,z1),q(x0,z1)];x0=Math.min(...a.map(p=>p[0]));x1=Math.max(...a.map(p=>p[0]));z0=Math.min(...a.map(p=>p[1]));z1=Math.max(...a.map(p=>p[1]));y+=P[1]}
 const r=[x0,z0,x1,z1,y,cls.startsWith('sf:grass')?1:0,R0||0,R1||0];if((x1-x0)*(z1-z0)>9e4)return;for(let i=Math.floor(x0/16);i<=Math.floor(x1/16);i++)for(let j=Math.floor(z0/16);j<=Math.floor(z1/16);j++){const k=i*4096+j;let a=COV.get(k);if(!a)COV.set(k,a=[]);a.push(r);if(r[5])a.g=1}}
/* the top layer at a spot */
const covAt=(x,z)=>{const a=COV.get(Math.floor(x/16)*4096+Math.floor(z/16));let b=null;if(a)for(const p of a)if(x>p[0]&&x<p[2]&&z>p[1]&&z<p[3]&&(!b||p[4]>=b[4])){if(p[7]){const d=Math.hypot(x-(p[0]+p[2])/2,z-(p[1]+p[3])/2);if(d<p[6]||d>p[7])continue}b=p}return b};
/* ---------- the hour ---------- */
const DAWN={hz:[.62,.40,.40],zn:[.07,.12,.36],st:.25,fog:[.42,.36,.44],amb:[.42,.4,.48],sun:1.8,inside:1.05,day:.36,sky:[.62,.62,.78],sc:[1,.62,.42],sun1:.35,cv:.55},DUSK={hz:[.26,.19,.33],zn:[.022,.035,.13],st:.55,fog:[.2,.17,.27],amb:[.34,.32,.42],sun:1.3,inside:1,day:.13,sky:[.36,.36,.56],sc:[.8,.35,.3],sun1:.0,cv:.55};
const KEYS=()=>[[0,TODP[5]],[285,TODP[5]],[345,DAWN],[430,TODP[0]],[620,TODP[1]],[930,TODP[1]],[1085,TODP[2]],[1200,TODP[3]],[1262,DUSK],[1330,TODP[4]],[1440,TODP[5]]];
let todC=null,todM=-9;
function tod(m){m=((m%1440)+1440)%1440;const PL=typeof CLIME!=='undefined'?CLIME.sky:null;ATMO.air(PL);const pk=PL?PL.pk:.98,hs=PL?PL.hs:1,q=Math.round(m*4)/4,wk=Math.round(WX.cloud*60)+':'+Math.round(WX.fog*30)+(PL?':'+PL.k+pk+hs:'')+(ATMO.ecl||'');if(todC&&todM===q&&todC.wk===wk)return todC;const K=KEYS();let i=0;while(i<K.length-2&&K[i+1][0]<=q)i++;const a=K[i][1],b=K[i+1][1],t=(q-K[i][0])/(K[i+1][0]-K[i][0]),o={};for(const k in a){if(k==='el')continue;o[k]=Array.isArray(a[k])?a[k].map((v,j)=>v+(b[k][j]-v)*t):a[k]+((b[k]===undefined?a[k]:b[k])-a[k])*t}
 // where the sun is: up at six, over the south at about one, down at twenty past eight
 const s=(q-350)/(1228-350),an=s*Math.PI,el=Math.sin(an)*pk;let d;if(s>-.01&&s<1.01){const e=Math.max(.045,el);d=[Math.cos(an)*Math.cos(e),Math.sin(e),(Math.sin(an)*Math.cos(e)*.8+.12)*hs];o.sun1*=Math.min(1,Math.max(0,el*9))}else{d=[-.46,.5,-.55];o.sun1=0;o.moon=1}
 const l=Math.hypot(...d);o.d=d.map(v=>Math.round(v/l*400)/400);
 /* and where it really is, under the edge of the world included: dusk goes on for as long as the sun is near */
 let sd;if(s>=0&&s<=1)sd=[Math.cos(an)*Math.cos(el),Math.sin(el),(Math.sin(an)*Math.cos(el)*.8+.12)*hs];else{const n=((q<350?q+1440:q)-1228)/562,b=Math.PI*n;sd=[-Math.cos(b),-Math.sin(b)*.45,.12*Math.cos(2*b)-.8*Math.sin(b)]}{const L=Math.hypot(...sd);sd=sd.map(v=>v/L)}
 const r=wxApply(o),A=ATMO.at({sd,cloud:WX.cloud});r.sd=sd;r.A=A;r.hz=A.hz;r.zn=A.zn;if(ATMO.ecl){const e=ATMO.ecl*ATMO.ecl*ATMO.ecl;r.day*=1-.86*e;r.sun1*=1-.97*e}
 /* the sun as it reaches the ground: full strength between the clouds until there is no between */
 {const c=Math.min(1,Math.max(0,(WX.cloud-.38)/.5)),w=(1-c*c*(3-2*c))*Math.min(1,Math.max(0,(sd[1]+.012)/.04));r.sun=0;r.sunC=A.sun.map(v=>v*w)}
 r.d=o.d;r.moon=o.moon||0;r.wk=wk;todM=q;return todC=r}
/* ---------- lamps ---------- */
/* a lamp: {x,y,z,r reach,c [r,g,b],k strength,g group}. The map is drawn again when a group goes out */
const LAMPS=[],GRP=new Float32Array(10).fill(1);let lampCv=null,skyV=null,MAPB=null,lampDirty=false;
function lampMap(b,tops){if(b)MAPB=b;const{x0,z0,x1,z1,m}=MAPB,w=Math.round((x1-x0)/m),h=Math.round((z1-z0)/m),A=new Float32Array(w*h*3);
 /* what stands on each metre of ground, so that no lamp shines through a building */if(tops){const H=MAPB.H=new Float32Array(w*h);for(const t of tops){if(t[4]<2.5)continue;const a=Math.max(0,Math.ceil((t[0]-x0)/m-.5)),c=Math.min(w-1,Math.floor((t[2]-x0)/m-.5)),e=Math.max(0,Math.ceil((t[1]-z0)/m-.5)),f=Math.min(h-1,Math.floor((t[3]-z0)/m-.5));for(let j=e;j<=f;j++)for(let i=a;i<=c;i++)if(t[4]>H[j*w+i])H[j*w+i]=t[4]}}
 const H=MAPB.H,clear=(l,x,z)=>{if(!H)return 1;const dx=x-l.x,dz=z-l.z,d=Math.hypot(dx,dz),y=l.y===undefined?2.4:l.y;for(let s=1.2;s<d-1.2;s+=1){const k=s/d,a=Math.floor((l.x+dx*k-x0)/m),b=Math.floor((l.z+dz*k-z0)/m);if(a>=0&&b>=0&&a<w&&b<h&&H[b*w+a]>y*(1-k)+1.2)return 0}return 1};
 for(const l of LAMPS){const k=l.k*(l.g===undefined?1:GRP[l.g])*(l.off?0:1);if(k<=0)continue;const R=l.r,a=Math.max(0,Math.floor((l.x-R-x0)/m)),c=Math.min(w-1,Math.ceil((l.x+R-x0)/m)),e=Math.max(0,Math.floor((l.z-R-z0)/m)),f=Math.min(h-1,Math.ceil((l.z+R-z0)/m));
  for(let j=e;j<=f;j++){const dz=(j+.5)*m+z0-l.z;for(let i=a;i<=c;i++){const dx=(i+.5)*m+x0-l.x;let d=Math.hypot(dx,dz)/R;if(d>=1)continue;let v=(1-d)*(1-d)*k;if(!l.box&&!clear(l,l.x+dx,l.z+dz))continue;if(l.box){const q=l.box;v=k*Math.max(0,1-Math.max(0,Math.max(q[0]-l.x-dx,l.x+dx-q[2],q[1]-l.z-dz,l.z+dz-q[3]))/R);v*=v/k}const o=(j*w+i)*3;A[o]+=l.c[0]*v;A[o+1]+=l.c[1]*v;A[o+2]+=l.c[2]*v}}}
 const D=lampCv&&lampCv.length===w*h*4?lampCv:(lampCv=new Uint8Array(w*h*4));for(let i=0,n=w*h;i<n;i++){D[i*4]=Math.min(255,Math.sqrt(A[i*3]/6)*255);D[i*4+1]=Math.min(255,Math.sqrt(A[i*3+1]/6)*255);D[i*4+2]=Math.min(255,Math.sqrt(A[i*3+2]/6)*255);D[i*4+3]=skyV?skyV[i]:255}
 if(U.lampT.value)U.lampT.value.dispose();const t=new T.DataTexture(D,w,h,T.RGBAFormat,T.UnsignedByteType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;U.lampT.value=t;U.lampR.value.set(x0,z0,1/(x1-x0),1/(z1-z0));lampDirty=false}
/* the same for the country, once and more coarsely. sky(x,z) is how much of the sky gets through, 0 to 1 */
function lampMap2(b,sky){const{x0,z0,x1,z1,m}=b,w=Math.round((x1-x0)/m),h=Math.round((z1-z0)/m),A=new Float32Array(w*h*3);let n=0;
 for(const l of LAMPS){const k=l.k*(l.off?0:1),R=l.r;if(k<=0||Math.abs(l.x)<430&&l.z>-310&&l.z<340)continue;n++;const a=Math.max(0,Math.floor((l.x-R-x0)/m)),c=Math.min(w-1,Math.ceil((l.x+R-x0)/m)),e=Math.max(0,Math.floor((l.z-R-z0)/m)),f=Math.min(h-1,Math.ceil((l.z+R-z0)/m));for(let j=e;j<=f;j++)for(let i=a;i<=c;i++){const d=Math.hypot((i+.5)*m+x0-l.x,(j+.5)*m+z0-l.z)/R;if(d>=1)continue;const v=(1-d)*(1-d)*k,o=(j*w+i)*3;A[o]+=l.c[0]*v;A[o+1]+=l.c[1]*v;A[o+2]+=l.c[2]*v}}
 const D=new Uint8Array(w*h*4);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=j*w+i;for(let c=0;c<3;c++){const v=A[o*3+c];D[o*4+c]=v?Math.min(255,Math.sqrt(v/6)*255):0}D[o*4+3]=255*sky(x0+(i+.5)*m,z0+(j+.5)*m,i,j)}
 const t=new T.DataTexture(D,w,h,T.RGBAFormat,T.UnsignedByteType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;U.lampT2.value=t;U.lampR2.value.set(x0,z0,1/(x1-x0),1/(z1-z0));return n}
/* how much sky each bit of ground can see, from how tall the things round it are. H(x,z) gives a height */
function skyMap(b,H){const{x0,z0,x1,z1,m}=b,w=Math.round((x1-x0)/m),h=Math.round((z1-z0)/m),s=4,cw=Math.ceil((x1-x0)/s)+1,ch=Math.ceil((z1-z0)/s)+1,ht=new Float32Array(cw*ch),C=new Float32Array(cw*ch);
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++)ht[j*cw+i]=H(x0+i*s,z0+j*s);const DR=[];for(let a=0;a<12;a++)DR.push([Math.cos(a*Math.PI/6),Math.sin(a*Math.PI/6)]);
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){let v=0;for(const[dx,dz]of DR){let t=0;for(let r=1.2;r<16;r*=1.35){const a=Math.round(i+dx*r),b2=Math.round(j+dz*r);if(a<0||b2<0||a>=cw||b2>=ch)break;const q=ht[b2*cw+a]/(r*s);if(q>t)t=q}v+=1-t/Math.sqrt(1+t*t)}C[j*cw+i]=v/12}
 /* the foot of a wall falls in a square that's mostly building, and a building can't see the sky. So those go by the open ground beside them, or every shady wall would be black */
 {const C0=C.slice();for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const o=j*cw+i;if(ht[o]<3)continue;let s=0,n=0;for(let b2=-3;b2<=3;b2++)for(let a=-3;a<=3;a++){const x=i+a,z=j+b2;if(x<0||z<0||x>=cw||z>=ch)continue;const q=z*cw+x;if(ht[q]<3){const k=1/(1+a*a+b2*b2);s+=C0[q]*k;n+=k}}C[o]=Math.max(C0[o],n?s/n*.92:.24)}}
 skyV=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const fx=i*m/s,fz=j*m/s,a=Math.min(cw-2,fx|0),b2=Math.min(ch-2,fz|0),u=fx-a,v=fz-b2,p=b2*cw+a;skyV[j*w+i]=255*Math.min(1,(C[p]*(1-u)+C[p+1]*u)*(1-v)+(C[p+cw]*(1-u)+C[p+cw+1]*u)*v)}}
/* ---------- shadows over the whole city ---------- */
/* Two maps side by side in one picture: on the left everything for six hundred metres, on the right the nearest hundred and fifty, four times as fine. Only one of them is ever drawn again in a frame */
let farRT=null;const farScene={s:null,half:640,c:[0,0,15]},FMAP=[{h:640,c:[0,0,15],k:'',at:0,mv:130,sn:160,w:900},{h:150,c:[1e9,0,0],k:'',at:0,mv:34,sn:12,w:250}];
function farShadow(d){const cp=G.cam.position,r=G.r,now=performance.now();if(!farScene.s)return;const R=G.q==='low'?1024:QUALITY[G.q].air>12?2048:1536;
 if(farRT&&farRT.height!==R){farRT.dispose();farRT=null;FMAP[0].k=FMAP[1].k=''}if(!farRT)farRT=new T.WebGLRenderTarget(R*2,R,{type:T.HalfFloatType,format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});
 for(const i of[1,0]){const F=FMAP[i],C=F.c;if(Math.abs(cp.x-C[0])>F.mv||Math.abs(cp.z-C[2])>F.mv||Math.abs(cp.y-C[1])>F.mv*1.5+20){C[0]=Math.round(cp.x/F.sn)*F.sn;C[2]=Math.round(cp.z/F.sn)*F.sn;C[1]=i?cp.y-4:Math.max(0,cp.y-20)}
  const k=d.join()+C.join()+WD.reg;if(k===F.k||now-F.at<F.w&&F.k&&!G.meterCut)continue;F.k=k;F.at=now;const sc=i?castScene(WD.reg,1):farScene.s;
  const D=v3(...d).normalize(),h=F.h,far=h*2+300,c=v3(...C),p=c.clone().addScaledVector(D,h+140),cam=new T.OrthographicCamera(-h,h,h,-h,.1,far);cam.position.copy(p);cam.up.set(0,1,0);cam.lookAt(c);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();const q=i?['sunFm2','sunFp2','sunFd2','sunFf2']:['sunFm','sunFp','sunFd','sunFf'];U[q[0]].value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);U[q[1]].value.copy(c);U[q[2]].value.copy(D);/* depth counts from the middle of the map, where half precision is finest; from the far end it came in steps you could see as stripes on every slope */U[q[3]].value=far;
  const u=bakeMats().sdep.uniforms;u.cp.value.copy(c);u.sd.value.copy(D);u.far.value=far;const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha(),o=r.getRenderTarget(),rz=G.revZOn;G.revZOn=false;farRT.viewport.set(i*R,0,R,R);farRT.scissor.set(i*R,0,R,R);farRT.scissorTest=true;r.setRenderTarget(farRT);r.setClearColor(0xffffff,1);r.autoClear=true;r.clear();r.render(sc,cam);r.setRenderTarget(o);r.setClearColor(cc,ca);r.autoClear=ac;G.revZOn=rz;U.sunFT.value=farRT.texture;U.sunFon.value=1;if(!G.meterCut&&FMAP[1-i].k)break}}
/* ---------- shadows of things that move ---------- */
let dynRT=null,dynMt=null;const dyn={s:null,mats:null};
/* depth as the sun sees it, for instances */
function dynMat(){if(dynMt)return dynMt;dynMt=new T.ShaderMaterial({uniforms:{cp:{value:v3()},sd:{value:v3()},far:{value:1}},side:T.DoubleSide,vertexShader:'varying vec3 wp;void main(){wp=(instanceMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:'uniform vec3 cp,sd;uniform float far;varying vec3 wp;void main(){gl_FragColor=vec4(dot(cp-wp,sd)/far,0.,0.,1.);}'});return dynMt}
function dynShadow(d,at){if(NL.U.nlOn.value)return;if(!dyn.s||!dyn.s.children.some(c=>c.visible&&(c.count===undefined||c.count>0))){U.dynOn.value=0;return}const r=G.r,res=G.q==='low'?512:QUALITY[G.q].air>12?2048:1024;if(!dynRT||dynRT.width!==res){if(dynRT)dynRT.dispose();dynRT=new T.WebGLRenderTarget(res,res,{type:T.HalfFloatType,format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});dyn.c=new T.OrthographicCamera(-1,1,1,-1,.1,1)}
 const h=34,D=v3(...d).normalize(),st=h*2/res,cam=dyn.c,far=170;const c=v3(at[0],at[2]||0,at[1]);cam.left=cam.bottom=-h;cam.right=cam.top=h;cam.far=far;cam.up.set(0,1,0);cam.position.copy(c).addScaledVector(D,80);cam.lookAt(c);cam.updateMatrixWorld(true);
 // move in whole texels so edges don't crawl
 const q=c.clone().applyMatrix4(cam.matrixWorldInverse),e=cam.matrixWorld.elements,sx=Math.round((e[12]*e[0]+e[13]*e[1]+e[14]*e[2])/st)*st-(e[12]*e[0]+e[13]*e[1]+e[14]*e[2]),sy=Math.round((e[12]*e[4]+e[13]*e[5]+e[14]*e[6])/st)*st-(e[12]*e[4]+e[13]*e[5]+e[14]*e[6]);cam.position.x+=e[0]*sx+e[4]*sy;cam.position.y+=e[1]*sx+e[5]*sy;cam.position.z+=e[2]*sx+e[6]*sy;cam.updateMatrixWorld(true);cam.updateProjectionMatrix();
 U.dynM.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);U.dynP.value.copy(c);U.dynF.value=far;for(const m of[dynMat(),...(dyn.mats||[])]){m.uniforms.cp.value.copy(c);m.uniforms.sd.value.copy(D);m.uniforms.far.value=far}
 const ac=r.autoClear,cc=r.getClearColor(new T.Color()),ca=r.getClearAlpha(),o=r.getRenderTarget(),rz=G.revZOn;G.revZOn=false;r.setRenderTarget(dynRT);r.setClearColor(0xffffff,1);r.autoClear=true;r.clear();r.render(dyn.s,cam);r.setRenderTarget(o);r.setClearColor(cc,ca);r.autoClear=ac;G.revZOn=rz;U.dynT.value=dynRT.texture;U.dynOn.value=1}
/* ---------- each frame ---------- */
const DL=[];/* moving lamps wanted this frame: {p:[x,y,z],r,d:[x,y,z],cos,c:[r,g,b],pri} */
function frame(dt,D){const e=G.meterCut?1:Math.min(1,dt*3),L=(c,k)=>c.map(v=>lin(v)*k);
 const A=ATMO.cur||D.A,mv=D.moon&&D.day<.05?1:0;const set=(u,a)=>{u.value.x+=(a[0]-u.value.x)*e;u.value.y+=(a[1]-u.value.y)*e;u.value.z+=(a[2]-u.value.z)*e};
 // after dark the glow of the city itself is on the clouds
 const gl=(1-Math.min(1,D.day*2.5)),tw=WORLD.mode==='world'&&!WORLD.city?.35:1,gw=[.085,.072,.10].map(v=>v*gl*tw*(1+.6*WX.cloud));set(U.skyC,A.up.map((v,i)=>v+gw[i]));set(U.hzC,A.hz);set(U.znC,A.zn);for(const[i,k]of[[0,.75],[1,.25]]){const s=U.shC.value[i];s.x+=gw[0]*k;s.y+=gw[1]*k;s.z+=gw[2]*k}
 /* moonlight is only sunlight, a very long way down */
 const wild=WORLD.mode==='world'?!WORLD.city:TOWN.out(G.cam.position.x,G.cam.position.z);ATMO.U.wl.value+=((wild?1:0)-ATMO.U.wl.value)*e;/* out here the moon and the stars are all the light there is, and eyes get used to it */if(wild)for(const[i,k]of[[0,.75],[1,.25]]){const s=U.shC.value[i];s.x+=.036*gl*k;s.y+=.046*gl*k;s.z+=.074*gl*k}
 const mn=mv?(wild?.30:.075)*(1-WX.cloud*.85):0,sn=D.sunC.map((v,i)=>v+[.66,.76,1][i]*mn);set(U.sunCol,sn);set(U.sunTn,D.sc);const ga=U.gndA.value,ct=WORLD.mode==='world'?!!WORLD.city:!TOWN.out(G.cam.position.x,G.cam.position.z);set(U.gndA,typeof SEA!=='undefined'&&SEA.in?[.25,.25,.24]:typeof HELM!=='undefined'&&HELM.me?[.11,.16,.19]:ct||typeof SEA!=='undefined'&&SEA.near[0]&&SEA.near[0].d<.5?[.27,.25,.22]:[.17,.18,.09]);const sy=Math.max(D.d[1],.05);set(U.gndC,[0,1,2].map(i=>['x','y','z'].map(k=>ga[k])[i]*(sn[i]*sy*.45+A.up[i])+gw[i]*.3));
 U.day.value+=(D.day-U.day.value)*e;U.tm.value=performance.now()/1000%3600;U.flashC.value=WX.flash*.9;U.windC.value.set(WX.wind[0],WX.wind[1]);
 {const w=WX.cloud;U.cloudK.value+=((w>.02&&w<.92&&!mv?.84*(1-Math.max(0,(w-.55)/.37)):0)-U.cloudK.value)*e}
 const fg=API.fogK!==undefined?API.fogK+.0045*WX.fog*WX.fog+.00002*gl:.00058+.0052*WX.fog+.0006*gl;U.fogP.value.set(fg,.00010*(1+1.6*WX.cloud*.4),API.fogK!==undefined?.0006:.012,0);
 for(let i=0;i<10;i++)U.lampOn.value[i]=GRP[i]*LK;
 {/* who's still up. Every window has its own number, and goes dark when this drops past it: so they go out one at a time, all over town, and there's always a few left at four in the morning */const h=((WORLD.t()/60)%24+24)%24,lp=L=>{for(let i=1;i<L.length;i++)if(h<=L[i][0]){const[a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(h-a[0])/(b[0]-a[0])}return L[0][1]},R0=WORLD.C?WORLD.C.rich:.6,f=WORLD.feast?.14:0;U.occ.value.set(lp([[0,.22],[1,.11],[3,.045],[5,.07],[6.6,.34],[8,.26],[10,.16],[16,.22],[18,.52],[20.5,.66],[22.4,.50],[24,.22]])+f,lp([[0,.10],[5,.06],[7,.28],[9,.72],[17,.74],[19,.46],[21,.24],[24,.10]])*(.8+.3*R0),lp([[0,.50],[2,.34],[6,.34],[8,.88],[20,.94],[22.5,.72],[24,.50]]),lp([[0,.16],[6,.10],[9,.45],[18,.5],[22,.3],[24,.16]]))}
 const lit=1-Math.min(1,Math.max(0,(D.day*(1-.32*WX.cloud)-.26)/.22));LK=lit;U.lampK.value=lit*2.1;if(lampDirty)lampMap();
 DL.sort((a,b)=>(b.pri||0)-(a.pri||0));{const w=WORLD.mode==='world';NL.frame(dt,D.sun1<.05?LK:0,w?WORLD.LL:LAMPS,GRP,dyn.s,[dynMat(),...(dyn.mats||[])],w?(x,z)=>WORLD.soil(x,z)||0:(x,z)=>TOWN.out(x,z)?LAND.soil(x,z)||0:0,DL)}for(let i=0;i<6;i++){const q=DL[i],P=U.dlP.value[i];if(!q){P.w=0;continue}P.set(q.p[0],q.p[1],q.p[2],q.r);if(q.d)U.dlD.value[i].set(q.d[0],q.d[1],q.d[2],q.cos);else U.dlD.value[i].set(0,0,0,-2);U.dlC.value[i].set(q.c[0],q.c[1],q.c[2])}DL.length=0}
let LK=1;
const API={redoFar(){FMAP[0].k=FMAP[1].k=''},COV,covAt,cover,init,mat,Geo,U,LAMPS,GRP,DL,tod,tileOf,lampMap,lampMap2,skyMap,farShadow,farScene,dyn,dynMat,dynShadow,frame,setTex,tex2,requal,hex,LIB,VS,roots,TX,relamp(){lampDirty=true},cutTex,get lit(){return LK},Buf};return API})();
