/* ============ THE CROWD ============
   Four thousand people come to this con. The ones you can talk to live in WD.npcs; these are everyone else: standing in
   knots, sitting in Hall A when the scene says it's full, walking the Ring. They're the same drawn people
   (crowdSVG), front and back, packed into one atlas and put up in a single instanced draw: the GPU turns each one to
   the camera, walks them up and down their stretch of floor, shows their back when they're going away from you, and
   steps them aside when you walk through. Who's where depends on the day and the time (CROWDAT). */
const CRMAX=4600;
/* area: [people at the busiest, share walking, when it's busy] ; when: by part of the day, morning to late night */
const CRW_DAY=[.55,1,.95,.62,.3,.05],CRW_EVE=[.15,.25,.35,.8,1,.35],CRW_HOTEL=[.8,.6,.6,.85,.7,.18],CRW_FOOD=[.4,1,.5,.85,.35,.03],CRW_OUT=[.6,1,1,.7,.35,.08],CRW_ARC=[.25,.7,.9,1,.85,.4];
const CROWDAT={lanes:[18,.45,[0,.1,.4,.6,1,1]],karaoke:[9,.6,[0,0,.2,.6,1,1]],cloak:[7,.4,CRW_DAY],kids:[6,.5,CRW_DAY],wcs:[4,.4,CRW_DAY],crew:[6,.4,CRW_DAY],foyer:[90,.35,CRW_DAY],vestibule:[8,.4,CRW_DAY],foyerG:[26,.3,CRW_DAY],foyerG2:[10,.3,CRW_DAY],link:[8,.6,CRW_DAY],skybridge:[8,.6,CRW_DAY],walkway:[34,.75,CRW_DAY],ringN:[80,.7,CRW_DAY],ringE:[52,.7,CRW_DAY],ringS:[78,.7,CRW_DAY],gallery:[60,.55,CRW_DAY],ring2:[30,.5,CRW_DAY],
 courtyard:[80,.25,CRW_OUT],vendor:[170,.4,CRW_DAY],demostage:[24,0,CRW_DAY],constore:[10,.1,CRW_DAY],seconc:[34,.6,CRW_DAY],seconc1:[14,.5,CRW_DAY],villagerow:[44,.6,CRW_DAY],vrL1:[24,.6,CRW_DAY],lockpick:[20,.05,CRW_DAY],ctf:[26,.05,CRW_ARC],soc:[14,.05,CRW_DAY],carhack:[18,.1,CRW_DAY],ics:[12,.1,CRW_DAY],soceng:[16,.05,CRW_DAY],aero:[12,.1,CRW_DAY],
 hallC:[30,.2,CRW_DAY],badgelab:[14,.1,CRW_DAY],workshopA:[10,0,CRW_DAY],workshop:[10,0,CRW_DAY],hwv:[14,.05,CRW_DAY],creator:[10,0,CRW_DAY],arcade:[22,.1,CRW_ARC],tabletop:[14,0,CRW_ARC],film:[8,0,CRW_EVE],food:[70,.3,CRW_FOOD],fcterrace:[8,.1,CRW_FOOD],skygarden:[18,.2,CRW_OUT],cosplay:[56,.2,CRW_DAY],lounge:[10,0,CRW_DAY],neconc:[22,.6,CRW_DAY],neconc2:[8,.4,CRW_DAY],
 hallB:[10,.1,CRW_DAY],hallA:[26,.3,CRW_DAY],plaza:[80,.7,CRW_OUT],garden:[22,.3,CRW_OUT],lobby:[46,.35,CRW_HOTEL],cafe:[14,0,CRW_FOOD],promenade:[34,.7,CRW_HOTEL],lifts:[8,.2,CRW_HOTEL],bar:[52,.08,CRW_EVE],terrace:[12,.05,CRW_EVE],grill:[16,.05,CRW_EVE],mezz:[14,.4,CRW_HOTEL],hotelL1:[12,.5,CRW_HOTEL],hotelL2:[6,.5,CRW_HOTEL],ballroom:[20,.05,CRW_EVE],lumenlounge:[14,0,CRW_EVE],pool:[6,.1,CRW_HOTEL],gym:[4,0,CRW_HOTEL],
 station:[70,.75,CRW_OUT],platform:[40,.5,CRW_OUT],roof:[16,.1,CRW_EVE],corridor:[4,.8,CRW_HOTEL]};
