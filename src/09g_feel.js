/* ============ FEEL: the lens, the pad, the camera in your hand ============ */
/* ---- what's in focus: whoever is talking; the rest of the room goes soft behind them ---- */
function focusStep(dt){const B=document.body.classList,lens=!!G.dof;B.toggle('lens',lens);let F=null;
 const talk=B.contains('talking')&&!(WD.cut&&cutOn());
 if(SETTINGS.dof===false&&!SNAP.on)F=null;
 else if(SNAP.on)F=SNAP.f?{d:SNAP.d,far:SNAP.f,near:SNAP.f*.7}:null;
 else if(TT.on);
 else if(WG.on)F=WG.on.foc?WG.on.foc():null;
 else if(WD.cut&&cutOn()){const p=WD.cut.pose;if(p){const d=Math.hypot(p.eye[0]-p.at[0],p.eye[1]-p.at[1],p.eye[2]-p.at[2]);F=WD.cut.sub?{d,far:.6,near:.2}:{d,far:Math.min(.2,2.4/d),near:.08}}}
 else if(talk){const por=$('vn').classList.contains('haspor');F={d:por?1.3:2.2,far:por?.6:.34,near:0}}
 else if(WD.near&&WD.near.kind==='talk'&&worldLive()&&!(S&&S.hz)){const d=Math.hypot(WD.near.x-WD.x,WD.near.z-WD.z);if(d<3.2)F={d:Math.max(1,d),far:.15,near:0}}
 G.focus=F;WD.talkK=(WD.talkK||0)+((talk?1:0)-(WD.talkK||0))*Math.min(1,dt*3.2)}
/* leaning in to talk: a little closer, and never quite still */
function talkCam(cam){if(S&&S.city&&INN.low)cam.position.y-=INN.low;const k=WD.talkK||0;if(k<.004)return;const t=performance.now()/1000;cam.fov*=1-.085*k;cam.rotation.x+=(Math.sin(t*.43)*.0042+Math.sin(t*.91+1)*.0016)*k;cam.rotation.y+=(Math.sin(t*.31+2)*.0055)*k;cam.updateProjectionMatrix()}
/* ============ ON YOUR FEET ============
   Jump (Space), crouch (C or Ctrl: hold), slide (crouch while running), and climb onto anything up to chest height by
   jumping at it. Crouched you're 1.1 m tall and nearly silent: WD.noise is how far your last sound carried, in metres. */
function moveJump(){if(!worldLive()||WD.climb||typeof hzOn==='function'&&hzOn())return;WD.jumpQ=performance.now()}
function moveCrouch(on){WD.cro=on;if(on&&worldLive()&&WD.ground&&Math.hypot(WD.vx,WD.vz)>7&&!(WD.slideCd>0)&&!(typeof hzOn==='function'&&hzOn())){const v=Math.hypot(WD.vx,WD.vz);WD.slide=.72;WD.slideCd=1.1;WD.vx*=10.4/v;WD.vz*=10.4/v;swish(.5);WD.noise=7}}
function moveStep(dt,running){WD.noise=Math.max(0,(WD.noise||0)-dt*22);WD.slideCd=(WD.slideCd||0)-dt;if(WD.slide>0){WD.slide-=dt;if(Math.hypot(WD.vx,WD.vz)<2.6)WD.slide=0}
 const reg=WD.reg;if(WD.ground)WD.airT=0;else WD.airT=(WD.airT||0)+dt;
 // up again only where there's room to stand
 let low=!!(WD.cro||PAD.cro)||WD.slide>0;if(!low&&WD.hgt&&WD.hgt<1.7&&blockedAt(reg,WD.x,WD.z,WD.y,.28,1.75))low=true;WD.hgt=low?1.1:1.75;
 // a jump you asked for a moment early, or a moment after leaving the edge, still counts
 if(WD.jumpQ&&performance.now()-WD.jumpQ<140&&(WD.ground||WD.airT<.11)&&WD.vy<=0){WD.jumpQ=0;if(tryClimb())return low;if(low&&WD.slide<=0&&!WD.cro&&!PAD.cro)return low;WD.vy=5.5*(WD.spring||1);WD.y+=.03;WD.ground=false;WD.airT=1;if(WD.slide>0){WD.slide=0}stepSound(.5,null,WD.foot=!WD.foot);WD.noise=Math.max(WD.noise,4)}
 else if(!WD.ground&&WD.vy<2&&WD.vy>-6&&(WD.keys[' ']||PAD.jump))tryClimb();
 return low&&!(WD.slide>0)}
