/* ============ THE SCORE ============
   Everything here is built offline by renderLoop (13_audio.js) and then played from a buffer.

   One tune holds the whole score together: "Lacewing", the one Nell Calloway wrote and Pia plays at Central Station.
   LACE is the tune itself, in three-four: a verse that climbs, a middle that goes somewhere sad and doesn't stay, a
   last part that's nearly a dance, and no ending, so it runs back into its own first bar. Pia plays the seventh bar
   the way Pam hummed it (wrong) until somebody puts it right (S.f.bar7). The title, the night music, the romance, the
   grief and the endings are all made of its first four bars. */

/* ---------- instruments ----------
   An offline graph costs (number of notes) x (length) if every note exists from the start, so notes wait in ctx._q and
   are only built when the render is about to reach them (renderLoop, 13_audio.js). Live contexts have no queue. */
const later=fn=>function(ctx,dst,t){if(ctx._q&&t>ctx._hz){const a=arguments;ctx._q.push([t,()=>fn.apply(null,a)]);return}return fn.apply(null,arguments)};
function noiseBuf(ctx,sec,kind,chs){const n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(chs||1,n,ctx.sampleRate);
 for(let ch=0;ch<(chs||1);ch++){const d=b.getChannelData(ch);let l=0,p0=0,p1=0,p2=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;if(kind==='brown'){l=(l+.02*w)/1.02;d[i]=l*3.5}else if(kind==='pink'){p0=.99765*p0+w*.099;p1=.963*p1+w*.2965;p2=.57*p2+w*1.0526;d[i]=(p0+p1+p2+w*.1848)*.2}else d[i]=w}
  // the noise loops: blend its end into its start so there's no tick every time round
  const x=Math.min(Math.floor(ctx.sampleRate*.05),n>>2);for(let i=0;i<x;i++){const t=i/x;d[n-x+i]=d[n-x+i]*(1-t)+d[i]*t}}
 return b}
/* stereo noise: the two sides are unrelated, so rooms sound wide */
function noiseSrc(ctx,kind,dur){const s=ctx.createBufferSource();s.buffer=noiseBuf(ctx,Math.min(dur,6),kind,2);s.loop=true;s.start(0);return s}
function verb(ctx,sec,decay,wet,o){o=o||{};const c=ctx.createConvolver(),n=Math.floor(ctx.sampleRate*sec),pre=Math.floor(ctx.sampleRate*(o.pre||.012)),b=ctx.createBuffer(2,n,ctx.sampleRate);
 // the tail loses its top as it dies away, the way a real room does
 for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let y=0,k=0,e=0,e1=1;for(let i=pre;i<n;i++){if(!((i-pre)&63)){const t=(i-pre)/(n-pre);k=.75-.6*t*(o.dark||1);e=e1;e1=Math.pow(1-t,decay)}y+=(Math.random()*2-1-y)*k;d[i]=y*e}}
 c.buffer=b;const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=o.hp||160;const g=ctx.createGain();g.gain.value=wet;c.connect(hp);hp.connect(g);return{i:c,o:g}}
function pan(ctx,v){if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=v;return p}return ctx.createGain()}
/* a place left or right of dst. Shared: two notes in the same spot use the same node */
const panTo=(ctx,dst,v)=>{const m=dst._pan||(dst._pan={}),k=Math.round(v*12);if(m[k])return m[k];const p=pan(ctx,k/12);p.connect(dst);return m[k]=p};
const mtof=m=>440*Math.pow(2,(m-69)/12);
function filt(ctx,dst,type,f,q){const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q===undefined?.7:q;b.connect(dst);return b}
function gain(ctx,dst,v){const g=ctx.createGain();g.gain.value=v;g.connect(dst);return g}
/* a mix with a reverb send: b is dry+wet, w is wet only */
function mixRoom(ctx,out,sec,decay,wet,o){const rv=verb(ctx,sec,decay,wet,o);rv.o.connect(out);const b=ctx.createGain();b.connect(out);b.connect(rv.i);return{b,w:rv.i,out}}
const tone=later(function(ctx,dst,t,f,dur,o){o=o||{};const os=ctx.createOscillator();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.slide)os.frequency.exponentialRampToValueAtTime(o.slide,t+dur);if(o.det)os.detune.value=o.det;
 const g=ctx.createGain();const v=o.v||.2,a=o.a||.005,r=o.r||dur;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.sus){g.gain.setValueAtTime(v,t+Math.max(a,dur-r));g.gain.linearRampToValueAtTime(0,t+dur)}else g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,r));
 let n=os;if(o.lp){const f2=ctx.createBiquadFilter();f2.type='lowpass';f2.frequency.value=o.lp;f2.Q.value=o.q||.7;os.connect(f2);n=f2}n.connect(g);g.connect(dst);os.start(t);os.stop(t+Math.max(dur,r)+.05);return os});
/* electric piano: a sine bent by another sine, bright for an instant and then round */
const epiano=later(function(ctx,dst,t,m,dur,v){const f=mtof(m),c=ctx.createOscillator(),md=ctx.createOscillator(),mg=ctx.createGain(),g=ctx.createGain();c.frequency.value=f;md.frequency.value=f;
 mg.gain.setValueAtTime(f*(1.1+v*9),t);mg.gain.exponentialRampToValueAtTime(f*.12,t+.35);md.connect(mg);mg.connect(c.frequency);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(v*.32,t+Math.min(.5,dur*.4));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.25);
 c.connect(g);g.connect(dst);for(const o of[c,md]){o.start(t);o.stop(t+dur+.3)}
 tone(ctx,dst,t,f*7.02,.12,{v:v*.09,a:.001,r:.09})});
/* a struck, felted piano string: partials that die at different speeds, and the knock of the hammer */
const piano=later(function(ctx,dst,t,m,dur,v){const f=mtof(m),L=dur+.5;[[1,1,1],[2.003,.42,.62],[3.009,.2,.42],[4.02,.09,.3],[5.03,.05,.2]].forEach(([k,a,d])=>{if(f*k<9000)tone(ctx,dst,t,f*k,L*d,{v:v*a,a:.006,r:L*d})});
 hit(ctx,dst,t,v*.16,.035,900,.6,'bandpass')});
/* a plucked string (Karplus-Strong): a burst of noise going round a short loop and getting duller each time */
function pluckBuf(ctx,m,bright,sec){const k='p'+m+bright+sec;ctx._pk=ctx._pk||{};if(ctx._pk[k])return ctx._pk[k];const sr=ctx.sampleRate,n=Math.floor(sr*sec),P=sr/mtof(m),N=Math.floor(P-.5),fr=P-.5-N,b=ctx.createBuffer(1,n,sr),d=b.getChannelData(0);
 let y=0,mean=0;const ex=new Float32Array(N+1);for(let i=0;i<=N;i++){y+=((Math.random()*2-1)-y)*bright;ex[i]=y;mean+=y}mean/=N+1;for(let i=0;i<=N;i++)d[i]=ex[i]-mean;
 const dec=Math.pow(.001,P/sr/(sec*.95));for(let i=N+2;i<n;i++){const a=d[i-N]*(1-fr)+d[i-N-1]*fr,c=d[i-N-1]*(1-fr)+(d[i-N-2]||0)*fr;d[i]=(a+c)*.5*dec}
 let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]=d[i]/(pk||1)*(i>n-400?(n-i)/400:1);return ctx._pk[k]=b}
const pluck=later(function(ctx,dst,t,m,v,o){o=o||{};const s=ctx.createBufferSource();s.buffer=pluckBuf(ctx,m,o.bright||.5,o.sec||1.6);const g=gain(ctx,dst,v);if(o.stop){g.gain.setValueAtTime(v,t+o.stop);g.gain.linearRampToValueAtTime(0,t+o.stop+.06)}s.connect(g);s.start(t)});
/* a held chord: detuned saws spread left and right through one slow-moving filter */
const padChord=later(function(ctx,dst,t,notes,dur,v,o){o=o||{};const f=filt(ctx,dst,'lowpass',o.lp||900,.5);if(o.move){f.frequency.automationRate='k-rate';f.frequency.setValueAtTime(o.lp*.6,t);f.frequency.linearRampToValueAtTime(o.lp,t+dur*.5);f.frequency.linearRampToValueAtTime(o.lp*.65,t+dur)}
 const L=panTo(ctx,f,-.7),R=panTo(ctx,f,.7);for(const m of notes)for(const[d,s]of[[-7,L],[7,R]])tone(ctx,s,t,mtof(m),dur,{type:o.type||'sawtooth',v:v,a:o.a||dur*.35,r:o.r||dur*.4,sus:1,det:d})});
const hit=later(function(ctx,dst,t,v,len,f0,q,type){const s=ctx.createBufferSource();s.buffer=ctx._nb||(ctx._nb=noiseBuf(ctx,.6,'white'));const f=ctx.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=f0;f.Q.value=q||.8;const g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f);f.connect(g);g.connect(dst);s.start(t,Math.random()*.2);s.stop(t+len+.02)});
function kick(ctx,dst,t,v){tone(ctx,dst,t,125,.32,{v:v||.5,slide:44,a:.002,r:.28});hit(ctx,dst,t,(v||.5)*.12,.015,2600,.7)}
function hat(ctx,dst,t,v,len){hit(ctx,dst,t,v||.08,len||.05,7600,.7,'highpass')}
function snare(ctx,dst,t,v,len,f0){hit(ctx,dst,t,v||.15,len||.18,f0||1800,.8)}
function clap(ctx,dst,t,v){hit(ctx,dst,t,v,.17,1900,.7);tone(ctx,dst,t,190,.09,{v:v*.5,slide:140,a:.001,r:.08})}
function rim(ctx,dst,t,v){tone(ctx,dst,t,1720,.03,{v:v,a:.001,r:.025,type:'triangle'});hit(ctx,dst,t,v*.5,.02,3200,2)}
function shaker(ctx,dst,t,v){const g=.02;hit(ctx,dst,t+g,v,.05,6200,1.4)}
const ride=later(function(ctx,dst,t,v,R){for(const f of[3120,4410,5870,7390])tone(ctx,dst,t,f*(1+R()*.004),.7,{v:v*.09,a:.001,r:.5,type:'square'});hit(ctx,dst,t,v*.5,.28,8200,.8,'highpass')});
/* ---------- the violin ----------
   One bowed string: a saw wave that never stops between slurred notes, a body that rings at fixed pitches, vibrato that
   arrives late on long notes, and the hiss of the bow. notes: [midi (0 = rest), beats, 's' to slur into the next]. */