/* the week empties and fills: Monday is packed, Saturday half of them have gone home, Sunday they come back for four o'clock */
const CRW_WEEK=[1,1,.85,.95,.9,.8,.6,.75,.35];
/* scenes that need Hall A full: [day, part] -> how full the seats are */
const HALLFULL={'1:2':.85,'1:3':.6,'3:0':.4,'3:1':.92,'6:1':.7,'7:2':.96,'7:3':.9};
const wxRain=()=>WXK[wxKey()].rain>.3?1:0;
const CRL=new Map(),CRD={ready:false,n:0,key:''};
/* people in uniform, for the city: three constables and a guard. Cells 72 to 75, their backs 76 to 79 */
const CROWDX=[[0,'cop'],[7,'cop'],[13,'cop'],[5,'Guard']];
const crowdX=(i,back)=>{const[v,r]=CROWDX[i];return r==='cop'?copSVG(v,back):crowdSVG(v,r,back)};
/* ---- the atlas: every person, front then back ---- */
function crowdAtlas(){if(CRD.tex)return;const T=G.T,hq=G.q==='high'&&G.r.capabilities.maxTextureSize>=8192,W=hq?4096:2048,H=hq?2048:2304,ch=hq?512:384,cw=Math.round(ch*SPUW/SPU),cols=Math.floor(W/cw),rows=Math.floor(H/ch);
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(4,G.aniso||1);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;
 Object.assign(CRD,{tex:t,cols,rows,cw:cw/W,ch:ch/H,n36:CROWDN});const N=CROWDN*2+CROWDX.length*2;
 // drawn once, and again when the city wants the same people without their con badges
 CRD.paint=()=>{let i=0;const next=()=>{if(i>=N){t.needsUpdate=true;CRD.ready=true;return}const k=i++,img=new Image();img.onload=()=>{x.clearRect((k%cols)*cw,Math.floor(k/cols)*ch,cw,ch);x.drawImage(img,(k%cols)*cw+1,Math.floor(k/cols)*ch+1,cw-2,ch-2);if(k%12===11)t.needsUpdate=true;setTimeout(next,4)};img.onerror=()=>setTimeout(next,4);img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(k<CROWDN*2?crowdSVG(k%CROWDN,null,k>=CROWDN):crowdX((k-CROWDN*2)%CROWDX.length,k>=CROWDN*2+CROWDX.length))};
 next();next()};CRD.paint()}
