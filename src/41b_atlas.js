/* ============ THE WORLD: ASKING ABOUT IT ============
   Unpacks 41_atlas.js and answers questions: whose land is this, what is the nearest town, which railways pass here, which river. Pure, like
   40_globe.js, and written as a function for the same reason. Kilometres throughout. */
function atlasOf(GLOBE,D){
const G=GLOBE,{cl,h01,rngOf,dist,dX,wrap}=G;
const CW=1000,CH=395,S=G.R0/4000,CS=S*4,ZT=-1580/2*S;
const A={GROUPS:D.groups,CONTS:{},COUNTRY:[],CITY:[],RIVER:[],ROUTE:[],AIR:[],HARB:[],LANE:[],DISC:[],home:null};D.conts.forEach(c=>A.CONTS[c[0]]={id:c[0],n:c[1],d:c[2]});
const RANKS=['Cellar','Scullery','Hall','Parlour','Landing','Gallery','Study','Terrace','Belvedere','Spire'];A.RANKS=RANKS;
/* ---------- squares ---------- */
/* things that lie along a line or at a point, by the 64 km square they touch */
const Q=64,QN=Math.ceil(G.R0/Q),qk=(i,j)=>((i%QN)+QN)%QN+j*1024+200000;
class Bag{constructor(){this.m=new Map()}put(k,v){const a=this.m.get(k);if(a){if(a[a.length-1]!==v)a.push(v)}else this.m.set(k,[v])}
 pt(x,z,v){this.put(qk(Math.floor(wrap(x)/Q),Math.floor(z/Q)),v)}
 line(x0,z0,x1,z1,v){const l=Math.hypot(x1-x0,z1-z0),n=Math.ceil(l/24)+1;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;this.pt(x,z,v)}}
 near(x,z,r){const o=[],s=new Set(),n=Math.ceil(r/Q),i0=Math.floor(wrap(x)/Q),j0=Math.floor(z/Q);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const a=this.m.get(qk(i0+i,j0+j));if(a)for(const v of a)if(!s.has(v)){s.add(v);o.push(v)}}return o}}
