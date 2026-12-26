/* ============ AUDIO ============ */
/* All sound is synthesised with Web Audio. Area music and ambience loops are rendered once with an
   OfflineAudioContext (seamless: the tail is cross-faded into the head) and then looped; UI sounds are
   generated live. Three buses (music, ambience, effects) into a master, a gentle compressor and a limiter.
   The tunes, the instruments, the ambiences and the list of which scene gets which music are in 13b_music.js. */
let AC=null,AU=null;
function audioOn(){
 if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return}
 const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
 try{AC=new Ctx();}catch(e){AC=null;return}
 const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=12;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.25;
 // the limiter only ever catches the frights
 const lim=AC.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;lim.release.value=.12;comp.connect(lim);lim.connect(AC.destination);
 const mk=()=>{const g=AC.createGain();return g};
 AU={master:mk(),music:mk(),amb:mk(),sfx:mk(),world:mk(),out:lim,buf:{},pending:{},pos:{},rot:null,cur:{music:null,amb:null},want:{music:null,amb:null},t:0,bg:null};
 AU.master.connect(comp);AU.music.connect(AU.master);AU.amb.connect(AU.master);AU.sfx.connect(AU.master);AU.world.connect(AU.sfx);
 const n=AC.sampleRate*.12;AU.nb=AC.createBuffer(1,n,AC.sampleRate);const d=AU.nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
 applyVolumes();
 // warm up the loops you're most likely to hear first, when the browser is idle
 const idle=window.requestIdleCallback||(f=>setTimeout(f,400));idle(()=>{getLoop('music','title');getLoop('music',S&&S.day===0?'home':'con');getLoop('amb','hum')});
}
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,audioOn,{passive:true}));
const OUT=2.4;
function applyVolumes(){if(!AU)return;const v=SETTINGS.vol,c=x=>x*x,t=AC.currentTime;
 AU.master.gain.setTargetAtTime(c(v.master)*OUT,t,.05);AU.music.gain.setTargetAtTime(c(v.music)*1.5,t,.05);AU.amb.gain.setTargetAtTime(c(v.amb)*1.1,t,.05);AU.sfx.gain.setTargetAtTime(c(v.sfx)*.8,t,.05)}
/* ---------- scene → loops ---------- */
const AREA_AUD={undercroft:['tense','plantroom'],undstairs:['tense','plantroom'],coachA:['home','train'],coachB:['home','train'],coachC:['home','train'],coachD:['home','train'],flat:['home','home'],stairs:['home','home'],bakery:['home','bakery'],bakehouse:['home','bakery'],livingroom:['home','home'],kitchen:['home','home'],bathroom:['home','home'],boxroom:['home','home'],bedroom:['home','home'],hometerrace:['home','street'],office:['hotel','office'],lindaoffice:['hotel','office'],station:['home','station'],leftlug:['home','train'],platform:['home','station'],
 plaza:['night','street'],vestibule:['con','hum'],foyer:['con','hum'],lobby:['hotel','lobby'],cafe:['hotel','lobby'],luggage:['hotel','hotel'],backstairs:['hotel','hotel'],bar:['bar','bar'],terrace:['bar','garden'],
 walkway:['con','hum'],ringN:['con','hum'],ringE:['con','hum'],ringS:['con','hum'],courtyard:['night','garden'],hallA:['hall','hall'],backstage:['hall','room'],hallB:['hall','room'],vendor:['con','hum'],villagerow:['con','hum'],
 lockpick:['con','room'],ctf:['con','room'],soc:['con','room'],carhack:['con','room'],ics:['con','room'],soceng:['con','room'],food:['con','hum'],cosplay:['con','hum'],lounge:['night','room'],naps:['night','hotel'],
 security:['tense','hotel'],mdf:['tense','plantroom'],service:['tense','hotel'],stafffw:['tense','hotel'],staffc:['tense','hotel'],dock:['tense','street'],
 gallery:['con','hum'],skybridge:['hotel','lobby'],hotelL1:['hotel','hotel'],mezz:['hotel','lobby'],meeting:['hotel','hotel'],gym:['hotel','hotel'],lumenlounge:['tense','hotel'],fcterrace:['night','garden'],vrL1:['con','hum'],
 workshopA:['con','room'],workshop:['con','room'],hwv:['con','room'],creator:['con','room'],arcade:['arcade','arcade'],conops:['con','room'],press:['con','room'],speakers:['hotel','room'],quiet:['night',null],
 basement:['tense','hotel'],carpark:['tense','hotel'],noc:['tense','plantroom'],plant:['tense','plantroom'],tunnel:['tense','plantroom'],conroof:['night','wind'],
 promenade:['hotel','lobby'],lifts:['hotel','lobby'],grill:['bar','bar'],pdining:['bar','bar'],hkitchen:['tense','hotel'],backoffice:['hotel','hotel'],boutique:['hotel','lobby'],ballroom:['hotel','lobby'],library:['hotel','room'],
 lanes:['bar','bar'],karaoke:['party','bar'],hotelwc:['hotel','lobby'],crew:['con','room'],lostprop:['con','room'],greenroom:['hall','room'],production:['hall','room'],wcn:['con','room'],wcn1:['con','room'],wcs:['con','room'],cloak:['con','hum'],firstaid:['night','room'],calm:['night',null],kids:['con','room'],
 hotelL2:['hotel','hotel'],pool:['night','pool'],spa:['night','pool'],foyerG:['con','hum'],foyerG2:['con','hum'],ring2:['con','hum'],link:['hotel','lobby'],garden:['night','garden'],hallC:['con','hum'],badgelab:['con','hum'],hallBback:['tense','hotel'],stores:['tense','hotel'],
 kitchenC:['tense','hotel'],breakroom:['tense','room'],neconc:['con','hum'],neconc2:['con','hum'],constore:['con','hum'],demostage:['con','hum'],seconc:['con','hum'],seconc1:['con','hum'],aero:['con','room'],
 tabletop:['con','room'],film:['night','room'],skygarden:['night','garden'],tunnelN:['tense','plantroom'],
 corridor:['hotel','hotel'],room1337:['hotel','hotel'],room1336:['party','bar'],housekeeping:['hotel','hotel'],stairwell:['hotel','hotel'],roof:['night','wind'],plantdeck:['night','wind']};
