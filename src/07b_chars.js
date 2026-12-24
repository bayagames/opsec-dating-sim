/* ============ PEOPLE IN THE 3D WORLD ============ */
/* The figures from 01a_cast.js, rendered into canvases and stood up in the world as cut-outs, at their real heights:
   a sprite is SPM metres tall and covers SPU units of the drawing (426.7 units to the metre).
   That makes a 165 cm person 1.87 m: a little larger than life, because eyes at 1.62 m (WD.eye) looking at a true-scale
   flat figure read as looking down on it. PSC is that enlargement, for anything placed by the height of a head. */
const LOWER={ellie:{t:'pants',c:'#3d5a8a',s:'#f4f4f4',cuff:1},nyx:{t:'skirt',c:'#1a1520',l:'#2e2236',s:'#141018',boot:1,flare:11,y1:508,belt:'#0e0a12',ring:1},ada:{t:'pants',c:'#6d90c2',s:'#ffffff',cuff:1,sq:{acc:'#ff8a3d'}},priya:{t:'pants',c:'#2a3040',s:'#1a1a22',shoe:'heel'},
 juno:{t:'skirt',c:'#9b59ff',l:'#ffffff',thigh:1,s:'#ff8fc8',flare:17,hem:'#ffd6ee',band:'#ff8fc8',y1:512},kit:{t:'pants',c:'#5a5a46',s:'#2a2a2a',boot:1,belt:'#3a281c'},kitc:{t:'pants',c:'#1c2133',s:'#2bf0ff',boot:1,knee:'#2bf0ff',sq:{lace:0}},rin:{t:'pants',c:'#6f93c8',s:'#ffffff',cuff:1,y0:334,sq:{acc:'#ff9fd0'}},rin2:{t:'skirt',c:'#d2c2f3',l:'#ff9fd0',thigh:1,s:'#ffffff',flare:7,y1:498,band:'#ffffff',belt:'#a896d8'},
 bea:{t:'pants',c:'#1d1a24',s:'#16141a',shoe:'flat'},mira:{t:'long',c:'#1b1822',l:'#2a2632',s:'#121016',boot:1,y1:752,fl:3,slit:26,belt:'#3a3648'},dave:{t:'shorts',c:'#c9a46a',s:'#ffffff'},davex:{t:'shorts',c:'#c9a46a',s:'#ffffff'},victor:{t:'pants',c:'#2c3140',s:'#0d0d10'},marge:{t:'long',c:'#4a3a5a',l:'#3a3048',s:'#3a2a2a',y1:752,fl:4,shoe:'flat'},
 linda:{t:'skirt',pencil:1,c:'#2b2d3c',l:'#4a4252',s:'#17141c',shoe:'heel',y1:596},vesper:{t:'long',c:'#141018',s:'#7a1024',shoe:'heel'}};
const SPM=2.5,SPW=.886,SPU=1066.7,SPUW=378.2,SPF=1060,PSC=SPM/2.2;
const spG=(hs,inner)=>`<g transform="translate(${(SPUW/2-100*hs).toFixed(2)} ${(SPF-848*hs).toFixed(2)}) scale(${hs.toFixed(4)})">${inner}</g>`;
function fullSVG(id,x,live,back){
 return uniq(`<svg viewBox="0 0 ${SPUW} ${SPU}" width="${SPUW}" height="${SPU}" xmlns="http://www.w3.org/2000/svg">${spG(hScale(id),figure(id,x||'n',{full:1,still:!live,back}))}</svg>`)}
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
 const w=40+r()*4.5,sz=r(),B=male?{h:168+r()*20,sh:84+sz*15,bu:70+sz*17,wa:60+sz*20,hi:66+sz*11,be:sz>.7?.4:0,ar:14.500+sz*5.500,nk:18.500+sz*5}:{h:155+r()*21,sh:73+sz*10,bu:62+sz*13,bs:['round','heart','wide','ath','soft'][v%5],bt:.9+sz*.6,bv:.7+r()*.6,wa:50+sz*19,hi:80+sz*16,be:sz>.65?sz*.6:0,tb:2+r()*4,kn:23+sz*5,ca:24.500+sz*4.500,ar:12.800+sz*4.500,nk:14.500+sz*2.500};
 return CRW[v]={c:{skin,hair,streak:hair,style:style==='wavy'?'loose':style,eye:pk(['#4a3020','#3a4a5a','#4a5a3a','#5a6a7a']),outfit,oc,inn:pk(['#d8d2c6','#8a8a94','#5a4a4a']),acc,lower,col:pk(['#8a94a8','#a88a7a','#7a9a8a'])},
  k:{f:{w,j:w-(male?5:9)-r()*3,c:male?9+r()*5:4.500+r()*4,y:male?175+r()*4:170.500+r()*3.500,q:male?.2+r()*.6:0},e:{k:pk(male?['narrow','soft','droop']:['round','almond','cat','soft','droop','hooded']),w:male?11+r():12.400+r()*1.200,h:male?6.400+r()*1.400:8.200+r()*1.600,l:male?5.200:6.200,ls:male?0:1+r()*1.600},b:{t:male?3.600+r()*1.200:2.500+r()*1.200,a:1.400+r()*2,r:-.6+r()*1.400},n:pk(['soft','button','fine','broad','strong']),m:{w:10+r()*2.500,c:male?'#a8685c':'#c06a62',f:male?.6:.9+r()*.7},B,pose:pk(['down','pockets','cross','down','pocket','cup','phone','hip','back','laptop']),po:{st:(-6+r()*12)*1.400,tw:((v*7)%9-4)*.045,fo:3+(v*5)%11,kb:male?2:(v*3)%11-6,li:1+v%4,ws:(v*11)%6-2},male,age:r()<.25?1+r()*1.400:0},ly:r()<.85?'#ff4a5e':'#2a2a34'}}
/* staff wear what their job wears */
const STAFFX={Doorman:{outfit:'suit',oc:'#5a1f2a',ly:0},Volunteer:{outfit:'tee',oc:'#6b4f8a',ly:'#ffd166'},Info:{outfit:'tee',oc:'#6b4f8a',ly:'#ffd166'},Receptionist:{outfit:'blazer',oc:'#5a1f2a',ly:0},Barista:{outfit:'apron',oc:'#3a4a44',ly:0},Security:{outfit:'suit',oc:'#17171c',ly:'#1a1a24'},Porter:{outfit:'vest',oc:'#f2f2f2',ly:0}};
function crowdSVG(v,role,back){const L=crowdLook(v%CROWDN),st=role&&STAFFX[role],c=st?Object.assign({},L.c,st,{acc:L.c.acc.filter(a=>a!=='beanie').concat(st.outfit==='suit'?['tie']:[]),lower:{t:'pants',c:'#22222a',s:'#121216'}}):L.c;
 return uniq(`<svg viewBox="0 0 ${SPUW} ${SPU}" width="${SPUW}" height="${SPU}" xmlns="http://www.w3.org/2000/svg">${spG(L.k.B.h/165,figure('crowd'+v,'n',{full:1,still:1,crowd:1,back,c,k:st?Object.assign({},L.k,{pose:'front'}):L.k,ly:st&&st.ly!==undefined?st.ly:L.ly}))}</svg>`)}
const anonSVG=(v,role)=>crowdSVG(v,role);