/* something solid just ahead, its top within reach, and space on top of it: haul yourself up */
function tryClimb(){const fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw),reg=WD.reg;for(const d of[.55,.8]){const x=WD.x+fx*d,z=WD.z+fz*d;if(!blockedAt(reg,x,z,WD.y,.18))continue;let top=null;const H=G.regions[reg].hash,L=H[Math.floor(x/4)+','+Math.floor(z/4)]||[];for(const q of L)if(x>q[0]-.1&&x<q[2]+.1&&z>q[1]-.1&&z<q[3]+.1&&q[5]>WD.y+.45&&q[5]<=WD.y+1.45&&(top===null||q[5]>top))top=q[5];if(top===null)continue;
  const tx=WD.x+fx*(d+.18),tz=WD.z+fz*(d+.18);if(gateClosedAt(reg,tx,tz,WD.y,.3)||lockedAt(reg,tx,tz,WD.y))return false;const free=(X,Z)=>!blockedAt(reg,X,Z,top,.2,1.1);if(!free(tx,tz))continue;WD.climb={x0:WD.x,z0:WD.z,y0:WD.y,x1:tx,z1:tz,y1:top+.01,t:0,d:.2+.22*(top-WD.y)};WD.vx=WD.vz=WD.vy=0;swish(.35);return true}return false}
function climbStep(dt){const c=WD.climb;c.t=Math.min(1,c.t+dt/c.d);const e=c.t<.62?c.t/.62:1,k=clamp((c.t-.45)/.55,0,1);WD.y=c.y0+(c.y1-c.y0)*(1-Math.pow(1-e,2));WD.x=c.x0+(c.x1-c.x0)*k*k*(3-2*k);WD.z=c.z0+(c.z1-c.z0)*k*k*(3-2*k);WD.eye+=(WD.y+(WD.hgt<1.7?1:1.62)-.22*Math.sin(c.t*Math.PI)-WD.eye)*Math.min(1,dt*16);if(c.t>=1){WD.climb=null;WD.ground=true;WD.vy=0;const f=1.6;WD.vx=-Math.sin(WD.yaw)*f;WD.vz=-Math.cos(WD.yaw)*f;stepSound(.6,null,true)}}
function swish(v){const c=wgAC();if(!c)return;hit(c,AU.sfx,c.currentTime,.05*v+.02,.22,900,.6);hit(c,AU.sfx,c.currentTime+.04,.04*v,.3,420,.7)}
/* the right button (or left trigger) brings the lens in: a look down the room */
addEventListener('mousedown',e=>{if(e.button===2&&worldLive()&&locked())WD.zoom=true});addEventListener('mouseup',e=>{if(e.button===2)WD.zoom=false});addEventListener('contextmenu',e=>{if(S&&S.inWorld)e.preventDefault()});
function lensStep(dt){const on=(WD.zoom||PAD.zoom)&&worldLive();WD.zoomK=(WD.zoomK||0)+((on?1:0)-(WD.zoomK||0))*Math.min(1,dt*9);if(!on&&WD.zoomK<.004)WD.zoomK=0}

/* ============ CONTROLLER ============
   Left stick walks, right stick looks (with a curve, and a little faster at the edge). In menus and conversations the left
   stick moves the drawn cursor and the D-pad jumps between the things you can press. */
