/* ============ THE CLOUDS, FROM ABOVE ============ */
/* Weather only goes up so far. Climb through it and there's a minute of nothing but white, and then it's a fine day, with
   the weather you left lying underneath you as far as you can see. WX.up says how far out of it you are (0 on the ground,
   1 on top), and the weather itself (09f) takes the rain and the grey away by that much. How much cloud there is below
   is whatever the sky was doing when you left: a few puffs on a fair day, a white floor in a storm. */
(()=>{const W=WORLD,{hyp}={hyp:Math.hypot},CELL=5200,WRAP=256,PER=CELL*WRAP,A=520;let M=null,U=null,base=2700,dx=0,dz=0;
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const NOISE=`uniform vec2 off;uniform vec3 eye;uniform float cov,op,top0,oct;
float hc(vec2 p,float w){p=mod(p,w);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 nd(vec2 p,float w){vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.),d=30.*f*f*(f*(f-2.)+1.);float a=hc(i,w),b=hc(i+vec2(1.,0.),w),c=hc(i+vec2(0.,1.),w),e=hc(i+1.,w);return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+e)*u.x*u.y,d*(vec2(b-a,c-a)+(a-b-c+e)*u.yx));}
vec2 hc2(vec2 p){p=mod(p,${WRAP.toFixed(1)});vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
/* a heap: the tallest of the round tops nearby, and which way it falls away */
vec3 puff(vec2 p){vec2 i=floor(p-.5);vec3 b=vec3(0.);for(int k=0;k<4;k++){vec2 g=i+vec2(float(k&1),float(k>>1)),h=hc2(g),d=p-g-.5-(h-.5)*.7;float r=.62+.38*h.x,q=1.-dot(d,d)/(r*r);if(q>0.){float s=sqrt(q)*r;if(s>b.x)b=vec3(s,-d/max(sqrt(q)*r,.22));}}return b;}
/* height 0..1 and its slope, per cell. Wide swells first, then heaps on heaps. Every step turns the grid by a bit over 26 degrees and still comes round on itself */
vec3 cloudH(vec2 m,float n,float px){vec2 p=m/${CELL.toFixed(1)};vec3 r=nd(p,${WRAP.toFixed(1)});r=vec3(r.x*r.x*(3.-2.*r.x),r.yz*6.*r.x*(1.-r.x))*.5;float a=.34,s=1.;mat2 M=mat2(1.);for(float k=1.;k<7.;k++){if(k>=n)break;M=mat2(2.,1.,-1.,2.)*M;s*=2.236;float f=smoothstep(.55,.18,px*s);vec3 v=puff(M*p+k*3.);float w=a*f*mix(.35,1.,clamp(r.x*2.,0.,1.));r+=vec3(v.x,v.yz*M)*w;r.x+=a*.5*(1.-f)*.6;a*=.47;}return r;}
`;
function make(){const T=G.T,R=92,S=G.q==='low'?96:160,P=[0,0,0],I=[];for(let i=0;i<R;i++){const r=90*Math.pow(3700,i/(R-1));for(let j=0;j<S;j++){const a=(j+(i&1)*.5)/S*Math.PI*2;P.push(Math.cos(a)*r,0,Math.sin(a)*r)}}for(let j=0;j<S;j++)I.push(0,1+(j+1)%S,1+j);for(let i=0;i<R-1;i++)for(let j=0;j<S;j++){const a=1+i*S+j,b=1+i*S+(j+1)%S,c=a+S,d=b+S;I.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setIndex(I);
 U=Object.assign({},CGL.U,{off:{value:new T.Vector2()},eye:{value:new T.Vector3()},cov:{value:0},op:{value:0},top0:{value:0},oct:{value:6}});
 const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:true,side:T.DoubleSide,vertexShader:NOISE+`varying vec3 vP;varying vec2 vM;void main(){vec3 p=vec3(position.x+eye.x,top0,position.z+eye.z);vM=off+position.xz;float l=length(position.xz);p.y+=(cloudH(vM,4.,0.).x-.5)*${A.toFixed(1)}*smoothstep(60000.,9000.,l);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`precision highp float;varying vec3 vP;varying vec2 vM;${CGL.LIB()}${NOISE}void main(){float l=distance(vP,cameraPosition),up=max(abs(cameraPosition.y-vP.y),40.);float px=l*.0011*max(1.,l/up*.5)/${CELL.toFixed(1)};vec3 h=cloudH(vM,oct,px);
 float th=mix(.98,.22,cov),al=mix(smoothstep(th,th+.13,h.x),1.,smoothstep(.8,.95,cov));if(al*op<.3)discard;
 vec3 n=normalize(vec3(-h.y,${(CELL/A/1.5).toFixed(2)},-h.z).xyz);
 /* whatever stands between this and the sun */
 vec2 sd=sunDir.xz/max(sunDir.y,.16);float hs=cloudH(vM+sd*150.,3.,px).x,hs2=cloudH(vM+sd*420.,2.,px).x,sh=1.-.62*smoothstep(.02,.3,max(hs-h.x-.1,hs2-h.x-.28));
 float deep=smoothstep(.16,.66,h.x),nl=clamp((dot(n,sunDir)+.3)/1.3,0.,1.);
 vec3 E=(skyC*vec3(.86,.95,1.12)*(.62+.38*n.y)+hzC*.4)*mix(.6,1.1,deep)+sunCol*nl*sh*1.05*mix(.7,1.05,deep)+sunTn*pow(max(dot(normalize(vP-cameraPosition),sunDir),0.),8.)*day*.5+flashC*(.4+.6*h.x);
 gl_FragColor=vec4(haze(E*.95*.3183,vP),al*op);}`});
 M=new T.Mesh(g,m);M.frustumCulled=false;M.matrixAutoUpdate=false;M.userData.noAO=1;M.renderOrder=3;W.root.add(M)}
W.HK.push(dt=>{const c=G.cam.position,alt=c.y-W.oy,want=2700+Math.max(0,(W.gy||0)-W.oy-900);if(alt<1500&&!M){WX.up=0;base=want;return}
 base+=(want-base)*(G.meterCut||alt<base-800?1:Math.min(1,dt*.12));const cv=cl(WX.deck||0,0,1),h=alt-base;WX.up=sm(-160,170,h);const thick=sm(.6,.95,cv)*sm(-420,-120,h)*(1-sm(60,330,h));if(thick>0)CGL.fogK+=.03*thick;
 dx=(dx+WX.wind[0]*dt*3)%PER;dz=(dz+WX.wind[1]*dt*3)%PER;const on=h>-60&&cv>.08;if(!on){if(M)M.visible=false;return}if(!M)make();if(M.parent!==W.root)W.root.add(M);
 M.visible=true;const m=W.toMap(c.x,c.z);U.off.value.set((((m[0]*1000+dx)%PER)+PER)%PER,(((m[1]*1000+dz)%PER)+PER)%PER);U.eye.value.copy(c);U.cov.value=cv;U.op.value=sm(-60,220,h);U.top0.value=base+W.oy;U.oct.value=G.q==='low'?4:6});
W.deck=()=>({base,up:WX.up,cov:WX.deck,on:!!(M&&M.visible)})})();