const NIGHT_AMB={garden:'gardennight'},ROT={con:['con','con2'],con2:['con2','con']};
const BG_AUD={carriage:['home','train'],con:['con','hum'],lock:['con','room'],ctf:['con','room'],soc:['con','room'],stream:['con','hum'],hotel:['hotel','hotel'],roof:['night','wind'],dawn:['night','wind'],stage:['hall','hall'],keynote:['hall','hall'],vendor:['con','hum'],party:['party','bar'],void:['tense',null],flat:['home','home'],bakery:['home','bakery'],office:['hotel','office'],train:['home','station'],cos:['con','hum'],chill:['night','room'],bar:['bar','bar'],lobby:['hotel','lobby'],garden:['night','garden'],terrace:['bar','garden'],plantdeck:['night','wind'],conroof:['night','wind'],undercroft:['tense','plantroom'],plant:['tense','plantroom'],pool:['night','pool'],station:['home','station'],platform:['home','station'],ballroom:['hotel','lobby'],library:['hotel','room'],corridor:['hotel','hotel']};
/* a scene can ask for its own music (SCORE in 13b_music.js, or [music x] in a script). undefined means "whatever this place plays" */
let MUSCUE;
function musicCue(k){MUSCUE=k==='auto'?undefined:k==='off'?null:k;if(AU)AU.t=0}
const cueKey=k=>k==='@lace'?(S&&S.f.bar7?'lacewing7':'lacewing'):k;
function audioScene(){const r=audioPlace();if(MUSCUE!==undefined&&S&&!S.hz&&!$('title').classList.contains('on'))r[0]=cueKey(MUSCUE);if(S&&S.slot>=4&&NIGHT_AMB[r[1]])r[1]=NIGHT_AMB[r[1]];return r}
function audioPlace(){
 // the title stays silent through loading and "press any key"; the music comes in with the menu
 if($('title').classList.contains('on'))return typeof TS!=='undefined'&&TS.stage==='menu'?['title',null]:[null,null];
 if(!S)return['night',null];
 if(S.hz)return[null,null];
 if(S.ending)return(BG_AUD[CURBG]||['night',null]).slice();
 const vn=$('vn').classList.contains('on'),dimmed=$('bg').classList.contains('bg-dim');
 if(vn&&!dimmed&&CURBG&&BG_AUD[CURBG])return BG_AUD[CURBG].slice();
 if(typeof EARS!=='undefined'){const e=EARS.place();if(e)return e}
 if(S.inWorld&&G.ok&&WD.area&&AREA_AUD[WD.area])return AREA_AUD[WD.area].slice();
 if(S.inWorld&&G.ok){const a=areaAt(WD.reg,WD.x,WD.z,WD.y);if(a&&AREA_AUD[a])return AREA_AUD[a].slice()}
 return(BG_AUD[CURBG]||['con','hum']).slice();
}
/* with no 3D there's no frame loop to drive this, so it keeps its own time */
setInterval(()=>{if(AU&&performance.now()-(AU.tk||0)>1200)audioTick(1)},600);
function audioTick(dt){
 if(!AU)return;AU.tk=performance.now();AU.t-=dt;if(AU.t>0)return;AU.t=.4;
 const[m,a]=audioScene();setLoop('music',MUSCUE!==undefined&&S?m:musicRest(m));setLoop('amb',a);
 // muffle everything a little while the phone is open
 const muff=$('ov').classList.contains('phoneov');AU.master.gain.setTargetAtTime(SETTINGS.vol.master**2*OUT*(muff?.6:1),AC.currentTime,.2);
}
/* walking about, the music plays twice round and then leaves you with the building for a while; when it comes back it
   may be the place's other tune. (The title and the tense places never stop.) */
function musicRest(m){const now=AC.currentTime;let r=AU.rot;if(!m||m==='title'||m==='tense'){AU.rot=null;return m}
 if(!r||r.base!==m){const alt=ROT[m];r=AU.rot={base:m,i:alt&&S&&S.slot>=3?1:0,end:0,rest:0}}
 const L=ROT[m],key=L?L[r.i%L.length]:m;if(r.rest){if(now<r.rest)return null;r.rest=0;r.i++;r.end=0;return L?L[r.i%L.length]:m}
 const c=AU.cur.music;if(!r.end){if(c&&c.key===key)r.end=c.t0+c.dur*2-1.5;return key}
 if(now>r.end){r.rest=now+26+Math.random()*30;return null}return key}
