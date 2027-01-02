/* ============ WORLD ============ */
const WD={x:0,y:0,z:0,yaw:0,pit:0,vx:0,vz:0,vy:0,eye:1.62,ground:true,reg:'home',area:null,active:false,keys:{},joy:null,look:null,near:null,t:0,lastSave:0,npcs:[],touch:false,bob:0,stepPh:0,fovk:0,land:0,bobAmp:0};
/* ---------- areas ---------- */
/* the most specific area wins: 'sub' areas first, then the smallest rectangle (a café inside a lobby, a food court inside the courtyard) */
function areaAt(reg,x,z,y){let best=null,bs=1e18;for(const k in AREAS){const a=AREAS[k];if(a.reg!==reg)continue;const r=a.r;if(x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3]&&y>=a.y0&&y<=a.y1){const sz=(r[2]-r[0])*(r[3]-r[1])/(a.sub?1e6:1);if(sz<bs){bs=sz;best=k}}}return best}
function teleport(reg,x,z,yaw,y){WD.tpAt=performance.now();if(WD.cut){WD.cut=null;if(typeof cutClass==='function')setTimeout(cutClass,0)}if(reg!=='train'&&typeof S!=='undefined'&&S&&S.trip)S.trip=null;G.poolReg=null;G.atmoInit=false;WD.reg=reg;WD.x=x;WD.z=z;WD.yaw=yaw;WD.pit=0;WD.y=y||0;WD.vy=0;WD.vx=WD.vz=0;WD.eye=WD.y+1.62}
function teleportArea(k){const a=AREAS[k];if(!a)return;teleport(a.reg,a.sp[0],a.sp[1],openYaw(a.reg,a.sp[0],a.sp[1],a.sp[2],a.sp[3]||0),a.sp[3]||0)}
/* arriving somewhere, don't stand with your nose to a wall: if the authored facing is blocked within two metres,
   turn to the most open direction (the nearest one to the authored facing, among the open ones) */
function openYaw(reg,x,z,yaw,y){try{if(!G.regions[reg]||!G.regions[reg].hash)return yaw;
 const run=a=>{const fx=-Math.sin(a),fz=-Math.cos(a);let d=0;while(d<6&&!blockedAt(reg,x+fx*(d+.3),z+fz*(d+.3),y,.15))d+=.25;return d};
 if(run(yaw)>=3.5)return yaw;let best=yaw,bd=run(yaw);
 for(let i=1;i<24;i++){const a=yaw+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/12,d=run(a);if(d>bd+.5){bd=d;best=a}}return best}catch(e){return yaw}}
const bgArea=k=>BG2AREA[k]||(typeof AREAS!=='undefined'&&AREAS[k]?k:null);
/* are you in (or right at the edge of) this area? talking over a counter or through a doorway counts */
function nearArea(k,m){const a=AREAS[k];if(!a||!S||a.reg!==WD.reg)return false;m=m===undefined?3:m;const r=a.r;return WD.x>=r[0]-m&&WD.x<=r[2]+m&&WD.z>=r[1]-m&&WD.z<=r[3]+m&&WD.y>=a.y0-1.5&&WD.y<=a.y1+1.5}
function worldBG(k){const ak=bgArea(k);if(!(S&&S.inWorld&&G.ok)||!ak)return false;const cur=areaAt(WD.reg,WD.x,WD.z,WD.y);if(!(cur&&(AREAS[cur].bg===k||ak===cur))&&!nearArea(ak))teleportArea(ak);placeChars();return true}
/* ---------- physics ---------- */
function heightAt(reg,x,z,cy){const L=G.regions[reg].shash[Math.floor(x/4)+','+Math.floor(z/4)]||[];let best=-1e9;
 for(const s of L){if(x<s.x0||x>s.x1||z<s.z0||z>s.z1)continue;let h=s.y;if(h===undefined){const t=s.ax==='x'?(x-s.x0)/(s.x1-s.x0):(z-s.z0)/(s.z1-s.z0);h=s.ya+(s.yb-s.ya)*t}if(h<=cy+.62&&h>best)best=h}
 const Hs=G.regions[reg].hs;if(Hs){const h=Hs(x,z,cy);if(h>best)best=h}const A=G.regions[reg].hAt;if(A){const h=A(x,z);if(h!==null&&h<=cy+.62&&h>best)best=h}
 return best>-1e9?best:null}
function blockedAt(reg,x,z,y,r,ht){const H=G.regions[reg].hash,a=y+.4,b=y+(ht||WD.hgt||1.75);
 for(let gx=Math.floor((x-r)/4);gx<=Math.floor((x+r)/4);gx++)for(let gz=Math.floor((z-r)/4);gz<=Math.floor((z+r)/4);gz++){const L=H[gx+','+gz];if(!L)continue;for(const q of L){if(x+r>q[0]&&x-r<q[2]&&z+r>q[1]&&z-r<q[3]&&q[5]>a&&q[4]<b)return true}}
 if(G.regions[reg].hit&&G.regions[reg].hit(x,z,r,a,b))return true;
 if(gateClosedAt(reg,x,z,y,r))return true;
 for(const d of DYN){if(d.reg!==reg||!d.when())continue;const q=d.b;if(x+r>q[0]&&x-r<q[2]&&z+r>q[1]&&z-r<q[3]&&q[5]>a&&q[4]<b)return true}
 const h=heightAt(reg,x,z,y);if(h===null)return true;const st=G.regions[reg].steep;if(st&&h>y+.015&&st(x,z,h))return true;
 return false}
/* the top of a prop you've dropped onto from above (a fall from a landing onto a table, say): you land on it rather
   than sinking inside it, and walk off its edge normally */
function propTopAt(reg,x,z,y,r){const H=G.regions[reg].hash;let best=null;
 for(let gx=Math.floor((x-r)/4);gx<=Math.floor((x+r)/4);gx++)for(let gz=Math.floor((z-r)/4);gz<=Math.floor((z+r)/4);gz++){const L=H[gx+','+gz];if(!L)continue;
  for(const q of L){if(x+r>q[0]&&x-r<q[2]&&z+r>q[1]&&z-r<q[3]&&q[5]<=y+.05&&q[5]>y-12&&(best===null||q[5]>best))best=q[5]}}
 return best}
/* if you ever end up inside something (a gate shut on you, an old save from before a prop moved), step out to the
   nearest spot you could stand, instead of being frozen there for good */
function unstick(){const reg=WD.reg,R=.3;if(!blockedAt(reg,WD.x,WD.z,WD.y,R))return false;
 for(let d=.1;d<=6;d+=.1){const n=Math.max(8,Math.round(d*12));for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=WD.x+Math.cos(a)*d,z=WD.z+Math.sin(a)*d;
  for(const dy of[0,.3,-.3,.6,-.6,1,-1]){const h=heightAt(reg,x,z,WD.y+dy);if(h===null||Math.abs(h-WD.y)>1.2)continue;if(!blockedAt(reg,x,z,h,R)){WD.x=x;WD.z=z;WD.y=h;WD.vx=WD.vz=WD.vy=0;return true}}}}
 return false}
/* what's underfoot: the floor's texture decides how a footstep sounds */
function floorKind(){
 const L=(G.ftag&&G.ftag[WD.reg])||[],x=WD.x,z=WD.z,y=WD.y;let best=null,bd=.3,stair=null;
 for(const t of L){if(x<t[0]||x>t[2]||z<t[1]||z>t[3])continue;
  if(t[6]){if(y<=t[4]+.3&&y>=t[4]-7)stair=t;continue}
  const d=Math.abs(t[4]-y);if(d<bd){bd=d;best=t}}
 const t=best||stair;if(!t)return['concrete',0];
 const k=t[5],m=t[7];
 const kind=/^carpet|^rug|^linen|^fabric|^expoCarpet|^aisle|^trCarpet/.test(k)?'carpet':/^(marble|tile|terr|checker|limestone|stoneFloor|poolTile|mosaic|slate|polish)/.test(k)?'hard':/^(wood|oak|walnut|parquet|timber|decking)/.test(k)?'wood':k==='grass'?'grass':k==='gravel'?'gravel':k==='water'?'water':(m>.5||k==='metal')?'metal':'concrete';
 return[kind,best?0:1];
}
/* ---------- input ---------- */
/* Desktop: the view is always pointer-locked while you walk around. Esc (which the browser uses to release
   the mouse) opens the phone; closing the phone locks the view again. Touch: left stick moves, dragging
   anywhere else looks around. No axis is ever inverted: drag/move right looks right, up looks up. */
function setupInput(){
 const tz=$('tzone');
 addEventListener('keydown',e=>{if(!S||!S.inWorld)return;const k=e.key.toLowerCase();WD.keys[k]=true;
  if(!worldLive())return;
  if(k==='e'||k==='enter'||k==='f'){e.preventDefault();doInteract()}
  if(k===' '){e.preventDefault();moveJump()}
  if((k==='c'||k==='control')&&!e.repeat)moveCrouch(true);
  if(k==='shift'&&!e.repeat&&SETTINGS.togrun)WD.runT=!WD.runT;
  if(k==='o'&&!e.repeat&&S.day>=0&&!(S.hz)){e.preventDefault();snapStart();return}
  if(k==='m'&&S.unl.map){e.preventDefault();mapOpen(false)}
  if(k==='r'&&!e.repeat&&cityOn()){e.preventDefault();LAP.open()}});
 addEventListener('keyup',e=>{WD.keys[e.key.toLowerCase()]=false;if(e.key==='c'||e.key==='C'||e.key==='Control')moveCrouch(false);if(e.key==='Escape'){WD.escDown=false;if(WD.lockAfterEsc){WD.lockAfterEsc=false;setTimeout(tryLock,30)}}});
 addEventListener('keydown',e=>{if(e.key==='Escape')WD.escDown=true},true);
 addEventListener('blur',()=>{WD.keys={};WD.blurAt=performance.now()});
 document.addEventListener('pointerlockerror',()=>{if(!WD.clickLock)return;WD.clickLock=false;WD.lockFails=(WD.lockFails||0)+1;if(WD.lockFails>=3&&!WD.everLocked){WD.noLock=true;$('lockHint').innerHTML='<b>Drag</b> to look around'}});
 /* The mouse, in one rule: in the world the mouse is captured, and the phone, maps and conversations use the drawn
    cursor, so the real one never appears or jumps. The only thing that releases it is the browser's own Esc (or
    leaving the window). Esc from the world opens the phone; Esc with the phone open closes it. Any key or click puts
    the capture back, with no prompt. */
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)WD.fsExitAt=performance.now()});
 document.addEventListener('pointerlockchange',()=>{
  WD.locked=document.pointerLockElement===lockEl();
  if(WD.locked){WD.everLocked=true;WD.lockFails=0;WD.lockAt=performance.now();return}
  WD.unlockAt=performance.now();
  // only a real Esc opens the phone. Anything the game does itself doesn't count, and neither does anything just after
  // it: our own releases (and a second one the browser sometimes sends), loading screens and the moment after them,
  // moving to another place, a capture that dies as soon as it's granted
  const now=performance.now();if(WD.selfUnlock)WD.quietUntil=now+1500;
  const self=WD.selfUnlock||G.baking||G.lmBusy||!S||S.ending||!S.inWorld||now<(WD.quietUntil||0)||now-(WD.tpAt||0)<2500||now-(G.lmDoneAt||0)<1500||now-(WD.lockAt||0)<450||now-(WD.fsExitAt||0)<900||!!WD.escAt;
  WD.selfUnlock=false;if(self)return;
  // leaving the window also drops the capture: that's not an Esc, so leave everything as it was
  setTimeout(()=>{if(document.hidden||!document.hasFocus()||WD.blurAt&&performance.now()-WD.blurAt<600)return;if(!S||!S.inWorld)return;if(performance.now()-(WD.fsExitAt||0)<900)return;
   const o=$('ov');
   if(o.classList.contains('phoneov')){closePhone();return}
   if(!o.classList.contains('on')&&!$('card').classList.contains('on')&&(worldLive()||$('vn').classList.contains('on')))phone()},90);
 });
 // only explicit clicks count towards the 'pointer lock is impossible here' fallback (e.g. a sandboxed iframe)
 tz.addEventListener('click',()=>{if(WD.touch||!worldLive())return;WD.clickLock=true;tryLock()});
 // step back in automatically: any click or key in the world re-captures the mouse (no "click to play" prompt)
 addEventListener('mousedown',e=>{if(e.isTrusted&&S&&S.inWorld&&!WD.touch&&!locked()&&!$('title').classList.contains('on')&&!$('ov').classList.contains('phoneov')&&!$('pgx'))tryLock()},true);
 addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='p'||e.key==='P'||e.key==='Tab')return;if(S&&S.inWorld&&!WD.touch&&!locked()&&(worldLive()||$('vn').classList.contains('on'))&&!$('ov').classList.contains('phoneov'))tryLock()},true);
 let drag=null;
 tz.addEventListener('mousedown',e=>{if(WD.noLock)drag=[e.clientX,e.clientY]});
 addEventListener('mouseup',()=>drag=null);
 addEventListener('mousemove',e=>{if(!worldLive()||WD.touch)return;
  if(locked()){if(performance.now()-(WD.lockAt||0)<120||Math.abs(e.movementX)>260||Math.abs(e.movementY)>260)return;look(e.movementX,e.movementY,.0022)}
  else if(drag&&WD.noLock){look(e.clientX-drag[0],e.clientY-drag[1],.0045);drag=[e.clientX,e.clientY]}});
 const joyCenter=()=>{const r=$('joy').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width/2]};
 const tStart=e=>{setTouch(true);for(const t of e.changedTouches){
   const[jx,jy,jr]=joyCenter();
   if(!WD.joy&&Math.hypot(t.clientX-jx,t.clientY-jy)<jr*1.7&&t.clientX<innerWidth*.5){WD.joy={id:t.identifier,dx:t.clientX-jx,dy:t.clientY-jy};showJoy()}
   else if(!WD.look)WD.look={id:t.identifier,x:t.clientX,y:t.clientY}}e.preventDefault()};
 const tMove=e=>{for(const t of e.changedTouches){
   if(WD.joy&&t.identifier===WD.joy.id){const[jx,jy]=joyCenter();WD.joy.dx=t.clientX-jx;WD.joy.dy=t.clientY-jy;showJoy()}
   if(WD.look&&t.identifier===WD.look.id){if(worldLive())look(t.clientX-WD.look.x,t.clientY-WD.look.y,.0058);WD.look.x=t.clientX;WD.look.y=t.clientY}}e.preventDefault()};
 const tEnd=e=>{for(const t of e.changedTouches){if(WD.joy&&t.identifier===WD.joy.id){WD.joy=null;showJoy()}if(WD.look&&t.identifier===WD.look.id)WD.look=null}};
 tz.addEventListener('touchstart',tStart,{passive:false});tz.addEventListener('touchmove',tMove,{passive:false});tz.addEventListener('touchend',tEnd);tz.addEventListener('touchcancel',tEnd);
 $('actBtn').addEventListener('click',e=>{e.stopPropagation();doInteract()});
}
/* step back into mouse-look (after the phone closes, a scene ends...). While Esc is held, wait for it to come up:
   locking during an Esc press hands the browser an Esc to cancel the lock with, and the phone pops straight back */
