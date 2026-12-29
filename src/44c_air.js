/* ============ THE AIR, WHERE THERE'S NOTHING ELSE TO LOOK AT ============
   A street has its lamps. A field at night, a wood at noon and a store room with one bulb have very little, and what makes those places is what's in the air: mist that runs downhill and lies in
   the valleys, light coming through trees in shafts, pollen and dust where the light catches them, fireflies on warm nights, leaves coming down, and in the far north and south the aurora.
   None of it lights anything up. AIRY.set is asked once a frame by the haze (07g_post.js), and says how much of each */
const AIRY=(()=>{const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};let T=null,P=null,I=null,t=0,g0=0,gy=0,gh=4,at=null,st={wild:0,wood:0,dry:0,snow:0,mist:0,lat:0,sea:0,on:0,town:0};
const N=900,BOX=[26,9,26];
const pic=['varying float vk;varying float vb;varying vec3 vP;varying float vr;',
 `float a=1.;vec2 q=gl_PointCoord-.5;float d=length(q);`];
function mesh(){T=G.T;const g=new T.BufferGeometry(),s=new Float32Array(N*4),R=seedR('air');for(let i=0;i<N*4;i++)s[i]=R();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(N*3),3));g.setAttribute('seed',new T.Float32BufferAttribute(s,4));
 const own={k:{value:new T.Vector4()},px:{value:1},lt:{value:0},wy:{value:0},wd:{value:new T.Vector2()}};
 /* k: how many of the points are pollen, fireflies, leaves; each a share from 0 to 1. They live in a box that goes round with you, and one that leaves by one side comes in by the other */
 const box=`attribute vec4 seed;uniform vec4 k;uniform float px,lt,wy;uniform vec2 wd;${pic[0]}vec3 wrap(vec3 p,vec3 b){return cameraPosition+mod(p-cameraPosition+b*.5,b)-b*.5;}`;
 const m=new T.ShaderMaterial({uniforms:Object.assign({},CGL.U,own),transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:box+`uniform sampler2D landT;uniform vec4 landR;uniform float home;
  float gr(vec2 p){return abs(p.x)<472.&&p.y>-352.&&p.y<384.&&home>.5?0.:texture2D(landT,(p-landR.xy)*landR.zw).r;}
  void main(){float i=seed.w,t=lt;vec3 p;float s;vr=seed.x*6.28+t*(.6+seed.y);vb=1.;
   if(i<.40){vk=0.;p=wrap(seed.xyz*vec3(26.,9.,26.)+vec3(wd.x*t*.35+sin(t*.31+seed.y*40.)*.7,sin(t*.23+seed.x*50.)*.5-t*.02,wd.y*t*.35+cos(t*.27+seed.z*40.)*.7),vec3(26.,9.,26.));s=.011+.010*seed.y;vb=i/.40<k.x?1.:0.;}
   else if(i<.82){vk=1.;p=wrap(seed.xyz*vec3(44.,1.,44.)+vec3(sin(t*.21+seed.y*60.)*1.6,0.,cos(t*.17+seed.x*60.)*1.6),vec3(44.,1.,44.));p.y=gr(p.xz)+.7+seed.y*2.9+sin(t*.7+seed.z*30.)*.25;float f=fract(t*(.16+.12*seed.x)+seed.z*7.);vb=(i-.40)/.42<k.y?smoothstep(0.,.12,f)*smoothstep(.55,.22,f):0.;s=.115;}
   else{vk=2.;float f=fract(t*(.055+.03*seed.x)+seed.y);p=wrap(vec3(seed.x*36.+wd.x*f*6.+sin(t*1.3+seed.z*30.)*.6,0.,seed.z*36.+wd.y*f*6.+cos(t*1.1+seed.x*30.)*.6),vec3(36.,1.,36.));float g=gr(p.xz);p.y=g+7.5*(1.-f);vb=(i-.82)/.18<k.z?smoothstep(0.,.06,f)*smoothstep(1.,.97,f):0.;s=.075+.03*seed.y;}
   vP=p;vec4 q=viewMatrix*vec4(p,1.);gl_Position=vb>0.?projectionMatrix*q:vec4(2.,2.,2.,1.);gl_PointSize=clamp(s*px/max(-q.z,.3),vk<.5?1.4:vk<1.5?4.:1.,vk<.5?9.:40.);vb*=smoothstep(.5,1.6,-q.z);}`,
  fragmentShader:`precision highp float;${pic[0]}${CGL.LIB()}
  void main(){${pic[1]}vec3 V=normalize(vP-cameraPosition),c;
   if(vk<.5){a=smoothstep(.5,.1,d);float mu=max(dot(V,sunDir),0.),s=sunAll(vP,sunDir);c=sunCol*s*(.05+.55*mu*mu*mu*mu*mu*mu)*.3183+skyC*.010;gl_FragColor=vec4(c*a*vb,a*vb*.12);}
   else if(vk<1.5){a=exp(-d*d*60.)+.22*exp(-d*d*11.)*step(d,.5);gl_FragColor=vec4(haze(vec3(.62,.95,.16)*1.15,vP)*a*vb*smoothstep(.5,.4,d),0.);}
   else{float cs=cos(vr),sn=sin(vr);q=mat2(cs,sn,-sn,cs)*q;float tw=.25+.75*abs(sin(vr*1.7));float e=length(vec2(q.x*2.1/tw,q.y+q.x*q.x*.8));if(e>.46)discard;float s=sunAll(vP,sunDir);c=mix(vec3(.20,.17,.04),vec3(.28,.11,.03),fract(vr*.159))*(skyC*.9+sunCol*s*.7+lampS(vP,vec3(0.)).rgb*.6)*.3183;gl_FragColor=vec4(haze(c,vP)*vb,vb);}}`});
 P=new T.Points(g,m);P.own=own;P.mat=m;m.uniforms.home={value:1};
 /* the same specks for indoors, lit by the nearest lamps the haze already knows about */
 const mi=new T.ShaderMaterial({uniforms:Object.assign({lp:{value:[]},lc:{value:[]},nl:{value:0},am:{value:new T.Vector3()}},own),transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:box+`uniform vec4 lp[12],lc[12];uniform int nl;uniform vec3 am;varying vec3 vl;
  void main(){float i=seed.w,t=lt;vk=0.;vr=0.;vec3 b=vec3(9.,4.5,9.),p=wrap(seed.xyz*b+vec3(sin(t*.21+seed.y*40.)*.5,sin(t*.17+seed.x*50.)*.4+t*.008,cos(t*.19+seed.z*40.)*.5),b);vP=p;vl=am*.35;
   for(int j=0;j<12;j++){if(j>=nl)break;vec3 o=lp[j].xyz-p;float l=length(o),R=lp[j].w,f=max(1.-l/R,0.);f*=f;if(lc[j].w>.5)f*=.08+2.4*smoothstep(.62,.92,o.y/max(l,.05));vl+=lc[j].rgb*f/(1.+.12*l*l);}
   vb=i<k.x?.55+.45*sin(t*.9+seed.x*40.):0.;vec4 q=viewMatrix*vec4(p,1.);gl_Position=vb>0.?projectionMatrix*q:vec4(2.,2.,2.,1.);gl_PointSize=clamp((.006+.006*seed.y)*px/max(-q.z,.3),1.3,6.);vb*=smoothstep(.35,1.1,-q.z)*smoothstep(5.5,3.5,length(q.xyz));}`,
  fragmentShader:`precision highp float;varying vec3 vl;${pic[0]}void main(){${pic[1]}a=smoothstep(.5,.1,d);gl_FragColor=vec4(min(vl*.11,vec3(.5))*a*vb,a*vb*.05);}`});
 I=new T.Points(g,mi);for(const q of[P,I]){q.frustumCulled=false;q.userData.noAO=1;q.renderOrder=5;q.matrixAutoUpdate=false;q.visible=false;G.scene.add(q)}}
