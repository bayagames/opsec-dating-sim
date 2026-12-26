/* ============ THE MAP ============
   Every map in the game is cut from these: square tiles, 512 dots across, from half a kilometre to a quarter of the way round the planet. A worker
   gives the colour of the ground and the lines (E.chart in 42_earth.js); this draws them, keeps the last few, and fits them together. */
const CHART=(()=>{
const SCOL={homes:'#8f86c8',pier:'#d9a86a',parade:'#e0b890',marina:'#b4a4d8',port:'#9a8fb8',fair:'#c77fd0',stadium:'#c7b36f',store:'#6f8fd0',services:'#a898c8',village:'#b89a86',golf:'#6fae7a',quarry:'#9a90a0',air:'#a8a8b8',solar:'#5a6fb8',festival:'#d08fb0',kart:'#a08fa8',lido:'#7fd0e0'};
const N=512,KM=.512,have=new Map(),MAX=70;let ver=0,live=0;const cl=(x,a,b)=>x<a?a:x>b?b:x,key=(m,i,j)=>m+','+i+','+j;
const BL={pl:'#4a3a80',st:'#4d3c84',gr:'#3f7a5b',ga:'#47507e',di:'#4b3b70'},CR=['#b9acec','#e2d8ff'];
/* what stands round the old town was put there by hand, so it isn't in the generator */
function byHand(x,t,k){if(typeof HOME==='undefined'||t.m>4)return;const X0=(t.i*k-ATLAS.home.x)*1000,Z0=(t.j*k-ATLAS.home.z)*1000,S=k*1000;if(X0>12000||Z0>12000||X0+S<-12000||Z0+S<-12000)return;t.hand=1;const L=LAND,big=Math.max(1,.5*2**t.m);x.save();x.translate(-X0,-Z0);const inn=(a,b,c,d)=>c>X0&&a<X0+S&&d>Z0&&b<Z0+S;
 for(const p of Object.values(L.SITE)){if(p.none||!inn(p.x-p.a,p.z-p.b,p.x+p.a,p.z+p.b))continue;x.fillStyle=SCOL[p.k]||'#6f63a8';x.globalAlpha=.42;x.beginPath();x.roundRect(p.x-p.a,p.z-p.b,p.a*2,p.b*2,Math.min(p.a,p.b)*.4);x.fill();x.globalAlpha=1}
 if(inn(L.LAKE.x-L.LAKE.a,L.LAKE.z-L.LAKE.b,L.LAKE.x+L.LAKE.a,L.LAKE.z+L.LAKE.b)&&L.depth){x.fillStyle='#3a74b8';const st=Math.max(8,4*2**t.m);for(let b=Math.max(Z0,L.LAKE.z-L.LAKE.b*1.1);b<Math.min(Z0+S,L.LAKE.z+L.LAKE.b*1.1);b+=st)for(let a=Math.max(X0,L.LAKE.x-L.LAKE.a*1.1);a<Math.min(X0+S,L.LAKE.x+L.LAKE.a*1.1);a+=st)if(L.depth(a+st/2,b+st/2)>.1)x.fillRect(a,b,st+.7,st+.7)}
 for(const e of[1,0])for(const r of L.RD){x.strokeStyle=e?'#1d1138':r.k==='m'?CR[1]:CR[0];x.lineWidth=((r.k==='m'?9:6.5)+(e?4:0))*Math.max(1,big*.6);x.beginPath();r.P.forEach((p,i)=>i?x.lineTo(p[0],p[2]):x.moveTo(p[0],p[2]));x.stroke()}
 if(t.m<4&&CB.TOP){x.fillStyle='#c9bcf0';for(const p of L.PLAT||[])if(inn(p[0],p[1],p[2],p[3]))x.fillRect(p[0],p[1],p[2]-p[0],p[3]-p[1]);x.fillStyle='#2b1d57';for(const q of CB.TOP){if(!inn(q[0],q[1],q[2],q[3])||q[2]-q[0]>300)continue;const mx=(q[0]+q[2])/2,mz=(q[1]+q[3])/2;if(L.inCity(mx,mz)||q[4]-(L.soil(mx,mz)||0)<2.4)continue;x.fillRect(q[0],q[1],q[2]-q[0],q[3]-q[1])}
  x.fillStyle='#8d7ab8';if(L.PIERMAP)for(const p of L.PIERMAP)x.fillRect(...p)}x.restore()}
function paint(t){const o=t.o,k=KM*2**t.m,S=k*1000,c=t.c||(t.c=document.createElement('canvas'));c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true}),q=document.createElement('canvas');q.width=q.height=o.n;q.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.px.buffer),o.n,o.n),0,0);x.imageSmoothingQuality='high';x.drawImage(q,.5,.5,o.n-1,o.n-1,0,0,N,N);x.scale(N/S,N/S);x.lineJoin=x.lineCap='round';const mn=S/N;
 const line=(P,i,n)=>{x.beginPath();for(let e=0;e<n;e++)e?x.lineTo(P[i+e*2],P[i+e*2+1]):x.moveTo(P[i],P[i+1]);x.stroke()};
 // rivers, then streets and blocks, then roads and rails over them
 const L=o.L,each=(k0,f)=>{for(let i=0;i<L.length;i+=3+L[i+2]*2)if(L[i]===k0)f(L[i+1],i+3,L[i+2])};x.strokeStyle='#3a74b8';each(0,(w,i,n)=>{x.lineWidth=Math.max(w,mn*1.3);line(L,i,n)});
 const quad=(P,i)=>{x.beginPath();x.moveTo(P[i],P[i+1]);x.lineTo(P[i+2],P[i+3]);x.lineTo(P[i+4],P[i+5]);x.lineTo(P[i+6],P[i+7]);x.closePath()};x.fillStyle=x.strokeStyle='#a294d6';x.lineWidth=t.m<2?20:0;for(let i=0;i<o.K.length;i+=8){quad(o.K,i);x.fill();if(t.m<2)x.stroke()}
 const G=['pl','st','gr','ga','di'];for(let i=0;i<o.G.length;i+=9){x.fillStyle=BL[G[o.G[i]]]||BL.pl;quad(o.G,i+1);x.fill()}x.fillStyle='#2b1d57';for(let i=0;i<o.B.length;i+=8){quad(o.B,i);x.fill()}
 for(const e of[1,0])for(const[k0,w0,col]of[[3,1.1,'#8f86c8'],[2,1.5,CR[0]],[1,2.2,CR[1]]]){if(e&&t.m>5)continue;x.strokeStyle=e?'#1d1138':col;each(k0,(w,i,n)=>{x.lineWidth=Math.max(w,mn*w0)+(e?Math.max(3,mn*1.6):0);line(L,i,n)})}
 x.strokeStyle='#1d1138';each(4,(w,i,n)=>{x.lineWidth=Math.max(7,mn*3);line(L,i,n)});x.strokeStyle='#ffd166';x.setLineDash([Math.max(8,mn*5),Math.max(5,mn*4)]);x.lineCap='butt';each(4,(w,i,n)=>{x.lineWidth=Math.max(3,mn*1.6);line(L,i,n)});x.setLineDash([]);byHand(x,t,k);t.v=ver;t.st=2}
