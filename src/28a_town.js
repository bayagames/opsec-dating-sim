/* ============ THE MAP OF THE CITY ============
   Metres, x east and z south, like the rest of the world. Only facts live here (streets, districts, the places with a
   door you can go through); 33_city.js builds what you see from it, and the network, the shops, the police and the
   people all look places up here. The same Linden Street, station, offices and hotel as the story, now joined up. */
const TOWN=(()=>{
/* streets: v = runs north-south at x, h = runs east-west at z. w = carriageway. Pavements are PV wide either side */
const PV=3.5;
const V=[{n:'Orchard Way',x:-460,w:14,a:-340,b:370,ln:2},{n:'Hill Road',x:-300,w:10,a:-340,b:370,br:1},{n:'Station Road',x:-180,w:12,a:-340,b:70,br:1},{n:'Mill Lane',x:-60,w:9,a:-340,b:370},{n:'Central Avenue',x:60,w:15,a:-340,b:370,br:1,ln:2},{n:'Guildhall Street',x:180,w:10,a:-340,b:370},{n:'Exchange Road',x:300,w:12,a:-340,b:370,br:1},{n:'Dock Road',x:460,w:14,a:-340,b:370,ln:2}];
const H=[{n:'Ridgeway',z:-340,w:14,a:-460,b:460,ln:2},{n:'Linden Street',z:-230,w:9,a:-460,b:460,trees:1},{n:'High Street',z:-130,w:12,a:-460,b:460},{n:'North Embankment',z:-30,w:10,a:-460,b:460},{n:'South Embankment',z:70,w:10,a:-460,b:460},{n:'Viaduct Street',z:170,w:12,a:-460,b:460},{n:'Foundry Road',z:270,w:10,a:-460,b:460},{n:'Southway',z:370,w:14,a:-460,b:460,ln:2}];
/* the river runs between the embankments; only streets marked br cross it */
const RIV={z0:-19,z1:59,y:-4.2},RAIL={z0:144,z1:156,y:7.2};
const segV=v=>v.br?[[v.a,v.b]]:v.b<=70?[[v.a,Math.min(v.b,-30)]]:[[v.a,-30],[70,v.b]];
const X=V.map(v=>v.x),Z=H.map(h=>h.z);
/* blocks: the ground between streets. c 0-6 west to east, r 0-2 north of the river, 4-6 south (3 is the river) */
const line=(q,s)=>q.w/2+PV;
const block=(c,r)=>{const a=V[c],b=V[c+1],t=H[r],u=H[r+1];return{c,r,x0:a.x+line(a),x1:b.x-line(b),z0:t.z+line(t),z1:u.z-line(u)}};
const KIND={ '0,0':'villa','1,0':'villa','2,0':'uni','3,0':'uni','4,0':'con','5,0':'con','6,0':'tech','0,1':'villa','1,1':'linden','2,1':'linden','3,1':'square','4,1':'city','5,1':'city','6,1':'retail','0,2':'park','1,2':'park','2,2':'civic','3,2':'shops','4,2':'shops','5,2':'city','6,2':'mansion',
 '0,4':'flats','1,4':'station','2,4':'station','3,4':'museum','4,4':'loft','5,4':'dock','6,4':'dock','0,5':'estate','1,5':'estate','2,5':'terrace','3,5':'terrace','4,5':'works','5,5':'works','6,5':'dock','0,6':'estate','1,6':'field','2,6':'terrace','3,6':'terrace','4,6':'works','5,6':'grid','6,6':'scrap'};
const DN={villa:'Hilltop',uni:'University',con:'Conference Quarter',tech:'Ridge Park',linden:'Linden',square:'Old Town',city:'Exchange',retail:'Eastgate',park:'Brannock Park',civic:'Old Town',shops:'High Street',mansion:'Eastgate',flats:'Westbank',station:'Central Station',museum:'Southbank',loft:'Southbank',dock:'The Docks',estate:'Southfield Estate',terrace:'Foundry',works:'Foundry Works',field:'Southfield',grid:'Foundry Works',scrap:'The Docks'};
const blocks=[];for(let r=0;r<7;r++)if(r!==3)for(let c=0;c<7;c++)blocks.push({...block(c,r),k:KIND[c+','+r]});
/* ---- places with a door. [x0,z0,x1,z1], f = the side the door is on, fl = floors, in = which inside it has ---- */
const P=Object.create(null);const pl=(id,n,r,f,o)=>{const[x0,z0,x1,z1]=r;P[id]={id,n,x0,z0,x1,z1,f,fl:1,x:(x0+x1)/2,z:(z0+z1)/2,...o};const p=P[id];p.dx=f==='e'?x1:f==='w'?x0:(o&&o.dx!==undefined?o.dx:p.x);p.dz=f==='s'?z1:f==='n'?z0:(o&&o.dz!==undefined?o.dz:p.z);p.nx=f==='e'?1:f==='w'?-1:0;p.nz=f==='s'?1:f==='n'?-1:0;return p};
/* Linden */
pl('proof','Proof',[-141,-222,-127,-206],'n',{fl:3,in:'bakery',k:'shop',icon:'bread',open:[7,18],d:'Bakery. The best sourdough on the street, and a guest Wi-Fi nobody has looked at since 2019.'});
pl('home0','Flat 1A, above Proof',[-127,-222,-120,-206],'n',{fl:3,in:'flat',k:'home',icon:'home',d:'Yours. Rent is due every Friday.'});
pl('cafe','Tern Coffee',[-112,-222,-97,-207],'n',{fl:3,in:'cafe',k:'shop',icon:'cup',open:[7,20],d:'Coffee, plugs, open Wi-Fi. Everyone on it can hear everyone else.'});
pl('pawn','Second Chance',[-92,-222,-82,-207],'n',{fl:3,in:'pawn',k:'shop',icon:'tag',open:[9,19],d:'Buys things. Asks very few questions about them.'});
pl('volt','Volt',[-152,-158,-130,-139.5],'s',{fl:2,in:'volt',k:'shop',icon:'chip',open:[9,20],d:'Computers, parts, phones, radios.'});
pl('caps','Caps Lock',[-122,-156,-107,-139.5],'s',{fl:3,in:'netcafe',k:'shop',icon:'screen',open:[0,24],d:'Internet café, open all night. £3 an hour, no names. There is a camera over the door.'});
pl('keystone','Keystone Lettings',[-102,-154,-90,-139.5],'s',{fl:3,in:'agency',k:'shop',icon:'key',open:[9,18],d:'Flats, lofts, lock-ups. Rent or buy.'});
/* Old Town */
pl('packet','The Packet Inn',[-51.5,-196,-34,-180],'e',{fl:3,in:'pub',k:'shop',icon:'glass',open:[12,24],d:'Pub on the square. The people from the con drink here now.'});
pl('police','Quarter Constabulary',[-170.5,-120.5,-112,-76],'n',{fl:3,in:'police',k:'civic',icon:'badge',open:[0,24],dx:-150,d:'Front desk, cells, detectives upstairs, an evidence room and a server room at the back.'});
pl('guild','The Guildhall',[-104,-120.5,-68.5,-84],'n',{fl:3,in:'council',k:'civic',icon:'column',open:[9,17],d:'City council: planning, parking, street cameras and the traffic light control room.'});
/* High Street */
pl('gym','Ironworks',[71,-120.5,96,-96],'n',{fl:2,in:'gym',k:'shop',icon:'weight',open:[6,22],d:'Gym. The turnstile and the changing-room lockers are on the same network as the treadmills.'});
pl('lobster','The Lucky Lobster',[118,-68,170,-38.5],'s',{fl:2,in:'casino',k:'shop',icon:'dice',open:[0,24],d:'Arcade downstairs, cards and slots at the back. The house always wins, unless it has been careless.'});
pl('bright','Brightside Media',[196,-120.5,232,-92],'n',{fl:5,in:'office',k:'firm',icon:'mast',open:[8,19],d:'They run every advertising screen in the city from one room.'});
/* Exchange */
pl('brindle','Brindle & Co',[71,-206,104,-164],'w',{fl:22,in:'lobby',k:'firm',icon:'tower',open:[7,20],d:'Insurance. Your old job: sixteenth floor, beige carpet, a great many passwords to reset.'});
pl('pent','Exchange Heights',[128,-221,162,-192],'n',{fl:26,in:'lobby2',k:'firm',icon:'home',open:[0,24],d:'Flats with a view. The top one is empty.'});
pl('bank','Harbour Mutual',[196,-170,234,-139.5],'s',{fl:6,in:'bank',k:'firm',icon:'bank',open:[9,17],d:'The bank. Cash machines outside, tellers inside, everything that matters downstairs.'});
/* University and the con */
pl('uni','Turing House',[-160,-268,-116,-238.5],'s',{fl:4,in:'uni',k:'civic',icon:'cap',open:[8,22],d:'The computing building of Quarter University.'});
pl('hotel','The Halcyon Hotel',[80,-306,164,-242],'s',{fl:14,in:'hotel',k:'firm',icon:'bed',open:[0,24],d:'Where the con was, last month. There is still a moth sticker in the lobby that nobody can reach.'});
/* Ridge Park and Eastgate */
pl('dc','Tern Hosting',[330,-329.5,392,-288],'n',{fl:2,in:'dc',k:'firm',icon:'rack',open:[0,24],d:'A building full of other people\'s computers. You can rent one.'});
pl('hosp','St Brannock\'s Hospital',[320,-221,436,-196],'n',{fl:5,in:'clinic',k:'civic',icon:'cross',open:[0,24],d:'Where you wake up if it goes badly. Leave its computers alone: people are relying on them.'});
pl('wheel','Wheelhouse',[330,-178,384,-139.5],'s',{fl:1,in:'cars',k:'shop',icon:'car',open:[9,19],d:'Cars, vans, scooters. New ones with an app, old ones with a key.'});
/* south of the river */
pl('station','Central Station',[-288,81,-72,132],'n',{fl:2,in:'station',k:'civic',icon:'train',open:[0,24],dx:-180,d:'Trains, lockers, ticket machines, a lot of people looking at their phones.'});
pl('under','The Undercroft',[-46,145,-26,155],'s',{fl:1,in:'space',k:'shop',icon:'moth',open:[0,24],d:'A hackerspace in a railway arch. Tools you can borrow, people who know things.'});
pl('museum','Maritime Museum',[-22,78.5,48,116],'n',{fl:2,in:'museum',k:'civic',icon:'ship',open:[10,18],d:'Ships in bottles, a gold compass, an alarm system from a company that went bust.'});
pl('loft','Unit 4, Sailmaker\'s Yard',[71,78.5,96,100],'n',{fl:4,in:'loft',k:'home',icon:'home',d:'A loft in an old sail factory. Good floor for a rack of servers.'});
pl('garage','Hob\'s Garage',[71,179.5,102,206],'n',{fl:1,in:'garage',k:'shop',icon:'spanner',open:[8,20],d:'Repairs, resprays, new plates if you know how to ask.'});
pl('north','Northgate Logistics',[196,184,286,250],'n',{fl:2,in:'depot',k:'firm',icon:'box',open:[0,24],d:'Every parcel in the city comes through here at about four in the morning.'});
pl('grid','Harbour Grid',[200,284,240,310],'n',{fl:1,in:'grid',k:'civic',icon:'bolt',open:[0,24],d:'The substation. Street lights for half the city hang off one old controller.'});
pl('breakers','Barnaby\'s Breakers',[318,290,344,310],'w',{fl:1,in:'scrap',k:'shop',icon:'car',open:[8,22],d:'Scrapyard. Buys cars by weight or, if they still run, by discretion.'});
pl('bedsit','Flat 61, Alder Point',[-424,186,-400,210],'s',{fl:14,in:'bedsit',k:'home',icon:'home',d:'A bedsit on the Southfield Estate. Cheap, high up, thin walls.'});
pl('villa','Ridge House',[-424,-300,-392,-276],'s',{fl:2,in:'villa',k:'home',icon:'home',d:'Glass, concrete, a pool. The security system came with an app.'});
pl('lockup','Lock-up 9, Foundry Road',[-168,281,-158,289],'n',{fl:1,in:'lockup',k:'home',icon:'home',d:'A concrete box with a roller door and, for some reason, a three-phase supply.'});
pl('safe','Container 40-117',[392,92,404,95],'s',{fl:1,in:'safe',k:'home',icon:'home',d:'A shipping container that is officially in Rotterdam.'});
/* which street an address is on, and what number */
const near=(x,z)=>{let b=null,d=1e9;for(const v of V)if(z>v.a-10&&z<v.b+10){const q=Math.abs(x-v.x);if(q<d){d=q;b=[v,z-v.a]}}for(const h of H){const q=Math.abs(z-h.z);if(q<d){d=q;b=[h,x-h.a]}}return{st:b[0],n:Math.max(1,Math.round(b[1]/7)*2+(b[0].x!==undefined?+(x>b[0].x):+(z>b[0].z))),d}};
const addr=(x,z)=>{const q=near(x,z);return`${q.n} ${q.st.n}`};
const at=(x,z)=>{if(z>RIV.z0&&z<RIV.z1&&Math.abs(x)<470)return{k:'river',n:'The river'};let q=70,c=null;for(const b of blocks){const d=Math.max(b.x0-x,x-b.x1,b.z0-z,z-b.z1);if(d<=12)return{k:b.k,n:DN[b.k],b};if(d<q){q=d;c=b}}/* a wide road or the bank of the river belongs to whatever it runs along. Past that it's just the city */return c?{k:c.k,n:DN[c.k],b:c}:{k:'edge',n:typeof ATLAS!=='undefined'&&ATLAS&&ATLAS.home?ATLAS.home.n:'Brannock'}};
const place=(x,z,m)=>{for(const k in P){const p=P[k];if(x>p.x0-(m||0)&&x<p.x1+(m||0)&&z>p.z0-(m||0)&&z<p.z1+(m||0))return p}return null};
/* a spot just outside a place's door */
const door=(id,d)=>{const p=P[id];return{x:p.dx+p.nx*(d||1.6),z:p.dz+p.nz*(d||1.6),yaw:Math.atan2(p.nx,p.nz)}};
/* junctions, for routes: every crossing of a v and an h street that both reach */
const J=[],JI=Object.create(null);V.forEach((v,i)=>H.forEach((h,j)=>{if(h.z>=v.a-1&&h.z<=v.b+1&&v.x>=h.a-1&&v.x<=h.b+1){JI[i+','+j]=J.length;J.push({i,j,x:v.x,z:h.z,e:[]})}}));
for(const a of J){const go=(di,dj)=>{const k=JI[(a.i+di)+','+(a.j+dj)];if(k===undefined)return;if(dj&&((a.j===3&&dj===1)||(a.j===4&&dj===-1))&&!V[a.i].br)return;a.e.push(k)};go(1,0);go(-1,0);go(0,1);go(0,-1)}
const jnear=(x,z)=>{let b=0,d=1e9;J.forEach((j,i)=>{const q=(j.x-x)**2+(j.z-z)**2;if(q<d){d=q;b=i}});return b};
/* shortest way between two junctions */
const route=(a,b,bad)=>{const D=J.map(()=>1e9),pv=J.map(()=>-1),Q=new Set([a]);D[a]=0;while(Q.size){let u=-1;for(const q of Q)if(u<0||D[q]<D[u])u=q;Q.delete(u);if(u===b)break;for(const w of J[u].e){if(bad&&bad(u,w))continue;const d=D[u]+Math.abs(J[u].x-J[w].x)+Math.abs(J[u].z-J[w].z);if(d<D[w]){D[w]=d;pv[w]=u;Q.add(w)}}}const o=[];for(let u=b;u>=0;u=pv[u]){o.unshift(u);if(u===a)return o}return[]};
return{PV,V,H,X,Z,RIV,RAIL,segV,blocks,block,KIND,DN,P,near,addr,at,place,door,J,JI,jnear,route,line,W:470,N:-350,S:380}})();
