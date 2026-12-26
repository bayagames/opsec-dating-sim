/* ============ HOME, ON THE PLANET ============
   Brannock is a city of a million and a half on the coast of Tarrow, and most of it is made the way every other city is made (42b_town.js).
   Its middle is not: the old town, the waterfront and forty-one places were drawn by hand. This says where they stand. The old town is a
   rectangle the planet leaves alone; the waterfront keeps its own shape of ground; the rest are set down at the distances such things are:
   a stadium in the southern suburbs, an observatory on the hill, a dam fourteen kilometres up the valley.

   Pure sums, no page: the workers that make the land load it too. Metres from the middle of the old town: x east, z south, y up from its
   streets (which stand 4.2 above the sea). 'Old' numbers are the ones each place was drawn in; mv() turns them into where it is now. */
function homeOf(){
const SEA=-4.2,GY=.12,PI=Math.PI;
const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
/* ---------- noise ---------- */
const hs=(i,j)=>{let n=Math.imul(i|0,374761393)+Math.imul(j|0,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=sm(x-i),v=sm(z-j);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v)};
const fb=(x,z,o)=>{let s=0,a=.5,t=0;for(let k=0;k<(o||4);k++){s+=a*vn(x,z);t+=a;a*=.5;x=x*2.03+17.1;z=z*2.03-9.7}return s/t};
const bump=(x,z,cx,cz,r)=>Math.exp(-((x-cx)*(x-cx)+(z-cz)*(z-cz))/(r*r));
/* ---------- the old water: the waterfront's coast, and the river and lake the dam was drawn with ---------- */
const COAST=[[-1500,1130],[-1100,1100],[-900,1060],[-780,1030],[-660,900],[-520,815],[-330,768],[-130,752],[-30,712],[60,706],[160,724],[330,740],[430,850],[520,925],[620,842],[760,880],[900,1010],[1100,1060],[1500,1120]];
const coast=z=>{const Q=COAST;let i=0;while(i<Q.length-2&&Q[i+1][0]<z)i++;const p=Q[Math.max(0,i-1)],a=Q[i],b=Q[i+1],n=Q[Math.min(Q.length-1,i+2)],t=cl((z-a[0])/(b[0]-a[0]),0,1),h=b[0]-a[0],m0=(b[1]-p[1])/(b[0]-p[0]||1)*h,m1=(n[1]-a[1])/(n[0]-a[0]||1)*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[1]+(t3-t2)*m1};
/* how much of a cliff the shore is there: 0 a beach, 1 a drop */
const cliff=z=>Math.max(sm((-640-z)/90),sm((z-395)/50),sm((z+62)/22)*(1-sm((z-345)/30))*.9);
/* the river: its middle and how wide it is to either side. It comes out of the lake behind the dam */
const DAMX=-1322,LAKE={x:-1535,z:16,a:212,b:268,y:14};
const rc=x=>x>-470?20:20+46*Math.sin((x+470)/168)*sm((-470-x)/190),rw=x=>x>-470?39:mix(39,17,sm((-470-x)/620));
/* ---------- the shape the ground was drawn with ---------- */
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
const site=(id,n,x,z,a,b,o)=>{SITE[id]={id,n,x,z,ox:x,oz:z,a,b,m:34,...o}};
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
/* where the way in is, from the middle of each */
const GATE={crescent:[87,-57],obs:[-29,29],needle:[-21,21],camp:[53,41],clerks:[25,25],golf:[-145,60],drive:[-57,-47],quarry:[-72,65],vans:[-57,53],light:[-25,25],hall:[95,75],palm:[-47,37],chapel:[43,-35],mill:[21,17],village:[74,-53],orchard:[65,-49],dam:[-20,12],boats:[25,-17],vine:[60,-53],wind:[-19,-19],bramble:[57,-45],plots:[39,-29],services:[69,-41],stadium:[-79,-65],flat:[-61,24],skate:[25,-21],field:[145,-53],fest:[74,-61],sun:[71,-47],nine:[-26,-31],kart:[0,-51],marsh:[51,-41],magnus:[-87,-71],dot:[21,-15],lido:[-31,-29],parade:[-29,79],pier:[-25,-2],marina:[-91,6],port:[-75,-26],cove:[-39,0]};
/* ---------- where they went ----------
   'pad' a level piece of ground in whatever is there; 'old' the ground it was drawn on comes with it, lifted to fit; 'sea' the same, at the same height */
const PATCH=[],r8=v=>Math.round(v/8)*8;
const patch=(ids,x,z,mode,o)=>{ids=ids.split(' ');const p=SITE[ids[0]],dx=r8(x-p.ox),dz=r8(z-p.oz),P={ids,mode,dx,dz,dy:0,up:0,f:mode==='pad'?46:150,...o};if(!P.r){const m=mode==='pad'?7:Math.min(p.m,40)+8;P.r=[p.ox-p.a-m,p.oz-p.b-m,p.ox+p.a+m,p.oz+p.b+m]}P.R=[P.r[0]+dx,P.r[1]+dz,P.r[2]+dx,P.r[3]+dz];for(const i of ids){const q=SITE[i];q.x=q.ox+dx;q.z=q.oz+dz;q.P=P}PATCH.push(P);return P};
patch('parade lido pier beach marina port cove',614,-258,'sea',{r:[472,-440,1010,600],f:190});
/* in the city: each in the middle of a block of the grid, 460 metres square */
const S=460,OZ=15,cx=i=>(i+.5)*S,cz=j=>(j+.5)*S+OZ,CELL=new Map(),ck=(i,j)=>(i+500)*1000+j+500;
const inCell=(id,i,j,mode,o)=>{const p=SITE[id];p.cell=[i,j];patch(id,cx(i),cz(j),mode||'pad',o);CELL.set(ck(i,j),{t:'site',id,p,small:p.a<67&&p.b<67})};
inCell('skate',-3,1);inCell('plots',-3,2);inCell('dot',0,3);inCell('flat',-4,7);inCell('chapel',-3,-4);inCell('palm',-4,-6);inCell('stadium',-2,8);inCell('drive',-4,-14);inCell('services',-9,12);inCell('kart',4,10);inCell('crescent',-12,0);inCell('magnus',7,14);inCell('golf',-3,-11,'old',{r:[-60,-800,252,-624],f:40});
/* Brannock Hill, with the observatory on top: nine blocks that never got built on */
patch('obs',cx(-10),cz(2),'old',{up:46,f:440});
/* out along the coast */
patch('light',1896,-11608,'sea',{r:[868,-930,1096,-680],f:240});patch('vans',1228,-9448,'pad',{f:60});patch('marsh',4368,9898,'pad',{f:70,y:-2.7});
/* up the valley */
patch('mill',-6674,6196,'pad',{f:18,y:-.3});patch('dam boats',-14800,656,'old',{r:[-1800,-350,-1210,380],f:320,y0:6});
patch('village',-12600,1720,'old');patch('wind',-13640,3440,'old',{up:12,f:260});patch('vine',-12480,5080,'old',{up:8,f:220});patch('bramble',-14240,6720,'old',{f:200});
/* the hills to the south */
patch('field',-12300,8840,'pad',{f:110});patch('quarry',-15200,12200,'old',{r:[340,-1060,560,-860],f:200,up:17});patch('needle',-12900,14600,'old',{up:44,f:420,r:[-130,-1270,30,-1110]});patch('clerks',-14900,15100,'old',{up:18,f:240});patch('sun',-3240,15640,'pad',{f:70});patch('nine',-1160,16240,'old',{f:120});
/* and the north */
patch('orchard',-15200,-4640,'old');patch('hall',-14640,-7240,'old',{f:200});patch('camp',-13640,-9760,'old',{f:200});patch('fest',-11640,-12640,'old',{f:160});
const LK2=SITE.dam.P;const DAM={x:DAMX+LK2.dx,z:LK2.dz},LAKE2={x:LAKE.x+LK2.dx,z:LAKE.z+LK2.dz,a:LAKE.a,b:LAKE.b,y:LAKE.y};
/* ---------- the grid round the old town ----------
   The avenues run every 460 metres, on the old ring road's own lines. What a block of it is, if it isn't just more city */
const VX=[[-460,14],[-300,10],[-180,12],[-60,9],[60,15],[180,10],[300,12],[460,14]],D={x0:-472,x1:472,z0:-352,z1:384};
for(const[i,j,n]of[[-1,-1,1],[0,-1,1],[-1,0,0],[0,0,0]])CELL.set(ck(i,j),{t:'old',n,i,j});
const group=(i0,i1,j0,j1,k,o)=>{for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)CELL.set(ck(i,j),{t:'free',k,top:j===j0,left:i===i0,...o})};
group(1,2,-1,1,'coast');group(-11,-9,1,3,'hill');group(-15,-15,13,13,'mill');group(2,2,-21,-21,'vans');group(9,9,21,21,'marsh');group(3,3,-26,-26,'light');
const cellAt=(i,j)=>CELL.get(ck(i,j));
/* what the planet's own avenue between two corners has left to draw, in metres: it stops where the old town's streets take over */
function avenue(a,b){if(Math.abs(a[1]-OZ)<1&&Math.abs(b[1]-OZ)<1&&Math.min(a[0],b[0])>-1900&&Math.max(a[0],b[0])<=-460)return[];const v=Math.abs(a[0]-b[0])<1,t=v?a[0]:a[1];if(v?t<D.x0||t>D.x1:t<D.z0||t>D.z1)return[[a,b]];const p=v?[a[1],b[1]]:[a[0],b[0]],lo=v?D.z0:D.x0,hi=v?D.z1:D.x1,o=[],put=(q,r)=>{if(r-q>14)o.push(v?[[t,q],[t,r]]:[[q,t],[r,t]])};put(p[0],Math.min(p[1],lo));put(Math.max(p[0],hi),p[1]);return o}
/* the stretches of avenue a block looks after: its top and its left, less what isn't there. [[x,z],[x,z]] */
const avs=(i,j)=>{const c=cellAt(i,j),x=i*S,z=j*S+OZ,t=[[x,z],[x+S,z]],l=[[x,z],[x,z+S]];if(!c||c.t==='site')return[...avenue(...t),...avenue(...l)];
 if(c.t==='old')return[...(c.n?avenue(...t):[]),...(i===-1?avenue(...l):avenue([x+S,z],[x+S,z+S]))];if(c.k==='coast'||c.k==='light')return[];return[...(c.top?avenue(...t):[]),...(c.left?avenue(...l):[])]};