const violin=later(function(ctx,dst,t0,beat,notes,o){o=Object.assign({v:.2,vib:15,soft:0},o);
 let end=t0;for(const n of notes)end+=n[1]*beat;
 const amp=ctx.createGain();amp.gain.value=0;const br=ctx.createBiquadFilter();br.type='lowpass';br.frequency.automationRate='k-rate';br.Q.value=.4;br.frequency.value=2400;
 const os=ctx.createOscillator(),o2=ctx.createOscillator(),g2=ctx.createGain();os.type=o2.type='sawtooth';o2.detune.value=5;g2.gain.value=.3;os.connect(br);o2.connect(g2);g2.connect(br);br.connect(amp);
 // the body: air at 280, wood at 460 and 700, a dip, then the bridge's hill around 2.6k that makes a violin carry
 const oct=o.body||1;for(const[f,q,g]of[[280,3.2,.75],[460,3.5,.9],[700,3,.5],[1150,2.2,.5],[2600,1.2,1.05]]){const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=f*oct;b.Q.value=q;const k=ctx.createGain();k.gain.value=g;amp.connect(b);b.connect(k);k.connect(dst)}
 const dry=ctx.createGain();dry.gain.value=.1;amp.connect(dry);dry.connect(dst);
 const vb=ctx.createOscillator(),vg=ctx.createGain();vb.frequency.value=5.5;vg.gain.value=0;vb.connect(vg);vg.connect(os.detune);vg.connect(o2.detune);
 const ns=noiseSrc(ctx,'white',end-t0+1),nf=ctx.createBiquadFilter(),ng=ctx.createGain();nf.type='bandpass';nf.frequency.value=3400;nf.Q.value=.6;ng.gain.value=0;ns.connect(nf);nf.connect(ng);ng.connect(dst);
 const seed=seeded(o.seed||31),v=o.v;let t=t0,slur=false,last=0;
 for(let i=0;i<notes.length;i++){const[m,b,fl]=notes[i],d=b*beat;if(!m){amp.gain.setTargetAtTime(0,t,.05);ng.gain.setTargetAtTime(0,t,.03);t+=d;slur=false;last=0;continue}
  const f=mtof(m+(o.oct||0)*12)*Math.pow(2,(seed()-.5)*.008),s=t+(i?(seed()-.5)*.016:0),long=d>.55,lv=v*(.78+.03*(m-62))*(b<=.5?.86:1)*(.94+seed()*.12),nx=notes[i+1],on=fl==='s'&&nx&&nx[0];
  for(const x of[os,o2]){if(last)x.frequency.setTargetAtTime(f,Math.max(0,s-.012),slur?.02:.008);else x.frequency.setValueAtTime(f*.985,s),x.frequency.setTargetAtTime(f,s,.03)}
  if(slur){amp.gain.setTargetAtTime(lv,s,.04)}
  else{amp.gain.setTargetAtTime(lv*.22,Math.max(0,s-.035),.012);amp.gain.setTargetAtTime(lv*(long?.85:1),s,.028+o.soft*.05);ng.gain.setTargetAtTime(v*.075,Math.max(0,s-.01),.006);ng.gain.setTargetAtTime(v*.02,s+.04,.05)}
  if(long){amp.gain.setTargetAtTime(lv*1.12,s+d*.2,d*.18);amp.gain.setTargetAtTime(lv*(on?.95:.62),s+d*.62,d*.2);vg.gain.setTargetAtTime(o.vib,s+.16,.14);vb.frequency.setTargetAtTime(5.2+seed()*.8,s,.1)}
  else vg.gain.setTargetAtTime(o.vib*.25,s,.05);
  br.frequency.setTargetAtTime(1900+lv/v*1500+(m-62)*70,s,.05);if(long)br.frequency.setTargetAtTime(1700,s+d*.6,d*.2);
  if(long)vg.gain.setTargetAtTime(0,s+d-.03,.02);
  t+=d;slur=!!on;last=m}
 amp.gain.setTargetAtTime(0,end-.06,.07);ng.gain.setTargetAtTime(0,end-.06,.05);
 for(const x of[os,o2,vb]){x.start(Math.max(0,t0-.05));x.stop(end+.6)}});
/* a cello line: the same string, an octave or two down, in a bigger body */
const cello=(ctx,dst,t0,beat,notes,o)=>violin(ctx,dst,t0,beat,notes,Object.assign({body:.42,vib:11,soft:1,v:.2,seed:77},o));
const musicbox=later(function(ctx,dst,t,m,v){const f=mtof(m);tone(ctx,dst,t,f,1.8,{v:v,a:.001,r:1.7});tone(ctx,dst,t,f*3.93,.5,{v:v*.35,a:.001,r:.45});tone(ctx,dst,t,f*8.8,.08,{v:v*.2,a:.001,r:.07})});
/* ---------- "Lacewing" ---------- */
/* bars of three beats: [midi, beats, slur] */
const LACE_A1=[[62,1],[64,.5,'s'],[65,.5,'s'],[69,1], [67,2,'s'],[64,1], [65,1],[67,.5,'s'],[69,.5,'s'],[72,1], [69,3], [70,1],[69,.5,'s'],[70,.5,'s'],[74,1], [72,2,'s'],[69,1]];
const LACE_7R=[[77,1.5,'s'],[76,.5,'s'],[74,1]],LACE_7W=[[74,1.5,'s'],[72,.5,'s'],[74,1]];
const LACE_A2=[[76,3], [62,1],[64,.5,'s'],[65,.5,'s'],[69,1], [67,2,'s'],[64,1], [65,1],[67,.5,'s'],[69,.5,'s'],[72,1], [74,2,'s'],[76,1], [77,1.5,'s'],[76,.5,'s'],[74,1], [72,1,'s'],[69,1],[67,1], [65,1,'s'],[67,.5,'s'],[65,.5,'s'],[64,1], [62,3]];
const LACE_B=[[70,2,'s'],[69,1], [67,1,'s'],[69,1,'s'],[70,1], [72,2,'s'],[70,1], [69,3], [67,1,'s'],[69,1,'s'],[70,1], [74,2,'s'],[73,1], [74,1,'s'],[72,1,'s'],[69,1], [69,2],[67,.5,'s'],[69,.5]];
const LACE_C=[[74,.5,'s'],[69,.5],[65,.5,'s'],[69,.5],[74,.5,'s'],[76,.5], [77,.5,'s'],[76,.5],[74,.5,'s'],[72,.5],[69,.5,'s'],[72,.5], [70,.5,'s'],[74,.5],[77,.5,'s'],[74,.5],[70,.5,'s'],[74,.5], [72,.5,'s'],[69,.5],[65,.5,'s'],[67,.5],[69,1],
 [74,.5,'s'],[69,.5],[65,.5,'s'],[69,.5],[74,.5,'s'],[76,.5], [77,.5,'s'],[79,.5],[81,1],[79,.5,'s'],[77,.5], [76,.5,'s'],[77,.5],[76,.5,'s'],[72,.5],[69,.5,'s'],[67,.5], [76,3]];
const lace=right=>[...LACE_A1,...(right?LACE_7R:LACE_7W),...LACE_A2,...LACE_B,...LACE_C];
/* its harmony, one chord a bar (low note first) */
const LACE_CH=[[50,57,65],[48,55,64],[53,60,69],[45,60,65],[46,58,65],[53,57,60],[46,53,62],[45,57,64], [50,57,65],[48,55,64],[53,60,69],[46,58,65],[46,53,62],[45,57,60],[45,55,61],[50,57,65],
 [43,58,62],[43,55,62],[48,58,64],[53,57,60],[43,58,62],[45,55,61],[46,53,62],[45,57,64], [50,57,65],[53,57,60],[46,58,62],[53,57,60],[50,57,65],[53,57,60],[45,55,64],[45,57,64]];
/* its first four bars, straightened into common time, for tunes that quote it: [midi, start beat, beats] over 16 beats */
const LACE_HOOK=[[62,0,1],[64,1,.5],[65,1.5,.5],[69,2,2],[67,4,2.5],[64,6.5,1.5],[65,8,1],[67,9,.5],[69,9.5,.5],[72,10,2],[69,12,4]];
const LACE_HOOK2=[[70,0,1],[69,1,.5],[70,1.5,.5],[74,2,2],[72,4,2.5],[69,6.5,1.5],[77,8,1.5],[76,9.5,.5],[74,10,2],[76,12,4]];

/* ---------- loops ---------- */
function seq(ctx,out,dur,bpm,bars,fn,beats){const beat=60/bpm,bar=beat*(beats||4);let t=0,i=0;while(t<dur){fn(t,i%bars,beat,bar);t+=bar;i++}}
const LBPM=88,LLEN=32*3*60/LBPM;
/* the solo as you hear it on the concourse */
const laceSolo=right=>({lvl:1.25,len:LLEN,seed:3,build(ctx,out,dur){const r=mixRoom(ctx,out,3.8,2.2,.6,{pre:.03}),b=60/LBPM;violin(ctx,panTo(ctx,r.b,-.12),0,b,lace(right),{v:.24});
 // once more from the top, for the seam
 violin(ctx,panTo(ctx,r.b,-.12),LLEN,b,[[62,1],[64,.5,'s'],[65,.5]],{v:.24})}});
