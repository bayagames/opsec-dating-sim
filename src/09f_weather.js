/* ============ WEATHER ============ */
/* The week has weather, and it follows the story: fine while everyone arrives, rain on Wednesday night, a storm on
   Friday, washed clean on Saturday, and on Sunday afternoon it rains again, the way it did twenty years ago. Clouds
   take the sun away (todNow), rain falls only where there's open sky above (a depth map drawn from straight up, glass
   roofs included), it wets the ground, fills puddles, runs down windows, and you hear it from indoors.
     cloud 0..1 sun gone   rain 0..1   wet 0..1 the ground   fog 0..1 thick air   mist density on the ground
     wind [x,z] m/s        bolt: lightning now and then */
const WXK={
 clear:{cloud:0,rain:0,wet:0,fog:0,mist:0,wind:[.4,.2],n:'Clear'},
 fair:{cloud:.12,rain:0,wet:0,fog:.05,mist:0,wind:[.9,.3],n:'Fair'},
 dawn:{cloud:.18,rain:0,wet:.12,fog:.5,mist:.045,wind:[.2,.1],n:'Mist'},
 cloudy:{cloud:.72,rain:0,wet:0,fog:.2,mist:0,wind:[1.4,.5],n:'Cloudy'},
 fresh:{cloud:.25,rain:0,wet:.62,fog:.25,mist:.02,wind:[1,.4],n:'After the rain'},
 drizzle:{cloud:.88,rain:.35,wet:.75,fog:.45,mist:.012,wind:[1.1,.5],n:'Drizzle'},
 rain:{cloud:1,rain:.8,wet:1,fog:.6,mist:.02,wind:[1.9,.8],n:'Rain'},
 storm:{cloud:1,rain:1,wet:1,fog:.75,mist:.03,wind:[4.2,1.7],bolt:1,n:'Storm'},
 dust:{cloud:.22,rain:0,wet:0,fog:.9,mist:.02,wind:[6.5,2.6],n:'Blowing sand'}};
const WXDAYS=[
 ['fair','fair','cloudy','drizzle','rain','rain'],
 ['clear','clear','clear','fair','clear','clear'],
 ['dawn','fair','fair','cloudy','fair','clear'],
 ['cloudy','fair','cloudy','drizzle','rain','rain'],
 ['fresh','fair','clear','clear','clear','clear'],
 ['fair','cloudy','cloudy','drizzle','storm','storm'],
 ['fresh','fair','clear','clear','fair','dawn'],
 ['cloudy','cloudy','rain','rain','drizzle','fresh'],
 ['clear','clear','fair','clear','clear','clear']];
const WX={k:null,cloud:0,rain:0,wet:0,fog:0,mist:0,wind:[.4,.2],bolt:0,flash:0,next:9};
function wxKey(){if(TT.on)return TITLESHOTS[TT.i].wx||'clear';if(!S)return'clear';if(S.city)return PLAY.wx();if(S.hz)return'clear';if(S.epilogue)return'fair';const d=WXDAYS[clamp(S.day,0,8)]||WXDAYS[8];return d[clamp(S.slot,0,5)]}
function wxNow(){return WX}
function wxTick(dt){const k=wxKey(),W=WXK[k],e=WX.k===null||WX.k!==k&&(G.meterCut||WX.day!==(S&&S.day))||WX.tt!==(TT.on?TT.i:-1)?1:Math.min(1,dt*.35);WX.k=k;WX.day=S&&S.day;WX.tt=TT.on?TT.i:-1;
 /* up is how far above it you are, in an aircraft or on top of a mountain (44b_deck). Nothing falls on you up there */
 const up=S&&S.city&&!TT.on?WX.up||0:0,f=Math.abs(up-(WX.up0||0))>.1?1:e;WX.up0=up;WX.deck=(WX.deck||0)+(W.cloud-(WX.deck||0))*e;for(const q of['cloud','rain','wet','fog','mist'])WX[q]+=(W[q]*(1-up*(q==='cloud'?.93:1))-WX[q])*(up>0?Math.max(f,Math.min(1,dt*2)):q==='wet'&&f<1&&W.wet<WX.wet?f*.08:f);/* it's wet for a good while after it stops */for(const i of[0,1])WX.wind[i]+=(W.wind[i]-WX.wind[i])*e;
 // lightning: a flash or two, and the thunder a little after it
 WX.flash=Math.max(0,WX.flash-dt*(WX.flash>.5?9:3.2));if(W.bolt&&G.ok){WX.next-=dt;if(WX.next<=0){WX.next=11+Math.random()*22;const far=Math.random();WX.flash=1.1-far*.5;setTimeout(()=>{WX.flash=Math.max(WX.flash,.9-far*.4)},130+Math.random()*90);setTimeout(()=>{if(WX.k===k&&S&&S.inWorld)wxThunder(far)},500+far*2600)}}
 const U=G.wetU;if(U){{const t=performance.now();if(!(WX.snT>t)){WX.snT=t+900;let k=0;if(S&&S.inWorld&&WD.reg==='world'&&typeof WORLD!=='undefined'&&WORLD.on){const q=WORLD.stuff(WD.x,WD.z);k=q&&q.sn>.3||CLIME.on&&CLIME.t<0?1:0}WX.snow=k}}U.wetK.value=WX.snow?0:WX.wet;U.rainK.value=WX.snow?0:WX.rain;U.wetT.value=performance.now()/1000%600;const A=WD.areaA;U.wetFar.value=A&&A.out?1:0}
 wxSound(dt)}
