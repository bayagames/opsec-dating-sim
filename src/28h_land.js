/* ============ THE LAND ROUND THE CITY ============
   Everything past the ring road, as plain facts: how high the ground is, where the roads wind, the coast, the river's
   source, the woods and fields, and a flat spot for every place out there. 33m_land.js draws it; walking, driving,
   traffic, the map and the police all ask here. Metres again: x east, z south, the same numbers as TOWN. */
const LAND=(()=>{
const X0=-1800,Z0=-1400,C=8,NX=406,NZ=351,SEA=-4.2,GY=.12;
const B={W:-1700,E:1300,N:-1330,S:1330};
const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
/* ---------- noise ---------- */
const hs=(i,j)=>{let n=Math.imul(i|0,374761393)+Math.imul(j|0,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=sm(x-i),v=sm(z-j);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v)};
const fb=(x,z,o)=>{let s=0,a=.5,t=0;for(let k=0;k<(o||4);k++){s+=a*vn(x,z);t+=a;a*=.5;x=x*2.03+17.1;z=z*2.03-9.7}return s/t};
const bump=(x,z,cx,cz,r)=>Math.exp(-((x-cx)*(x-cx)+(z-cz)*(z-cz))/(r*r));
/* ---------- water ---------- */
const COAST=[[-1500,1130],[-1100,1100],[-900,1060],[-780,1030],[-660,900],[-520,815],[-330,768],[-130,752],[-30,712],[60,706],[160,724],[330,740],[430,850],[520,925],[620,842],[760,880],[900,1010],[1100,1060],[1500,1120]];
const coast=z=>{const Q=COAST;let i=0;while(i<Q.length-2&&Q[i+1][0]<z)i++;const p=Q[Math.max(0,i-1)],a=Q[i],b=Q[i+1],n=Q[Math.min(Q.length-1,i+2)],t=cl((z-a[0])/(b[0]-a[0]),0,1),h=b[0]-a[0],m0=(b[1]-p[1])/(b[0]-p[0]||1)*h,m1=(n[1]-a[1])/(n[0]-a[0]||1)*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[1]+(t3-t2)*m1};
/* how much of a cliff the shore is there: 0 a beach, 1 a drop */
const cliff=z=>Math.max(sm((-640-z)/90),sm((z-395)/50),sm((z+62)/22)*(1-sm((z-345)/30))*.9);
/* the river: its middle and how wide it is to either side. It comes out of the lake behind the dam */
const DAMX=-1322,LAKE={x:-1535,z:16,a:212,b:268,y:14};
const rc=x=>x>-470?20:20+46*Math.sin((x+470)/168)*sm((-470-x)/190),rw=x=>x>-470?39:mix(39,17,sm((-470-x)/620));
/* ---------- the shape of the ground before anybody built on it ---------- */
function raw(x,z){const n1=fb(x/520+3,z/520,4),n2=fb(x/170+9,z/170+4,3);let h=.6+1.6*n2;
 const N=sm((-z-360)/640),Wk=sm((-x-480)/480),q=Math.abs(z-rc(x)),S=sm((z-390)/520),ek=1-.86*sm((x-250)/520);
 h+=N*(30+92*n1)*(z<-350?ek:1);h+=Wk*sm((q-55)/340)*(16+40*n1);h+=S*(2+17*n1)*ek;
 h+=44*bump(x,z,-330,-1080,200)+52*bump(x,z,-50,-1190,170)+36*bump(x,z,930,-820,190)+27*bump(x,z,900,930,230)+19*bump(x,z,770,520,120)+16*bump(x,z,-1130,-560,220)+10*bump(x,z,-1050,420,190);
 return h+3.4*(fb(x/64,z/64,3)-.5)*(N+Wk+S>.1?1:.3)}
function wild(x,z){let h=raw(x,z);
 // the shore
 const s=coast(z)-x;if(s<150){const k=cliff(z),be=s<0?SEA+s*.05:s<74?SEA+s*.072:SEA+5.33+(s-74)*.05,cf=s<7?SEA+(s-5)*.12:SEA+(s-7)*1.9,sh=mix(be,cf,k);h=Math.min(Math.max(h,mix(1.2,h,k)),Math.max(sh,-15))}
 // the river, to the dam
 if(x<-440&&x>DAMX-14||x>440){const w=x>440?39:rw(x),d=Math.abs(z-rc(x))-w;if(d<34){const b=d<0?SEA-1.1-3*sm(-d/9):SEA-1.1+d*(x>440?9:.42);if(b<h)h=b}}
 // the lake behind it
 const lx=(x-LAKE.x)/LAKE.a,lz=(z-LAKE.z)/LAKE.b,lr=Math.sqrt(lx*lx+lz*lz);if(x<DAMX+4&&lr<1.6){const g=LAKE.y+.9+(lr-1)*46;h=lr<1?LAKE.y-1-8*sm((1-lr)*2.2):mix(Math.max(g,LAKE.y+.9),h,sm((lr-1.02)/.5));if(lr>=1)h=Math.max(h,LAKE.y+.8)}
 return h}
/* ---------- places: a level piece of ground for each. a, b are half its width and depth; m how far the slope takes ---------- */
const SITE=Object.create(null);
const site=(id,n,x,z,a,b,o)=>{SITE[id]={id,n,x,z,a,b,m:34,...o}};
/* north: the hills */
site('crescent','Hilltop Crescent',-430,-520,92,62,{k:'homes',m:44});
site('obs','Brannock Hill Observatory',-330,-1080,34,34,{k:'view',m:60});
site('needle','The Needle',-50,-1190,26,26,{k:'mast',m:60});
site('camp','Owl Wood',-934,-834,58,46,{k:'wood',m:64,dy:-17});
site('clerks','The Nine Clerks',-622,-1056,30,30,{k:'stones',m:60});
site('golf','Halcyon Golf Club',96,-712,150,84,{k:'golf',m:70,soft:.3});
site('drive','The Starlight Drive-in',374,-560,62,52,{k:'drivein'});
site('quarry','Scour Quarry',452,-960,84,70,{k:'quarry',m:26,dy:-26});
site('vans','Sunny Sands',700,-640,62,58,{k:'vans'});
site('light','Gannet Head Light',984,-800,30,30,{k:'light',m:40});
site('hall','Brannock Hall',-1160,-610,100,80,{k:'hall',m:76});
site('palm','The Palm House',-640,-470,52,42,{k:'glass',m:44});
site('chapel','St Osyth\'s',-706,-226,48,40,{k:'church',m:40});
/* west: the valley */
site('mill','Tern Mill',-650,-52,26,22,{k:'mill',m:22,y:-1.2});
site('village','Little Marrow',-882,154,84,58,{k:'village',m:40});
site('orchard','Pippin Farm',-968,-262,70,54,{k:'orchard',m:40});
site('dam','Tern Dam',-1296,-172,30,24,{k:'dam',m:30,y:17.2});
site('boats','The Boathouse',-1372,258,30,22,{k:'boathouse',m:26,y:15.2});
site('vine','Château Nowhere',-1070,452,76,58,{k:'vine',m:50});
site('wind','Marrow Windmill',-742,452,24,24,{k:'windmill',m:44});
site('bramble','Bramble Farm',-900,706,62,50,{k:'farm',m:44});
site('plots','Westbank City Farm',-566,352,44,34,{k:'plots',m:30});
/* south: flat, loud and cheap */
site('services','Southway Services',-176,668,82,46,{k:'services'});
site('stadium','The Kiln',150,690,84,70,{k:'stadium',m:40});
site('flat','FLÅT',-430,540,66,50,{k:'store'});
site('skate','The Bowl',-300,470,30,26,{k:'skate',m:24});
site('field','Larkfield Aerodrome',-600,908,150,58,{k:'air',m:70});
site('fest','The Long Field',-930,1020,84,66,{k:'festival',m:50});
site('sun','Gantry Solar',-226,1010,76,52,{k:'solar',m:40});
site('nine','Site 9',96,1090,40,36,{k:'bunker',m:40});
site('kart','Apex Karting',420,760,84,56,{k:'kart',m:40});
site('marsh','Curlew Marsh',592,706,56,46,{k:'marsh',m:26,y:-2.7});
site('magnus','Magnus Land',868,960,92,76,{k:'fair',m:44});
site('dot','Dot\'s Diner',330,540,26,20,{k:'diner',m:26});
/* east: the sea */
site('lido','The Lido',664,-404,36,34,{k:'lido',y:1.5});
site('parade','Marram Parade',614,-258,34,84,{k:'parade',m:20,y:1.5});
site('pier','Marram Pier',640,-124,30,22,{k:'pier',m:16,y:1.5});
site('beach','Marram Beach',716,-292,10,10,{k:'beach',none:1});
site('marina','Halyard Marina',588,-48,96,24,{k:'marina',m:10,y:.12});
site('port','Brannock Port',632,196,80,112,{k:'port',m:16,y:.12});
site('cove','Gull Cove',860,516,44,50,{k:'cove',m:16,y:.6});
/* ---------- roads ---------- */
/* a node is a junction. The ones called by a street corner are the ring road's own (index in V, index in H) */
const ND=Object.create(null),RING={W1:[0,1],W4:[0,4],W6:[0,6],N1:[1,0],N4:[4,0],N6:[6,0],E2:[7,2],E3:[7,3],E5:[7,5],E7:[7,7],S1:[1,7],S4:[4,7],S6:[6,7]};
for(const k in RING){const[i,j]=RING[k];ND[k]={x:TOWN.V[i].x,z:TOWN.H[j].z,y:0,ring:TOWN.JI[i+','+j]}}
const nd=(k,x,z)=>{ND[k]={x,z}};
nd('chapel',-650,-286);nd('pippin',-880,-330);nd('gates',-1070,-492);nd('owl',-856,-756);nd('clerks',-640,-1000);nd('obs',-372,-1010);nd('cres',-318,-560);nd('needle',-86,-1120);
nd('golf',60,-560);nd('star',300,-650);nd('quarry',384,-894);nd('vans',650,-560);nd('light',940,-752);nd('lido',604,-420);nd('pier',596,-126);
nd('port',530,170);nd('marina',498,-44);nd('dot',352,500);nd('top',736,446);nd('cove',822,520);nd('kart',420,660);nd('marsh',640,620);nd('magnus',770,884);
nd('kiln',60,590);nd('serv',-240,600);nd('flat',-430,612);nd('air',-560,790);nd('fest',-856,936);nd('sun',-280,916);nd('nine',70,1012);
nd('mill',-640,120);nd('green',-826,66);nd('dam',-1316,-160);nd('lake',-1316,206);nd('weir',-1160,112);nd('vine',-1010,360);nd('wind',-786,396);nd('bram',-838,640);nd('plots',-560,290);
const RD=[];/* n name, w carriageway, p way points, k what it's like: '' lane, 'm' main road, 't' track */
const rd=(n,w,a,mid,b,k,o)=>RD.push({n,w,a,b,mid,k:k||'',...o});
rd('Chapel Road',8,'W1',[[-540,-236]],'chapel','m');rd('Chapel Road',8,'chapel',[[-760,-330]],'pippin','m');rd('Hall Lane',7,'pippin',[[-960,-400]],'gates');
rd('Owl Lane',7,'gates',[[-986,-590],[-916,-676]],'owl');rd('Clerks\' Way',7,'owl',[[-806,-866],[-724,-962]],'clerks');rd('Clerks\' Way',7,'clerks',[[-540,-1000],[-450,-980]],'obs');
rd('Observatory Road',8,'obs',[[-420,-880],[-300,-780],[-360,-660]],'cres');rd('Observatory Road',8,'cres',[[-296,-450]],'N1','m');rd('Needle Road',7,'obs',[[-270,-1010],[-180,-1090]],'needle');
rd('Needle Road',7,'needle',[[-60,-980],[-130,-820],[-60,-660]],'golf');rd('North Road',10,'golf',[[60,-450]],'N4','m');rd('Fairway',7,'golf',[[140,-590],[230,-600]],'star');rd('Exchange Road North',9,'star',[[290,-500],[300,-420]],'N6','m');
rd('Scour Lane',7,'star',[[270,-760],[320,-830]],'quarry');rd('Sands Road',8,'star',[[420,-640],[540,-610]],'vans');rd('Cliff Road',7,'vans',[[760,-560],[850,-640]],'light');rd('Cliff Road',8,'vans',[[610,-500]],'lido');
rd('The Parade',10,'lido',[[572,-330],[566,-220]],'pier','m');rd('High Street East',10,'pier',[[530,-130]],'E2','m');
rd('Port Road',10,'E5',[],'port','m');rd('Marina Way',8,'E3',[],'marina');rd('Coast Road',9,'port',[[526,300],[566,396],[650,436]],'top');rd('Cove Road',8,'E7',[[530,424],[600,478],[676,490]],'top');rd('Fish Street',6,'top',[[782,470]],'cove');
rd('Marsh Road',8,'top',[[734,530],[700,590]],'marsh');rd('Marsh Road',8,'marsh',[[530,612]],'kart');rd('Magnus Way',8,'marsh',[[690,690],[720,810]],'magnus');
rd('Exchange Road South',9,'S6',[[300,440]],'dot','m');rd('Exchange Road South',9,'dot',[[400,580]],'kart','m');rd('The Southway',13,'kart',[[260,600],[160,584]],'kiln','m');rd('Central Avenue South',12,'S4',[[60,480]],'kiln','m');
rd('The Southway',13,'kiln',[[-90,606]],'serv','m');rd('Hill Road South',9,'S1',[[-250,440],[-240,520]],'serv','m');rd('The Southway',13,'serv',[[-330,600]],'flat','m');rd('Larkfield Road',8,'flat',[[-500,680]],'air');
rd('Festival Lane',6,'air',[[-700,786],[-806,846]],'fest');rd('Bramble Lane',7,'fest',[[-800,820],[-800,730]],'bram');rd('Gantry Road',7,'air',[[-440,850]],'sun');rd('Gantry Road',7,'sun',[[-150,930],[-40,1000]],'nine');rd('Bunker Road',7,'nine',[[-20,860],[0,700]],'kiln');
rd('River Road',8,'W4',[[-540,82]],'mill','m');rd('River Road',8,'mill',[[-700,130],[-760,92]],'green','m');rd('Dam Road',7,'green',[[-960,78],[-1060,100]],'weir');rd('Dam Road',7,'weir',[[-1240,152]],'lake');rd('Dam Top',7,'lake',[],'dam','',{crest:1});
rd('Vineyard Road',7,'lake',[[-1240,290],[-1120,336]],'vine');rd('Vineyard Road',7,'vine',[[-900,350]],'wind');rd('Mill Hill',7,'green',[[-776,170],[-770,290]],'wind');rd('Bramble Lane',7,'wind',[[-830,470],[-810,560]],'bram');
rd('Westbank Road',8,'W6',[[-510,276]],'plots','m');rd('Westbank Road',8,'plots',[[-640,320],[-710,372]],'wind');rd('Farm Road',7,'plots',[[-508,340],[-530,430],[-516,540]],'flat');rd('Marrow Bridge Road',7,'green',[[-812,-20],[-840,-150]],'pippin','',{br:1});
rd('Orchard Track',7,'dam',[[-1210,-180],[-1120,-330],[-1000,-360]],'pippin');
/* ---------- working it out ---------- */
let H=null,done=0;const SEG=new Map(),E=Object.create(null),LIN=[];
const ix=(i,j)=>j*NX+i;
const inCity=(x,z)=>x>-471.9&&x<471.9&&z>-351.9&&z<383.9;
/* 0 inside the pads, 1 past their slopes */
const padW=(p,x,z)=>{const dx=Math.max(Math.abs(x-p.x)-p.a-7,0),dz=Math.max(Math.abs(z-p.z)-p.b-7,0);return Math.hypot(dx,dz)/p.m};
const cityD=(x,z)=>{const dx=Math.max(Math.abs(x)-472,0),dz=Math.max(-352-z,z-384,0);return Math.hypot(dx,dz)};
const PADS=[],DIG=[[472,-19,790,59,-7.4],[711,78,740,314,-9],[880,474,912,560,-8],[904,500,984,560,-8]];
/* the level place this spot belongs to, if any, e metres of margin allowed */
const HOLES=[[-70,34,-20,-38],[8,-58,78,-30],[104,-52,126,24],[96,52,30,60],[2,54,-52,62],[-136,64,-130,-12]];
const padAt=(x,z,e)=>{for(const p of PADS)if(!p.soft&&!p.gr&&Math.abs(x-p.x)<p.a+e&&Math.abs(z-p.z)<p.b+e)return p;return null};
function land(x,z){let h=wild(x,z);for(const p of PADS){if(Math.abs(x-p.x)>p.a+p.m+7||Math.abs(z-p.z)>p.b+p.m+7)continue;const w=padW(p,x,z);if(w<1)h=mix(p.soft?p.y+(h-p.y)*p.soft:p.y,h,sm(w))}const c=cityD(x,z);if(c<150){const r=Math.abs(z-20)<39+(c>0?0:0);if(!r||c<=0)h=mix(GY-.02,h,sm((c-5)/145)*(z>-60&&z<100&&Math.abs(x)>471?1:1)+0);if(z>-19&&z<59&&Math.abs(x)>=472)h=Math.min(h,SEA-2)}
 // the hill the railway goes into
 if(x<-520&&x>-740&&z>70&&z<260)for(const q of[-574,-610,-646])h+=17*bump(x,z,q,161,31);return h}
function build(){if(done)return;done=1;
 for(const id in SITE){const p=SITE[id];if(p.none){p.y=0;continue}if(p.y===undefined){let s=0;for(const a of[-1,0,1])for(const b of[-1,0,1])s+=wild(p.x+a*p.a*.8,p.z+b*p.b*.8);p.y=s/9+(p.dy||0)}p.y=Math.round(p.y*10)/10;PADS.push(p)}
 /* golf greens and tees are level, whatever the hill is doing */
 for(const[a,b,c,d]of HOLES)for(const[x,z,r,m]of[[a,b,3,9],[c,d,9.5,12]]){const X=SITE.golf.x+x,Z=SITE.golf.z+z;PADS.push({x:X,z:Z,a:r,b:r,m,y:Math.round(land(X,Z)*100)/100,gr:1})}
 for(const k in ND){const n=ND[k];if(n.y===undefined)n.y=land(n.x,n.z)}
 // a drive up to each place the road only goes past
 const flat0=(x,z)=>land(x,z);
 // each road: a smooth line through its points, then a smooth climb along it
 for(const r of RD)lay(r);
 for(const id in SITE){const p=SITE[id];if(p.none||p.nodrive)continue;let bd=1e9,b=null;for(const r of RD){if(r.spur||r.crest)continue;for(const q of r.P){if(q[6])continue;const d=Math.hypot(Math.max(Math.abs(q[0]-p.x)-p.a,0),Math.max(Math.abs(q[2]-p.z)-p.b,0));if(d<bd){bd=d;b=[q,r]}}}p.gate=[cl(b[0][0],p.x-p.a+5,p.x+p.a-5),cl(b[0][2],p.z-p.b+5,p.z+p.b-5)];if(bd<b[1].w/2+3)continue;const q=b[0],g=p.gate;ND['_'+id]={x:q[0],z:q[2],y:q[1],sp:1};ND['.'+id]={x:g[0],z:g[1],y:p.y,sp:1};const r={n:p.n+' drive',w:6.6,a:'_'+id,b:'.'+id,mid:[],k:'d',spur:1};lay(r);RD.push(r)}
 function lay(r){const a=ND[r.a],b=ND[r.b],Q=[[a.x,a.z],...r.mid,[b.x,b.z]],P=[];const g=i=>Q[cl(i,0,Q.length-1)];
  for(let i=0;i<Q.length-1;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2),L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),n=Math.max(2,Math.round(L/5.5)),d01=Math.sqrt(Math.hypot(p1[0]-p0[0],p1[1]-p0[1]))||Math.sqrt(L),d12=Math.sqrt(L),d23=Math.sqrt(Math.hypot(p3[0]-p2[0],p3[1]-p2[1]))||Math.sqrt(L);
   for(let k=i?1:0;k<=n;k++){const t=k/n,o=[0,1].map(c=>{const q0=i?p0[c]:2*p1[c]-p2[c],q3=i<Q.length-2?p3[c]:2*p2[c]-p1[c];const m1=((p1[c]-q0)/d01-(p2[c]-q0)/(d01+d12)+(p2[c]-p1[c])/d12)*d12,m2=((p2[c]-p1[c])/d12-(q3-p1[c])/(d12+d23)+(q3-p2[c])/d23)*d12,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*p1[c]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*p2[c]+(t3-t2)*m2});P.push([o[0],0,o[1],0])}}
  // how far along, and how high
  for(let i=1;i<P.length;i++)P[i][3]=P[i-1][3]+Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]);const L=r.L=P[P.length-1][3];
  for(const p of P)p[1]=Math.max(land(p[0],p[2]),SEA+2.4);P[0][1]=a.y;P[P.length-1][1]=b.y;if(r.crest)for(const p of P)p[1]=mix(a.y,b.y,p[3]/L);else{const F=P.map(p=>{const s=padAt(p[0],p[2],5);return s?s.y+.05:null});P.forEach((p,i)=>{if(F[i]!==null&&i&&i<P.length-1)p[1]=F[i]});for(let q=0;q<170;q++){const o=P.map(p=>p[1]);for(let i=1;i<P.length-1;i++)if(F[i]===null)P[i][1]=o[i]*.34+(o[i-1]+o[i+1])*.33}}
  for(let i=0;i<P.length;i++){const p=P[i],e=Math.min(p[3],L-p[3]),q=Math.min(P.length-1,i+1),o=Math.max(0,i-1),dx=P[q][0]-P[o][0],dz=P[q][2]-P[o][2],l=Math.hypot(dx,dz)||1;p[4]=dx/l;p[5]=dz/l;p[6]=0}
  r.P=P}
 // bridges: where a road is well clear of the river
 for(const r of RD)for(const p of r.P){if(r.crest){if(land(p[0],p[2])<p[1]-1.5||p[2]>-120&&p[2]<170){p[6]=1}continue}const q=Math.abs(p[2]-rc(p[0]))-rw(p[0]);if(p[0]<-440&&p[0]>DAMX&&q<7){p[6]=1;r.br=1}}
 for(const r of RD)if(r.br){const P=r.P,i0=P.findIndex(p=>p[6]),i1=P.length-1-[...P].reverse().findIndex(p=>p[6]);if(i0<0)continue;for(let i=i0;i<=i1;i++)P[i][6]=1;const y=Math.max(P[Math.max(0,i0-1)][1],P[Math.min(P.length-1,i1+1)][1],SEA+4.6);for(let i=0;i<P.length;i++){const d=i<i0?P[i0][3]-P[i][3]:i>i1?P[i][3]-P[i1][3]:0;P[i][1]=mix(y,P[i][1],sm(d/60))}}
 // the ground itself
 H=new Float32Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)H[ix(i,j)]=land(X0+i*C,Z0+j*C);
 // and cut the roads into it
 const D=new Float32Array(NX*NZ).fill(1e9),Y=new Float32Array(NX*NZ);for(const r of RD)for(let k=0;k<r.P.length-1;k++){const p=r.P[k],q=r.P[k+1],R=r.w/2+24;if(p[6]&&q[6])continue;const i0=Math.max(0,Math.floor((Math.min(p[0],q[0])-R-X0)/C)),i1=Math.min(NX-1,Math.ceil((Math.max(p[0],q[0])+R-X0)/C)),j0=Math.max(0,Math.floor((Math.min(p[2],q[2])-R-Z0)/C)),j1=Math.min(NZ-1,Math.ceil((Math.max(p[2],q[2])+R-Z0)/C)),dx=q[0]-p[0],dz=q[2]-p[2],l=dx*dx+dz*dz||1;
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+i*C,z=Z0+j*C,t=cl(((x-p[0])*dx+(z-p[2])*dz)/l,0,1),d=Math.hypot(x-p[0]-dx*t,z-p[2]-dz*t)-r.w/2,o=ix(i,j);if(d<D[o]){D[o]=d;Y[o]=p[1]+(q[1]-p[1])*t}}}
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const o=ix(i,j),d=D[o];if(d>24)continue;const x=X0+i*C,z=Z0+j*C;if(inCity(x,z))continue;H[o]=d<9.4?Y[o]-.34:mix(Y[o]-.34,H[o],sm((d-9.4)/14.6))}
 // a level place stays level, whatever road clips its corner
 for(const p of PADS){if(p.soft)continue;for(let j=Math.max(0,Math.ceil((p.z-p.b-6-Z0)/C));j<=Math.min(NZ-1,(p.z+p.b+6-Z0)/C);j++)for(let i=Math.max(0,Math.ceil((p.x-p.a-6-X0)/C));i<=Math.min(NX-1,(p.x+p.a+6-X0)/C);i++)if(!inCity(X0+i*C,Z0+j*C))H[ix(i,j)]=p.y-.03}
 // harbours are dug out: the river mouth, the port's quay, Gull Cove
 for(const[x0,z0,x1,z1,y]of DIG)for(let j=Math.ceil((z0-Z0)/C);j<=(z1-Z0)/C;j++)for(let i=Math.ceil((x0-X0)/C);i<=(x1-X0)/C;i++)if(!inCity(X0+i*C,Z0+j*C))H[ix(i,j)]=Math.min(H[ix(i,j)],y)
 // where the roads are, for asking
 RD.forEach((r,ri)=>{for(let k=0;k<r.P.length-1;k++){const p=r.P[k],q=r.P[k+1],R=r.w/2+4;for(let i=Math.floor((Math.min(p[0],q[0])-R)/24);i<=Math.floor((Math.max(p[0],q[0])+R)/24);i++)for(let j=Math.floor((Math.min(p[2],q[2])-R)/24);j<=Math.floor((Math.max(p[2],q[2])+R)/24);j++){const g=i*4096+j;let L=SEG.get(g);if(!L)SEG.set(g,L=[]);L.push([p,q,r,ri])}}});
 // junctions join the city's own, so anything that can find its way across town can find its way out of it
 const J=TOWN.J;for(const k in ND){const n=ND[k];if(n.sp)continue;if(n.ring!==undefined){n.i=n.ring;continue}n.i=J.length;J.push({i:-1,j:-1,x:n.x,z:n.z,y:n.y,e:[],o:1,k})}
 for(const r of RD){if(r.spur)continue;const a=ND[r.a].i,b=ND[r.b].i;r.ia=a;r.ib=b;J[a].e.push(b);J[b].e.push(a);if(J[a].i>=0)J[a].out=(J[a].out||[]).concat(b);if(J[b].i>=0)J[b].out=(J[b].out||[]).concat(a);const R=r.P.map(p=>[p[0],p[1],p[2],r.L-p[3],-p[4],-p[5],p[6]]).reverse();E[a+'>'+b]={P:r.P,L:r.L,r};E[b+'>'+a]={P:R,L:r.L,r}}}
