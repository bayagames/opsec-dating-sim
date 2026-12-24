/* ============ LEVEL HELPERS ============ */
const DOORS={},MAPR={},AREAS={},INTS=[],WCH=[],DYN=[];
const LEVELS={home:[[0,'Bakery'],[3.9,'Flat 1A'],[7.1,'Second floor'],[10.3,'Third floor'],[13.5,'Roof']],office:[[0,'3rd floor']],station:[[0,'Concourse']],con:[[-5,'Basement'],[0,'Ground floor'],[5.5,'Level 1'],[11,'Level 2'],[16.5,'Con roof']],train:[[0,'Coaches']],f13:[[0,'13th floor'],[3.6,'Hotel roof']],under:[[0,'The Undercroft']]};
function door(o,at,c,w,h,y,nf){(DOORS[BR]=DOORS[BR]||[]).push({o,at,c,w,h:h||2.7,y:y||0,nf})}
/* a wide opening between two spaces: a door with no frame */
const gap=(o,at,c,w,h,y)=>door(o,at,c,w,h,y,1);
/* how a wall is finished, by what it's made of: its skirting, the moulding where it meets the ceiling, its door casings,
   and (in the panelled rooms) a dado of raised walnut panels under a rail */
const FIN={t:null,of(m){if(!FIN.t){const W=mt('oak','#fffaf0',.6,0,{r:.5}),pa=mt('white','#ece6da',.5,0,{r:.5}),pc=mt('white','#f1ece2',.5,0,{r:.85}),wn=mt('walnut',0,.6,0,{r:.38}),dk=mt('white','#25242c',.5,0,{r:.42,m:.35}),st=mt('white','#d8cfbf',.5,0,{r:.6});
  const con={sk:dk,sh:.1,fr:dk,co:dk,cs:.05,sq:1},home={sk:pa,sh:.15,fr:pa,co:pc,cs:.1},hot={sk:wn,sh:.18,fr:wn,co:pc,cs:.18},pan={sk:wn,sh:.2,fr:MT.brass,co:wn,cs:.12},sto={sk:MT.mdark||dk,sh:.16,fr:MT.brass,co:st,cs:.2},raw={sk:null,fr:dk};
  FIN.t={wallCon:con,wallPale:Object.assign({},con,{sq:1}),panel:con,wallWarm:home,plasterF:home,wallHotel:hot,wallpaper:Object.assign({dado:1},hot),woodPanel:pan,limestone:sto,marbleDark:sto,concrete:raw,brick:raw,metro:raw,tile:raw,cladding:raw,timber:raw,ashlar:raw}}
 return FIN.t[m.t]||(m.t==='white'?FIN.t.wallCon:{sk:MT.skirt,sh:.13,fr:MT.frame})}};
/* a moulding run along a wall face: pf is its profile, [out from the wall, height] from the bottom up; nearly straight
   turns in it shade round */
function kMould(o,face,s,a0,a1,pf,m){const P=(a,q)=>o==='h'?[a,q[1],face+s*q[0]]:[face+s*q[0],q[1],a],S=[];for(let i=0;i<pf.length-1;i++){const dx=pf[i+1][0]-pf[i][0],dy=pf[i+1][1]-pf[i][1],l=Math.hypot(dx,dy)||1;S.push([dy/l,-dx/l])}
 const V=n=>o==='h'?[0,n[1],s*n[0]]:[s*n[0],n[1],0],av=(a,b)=>b&&a[0]*b[0]+a[1]*b[1]>.6?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a;
 for(let i=0;i<S.length;i++){const n0=nrm(V(av(S[i],S[i-1]))),n1=nrm(V(av(S[i],S[i+1])));pq(P(a0,pf[i]),P(a1,pf[i]),P(a1,pf[i+1]),P(a0,pf[i+1]),m,[n0,n0,n1,n1])}}