function setLoop(bus,key){
 if(AU.want[bus]===key)return;AU.want[bus]=key;
 const cur=AU.cur[bus],cue=bus==='music'&&MUSCUE!==undefined;
 if(cur){const t=AC.currentTime,F=cue&&key===null?.9:bus==='music'?2.2:1.6;AU.pos[bus+cur.key]=[(cur.off+t-cur.t0)%cur.dur,t];cur.g.gain.cancelScheduledValues(t);cur.g.gain.setValueAtTime(cur.g.gain.value,t);cur.g.gain.linearRampToValueAtTime(0,t+F);const s=cur.s;setTimeout(()=>{try{s.stop()}catch(e){}},F*1000+200);AU.cur[bus]=null}
 if(!key)return;
 getLoop(bus,key).then(buf=>{if(!buf||AU.want[bus]!==key||AU.cur[bus])return;
  const s=AC.createBufferSource();s.buffer=buf;s.loop=true;const g=AC.createGain();g.gain.value=0;s.connect(g);g.connect(AU[bus]);
  // music starts at its beginning, or carries on if you only stepped out for a moment; a room is already going on
  const t=AC.currentTime,was=AU.pos[bus+key],off=was&&t-was[1]<60?was[0]:bus==='music'?0:Math.random()*buf.duration;
  s.start(t,off);g.gain.linearRampToValueAtTime(1,t+(bus==='music'&&!off?.5:2));AU.cur[bus]={s,g,key,t0:t,off,dur:buf.duration}});
}
/* the title theme renders while the game boots: an offline render needs no click or key press, only playing it does,
   so it's ready the moment you press a key on the title screen */
const PREBUF={};
function preRender(bus,key){const k=bus+':'+key,D=(bus==='music'?MUSIC:AMBS)[key];if(!D||PREBUF[k])return;if(!D.rms)D.rms=(bus==='music'?MUSIC_LVL:AMB_LVL)*(D.lvl||1);
 try{PREBUF[k]=renderSoon(D,()=>true).catch(()=>null)}catch(e){}}
setTimeout(()=>preRender('music','title'),300);
function getLoop(bus,key){
 const k=bus+':'+key;const D=(bus==='music'?MUSIC:AMBS)[key];if(D&&!D.rms)D.rms=(bus==='music'?MUSIC_LVL:AMB_LVL)*(D.lvl||1);if(AU.buf[k])return Promise.resolve(AU.buf[k]);if(AU.pending[k])return AU.pending[k];
 if(PREBUF[k]){const p=PREBUF[k].then(b=>{delete AU.pending[k];if(b)AU.buf[k]=b;return b});delete PREBUF[k];return AU.pending[k]=p}
 const def=(bus==='music'?MUSIC:AMBS)[key];if(!def)return Promise.resolve(null);
 const p=renderSoon(def,()=>AU.want[bus]===key).then(b=>{AU.buf[k]=b;delete AU.pending[k];
  // keep memory in check: forget the least recently built loops
  const ks=Object.keys(AU.buf);if(ks.length>7){for(const o of ks.slice(0,ks.length-7))if(!Object.values(AU.cur).some(c=>c&&(bus+':'+c.key)===o))delete AU.buf[o]}
  return b}).catch(e=>{console.warn('audio',e);delete AU.pending[k];return null});
 return AU.pending[k]=p;
}
/* one loop is built at a time, whichever is wanted now first, so the music you're waiting for isn't competing with the
   ones being made ready for later */
