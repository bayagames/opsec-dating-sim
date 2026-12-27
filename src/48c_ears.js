/* ============ EARS ============
   What you hear in the open city and across the planet, and the machines that go past you.
   Beds: where are you (under a roof, in a street, in a field, by the sea, in what climate, at what hour), and so which
   loop from 13d_world.js plays. Music: the continent's own tune by day, the night music after dark, and one tune for the
   top of the climb. Machines: the nearest few aircraft and trains each get a voice made live out of filtered noise and a
   few oscillators, because what matters about them is how they change: the roar arriving, the pitch falling as they pass. */
const EARS=(()=>{
const W=WORLD,cl=(x,a,b)=>x<a?a:x>b?b:x,hyp=Math.hypot,sm=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
const open=()=>S&&S.inWorld&&(WD.reg==='city'||WD.reg==='world')&&!S.hz;
/* ---------- where am I ---------- */
const H={t:0,urb:0,sea:0,k:'farmland',cont:'hes',hr:12,key:null};
/* how far into a town: 1 in the middle, 0 at its edge */
function urban(X,Z){const c=ATLAS.nearest(X,Z);if(!c)return 0;const d=hyp(c.x-X,c.z-Z),r=c.r||3;return cl(1.15-d/r,0,1)}
function look(){const[X,Z]=W.toMap(WD.x,WD.z),E=W.E;H.urb=urban(X,Z);const c=ATLAS.country(X,Z);if(c)H.cont=c.G.c;const b=E&&E.bio(X,Z);if(b)H.k=b.k;
 let n=0;if(E)for(let i=0;i<8;i++)for(const r of[.09,.24]){const h=E.base(X+Math.cos(i*.785)*r,Z+Math.sin(i*.785)*r,300);if(h<-.4)n+=r<.1?2:1}H.sea=n>=5?1:0;
 H.hr=((W.t()/60)%24+24)%24}
const night=()=>H.hr<5.4||H.hr>20.8;
const BED={forest:['woods','fieldnight'],taiga:['woods','snow'],farmland:['meadow','fieldnight'],heath:['moor','fieldnight'],med:['meadow','fieldnight'],steppe:['moor','fieldnight'],semidesert:['dry','fieldnight'],desert:['dry','dry'],savanna:['dry','fieldnight'],monsoon:['jungle','junglenight'],jungle:['jungle','junglenight'],wetland:['jungle','junglenight'],alpine:['moor','snow'],tundra:['snow','snow'],ice:['snow','snow']};
/* what sort of roof is over you: 'plane' | 'train' | 'terminal' | 'station' | 'room' | null */
let roofT=0,roofV=null;
function roof(){if(typeof SEA!=='undefined'&&SEA.in){const u=SEA.in;return typeof u.k==='number'&&indoors(u)?'ship':null}if(FLY.in||FLY.ride)return'plane';if(RAIL.in||RAIL.ride)return'train';if(typeof INN!=='undefined'&&INN.id)return'room';const n=performance.now();if(n-roofT>300){roofT=n;roofV=null;const h=FLY.here();if(h&&h.in)roofV='terminal';else if(RAIL.here&&W.T){const c=RAIL.here,S=W.T.station(c),M=W.toMap(WD.x,WD.z);if(GLOBE.dist(M[0],M[1],S.x,S.z)<.085)roofV='station'}}return roofV}
/* [music, air] for audioPlace (13_audio.js), or null if this is somewhere that already has its own */
function place(){if(!open())return null;const t=performance.now();if(t-H.t>900){H.t=t;try{look()}catch(e){}}const r=roof(),nt=night();
 let m=nt?'night':H.cont;if(!MUSIC[m])m='hes';
 if(r==='plane'){const q=FLY.ride,up=q&&q.ph==='fly'&&(q.y||0)>5000;return[up?'aloft':null,null]}
 if(r==='ship')return[m,null];if(r==='train')return[m,'train'];if(r==='terminal')return[null,'terminal'];if(r==='station')return[m,'station'];if(r==='room')return[m,'room'];
 const ap=FLY.near&&FLY.near[0];if(ap&&ap.d<2.6&&!H.home)return[m,'wind'];/* an airfield is mostly wind */
 if(H.sea&&H.urb<.75)return[m,'shore'];if(H.urb>.12)return[m,nt?'streetnight':'street'];const b=BED[H.k]||BED.farmland;return[m,b[nt?1:0]]}
/* ---------- machines ---------- */
const nz=(type,f,q,dst)=>{const s=AC.createBufferSource();s.buffer=ctxNoise();s.loop=true;const g=gain(AC,dst,0),b=filt(AC,g,type,f,q);s.connect(b);s.start(0,Math.random());return{b,g,stop:()=>{try{s.stop()}catch(e){}}}};
const osc=(ty,f,dst)=>{const o=AC.createOscillator(),g=gain(AC,dst,0);o.type=ty;o.frequency.value=f;o.connect(g);o.start();return{o,g,stop:()=>{try{o.stop()}catch(e){}}}};
/* an aircraft from outside: the tearing rumble behind it, the fan in front of it */
class Jet{constructor(){this.out=gain(AC,AU.amb,0);this.pan=pan(AC,0);this.pan.connect(this.out);this.air=filt(AC,this.pan,'lowpass',9000,.3);this.n=[this.low=nz('lowpass',180,.5,this.air),this.mid=nz('bandpass',620,.4,this.air),this.hi=nz('bandpass',2600,.6,this.air),this.fan=osc('sawtooth',900,this.air),this.f2=osc('sine',1810,this.air)];this.d0=0}
 set(u,d,side,rate,p,dt){const t=AC.currentTime,D=cl(1-rate/340,.82,1.18),b=u.m.t==='w'?1.35:u.m.t==='s'?.7:1,g=cl(60/(d+30),0,1.1),k=.14;this.out.gain.setTargetAtTime(g*b*(u.in?.25:1),t,k);if(this.pan.pan)this.pan.pan.setTargetAtTime(side*.8,t,k);/* air eats the top first */this.air.frequency.setTargetAtTime(cl(16000/(1+d/260),260,15000)*(u.in?.12:1),t,k);
  this.low.g.gain.setTargetAtTime(.25+p*1.5,t,k);this.low.b.frequency.setTargetAtTime((110+p*170)*D,t,k);this.mid.g.gain.setTargetAtTime(.03+p*.55,t,k);this.mid.b.frequency.setTargetAtTime((420+p*420)*D,t,k);this.hi.g.gain.setTargetAtTime(.03+p*.12,t,k);
  const f=(520+p*1500)*(u.m.t==='w'?.8:1.05)*D;this.fan.o.frequency.setTargetAtTime(f,t,.2);this.f2.o.frequency.setTargetAtTime(f*2.02,t,.2);this.fan.g.gain.setTargetAtTime(.004+.012*p,t,k);this.f2.g.gain.setTargetAtTime(.012+.02*p,t,k)}
 off(){this.out.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>{for(const n of this.n)n.stop();this.out.disconnect()},2600)}}
/* a train from outside: air and rolling steel, the motors' note, and the joints in the rail */
class Trn{constructor(){this.out=gain(AC,AU.amb,0);this.pan=pan(AC,0);this.pan.connect(this.out);this.air=filt(AC,this.pan,'lowpass',9000,.3);this.n=[this.roll=nz('lowpass',300,.6,this.air),this.hiss=nz('bandpass',1700,.6,this.air),this.mot=osc('sawtooth',90,filt(AC,this.air,'lowpass',900,.8)),this.ring=nz('bandpass',3100,9,this.air)];this.j=0;this.horn=0}
 set(u,d,side,rate,v,dt){const t=AC.currentTime,D=cl(1-rate/340,.8,1.2),s=cl(v/45,0,1.4),g=cl(26/(d+16),0,1.1)*(u.in?.3:1);this.out.gain.setTargetAtTime(g,t,.12);if(this.pan.pan)this.pan.pan.setTargetAtTime(side*.8,t,.12);this.air.frequency.setTargetAtTime(cl(15000/(1+d/140),300,14000),t,.12);
  this.roll.g.gain.setTargetAtTime(.06+s*1.5,t,.15);this.roll.b.frequency.setTargetAtTime((130+s*330)*D,t,.15);this.hiss.g.gain.setTargetAtTime(s*s*.32,t,.15);this.ring.g.gain.setTargetAtTime(v>.5&&v<9?.03+.03*Math.sin(t*3.1):0,t,.1);
  /* the motors step up in pitch as it pulls away, then hold */const z=v<4?140+v*45:v<11?210+(v-4)*42:300+(v-11)*9;this.mot.o.frequency.setTargetAtTime(z*D,t,.08);this.mot.g.gain.setTargetAtTime(v>.2?.05*cl(1.3-s,.2,1):.012,t,.12);
  if(v>3&&d<140){this.j-=dt*v;if(this.j<=0){this.j+=18.5;const q=cl(.5*g,0,.4);for(const a of[0,2.4/v]){hit(AC,this.air,t+a,q*1.6,.07,260,.9);hit(AC,this.air,t+a,q*.5,.03,1500,1.4)}}}}
 blow(b){const t=AC.currentTime;for(const[a,l,k]of[[0,.55,1],[.62,.9,.84]])for(const f of(b?[277,349,415]:[311,392]))tone(AC,this.air,t+a,f*k,l,{type:'sawtooth',v:.09,a:.04,r:.18,sus:1,lp:1700})}
 off(){this.out.gain.setTargetAtTime(0,AC.currentTime,.3);setTimeout(()=>{for(const n of this.n)n.stop();this.out.disconnect()},2000)}}
/* a ship: something very big turning over slowly, and the water it's shoving out of the way */
class Shp{constructor(){this.out=gain(AC,AU.amb,0);this.pan=AC.createStereoPanner?AC.createStereoPanner():gain(AC,this.out,1);if(this.pan.pan)this.pan.connect(this.out);this.air=filt(AC,this.pan,'lowpass',900,.5);this.n=[this.eng=nz('lowpass',74,1.1,this.air),this.wash=nz('bandpass',620,.35,this.air),this.a=osc('sawtooth',37,this.air),this.b=osc('triangle',55.6,this.air)]}
 set(u,d,side,rate,v,dt){const t=AC.currentTime,z=u.k===0?1.5:u.k==='trawl'?2.1:u.k===1?1.1:.86,s=cl((u.v||0)/12,0,1);this.out.gain.setTargetAtTime(cl(60/(d+70),0,.8)*(u.in?.35:1),t,.2);if(this.pan.pan)this.pan.pan.setTargetAtTime(side*.7,t,.2);this.air.frequency.setTargetAtTime(cl(3800/(1+d/160),180,3600),t,.2);this.eng.g.gain.setTargetAtTime(.5+s*.5,t,.4);this.wash.g.gain.setTargetAtTime(.02+s*.34,t,.4);this.a.o.frequency.setTargetAtTime(37*z*(.72+s*.4),t,.6);this.b.o.frequency.setTargetAtTime(55.6*z*(.72+s*.4),t,.6);this.a.g.gain.setTargetAtTime(.035+.03*s+.012*Math.sin(t*5.1*z),t,.05);this.b.g.gain.setTargetAtTime(.05+.03*s,t,.3)}
 off(){this.out.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>{for(const n of this.n)n.stop();this.out.disconnect()},2400)}}
