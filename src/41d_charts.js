/* ============ SEA CHARTS ============
   How to get from one bit of water to another without hitting anything. Out at sea it looks at squares 20 km wide; near land, squares of one.
   tools/planet/seas.js uses it to lay the shipping lanes, and the game uses it when you ask your own boat to find the way.
   Pure, like the rest of the geography. Kilometres. */
function chartsOf(GLOBE){
const G=GLOBE,{dX,wrap,cl}=G,hyp=Math.hypot,B=20.015,BW=Math.round(G.R0/B),Z0=-9000,BH=900,sea=new Uint8Array(BW*BH),o={};
/* 1 open water, 2 not. Worked out the first time anybody asks */
const open=(i,j)=>{i=((i%BW)+BW)%BW;if(j<0||j>=BH)return false;const k=j*BW+i;if(!sea[k]){G.macro((i+.5)*B,Z0+(j+.5)*B,o);sea[k]=o.f<-9?1:2}return sea[k]===1};
const deep=(X,Z,d)=>G.height(wrap(X),Z,150)<-(d||4);
/* can you sail straight from p to q? w: how much room to leave on either side */
const clear=(p,q,w)=>{const dx=q[0]-p[0],dz=q[1]-p[1],l=hyp(dx,dz);if(l<.05)return true;const nx=-dz/l,nz=dx/l,st=l>400?4:l>60?1.4:.45,n=Math.ceil(l/st),W=w===undefined?.7:w;for(let i=1;i<n;i++){const t=i/n,x=p[0]+dx*t,z=p[1]+dz*t,e=W*Math.min(1,Math.min(i,n-i)*st/4+.12);if(!deep(x,z))return false;if(e>.2&&(!deep(x+nx*e,z+nz*e)||!deep(x-nx*e,z-nz*e)))return false}return true};
function heap(){const K=[],V=[];return{get n(){return K.length},push(k,v){let i=K.length;K.push(k);V.push(v);while(i){const p=i-1>>1;if(K[p]<=k)break;K[i]=K[p];V[i]=V[p];i=p}K[i]=k;V[i]=v},pop(){const v=V[0],k=K.pop(),w=V.pop(),n=K.length;if(n){let i=0;for(;;){let c=i*2+1;if(c>=n)break;if(c+1<n&&K[c+1]<K[c])c++;if(K[c]>=k)break;K[i]=K[c];V[i]=V[c];i=c}K[i]=k;V[i]=w}return v}}}
const D8=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
/* out of a harbour a kilometre at a time, until there are a few ways into the open sea, or (to) until it has got to another harbour */
const R=88,N=R*2+1;
function local(X,Z,to,want){const D=new Float32Array(N*N).fill(1e9),P=new Int32Array(N*N).fill(-1),S=new Uint8Array(N*N),H=heap(),c0=R*N+R,out=[],seen=new Set(),at=k=>[X+k%N-R,Z+Math.floor(k/N)-R];let tk=-1;if(to){const a=Math.round(dX(to[0]-X)),b=Math.round(to[1]-Z);if(Math.abs(a)>=R||Math.abs(b)>=R)return null;tk=(b+R)*N+a+R}const tx=to?tk%N:0,ty=to?Math.floor(tk/N):0,est=to?m=>{const a=Math.abs(m%N-tx),b=Math.abs(Math.floor(m/N)-ty);return Math.max(a,b)+.414*Math.min(a,b)}:()=>0;D[c0]=0;H.push(est(c0),c0);const W=new Float32Array(N*N);let n=0;
 const path=k=>{const L=[];while(k>=0){L.push(at(k));k=P[k]}return L.reverse()};
 const cost=k=>{if(W[k])return W[k];const p=at(k),h=G.height(wrap(p[0]),p[1],220);return W[k]=k===c0||k===tk?1:h>-4?1e6:h>-14?2.2:h>-40?1.25:1};
 while(H.n&&n++<(to?4200:14000)){const k=H.pop();if(S[k])continue;S[k]=1;if(k===tk)break;const i=k%N,j=(k-i)/N;if(!to){const p=at(k),a=Math.floor(wrap(p[0])/B),b=Math.floor((p[1]-Z0)/B),q=b*BW+a;if(!seen.has(q)&&open(a,b)&&Math.abs(dX(p[0]-(a+.5)*B))<1.01&&Math.abs(p[1]-(Z0+(b+.5)*B))<1.01){seen.add(q);out.push({q,d:D[k],L:path(k)});if(out.length>=(want||7))break}}
  for(const[a,b,w]of D8){const x=i+a,y=j+b;if(x<0||y<0||x>=N||y>=N)continue;const m=y*N+x;if(S[m])continue;const c=cost(m);if(c>1e5)continue;const d=D[k]+w*c;if(d<D[m]){D[m]=d;P[m]=k;H.push(d+est(m),m)}}}
 return to?S[tk]?path(tk):null:{out,n}}
/* across the open sea. A, B: what local() found at either end */
function over(A,E,lim){const g=new Map(),P=new Map(),H=heap(),done=new Set(),goal=new Map();for(const q of E.out)goal.set(q.q,q);if(!A.out.length||!goal.size)return null;const t=E.out[0].q,tx=t%BW,tz=Math.floor(t/BW),est=q=>{let a=Math.abs(q%BW-tx);a=Math.min(a,BW-a);const b=Math.abs(Math.floor(q/BW)-tz);return(Math.max(a,b)+.414*Math.min(a,b))*B*.985-160};
 for(const q of A.out){g.set(q.q,q.d);P.set(q.q,-1);H.push(q.d+est(q.q),q.q)}let end=null,best=1e9,n=0;
 while(H.n&&n++<(lim||700000)){const q=H.pop();if(done.has(q))continue;done.add(q);const d=g.get(q);if(d>best)break;const e=goal.get(q);if(e&&d+e.d<best){best=d+e.d;end=q;if(done.size>1&&E.out.every(x=>done.has(x.q)))break}
  const i=q%BW,j=Math.floor(q/BW),ice=Math.abs(Z0+(j+.5)*B)>7700?1.8:1;for(const[a,b,w]of D8){const x=((i+a)%BW+BW)%BW,y=j+b;if(y<0||y>=BH)continue;const m=y*BW+x;if(done.has(m)||!open(x,y))continue;if(a&&b&&!(open(i+a,j)&&open(i,j+b)))continue;const c=d+w*B*ice;if(c<(g.get(m)??1e12)){g.set(m,c);P.set(m,q);H.push(c+est(m),m)}}}
 if(end===null)return null;const L=[];let q=end;while(q!==-1){L.push(q);q=P.get(q)}L.reverse();const s=A.out.find(x=>x.q===L[0]),e=goal.get(end),a=s.L,z=e.L.slice().reverse(),M=[...a];let lx=a[a.length-1][0];for(const c of L){const x=(c%BW+.5)*B;lx+=dX(x-lx);M.push([lx,Z0+(Math.floor(c/BW)+.5)*B])}for(const p of z){lx+=dX(p[0]-lx);M.push([lx,p[1]])}return M}
/* pull the string tight */
function taut(P,w){const o=[P[0]];let i=0;while(i<P.length-1){let k=1,j=Math.min(P.length-1,i+1);/* doubling out, then halving back */while(i+k*2<P.length&&clear(P[i],P[i+k*2],w))k*=2;let lo=i+k,hi=Math.min(P.length-1,i+k*2);while(hi-lo>0){const m=lo+hi+1>>1;if(clear(P[i],P[m],w))lo=m;else hi=m-1}j=Math.max(i+1,lo);o.push(P[j]);i=j}return o}
const len=P=>{let l=0;for(let i=1;i<P.length;i++)l+=hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return l};
/* from here to there: a list of points that never jumps at the edge of the map, or null. a, b can be the results of local() from before */
function route(p,q,a,b,rough){const d=G.dist(p[0],p[1],q[0],q[1]),e=[p[0]+dX(q[0]-p[0]),q[1]];let L=null;if(d<2.5)return[p,e];if(d<84){L=local(p[0],p[1],q);if(L&&len(L)>d*2.4&&d>30)L=null}if(!L){a=a||local(p[0],p[1]);b=b||local(q[0],q[1]);L=over(a,b,rough?3000+d*8:0)}if(!L)return null;if(rough)return L;L[0]=p;const n=L[L.length-1];L[L.length-1]=[n[0]+dX(q[0]-n[0]),q[1]];let T=taut(taut(L),.7);T=taut(T.slice().reverse()).reverse();return T}
return{route,local,over,taut,clear,deep,open,len,B,BW}}
