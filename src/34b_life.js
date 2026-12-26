/* ============ THE CITY, ALIVE ============
   Traffic lights, big screens, clocks, trains and the people on the pavements. None of it decides anything for itself:
   the lights ask the junction controller, the screens ask the screen server, the departures ask the station. Change the
   row in the database and the street changes. */
const LIFE=(()=>{
const V=TOWN.V,H=TOWN.H,GY=.12,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.random;
let on=false,t=0;
/* ---------- what the computers say ---------- */
const JM={},ST={up:1,screens:[],trains:[],lampKey:'',scrKey:''};
const rows=(id,file,sql)=>{try{const h=NET.H(id);if(!h||h.down)return null;const n=h.raw(file);if(!n||!n.c||!n.c.db)return null;return SQL.run(n.c.db,sql,[]).rows}catch(e){return null}};
const val=(r,i,k)=>Array.isArray(r)?r[i]:r[k];
function readHosts(){const j=rows('junctions','/srv/web/jx.db','SELECT id,mode FROM junctions');ST.up=!!j;if(j)for(const r of j)JM[val(r,0,'id')]=val(r,1,'mode');
 const l=rows('lamps','/srv/web/lamps.db','SELECT zone,state FROM lamps');if(l){const N=['hilltop','linden','oldtown','exchange','eastgate','westbank','southbank','docks','southfield','foundry'];const k=l.map(r=>val(r,0,'zone')+val(r,1,'state')).join();if(k!==ST.lampKey){ST.lampKey=k;for(const r of l){const i=N.indexOf(val(r,0,'zone'));if(i>=0)CGL.GRP[i]=val(r,1,'state')==='on'?1:0}CGL.relamp();CTY.lampList()}}
 const s=rows('console','/srv/console/screens.db','SELECT id,name,text,look,who FROM screens ORDER BY id');const sk=s?JSON.stringify(s):'off';if(sk!==ST.scrKey){ST.scrKey=sk;ST.screens=s?s.map(r=>({id:val(r,0,'id'),n:val(r,1,'name'),t:val(r,2,'text'),k:val(r,3,'look'),w:val(r,4,'who')})):[];paintScreens()}
 const b=rows('board','/srv/web/board.db','SELECT id,due,dest,note FROM trains');ST.trains=b?b.map(r=>({id:val(r,0,'id'),due:val(r,1,'due'),dest:val(r,2,'dest'),note:val(r,3,'note')})):[]}
/* ---------- traffic lights ---------- */
const CYC=42;
/* what a driver on this street sees at junction j (index into TOWN.J): g, a (get ready to stop), r, or f (flashing amber: give way) */
function phase(j,ax){if(TOWN.J[j].i<0)return'f';const m=JM[j+1]||'auto';if(!ST.up||m==='flash-amber')return'f';if(m==='all-red')return'r';if(m==='green-ns')return ax==='ns'?'g':'r';if(m==='green-ew')return ax==='ew'?'g':'r';
 const q=TOWN.J[j],u=(t+(q.i*9+q.j*13)%CYC)%CYC,a=ax==='ns'?u:(u+21)%CYC;return a<16?'g':a<19?'a':'r'}
let LM=null;
function lensMesh(){const T=G.T,S=CITYPLAN.SIGS,n=S.length*3,g=new T.CircleGeometry(.105,12);const m=new T.ShaderMaterial({uniforms:CGL.U,vertexShader:'attribute vec2 iK;varying vec2 k;varying vec3 vP;varying vec2 u;void main(){k=iK;u=position.xy/.105;vec4 w=instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'precision highp float;varying vec3 vP;'+CGL.LIB()+'varying vec2 k;varying vec2 u;void main(){vec3 c=k.x<.5?vec3(1.,.04,.02):k.x<1.5?vec3(1.,.36,.02):vec3(.04,1.,.42);float r=length(u);c=c*(k.y*5.5*(1.15-.5*r)+.015);c+=vec3(.02)*skyC;gl_FragColor=vec4(haze(c,vP),1.);}'});
 LM=new T.InstancedMesh(g,m,n);const K=LM.k=new T.InstancedBufferAttribute(new Float32Array(n*2),2);K.usage=T.DynamicDrawUsage;g.setAttribute('iK',K);const M=new T.Matrix4();S.forEach((s,i)=>{for(let q=0;q<3;q++){M.makeRotationY(Math.atan2(s.dx,s.dz));M.setPosition(s.x+s.dx*.012,s.y+.3-q*.3,s.z+s.dz*.012);LM.setMatrixAt(i*3+q,M);K.array[(i*3+q)*2]=q}});LM.frustumCulled=false;LM.matrixAutoUpdate=false;CTY.R.obj.add(LM)}
let lmT=0;
function lenses(dt){if((lmT-=dt)>0)return;lmT=.1;const S=CITYPLAN.SIGS,K=LM.k.array,bl=t%1<.5?1:0;for(let i=0;i<S.length;i++){const p=phase(S[i].j-1,S[i].ax),o=i*6;K[o+1]=p==='r'?1:0;K[o+3]=p==='a'?1:p==='f'?bl:0;K[o+5]=p==='g'?1:0}LM.k.needsUpdate=true}
/* ---------- the big screens ---------- */
let SC=null;
const LOOKS={sea:['#0b4a5e','#e9f7f4','#38c6b4'],cream:['#f3e6c8','#3a2418','#d4552f'],red:['#b3121d','#fff4e6','#ffd23e'],night:['#0d1026','#f1eaff','#8f7bff']};
function paintScreens(){if(!SC){SC=document.createElement('canvas');SC.width=2048;SC.height=1024}const x=SC.getContext('2d');for(let i=0;i<8;i++){const s=ST.screens[i],X=(i%4)*512,Y=Math.floor(i/4)*512;x.save();x.beginPath();x.rect(X,Y,512,512);x.clip();x.translate(X,Y);if(!s){x.fillStyle='#10131c';x.fillRect(0,0,512,512);x.fillStyle='#e8ecf5';x.font='28px "Commit Mono",monospace';x.textAlign='left';['No signal','','brightside-player 3.1','waiting for console...'].forEach((l,k)=>x.fillText(l,40,200+k*40))}else poster(x,s,i);x.restore()}
 if(!SC.tx){const T=G.T;SC.tx=new T.CanvasTexture(SC);SC.tx.colorSpace=T.SRGBColorSpace;SC.tx.generateMipmaps=true;SC.tx.minFilter=T.LinearMipmapLinearFilter;SC.tx.anisotropy=4;CGL.setTex('ads',SC.tx)}SC.tx.needsUpdate=true}
function poster(x,s,i){const[bg,fg,ac]=LOOKS[s.k]||LOOKS.night;x.fillStyle=bg;x.fillRect(0,0,512,512);x.fillStyle=ac;const k=s.k;
 if(k==='sea'){for(let q=0;q<5;q++){x.globalAlpha=.25+.13*q;x.beginPath();x.moveTo(0,350+q*34);for(let u=0;u<=512;u+=16)x.lineTo(u,350+q*34+Math.sin(u*.021+q*1.7+i)*16);x.lineTo(512,512);x.lineTo(0,512);x.fill()}}
 else if(k==='cream'){x.beginPath();x.arc(410,120,150,0,7);x.fill();x.fillRect(0,462,512,50)}
 else if(k==='red'){x.save();x.translate(256,600);for(let q=0;q<14;q++){x.rotate(Math.PI*2/14);x.globalAlpha=.16;x.beginPath();x.moveTo(0,0);x.lineTo(-90,-900);x.lineTo(90,-900);x.fill()}x.restore()}
 else{const r=seedR('ad'+i+s.t);for(let q=0;q<70;q++){x.globalAlpha=.25+.7*r();x.fillRect(r()*512,r()*512,3,3)}x.globalAlpha=.9;x.beginPath();x.arc(256,640,300,0,7);x.fill()}
 x.globalAlpha=1;x.fillStyle=fg;x.textAlign='left';x.textBaseline='alphabetic';const F=k==='cream'?'800 SIZEpx Georgia,serif':k==='red'?'900 SIZEpx Anybody,sans-serif':'800 SIZEpx "Atkinson Hyperlegible Next",Anybody,sans-serif';const[big,...sm]=String(s.t||'').split('\n'),small=sm.join(' '),words=big.split(/\s+/);let sz=112,L;for(;sz>24;sz-=6){x.font=F.replace('SIZE',sz);L=[''];for(const w of words){const c=(L[L.length-1]+' '+w).trim();if(x.measureText(c).width>440&&L[L.length-1])L.push(w);else L[L.length-1]=c}if(L.length*sz*1.02<(small?300:390)&&Math.max(...L.map(l=>x.measureText(l).width))<=444)break}
 const h=L.length*sz*.98,ss=small?34:0,SL=[''];if(small){x.save();x.font='600 34px "Atkinson Hyperlegible Next",sans-serif';for(const w of small.split(/\s+/)){const c=(SL[SL.length-1]+' '+w).trim();if(x.measureText(c).width>440&&SL[SL.length-1])SL.push(w);else SL[SL.length-1]=c}x.restore()}
 const H=h+(small?22+SL.length*40:0),y0=k==='sea'?44:k==='cream'?Math.max(50,440-H):Math.max(36,(512-H)/2);L.forEach((l,q)=>x.fillText(l,34,y0+sz*.84+q*sz*.98));if(small){x.font='600 34px "Atkinson Hyperlegible Next",sans-serif';SL.forEach((l,q)=>x.fillText(l,36,y0+h+22+30+q*40))}}
/* ---------- clock hands ---------- */
let CK=null;
function hands(){const T=G.T,C=CITYPLAN.CLOCKS;if(!C.length)return;if(!CK){const g=new T.PlaneGeometry(1,1);g.translate(0,.5,0);CK=new T.InstancedMesh(g,CGL.mat('pl:h:2'),C.length*2);const n=4;const c=new Uint8Array(n*4),d=new Float32Array(n*4),uv=new Float32Array(n*2);for(let i=0;i<n;i++){c[i*4]=c[i*4+1]=20;c[i*4+2]=24;c[i*4+3]=255;uv[i*2]=.5}g.setAttribute('aC',new T.BufferAttribute(c,4,true));g.setAttribute('aD',new T.BufferAttribute(d,4));g.setAttribute('uv',new T.BufferAttribute(uv,2));CK.frustumCulled=false;CK.matrixAutoUpdate=false;CTY.R.obj.add(CK)}
 const M=new T.Matrix4(),A=new T.Matrix4(),D={n:Math.PI,s:0,e:Math.PI/2,w:-Math.PI/2};C.forEach((c,i)=>{const mn=CT.min%60,hr=CT.min/60;[[hr/12,.5,.09],[mn/60,.78,.06]].forEach(([f,l,w],q)=>{M.makeRotationY(D[c.d]||0);A.makeRotationZ(-f*Math.PI*2);M.multiply(A);A.makeScale(c.R*w,c.R*l,1);M.multiply(A);M.setPosition(c.p[0]+(c.d==='e'?.02:c.d==='w'?-.02:0)*(q+1),c.p[1],c.p[2]+(c.d==='s'?.02:c.d==='n'?-.02:0)*(q+1));CK.setMatrixAt(i*2+q,M)})});CK.instanceMatrix.needsUpdate=true}
/* ---------- trains over the viaduct ---------- */
const TRN={o:null,x:0,v:0,on:0,wait:0,dir:1,next:20};
function trainMesh(){const T=G.T,g=new CGL.Geo(),n=4,L=19.4,y=0;for(let i=0;i<n;i++){const x0=i*(L+.7),x1=x0+L,D=i===n-1,F=i===0;g.box('pl',x0,.55,-1.4,x1,3.5,1.4,'#e8e4da',{r:.35,m:.1,f:'nsewtb'});g.box('pl',x0+.05,3.5,-1.15,x1-.05,3.85,1.15,'#c9c5bb',{r:.5,f:'nsewt'});g.box('pl',x0-.005,.8,-1.415,x1+.005,1.35,1.415,'#1f6f6a',{r:.35,f:'nsew'});g.box('pl',x0+.2,0,-1.1,x1-.2,.6,1.1,'#1b1c1f',{r:.8,f:'nsewb'});
  for(const s of[-1,1]){g.box('pl',x0+1,1.75,s*1.41-.01,x1-1,2.85,s*1.41+.01,'#101318',{r:.08,f:'ns'});g.box('em',x0+1.05,1.8,s*1.425-.004,x1-1.05,2.8,s*1.425+.004,'#ffdca0',{f:'ns',d:[1,0,.85,0]});for(let u=x0+1;u<x1-.5;u+=1.9)g.box('pl',u-.07,1.7,s*1.44-.01,u+.07,2.9,s*1.44+.01,'#e8e4da',{r:.35});for(const u of[x0+4.4,x1-5.8])g.box('pl',u,.7,s*1.435-.01,u+1.4,3.2,s*1.435+.01,'#1f6f6a',{r:.35})}
  for(const e of[F?x0:0,D?x1:0])if(e||F&&i===0&&e===x0){const k=e===x0?-1:1;g.box('pl',e+k*.0-.02,1.9,-1.1,e+k*.03+.02,3.1,1.1,'#101318',{r:.08,f:'ewns'});for(const z of[-.9,.9])g.box('em',e+k*.02-.02,1,z-.14,e+k*.05+.02,1.25,z+.14,k<0?'#fff6e0':'#ff2a1a',{f:'ew',d:[0,0,6,0]})}}
 const o=g.group();o.visible=false;for(const c of o.children){c.frustumCulled=false}TRN.L=n*(L+.7);CTY.R.obj.add(o);TRN.o=o;o.position.set(-600,TOWN.RAIL.y+.12,147.4)}
function trains(dt){const q=TRN;if(!q.on){if((q.next-=dt)<0&&ST.trains!==null){q.on=1;q.dir=q.at?-1:1;q.at=q.dir>0?1:0;q.x=q.dir>0?-562:553;q.v=q.dir>0?22:1;q.wait=0;q.st=0;q.o.visible=true}return}
 // slows for the station, waits, goes on
 const stop=q.dir>0?-215:-235+TRN.L,d=(stop-q.x)*q.dir;if(!q.st){const vm=Math.sqrt(Math.max(.2,2*1.1*Math.max(0,d)));q.v=Math.min(Math.min(24,q.v+1.1*dt),vm);if(d<.4){q.st=1;q.wait=14;q.v=0}}else if(q.wait>0)q.wait-=dt;else{const e=q.dir>0?553-q.x:1e3;q.v=Math.min(Math.min(24,q.v+1.1*dt),Math.sqrt(Math.max(.02,2*.8*Math.max(0,e-.05))))}
 q.x+=q.v*q.dir*dt;q.o.position.x=q.x;q.o.position.z=q.dir>0?147.4:152.6;q.o.scale.x=q.dir>0?-1:-1;q.o.position.x=q.dir>0?q.x:q.x;q.o.updateMatrix();q.o.updateMatrixWorld(true);if(q.dir<0&&q.x<-562){q.on=0;q.o.visible=false;q.next=60+R()*50}else if(q.dir>0&&q.x>552.9){q.on=0;q.next=34+R()*20}}
/* ---------- the people ---------- */
const MAX=380,PP=[],PL=[];let PM=null,LK=null,seq=1,spT=0;
/* where the pavements join up. Each stretch has two ends: 2i and 2i+1 */
function links(){const W=CB.WALK,E=[];W.forEach((w,i)=>{E.push([...w.a,i],[...w.b,i])});LK=E.map(()=>[]);const road=(a,b)=>{const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.2);let r=0;for(let i=1;i<n;i++){const g=CTY.ground(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);if(g===null)return 2;if(g===0)r=1}return r},clear=(a,b)=>{const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.8);for(let i=1;i<n;i++)if(boxAt(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,.25))return false;return true};
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){if(E[i][2]===E[j][2])continue;const d=Math.hypot(E[i][0]-E[j][0],E[i][1]-E[j][1]);if(d>26)continue;const r=road(E[i],E[j]);if(r===2)continue;if(!r){if(d<14&&clear(E[i],E[j])){LK[i].push([j,-1]);LK[j].push([i,-1])}continue}
  const mx=(E[i][0]+E[j][0])/2,mz=(E[i][1]+E[j][1])/2;let c=-1,cd=6;CITYPLAN.CROSS.forEach((q,k)=>{const e=Math.hypot(q.x-mx,q.z-mz);if(e<cd){cd=e;c=k}});if(c>=0&&(Math.abs(E[i][0]-E[j][0])<4||Math.abs(E[i][1]-E[j][1])<4)){LK[i].push([j,c]);LK[j].push([i,c])}}
 LIFE.ends=E}
/* solid at foot height? */
function boxAt(x,z,r){const y0=TOWN.out(x,z)?(CTY.ground(x,z)||0)-GY:0,L=CTY.R.hash[Math.floor(x/4)+','+Math.floor(z/4)];if(L)for(const q of L)if(x+r>q[0]&&x-r<q[2]&&z+r>q[1]&&z-r<q[3]&&q[5]>y0+.5&&q[4]<y0+1.4)return true;return false}
/* how busy each kind of street is: [people per 100 m, morning, midday, evening, night] */
const BUSY={shops:[15,.6,1,.8,.25],square:[17,.5,1,1,.4],city:[13,1,.9,.5,.08],con:[13,.8,1,.7,.2],linden:[10,.7,1,.7,.25],civic:[9,.8,1,.4,.1],station:[14,1,.8,.9,.3],uni:[10,.7,1,.5,.15],museum:[9,.4,1,.6,.1],loft:[6,.5,.7,1,.35],retail:[8,.4,1,.6,.1],park:[7,.6,1,.6,.08],bridge:[6,.8,.7,.7,.15],flats:[3.4,.8,.6,.8,.15],estate:[4,.8,.7,.9,.2],terrace:[3,.8,.6,.8,.12],mansion:[3.4,.7,.9,.5,.06],villa:[2.4,.7,.8,.5,.05],tech:[3,1,.8,.5,.04],works:[2.2,1,.8,.4,.06],dock:[2,1,.8,.4,.12],field:[1.6,.5,1,.5,.03],view:[4.2,.5,1,.7,.08],park2:[6,.6,1,.6,.08],parade:[13,.5,1,.95,.25],pier:[15,.3,1,1,.3],beach:[9,.4,1,.55,.04],fair:[14,.2,.8,1,.35],out:[3,.6,1,.6,.08],grid:[.8,1,.8,.3,.05],scrap:[.8,.8,.8,.3,.05],edge:[.6,.7,.7,.5,.04]};
function hourK(){const h=CT.h;const K=[[0,3],[5,3],[7.5,0],[10,0],[11.5,1],[15,1],[17,2],[20.5,2],[23,3],[24,3]];for(let i=1;i<K.length;i++)if(h<=K[i][0]){const a=K[i-1],b=K[i],f=(h-a[0])/(b[0]-a[0]);return[a[1],b[1],f]}return[3,3,0]}
const busy=k=>{const b=BUSY[k]||BUSY.edge,[a,c,f]=hourK();return b[0]*(b[1+a]*(1-f)+b[1+c]*f)};
const rain=()=>(CGL.U.rainC&&CGL.U.rainC.value)||0;
function peopleMesh(){PM=crowdMesh(MAX);CTY.R.obj.add(PM)}
/* a crowd's worth of drawn people, for whoever wants to say where they stand */
function crowdMesh(MAX){let PM;const T=G.T;crowdAtlas();const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3));g.setIndex([0,1,2,0,2,3]);const at={};for(const k of['a0','a1']){at[k]=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4);at[k].usage=T.DynamicDrawUsage;g.setAttribute(k,at[k])}g.instanceCount=0;
 const own={map:{value:CRD.tex},cell:{value:new T.Vector4(CRD.cw,CRD.ch,CRD.cols,CRD.n36)},ttp:{value:0},eyeP:{value:new T.Vector3()}},U=Object.assign({},CGL.U,own);
 /* a0: x y z facing. a1: sprite, flip, how far fallen, walking (0..1) + phase */
 const vs=sun=>`attribute vec4 a0,a1;uniform vec4 cell;uniform float ttp;uniform vec3 eyeP;varying vec2 vU;varying vec3 vP;varying float vX,vY;varying vec3 vR;uniform vec3 sdir;
 void main(){vec3 p=a0.xyz;vec2 v=${sun?'normalize(sdir.xz+1e-4)':'normalize(cameraPosition.xz-p.xz+1e-4)'};vec2 ve=normalize(eyeP.xz-p.xz+1e-4);vec3 r=vec3(v.y,0.,-v.x);float back=dot(${sun?'ve':'v'},vec2(sin(a0.w),cos(a0.w)))<-.12?(a1.x>71.5?4.:cell.w):0.,c=floor(a1.x)+back,wk=floor(a1.w),ph=fract(a1.w)*6.283;
  float s=wk*.01,bob=abs(sin(ttp*5.6+ph))*.035*s,sw=sin(ttp*5.6+ph)*.03*s+sin(ttp*.9+ph)*.006*position.y,f=a1.z;
  vec3 up=vec3(0.,cos(f),0.)+r*sin(f)*a1.y;vec3 rr=r*cos(f)-vec3(0.,sin(f),0.)*a1.y;vec3 w=p+rr*(position.x*${SPW.toFixed(3)}+sw*position.y)*a1.y+up*position.y*${SPM.toFixed(3)}+vec3(0.,bob-.012+.16*sin(f),0.);
  vU=vec2((mod(c,cell.z)+position.x+.5)*cell.x,1.-(floor(c/cell.z)+1.-position.y)*cell.y);vP=w;vX=position.x;vY=position.y;vR=r;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
 own.sdir=CGL.U.sunDir;U.sdir=CGL.U.sunDir;
 const m=new T.ShaderMaterial({uniforms:U,vertexShader:vs(0),fragmentShader:`precision highp float;varying vec2 vU;varying vec3 vP;varying float vX,vY;varying vec3 vR;uniform sampler2D map;${CGL.LIB()}void main(){vec4 c=texture2D(map,vU);if(c.a<.5)discard;vec4 L=lampS(vP,vec3(0.));vec3 V=normalize(cameraPosition-vP);vec3 n=normalize(vec3(V.x,.55,V.z)+vR*vX*1.3);
  float s=sunCol.r>.002?sunLive(vP,sunDir,farSun(vP,sunDir,1.)):0.;float nl=clamp(dot(n,sunDir)*.75+.35,0.,1.);vec3 E=(skyC*(.66+.2*vY)+hzC*.4)*mix(L.a*L.a,L.a,.7)+gndC*.3+L.rgb*.62+dynE(vP,n)*.8+sunCol*s*nl*.62+flashC*.5;
  gl_FragColor=vec4(haze(c.rgb*E*.3183,vP),1.);}`,side:T.DoubleSide});
 PM=new T.Mesh(g,m);PM.at=at;PM.own=own;PM.frustumCulled=false;PM.userData.noAO=1;PM.matrixAutoUpdate=false;
 // their shadows
 const d=new T.ShaderMaterial({uniforms:{...own,cp:{value:new T.Vector3()},sd:{value:new T.Vector3()},far:{value:1},sunDir:CGL.U.sunDir},side:T.DoubleSide,vertexShader:vs(1),fragmentShader:'uniform sampler2D map;uniform vec3 cp,sd;uniform float far;varying vec2 vU;varying vec3 vP;void main(){if(texture2D(map,vU).a<.5)discard;gl_FragColor=vec4(dot(cp-vP,sd)/far+.0012,0.,0.,1.);}'});(CGL.dyn.mats=CGL.dyn.mats||[]).push(d);const sh=new T.Mesh(g,d);sh.frustumCulled=false;sh.matrixAutoUpdate=false;(CGL.dyn.s=CGL.dyn.s||new T.Scene()).add(sh);PM.sh=sh;return PM}
function person(o){const p={id:seq++,x:0,z:0,y:GY,s:Math.floor(R()*CROWDN),f:R()<.5?-1:1,a:0,v:1.15+R()*.5,ph:R()*.98,st:'walk',t:0,fall:0,tx:0,tz:0,cool:0,vn:0,...o};PP.push(p);return p}
const inView=(x,z,m)=>{const c=G.cam.position,e=G.cam.matrixWorld.elements,dx=x-c.x,dz=z-c.z,d=Math.hypot(dx,dz);if(d<m)return true;return(-e[8]*dx-e[10]*dz)/(d*Math.hypot(e[8],e[10])||1)>.35};
const crowded=(x,z)=>{for(const p of PP)if(Math.abs(p.x-x)<1.1&&Math.abs(p.z-z)<1.1)return true;return false};
/* put someone on a pavement near you: far off, or round a corner */
function seed(first){const c=G.cam.position,W=CB.WALK,near=[];for(let i=0;i<W.length;i++){const w=W[i],mx=cl(c.x,Math.min(w.a[0],w.b[0]),Math.max(w.a[0],w.b[0])),mz=cl(c.z,Math.min(w.a[1],w.b[1]),Math.max(w.a[1],w.b[1]));if(Math.hypot(mx-c.x,mz-c.z)<115)near.push(i)}if(!near.length)return 0;
 let want=0;const wt=near.map(i=>{const w=W[i],L=Math.hypot(w.a[0]-w.b[0],w.a[1]-w.b[1]),k=busy(w.k)*L/100*(1-.55*rain());want+=k;return k});want=Math.min(want*(G.q==='low'?.45:G.q==='med'?.75:1),MAX-40);if(!first&&PP.length>=want)return want;
 for(let n=first?Math.ceil(want):Math.min(3,Math.ceil(want-PP.length));n>0;n--){let q=R()*wt.reduce((a,b)=>a+b,0),i=0;while(i<wt.length-1&&(q-=wt[i])>0)i++;const w=W[near[i]],u=R(),x=w.a[0]+(w.b[0]-w.a[0])*u,z=w.a[1]+(w.b[1]-w.a[1])*u,d=Math.hypot(x-c.x,z-c.z);if(d>120||(!first&&(d<30||inView(x,z,24)&&d<82))||(first&&d<5)||crowded(x,z))continue;
  const e=R()<.5?0:1,p=person({x,z});walkTo(p,near[i],e);p.x+=(p.ox||0);p.z+=(p.oz||0);if(R()<.24){{const L=Math.hypot(p.tx-p.x,p.tz-p.z)||1;p.a=Math.atan2(p.tx-p.x,p.tz-p.z);const sd=R()<.5?-.8:.8,o=person({x:p.x+(p.tz-p.z)/L*sd,z:p.z-(p.tx-p.x)/L*sd,v:p.v,a:p.a,with:p,side:sd});o.st='pair'}}else if(R()<.16){p.st='idle';p.t=4+R()*20;p.a=R()*6.28}}return want}
/* somebody behind every stall, and usually somebody in front of it who can't decide */
function keepers(){const c=G.cam.position,h=CT.h,open=h>7&&h<20;for(const q of CB.PROPS){if(q.k!=='stall'||q.free)continue;if(q.who&&!open&&!inView(q.x,q.z,14)){for(const p of q.who){const i=PP.indexOf(p);if(i>=0)PP.splice(i,1)}q.who=null}if(q.who||!open||!q.bx||Math.hypot(q.x-c.x,q.z-c.z)>85||inView(q.x,q.z,20)&&t>2)continue;const a={n:Math.PI,s:0,e:Math.PI/2,w:-Math.PI/2}[q.d]||0,dx=Math.sin(a),dz=Math.cos(a);q.who=[person({st:'stand',seat:q,x:q.bx[0],z:q.bx[2],a,up:q.up||0})];if(rain()<.4)for(const e of[-1,1])if(R()<(h>10&&h<16?.42:.24))q.who.push(person({st:'stand',seat:q,x:q.x+dz*e*(.56+R()*.4)+dx*.15,z:q.z-dx*e*(.56+R()*.4)+dz*.15,a:a+Math.PI+(R()-.5)*.7,t:15+R()*40}))}}
/* somebody on every other bench */
function seats(){const c=G.cam.position,k=busy('square')/10*(1-.9*rain());for(const q of CB.PROPS){if(q.k!=='bench'&&q.k!=='table'||q.who||Math.hypot(q.x-c.x,q.z-c.z)>85||inView(q.x,q.z,20)&&t>2)continue;if(((q.x*7.3+q.z*3.1)%1+1)%1>k*.75){continue}const d=q.k==='table'?.62:0,s=q.k==='table'?[-1,1]:[R()<.5?-.4:.4];q.who=[];for(const e of s){if(q.k==='table'&&R()<.3)continue;const f=q.d||'s',ax=f==='n'||f==='s';const p=person({st:'sit',seat:q,x:q.x+(q.k==='table'?e*d:ax?e:0),z:q.z+(q.k==='table'?0:ax?0:e),y:GY-.47,a:q.k==='table'?(e>0?-Math.PI/2:Math.PI/2):{n:Math.PI,s:0,e:Math.PI/2,w:-Math.PI/2}[f]||0});q.who.push(p)}}}
function walkTo(p,i,e){if(!CB.WALK[i]){let b=0,bd=1e9;LIFE.ends.forEach((q,k)=>{const d=Math.hypot(q[0]-p.x,q[1]-p.z);if(d<bd){bd=d;b=k}});i=b>>1;e=b&1}const w=CB.WALK[i],a=e?w.b:w.a,b=e?w.a:w.b,L=Math.hypot(a[0]-b[0],a[1]-b[1])||1,o=(p.off===undefined?(p.off=(R()*2-1)):p.off)*(w.w||1);const dx=(a[0]-b[0])/L,dz=(a[1]-b[1])/L;p.wi=i;p.we=e;p.ox=dz*o;p.oz=-dx*o;p.tx=a[0]+p.ox;p.tz=a[1]+p.oz;p.st='walk'}
function arrive(p){if(p.link!==undefined){const[j,c]=p.link;p.link=undefined;walkTo(p,j>>1,(j&1)^1);return}
 const L=LK[p.wi*2+p.we];if(!L||!L.length){walkTo(p,p.wi,p.we^1);return}const o=L[Math.floor(R()*L.length)];p.link=o;const e=LIFE.ends[o[0]];if(o[1]>=0){p.st='wait';p.t=0;p.cr=CITYPLAN.CROSS[o[1]]}p.tx=e[0]+(R()-.5)*2.4;p.tz=e[1]+(R()-.5)*2.4;if(boxAt(p.tx,p.tz,.3)||!CTY.ground(p.tx,p.tz)){p.tx=e[0];p.tz=e[1]}}
function flee(p,x,z,s){if(p.st==='down')return;if(p.seat){p.seat.who=null;p.seat=null;p.y=GY}p.st='flee';p.t=s||5+R()*5;const a=Math.atan2(p.x-x,p.z-z)+(R()-.5)*.9;p.fx=Math.sin(a);p.fz=Math.cos(a);p.with=null}
/* everyone near this gets away from it */
const scare=(x,z,r,s)=>{let n=0;for(const p of PP)if(Math.hypot(p.x-x,p.z-z)<r){flee(p,x,z,s);n++}return n};
/* knocked over. They get up again */
function knock(p,vx,vz){if(p.st==='down')return false;const v=Math.hypot(vx,vz);if(p.seat){p.seat.who=null;p.seat=null;p.y=GY}p.st='down';p.t=6+R()*5;p.vx=vx*.7;p.vz=vz*.7;p.vy=Math.min(3,v*.18);p.with=null;for(const o of PP)if(o.with===p)flee(o,p.x-vx,p.z-vz);return true}
function step(dt){const c=G.cam.position,W=WD;for(let i=PP.length-1;i>=0;i--){const p=PP[i],dc=Math.hypot(p.x-c.x,p.z-c.z);if(dc>135||(p.keep?0:dc>128)){if(p.seat){p.seat.who=null}PP.splice(i,1);continue}
  if(p.cool>0)p.cool-=dt;let v=0;
  if(p.st==='down'){p.fall=Math.min(1.5,p.fall+dt*7);p.x+=p.vx*dt;p.z+=p.vz*dt;const k=Math.exp(-dt*3.4);p.vx*=k;p.vz*=k;p.vy-=12*dt;p.y=Math.max(CTY.ground(p.x,p.z)||0,p.y+p.vy*dt);if(boxAt(p.x,p.z,.2)){p.x-=p.vx*dt*2;p.z-=p.vz*dt*2;p.vx=p.vz=0}if((p.t-=dt)<0){p.st='rise';p.t=.7}}
  else if(p.st==='rise'){p.fall=Math.max(0,p.fall-dt*2.4);if(!p.fall){flee(p,W.x,W.z,8);p.lost=1}}
  else if(p.st==='flee'){v=4.4;const nx=p.x+p.fx*v*dt,nz=p.z+p.fz*v*dt;if(boxAt(nx,nz,.3)||CTY.ground(nx,nz)===null){const a=Math.atan2(p.fx,p.fz)+(R()<.5?1.2:-1.2);p.fx=Math.sin(a);p.fz=Math.cos(a)}else{p.x=nx;p.z=nz}p.a=Math.atan2(p.fx,p.fz);if((p.t-=dt)<0){let b=0,bd=1e9;LIFE.ends.forEach((e,k)=>{const d=Math.hypot(e[0]-p.x,e[1]-p.z);if(d<bd){bd=d;b=k}});p.link=[b,-1];p.tx=LIFE.ends[b][0];p.tz=LIFE.ends[b][1];p.st='walk'}}
  else if(p.st==='wait'){p.t+=dt;const ph=phase(p.cr.j-1,p.cr.ax);p.a=Math.atan2(p.tx-p.x,p.tz-p.z);if((ph==='r'&&p.t>.6)||(ph==='f'&&p.t>2)||p.t>30)p.st='walk'}
  else if(p.st==='idle'){if((p.t-=dt)<0){p.st='walk'}}
  else if(p.st==='pair'){const w=p.with;if(!w||!PP.includes(w)){p.st='idle';p.t=1;p.with=null;walkTo(p,0,0);let b=0,bd=1e9;LIFE.ends.forEach((e,k)=>{const d=Math.hypot(e[0]-p.x,e[1]-p.z);if(d<bd){bd=d;b=k}});p.link=[b,-1];p.tx=LIFE.ends[b][0];p.tz=LIFE.ends[b][1];p.st='walk'}else{const sx=Math.cos(w.a)*p.side,sz=-Math.sin(w.a)*p.side,dx=w.x+sx-p.x,dz=w.z+sz-p.z,d=Math.hypot(dx,dz);v=Math.min(w.vn*1.2+d*.8,2.6);if(d>.05){p.x+=dx/d*Math.min(d,v*dt);p.z+=dz/d*Math.min(d,v*dt)}p.a=w.vn>.1?w.a:Math.atan2(-sx,-sz);v=w.vn}}
  else if(p.st==='talk'){p.a=Math.atan2(W.x-p.x,W.z-p.z);if((p.t-=dt)<0){p.st='walk'}}
  else if(p.st==='stand'){if(p.up)p.y=GY+p.up;if(p.t&&(p.t-=dt)<=0){const w=p.seat&&p.seat.who,k=w?w.indexOf(p):-1;if(k>=0)w.splice(k,1);p.seat=null;p.t=0;let b=0,bd=1e9;LIFE.ends.forEach((e,i)=>{const d=Math.hypot(e[0]-p.x,e[1]-p.z);if(d<bd){bd=d;b=i}});p.link=[b,-1];p.tx=LIFE.ends[b][0];p.tz=LIFE.ends[b][1];p.st='walk'}}
  else if(p.st==='sit'){if(rain()>.4&&R()<dt*.1)flee(p,p.x-1,p.z,1)}
  // running after somebody: straight at them, and round whatever is in the way. Whichever side it tries first, it sticks to for a moment
  else if(p.st==='chase'){const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz)||1;p.sdt=(p.sdt||0)-dt;if(d>.55&&!p.hold){v=p.v*(d<3?.86:1);const a0=Math.atan2(dx,dz);let ok=false;if(p.sdt<=0)p.sd=0;const T=p.sd?[p.sd*.7,p.sd*1.2,p.sd*1.7,p.sd*2.3]:[0,.5,-.5,1,-1,1.5,-1.5,2.1,-2.1];for(const o of T){const ax=Math.sin(a0+o),az=Math.cos(a0+o),L=.35+v*dt;if(boxAt(p.x+ax*L,p.z+az*L,.24)||CTY.ground(p.x+ax*L,p.z+az*L)===null)continue;p.x+=ax*v*dt;p.z+=az*v*dt;p.a=a0+o;ok=true;if(Math.abs(o)>.9){p.sd=Math.sign(o);p.sdt=.9}break}if(!ok){p.sd=-(p.sd||1);p.sdt=.5;v=0}}else p.a=Math.atan2(W.x-p.x,W.z-p.z)}
  else{const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz);if(d<.35||p.jam>.7&&d<2){p.jam=0;arrive(p)}else{v=p.v*(rain()>.3?1.35:1)*(p.lost?1.3:1);let ux=dx/d,uz=dz/d;
    // step round you, and don't step in front of a car
    const qx=p.x-W.x,qz=p.z-W.z,qd=Math.hypot(qx,qz);if(qd<1.3&&Math.abs(p.y-W.y)<1.5&&!WG.on){const s=(ux*qz-uz*qx)>0?1:-1;ux+=-uz*s*.9;uz+=ux*s*.9}if(p.link&&p.link[1]>=0&&LIFE.carNear&&LIFE.carNear(p.x+ux*1.6,p.z+uz*1.6,p))v=0;
    p.x+=ux*v*dt;p.z+=uz*v*dt;const ta=Math.atan2(ux,uz);let da=ta-p.a;da=Math.atan2(Math.sin(da),Math.cos(da));p.a+=da*Math.min(1,dt*7)}}
  p.vn=v;if(p.st!=='down'&&p.st!=='sit'&&!(p.st==='stand'&&p.up)){const g=CTY.ground(p.x,p.z);p.y+=((g===null?GY:g)-p.y)*Math.min(1,dt*10)}}}
/* nobody walks through anybody. Whoever is on the move steps to the left of whoever is coming, and round whoever has
   stopped; two who end up too close ease apart. g: people by the metre they stand in */
const GH=new Int32Array(16384),GN=new Int32Array(1024),gc=(x,z)=>((Math.floor(x)&127)<<7)|(Math.floor(z)&127);
const MASS={sit:9,stand:9,down:9,rise:4,talk:5,idle:2,wait:2,pair:1,walk:1,flee:1,chase:1};let FIX=[];
function apart(dt){const c=G.cam.position,n=Math.min(PP.length,900),D=Math.min(.05,dt);FIX.length=0;if(LIFE.also)LIFE.also(FIX);const m=Math.min(1020,n+FIX.length),at=i=>i<n?PP[i]:FIX[i-n];GH.fill(-1);for(let i=0;i<m;i++){const p=at(i),k=gc(p.x,p.z);GN[i]=GH[k];GH[k]=i}
 for(let i=0;i<n;i++){const p=PP[i],M=MASS[p.st]||1;if(M>=9||Math.abs(p.x-c.x)>70||Math.abs(p.z-c.z)>70)continue;const mv=M===1&&(p.vn||0)>.2,hx=Math.sin(p.a),hz=Math.cos(p.a);let fx=0,fz=0;
  const r=mv?2:1;for(let gx=-r;gx<=r;gx++)for(let gz=-r;gz<=r;gz++)for(let j=GH[gc(p.x+gx,p.z+gz)];j>=0;j=GN[j]){if(j===i)continue;const q=at(j);if(Math.abs(q.y-p.y)>1.2)continue;let dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz);const pal=q.with===p||p.with===q,R0=pal?.74:p.st==='chase'||q.st==='chase'?.72:.9;
   if(d<R0){if(d<.02){dx=i&1?.02:-.02;dz=i&2?.02:-.02;d=.03}const w=Math.min(1.4,2*(MASS[q.st]||9)/(M+(MASS[q.st]||9))),f=(R0-d)*w;fx+=dx/d*f;fz+=dz/d*f;if(mv&&!pal){fx+=hz*f*.7;fz-=hx*f*.7}}
   else if(mv&&!pal&&d<2.7){const f=-(dx*hx+dz*hz),l=dx*hz-dz*hx;if(f<.3||Math.abs(l)>.9)continue;const qm=(q.vn||0)>.2,op=qm?Math.sin(q.a)*hx+Math.cos(q.a)*hz:0;if(op>.5)continue;const s=qm?1:l>-.12?1:-1,g=.3*(1-(d-R0)/1.8);fx+=hz*s*g;fz-=hx*s*g}}
  const F=Math.hypot(fx,fz);if(F<.004){if(p.jam)p.jam=Math.max(0,p.jam-dt);continue}const s=Math.min(mv?2:.9,F*13)*D/F,nx=p.x+fx*s,nz=p.z+fz*s,g0=CTY.ground(p.x,p.z),g1=CTY.ground(nx,nz);if(g1===null||g0>0&&g1===0&&p.st!=='chase'||boxAt(nx,nz,.24)){p.jam=(p.jam||0)+dt;continue}p.x=nx;p.z=nz;if(F>.15)p.jam=(p.jam||0)+dt}}
function drawPeople(){const tk=typeof talkClear==='function'&&talkClear();const A=PM.at.a0.array,B=PM.at.a1.array;let n=0;const c=G.cam.position;for(const p of PP){if(n>=MAX||p.hid||tk&&inFront(p.x,p.z,p.y))continue;const i=n*4;A[i]=p.x;A[i+1]=p.y;A[i+2]=p.z;A[i+3]=p.a;B[i]=p.s+.1;B[i+1]=p.f;B[i+2]=p.fall;B[i+3]=Math.min(99,Math.floor((p.vn||0)*60))+p.ph;n++}PM.at.a0.needsUpdate=PM.at.a1.needsUpdate=true;PM.geometry.instanceCount=n;PM.own.ttp.value=t%1000;PM.own.eyeP.value.copy(c);PM.visible=n>0;PM.sh.visible=n>0;LIFE.n=n}
/* who can see this spot */
const eyes=(x,z,r0)=>{const r=typeof RISE!=='undefined'&&RISE.has('soft')?r0*.67:r0;return PP.filter(p=>p.st!=='down'&&Math.hypot(p.x-x,p.z-z)<r&&sight(p.x,1.6,p.z,x,1.2,z))};
/* the heights are above whatever ground is there */
function sight(ax,ay,az,bx,by,bz){const oa=TOWN.out(ax,az),ob=TOWN.out(bx,bz);if(oa&&!(ay>40))ay+=CTY.ground(ax,az)||0;if(ob)by+=CTY.ground(bx,bz)||0;const hill=oa||ob;const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/1.1);for(let i=1;i<n;i++){const f=i/n,x=ax+(bx-ax)*f,y=ay+(by-ay)*f,z=az+(bz-az)*f,sl=hill&&TOWN.out(x,z)?LAND.soil(x,z):null;if(sl!==null&&y<sl)return false;const L=CTY.R.hash[Math.floor(x/4)+','+Math.floor(z/4)];if(L)for(const q of L)if(x>q[0]&&x<q[2]&&z>q[1]&&z<q[3]&&y<q[5]&&y>q[4]&&!q[6])return false}return true}
/* ---------- each frame ---------- */
let hT=0,rT=0,sT=0;
function start(){if(on)return;on=true;lensMesh();trainMesh();peopleMesh();links();readHosts();hands();CTY.TK.push(tick)}
/* you've just arrived somewhere: fill the streets straight away */
function arriveAt(){PP.length=0;for(const q of CB.PROPS)q.who=null;seed(1);seats();keepers();for(let i=0;i<14;i++)apart(.05)}
function tick(dt){t+=dt;if((rT-=dt)<0){rT=2;readHosts()}if((hT-=dt)<0){hT=1;hands()}lenses(dt);trains(dt);if((sT-=dt)<0){sT=.35;seed(0);seats();keepers()}step(dt);apart(dt);drawPeople()}
return{crowdMesh,start,tick,phase,readHosts,JM,ST,PP,person,scare,knock,flee,eyes,sight,arriveAt,boxAt,TRN,inView,walkTo,busy,ends:null,n:0,get on(){return on},get t(){return t},set t(v){t=v}}})();