const MUSIC_LVL=.036,AMB_LVL=.02;
const MUSIC={
 /* home, on the last ordinary Sunday: dusty electric piano, brushed drums, a record that needs cleaning */
 home:{eq:[-3,3],len:12*4*60/76,seed:11,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1.8,2.6,.3),dr=gain(ctx,out,.8),keys=panTo(ctx,r.b,-.2),gt=panTo(ctx,r.b,.35);
  const ch=[[53,57,60,64,67],[52,55,59,62],[50,53,57,60,64],[48,52,55,59]],mel=[[76,.5,1.5],[74,2,.5],[72,2.5,1.5],0,[74,0,1],[72,1,.5],[69,1.5,2]];
  seq(ctx,out,dur,76,12,(t,i,b)=>{const c=ch[i%4],sec=Math.floor(i/4);padChord(ctx,r.b,t,c.slice(1,4),b*4.2,.005,{lp:1000,move:1,a:b,r:b*1.5});c.forEach((m,k)=>{epiano(ctx,keys,t+k*.014,m,b*1.9,.05);if(k)epiano(ctx,keys,t+b*2.5+k*.01,m,b*1.2,.034)});
   tone(ctx,r.b,t,mtof(c[0]-12),b*1.7,{type:'triangle',v:.13,a:.01,r:b*1.6,lp:500});tone(ctx,r.b,t+b*2.5,mtof(c[0]-12+(i%2?7:0)),b*1.2,{type:'triangle',v:.1,a:.01,r:b*1.1,lp:500});
   kick(ctx,dr,t,.2);kick(ctx,dr,t+b*2.5,.14);for(const s of[1,3])hit(ctx,dr,t+s*b+.012,.05,.16,2100,.6);for(let s=0;s<8;s++)hat(ctx,panTo(ctx,dr,.25),t+s*b/2+(s%2?b*.09:0),s%2?.012:.02,.04);
   if(sec){const M=[[[77,1,.5],[76,1.5,1],[72,2.5,1.3]],[[74,1,.5],[71,1.5,2]],[[72,.5,.5],[74,1,.5],[77,1.5,1],[76,2.5,1.4]],[[72,1,.5],[74,1.5,.5],[71,2,1.8]]][i%4];for(const[m,a,l]of M)pluck(ctx,gt,t+a*b+R()*.012,sec===2?m:m-12,.11,{bright:.35,sec:2,stop:l*b+.4})}});
  const cr=ctx.createGain();cr.gain.value=.5;cr.connect(out);for(let t=0;t<dur;t+=.05+R()*.6)hit(ctx,panTo(ctx,cr,R()*1.6-.8),t,.006+R()*R()*.03,.006,2500+R()*4000,1.2)}},
 /* the con by day: a badge-sized groove, two tunes long */
 con:{eq:[-6,3],len:16*4*60/106,seed:21,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1.9,2.6,.3),dr=gain(ctx,out,.9),pl=panTo(ctx,r.b,-.45),pr=panTo(ctx,r.b,.45),ld=panTo(ctx,r.b,.1);
  const ch=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,64],[57,60,64,67],[53,57,60,64],[50,57,60,65],[52,59,62,68]],bs=[0,0,12,0,7,0,10,12];
  seq(ctx,out,dur,106,16,(t,i,b)=>{const c=ch[i%8],late=i>=8,fill=i%8===7;
   if(i%2===0||late)padChord(ctx,r.b,t,c.slice(0,3),b*4.1,.008,{lp:1500,move:1,a:b,r:b*1.4});
   for(let s=0;s<16;s++){if(R()<.12&&s%4)continue;const n=c[[0,2,1,3,2,0,3,1][s%8]]+12;pluck(ctx,s%2?pl:pr,t+s*b/4+(s%2?b*.02:0),n,s%4===0?.1:.06,{bright:.6,sec:.9,stop:b*.3})}
   [0,.75,1.5,2,2.75,3.5].forEach((p,k)=>{const m=c[0]-24+(k===2?12:k===5?(fill?11:7):0);tone(ctx,r.out,t+p*b,mtof(m),b*.6,{type:'sawtooth',v:.1,a:.004,r:b*.5,lp:420,q:2});tone(ctx,r.out,t+p*b,mtof(m),b*.55,{v:.12,a:.004,r:b*.5})});
   kick(ctx,dr,t,.3);kick(ctx,dr,t+b*1.75,.16);kick(ctx,dr,t+b*2.5,.24);clap(ctx,dr,t+b,.085);clap(ctx,dr,t+b*3,.085);
   for(let s=0;s<8;s++)hat(ctx,panTo(ctx,dr,.3),t+s*b/2+(s%2?b*.03:0),s%2?.03:.016,s===7?.14:.035);if(late)for(let s=0;s<16;s++)shaker(ctx,panTo(ctx,dr,-.4),t+s*b/4,s%4===2?.018:.009);
   if(fill)for(let s=0;s<4;s++)rim(ctx,panTo(ctx,dr,-.5+s*.3),t+b*(3+s/4),.05);
   if(late){const M=[[[76,0,.5],[79,.5,.5],[76,1.25,.75],[74,2,1],[72,3,.75]],[[72,.5,.5],[74,1,.5],[76,1.5,1.5]],[[79,0,.75],[76,.75,.75],[74,1.5,.5],[76,2,1.5]],[[74,.5,1],[71,1.5,1.5]],[[76,0,.5],[79,.5,.5],[81,1.25,.75],[79,2,1],[76,3,.75]],[[77,.5,.5],[76,1,.5],[72,1.5,1.5]],[[74,0,.75],[77,.75,.75],[76,1.5,.5],[74,2,1.5]],[[71,0,1],[68,1,1],[71,2,1.5]]][i%8];
    for(const[m,a,l]of M){tone(ctx,ld,t+a*b,mtof(m),l*b,{type:'square',v:.02,a:.006,r:l*b*.9,lp:2400});tone(ctx,ld,t+a*b,mtof(m),l*b,{v:.05,a:.006,r:l*b*.9})}}})}},
 /* the con with its shoes off: the same place later in the day */
 con2:{eq:[-6,4],len:16*4*60/84,seed:22,build(ctx,out,dur,R){const r=mixRoom(ctx,out,2.4,2.4,.38),dr=gain(ctx,out,.8),L=panTo(ctx,r.b,-.3),Rr=panTo(ctx,r.b,.4);
  const ch=[[50,57,60,65,69],[55,59,65,69],[48,55,59,64,67],[57,61,67,70]];
  seq(ctx,out,dur,84,16,(t,i,b)=>{const c=ch[i%4],late=i>=8;c.slice(1).forEach((m,k)=>{epiano(ctx,L,t+b*.02*k,m,b*2.2,.036);epiano(ctx,L,t+b*1.75+k*.008,m,b*.5,.024);if(i%2)epiano(ctx,L,t+b*3.25+k*.008,m,b*.7,.024)});
   for(const[p,n]of[[0,0],[1.5,0],[2.25,7],[3.5,10]])tone(ctx,r.out,t+p*b,mtof(c[0]-12+n-(c[0]>54?12:0)),b*.9,{v:.17,a:.006,r:b*.8,type:'triangle',lp:480});
   kick(ctx,dr,t,.26);kick(ctx,dr,t+b*2.25,.18);rim(ctx,panTo(ctx,dr,-.2),t+b,.09);rim(ctx,panTo(ctx,dr,-.2),t+b*3,.09);for(let s=0;s<16;s++)shaker(ctx,panTo(ctx,dr,.4),t+s*b/4+(s%2?b*.045:0),s%4===0?.024:s%2?.009:.015);
   if(late&&i%2===0)for(const[m,a,l]of LACE_HOOK.filter(n=>n[1]<8).map(n=>[n[0]+12,n[1]/1,n[2]]))if((i%8)===0||a>=0)pluck(ctx,Rr,t+a*b,m,.075,{bright:.3,sec:2.2,stop:l*b+.5})})}},
 /* Halcyon Hotels: lift music by someone who once meant it */
 hotel:{eq:[-3,2],len:16*4*60/118,seed:51,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1.5,2.8,.26),g=panTo(ctx,r.b,-.35),k2=panTo(ctx,r.b,.3),dr=gain(ctx,out,.7);
  const ch=[[43,59,62,66,69],[43,59,62,66,69],[40,59,62,67],[40,59,62,67],[45,60,64,67],[45,60,64,67],[38,60,66,69],[38,60,66,69],[47,57,62,66],[40,56,62,65],[45,60,64,67],[38,60,66,69],[43,59,62,66],[46,56,62,65],[45,60,64,67],[38,58,63,66]];
  const mel=[[71,0,3],[69,3,1],[66,0,2.5],0,[67,0,3],0,0,0];
  seq(ctx,out,dur,118,16,(t,i,b)=>{const c=ch[i];for(const p of[0,1.5,3])c.slice(1).forEach((m,k)=>pluck(ctx,g,t+(p+(i%2&&p===1.5?.5:0))*b+k*.006,m,.055,{bright:.32,sec:1.2,stop:b*.9}));
   tone(ctx,r.out,t,mtof(c[0]),b*1.4,{type:'triangle',v:.17,a:.008,r:b*1.3,lp:460});tone(ctx,r.out,t+b*1.5,mtof(c[0]+7),b*.5,{type:'triangle',v:.1,a:.008,r:b*.45,lp:460});tone(ctx,r.out,t+b*2,mtof(c[0]+7),b*1.8,{type:'triangle',v:.14,a:.008,r:b*1.6,lp:460});
   for(let s=0;s<8;s++)hit(ctx,panTo(ctx,dr,.35),t+s*b/2,s%2?.008:.014,.05,5200,.9);for(const s of(i%2?[1,2.5]:[0,1.5,3]))rim(ctx,panTo(ctx,dr,-.3),t+s*b,.045);
   const M=[[[78,.5,1],[74,1.5,2.4]],[[73,1,.5],[74,1.5,.5],[76,2,1.8]],[[74,.5,3]],[[71,1.5,.5],[74,2,.5],[76,2.5,1.3]],[[76,0,2],[72,2,2]],[[71,1,.5],[72,1.5,.5],[74,2,1.8]],[[72,.5,1],[69,1.5,2.4]],0,[[78,0,1.5],[74,1.5,2]],[[77,.5,1],[74,1.5,.5],[71,2,1.8]],[[76,0,1.5],[72,1.5,2]],[[74,.5,1],[69,1.5,2]],[[71,.5,3]],[[77,.5,1],[74,1.5,2]],[[76,.5,1],[72,1.5,2]],[[75,0,1],[70,1,1],[66,2,1.8]]][i];
   if(M)for(const[m,a,l]of M)epiano(ctx,k2,t+a*b+R()*.01,m,l*b*.95,.055)})}},
 /* the Null Pointer: a trio in the corner */
 bar:{eq:[2,0],len:16*4*60/96,seed:31,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1.3,2.8,.28),pn=panTo(ctx,r.b,-.3),dr=panTo(ctx,out,.35);
  const ch=[[50,53,60,64],[43,53,59,64],[48,52,59,62],[45,55,61,64],[50,53,60,64],[43,53,59,63],[48,52,55,59],[48,52,55,59],[53,57,60,64],[46,56,62,65],[52,55,59,62],[45,55,61,65],[50,53,60,64],[43,53,59,63],[48,52,57,62],[45,55,61,64]];
  const scale=[[62,64,65,67,69,72,74,76],[62,65,67,69,71,74,77],[64,67,69,71,72,74,76],[61,64,67,69,70,73,76]];
  seq(ctx,out,dur,96,16,(t,i,b)=>{const c=ch[i],nx=ch[(i+1)%16],sw=b*.64,root=c[0]-12,to=nx[0]-12;const walk=[root,root+(c[1]-c[0]>0&&c[1]-c[0]<5?c[1]-c[0]:4),root+7,to+(R()<.5?1:-1)];
   walk.forEach((m,s)=>pluck(ctx,r.b,t+s*b+R()*.01,m<33?m+12:m,.5,{bright:.2,sec:1.3,stop:b*.92}));walk.forEach((m,s)=>tone(ctx,r.out,t+s*b,mtof(m<33?m+12:m),b*.9,{v:.12,a:.008,r:b*.8,type:'triangle',lp:420}));
   const comp=[[0,1.62],[.62,2.62],[1.62,3.62],[.62,3]][Math.floor(R()*4)];for(const p of comp)c.slice(1).forEach((m,k)=>piano(ctx,pn,t+p*b+k*.005,m,.45,.03+R()*.01));
   for(let s=0;s<4;s++){ride(ctx,dr,t+s*b,s%2?.08:.055,R);if(s%2)ride(ctx,dr,t+s*b+sw,.045,R);if(s%2)hat(ctx,out,t+s*b,.018,.03)}for(let s=0;s<4;s++)hit(ctx,panTo(ctx,out,-.2),t+s*b,.01,b*.8,3600,.5);
   // the soloist waits for four bars, then says a few things and leaves room
   if(i>=4&&i<14){const sc=scale[i%4];let p=R()<.5?0:.62,n=Math.floor(R()*4)+2;while(p<3.4){if(R()<.68){piano(ctx,panTo(ctx,r.b,.25),t+p*b+R()*.012,sc[n]+(i>9?0:0),.5+R()*.4,.05+R()*.025)}n=Math.max(0,Math.min(sc.length-1,n+[-2,-1,-1,1,1,2][Math.floor(R()*6)]));p+=p%1<.5?.62:.38}}})}},
 /* Hall A: a very big room with a low light in it */
 hall:{eq:[-11,2],len:12*4*60/66,seed:41,build(ctx,out,dur,R){const r=mixRoom(ctx,out,5,1.9,.6,{pre:.04}),bl=panTo(ctx,r.w,.3),lo=panTo(ctx,r.b,0);const ch=[[50,57,65,69],[46,58,62,65],[53,57,60,67],[48,55,64,67],[43,58,62,69],[45,57,61,64]];
  seq(ctx,out,dur,66,12,(t,i,b)=>{if(i%2)return;const c=ch[(i/2)%6];padChord(ctx,r.b,t,c.slice(1),b*8.6,.012,{lp:1300,move:1,a:b*2.6,r:b*3});tone(ctx,lo,t,mtof(c[0]-12),b*8.4,{v:.14,a:b*1.5,r:b*3,sus:1});cello(ctx,panTo(ctx,r.b,-.4),t+b*.5,b,[[c[0],3,'s'],[c[0]+(i%4?2:-2)+(c[0]===45?2:0),1,'s'],[c[0],3.2]],{v:.07});
   [[1,2],[2.5,3],[4.5,1],[6,2]].forEach(([p,k])=>{if(R()<.85)piano(ctx,bl,t+p*b,c[k]+12,b*2,.05)})})}},
 /* after midnight. If you know the tune, you'll hear it: a few notes at a time, never the whole of it */
 night:{eq:[-13,2],lvl:.85,len:16*4*60/62,seed:61,build(ctx,out,dur,R){const r=mixRoom(ctx,out,5,1.8,.7,{pre:.03}),bl=panTo(ctx,r.b,.25);const ch=[[50,57,60,65],[46,57,62,65],[41,57,60,67],[45,55,60,64]];
  seq(ctx,out,dur,62,16,(t,i,b)=>{if(i%2===0){const c=ch[(i/2)%4];padChord(ctx,r.b,t,c.slice(1),b*8.8,.008,{lp:1000,type:'sawtooth',move:1,a:b*2.6,r:b*3.4});tone(ctx,r.b,t,mtof(c[0]),b*8,{v:.11,a:b,r:b*4,sus:1})}
   const frag=[LACE_HOOK.filter(n=>n[1]<4),0,0,[[69,0,3]],LACE_HOOK.filter(n=>n[1]>=4&&n[1]<8).map(n=>[n[0],n[1]-4,n[2]]),0,[[72,1,1],[69,2,2]],0,LACE_HOOK.filter(n=>n[1]>=8&&n[1]<12).map(n=>[n[0],n[1]-8,n[2]]),0,[[69,0,3]],0,LACE_HOOK2.filter(n=>n[1]>=8&&n[1]<12).map(n=>[n[0],n[1]-8,n[2]]),0,[[76,.5,3]],0][i];
   if(frag)for(const[m,a,l]of frag){piano(ctx,bl,t+a*b+R()*.03,m+12,b*Math.max(2,l),.045);tone(ctx,r.w,t+a*b,mtof(m+24),b*2,{v:.008,a:.01,r:b*1.8})}})}},
 /* cabinets with opinions */
 arcade:{eq:[-5,0],len:16*4*60/132,seed:71,build(ctx,out,dur,R){const o=gain(ctx,out,.8),L=panTo(ctx,o,-.4),Rr=panTo(ctx,o,.4);const ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]];
  const M=[[76,.5],[0,.25],[76,.25],[79,.5],[76,.5],[74,.5],[72,.5],[74,1], [72,.75],[69,.75],[72,.5],[77,1],[76,1], [79,.5],[0,.25],[79,.25],[84,.5],[83,.5],[79,.5],[76,.5],[79,1], [74,.75],[71,.75],[74,.5],[79,1],[77,1], [76,.5],[0,.25],[76,.25],[81,.5],[79,.5],[76,.5],[72,.5],[76,1], [77,.75],[76,.75],[72,.5],[69,2], [74,.5],[77,.5],[81,.5],[77,.5],[74,1],[72,1], [71,.75],[74,.75],[76,.5],[80,2]];
  seq(ctx,out,dur,132,16,(t,i,b)=>{const c=ch[i%8];for(let s=0;s<16;s++)tone(ctx,s%2?L:Rr,t+s*b/4,mtof(c[s%3]+12),b*.2,{type:'square',v:.018,a:.001,r:b*.17});for(let s=0;s<8;s++)tone(ctx,o,t+s*b/2,mtof(c[0]-12+(s%4===3?12:s%2?7:0)),b*.42,{type:'triangle',v:.17,a:.002,r:b*.38});
   for(let s=0;s<4;s++){kick(ctx,o,t+s*b,.2);hat(ctx,o,t+s*b+b/2,.025,.03);if(s%2)hit(ctx,o,t+s*b,.06,.08,2600,.6)}if(i%8===7)for(let s=0;s<8;s++)hit(ctx,o,t+b*(2+s/4),.05,.05,1600+s*250,.8)});
  for(let k=0;k<2;k++){let t=k*8*4*60/132;for(const[m,l]of M){if(t>=dur)break;const d=l*60/132;if(m){tone(ctx,o,t,mtof(m+(k?12:0)),d*.95,{type:'square',v:k?.018:.026,a:.002,r:d*.9});if(k)tone(ctx,L,t+.09,mtof(m),d*.8,{type:'square',v:.01,a:.002,r:d*.7})}t+=d}}}},
 /* the title: the station tune wearing the con's clothes. Eight bars to look at the city, eight with the melody */
 title:{eq:[-11,2],lvl:1.2,len:16*4*60/92,seed:7,build(ctx,out,dur,R){const r=mixRoom(ctx,out,3.4,2.1,.42),dr=gain(ctx,out,.9),A=[panTo(ctx,r.b,-.55),panTo(ctx,r.b,.55)],b0=60/92;
  const ch=[[50,57,62,65],[48,55,60,64],[53,57,60,65],[45,57,60,64],[46,58,62,65],[53,57,60,65],[43,58,62,65],[45,57,61,64]];
  seq(ctx,out,dur,92,16,(t,i,b)=>{const c=ch[i%8],late=i>=8,bar=b*4;padChord(ctx,r.b,t,c.slice(1),bar*1.04,.0085,{lp:late?2000:1300,move:1,a:bar*.22,r:bar*.4});
   tone(ctx,r.out,t,mtof(c[0]-12+(c[0]<46?12:0)),bar*.96,{v:.15,a:.02,r:bar*.3,sus:1});tone(ctx,r.out,t+b*2.5,mtof(c[0]),b*1.3,{type:'triangle',v:.06,a:.01,r:b*1.1,lp:700});
   for(let s=0;s<16;s++)pluck(ctx,A[s%2],t+s*b/4,c[[1,2,3,2,1,3,2,3][s%8]]+(s%8===5?24:12),(s%4===0?.085:.05)*(late?.8:1),{bright:.55,sec:1.4,stop:b*.6});
   if(i>=2){kick(ctx,dr,t,.3);kick(ctx,dr,t+b*2,.22);if(late)kick(ctx,dr,t+b*2.75,.12);for(let s=0;s<8;s++)hat(ctx,panTo(ctx,dr,.25),t+s*b/2,s%2?.026:.015,.04);if(i>=4){clap(ctx,dr,t+b,.045);clap(ctx,dr,t+b*3,.055)}}});
  for(const[H,o]of[[LACE_HOOK,8],[LACE_HOOK2,12]])for(const[m,a,l]of H){const t=(o*4+a)*b0;epiano(ctx,panTo(ctx,r.b,.08),t,m+12,l*b0*.95,.055);epiano(ctx,panTo(ctx,r.b,-.08),t,m,l*b0*.95,.04)}
  const V=H=>H.map(n=>[n[0],n[2],n[2]<1?'s':0]);violin(ctx,panTo(ctx,r.w,-.2),32*b0,b0,V([...LACE_HOOK,...LACE_HOOK2]),{v:.13,soft:1})}},
 party:{eq:[-6,1],len:16*4*60/122,seed:81,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1.6,2.8,.25),d=gain(ctx,out,1),L=panTo(ctx,r.b,-.4),Rr=panTo(ctx,r.b,.4);const ch=[[57,60,64,67],[53,57,60,64],[50,53,57,60],[52,56,59,62]];
  seq(ctx,out,dur,122,16,(t,i,b)=>{const c=ch[Math.floor(i/2)%4],br=i>=8&&i<12;for(let s=0;s<4;s++){if(!br)kick(ctx,d,t+s*b,.42);if(!br||s%2)hat(ctx,d,t+s*b+b/2,.05,.07)}if(!br){clap(ctx,d,t+b,.09);clap(ctx,d,t+b*3,.09)}
   for(const p of(i%2?[.5,1.25,2.5,3.5]:[.5,1.5,2.75]))for(const m of c){tone(ctx,L,t+p*b,mtof(m),b*.4,{type:'sawtooth',v:br?.05:.024,a:.004,r:b*.3,lp:br?700+(i-8)*700:2600,det:-6});tone(ctx,Rr,t+p*b,mtof(m),b*.4,{type:'sawtooth',v:br?.05:.024,a:.004,r:b*.3,lp:br?700+(i-8)*700:2600,det:6})}
   if(!br)for(let s=0;s<8;s++)if(s%2||s===6)tone(ctx,r.out,t+s*b/2,mtof(c[0]-24+(s===7?12:0)),b*.42,{type:'sawtooth',v:.11,a:.004,r:b*.36,lp:520,q:3});
   if(i===11)for(let s=0;s<16;s++)hit(ctx,d,t+s*b/4,.02+s*.004,.05,1400+s*120,.8);
   if(i>=4&&!br&&i%4<2){const M=[[76,0],[79,.75],[76,1.5],[74,2],[72,2.75]];for(const[m,p]of M)tone(ctx,r.b,t+p*b,mtof(m),b*.6,{type:'triangle',v:.05,a:.004,r:b*.55})}})}},
 /* places you're not meant to be: two notes that don't get on, and something ticking */
 tense:{eq:[-6,0],lvl:.85,len:28,seed:91,build(ctx,out,dur,R){const r=mixRoom(ctx,out,5,1.7,.7,{pre:.03});for(const[m,v,p]of[[38,.045,-.5],[39,.022,.5],[26,.09,0]])tone(ctx,panTo(ctx,r.b,p),0,mtof(m),dur,{type:'sawtooth',v,a:4,r:4,sus:1,lp:m<30?160:340});
  const sw=filt(ctx,r.b,'bandpass',500,3),ns=noiseSrc(ctx,'pink',dur);const ng=ctx.createGain();ng.gain.value=.07;ns.connect(ng);ng.connect(sw);for(let t=0;t<dur;t+=7){sw.frequency.setTargetAtTime(380+R()*900,t,2.4)}
  for(let t=.5,k=0;t<dur-.6;t+=.875,k++){if(k%8!==7)hit(ctx,panTo(ctx,r.b,k%2?.4:-.4),t,k%4?.012:.022,.02,k%4?4200:2600,4)}
  for(let t=2;t<dur-2;t+=4+R()*3){const m=[69,70,75,81][Math.floor(R()*4)];tone(ctx,panTo(ctx,r.w,R()*1.4-.7),t,mtof(m),3.5,{v:.02,a:.6,r:3.4});if(R()<.5)tone(ctx,r.w,t+.1,mtof(m+1),3,{v:.012,a:1,r:2.8})}
  for(let t=6;t<dur-3;t+=9)tone(ctx,r.w,t,62,1.6,{v:.16,a:.01,r:1.5,slide:44})}},
 /* somebody behind you */
 chase:{eq:[-2,0],len:16*4*60/138,seed:93,build(ctx,out,dur,R){const r=mixRoom(ctx,out,2.2,2.2,.35),L=panTo(ctx,r.b,-.5),Rr=panTo(ctx,r.b,.5);seq(ctx,out,dur,138,16,(t,i,b)=>{const root=[38,38,38,41,38,38,43,39][Math.floor(i/2)%8],up=i>=8;
   for(let s=0;s<8;s++)pluck(ctx,s%2?L:Rr,t+s*b/2,root+[0,12,0,12,1,12,0,15][s],s%4?.12:.2,{bright:.4,sec:.7,stop:b*.35});kick(ctx,out,t,.34);kick(ctx,out,t+b*.75,.2);if(up)kick(ctx,out,t+b*2.5,.26);
   for(let s=0;s<16;s++)hit(ctx,panTo(ctx,out,s%2?.6:-.6),t+s*b/4,s%4===2?.03:.012,.025,5200,2.5);if(i%2)hit(ctx,r.w,t+b*3,.07,.3,900,.8);
   if(i%4===0)for(const[m,p]of[[62,-.6],[63,.6],[69,0]])tone(ctx,panTo(ctx,r.b,p),t,mtof(m+(up?12:0)),b*16,{type:'sawtooth',v:.011,a:b*10,r:b*2,sus:1,lp:1500,slide:mtof(m+(up?12:0))*1.03})})}},
 /* the morning after: the verse at half speed on a piano somebody left open */
 grief:{len:16*3*60/58,seed:95,build(ctx,out,dur,R){const r=mixRoom(ctx,out,4.2,1.9,.55,{pre:.03}),b=60/58,rh=panTo(ctx,r.b,.15),lh=panTo(ctx,r.b,-.2);let t=0;const N=[...LACE_A1,...LACE_7W,...LACE_A2];
  for(const[m,l]of[...N,[62,1],[64,.5],[65,.5]]){const x=t+R()*.035;piano(ctx,rh,x,m,Math.max(1.6,l*b*1.3),l<1?.075:.1);t+=l*b;if(t>dur)break}
  for(let i=0;i*3*b<dur;i++){const c=LACE_CH[i%16];if(i%8!==3)piano(ctx,lh,i*3*b+R()*.02,c[0]-(c[0]>50?12:0),3*b,.085);piano(ctx,lh,i*3*b+b+R()*.04,c[1],2*b,.035);if(i%2===0)piano(ctx,lh,i*3*b+2*b+R()*.04,c[2],1.6*b,.03)}
  for(let i=0;i<16;i+=8)cello(ctx,panTo(ctx,r.w,-.3),(i+4)*3*b,b,[[50,3,'s'],[46,3,'s'],[53,3,'s'],[45,3]],{v:.075})}},
 /* two people on a roof, a pier, a platform. The tune turned upside down: it comes down to meet you */
 warm:{len:16*4*60/78,seed:97,build(ctx,out,dur,R){const r=mixRoom(ctx,out,3,2,.45,{pre:.02}),g=panTo(ctx,r.b,-.3),p=panTo(ctx,r.b,.2);const ch=[[41,57,60,64],[45,55,60,64],[46,57,62,65],[48,55,58,64],[50,57,60,65],[45,55,60,64],[46,57,62,67],[48,58,62,64]];
  const M=[[[81,0,1],[79,1,.5],[77,1.5,.5],[72,2,2]],[[74,0,2.5],[76,2.5,1.5]],[[77,0,1],[76,1,.5],[74,1.5,.5],[69,2,2]],[[72,0,3.5]],[[77,0,1],[79,1,.5],[81,1.5,.5],[84,2,2]],[[83,0,1],[79,1,2.8]],[[82,0,1],[81,1,.5],[77,1.5,.5],[74,2,2]],[[79,0,3.8]]];
  seq(ctx,out,dur,78,16,(t,i,b)=>{const c=ch[i%8],late=i>=8;padChord(ctx,r.b,t,c.slice(1),b*4.3,.0115,{lp:1300,move:1,a:b*1.4,r:b*1.8});tone(ctx,r.b,t,mtof(c[0]),b*3.6,{v:.13,a:.02,r:b*3.2,type:'triangle',lp:380});
   [0,.5,1,1.5,2,2.5,3,3.5].forEach((q,k)=>pluck(ctx,g,t+q*b+R()*.01,[c[1],c[2],c[3],c[2]+12,c[3],c[2],c[1]+12,c[2]][k],k?.05:.08,{bright:.28,sec:2}));
   if(late||i%4<2)for(const[m,a,l]of M[i%8])epiano(ctx,p,t+a*b+R()*.015,m-(late?0:12),l*b,.045)});
  const b=60/78;violin(ctx,panTo(ctx,r.w,.1),32*b,b,M.flatMap(bar=>{let t=0;const o=[];for(const[m,a,l]of bar){o.push([m-12,l,l<1?'s':0]);t=a+l}if(t<4)o.push([0,4-t]);return o}),{v:.09,soft:1})}},
 lacewing:laceSolo(false),lacewing7:laceSolo(true),
 /* the recording Astrid finds: Nell, in 2005, faster than anybody plays it now, through a small radio with a bad earth */
 lacewingradio:{lvl:1.1,len:32*3*60/112+3,seed:41,build(ctx,out,dur,R){const b=60/112,hp=filt(ctx,out,'highpass',360),lp=filt(ctx,hp,'lowpass',3100),sh=ctx.createWaveShaper(),cv=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cv[i]=Math.tanh(x*2.2)*.72}sh.curve=cv;sh.connect(lp);const r=mixRoom(ctx,sh,2.4,2.2,.5,{pre:.02});violin(ctx,panTo(ctx,r.b,0),1,b,lace(true),{v:.3});
  const s=noiseSrc(ctx,'pink',dur),g=gain(ctx,lp,.028);s.connect(g);tone(ctx,lp,0,100,dur,{v:.006,a:.3,r:.3,sus:1});for(let i=0;i<34;i++)hit(ctx,lp,R()*dur,.03+R()*.08,.004,1500+R()*2500,1);
  for(let i=0;i<20;i++)hit(ctx,r.w,1+R()*(dur-2),.02+R()*.03,.05,700+R()*900,1.5);tone(ctx,r.w,dur*.4,880,.5,{v:.012,a:.02,r:.4});tone(ctx,r.w,dur*.4+.45,659,.7,{v:.012,a:.02,r:.6})}},
 /* the same song with everybody in it: Hall A on Sunday, and the endings that earn it */
 lacewingall:{lvl:1.15,len:LLEN,seed:99,build(ctx,out,dur,R){const r=mixRoom(ctx,out,4.6,1.9,.5,{pre:.035}),b=60/LBPM,pn=panTo(ctx,r.b,.3),gt=panTo(ctx,r.b,-.45);violin(ctx,panTo(ctx,r.b,-.05),0,b,lace(true),{v:.23});
  for(let i=0;i<33;i++){const c=LACE_CH[i%32],t=i*3*b,dance=i>=24&&i<31,k=i<8?0:i<16?1:i<24?2:3;if(k===0&&i<4)continue;
   piano(ctx,pn,t,c[0]-12+(c[0]<47?12:0),3*b,.07);for(const q of(dance?[1,1.5,2,2.5]:[1,2]))for(const m of c.slice(1))piano(ctx,pn,t+q*b+R()*.01,m,b*1.1,dance?.022:.026);
   if(k)for(let s=0;s<6;s++)pluck(ctx,gt,t+s*b/2+R()*.008,[c[0],c[1],c[2],c[1]+12,c[2],c[1]][s],s?.045:.07,{bright:.35,sec:1.6});
   if(k>=2||k===1&&i>=12)padChord(ctx,r.w,t,c.slice(1),3.15*b,.0075,{lp:1700,a:b,r:b*1.2});if(dance){kick(ctx,r.b,t,.15);for(const q of[1,2])shaker(ctx,panTo(ctx,out,.4),t+q*b,.02)}}
  cello(ctx,panTo(ctx,r.b,.35),24*b,b,LACE_CH.slice(8,31).flatMap(c=>[[c[0]-(c[0]>50?12:0),3,'s']]).concat([[45,3]]),{v:.1})}},
 /* what's left of it afterwards: a music box that's nearly run down */
 box:{lvl:.9,len:16*3*60/54,seed:98,build(ctx,out,dur,R){const r=mixRoom(ctx,out,4,1.8,.6),b=60/54,p=panTo(ctx,r.b,.2);let t=0,i=0;for(const[m,l]of[...LACE_A1,...LACE_7W,...LACE_A2]){const slow=i>44?1+(i-44)*.04:1;if(!(i%17===16))musicbox(ctx,p,t+R()*.05,m+12,.09);t+=l*b*slow;i++;if(t>dur)break}
  tone(ctx,r.b,0,mtof(38),dur,{v:.03,a:3,r:3,sus:1,type:'triangle'});for(let q=0;q<dur;q+=.24)hit(ctx,out,q,.0035,.012,3800,5)}}
};