/* ---------- the river: out of the dam, round the back of the hills, into town ---------- [x, z, how high above the sea, how wide] */
const RIV=[[-14818,896,6,30],[-14500,880,5.7,30],[-13900,800,5,28],[-12900,600,3.2,30],[-11900,900,2.2,32],[-11100,2000,2,34],[-10400,3200,1.9,34],[-9600,4300,1.7,36],[-8600,5200,1.5,36],[-7600,5600,1.2,36],[-7180,5940,1.15,34],[-6900,6130,1.1,34],[-6674,6150,1.05,34],[-6450,6130,1,36],[-6150,5960,.9,38],[-5400,5400,.7,42],[-4300,4700,.4,48],[-3400,3600,.2,54],[-2600,2500,.1,60],[-2100,1250,0,66],[-1650,520,0,72],[-1000,90,0,77],[-700,20,0,78],[-474,20,0,78]];
const wetRiver=(x,z)=>{for(let k=0;k<RIV.length-1;k++){const a=RIV[k],b=RIV[k+1],dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);if(Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)<a[3]/2+30)return true}return false};
/* ---------- roads the planet draws for home: country roads, and the drives up to places ---------- a, b: a corner of the grid 'i,j', or a name below */
const ND2={},LANES=[];const corner=s=>{const q=ND2[s];if(q)return q;const[i,j]=s.split(',').map(Number);return[i*S,j*S+OZ]};
const lane=(n,w,a,mid,b,o)=>LANES.push({n,w,a,b,mid,k:'',...o});
for(const id in SITE){const p=SITE[id],g=GATE[id];if(!g)continue;p.gate=[p.x+g[0],p.z+g[1]];ND2[id]=p.gate}ND2.lake=[SITE.dam.x-20,SITE.dam.z+378];
/* up the valley */
lane('Dam Road',7,'-22,3',[[-10900,1250],[-11700,1400]],'village');lane('Dam Road',7,'village',[[-13300,1500],[-14200,1350],[-14700,1180]],'lake');
lane('Vineyard Road',7,'-24,11',[[-11600,5150],[-12100,4950]],'vine');lane('Mill Hill',7,'vine',[[-12800,4500],[-13300,3900]],'wind');lane('Mill Hill',7,'wind',[[-13500,2800],[-13000,2100]],'village');lane('Bramble Lane',7,'vine',[[-12900,5700],[-13600,6300]],'bramble');lane('River Road',7,'-14,14',[[-6540,6330]],'mill');
/* the southern hills */
lane('Larkfield Road',8,'-19,18',[[-9600,8500],[-11000,8700]],'field');lane('Bramble Lane',7,'bramble',[[-13800,7500],[-12900,8400]],'field');lane('Scour Lane',7,'field',[[-12600,9900],[-13800,11200],[-14900,12500]],'quarry');lane('Clerks\' Way',7,'quarry',[[-15560,13300],[-15100,14400]],'clerks');lane('Needle Road',7,'clerks',[[-14100,15300],[-13300,14950]],'needle');
lane('Gantry Road',7,'-3,26',[[-1500,12900],[-2300,14300]],'sun');lane('Bunker Road',7,'sun',[[-2500,15900],[-1800,16100]],'nine');
/* the north */
lane('Orchard Track',7,'-27,-10',[[-13300,-4700],[-14300,-4550]],'orchard');lane('Hall Lane',7,'orchard',[[-15000,-5600],[-14700,-6400]],'hall');lane('Hall Lane',7,'-20,-15',[[-10400,-7000],[-12000,-7300],[-13500,-7050]],'hall');lane('Owl Lane',7,'hall',[[-14300,-8000],[-13900,-8900]],'camp');lane('Festival Lane',7,'camp',[[-12900,-10700],[-12100,-11900]],'fest');lane('Festival Lane',7,'-15,-22',[[-8400,-10700],[-10100,-11900]],'fest');
/* the coast, and the hill in the middle of everything */
lane('Lighthouse Road',7,'3,-25',[[1640,-11520]],'light');lane('Sands Road',7,'2,-21',[[980,-9560],[1080,-9420]],'vans');lane('Marsh Road',7,'9,21',[[4250,9760]],'marsh');lane('Observatory Road',7,'-10,4',[[-4720,1640],[-4560,1430],[-4250,1400],[-4180,1230]],'obs');