/* three notes, very low, for as long as somebody's arm is on it */
function horn(r,d){if(!AC||AC.state!=='running')return;const u=r&&r.u||r||{},z=u.k===0?1.5:u.k==='trawl'?2.2:u.k===1?1.12:.84,t=AC.currentTime,g=gain(AC,AU.amb,cl(90/((d||60)+60),.05,.8)),lp=filt(AC,g,'lowpass',cl(2600/(1+(d||60)/300),240,1500),.6);for(const[f,v]of[[73.4,.2],[92.5,.14],[110,.12]])tone(AC,lp,t+Math.random()*.03,f*z,u.k===0?1.3:2.9,{type:'sawtooth',v,a:.09,r:.5,sus:1});setTimeout(()=>g.disconnect(),7000)}
/* aboard: the hum comes up through the floor, the sea's outside the glass until you open the door */
const indoors=u=>{const P=u.P,q=SEA.inU(u,WD.x,WD.z),y=WD.y-u.y;return y<P.dk-1||y<P.top-1&&q[0]>P.l0-.2&&q[0]<P.l1+.2&&Math.abs(q[1])<P.Wi-.1};
let HL=null;class Hull{constructor(){this.out=gain(AC,AU.amb,0);this.n=[this.low=nz('lowpass',62,1.2,this.out),this.wash=nz('bandpass',520,.3,this.out),this.wind=nz('bandpass',1500,.4,this.out),this.a=osc('triangle',41,this.out),this.b=osc('sine',82.6,this.out)];this.cr=3}
 set(u,dt){const t=AC.currentTime,s=cl((u.v||0)/12,0,1),i=indoors(u),op=u.op||0;this.out.gain.setTargetAtTime(.6,t,.8);this.low.g.gain.setTargetAtTime(i?.5+.3*s:.24,t,.5);this.wash.g.gain.setTargetAtTime((i?.05:.3)*(.12+s*.88)*(1+.35*Math.sin(t*.9)*op),t,.35);this.wash.b.frequency.setTargetAtTime(i?260:620,t,.4);this.wind.g.gain.setTargetAtTime(i?.004:.03+.12*s+.03*op*Math.sin(t*.43),t,.5);this.a.g.gain.setTargetAtTime(i?.05:.02,t,.5);this.b.g.gain.setTargetAtTime(i?.018:.006,t,.5);
  /* things that creak */if(i&&op>.3&&(this.cr-=dt)<0){this.cr=3+Math.random()*7;const f=170+Math.random()*160;tone(AC,this.out,t,f,.5+Math.random()*.5,{type:'sawtooth',v:.012*op,a:.1,r:.3,sus:1,lp:900,slide:f*(1.1+Math.random()*.25)})}}
 off(){this.out.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>{for(const n of this.n)n.stop();this.out.disconnect()},2200)}}