function relock(){if(WD.touch||WD.noLock||locked())return;if(WD.escDown){WD.lockAfterEsc=true;return}tryLock()}
/* Full screen with Esc kept for the game. Browsers always let go of a captured mouse on Esc, and only take it back
   after a click or a key that isn't Esc, so in a normal window Esc can open and close the phone but can't hand the
   mouse straight back. In full screen the page can keep Esc for itself (Chrome, Edge, Opera): Esc opens and closes the
   phone with the mouse staying captured, and holding Esc leaves full screen. It needs a click or key press to start,
   so it's asked for the moment you step into the world. Off in Settings. Elsewhere the old way still works: after an
   Esc, any key or click captures the mouse again. */
function immersive(){if(WD.touch||SETTINGS.nofs||!document.documentElement.requestFullscreen)return;
 const kl=()=>{if(navigator.keyboard&&navigator.keyboard.lock)navigator.keyboard.lock(['Escape']).catch(()=>{})};
 if(document.fullscreenElement){kl();return}
 try{document.documentElement.requestFullscreen({navigationUI:'hide'}).then(kl).catch(()=>{})}catch(e){}}
const escKept=()=>!!(document.fullscreenElement&&navigator.keyboard&&navigator.keyboard.lock&&!SETTINGS.nofs);
function tryLock(){if(WD.touch||WD.noLock||!S||!S.inWorld||S.ending||$('title').classList.contains('on')||$('pgx'))return;const el=lockEl();if(document.pointerLockElement===el)return;immersive();try{const p=el.requestPointerLock&&el.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
if(SETTINGS.nolock)WD.noLock=true;
function setTouch(on){const o_=document.querySelector('.wgt');if(o_&&!on)o_.remove();WD.touch=on;if(on&&!o_&&typeof WG!=='undefined'&&WG.on&&$('wghud'))wgButtons(WG.on,$('wghud'));document.body.classList.toggle('touchui',on);document.body.classList.toggle('desk',!on)}
/* dx>0 (mouse/finger moves right) turns right; dy<0 (moves up) looks up. Never inverted. */
function look(dx,dy,k){const s=lookSens()*(WD.zoomK?1-.55*WD.zoomK:1);WD.yaw-=dx*k*s;WD.pit=clamp(WD.pit-dy*k*s*(SETTINGS.invy?-1:1),-1.35,1.35)}
function lookSens(){return (typeof SETTINGS!=='undefined'&&SETTINGS.sens)||1}
function showJoy(){const j=$('joy');const kn=$('knob');if(!WD.joy){kn.style.transform='';j.classList.remove('run');return}const d=Math.hypot(WD.joy.dx,WD.joy.dy),R=52,m=Math.min(d,R),a=Math.atan2(WD.joy.dy,WD.joy.dx);kn.style.transform=`translate(${Math.cos(a)*m}px,${Math.sin(a)*m}px)`;j.classList.toggle('run',d>R*.92)}
const worldLive=()=>S&&S.inWorld&&WD.active&&!(S.city&&DESK.on)&&$('world').classList.contains('on')&&!$('ov').classList.contains('on')&&!$('card').classList.contains('on');
/* ---------- update ---------- */
function update(dt){
 let f=0,r=0;const K=WD.keys;
 if(K.w||K.arrowup||K.z)f+=1;if(K.s||K.arrowdown)f-=1;if(K.a||K.arrowleft||K.q)r-=1;if(K.d||K.arrowright)r+=1;
 let run=SETTINGS.togrun?!!WD.runT:K.shift;if(PAD.on&&(PAD.lx||PAD.ly)){f=-PAD.ly;r=PAD.lx;if(PAD.run)run=true}
 if(WD.joy){const R=52,d=Math.hypot(WD.joy.dx,WD.joy.dy);if(d>7){const mag=Math.min(1,(d-7)/(R-7)),c=mag*mag*.35+mag*.65;f=-WD.joy.dy/d*c;r=WD.joy.dx/d*c;if(d>R*.92)run=true}}
 if(typeof hzOn==='function'&&hzOn()){if(HZ.hide||HZ.dead){f=0;r=0}if(HZ.stam<=0||HZ.tired>0)run=false}
 if(WD.sitH){f=r=0;WD.vx=WD.vz=0;WD.vy=0}/* strapped in */
 const m=Math.hypot(f,r);if(m>1){f/=m;r/=m}
 // walking pace is a brisk 5 m/s, sprinting 8.6; running backwards or sideways is a little slower, like a person
 const back=f<-.1&&Math.abs(f)>Math.abs(r);
 if(m<.05&&SETTINGS.togrun)WD.runT=false;
 const cro=moveStep(dt,run&&!back&&m>.3),spd=(WD.sw?(run?3.4:2.3)*(WD.fast||1):cro?2.35:run&&!back?8.6*(WD.fast||1):5.1)*(back?.8:1)*(WD.zoomK>.5?.5:1);
 const fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw),rx=Math.cos(WD.yaw),rz=-Math.sin(WD.yaw);
 const tvx=(fx*f+rx*r)*spd,tvz=(fz*f+rz*r)*spd;
 // quick to get going, quicker to stop: responsive, but with enough weight that turns feel smooth
 const want=Math.hypot(tvx,tvz),have=Math.hypot(WD.vx,WD.vz);
 const k=WD.slide>0?1.1:WD.ground?(want<.01?16:want<have-.5?12:9):2.5,acc=1-Math.exp(-dt*k);if(WD.climb){climbStep(dt);return}
 WD.vx+=(tvx-WD.vx)*acc;WD.vz+=(tvz-WD.vz)*acc;if(want<.01&&have<.05){WD.vx=WD.vz=0}
 const R=.3,reg=WD.reg;
 const nx=WD.x+WD.vx*dt,nz=WD.z+WD.vz*dt;
 if((WD.stuckT=(WD.stuckT||0)+dt)>.25){WD.stuckT=0;unstick()}
 if(Math.abs(WD.vx)>1e-4){if(!blockedAt(reg,nx,WD.z,WD.y,R)&&!lockedAt(reg,nx,WD.z,WD.y))WD.x=nx;else WD.vx=0}
 if(Math.abs(WD.vz)>1e-4){if(!blockedAt(reg,WD.x,nz,WD.y,R)&&!lockedAt(reg,WD.x,nz,WD.y))WD.z=nz;else WD.vz=0}if(WORLD.slot&&(reg==='city'||reg==='world'))WORLD.slot();
 // vertical
 const gh=heightAt(reg,WD.x,WD.z,WD.y);let gy=gh===null?WD.y:gh;if(WD.y>gy+.25){const pt=propTopAt(reg,WD.x,WD.z,WD.y,R*.7);if(pt!==null&&pt>gy)gy=pt}
 if(WD.vy>0||WD.y>gy+.02){WD.vy-=18*dt;WD.y+=WD.vy*dt;if(WD.y<=gy){if(WD.vy<-3){const h=-WD.vy;stepSound(Math.min(1,.18+h*.04),'land');WD.land=Math.min(.2,h*.016);WD.noise=Math.max(WD.noise||0,h*1.1)}WD.y=gy;WD.vy=0;WD.ground=true}else WD.ground=false}
 else{WD.y=gy;WD.vy=0;WD.ground=true}
 const target=WD.y+(WD.sw?1.62:WD.sitH?WD.sitH:typeof hzOn==='function'&&hzOn()&&HZ.hide?.85:WD.slide>0?.78:cro?1.0:1.62);WD.eye+=(target-WD.eye)*Math.min(1,dt*(WD.eye<target?14:20));if(Math.abs(target-WD.eye)>1.2)WD.eye=target;
 const sp=Math.hypot(WD.vx,WD.vz);
 // one gentle dip per footstep, timed to a real stride (longer when sprinting); no side-to-side sway
 WD.bobAmp=(WD.bobAmp||0)+((WD.ground&&sp>.6?Math.min(1,sp/5.1):0)-(WD.bobAmp||0))*Math.min(1,dt*8);
 if(WD.ground&&sp>.6&&!WD.sw){const stride=sp>6.5?2.55:1.95,ph=WD.bob;WD.bob+=dt*sp/stride*Math.PI;if(Math.floor(ph/Math.PI)!==Math.floor(WD.bob/Math.PI))stepSound(cro?.28:sp>6.5?1:.72,null,WD.foot=!WD.foot);WD.noise=Math.max(WD.noise||0,cro?1.5:sp>6.5?11:5)}
 else if(WD.bobAmp<.05)WD.bob=Math.round(WD.bob/Math.PI)*Math.PI;
 WD.land=(WD.land||0)*Math.exp(-dt*9);
 WD.fovk+=((run&&sp>6?1:0)-WD.fovk)*Math.min(1,dt*5);
 // npc wander
 for(const n of WD.npcs){if(n.reg!==WD.reg||n.still||S.hz)continue;
  if(n.wait>0){n.wait-=dt;continue}
  const ddx=n.tx-n.x,ddz=n.tz-n.z,d=Math.hypot(ddx,ddz);
  if(d<.2){n.wait=2+rnd()*6;if(!AREAS[n.ar])continue;const ar=AREAS[n.ar].r;for(let t=0;t<6;t++){const tx=n.hx+(rnd()-.5)*6,tz=n.hz+(rnd()-.5)*6;if(tx>ar[0]+.6&&tx<ar[2]-.6&&tz>ar[1]+.6&&tz<ar[3]-.6&&!blockedAt(n.reg,tx,tz,n.y,.3)&&!someoneAt(n,tx,tz,1.1)&&Math.abs((heightAt(n.reg,tx,tz,n.y)??-9)-n.y)<.05){n.tx=tx;n.tz=tz;break}}continue}
  const s=.7*dt,mx=n.x+ddx/d*s,mz=n.z+ddz/d*s;
  if(blockedAt(n.reg,mx,mz,n.y,.25)||Math.hypot(mx-WD.x,mz-WD.z)<.7||someoneAt(n,mx,mz,.95)&&!someoneAt(n,n.x,n.z,.95)){n.tx=n.x;n.tz=n.z;continue}
  n.x=mx;n.z=mz;
 }
 // area
 const a=areaAt(WD.reg,WD.x,WD.z,WD.y);
 if(cityOn())PLAY.flash(a);else if(a&&a!==WD.area){WD.area=a;const A=AREAS[a];$('areaName').textContent=S.hz&&typeof hzAreaName==='function'?hzAreaName(A.n):A.n;$('areaName').classList.remove('fade');void $('areaName').offsetWidth;$('areaName').classList.add('fade');
  S.visited=S.visited||{};if(!S.visited[a]&&!A.hide){S.visited[a]=1;if(S.day>0&&!S.hz){toast('Discovered: '+A.n,'var(--butter)');sfx('discover')}}}
 if(S&&!S.ending&&performance.now()-(WD.bcT||0)>300){WD.bcT=performance.now();beatCheck()}
 if(!S.hz&&!S.city&&performance.now()-WD.lastSave>8000){WD.lastSave=performance.now();S.pos=[WD.reg,WD.x,WD.z,WD.yaw,WD.y];save()}
}
/* is anybody else standing within r of here? */
function someoneAt(n,x,z,r){for(const c of WCH)if(c!==n&&c.reg===n.reg&&c.obj&&c.obj.visible&&Math.hypot(c.x-x,c.z-z)<r&&Math.abs((c.y||0)-(n.y||0))<1.5)return true;for(const o of WD.npcs)if(o!==n&&!o.out&&o.reg===n.reg&&Math.abs(o.x-x)<r&&Math.hypot(o.x-x,o.z-z)<r&&Math.abs((o.y||0)-(n.y||0))<1.5)return true;return false}
/* the first time a place is used: extras who were put down on top of each other find a space of their own */
function settle(reg){const st=WD.settled=WD.settled||{};if(st[reg])return;st[reg]=1;const L=WD.npcs.filter(n=>n.reg===reg&&!n.inn&&!n.ag);for(const n of L){const near=(x,z)=>L.some(o=>o!==n&&Math.abs((o.y||0)-(n.y||0))<1.5&&Math.hypot(o.x-x,o.z-z)<.95)||WCH.some(c=>c.reg===reg&&Math.abs((c.y||0)-(n.y||0))<1.5&&Math.hypot(c.x-x,c.z-z)<.8);if(!near(n.x,n.z))continue;search:for(let r=.5;r<2.6;r+=.35)for(let i=0;i<10;i++){const a=i*.628+r,x=n.x+Math.sin(a)*r,z=n.z+Math.cos(a)*r;if(near(x,z)||blockedAt(reg,x,z,n.y||0,.3))continue;const h=heightAt(reg,x,z,n.y||0);if(h===null||Math.abs(h-(n.y||0))>.1)continue;n.x=n.hx=n.tx=x;n.z=n.hz=n.tz=z;n.fk=0;break search}}}
/* ---------- interaction ---------- */
const ACTIV={ctf:['Practise a CTF challenge',()=>ctfPractice()],hallB:['Catch a talk in Hall B',()=>attendTalk()],hallC:['Catch a talk in Hall C',()=>attendTalk()],workshopA:['Join the workshop',()=>attendTalk()],workshop:['Join the workshop',()=>attendTalk()],lounge:['Take a breather',()=>restSlot()],naps:['Borrow a nap pod',()=>restSlot()],quiet:['Sit in the quiet for a while',()=>restSlot()]};
/* stepping into an area that isn't open yet: you stop at its edge and are told why (never trapped: you can always leave) */
function lockedAt(reg,x,z,y){const a=areaAt(reg,x,z,y);if(!a||a===WD.area)return false;const m=areaLock(a);if(!m)return false;
 // already somewhere that's closed (a lift, a scene, a gap): every way out is open, so nobody gets stuck
 if(WD.area&&areaLock(WD.area))return false;
 if(performance.now()-(WD.lockT||0)>2500){WD.lockT=performance.now();toast(m,'var(--coral)')}return true}
/* in the city, only the people the rooms themselves put there (33e_inside.js) */
const mine3=c=>!(S&&S.city)||c.inn;
function visibleChars(){return WCH.filter(c=>c.reg===WD.reg&&mine3(c)&&c.when())}
function candidates(){if(cityOn())return PLAY.cands();
 if(typeof hzOn==='function'&&hzOn())return hzCandidates();
 const L=[];
 for(const c of visibleChars()){const nm=CH[c.id].name;const st=beatStep(curBeat());
  let lbl=stepIs(c.id)?(st.lbl||'Talk to '+nm):(ROM.includes(c.id)&&!met(c.id)?'Talk to '+(UNMET[c.id]||'the stranger'):'Talk to '+nm);
  L.push({x:c.x,z:c.z,y:c.y||0,label:lbl,act:()=>charAct(c),r:2.4,col:CH[c.id].col,kind:'talk'})}
 for(const n of WD.npcs)if(n.reg===WD.reg&&!(n.ag&&(n.ag.off||trespass(WD.area))))L.push({x:n.x,z:n.z,y:n.y,label:n.role?({Doorman:'Chat with the doorman',Volunteer:'Talk to a volunteer',Info:'Ask at the info desk',Receptionist:'Talk to the receptionist',Barista:'Talk to the barista',Security:'Talk to the guard',Engineer:'Talk to an engineer',Commuter:'Chat with a commuter',Passenger:'Talk to a passenger',Coworker:'Chat with a coworker',Partygoer:'Talk to a partygoer'})[n.role]||'Talk':(n.reg==='office'?'Chat with a coworker':n.reg==='station'?'Chat with a commuter':'Chat with an attendee'),act:()=>npcTalk(n),r:2,kind:'talk',col:'#9a98a6'});
 for(const i of INTS)if(i.reg===WD.reg){const lb=i.label();if(lb)L.push({x:i.x,z:i.z,y:i.y,h:i.h,label:lb,act:i.act,r:i.r})}
 // leads and activities that belong to the room you're standing in: offered just ahead of you, below anything nearer
 if(S.day>=1){const ar=areaAt(WD.reg,WD.x,WD.z,WD.y),fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw),px=WD.x+fx*1.9,pz=WD.z+fz*1.9;
  if(!trespass(ar))for(const k in LEADS)if(LEADS[k].w===ar&&leadOpen(k))L.push({virt:1,x:px,z:pz,y:WD.y,label:'Lead: '+LEADS[k].n,act:()=>leadStart(k),r:2.5,col:'#c9b6ff'});
  if(isFree())for(const e of eventsNow())if(e.w===ar||(e.ws&&e.ws.includes(ar)))L.push({virt:1,x:px,z:pz,y:WD.y,label:'Join: '+e.n,act:()=>joinEvent(e.id),r:2.5,col:'#ffd166'});
  const A=ACTIV[ar];if(A&&isFree())L.push({virt:1,x:px,z:pz,y:WD.y,label:A[0],act:A[1],r:2.5,col:'#8affc1'})}
 jobCands(L);
 // closed gates: the point on the gate nearest to you
 for(const g of GATES)if(g.reg===WD.reg&&!g.open()){const dx=g.x1-g.x0,dz=g.z1-g.z0,l2=dx*dx+dz*dz||1,t=clamp(((WD.x-g.x0)*dx+(WD.z-g.z0)*dz)/l2,0,1);L.push({x:g.x0+dx*t,z:g.z0+dz*t,y:g.y,label:g.label,act:()=>gateAct(g),r:2.2,col:'#ff5d73'})}
 return L;
}
/* what you're pointing at: the candidate closest to the centre of your view (in 3D, pitch included) within reach.
   Talking reaches a little further, so people behind counters are easy to talk to. Leads and activities offered for the
   room you're in only show when you aren't pointing at anything else. */