/* the hour's light under this sky */
const TODC=new Map();
function wxTod(P){const c=Math.round(WX.cloud*40)/40;if(c<=0&&WX.fog<.02)return P;const key=TODP.indexOf(P)+':'+c+':'+Math.round(WX.fog*20);let q=TODC.get(key);if(q)return q;if(TODC.size>80)TODC.clear();
 TODC.set(key,q=wxApply(P,c));return q}
function wxApply(P,c){if(c===undefined)c=WX.cloud;
 const g=(a,k,m)=>{const l=(a[0]*.3+a[1]*.59+a[2]*.11)*(m||1);return[a[0]+(l*.96-a[0])*k,a[1]+(l-a[1])*k,a[2]+(l*1.06-a[2])*k]},d=P.day,n=1-d;
 return Object.assign({},P,{hz:g(P.hz,c*.9,1-.28*c*d+.35*c*n),zn:g(P.zn,c*.92,1+.9*c*d+1.6*c*n),fog:g(P.fog,c*.85,1-.2*c*d+.3*c*n),amb:g(P.amb,c*.7,1-.16*c),sky:g(P.sky,c*.7,1-.34*c).map((v,i)=>v+c*n*[.03,.026,.026][i]),sc:g(P.sc,c*.6,1),sun1:P.sun1*Math.pow(1-c,1.4),sun:P.sun*(1-.3*c),inside:1+(P.inside-1)*(1-c*.6),day:P.day*(1-.18*c),cv:P.cv+c*.9,ov:c*c})}