const PAD={on:false,lx:0,ly:0,rx:0,ry:0,run:false,cro:false,jump:false,zoom:false,was:[],rep:0};
addEventListener('mousemove',e=>{if(PAD.on&&e.isTrusted&&Math.abs(e.movementX)+Math.abs(e.movementY)>4)padOn(false)});addEventListener('keydown',e=>{if(PAD.on&&e.isTrusted)padOn(false)},true);
function padOn(v){if(PAD.on===v)return;PAD.on=v;document.body.classList.toggle('padui',v);if(v){WD.noLock||0;audioOn()}else{PAD.lx=PAD.ly=PAD.rx=PAD.ry=0;PAD.run=PAD.cro=PAD.jump=PAD.zoom=false}const k=$('promptK');if(k)k.textContent=v?'A':'E'}
const padKey=(k,t)=>dispatchEvent(new KeyboardEvent(t||'keydown',{key:k,bubbles:true,cancelable:true}));
function padTick(dt){lensStep(dt);const L=navigator.getGamepads?navigator.getGamepads():[];let g=null;for(const p of L)if(p&&p.connected&&(!g||p.timestamp>g.timestamp))g=p;if(!g){if(PAD.on)padOn(false);return}
 const dz=(x,y)=>{const m=Math.hypot(x,y);if(m<.17)return[0,0];const k=Math.min(1,(m-.17)/.78);return[x/m*k,y/m*k]},[lx,ly]=dz(g.axes[0]||0,g.axes[1]||0),[rx,ry]=dz(g.axes[2]||0,g.axes[3]||0),B=g.buttons.map(b=>b.pressed||b.value>.4),hit_=i=>B[i]&&!PAD.was[i],up=i=>!B[i]&&PAD.was[i];
 if(!PAD.on&&(lx||ly||rx||ry||B.some(Boolean))){padOn(true)}if(!PAD.on){PAD.was=B;return}
 const live=worldLive(),wg=WG.on&&!WG.paused;PAD.lx=lx;PAD.ly=ly;
 if(live){const m=Math.hypot(rx,ry),c=m*m*(m>.94?1.5:1),s=dt*620;if(m)look(rx/m*c*s,ry/m*c*s*.72,.0042);PAD.run=B[7]||B[10]||PAD.run&&Math.hypot(lx,ly)>.3;if(Math.hypot(lx,ly)<.3)PAD.run=false;PAD.zoom=B[6];PAD.jump=B[2];
  if(hit_(0))doInteract();if(hit_(2))moveJump();if(hit_(1)){PAD.cro=!PAD.cro;moveCrouch(PAD.cro);WD.cro=false}if(hit_(3)||hit_(9)){phone()}if(hit_(8)&&S.unl.map)mapOpen(false);if(hit_(12))snapStart();if(hit_(4))sigSet(!SIG.on);if(SIG.on&&hit_(2)){WD.jumpQ=0;sigDo(0)}if(SIG.on&&hit_(5))sigDo(1)}
 else if(wg){const G_=WG.on;if(G_.pad)G_.pad({lx,ly,rx,ry,B,hit:hit_,dt});else if(lx||ly||rx||ry)G_.move&&G_.move((lx+rx)*dt*620,(ly+ry)*dt*620);if(hit_(0)||hit_(7)){WG.down=true;G_.down&&G_.down()}if((up(0)||up(7))&&WG.down){WG.down=false;G_.up&&G_.up()}for(const[i,k]of[[4,'a'],[5,'d'],[12,'w'],[13,'s'],[14,'a'],[15,'d']]){if(hit_(i))G_.key&&G_.key(k,true);if(up(i))G_.key&&G_.key(k,false)}if(hit_(9)||hit_(1))wgPause(true)}
 else{PAD.run=PAD.zoom=false;const sp=dt*(620+900*Math.hypot(lx,ly));if(lx||ly)vcMove(lx*sp,ly*sp);if(Math.abs(ry)>.2){let el=vcTarget();while(el&&el!==document.body){if(el.scrollHeight>el.clientHeight+4&&/(auto|scroll)/.test(getComputedStyle(el).overflowY)){el.scrollTop+=ry*dt*1500;break}el=el.parentElement}}
  if(hit_(0)){const v=$('vn').classList.contains('on')&&!$('ov').classList.contains('on')&&!$('chs').children.length;if($('card').classList.contains('on'))cardGo();else if(v)tapBox();else{VC.on||vcShow(true);vcPress()}}if(up(0)&&(VC.pdown||VC.drag))vcRelease();
  if(hit_(1)||hit_(9)||hit_(3)&&$('ov').classList.contains('phoneov')){if(WG.paused)wgPause(false);else padKey('Escape')}
  // the D-pad: on to the next thing in that direction
  const d=[[12,0,-1],[13,0,1],[14,-1,0],[15,1,0]].find(q=>hit_(q[0]));if(d)padHop(d[1],d[2])}
 PAD.was=B}
