/* ============ WHOSE BIT OF TOWN THIS IS ============
   A big city is a lot of small ones. 42bb_kit.js says where the quarters are and what stands in the middle; this says so to you, once each, the first
   time you walk in, and puts them on the map and in the list of places a bus or a cab will take you.
     K.ex.q  {'city number:quarter': minute}   the ones you've been in ('s' is the landmark) */
const QUARTER=(()=>{
const W=WORLD,G2=GLOBE,hyp=Math.hypot,cap=s=>s[0].toUpperCase()+s.slice(1),at={},memo=new Map();
const SAY={foreign:'People came here from somewhere else, and brought the somewhere with them',neon:'It does not get dark here. It is not allowed to',grand:'Everybody here has a brass plate',new:'They finished it last week, and the trees are still on sticks',brut:'It won a prize. The people in the prize did not live in it',villa:'The hedges are higher than they need to be',lanes:'No two of these streets have ever agreed on a direction',art:'It used to be a factory. Now it is a gallery, with a factory in it',bazaar:'You are going to buy a lamp. You do not know it yet'};
const on=()=>typeof S!=='undefined'&&S&&S.city&&!S.city.night&&S.inWorld&&W.mode==='world'&&W.T&&W.T.kit&&WD.reg==='world';
/* everything in a city that has a name: {id, n name, w what, X, Z, r km} */
function list(c){let L=memo.get(c.i);if(L)return L;L=[];if(c!==ATLAS.home){const P=W.T.plan(c),K=W.T.kit,w=W.T.sigPos(P);if(w){L.push({id:c.i+':s',n:K.nameOf(c),w:'You can see it from everywhere in '+c.n+', whether you want to or not',X:G2.wrap(w[0]),Z:w[1],r:.24,lm:1})}(P.qs||[]).forEach((q,i)=>{const w=W.T.toW(P,q.x,q.z);L.push({id:c.i+':'+i,n:q.n,w:SAY[q.k],X:G2.wrap(w[0]),Z:w[1],r:q.r,k:q.k})})}if(memo.size>40)memo.clear();memo.set(c.i,L);return L}
const seen=()=>{const e=WANDER&&S.city.ex;return e?e.q||(e.q={}):null};
let t0=3;(W.HK=W.HK||[]).push(dt=>{if((t0-=dt)>0)return;t0=1.1;if(!on()||!W.city||typeof FLY!=='undefined'&&FLY.ride||typeof PLAY!=='undefined'&&PLAY.inn)return;const g=seen();if(!g)return;const X=W.toMap(WD.x,WD.z);for(const q of list(W.city)){if(g[q.id]!==undefined||hyp(G2.dX(q.X-X[0]),q.Z-X[1])>q.r*.9)continue;if($('newplace'))return;g[q.id]=Math.round(CT.t);WANDER.title(q.n,q.w,'',q.lm?0:1);ECO.stat(q.lm?'marks':'quarters');if(q.lm)sfx('discover');PLAY.save();return}});
(W.MARKS=W.MARKS||[]).push((L,big)=>{if(!on()||!W.city)return;const g=seen()||{};for(const q of list(W.city)){if(!big&&!q.lm)continue;const h=W.toHere(q.X,q.Z);L.push({x:h[0],z:h[1],ic:q.lm?'star':'flag',c:q.lm?'#ffd166':g[q.id]!==undefined?'#c8a0ff':'#8a86a0',r:q.lm?1.1:.7})}});
return{list,get seen(){return seen()},here(){if(!on()||!W.city)return null;const X=W.toMap(WD.x,WD.z);return list(W.city).find(q=>hyp(G2.dX(q.X-X[0]),q.Z-X[1])<q.r)||null}}})();