function ask(m,i,j,pr){const k=key(m,i,j);let t=have.get(k);if(t){t.at=performance.now();if(t.st===2&&t.hand&&t.v!==ver)paint(t);return t}if(live>5||pr>40)return null;t={m,i,j,st:1,at:performance.now()};have.set(k,t);live++;WORLD.chart(m,i,j).then(o=>{live--;if(!o){t.st=3;setTimeout(()=>have.delete(k),4000);return}t.o=o;paint(t);C.n++;for(const f of C.on)f()});
 if(have.size>MAX){const a=[...have].filter(q=>q[1].st===2).sort((x,y)=>x[1].at-y[1].at);for(const[q]of a.slice(0,have.size-MAX+8))have.delete(q)}return t}
/* draw what's there. x already counts in the region's metres; s: how many dots a metre is; cx,cz the middle, q how far to the edge */
function draw(x,cx,cz,qx,qz,s){if(!WORLD.on)return false;if(typeof CB!=='undefined'&&CB.TOP){const v=CB.TOP.length+(LAND.on?1:0);if(v!==ver)ver=v}const o=WORLD.org(),m=cl(Math.floor(Math.log2(1/Math.max(1e-9,s))+.45),0,9),S=KM*2**m*1000,i0=Math.floor((cx-qx+o[0])/S),i1=Math.floor((cx+qx+o[0])/S),j0=Math.floor((cz-qz+o[1])/S),j1=Math.floor((cz+qz+o[1])/S);let ok=true;const L=[];for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)L.push([i,j,Math.hypot((i+.5)*S-o[0]-cx,(j+.5)*S-o[1]-cz)]);L.sort((a,b)=>a[2]-b[2]);const e=.6/s;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 L.forEach(([i,j],n)=>{const X=i*S-o[0],Z=j*S-o[1],t=ask(m,i,j,n);if(t&&t.st===2){x.drawImage(t.c,X,Z,S+e,S+e);return}ok=false;/* not yet: the piece of a bigger one that covers it, or the smaller ones inside it */
  for(let u=1;u<=9-m;u++){const p=have.get(key(m+u,i>>u,j>>u));if(p&&p.st===2){const w=N/2**u;x.drawImage(p.c,(i-(i>>u<<u))*w,(j-(j>>u<<u))*w,w,w,X,Z,S+e,S+e);p.at=performance.now();return}}
  x.fillStyle='#3a4a6e';x.fillRect(X,Z,S+e,S+e)});
 if(!ok&&m<7){const u=m+2,S2=KM*2**u*1000;ask(u,Math.floor((cx+o[0])/S2),Math.floor((cz+o[1])/S2),0)}return ok}
/* the names of the towns in view: [name, x, z, people] */
function names(cx,cz,r,min){const q=WORLD.toMap(cx,cz);return ATLAS.cities(q[0],q[1],r/1000).filter(c=>c.p>=min).map(c=>{const h=WORLD.toHere(c.x,c.z);return[c.n,h[0],h[1],c.p,c]})}
const C={draw,names,on:[],n:0,have,get ver(){return ver}};return C})();