/* ---------- asking ---------- */
/* the drawn ground: the same two triangles to a square that you see */
function soil(x,z){const u=(x-X0)/C,v=(z-Z0)/C,i=Math.floor(u),j=Math.floor(v);if(i<0||j<0||i>=NX-1||j>=NZ-1)return null;const a=u-i,b=v-j,o=ix(i,j),h00=H[o],h10=H[o+1],h01=H[o+NX],h11=H[o+NX+1];return a+b<1?h00+(h10-h00)*a+(h01-h00)*b:h11+(h01-h11)*(1-a)+(h10-h11)*(1-b)}
/* the nearest bit of road: [distance from its middle, its height, the road, which way it runs] */
function road(x,z){const L=SEG.get(Math.floor(x/24)*4096+Math.floor(z/24));if(!L)return null;let bd=1e9,b=null,bt=0;for(const s of L){const p=s[0],q=s[1],dx=q[0]-p[0],dz=q[2]-p[2],t=cl(((x-p[0])*dx+(z-p[2])*dz)/(dx*dx+dz*dz||1),0,1),d=Math.hypot(x-p[0]-dx*t,z-p[2]-dz*t)-s[2].w/2;if(d<bd){bd=d;b=s;bt=t}}return b?[bd+b[2].w/2,b[0][1]+(b[1][1]-b[0][1])*bt,b[2],b[0],b[1],bt]:null}
const onRoad=(x,z)=>{const q=road(x,z);return!!q&&q[0]<q[2].w/2};
/* what you'd stand on out here, or nothing: deep water and the edge of the world */
/* flat things people and cars go on that aren't the ground: quays, slipways, decks. [x0,z0,x1,z1,y] */
const PLAT=[],PL=new Map();
function plat(x0,z0,x1,z1,y){const p=[x0,z0,x1,z1,y];PLAT.push(p);for(let i=Math.floor(x0/24);i<=Math.floor(x1/24);i++)for(let j=Math.floor(z0/24);j<=Math.floor(z1/24);j++){const k=i*4096+j;let a=PL.get(k);if(!a)PL.set(k,a=[]);a.push(p)}}
plat(472,-26,712,-19,GY);plat(472,59,712,66,GY);plat(698,84,713,308,GY+.02);plat(866,466,879.4,566,.62);
function ground(x,z){if(x<B.W||x>B.E||z<B.N||z>B.S)return null;const pl=PL.get(Math.floor(x/24)*4096+Math.floor(z/24));if(pl)for(const p of pl)if(x>=p[0]&&x<=p[2]&&z>=p[1]&&z<=p[3])return p[4];const q=road(x,z),h=soil(x,z);if(h===null)return null;if(q){const w=q[2].w/2,br=q[3][6]&&q[4][6];if(q[0]<w+.3)return q[1];if(q[0]<w+3.2&&!br){const t=(q[0]-w-.3)/2.9;return mix(q[1],Math.max(h,q[1]-1.6),t)}}
 if(h<SEA-.55)return null;if(x<DAMX+4&&h<LAKE.y-.55&&Math.hypot((x-LAKE.x)/LAKE.a,(z-LAKE.z)/LAKE.b)<1.06)return null;return h}