/* ---- wet surfaces: added to every material that knows how much sky it sees ---- */
G.wetU={wetK:{value:0},rainK:{value:0},wetT:{value:0},wetFar:{value:0},rnSM:{value:null},rnM:{value:null},rnP:{value:null},rnD:{value:null},rnF:{value:1},rnOn:{value:0}};
const RAINPT=`uniform sampler2D rnSM;uniform mat4 rnM;uniform vec3 rnP,rnD;uniform float rnF,rnOn;
 // is this point out in the rain? (-1: too far from the camera to know)
 float rainAt(vec3 p){if(rnOn<.5)return -1.;vec4 c=rnM*vec4(p,1.);if(max(abs(c.x),abs(c.y))>.97)return -1.;return texture2D(rnSM,c.xy*.5+.5).r*rnF>dot(rnP-p,rnD)-.09?1.:0.;}
`;
const WETGL=`uniform float wetK,rainK,wetT,wetFar;${RAINPT}
#ifndef WETPU
#define WETPU 1.
#endif
 vec2 ripple(vec2 p){vec2 s=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?3.1:4.3)+float(k)*17.,i=floor(q),f=fract(q)-.5;vec3 h=fract(sin(vec3(dot(i,vec2(127.1,311.7)),dot(i,vec2(269.5,183.3)),dot(i,vec2(419.2,371.9))))*43758.5453);float a=fract(wetT*(.9+.5*h.x)+h.z),r=a*.42;vec2 d=f-(h.xy-.5)*.5;float l=length(d);s+=d/max(l,.01)*sin((l-r)*42.)*smoothstep(.09,0.,abs(l-r))*(1.-a);}return s;}
 // x: how wet, y: how much of it is standing water
 vec2 wetness(vec3 p,vec3 n,float sky){if(wetK<.01||n.y<-.2)return vec2(0.);float o=0.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;vec3 q=p+n*.12;float a=rainAt(q);if(a<0.)o=wetFar*smoothstep(.3,.62,sky);else{o=a;for(int i=0;i<3;i++){float t=j+float(i)*2.0944;o+=max(rainAt(q+vec3(cos(t),0.,sin(t))*.45),0.);}o*=.25;}
  o*=wetK*(n.y>.6?1.:.55);float pu=smoothstep(1.02-.5*wetK,1.12-.5*wetK,vm(p*vec3(.42,0.,.42)+3.)*.75+vm(p*vec3(1.7,0.,1.7))*.35)*step(.97,n.y)*WETPU;return vec2(o,o*pu);}
`;
/* ---- falling rain, and what it does when it lands ---- */
function rainMesh(){const T=G.T,q=QUALITY[G.q],N=q.air>12?3200:q.air?1700:900,M=q.air>12?1100:500;if(G.rain&&G.rain.q===G.q)return G.rain;if(G.rain){for(const m of[G.rain.a,G.rain.b]){G.scene.remove(m);m.geometry.dispose();m.material.dispose()}}
 const geo=(n,pos)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));g.setIndex([0,1,2,0,2,3]);const s=new Float32Array(n*4);for(let i=0;i<n*4;i++)s[i]=Math.random();g.setAttribute('seed',new T.InstancedBufferAttribute(s,4));g.instanceCount=n;return g};
 const U=Object.assign({t:{value:0},cam:{value:new T.Vector3()},wind:{value:new T.Vector2()},sno:{value:0},col:{value:new T.Color()},am:{value:1},lp:{value:Array.from({length:6},()=>new T.Vector4())},lc:{value:Array.from({length:6},()=>new T.Vector4())}},G.wetU),
  head=`attribute vec4 seed;uniform float t,am,sno;uniform vec3 cam,col;uniform vec2 wind;uniform vec4 lp[6],lc[6];varying vec3 vC;varying vec2 vU;varying float vA;${RAINPT}
  // the drops pick up whatever lamps are near them
  vec3 lit(vec3 p){vec3 c=col;for(int i=0;i<6;i++){float d=distance(p,lp[i].xyz),k=max(0.,1.-d/max(lp[i].w,.1));c+=lc[i].rgb*k*k;}return c;}`,
  mk=(g,vs,fs)=>{const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:head+vs,fragmentShader:fs,transparent:true,depthWrite:false,side:T.DoubleSide,...glowBlend()}));m.frustumCulled=false;m.renderOrder=5;m.userData.noAO=1;m.visible=false;G.scene.add(m);return m};
 const a=mk(geo(N,[-1,0,0,1,0,0,1,1,0,-1,1,0]),`void main(){vec3 B=vec3(26.,15.,26.),v=sno>.5?vec3(wind.x*.8,-1.15-.7*seed.w,wind.y*.8):vec3(wind.x,-9.2-2.6*seed.w,wind.y),C=cam-B*.5+vec3(0.,2.6,0.),p=C+mod(seed.xyz*B+v*t-C,B);float on=step(seed.w*.999,am);if(on>0.&&rainAt(p)<.5)on=0.;vec3 d=normalize(v),e=p-cam;float l=length(e);vec3 r=normalize(cross(d,e));
   if(sno>.5)p+=vec3(sin(t*1.7+seed.x*40.),0.,cos(t*1.3+seed.y*40.))*.16;vec3 w=p+d*(position.y-.5)*(.34+.3*seed.w)+r*position.x*(.003+.0014*l);if(sno>.5){float z=.007+.008*seed.w+.0011*l;vec3 up=normalize(cross(e,r));w=p+(r*position.x+up*(position.y*2.-1.))*z;}vU=vec2(position.x,position.y);vC=lit(p);vA=on*smoothstep(.5,1.6,l)*(1.-smoothstep(9.,13.,l))*(.5+.5*seed.y);gl_Position=on>0.?projectionMatrix*viewMatrix*vec4(w,1.):vec4(2.,2.,2.,1.);}`,
  `uniform float sno;varying vec3 vC;varying vec2 vU;varying float vA;void main(){float a=(1.-vU.x*vU.x)*smoothstep(0.,.35,vU.y)*smoothstep(1.,.6,vU.y);if(sno>.5)a=smoothstep(1.,.35,length(vec2(vU.x,vU.y*2.-1.)))*1.5;gl_FragColor=vec4(min(vC,vec3(3.)),a*vA*.62);}`);
 const b=mk(geo(M,[-1,0,0,1,0,0,1,1,0,-1,1,0]),`float h1(float n){return fract(sin(n)*43758.5453);}void main(){float k=t*(1.8+seed.w*.8)+seed.x*9.,c=fract(k),i=floor(k)+seed.y*771.;vec2 B=vec2(22.),o=cam.xz-B*.5,z=o+mod(vec2(h1(i*12.99),h1(i*78.23))*B-o,B);vec3 p=vec3(z.x,cam.y,z.y);float on=0.;
   vec4 q=rnM*vec4(p,1.);if(rnOn>.5&&max(abs(q.x),abs(q.y))<.96&&seed.z<am){float d=texture2D(rnSM,q.xy*.5+.5).r;if(d<.995){p+=rnD*(dot(rnP-p,rnD)-d*rnF);if(abs(p.y-cam.y+1.6)<6.)on=1.;}}
   vec3 e=p-cam;float l=length(e),s=.035+.05*c;vec3 r=normalize(vec3(e.z,0.,-e.x));vec3 w=p+r*position.x*s+vec3(0.,position.y*(.03+.075*sin(c*3.14))*1.1+.004,0.);vU=vec2(position.x,position.y);vC=lit(p+vec3(0.,.3,0.));vA=on*(1.-c)*(1.-smoothstep(7.,11.,l));gl_Position=on>0.?projectionMatrix*viewMatrix*vec4(w,1.):vec4(2.,2.,2.,1.);}`,
  `varying vec3 vC;varying vec2 vU;varying float vA;void main(){float x=abs(vU.x),y=vU.y,a=smoothstep(.32,0.,abs(x-(.35+.5*y)))*(1.-y)+smoothstep(.2,0.,length(vU-vec2(0.,.7)))*.7;gl_FragColor=vec4(min(vC,vec3(3.)),a*vA*.5);}`);
 return G.rain={a,b,U,q:G.q}}