const RNDQ=[];let RNDB=false;
function renderSoon(def,want){return new Promise((ok,no)=>{RNDQ.push({def,want,ok,no});renderPump()})}
function renderPump(){if(RNDB||!RNDQ.length)return;let i=RNDQ.findIndex(q=>q.want());if(i<0)i=0;const q=RNDQ.splice(i,1)[0];RNDB=true;let p;try{p=renderLoop(q.def)}catch(e){p=Promise.reject(e)}p.then(q.ok,q.no).then(()=>{RNDB=false;renderPump()})}
function renderLoop(def){
 const sr=def.sr||24000,L=def.len,X=1.5,N=Math.ceil((L+X)*sr);
 const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;const ctx=new OC(2,N,sr);
 const out=ctx.createGain();
 // the mix: a shelf for the bottom and one for the top, set by measuring each loop
 if(def.eq){const lo=ctx.createBiquadFilter(),hi=ctx.createBiquadFilter();lo.type='lowshelf';lo.frequency.value=135;lo.gain.value=def.eq[0];hi.type='highshelf';hi.frequency.value=2400;hi.gain.value=def.eq[1];out.connect(lo);lo.connect(hi);hi.connect(ctx.destination)}else out.connect(ctx.destination);
 if(ctx.suspend&&ctx.resume){ctx._q=[];ctx._hz=2.5}
 def.build(ctx,out,L+X,seeded(def.seed||7));
 // build the notes a couple of seconds at a time, just before the render gets to them
 if(ctx._q){const q=ctx._q.sort((a,b)=>a[0]-b[0]);ctx._q=null;let k=0;for(let T=2;T<L+X-.1;T+=2.5){const to=T+3;ctx.suspend(T).then(()=>{while(k<q.length&&q[k][0]<=to)q[k++][1]();ctx.resume()})}}
 return ctx.startRendering().then(b=>{
  const n=Math.floor(L*sr),x=Math.floor(X*sr),res=typeof AudioBuffer==='function'?new AudioBuffer({numberOfChannels:2,length:n,sampleRate:sr}):AC.createBuffer(2,n,sr);
  for(let ch=0;ch<2;ch++){const src=b.getChannelData(ch),dst=res.getChannelData(ch);
   for(let i=0;i<n;i++)dst[i]=src[i];
   for(let i=0;i<x;i++){const t=i/x;dst[i]=src[i]*Math.sin(t*Math.PI/2)+src[n+i]*Math.cos(t*Math.PI/2)}}
  // even out loudness between loops so moving between places doesn't jump in volume. Measured the way ears hear it:
  // below about 200 Hz hardly counts, so a rumbling room can't hide the people talking in it
  let pk=0,ss=0;const L0=res.getChannelData(0),L1=res.getChannelData(1),k=Math.exp(-2*Math.PI*220/sr);let xl=0,xr=0,yl=0,yr=0;
  for(let i=0;i<n;i++){const a=L0[i],b=L1[i];yl=k*(yl+a-xl);yr=k*(yr+b-xr);xl=a;xr=b;ss+=yl*yl+yr*yr;const v=a<0?-a:a,w=b<0?-b:b;if(v>pk)pk=v;if(w>pk)pk=w}
  const rms=Math.sqrt(ss/n/2)||1,g=Math.min((def.rms||.03)/rms,.9/(pk||1));for(const c of[L0,L1])for(let i=0;i<n;i++)c[i]*=g;
  return res});
}
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* ---------- live UI sounds ---------- */
function sfx(k,o){
 if(!AU||!AC||AC.state!=='running')return;
 const t=AC.currentTime,d=AU.sfx;
 const T=(f,dur,op)=>{const os=AC.createOscillator(),g=AC.createGain();os.type=(op&&op.type)||'sine';os.frequency.setValueAtTime(f,t+(op&&op.at||0));if(op&&op.to)os.frequency.exponentialRampToValueAtTime(op.to,t+(op.at||0)+dur);const v=(op&&op.v)||.1,s=t+(op&&op.at||0);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.004);g.gain.exponentialRampToValueAtTime(.0001,s+dur);os.connect(g);g.connect(d);os.start(s);os.stop(s+dur+.02)};
 const Nz=(dur,f0,f1,v,q)=>{const s=AC.createBufferSource();s.buffer=AU.nb;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=q||1.2;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.4);g.gain.linearRampToValueAtTime(0,t+dur);s.connect(f);f.connect(g);g.connect(d);s.start(t);s.stop(t+dur+.02)};
 switch(k){
  case'hover':T(2100,.03,{v:.025});break;
  case'tick':T(1500,.022,{v:.03,type:'square'});break;
  case'msg':T(880,.05,{v:.04});T(1320,.09,{v:.035,at:.06});break;
  case'glitch':T(180,.05,{v:.06,type:'sawtooth'});T(2400,.03,{v:.03,at:.04,type:'square'});T(90,.09,{v:.06,at:.07,type:'sawtooth'});break;
  case'alert':T(620,.12,{v:.07,type:'triangle'});T(930,.12,{v:.07,at:.13,type:'triangle'});T(620,.16,{v:.06,at:.26,type:'triangle'});break;
  case'tap':T(900,.05,{v:.06,to:1300});break;
  case'advance':T(620,.04,{v:.035,type:'triangle'});break;
  case'select':T(660,.09,{v:.07,type:'triangle',to:990});T(1320,.16,{v:.035,at:.06});break;
  case'notify':T(1318,.5,{v:.06});T(1976,.6,{v:.035,at:.09});break;
  case'phoneOpen':Nz(.22,500,2600,.09,1.5);T(1046,.12,{v:.04,at:.12});break;
  case'phoneClose':Nz(.2,2400,500,.08,1.5);break;
  case'heartUp':[784,988,1318].forEach((f,i)=>T(f,.22,{v:.05,at:i*.06}));break;
  case'heartDown':[392,330].forEach((f,i)=>T(f,.25,{v:.06,at:i*.09,type:'triangle'}));break;
  case'discover':[1046,1318,1568,2093].forEach((f,i)=>T(f,.35,{v:.04,at:i*.07}));break;
  case'unlock':[523,659,784,1046].forEach((f,i)=>T(f,.6,{v:.04,at:i*.05,type:'triangle'}));break;
  case'whoosh':Nz(.45,250,1600,.07,.8);break;
  case'error':T(140,.14,{v:.07,type:'square'});break;
  case'coin':T(988,.07,{v:.05,type:'square'});T(1319,.32,{v:.045,at:.07,type:'square'});break;
  // a cassette: the button going down, the hiss is tapeHiss below
  case'tape':hit(AC,d,t,.5,.02,1700,1.4);hit(AC,d,t+.05,.3,.05,420,1);tone(AC,d,t+.06,52,.5,{v:.1,a:.05,r:.4,slide:88});break;
  case'tapestop':hit(AC,d,t,.4,.025,1300,1.4);hit(AC,d,t+.03,.25,.05,380,1);break;
  case'buzz':for(const a of[0,.32])for(let i=0;i<12;i++)hit(AC,d,t+a+i*.02,.12,.016,190,3);break;
  // every phone in the building, not quite together
  case'buzzall':for(let p=0;p<26;p++){const a=Math.random()*1.5+(p<4?0:.1),pn=panTo(AC,d,Math.random()*2-1),v=.07+Math.random()*.13,f=150+Math.random()*120;for(const q of[0,.36])tone(AC,pn,t+a+q,f,.24,{type:'sawtooth',v:v*.45,a:.012,r:.06});if(p%3===0){const n=[1318,1568,1760,2093][p%4];tone(AC,pn,t+a,n,.5,{v:.03,a:.003,r:.45});tone(AC,pn,t+a+.1,n*1.5,.5,{v:.02,a:.003,r:.45})}}break;
  case'sirens':{const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.9,t+4);g.gain.setValueAtTime(.9,t+7);g.gain.linearRampToValueAtTime(0,t+11);const f=filt(AC,g,'lowpass',1100);g.connect(d);for(const[det,pn]of[[0,-.4],[31,.5]]){const o=AC.createOscillator();o.type='sawtooth';o.detune.value=det;for(let k=0;k<11;k++){o.frequency.linearRampToValueAtTime(960,t+k+.45);o.frequency.linearRampToValueAtTime(640,t+k+1)}const v=gain(AC,panTo(AC,f,pn),.055);o.connect(v);o.start(t);o.stop(t+11.2)}break}
  case'knock':for(const a of[0,.2,.4]){hit(AC,d,t+a,.8,.07,260,1.2);hit(AC,d,t+a,.25,.03,900,1);tone(AC,d,t+a,150,.09,{v:.12,a:.001,r:.08,slide:90})}break;
  case'door':hit(AC,d,t,.3,.04,1500,1.6);hit(AC,d,t+.09,.7,.16,190,.8);tone(AC,d,t+.09,90,.2,{v:.16,a:.002,r:.18,slide:55});break;
  case'thud':hit(AC,d,t,.6,.3,120,.7);tone(AC,d,t,64,.5,{v:.35,a:.002,r:.45,slide:34});break;
  case'glass':for(let i=0;i<16;i++)tone(AC,panTo(AC,d,Math.random()*1.6-.8),t+Math.random()*.4*i/16,1900+Math.random()*4800,.35,{v:.035,a:.001,r:.1+Math.random()*.25});hit(AC,d,t,.32,.09,4200,.8);break;
  case'thunder':{for(const[a,v,f,l]of[[0,.5,300,.3],[.15,1,110,2.6],[.9,.8,80,3.2]])hit(AC,panTo(AC,d,Math.random()-.5),t+a,v,l,f,.5,'lowpass');break}
  case'gust':{const s=AC.createBufferSource();s.buffer=ctxNoise();s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(900,t+1.4);f.frequency.linearRampToValueAtTime(240,t+3.4);const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.34,t+1.4);g.gain.linearRampToValueAtTime(0,t+3.5);s.connect(f);f.connect(g);g.connect(d);s.start(t);s.stop(t+3.6);break}
  // four thousand pairs of hands, or (clap1) one
  case'applause':{const N=420,D=6.5;for(let i=0;i<N;i++){const a=Math.pow(Math.random(),.8)*D,e=Math.min(1,a/1.1)*Math.min(1,(D-a)/2.6);if(e>.03)hit(AC,i%9?AU._cl||(AU._cl=panTo(AC,d,-.45)):AU._cr||(AU._cr=panTo(AC,d,.45)),t+a,e*(.05+Math.random()*.09),.05,900+Math.random()*1500,.9)}break}
  case'clap1':hit(AC,d,t,.5,.06,1200,.9);hit(AC,d,t+.012,.2,.12,900,.6);break;
  case'gasp':{for(let i=0;i<14;i++){const p=panTo(AC,d,Math.random()*1.8-.9),a=Math.random()*.18;const g=gain(AC,p,0);g.gain.setValueAtTime(0,t+a);g.gain.linearRampToValueAtTime(.05,t+a+.16);g.gain.linearRampToValueAtTime(0,t+a+.3);const s=AC.createBufferSource();s.buffer=ctxNoise();s.connect(filt(AC,g,'bandpass',900+Math.random()*1300,1.6));s.start(t+a,Math.random());s.stop(t+a+.32)}break}
  case'kettle':{const g=gain(AC,d,0);g.gain.linearRampToValueAtTime(.14,t+1.5);g.gain.setTargetAtTime(0,t+2.3,.12);const s=AC.createBufferSource();s.buffer=ctxNoise();s.loop=true;s.connect(filt(AC,g,'lowpass',700));s.start(t);s.stop(t+3.2);hit(AC,d,t+2.3,.4,.03,1500,1.5);break}
  case'pour':{for(let i=0;i<60;i++){const f=500+i*9+Math.random()*300;tone(AC,d,t+i*.028+Math.random()*.02,f,.05,{v:.02,a:.004,r:.045,slide:f*1.4})}break}
  case'paper':for(let i=0;i<9;i++)hit(AC,d,t+i*.045+Math.random()*.03,.12+Math.random()*.1,.05,3200+Math.random()*2500,1);break;
  // a camera on a stand: the flash goes, the mirror comes down
  case'shutter':hit(AC,d,t,.6,.02,2600,1.2);hit(AC,d,t+.035,.45,.05,900,1);tone(AC,d,t+.05,7200,1.5,{v:.006,a:.05,r:1.3,slide:11800});break;
  case'pin':tone(AC,d,t,2600,.05,{v:.06,a:.001,r:.045,type:'triangle'});hit(AC,d,t,.2,.015,4200,2);break;
  case'key':hit(AC,d,t,.16,.018,2600+Math.random()*1400,1.1);break;
  case'good':[659,880].forEach((f,i)=>T(f,.22,{v:.06,at:i*.08,type:'triangle'}));break;
  case'bad':T(196,.22,{v:.09,type:'triangle',to:146});break;
  case'win':[523,659,784,1046,1318].forEach((f,i)=>T(f,.4,{v:.05,at:i*.07,type:'triangle'}));break;
  case'lose':[330,277,220].forEach((f,i)=>T(f,.4,{v:.06,at:i*.13,type:'triangle'}));break;
  // eight notes on a very small speaker: how "Lacewing" starts
  case'badge':{let a=t;for(const[m,l]of LACE_A1.slice(0,8)){tone(AC,d,a,mtof(m+24),l*.42,{type:'square',v:.018,a:.002,r:l*.36});a+=l*.45}break}
  case'chapter':[262,330,392,523].forEach((f,i)=>T(f,1.4,{v:.05,at:i*.12,type:'triangle'}));break;
 }
}
const ctxNoise=()=>AC._n2||(AC._n2=noiseBuf(AC,2,'white'));
/* the hiss of a recording, under every line Pam left behind */
let HISS=null;
function tapeHiss(on){if(!AU||!AC||AC.state!=='running'||!!on===!!HISS)return;const t=AC.currentTime;
 if(on){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=ctxNoise();s.loop=true;g.gain.value=0;g.gain.linearRampToValueAtTime(.016,t+.5);s.connect(filt(AC,g,'highpass',2200));g.connect(AU.sfx);s.start();HISS={s,g};sfx('tape')}
 else{const h=HISS;HISS=null;h.g.gain.setTargetAtTime(0,t,.04);setTimeout(()=>{try{h.s.stop()}catch(e){}},400);sfx('tapestop')}}
