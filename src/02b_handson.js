/* ============ THINGS YOU DO WITH YOUR HANDS ============
   Six small games on one frame (mini): lockpicking, soldering, laminating, losing somebody who's following you, a
   speedrunner's jump, and MOTHLIGHT, the cabinet by the door of the Retro Arcade. Each is one idea, played with one
   finger, one mouse button or the space bar, and each explains itself before the clock starts.
   st: {game, n, title, who, mult, res}. res(ok, n) gets how many of n went well. */
const HANDS=['pins','solder','fold','tail','jump','mothlight'];
const MC={bg:'#150c2a',panel:'#241748',line:'#43307f',ink:'#fbf7ff',dim:'#bdb0dc',mint:'#7df0b8',coral:'#ff5d73',butter:'#ffd166',pink:'#ff3fa4',steel:'#9aa3b5',brass:'#d9a441'};
function mini(st,o,done){
 const W=o.w||640,H=o.h||330,g={t:0,st,W,H,on:false,over:false,held:false,mx:W/2,my:H/2,shake:0,fxs:[],n:st.n||3,ok:0};
 ov(`<div class="card hands" style="--hw:${W};--hh:${H}"><div class="hhd"><h3>${esc(st.title||o.title)}</h3><div class="hstat" aria-live="polite"></div></div><div class="hwrap"><canvas width="${W}" height="${H}" tabindex="0" aria-label="${esc(o.title)}"></canvas><div class="hintro"><p>${o.help}</p><button class="hgo btn pri">${o.go||'Start'}</button></div></div><div class="row hrow">${(o.pads||[]).map(p=>`<button class="btn hpad" data-k="${p[0]}">${p[1]}</button>`).join('')}<button class="btn hquit">${o.bye||'Give up'}</button></div></div>`);
 const root=$('ov'),cv=root.querySelector('canvas'),c=cv.getContext('2d'),R=Math.min(2,window.devicePixelRatio||1);cv.width=W*R;cv.height=H*R;cv.style.aspectRatio=W+'/'+H;
 const snd=(k,x)=>{if(typeof sfx==='function')sfx(k,x)},stat=t=>{const e=root.querySelector('.hstat');if(e)e.innerHTML=t};
 Object.assign(g,{snd,stat,c,say(t,x,y,col){g.fxs.push({t,x,y,col:col||MC.ink,a:1})},
  note(m,v,l){if(!AU||!AC||AC.state!=='running')return;pluck(AC,AU.sfx,AC.currentTime,m,v||.3,{bright:.45,sec:l||1.4})},
  finish(ok,text){if(g.over)return;g.over=true;g.on=false;g.ok=clamp(Math.round(ok),0,g.n);snd(g.ok>=g.n-.5?'win':g.ok?'good':'lose');setTimeout(()=>result(text),650)}});
 window.__mini=g;const pt=e=>{const b=cv.getBoundingClientRect(),k=Math.min(b.width/W,b.height/H);g.mx=(e.clientX-b.left-(b.width-W*k)/2)/k;g.my=(e.clientY-b.top-(b.height-H*k)/2)/k};
 const down=k=>{if(!g.on||g.over)return;if(o.key&&o.key(g,k)===true)return;g.held=true;if(o.down)o.down(g,k)},up=k=>{if(!g.held)return;g.held=false;if(g.on&&!g.over&&o.up)o.up(g,k)};
 const start=()=>{if(g.on||g.over)return;root.querySelector('.hintro').remove();g.on=true;cv.focus({preventScroll:true});snd('select');if(o.start)o.start(g)};
 root.querySelector('.hgo').onclick=e=>{e.stopPropagation();start()};root.querySelector('.hintro').onclick=start;
 cv.onpointerdown=e=>{e.preventDefault();pt(e);if(!g.on){start();return}try{cv.setPointerCapture(e.pointerId)}catch(x){}down('ptr')};cv.onpointermove=e=>{pt(e);if(o.move)o.move(g)};cv.onpointerup=cv.onpointercancel=()=>up('ptr');cv.oncontextmenu=e=>e.preventDefault();
 root.querySelectorAll('.hpad').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();down(b.dataset.k)};b.onpointerup=b.onpointerleave=()=>up(b.dataset.k)});
 root.querySelector('.hquit').onclick=()=>{if(g.over)return;if(o.leave){g.over=true;stop();closeOv();if(o.leave!==1)o.leave(g);done();return}g.on=true;g.finish(o.part?o.part(g):g.ok,'You put it down. Nobody says anything, which is worse.')};
 const KN={' ':'go',Enter:'go',ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'};
 const kd=e=>{const k=KN[e.key];if(!k||g.over)return;e.preventDefault();e.stopPropagation();if(e.repeat)return;if(!g.on){if(k==='go')start();return}down(k)},ku=e=>{const k=KN[e.key];if(!k)return;e.stopPropagation();up(k)};
 addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
 let raf=0,last=performance.now(),dead=false;const stop=()=>{dead=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true)};
 const frame=now=>{if(dead)return;if(!cv.isConnected){stop();return}const dt=Math.min(.05,(now-last)/1000);last=now;g.dt=dt;if(g.on&&!g.over){g.t+=dt;o.tick(g,dt)}g.rt=(g.rt||0)+dt;
  c.setTransform(R,0,0,R,0,0);c.fillStyle=MC.bg;c.fillRect(0,0,W,H);c.save();if(g.shake>0){g.shake-=dt;c.translate(Math.sin(now*.09)*g.shake*16,Math.cos(now*.11)*g.shake*10)}o.draw(c,g);c.restore();
  c.textAlign='center';c.font="800 19px Anybody,sans-serif";g.fxs=g.fxs.filter(f=>f.a>0);for(const f of g.fxs){c.globalAlpha=Math.min(1,f.a*1.6);c.fillStyle='#000a';c.fillText(f.t,f.x+1,f.y+1.5);c.fillStyle=f.col;c.fillText(f.t,f.x,f.y);f.a-=dt*.75;f.y-=dt*22}c.globalAlpha=1;
  raf=requestAnimationFrame(frame)};
 o.init(g);raf=requestAnimationFrame(frame);
 const result=text=>{stop();const ok=g.ok,n=g.n,e={skill:ok*2,cred:ok*5};if(st.who)e[st.who]=ok*(st.mult||4);if(st.free)for(const k in e)delete e[k];
  const line=text||o.end[ok>=n?0:ok?1:2];
  ov(gEnd(o.ic||'star',esc(st.title||o.title),line,ok,n,'gd',(o.extra?o.extra(g):'')+handBest(st.game||o.title,ok/n,g.t)+(ok<n&&!st.again?'<button class="btn" id="gr">One more go</button>':'')));
  if($('gr'))$('gr').onclick=()=>{st.again=1;mini(st,o,done)};
  $('gd').onclick=()=>{closeOv();fx(e);if(st.res)st.res(ok,n,g);done()}};
}
/* how well you did against yourself: a clean run is timed, and your best one is kept for good */
function handBest(k,q,t){META.hands=META.hands||{};const b=META.hands[k];if(q<1)return b?`<p class="hbest">Your best clean run: ${b.toFixed(1)} s</p>`:'';if(!b||t<b){META.hands[k]=t;saveMeta();if(b)ach('quickhands');return`<p class="hbest new">${b?'New best':'Clean run'}: ${t.toFixed(1)} s</p>`}return`<p class="hbest">${t.toFixed(1)} s. Your best is ${b.toFixed(1)} s</p>`}
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const lgr=(c,x0,y0,x1,y1,...s)=>{const q=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>q.addColorStop(i/(s.length-1),k));return q};

