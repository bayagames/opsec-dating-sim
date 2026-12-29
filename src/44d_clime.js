/* ============ THE LIGHT AND THE AIR OF A PLACE ============
   The same sun and the same sky look different everywhere, for a handful of plain reasons, and this keeps track of them for wherever you are:
   how high the sun climbs (nearly overhead at the equator, low and gold all day in the far north, and to the north of you once you're past the
   line), what's in the air (dust over a desert, steam over a jungle, almost nothing on a mountain), how thick the mist lies and how early it goes,
   and what the weather is likely to do. Everything eases from one place into the next, over a few seconds, so you never see it change.
     CLIME.sky    {pk, hs, mi, al} for the hour (33_city.js) and the sky (07h_sky.js)
     CLIME.fog .mist .mh .gr   how far you can see, how much mist, how deep it lies, and the cast of the light
     CLIME.wx(kind,r,h)        what the weather a day had in mind turns into here
   At home nothing is touched: that week's light was set by hand. */
const CLIME=(()=>{const cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t;
const REST={pk:.98,hs:1,d:0,w:0,cl:0,sea:0,fog:1,mist:1,mh:0,gr:[1,1,1]},C={on:0,sky:null,fog:1,mist:1,mh:0,gr:[1,1,1],k:'',t:12,R:null};let cur={...REST,gr:[1,1,1]},to=REST,at=[1e9,1e9],tk=0;
/* dust, wet, clean air; how far you see; mist; the cast of the light */
const B={desert:[.62,0,0,1.0,.05,[1.045,1.0,.93]],semidesert:[.38,0,.1,.9,.15,[1.04,1.0,.94]],steppe:[.16,0,.3,.8,.6,[1.02,1.0,.96]],savanna:[.26,.15,0,1,.6,[1.045,1.0,.92]],med:[.06,.05,.25,.8,.5,[1.03,1.0,.955]],farmland:[0,.15,.1,1,1,[1,1,1]],forest:[0,.2,.15,1,1.15,[.99,1.005,.99]],heath:[0,.25,.15,1.15,1.2,[.975,.99,1.02]],taiga:[0,.05,.5,.8,1.1,[.965,.99,1.035]],tundra:[0,0,.7,.7,.8,[.96,.99,1.04]],alpine:[0,0,.8,.55,.8,[.98,.995,1.025]],wetland:[0,.35,0,1.2,1.5,[.985,1.0,.995]],monsoon:[0,.55,0,1.25,1.4,[1.0,1.01,.965]],jungle:[0,.75,0,1.4,1.6,[.985,1.015,.96]],ice:[0,0,1,.7,.5,[.945,.985,1.05]]};
/* some country makes its own */
const RG={karst:{mist:1.7,mh:34,w:.15},pillar:{mist:2.1,mh:70,w:.1},gorge:{mist:1.5,mh:40},terr:{mist:1.5,mh:22},islet:{mist:.7,w:.1},lake:{mist:1.4,mh:12},volc:{d:.10},salt:{d:-.2,cl:.4},dune:{d:.15},fjord:{mist:1.2,mh:30,cl:.2}};
function find(X,Z){const G2=GLOBE,E=WORLD.E;if(!E||!E.land)return REST;const q=E.land.at(X,Z),R=q.R,w=q.w,o={},h=Math.max(0,G2.height(X,Z,900,o)),c=G2.climate(X,Z,h,o),b=B[c.k]||B.farmland,g=RG[R.k]||{},la=Math.abs(c.la);C.k=c.k;C.t=c.t;C.r=c.r;C.R=R;C.w=w;
 /* no two regions have quite the same air */const v=R.v||[.5,.5,.5,.5,.5,.5],j=w*.30;
 return{pk:cl(1.42-Math.pow(la/53,2)*.44,.22,1.42),hs:cl(c.la/6,-1,1),d:cl(b[0]*(1+(v[3]-.5)*j*2)+(g.d||0)*w,0,1),w:cl(b[1]*(1+(v[4]-.5)*j*2)+(g.w||0)*w,0,1),cl:cl(b[2]+(g.cl||0)*w,0,1),sea:cl((c.t-17)/7,0,1),fog:b[3]*(1+(v[5]-.5)*j*2),mist:b[4]*mix(1,g.mist||1,w),mh:(g.mh||0)*w,gr:b[5].map((x,i)=>x*(1+(v[i]-.5)*.022*w))}}
const q8=(v,s)=>Math.round(v*s)/s;
function step(dt){const w=typeof WORLD!=='undefined'&&WORLD.mode==='world'&&WD.reg==='world';C.on=w?1:0;if(!w){to=REST;at=[1e9,1e9]}else if((tk-=dt)<0||G.meterCut){tk=.5;const d=Math.hypot(GLOBE.dX(WORLD.X-at[0]),WORLD.Z-at[1]);if(d>1.2){if(d>60)G.meterCut||(cur.jump=1);at=[WORLD.X,WORLD.Z];to=find(WORLD.X,WORLD.Z)}}
 const e=G.meterCut||cur.jump||!w?1:Math.min(1,dt*.35);cur.jump=0;for(const k of['pk','hs','d','w','cl','sea','fog','mist','mh'])cur[k]+=(to[k]-cur[k])*e;for(let i=0;i<3;i++)cur.gr[i]+=(to.gr[i]-cur.gr[i])*e;C.fog=cur.fog;C.mist=cur.mist;C.mh=cur.mh;C.gr=cur.gr;C.dust=cur.d;if(typeof CGL!=='undefined'&&CGL.U.warmK)CGL.U.warmK.value=cur.sea;/* warm seas are turquoise over the sand */
 if(!w){C.sky=null;return}/* in steps, so the sums for the sky are done now and then and not every frame */const d=q8(cur.d,20),v=q8(cur.w,20),n=q8(cur.cl,10),m=(1-.55*n)*(1+1.1*v);C.sky={pk:q8(cur.pk,40),hs:q8(cur.hs,10),mi:[m+1.5*d,m+1.8*d,m+2.6*d],al:[1,1-.10*d,1-.42*d],k:[d,v,n].join()}}
C.wx=(kind,r,h)=>{const k=C.k,hot=C.t>19,R=C.R&&C.R.k,ty=C.w>.4?R:'',wetd=kind==='rain'||kind==='drizzle'||kind==='storm';
 if((ty==='karst'||ty==='pillar'||ty==='terr'||ty==='gorge')&&h>4.5&&h<9&&k!=='desert'&&k!=='semidesert')return'dawn';
 if(k==='desert'||k==='semidesert')return kind==='storm'||r(3)<.07&&h>10?'dust':wetd||kind==='cloudy'?r(4)<.12&&k!=='desert'?'cloudy':'fair':kind==='fresh'||kind==='dawn'?'clear':kind;
 if(k==='jungle'||k==='monsoon')return h>13.5&&h<18&&r(5)<.45?r(6)<.4?'storm':'rain':h>5&&h<8.5?'dawn':kind==='clear'?'fair':kind;
 if(k==='savanna'||k==='med')return wetd&&r(4)<.6?'fair':kind;
 if(k==='heath'||k==='wetland')return kind==='clear'&&r(4)<.5?'cloudy':kind==='fair'&&r(4)<.25?'drizzle':kind;
 if((k==='ice'||k==='tundra'||k==='taiga')&&kind==='storm')return'rain';return kind};
C.step=step;C.find=find;C.to=()=>to;return C})();