/* a drive up to each place in the city: from the avenue, along the side street, in at the gate. d: which point it starts being drawn at */
for(const id in SITE){const p=SITE[id],g=GATE[id];if(!p.cell)continue;const sx=Math.sign(g[0])||1,sz=Math.sign(g[1])||1,s=CELL.get(ck(...p.cell)).small,X=cx(p.cell[0]),Z=cz(p.cell[1]);/* from the very middle of the avenue, so that it's joined to it */lane(p.n+' drive',6.6,null,[],null,{spur:1,id,d:s?1:0,P:s?[[p.x+sx*74.8,Z+sz*S/2],[p.x+sx*74.8,p.z+g[1]],p.gate]:id==='kart'?[[p.x,Z-S/2],p.gate]:[[X+sx*S/2,p.z+g[1]],p.gate]})}
/* each as a smooth line of points, near enough even */
const bends=(Q,step)=>{const o=[],n=Q.length;for(let i=0;i<n-1;i++){const a=Q[Math.max(0,i-1)],b=Q[i],c=Q[i+1],d=Q[Math.min(n-1,i+2)],L=Math.hypot(c[0]-b[0],c[1]-b[1]),m=Math.max(1,Math.round(L/step)),l0=Math.hypot(b[0]-a[0],b[1]-a[1])||L,l2=Math.hypot(d[0]-c[0],d[1]-c[1])||L,t1=[0,1].map(k=>(c[k]-a[k])/(l0+L)*L*(i?1:.0)+(i?0:(c[k]-b[k])*.9)),t2=[0,1].map(k=>i<n-2?(d[k]-b[k])/(L+l2)*L:(c[k]-b[k])*.9);for(let e=i?1:0;e<=m;e++){const t=e/m,u=t*t,v=u*t;o.push([0,1].map(k=>(2*v-3*u+1)*b[k]+(v-2*u+t)*t1[k]+(-2*v+3*u)*c[k]+(v-u)*t2[k]))}}return o};
/* roads go round what's in the way, not through it: out of the gate first, then by whichever corners make the shortest way */
const inside=(p,a,b,m)=>{let t0=0,t1=1;for(const[u,v,c,r]of[[a[0],b[0],p.x,p.a+m],[a[1],b[1],p.z,p.b+m]]){const d=v-u;if(Math.abs(d)<1e-6){if(Math.abs(u-c)>=r)return false;continue}let e=(c-r-u)/d,f=(c+r-u)/d;if(e>f)[e,f]=[f,e];t0=Math.max(t0,e);t1=Math.min(t1,f)}return t1-t0>1e-4};
const outOf=id=>{const p=SITE[id],g=GATE[id],ex=Math.abs(g[0])/p.a>Math.abs(g[1])/p.b;return ex?[p.x+Math.sign(g[0])*(p.a+34),p.z+g[1]]:[p.x+g[0],p.z+Math.sign(g[1])*(p.b+34)]};
const round=(a,b)=>{for(let t=0;t<4;t++){const p=Object.values(SITE).find(p=>!p.none&&inside(p,a[a.length-1],b,20));if(!p)break;const A=a[a.length-1],K=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[p.x+u*(p.a+34),p.z+v*(p.b+34)]),N=[A,...K,b],D2=[0,1e9,1e9,1e9,1e9,1e9],F=[-1,-1,-1,-1,-1,-1],Q=new Set([0,1,2,3,4,5]);while(Q.size){let i=-1;for(const q of Q)if(i<0||D2[q]<D2[i])i=q;Q.delete(i);for(const j of Q){if(inside(p,N[i],N[j],20))continue;const d=D2[i]+Math.hypot(N[i][0]-N[j][0],N[i][1]-N[j][1]);if(d<D2[j]){D2[j]=d;F[j]=i}}}const W=[];for(let q=F[5];q>0;q=F[q])W.unshift(N[q]);if(!W.length)break;a.push(...W)}a.push(b)};
const clear=(l)=>{const sa=SITE[l.a]&&GATE[l.a],sb=SITE[l.b]&&GATE[l.b],Q=[...(sa?[outOf(l.a)]:[corner(l.a)]),...l.mid,...(sb?[outOf(l.b)]:[corner(l.b)])],o=[Q[0]];for(let i=1;i<Q.length;i++)round(o,Q[i]);if(sa)o.unshift(corner(l.a));if(sb)o.push(corner(l.b));/* no doubling back over a point that's already behind you */for(let i=1;i<o.length-1;){const a=o[i-1],b=o[i],c=o[i+1],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],k=(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)||1);if(Math.hypot(...u)<9||k<-.5&&!Object.values(SITE).some(p=>!p.none&&inside(p,a,c,12)))o.splice(i,1);else i++}return o};
for(const l of LANES){if(l.P){l.Q=l.P.slice(l.d||0);continue}l.P=l.Q=bends(clear(l),24)}
/* ---------- the waterfront's own streets, still where they were ---------- */
const ND=Object.create(null),RD=[];for(const[k,j,z]of[['E2',2,-130],['E3',3,-30],['E5',5,170],['E7',7,370]])ND[k]={x:460,z,y:0,ring:[7,j]};
const nd=(k,x,z)=>{ND[k]={x,z}};nd('lido',604,-440);nd('pier',596,-126);nd('port',530,170);nd('marina',498,-44);nd('top',736,446);nd('cove',822,520);
const rd=(n,w,a,mid,b,k,o)=>RD.push({n,w,a,b,mid,k:k||'',...o});
rd('The Parade',10,'lido',[[572,-330],[566,-220]],'pier','m');rd('High Street East',10,'pier',[[530,-130]],'E2','m');rd('Port Road',10,'E5',[],'port','m');rd('Marina Way',8,'E3',[],'marina');rd('Coast Road',9,'port',[[526,300],[566,396],[650,436]],'top');rd('Cove Road',8,'E7',[[530,424],[600,478],[676,490]],'top');rd('Fish Street',6,'top',[[782,470]],'cove');nd('dam',-1316,-160);nd('lake',-1316,206);rd('Dam Top',7,'lake',[],'dam','',{crest:1,pt:'dam'});
/* ---------- the ground as it was drawn ---------- */
const inCity=(x,z)=>x>D.x0+.1&&x<D.x1-.1&&z>D.z0+.1&&z<D.z1-.1;
const padW=(p,x,z)=>{const dx=Math.max(Math.abs(x-p.x)-p.a-7,0),dz=Math.max(Math.abs(z-p.z)-p.b-7,0);return Math.hypot(dx,dz)/p.m};
const cityD=(x,z)=>{const dx=Math.max(Math.abs(x)-472,0),dz=Math.max(-352-z,z-384,0);return Math.hypot(dx,dz)};
const DIG=[[472,-19,790,59,-7.4],[711,78,740,314,-9],[880,474,912,560,-8],[904,500,984,560,-8]],HOLES=[[-70,34,-20,-38],[8,-58,78,-30],[104,-52,126,24],[96,52,30,60],[2,54,-52,62],[-136,64,-130,-12]];
let PADS=null,SEG=null;
function land(x,z){let h=wild(x,z);for(const p of PADS){if(Math.abs(x-p.x)>p.a+p.m+7||Math.abs(z-p.z)>p.b+p.m+7)continue;const w=padW(p,x,z);if(w<1)h=mix(p.soft?p.y+(h-p.y)*p.soft:p.y,h,sm(w))}const c=cityD(x,z);if(c<150){if(!(Math.abs(z-20)<39)||c<=0)h=mix(GY-.02,h,sm((c-5)/145));if(z>-19&&z<59&&Math.abs(x)>=472)h=Math.min(h,SEA-2)}return h}
function build(){if(PADS)return;PADS=[];for(const id in SITE){const p=SITE[id];if(p.none){p.oy=0;continue}let y=p.oy;if(y===undefined){y=p.y;if(y===undefined){let s=0;for(const a of[-1,0,1])for(const b of[-1,0,1])s+=wild(p.ox+a*p.a*.8,p.oz+b*p.b*.8);y=s/9+(p.dy||0)}p.oy=y=Math.round(y*10)/10}PADS.push({x:p.ox,z:p.oz,a:p.a,b:p.b,m:p.m,soft:p.soft,y})}
 const G0=SITE.golf;for(const[a,b,c,d]of HOLES)for(const[x,z,r,m]of[[a,b,3,9],[c,d,9.5,12]]){const X=G0.ox+x,Z=G0.oz+z;PADS.push({x:X,z:Z,a:r,b:r,m,y:Math.round(land(X,Z)*100)/100,gr:1})}
 for(const k in ND){const n=ND[k];if(n.y===undefined)n.y=land(n.x,n.z)}
 const padAt=(x,z,e)=>{for(const p of PADS)if(!p.soft&&!p.gr&&Math.abs(x-p.x)<p.a+e&&Math.abs(z-p.z)<p.b+e)return p;return null};
 function lay(r){const a=ND[r.a],b=ND[r.b],Q=[[a.x,a.z],...r.mid,[b.x,b.z]],P=[];const g=i=>Q[cl(i,0,Q.length-1)];
  for(let i=0;i<Q.length-1;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2),L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),n=Math.max(2,Math.round(L/5.5)),d01=Math.sqrt(Math.hypot(p1[0]-p0[0],p1[1]-p0[1]))||Math.sqrt(L),d12=Math.sqrt(L),d23=Math.sqrt(Math.hypot(p3[0]-p2[0],p3[1]-p2[1]))||Math.sqrt(L);
   for(let k=i?1:0;k<=n;k++){const t=k/n,o=[0,1].map(c=>{const q0=i?p0[c]:2*p1[c]-p2[c],q3=i<Q.length-2?p3[c]:2*p2[c]-p1[c];const m1=((p1[c]-q0)/d01-(p2[c]-q0)/(d01+d12)+(p2[c]-p1[c])/d12)*d12,m2=((p2[c]-p1[c])/d12-(q3-p1[c])/(d12+d23)+(q3-p2[c])/d23)*d12,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*p1[c]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*p2[c]+(t3-t2)*m2});P.push([o[0],0,o[1],0])}}
  // how far along, and how high
  for(let i=1;i<P.length;i++)P[i][3]=P[i-1][3]+Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]);const L=r.L=P[P.length-1][3];
  for(const p of P)p[1]=Math.max(land(p[0],p[2]),SEA+2.4);P[0][1]=a.y;P[P.length-1][1]=b.y;if(r.crest)for(const p of P)p[1]=mix(a.y,b.y,p[3]/L);else{const F=P.map(p=>{const s=padAt(p[0],p[2],5);return s?s.y+.05:null});P.forEach((p,i)=>{if(F[i]!==null&&i&&i<P.length-1)p[1]=F[i]});for(let q=0;q<170;q++){const o=P.map(p=>p[1]);for(let i=1;i<P.length-1;i++)if(F[i]===null)P[i][1]=o[i]*.34+(o[i-1]+o[i+1])*.33}}
  for(let i=0;i<P.length;i++){const p=P[i],e=Math.min(p[3],L-p[3]),q=Math.min(P.length-1,i+1),o=Math.max(0,i-1),dx=P[q][0]-P[o][0],dz=P[q][2]-P[o][2],l=Math.hypot(dx,dz)||1;p[4]=dx/l;p[5]=dz/l;p[6]=0}
  r.P=P}
 for(const r of RD)lay(r);
 for(const r of RD)if(r.crest)for(const p of r.P)p[6]=1;
 for(const id of['boats','lido','parade','pier','marina','port','cove']){const p=SITE[id];let bd=1e9,b=null;for(const r of RD){if(r.spur)continue;for(const q of r.P){const d=Math.hypot(Math.max(Math.abs(q[0]-p.ox)-p.a,0),Math.max(Math.abs(q[2]-p.oz)-p.b,0));if(d<bd){bd=d;b=[q,r]}}}const g=[p.ox+GATE[id][0],p.oz+GATE[id][1]];if(bd<b[1].w/2+3)continue;const q=b[0];ND['_'+id]={x:q[0],z:q[2],y:q[1],sp:1};ND['.'+id]={x:g[0],z:g[1],y:p.oy,sp:1};const r={n:p.n+' drive',w:6.6,a:'_'+id,b:'.'+id,mid:[],k:'d',spur:1,id,pt:id==='boats'?'dam':undefined};lay(r);RD.push(r)}
 for(const r of RD)r.P0=r.P;
 SEG=new Map();for(const r of RD)for(let k=0;k<r.P0.length-1;k++){const p=r.P0[k],q=r.P0[k+1],R=r.w/2+26;for(let i=Math.floor((Math.min(p[0],q[0])-R)/64);i<=Math.floor((Math.max(p[0],q[0])+R)/64);i++)for(let j=Math.floor((Math.min(p[2],q[2])-R)/64);j<=Math.floor((Math.max(p[2],q[2])+R)/64);j++){const g=i*4096+j;let L=SEG.get(g);if(!L)SEG.set(g,L=[]);L.push([p,q,r])}}}