/* ---------- ambience ---------- */
/* a crowd of talking voices: formant-filtered buzz switching vowels at syllable rate, in spurts, with consonants */
function babble(ctx,dst,dur,R,o){
 const n=o.n||8;const F=[[730,1090],[270,2290],[530,1840],[570,840],[440,1020],[300,870],[660,1720],[490,1350]];
 for(let i=0;i<n;i++){
  const os=ctx.createOscillator();os.type='sawtooth';const f0=(R()<.5?105:190)+R()*50;os.frequency.value=f0;
  const lfo=ctx.createOscillator();lfo.frequency.value=4+R()*3;const lg=ctx.createGain();lg.gain.value=f0*.05;lfo.connect(lg);lg.connect(os.frequency);lfo.start(0);
  const b1=ctx.createBiquadFilter(),b2=ctx.createBiquadFilter();b1.type=b2.type='bandpass';b1.frequency.automationRate=b2.frequency.automationRate='k-rate';b1.Q.value=6;b2.Q.value=8;
  const g=ctx.createGain();g.gain.value=0;const mix=ctx.createGain();mix.gain.value=.5;
  os.connect(b1);os.connect(b2);b1.connect(mix);b2.connect(mix);mix.connect(g);
  const side=((i+.5)/n*2-1)*(o.spread||.95),p=pan(ctx,side);g.connect(p);p.connect(dst);
  let t=R()*2;const vol=(o.v||.05)*(.35+R()*1.1);
  while(t<dur){const spurt=1+R()*3;const end=Math.min(dur,t+spurt),tune=.92+R()*.22;let k=0;
   while(t<end){const syl=.09+R()*.16,f=F[Math.floor(R()*F.length)],fall=1-.16*(t-(end-spurt))/spurt;b1.frequency.setTargetAtTime(f[0]*(.9+R()*.2),t,.018);b2.frequency.setTargetAtTime(f[1]*(.9+R()*.2),t,.018);os.frequency.setTargetAtTime(f0*tune*fall*(.94+R()*.14),t,.03);
    g.gain.setValueAtTime(vol*.08,t);g.gain.linearRampToValueAtTime(vol*(.6+R()*.4),t+syl*.3);g.gain.linearRampToValueAtTime(vol*.08,t+syl);if(R()<.22&&(o.v||.05)>.02)hit(ctx,p,t,vol*.12,.045,4600+R()*1800,1.2);t+=syl;k++}
   g.gain.setValueAtTime(0,t);t+=.4+R()*2.5}
  os.start(0);os.stop(dur);
 }
}
/* the sound of a building with the air on: mostly air, only a little motor */
function hum(ctx,dst,dur,v,lp){const s=noiseSrc(ctx,'brown',dur),g=gain(ctx,dst,v*.34);s.connect(filt(ctx,filt(ctx,g,'highpass',75),'lowpass',lp||180));const a=noiseSrc(ctx,'pink',dur),g2=gain(ctx,dst,v*.1);a.connect(filt(ctx,g2,'bandpass',(lp||180)*4,.4));tone(ctx,dst,0,100,dur,{v:v*.012,a:1,r:1,sus:1})}
function clinks(ctx,dst,dur,R,n){for(let i=0;i<n;i++){const t=R()*dur,p=pan(ctx,R()*1.6-.8);p.connect(dst);const b=2200+R()*1800;for(const k of[1,1.48,2.13])tone(ctx,p,t,b*k,.6,{v:.012/k,a:.001,r:.25+R()*.4})}}
function windNoise(ctx,dst,dur,R,v,lo,hi){const s=noiseSrc(ctx,'pink',dur);const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.automationRate='k-rate';f.Q.value=1.2;const g=ctx.createGain();g.gain.value=v*.5;s.connect(f);f.connect(g);g.connect(dst);
 let t=0;f.frequency.setValueAtTime(lo,0);while(t<dur){const d=1.5+R()*3;f.frequency.setTargetAtTime(lo+R()*(hi-lo),t,d*.4);g.gain.setTargetAtTime(v*(.35+R()*.8),t,d*.4);t+=d}
 for(const side of[-.6,.6]){const w=noiseSrc(ctx,'white',dur),bp=ctx.createBiquadFilter();bp.frequency.automationRate='k-rate';bp.type='bandpass';bp.Q.value=14;const wg=gain(ctx,panTo(ctx,dst,side),v*.05);w.connect(bp);bp.connect(wg);t=0;while(t<dur){bp.frequency.setTargetAtTime(500+R()*900,t,1.5);t+=2+R()*2}}}