/* ---------- voices ----------
   While a line types out you hear the shape of somebody talking: one soft vowel every few letters, at the pitch and in
   the colour of whoever it is. It follows the sentence, falling at a full stop and lifting at a question mark. */
const VOICE={ellie:[292,1.12],nyx:[212,.96],ada:[262,1.08],priya:[238,1.02],juno:[338,1.2],kit:[312,1.16],rin:[176,1.02],bea:[226,.98],mira:[204,.94],saoirse:[232,1],sunny:[142,.96],tilly:[318,1.18],petra:[198,.92],astrid:[256,1.06],yuki:[286,1.12],vesper:[178,.88],delphine:[218,.96],noor:[244,1.02],fern:[210,.96],wren:[236,1],pia:[274,1.08],pam:[206,.94],linda:[208,.95],marge:[182,.9],
 krall:[86,.8],pike:[118,.88],owen:[128,.92],ashgrove:[96,.84],jonah:[132,.94],dave:[122,.92],victor:[104,.86],gary:[136,.96],hart:[108,.87],nell:[284,1.1]};
const VOWEL=[[730,1090],[530,1840],[570,840],[440,1020],[660,1720],[390,1990],[300,870]];let blipT=0;
function talkBlip(who){if(!AU||!AC||AC.state!=='running'||SETTINGS.voices===false)return;const t=AC.currentTime;if(t-blipT<.068)return;blipT=t;
 const V=VOICE[who.replace(/(x|c|2)$/,'')]||VOICE[who]||[220,1],tx=$('txt'),n=(tx.firstChild&&tx.firstChild.textContent||'').length,p=n/Math.max(1,full.length),q=/\?["”]?$/.test(full),ch=full.charCodeAt(Math.max(0,n-1))||97;
 const f=V[0]*(1.07-.16*p+(q&&p>.75?(p-.75)*1.1:0))*(1+((ch*37)%13-6)*.013),w=VOWEL[ch%VOWEL.length],g=AC.createGain(),o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*1.03,t);o.frequency.linearRampToValueAtTime(f*.97,t+.07);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.085,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+.085);for(const[k,a]of[[0,1],[1,.5]]){const b=AC.createBiquadFilter(),h=AC.createGain();b.type='bandpass';b.frequency.value=w[k]*V[1];b.Q.value=4.5;h.gain.value=a;o.connect(b);b.connect(h);h.connect(g)}g.connect(AU.sfx);o.start(t);o.stop(t+.1)}
