/* ============ LEVEL HELPERS ============ */
const DOORS={},MAPR={},AREAS={},INTS=[],WCH=[],DYN=[];
const LEVELS={home:[[0,'Bakery'],[3.9,'Flat 1A'],[7.1,'Second floor'],[10.3,'Third floor'],[13.5,'Roof']],office:[[0,'3rd floor']],station:[[0,'Concourse']],con:[[-5,'Basement'],[0,'Ground floor'],[5.5,'Level 1'],[11,'Level 2'],[16.5,'Con roof']],train:[[0,'Coaches']],f13:[[0,'13th floor'],[3.6,'Hotel roof']],under:[[0,'The Undercroft']]};
function door(o,at,c,w,h,y,nf){(DOORS[BR]=DOORS[BR]||[]).push({o,at,c,w,h:h||2.7,y:y||0,nf})}
/* a wide opening between two spaces: a door with no frame */
const gap=(o,at,c,w,h,y)=>door(o,at,c,w,h,y,1);
function wallLine(o,fixed,a0,a1,Y,H,m,inward,frame){
 const ds=(DOORS[BR]||[]).filter(d=>d.o===o&&Math.abs(d.at-fixed)<.6&&d.c>a0&&d.c<a1&&d.y>=Y-.1&&d.y<Y+H-.5).sort((p,q)=>p.c-q.c);
 const t0=inward>0?fixed:fixed-.2,t1=inward>0?fixed+.2:fixed,face=inward>0?t1:t0;
 const P=[];let cur=a0;
 for(const d of ds){P.push([cur,d.c-d.w/2,Y,Y+H]);if(d.y>Y+.05)P.push([d.c-d.w/2,d.c+d.w/2,Y,d.y]);if(d.y+d.h<Y+H)P.push([d.c-d.w/2,d.c+d.w/2,d.y+d.h,Y+H]);cur=d.c+d.w/2;
  if(frame!==false&&!d.nf){const fm=m.glass?MT.chrome:MT.frame,e=face+inward*.05,a=d.c-d.w/2,b=d.c+d.w/2,y1=d.y+d.h;
   if(o==='h'){box(a-.1,d.y,Math.min(face,e),a,y1+.1,Math.max(face,e),fm,{col:false});box(b,d.y,Math.min(face,e),b+.1,y1+.1,Math.max(face,e),fm,{col:false});box(a,y1,Math.min(face,e),b,y1+.1,Math.max(face,e),fm,{col:false})}
   else{box(Math.min(face,e),d.y,a-.1,Math.max(face,e),y1+.1,a,fm,{col:false});box(Math.min(face,e),d.y,b,Math.max(face,e),y1+.1,b+.1,fm,{col:false});box(Math.min(face,e),y1,a,Math.max(face,e),y1+.1,b,fm,{col:false})}}}
 P.push([cur,a1,Y,Y+H]);
 G.ao=Y;
 for(const s of P){if(s[1]-s[0]<.01||s[3]-s[2]<.01)continue;
  if(m.glass){glassSeg(o,fixed,s[0],s[1],s[2],s[3],t0,t1,s[2]>Y+.05);G.walls[BR].push(o==='h'?[s[0],fixed,s[1],fixed,s[2],s[3]]:[fixed,s[0],fixed,s[1],s[2],s[3]]);continue}
  const nt=G.wallNT&&H>=3&&Math.abs(s[3]-(Y+H))<.01?1:0;if(o==='h')box(s[0],s[2],t0,s[1],s[3],t1,m,{nt});else box(t0,s[2],s[0],t1,s[3],s[1],m,{nt});
  if(s[3]-s[2]>1)G.walls[BR].push(o==='h'?[s[0],fixed,s[1],fixed,s[2],s[3]]:[fixed,s[0],fixed,s[1],s[2],s[3]]);
  if(Math.abs(s[2]-Y)<.01&&!m.e){const sk=MT.skirt,f=face+inward*.012;
   if(o==='h'){if(inward>0)quad([s[0],Y,f],[s[1],Y,f],[s[1],Y+.13,f],[s[0],Y+.13,f],sk,1,1);else quad([s[1],Y,f],[s[0],Y,f],[s[0],Y+.13,f],[s[1],Y+.13,f],sk,1,1)}
   else{if(inward>0)quad([f,Y,s[1]],[f,Y,s[0]],[f,Y+.13,s[0]],[f,Y+.13,s[1]],sk,1,1);else quad([f,Y,s[0]],[f,Y,s[1]],[f,Y+.13,s[1]],[f,Y+.13,s[0]],sk,1,1)}}}
 G.ao=undefined;
}
function room(o){
 const{x0,z0,x1,z1}=o,y=o.y||0,h=o.h||3.2;
 if(!o.nofloor){floorQ(x0,z0,x1,z1,y,o.fl);surf(x0,z0,x1,z1,y)}
 if(!o.open&&!o.noceil)ceilQ(x0,z0,x1,z1,y+h,o.ce||MT.ceil);
 const sd=o.sides||'nsew',m=o.wa;
 if(sd.includes('n'))wallLine('h',z0,x0,x1,y,h,m,1,o.frame);
 if(sd.includes('s'))wallLine('h',z1,x0,x1,y,h,m,-1,o.frame);
 if(sd.includes('w'))wallLine('v',x0,z0+(sd.includes('n')?.2:0),z1-(sd.includes('s')?.2:0),y,h,m,1,o.frame);
 if(sd.includes('e'))wallLine('v',x1,z0+(sd.includes('n')?.2:0),z1-(sd.includes('s')?.2:0),y,h,m,-1,o.frame);
 if(o.n)(MAPR[BR]=MAPR[BR]||[]).push({x0,z0,x1,z1,y,n:o.n,c:o.mc||'#3a2a4a'});
}
/* glass curtain wall: transparent pane, chrome mullions every ~2.4 m, solid to walk into */
function glassSeg(o,fixed,a,b,y0,y1,t0,t1,lintel){const g=MT.glass,c=MT.chrome,tm=(t0+t1)/2,yt=y1-.006;
 if(o==='h'){box(a,y0,tm-.02,b,yt,tm+.02,g,{col:false});colBox(a,t0,b,t1,y0,y1)}else{box(tm-.02,y0,a,tm+.02,yt,b,g,{col:false});colBox(t0,a,t1,b,y0,y1)}
 const n=Math.max(1,Math.round((b-a)/2.4));
 for(let i=0;i<=n;i++){if(lintel&&(i===0||i===n))continue;const p=a+(b-a)*i/n;if(o==='h')box(p-.04,y0,tm-.06,p+.04,yt,tm+.06,c,{col:false});else box(tm-.06,y0,p-.04,tm+.06,yt,p+.04,c,{col:false})}
 for(const yy of[y0,Math.min(y1,y0+3.2),y1-.092])if(yy<y1-.05){if(o==='h')box(a,yy,tm-.05,b,yy+.08,tm+.05,c,{col:false});else box(tm-.05,yy,a,tm+.05,yy+.08,b,c,{col:false})}}