const bC=new Bag(),bR=new Bag(),bT=new Bag(),bA=new Bag(),bH=new Bag();
let own=null;
function read(b){let p=0;const vi=()=>{let u=0,m=1,c;do{c=b[p++];u+=(c&127)*m;m*=128}while(c&128);return u%2?-(u+1)/2:u/2};
 own=new Int16Array(CW*CH);{let k=0;for(;;){const v=vi();if(v===-9)break;const n=vi();own.fill(v,k,k+n);k+=n}}
 {let n=vi();while(n-->0){const c=vi();A.DISC.push({c,x:vi()/20,z:vi()/20,r:vi()/20})}}
 D.groups.forEach((g,gi)=>g.names.forEach(n=>A.COUNTRY.push({i:A.COUNTRY.length,n,g:gi,G:g,c:g.c,pop:D.pop[A.COUNTRY.length]*1e4,ci:[],cap:null,air:[]})));
 const nm=D.names.split('|');let n=vi(),x=0,z=0;for(let i=0;i<n;i++){x+=vi();z+=vi();const p2=vi(),f=vi(),c=A.COUNTRY[f>>2],m={i,n:nm[i],x:x/20,z:z/20,p:Math.round(Math.pow(2,p2/16)),c:f>>2,cap:f&1,home:(f>>1)&1,C:c,rt:[],air:null};m.r=cityR(m);A.CITY.push(m);c.ci.push(m);if(m.cap)c.cap=m;if(m.home)A.home=m;bC.pt(m.x,m.z,m)}
 for(const c of A.COUNTRY)c.ci.sort((a,b)=>b.p-a.p);
 n=vi();for(let i=0;i<n;i++){const k=vi(),P=[];let x0=0,z0=0,l=0,q=0;for(let e=0;e<k;e++){x0+=vi();z0+=vi();l+=vi();q+=vi();P.push([x0/4,z0/4,l*4,q])}const r={i,P};A.RIVER.push(r);for(let e=0;e<P.length-1;e++)bR.line(P[e][0],P[e][1],P[e+1][0],P[e+1][1],r)}
 n=vi();let li=0;for(let i=0;i<n;i++){li+=vi();const a=A.CITY[li],b2=A.CITY[li+vi()],f=vi(),k=vi(),P=[[a.x,a.z]];let x0=Math.round(a.x*4),z0=Math.round(a.z*4);for(let e=0;e<k;e++){x0+=vi();z0+=vi();P.push([x0/4,z0/4])}const lx=P[P.length-1][0];P.push([lx+dX(b2.x-lx),b2.z]);let len=0;for(let e=1;e<P.length;e++)len+=Math.hypot(P[e][0]-P[e-1][0],P[e][1]-P[e-1][1]);const r={i,a,b:b2,f,rail:(f>>1)&1,fast:(f>>2)&1,P,len};A.ROUTE.push(r);a.rt.push(r);b2.rt.push(r);for(let e=0;e<P.length-1;e++)bT.line(P[e][0],P[e][1],P[e+1][0],P[e+1][1],r)}
 n=vi();for(let i=0;i<n;i++){const c=A.CITY[vi()],a={i,c,x:c.x+vi()/50,z:0,k:D.codes.slice(i*3,i*3+3)};a.z=c.z+vi()/50;a.s=vi();a.h=vi()*10;/* where there turned out to be room for it */if(D.fields){const q=(D.fl||(D.fl=D.fields.split(' ')))[i].split('.').map(v=>parseInt(v,36));a.x=c.x+(q[0]-2000)/20;a.z=c.z+(q[1]-2000)/20;a.h=q[2]*5;a.s=q[3]}a.C=c.C;A.AIR.push(a);if(!c.air)c.air=a;c.C.air.push(a);bA.pt(a.x,a.z,a)}
 for(const c of A.COUNTRY)look(c);return A}
/* harbours, and the lanes between them: k 0 a few hours, 1 overnight, 2 an ocean. P: the way there, from just outside one harbour to just outside the other */
function seas(b){let p=0;const vi=()=>{let u=0,m=1,c;do{c=b[p++];u+=(c&127)*m;m*=128}while(c&128);return u%2?-(u+1)/2:u/2};let n=vi(),li=0;for(let i=0;i<n;i++){li+=vi();const c=A.CITY[li],h={i,c,C:c.C,x:wrap(c.x+vi()/100),z:c.z+vi()/100,h:vi()*5,s:vi(),ln:[]};A.HARB.push(h);if(!c.hb)c.hb=h;bH.pt(h.x,h.z,h)}
 const out=h=>{const t=h.h*Math.PI/180;return[h.x+Math.sin(t)*1.1,h.z-Math.cos(t)*1.1]};n=vi();for(let i=0;i<n;i++){const a=A.HARB[vi()],b2=A.HARB[vi()],k=vi(),m=vi(),e=out(a),P=[e];let x=Math.round(e[0]*4),z=Math.round(e[1]*4);for(let q=0;q<m;q++){x+=vi();z+=vi();P.push([x/4,z/4])}const f=out(b2),lx=P[P.length-1][0];P.push([lx+dX(f[0]-lx),f[1]]);let len=2.2;for(let q=1;q<P.length;q++)len+=Math.hypot(P[q][0]-P[q-1][0],P[q][1]-P[q-1][1]);const l={i,a,b:b2,k,P,len};A.LANE.push(l);a.ln.push(l);b2.ln.push(l)}return A}