function interactCheck(){
 const cp=Math.cos(WD.pit),fx=-Math.sin(WD.yaw)*cp,fy=Math.sin(WD.pit),fz=-Math.cos(WD.yaw)*cp;let best=null,bs=1e9,virt=null;
 for(const c of candidates()){if(c.virt){if(!virt)virt=c;continue}
  if(Math.abs((c.y||0)-WD.y)>2.2)continue;const reach=(c.r||2.2)+(c.kind==='talk'?1.4:.8);
  const dx=c.x-WD.x,dz=c.z-WD.z,dh=Math.hypot(dx,dz);if(dh>reach)continue;
  const dy=(c.y||0)+(c.h||(c.kind==='talk'?1.45:1.05))-WD.eye,d=Math.hypot(dh,dy)||.01;
  const ang=Math.acos(clamp((dx*fx+dy*fy+dz*fz)/d,-1,1)),tol=Math.max(.2,Math.atan((c.kind==='talk'?.55:.45)/d));
  const close=dh<1.1&&ang<1.2;if(ang>tol&&!close)continue;
  const sc=ang/tol+d*.08;if(sc<bs){bs=sc;best=c}}
 if(!best)best=virt;
 WD.near=best;const p=$('prompt');
 $('world').classList.toggle('near',!!best);
 if(best){p.style.display='flex';$('promptT').textContent=best.label;p.style.setProperty('--pc',best.col||'var(--butter)');$('actL').textContent=best.kind==='talk'?'Talk':'Use';$('cross').classList.add('hot')}else{p.style.display='none';$('cross').classList.remove('hot')}
}
/* whatever you're about to read, you're reading it here: the room stays behind the words */
function bgHere(){const A=AREAS[WD.area];if(A&&A.bg&&S.inWorld&&G.ok)setBG(A.bg)}
function doInteract(){if(!worldLive()||!WD.near)return;WD.slide=0;WD.zoom=false;bgHere();const a=WD.near.act;WD.near=null;$('prompt').style.display='none';WD.active=false;WD.keys={};WD.vx=WD.vz=0;a()}
function npcTalk(n){const pool=n.role&&ROLELINES[n.role]?ROLELINES[n.role]:wxTalk().concat(NPCLINES[n.ar]||[]).concat(n.reg==='con'||n.reg==='f13'?NPCLINES.any.concat(CHLINES[S.day]||[],CHLINES[S.day]||[],FAMELINES[rank('clout')]||[]):[]);run([{w:n.role==='Info'?'Info desk':(n.role||(n.reg==='office'?'Coworker':n.reg==='station'?'Commuter':'Attendee')),np:1,t:pick(pool.length?pool:NPCLINES.any)}],hub)}
/* ---------- objective ---------- */
function objective(){if(cityOn()){const g=PLAY.goal(),w=S.wp;return w&&w.reg==='city'&&!COP.w&&(WD.reg==='city'||WD.reg==='world')?{t:w.t||'Go to the star',...w,far:0}:g}
 if(!S)return null;
 if(S.hz)return{t:HZ.answered>=7?(WD.reg==='under'?'The box. Keep your eyes on them.':'Go down. The steel door behind the boilers.'):(7-(HZ.answered||0))+' phones ringing. T torch, Shift run, hide'};
 if(S.ending)return null;
 const b=curBeat();let o=null;
 if(b){const st=beatStep(b),tg=beatTarget(b);o=Object.assign({t:st.t||b.t},tg||{})}
 else if(isFree()){const n=ROM.filter(sceneReady).length;o={t:`Free time: the ${SLOTN[S.slot].toLowerCase()} is yours. ${n?n+' '+(n>1?'people have':'person has')+' a scene for you (yellow on the minimap). ':''}Spend it with someone, on a lead, or at a talk. Or call it ${S.slot===5?'a night':'a '+SLOTN[S.slot].toLowerCase()} from your phone.`}}
 if(o&&o.reg&&o.reg!==WD.reg){
  const H={f13:{reg:'f13',x:243,z:-9.4,y:0},conlift:{reg:'con',x:-212,z:-27,y:WD.y>8?L2:WD.y>3?L1:0},taxi:{reg:'con',x:-136,z:98.6,y:0},train:{reg:'station',x:734,z:4.4,y:0},stationexit:{reg:'station',x:736,z:46.6,y:0},homedoor:{reg:'home',x:-302.6,z:10.9,y:0},officelift:{reg:'office',x:497.7,z:12,y:0},undstairs:{reg:'under',x:1001.6,z:12.6,y:0},cellar:{reg:'con',x:-262.6,z:-18,y:BY}};
  const via={con:{f13:'conlift',station:'taxi',home:'taxi',office:'taxi',under:'cellar'},f13:{con:'f13',station:'f13',home:'f13',office:'f13'},station:{con:'train',home:'stationexit',office:'stationexit',f13:'train'},train:{},home:{station:'homedoor',con:'homedoor',f13:'homedoor',office:'homedoor'},office:{station:'officelift',con:'officelift',home:'officelift',f13:'officelift'},under:{con:'undstairs',f13:'undstairs',station:'undstairs',home:'undstairs',office:'undstairs'}}[WD.reg];
  const k=via&&via[o.reg];if(k)o=Object.assign({},o,H[k],{far:1})}
 return o;
}
function newScenes(){if(!S||S.day<1||S.city)return[];const L=[];for(const c of WCH){if(ROM.includes(c.id)&&c.when()&&sceneReady(c.id))L.push({id:c.id,reg:c.reg,x:c.x,z:c.z,y:c.y||0,a:areaAt(c.reg,c.x,c.z,c.y||0)})}return L}
function updObjective(){const o=objective();const n=S.day>0?newScenes().length:0;const ot=o?o.t:'';if($('objT').textContent!==ot){$('objT').textContent=ot;const ob=$('obj');if(ot){ob.classList.remove('new');void ob.offsetWidth;ob.classList.add('new')}}$('objN').textContent=o&&o.far?'In another building. Follow the green light.':'';$('obj').style.display=o?'block':'none'}
/* ---------- render ---------- */
const _c1={r:0,g:0,b:0};
function storyMark(c){return stepIs(c.id)}
/* how a character currently looks in the world (so hangout portraits match the outfit you just saw) */
function worldLook(id){if(!S||!G.ok)return id;const c=WCH.find(c=>c.id===id&&c.reg===WD.reg&&c.when());return c?charSVGKey(c):id}
function charSVGKey(c){return lookOf(c.id)}
/* time of day for the con, the hotel and the station: sky, the fog outdoors, and how much daylight reaches outside and
   through the glass. Home, the office and the station bake their sun apart from their lamps, so it follows the clock too. */