function crowdMesh(){const T=G.T;if(CRD.mesh)return;crowdAtlas();
 const quad=(ground)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(ground?[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5]:[-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3));g.setIndex([0,1,2,0,2,3]);for(const k of['a0','a1','a2','a3','a4'])g.setAttribute(k,CRD[k]);g.instanceCount=0;return g};
 for(const k of['a0','a1','a2','a3'])CRD[k]=new T.InstancedBufferAttribute(new Float32Array(CRMAX*4),4);CRD.a4=new T.InstancedBufferAttribute(new Float32Array(CRMAX*2),2);CRD.a4.setUsage(T.DynamicDrawUsage);
 const U=CRD.u={map:{value:CRD.tex},t:{value:0},cell:{value:new T.Vector4(CRD.cw,CRD.ch,CRD.cols,CRD.n36)},amb:{value:new T.Color()},sky:{value:new T.Color()},fogColor:{value:new T.Color()},fogNear:{value:1},fogFar:{value:100},px:{value:new T.Vector3()},tk:{value:new T.Vector3()},dim:{value:1}};
 const head=`attribute vec4 a0,a1,a2,a3;attribute vec2 a4;uniform vec3 tk;uniform float t;uniform vec4 cell;uniform vec3 px;varying vec2 vU;varying vec3 vC;varying float vD;varying float vSh;uniform vec3 amb,sky,sunCol;${SUNPT}
  // where they are now: standing, or somewhere along their stretch, slowing to turn round at each end
  vec3 spot(out float face,out float bob){vec3 p=a0.xyz;face=a2.y;bob=0.;if(a1.z>0.){vec2 A=a0.xz,B=a1.xy;float L=max(.5,distance(A,B)),u=mod(t*a1.z/L+a1.w*2.,2.),k=u<1.?u:2.-u;k=mix(k,smoothstep(0.,1.,k),.35);p.xz=mix(A,B,k);vec2 d=(B-A)/L*(u<1.?1.:-1.);face=atan(d.x,d.y);bob=abs(sin(t*a1.z*2.9+a1.w*40.))*.03;}
   p.xz+=a4;vec2 q=p.xz-px.xz;float l=length(q);if(l<1.1&&abs(p.y-px.y)<2.)p.xz+=(l<.01?vec2(1.,0.):q/l)*(1.1-l);
   // nobody stands behind the person who is talking to you
   if(tk.z>.5&&l<3.2&&dot(q,tk.xy)>l*.3)p.y-=80.;return p;}`;
 const body=new T.ShaderMaterial({uniforms:U,vertexShader:head+`void main(){float face,bob;vec3 p=spot(face,bob);vec2 v=normalize(cameraPosition.xz-p.xz+1e-4);vec3 r=vec3(v.y,0.,-v.x);
   float back=dot(v,vec2(sin(face),cos(face)))<-.12?cell.w:0.,c=a2.x+back,sway=sin(t*.9+a1.w*30.)*.006*position.y;
   vec3 w=p+r*(position.x*${SPW.toFixed(3)}+sway)*a2.z+vec3(0.,position.y*${SPM.toFixed(3)}*(1.+sin(t*1.6+a1.w*50.)*.003)-.012+bob,0.);
   vU=vec2((mod(c,cell.z)+position.x+.5)*cell.x,1.-(floor(c/cell.z)+1.-position.y)*cell.y);vC=a3.rgb+amb+sky*a3.a;{float sv=sunPt(p+vec3(0.,1.25,0.));vC+=sunCol*(sv*.11);vSh=dot(r,sunDir)*(.1+.24*sv*sunS)*2.*position.x;}vec4 m=viewMatrix*vec4(w,1.);vD=-m.z;gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform sampler2D map;uniform vec3 fogColor;uniform float fogNear,fogFar,dim;varying vec2 vU;varying vec3 vC;varying float vD,vSh;void main(){vec4 c=texture2D(map,vU);if(c.a<.5)discard;vec3 x=c.rgb*vC*dim*(1.+vSh);x=mix(x,fogColor,smoothstep(fogNear,fogFar,vD));gl_FragColor=vec4(x,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`,side:T.DoubleSide});
 const shade=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:head+`void main(){float face,bob;vec3 p=spot(face,bob);vU=position.xz*2.;vec4 m=viewMatrix*vec4(p+vec3(position.x*.8,.022,position.z*.62),1.);vD=-m.z;vC=vec3(a2.w);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform float fogNear,fogFar;varying vec2 vU;varying vec3 vC;varying float vD;void main(){float a=(1.-smoothstep(.15,1.,length(vU)))*.5*(1.-smoothstep(fogNear,fogFar,vD))*vC.r;if(a<.01)discard;gl_FragColor=vec4(0.,0.,0.,a);}`});
 const mk=(g,m,o)=>{const x=new T.Mesh(g,m);x.frustumCulled=false;x.userData.noAO=1;x.renderOrder=o;x.matrixAutoUpdate=false;G.scene.add(x);return x};
 // in the sun, their own outline laid out along the ground
 const sun=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:head+`varying vec3 vP;varying float vL;void main(){float face,bob;vec3 p=spot(face,bob);vec2 d=-normalize(sunDir.xz),v=normalize(cameraPosition.xz-p.xz+1e-4);float back=dot(v,vec2(sin(face),cos(face)))<-.12?cell.w:0.,c=a2.x+back,H=${SPM.toFixed(3)}*length(sunDir.xz)/max(sunDir.y,.15);
   vec3 w=p+vec3(d.x,0.,d.y)*(position.y*H-.05)+vec3(d.y,0.,-d.x)*(position.x*${SPW.toFixed(3)}*.85*a2.z)+vec3(0.,.026,0.);vP=w;vL=position.y;vU=vec2((mod(c,cell.z)+position.x+.5)*cell.x,1.-(floor(c/cell.z)+1.-position.y)*cell.y);vec4 m=viewMatrix*vec4(w,1.);vD=-m.z;vC=vec3(a2.w);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform sampler2D map;uniform float fogNear,fogFar;${SUNPT}varying vec2 vU;varying vec3 vC,vP;varying float vD,vL;void main(){float a=texture2D(map,vU,vL*2.6).a*.64*sunS*vC.r*(1.-.35*vL)*(1.-smoothstep(fogNear,fogFar,vD));if(a<.01)discard;a*=sunPt(vP);gl_FragColor=vec4(0.,0.,.01,a);}`});Object.assign(U,G.sunU,{sunDir:G.skyU.dir,sunCol:G.skyU.sun});
 /* and indoors, the same outline thrown by each of the three lamps that light them most: long and soft from a lamp across the room, short under one overhead */
 const LG=new T.InstancedBufferGeometry(),lp=[],li=[];for(let i=0;i<9;i++){lp.push(-.5,i/8,0,.5,i/8,0);if(i<8)li.push(i*2,i*2+1,i*2+3,i*2,i*2+3,i*2+2)}LG.setAttribute('position',new T.Float32BufferAttribute(lp,3));LG.setIndex(li);for(const[k,z]of[['a0',4],['a1',4],['a2',4],['a4',2],['aL',4]]){const q=new T.InstancedBufferAttribute(new Float32Array(CRLN*3*z),z);q.setUsage(T.DynamicDrawUsage);LG.setAttribute(k,q)}LG.instanceCount=0;
 const lamp=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:head.replace('attribute vec4 a0,a1,a2,a3;','attribute vec4 a0,a1,a2,aL;')+`varying float vL;void main(){float face,bob;vec3 p=spot(face,bob);vec2 v=p.xz-aL.xz;float l=length(v);v=l>.02?v/l:vec2(0.,1.);float h=max(aL.y-p.y,.6),y=position.y*${SPM.toFixed(3)},k=y/max(h-y,h*.30),len=max(l*k,y*.17);len=3.4*(1.-exp(-len/3.4));
   float c=a2.x+(dot(-v,vec2(sin(face),cos(face)))<-.12?cell.w:0.);vec3 w=p+vec3(v.x,0.,v.y)*(len-.05)+vec3(v.y,0.,-v.x)*(position.x*${SPW.toFixed(3)}*a2.z*min(1.+k*.6,1.8))+vec3(0.,.027,0.);
   vL=position.y;vU=vec2((mod(c,cell.z)+position.x+.5)*cell.x,1.-(floor(c/cell.z)+1.-position.y)*cell.y);vec4 m=viewMatrix*vec4(w,1.);vD=-m.z;vC=vec3(a2.w*aL.w*(1.-smoothstep(15.,20.,distance(cameraPosition,p))));vSh=min(len,3.);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform sampler2D map;uniform float fogNear,fogFar;varying vec2 vU;varying vec3 vC;varying float vD,vL,vSh;void main(){float a=texture2D(map,vU,1.2+vL*(1.6+vSh)).a*vC.r*(1.-.55*vL)*(1.-smoothstep(fogNear,fogFar,vD));if(a<.01)discard;gl_FragColor=vec4(0.,0.,.01,a);}`});
 CRD.lamp=mk(LG,lamp,1);
 CRD.mesh=mk(quad(false),body,0);CRD.shade=mk(quad(true),shade,1);CRD.sun=mk(quad(false),sun,1)}