A.seas=seas;
/* how far out a city goes, km. A big one is denser as well as wider */
const cityR=m=>.55+Math.sqrt(m.p/3.1416/(2100+2300*Math.min(1,m.p/4e6)))*1.12;
/* ---------- countries ---------- */
/* the rest of a country, from its name and its group: what it's called in full, how strict, its money, its flag */
const HUE=['#8f1d2c','#c8102e','#e2672a','#e9b21e','#2f7d3b','#0b5d4e','#1c7fa6','#1b3f8b','#3a2a6b','#111418','#f4f1ea','#7a1f5c','#5fb0d8','#b8862b'];
function look(c){const g=c.G,r=rngOf('land '+c.n),k=g.gov[r()*g.gov.length|0],gv=D.govs[k];c.gov=k;c.full=gv[0].replace('%',c.n);c.rule=gv[1];c.about=gv[2];{const v=[-1,0,0,0,1][r()*5|0];/* home is alone on the bottom floor */c.rank=c.n==='Tarrow'?0:cl(g.rank+v,1,9)}c.rich=cl(g.rich+(r()-.5)*.14,.08,1);c.left=g.cars==='L';
 const strict={o:.95,u:.85,t:.8,m:.7,k:.4,r:.35,p:.35,f:.3,c:.25,d:.1}[k];c.strict=cl(strict+(r()-.5)*.25,0,1);
 const base=({bryt:'crown florin',gall:'franc livre',mand:'yuan',tev:'mark thaler',sino:'yuan',span:'peso real',slav:'zloty koruna',port:'escudo real',ital:'lira ducat',iber:'peseta escudo',hima:'rupee ngultrum',cari:'dollar gourde',aust:'dollar',arab:'dinar rial dirham',yoru:'naira cedi',viet:'dong kip',turk:'lira',thai:'baht',swah:'shilling',suom:'markka',sind:'rupee',queb:'dollar piastre',poly:'pa’anga tala',pers:'rial toman',nuna:'krone',norr:'krona krone',niho:'yen',ngun:'rand lilangeni',mong:'tugrik',mexi:'peso',maor:'dollar',mala:'ringgit',kore:'won',java:'rupiah',horn:'birr',hind:'rupee',hell:'drachma',fili:'peso',drav:'rupee',dene:'dollar',cong:'franc',beng:'taka',bant:'kwacha shilling',balt:'lats litas',andi:'sol boliviano',amaz:'real guarani',abor:'dollar',amer:'dollar'}[g.cul]||'mark').split(' ');const adj=c.n.replace(/[aeiou]+$/,'').slice(0,7);
 c.cur=c.n==='Tarrow'?{n:'pound',s:'£',per:1}:{n:adj.replace(/[^A-Za-zÀ-ÿ]/g,'')+(/[bcdfghjklmnprstvz]$/.test(adj)?'ian':'n')+' '+base[g.n.length%base.length],s:'',per:Math.exp((r()-.35)*5*(1.25-c.rich))*(.8+r())};c.cur.s=c.cur.s||c.n.replace(/[^A-Za-z]/g,'').slice(0,2).toUpperCase()+c.cur.n.split(' ').pop()[0].toUpperCase();
 c.dial=20+((c.i*37)%970);const w=c.n.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');let t=w[0]+(w[r()*2+1|0]||w[1]);const az=()=>String.fromCharCode(97+r()*26|0);for(let q=2;look.t.has(t);q++)t=q<w.length?w[0]+w[q]:q<40?w[0]+az():az()+az();look.t.add(t);c.tld=t;
 const h=[];while(h.length<3){const v=HUE[r()*HUE.length|0];if(!h.includes(v))h.push(v)}c.flag={k:['h3','v3','h2','v2','cross','nordic','canton','disc','saltire','tri','h5','bend','plain'][r()*13|0],h,e:['','','star','disc','sun','moon','tree','key','anchor','bird'][r()*10|0]};
 c.plug=1+(r()*9|0);c.hours=Math.round(dX((c.cap||c.ci[0]||{x:0}).x-G.HOME.X)/(G.R0/24)*2)/2}
