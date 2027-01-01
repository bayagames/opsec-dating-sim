/* Makes squares of the planet the way the workers do and looks for anything wrong with them.
   A square that throws is a square of nothing at all in the game, with no more said about it than that, so run this after touching any of src/40c to 42k.
   node tools/planet/check.js [seconds] [seed] [part]   (120, 1 and everything; part is towns, big, coast, wires or land, to run them side by side)
   Airports of all five sizes, towns of every style of building, every kind of country, every kind of sight and town landmark, and then anywhere at any size until the time runs out. */
(async()=>{
 const fs=require('fs'),path=require('path'),W=await require('./earth.js')(),{G,A,E,T}=W,secs=+process.argv[2]||120,seed=process.argv[3]||'1',part=process.argv[4],on=k=>!part||part===k,r=G.rngOf('check'+seed),t0=Date.now(),PS=E.PS;
 const surf=new Set([...fs.readFileSync(path.join(__dirname,'../../src/07d_surface.js'),'utf8').matchAll(/^(\w+):\{M:/gm)].map(m=>m[1])),bad=new Map(),slow=[],doors=[0];let n=0;
 const fail=(what,where)=>{const b=bad.get(what);if(b)b.n++;else bad.set(what,{n:1,where})},nan=(a,s)=>{for(let i=0;i<a.length;i+=s||1)if(a[i]!==a[i]||a[i]===Infinity)return true;return false};
 function square(L,X,Z,why){const S=.512*2**L,i=Math.floor(X/S),j=Math.floor(Z/S),at=`${why}, level ${L} at ${X.toFixed(3)},${Z.toFixed(3)}`,t=Date.now();let o;n++;
  try{o=E.square(L,i,j,[])}catch(e){fail(String(e.stack).split('\n').slice(0,3).map(s=>s.trim().replace(/\(eval at.*?\), /,'')).join(' | '),at);return}
  const ms=Date.now()-t;slow.push([ms,at]);if(nan(o.P))fail('NaN in the ground',at);
  /* the square itself, and the small pieces the nearest ones come in */for(const gg of[o.g||{},...(o.sub||[]).map(s=>s[1])])for(const k in gg){const q=gg[k];if(nan(q.p))fail('NaN in '+k,at);if(nan(q.d))fail('NaN in the numbers for '+k,at);const m=/^sf:(\w+)/.exec(k);if(m&&!surf.has(m[1]))fail('no such surface as '+m[1],at);if(q.i instanceof Uint16Array&&q.p.length/3>65536)fail('too many corners in '+k+' for the numbers it is counted with',at)}
  if(L===0&&/ town /.test(why))doors[0]+=(o.door||[]).length;
  for(const d of o.door||[])if(d.slice(0,5).some(v=>typeof v!=='number'||v!==v))fail('a door that is nowhere',at);
  for(const[k,s]of[['box',8],['deck',8],['lamp',4],['tree',7]])if(o[k]&&(o[k].length%s||nan(o[k])))fail('a bad list of '+k,at)}
 const near=(X,Z,why)=>{for(const L of[0,1,2,3])square(L,X,Z,why)};
 /* airports: the hall, the pier, the runway, and the front */
 if(on('towns'))for(let s=1;s<=5;s++){const L=A.AIR.filter(a=>a.s===s);for(let k=0;k<2;k++){const a=L[Math.floor(r()*L.length)],o=T.airport(a),q=o.q;for(const sg of o.halves)for(const[u,w]of[[0,q.Dt*.4],[q.Wt*.32,q.Dt*.4],[-q.Wt*.32,q.Dt*.8],[q.piers[0]||0,q.Dt+q.Dk+q.Lp*.6],[0,-40]]){const h=T.half(o,sg,u,w),M=T.airXZ(o,h[0],h[1]);square(0,M[0],M[1],'airport '+a.k+' size '+s)}near(a.x,a.z,'airport '+a.k+' size '+s)}}
 /* towns, one of each style, big and small */
 const st={};for(const c of A.CITY){const k=(c.C||{}).G?c.C.G.arch:'?';(st[k]=st[k]||[]).push(c)}
 if(on('towns'))for(const k in st)for(let i=0;i<1;i++){const c=st[k][Math.floor(r()*st[k].length)];near(c.x+(r()-.5)*.4*c.r,c.z+(r()-.5)*.4*c.r,k+' town '+c.n);square(0,c.x+(r()-.5)*2*c.r,c.z+(r()-.5)*2*c.r,k+' town edge '+c.n)}
 /* what only big cities have: a landmark, quarters, parks, stations, a river with a walk along it */
 /* the lines between towns: squares along the roads out of big ones, where the pylons are */if(on('wires')||on('land')&&!part){let hit=0;const R=A.ROUTE.filter(q=>q.a.p>2e5&&q.b.p>2e5),t2=Date.now(),w0=T.wires;T.wires=(g,...q)=>{const c=()=>{let k=0;for(const e in g.b)k+=g.b[e].n;return k},b=c();w0(g,...q);if(c()>b)hit++};while(Date.now()-t2<secs*(part?900:120)){const q=R[Math.floor(r()*R.length)],c=r()<.5?q.a:q.b,t=r()*6.283,d=c.r*(1+.25*r());square(r()<.7?0:1,c.x+Math.cos(t)*d,c.z+Math.sin(t)*d,'outside '+c.n)}T.wires=w0;console.log('squares with pylons in:',hit)}
 if(on('big')){const L=A.CITY.filter(c=>c.p>5e5&&c!==A.home),t2=Date.now(),sg=new Set(),qk=new Set();while(Date.now()-t2<secs*(part?900:220)){const c=L[Math.floor(r()*L.length)],P=T.plan(c),at=(u,v,w)=>{const q=T.toW(P,u,v);square(r()<.8?0:1,q[0],q[1],w+' of '+c.n)};if(P.sg&&!sg.has(P.sg.k)&&T.sigAt(P)){sg.add(P.sg.k);const s=T.sigAt(P);at(...T.node(P,s[0]+.5,s[1]+.5),'the '+P.sg.k+' landmark')}for(const q of P.qs||[])if(!qk.has(q.k)){qk.add(q.k);at(q.x,q.z,'the '+q.k+' quarter')}
  const i=Math.floor(r()*9)-4,j=Math.floor(r()*9)-4;if(T.exists(P,i,j))for(let a=-3;a<4;a++){if(!T.exists(P,i+a,j))continue;const o=T.get([P,i+a,j]);if(o.trails){square(0,o.X,o.Z,'a park of '+c.n);break}}
  const m=T.kit.metro(P);if(m){const q=m.S[Math.floor(r()*m.S.length)];square(0,q.X,q.Z,'a station of '+c.n);if(!T.kit.nameOf(c)&&P.sg)fail('a landmark with no name',c.n)}
  const R=E.rivers(c.x-.1,c.z-.1,c.x+.1,c.z+.1,c.r*.4).map(r=>[r,E.nearest(r,c.x,c.z,3)]).find(q=>q[1]&&q[1].w>16&&q[1].d<c.r*600);if(R)square(0,R[0].x[R[1].i],R[0].z[R[1].i],'the river at '+c.n)}}
 /* seafronts: out from the middle of a town until there's sea, and then whatever's been built there */
 if(on('coast')){const L=A.CITY.filter(c=>c.p>3e4&&c!==A.home),t2=Date.now(),K2={};let hit=0;const w0=T.shore;T.shore=(...q)=>{const k=w0(...q);if(k)hit++;return k};while(Date.now()-t2<secs*(part?900:110)){const c=L[Math.floor(r()*L.length)],t=r()*6.283;for(let q=0;q<c.r;q+=.12){const X=c.x+Math.cos(t)*q,Z=c.z+Math.sin(t)*q;if(E.base(X,Z,8,[c])>0)continue;square(r()<.7?0:r()<.5?1:2,X,Z,'the seafront at '+c.n);for(const b of T.frontNear(X,Z,.8)){K2[b.k]=(K2[b.k]||0)+1;if(!b.n||/undefined|NaN/.test(b.n))fail('bad name by the sea',b.n+' '+c.n);if(K2[b.k]<3)square(0,b.X,b.Z,'the '+b.k+' at '+c.n)}break}}T.shore=w0;console.log('squares of seafront:',hit,JSON.stringify(K2))}
 /* every sight, and every kind of country, as it turns up */
 const S=new Set(),K=new Set(),t1=Date.now();let own=0;
 const see=(i,j)=>{let s=null;try{s=T.sight(i,j)}catch(e){fail('sight: '+String(e.stack).split('\n').slice(0,2).join(' | '),i+','+j)}if(!s)return s;if(s.city){own++;if(Math.floor(s.Z/PS)!==j||Math.floor(s.X/PS)!==(i%E.PN+E.PN)%E.PN)fail('a town landmark outside its own square',i+','+j)}
  if(S.has(s.k))return s;S.add(s.k);if(!s.city)square(0,s.X,s.Z,'the '+s.k);else near(s.X,s.Z,'the '+s.k+' in '+s.ct.n);try{const t=T.sightText(s);for(const q of[t.n,t.w,t.t])if(!q||/undefined|NaN|\{|\}/.test(q))fail('bad words for a '+s.k,String(q).slice(0,120))}catch(e){fail('words: '+e.message,s.k)}return s};
 if(on('land'))while(Date.now()-t1<secs*500&&S.size<90){const X=r()*40030,Z=Math.asin((r()*2-1)*.985)/Math.PI*2*10007;if(E.raw(X,Z,900,{})<0)continue;const g=E.land.at(X,Z),k=g&&g.R&&g.R.k;if(k&&!K.has(k)){K.add(k);near(X,Z,k+' country')}see(Math.floor(X/PS),Math.floor(Z/PS));
  const c=A.CITY[Math.floor(r()*A.CITY.length)],i=Math.floor((c.x+(r()-.5)*1.4*c.r)/PS),j=Math.floor((c.z+(r()-.5)*1.4*c.r)/PS);if(T.hosts(i,j).length&&!see(i,j))fail('part of a town with no landmark',c.n+' '+i+','+j)}
 while(Date.now()-t0<secs*1000)square(Math.floor(r()*10),r()*40030,Math.asin((r()*2-1)*.985)/Math.PI*2*10007,'anywhere');
 slow.sort((a,b)=>b[0]-a[0]);console.log(`${n} squares: ${Object.keys(st).length} styles of town, ${K.size} kinds of country, ${S.size} kinds of sight, ${own} town landmarks looked at, ${doors[0]} doors in towns, ${Math.round((Date.now()-t0)/1000)} s`);console.log('slowest: '+slow.slice(0,3).map(q=>q[0]+' ms, '+q[1]).join('; '));
 if(on('towns')&&doors[0]<20)fail('hardly a door in any town',doors[0]+' of them');
 if(!bad.size)console.log('nothing wrong');for(const[k,b]of bad)console.log(`WRONG x${b.n}: ${k}\n   first: ${b.where}`);process.exit(bad.size?1:0)})();