/* one corner of the old eight-metre net, roads cut in, harbours dug */
const NH=new Map();function node(i,j){const k=(i+4000)*8192+j+4000;let h=NH.get(k);if(h!==undefined)return h;build();const x=i*8,z=j*8;h=land(x,z);const L=SEG.get(Math.floor(x/64)*4096+Math.floor(z/64));if(L&&!inCity(x,z)){let D0=1e9,Y=0;for(const[p,q,r]of L){const dx=q[0]-p[0],dz=q[2]-p[2],t=cl(((x-p[0])*dx+(z-p[2])*dz)/(dx*dx+dz*dz||1),0,1),d=Math.hypot(x-p[0]-dx*t,z-p[2]-dz*t)-r.w/2;if(d<D0){D0=d;Y=p[1]+(q[1]-p[1])*t}}if(D0<24)h=D0<9.4?Y-.34:mix(Y-.34,h,sm((D0-9.4)/14.6))}
 for(const p of PADS)if(!p.soft&&Math.abs(x-p.x)<=p.a+6&&Math.abs(z-p.z)<=p.b+6)h=p.y-.03;for(const[x0,z0,x1,z1,y]of DIG)if(x>=x0&&x<=x1&&z>=z0&&z<=z1&&!inCity(x,z))h=Math.min(h,y);NH.set(k,h);return h}
const oldSoil=(x,z)=>{const u=x/8,v=z/8,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;if(a<1e-4&&b<1e-4)return node(i,j);const h10=node(i+1,j),h01=node(i,j+1);if(a+b<1){const h=node(i,j);return h+(h10-h)*a+(h01-h)*b}const h=node(i+1,j+1);return h+(h01-h)*(1-a)+(h10-h)*(1-b)};
/* ---------- and as it is ---------- */
const IDX=new Map(),IK=(i,j)=>(i+40)*100+j+40;for(const P of PATCH)for(let i=Math.floor((P.R[0]-P.f)/1024);i<=Math.floor((P.R[2]+P.f)/1024);i++)for(let j=Math.floor((P.R[1]-P.f)/1024);j<=Math.floor((P.R[3]+P.f)/1024);j++){const k=IK(i,j);let a=IDX.get(k);if(!a)IDX.set(k,a=[]);a.push(P)}
/* the old ground without the old river, which stayed behind: all but at the dam */const dry=(P,u,v,n)=>{const h=oldSoil(u,v);if(P===SITE.dam.P||P===SITE.quarry.P||P.mode!=='old')return h;const y=SITE[P.ids[0]].y;/* nor any pits: never far below both the place itself and the country round it */return Math.max(h,Math.min(n,y)-2.5-P.dy,Math.abs(v-rc(u))-rw(u)>70?-99:y-P.dy-1.4)};
const wOf=(P,x,z)=>{const R=P.R,dx=Math.max(R[0]-x,x-R[2],0),dz=Math.max(R[1]-z,z-R[3],0);if(dx>=P.f||dz>=P.f)return 0;const d=Math.hypot(dx,dz);return d<=0?1:d>=P.f?0:sm(1-d/P.f)};
/* raw(x,z): the planet's own ground there. Has to be called before anything asks for a height */
let bound=0;function bind(raw){if(bound)return;bound=1;build();for(const P of PATCH){const p=SITE[P.ids[0]],r=P.r;if(P.mode==='pad'){let y=P.y;if(y===undefined){y=0;for(const a of[-1,0,1])for(const b of[-1,0,1])y+=raw(p.x+a*p.a,p.z+b*p.b)/9;y=Math.round(Math.max(y,SEA+3)*10)/10}P.y=y}
  else if(P.mode==='old'){let a=0,b=0;for(let k=0;k<16;k++){const t=k/16*2*PI,u=cl(Math.cos(t)*1.42,-1,1),v=cl(Math.sin(t)*1.42,-1,1),x=mix(r[0],r[2],u*.5+.5),z=mix(r[1],r[3],v*.5+.5);a+=raw(x+P.dx,z+P.dz)/16;b+=land(x,z)/16}P.dy=P.y0!==undefined?P.y0:Math.round((a-b+P.up)*10)/10}
  for(const id of P.ids){const q=SITE[id];q.y=q.none?0:P.mode==='pad'?P.y:Math.round((q.oy+P.dy)*10)/10}}LAKE2.y=LAKE.y+LK2.dy;DAM.foot=SEA+LK2.dy;
 for(const r of RD)if(r.pt)r.P=r.P0.map(q=>[q[0]+LK2.dx,q[1]+LK2.dy,q[2]+LK2.dz,...q.slice(3)]);for(const k of['dam','lake','_boats','.boats']){const n=ND[k];if(n){n.x+=LK2.dx;n.z+=LK2.dz;n.y+=LK2.dy}}}