/* ---------- the lock: one pin at a time is binding. Lift it to the line and let go ---------- */
GAMES.pins=(st,done)=>{const N=Math.min(6,4+(st.n>=3&&S.skill>30?1:0)+(st.hard?1:0)),X=i=>118+i*(410/(N-1||1)),SY=172,TR=62,taught=typeof scn==='function'&&scn('nyx')>=2;
 mini(st,{title:'Pick the lock',ic:'keys',go:'Tension on. Go',w:640,h:330,
  help:`Point at a pin and hold to lift it. Only one pin at a time is <b>binding</b>: it's stiff and it grinds. Lift that one until it meets the bright line, then let go. Too high and it slips.${taught?' Nyx taught you what to feel for: the stiff one shivers.':''}`,
  init(g){g.p=Array.from({length:N},()=>({L:.34+Math.random()*.42,y:0,set:false,len:0}));g.order=shuffle(g.p.map((_,i)=>i));g.k=0;g.sel=0;g.picks=3;g.turn=0;g.gr=0;g.tol=.075+(S.skill>40?.02:0)},
  key(g,k){if(k==='left'||k==='right'){if(!g.held)g.sel=clamp(g.sel+(k==='left'?-1:1),0,N-1);g.kb=true;return true}},
  move(g){g.kb=false;if(!g.held){let b=0,bd=1e9;g.p.forEach((p,i)=>{const d=Math.abs(X(i)-g.mx);if(d<bd){bd=d;b=i}});if(b!==g.sel){g.sel=b}}},
  down(g,k){if(k==='ptr'){g.kb=false;this.move(Object.assign(g,{held:false}));g.held=true}},
  up(g){const p=g.p[g.sel];if(p.set)return;if(g.order[g.k]===g.sel&&Math.abs(p.y-p.L)<=g.tol){p.set=true;p.len=0;g.k++;g.snd('pin');g.snd('good');g.say('set',X(g.sel),SY-14,MC.mint);g.stat(`${g.k} of ${N} set`);if(g.k>=N){g.open=1;g.snd('unlock');g.finish(g.picks+0)}}},
  tick(g,dt){g.p.forEach((p,i)=>{if(p.set)return;const lift=g.held&&i===g.sel,bind=g.order[g.k]===i;
    if(lift){p.y+=dt*(bind?.42:1.05);if(bind){g.gr-=dt;if(g.gr<=0){g.gr=.07;hzClick(.05+.12*Math.max(0,1-Math.abs(p.y-p.L)*6))}
      if(p.y>=p.L-g.tol&&!p.hit){p.hit=true;g.snd('pin')}
      if(p.y>p.L+g.tol+.05){g.held=false;p.y=0;p.hit=false;g.picks--;g.shake=.25;g.snd('error');const back=g.k>0?g.p[g.order[--g.k]]:null;if(back)back.set=false;g.say(back?'slipped, and one dropped':'slipped',X(i),SY-30,MC.coral);g.stat(g.picks>0?`${g.picks} pick${g.picks===1?'':'s'} left`:'');if(g.picks<=0){g.finish(g.k>=N-1?1:0,'The last pick bends in half like a paperclip. The lock looks exactly as it did.')}}}
     else p.y=Math.min(p.y,1)}
    else{p.y=Math.max(0,p.y-dt*3.4);p.hit=false}});g.turn+=((g.open?1:g.k/N*.16)-g.turn)*Math.min(1,dt*6)},
  draw(c,g){g.turn+=((g.open?1:g.k/N*.16)-g.turn)*Math.min(1,g.dt*5);
   c.fillStyle=lgr(c,0,30,0,300,'#2a2533','#17121f');rr(c,40,24,560,282,18);c.fill();
   c.fillStyle=lgr(c,0,40,0,SY,'#5b6274','#3a4050');rr(c,58,40,524,SY-40,10);c.fill();
   c.save();c.translate(0,g.turn*5);c.fillStyle=lgr(c,0,SY,0,294,'#e0b458','#b5822f','#7d551b');rr(c,58,SY+1,524,120,10);c.fill();c.fillStyle='#4a3110';rr(c,76,SY+82,506,34,8);c.fill();c.restore();
   c.strokeStyle=g.open?MC.mint:'#ffe9a8';c.lineWidth=g.open?3:2;c.setLineDash(g.open?[]:[7,6]);c.shadowColor=c.strokeStyle;c.shadowBlur=8;c.beginPath();c.moveTo(58,SY);c.lineTo(582,SY);c.stroke();c.setLineDash([]);c.shadowBlur=0;
   g.p.forEach((p,i)=>{const x=X(i),bind=g.order[g.k]===i&&!p.set,sel=i===g.sel,top=p.set?SY:SY+(p.L-p.y)*TR,sh=bind&&sel&&g.held||(bind&&taught)?Math.sin(g.rt*(g.held&&sel?70:26))*(g.held&&sel?1.3:.7):0;
    c.fillStyle='#120d18';c.fillRect(x-17,48,34,SY-48);c.fillRect(x-17,SY,34,88);
    // key pin: brass, its top edge has to stop at the line
    const kt=p.set?SY+p.L*TR*.86:top,kh=66-p.L*22;c.fillStyle=lgr(c,x-13,0,x+13,0,'#8a5f22','#f2cf7c','#8a5f22');rr(c,x-13+sh,kt,26,kh,4);c.fill();c.beginPath();c.moveTo(x-13+sh,kt+kh-3);c.lineTo(x+sh,kt+kh+9);c.lineTo(x+13+sh,kt+kh-3);c.fill();
    // driver pin and its spring
    const db=p.set?SY-1:top-1,dh=40;c.fillStyle=lgr(c,x-13,0,x+13,0,'#5d6575','#e6ebf5','#5d6575');rr(c,x-13+sh,db-dh,26,dh,3);c.fill();
    c.strokeStyle=p.set?MC.mint:'#8d96a8';c.lineWidth=2.4;c.beginPath();const s0=50,s1=db-dh;for(let k=0;k<=12;k++){const yy=s0+(s1-s0)*k/12;c.lineTo(x+(k%2?10:-10)*(k&&k<12?1:0),yy)}c.stroke();
    if(p.set){c.fillStyle=MC.mint;c.beginPath();c.arc(x,SY+100,4,0,7);c.fill()}
    if(sel&&!g.over){c.fillStyle=MC.butter;c.beginPath();c.moveTo(x-7,34);c.lineTo(x+7,34);c.lineTo(x,43);c.fill()}});
   // the pick, coming in from the right
   const p=g.p[g.sel],x=X(g.sel),yb=(p.set?SY+p.L*TR*.86:SY+(p.L-p.y)*TR)+66-p.L*22+12;c.strokeStyle=lgr(c,0,yb,0,yb+10,'#fff','#8b93a5');c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(640,yb+26);c.lineTo(x+26,yb+20);c.quadraticCurveTo(x+4,yb+19,x,yb+3);c.stroke();
   for(let i=0;i<3;i++){c.globalAlpha=i<g.picks?1:.2;c.strokeStyle='#d6dbe6';c.lineWidth=3;c.beginPath();c.moveTo(500+i*26,18);c.lineTo(518+i*26,18);c.quadraticCurveTo(522+i*26,17,522+i*26,11);c.stroke()}c.globalAlpha=1},
  part:g=>g.k>=N-1?1:0,
  end:['Click. The whole thing turns over in your hand like it was waiting for you.','It opens. It wasn\'t pretty, and one of your picks is a different shape now.','It stays extremely locked.']},done)};