/* top surface only, for roofs you can see but not walk on */
function roofTop(x0,z0,x1,z1,y,m){floorQ(x0,z0,x1,z1,y,m||MT.gravel)}
/* a run of theatre seats as one long seat + back (much cheaper than single chairs) */
function seatRow(x0,x1,z,y,dir,col){((G.seats=G.seats||{})[BR]=G.seats[BR]||[]).push([x0+(G.ox||0),x1+(G.ox||0),z,y,dir]);const m=MT.fabric(col),d=dir==='n'?-1:1,k=MT.plain('#1a1420');box(x0,y,z-.3,x1,y+.42,z+.3,k,{col:false});box(x0,y+.42,z-.3,x1,y+.5,z+.3,m,{col:false});box(x0,y+.5,z+d*.3-(d>0?.08:0),x1,y+1.02,z+d*.3+(d<0?.08:0),m,{col:false});
 for(let x=x0;x<=x1;x+=.55)box(x-.025,y+.5,z-.3,x+.025,y+.7,z+.3,k,{col:false});colBox(x0,z-.32,x1,z+.32,y,y+.9)}
function car(x,z,ax,col,o){o=o||{};const L=4.4,W=1.9,b=MT.gloss(col),dk=MT.plain('#14121a'),gl=MT.gloss('#2a3444'),Y=o.y||0;
 const R=(a0,a1,c0,c1,y0,y1,m,op)=>ax==='x'?box(x+a0,Y+y0,z+c0,x+a1,Y+y1,z+c1,m,op):box(x+c0,Y+y0,z+a0,x+c1,Y+y1,z+a1,m,op);
 R(-L/2,L/2,-W/2,W/2,.3,.95,b);R(-1.1,1.2,-W/2+.1,W/2-.1,.95,1.5,gl,{col:false});R(-1,1.1,-W/2+.15,W/2-.15,1.5,1.55,b,{col:false});
 for(const a of[-1.4,1.4])for(const c of[-W/2-.03,W/2-.21])R(a-.36,a+.36,c,c+.24,0,.68,dk,{col:false});
 R(L/2-.02,L/2+.02,-W/2+.15,-W/2+.5,.62,.8,MT.glow('#fff4d8',2.4),{col:false});R(L/2-.02,L/2+.02,W/2-.5,W/2-.15,.62,.8,MT.glow('#fff4d8',2.4),{col:false});
 R(-L/2-.02,-L/2+.02,-W/2+.15,-W/2+.5,.62,.8,MT.glow('#ff2a3a',2),{col:false});R(-L/2-.02,-L/2+.02,W/2-.5,W/2-.15,.62,.8,MT.glow('#ff2a3a',2),{col:false});
 if(o.bonnet)R(L/2-1.3,L/2-.1,-W/2+.05,W/2-.05,1.55,1.6,b,{col:false});
 if(o.taxi){R(-.3,.3,-.25,.25,1.55,1.8,MT.glow('#ffd166',1.8),{col:false})}
 if(o.plate)R(-L/2-.04,-L/2-.01,-.45,.45,.42,.6,mt(signTex(o.plate,'#1b1026','#f6eefc',256,64),0,1,0,{r:.6}),{col:false})}