function cars(ctx,dst,dur,R,n){for(let i=0;i<n;i++){const t=R()*(dur-3),len=2.5+R()*2,dir=R()<.5?-1:1;const s=ctx.createBufferSource();s.buffer=noiseBuf(ctx,len,'pink');const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.automationRate='k-rate';f.frequency.setValueAtTime(400,t);f.frequency.linearRampToValueAtTime(1900,t+len*.5);f.frequency.linearRampToValueAtTime(320,t+len);const g=ctx.createGain(),pk=.05+R()*.05;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk*.3,t+len*.25);g.gain.linearRampToValueAtTime(pk,t+len*.5);g.gain.linearRampToValueAtTime(pk*.3,t+len*.75);g.gain.linearRampToValueAtTime(0,t+len);const p=pan(ctx,0);if(p.pan){p.pan.setValueAtTime(-.9*dir,t);p.pan.linearRampToValueAtTime(.9*dir,t+len)}s.connect(f);f.connect(g);g.connect(p);p.connect(dst);s.start(t);s.stop(t+len)}}
function beeps(ctx,dst,dur,R,n){const sc=[72,76,79,84,88,91];for(let i=0;i<n;i++){let t=R()*dur;const p=pan(ctx,R()*1.8-.9);p.connect(dst);const k=2+Math.floor(R()*4);for(let j=0;j<k;j++){tone(ctx,p,t,mtof(sc[Math.floor(R()*sc.length)]),.09,{type:'square',v:.012,a:.002,r:.08});t+=.07+R()*.05}}}
/* now and then: footsteps going somewhere, a chair, a cough, a zip, a wheeled case */
function people(ctx,dst,dur,R,n,hard){for(let i=0;i<n;i++){const t=R()*(dur-3),p=panTo(ctx,dst,R()*1.8-.9),k=R();
  if(k<.45){const st=5+Math.floor(R()*6),sp=.48+R()*.12,far=.012+R()*.02;for(let s=0;s<st;s++){hit(ctx,p,t+s*sp,far*Math.sin(Math.PI*(s+1)/(st+1)),.05,hard?1500:700,.9);hit(ctx,p,t+s*sp+.09,far*.4,.03,hard?2400:900,.9)}}
  else if(k<.6){hit(ctx,p,t,.03,.16,480,1.5);hit(ctx,p,t+.12,.014,.1,520,1.5)}// a cough
  else if(k<.75)tone(ctx,p,t,210+R()*60,.28,{type:'sawtooth',v:.012,a:.03,r:.25,slide:330,lp:900,sus:1});// a chair on the floor
  else if(k<.88)for(let s=0;s<14;s++)hit(ctx,p,t+s*.018,.012,.012,2600+s*160,3);// a zip
  else for(let s=0;s<26;s++)hit(ctx,p,t+s*.07,.016*Math.sin(Math.PI*s/26),.03,700+R()*500,2)}}// a wheeled case