function wxStep(){const W=G.wetU;
 const R=G.regions[WD.reg],on=WX.wet>.02&&G.zones[WD.reg]&&R&&R.obj&&!['under','train'].includes(WD.reg)&&WD.y>-3&&G.revZ;
 if(!on){W.rnOn.value=0;if(G.rain)G.rain.a.visible=G.rain.b.visible=false;return}
 const m=depthFrom('rain',[-Math.round(WX.wind[0]*4)/40,1,-Math.round(WX.wind[1]*4)/40],30,1024,1);W.rnSM.value=m.rt.texture;W.rnM.value.copy(m.m);W.rnP.value.copy(m.p);W.rnD.value.copy(m.d);W.rnF.value=m.f;W.rnOn.value=1;
 /* where it's cold enough, it comes down as snow */const r=WX.rain;if(r<.02){if(G.rain)G.rain.a.visible=G.rain.b.visible=false;return}
 const M=rainMesh(),U=M.U;M.a.visible=true;M.b.visible=!WX.snow;U.sno.value=WX.snow?1:0;U.t.value=performance.now()/1000%600;U.cam.value.copy(G.cam.position);U.wind.value.set(...WX.wind);U.am.value=r;const f=G.fog.color,s=G.skyU.col.value;U.col.value.setRGB(f.r*.7+s.r*.12+.02+WX.flash*.5,f.g*.7+s.g*.12+.025+WX.flash*.5,f.b*.7+s.b*.12+.035+WX.flash*.6);
 for(let i=0;i<6;i++){const q=AIR.L[i];if(q){const l=q.l,c=lcol(l);U.lp.value[i].set(l[0],l[1],l[2],l[6]);U.lc.value[i].set(c[0]*l[7]*q.k*1.3,c[1]*l[7]*q.k*1.3,c[2]*l[7]*q.k*1.3,0)}else U.lp.value[i].set(0,-999,0,1)}}