// a box van, nose to +z
function kVan(x,z,col,y){const b=MT.gloss(col),dk=MT.plain('#14121a');box(x-1,y+.4,z-2.6,x+1,y+2.3,z+1.4,b);box(x-.98,y+.4,z+1.4,x+.98,y+1.15,z+2.5,b,{col:false});box(x-.92,y+1.15,z+1.4,x+.92,y+2,z+2,MT.gloss('#2a3444'),{col:false});colBox(x-1,z+1.4,x+1,z+2.5,y,y+1.4);
 for(const c of[-1.03,.79])for(const a of[-1.6,1.5])box(x+c,y,z+a-.38,x+c+.24,y+.72,z+a+.38,dk,{col:false});for(const s of[-1,1]){box(x+s*.7-.16,y+.75,z+2.48,x+s*.7+.16,y+.93,z+2.52,MT.glow('#fff4d8',.9),{col:false});kSign(x+s*1.006,y+1.2,z-.7,2.8,.7,s>0?'e':'w','AV HIRE · WE LIFT WITH OUR KNEES','#1b1026',col,false)}}
function rack(x,z,dir,y){y=y||0;box(x-.32,y,z-.5,x+.32,y+2.1,z+.5,MT.gloss('#16161c'));const f=dir==='e'?x+.33:x-.33;for(let i=0;i<9;i++){const yy=y+.2+i*.21;box(Math.min(f,f+(dir==='e'?.01:-.01)),yy,z-.4,Math.max(f,f+(dir==='e'?.01:-.01)),yy+.03,z+.4,MT.glow(['#8affc1','#7cc4ff','#ffd166','#8affc1'][i%4],1.6),{col:false})}}
function area(k,n,reg,r,sp,bg,o){AREAS[k]=Object.assign({k,n,reg,r,sp,bg,y0:-2,y1:4.9},o||{})}
function table(x,z,w,d,m,h,y){y=y||0;h=h||.76;box(x-w/2,y+h-.06,z-d/2,x+w/2,y+h,z+d/2,m,{col:false});const lg=MT.plain('#2a2530');for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]])box(x+sx*(w/2-.08)-.03,y,z+sz*(d/2-.08)-.03,x+sx*(w/2-.08)+.03,y+h-.06,z+sz*(d/2-.08)+.03,lg,{col:false,nt:1});colBox(x-w/2,z-d/2,x+w/2,z+d/2,y,y+h)}
function chair(x,z,dir,m,y){y=y||0;const s=.22;box(x-s,y+.42,z-s,x+s,y+.48,z+s,m,{col:false});const bx={n:[x-s,z-s,x+s,z-s+.06],s:[x-s,z+s-.06,x+s,z+s],e:[x+s-.06,z-s,x+s,z+s],w:[x-s,z-s,x-s+.06,z+s]}[dir];box(bx[0],y+.48,bx[1],bx[2],y+.95,bx[3],m,{col:false});box(x-.03,y,z-.03,x+.03,y+.42,z+.03,MT.plain('#222'),{col:false,nt:1})}
function card(x,y,z,w,h,a,m){const c=Math.cos(a)*w/2,d=Math.sin(a)*w/2;quad([x-c,y,z-d],[x+c,y,z+d],[x+c,y+h,z+d],[x-c,y+h,z-d],m,1,1);if(!m.cut)quad([x+c,y,z+d],[x-c,y,z-d],[x-c,y+h,z-d],[x+c,y+h,z+d],m,1,1)}
function plant(x,z,s,y){s=s||1;y=y||0;box(x-.25*s,y,z-.25*s,x+.25*s,y+.5*s,z+.25*s,MT.gloss('#b0603a'));box(x-.22*s,y+.5*s,z-.22*s,x+.22*s,y+.52*s,z+.22*s,MT.plain('#3a2418'),{col:false});for(let i=0;i<3;i++)card(x,y+.38*s,z,1.1*s,1.4*s,i*Math.PI/3,MT.leaves)}
function tree(x,z,y){y=y||0;box(x-.16,y,z-.16,x+.16,y+2.4,z+.16,MT.plain('#4a3020'));const a0=rnd()*3;for(let i=0;i<4;i++)card(x,y+1.5,z,3.4,3.4,a0+i*Math.PI/4,MT.leaves);for(let i=0;i<3;i++)card(x,y+2.7,z,2.4,2.4,a0+.4+i*Math.PI/3,MT.leaves)}
// a sofa (or, under a metre wide, an armchair): feet, frame, arms, separate cushions. dir is the side its back is on
function sofa(x,z,w,dir,c,y){y=y||0;const m=MT.fabric(c),d=w<1.1?.82:.9,hz=dir==='n'||dir==='s',X0=hz?x-w/2:x-d/2,X1=hz?x+w/2:x+d/2,Z0=hz?z-d/2:z-w/2,Z1=hz?z+d/2:z+w/2;
 const dk=MT.fabric('#'+hx(c).map(v=>Math.round(v*200).toString(16).padStart(2,'0')).join('')),B=(u0,v0,u1,v1,y0,y1,mm)=>{const r=dir==='n'?[X0+u0,Z0+v0,X0+u1,Z0+v1]:dir==='s'?[X0+u0,Z1-v1,X0+u1,Z1-v0]:dir==='w'?[X0+v0,Z0+u0,X0+v1,Z0+u1]:[X1-v1,Z0+u0,X1-v0,Z0+u1];box(r[0],y+y0,r[1],r[2],y+y1,r[3],mm,{col:false})};
 const a=w<1.1?.13:.17,n=Math.max(1,Math.round((w-a*2)/.8)),cw=(w-a*2)/n,ft=MT.plain('#1c1410');for(const u of[.05,w-.11])for(const v of[.05,d-.11])B(u,v,u+.06,v+.06,0,.1,ft);
 B(a*.5,.04,w-a*.5,d-.05,.1,.27,dk);B(0,0,a,d,.1,.62,m);B(w-a,0,w,d,.1,.62,m);B(a,0,w-a,.17,.27,.82,dk);
 for(let i=0;i<n;i++){const u=a+i*cw;B(u+.012,.17,u+cw-.012,d+.02,.27,.45,m);B(u+.03,.15,u+cw-.03,.34,.45,.88,m)}colBox(X0,Z0,X1,Z1,y,y+.88)}
