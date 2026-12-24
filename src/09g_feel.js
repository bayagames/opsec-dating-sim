/* ============ FEEL: the lens, the pad, the camera in your hand ============ */
/* ---- what's in focus: whoever is talking; the rest of the room goes soft behind them ---- */
function focusStep(dt){const B=document.body.classList,lens=!!G.dof;B.toggle('lens',lens);let F=null;
 const talk=B.contains('talking')&&!(WD.cut&&cutOn());
 if(SNAP.on)F=SNAP.f?{d:SNAP.d,far:SNAP.f,near:SNAP.f*.7}:null;
 else if(TT.on);
 else if(WD.cut&&cutOn()){const p=WD.cut.pose;if(p){const d=Math.hypot(p.eye[0]-p.at[0],p.eye[1]-p.at[1],p.eye[2]-p.at[2]);F=WD.cut.sub?{d,far:.6,near:.2}:{d,far:Math.min(.2,2.4/d),near:.08}}}
 else if(talk){const por=$('vn').classList.contains('haspor');F={d:por?1.3:2.2,far:por?.6:.34,near:0}}
 else if(WD.near&&WD.near.kind==='talk'&&worldLive()&&!(S&&S.hz)){const d=Math.hypot(WD.near.x-WD.x,WD.near.z-WD.z);if(d<3.2)F={d:Math.max(1,d),far:.15,near:0}}
 G.focus=F;WD.talkK=(WD.talkK||0)+((talk?1:0)-(WD.talkK||0))*Math.min(1,dt*3.2)}
/* leaning in to talk: a little closer, and never quite still */
function talkCam(cam){const k=WD.talkK||0;if(k<.004)return;const t=performance.now()/1000;cam.fov*=1-.085*k;cam.rotation.x+=(Math.sin(t*.43)*.0042+Math.sin(t*.91+1)*.0016)*k;cam.rotation.y+=(Math.sin(t*.31+2)*.0055)*k;cam.updateProjectionMatrix()}
/* ---- photo mode ---- */
const SNAP={on:false,f:0,d:4};