/* ---- sound: rain in the open, on the roof over your head, or somewhere past a wall ---- */
function wxSound(dt){if(!AU||!AC||AC.state!=='running')return;let N=AU.rain;const A=WD.areaA,world=S&&S.inWorld&&!$('title').classList.contains('on')&&!S.hz;
 const deep=WD.y<-3||['under','train'].includes(WD.reg),out=!!(A&&A.out),r=world&&!deep?WX.snow?0:WX.rain:TT.on&&TITLESHOTS[TT.i].wx?WX.rain*.4:0,v=r*(out?.5:.13),w=world&&out?Math.min(.16,Math.hypot(...WX.wind)*.034):0;
 if(!N){if(v<.004)return;const mk=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=ctxNoise();s.loop=true;const g=gain(AC,AU.amb,0),b=filt(AC,g,type,f,q);s.connect(b);s.start(0,Math.random());return{s,b,g}};N=AU.rain={hiss:mk('bandpass',3200,.35),body:mk('lowpass',620,.4),wind:mk('bandpass',340,.9),d:0}}
 const t=AC.currentTime;N.hiss.g.gain.setTargetAtTime(v*(out?.55:.12),t,.5);N.body.g.gain.setTargetAtTime(v*(out?.5:1.25),t,.5);N.wind.g.gain.setTargetAtTime(w*(.6+.4*Math.sin(t*.37)*Math.sin(t*.9)),t,.6);N.hiss.b.frequency.setTargetAtTime(out?3400:1500,t,.4);
 // single drops: on a sill, a parasol, the glass
 N.d-=dt;if(v>.01&&N.d<=0){N.d=.03+Math.random()*(out?.09:.2);hit(AC,panTo(AC,AU.amb,Math.random()*1.6-.8),t,v*(.1+Math.random()*.25),.02+Math.random()*.03,(out?1400:700)+Math.random()*2600,2.2)}}
function wxThunder(far){if(!AU||!AC||AC.state!=='running')return;const t=AC.currentTime,A=WD.areaA,k=(A&&A.out?1:.5)*(1-far*.55)*(WD.y<-3?.3:1);const d=gain(AC,AU.amb,k*1.5),lp=filt(AC,d,'lowpass',A&&A.out?1800-far*1200:420);if(far<.35)hit(AC,lp,t,.7,.22,1600,.5,'highpass');for(const[a,v,f,l]of[[.03,.8,240,.6],[.2,1,110,2.8],[1.1,.8,80,3.6],[2.1,.45,60,3.4]])hit(AC,panTo(AC,lp,Math.random()-.5),t+a*(1+far),v,l,f,.5,'lowpass')}
/* what people say about it */
const WXLINES={rain:['It\'s absolutely chucking it down.','I walked here from the station. In this. I\'m mostly water now.','Whoever parked their hardware by the roof vent is having a bad evening.','The umbrella stand by the revolving door has become a free-for-all.','You can hear it on the Foyer roof. It\'s quite nice, if you stop thinking about the roof.'],storm:['Did you hear that? That was right over us.','Somebody\'s running a sweepstake on when the power goes.','The antenna people have all gone up to the roof. I know. I know.'],fresh:['Smells good out there after the rain.','The Courtyard\'s one big puddle and somebody\'s already soldered in it.']};
function wxTalk(){const r=WX.rain;return WX.snow?[]:WX.k==='storm'?WXLINES.storm.concat(WXLINES.rain):r>.3?WXLINES.rain:WX.k==='fresh'?WXLINES.fresh:[]}