function hull(dt){const u=typeof SEA!=='undefined'&&SEA.in;if(!u||typeof u.k!=='number'||!open()){if(HL){HL.off();HL=null}return}if(!HL)HL=new Hull();HL.set(u,dt)}
const VO=new Map();
/* how hard its engines are working, 0 to 1 */
function push(u){if(u.st==='on')return u.go<3?.12:0;const s=u.s||0;if(u.gear&&(u.alt||0)<3&&s<18)return.14+.02*s/18;if(u.st==='out'||u.ph==='out'){return(u.alt||0)<3?cl(.35+s/30,0,1):cl(1-(u.alt||0)/9000,.6,1)}return(u.alt||0)<3?cl(s/70,.15,.75):.38}
function voices(dt){const want=[],ex=WD.x,ey=WD.eye,ez=WD.z,cam=G.cam,rx=cam.matrixWorld.elements[0],rz=cam.matrixWorld.elements[2],rf=roof(),shut=rf&&rf!=='station';
 if(!FLY.ride)for(const u of FLY.units){if(!u.n||FLY.in===u)continue;const p=push(u);if(!p)continue;const dx=u.n[0]-ex,dy=u.n[1]-ey,dz=u.n[2]-ez,d=hyp(dx,dy,dz);if(d<4200)want.push({id:'j'+u.id,K:Jet,u,d,dx,dz,p,w:d/(p+.15)/(u.m.t==='w'?1.4:1)})}
 if(!FLY.ride)for(const u of RAIL.units){if(!u.C||!u.C.length||RAIL.in===u||RAIL.ride===u)continue;let b=null,bd=1e9;for(const c of u.C){const d=hyp(c.x-ex,c.y-ey,c.z-ez);if(d<bd){bd=d;b=c}}if(bd<700)want.push({id:'t'+u.id,K:Trn,u,d:bd,dx:b.x-ex,dz:b.z-ez,p:u.v||0,w:bd*3})}
 if(typeof SEA!=='undefined')for(const u of SEA.units){if(SEA.in===u)continue;const dx=u.x-ex,dz=u.z-ez,d=Math.max(0,hyp(dx,dz)-u.P.L*.4);if(d<1500&&(u.v>.3||d<260)){want.push({id:'s'+u.id,K:Shp,u,d,dx,dz,p:u.v||0,w:d*1.6});/* she blows when she casts off */if(u.st==='out'&&u.since<4&&!u.hn){u.hn=1;horn(u,d)}}}
 want.sort((a,b)=>a.w-b.w);const on=new Set();for(const q of want.slice(0,4)){let v=VO.get(q.id);if(!v){v=new q.K();v.d0=q.d;v.r=0;VO.set(q.id,v)}on.add(q.id);const r=cl((q.d-v.d0)/Math.max(dt,.004),-300,300);v.r+=(cl(r,-300,300)-v.r)*Math.min(1,dt*5);v.d0=q.d;const l=hyp(q.dx,q.dz)||1,side=(q.dx*rx+q.dz*rz)/l*cl(l/6,0,1);q.u.in=shut?1:0;v.set(q.u,q.d,side,v.r,q.p,dt);if(q.K===Trn&&!v.horn&&q.p>20&&q.d<330&&q.d>120&&v.r<-12){v.horn=1;v.blow(q.u.q&&q.u.q.fast)}}
 for(const[id,v]of VO)if(!on.has(id)){v.off();VO.delete(id)}}