/* ---------- footsteps ----------
   Each step is synthesised once per surface (a few variants each) and then played from a buffer: a heel strike
   (a low body thump plus a filtered click), a softer toe roll a few hundredths of a second later, and whatever
   the floor adds: carpet swallows the click, marble and tile ring out into the room, wood knocks hollow, metal
   stairs clang, grass and gravel crunch. Steps alternate slightly left and right and never repeat exactly. */
const STEPS={};
function stepBuf(kind,i){
 const key=kind+i;if(STEPS[key])return STEPS[key];
 const sr=AC.sampleRate,len=Math.floor(sr*.42),d=new Float32Array(len);
 let seed=(i+1)*9301+kind.length*49297;const r=()=>(seed=(seed*16807)%2147483647)/2147483647*2-1;
 const bq=(x,type,f,q)=>{const w=2*Math.PI*f/sr,c=Math.cos(w),a=Math.sin(w)/(2*q);let b0,b1,b2;
  if(type==='lp'){b0=(1-c)/2;b1=1-c;b2=b0}else if(type==='hp'){b0=(1+c)/2;b1=-(1+c);b2=b0}else{b0=a;b1=0;b2=-a}
  const a0=1+a,a1=-2*c,a2=1-a;let x1=0,x2=0,y1=0,y2=0;for(let n=0;n<x.length;n++){const y=(b0*x[n]+b1*x1+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x[n];y2=y1;y1=y;x[n]=y}return x};
 const burst=(t0,dur,tau,amp,filt)=>{const n0=Math.floor(t0*sr),n=Math.floor(dur*sr),b=new Float32Array(n);for(let k=0;k<n;k++)b[k]=r()*Math.exp(-k/sr/tau);for(const f of filt)bq(b,f[0],f[1],f[2]);for(let k=0;k<n&&n0+k<len;k++)d[n0+k]+=b[k]*amp};
 const thump=(t0,f0,f1,tau,amp)=>{const n0=Math.floor(t0*sr);let ph=0;for(let k=0;n0+k<len&&k<sr*tau*6;k++){const t=k/sr,f=f1+(f0-f1)*Math.exp(-t/.02);ph+=2*Math.PI*f/sr;d[n0+k]+=Math.sin(ph)*Math.exp(-t/tau)*amp*Math.min(1,k/(sr*.002))}};
 const mode=(t0,f,tau,amp)=>{const n0=Math.floor(t0*sr);for(let k=0;n0+k<len&&k<sr*tau*6;k++){const t=k/sr;d[n0+k]+=Math.sin(2*Math.PI*f*t)*Math.exp(-t/tau)*amp}};
 const grains=(t0,span,n,amp,f,q)=>{for(let g=0;g<n;g++){const t=t0+Math.pow(Math.abs(r()),1.6)*span;burst(t,.012,.0025+Math.abs(r())*.003,amp*(.4+Math.abs(r())*.6),[['bp',f*(.7+Math.abs(r())*.8),q]])}};
 // envelope-shaped noise (attack then decay), the building block of a believable scuff or swish
 const swish=(t0,att,tau,amp,filt)=>{const n0=Math.floor(t0*sr),n=Math.floor((att+tau*6)*sr),b=new Float32Array(n);for(let k=0;k<n;k++){const t=k/sr;b[k]=r()*(t<att?t/att:Math.exp(-(t-att)/tau))}for(const f of filt)bq(b,f[0],f[1],f[2]);for(let k=0;k<n&&n0+k<len;k++)d[n0+k]+=b[k]*amp};
 // a diffuse room tail: decaying filtered noise after the step, what makes a hard floor sound like a big hall
 const tail=(t0,tau,amp,lp)=>swish(t0,.004,tau,amp,[['lp',lp,.7],['hp',180,.7]]);
 // a foot hitting a floor is noise, not a tone: a low, dull body (heavily low-passed noise) plus a brighter contact
 // whose colour is the surface. No sine sweeps: those read as a kick drum. Trainers throughout (it's a con).
 const hit=(t0,tau,amp,filt)=>swish(t0,.0012,tau,amp,filt);
 const j=1+r()*.08,toe=.09+Math.abs(r())*.035,tv=.5+Math.abs(r())*.25;
 if(kind==='carpet'){hit(0,.028,.9,[['lp',260*j,.7],['lp',600,.7]]);hit(.001,.01,.22,[['bp',900*j,.7]]);hit(toe,.022,.5*tv,[['lp',320*j,.7],['lp',700,.7]]);swish(toe,.008,.03,.06,[['bp',1600,.7]])}
 else if(kind==='hard'){
  hit(0,.018,.75,[['lp',380*j,.7],['lp',900,.7]]);hit(.0005,.007,.42,[['bp',1700*j,.8]]);hit(.0005,.003,.12,[['hp',3200,.7]]);
  hit(toe,.014,.4*tv,[['lp',420*j,.7]]);swish(toe,.005,.022,.16*tv,[['bp',1300*j,.7]]);
  if(i===2)swish(toe+.01,.01,.018,.05,[['bp',3100*j,6]]); // the odd squeak of a trainer on polished stone
  tail(.004,.11,.045,2200)}
 else if(kind==='wood'){hit(0,.03,.8,[['lp',300*j,.7],['lp',700,.7]]);hit(0,.045,.3,[['bp',240*j,4]]);hit(.0005,.008,.3,[['bp',1100*j,.8]]);hit(toe,.022,.4*tv,[['lp',340,.7]]);hit(toe,.03,.14*tv,[['bp',260*j,4]]);tail(.004,.05,.025,1800)}
 else if(kind==='metal'){hit(0,.02,.6,[['lp',400,.7]]);hit(0,.008,.4,[['bp',2000*j,.9]]);mode(0,640*j,.16,.05);mode(0,1370*j,.11,.035);mode(0,2490*j,.07,.02);hit(toe,.015,.3*tv,[['lp',450,.7]]);hit(toe,.006,.2*tv,[['bp',2400,.9]]);tail(.004,.08,.04,3000)}
 else if(kind==='grass'){
  // blades brushing the shoe: soft, overlapping, high swishes with a muffled earth thud under them
  hit(.003,.03,.38,[['lp',220*j,.7],['lp',500,.7]]);
  swish(0,.02,.045,.3,[['bp',3600*j,.5],['lp',8000,.7]]);swish(.025,.022,.04,.18,[['bp',5400*j,.6]]);swish(toe-.015,.028,.05,.22*tv,[['bp',2800*j,.5]]);
  for(let g=0;g<4;g++)swish(Math.abs(r())*.12,.006,.008,.03,[['bp',4200+Math.abs(r())*2500,1]])}
 else if(kind==='gravel'){hit(0,.03,.55,[['lp',300,.7]]);swish(0,.008,.05,.16,[['bp',2400*j,.6]]);grains(0,.15,36,.14,2400,.8);grains(toe,.08,16,.11*tv,3200,1)}
 else if(kind==='water'){hit(0,.03,.4,[['lp',300,.7]]);swish(0,.01,.07,.3,[['bp',900*j,.8]]);grains(.02,.15,14,.1,1800,2)}
 else if(kind==='land'){hit(0,.06,1,[['lp',200,.7],['lp',500,.7]]);hit(0,.015,.35,[['bp',900,.7]])}
 else{hit(0,.02,.75,[['lp',340*j,.7],['lp',800,.7]]);hit(.0005,.008,.38,[['bp',1200*j,.8]]);grains(.001,.025,5,.05,3800,.9);hit(toe,.016,.38*tv,[['lp',380,.7]]);swish(toe,.005,.025,.15*tv,[['bp',1800*j,.7]]);tail(.004,.07,.03,2200)}
 let pk=0;for(let n=0;n<len;n++)pk=Math.max(pk,Math.abs(d[n]));const g=.9/(pk||1);
 for(let n=0;n<len;n++){d[n]*=g;if(n>len-400)d[n]*=(len-n)/400}
 const b=AC.createBuffer(1,len,sr);b.getChannelData(0).set(d);return STEPS[key]=b;
}
const STEPVOL={carpet:.6,hard:.62,wood:.75,metal:.75,concrete:.68,grass:.55,gravel:.7,water:.7,land:.9};
/* recorded footsteps win if present: audio/steps/<surface>_1.mp3 ... _4.mp3 (carpet, hard, wood, metal, concrete, grass, gravel) */
const STEPREC={};let stepRecTried=false;
function loadStepSamples(){if(stepRecTried||!AC||location.protocol==='file:')return;stepRecTried=true;
 const get=(k,n)=>fetch('audio/steps/'+k+'_'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():null).then(b=>b&&AC.decodeAudioData(b)).then(buf=>{if(buf)(STEPREC[k]=STEPREC[k]||[]).push(buf);return !!buf}).catch(()=>false);
 // ask for one first: if it isn't there, none of them are
 get('concrete',1).then(ok=>{if(ok)for(const k of['carpet','hard','wood','metal','concrete','grass','gravel'])for(let n=k==='concrete'?2:1;n<=4;n++)get(k,n)})}
function stepSound(v,kind,left){if(!AU||!AC)return;try{if(AC.state==='suspended')return;loadStepSamples();
 let st=0;if(!kind){const f=typeof floorKind==='function'?floorKind():['concrete',0];kind=f[0];st=f[1]}
 const s=AC.createBufferSource();const rec=STEPREC[kind];s.buffer=rec&&rec.length?rec[Math.random()*rec.length|0]:stepBuf(kind,Math.random()*6|0);s.playbackRate.value=(.95+Math.random()*.1)*(v>.9?1.04:1);
 const g=AC.createGain();g.gain.value=(v||.7)*.24*(STEPVOL[kind]||.7)*(st?1.15:1)*(.88+Math.random()*.24);
 let out=g;if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=(left?-1:1)*.1;g.connect(p);out=p}
 s.connect(g);out.connect(AU.world);s.start()}catch(e){}}
/* hover/tap feedback for every button, without wiring each one */
let hovT=0;
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('button:not([disabled])');if(!b||b===AU?.lastHover)return;if(AU)AU.lastHover=b;const n=performance.now();if(n-hovT<45)return;hovT=n;sfx('hover')},{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;if(b.classList.contains('ch'))sfx('select');else if(!b.closest('.phone')||b.classList.contains('app')||b.id==='pback')sfx('tap')},true);