function wallLine(o,fixed,a0,a1,Y,H,m,inward,frame){
 const ds=(DOORS[BR]||[]).filter(d=>d.o===o&&Math.abs(d.at-fixed)<.6&&d.c>a0&&d.c<a1&&d.y>=Y-.1&&d.y<Y+H-.5).sort((p,q)=>p.c-q.c);
 const t0=inward>0?fixed:fixed-.2,t1=inward>0?fixed+.2:fixed,face=inward>0?t1:t0,F=m.glass||m.e?null:FIN.of(m),dado=F&&F.dado&&H>2.3?.95:0;
 const P=[];let cur=a0;
 for(const d of ds){P.push([cur,d.c-d.w/2,Y,Y+H]);if(d.y>Y+.05)P.push([d.c-d.w/2,d.c+d.w/2,Y,d.y]);if(d.y+d.h<Y+H)P.push([d.c-d.w/2,d.c+d.w/2,d.y+d.h,Y+H]);cur=d.c+d.w/2;
  if(frame!==false&&!d.nf){const fm=m.glass?MT.chrome:F?F.fr:MT.frame,a=d.c-d.w/2,b=d.c+d.w/2,y1=d.y+d.h,B=(p,q,y0,y2,out)=>{const e=face+inward*out,lo=Math.min(face,e),hi=Math.max(face,e);if(o==='h')box(p,y0,lo,q,y2,hi,fm,{col:false});else box(lo,y0,p,hi,y2,q,fm,{col:false})};
   // the casing: a flat board with a raised outer edge, up both sides and across the top; the reveal is lined to match
   B(a-.12,a,d.y,y1,.035);B(b,b+.12,d.y,y1,.035);B(a-.12,b+.12,y1,y1+.13,.04);B(a-.14,a-.105,d.y,y1+.13,.06);B(b+.105,b+.14,d.y,y1+.13,.06);B(a-.14,b+.14,y1+.12,y1+.155,.07);
   if(!m.glass){const L=(p0,p1,q0,q1,n)=>{const g=(p,q)=>o==='h'?[p,q]:[q,p],[x0,z0]=g(p0,q0),[x1,z1]=g(p1,q1);return[x0,z0,x1,z1]},r=.014,lo=t0-.001,hi=t1+.001;let q=L(a,a+r,lo,hi);box(q[0],d.y,q[1],q[2],y1-r,q[3],fm,{col:false});q=L(b-r,b,lo,hi);box(q[0],d.y,q[1],q[2],y1-r,q[3],fm,{col:false});q=L(a,b,lo,hi);box(q[0],y1-r,q[1],q[2],y1,q[3],fm,{col:false,b:1})}}}
 P.push([cur,a1,Y,Y+H]);
 G.ao=Y;
 for(const s of P){if(s[1]-s[0]<.01||s[3]-s[2]<.01)continue;
  if(m.glass){glassSeg(o,fixed,s[0],s[1],s[2],s[3],t0,t1,s[2]>Y+.05);G.walls[BR].push(o==='h'?[s[0],fixed,s[1],fixed,s[2],s[3]]:[fixed,s[0],fixed,s[1],s[2],s[3]]);continue}
  const foot=Math.abs(s[2]-Y)<.01&&!m.e,head=Math.abs(s[3]-(Y+H))<.01,dd=dado&&foot&&s[3]-s[2]>dado+.3?Y+dado:0,nt=G.wallNT&&H>=3&&head?1:0,W=(y0,y1,mm,op)=>{if(o==='h')box(s[0],y0,t0,s[1],y1,t1,mm,op);else box(t0,y0,s[0],t1,y1,s[1],mm,op)};
  if(dd){W(s[2],dd,MT.dado,{nt:1});W(dd,s[3],m,{nt})}else W(s[2],s[3],m,{nt});
  if(s[3]-s[2]>1)G.walls[BR].push(o==='h'?[s[0],fixed,s[1],fixed,s[2],s[3]]:[fixed,s[0],fixed,s[1],s[2],s[3]]);
  if(!F)continue;const ao=G.ao;G.ao=undefined;
  if(foot&&F.sk&&s[3]-s[2]>.4){const h=F.sh;kMould(o,face,inward,s[0],s[1],F.sq?[[.012,Y],[.012,Y+h],[0,Y+h]]:[[.02,Y],[.02,Y+h*.72],[.014,Y+h*.86],[.004,Y+h]],F.sk)}
  if(dd)kMould(o,face,inward,s[0],s[1],[[.004,dd-.035],[.022,dd-.03],[.03,dd-.005],[.03,dd+.018],[.012,dd+.034],[0,dd+.036]],F.sk);
  if(head&&F.co&&frame!==false&&H>2.2){const t=Y+H,c=Math.min(F.cs,H*.05);kMould(o,face,inward,s[0],s[1],F.sq?[[0,t-c],[c*.5,t-c],[c*.5,t]]:[[0,t-c*1.15],[c*.14,t-c*1.12],[c*.16,t-c],[c*.3,t-c*.62],[c*.62,t-c*.28],[c,t-c*.14],[c,t]],F.co)}
  G.ao=ao}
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
/* a row of theatre seats along x (kSeats, 08e); the crowd sits in these */
function seatRow(x0,x1,z,y,dir,col){((G.seats=G.seats||{})[BR]=G.seats[BR]||[]).push([x0+(G.ox||0),x1+(G.ox||0),z,y,dir]);kSeats('h',x0,x1,z,y,dir==='n'?-1:1,col);colBox(x0,z-.32,x1,z+.32,y,y+.9)}
// a box van, nose to +z
function kVan(x,z,col,y){const b=MT.gloss(col),dk=MT.plain('#14121a');box(x-1,y+.4,z-2.6,x+1,y+2.3,z+1.4,b);box(x-.98,y+.4,z+1.4,x+.98,y+1.15,z+2.5,b,{col:false});box(x-.92,y+1.15,z+1.4,x+.92,y+2,z+2,MT.gloss('#2a3444'),{col:false});colBox(x-1,z+1.4,x+1,z+2.5,y,y+1.4);
 for(const c of[-1.03,.79])for(const a of[-1.6,1.5])box(x+c,y,z+a-.38,x+c+.24,y+.72,z+a+.38,dk,{col:false});for(const s of[-1,1]){box(x+s*.7-.16,y+.75,z+2.48,x+s*.7+.16,y+.93,z+2.52,MT.glow('#fff4d8',.9),{col:false});kSign(x+s*1.006,y+1.2,z-.7,2.8,.7,s>0?'e':'w','AV HIRE · WE LIFT WITH OUR KNEES','#1b1026',col,false)}}
function rack(x,z,dir,y){kRackUnit(x,z,dir,y)}
function area(k,n,reg,r,sp,bg,o){AREAS[k]=Object.assign({k,n,reg,r,sp,bg,y0:-2,y1:4.9},o||{})}
function card(x,y,z,w,h,a,m){const c=Math.cos(a)*w/2,d=Math.sin(a)*w/2;quad([x-c,y,z-d],[x+c,y,z+d],[x+c,y+h,z+d],[x-c,y+h,z-d],m,1,1);if(!m.cut)quad([x+c,y,z+d],[x-c,y,z-d],[x-c,y+h,z-d],[x+c,y+h,z+d],m,1,1)}
function screen(x,y,z,w,h,dir,m){panel(x,y,z,w,h,dir,m)}
function int(reg,x,z,label,act,o){INTS.push(Object.assign({reg,x,z,y:0,label,act,r:2.2},o||{}))}
const doorSign=(x,y,z,dir,t,fg)=>panel(x,y,z,Math.min(6,t.length*.3+1),.65,dir,sign(t,fg||'#ffd166'));
function skyBox(cx,cz,s,y0,y1){return;/* replaced by the sky dome */const x0=cx-s,x1=cx+s,z0=cz-s,z1=cz+s,m=MT.sky;quad([x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],m,1,1);quad([x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1],m,1,1);quad([x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],m,1,1);quad([x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],m,1,1);quad([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],m,1,1)}
/* one building of the city: a body, sometimes a slimmer top standing on it, a parapet, plant on the roof, a mast */
const CITYCOL=[['#6f8fae','#8fb0b8','#5f7a9a','#a8b4c4'],['#d2bd9a','#c8b8a8','#b8a48c','#d8c8b0'],['#cfccd2','#b8bcc8','#d8d2c8','#a8b0b8'],['#dcd6cc','#c4b49c','#b4bcc8','#d0c0ae'],['#9a5a44','#b8745a','#8a5648','#a86a4a']];
function cityBuilding(x0,z0,x1,z1,y0,h,sd){const r=k=>hsh(sd*3.1+k,x0*.7+k*2.3),w=Math.min(x1-x0,z1-z0),tall=h-y0>44;let st=tall?[0,2,3,0,1][Math.floor(r(1)*5)]:[4,1,2,4,3][Math.floor(r(1)*5)];const m=MT.city(st,CITYCOL[st][Math.floor(r(2)*4)]),lip=MT.city(1,['#b8b0a8','#8a8890','#c8c0b4'][Math.floor(r(3)*3)]),O={col:false,sharp:1,nt:1};
 const two=h-y0>30&&w>12&&r(4)<.6,h1=two?y0+(h-y0)*(.55+.25*r(5)):h;box(x0,y0,z0,x1,h1,z1,m,O);box(x0-.35,h1-.2,z0-.35,x1+.35,h1+.7,z1+.35,lip,O);let X0=x0,X1=x1,Z0=z0,Z1=z1;
 if(two){const a=w*(.1+.12*r(6)),b=w*(.1+.12*r(7));X0+=a;X1-=b;Z0+=b;Z1-=a;box(X0,h1+.6,Z0,X1,h,Z1,m,O);box(X0-.3,h-.2,Z0-.3,X1+.3,h+.6,Z1+.3,lip,O)}
 const cx=(X0+X1)/2,cz=(Z0+Z1)/2,q=Math.min(X1-X0,Z1-Z0);box(cx-q*.22,h+.4,cz-q*.18,cx+q*.18,h+2.6+2*r(8),cz+q*.2,lip,O);if(r(9)<.5)box(X0+q*.12,h+.4,Z0+q*.12,X0+q*.3,h+2,Z0+q*.32,lip,O);
 if(tall&&r(10)<.5){box(cx-.14,h+3,cz-.14,cx+.14,h+11+6*r(11),cz+.14,MT.plain('#3a3a44'),O);box(cx-.3,h+11+6*r(11),cz-.3,cx+.3,h+11.6+6*r(11),cz+.3,MT.glow('#ff5d73',2.4),O)}}
/* a whole block of them, with narrow streets between */
function cityBlock(x0,z0,x1,z1,h,sd,y,cw){y=y||0;const nx=Math.max(1,Math.round((x1-x0)/(cw||34))),nz=Math.max(1,Math.round((z1-z0)/(cw||30))),dx=(x1-x0)/nx,dz=(z1-z0)/nz;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const k=sd*31+i*7+j*13,g=i%3===2?2.6:.02;cityBuilding(x0+i*dx,z0+j*dz,x0+(i+1)*dx-g,z0+(j+1)*dz-.02,y,y+h*(.55+.75*hsh(k,sd)),k)}}
function skyline(cx,cz,r0,r1,n,yb,ex){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd()*.1,R=r0+rnd()*(r1-r0),x=cx+Math.cos(a)*R,z=cz+Math.sin(a)*R,w=8+rnd()*14,h=yb+20+rnd()*90;if(ex&&x+w/2>ex[0]&&x-w/2<ex[2]&&z+w/2>ex[1]&&z-w/2<ex[3])continue;cityBuilding(x-w/2,z-w/2,x+w/2,z+w/2,yb,h,i);rnd();}}

/* ============ LEVELS ============ */
function buildLevels(){
 artTextures();mats();
 buildHome();
  buildOffice();buildStation();buildSite();buildTower();buildTrain();buildUndercroft();
}