function lightPanel(x,y,z,w,d,col,rng,int){box(x-w/2-.05,y-.03,z-d/2-.05,x+w/2+.05,y,z+d/2+.05,MT.plain('#2a2a30'),{col:false,nt:1});box(x-w/2,y-.07,z-d/2,x+w/2,y-.03,z+d/2,MT.glow(col||'#fff4e0'),{col:false,b:1,nt:1});addLight(x,y-.4,z,hx(col||'#fff4e0'),rng||10,int||.8,1)}
function pendant(x,y,z,col,rng){box(x-.01,y-.9,z-.01,x+.01,y,z+.01,MT.plain('#222'),{col:false});box(x-.2,y-1.1,z-.2,x+.2,y-.9,z+.2,MT.glow(col||'#ffd98a'),{col:false,b:1});addLight(x,y-1.3,z,hx(col||'#ffd98a'),rng||6,.9)}
function lamp(x,z,y,col){y=y||0;box(x-.06,y,z-.06,x+.06,y+3.6,z+.06,MT.plain('#2a2a30'));box(x-.25,y+3.6,z-.25,x+.25,y+3.9,z+.25,MT.glow(col||'#ffd98a'),{col:false,b:1});addLight(x,y+3.3,z,hx(col||'#ffd98a'),9,.9)}
function screen(x,y,z,w,h,dir,m){panel(x,y,z,w,h,dir,m)}
function int(reg,x,z,label,act,o){INTS.push(Object.assign({reg,x,z,y:0,label,act,r:2.2},o||{}))}
const doorSign=(x,y,z,dir,t,fg)=>panel(x,y,z,Math.min(6,t.length*.3+1),.65,dir,sign(t,fg||'#ffd166'));
function skyBox(cx,cz,s,y0,y1){return;/* replaced by the sky dome */const x0=cx-s,x1=cx+s,z0=cz-s,z1=cz+s,m=MT.sky;quad([x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],m,1,1);quad([x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1],m,1,1);quad([x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],m,1,1);quad([x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],m,1,1);quad([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],m,1,1)}
function skyline(cx,cz,r0,r1,n,yb,ex){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd()*.1,R=r0+rnd()*(r1-r0),x=cx+Math.cos(a)*R,z=cz+Math.sin(a)*R,w=8+rnd()*14,h=yb+20+rnd()*90;if(ex&&x+w/2>ex[0]&&x-w/2<ex[2]&&z+w/2>ex[1]&&z-w/2<ex[3])continue;box(x-w/2,yb,z-w/2,x+w/2,h,z+w/2,{side:MT.facade,top:MT.plain('#1a1826')},{col:false});if(rnd()<.35){box(x-.15,h,z-.15,x+.15,h+6,z+.15,MT.plain('#2a2a30'),{col:false});box(x-.35,h+6,z-.35,x+.35,h+6.5,z+.35,MT.glow('#ff5d73',3),{col:false,b:1})}}}

/* ============ LEVELS ============ */
function buildLevels(){
 mats();
 buildHome();
  buildOffice();buildStation();buildSite();buildTower();buildTrain();buildUndercroft();
}