/* the lie of the land round here: mist fills the low ground first */
function look(c){const world=WORLD.mode==='world',soil=world?(x,z)=>WORLD.soil(x,z):(x,z)=>TOWN.out(x,z)?LAND.soil(x,z):0,H=[];for(const r of[25,70,150])for(let i=0;i<6;i++){const a=i*1.047+r,h=soil(c.x+Math.cos(a)*r,c.z+Math.sin(a)*r);if(h!==null&&h!==undefined&&isFinite(h))H.push(h)}H.sort((a,b)=>a-b);if(H.length){g0=H[Math.floor(H.length*.2)];gh=cl((H[H.length-1]-H[0])*.16+3,3,16)}
 const w=world?!WORLD.city:TOWN.out(c.x,c.z),s=world||w?WORLD.stuff(c.x,c.z):null,wood=s?s.wd:0;st.wild=w?1:0;st.wood=wood;st.sea=w&&(world?WORLD.hAt(c.x,c.z):LAND.soil(c.x,c.z))===null?1:0;st.dry=s&&!st.sea?cl(s.sa*1.2,0,1):0;st.town=s?cl(s.ub*1.3,0,1):0;st.snow=s?s.sn:0;st.lat=Math.abs((world?WORLD.Z:ATLAS.home.z)/111.2)}