/* the ground, given what the planet would have there */
function height(x,z,h){if(x>=D.x0&&x<=D.x1&&z>=D.z0&&z<=D.z1){if(z>-20&&z<60)return SEA-4.2;return x>D.x0+.5&&x<D.x1-.5&&z>D.z0+.5&&z<D.z1-.5?-.6:GY-.02}
 const A=IDX.get(IK(Math.floor(x/1024),Math.floor(z/1024)));if(A)for(const P of A){const w=wOf(P,x,z);if(w>0)h=mix(h,P.mode==='pad'?P.y-.05:dry(P,x-P.dx,z-P.dz,h)+P.dy,w);/* and what's built stands on level ground, a little wider than it is: the land is only measured every eight metres */if(w>0&&P.mode==='old')for(const id of P.ids){const p=SITE[id];if(id==='golf')continue;const d=Math.max(Math.abs(x-p.x)-p.a,Math.abs(z-p.z)-p.b);if(d<24)h=mix(p.y-.05,h,sm((d-9)/15))}}
 // the edge of the old town is level with it
 const c=cityD(x,z);if(c<60&&x<D.x1)h=mix(GY-.02,h,sm((c-3)/57));return h}
/* ---------- what is on the ground: how much of it is ours (0 to 1), and then trees, bare rock, sand ---------- */
const WOOD=[[-905,-800,235,150,1,'p'],[-1230,-820,330,250,1,'p'],[-700,-740,120,110,.7,'m'],[-1330,-380,240,150,.9,'m'],[-520,-1200,230,130,.9,'p'],[-190,-900,90,120,.8,'m'],[-560,-840,110,90,.7,'b'],[190,-1090,170,150,.9,'p'],[620,-920,150,190,.7,'m'],[-1430,470,230,170,.9,'m'],[-1230,720,250,190,.85,'o'],[-1130,1060,190,210,.8,'m'],[-560,1160,260,120,.7,'m'],[-20,1230,230,100,.8,'p'],[330,1030,190,170,.75,'m'],[590,1130,170,160,.8,'p'],[-1000,130,90,60,.5,'o'],[-560,190,60,50,.5,'b'],[-330,740,70,60,.5,'b'],[560,520,90,50,.6,'m'],[-1080,-60,120,70,.6,'o'],[-560,-380,70,40,.5,'o'],[-230,-470,80,50,.45,'o'],[230,-430,70,44,.4,'b'],[-690,560,90,70,.55,'o'],[-1560,-420,200,170,.9,'p'],[-1560,460,190,170,.9,'p']];
const wood=(x,z)=>{let b=0,k='m';for(const w of WOOD){const d=Math.hypot((x-w[0])/w[2],(z-w[1])/w[3]);if(d<1.15){const v=w[4]*sm((1.15-d)*2.6);if(v>b){b=v;k=w[5]}}}return[b,k]};

const LOOK={m:0,tree:0,rk:0,sa:0,ub:0};const small=(x,z)=>{const c=gridCell(x,z);if(!c||!c.small)return 0;const p=SITE[c.id];return sm((78-Math.max(Math.abs(x-p.x),Math.abs(z-p.z)))/6)};
const gridCell=(x,z)=>CELL.get(ck(Math.floor(x/S),Math.floor((z-OZ)/S)));
function look(x,z){if(x>=D.x0&&x<=D.x1&&z>=D.z0&&z<=D.z1){LOOK.m=1;LOOK.tree=LOOK.rk=LOOK.sa=0;LOOK.ub=1;return LOOK}
 let m=0,tr=0,rk=0,sa=0;const c=gridCell(x,z);if(c&&(c.t==='free'&&c.k!=='coast'&&c.k!=='light'||c.t==='site'&&!c.small)){m=1;tr=c.k==='hill'?.62*sm((fb(x/150,z/150,2)-.47)/.12):.0}
 const A=IDX.get(IK(Math.floor(x/1024),Math.floor(z/1024)));if(A)for(const P of A){const w=wOf(P,x,z);if(w<=0)continue;const u=x-P.dx,v=z-P.dz;let t=0;if(P.mode!=='pad'){t=wood(u,v)[0];if(P.mode==='sea'){const s=coast(v)-u,h=oldSoil(u,v);if(s<120){const k=cliff(v);sa=Math.max(sa,w*(1-k)*sm((92-s)/26)*sm((1.6-h)/1.5));rk=Math.max(rk,w*k*sm((34-s)/22)*sm((9-s)/12+.2));if(h<SEA)sa=Math.max(sa,(1-k)*w);if(u>648&&v>-396&&v<-96&&h<3&&!(v<-364&&u<706))sa=1}}
   if(P.mode==='pad'&&SITE[P.ids[0]].cell){t=0}
   if(P.ids[0]==='quarry'){const q=SITE.quarry,qd=Math.hypot(Math.max(Math.abs(x-q.x)-q.a,0),Math.max(Math.abs(z-q.z)-q.b,0));rk=Math.max(rk,sm((44-qd)/20))}}for(const id of P.ids){const p=SITE[id];if(Math.abs(x-p.x)<p.a+7&&Math.abs(z-p.z)<p.b+7)t=0}tr=mix(tr,t,w);m=Math.max(m,w)}
 if(m<=0)return null;LOOK.m=m;LOOK.tree=tr;LOOK.rk=rk;LOOK.sa=sa;LOOK.ub=0;return LOOK}
/* is this ours, near enough: nobody else builds or ploughs here */
const ours=(x,z,e)=>{if(x>D.x0-e&&x<D.x1+e&&z>D.z0-e&&z<D.z1+e)return true;const c=gridCell(x,z);if(c)return true;const A=IDX.get(IK(Math.floor(x/1024),Math.floor(z/1024)));if(A)for(const P of A)if(x>P.R[0]-e-P.f*.3&&x<P.R[2]+e+P.f*.3&&z>P.R[1]-e-P.f*.3&&z<P.R[3]+e+P.f*.3)return true;return false};
const inPatch=(x,z,e)=>{for(const P of PATCH)if(x>P.R[0]-e&&x<P.R[2]+e&&z>P.R[1]-e&&z<P.R[3]+e)return P;return null};
/* ground that is as it is: no road or river of the planet's may cut into it */
const keep=(x,z)=>{if(x>=D.x0-8&&x<=D.x1+8&&z>=D.z0-8&&z<=D.z1+8)return!(x<D.x0&&z>-34&&z<74);if(x>D.x1&&x<1100&&z>-500&&z<660)return true;const A=IDX.get(IK(Math.floor(x/1024),Math.floor(z/1024)));if(A)for(const P of A)for(const id of P.ids){const p=SITE[id];if(Math.abs(x-p.x)<=p.a+6&&Math.abs(z-p.z)<=p.b+6)return true}return false};
/* an old spot in new money: by which place it belonged to */
const mv=(x,z,id)=>{let b=null,bd=1e9;if(id)b=SITE[id].P;else for(const P of PATCH){const d=Math.hypot(Math.max(P.r[0]-x,x-P.r[2],0),Math.max(P.r[1]-z,z-P.r[3],0));if(d<bd){bd=d;b=P}}return[x+b.dx,z+b.dz]};
const near=(x,z)=>x>-17600&&x<6400&&z>-14200&&z<17400;
return{SEA,GY,S,OZ,D,VX,SITE,PATCH,GATE,CELL,cellAt,avenue,avs,wetRiver,inPatch,keep,RIV,LANES,ND,RD,DIG,HOLES,DAMX,DAM,LAKE:LAKE2,WOOD,COAST,coast,cliff,rc,rw,fb,vn,hs,sm,mix,cl,bind,height,look,ours,mv,near,small,wood,oldSoil,land,inCity,cityD,ND2,corner,raw,wild}}
const HOME=homeOf();
/* ============ ASKING ABOUT THE LAND ROUND HOME ============
   Everything within about twenty kilometres, in home's own metres: how high, how wet, whose field, which road, which way to go.
   The ground itself is the planet's (WORLD); this knows the names of things. */