/* which lamps those are. Looked up a few times a second for the people nearest the camera; a lamp fades out before another takes its place */
const CRLN=80,CRLG={reg:null,g:null,at:0,L:[]};
function crowdLamps(reg,k){const c=G.cam.position,M=CRD.lamp,g=M.geometry,at=g.attributes,A0=CRD.a0.array,A1=CRD.a1.array,A2=CRD.a2.array,O=CRD.a4.array,t=CRD.u.t.value,now=performance.now();
 if(CRLG.reg!==reg||CRLG.src!==G.lights[reg]){CRLG.reg=reg;CRLG.src=G.lights[reg];const m=CRLG.g=new Map();for(const l of G.lights[reg]||[]){const R=Math.min(14,l[6]*LOOK.reach);for(let x=Math.floor((l[0]-R)/6);x<=Math.floor((l[0]+R)/6);x++)for(let z=Math.floor((l[2]-R)/6);z<=Math.floor((l[2]+R)/6);z++){const q=x*4096+z;let a=m.get(q);if(!a)m.set(q,a=[]);a.push(l)}}CRLG.at=0}
 if(now-CRLG.at>220||CRLG.key!==CRD.key){CRLG.at=now;CRLG.key=CRD.key;const N=[];for(let i=0;i<CRD.n;i++){const j=i*4;if(!A2[j+3])continue;let x=A0[j],z=A0[j+2];const v=A1[j+2];if(v>0){const dx=A1[j]-x,dz=A1[j+1]-z,L=Math.max(.5,Math.hypot(dx,dz)),u=(t*v/L+A1[j+3]*2)%2;let q=u<1?u:2-u;q=q*.65+q*q*(3-2*q)*.35;x+=dx*q;z+=dz*q}const d=Math.hypot(x-c.x,z-c.z);if(d<20&&Math.abs(A0[j+1]-c.y)<7)N.push([d,i,x,z])}N.sort((a,b)=>a[0]-b[0]);
  let n=0;for(let a=0;a<N.length&&a<CRLN;a++){const[,i,x,z]=N[a],y=A0[i*4+1],C=[];let s=0;for(const l of CRLG.g.get(Math.floor(x/6)*4096+Math.floor(z/6))||[]){const dx=l[0]-x,dy=l[1]-y-1,dz=l[2]-z,d=Math.hypot(dx,dy,dz),R=l[6]*LOOK.reach;if(d>=R||dy<.3||dy>9)continue;let f=(1-d/R)*(1-d/R)*l[7];if(l[8])f*=.05+.95*Math.min(1,Math.max(0,(dy/d-.05)/.5));s+=f;C.push([f,l])}
   C.sort((p,q)=>q[0]-p[0]);const f4=C[3]?C[3][0]:0;for(let q=0;q<3&&q<C.length;q++){const[f,l]=C[q],w=Math.min(.62,.17+.75*f/s)*Math.min(1,(1-f4/f)*5+.35)*k;const e=n*4;at.aL.array.set([l[0],l[1],l[2],w],e);for(let b=0;b<4;b++){at.a0.array[e+b]=A0[i*4+b];at.a1.array[e+b]=A1[i*4+b];at.a2.array[e+b]=A2[i*4+b]}CRLG.L[n++]=i}}
  CRLG.L.length=n;g.instanceCount=n;for(const q of['a0','a1','a2','aL'])at[q].needsUpdate=true}
 const B=at.a4.array;for(let n=0;n<CRLG.L.length;n++){const i=CRLG.L[n];B[n*2]=O[i*2];B[n*2+1]=O[i*2+1]}at.a4.needsUpdate=true;M.visible=CRLG.L.length>0}