const TODP=[
 {hz:[.86,.7,.6],zn:[.16,.34,.74],st:0,fog:[.66,.64,.68],amb:[.62,.6,.64],sun:3.2,inside:1.25,day:.8,sky:[.8,.84,.96],sc:[1,.8,.56],sun1:.85,cv:.5},
 {hz:[.6,.75,.92],zn:[.07,.24,.68],st:0,fog:[.64,.73,.85],amb:[.7,.72,.78],sun:3.8,inside:1.35,day:1,sky:[.76,.87,1],sc:[1,.95,.86],sun1:1,cv:.55},
 {hz:[.88,.7,.5],zn:[.13,.29,.66],st:0,fog:[.72,.64,.56],amb:[.68,.62,.56],sun:3.2,inside:1.25,day:.85,sky:[.88,.86,.88],sc:[1,.78,.5],sun1:.95,cv:.5},
 {hz:[.98,.42,.22],zn:[.1,.1,.32],st:.2,fog:[.46,.3,.32],amb:[.46,.34,.36],sun:1.8,inside:1.1,day:.42,sky:[.86,.62,.66],sc:[1,.45,.2],sun1:.5,cv:.66,el:.16},
 {hz:[.075,.08,.15],zn:[.008,.012,.045],st:1,fog:[.085,.085,.15],amb:[.28,.3,.38],sun:1,inside:1,day:0,sky:[.036,.042,.07],sc:[.3,.34,.5],sun1:0,cv:.5},
 {hz:[.045,.05,.1],zn:[.005,.007,.028],st:1,fog:[.05,.05,.095],amb:[.22,.24,.32],sun:.85,inside:.95,day:0,sky:[.028,.034,.06],sc:[.3,.34,.5],sun1:0,cv:.38}];
function todNow(){if(TT.on)return wxTod(TODP[TITLESHOTS[TT.i].slot]);if(WD.reg==='world')return CGL.tod(WORLD.t());if(WD.reg==='city'||S&&S.city)return CGL.tod(CT.t);const own=['home','office'].includes(WD.reg);if(!S||!(own||['con','f13','station','train'].includes(WD.reg))||(S.day<1&&!own))return null;return wxTod(TODP[clamp(S.slot,0,5)])}
/* the sky for this hour and place (07h_sky.js). Out in the open it's wherever the clock has the sun; the story's six parts of a day each have a height for it */
const SUNEL=[.34,.86,.5,.085,-.24,-.6];
function skyStep(tod,dt){let D,o;if(tod.sd){const W=typeof WORLD!=='undefined'&&WORLD.on&&!TT.on?WORLD:null,m=W?W.toMap(0,0):[0,0],y=W?G.cam.position.y-(W.oy||0):G.cam.position.y;D={sd:tod.sd,cloud:WX.cloud,alt:Math.max(0,y-200)/1000};o={dt,org:[m[0]*1000,m[1]*1000],y,puffs:W?1-Math.min(1,Math.max(0,y-1200)/900):1}}
 else{const d=G.sun&&G.sun[WD.reg]?G.sun[WD.reg].d:[.4,.5,.3],e=SUNEL[TT.on?TITLESHOTS[TT.i].slot:clamp(S.slot,0,5)],h=Math.hypot(d[0],d[2])||1,c=Math.sqrt(1-e*e);D={sd:[d[0]/h*c,e,d[2]/h*c],cloud:WX.cloud,alt:0};o={dt,org:[0,0],y:G.cam.position.y}}
 const A=ATMO.frame(D,o),su=G.sky.material.uniforms;su.ov.value=Math.min(1,WX.cloud*WX.cloud*1.05);if(WX.flash>0){const k=WX.flash*.35;for(const q of['cUp','cDn'])su[q].value.addScalar(k)}return A}
function render(dt){
 wxTick(dt);
 const T=G.T,r=G.r,cv=G.cv,cam=G.cam;
 // resolution (adaptive)
 const dpr=Math.max(.5,Math.min(devicePixelRatio||1,G.dprCap)*G.dprK);
 const w=Math.max(1,cv.clientWidth|0),h=Math.max(1,cv.clientHeight|0),key=w+'x'+h+'@'+dpr.toFixed(2);
 if(key!==G.sizeKey){G.sizeKey=key;r.setPixelRatio(dpr);r.setSize(w,h,false);if(G.composer){G.composer.setPixelRatio(dpr);G.composer.setSize(w,h)}if(G.fxaa)G.fxaa.material.uniforms.resolution.value.set(1/(w*dpr),1/(h*dpr));cam.aspect=w/h}
 for(const k in G.regions){const q=G.regions[k];if(q.obj){q.obj.visible=k===WD.reg;if(!q.quiet){q.quiet=1;/* places you aren't in keep still: nothing in them is worked out until you're there */q.obj.updateMatrixWorld=function(f){if(this.visible)T.Object3D.prototype.updateMatrixWorld.call(this,f)}}if(q.obj.visible&&!q.mOn)regionMats(k)}}
 // atmosphere: fog + hemisphere ease towards the current area's values
 const aK=TT.on?TITLESHOTS[TT.i].area:WD.cut&&WD.cut.C.area&&cutOn()?WD.cut.C.area:WD.area,R=G.regions[WD.reg],A=aK&&AREAS[aK],TOD=todNow();const fog0=(TOD&&A&&(A.out||WD.reg==='train'))?TOD.fog:(A&&A.fog)||R.fog,fog=TOD&&R.day&&R.sunSep&&fog0===R.fog?fog0.map((v,i)=>TOD.fog[i]+(v-TOD.fog[i])*TOD.day):fog0,fr0=(A&&A.fr)||R.fr,fr=A&&A.out&&WX.fog>.01?[fr0[0]*(1-.6*WX.fog),fr0[1]*(1-.42*WX.fog)]:fr0,amb=(TOD&&A&&A.out)?TOD.amb:(A&&A.amb)||R.amb||[.3,.3,.35];
 const ease=G.atmoInit?Math.min(1,dt*2.5):1;G.atmoInit=true;
 G.fogT=G.fogT||new T.Color();G.fogT.setRGB(fog[0],fog[1],fog[2],T.SRGBColorSpace);G.fog.color.lerp(G.fogT,ease);
 G.fog.near+=(fr[0]-G.fog.near)*ease;G.fog.far+=(fr[1]-G.fog.far)*ease;
 G.hT=G.hT||new T.Color();G.hT.setRGB(amb[0]*1.25,amb[1]*1.25,amb[2]*1.35,T.SRGBColorSpace);G.hemi.color.lerp(G.hT,ease);
 G.gT=G.gT||new T.Color();G.gT.setRGB(amb[0]*.55,amb[1]*.5,amb[2]*.5,T.SRGBColorSpace);G.hemi.groundColor.lerp(G.gT,ease);
 // with baked light the sources do the work: only a faint fill remains (more outdoors and in daylight)
 const fillK=G.baked?(A&&A.out?.36:LOOK.bakeFill*(R.day?1:1.6)):(QUALITY[G.q].env?LOOK.fill:1);
 // where the sky is baked, daylight on outdoor surfaces comes from it (the same from inside and out), so the fill
 // outdoors only has to carry the things without a lightmap (people, sprites)
 const skyB=!!(R.sky&&R.lm2&&TOD&&TOD.day>0);
 G.hemi.intensity=(A&&A.out?1.2*(TOD?TOD.sun:1)*(skyB?LOOK.skyHemi:1):1)*G.HK*fillK*(TOD&&!(A&&A.out)?TOD.inside:1);
 // reflections + directional fill from the region's environment (medium/high); outdoors leans on the sky instead
 if(QUALITY[G.q].env){const cap=envCapture(),env=cap||buildEnv(WD.reg),mir=!!(R.lmTex&&cap);if(G.envU)G.envU.value.set(R.lmTex?(cap?.12:.5):1,mir?1.15:1);if(G.scene.environment!==env)G.scene.environment=env;const ek=(LOOK.env[WD.reg]||.7)*(A&&A.out?.55:1)*(A&&A.envk||1)*(G.baked&&!(A&&A.out)?LOOK.bakeEnv:1)*(mir?0:1)+(mir?1:0);
  G.scene.environmentIntensity=G.scene.environmentIntensity===undefined?ek:G.scene.environmentIntensity+(ek-G.scene.environmentIntensity)*ease}else G.scene.environment=null;
 if(G.meterReg!==WD.reg+(TT.on?TT.i:'')){G.meterReg=WD.reg+(TT.on?TT.i:'');G.meterCut=true}G.meterTgt=A&&A.out?(TOD?.24+.12*TOD.day:.22):S&&S.slot>=4&&WD.reg==='home'?.26:.37;
 if(G.grade){const u=G.grade.uniforms;u.t.value=performance.now()/1000;u.res.value=u.res.value||new T.Vector2();u.res.value.set(w,h);{const q=SNAP.on?SNAPLOOK[SNAP.look]:[0,1,1,1];u.sat.value=LOOK.sat*q[1];u.con.value=LOOK.con*q[2];u.vig.value=LOOK.vig*q[3]+SIG.k*.35;const zt=G.post&&G.post.depth;u.sg.value=zt?SIG.k*(SIG.cam?.55:1):0;u.sp.value=SIG.pulse;u.ic.value=u.ic.value||new T.Vector2(1,1);u.nf.value=u.nf.value||new T.Vector2(.1,100);if(zt){u.tZ.value=zt;u.ic.value.set(cam.projectionMatrix.elements[0],cam.projectionMatrix.elements[5]);u.nf.value.set(cam.near,cam.far)}}
  // white balance: whatever colour the lamps in this room are, you get used to about two thirds of it
  {u.wb.value=u.wb.value||new T.Vector3(1,1,1);const Q=R.rooms,am=A&&A.wb!==undefined?A.wb:A&&A.out?.2:.66;let il=null,ar=1e9;if(Q)for(const q of Q)if(q.ill&&WD.x>q.x0&&WD.x<q.x1&&WD.z>q.z0&&WD.z<q.z1&&WD.y+1>q.y0&&WD.y+1<q.y1+.5){const a=(q.x1-q.x0)*(q.z1-q.z0);if(a<ar){ar=a;il=q.ill}}
   const v=[0,1,2].map(k=>il?Math.pow(il[k],am):1),l=v[0]*.3+v[1]*.59+v[2]*.11,f=Math.min(1,ease*1.6);u.wb.value.x+=(v[0]/l-u.wb.value.x)*f;u.wb.value.y+=(v[1]/l-u.wb.value.y)*f;u.wb.value.z+=(v[2]/l-u.wb.value.z)*f}
  u.sh.value=u.sh.value||new T.Vector3(.3,.34,.46);u.hi.value=u.hi.value||new T.Vector3(1.03,1.,.96)}
 if(S&&S.hz&&typeof hzAtmo==='function')hzAtmo();else if(S&&S.city)INN.atmo();
 G.scene.background=G.fog.color;
 // daylight on everything that sees the sky (baked per texel), whichever side of the glass the camera is on
 if(G.skyU){G.skyU.base.value=R.streetY||0;const SU=G.sun&&G.sun[WD.reg];if(SU)G.skyU.dir.value.set(...SU.d).normalize();G.sunT=G.sunT||new T.Color();
  // a separately baked sun (the station): full at midday, warm and low at dusk, gone at night
  if(SU&&R.sunSep){const q=TOD?SU.k*LOOK.bake*LOOK.sun*TOD.sun1:0,c=TOD?TOD.sc:SU.c;G.sunT.setRGB(lin(c[0])*q,lin(c[1])*q,lin(c[2])*q)}else G.sunT.setRGB(0,0,0);G.skyU.sun.value.lerp(G.sunT,ease);
  const k=TOD?TOD.day*LOOK.sky*(R.skyK||1):0,sc=G.skyU.col.value,sf=G.skyU.fog.value;G.skyT=G.skyT||new T.Color();
  if(TOD)G.skyT.setRGB(TOD.sky[0]*k,TOD.sky[1]*k,TOD.sky[2]*k,T.SRGBColorSpace);else G.skyT.setRGB(0,0,0);sc.lerp(G.skyT,ease);
  {const f=WX.flash-(WX.fl0||0);WX.fl0=WX.flash;if(f){sc.r=Math.max(0,sc.r+f*.7);sc.g=Math.max(0,sc.g+f*.75);sc.b=Math.max(0,sc.b+f*.95)}}G.skyU.day.value+=((TOD?TOD.day:0)-G.skyU.day.value)*ease;if(G.waterH){G.waterH.value=0;G.waterT.value=performance.now()/1000%3600}
  if(TOD&&TOD.day>0){G.skyF=G.skyF||new T.Color();G.skyF.setRGB(TOD.fog[0],TOD.fog[1],TOD.fog[2],T.SRGBColorSpace);sf.lerp(G.skyF,ease)}else sf.lerp(G.fog.color,ease)}
 // camera
 const sp=Math.hypot(WD.vx,WD.vz),bamp=(WD.bobAmp||0)*(sp>6.5?.024:.016)*(SETTINGS.bob===false?0:1),bob=-bamp*(1-Math.cos(WD.bob*2))*.5-(WD.land||0);
 const asp=w/h,fk=(SETTINGS.fov||0)*Math.PI/360,vf=clamp(2*Math.atan(Math.tan((.75+fk+WD.fovk*.045)*(1-.42*(WD.zoomK||0)))/asp),.5,1.9);
 cam.fov=vf*180/Math.PI;cam.far=(FAR[WD.reg]||180)+40;cam.updateProjectionMatrix();
 if(TT.on&&$('title').classList.contains('on')){const p=titleCam(cam);zoneCull(WD.reg,p[0],p[1],p[2])}
 else if(WD.cut&&cutOn()){const p=cutCam(cam);zoneCull(WD.reg,p[0],p[1],p[2])}
 else if(WG.on&&WG.on.cam){const p=WG.on.cam(cam,WG.paused?0:dt);zoneCull(WD.reg,p[0],p[1],p[2])}
 else{cam.position.set(WD.x,WD.eye+bob,WD.z);WD.roll=(WD.roll||0)+((worldLive()?-(Math.cos(WD.yaw)*WD.vx-Math.sin(WD.yaw)*WD.vz)*.0022:0)-(WD.roll||0))*Math.min(1,dt*6);cam.rotation.set(WD.pit,WD.yaw,WD.roll,'YXZ');if(WORLD.tilt)WORLD.tilt(cam);talkCam(cam);if(typeof trainSway==='function')trainSway(cam);zoneCull(WD.reg,WD.x,WD.eye,WD.z)}
 G.sky.position.copy(cam.position);const su=G.sky.material.uniforms;su.t.value=performance.now()/1000;
 const tod=todNow();if(tod){su.hz.value.setRGB(...tod.hz);su.zn.value.setRGB(...tod.zn);su.st.value=tod.st;su.sc.value.setRGB(...tod.sc);su.cv.value=tod.cv;su.ov.value=tod.ov||0;if(WX.flash>0){su.hz.value.addScalar(WX.flash*.5);su.zn.value.addScalar(WX.flash*.35)}const d=G.sun&&G.sun[WD.reg]?G.sun[WD.reg].d:[.4,.5,.3];su.sd.value.set(d[0],d[1],d[2]).normalize();if(tod.el)su.sd.value.setY(tod.el).normalize();if(!(S&&S.hz))skyStep(tod,dt);else su.pal.value=1}
 else{su.pal.value=1;su.cv.value=.4;su.ov.value=0;su.hz.value.copy(G.fog.color);if(R.day){su.zn.value.setRGB(.12,.3,.75);su.st.value=0}else{su.zn.value.setRGB(.012,.012,.05);su.st.value=1}}
 if(S&&S.hz&&typeof hzSky==='function')hzSky(su);
 updLights(dt);crowdTick(TOD,A&&A.out);camAnim();
 if(typeof trainTick==='function'&&!TT.on)trainTick(dt);
 updSprites(dt);if(!TT.on)updBeacon();else{for(const id of['wpG','wpP'])if($(id))$(id).style.display='none';if(G.beacon){G.beacon.visible=false;G.pinB.visible=false}}vfxTick();
 G.dtL=dt;WD.areaA=A;focusStep(dt);if(G.dof)G.dof.tick(dt);moodStep(dt);if(WD.reg==='city')CTY.frame(dt);else if(WD.reg==='world')WORLD.frame(dt);if(G.post)sunStep();WMIR.step();if(QUALITY[G.q].std)wxStep();if(G.post)G.post.before();G.revZOn=G.revZ;/* everything is where it is for the whole of this frame: work that out once, not once a pass */G.scene.updateMatrixWorld();G.scene.matrixWorldAutoUpdate=false;try{if(G.composer)G.composer.render(dt);else r.render(G.scene,cam)}finally{G.scene.matrixWorldAutoUpdate=true;G.revZOn=false;if(G.post)G.post.after()}
}
/* the story goal, in the world: a faint column of light over a place, or a small turning marker over a person. It fades
   as you arrive. A second, plain marker shows your own map pin. On screen, a small tag tracks whichever matters,
   and slides to the edge of the screen with an arrow when it's behind you or out of view. */
