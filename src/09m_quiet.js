/* ============ A QUIET SCREEN ============
   While you're walking about, the world is the picture and everything else is a guest. Each thing on the screen is either
   awake or asleep. Awake, it says what it has to say at a size you can read. Asleep, it's as small as it can be and still be
   found, or it's gone. Things wake when they change, and everything wakes if you ask (tap the clock, or press Z).

   The goal      its sentence for seven seconds, then a small diamond and how far off it is
   The map       full size when there's a way to follow, somebody after you, or wheels under you; otherwise a small disc
   Who's here    a face with a ring round it: the ring is how close you are. The name comes out when they say something
   The stick     only under your thumb, once you've got the idea
   Messages      one line along the top, one at a time, and never over somebody who's talking

   SETTINGS.hud: 'quiet' (the usual), 'full' (nothing ever sleeps), 'off' (only what would kill you) */
const QUIET=(()=>{
const at={},now=()=>performance.now(),wake=(k,s)=>{at[k]=Math.max(at[k]||0,now()+s*1000)},up=k=>(at[k]||0)>now();
let was={},joyT=0,d=null;
const mode=()=>SETTINGS.hud||'quiet';
const all=s=>{for(const k of['obj','map','who','mate'])wake(k,s||8)};
const set=(c,v)=>{if(was[c]!==v){was[c]=v;document.body.classList.toggle(c,!!v)}};
function see(k,v,s){if(was['_'+k]!==v){const first=was['_'+k]===undefined;was['_'+k]=v;if(v||first)wake(k,s)}}
const far=m=>m>=950?(m/1000).toFixed(m<9500?1:0)+' km':Math.round(m/10)*10+' m';
function tick(){if(typeof S==='undefined'||!S||!S.inWorld||S.city&&PLAY.busy||!$('world').classList.contains('on'))return;const m=mode(),city=!!S.city;
 set('hq',m!=='full');set('hoff',m==='off');
 see('obj',$('objT').textContent,7);see('who',city?PLAY.place():WD.area||'',5);
 const c=city&&typeof LOVE!=='undefined'?LOVE.with:null,w=city&&COP.w>0;see('mate',c||'',5);see('wan',w?1:0,3);
 const to=city?PLAY.dest():S.wp||null,drv=document.body.classList.contains('driving');see('way',to?Math.round(to.x)+','+Math.round(to.z):'',9);
 set('hq-obj',up('obj')||w);set('hq-who',up('who'));set('hq-mate',up('mate')||document.getElementById('bark')&&$('bark').classList.contains('on')&&$('bark').dataset.who===c);
 set('hq-map',w||drv||up('way')||up('map')||!!to&&Math.hypot(to.x-WD.x,to.z-WD.z)<900);
 // the stick is a hint until you've walked for a minute, and after that only where your thumb is
 if(WD.joy)joyT+=.2;set('hq-joy',!!WD.joy||joyT<40);
 if(!d){d=document.createElement('div');d.id='objD';$('obj').appendChild(d)}
 const t=to&&$('objT').textContent?far(Math.hypot(to.x-WD.x,to.z-WD.z)):'';if(d.textContent!==t)d.textContent=t}
setInterval(()=>{try{tick()}catch(e){if(!tick.e){tick.e=1;console.error('quiet',e)}}},200);
/* asking: the clock and the face wake everything, the little map opens the big one */
addEventListener('keydown',e=>{if(e.key!=='z'&&e.key!=='Z'||e.ctrlKey||e.metaKey||!S||!S.inWorld||WG.on||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;if(worldLive())all(9)});
$('when').addEventListener('click',e=>{e.stopPropagation();all(9)});
$('mini').addEventListener('click',e=>{e.stopPropagation();if(!S||!S.inWorld||WG.on)return;if(typeof sfx==='function')sfx('select');phone('map')});
return{wake,all,mode,tick}})();