/* ---- who stands where ---- */
function crowdFill(key,reg,day,slot){CRD.key=key;const r=seedR('crowd:'+key);r();r();let n=0;const A0=CRD.a0.array,A1=CRD.a1.array,A2=CRD.a2.array,A3=CRD.a3.array,dens=(G.q==='low'?.4:G.q==='medium'?.75:1)*(CRW_WEEK[day]===undefined?.35:CRW_WEEK[day]);
 const busy=[];for(const c of WCH)if(c.reg===reg&&c.when&&S&&(()=>{try{return c.when()}catch(e){return false}})())busy.push([c.x,c.z,c.y||0,1.7]);for(const i of INTS)if(i.reg===reg)busy.push([i.x,i.z,i.y||0,1.1]);for(const p of WD.npcs)if(p.reg===reg)busy.push([p.hx,p.hz,p.y||0,1]);
 const grid=new Map(),gk=(x,z)=>Math.floor(x/2)*4096+Math.floor(z/2),addB=b=>{const k=gk(b[0],b[1]);let g=grid.get(k);if(!g)grid.set(k,g=[]);g.push(b)};busy.forEach(addB);
 const clear=(x,z,y,k)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const g=grid.get(gk(x+i*2,z+j*2));if(g)for(const b of g)if(Math.abs(b[2]-y)<1.5&&Math.hypot(b[0]-x,b[1]-z)<b[3]*(k||1))return false}return true};const L={r:0,g:0,b:0};const LN=[],offLane=(x,z,y,r)=>{for(const q of LN){if(Math.abs(q[4]-y)>1)continue;const dx=q[2]-q[0],dz=q[3]-q[1],k=Math.max(0,Math.min(1,((x-q[0])*dx+(z-q[1])*dz)/(dx*dx+dz*dz)));if(Math.hypot(x-q[0]-dx*k,z-q[1]-dz*k)<r)return false}return true};
 const put=(x,z,y,face,out,walk,sit)=>{if(n>=CRMAX)return;const i=n++*4;A0[i]=x;A0[i+1]=y-(sit?.47:0);A0[i+2]=z;A0[i+3]=1;A1[i]=walk?walk[0]:0;A1[i+1]=walk?walk[1]:0;A1[i+2]=walk?walk[2]:0;A1[i+3]=r();A2[i]=Math.floor(r()*CROWDN);A2[i+1]=face;A2[i+2]=r()<.5?-1:1;A2[i+3]=sit?0:1;
  {const lk=reg+Math.round(x/2.5)+','+Math.round(y)+','+Math.round(z/2.5);let v=CRL.get(lk);if(!v){probeAt(reg,Math.round(x/2.5)*2.5,y+1.2,Math.round(z/2.5)*2.5,L);CRL.set(lk,v=[L.r,L.g,L.b])}L.r=v[0];L.g=v[1];L.b=v[2]}let k=1/Math.PI;const mx=Math.max(L.r,L.g,L.b)*k;if(mx>.62)k*=(.62+(mx-.62)*.25)/mx;A3[i]=L.r*k;A3[i+1]=L.g*k;A3[i+2]=L.b*k;A3[i+3]=out?1:.12;if(!walk&&!sit)addB([x,z,y,.62])};
 const ok=(x,z,y,rad)=>{const h=heightAt(reg,x,z,y);return h!==null&&Math.abs(h-y)<.06&&!blockedAt(reg,x,z,y,rad||.32)};
 for(const k in CROWDAT){const a=AREAS[k];if(!a||a.reg!==reg)continue;if(S&&!TT.on&&!S.epilogue&&areaLock(k)&&day<=1&&!['ringE','ringS','courtyard','vendor','food'].includes(k))continue;const[max,wk,when]=CROWDAT[k],y=a.sp[3]||0,[x0,z0,x1,z1]=a.r;let left=Math.round(max*when[slot]*dens*(a.out?1-.8*wxRain():1)),tries=left*14;const long=x1-x0>=z1-z0;
  while(left>0&&tries-->0){const x=x0+.8+r()*(x1-x0-1.6),z=z0+.8+r()*(z1-z0-1.6);if(!ok(x,z,y,.4)||areaAt(reg,x,z,y+.1)!==k)continue;
   if(r()<wk){// a stretch of clear floor to walk, mostly the long way
    const al=(r()<.82)===long,dx=al?1:0,dz=al?0:1,run=s=>{let d=0;while(d<26&&ok(x+dx*s*(d+.5),z+dz*s*(d+.5),y,.36))d+=.5;return d-.4};const p=run(1),q=run(-1);if(p+q<7||!offLane(x+dx*p*.5-dx*q*.5,z+dz*p*.5-dz*q*.5,y,.55)&&tries%3)continue;LN.push([x-dx*q,z-dz*q,x+dx*p,z+dz*p,y]);put(x-dx*q,z-dz*q,y,0,a.out,[x+dx*p+dz*(r()-.5),z+dz*p+dx*(r()-.5),.9+r()*.65]);left--;continue}
   if(!clear(x,z,y)||!offLane(x,z,y,.7)&&tries%4)continue;
   // a knot of people, facing in; or someone on their own, looking at something
   const m=r()<.3?1:2+Math.floor(r()*2.6);if(m===1){put(x,z,y,r()*6.28,a.out);left--;continue}
   const rad=.52+m*.1,a0=r()*6.28;for(let j=0;j<m&&left>0;j++){const an=a0+j/m*6.28+(r()-.5)*.4,px=x+Math.sin(an)*rad,pz=z+Math.cos(an)*rad;if(!ok(px,pz,y,.26)||!clear(px,pz,y,1.4))continue;put(px,pz,y,an+Math.PI,a.out);left--}}}
 // the seats
 const full=TT.on?(TITLESHOTS[TT.i].area==='hallA'?.6:0):HALLFULL[day+':'+slot]||0,seats=G.seats&&G.seats[reg]||[];
 if(seats.length){const spare=CRMAX-n,all=[];for(const[sx0,sx1,z,y,d]of seats){const h=z<-64&&sx0<50?1:0,f=h?full:(slot>0&&slot<4?.16:0);if(!f&&!h)continue;const near=h?Math.min(1,Math.max(.1,1.25-(z+126)/70)):1;for(let x=sx0+.3;x<sx1;x+=.55)if(r()<(f||.012)*near)all.push([x+(r()-.5)*.1,z,y,d])}
  if(all.length>spare){const p=spare/all.length;for(const s of all)if(r()<p)put(s[0],s[1],s[2],s[3]==='n'?0:Math.PI,0,null,1)}else for(const s of all)put(s[0],s[1],s[2],s[3]==='n'?0:Math.PI,0,null,1)}
 CRD.n=n;CRD.a4.array.fill(0);CRD.first=1;for(const k of['a0','a1','a2','a3','a4'])CRD[k].needsUpdate=true;CRD.mesh.geometry.instanceCount=CRD.shade.geometry.instanceCount=CRD.sun.geometry.instanceCount=n}