function goalTarget(){const o=S&&WD.active&&typeof objective==='function'?objective():null;if(o&&o.reg)return Object.assign({kind:'goal'},o);return null}
function pinTarget(){const w=S&&S.wp;return w&&w.reg===WD.reg?{kind:'pin',reg:w.reg,x:w.x,z:w.z,y:w.y||0,t:'Your pin'}:null}
function mkBeacon(col){const T=G.T,g=new T.Group();
 const cv=document.createElement('canvas');cv.width=8;cv.height=128;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.75,'rgba(255,255,255,.22)');gr.addColorStop(1,'rgba(255,255,255,.45)');x.fillStyle=gr;x.fillRect(0,0,8,128);
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
 const colM=new T.Mesh(new T.CylinderGeometry(.22,.22,5,16,1,true),new T.MeshBasicMaterial({map:tx,color:col,transparent:true,depthWrite:false,...glowBlend(),side:T.DoubleSide,fog:false}));colM.position.y=2.5;colM.userData.noAO=1;
 const gem=new T.Mesh(new T.OctahedronGeometry(.13),new T.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,fog:false}));gem.scale.y=1.5;gem.userData.noAO=1;
 const ring=new T.Mesh(new T.RingGeometry(.34,.4,40),new T.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,...glowBlend(),side:T.DoubleSide,fog:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.04;ring.userData.noAO=1;
 g.add(colM,gem,ring);g.userData={col:colM,gem,ring};G.scene.add(g);return g}
function placeBeacon(b,o,person){if(!o||o.reg!==WD.reg||Math.abs((o.y||0)-WD.y)>2.6){b.visible=false;return 0}
 const d=Math.hypot(o.x-WD.x,o.z-WD.z),k=clamp((d-1.6)/5,0,1);if(k<=0){b.visible=false;return 0}
 b.visible=true;b.position.set(o.x,o.y||0,o.z);const t=performance.now()/1000,u=b.userData;
 u.col.visible=!person;u.ring.visible=!person;u.gem.position.y=person?2.25+Math.sin(t*2)*.05:1.9+Math.sin(t*2)*.1;u.gem.rotation.y=t*1.6;
 u.gem.material.opacity=.85*k;u.col.material.opacity=.5*k;u.ring.material.opacity=(.35+.2*Math.sin(t*3))*k;return d}
function updBeacon(){
 if(!G.beacon){G.beacon=mkBeacon(0x8affc1);G.pinB=mkBeacon(0xffd166)}
 const o=goalTarget(),b0=beatStep(curBeat()),person=!!(b0&&b0.who)||(o&&WCH.some(c=>c.on&&c.reg===o.reg&&Math.hypot(c.x-o.x,c.z-o.z)<.6));
 const dg=placeBeacon(G.beacon,o,person);
 const pn=pinTarget();if(pn&&Math.hypot(pn.x-WD.x,pn.z-WD.z)<2.5&&Math.abs(pn.y-WD.y)<2.6){S.wp=null;toast('Reached your pin','var(--butter)')}
 placeBeacon(G.pinB,pinTarget(),false);
 hudMark('wpG',o,'#8affc1',person?2.4:1.6);hudMark('wpP',pinTarget(),'#ffd166',1.4);
}
/* the on-screen tag: projected into view, or an arrow on the edge pointing the way */
function hudMark(id,o,col,h){let el=$(id);if(!el){el=document.createElement('div');el.id=id;el.className='wpmark';el.style.setProperty('--c',col);el.innerHTML='<i></i><span></span>';$('world').appendChild(el)}
 if(!o||!o.reg||!WD.active||(o.far&&o.reg!==WD.reg)){el.style.display='none';return}
 if(o.reg!==WD.reg){el.style.display='none';return}
 const T=G.T,v=new T.Vector3(o.x,(o.y||0)+h,o.z);v.project(G.cam);const W=innerWidth,H=innerHeight;
 const behind=v.z>1;let x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*H;const m=28,on=!behind&&x>m&&x<W-m&&y>m+40&&y<H-m;
 const d=Math.hypot(o.x-WD.x,o.z-WD.z),dy=(o.y||0)-WD.y;
 if(d<2.2&&Math.abs(dy)<2){el.style.display='none';return}
 el.style.display='flex';el.classList.toggle('edge',!on);
 if(!on){let dx=x-W/2,dz=y-H/2;if(behind){dx=-dx;dz=-dz;if(Math.abs(dz)<1)dz=H}const s=Math.min((W/2-m)/Math.abs(dx||1e-6),(H/2-m-30)/Math.abs(dz||1e-6));x=W/2+dx*s;y=H/2+dz*s;el.querySelector('i').style.transform=`rotate(${Math.atan2(dz,dx)}rad)`}
 else el.querySelector('i').style.transform='';
 el.style.transform=`translate(${x|0}px,${y|0}px)`;
 el.querySelector('span').textContent=(Math.abs(dy)>2.6?(dy>0?'▲ ':'▼ '):'')+Math.round(Math.hypot(d,dy))+' m';
}
/* Everybody stands facing one way and keeps to it: across the counter if they're behind one, otherwise out into the room,
   towards where people come in. Walk round behind them and it's their back you see; nobody turns to follow you.
   what's in the way at (x, z): 0 nothing, 1 something about waist height (a counter, a table), 2 a wall */