/* u the haze's settings, K this place's own, out whether it's under the sky, land whether it's the open world, sunK how much of the sun is in the haze */
function set(u,dt,A,K,D,W,L,land){if(!G.cam)return;const c=G.cam.position,cut=G.meterCut,e=cut?1:Math.min(1,dt*.7);if(!P){if(!CGL.U.skyC)return;mesh()}
 const U=P.own;U.lt.value=performance.now()/1000%3000;U.px.value=(G.post&&G.post.h||G.r.domElement.height)*.5*G.cam.projectionMatrix.elements[5];const wn=W&&W.wind||[.4,.2];U.wd.value.set(wn[0],wn[1]);
 P.visible=false;I.visible=false;st.aur=0;
 if(land){if((t-=dt)<0||cut||!at){t=.6;at=1;look(c)}/* by the clock where you are, not the one at home */const h=((WORLD.mode==='world'?WORLD.t():CT.t)%1440+1440)%1440/60,CK=CLIME.on,dawn=Math.max(sm(3.6,5.4,h)*sm(9.2,6.6,h),0),night=Math.max(sm(20.6,22.5,h),sm(5,3.5,h)),dusk=sm(18.6,20.2,h)*sm(22.6,21,h),rain=W?W.rain:0,wet=W?W.wet:0;
  /* cold clear air lets the mist settle; wind, sand and a town full of warm brick don't */const q=(dawn+.42*night+.50*dusk)*(1+.5*wet)*(1-.9*st.dry)*(st.wild?1:.22)*cl(1.35-Math.hypot(...wn)*.22,.25,1);
  st.mist+=(q-st.mist)*e;st.on+=(cl(q*3+.3,0,1)*(1-.9*st.dry)*(st.wild?1:.10)*(1-.6*st.town)-st.on)*e;gy+=(g0-gy)*(cut?1:Math.min(1,dt*.35));AIRY.y=gy-.5;AIRY.h=gh;AIRY.m=(.0125*Math.min(1,dawn*1.2)+.0060*Math.max(night,dusk*1.1)+.0010*st.wood)*(.35+.65*Math.min(1,st.mist*1.6))*st.on*(CK?CLIME.mist*(st.sea?.3:1):1);if(CK)AIRY.h=Math.max(gh,CLIME.mh);
  AIRY.shaft=st.wild*(.35+.9*st.wood)*(1-.6*rain);AIRY.moon=D&&D.moon&&D.day<.05?st.wild*(1-(W?W.cloud:0)):0;
  const warm=!st.sea&&st.lat<56&&st.snow<.2&&!st.dry,k=U.k.value,up=c.y-gy<60,to=(a,b)=>a+(b-a)*e;k.x=to(k.x,up&&!st.sea?D.day*(st.wild?.55+.45*st.wood:.22)*(1-rain):0);k.y=to(k.y,up&&warm?Math.max(night,sm(20.2,21.4,h))*(1-sm(0,.15,rain))*st.wild*(.45+.55*st.wood):0);k.z=to(k.z,up&&!st.dry?sm(.25,.6,st.wood)*(.25+.35*Math.min(1,Math.hypot(...wn)/2.5)):0);
  P.mat.uniforms.home.value=WORLD.mode==='world'?0:1;P.visible=k.x+k.y+k.z>.02&&QUALITY[G.q].air>0;st.aur=st.wild*(1-(W?W.cloud:0))*sm(56,64,st.lat);return}
 at=null;AIRY.shaft=0;AIRY.moon=0;AIRY.m=0;
 /* indoors: how much lamplight gets to where you are. Little of it, and the dust is what you see it by */
 let s=0;for(const q of L){const l=q.l,d=Math.hypot(l[0]-c.x,l[1]-c.y,l[2]-c.z);const f=Math.max(0,1-d/l[6]);s+=f*f*l[7]*q.k}st.few=(st.few===undefined||cut)?1-sm(.25,1.5,s):st.few+((1-sm(.25,1.5,s))-st.few)*e;st.lum=s;const out=A&&A.out;
 const m=I.material.uniforms;m.lp.value=u.lp.value;m.lc.value=u.lc.value;m.nl.value=u.nl.value;const f=G.fog.color;m.am.value.set(f.r,f.g,f.b);U.k.value.x=out?0:.30+.70*st.few;I.visible=!out&&QUALITY[G.q].air>0&&!(S&&S.hz)}
return{set,st,y:0,h:3,m:0,shaft:0,moon:0,get P(){return P},get I(){return I}}})();