/* a dry little tick straight into the mix, for grinding pins and heating metal */
function hzClick(v){if(typeof AU!=='undefined'&&AU&&AC&&AC.state==='running')hit(AC,AU.sfx,AC.currentTime,v,.014,3000+Math.random()*1500,2.5)}

/* ---------- soldering: heat it until it flows, stop when it's a volcano ---------- */
GAMES.solder=(st,done)=>mini(st,{title:'Solder',ic:'tools',go:'Pick up the iron',w:640,h:330,
 help:'Hold to press the iron to the pad. When the metal\'s hot enough the solder runs. Let go when it fills the outline: a neat little volcano. Too soon is a cold joint. Too long is a blob, and then a burn.',
 init(g){g.i=0;g.res=[];g.j=[];for(let i=0;i<g.n;i++)g.j.push({r:[.62,.46,.8,.55,.95][i%5]*(.9+Math.random()*.2),T:0,f:0,burn:0});g.wait=0;g.stat(`Joint 1 of ${g.n}`)},
 up(g){const j=g.j[g.i];if(!j||j.done||g.wait>0||j.T<.12)return;const q=j.f<.3?0:j.f<.6?.5:j.f<=.92?1:.5;j.done=1;j.q=q;g.ok+=q;g.res.push(q);g.wait=1.15;
  g.say(q===1?'Shiny. Perfect.':j.f<.3?'Cold joint':j.f<.6?'Thin, but it\'ll hold':'Blobby, but it works',320,86,q===1?MC.mint:q?MC.butter:MC.coral);g.snd(q===1?'good':q?'select':'bad');if(q)g.note(74+g.i*5,.25)},
 tick(g,dt){const j=g.j[g.i];if(!j)return;if(g.wait>0){g.wait-=dt;if(g.wait<=0){g.i++;if(g.i>=g.n)g.finish(g.ok);else g.stat(`Joint ${g.i+1} of ${g.n}${g.j[g.i].r<.5?', a big pad: it takes its time':g.j[g.i].r>.85?', a tiny one: careful':''}`)}return}
  if(g.held&&!j.done){j.T=Math.min(1.35,j.T+dt*j.r);if(j.T>.5)j.f+=dt*(j.T-.32)*.85;g.sz=(g.sz||0)-dt;if(j.T>.5&&g.sz<=0){g.sz=.05;hzClick(.03+.03*j.T)}if(j.f>1.25){j.done=1;j.q=0;g.wait=1.15;g.shake=.2;g.snd('error');g.say('Burnt. That\'s the smell.',320,86,MC.coral)}}else j.T=Math.max(0,j.T-dt*.8)},
 draw(c,g){const j=g.j[Math.min(g.i,g.n-1)],T=j.T,hot=Math.max(0,T-.4),bx=320,by=236;
  // the board, close up
  c.fillStyle=lgr(c,0,by,0,330,'#3b1d5a','#1d0e30');c.fillRect(0,by,640,94);c.strokeStyle='#6a3fa0';c.lineWidth=3;for(let i=0;i<7;i++){c.beginPath();c.moveTo(0,by+18+i*13);c.lineTo(200-i*14,by+18+i*13);c.lineTo(226-i*14,by+44+i*13);c.lineTo(640,by+44+i*13);c.stroke()}
  c.fillStyle='#1a1022';c.fillRect(0,by-9,640,10);
  const w=j.r<.5?120:j.r>.85?58:84;c.fillStyle=lgr(c,0,by-16,0,by,`rgb(${220+hot*60|0},${150+hot*60|0},${80+hot*30|0})`,'#8a5424');rr(c,bx-w,by-15,w*2,8,3);c.fill();
  c.fillStyle=lgr(c,bx-9,0,bx+9,0,'#777f8f','#f0f3fa','#777f8f');c.fillRect(bx-9,by-104,18,120);
  // the shape you're after
  const cone=(f,fill,strk)=>{const h=78*Math.min(1,f*1.12),ww=w*.86*Math.min(1,.45+f*.62),b=f>.92?(f-.92)*120:0;c.beginPath();c.moveTo(bx-ww-b*.5,by-14);c.bezierCurveTo(bx-ww*.42-b,by-16-b*.4,bx-14-b,by-h*.62,bx-10-b*.6,by-14-h);c.lineTo(bx+10+b*.6,by-14-h);c.bezierCurveTo(bx+14+b,by-h*.62,bx+ww*.42+b,by-16-b*.4,bx+ww+b*.5,by-14);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(strk){c.strokeStyle=strk;c.setLineDash([5,5]);c.lineWidth=2;c.stroke();c.setLineDash([])}};
  if(j.f>0)cone(j.f,j.q===0&&j.done&&j.f>1?'#3a3230':lgr(c,bx-w,0,bx+w,0,'#8d95a6',hot>.1&&!j.done?'#fff4d8':'#f4f7fd','#8d95a6'));if(!j.done)cone(.76,null,'#7df0b8aa');
  // iron on the left, solder wire on the right
  const inn=g.held&&!j.done?0:60,ix=bx-16-inn,iy=by-26-inn*.5;c.save();c.translate(ix,iy);c.rotate(-.62);c.fillStyle=lgr(c,0,-6,0,6,`rgb(${190+hot*65|0},${170+hot*30|0},${160})`,'#6b6f7c');c.beginPath();c.moveTo(0,0);c.lineTo(-34,-8);c.lineTo(-104,-8);c.lineTo(-104,8);c.lineTo(-34,8);c.fill();c.fillStyle='#2b6cff';rr(c,-270,-15,168,30,9);c.fill();c.restore();
  c.strokeStyle='#d5dae6';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(640,70);c.quadraticCurveTo(470,96,bx+18+inn*.7,by-40-inn*.6);c.stroke();
  if(g.held&&T>.5&&!j.done)for(let i=0;i<4;i++){const a=(g.rt*.7+i*.27)%1;c.globalAlpha=.22*(1-a);c.fillStyle='#cfd3e6';c.beginPath();c.arc(bx-6+Math.sin(g.rt*3+i*2)*12*a,by-90-a*110,8+a*26,0,7);c.fill()}c.globalAlpha=1;
  // heat
  c.fillStyle='#0008';rr(c,24,40,16,170,8);c.fill();const hh=Math.min(1,T/1.25)*166;c.fillStyle=lgr(c,0,210,0,40,'#3a6cff','#ffd166','#ff5d73');rr(c,26,208-hh,12,Math.max(6,hh),6);c.fill();c.fillStyle='#fff';c.fillRect(22,208-.5/1.25*166,20,2);c.font="12px Anybody,sans-serif";c.textAlign='left';c.fillStyle=MC.dim;c.fillText('flows',48,212-.5/1.25*166);
  // the badge: one light a joint
  c.save();c.translate(560,52);c.scale(1.15,1.15);c.fillStyle='#2b1742';c.beginPath();c.ellipse(-20,0,20,27,-.35,0,7);c.ellipse(20,0,20,27,.35,0,7);c.fill();c.fillStyle='#3b2158';rr(c,-5,-22,10,46,5);c.fill();for(let i=0;i<g.n;i++){const a=i/(g.n-1||1)*2-1,q=g.res[i];c.fillStyle=q===undefined?'#120a1c':q===1?MC.mint:q?MC.butter:'#5a2030';c.shadowColor=c.fillStyle;c.shadowBlur=q?14:0;c.beginPath();c.arc(a*24,-6+Math.abs(a)*3,4.4,0,7);c.fill()}c.restore();c.shadowBlur=0},
 end:['Shiny, cone-shaped, perfect. The lights come on one after another like they\'d been waiting to be asked.','It works. It wouldn\'t win a prize, but it works.','Something smells like burnt flux, and it\'s you.']},done);