function inWay(reg,x,z,y){const H=G.regions[reg].hash,L=H[Math.floor(x/4)+','+Math.floor(z/4)];let k=0;if(L)for(const q of L)if(x+.08>q[0]&&x-.08<q[2]&&z+.08>q[1]&&z-.08<q[3]&&q[5]>y+.4&&q[4]<y+1.7){if(q[5]>y+1.5)return 2;k=1}return k}
function faceDir(c){const k=c.reg+c.x+','+c.z;if(c.fk===k)return c.fw;c.fk=k;c.fw=0;try{const y=c.y||0,N=16,op=[],ct=[],a=areaAt(c.reg,c.x,c.z,y),sp=a&&AREAS[a].sp,sx=sp?sp[0]-c.x:0,sz=sp?sp[1]-c.z:0,sl=Math.hypot(sx,sz);
  for(let i=0;i<N;i++){const t=i/N*Math.PI*2;let r=.35;ct[i]=0;for(;r<8;r+=.25){const w=inWay(c.reg,c.x+Math.sin(t)*r,c.z+Math.cos(t)*r,y);if(w===2)break;if(w===1&&r<1.300)ct[i]=1}op[i]=r}
  let bs=-9;for(let i=0;i<N;i++){const t=i/N*Math.PI*2,q=(op[i]*2+op[(i+1)%N]+op[(i+N-1)%N])/4,s=Math.min(q,7)*.6+(ct[i]&&op[i]>2?2.200+.8*(ct[(i+1)%N]+ct[(i+N-1)%N]):0)+(sl>1.200?1.600*(Math.sin(t)*sx+Math.cos(t)*sz)/sl:0);if(s>bs){bs=s;c.fw=t}}}catch(e){}return c.fw}
/* is the player round the back of someone facing fw? (bk: they were a moment ago, so it doesn't flicker on the line) */
const behindOf=(x,z,fw,bk)=>{const dx=WD.x-x,dz=WD.z-z;return(dx*Math.sin(fw)+dz*Math.cos(fw))/(Math.hypot(dx,dz)||.01)<(bk?-.08:-.2)};
const npcSVG=(n,b)=>n.role==='cop'?copSVG(n.sv,b):crowdSVG(n.sv,n.role,b);
/* While somebody is talking to you, their picture is the person. Nobody's figure in the room stands behind it: not theirs,
   and not anybody else's who happens to be right in front of you */
const TALK={seen:0,ids:new Set()};
function talkClear(){return TALK.seen>0}
const inFront=(x,z,y)=>{const dx=x-WD.x,dz=z-WD.z,d=Math.hypot(dx,dz);return d<3.2&&Math.abs((y||0)-WD.y)<2&&-Math.sin(WD.yaw)*dx-Math.cos(WD.yaw)*dz>d*.3};
function updSprites(dt){
 const T=G.T,tt=performance.now()/1000,yaw=TT.on||WD.cut&&cutOn()?WD.cutYaw:WD.yaw;
 G.newsT=(G.newsT||0)-dt;if(G.newsT<=0||!G.news){G.newsT=.25;G.news=!TT.on&&S&&S.ch>0?new Set(newScenes().map(n=>n.id)):new Set()}
 const pid=document.body.classList.contains('talking')&&!(WD.cut&&cutOn())&&$('vn').classList.contains('haspor')&&$('por').dataset.id;
 if(!document.body.classList.contains('talking')||WD.cut&&cutOn()){if(TALK.seen){TALK.seen=0;TALK.ids.clear()}}else if(pid){TALK.seen=1;TALK.ids.add(pid)}
 for(const c of WCH){
  // whoever has stepped up to talk is in the portrait, not standing behind it as well
  const vis=TT.on?!!TT.cast[c.id]:c.reg===WD.reg&&!(S&&S.hz)&&!(TALK.seen&&(TALK.ids.has(lookOf(c.id))||TALK.ids.has(c.id)||inFront(c.x,c.z,c.y)))&&mine3(c)&&c.when();
  if(!c.obj){if(!vis)continue;c.obj=cutout(null,SPW,SPM);G.scene.add(c.obj);c.mark=markObj();G.scene.add(c.mark)}
  c.obj.visible=vis;c.mark.visible=false;if(!vis)continue;
  const sk=charSVGKey(c),ex=!TT.on&&WD.cut&&WD.cut.x&&WD.cut.x[c.id]||'n',fr=TT.on||WD.cut||c.sit||artOf(sk),bs=c.bk=!fr&&behindOf(c.x,c.z,faceDir(c),c.bk),key=bs?sk+':back':artOf(sk)||ex==='n'?sk:sk+':'+ex,t=c.objKey===key?null:artOf(sk)?artTex('a:'+sk,artOf(sk)):spriteTex('c:'+key,()=>fullSVG(sk,ex,0,bs));
  // (the other side is drawn before you get there)
  if(!fr&&!c.bkL&&Math.abs(c.x-WD.x)+Math.abs(c.z-WD.z)<16){c.bkL=1;spriteTex('c:'+sk+':back',()=>fullSVG(sk,'n',0,1))}
  // (a new face waits until it's drawn, so nobody blinks out for a frame)
  if(t&&(t.rdy||!c.objKey||c.objKey.split(':')[0]!==sk)){c.objKey=key;const bd=c.obj.userData.body,b=bd.material;b.map=t;b.emissiveMap=t;b.needsUpdate=true;if(bd.customDistanceMaterial){bd.customDistanceMaterial.map=t;bd.customDistanceMaterial.needsUpdate=true}}
  if(TT.on){const m=TT.cast[c.id];c.obj.position.set(m[0],m[2]||0,m[1]);c.obj.rotation.y=yaw;litSprite(c.obj,WD.reg,m[0],(m[2]||0)+1.2,m[1],tt,CHAR_MIN);continue}
  // sitting down (a seat on the train): the same figure, lowered so the floor hides the legs
  const sy=(c.y||0)-(c.sit&&!WD.cut?.5:0);c.obj.position.set(c.x,sy,c.z);c.obj.rotation.y=yaw;litSprite(c.obj,WD.reg,c.x,(c.y||0)+1.2,c.z,tt,CHAR_MIN);
  const body=c.obj.userData.body;body.scale.y=1+Math.sin(tt*1.7+c.x)*.007;body.scale.x=1-Math.sin(tt*1.7+c.x)*.004;
  if(!c.sit&&(G.news.has(c.id)||storyMark(c))){c.mark.visible=true;c.mark.position.set(c.x,sy+1.65*PSC*hScale(sk)+.4+Math.sin(tt*3)*.06,c.z)}
 }
 settle(WD.reg);
 for(const n of WD.npcs){
  if(n.hzKeep===undefined)n.hzKeep=(parseInt(String(n.id).replace(/\D/g,''))||0)%7===3;
  const vis=n.reg===WD.reg&&!n.out&&Math.abs(n.x-WD.x)+Math.abs(n.z-WD.z)<90&&(!(S&&S.hz)||n.hzKeep)&&(!(S&&S.city)||n.inn||!INN.night)&&!(TALK.seen&&!n.ag&&inFront(n.x,n.z,n.y));
  if(!n.obj){if(!vis)continue;n.sv=n.role&&n.role!=='cop'&&!n.ex?7+(n.v*5+n.x*3|0)%29&31:n.v;n.obj=cutout(spriteTex('anon'+n.sv+(n.role||''),()=>npcSVG(n),340,960),SPW,SPM);G.scene.add(n.obj)}
  n.obj.visible=vis;if(!vis)continue;
  const moving=n.ag?n.ag.sp>.1:!n.still&&n.wait<=0;if(n.ag&&n.ag.off){n.obj.visible=false;continue}
  // they face the way they're walking, and stay facing that way when they stop. (Except in the dark: then they all face you)
  if(n.ag)n.fw=n.ag.yaw;else if(n.still||n.fw===undefined)n.fw=faceDir(n);if(moving&&Math.hypot(n.tx-n.x,n.tz-n.z)>.25)n.fw=Math.atan2(n.tx-n.x,n.tz-n.z);
  const nb=!(S&&S.hz)&&!TT.on&&!(WD.cut&&cutOn())&&behindOf(n.x,n.z,n.fw,n.bk);
  if(nb!==!!n.bk){const nt=spriteTex('anon'+n.sv+(n.role||'')+(nb?':b':''),()=>npcSVG(n,nb?1:0),340,960);if(nt.rdy||!nb){n.bk=nb;const m=n.obj.userData.body.material;m.map=nt;m.emissiveMap=nt;const cd=n.obj.userData.body.customDistanceMaterial;if(cd)cd.map=nt}}
const ph=tt*6.5+n.hx;
  n.obj.position.set(n.x,n.y,n.z);n.obj.rotation.y=yaw;litSprite(n.obj,WD.reg,n.x,n.y+1.2,n.z,tt);const b=n.obj.userData.body;b.material.color.setRGB(...(S&&S.hz?[.1,.08,.09]:[1,1,1]));
  b.position.y=moving?Math.abs(Math.sin(ph))*.035:0;b.rotation.z=moving?Math.sin(ph)*.025:Math.sin(tt*.8+n.hx)*.008;
 }
 for(const d of DYN){const vis=!TT.on&&d.reg===WD.reg&&d.when()&&d.spr;
  if(!d.obj){if(!vis)continue;d.obj=cutout(tapeTex(),1.3,2.4,{noShadow:1,glow:.3});G.scene.add(d.obj)}
  d.obj.visible=!!vis;if(vis){d.obj.position.set(d.spr[0],d.spr[2],d.spr[1]);d.obj.rotation.y=yaw}}
 for(const g of GATES){const vis=!TT.on&&g.reg===WD.reg&&mine3(g)&&!g.open();if(!g.obj){if(!vis)continue;g.obj=gateObj(g);G.scene.add(g.obj)}g.obj.visible=vis}
}
/* with baked lighting there are no realtime lights: a cut-out's glow is set from the lights around it instead */
const _pr={r:0,g:0,b:0};
/* the cast (min>0) never drops below a floor of brightness: you should always be able to see who you're talking to,
   even in the dark corner of a station platform. The tint of the place survives, it's only lifted */
const CHAR_MIN=.34;
function litSprite(o,reg,x,y,z,tt,min){const u=o.userData;const m=u.body.material;
 if(!G.baked){if(min&&!u.minSet){u.minSet=1;m.emissive.setRGB(min*.55,min*.55,min*.6);m.emissiveIntensity=1}return}
 if(u.lt!==undefined&&tt-u.lt<.25&&Math.abs(u.lx-x)+Math.abs(u.lz-z)<.3)return;u.lt=tt;u.lx=x;u.lz=z;
 probeAt(reg,x,y,z,_pr);const k=1/Math.PI;let r=.05+_pr.r*k,g=.05+_pr.g*k,b=.06+_pr.b*k;
 if(min){const l=.2126*r+.7152*g+.0722*b;if(l<min){const f=min/Math.max(l,.001),w=Math.min(1,(min-l)/min);
  // scale the place's colour up, mixed towards neutral where it's nearly black (so it can't go deep blue or red)
  r=r*f*(1-w*.6)+min*w*.6;g=g*f*(1-w*.6)+min*w*.6;b=b*f*(1-w*.6)+min*1.05*w*.6}}
 const mx=Math.max(r,g,b);if(mx>.62){const f=(.62+(mx-.62)*.25)/mx;r*=f;g*=f;b*=f}
 m.emissive.setRGB(r,g,b);m.emissiveIntensity=1;cutRim(o,reg,x,y,z,r,g,b)}