/* ---- nobody walks through anybody ----
   The stretches people walk are worked out on the graphics card, so this works out the same thing here for whoever is near
   you, and gives them a small step aside: round the cast, round people standing still, and to the left of each other. */
const APN=2048,AP={x:new Float32Array(APN),z:new Float32Array(APN),y:new Float32Array(APN),hx:new Float32Array(APN),hz:new Float32Array(APN),i:new Int32Array(APN),k:new Uint8Array(APN),nx:new Int32Array(APN),h:new Int32Array(16384)};
const apC=(x,z)=>((Math.floor(x)&127)<<7)|(Math.floor(z)&127);
function crowdApart(dt){const n=CRD.n,A0=CRD.a0.array,A1=CRD.a1.array,A2=CRD.a2.array,O=CRD.a4.array,t=CRD.u.t.value,P=AP,px=WD.x,pz=WD.z,far=TT.on||WD.cut&&cutOn();if(far)return;let m=0;P.h.fill(-1);const first=CRD.first;CRD.first=0;
 const add=(x,z,y,hx,hz,i,k)=>{if(m>=APN)return;P.x[m]=x;P.z[m]=z;P.y[m]=y;P.hx[m]=hx;P.hz[m]=hz;P.i[m]=i;P.k[m]=k;const c=apC(x,z);P.nx[m]=P.h[c];P.h[c]=m++};
 for(const c of WCH)if(c.obj&&c.obj.visible||first&&c.reg===WD.reg&&c.obj)add(c.x,c.z,c.y||0,0,0,-1,2);for(const q of WD.npcs)if(q.reg===WD.reg&&Math.abs(q.x-px)<44&&Math.abs(q.z-pz)<44)add(q.x,q.z,q.y||0,0,0,-1,2);
 for(let i=0;i<n;i++){const j=i*4;if(A2[j+3]===0)continue;let x=A0[j],z=A0[j+2],hx=0,hz=0;const v=A1[j+2];if(v>0){const bx=A1[j],bz=A1[j+1],dx=bx-x,dz=bz-z,L=Math.max(.5,Math.hypot(dx,dz)),u=(t*v/L+A1[j+3]*2)%2;let k=u<1?u:2-u;k=k*.65+k*k*(3-2*k)*.35;x+=dx*k;z+=dz*k;const s=u<1?1:-1;hx=dx/L*s;hz=dz/L*s}
  if(Math.abs(x-px)>42||Math.abs(z-pz)>42){if(O[i*2]||O[i*2+1])O[i*2]=O[i*2+1]=0;continue}add(x+O[i*2],z+O[i*2+1],A0[j+1],hx,hz,i,v>0?0:1)}
 const D=Math.min(.05,dt),keep=Math.exp(-D*.9),reg=WD.reg;for(let a=0;a<m;a++){const i=P.i[a];if(i<0)continue;const x=P.x[a],z=P.z[a],hx=P.hx[a],hz=P.hz[a],mv=P.k[a]===0;let fx=0,fz=0,hit=0;
  const r=mv?2:1;for(let gx=-r;gx<=r;gx++)for(let gz=-r;gz<=r;gz++)for(let b=P.h[apC(x+gx,z+gz)];b>=0;b=P.nx[b]){if(b===a||Math.abs(P.y[b]-P.y[a])>1.2)continue;let dx=x-P.x[b],dz=z-P.z[b],d=Math.hypot(dx,dz);const kb=P.k[b];
   if(d<.98){if(d<.02){dx=(a&1)?.02:-.02;dz=(a&2)?.02:-.02;d=.03}const w=mv?(kb?1.2:.7):(kb===2?1.2:kb===1?.6:.12),q=(.98-d)*w;fx+=dx/d*q;fz+=dz/d*q;if(mv){fx+=hz*q*.8;fz-=hx*q*.8}hit=1}
   else if(mv&&d<2.6){/* somebody ahead: start going round them early */const f=-(dx*hx+dz*hz),l=dx*hz-dz*hx;if(f>.3&&Math.abs(l)<.92){const op=P.hx[b]*hx+P.hz[b]*hz;if(op>.5)continue;const s=kb===0?1:l>-.12?1:-1,q=.34*(1-(d-.98)/1.7);fx+=hz*s*q;fz-=hx*s*q;hit=1}}}
  let ox=O[i*2],oz=O[i*2+1];if(!hit&&!ox&&!oz)continue;const F=Math.hypot(fx,fz),vm=mv?1.5:.7;if(F>0){const s=Math.min(vm,F*(first?60:7))*(first?.12:D)/F;ox+=fx*s;oz+=fz*s}else{ox*=keep;oz*=keep;if(Math.abs(ox)+Math.abs(oz)<.004)ox=oz=0}
  const l=Math.hypot(ox,oz),mx=mv?1.25:.9;if(l>mx){ox*=mx/l;oz*=mx/l}if(l>.12&&F>0&&blockedAt(reg,x-O[i*2]+ox,z-O[i*2+1]+oz,P.y[a],.22))continue;O[i*2]=ox;O[i*2+1]=oz}
 CRD.a4.needsUpdate=true}