function padHop(dx,dy){const all=[...document.querySelectorAll('button,input,.loc,.wnode,.chat')].filter(e=>{if(e.disabled||e.offsetParent===null&&getComputedStyle(e).position!=='fixed')return false;const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return false;const t=document.elementFromPoint(clamp(r.left+r.width/2,1,innerWidth-2),clamp(r.top+r.height/2,1,innerHeight-2));return t&&(t===e||e.contains(t)||t.contains(e)||t.id==='vcur')});let best=null,bs=1e9;for(const e of all){const r=e.getBoundingClientRect(),x=r.left+r.width/2-VC.x,y=r.top+r.height/2-VC.y,a=x*dx+y*dy,b=Math.abs(x*dy)+Math.abs(y*dx);if(a<6)continue;const s=a+b*2.2;if(s<bs){bs=s;best=r}}if(best)vcAt(best.left+best.width/2,best.top+best.height/2)}
function padRumble(a,ms){if(!PAD.on||SETTINGS.rumble===false)return;try{for(const g of navigator.getGamepads())if(g&&g.vibrationActuator)g.vibrationActuator.playEffect('dual-rumble',{duration:ms||90,strongMagnitude:a,weakMagnitude:a*.7})}catch(e){}}

/* ============ PHOTO MODE ============ O, or up on the D-pad: the world holds still and the camera comes off your shoulders */
const SNAP={on:false,f:0,d:4,look:0,grid:false};
const SNAPLOOK=[['As it is',1,1,1],['Bright',1.18,1.04,.6],['Faded',.62,.88,1.1],['Black and white',0,1.16,1.2],['Night shift',.8,1.2,1.5],['Postcard',1.4,1.1,.8]];
function snapStart(at){if(!worldLive()||!G.ok)return;const o={x:WD.x,y:WD.eye,z:WD.z},was=[WD.yaw,WD.pit],P={x:o.x,y:o.y,z:o.z,yaw:WD.yaw,pit:WD.pit,roll:0,fov:58,...(at||{})},out=()=>WD.reg==='world'||typeof WORLD!=='undefined'&&WORLD.mode==='world',FAR1=out()?90:14;if(at){o.x=P.x;o.y=P.y;o.z=P.z}SNAP.on=true;SNAP.f=0;SNAP.d=4;SNAP.look=0;let K={},hud=null,hide=0;
 const bar=()=>{if(!hud)return;hud.querySelector('.snb').innerHTML=`<div class="kv"><span>Lens</span><b>${Math.round(24*58/P.fov*1.05)} mm</b></div><div class="kv"><span>Blur</span><b>${SNAP.f?Math.round(SNAP.f*100)+'%':'off'}</b></div><div class="kv"><span>Focus</span><b>${SNAP.d.toFixed(1)} m</b></div><div class="kv"><span>Look</span><b>${SNAPLOOK[SNAP.look][0]}</b></div><div class="kv"><span>Tilt</span><b>${Math.round(P.roll*57)}°</b></div>`;hud.classList.toggle('grid',SNAP.grid)};
 const shoot=()=>{hud.style.visibility='hidden';render(0);const seen=inFrame();G.cv.toBlob(b=>{hud.style.visibility='';if(!b)return;const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='opsec-photo-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);const im=document.createElement('div');im.className='snpol';im.style.backgroundImage=`url(${u})`;hud.appendChild(im);setTimeout(()=>im.remove(),2600);ach('shutter');opEv('photo',seen)},'image/png');const f=document.createElement('div');f.className='snflash';hud.appendChild(f);setTimeout(()=>f.remove(),400);sfx('tape');padRumble(.4,60)};
 wgStart({title:'Photo mode',help:'Move with WASD, up and down with E and Q, look with the mouse.',
  hud(h){hud=h;h.classList.add('snap');h.innerHTML=`<div class="snb"></div><div class="wghelp on">${WD.touch?'Drag to look. Two buttons do the rest.':'<b>Wheel</b> zoom <b>F</b> blur <b>R T</b> focus <b>L</b> look <b>Z X</b> tilt <b>G</b> grid <b>H</b> hide '+(out()?'<b>C</b> send the view ':'')+'<b>Space</b> take it <b>Esc</b> done'}</div>${WD.touch?'<button class="btn pri snbtn">Take it</button>'+(out()?'<button class="btn snbtn snsend">Send the view</button>':''):''}`;const b=h.querySelector('.snbtn');if(b)b.onclick=shoot;const b2=h.querySelector('.snsend');if(b2)b2.onclick=()=>VIEWS.send(P);bar()},
  onpause(on){if(on){wgEnd()}},
  move(dx,dy){const k=.0021*P.fov/58;P.yaw-=dx*k;P.pit=clamp(P.pit-dy*k*(SETTINGS.invy?-1:1),-1.5,1.5)},
  wheel(d){P.fov=clamp(P.fov*(1+d*.0008),12,96);bar()},down(){if(!WD.touch)0},up(){},
  pad({lx,ly,rx,ry,B,hit,dt}){const k=P.fov/58*dt*2.4;P.yaw-=rx*k;P.pit=clamp(P.pit-ry*k,-1.5,1.5);K.px=lx;K.py=ly;if(B[4])P.fov=clamp(P.fov*(1+dt),12,96);if(B[5])P.fov=clamp(P.fov*(1-dt),12,96);if(hit(0))shoot();if(hit(2)){SNAP.f=SNAP.f>=1?0:SNAP.f+.25;}if(hit(3))SNAP.look=(SNAP.look+1)%SNAPLOOK.length;if(B[14])SNAP.d=Math.max(.5,SNAP.d*(1-dt));if(B[15])SNAP.d=Math.min(60,SNAP.d*(1+dt));bar()},
  key(k,d){K[k]=d;if(!d)return;if(k==='f')SNAP.f=SNAP.f>=1?0:SNAP.f+.25;if(k==='l')SNAP.look=(SNAP.look+1)%SNAPLOOK.length;if(k==='g')SNAP.grid=!SNAP.grid;if(k==='h'){hide=!hide;hud.classList.toggle('bare',!!hide)}if(k==='c'&&out())VIEWS.send(P);if(k==='o')return wgEnd();bar()},
  tick(dt){const f=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0)-(K.py||0),r=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0)+(K.px||0),u=(K.e?1:0)-(K.q?1:0),v=dt*(K.shift?4.5:1.9)*(out()?3:1);if(K.z)P.roll=clamp(P.roll+dt*.6,-.8,.8);if(K.x)P.roll=clamp(P.roll-dt*.6,-.8,.8);if(K.r)SNAP.d=Math.max(.4,SNAP.d*(1-dt*.9));if(K.t)SNAP.d=Math.min(80,SNAP.d*(1+dt*.9));if(K.r||K.t||K.z||K.x)bar();
   const cp=Math.cos(P.pit),nx=P.x+(-Math.sin(P.yaw)*cp*f+Math.cos(P.yaw)*r)*v,nz=P.z+(-Math.cos(P.yaw)*cp*f-Math.sin(P.yaw)*r)*v,ny=P.y+(Math.sin(P.pit)*f+u)*v,far=Math.hypot(nx-o.x,ny-o.y,nz-o.z);const inside=(x,y,z)=>{const L=G.regions[WD.reg].hash[Math.floor(x/4)+','+Math.floor(z/4)]||[];for(const q of L)if(x>q[0]-.12&&x<q[2]+.12&&z>q[1]-.12&&z<q[3]+.12&&y>q[4]-.12&&y<q[5]+.12)return true;const h=heightAt(WD.reg,x,z,y);return h===null||y<h+.15};
   if(far<FAR1){if(!inside(nx,P.y,P.z))P.x=nx;if(!inside(P.x,P.y,nz))P.z=nz;if(!inside(P.x,ny,P.z))P.y=ny}},
  cam(cam){cam.position.set(P.x,P.y,P.z);cam.rotation.set(P.pit,P.yaw,P.roll,'YXZ');cam.fov=P.fov;cam.updateProjectionMatrix();WD.yaw=P.yaw;return[P.x,P.y,P.z]},
  end(){SNAP.on=false;WD.yaw=was[0];WD.pit=was[1]}})}
addEventListener('wheel',e=>{const g=WG.on;if(g&&g.wheel&&!WG.paused)g.wheel(e.deltaY)},{passive:true});