/* gate visuals: velvet rope on chrome posts, or a closed door with a card reader */
function gateObj(g){
 const T=G.T,grp=new T.Group();G.gm=G.gm||{post:new T.MeshStandardMaterial({color:0xc8ccd6,metalness:.9,roughness:.25}),rope:new T.MeshStandardMaterial({color:0x8a1e3a,roughness:.7}),door:new T.MeshStandardMaterial({map:soloTex('door'),roughness:.6}),red:new T.MeshBasicMaterial({color:new T.Color(3,.4,.5)})};
 const dx=g.x1-g.x0,dz=g.z1-g.z0,L=Math.hypot(dx,dz)||.01,ang=Math.atan2(dz,dx);
 if(g.kind==='rope'){const n=Math.max(1,Math.round(L/2.4));
  for(let i=0;i<=n;i++){const t=i/n,p=new T.Mesh(new T.CylinderGeometry(.045,.06,1,10),G.gm.post);p.position.set(g.x0+dx*t,g.y+.5,g.z0+dz*t);grp.add(p);const b=new T.Mesh(new T.CylinderGeometry(.16,.18,.04,14),G.gm.post);b.position.set(p.position.x,g.y+.02,p.position.z);grp.add(b)}
  for(let i=0;i<n;i++){const t=(i+.5)/n,seg=L/n,r=new T.Mesh(new T.BoxGeometry(seg,.05,.05),G.gm.rope);r.position.set(g.x0+dx*t,g.y+.86,g.z0+dz*t);r.rotation.y=-ang;grp.add(r)}}
 else if(g.kind==='glass'){
  // a pair of glass doors in chrome frames with push bars, sized to the doorway (the revolving door has its own drum)
  if(g.label==='Revolving door')return grp;
  const f=fitGate(g);let w=L,h=2.6,cx=(g.x0+g.x1)/2,cz=(g.z0+g.z1)/2,y=g.y,a=-ang;if(f){w=f.w-.02;h=f.h-.01;cx=f.cx;cz=f.cz;y=f.y;a=f.o==='h'?0:-Math.PI/2}
  G.gm.glass=G.gm.glass||new T.MeshStandardMaterial({color:0x9fb8c8,transparent:true,opacity:.28,roughness:.05,metalness:.2,depthWrite:false});
  const fr=(bw,bh,px,py)=>{const m=new T.Mesh(new T.BoxGeometry(bw,bh,.06),G.gm.post);m.position.set(px,py,0);return m},leaf=new T.Group();leaf.position.set(cx,y,cz);leaf.rotation.y=a;
  for(const s of[-1,1]){const lx=s*w/4,lw=w/2-.02;leaf.add(fr(.06,h,lx-lw/2+.03,h/2),fr(.06,h,lx+lw/2-.03,h/2),fr(lw,.06,lx,h-.03),fr(lw,.12,lx,.06));
   const gl=new T.Mesh(new T.BoxGeometry(lw-.1,h-.16,.02),G.gm.glass);gl.position.set(lx,h/2+.03,0);leaf.add(gl);const bar=fr(lw*.6,.05,lx,1.05);bar.position.z=.06;leaf.add(bar)}
  grp.add(leaf)}
 else{const f=fitGate(g);let w=L,h=g.kind==='card'||g.label==='The bar'?2.6:2.4,cx=(g.x0+g.x1)/2,cz=(g.z0+g.z1)/2,y=g.y,a=-ang;
  if(f){w=f.w-.02;h=f.h-.01;cx=f.cx;cz=f.cz;y=f.y;a=f.o==='h'?0:-Math.PI/2}
  const q=g.g||{};if(q.glass){G.gm.glass=G.gm.glass||new T.MeshStandardMaterial({color:0x9fb8c8,transparent:true,opacity:.28,roughness:.05,metalness:.2,depthWrite:false})}
  const pm=q.glass?G.gm.glass:q.col?(G.gm['c'+q.col]=G.gm['c'+q.col]||new T.MeshStandardMaterial({color:q.col,roughness:.42})):G.gm.door,d=new T.Mesh(new T.BoxGeometry(w,h,q.glass?.03:.06),pm);d.position.set(cx,y+h/2,cz);d.rotation.y=a;grp.add(d);
  if(q.col||q.glass){const add=(bw,bh,bd,px,py,m)=>{const b=new T.Mesh(new T.BoxGeometry(bw,bh,bd),m);b.position.set(cx,y+py,cz);b.rotation.y=a;b.translateX(px);grp.add(b)};if(q.glass)for(const[bw,bh,px,py]of[[.07,h,-w/2+.035,h/2],[.07,h,w/2-.035,h/2],[w,.07,0,h-.035],[w,.16,0,.08]])add(bw,bh,.06,px,py,G.gm.post);else{add(.26,.62,.075,0,h*.68,G.gm.glass||(G.gm.glass=new T.MeshStandardMaterial({color:0x9fb8c8,transparent:true,opacity:.28,roughness:.05,metalness:.2,depthWrite:false})));add(w-.04,.24,.068,0,.14,G.gm.post)}add(.16,.03,.16,w/2-.14,1.02,G.gm.post)}
  if(g.kind==='card'){const r=new T.Mesh(new T.BoxGeometry(.12,.18,.14),G.gm.red);r.position.set(cx,y+1.25,cz);r.rotation.y=a;r.translateX(w/2+.22);grp.add(r)}}
 return grp}
