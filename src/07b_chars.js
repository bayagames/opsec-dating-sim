/* ============ PEOPLE IN THE 3D WORLD ============ */
/* The figures from 01a_cast.js, rendered into canvases and stood up in the world as cut-outs, at their real heights:
   a sprite is SPM metres tall and covers SPU units of the drawing (484.8 units to the metre). */
const LOWER={ellie:{t:'pants',c:'#3d5a8a',s:'#f4f4f4'},nyx:{t:'skirt',c:'#1a1520',l:'#2a2030',s:'#111',boot:1},ada:{t:'pants',c:'#2a3a5a',s:'#ffffff'},priya:{t:'pants',c:'#2a3040',s:'#1a1a1a'},juno:{t:'skirt',c:'#9b59ff',l:'#ffffff',thigh:1,s:'#ff8fc8'},kit:{t:'pants',c:'#5a5a46',s:'#2a2a2a',boot:1},kitc:{t:'pants',c:'#1c2133',s:'#2bf0ff',boot:1,knee:'#2bf0ff'},rin:{t:'skirt',c:'#c9b6ff',l:'#ff9fd0',thigh:1,s:'#ffffff'},bea:{t:'pants',c:'#17141c',s:'#111'},mira:{t:'long',c:'#17151c',s:'#111'},dave:{t:'shorts',c:'#c9a46a',s:'#ffffff'},davex:{t:'shorts',c:'#c9a46a',s:'#ffffff'},victor:{t:'pants',c:'#2c3140',s:'#0d0d10'},marge:{t:'long',c:'#4a3a5a',s:'#3a2a2a'}};
const SPM=2.2,SPW=.78,SPU=1066.7,SPUW=378.2,SPF=1060;
const spG=(hs,inner)=>`<g transform="translate(${(SPUW/2-100*hs).toFixed(2)} ${(SPF-848*hs).toFixed(2)}) scale(${hs.toFixed(4)})">${inner}</g>`;
function fullSVG(id,x,live){
 return uniq(`<svg viewBox="0 0 ${SPUW} ${SPU}" width="${SPUW}" height="${SPU}" xmlns="http://www.w3.org/2000/svg">${spG(hScale(id),figure(id,x||'n',{full:1,still:!live}))}</svg>`)}
/* the crowd: people made of the same parts, in quieter colours than the cast. Each number is always the same person */
const CROWDN=36,CRW={};
function crowdLook(v){if(CRW[v])return CRW[v];const r=seedR('crowd'+v*7919),pk=a=>a[Math.floor(r()*a.length)];r();
 const male=v%2===1,skin=pk(['#f3d6c2','#ecc9ae','#e2b594','#c9946e','#a8744e','#8a5a40','#6a4430','#f7e2d4']),
  hair=skin<'#a9'?pk(['#1a1412','#241812','#140f12']):pk(['#1a1412','#3a2418','#5a3a22','#7a4a2c','#b08850','#d8c08a','#8a8684','#a0482a','#3a5a8a','#6a3a6a']),
  style=male?pk(['short','buzz','slick','short','curly','fluffy','wavyshort']):pk(['bob','long','ponytail','pixie','wavy','shag','wavyshort','loose','curly','bun','chignon','braid']),
  outfit=pk(['hoodie','hoodie','tee','tee','jacket','blazer','cardigan','hoodie','varsity','coat','tee']),
  oc=pk(['#4a5060','#5a5a52','#3a4a56','#6a5a5a','#2e323e','#56506a','#4a5a4e','#6a6458','#38343e','#7a6a5a','#3e4a62']),
  lower=pk([{t:'pants',c:'#2e3444',s:'#e0dcd6'},{t:'pants',c:'#3a3a40',s:'#2a2420'},{t:'pants',c:'#4a5268',s:'#d8d4ce'},{t:'pants',c:'#26262e',s:'#1a1a1e',boot:1},{t:'pants',c:'#5a5648',s:'#3a2e24'},male?{t:'shorts',c:'#5a5648',s:'#d8d4ce'}:{t:'skirt',c:'#3a3444',l:'#2a2630',s:'#1a1a1e',boot:1}]),
  acc=[];if(r()<.34)acc.push('glasses');if(male&&r()<.34)acc.push('beard');if(r()<.2)acc.push('freckles');if(r()<.18)acc.push('beanie');
 const w=39+r()*5.5,B=male?{h:168+r()*20,s:76+r()*16,a:12+r()*5,w:56+r()*22,p:62+r()*12,k:19+r()*7}:{h:154+r()*20,s:66+r()*14,a:10.5+r()*4,u:.3+r()*.9,w:47+r()*18,p:66+r()*18,k:15+r()*4};
 return CRW[v]={c:{skin,hair,streak:hair,style:style==='wavy'?'loose':style,eye:pk(['#4a3020','#3a4a5a','#4a5a3a','#5a6a7a']),outfit,oc,inn:pk(['#d8d2c6','#8a8a94','#5a4a4a']),acc,lower,col:pk(['#8a94a8','#a88a7a','#7a9a8a'])},
  k:{f:{w,j:w-6-r()*5,c:6+r()*7,y:170+r()*8,q:male?.3+r()*.5:r()*.4},e:{k:pk(['round','almond','narrow','kind','droop']),w:10+r()*1.4,h:6.4+r()*2,l:male?0:1+r()*1.2},b:{t:2.8+r()*1.6,a:1+r()*2.4},n:pk(['soft','button','sharp','broad','strong']),m:{w:10+r()*3,c:male?'#a8685c':'#b86a62',f:.5+r()*.8,s:r()*1.6},B,pose:pk(['down','pockets','cross','down','pocket','cup','phone','hip','back','laptop']),male,age:r()<.3?1+r()*1.6:0},ly:r()<.85?'#ff4a5e':'#2a2a34'}}
/* staff wear what their job wears */
const STAFFX={Doorman:{outfit:'suit',oc:'#5a1f2a',ly:0},Volunteer:{outfit:'tee',oc:'#6b4f8a',ly:'#ffd166'},Info:{outfit:'tee',oc:'#6b4f8a',ly:'#ffd166'},Receptionist:{outfit:'blazer',oc:'#5a1f2a',ly:0},Barista:{outfit:'apron',oc:'#3a4a44',ly:0},Security:{outfit:'suit',oc:'#17171c',ly:'#1a1a24'},Porter:{outfit:'vest',oc:'#f2f2f2',ly:0}};
function crowdSVG(v,role,back){const L=crowdLook(v%CROWDN),st=role&&STAFFX[role],c=st?Object.assign({},L.c,st,{acc:L.c.acc.filter(a=>a!=='beanie').concat(st.outfit==='suit'?['tie']:[]),lower:{t:'pants',c:'#22222a',s:'#121216'}}):L.c;
 return uniq(`<svg viewBox="0 0 ${SPUW} ${SPU}" width="${SPUW}" height="${SPU}" xmlns="http://www.w3.org/2000/svg">${spG(L.k.B.h/165,figure('crowd'+v,'n',{full:1,still:1,back,c,k:st?Object.assign({},L.k,{pose:'front'}):L.k,ly:st&&st.ly!==undefined?st.ly:L.ly}))}</svg>`)}
const anonSVG=(v,role)=>crowdSVG(v,role);