/* how deep the water is here, for boats; 0 on land */
const depth=(x,z)=>{const h=x>-472&&x<472&&z>-352&&z<384?(z>TOWN.RIV.z0&&z<TOWN.RIV.z1?-8:9):soil(x,z);const y=x<DAMX+4?LAKE.y:SEA;return h===null?(x>900?12:0):Math.max(0,y-h)};
const level=x=>x<DAMX+4?LAKE.y:SEA;
const slope=(x,z)=>{const a=soil(x-3,z),b=soil(x+3,z),c=soil(x,z-3),d=soil(x,z+3);return a===null||b===null||c===null||d===null?[0,0]:[(b-a)/6,(d-c)/6]};
/* which place you're in or near, and otherwise which bit of country */
const PART=[['The Tops',(x,z)=>z<-900],['Owl Wood',(x,z)=>x<-700&&z<-520],['Hilltop',(x,z)=>z<-350&&x<-100],['The Links',(x,z)=>z<-350&&x<420],['The Sands',(x,z)=>x>420&&z<-40],['Harbour mouth',(x,z)=>x>420&&z<360],['The Lizard',(x,z)=>x>560&&z>=360],['Tern Water',(x,z)=>x<-1180],['The Marrows',(x,z)=>x<-440&&z<620],['Southway',(x,z)=>z<800],['Larkfield',(x,z)=>x<-300],['The Flats',()=>true]];
function at(x,z){let b=null,bd=1;for(const id in SITE){const p=SITE[id],w=Math.max((Math.abs(x-p.x)-p.a)/14,(Math.abs(z-p.z)-p.b)/14);if(w<bd){bd=w;b=p}}if(b)return{k:'out',n:b.n,id:b.id,s:b};for(const[n,f]of PART)if(f(x,z))return{k:'out',n};return{k:'out',n:'Out of town'}}
/* the road you're on or nearest to, for addresses */
function near(x,z){let b=null,bd=1e9;for(const r of RD)for(let i=0;i<r.P.length;i+=3){const p=r.P[i],d=Math.abs(p[0]-x)+Math.abs(p[2]-z);if(d<bd){bd=d;b=[r,p]}}return{r:b[0],p:b[1],d:bd}}
/* ---------- woods, fields and hedges ---------- */
/* [x, z, reach across, reach down, how thick, kind: p pine, o oak, b birch, m mixed] */
const WOOD=[[-905,-800,235,150,1,'p'],[-1230,-820,330,250,1,'p'],[-700,-740,120,110,.7,'m'],[-1330,-380,240,150,.9,'m'],[-520,-1200,230,130,.9,'p'],[-190,-900,90,120,.8,'m'],[-560,-840,110,90,.7,'b'],[190,-1090,170,150,.9,'p'],[620,-920,150,190,.7,'m'],[-1430,470,230,170,.9,'m'],[-1230,720,250,190,.85,'o'],[-1130,1060,190,210,.8,'m'],[-560,1160,260,120,.7,'m'],[-20,1230,230,100,.8,'p'],[330,1030,190,170,.75,'m'],[590,1130,170,160,.8,'p'],[-1000,130,90,60,.5,'o'],[-560,190,60,50,.5,'b'],[-330,740,70,60,.5,'b'],[560,520,90,50,.6,'m'],[-1080,-60,120,70,.6,'o'],[-560,-380,70,40,.5,'o'],[-230,-470,80,50,.45,'o'],[230,-430,70,44,.4,'b'],[-690,560,90,70,.55,'o'],[-1560,-420,200,170,.9,'p'],[-1560,460,190,170,.9,'p']];
const wood=(x,z)=>{let b=0,k='m';for(const w of WOOD){const d=Math.hypot((x-w[0])/w[2],(z-w[1])/w[3]);if(d<1.15){const v=w[4]*sm((1.15-d)*2.6);if(v>b){b=v;k=w[5]}}}return[b,k]};
/* fields: [x0, z0, x1, z1, crop, rows run: 0 east-west 1 north-south]. Edges sit on the ground's own grid */
const FIELD=[[-744,504,-616,632,'wheat',0],[-1032,528,-968,640,'rape',0],[-1000,560,-880,632,'wheat',1],[-704,632,-584,736,'plough',1],[-1096,632,-984,752,'wheat',0],[-1080,-248,-1048,-120,'grass',0],[-1200,-300,-1080,-160,'rape',1],[-616,416,-528,496,'veg',0],[-1160,392,-1000,424,'vine',0],[-1000,392,-944,512,'vine',1],[-1152,520,-1032,592,'vine',0],[-720,-160,-600,-96,'grass',0],[-1000,-216,-912,-160,'orchard',0],[-1048,-344,-920,-320,'orchard',0],[-400,800,-300,880,'rape',0],[-440,696,-344,784,'wheat',1],[-960,816,-856,904,'plough',0],[-104,744,-24,856,'wheat',1],[200,840,328,928,'rape',0],[216,936,320,1000,'plough',1],[-1040,880,-976,960,'wheat',0],[-376,664,-320,696,'grass',0]];
const field=(x,z)=>{for(let i=0;i<FIELD.length;i++){const f=FIELD[i];if(x>f[0]&&x<f[2]&&z>f[1]&&z<f[3])return i+1}return 0};
return{HOLES,plat,PLAT,FAIR:[],get done(){return done},X0,Z0,C,NX,NZ,SEA,B,LAKE,DAMX,SITE,ND,RD,E,WOOD,FIELD,COAST,coast,cliff,rc,rw,fb,vn,hs,sm,mix,wild,land,build,soil,road,onRoad,ground,depth,level,slope,at,near,wood,field,inCity,cityD,get H(){return H}}})();
LAND.WORDS={crescent:'Big gates, bigger hedges, every doorbell a camera.',obs:'Two domes and a clear night. The astronomer keeps odd hours.',needle:'The tallest thing for forty miles, and it hums.',camp:'Pines, a fire pit, and an owl with opinions.',clerks:'Nine stones in a ring. Count them twice and you get ten.',golf:'Nine holes, a strict bar, and passwords spoken aloud on every tee.',drive:'One screen, forty cars, and the sound on 87.9.',quarry:'A hole in a hill with a road down it. Very good for going too fast.',vans:'Static caravans, bingo, and the best chips on the cliff.',light:'Lit since 1847 and automatic since 1986. The stairs are still manual.',hall:'A stately home that opens its doors to pay for the roof.',palm:'Iron, glass and ninety degrees, whatever it is doing outside.',chapel:'A small church with a long memory.',mill:'The wheel still turns, and the flour is better for it.',village:'One green, one pub, one shop and no secrets at all.',orchard:'Apples, bees, and a cider press with a queue.',dam:'Holds back a lake and lights up half the city.',boats:'Rowing boats by the hour. Bring them back dry.',vine:'An optimistic vineyard on a hill in the rain.',wind:'Four sails and a view of all of it.',bramble:'Goats, tractors, and somebody called Hetty.',plots:'Allotments behind the estate. Everybody grows too many courgettes.',services:'Fuel, coffee, and people who are halfway to somewhere else.',stadium:'Home of Quarter Rovers, who are due a win.',flat:'It goes round in a circle, and you will leave with a lamp.',skate:'Poured concrete, fresh paint, borrowed music.',field:'Grass runway, a windsock, and planes held together with affection.',fest:'Four stages in a field, and a silent one.',sun:'Eleven thousand panels all looking the same way.',nine:'It is not on the older maps. It is on yours now.',kart:'Two-stroke engines, tyre walls and grudges.',marsh:'Boardwalks, reeds, and birds that see you first.',magnus:'A theme park built by a man who owned a phone company.',dot:'Open since before the road was. Pie.',lido:'Sea water, sunbeds, and a diving board with a history.',parade:'Hotels, palms, a bandstand, and an argument about ice cream.',pier:'Penny falls, a big wheel, and planks you can see the sea through.',beach:'Two hundred metres of sand and one donkey called Kevin.',marina:'Money, floating. Some of it has very poor Wi-Fi.',port:'Boxes in, boxes out, and somebody writing down which.',cove:'A fishing village the sea keeps trying to have back.'};
/* the town's own questions now know the way out of town */
(()=>{const at0=TOWN.at,near0=TOWN.near,out=(x,z)=>!LAND.inCity(x,z);
TOWN.out=out;TOWN.at=(x,z)=>out(x,z)?LAND.at(x,z):at0(x,z);
TOWN.near=(x,z)=>{if(!out(x,z))return near0(x,z);const q=LAND.near(x,z);return{st:{n:q.r.n,o:1,r:q.r},n:Math.max(1,Math.round(q.p[3]/9)),d:q.d}};
TOWN.addr=(x,z)=>{if(out(x,z)){const a=LAND.at(x,z);if(a.id)return a.n}const q=TOWN.near(x,z);return`${q.n} ${q.st.n}`};
const J=TOWN.J,LN=(u,w)=>{const e=LAND.E[u+'>'+w];return e?e.L:Math.abs(J[u].x-J[w].x)+Math.abs(J[u].z-J[w].z)};
TOWN.len=LN;
TOWN.route=(a,b,bad)=>{const n=J.length,D=new Float64Array(n).fill(1e9),pv=new Int32Array(n).fill(-1),ok=new Uint8Array(n);D[a]=0;for(;;){let u=-1;for(let i=0;i<n;i++)if(!ok[i]&&D[i]<1e9&&(u<0||D[i]<D[u]))u=i;if(u<0||u===b)break;ok[u]=1;for(const w of J[u].e){if(bad&&bad(u,w))continue;const d=D[u]+LN(u,w);if(d<D[w]){D[w]=d;pv[w]=u}}}const o=[];for(let u=b;u>=0;u=pv[u]){o.unshift(u);if(u===a)return o}return[]}
/* the way from anywhere to anywhere, as points on the ground to follow: up the drive, along the road, round the bends */
const thin=P=>{const o=[];P.forEach((p,i)=>{if(i===0||i===P.length-1||i%2===0)o.push([p[0],p[2]])});return o};
function snap(x,z,dp){// -> [{j, len, pts}] : the junctions you could make for, and the points on the way there
 if(out(x,z)){const q=LAND.near(x,z),r=q.r;let k=0,bd=1e9;r.P.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[2]-z);if(d<bd){bd=d;k=i}});const head=r.P.slice(0,k+1).reverse(),tail=r.P.slice(k);
  if(r.spur||r.ia===undefined){if(dp>2)return[];const b=r.P[0],n=LAND.RD.find(o=>!o.spur&&o.P.some(p=>Math.abs(p[0]-b[0])+Math.abs(p[2]-b[2])<2));const S=n?along(n,b[0],b[2]):[];return S.map(s=>({j:s.j,len:s.len+r.P[k][3],pts:[...thin(head),...s.pts],r:s.r,at:s.at}))}
  return along(r,x,z)}
 const n=near0(x,z),s=n.st,ns=s.x!==undefined,c=ns?z:x;let lo=null,hi=null;J.forEach((j,i)=>{if(j.i<0||(ns?TOWN.V[j.i]:TOWN.H[j.j])!==s)return;const v=ns?j.z:j.x;if(v<=c&&(lo===null||v>(ns?J[lo].z:J[lo].x)))lo=i;if(v>=c&&(hi===null||v<(ns?J[hi].z:J[hi].x)))hi=i});const p=ns?[s.x,Math.max(s.a,Math.min(s.b,z))]:[Math.max(s.a,Math.min(s.b,x)),s.z],O=[];if(lo!==null&&hi!==null&&lo!==hi&&!J[lo].e.includes(hi)){if(Math.abs(c-(ns?J[lo].z:J[lo].x))<Math.abs(c-(ns?J[hi].z:J[hi].x)))hi=null;else lo=null}for(const i of new Set([lo,hi]))if(i!==null)O.push({j:i,len:Math.hypot(J[i].x-p[0],J[i].z-p[1]),pts:[p,[J[i].x,J[i].z]],st:lo+','+hi});return O}