/* find the doorway a gate stands in (from the level's door list) so the door fills it exactly, centred in the wall */
function fitGate(g){
 const L=DOORS[g.reg]||[],hz=Math.abs(g.z1-g.z0)<.05,o=hz?'h':'v',at=hz?g.z0:g.x0,c0=hz?Math.min(g.x0,g.x1):Math.min(g.z0,g.z1),c1=hz?Math.max(g.x0,g.x1):Math.max(g.z0,g.z1);
 let best=null,bs=1e9;for(const d of L){if(d.o!==o||Math.abs(d.at-at)>1.2||Math.abs(d.y-g.y)>.6)continue;if(d.c<c0-.6||d.c>c1+.6)continue;const sc=Math.abs(d.at-at)+Math.abs(d.c-(c0+c1)/2);if(sc<bs){bs=sc;best=d}}
 if(!best)return null;const d=best,H=G.regions[g.reg].hash,yy=d.y+1;
 const solid=(x,z)=>{for(const q of H[Math.floor(x/4)+','+Math.floor(z/4)]||[])if(x>q[0]&&x<q[2]&&z>q[1]&&z<q[3]&&yy>q[4]&&yy<q[5])return true;return false};
 const j=d.c-d.w/2-.05,side=o==='h'?(solid(j,d.at+.1)?1:solid(j,d.at-.1)?-1:0):(solid(d.at+.1,j)?1:solid(d.at-.1,j)?-1:0);
 const p=d.at+side*.1;return{o,w:d.w,h:d.h,y:d.y,cx:o==='h'?d.c:p,cz:o==='h'?p:d.c};
}
function tapeTex(){if(G.tape)return G.tape;const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');for(let i=0;i<3;i++){x.save();x.translate(64,70+i*50);x.rotate(i%2?.18:-.18);x.fillStyle='#ffd166';x.fillRect(-64,-12,128,24);x.fillStyle='#1b1026';x.font='bold 15px sans-serif';x.textAlign='center';x.fillText('STAFF ONLY',0,6);x.restore()}const t=new G.T.CanvasTexture(c);t.colorSpace=G.T.SRGBColorSpace;return G.tape=t}
/* ---------- maps ---------- */
function levelOf(reg,y){const L=LEVELS[reg]||[[0,'']];let b=L[0][0];for(const l of L)if(l[0]<=y+1.2)b=l[0];return b}
/* the static part of the minimap (rooms + walls) is drawn once per region/level and blitted */
const MAPC={};
function mapLayer(reg,lv,sc){
 const k=reg+'|'+lv+'|'+sc;if(MAPC[k])return MAPC[k];
 const rs=(MAPR[reg]||[]).filter(r=>Math.abs(r.y-lv)<.6||(r.n==='Stairs'||r.n==='Stairwell'));
 let a=1e9,b=1e9,cc=-1e9,d=-1e9;for(const r of rs){a=Math.min(a,r.x0);b=Math.min(b,r.z0);cc=Math.max(cc,r.x1);d=Math.max(d,r.z1)}a-=4;b-=4;cc+=4;d+=4;
 const c=document.createElement('canvas');c.width=Math.ceil((cc-a)*sc);c.height=Math.ceil((d-b)*sc);const x=c.getContext('2d');
 const X=v=>(v-a)*sc,Z=v=>(v-b)*sc;
 for(const r of rs){x.fillStyle=r.c;x.fillRect(X(r.x0),Z(r.z0),(r.x1-r.x0)*sc,(r.z1-r.z0)*sc)}
 x.strokeStyle='#f6eefc';x.lineWidth=sc*.55;x.lineCap='round';x.beginPath();for(const w of G.walls[reg]||[]){if(w[4]>lv+1.2||w[5]<lv+1.2)continue;x.moveTo(X(w[0]),Z(w[1]));x.lineTo(X(w[2]),Z(w[3]))}x.stroke();
 return MAPC[k]={c,x0:a,z0:b};
}
/* a floor's dark colour in the world becomes a pastel of the same hue on the paper map */
const PASTEL={};
function pastel(c){if(PASTEL[c])return PASTEL[c];const m=/^#?(..)(..)(..)/.exec(c)||[0,'3a','2a','4a'],[r,g,b]=m.slice(1,4).map(v=>parseInt(v,16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;
 if(d/(mx||1)<.1)return PASTEL[c]='#ddd3f2';let h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return PASTEL[c]=`hsl(${Math.round(h*60)} 58% 81%)`}
/* someone's head, as a picture the map can draw (made once, and the map redraws when it's ready) */
const MFACE={};
function mapFace(id){let f=MFACE[id];if(!f){f=MFACE[id]=new Image();f.onload=()=>{f.ok=1;clearTimeout(MFACE.$t);MFACE.$t=setTimeout(()=>{if($('bmap'))paintMap()},30)};f.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(head(lookOf(id),'n').replace('>','><style>.ec,.mt{display:none}</style>').replace('<svg ','<svg width="140" height="158" '))}return f.ok?f:null}
const mapHeart=(x,cx,cy,k,f)=>{x.save();x.translate(cx,cy);x.scale(k,k);x.beginPath();x.moveTo(0,26);x.bezierCurveTo(-22,10,-32,-2,-32,-15);x.bezierCurveTo(-32,-26,-24,-33,-15,-33);x.bezierCurveTo(-8,-33,-3,-29,0,-23);x.bezierCurveTo(3,-29,8,-33,15,-33);x.bezierCurveTo(24,-33,32,-26,32,-15);x.bezierCurveTo(32,-2,22,10,0,26);x.closePath();x.fillStyle=f;x.strokeStyle='#fbf7ff';x.lineWidth=14;x.stroke();x.fill();x.restore()};
function drawMapCanvas(c,reg,o){if(cityOn()&&o&&o.mini)return PLAY.mini(c,o);
 const x=c.getContext('2d'),Wd=c.width,Hd=c.height;x.clearRect(0,0,Wd,Hd);
 const u=o.mini?Wd/132:clamp(Wd/900,1,2.2),INK='#1d1138',PAPER='#fbf7ff';
 const lv=o.level!==undefined?o.level:levelOf(reg,WD.y);
 const rs=(MAPR[reg]||[]).filter(r=>Math.abs(r.y-lv)<.6||(r.n==='Stairs'||r.n==='Stairwell'));
 let sc,ox,oz;
 if(o.mini){sc=o.sc*u;ox=WD.x;oz=WD.z}else{sc=o.view.sc;ox=o.view.ox;oz=o.view.oz}
 const X=v=>Wd/2+(v-ox)*sc,Z=v=>Hd/2+(v-oz)*sc,rr=(r,g)=>[X(r.x0)-g,Z(r.z0)-g,(r.x1-r.x0)*sc+g*2,(r.z1-r.z0)*sc+g*2];
 if(o.mini){x.fillStyle='#1d1138d9';x.fillRect(0,0,Wd,Hd);const L=mapLayer(reg,lv,sc);x.drawImage(L.c,X(L.x0),Z(L.z0))}
 else{
  const here=Object.values(AREAS).filter(A=>A.reg===reg&&!A.hide&&levelOf(reg,A.sp[3]||0)===lv&&!(A.sub&&!(S.visited&&S.visited[A.k]))),seen=A=>S.visited&&S.visited[A.k];
  // outside: just a lighter patch of ground
  for(const A of here)if(A.out){x.fillStyle=A.k===o.view.sel?'#ffd16680':seen(A)?'#8f7fc059':'#8f7fc02e';x.beginPath();x.roundRect(X(A.r[0]),Z(A.r[1]),(A.r[2]-A.r[0])*sc,(A.r[3]-A.r[1])*sc,10*u);x.fill()}
  // the whole floor is one big die-cut sticker: shadow, white edge, pastel rooms, ink walls
  const e=6*u;x.fillStyle='#0d062299';for(const r of rs){const q=rr(r,e);x.fillRect(q[0],q[1]+5*u,q[2],q[3])}
  x.fillStyle=PAPER;for(const r of rs){const q=rr(r,e);x.beginPath();x.roundRect(q[0],q[1],q[2],q[3],e);x.fill()}
  for(const r of rs){x.fillStyle=pastel(r.c);x.fillRect(...rr(r,.5))}
  // places you haven't been to yet stay in shadow
  x.fillStyle='#3a2a72b8';for(const A of here)if(!seen(A)&&!A.out){x.fillRect(X(A.r[0]),Z(A.r[1]),(A.r[2]-A.r[0])*sc,(A.r[3]-A.r[1])*sc)}
  const SA=here.find(A=>A.k===o.view.sel);if(SA&&!SA.out){x.fillStyle='#ffd166';x.fillRect(X(SA.r[0]),Z(SA.r[1]),(SA.r[2]-SA.r[0])*sc,(SA.r[3]-SA.r[1])*sc)}
  x.strokeStyle=INK;x.lineWidth=clamp(sc*.42,1.2,5*u);x.lineCap='round';x.beginPath();for(const w of G.walls[reg]||[]){if(w[4]>lv+1.2||w[5]<lv+1.2)continue;x.moveTo(X(w[0]),Z(w[1]));x.lineTo(X(w[2]),Z(w[3]))}x.stroke();
  if(o.labels){x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
   for(const A of here){const w=(A.r[2]-A.r[0])*sc,h=(A.r[3]-A.r[1])*sc,sn=seen(A),sel=A===SA;if(!sn&&!sel)continue;
    let f=Math.min(17*u,h*.42,w*.24);if(sel)f=Math.max(f,13*u);if(f<8.5*u)continue;f=Math.round(f);
    x.font=`800 ${f}px Anybody, sans-serif`;try{x.fontStretch='condensed'}catch(_){}
    let L=[A.n];if(x.measureText(A.n).width>w*.94){const W=A.n.split(' ');if(W.length>1){let bi=1,bv=1e9;for(let i=1;i<W.length;i++){const v=Math.max(x.measureText(W.slice(0,i).join(' ')).width,x.measureText(W.slice(i).join(' ')).width);if(v<bv){bv=v;bi=i}}L=[W.slice(0,bi).join(' '),W.slice(bi).join(' ')]}}
    if(!sel&&(Math.max(...L.map(t=>x.measureText(t).width))>w*.98||L.length*f>h))continue;
    const cx=X((A.r[0]+A.r[2])/2),cz=Z((A.r[1]+A.r[3])/2);x.fillStyle=A.out&&!sel?PAPER:INK;x.strokeStyle=sel?'#ffd166':A.out?'#1d1138b0':'#fbf7ffb0';x.lineWidth=f*.26;L.forEach((t,i)=>{const y=cz+(i-(L.length-1)/2)*f*.98;x.strokeText(t,cx,y);x.fillText(t,cx,y)})}
   x.textBaseline='alphabetic';try{x.fontStretch='normal'}catch(_){}}}
 const news=S.ch>0?newScenes():[];
 const onLv=y=>levelOf(reg,y||0)===lv,edge=(px,pz)=>{if(!o.mini)return[px,pz];const cx=Wd/2,cz=Hd/2,dx=px-cx,dz=pz-cz,m=Math.hypot(dx,dz),l=Wd/2-11*u;return m>l?[cx+dx/m*l,cz+dz/m*l]:[px,pz]};
 // up or down from here: a little arrowhead over the mark
 const tick=(px,pz,up,col)=>{const d=up?-1:1;x.fillStyle=col;x.strokeStyle=INK;x.lineWidth=2.4*u;x.lineJoin='round';x.beginPath();x.moveTo(px,pz+4.500*u*d);x.lineTo(px+5*u,pz-3*u*d);x.lineTo(px-5*u,pz-3*u*d);x.closePath();x.stroke();x.fill()};
 for(const c of visibleChars()){if(c.reg!==reg||!onLv(c.y))continue;const nw=news.some(n=>n.id===c.id),px=X(c.x),pz=Z(c.z),col=CH[c.id].col||'#fff';
  if(o.mini){x.fillStyle=nw?'#ffd166':col;x.beginPath();x.arc(px,pz,(nw?4:2.6)*u,0,7);x.fill();if(nw){x.strokeStyle=INK;x.lineWidth=1.5*u;x.stroke()}continue}
  const F=met(c.id)?mapFace(c.id):null,R=(F?17:7)*u;
  x.fillStyle='#1d113866';x.beginPath();x.arc(px,pz+2.5*u,R+2.5*u,0,7);x.fill();x.fillStyle=PAPER;x.beginPath();x.arc(px,pz,R+2.5*u,0,7);x.fill();x.fillStyle=col;x.beginPath();x.arc(px,pz,R,0,7);x.fill();
  if(F){x.save();x.beginPath();x.arc(px,pz,R,0,7);x.clip();x.drawImage(F,px-R*1.02,pz-R*.95,R*2.04,R*2.3);x.restore()}
  if(nw)mapHeart(x,px+R*.85,pz-R*.8,.24*u,'#ff5d73')}
 if(o.mini)for(const n of WD.npcs)if(n.reg===reg&&onLv(n.y)){x.fillStyle='#bba8cf88';x.fillRect(X(n.x)-u,Z(n.z)-u,2*u,2*u)}
 const ob=objective();
 if(ob&&ob.reg===reg){const[px,pz]=edge(X(ob.x),Z(ob.z)),R=(o.mini?6:13)*u;if(!o.mini){x.fillStyle='#7df0b84d';x.beginPath();x.arc(px,pz,R*1.7,0,7);x.fill()}star(x,px,pz,R);if(!onLv(ob.y))tick(px,pz-R-6*u,ob.y>lv,'#7df0b8')}
 if(S.wp&&S.wp.reg===reg){const[px,pz]=edge(X(S.wp.x),Z(S.wp.z)),R=(o.mini?5:10)*u;x.fillStyle='#ffd166';x.strokeStyle=INK;x.lineWidth=(o.mini?1.2:2.2)*u;x.beginPath();x.moveTo(px,pz);x.bezierCurveTo(px-R*.4,pz-R*.7,px-R,pz-R,px-R,pz-R*1.7);x.arc(px,pz-R*1.7,R,Math.PI,0);x.bezierCurveTo(px+R,pz-R,px+R*.4,pz-R*.7,px,pz);x.closePath();x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(px,pz-R*1.7,R*.36,0,7);x.fill();if(levelOf(reg,S.wp.y||0)!==lv)tick(px,pz-R*2.7-6*u,(S.wp.y||0)>lv,'#ffd166')}
 if(reg===WD.reg&&levelOf(reg,WD.y)===lv){const px=X(WD.x),pz=Z(WD.z),k=o.mini?1:1.9;if(!o.mini){x.fillStyle='#ff5d7340';x.beginPath();x.arc(px,pz,24*u,0,7);x.fill()}x.save();x.translate(px,pz);x.scale(u*k,u*k);x.rotate(-WD.yaw);x.beginPath();x.moveTo(0,-8);x.lineTo(5.5,6);x.lineTo(0,3);x.lineTo(-5.5,6);x.closePath();x.lineJoin='round';if(!o.mini){x.strokeStyle=INK;x.lineWidth=4.4;x.stroke()}x.strokeStyle='#fff';x.lineWidth=o.mini?1.2:2.6;x.fillStyle='#ff5d73';x.stroke();x.fill();x.restore()}
 if(o.mini){x.fillStyle='#fbf7ff';x.font=`800 ${11*u}px Anybody, sans-serif`;x.textAlign='center';x.lineWidth=3*u;x.strokeStyle='#1d1138';x.strokeText('N',Wd/2,12*u);x.fillText('N',Wd/2,12*u)}
}
function star(x,cx,cy,r){x.fillStyle='#7df0b8';x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath();x.fill();x.strokeStyle='#1d1138';x.lineWidth=r*.22;x.stroke()}
/* ---------- main loop ---------- */
let mmT=0,icT=0,perfAcc=0,perfN=0,perfT=0;
function loop(t){
 requestAnimationFrame(loop);
 const dt=Math.min(.05,(t-(WD.t||t))/1000);WD.t=t;
 if(typeof audioTick==='function'){audioTick(dt);spaceTick(dt)}
 // the place you're in needs its lightmaps on the GPU (loaded from cache, or baked on a first visit)
 if(S&&S.inWorld&&G.ok&&G.baked){const R=G.regions[WD.reg];if(R&&!R.lmTex&&!R.lmSkip){if(!G.lmBusy)regionNeed(WD.reg,true);else lmUI(true,G.lmBusy,null,G.bakeP)}}
 vcShow(vcActive());
 // the title screen: the convention, on its own, through a slow camera
 if(TT.on&&G.ok&&$('title').classList.contains('on')){const R=G.regions.con;if(G.baking||$('pgx'))return;if(G.baked&&R&&!R.lmTex&&!R.lmSkip){$('tfade').classList.add('on');if(!G.lmBusy)titleNeed();return}
  if($('gl').style.display==='none')$('gl').style.display='block';G.skip=(G.skip||0)+1;if(!window.__nr)render(dt);if(typeof adaptRes==='function')adaptRes(dt);return}
 if(!S||!S.inWorld||S.ending){vcShow(vcActive());return}
 if(!G.ok||G.baking||WORLD.wait||$('gl').style.display==='none')return;
 if(typeof padTick==='function')padTick(dt);if(G.ready&&!S.city){sigTick(dt);sneakTick(dt);pickTick(dt)}const live=worldLive();if(S.city)PLAY.tick(dt,live);
 if((WD.reg==='world'||WD.reg==='city')&&WORLD.pre)WORLD.pre(dt);if(live)update(dt);else WD.slide=0;if(WG.on)wgTick(dt);
 if(S.hz&&typeof hzTick==='function')hzTick(dt,live);else if(typeof hauntTick==='function'&&!S.city)hauntTick(dt,live);
 // behind a menu the world is blurred: a few frames a second is plenty. Behind a conversation, where it's only out of focus, half
 const behind=!live&&!cutOn()&&($('vn').classList.contains('on')||$('ov').classList.contains('on'));
 const bk=G.dof&&!$('ov').classList.contains('on')?2:4;G.skip=(G.skip||0)+1;
 if(!window.__nr&&!(S.city&&DESK.on)&&(!behind||G.skip%bk===0||G.forceFrame)){G.forceFrame=false;render(behind?dt*bk:dt)}
 if(live){adaptRes(dt);}
 $('mini').style.display=S.unl.map&&!(S.city&&DESK.on)?'block':'none';
 vcShow(vcActive());
 $('lockHint').style.display=WD.noLock&&live&&!WD.touch?'block':'none';
 // after an Esc the mouse is free until the next key or click: the dot in the middle dims to say so, no prompt
 $('cross').classList.toggle('idle',live&&!WD.touch&&!WD.noLock&&!locked());
 // the key hints go once you've walked a little, and come back if you stand still for a while
 if(live){const mv=Math.abs(WD.vx||0)+Math.abs(WD.vz||0)>.4;if(mv){WD.walked=(WD.walked||0)+dt;WD.still=0}else WD.still=(WD.still||0)+dt;$('keys').classList.toggle('hide',(WD.walked||0)>3&&((WD.still||0)<25||(SETTINGS.hud||'quiet')!=='full'))}
 if(live){if(t-icT>66){icT=t;interactCheck()}if(t-mmT>90&&S.unl.map){mmT=t;drawMapCanvas($('mini'),WD.reg,{mini:1,sc:3})}}
}
/* drop render resolution when frames get slow, raise it again when there's headroom */
function adaptRes(dt){if(window.__noAdapt)return;perfAcc+=dt;perfN++;perfT+=dt;if(perfT<1.2)return;const avg=perfAcc/perfN;perfAcc=perfN=perfT=0;
 if(avg>1/42&&G.dprK>.6){G.dprK=Math.max(.6,G.dprK-.12)}else if(avg<1/57&&G.dprK<1){G.dprK=Math.min(1,G.dprK+.06)}}
function initWorld(cb){
 if(G.inited){if(cb){if(G.ready)cb();else{(G.waiters=G.waiters||[]).push(cb);loadUI(true)}}return G.ok}
 G.inited=true;G.waiters=cb?[cb]:[];
 try{
  if(!glInit($('gl')))return finishInit(),false;
  paintTextures();buildLevels();placeWorld();finishRegions();placeDevices();placeGuards();vfxBuild();
  setupInput();requestAnimationFrame(loop);
 }catch(e){console.error(e);G.ok=false;finishInit();return false}
 // lighting is baked per place, the first time you go there (and cached after): warm up the place the latest save is in
 G.baked=bakeOK();setQuality(G.q);finishInit();
 let pre=$('title').classList.contains('on')&&!window.__test?'con':'home';if(pre==='home')try{const a=readSlot('auto');if(a&&a.pos&&G.regions[a.pos[0]]&&(a.mapv||0)>=3)pre=a.pos[0];else if(a&&a.ch>=1)pre='con'}catch(e){}
 if(!/[?&]nopre\b/.test(location.search))setTimeout(()=>{if(!G.lmBusy&&!(S&&S.inWorld))regionNeed(pre,false)},50);
 return G.ok;
}
function finishInit(){G.ready=true;loadUI(false);const w=G.waiters||[];G.waiters=[];for(const f of w)f()}
function loadUI(on){const e=$('loading');if(e)e.classList.toggle('on',!!on&&!G.ready)}