look.t=new Set();
/* whose land it is. The line wanders because every square's middle has been nudged */
/* the tiny ones first: they are circles on somebody else's land */
A.country=(X,Z)=>{X=wrap(X);for(const d of A.DISC)if(Math.abs(Z-d.z)<d.r*1.3){const e=Math.abs(dX(X-d.x));if(e<d.r*1.3&&Math.hypot(e,Z-d.z)*(1+.22*G.gn(X/d.r*1.4,Z/d.r*1.4,99))<d.r)return A.COUNTRY[d.c]}const wx=X+G.gn(X/21,Z/21,95)*5+G.gn(X/6,Z/6,96)*1.6,wz=Z+G.gn(X/21,Z/21,97)*5+G.gn(X/6,Z/6,98)*1.6,i=Math.floor(wx/CS),j=Math.floor((wz-ZT)/CS);let b=-1,bd=1e9;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const y=j+q;if(y<0||y>=CH)continue;const a=((i+p)%CW+CW)%CW,w=own[y*CW+a];if(w<0)continue;const d=(i+p+.5+(h01(a,y,91)-.5)*.8)*CS-wx,e=ZT+(j+q+.5+(h01(a,y,92)-.5)*.8)*CS-wz,f=d*d+e*e;if(f<bd){bd=f;b=w}}return b<0?null:A.COUNTRY[b]};
A.cities=(X,Z,r)=>bC.near(X,Z,r).filter(c=>dist(X,Z,c.x,c.z)<r);A.airports=(X,Z,r)=>bA.near(X,Z,r).filter(c=>dist(X,Z,c.x,c.z)<r);A.harbours=(X,Z,r)=>bH.near(X,Z,r).filter(c=>dist(X,Z,c.x,c.z)<r);A.rivers=(X,Z,r)=>bR.near(X,Z,r);A.routes=(X,Z,r)=>bT.near(X,Z,r);
/* the city whose streets you are in, or null */
A.cityAt=(X,Z)=>{let b=null,bd=1;for(const c of bC.near(X,Z,32)){const d=dist(X,Z,c.x,c.z)/c.r;if(d<bd){bd=d;b=c}}return b};
A.nearest=(X,Z,min)=>{for(let r=80;r<9000;r*=2){let b=null,bd=1e9;for(const c of A.cities(X,Z,r))if(!min||c.p>=min){const d=dist(X,Z,c.x,c.z);if(d<bd){bd=d;b=c}}if(b)return b}return null};
A.byName=n=>A.CITY.find(c=>c.n===n);
/* ---------- made-up names, in the manner of a place ---------- */
A.word=(r,cul)=>{const C=D.cul[cul]||D.cul.bryt,a=C.a.split(' ').filter(Boolean),b=cul==='viet'?C.b.trim().split(/ +/).map(s=>' '+s):C.b.split(' ').filter(Boolean);for(let t=0;t<40;t++){const p=a[r()*a.length|0],s=b[r()*b.length|0];let w=p.endsWith('-')?p+s[0].toUpperCase()+s.slice(1):p+s;w=w.replace(/(.)\1\1/g,'$1$1');if(w.length>3&&w.length<12&&!/[bcdfghjklmnpqrstvwxz]{5}/i.test(w))return w}return a[0]+b[0]};
A.read=read;return A}
/* unpacking is not instant, so it's done once, while the title is up or before the first question */
let ATLAS=null;
const WORLDDATA={p:null,bytes:s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u},inflate:async u=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),
 load(){return this.p||(this.p=(async()=>{const[s,n,w]=await Promise.all([ATLASD.shapes,ATLASD.nums,ATLASD.seas].map(q=>this.inflate(this.bytes(q))));this.shapes=s;this.nums=n;this.sea=w;GLOBE.load(GLOBE.unpack(s));ATLAS=atlasOf(GLOBE,ATLASD).read(n);ATLAS.seas(w);return ATLAS})())}};