function along(r,x,z){let k=0,bd=1e9;r.P.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[2]-z);if(d<bd){bd=d;k=i}});return[{j:r.ia,len:r.P[k][3],pts:thin(r.P.slice(0,k+1).reverse()),r,at:k},{j:r.ib,len:r.L-r.P[k][3],pts:thin(r.P.slice(k)),r,at:k}]}
TOWN.way=(x0,z0,x1,z1)=>{const A=snap(x0,z0,0),B=snap(x1,z1,0);if(!A.length||!B.length)return null;
 if(A[0].r&&A[0].r===B[0].r){const a=A[0].at,b=B[0].at,P=A[0].r.P,m=a<=b?P.slice(a,b+1):P.slice(b,a+1).reverse(),pre=A[0].pts.slice(0,Math.max(0,A[0].pts.findIndex(p=>Math.hypot(p[0]-P[a][0],p[1]-P[a][2])<3))),q=B[0].pts,e=q.findIndex(p=>Math.hypot(p[0]-P[b][0],p[1]-P[b][2])<3);return[...pre,...thin(m),...(e>0?q.slice(0,e).reverse():[])]}
 if(A[0].st&&A[0].st===B[0].st)return[A[0].pts[0],B[0].pts[0]];
 let best=null;for(const a of A)for(const b of B){const R=TOWN.route(a.j,b.j);if(!R.length)continue;let l=a.len+b.len;for(let i=1;i<R.length;i++)l+=LN(R[i-1],R[i]);if(!best||l<best[0])best=[l,a,b,R]}if(!best)return null;const[,a,b,R]=best,o=[...a.pts];for(let i=1;i<R.length;i++){const e=LAND.E[R[i-1]+'>'+R[i]];if(e)o.push(...thin(e.P));else o.push([J[R[i]].x,J[R[i]].z])}o.push(...b.pts.slice().reverse());o.len=best[0];return o.filter((p,i)=>!i||Math.hypot(p[0]-o[i-1][0],p[1]-o[i-1][1])>.5)}})();
