/* ============ WHAT THE SKY IS UP TO ============
   Most days the sky is weather (09f_weather.js, 44d_clime.js) and most nights it's stars. This is the rest of it: a thunderhead forty miles
   off with the lightning going inside it, a tornado, a wall of sand coming, clouds like stacked plates over mountains, cloud like the back of a
   fish, rainbows, rings round the sun in cold country, comets, showers of meteors, the sun going out at lunchtime. All of it is rolled from
   the day, the hour and which piece of the world you're standing in, so it's there for anybody who is there, and gone when it's gone.
     SKIES.on        {name: strength} of what's up at the moment
     SKIES.force(k)  for looking at one (null lets go)
     SKIES.wx(kind)  what the weather turns into because of it
     K.sky {name: times seen}
   The drawing of them is in the dome (07h_sky.js), which reads SKIES.U. */
const SKIES=(()=>{const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},PI=Math.PI,h01=(a,b,c)=>GLOBE.h01(a,b,c);
const C={on:{},f:null,ecl:0,wall:0},U=ATMO.EV;let tk=0,fl=0,nx=3,say=0,cty=[],at=[1e9,1e9],gone=0;
/* name, words for it, and how long it has to be there before anybody remarks on it */
const SAY={eclipse:['A total eclipse','Everything stops. Somebody says "Oh," and it is you.'],blood:['A blood moon','It is the colour of a brick. Every dog there ever was would have something to say.'],comet:['A comet','It was last here before there were roads. It is not in any hurry.'],shower:['A meteor shower','One. Then another. Then three, and somebody runs out of wishes.'],bow:['A rainbow','It ends just over there. It always ends just over there.'],bow2:['A double rainbow','The second one is back to front. Look.'],tower:['A thunderhead','It is taller than any mountain on Earth, and it was not there this morning.'],twister:['A tornado','It is a long way off. It does not look as if it is moving, which is the thing to worry about.'],wall:['A wall of dust','It is as high as a city and it makes no noise at all. Not yet.'],lens:['Clouds like stacked plates','They do not move. The wind is going through them at a hundred miles an hour.'],scale:['A mackerel sky','It means rain tomorrow. Or it means fish.'],halo:['A ring round the sun','Ice, ten kilometres up, every piece of it turned the same way.'],flash:['The green flash','The last of the sun went green. You saw it. Nobody is going to believe you.'],pillar:['A pillar of light','It stands on the sun like a candle on a cake.']};
/* three rolls: by the day, by the quarter of the day, and by which 300 km of the world it is */
function roll(){const t=WORLD.t(),h=((t%1440)+1440)%1440/60,d=Math.floor(t/1440),b=Math.floor(t/150),X=WORLD.X,Z=WORLD.Z,p=Math.floor(X/320),q=Math.floor(Z/320),r=i=>h01(p*31+b,q*17+i,7771),n=i=>h01(d,i,7772),l=i=>h01(p*13+d,q*7+i,7773),k=CLIME.k,w=CLIME.R&&CLIME.w>.35?CLIME.R.k:'',cv=WX.cloud,clr=1-sm(.3,.7,cv),f=(t/150)%1,edge=sm(0,.12,f)*sm(1,.88,f),o={};
 const hot=CLIME.t>17,dry=k==='desert'||k==='semidesert',up=w==='volc'||k==='alpine'||w==='crag'||w==='fjord';C.az=r(1)*2*PI-PI;C.r=r(2);
 /* by day */if(l(1)<.035){const c=10+l(2)*6,e=Math.abs(h-c);if(e<.75)o.eclipse=sm(.75,.045,e);}
 if(h>11.5&&h<22.5&&r(3)<(dry?.05:k==='steppe'||k==='farmland'||k==='savanna'||k==='monsoon'||k==='jungle'?.34:hot?.18:.08))o.tower=edge*(1-sm(.8,.98,cv));
 if(h>13&&h<20.5&&(k==='steppe'||k==='farmland'||k==='savanna')&&r(4)<.045)o.twister=edge;
 if(dry&&h>10&&h<20&&r(5)<.11)o.wall=f;
 if(up&&r(6)<.4)o.lens=edge*clr;if(r(7)<.2)o.scale=edge*clr;
 if((k==='ice'||k==='tundra'||k==='taiga'||k==='alpine')&&r(8)<.4||r(8)<.03)o.halo=edge*clr;if((k==='ice'||k==='tundra'||k==='taiga')&&r(9)<.4||r(9)<.05)o.pillar=edge*clr;
 if(WX.wet>.3&&cv<.9&&r(10)<.62)o.bow=sm(.3,.6,WX.wet)*sm(.92,.55,cv);if(o.bow&&r(11)<.35)o.bow2=o.bow;
 if(AIRYs().sea&&l(3)<.5||l(3)<.08)o.flash=clr;
 /* and snow that fell in the night and hasn't gone */{const c=CLIME.t,s=l(4);C.sn=c<-5?.55+.45*s:c<1?s<.7?.25+.9*s:0:c<5&&s<.16?.3+2*s:0}
 /* by night: a comet stays for a couple of weeks */const e=Math.floor((d+h01(7,7,7774)*40)/9);if(h01(e,3,7774)<.24)o.comet=clr*(.45+.55*Math.sin(((d/9)%1)*PI));C.cs=h01(e,5,7774);if(n(1)<.2)o.shower=clr;if(n(2)<.07)o.blood=clr;C.ph=((d+6)%29.5)/29.5;return o}
const AIRYs=()=>({sea:typeof WD!=='undefined'&&WORLD.hAt(WD.x,WD.z)===null||CLIME.R&&G.cam&&G.cam.position.y<60&&GLOBE.height(WORLD.X+Math.cos(1)*3,WORLD.Z,900,{})<0});
/* the glow of big towns on the sky: the three that matter most from here */
function glow(){const X=WORLD.X,Z=WORLD.Z,a=[];for(const c of ATLAS.CITY){if(c.p<9e4)continue;const dx=GLOBE.dX(c.x-X);if(dx>110||dx<-110)continue;const dz=c.z-Z,d=Math.hypot(dx,dz);if(d>110)continue;const k=Math.pow(c.p/1e6,.55)/(1+Math.pow(d/Math.max(4,c.r||6),1.7))*3.2;a.push([dx/(d||1)*Math.min(1,d/((c.r||5)*.7)),dz/(d||1)*Math.min(1,d/((c.r||5)*.7)),k,d])}a.sort((p,q)=>q[2]-p[2]);cty=a.slice(0,3)}
function step(dt){const live=typeof WORLD!=='undefined'&&WORLD.mode==='world'&&WD.reg==='world'&&WORLD.E,cut=G.meterCut,e=cut?1:Math.min(1,dt*.5);
 if(!live){for(const k in U)U[k].value.set(k==='mn'?.5:0,0,0,0);C.on={};CGL.U.snoK&&(CGL.U.snoK.value=0);if(ATMO.ecl){ATMO.ecl=0;ATMO.redo()}at=[1e9,1e9];return}
 if((tk-=dt)<0||cut){tk=.7;C.to=C.f?{[C.f]:C.fk||1,...(C.f==='bow2'?{bow:1}:{})}:roll();if(Math.hypot(GLOBE.dX(WORLD.X-at[0]),WORLD.Z-at[1])>2.5){at=[WORLD.X,WORLD.Z];glow()}}
 const O=C.to||{},v=(k,x)=>{const a=C.on[k]||0,b=O[k]||0,n=a+(b-a)*(k==='eclipse'||k==='wall'?1:e);C.on[k]=n<.004?0:n;return C.on[k]};
 const A=ATMO.cur,day=A?1-A.nk:1,cam=G.cam?G.cam.rotation:null;void cam;
 /* lightning, in the tower and not here */fl=Math.max(0,fl-dt*(fl>.5?8:3));const tw=v('tower'),tr=v('twister');if((tw>.1||tr>.1)&&(nx-=dt)<0){nx=.5+Math.random()*Math.random()*9;fl=.5+Math.random()*.7}
 const az=C.az||0;U.tw.value.set(az,.26+.22*(C.r||0),tw,fl);U.tn.value.set(az+.9+.05*Math.sin(performance.now()/41000),.10+.06*(C.r||0),tr,C.r||0);
 const wl=v('wall');U.wl2.value.set(az,wl>0?sm(.02,.6,wl)*.34*(1-sm(.68,.8,wl)):0,wl>0?1:0,0);C.wall=wl>.56?1:0;
 U.cx.value.set(v('scale'),v('lens'),v('halo'),v('pillar'));U.bw.value.set(Math.max(v('bow'),v('bow2')),C.on.bow2,v('flash'),0);
 const a2=(C.cs||0)*2*PI;U.cm.value.set(a2,.42+.3*(C.cs||0),v('comet'),v('shower'));U.mn.value.set(C.ph===undefined?.5:C.f?.5:C.ph,v('blood'),0,0);
 {const q=CGL.U.snoK,to=C.f==='snow'?1:C.sn||0;if(q)q.value+=(to-q.value)*(cut?1:Math.min(1,dt*.1))}
 const ec=v('eclipse'),q=Math.round(ec*50)/50;if(ATMO.ecl!==q){ATMO.ecl=q;ATMO.redo()}
 for(let i=0;i<3;i++){const c=cty[i];U['g'+i].value.set(c?c[0]:0,c?c[1]:0,c?Math.min(1.3,c[2])*(A?A.nk:0):0,0)}
 /* telling you about it, once, when you could actually see it */if((say-=dt)<0&&day!==undefined&&typeof S!=='undefined'&&S&&S.city&&!C.f){say=1.5;const el=A?A.S[1]:0,see={eclipse:ec>.97,tower:day>.3&&C.on.tower>.6,twister:C.on.twister>.6&&day>.2,wall:wl>.18&&wl<.6,lens:day>.3&&C.on.lens>.6,scale:day>.3&&C.on.scale>.6,halo:day>.6&&el>.15&&C.on.halo>.6,pillar:C.on.pillar>.6&&Math.abs(el)<.06,bow:C.on.bow>.5&&el>.02&&el<.62,bow2:C.on.bow2>.5&&el>.02&&el<.62,flash:C.on.flash>.5&&el<.004&&el>-.006,comet:C.on.comet>.4&&day<.1,shower:C.on.shower>.5&&day<.1,blood:C.on.blood>.5&&day<.1};
  const k=S.city,s=k.sky||(k.sky={}),dn=C.dn||(C.dn={}),d=Math.floor(WORLD.t()/1440);if(!(typeof DLG!=='undefined'&&DLG.open)&&G.cam&&G.cam.position.y<4000)for(const n of['eclipse','twister','wall','flash','bow2','bow','comet','shower','blood','halo','pillar','lens','tower','scale'])if(see[n]&&!dn[n+d]){if(n==='bow'&&see.bow2)continue;dn[n+d]=1;const first=!s[n];s[n]=(s[n]||0)+1;if(typeof WANDER!=='undefined'&&!document.getElementById('newplace')&&(first||n==='eclipse'||n==='twister'||n==='bow2'||n==='flash')){WANDER.title(SAY[n][0],SAY[n][1],'',0);if(first&&typeof ECO!=='undefined'&&ECO.stat)ECO.stat('skies')};break}}}
return Object.assign(C,{step,SAY,force:(k,a)=>{C.f=k;C.fk=a;tk=0;if(k){C.az=C.faz===undefined?0:C.faz;C.r=.5;C.cs=.1;C.to=null}},wx:k=>C.wall?'dust':C.on.twister>.3?'cloudy':C.on.eclipse>.02&&(k==='rain'||k==='storm'||k==='cloudy'||k==='drizzle')?'fair':k,N:Object.keys(SAY).length})})();