const AMBS={
 hum:{len:24,seed:5,build(ctx,out,dur,R){const r=mixRoom(ctx,out,2.8,2,.75),lp=filt(ctx,r.b,'lowpass',2600);babble(ctx,lp,dur,R,{n:18,v:.035});people(ctx,r.b,dur,R,12,1);hum(ctx,out,dur,.3)}},
 room:{len:20,seed:6,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1.1,2.8,.35),lp=filt(ctx,r.b,'lowpass',3200);babble(ctx,lp,dur,R,{n:7,v:.04});hum(ctx,out,dur,.25,240);people(ctx,r.b,dur,R,5);
  for(let i=0;i<14;i++){let t=R()*dur;const k=6+R()*14,p=panTo(ctx,r.b,R()*1.8-.9);for(let j=0;j<k;j++){hit(ctx,p,t,.013,.018,3400+R()*2400,1);t+=.07+R()*.12}}}},
 lobby:{len:24,seed:7,build(ctx,out,dur,R){const r=mixRoom(ctx,out,3.4,1.9,.8),lp=filt(ctx,r.b,'lowpass',2200);babble(ctx,lp,dur,R,{n:11,v:.03});hum(ctx,out,dur,.2);people(ctx,r.b,dur,R,12,1);clinks(ctx,r.w,dur,R,4);
  const l=panTo(ctx,r.w,.7);tone(ctx,l,dur*.4,mtof(84),1.6,{v:.04,a:.003,r:1.5});tone(ctx,l,dur*.4+.28,mtof(79),1.6,{v:.032,a:.003,r:1.5})}},
 bar:{len:22,seed:8,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1.2,2.8,.35),lp=filt(ctx,r.b,'lowpass',3400);babble(ctx,lp,dur,R,{n:13,v:.05});clinks(ctx,r.b,dur,R,16);people(ctx,r.b,dur,R,7,1);hum(ctx,out,dur,.18,200);
  // somebody laughs, twice, on the other side of the room
  for(const T of[dur*.23,dur*.71]){const p=panTo(ctx,r.b,R()*1.6-.8),f=R()<.5?210:320;for(let k=0;k<5;k++)tone(ctx,p,T+k*.15,f*(1.12-k*.05),.11,{type:'sawtooth',v:.02-k*.003,a:.02,r:.1,lp:1500,slide:f*(.98-k*.05)})}
  const h=panTo(ctx,r.b,.6);const st=noiseSrc(ctx,'white',dur),sg=ctx.createGain();sg.gain.value=0;st.connect(filt(ctx,sg,'bandpass',5200,.7));sg.connect(h);for(const T of[dur*.5]){sg.gain.setTargetAtTime(.012,T,.05);sg.gain.setTargetAtTime(0,T+1.4,.1)}}},// the coffee machine
 street:{len:26,seed:9,build(ctx,out,dur,R){cars(ctx,out,dur,R,8);windNoise(ctx,out,dur,R,.1,300,900);const r=mixRoom(ctx,out,2.2,1.9,.6),lp=filt(ctx,r.w,'lowpass',2000);babble(ctx,lp,dur,R,{n:5,v:.025});people(ctx,r.b,dur,R,8,1);
  for(let i=0;i<2;i++){const T=R()*dur,p=panTo(ctx,r.w,R()*1.6-.8);for(const f of[392,494])tone(ctx,p,T,f,.35,{type:'square',v:.008,a:.02,r:.1,sus:1,lp:1400})}
  for(const k of[0,1,2])tone(ctx,panTo(ctx,r.w,-.7),dur*.62+k*.5,1480,.09,{v:.012,a:.004,r:.08})}},// a pelican crossing
 garden:{len:24,seed:10,build(ctx,out,dur,R){windNoise(ctx,out,dur,R,.1,250,800);const s=noiseSrc(ctx,'pink',dur),g=gain(ctx,panTo(ctx,out,-.5),.06);s.connect(filt(ctx,g,'bandpass',1300,.7));
  // water falling into water, on the left
  for(let t=0;t<dur;t+=.03+R()*.12){const f=700+R()*1500;tone(ctx,panTo(ctx,out,-.75+R()*.5),t,f,.05,{v:.006,a:.003,r:.045,slide:f*1.5})}
  for(let t=1;t<dur;t+=1.2+R()*3.5){const p=panTo(ctx,out,R()*1.8-.9),kind=R();if(kind<.45){const f=3600+R()*1200;for(let k=0;k<3+R()*4;k++)tone(ctx,p,t+k*.09,f*(1+(k%2)*.12),.06,{v:.01,a:.006,r:.05,slide:f*.86})}else if(kind<.7){for(const[k,f]of[[0,2900],[.22,2350],[.4,2350]])tone(ctx,p,t+k,f,.16,{v:.011,a:.02,r:.13})}else{const f=2300+R()*900;for(let k=0;k<9;k++)tone(ctx,p,t+k*.045,f+Math.sin(k)*300,.04,{v:.007,a:.004,r:.035})}}}},
 /* after dark the birds have gone: water, wind, one insect and the city a long way down */
 gardennight:{lvl:.7,len:22,seed:20,build(ctx,out,dur,R){windNoise(ctx,out,dur,R,.12,220,600);hum(ctx,out,dur,.12,120);for(let t=0;t<dur;t+=.03+R()*.14){const f=700+R()*1400;tone(ctx,panTo(ctx,out,-.75+R()*.5),t,f,.05,{v:.006,a:.003,r:.045,slide:f*1.5})}
  for(let t=0;t<dur;t+=.62){if(Math.sin(t*.7)>-.2)for(let k=0;k<4;k++)tone(ctx,panTo(ctx,out,.6),t+k*.028,4700,.02,{v:.0045,a:.004,r:.016})}cars(ctx,filt(ctx,out,'lowpass',500),dur,R,3)}},
 wind:{len:24,seed:12,build(ctx,out,dur,R){windNoise(ctx,out,dur,R,.34,220,1300);hum(ctx,out,dur,.16,120);cars(ctx,filt(ctx,out,'lowpass',420),dur,R,4);
  for(let i=0;i<5;i++){const t=R()*dur;tone(ctx,panTo(ctx,out,.5),t,1240,.5,{v:.004,a:.01,r:.45});tone(ctx,panTo(ctx,out,.5),t,2010,.3,{v:.002,a:.004,r:.25})}}},// a halyard on a mast
 home:{lvl:.4,len:20,seed:13,build(ctx,out,dur,R){hum(ctx,out,dur,.2,110);for(let t=0;t<dur;t+=1)hit(ctx,panTo(ctx,out,.5),t,t%2?.005:.007,.012,2400,6);
  for(let t=1;t<dur-1;t+=2.5+R()*4){const p=panTo(ctx,filt(ctx,out,'lowpass',3000),-.7);const f=2600+R()*1400;for(let k=0;k<2+R()*3;k++)tone(ctx,p,t+k*.11,f*(1+R()*.08),.08,{v:.007,a:.01,r:.07})}cars(ctx,filt(ctx,out,'lowpass',380),dur,R,3)}},
 office:{lvl:.6,len:20,seed:18,build(ctx,out,dur,R){hum(ctx,out,dur,.3,160);const r=mixRoom(ctx,out,.9,3,.3),lp=filt(ctx,r.b,'lowpass',2200);babble(ctx,lp,dur,R,{n:3,v:.02});people(ctx,r.b,dur,R,4);for(let i=0;i<16;i++){let t=R()*dur;const k=6+R()*14,p=panTo(ctx,r.b,R()*1.8-.9);for(let j=0;j<k;j++){hit(ctx,p,t,.011,.02,3200+R()*2400,1);t+=.07+R()*.12}}
  // the printer, considering it
  const p=panTo(ctx,r.b,.7);for(let k=0;k<7;k++){hit(ctx,p,dur*.55+k*.32,.014,.14,900,1.2);tone(ctx,p,dur*.55+k*.32,240+(k%2)*60,.2,{type:'sawtooth',v:.004,a:.02,r:.18,lp:900})}}},
 // on the train: the rumble of the bogies, the wheels over the rail joints (da-dum... da-dum), the odd squeal and creak
 train:{lvl:.9,len:20,seed:23,build(ctx,out,dur,R){hum(ctx,out,dur,.7,140);windNoise(ctx,out,dur,R,.12,300,1100);const lp=filt(ctx,out,'lowpass',620);
  for(let t=.2;t<dur-.4;t+=1.02+R()*.06){[[0,.5,-.4],[.11,.4,-.4],[.52,.45,.4],[.63,.38,.4]].forEach(([o,v,p])=>{hit(ctx,panTo(ctx,lp,p),t+o,v*.5,.12,190+R()*70,.8);hit(ctx,panTo(ctx,out,p),t+o,v*.02,.03,1500,1.5)})}
  const r=mixRoom(ctx,out,.7,3,.25);babble(ctx,filt(ctx,r.b,'lowpass',1800),dur,R,{n:2,v:.016});
  for(let i=0;i<2;i++){const t=2+R()*(dur-5);tone(ctx,panTo(ctx,out,R()*1.6-.8),t,1900+R()*500,.9+R(),{v:.003,a:.3,r:.6,type:'triangle'})}
  for(let i=0;i<4;i++)hit(ctx,panTo(ctx,out,R()*1.6-.8),R()*(dur-1),.025,.25,600+R()*300)}},
 station:{len:28,seed:19,build(ctx,out,dur,R){const r=mixRoom(ctx,out,4,1.7,.8,{pre:.03}),lp=filt(ctx,r.b,'lowpass',2100);babble(ctx,lp,dur,R,{n:12,v:.03});hum(ctx,out,dur,.18,90);people(ctx,r.b,dur,R,16,1);
  const pa=panTo(ctx,r.w,.2);for(const[t,m]of[[dur*.3,76],[dur*.3+.45,72],[dur*.3+.9,79]])tone(ctx,pa,t,mtof(m),1.4,{v:.04,a:.004,r:1.3});
  // the announcement nobody can ever make out, and the board flipping over
  const T=dur*.3+1.9;const bx=filt(ctx,pa,'bandpass',1300,1.1);const vo=ctx.createOscillator();vo.type='sawtooth';const f1=ctx.createBiquadFilter();f1.type='bandpass';f1.Q.value=5;const vg=ctx.createGain();vg.gain.value=0;vo.connect(f1);f1.connect(vg);vg.connect(bx);let t=T;while(t<T+4.6){const s=.1+R()*.13;vo.frequency.setTargetAtTime(205*(1.1-(t-T)*.03)*(.95+R()*.12),t,.03);f1.frequency.setTargetAtTime([500,900,1500,700,1900][Math.floor(R()*5)],t,.02);vg.gain.linearRampToValueAtTime(.16,t+s*.3);vg.gain.linearRampToValueAtTime(.02,t+s);t+=s+(R()<.18?.25:0)}vg.gain.setValueAtTime(0,t);vo.start(T);vo.stop(t+.1);
  const bd=panTo(ctx,r.b,-.5);for(let k=0;k<46;k++)hit(ctx,bd,dur*.72+k*.034+R()*.02,.018*Math.sin(Math.PI*k/46),.016,1900+R()*900,2);
  for(let k=0;k<5;k++){const p=panTo(ctx,r.w,R()*1.6-.8),q=R()*dur;for(let j=0;j<7;j++)hit(ctx,p,q+j*.07,.012,.05,900+j*60,.7)}}},// pigeons
 bakery:{len:22,seed:14,build(ctx,out,dur,R){const r=mixRoom(ctx,out,.8,3,.3),lp=filt(ctx,r.b,'lowpass',2600);hum(ctx,out,dur,.35,220);babble(ctx,lp,dur,R,{n:3,v:.025});clinks(ctx,r.b,dur,R,7);people(ctx,r.b,dur,R,4,1);
  const p=panTo(ctx,r.b,.5);for(let k=0;k<9;k++)hit(ctx,p,dur*.35+k*.42,.03,.09,240+R()*60,1.2);// a palm on dough
  tone(ctx,panTo(ctx,r.b,-.6),dur*.7,2350,1.4,{v:.012,a:.001,r:1.3});tone(ctx,panTo(ctx,r.b,-.6),dur*.7,3870,.8,{v:.006,a:.001,r:.7})}},// the bell on the door
 hotel:{lvl:.55,len:20,seed:15,build(ctx,out,dur,R){hum(ctx,out,dur,.4,140);const s=noiseSrc(ctx,'white',dur),g=gain(ctx,out,.006);s.connect(filt(ctx,g,'bandpass',2400,.4));const r=mixRoom(ctx,out,1.4,2.6,.6),w=filt(ctx,r.w,'lowpass',500);
  babble(ctx,w,dur,R,{n:2,v:.03,spread:.7});hit(ctx,w,dur*.6,.12,.2,220,1);hit(ctx,w,dur*.6+.06,.05,.12,700,1);const l=panTo(ctx,r.w,.5);tone(ctx,l,dur*.25,mtof(84),1.4,{v:.006,a:.004,r:1.3})}},// a door, a lift, a telly next door
 hall:{len:24,seed:16,build(ctx,out,dur,R){const r=mixRoom(ctx,out,4.6,1.7,.9,{pre:.04}),lp=filt(ctx,r.b,'lowpass',1700);babble(ctx,lp,dur,R,{n:12,v:.022});people(ctx,r.w,dur,R,14);hum(ctx,out,dur,.22,120)}},
 plantroom:{len:20,seed:24,build(ctx,out,dur,R){hum(ctx,out,dur,.7,150);const r=mixRoom(ctx,out,2.4,2,.5);for(const[f,v]of[[50,.05],[100,.04],[150,.018],[247,.008]])tone(ctx,r.b,0,f,dur,{v,a:1,r:1,sus:1,type:'triangle'});
  for(let t=.4;t<dur-.5;t+=1.6)hit(ctx,panTo(ctx,r.b,-.4),t,.05,.14,150,1);const s=noiseSrc(ctx,'white',dur),g=ctx.createGain();g.gain.value=0;s.connect(filt(ctx,g,'highpass',3000));g.connect(panTo(ctx,r.b,.6));for(const T of[dur*.3,dur*.78]){g.gain.setTargetAtTime(.02,T,.04);g.gain.setTargetAtTime(0,T+.7,.15)}
  for(let i=0;i<6;i++){const T=R()*dur,p=panTo(ctx,r.w,R()*1.6-.8);tone(ctx,p,T,900+R()*500,.05,{v:.02,a:.001,r:.045,slide:1700})}}},// steam, and a drip
 pool:{len:20,seed:25,build(ctx,out,dur,R){const r=mixRoom(ctx,out,4.5,1.6,.9);hum(ctx,out,dur,.25,130);for(let t=0;t<dur;t+=.06+R()*.2){const f=380+R()*700;tone(ctx,panTo(ctx,r.b,R()*1.8-.9),t,f,.09,{v:.008,a:.006,r:.08,slide:f*1.35})}const s=noiseSrc(ctx,'pink',dur),g=ctx.createGain();g.gain.value=.03;s.connect(filt(ctx,g,'bandpass',700,.7));g.connect(r.b);for(let t=0;t<dur;t+=3.1)g.gain.setTargetAtTime(.015+R()*.035,t,1)}},
 arcade:{len:20,seed:17,build(ctx,out,dur,R){const r=mixRoom(ctx,out,1,2.8,.3),lp=filt(ctx,r.b,'lowpass',2800);babble(ctx,lp,dur,R,{n:7,v:.03});beeps(ctx,r.b,dur,R,34);people(ctx,r.b,dur,R,4);hum(ctx,out,dur,.2,200);
  for(let i=0;i<4;i++){const t=R()*(dur-1.5),p=panTo(ctx,r.b,R()*1.8-.9);tone(ctx,p,t,900,.5,{type:'square',v:.01,a:.002,r:.45,slide:110})}for(let k=0;k<11;k++)hit(ctx,panTo(ctx,r.b,.4),dur*.4+k*.055,.02,.03,4200+R()*1800,5)}}
};