/* ---------- laminating: fold, fold, turn, roll, in time. Get it right and there's a tune in it ---------- */
GAMES.fold=(st,done)=>{const BPM=84,B=60/BPM,SEQ=['left','right','up','down','left','right','up','right','left','down','right','left','up','down','left','right','up','down'],AR={left:'←',right:'→',up:'↑',down:'↓'};
 mini(st,{title:'Fold and turn',ic:'pastry',go:'Flour your hands',w:640,h:330,pads:[['left','←'],['down','↓'],['up','↑'],['right','→']],
 help:'Fold left, fold right, roll up, roll down. Press the arrow (or the button, or flick the dough that way) as each one reaches the ring. Slowly. Butter can tell when you\'re worried.',
 init(g){g.n=3;g.nt=SEQ.map((k,i)=>({k,t:2+i*B*1.5+(Math.floor(i/6))*B*2,h:0}));g.good=0;g.melt=0;g.fold=null;g.layers=3;g.tune=LACE_A1.concat(LACE_7R,LACE_A2).map(n=>n[0]);g.ti=0;g.stat('27 layers to go')},
 start(g){g.t=0},
 key(g,k){if(AR[k]){this.hit(g,k);return true}},
 down(g){g.sx=g.mx;g.sy=g.my},
 up(g){const dx=g.mx-g.sx,dy=g.my-g.sy;if(Math.hypot(dx,dy)<18)return;this.hit(g,Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'))},
 hit(g,k){const n=g.nt.find(n=>!n.h&&Math.abs(n.t-g.t)<.3);if(!n){return}const d=Math.abs(n.t-g.t);if(n.k!==k||d>.24){n.h=-1;g.melt+=.12;g.snd('bad');g.say(n.k!==k?'other way':'a bit '+(g.t<n.t?'early':'late'),320,150,MC.coral);return}
  n.h=1;g.good+=d<.1?1:.75;g.fold={k,a:0};g.note(g.tune[g.ti%g.tune.length],.42,2);g.ti++;g.say(d<.1?'lovely':'good',320,150,d<.1?MC.mint:MC.butter)},
 tick(g,dt){for(const n of g.nt)if(!n.h&&g.t>n.t+.26){n.h=-1;g.melt+=.1}if(g.fold){g.fold.a+=dt*4;if(g.fold.a>=1)g.fold=null}
  const done3=Math.floor(g.nt.filter(n=>n.h).length/6);if(done3!==g.tr){g.tr=done3;g.stat(['Three layers','Twenty-seven layers','Eighty-one layers','Two hundred and forty-three'][done3])}
  if(g.t>g.nt[g.nt.length-1].t+.8)g.finish(g.good>=15?3:g.good>=10?2:g.good>=5?1:0)},
 draw(c,g){c.fillStyle=lgr(c,0,0,0,330,'#d9c9ae','#b59f7e');c.fillRect(0,0,640,330);c.fillStyle='#fff6';for(let i=0;i<60;i++){c.beginPath();c.arc((i*97)%640,(i*53)%330,1+(i%4),0,7);c.fill()}
  // dough: folds over itself, and gets longer and flatter as you roll
  const f=g.fold,a=f?Math.sin(f.a*Math.PI):0,vert=f&&(f.k==='up'||f.k==='down'),W=230+(vert?-14*a:0),H=118+(vert?26*a:0),cx=320,cy=222;c.save();c.translate(cx,cy);c.shadowColor='#0006';c.shadowBlur=18;c.shadowOffsetY=7;c.fillStyle=lgr(c,0,-H/2,0,H/2,'#fbeecb','#e9d3a0');rr(c,-W/2,-H/2,W,H,16);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
  c.strokeStyle=g.melt>.5?'#e0a92c':'#f6d469';c.lineWidth=2+g.melt*3;const L=3+(g.tr||0)*3;for(let i=0;i<L;i++){c.globalAlpha=.75;c.beginPath();c.moveTo(-W/2+12,H/2-8-i*5);c.lineTo(W/2-12,H/2-8-i*5);c.stroke()}c.globalAlpha=1;
  if(f&&!vert){const s=f.k==='left'?1:-1,q=1-f.a;c.fillStyle=lgr(c,-W/2,0,W/2,0,'#fff6dc','#ecd8a8');c.save();c.translate(s*W/2,0);c.scale(Math.cos(f.a*Math.PI),1);rr(c,s>0?-W*.42:0,-H/2,W*.42,H,14);c.fill();c.restore()}c.restore();
  if(vert){const y=cy+(f.k==='up'?1:-1)*(60-120*f.a);c.fillStyle=lgr(c,0,y-15,0,y+15,'#e3b27a','#a8713c');rr(c,150,y-14,340,28,14);c.fill();c.fillStyle='#7d4e24';rr(c,112,y-7,40,14,7);c.fill();rr(c,488,y-7,40,14,7);c.fill()}
  // the lane
  c.fillStyle='#2a1d33e8';c.fillRect(0,28,640,74);const hx=120;c.strokeStyle='#ffd166';c.lineWidth=4;c.beginPath();c.arc(hx,65,27+Math.sin(g.t/B*Math.PI*2)*1.5,0,7);c.stroke();c.font="700 30px Anybody,sans-serif";c.textAlign='center';c.textBaseline='middle';
  for(const n of g.nt){const x=hx+(n.t-g.t)*190;if(x<-40||x>690||n.h===1)continue;c.globalAlpha=n.h===-1?.25:1;c.fillStyle={left:'#ff8fc8',right:'#7cc4ff',up:'#7df0b8',down:'#ffb38a'}[n.k];c.beginPath();c.arc(x,65,22,0,7);c.fill();c.fillStyle='#1d1322';c.fillText(AR[n.k],x,67)}c.globalAlpha=1;c.textBaseline='alphabetic';
  c.fillStyle='#2a1d33';c.font="600 13px Anybody,sans-serif";c.textAlign='left';c.fillText('butter',500,318);c.fillStyle='#0003';rr(c,546,308,78,10,5);c.fill();c.fillStyle=g.melt>.6?MC.coral:'#f6d469';rr(c,546,308,Math.max(6,78*Math.max(0,1-g.melt)),10,5);c.fill()},
 part:g=>g.good>=10?2:g.good>=5?1:0,
 end:['Two hundred and forty-three layers, and you hummed all the way through without noticing. She noticed.','They\'re a bit drunk, but they\'re layers.','The butter has left the dough and is now mainly on you.']},done)};

/* ---------- losing a tail: move when they're looking down, stand behind something when they're not ---------- */
GAMES.tail=(st,done)=>mini(st,{title:'Lose the tail',ic:'move',go:'Walk normally',w:640,h:300,pads:[['right','Walk']],
 help:'Hold to walk. Somebody\'s behind you. When their head\'s down, move; when it comes up, be standing behind something. Being seen standing still in the open is still being seen.',
 init(g){g.x=52;g.cov=[52,158,262,376,480];g.kind=['pillar','board','plant','machine','trolley'];g.ex=598;g.sus=0;g.seen=0;g.look=0;g.ph=1.6;g.warn=0;g.tx=-14;g.walk=0;g.crowd=Array.from({length:16},(_,i)=>({x:Math.random()*640,v:(Math.random()<.5?-1:1)*(12+Math.random()*24),h:92+Math.random()*26,c:['#2a2136','#33273f','#241c30','#3a2d47'][i%4]}));g.stat('')},
 hid(g){return g.cov.some(c=>Math.abs(c-g.x)<20)},
 tick(g,dt){if(g.held){g.x+=dt*74;g.walk+=dt*9;g.stp=(g.stp||0)-dt;if(g.stp<=0){g.stp=.34;if(typeof stepSound==='function')stepSound(.7,'hard',g.lf=!g.lf)}}
  g.ph-=dt;if(!g.look&&g.ph<.42&&!g.warn){g.warn=1;g.snd('hover')}if(g.ph<=0){g.look=g.look?0:1;g.warn=0;g.ph=g.look?1+Math.random()*1.1:1.05+Math.random()*1.5;if(g.look)g.snd('tap')}
  g.tx+=((g.x-200-(g.seen*-18))-g.tx)*dt*.8;for(const p of g.crowd){p.x+=p.v*dt;if(p.x<-20)p.x=660;if(p.x>660)p.x=-20}
  if(g.look&&!this.hid(g)){g.sus+=dt*1.5;if(g.sus>=1){g.sus=0;g.seen++;g.shake=.18;g.snd('error');g.say(['"There you are."','"Hiya."','"Oh, come on."'][g.seen-1]||'',g.x,120,MC.coral);g.look=0;g.ph=1.5;if(g.seen>=3)g.finish(0,'She falls into step beside you as if you\'d arranged to meet.')}}else g.sus=Math.max(0,g.sus-dt*.5);
  if(g.x>=g.ex-14)g.finish(3-g.seen)},
 draw(c,g){const F=238;c.fillStyle=lgr(c,0,0,0,F,'#1a1426','#2b2140');c.fillRect(0,0,640,F);c.fillStyle=lgr(c,0,F,0,300,'#3a2d4c','#1c1528');c.fillRect(0,F,640,62);for(let i=0;i<9;i++){c.fillStyle='#fff1';c.fillRect(i*76+14,16,48,5);c.fillStyle='#ffffff08';c.beginPath();c.moveTo(i*76+14,21);c.lineTo(i*76+62,21);c.lineTo(i*76+96,F);c.lineTo(i*76-20,F);c.fill()}
  c.fillStyle='#241a33';c.fillRect(560,84,72,F-84);c.fillStyle='#7df0b8';c.font="700 13px Anybody,sans-serif";c.textAlign='center';c.fillText('STAFF',596,102);c.fillStyle='#0c0812';c.fillRect(568,110,56,F-110);
  const fig=(x,h,col,o)=>{o=o||{};c.fillStyle=col;c.beginPath();c.arc(x+(o.lean||0),F-h+10,9.5,0,7);c.fill();rr(c,x-12,F-h+20,24,h*.46,8);c.fill();const s=o.step?Math.sin(o.step)*9:3;c.lineWidth=8;c.lineCap='round';c.strokeStyle=col;c.beginPath();c.moveTo(x-4,F-h*.38);c.lineTo(x-4-s,F-4);c.moveTo(x+4,F-h*.38);c.lineTo(x+4+s,F-4);c.stroke()};
  for(const p of g.crowd)fig(p.x,p.h,p.c,{step:g.rt*Math.abs(p.v)*.24});
  // what they can see
  if(g.look&&g.on){const q=c.createLinearGradient(g.tx,0,g.tx+460,0);q.addColorStop(0,'#ff3fa455');q.addColorStop(1,'#ff3fa400');c.fillStyle=q;c.beginPath();c.moveTo(g.tx+8,F-102);c.lineTo(640,F-190);c.lineTo(640,F);c.lineTo(g.tx+8,F-92);c.fill()}
  fig(g.tx,112,'#0d0912',{step:g.held?g.walk:0,lean:g.look?3:5});c.fillStyle='#ff3fa4';c.beginPath();c.arc(g.tx+(g.look?0:3),F-108,6,3.4,5.6);c.fill();if(!g.look){c.fillStyle=g.warn?'#ffd166':'#bfe6ff';c.fillRect(g.tx+13,F-76,7,11)}if(g.warn){c.fillStyle=MC.butter;c.font="700 22px Anybody,sans-serif";c.fillText('?',g.tx,F-126)}if(g.look){c.fillStyle=MC.pink;c.font="700 22px Anybody,sans-serif";c.fillText('!',g.tx,F-126)}
  const h=this.hid(g);fig(g.x,106,'#5a4a78',{step:g.held?g.walk:0});c.fillStyle='#ffd166';c.fillRect(g.x-3,F-70,6,9);
  g.cov.forEach((x,i)=>{const k=g.kind[i],near=Math.abs(x-g.x)<20;c.globalAlpha=near?.82:1;if(k==='pillar'){c.fillStyle=lgr(c,x-22,0,x+22,0,'#4a3d5e','#7a6a92','#3a2f4c');c.fillRect(x-20,30,40,F-30+8)}else if(k==='board'){c.fillStyle='#e9e2f0';rr(c,x-26,F-124,52,96,4);c.fill();c.fillStyle='#ff3fa4';c.fillRect(x-19,F-114,38,20);c.fillStyle='#8a7d9a';for(let q=0;q<4;q++)c.fillRect(x-19,F-86+q*12,38-(q%2)*12,4);c.fillStyle='#4a3d5e';c.fillRect(x-22,F-28,5,34);c.fillRect(x+17,F-28,5,34)}else if(k==='plant'){c.fillStyle='#6b4a34';rr(c,x-17,F-34,34,42,5);c.fill();c.strokeStyle='#4fae74';c.lineWidth=7;c.lineCap='round';for(let q=-4;q<=4;q++){c.beginPath();c.moveTo(x,F-32);c.quadraticCurveTo(x+q*6,F-90,x+q*11,F-116+Math.abs(q)*9);c.stroke()}}else if(k==='machine'){c.fillStyle='#b0304a';rr(c,x-25,F-138,50,146,6);c.fill();c.fillStyle='#bfe6ff';c.fillRect(x-19,F-128,28,74);c.fillStyle='#ffd166';c.fillRect(x+13,F-120,7,24)}else{c.fillStyle='#8d96a8';for(let q=0;q<4;q++)c.fillRect(x-24,F-112+q*28,48,5);c.fillRect(x-24,F-116,4,120);c.fillRect(x+20,F-116,4,120);c.fillStyle='#e8dfcf';for(let q=0;q<3;q++)c.fillRect(x-17,F-106+q*28,34,22)}c.globalAlpha=1});
  if(h&&!g.over){c.fillStyle=MC.mint;c.font="600 12px Anybody,sans-serif";c.fillText('hidden',g.x,F+30)}
  c.fillStyle='#0007';rr(c,250,14,140,9,4);c.fill();c.fillStyle=MC.pink;rr(c,250,14,Math.max(4,140*g.sus),9,4);c.fill();for(let i=0;i<3;i++){c.fillStyle=i<g.seen?MC.coral:'#ffffff30';c.beginPath();c.arc(410+i*16,18,5,0,7);c.fill()}},
 end:['When you look back, there\'s a corridor with nobody in it.','You lose them. Eventually. They had a good look at you first.','You didn\'t lose them. You gave them a tour.']},done);

/* ---------- a speedrunner's jump: leave the ledge on the last frame there is ---------- */
GAMES.jump=(st,done)=>mini(st,{title:'Frame-perfect',ic:'time',go:'Ready',w:640,h:260,pads:[['go','Jump']],
 help:'The run plays itself. You do the jumps. Press as late as you dare, on the last few frames before the edge. There are three, and each one\'s faster.',
 init(g){g.i=0;g.wait=.7;g.res=[];this.set(g)},
 set(g){g.x=-30;g.y=0;g.vy=0;g.edge=300+Math.random()*150;g.v=200+g.i*70;g.air=0;g.jd=0;g.tr=[];g.gap=96+g.i*16;g.stat(`Trick ${g.i+1} of ${g.n}`)},
 down(g){if(g.air||g.jd||g.wait>0)return;const fr=(g.edge-g.x)/g.v*60;g.jd=1;if(fr>9){g.say(Math.round(fr)+' frames early',g.x+20,120,MC.coral);g.snd('bad');g.low=1;g.vy=-150}else{g.low=0;g.vy=-310;const p=fr<=3;g.res.push(p?1:.67);g.ok+=p?1:.67;g.say(p?'FRAME PERFECT':Math.round(fr)+' frames early',g.x+20,112,p?MC.mint:MC.butter);g.snd(p?'good':'select');g.note(76+g.i*4,.3)}g.air=1},
 tick(g,dt){if(g.wait>0){g.wait-=dt;return}g.x+=g.v*dt;if(g.air){g.y+=g.vy*dt;g.vy+=720*dt}g.tr.push([g.x,g.y]);if(g.tr.length>14)g.tr.shift();
  if(!g.air&&g.x>g.edge){g.air=1;g.low=1;g.vy=0;if(!g.jd){g.jd=1;g.say('too late',g.x,130,MC.coral);g.snd('bad')}}
  const over=g.x>g.edge+g.gap;if(g.air&&!g.low&&over&&g.y>=0){g.y=0;g.vy=0;g.air=0}
  if(g.y>120||g.x>670){g.i++;if(g.i>=g.n)g.finish(g.ok);else{this.set(g);g.wait=.55}}},
 draw(c,g){c.imageSmoothingEnabled=false;c.fillStyle='#10183a';c.fillRect(0,0,640,260);for(let i=0;i<40;i++){c.fillStyle=i%5?'#ffffff55':'#ffd166';c.fillRect(((i*131-(g.x||0)*.05)%640+640)%640,(i*47)%130,3,3)}c.fillStyle='#1d2a5e';for(let i=0;i<12;i++)c.fillRect(i*64-((g.x||0)*.12)%64,120-(i*37%44),48,140);
  const G=180,blk=(x0,x1)=>{for(let x=x0;x<x1;x+=20){const w=Math.min(20,x1-x);c.fillStyle='#3aa0ff';c.fillRect(x,G,w,8);c.fillStyle='#1f5fb0';c.fillRect(x,G+8,w,72);c.fillStyle='#164680';c.fillRect(x+w-3,G+8,3,72);c.fillRect(x,G+30,w,3)}};blk(0,g.edge);blk(g.edge+g.gap,640);c.fillStyle='#ffd166';c.fillRect(g.edge-3,G-3,3,14);
  c.font="700 12px 'VT323',monospace";const guy=(x,y,a,col)=>{c.globalAlpha=a;const py=G-26+y;c.fillStyle=col;c.fillRect(x-8,py,16,12);c.fillRect(x-7,py+12,14,8);c.fillStyle='#1b1230';c.fillRect(x+2,py+4,4,4);c.fillStyle=col;const s=g.air?4:Math.sin(g.x*.12)*5;c.fillRect(x-7+s,py+20,5,6);c.fillRect(x+2-s,py+20,5,6);c.fillStyle='#ff5d73';c.fillRect(x-14,py+2,6,3);c.globalAlpha=1};
  g.tr.forEach((q,i)=>{if(i%3===0)guy(q[0],q[1],i/60,'#3aa0ff')});guy(g.x,g.y,1,'#ffe9c8');for(let y=0;y<260;y+=4){c.fillStyle='#0002';c.fillRect(0,y,640,1)}},
 end:['Three for three, on the last frame there was.','Close enough that nobody watching would know. She\'d know.','The hedgehog, or whatever it is, is having a bad day.']},done);

/* ---------- MOTHLIGHT ----------
   The cabinet by the door. Hold to fly in, let go to drift out. Close to the bulb is where the points are, and the bulb
   burns; out in the dark there are bats. It's been at every con since the first one, and so has its score table. */
const MLTOP=[['KERNEL',61050,'20 MAY 2019'],['LACEWING',40400,'20 MAY 2006'],['KERNEL',33800,'16 MAY 2011'],['YUK',21950,'22 MAY 2025'],['DAVE',12,'19 MAY 2024']];
function mlTable(me){const L=MLTOP.map(r=>[...r]);if(me!==undefined)L.push([String(S.h).toUpperCase().slice(0,10),me,'TODAY',1]);else if(META.ml)L.push([String(S.h).toUpperCase().slice(0,10),META.ml,'YOUR BEST',1]);L.sort((a,b)=>b[1]-a[1]);return`<table class="mltab">${L.slice(0,7).map((r,i)=>`<tr class="${r[3]?'me':''}"><td>${i+1}</td><td>${esc(r[0])}</td><td>${r[1].toLocaleString('en-GB')}</td><td>${r[2]}</td></tr>`).join('')}</table>`}
GAMES.mothlight=(st,done)=>mini(st,{title:'MOTHLIGHT',ic:'game',go:'Put a coin in',w:460,h:380,
 help:'Hold to fly towards the light. Let go to drift away from it. The nearer you are, the more it\'s worth. When the bulb flickers, get back. Don\'t go too far out: things live in the dark.',
 init(g){Object.assign(g,{r:120,a:0,score:0,wings:3,safe:1.5,burn:30,flare:0,fw:4.2,bats:[],bt:3,motes:[],mt:1,combo:0,cap:st.time||0,hum:0,trail:[]});g.n=3},
 tick(g,dt){const lv=1+g.t/38;g.r+=(g.held?-104:74)*dt*Math.min(1.7,lv);g.a+=dt*(1.5+120/Math.max(50,g.r))*Math.min(1.5,.8+lv*.2);g.safe-=dt;const near=clamp(1-(g.r-30)/150,0,1);g.score+=dt*(60+near*near*900)*(1+g.combo*.1);
  g.hum-=dt;if(g.hum<=0){g.hum=.16;if(AU&&AC&&AC.state==='running')tone(AC,AU.sfx,AC.currentTime,110+near*near*330,.15,{type:'square',v:.012+near*.02,a:.01,r:.13})}
  g.fw-=dt;if(g.fw<=0&&!g.flare){g.flare=1;g.fl=0;g.snd('hover')}if(g.flare){g.fl+=dt;const k=g.fl;g.burn=k<.75?30:k<.95?30+(k-.75)*5*(58+lv*8):k<1.7?88+lv*8:Math.max(30,(88+lv*8)-(k-1.7)*160);if(k>.75&&!g.fs){g.fs=1;g.snd('whoosh')}if(k>2.1){g.flare=0;g.fs=0;g.burn=30;g.fw=Math.max(1.6,4.6-lv*.9)+Math.random()*1.6}}
  g.bt-=dt;if(g.bt<=0){g.bt=Math.max(1.1,3.4-lv*.6)+Math.random();const a=Math.random()*6.28,off=118+Math.random()*46,s=Math.random()<.5?-1:1;g.bats.push({px:Math.cos(a)*off,py:Math.sin(a)*off,dx:-Math.sin(a)*s,dy:Math.cos(a)*s,q:-290,v:120+lv*26})}
  const mx=Math.cos(g.a)*g.r,my=Math.sin(g.a)*g.r;for(const b of g.bats){b.q+=b.v*dt;b.x=b.px+b.dx*b.q;b.y=b.py+b.dy*b.q;if(g.safe<=0&&Math.hypot(b.x-mx,b.y-my)<17)this.ouch(g,'a bat')}g.bats=g.bats.filter(b=>b.q<300);
  g.mt-=dt;if(g.mt<=0&&g.motes.length<5){g.mt=.9+Math.random()*.8;g.motes.push({a:Math.random()*6.28,r:48+Math.random()*112,l:7})}for(const m of g.motes){m.l-=dt;if(Math.hypot(Math.cos(m.a)*m.r-mx,Math.sin(m.a)*m.r-my)<17){m.l=0;g.combo++;const p=250*Math.min(8,g.combo);g.score+=p;g.say('+'+p,230+mx,190+my,MC.butter);g.note([62,64,65,69,67,72,74,77][Math.min(7,g.combo-1)]+12,.3,.8)}}g.motes=g.motes.filter(m=>m.l>0);
  if(g.safe<=0){if(g.r<g.burn+5)this.ouch(g,'the bulb');else if(g.r>186)this.ouch(g,'the dark')}g.r=clamp(g.r,g.burn>40?20:34,190);
  g.trail.push([mx,my]);if(g.trail.length>16)g.trail.shift();if(g.cap&&g.t>g.cap)this.fin(g)},
 ouch(g,by){g.wings--;g.safe=1.6;g.combo=0;g.shake=.22;g.r=118;g.snd('error');g.say(by==='the bulb'?'singed':by==='a bat'?'nipped':'lost, for a second',230,300,MC.coral);if(g.wings<=0)this.fin(g)},
 fin(g){const s=g.score=Math.round(g.score);g.best=s>(META.ml||0);if(g.best){META.ml=s;saveMeta()}if(s>40400)ach('ml_between');if(s>61050)ach('ml_top');
  g.finish(s>=16000?3:s>=8000?2:s>=3000?1:0,s>61050?'Your name goes in above hers. It blinks for a bit, the way they do. You don\'t feel how you thought you\'d feel, so you put another coin in.':s>40400?'Your name goes in between the two of them. KERNEL above you. LACEWING below. They\'d been next to each other for twenty years.':s>=16000?'Six people have stopped to watch. One of them says "hm" in a way that means a great deal.':s>=8000?'Respectable. The cabinet plays you a small, sour fanfare.':'The moth went to the light. They do that.')},
 draw(c,g){const cx=230,cy=190;c.fillStyle='#07050d';c.fillRect(0,0,460,380);const fl=g.flare&&g.fl<.75?(Math.sin(g.fl*60)>0?.55:1):1,q=c.createRadialGradient(cx,cy,4,cx,cy,210);q.addColorStop(0,`rgba(255,244,200,${.95*fl})`);q.addColorStop(.16,`rgba(255,209,102,${.5*fl})`);q.addColorStop(.6,`rgba(120,60,130,${.24*fl})`);q.addColorStop(1,'rgba(7,5,13,0)');c.fillStyle=q;c.fillRect(0,0,460,380);
  c.strokeStyle='#ffffff14';c.setLineDash([2,7]);for(const r of[80,130,186]){c.beginPath();c.arc(cx,cy,r,0,7);c.stroke()}c.setLineDash([]);
  if(g.burn>32){c.fillStyle='#ff5d7355';c.beginPath();c.arc(cx,cy,g.burn,0,7);c.fill();c.strokeStyle='#ff5d73';c.lineWidth=3;c.stroke()}c.fillStyle=fl<1?'#ffb38a':'#fffbe6';c.beginPath();c.arc(cx,cy,15,0,7);c.fill();c.fillStyle='#8a8fa0';c.fillRect(cx-7,cy+13,14,10);
  for(const m of g.motes){const x=cx+Math.cos(m.a)*m.r,y=cy+Math.sin(m.a)*m.r,s=3+Math.sin(g.rt*7+m.a*9);c.globalAlpha=Math.min(1,m.l);c.fillStyle='#bfffe0';c.fillRect(x-s,y-1,s*2,2);c.fillRect(x-1,y-s,2,s*2)}c.globalAlpha=1;
  c.fillStyle='#2b1b45';for(const b of g.bats){const f=Math.sin(g.rt*22+b.px)*7;c.strokeStyle='#ff3fa4';c.lineWidth=1.5;c.beginPath();c.moveTo(cx+b.x-17,cy+b.y-f);c.quadraticCurveTo(cx+b.x-7,cy+b.y-5,cx+b.x,cy+b.y+2);c.quadraticCurveTo(cx+b.x+7,cy+b.y-5,cx+b.x+17,cy+b.y-f);c.quadraticCurveTo(cx+b.x+7,cy+b.y+5,cx+b.x,cy+b.y+8);c.quadraticCurveTo(cx+b.x-7,cy+b.y+5,cx+b.x-17,cy+b.y-f);c.fill();c.stroke()}
  g.trail.forEach((p,i)=>{c.globalAlpha=i/40;c.fillStyle='#cfe6c2';c.fillRect(cx+p[0]-2,cy+p[1]-2,4,4)});c.globalAlpha=g.safe>0&&g.on?.45+.4*Math.sin(g.rt*30):1;
  const x=cx+Math.cos(g.a)*g.r,y=cy+Math.sin(g.a)*g.r,w=.55+.45*Math.sin(g.rt*34);c.save();c.translate(x,y);c.rotate(g.a+Math.PI);c.fillStyle='#e8f3dc';for(const s of[-1,1]){c.beginPath();c.ellipse(0,s*8*w-0,7,9*w+2,s*.5,0,7);c.fill();c.fillStyle='#b8d8a8';c.beginPath();c.ellipse(-5,s*6*w,5,6*w+1,s*-.4,0,7);c.fill();c.fillStyle='#e8f3dc'}c.fillStyle='#4a4238';rr(c,-6,-2.5,13,5,2.5);c.fill();c.restore();c.globalAlpha=1;
  c.font="26px 'VT323',monospace";c.textAlign='left';c.fillStyle=MC.mint;c.fillText(String(Math.round(g.score)).padStart(6,'0'),14,28);c.textAlign='right';c.fillStyle=MC.butter;c.fillText('HI 61050',446,28);for(let i=0;i<g.wings;i++){c.fillStyle='#e8f3dc';c.beginPath();c.ellipse(20+i*22,362,4,8,-.5,0,7);c.ellipse(28+i*22,362,4,8,.5,0,7);c.fill()}if(g.combo>1){c.textAlign='right';c.fillStyle='#bfffe0';c.fillText('x'+Math.min(8,g.combo),446,366)}if(g.cap){c.textAlign='center';c.fillStyle=MC.dim;c.fillText(Math.max(0,Math.ceil(g.cap-g.t))+'s',230,28)}
  for(let i=0;i<380;i+=3){c.fillStyle='#0003';c.fillRect(0,i,460,1)}const v=c.createRadialGradient(cx,cy,150,cx,cy,300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.7)');c.fillStyle=v;c.fillRect(0,0,460,380)},
 extra:g=>`<p class="mlsc">${Math.round(g.score).toLocaleString('en-GB')}${g.best?' <small>Your best yet</small>':''}</p>`+mlTable(Math.round(g.score)),
 end:['','','']},done);
