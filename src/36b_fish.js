/* ============ FISHING ============
   A rod in your hand, a float on whatever water you can reach, and something underneath it with opinions. Hold to load
   the cast, wait for the float to go under properly (not the first dip), then keep the line between slack and snapping
   while you lean the rod against the run. What takes the bait depends on the water, the hour, the weather and the kit. */
(()=>{
const {def,play,finish,top,msg,keys,thing,thread,wet,splash,snd,tickS,gauge,bar,F,done,card,K,one,cl,mix,wrap}=ACTS,E=ECO,R=Math.random,PI=Math.PI;
/* id: name, waters, hours (d day, n night, t dawn and dusk, a any), kilos from/to, fight, how rare, £ a kilo, shape, colours top/side/belly, what you'd say */
const L=[
['roach','Roach','prl','a',.05,.9,.2,10,3,'slim','#5a6a6a','#b8c4c4','#e8e8e0','Red eyes. Been up all night, like you.'],
['perch','Perch','pl','d',.1,1.6,.35,9,6,'slim','#4a5a30','#a8a858','#e8dcb8','Stripes, spikes, and a bad attitude.'],
['rudd','Rudd','p','d',.1,1.1,.25,7,3,'slim','#6a6a3a','#d8b058','#f0e0b8','A roach that got dressed up.'],
['tench','Tench','p','t',.6,3.4,.6,5,4,'deep','#38482a','#5a6a34','#8a8a4a','Doctor of the pond. No qualifications.'],
['crucian','Crucian carp','p','a',.2,1.4,.4,6,5,'deep','#7a5a20','#d09a38','#e8c878','Round, gold and not bothered.'],
['sergeant','The Sergeant','p','t',9,14,1.15,.5,40,'deep','#4a3a20','#8a6a34','#c8a868','A mirror carp with a torn fin. People have been trying since 1994.'],
['trout','Brown trout','r','d',.2,2.2,.6,8,12,'slim','#5a4a28','#b08a48','#e8d8a8','Spots like somebody flicked a brush.'],
['grayling','Grayling','r','a',.2,1.2,.45,6,10,'slim','#5a6470','#a8b0b8','#e0e0e0','It smells of thyme. Nobody knows why.'],
['chub','Chub','r','d',.5,3,.55,6,3,'slim','#4a4a30','#b0a070','#e0d8c0','Will eat anything, including your sandwich.'],
['barbel','Barbel','r','n',1.5,6,.95,3,5,'slim','#5a4a30','#a88a50','#e8d8b0','Four whiskers and a gym membership.'],
['salmon','Salmon','r','t',2.5,9,1.05,2,22,'slim','#3a4a5a','#b8c0c8','#f0f0f0','Going home. It tells you so, at length.'],
['eel','Eel','rm','n',.3,2.4,.7,7,14,'eel','#2a2c22','#4a4a34','#a8a070','You do not land an eel. You negotiate.'],
['pike','Pike','rl','t',2,9,1,3,6,'slim','#3a4a28','#7a8a48','#e0dcb0','All teeth and no regrets.'],
['rainbow','Rainbow trout','l','a',.4,3.6,.7,9,11,'slim','#4a5a50','#c08a8a','#e8e0e0','Escaped from a farm. Wants it kept quiet.'],
['zander','Zander','l','n',.8,5,.75,4,15,'slim','#4a5038','#a0a070','#e8e4d0','Eyes that see in the dark and judge you in it.'],
['bream','Bream','l','n',.8,4.5,.4,8,3,'deep','#4a4430','#a08a58','#d8cca8','Like pulling in a tea tray.'],
['char','Arctic char','l','t',.4,2.4,.7,2,28,'slim','#2f3f4a','#5a7a7a','#e0683a','Left behind by the ice. Still annoyed.'],
['committee','The Committee','l','n',13,18,1.25,.4,60,'slim','#2f3a20','#5f7038','#d0cca0','A pike as long as a table, with four other hooks in its lip. You are the fifth.'],
['flounder','Flounder','m','a',.2,1.4,.3,9,7,'flat','#5a4c38','#7a6848','#f0ece0','Both eyes on one side. Both of them on you.'],
['mullet','Grey mullet','ms','d',.6,3,.75,5,8,'slim','#4a545c','#98a2aa','#e8eaec','Clever, shy, and full of mud.'],
['crab','Shore crab','ms','a',.05,.4,.15,8,4,'crab','#4a5a30','#5a6a38','#c8b878','Holding on out of spite.'],
['stickleback','Stickleback','m','d',.01,.03,.05,5,1,'slim','#3a6a6a','#5a9a9a','#e84a3a','Smaller than the bait. Won anyway.'],
['mackerel','Mackerel','sd','d',.2,.9,.4,14,5,'slim','#1f4a5a','#5aa0a8','#e8f0f0','Comes in fives, like buses.'],
['whiting','Whiting','sd','n',.2,1.1,.3,10,5,'slim','#8a8a70','#d0d0c0','#f4f4ee','Polite. Pale. Works in insurance.'],
['bass','Sea bass','s','t',.8,5,.85,5,24,'slim','#4a5a64','#b0bcc4','#f0f2f4','£34 with samphire. Free, apart from the rod.'],
['pollack','Pollack','sd','a',.6,4.5,.8,6,8,'slim','#4a4a30','#8a8050','#d8d0a0','Dives for the bottom like it left the oven on.'],
['plaice','Plaice','s','d',.3,2,.3,7,12,'flat','#6a5a40','#8a7450','#f4f0e6','Orange spots. Somebody designed this one.'],
['garfish','Garfish','s','d',.2,.8,.55,5,4,'eel','#1f5a5a','#8ab8b0','#e8f0ea','Green bones. Really. Look it up.'],
['conger','Conger eel','sd','n',4,22,1.15,2.4,5,'eel','#2a2a30','#4a4a52','#a8a8b0','A leg with a face.'],
['squid','Squid','sd','n',.1,.9,.35,7,14,'squid','#c88a8a','#e8b8b0','#f4e0dc','It looks at you, thinks, and inks your shoes.'],
['cod','Cod','sd','n',1,9,.75,4,11,'slim','#5a5a3a','#a09a68','#f0ece0','One whisker. Very disappointed in you.'],
['ray','Thornback ray','sd','a',1.5,7,.7,3,0,'flat','#6a5a44','#8a7658','#f4efe6','Flies off when you let it go. You always let it go.'],
['lobster','Blue lobster','sd','n',.6,2.6,.4,1.6,40,'crab','#1f2f5a','#2f4a8a','#c88a4a','One in two million is this blue. Lenny would pay double.'],
['ling','Ling','d','a',4,16,1,5,7,'eel','#5a5038','#8a7a50','#e8dcc0','From where the light stops.'],
['dory','John Dory','d','d',.6,3,.5,4,26,'deep','#8a7a40','#b0a058','#d8cc90','A thumbprint on each side. Not yours.'],
['tuna','Bluefin','d','d',60,160,1.45,.8,2,'slim','#14284a','#5a7a9a','#e8ecf0','Every winter they come past. You hold on for as long as you can.'],
['sunfish','Ocean sunfish','d','d',80,240,1.1,.6,0,'deep','#7a8088','#a0a8b0','#d0d4d8','A head that never got round to the rest. You take a photograph and say sorry.'],
['boot','A boot','prlmsd','a',.4,.7,.1,4,0,'junk','#3a2f28','#4a3c32','#2a221c','Left foot, size nine.'],
['router','A Voltlink router','prlms','a',.3,.4,.1,3,0,'junk','#e8e8ea','#d8d8dc','#a8a8b0','The sticker still says admin and admin.'],
['cone','A traffic cone','rls','a',1,1.4,.3,2,0,'junk','#e8602a','#e8602a','#f4f4f0','It fought better than the perch.'],
['bottle','A bottle with a note in it','smd','a',.3,.4,.1,2.4,0,'junk','#3a7a5a','#4a8a6a','#2a5a44','There is something rolled up in there.']];
const FI={};L.forEach(a=>{FI[a[0]]={id:a[0],n:a[1],w:a[2],h:a[3],k0:a[4],k1:a[5],s:a[6],r:a[7],p:a[8],sh:a[9],c:[a[10],a[11],a[12]],t:a[13]}});
ACTS.FISH=FI;const REAL=L.filter(a=>a[9]!=='junk').map(a=>a[0]);ACTS.FISHN=REAL.length;
const WK={pond:'p',river:'r',lake:'l',marsh:'m',sea:'s',deep:'d'},WN={pond:'Still water',river:'The river',lake:'The lake',marsh:'Salt marsh',sea:'The sea',deep:'Deep water'};
const RODS=[['A borrowed rod','It has seen things. It has not caught many of them.',1,1],['Tideline 9-foot','Carbon, more or less. Holds twice the fish.',1.35,1.15],['The Chandler\'s Own','Built by hand, by somebody who does not talk while they do it.',1.75,1.3]];
const rod=()=>RODS[Math.min(2,K().rod||0)];ACTS.RODS=RODS;
const hourOK=h=>h==='a'?1:h==='d'?(CT.h>6&&CT.h<20.5?1:.12):h==='n'?(CT.h>20.5||CT.h<6?1:.18):(CT.h>4.5&&CT.h<9||CT.h>18&&CT.h<22.5?1.2:.3);
function pick(w){const lv=typeof RISE!=='undefined'?RISE.lv('wild'):1,C=Object.values(FI).filter(f=>f.w.includes(w)).map(f=>[f,f.r*hourOK(f.h)*(f.sh==='junk'?Math.max(.25,1-lv*.09):f.r<2?(1+lv*.18)*(K().bait?1.6:1):1)]);let s=C.reduce((a,c)=>a+c[1],0)*R();for(const c of C)if((s-=c[1])<=0)return c[0];return C[0][0]}
const kilos=f=>{const u=Math.pow(R(),2.1);return f.k0+(f.k1-f.k0)*u};
/* ---------- what it looks like ---------- */
const sin=Math.sin,cos=Math.cos;
const SPOT={trout:['#3a2410',.5,.22],salmon:['#26323c',.35,.14],pike:['#c8c888',.55,.3],committee:['#a8a868',.55,.3],char:['#e8c8b0',.4,.2],ray:['#3a3020',.4,.2],plaice:['#f07a28',.2,.3],flounder:['#4a3c28',.5,.3],cod:['#4a4628',.5,.24],rainbow:['#2a3a34',.4,.12],zander:['#38402c',.5,.4],barbel:['#7a6434',.6,.12]},BAND={perch:['#2a3818',7],mackerel:['#0f2c38',15],committee:['#2a3418',9],zander:['#38402c',8]};
const hsh2=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
/* how one fish is painted: dark back, bright side, pale belly, and whatever its kind wears */
function paint(f){const[a,b,c]=f.c,sp=SPOT[f.id],bd=BAND[f.id],M=CB.mix;return(t,s,cx)=>{let k=s>0?M(b,a,cl((s-.18)*1.7,0,1)):M(b,c,cl((-s-.1)*1.8,0,1));if(Math.abs(s-.05)<.07)k=M(k,'#ffffff',.22);if(f.id==='rainbow'&&Math.abs(s-.05)<.3)k=M(k,'#d8607a',.55);if(bd&&s>-.35&&sin(t*bd[1]*2*PI+s*2)>.35)k=M(k,bd[0],.72);if(sp){const u=Math.floor(t*34),v=Math.floor((s+1)*5+(cx>0?20:0));if(s>-.4&&hsh2(u,v)<sp[2])k=M(k,sp[0],sp[1]+.3)}if(t<.17&&t>.145)k=M(k,'#1a1a14',.45);return k}}
function body(f){return()=>{const G=CB.M,[a,b,c]=f.c,H=KIT.hull,ball=(x,y,z,r,col,q)=>H(G,[[x,y,z-r,.001,.001],[x,y,z-r*.7,r*.71,r*.71],[x,y,z,r,r],[x,y,z+r*.7,r*.71,r*.71],[x,y,z+r,.001,.001]],{n:10,sub:2,c:col,r:q||.2}),eye=(x,y,z,r)=>{ball(x,y,z,r,f.sh==='slim'||f.sh==='deep'?'#d8c878':'#e0d8c0',.15);ball(x+Math.sign(x)*r*.5,y,z+r*.1,r*.66,'#0c0c0e',.08)};
 const fin=(P,col,o)=>{const m=P.length>>1;for(let i=0;i<P.length-2;i++){const t=[P[0],P[i+1],P[i+2]],k=i%2?col:CB.mix(col,'#ffffff',.1);G.tri('pl',...t,[.45,0,.45,0,.45,0],k);G.tri('pl',t[0],t[2],t[1],[.45,0,.45,0,.45,0],k)}},dk=CB.mix(a,b,.45);
 if(f.sh==='slim'||f.sh==='deep'){const d=f.sh==='deep'?1.7:1,sf=f.id==='sunfish',lg=/pike|committee/.test(f.id)?1:0,Q=sf?[[.42,.02,.05],[.36,.06,.2],[.2,.1,.36],[-.02,.11,.42],[-.24,.08,.38],[-.36,.03,.3],[-.4,.006,.27]]:[[.5,.008,.012],[.475,.03,.03],[.42,.05,.056],[.3,.068,.09],[.12,.074,.112],[-.08,.066,.106],[-.26,.042,.072],[-.38,.02,.036],[-.42,.012,.03]];const y=.01;
  H(G,Q.map(q=>[0,y,q[0]*(lg&&q[0]>.3?1.16:1),q[1],q[2]*(sf?1:d)]),{n:20,sub:4,col:paint(f),r:.24,m:.12});
  if(sf){fin([[0,.36,-.22],[0,.8,-.3],[0,.3,-.36]],dk);fin([[0,-.34,-.22],[0,-.78,-.3],[0,-.28,-.36]],dk)}else{
   const tl=f.id==='tuna'||f.id==='mackerel'?1.5:1;fin([[0,y,-.4],[0,y+.05*tl,-.46],[0,y+.115*d*tl,-.56],[0,y+.05,-.51],[0,y,-.485],[0,y-.05,-.51],[0,y-.115*d*tl,-.56],[0,y-.05*tl,-.46]],dk);
   const bk=lg?-.2:.12;fin([[0,y+.08*d,bk-.08],[0,y+.1*d,bk+.02],[0,y+.185*d,bk-.02],[0,y+.18*d,bk-.08],[0,y+.14*d,bk-.17],[0,y+.075*d,bk-.2]],dk);if(/perch|zander|bass|dory/.test(f.id))fin([[0,y+.08*d,-.14],[0,y+.16*d,-.13],[0,y+.13*d,-.22],[0,y+.06*d,-.24]],dk);
   fin([[0,y-.07*d,-.16],[0,y-.15*d,-.22],[0,y-.11*d,-.27],[0,y-.05*d,-.27]],/perch|rudd|roach/.test(f.id)?'#d8502a':dk);for(const s of[-1,1]){fin([[s*.06,-.02,.22],[s*.1,-.05,.12],[s*.11,-.085,.06],[s*.075,-.05,.12]],/perch|rudd/.test(f.id)?'#d8502a':b);fin([[s*.03,-.085*d,.06],[s*.05,-.14*d,-.02],[s*.03,-.09*d,-.04]],/perch|rudd|roach/.test(f.id)?'#d8502a':dk)}}
  for(const s of[-1,1]){if(sf)eye(s*.07,.02,.32,.022);else eye(s*.046,.03*(d>1?1.4:1),.4*(lg?1.1:1),.0135*(f.id==='zander'?1.4:1))}
  if(f.id==='barbel'||f.id==='cod')for(const s of f.id==='cod'?[0]:[-1,1])G.rod('pl',[s*.02,-.03,.47],[s*.035,-.075,.45],.003,c)}
 else if(f.sh==='eel'){const Q=[];for(let i=0;i<=16;i++){const t=i/16;Q.push([sin(t*8)*.075*t,.01,.5-t*1.2,.036*(1-.75*t)*(t<.04?.4:1),.044*(1-.72*t)*(t<.04?.4:1)])}H(G,Q,{n:14,sub:3,col:paint(f),r:.14});for(const s of[-1,1])eye(s*.03,.026,.44,.009);fin([[0,.045,.2],[.02,.075,.05],[.05,.07,-.2],[-.02,.05,-.4],[.04,.02,-.2]],dk)}
 else if(f.sh==='flat'){const Q=[[.44,.02,.01],[.4,.08,.02],[.28,.2,.032],[.08,.28,.038],[-.14,.2,.032],[-.3,.07,.018],[-.36,.04,.012]];H(G,Q.map(q=>[0,.01,q[0],q[1],q[2]]),{n:24,sub:4,col:paint(f),r:.42});if(f.id==='ray'){H(G,[[0,.01,-.3,.016,.012],[.02,.01,-.6,.01,.009],[.05,.01,-.95,.003,.003]],{n:8,c:a});for(let i=0;i<6;i++)G.cyl('pl',0,.04,.1-i*.08,.006,.062,.001,6,'#d8ccb0')}else fin([[0,.01,-.33],[.07,.01,-.4],[.1,.01,-.5],[0,.01,-.52],[-.1,.01,-.5],[-.07,.01,-.4]],b);for(const s of[-1,1])eye(s*.028+.02,.046,.32,.013)}
 else if(f.sh==='crab'){const lo=f.id==='lobster',cc=(t,s)=>s>-.1?CB.mix(a,b,cl(.5+.5*sin(t*40),0,1)*.35):c;H(G,lo?[[0,.02,.36,.005,.005],[0,.03,.3,.05,.045],[0,.03,.16,.078,.068],[0,.02,0,.07,.06],[0,.01,-.18,.058,.045],[0,.0,-.3,.05,.03],[0,0,-.4,.095,.01]]:[[0,.02,.14,.04,.008],[0,.025,.1,.13,.034],[0,.03,0,.175,.055],[0,.02,-.1,.12,.036],[0,.02,-.14,.04,.01]],{n:20,sub:4,col:cc,r:.3});
  const limb=(L,r)=>H(G,L.map((p,i)=>[p[0],p[1],p[2],r[i],r[i]]),{n:8,sub:3,c:b,r:.35});for(const s of[-1,1]){for(let i=0;i<4;i++){const z=(lo?.12:.06)-i*.05;G.rod('pl',[s*.1,.02,z],[s*.24,.075,z-.03],.009,b,{r:.4});G.rod('pl',[s*.24,.075,z-.03],[s*.32,-.06,z-.06],.006,c,{r:.4})}
   G.rod('pl',[s*.08,.03,lo?.27:.1],[s*.21,.05,lo?.38:.2],.018,b,{r:.35});H(G,[[s*.21,.05,lo?.36:.18,.012,.012],[s*.235,.055,lo?.43:.24,.05,.034],[s*.225,.055,lo?.53:.31,.042,.028],[s*.19,.055,lo?.64:.38,.006,.006]],{n:12,sub:3,c:a,r:.3});H(G,[[s*.255,.06,lo?.5:.29,.014,.014],[s*.265,.06,lo?.56:.33,.016,.013],[s*.225,.06,lo?.65:.385,.004,.004]],{n:8,sub:3,c:CB.mix(a,c,.4),r:.3});G.rod('pl',[s*.03,.06,lo?.32:.12],[s*.036,.095,lo?.35:.14],.005,b);ball(s*.037,.1,lo?.352:.142,.011,'#0e0e10',.08);if(lo)G.rod('pl',[s*.02,.05,.34],[s*.2,.16,.72],.003,c)}}
 else if(f.sh==='squid'){H(G,[[0,0,-.44,.004,.004],[0,0,-.36,.035,.032],[0,0,-.2,.066,.062],[0,0,0,.076,.07],[0,0,.1,.068,.062],[0,0,.13,.045,.045],[0,0,.2,.05,.046],[0,0,.24,.03,.03]],{n:18,sub:4,col:(t,s,x)=>CB.mix(b,hsh2(Math.floor(t*40),Math.floor((s+x)*6))<.3?a:c,.5),r:.18});fin([[0,.01,-.44],[.09,.012,-.36],[.17,.01,-.26],[.06,.012,-.17],[-.06,.012,-.17],[-.17,.01,-.26],[-.09,.012,-.36]],a);for(let i=0;i<8;i++){const e=i*.785+.2,l=.36+(i%3)*.05;H(G,[[cos(e)*.026,sin(e)*.026,.22,.012,.012],[cos(e)*.05,sin(e)*.045,.3,.009,.009],[cos(e)*.05+sin(i)*.02,sin(e)*.07,l,.003,.003]],{n:6,sub:3,c})}for(const s of[-1,1])eye(s*.052,.01,.18,.02)}
 else if(f.id==='boot'){H(G,[[0,-.075,.2,.02,.02],[0,-.07,.17,.05,.04],[0,-.062,.08,.058,.052],[0,-.045,-.02,.056,.07],[0,-.05,-.1,.05,.062],[0,-.07,-.13,.02,.03]],{n:14,c:a,r:.6});G.cyl('pl',0,-.04,-.05,.056,.22,.066,16,b,{r:.65,open:1});G.box('pl',-.056,-.125,-.12,.056,-.1,.19,c,{r:.9});for(let i=0;i<4;i++)G.rod('pl',[-.04,.0+i*.05,.02],[.04,.02+i*.05,.02],.005,'#d8c8a0')}
 else if(f.id==='router'){G.box('pl',-.16,-.02,-.1,.16,.03,.1,a,{r:.35});for(const x of[-.12,.12])G.cyl('pl',x,.02,-.09,.009,.25,.006,8,'#222');for(let i=0;i<4;i++)G.box('em',-.09+i*.05,.028,.095,-.075+i*.05,.034,.102,'#5aff9a',{d:[1,0,4,0]})}
 else if(f.id==='cone'){G.box('pl',-.16,-.2,-.16,.16,-.17,.16,'#1b1b1d',{r:.8});G.cyl('pl',0,-.17,0,.12,.24,.025,20,a,{r:.6});G.cyl('pl',0,-.02,0,.089,.09,.064,20,c,{r:.5})}
 else{KIT.lathe(G,'pl',0,0,[[.001,-.16],[.045,-.155],[.046,.05],[.03,.1],[.017,.13],[.017,.2]],18,a,{r:.1});KIT.lathe(G,'pl',0,0,[[.012,.19],[.014,.225],[.001,.227]],10,'#a8804a',{r:.8});G.cyl('pl',0,-.1,0,.03,.04,.026,10,'#efe6cc',{r:.8})}}}
ACTS.fishBody=body;
/* the rod: eight short pieces, so it can bend; a float; and the hand you're holding it with */
function kit(){const P=[];for(let i=0;i<8;i++)P.push(thing('rod'+i,()=>{const G=CB.M,r0=.036*(1-i*.112),r1=.036*(1-(i+1)*.112);KIT.lathe(G,'pl:x:2',0,0,[[r0,0],[r1,1.02]],8,i<1?'#2a2320':['#23323f','#1f2d38'][i%2],{r:.3,m:.2});if(i>1&&i%2)KIT.lathe(G,'pl:x:2',0,0,[[.034,.95],[.034,1]],8,'#c9ced4',{r:.2,m:.9})}));
 thing('float',()=>{const G=CB.M;KIT.lathe(G,'pl',0,0,[[.004,-.16],[.012,-.14],[.03,-.02],[.004,.0]],10,'#e8e0cc',{r:.4});KIT.lathe(G,'pl',0,0,[[.031,-.02],[.03,.02],[.012,.06],[.006,.22]],10,['#ff5a3a'],{r:.4});KIT.lathe(G,'em',0,0,[[.008,.2],[.0085,.23],[.001,.235]],8,'#ff7a4a')});
 thing('fhand',()=>{const G=CB.M,sk='#d3a07c',S=KIT.skin;/* +y runs up the rod */const lay=(L,c,r)=>S(G,L,12,[c],{r:r||.75});
  KIT.lathe(G,'pl',0,0,[[.001,-.2],[.0165,-.2],[.0175,-.03],[.0155,.1],[.0145,.2],[.011,.22]],12,'#b98a58',{r:.85});KIT.lathe(G,'pl',0,0,[[.0185,-.22],[.0185,-.19]],12,'#2a2d33',{r:.3,m:.6});KIT.lathe(G,'pl',0,.0,[[.016,.2],[.017,.215],[.012,.24]],12,'#c9ced4',{r:.2,m:.9});
  G.rod('pl',[-.012,-.115,.03],[.012,-.115,.03],.034,'#30353d',{r:.3,m:.5});G.rod('pl',[-.03,-.115,.03],[-.052,-.115,.03],.008,'#c9ced4',{r:.2,m:.9});})
 return P}
/* pose the rod along a bend: from the hand towards tip, bent k towards the line */
function poseRod(g,k,lift,side){const c=G.cam,e=c.matrixWorld.elements;c.updateMatrixWorld();const rt=[e[0],e[1],e[2]],up=[e[4],e[5],e[6]],fw=[-e[8],-e[9],-e[10]],b=[0,1,2].map(i=>[c.position.x,c.position.y,c.position.z][i]+rt[i]*(.29+side*.05)+up[i]*(-.37)+fw[i]*.5);
 const P=things_();let p=b.slice(),el=.62+lift,dir=[0,1,2].map(i=>fw[i]*cos(el)+up[i]*sin(el)+rt[i]*(-.05+side*.55));const n=Math.hypot(...dir);dir=dir.map(v=>v/n);const seg=.33,tw=g.fl||[b[0]+fw[0]*8,b[1]-2,b[2]+fw[2]*8];
 for(let i=0;i<8;i++){const t=[tw[0]-p[0],tw[1]-p[1],tw[2]-p[2]],tl=Math.hypot(...t)||1,q=k*(.02+i*.028);dir=dir.map((v,j)=>v+t[j]/tl*q);const l=Math.hypot(...dir);dir=dir.map(v=>v/l);const o=P[i];o.hide=0;o.p=p.slice();o.s=seg;const yaw=Math.atan2(dir[0],dir[2]),pt=Math.acos(cl(dir[1],-1,1));o.r=[pt,yaw,0];p=p.map((v,j)=>v+dir[j]*seg)}
 const h=thing('fhand');h.hide=0;const o0=P[0];h.p=[0,1,2].map(i=>b[i]+(o0.r?0:0));h.r=o0.r.slice();h.p=b.map((v,i)=>v+(P[1].p[i]-P[0].p[i])*.25);return p}
let RP=null;const things_=()=>RP=RP||kit();
/* ---------- a day out ---------- */
function start(p,o){o=o||{};const w=o.w||p.w||'sea',wk=WK[w],rd=rod(),lv=typeof RISE!=='undefined'?RISE.lv('wild'):1,ln=thread('fline',40,'#f4f8ff',.55);things_();const bag=[];let g=null,snT=0;
 const wetAt=(x,z)=>{const q=wet(x,z);return q&&(o.boat||q.d>.3)?q:null};
 const G_={title:'Fishing',cls:'fish',help:'Hold to load the cast and let go to throw it. When the float goes right under, press. Then hold to reel, let go when the line sings, and lean the rod the other way from the fish with the mouse or <b>A</b> and <b>D</b>. <b>Q</b> packs up.',keys:[['Hold','cast'],['Q','pack up']],
  start(){g=this;g.st='aim';g.pw=0;g.side=0;g.k=0;top('Fishing',`${WN[w]}\n${rd[0]}`);if(o.start)o.start(g)},
  move(dx){if(g.st==='fight'){g.lean=cl(g.lean+dx*.004,-1,1);return true}if(g.st==='show')return true},
  down(){if(g.st==='aim'){g.load=1;g.pw=0}else if(g.st==='wait')strike();else if(g.st==='fight')g.reel=1;else if(g.st==='show'&&g.stT>.5)next()},
  up(){if(g.st==='aim'&&g.load){g.load=0;cast()}g.reel=0},
  key(k,d){if(d&&k==='e'){if(g.st==='show'&&g.stT>.4)keep(1)}if(d&&k==='r'&&(g.st==='wait'||g.st==='fly')){back();msg('You wind it back in',900)}},
  pad(q){const B=q.B||[];if(q.hit(0)||q.hit(7)){WG.down=true;g.down()}if(!(B[0]&&(B[0].pressed||B[0]===1))&&!(B[7]&&(B[7].pressed||B[7]===1))&&WG.down){WG.down=false;g.up()}if(g.st==='fight')g.lean=cl(q.lx+q.rx,-1,1);else if(Math.abs(q.rx)+Math.abs(q.ry)>.1){WD.yaw-=q.rx*q.dt*2;WD.pit=cl(WD.pit-q.ry*q.dt*1.5,-1.2,1.2)}if(q.hit(2))g.key('e',1);if(q.hit(1))ACTS.quit()},
  tick(dt){g.stT=(g.stT||0)+dt;if(o.tick)o.tick(g,dt);
   if(g.st==='aim'){if(g.load){g.pw=Math.min(1,g.pw+dt*.85);}aim()}
   else if(g.st==='fly'){g.vy-=9.8*dt;g.fl=[g.fl[0]+g.vx*dt,g.fl[1]+g.vy*dt,g.fl[2]+g.vz*dt];const q=wetAt(g.fl[0],g.fl[2]),gr=CTY.ground(g.fl[0],g.fl[2]);if(q&&g.fl[1]<=q.y){g.fl[1]=q.y;g.wy=q.y;g.wet=q;splash(g.fl[0],q.y,g.fl[2],.3);g.st='wait';g.stT=0;plan();keys([['Click','strike'],['R','wind in'],['Q','pack up']])}else if(!q&&gr!==null&&g.fl[1]<=gr+.02||g.fl[1]<LAND.SEA-6){back();msg('You have caught the land',1300,'bad');tickS(300,.3)}}
   else if(g.st==='wait'){g.tb-=dt;const f=g.fl,wv=sin(g.t*1.7+f[0])*.018+sin(g.t*2.9)*.01;let dp=0;for(const n of g.nib){const u=g.stT-n;if(u>0&&u<.42)dp=Math.max(dp,sin(u/.42*PI)*.07);if(u>0&&!n.$){if(!g.nd[n]){g.nd[n]=1;tickS(900,.16);padRumble(.2,60)}}}
    if(g.tb<=0){if(!g.bite){g.bite=1;splash(f[0],g.wy,f[2],.35);padRumble(.6,160);if(perk('float'))msg('Now',600,'good')}dp=.34;if(g.tb<-g.win){msg('It has gone, and so has the bait',1500,'bad');g.bite=0;g.stT=0;plan()}}g.dp=mix(g.dp||0,dp,Math.min(1,dt*22));f[1]=g.wy+wv-g.dp}
   else if(g.st==='fight')fight(dt);
   else if(g.st==='show')g.spin=(g.spin||0)+dt*.7},
  after(c,dt){const f=g.st==='fight',T=f?g.T:g.st==='aim'?-g.pw*.4:.05;g.bk=mix(g.bk||0,f?cl(T,0,1.2)*5.2:.4,Math.min(1,dt*9));const lift=g.st==='aim'?(g.load?.5+g.pw*1.05:.0):g.st==='fly'?-.35:f?.42:g.st==='show'?.2:.08;g.lf=mix(g.lf===undefined?0:g.lf,lift,Math.min(1,dt*(g.st==='fly'?18:7)));g.sd=mix(g.sd||0,f?g.lean:0,Math.min(1,dt*8));
   const tip=poseRod(g,g.bk,g.lf,g.sd),fl=thing('float');
   if(g.st==='show'){fl.hide=1;const m=g.m,e=c.matrixWorld.elements,z=cl(.95+g.kg*.012,.9,1.5),s=g.sz;m.hide=0;m.p=[c.position.x-e[8]*z+e[4]*.02-e[0]*.05,c.position.y-e[9]*z+e[5]*.02-e[1]*.05,c.position.z-e[10]*z+e[6]*.02-e[2]*.05];m.s=s;m.r=[0,c.rotation.y+PI/2+sin(g.t*.8)*.5,sin(g.t*6)*.05*Math.max(0,1-g.stT*.4)];ln.set([tip,[m.p[0],m.p[1]+.02,m.p[2]]]);return}
   if(g.st==='aim'){fl.hide=0;const q=[tip[0],tip[1]-.55,tip[2]];fl.p=q;fl.s=1;fl.r=[0,0,0];ln.set([tip,q]);return}
   const q=g.fl;fl.hide=f?1:0;fl.p=q.slice();fl.s=1.7;fl.r=[g.st==='wait'?sin(g.t*1.3)*.12:0,0,0];const P=[],n=26,sag=f?.02+Math.max(0,.4-g.T)*1.5:g.st==='fly'?.2:1.1;for(let i=0;i<=n;i++){const t=i/n;P.push([mix(tip[0],q[0],t),Math.max(g.wy!==undefined&&t>.4?g.wy+.02:-1e3,mix(tip[1],q[1],t)-sin(t*PI)*sag*Math.min(1,(tip[1]-q[1])*.3)),mix(tip[2],q[2],t)])}ln.set(P);ln.l.material.opacity=f?.5+.4*cl(g.T,0,1):.5;
   if(g.jm)jump(dt)},
  end(){for(let i=0;i<8;i++)RP[i].hide=1;thing('float').hide=1;thing('fhand').hide=1;ln.off();spot.off();if(g.m)g.m.hide=1;gauge0();if(o.end)o.end(g)},
  quit(){pack()}};
 const gauge0=()=>{if(g.cx)gauge(null)};
 const throwV=()=>{const v=(w==='pond'||w==='marsh'?3.4+8.4*g.pw:5+14*g.pw)*rd[3],yaw=WD.yaw,el=cl(WD.pit+.56,.2,1.0),t=things_()[7].p;return{p:[t[0],t[1]+.3,t[2]],v:[-sin(yaw)*v*cos(el),v*sin(el),-cos(yaw)*v*cos(el)]}};
 /* where it would come down */
 const spot=ACTS.ring('cast',.7,'#7df0b8',.16);
 function aim(){if(!g.load||g.st!=='aim'){spot.off();return}const q=throwV(),p=q.p,v=q.v;for(let i=0;i<120;i++){v[1]-=9.8*.04;for(let k=0;k<3;k++)p[k]+=v[k]*.04;const w=wetAt(p[0],p[2]),gr=CTY.ground(p[0],p[2]),y=w?w.y:gr;if(y!==null&&p[1]<=y){spot.col(w?'#7df0b8':'#ff5d73');spot.at(p[0],y+.06,p[2],0,1+.12*sin(g.t*6),1);return}}spot.off()}
 function cast(){spot.off();const q=throwV();g.fl=q.p;[g.vx,g.vy,g.vz]=q.v;g.st='fly';g.stT=0;g.wy=undefined;snd((c,d,t)=>{hit(c,d,t,.3,.4,1500,.6);for(let i=0;i<18;i++)hit(c,d,t+.06+i*i*.0032+i*.014,.05,.01,3800,5)})}
 function back(){g.st='aim';g.stT=0;g.pw=0;g.load=0;g.bite=0;g.fl=null;g.wy=undefined;keys([['Hold','cast'],['Q','pack up']])}
 function plan(){const d=Math.hypot(g.fl[0]-WD.x,g.fl[2]-WD.z);g.f=o.fish?FI[o.fish]:pick(wk);g.kg=kilos(g.f);g.tb=(3.5+R()*8.5)*(d>16?.8:1.1)*(K().bait?.7:1)*(o.quick?.5:1);if(window.__fast)g.tb=1;g.win=.95+.1*(rd[2]-1)+(perk('float')?.25:0);g.nib=[];g.nd={};const n=R()<.65?1+(R()*3|0):0;for(let i=0;i<n;i++)g.nib.push(Math.max(.5,g.tb*(.25+.6*R())-.3));g.bite=0;g.dp=0}
 function strike(){if(g.bite){g.st='fight';g.stT=0;const d=Math.hypot(g.fl[0]-WD.x,g.fl[2]-WD.z);g.d=d;g.d0=d;g.a=Math.atan2(g.fl[0]-WD.x,g.fl[2]-WD.z);g.a0=g.a;g.sta=1;g.T=.45;g.lean=0;g.run=0;g.rt=.6;g.over=0;g.slk=0;g.reel=WG.down?1:0;g.pull=(.22+g.f.s*.62+Math.min(.35,g.kg*.012))/rd[2];msg(one(['Got it','Hooked','It is on']),900,'good');splash(g.fl[0],g.wy,g.fl[2],.6);snd((c,d,t)=>{for(let i=0;i<14;i++)hit(c,d,t+i*.022,.12,.012,3000,4)});keys([['Hold','reel in'],['Mouse','lean the other way']])}
  else{msg(g.nib.some(n=>g.stT-n>0&&g.stT-n<.5)?'That was only a nibble':'Nothing there yet',1000);g.stT=0;splash(g.fl[0],g.wy,g.fl[2],.25);plan()}}
 function fight(dt){g.rt-=dt;if(g.rt<=0){const tired=g.sta<.3;g.run=R()<(tired?.55:.3)?0:(R()<.5?-1:1)*(.55+R()*.45);g.rt=.7+R()*1.9;if(!tired&&g.f.s>.5&&R()<.24&&g.f.sh!=='junk'&&g.f.sh!=='flat')g.jm={t:0,h:.5+R()*.7}}
  const oppose=g.run?cl(-g.run*g.lean*1.4,-1,1):.3,st=g.pull*(g.sta*.75+.25);g.a+=g.run*st*dt*.42;g.a=cl(g.a,g.a0-1,g.a0+1);const pullT=st*(Math.abs(g.run)*.85+.18)*(1-.42*Math.max(0,oppose));const want=(g.reel?.44:.06)+pullT*(g.reel?1.12:.72);g.T+=(want-g.T)*Math.min(1,dt*3.6);
  if(g.reel)g.d-=dt*(2.5-pullT*2.1)*(.7+.3*rd[2]);else g.d+=dt*pullT*(1.7);g.d=Math.min(g.d,g.d0+14);g.sta=Math.max(0,g.sta-dt*(.028+.085*Math.max(0,oppose)*Math.abs(g.run)+(g.reel?.03:0))/(.5+g.f.s*.75));
  g.fl[0]=WD.x+sin(g.a)*g.d;g.fl[2]=WD.z+cos(g.a)*g.d;g.fl[1]=g.wy-.12;if(R()<dt*(3+9*Math.abs(g.run)*g.sta))splash(g.fl[0],g.wy,g.fl[2],.12+.3*g.sta*R());
  if(g.reel&&(snT-=dt)<0){snT=.05+.09*cl(g.T,0,1);tickS(2100+g.T*900,.07)}if(g.T>.86&&R()<dt*20)snd((c,d,t)=>tone(c,d,t,1500+g.T*600,.05,{v:.025,a:.004,r:.04,type:'triangle'}));padRumble(cl(g.T-.3,0,.7),40);
  if(g.T>1)g.over+=dt*(1+3*(g.T-1));else g.over=Math.max(0,g.over-dt*1.4);if(g.T<.13&&g.stT>1.2)g.slk+=dt;else g.slk=Math.max(0,g.slk-dt);
  gauge(x=>{const X=140,Y=228,W=560;bar(x,X,Y,W,26,cl(g.T/1.15,0,1),g.T>1?'#ff5d73':g.T>.8?'#ffd166':'#7df0b8',{z:[.28,.87],zc:'#ffffff1f'});x.fillStyle='#fbf7ff';x.font=F(700,24);x.textAlign='left';x.fillText('Line',X,Y-16);x.textAlign='right';x.fillText(`${Math.max(0,g.d).toFixed(0)} m`,X+W,Y-16);x.textAlign='center';if(g.run){x.font=F(900,44);x.fillStyle=oppose>.35?'#7df0b8':'#ffd166';const u=g.run>0?1:-1,cx=420+u*(290+sin(g.t*9)*8);x.beginPath();x.moveTo(cx+u*26,150);x.lineTo(cx-u*12,122);x.lineTo(cx-u*12,178);x.fill();x.font=F(700,24);x.fillText(oppose>.35?'Good, hold it there':u>0?'It is going right. Lean left':'It is going left. Lean right',420,158)}x.fillStyle='#ffffff33';rr(x,X,Y+38,W,8,4);x.fill();x.fillStyle='#c9b6ff';rr(x,X,Y+38,Math.max(8,W*g.sta),8,4);x.fill()});
  if(g.over>.62){lose(g.T>1.3?'The line goes off like a gun':'It snapped',1);return}if(g.slk>2.2){lose('You gave it slack, and it gave you nothing');return}
  if(g.d<2.4&&(g.sta<.5||g.f.s<.4||g.reel)){if(g.sta>.62&&g.f.s>.5){g.d=7+R()*4;msg('It has seen you. One more run',1300,'gold');splash(g.fl[0],g.wy,g.fl[2],1);return}land_()}}
 function jump(dt){const j=g.jm;if(g.st!=='fight'){g.jm=null;if(g.jf)g.jf.hide=1;return}if(!g.jf)g.jf=thing('fish_'+g.f.id,body(g.f));j.t+=dt*1.5;const m=g.jf;if(j.t>1){m.hide=1;g.jm=null;g.jf=null;splash(g.fl[0],g.wy,g.fl[2],.9);return}m.hide=0;m.s=size(g);m.p=[g.fl[0]+cos(g.a)*g.run*(j.t-.5)*1.4,g.wy+sin(j.t*PI)*j.h*(1+m.s*.4)-.1,g.fl[2]-sin(g.a)*g.run*(j.t-.5)*1.4];m.r=[(j.t-.5)*2.2,g.a+PI/2*(g.run>0?1:-1),sin(j.t*20)*.5];if(!j.s){j.s=1;splash(g.fl[0],g.wy,g.fl[2],.8)}}
 function lose(t,snap){splash(g.fl[0],g.wy,g.fl[2],.7);msg(t,1900,'bad');if(snap)snd((c,d,t)=>{hit(c,d,t,.5,.05,2600,.8);tone(c,d,t,900,.12,{v:.12,slide:240,a:.001,r:.1})});padRumble(1,140);if(g.jf){g.jf.hide=1;g.jf=null}g.jm=null;gauge(null);const v=g.f.r<2;if(v)ACTS.K().got['lost_'+g.f.id]=1;ACTS.rise('wild',3);back();if(v)setTimeout(()=>msg(`That was ${g.f.n.startsWith('The')?g.f.n:'something large'}`,2200,'gold'),1900)}
 const size=g=>{const f=g.f;return f.sh==='junk'?1:cl(Math.cbrt(g.kg/(f.sh==='deep'?14:f.sh==='eel'?5:f.sh==='flat'?9:9))*1.05,.16,f.k1>50?1.9:1.35)};
 function land_(){gauge(null);if(g.jf){g.jf.hide=1;g.jf=null}g.jm=null;g.st='show';g.stT=0;g.m=thing('fish_'+g.f.id,body(g.f));g.sz=size(g);splash(g.fl[0],g.wy,g.fl[2],1);const f=g.f,a=K(),w=a.fish[f.id],nw=!w,big=w&&g.kg>w[1];a.fish[f.id]=[(w?w[0]:0)+1,Math.max(w?w[1]:0,E.r2(g.kg))];sfx(nw||big?'win':'good');const kg=g.kg<1?Math.round(g.kg*1000)+' g':g.kg.toFixed(1)+' kg',jk=f.sh==='junk';top(f.n,jk?f.t:`${kg}${nw?'. Your first one':big?'. Your biggest':''}\n${f.t}`);ACTS.rise('wild',jk?2:Math.round(6+f.s*14+(nw?14:0)+(f.r<1?40:0)));ACTS.did('fish',f.r<1?1:.4+f.s*.4,{f:f.id});if(typeof RISE!=='undefined'&&RISE.did)RISE.did('fish',1,{f:f.id,kg:g.kg});
  if(f.id==='bottle'){const n=one(NOTES);STREET.jot(n,'A bottle in the water')}
  keys(jk||!f.p?[['Click',f.id==='ray'||f.id==='sunfish'||f.id==='tuna'?'let it go':'put it down']]:[['Click','put it back'],['E','keep it']])}
 function keep(y){const f=g.f;if(!f.p||f.sh==='junk')return next();const a=K();a.creel=a.creel||[];if(a.creel.length>=(a.box||12)){msg('The bag is full. Sell some of them',1500,'bad');return}a.creel.push([f.id,E.r2(g.kg),CT.day]);msg('In the bag',900,'good');g.kept=1;next()}
 function next(){if(!g.kept){splash(WD.x-sin(WD.yaw)*3,g.wy||LAND.SEA,WD.z-cos(WD.yaw)*3,.6);if(g.f.p&&g.f.sh!=='junk'&&R()<.3)msg(one(['It goes. It does not look back','Gone, with a flick','You both feel better']),1300)}bag.push([g.f.id,g.kg,g.kept]);g.kept=0;g.m.hide=1;g.m=null;top('Fishing',`${WN[w]}\n${rd[0]}`);if(bag.length>=(o.limit||99))return ACTS.quit();back()}
 function pack(){const n=bag.filter(b=>FI[b[0]].sh!=='junk'),big=n.sort((a,b)=>b[1]-a[1])[0];done('fish',{q:n.length?cl(.5+n.length*.12,0,1):.3,xp:{},mute:1});if(bag.length)card({t:'A day\'s fishing',b:n.length?`${n.length} fish`:'No fish',s:big?`The biggest was a ${FI[big[0]].n.toLowerCase()}, ${big[1]<1?Math.round(big[1]*1000)+' g':big[1].toFixed(1)+' kg'}.`:'You did get some junk out of the water, which is a public service.',g:[bag.some(b=>b[2])?'The fish market at the port buys what you kept':'',`${Object.keys(K().fish).filter(i=>FI[i]&&FI[i].sh!=='junk').length} of ${REAL.length} kinds caught`]});if(o.done)o.done(bag)}
 const perk=ACTS.perk;return play(G_)}
const NOTES=['A note in a bottle: "If the lighthouse blinks four, two, three, somebody is in trouble or somebody is bored."','A note in a bottle: "Container QRTU 471 0. They never open it. Ask who pays the rent."','A note in a bottle: "The dam says 0000. The dam has always said 0000."','A note in a bottle: "Tell Nadia the parcels are not parcels." It is dated last week.','A note in a bottle, in a child\'s writing: "hello. what is it like there. i am at the beach."'];
/* selling what you kept, by the kilo */
const worth=()=>{const a=K();return(a.creel||[]).map(c=>({c,f:FI[c[0]],v:Math.max(1,Math.round(FI[c[0]].p*c[1]*(CT.day-c[2]>1?.4:1)))}))};
ACTS.fishWorth=worth;ACTS.fishing=start;ACTS.fishPick=pick;
def('fish',{label:p=>'Go fishing',do:p=>{if(ACTS.rain()>.7&&!K().got.rainfish){K().got.rainfish=1;STREET.bark(null,'It is raining properly. The fish will not mind. They are already wet.')}return start(p)}});
})();