/* ---------- which music a scene asks for ----------
   A scene id here sets the score while it plays: a loop's name, or null for silence. A scene can also change it as it
   goes with [music name], [music off] and [music auto]. Silence is a choice: the worst moments don't have a tune. */
const SCORE={
 p_night:'night',d1_pia:'@lace',d2_wake:null,d2_sirens:null,d2_note:'grief',d2_wren:'grief',d2_tribute:'hall',d2_booth:'tense',
 d3_ellie:'home',d3_memorial:'grief',d3_tail:'chase',d3_roof:'night',d3_wren:'tense',d4_part2:null,d4_call:'tense',d4_under:'tense',d5_part3:null,d5_frame:'chase',d5_proof:'home',d5_offer:'tense',
 d6_hiding:'night',d6_inside:'tense',d6_wake:'grief',d6_council:'warm',d6_lift:'tense',d7_positions:'hall',d7_arrest:'chase',d7_owen:'tense',d7_box:'tense',d7_stage:'hall',d7_roof:'night',d7_party:'warm',
 pia2:'@lace',pia4:'@lace',pia5:'night',astrid4:'night',doxxed:'chase',ev_vigil:'grief',ev_lastnight:'@lace',
 end_sender:'lacewingall',end_source:'warm',end_edit:'lacewingall',end_frontpage:'lacewingall',end_testimony:'lacewingall',end_burn:'grief',end_ghost:'night',end_release:'tense',end_proof:'lacewingall',end_buried:'grief',end_acquired:'hotel',end_newmoth:'tense',end_suspect:'grief',end_lacewing:'box',end_lastlogin:'box'};