/* ---------- inside the cabin ---------- */
let CB1=null,ph='',thud=0,bing=0,was={};
class Cabin{constructor(){this.out=gain(AC,AU.amb,0);this.n=[this.low=nz('lowpass',150,.4,this.out),this.mid=nz('bandpass',430,.35,this.out),this.air=nz('bandpass',2300,.3,this.out),this.rum=nz('lowpass',70,.8,this.out),this.w1=osc('triangle',400,this.out),this.w2=osc('sine',806,this.out)]}
 set(r,u,dt){const t=AC.currentTime,s=u.s||0,gr=(u.alt||0)<1,wide=u.m.t==='w'?.8:u.m.t==='s'?1.3:1;let p=push({...u,st:r.ph==='in'?'in':'out',ph:r.ph==='in'?'in':'out'});if(r.ph==='fly')p=r.up||(r.s<r.L*.3&&r.y<r.top*.96)?.85:(r.L-r.s)<r.L*.3&&r.y<r.top*.96?.3:.55;if(r.ph==='in'&&gr&&s>28)p=.95;/* reverse thrust */
  this.p=(this.p===undefined?.1:this.p)+(p-(this.p||0))*Math.min(1,dt*.7);const q=this.p,al=cl((u.alt||r.y||0)/9000,0,1);this.out.gain.setTargetAtTime(.55,t,.6);this.low.g.gain.setTargetAtTime((.24+q*.7)*wide,t,.2);this.low.b.frequency.setTargetAtTime(110+q*120,t,.3);this.mid.g.gain.setTargetAtTime((.05+q*.3)*wide,t,.2);this.air.g.gain.setTargetAtTime(.045+.05*al+(s>40?.03:0),t,.5);this.rum.g.gain.setTargetAtTime(gr?cl(s/60,0,1)*1.5:0,t,.08);
  const f=(300+q*420)*(u.m.t==='w'?.75:1);this.w1.o.frequency.setTargetAtTime(f,t,.5);this.w2.o.frequency.setTargetAtTime(f*2.015,t,.5);this.w1.g.gain.setTargetAtTime(.012+.02*q,t,.4);this.w2.g.gain.setTargetAtTime(.004+.007*q,t,.4)}
 off(){this.out.gain.setTargetAtTime(0,AC.currentTime,.5);setTimeout(()=>{for(const n of this.n)n.stop();this.out.disconnect()},2600)}}