/* every frame: right people for the hour, lit by the place's own light and the sky */
function crowdTick(TOD,out){if(!G.ok||window.__nocrowd)return;const title=TT.on,reg=WD.reg;if(!title&&!S)return;
 const day=title?2:clamp(S.day,0,8),slot=title?TITLESHOTS[TT.i].slot:clamp(S.slot,0,5),off=!title&&(S.hz||S.day<1&&reg==='con');
 if(off||!['con','station','f13'].includes(reg)){if(CRD.mesh)CRD.mesh.visible=CRD.shade.visible=CRD.sun.visible=CRD.lamp.visible=false;return}
 crowdMesh();const key=reg+':'+day+':'+slot+':'+G.q+(wxRain()?':w':'')+(title?':t'+TT.i:'')+(!title&&S.day===1?':'+[f('d1_badge'),f('d1_open'),f('d1_checkin')].filter(Boolean).length:'');
 if(key!==CRD.key)crowdFill(key,reg,day,slot);
 CRD.mesh.visible=CRD.shade.visible=CRD.n>0;CRD.sun.visible=CRD.n>0&&G.sunU.sunOn.value>0;const u=CRD.u;u.t.value=(performance.now()/1000)%36000;u.fogColor.value.copy(G.fog.color);u.fogNear.value=G.fog.near;u.fogFar.value=G.fog.far;u.px.value.set(WD.x,WD.y,WD.z);if(title||cutOn())u.px.value.set(0,-99,0);const dtA=Math.min(.1,(performance.now()-(CRD.at||0))/1000);CRD.at=performance.now();crowdApart(dtA);u.tk.value.set(-Math.sin(WD.yaw),-Math.cos(WD.yaw),talkClear()?1:0);if(CRD.n)crowdLamps(reg,out&&TOD?1-TOD.day*.85:1);else CRD.lamp.visible=false;
 const hk=G.hemi.intensity/Math.PI;u.amb.value.copy(G.hemi.color).multiplyScalar(hk*.72).addScalar(.035);u.sky.value.copy(G.skyU.col.value).multiplyScalar(.16)}