const LAND=(()=>{
const{SEA,GY,SITE,ND,RD,cl,sm,mix,S,OZ,D}=HOME,B={W:-17600,E:6400,N:-14200,S:17400},J=TOWN.J,NV=TOWN.V.length,NH=TOWN.H.length,hyp=Math.hypot;let done=0;
const inCity=HOME.inCity,out=(x,z)=>!inCity(x,z);
/* every road there is a name for: {n,w,a,b (junctions),P:[x,y,z,how far along,dx,dz,bridge],L}. E['a>b'] is one of them, run that way */
const RR=[],E=Object.create(null),GR=new Map(),GC=230,gk=(i,j)=>(i+200)*1000+j+200;
const VN={'-1':'Orchard Way',0:'Dome Road',1:'Dock Road',2:'Sailcloth Road',3:'Kittiwake Road',4:'Bosun Road',5:'Marram Road',6:'Halyard Road',7:'Eelgrass Road',8:'Samphire Road',9:'Lapwing Road'},VL=['Tanner','Cooper','Ferrier','Bellows','Lantern','Thistle','Plover','Hazel','Kestrel','Marlow','Bracken','Sorrel','Juniper','Fallow','Heron','Quarry','Damson','Larch','Mercer','Signal','Tallow','Whitby','Yarrow','Zinnia','Barley','Cinder'],HL=['Abbey','Bramley','Canal','Dover','Elm','Fulmar','Grange','Hopper','Ivy','Jubilee','Kiln','Ludlow','Milton','Nelson','Oak','Poplar','Quaker','Regent','Station','Tudor','Union','Victory','Weaver','Exeter','York','Zephyr','Alder','Baker','Cross','Duke'];
const vName=i=>VN[i]||(i<0?VL[-i-2]||VL[(-i)%26]:VL[i%26])+' Road',hName=j=>j===0?'Embankment':(j<0?HL[-j-1]||HL[-j%30]:HL[(j+14)%30])+(j<0?' Avenue':' Street');
function reg(r){const q=RR.length;RR.push(r);const P=r.P;for(let k=0;k<P.length-1;k++){const a=P[k],b=P[k+1],n=Math.max(1,Math.ceil(hyp(b[0]-a[0],b[2]-a[2])/100));for(let e=0;e<=n;e++){const x=a[0]+(b[0]-a[0])*e/n,z=a[2]+(b[2]-a[2])*e/n,g=gk(Math.floor(x/GC),Math.floor(z/GC));let l=GR.get(g);if(!l)GR.set(g,l=[]);const o=q*4096+k;if(l[l.length-1]!==o)l.push(o)}}return r}
const along0=P=>{let s=0;return P.map((p,i)=>{if(i)s+=hyp(p[0]-P[i-1][0],p[1]-P[i-1][1]);const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;return[p[0],0,p[1],s,(b[0]-a[0])/l,(b[1]-a[1])/l,0]})};
function join(a,b,P,o){if(a===b)return;const L=P[P.length-1][3],r={...o,a,b,ia:a,ib:b,P,L};J[a].e.push(b);J[b].e.push(a);const q=P.map(p=>[p[0],p[1],p[2],L-p[3],-p[4],-p[5],p[6]]).reverse();E[a+'>'+b]={P,L,r};E[b+'>'+a]={P:q,L,r};if(J[a].i>=0)J[a].out=(J[a].out||[]).concat(b);if(J[b].i>=0)J[b].out=(J[b].out||[]).concat(a);return reg(r)}
const NG=new Map(),/* g: the town's own traffic doesn't start here, because out here the cars are the planet's (43b_streets.js) */jn=(x,z,o)=>{const k=Math.round(x)+','+Math.round(z);let i=NG.get(k);if(i===undefined){NG.set(k,i=J.length);J.push({i:-1,j:-1,x,z,y:0,e:[],o:1,g:1,...o})}return i};
function build(){if(done)return;done=1;const W=WORLD,E0=W.E,T=W.T,c=ATLAS.home;E0.base(c.x,c.z,60,[c]);/* works out the hills first, which the roads need */
 /* the waterfront's junctions, and the dam's */
 for(const k in ND){const n=ND[k];if(n.sp)continue;if(n.ring){n.ring=TOWN.JI[n.ring[0]+','+n.ring[1]];n.i=n.ring;continue}n.i=jn(n.x,n.z,{y:n.y,k,g:k==='dam'||k==='lake'?1:0})}
 for(const r of RD)if(!r.spur)join(ND[r.a].i,ND[r.b].i,r.P,{n:r.n,w:r.w,k:r.k,hand:r});
 /* the old town's own corners */
 for(const[k,i,j]of[['0,0',-1,-352],['7,0',1,-352],['0,7',-1,384],['7,7',1,384]])NG.set(i*460+','+(j<0?-340:370),TOWN.JI[k]);
 /* the grid: a corner for every avenue that's really there, and for every street of the old town that carries on into it */
 const cells=new Set();for(const q of T.blocks(17062-14,-5905-14,28,[c]))cells.add(q[1]+','+q[2]);const on=(i,j)=>cells.has(i+','+j);LAND.on=on;const wet=(x,z)=>E0.base(17062+x/1000,-5905+z/1000,60,[c])<1.3;
 const seg=(a,b,o,mid)=>{let dry=true;for(const t of[.25,.5,.75])if(wet(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)&&!HOME.wetRiver(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))dry=false;if(!dry)return;const Q=[a,...(mid||[]).filter(p=>o.v?p[1]>a[1]+1&&p[1]<b[1]-1:p[0]>a[0]+1&&p[0]<b[0]-1).sort((p,q)=>o.v?p[1]-q[1]:p[0]-q[0]),b];for(let i=1;i<Q.length;i++)join(jn(...Q[i-1]),jn(...Q[i]),along0([Q[i-1],Q[i]]),o)};
 /* where the drives leave the avenues */const ST=HOME.LANES.filter(l=>l.spur).map(l=>l.P[0]);const VX=HOME.VX.map(v=>v[0]);
 for(let j=-32;j<=36;j++)for(let i=-32;i<=12;i++){if(!on(i,j)&&!(HOME.cellAt(i,j)||{}).n&&!((HOME.cellAt(i,j)||{}).t==='old'))continue;for(const[a,b]of HOME.avs(i,j)){const v=Math.abs(a[0]-b[0])<1,m=v?Math.round(a[0]/S):Math.round((a[1]-OZ)/S);
  seg(a,b,v?{n:vName(m),w:22,k:'av',v:1}:{n:hName(m),w:22,k:'av'},v?ST.filter(p=>Math.abs(p[0]-a[0])<1):[...ST.filter(p=>Math.abs(p[1]-a[1])<1),...(m===-1||m===1?VX.map(q=>[q,a[1]]):[])])}}
 /* the old town's streets, out through its walls */
 for(let i=0;i<NV;i++){const v=TOWN.V[i];for(const[h,z0,z1]of[[0,-340,-445],[NH-1,370,475]]){const a=TOWN.JI[i+','+h];if(a===undefined)continue;const b=jn(v.x,z1);if(!J[b].e.length)continue;join(a,b,along0([[v.x,z0],[v.x,z1]]),{n:v.n,w:v.w,k:'st'})}}
 /* country roads and drives */
 for(const l of HOME.LANES)join(jn(...l.P[0]),jn(...l.P[l.P.length-1]),along0(l.P),{n:l.n,w:l.w,k:l.spur?'d':'',spur:l.spur,id:l.id});
 for(const r of RD)if(r.spur){const g=ND[r.b],q=r.P[0],s=snap1(q[0],q[2],o=>!o.spur);if(s)split(s,q);join(jn(q[0],q[2]),jn(g.x,g.z),r.P,{n:r.n,w:r.w,k:'d',spur:1,id:r.id,hand:r})}
 HOME.JN=NG}
/* a new junction in the middle of a road */
function split(s,q){const r=s.r,P=r.P,k=s.k,p=[q[0],q[1],q[2],s.s,P[k][4],P[k][5],0],i=NG.get(Math.round(q[0])+','+Math.round(q[2]));if(i!==undefined)return i;const n=jn(q[0],q[2],{y:q[1],g:0});const cut=(u,w)=>{const a=J[u].e.indexOf(w);if(a>=0)J[u].e[a]=n;if(J[u].out){const b=J[u].out.indexOf(w);if(b>=0)J[u].out[b]=n}J[n].e.push(u)};cut(r.a,r.b);cut(r.b,r.a);const A=[...P.slice(0,k+1),p],Z=[p,...P.slice(k+1)].map(v=>[v[0],v[1],v[2],v[3]-s.s,v[4],v[5],v[6]]);
 delete E[r.a+'>'+r.b];delete E[r.b+'>'+r.a];for(const[a,b,Q]of[[r.a,n,A],[n,r.b,Z]]){const L=Q[Q.length-1][3],o={...r,a,b,ia:a,ib:b,P:Q,L};E[a+'>'+b]={P:Q,L,r:o};E[b+'>'+a]={P:Q.map(v=>[v[0],v[1],v[2],L-v[3],-v[4],-v[5],v[6]]).reverse(),L,r:o};reg(o)}r.dead=1;return n}
/* the closest named road: {r,k: which piece,s: how far along,d: how far off,x,z} */
function snap1(x,z,ok,R){let b=null,bd=1e9;const i0=Math.floor(x/GC),j0=Math.floor(z/GC);for(let q=0;q<=(R||70);q++){for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++){if(Math.max(Math.abs(i),Math.abs(j))!==q)continue;const l=GR.get(gk(i0+i,j0+j));if(l)for(const o of l){const r=RR[Math.floor(o/4096)],k=o%4096;if(r.dead||ok&&!ok(r))continue;const p=r.P[k],e=r.P[k+1],dx=e[0]-p[0],dz=e[2]-p[2],t=cl(((x-p[0])*dx+(z-p[2])*dz)/(dx*dx+dz*dz||1),0,1),d=hyp(x-p[0]-dx*t,z-p[2]-dz*t);if(d<bd){bd=d;b={r,k,t,d,s:p[3]+(e[3]-p[3])*t,x:p[0]+dx*t,z:p[2]+dz*t,y:p[1]+(e[1]-p[1])*t}}}}if(b&&bd<q*GC)break}return b}
/* ---------- the ground ---------- */
const soil=(x,z)=>WORLD.homeSoil(x,z);
/* the nearest bit of road you could be on: [distance from its middle, its height, the road, one end, the other, how far between] */
function road(x,z){const s=snap1(x,z,null,0);if(!s||s.d>s.r.w/2+4)return null;const p=s.r.P[s.k],q=s.r.P[s.k+1];return[s.d,s.y,s.r,p,q,s.t]}
const onRoad=(x,z)=>{const q=road(x,z);return!!q&&q[0]<q[2].w/2};
/* flat things people and cars go on that aren't the ground: quays, slipways, decks. [x0,z0,x1,z1,y] */
const PLAT=[],PL=new Map();
function plat(x0,z0,x1,z1,y){const p=[x0,z0,x1,z1,y];PLAT.push(p);for(let i=Math.floor(x0/24);i<=Math.floor(x1/24);i++)for(let j=Math.floor(z0/24);j<=Math.floor(z1/24);j++){const k=gk(i,j);let a=PL.get(k);if(!a)PL.set(k,a=[]);a.push(p)}}
plat(472,-26,712,-19,GY);plat(472,59,712,66,GY);plat(698,84,713,308,GY+.02);plat(866,466,879.4,566,.62);
function ground(x,z){const pl=PL.get(gk(Math.floor(x/24),Math.floor(z/24)));if(pl)for(const p of pl)if(x>=p[0]&&x<=p[2]&&z>=p[1]&&z<=p[3])return p[4];const q=road(x,z);if(q&&q[2].hand){const h=soil(x,z),w=q[2].w/2,br=q[3][6]&&q[4][6];if(q[0]<w+.3)return q[1];if(q[0]<w+3.2&&!br)return mix(q[1],Math.max(h,q[1]-1.6),(q[0]-w-.3)/2.9)}return WORLD.homeGround(x,z)}
const inLake=(x,z)=>x<HOME.DAM.x+4&&hyp((x-HOME.LAKE.x)/HOME.LAKE.a,(z-HOME.LAKE.z)/HOME.LAKE.b)<1.2;
const level=(x,z)=>z===undefined?(x<HOME.DAM.x+4?HOME.LAKE.y:SEA):inLake(x,z)?HOME.LAKE.y:Math.max(SEA,WORLD.homeWater(x,z));
const depth=(x,z)=>{if(!out(x,z))return z>TOWN.RIV.z0&&z<TOWN.RIV.z1?3.8:0;const h=soil(x,z);return h===null?0:Math.max(0,level(x,z)-h)};
const slope=(x,z)=>{const a=soil(x-3,z),b=soil(x+3,z),c=soil(x,z-3),d=soil(x,z+3);return[(b-a)/6,(d-c)/6]};
/* which place you're in or near, and otherwise which part of town, or which bit of country */
const PART=[['The Sands',(x,z)=>x>440&&x<1100&&z>-460&&z<-40],['Harbour mouth',(x,z)=>x>440&&x<1100&&z>=-40&&z<360],['The Lizard',(x,z)=>x>440&&x<1100&&z>=360&&z<640],['Observatory Hill',(x,z)=>x>-5060&&x<-3680&&z>475&&z<1855],['Tern Water',(x,z)=>x<-14800&&Math.abs(z-700)<900],['The Marrows',(x,z)=>x<-11300&&z>-1500&&z<4200],['Vine Hills',(x,z)=>x<-11300&&z>=4200&&z<7600],['Larkfield',(x,z)=>x<-9600&&z>=7600&&z<10800],['The Tops',(x,z)=>x<-10500&&z>=10800],['Pippin Vale',(x,z)=>x<-12200&&z<=-1500&&z>-6000],['Owl Wood',(x,z)=>x<-10600&&z<=-6000&&z>-11000],['Bell Meadow',(x,z)=>x<-7200&&z<=-11000],['The Flats',(x,z)=>z>13200]];
const DIST=[[-1500,-1200,900,'Hilltop'],[600,-3600,1700,'Northsand'],[-700,-6200,1700,'Fairways'],[600,-9500,2100,'Lantern Head'],[-2700,-4600,1600,'Palmers'],[-4600,-8200,2000,'Sorrel Park'],[-7600,-6400,2200,'Hall End'],[-8800,-2300,1900,'Juniper Green'],[-5300,-2600,1600,'Marlow'],[-2100,-1000,1200,'Westgate'],[-3000,800,1300,'Tannery'],[-6500,1900,1700,'Domeside'],[-9400,2100,1700,'Damson Hill'],[-900,1500,1300,'Southway'],[1000,1500,1200,'Harbour South'],[-1500,3500,1600,'Rovers End'],[1700,4300,1700,'Kittiwake'],[-3900,4400,1500,'Copperfields'],[-6800,6300,1800,'Millbrook'],[-9700,6200,1700,'Cinder Lane'],[-3300,7700,1900,'Fallowfield'],[1500,7400,1900,'Bosun Bay'],[3700,7700,1500,'Eelgrass'],[-7000,9200,1900,'Yarrow'],[-600,10500,1900,'Exeter Cross'],[3200,10600,1900,'Marshside']];
function at(x,z){let b=null,bd=1;for(const id in SITE){const p=SITE[id],w=Math.max((Math.abs(x-p.x)-p.a)/14,(Math.abs(z-p.z)-p.b)/14);if(w<bd){bd=w;b=p}}if(b)return{k:'out',n:b.n,id:b.id,s:b};for(const[n,f]of PART)if(f(x,z))return{k:'out',n};if(LAND.on&&LAND.on(Math.floor(x/S),Math.floor((z-OZ)/S))){let n='',d=1e9;for(const q of DIST){const e=hyp(x-q[0],z-q[1])/q[2];if(e<d){d=e;n=q[3]}}return{k:'out',n,sub:1}}return{k:'out',n:'Out of town'}}
function near(x,z){const s=snap1(x,z);return s?{r:s.r,p:s.r.P[s.k],d:s.d,s:s.s,q:s}:{r:RR[0],p:RR[0].P[0],d:1e9,s:0}}
const wood=(x,z)=>{const q=HOME.look(x,z);if(q&&q.m>.5)return[q.tree,'m'];return[WORLD.homeWood(x,z),'m']};
return{HOME,HOLES:HOME.HOLES,plat,PLAT,get done(){return done},SEA,B,LAKE:HOME.LAKE,DAMX:HOME.DAM.x,SITE,ND,RD,RR,E,rc:HOME.rc,rw:HOME.rw,fb:HOME.fb,vn:HOME.vn,hs:HOME.hs,sm,mix,build,soil,road,onRoad,ground,depth,level,slope,at,near,snap1,wood,inCity,cityD:HOME.cityD,mv:HOME.mv,DIST,PART,crop:(x,z)=>WORLD.homeCrop(x,z),weigh:(x,z)=>WORLD.homeWeigh(x,z)}})();
LAND.WORDS={crescent:'Big gates, bigger hedges, every doorbell a camera.',obs:'Two domes and a clear night. The astronomer keeps odd hours.',needle:'The tallest thing for forty miles, and it hums.',camp:'Pines, a fire pit, and an owl with opinions.',clerks:'Nine stones in a ring. Count them twice and you get ten.',golf:'Nine holes, a strict bar, and passwords spoken aloud on every tee.',drive:'One screen, forty cars, and the sound on 87.9.',quarry:'A hole in a hill with a road down it. Very good for going too fast.',vans:'Static caravans, bingo, and the best chips on the cliff.',light:'Lit since 1847 and automatic since 1986. The stairs are still manual.',hall:'A stately home that opens its doors to pay for the roof.',palm:'Iron, glass and ninety degrees, whatever it is doing outside.',chapel:'A small church with a long memory.',mill:'The wheel still turns, and the flour is better for it.',village:'One green, one pub, one shop and no secrets at all.',orchard:'Apples, bees, and a cider press with a queue.',dam:'Holds back a lake and lights up half the city.',boats:'Rowing boats by the hour. Bring them back dry.',vine:'An optimistic vineyard on a hill in the rain.',wind:'Four sails and a view of all of it.',bramble:'Goats, tractors, and somebody called Hetty.',plots:'Allotments behind the estate. Everybody grows too many courgettes.',services:'Fuel, coffee, and people who are halfway to somewhere else.',stadium:'Home of Quarter Rovers, who are due a win.',flat:'It goes round in a circle, and you will leave with a lamp.',skate:'Poured concrete, fresh paint, borrowed music.',field:'Grass runway, a windsock, and planes held together with affection.',fest:'Four stages in a field, and a silent one.',sun:'Eleven thousand panels all looking the same way.',nine:'It is not on the older maps. It is on yours now.',kart:'Two-stroke engines, tyre walls and grudges.',marsh:'Boardwalks, reeds, and birds that see you first.',magnus:'A theme park built by a man who owned a phone company.',dot:'Open since before the road was. Pie.',lido:'Sea water, sunbeds, and a diving board with a history.',parade:'Hotels, palms, a bandstand, and an argument about ice cream.',pier:'Penny falls, a big wheel, and planks you can see the sea through.',beach:'Two hundred metres of sand and one donkey called Kevin.',marina:'Money, floating. Some of it has very poor Wi-Fi.',port:'Boxes in, boxes out, and somebody writing down which.',cove:'A fishing village the sea keeps trying to have back.'};
/* the town's own questions now know the way out of town */
(()=>{const at0=TOWN.at,near0=TOWN.near,out=(x,z)=>!LAND.inCity(x,z);
TOWN.out=out;TOWN.at=(x,z)=>out(x,z)?LAND.at(x,z):at0(x,z);
TOWN.near=(x,z)=>{if(!out(x,z)||!LAND.done)return near0(x,z);const q=LAND.near(x,z);return{st:{n:q.r.n,o:1,r:q.r},n:Math.max(1,Math.round(((q.r.v?q.q.z:q.q.x)+20000)/9)%400),d:q.d}};
TOWN.addr=(x,z)=>{if(out(x,z)){const a=LAND.at(x,z);if(a.id)return a.n}const q=TOWN.near(x,z);return`${q.n} ${q.st.n}`};
const J=TOWN.J,LN=(u,w)=>{const e=LAND.E[u+'>'+w];return e?e.L:Math.abs(J[u].x-J[w].x)+Math.abs(J[u].z-J[w].z)};
TOWN.len=LN;
/* the shortest way from one junction to another: always looking at the most promising one next */
TOWN.route=(a,b,bad)=>{const D=new Map([[a,0]]),pv=new Map(),ok=new Set(),Q=[],h=i=>Math.hypot(J[i].x-J[b].x,J[i].z-J[b].z);const push=(f,i)=>{let k=Q.length;Q.push([f,i]);while(k){const p=k-1>>1;if(Q[p][0]<=Q[k][0])break;[Q[p],Q[k]]=[Q[k],Q[p]];k=p}},pop=()=>{const t=Q[0],l=Q.pop();if(Q.length){Q[0]=l;let k=0;for(;;){let c=k*2+1;if(c>=Q.length)break;if(c+1<Q.length&&Q[c+1][0]<Q[c][0])c++;if(Q[k][0]<=Q[c][0])break;[Q[c],Q[k]]=[Q[k],Q[c]];k=c}}return t};
 push(h(a),a);while(Q.length){const u=pop()[1];if(u===b)break;if(ok.has(u))continue;ok.add(u);for(const w of J[u].e){if(ok.has(w)||bad&&bad(u,w))continue;const d=D.get(u)+LN(u,w);if(!D.has(w)||d<D.get(w)){D.set(w,d);pv.set(w,u);push(d+h(w),w)}}}
 if(a!==b&&!pv.has(b))return[];const o=[b];for(let u=b;u!==a;){u=pv.get(u);o.unshift(u)}return o};
/* the way from anywhere to anywhere, as points on the ground to follow: up the drive, along the road, round the bends */
const thin=P=>{const o=[];P.forEach((p,i)=>{if(i===0||i===P.length-1||i%2===0||P.length<6)o.push([p[0],p[2]])});return o};
function snap(x,z){// -> [{j, len, pts}] : the junctions you could make for, and the points on the way there
 if(out(x,z)&&LAND.done){const s=LAND.snap1(x,z);if(!s)return[];const P=s.r.P,m=[s.x,0,s.z];return[{j:s.r.a,len:s.s,pts:thin([...P.slice(0,s.k+1),m].reverse()),r:s.r,at:s},{j:s.r.b,len:s.r.L-s.s,pts:thin([m,...P.slice(s.k+1)]),r:s.r,at:s}]}
 const n=near0(x,z),s=n.st,ns=s.x!==undefined,c=ns?z:x;let lo=null,hi=null;J.forEach((j,i)=>{if(j.i<0||(ns?TOWN.V[j.i]:TOWN.H[j.j])!==s)return;const v=ns?j.z:j.x;if(v<=c&&(lo===null||v>(ns?J[lo].z:J[lo].x)))lo=i;if(v>=c&&(hi===null||v<(ns?J[hi].z:J[hi].x)))hi=i});const p=ns?[s.x,Math.max(s.a,Math.min(s.b,z))]:[Math.max(s.a,Math.min(s.b,x)),s.z],O=[];if(lo!==null&&hi!==null&&lo!==hi&&!J[lo].e.includes(hi)){if(Math.abs(c-(ns?J[lo].z:J[lo].x))<Math.abs(c-(ns?J[hi].z:J[hi].x)))hi=null;else lo=null}for(const i of new Set([lo,hi]))if(i!==null)O.push({j:i,len:Math.hypot(J[i].x-p[0],J[i].z-p[1]),pts:[p,[J[i].x,J[i].z]],st:lo+','+hi});return O}
TOWN.way=(x0,z0,x1,z1)=>{const A=snap(x0,z0),B=snap(x1,z1);if(!A.length||!B.length)return null;
 if(A[0].r&&A[0].r===B[0].r){const a=A[0].at,b=B[0].at,P=A[0].r.P,f=a.s<=b.s,m=(f?P.slice(a.k+1,b.k+1):P.slice(b.k+1,a.k+1).reverse()).map(p=>[p[0],p[2]]);return[[a.x,a.z],...m,[b.x,b.z]]}
 if(A[0].st&&A[0].st===B[0].st)return[A[0].pts[0],B[0].pts[0]];
 let best=null;for(const a of A)for(const b of B){const R=TOWN.route(a.j,b.j);if(!R.length)continue;let l=a.len+b.len;for(let i=1;i<R.length;i++)l+=LN(R[i-1],R[i]);if(!best||l<best[0])best=[l,a,b,R]}if(!best)return null;const[,a,b,R]=best,o=[...a.pts];for(let i=1;i<R.length;i++){const e=LAND.E[R[i-1]+'>'+R[i]];if(e)o.push(...thin(e.P));else o.push([J[R[i]].x,J[R[i]].z])}o.push(...b.pts.slice().reverse());const w=o.filter((p,i)=>!i||Math.hypot(p[0]-o[i-1][0],p[1]-o[i-1][1])>.5);w.len=best[0];return w}})();