const chime=(two)=>{const t=AC.currentTime;for(const[a,m]of(two?[[0,76],[.42,72]]:[[0,74]])){tone(AC,AU.world,t+a,mtof(m),1.3,{v:.075,a:.004,r:1.2});tone(AC,AU.world,t+a,mtof(m)*2,.6,{v:.018,a:.004,r:.55})}};
/* the airport's own four notes before somebody speaks */
const gong=(i)=>{const t=AC.currentTime,S=[[72,76,79,84],[79,76,72,67],[67,72,74,79],[76,72,74,67],[74,78,81,86],[69,72,76,81]][(i||0)%6];S.forEach((m,k)=>{for(const[f,v]of[[1,.07],[2,.02],[3.01,.008]])tone(AC,AU.world,t+k*.34,mtof(m)*f,1.7,{v,a:.006,r:1.6})})};
const bump=v=>{const t=AC.currentTime;hit(AC,AU.world,t,v,.35,110,.7,'lowpass');hit(AC,AU.world,t+.05,v*.5,.12,900,.8);for(let i=0;i<7;i++)hit(AC,AU.world,t+.16+i*.09+Math.random()*.03,v*.18,.05,1700+Math.random()*900,2)};/* the lockers */
function cabin(dt){const r=FLY.ride,u=r?r.u:FLY.in;if(!r&&!u||!open()){if(CB1){CB1.off();CB1=null}was={};return}if(!CB1)CB1=new Cabin();const q=r||{ph:u.st==='in'?'in':'out',s:0,L:1,y:0};if(!u.m)return;CB1.set(q,u,dt);
 if(!r)return;const gr=(u.alt||0)<.6,s=u.s||0;if(was.gr!==undefined){if(!was.gr&&gr&&r.ph==='in')bump(.5);if(was.gr&&!gr&&r.ph==='out'){hit(AC,AU.world,AC.currentTime+.2,.12,.3,90,.8,'lowpass')}if(was.gear!==undefined&&was.gear!==u.gear){const t=AC.currentTime;tone(AC,AU.world,t,190,1.5,{type:'sawtooth',v:.012,a:.2,r:.4,sus:1,lp:600,slide:240});hit(AC,AU.world,t+1.6,.25,.3,120,.7,'lowpass')}const lit=r.ph!=='fly'||r.y<r.top*.97;if(was.lit!==undefined&&was.lit!==lit)chime(lit)}
 was={gr,gear:u.gear,lit:r.ph!=='fly'||r.y<r.top*.97};
 /* joints between the slabs */if(gr&&s>2){thud-=dt*s;if(thud<=0){thud+=7.6;const v=cl(s/70,0,1)*.16+.02;hit(AC,AU.world,AC.currentTime,v,.09,95,.8,'lowpass')}}}
let T1=0;W.HK.push(dt=>{if(!AU||!AC||AC.state!=='running')return;if(!open()||SETTINGS.space===false&&!FLY.ride){for(const[id,v]of VO){v.off();VO.delete(id)}cabin(dt);hull(dt);return}T1-=dt;voices(dt);cabin(dt);hull(dt)});
return{horn,place,look,H,roof,chime,gong,bump,VO,get cabin(){return CB1},night}})();
