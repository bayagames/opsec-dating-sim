/* ============ NEW PLACES: the Confessional, the Undercroft, and the ways down ============
   The Confessional ("Tell the Moth"): a dark wood booth against the Ring's south wall (x 18..20.6, z 31.5..33.8),
   a velvet curtain, a stool, a cream telephone from about 1975 on a shelf, moth wallpaper inside.
   The Undercroft: its own place (region 'under', x 1000..1028, z -12..12): the Halcyon's old basement function room,
   where CTRL+ALT+CON began in 2006, sealed in 2010. Vaulted brick, the bar with its bottles still on it, tables under
   dust sheets, a little stage with a pull-down screen and the projector bolted over it, forty photographs on the
   north wall, a payphone, and in the DJ booth the Mothbox, humming. Reached by a steel door in the plant room (built
   here, in the con) or the old cellar steps behind Fern's potting shed in the Halcyon Garden. */
function undercroftTextures(){
 tex('mothpaper',256,256,(c,w,h)=>{c.fillStyle='#24182a';c.fillRect(0,0,w,h);c.fillStyle='#3a2a3e';for(let y=0;y<h;y+=32)for(let x=(y/32%2)*32;x<w;x+=64)c.fillRect(x,y,2,2);
  const moth=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#8a7a5a';c.beginPath();c.moveTo(0,-4);c.bezierCurveTo(-6,-16,-22,-16,-22,-6);c.bezierCurveTo(-22,2,-10,4,-1,2);c.bezierCurveTo(-10,6,-16,14,-10,17);c.bezierCurveTo(-5,19,-2,10,0,5);c.bezierCurveTo(2,10,5,19,10,17);c.bezierCurveTo(16,14,10,6,1,2);c.bezierCurveTo(10,4,22,2,22,-6);c.bezierCurveTo(22,-16,6,-16,0,-4);c.fill();
   c.fillStyle='#24182a';c.beginPath();c.arc(-12,-7,3,0,7);c.arc(12,-7,3,0,7);c.fill();c.fillStyle='#b8a878';c.fillRect(-1,-6,2,16);c.restore()};
  for(let y=0;y<4;y++)for(let x=0;x<4;x++)moth(32+x*64+(y%2)*32-16,32+y*64,y%2?.9:1.05);grain(c,w,h,10)});
 tex('con06',1024,192,(c,w,h)=>{c.fillStyle='#5a3a2a';c.fillRect(0,0,w,h);noise(c,w,h,900,'#3a2418',.5);
  const tone=['#c8a878','#b89868','#d8b888','#a88858','#c0a070'];let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<26;i++){const x=12+(i%13)*78+R()*8,y=10+Math.floor(i/13)*92+R()*6,a=(R()-.5)*.14;c.save();c.translate(x+33,y+38);c.rotate(a);
   c.fillStyle='#efe6d2';c.fillRect(-33,-38,66,80);c.fillStyle=tone[i%5];c.fillRect(-29,-34,58,56);
   c.fillStyle='rgba(40,24,16,.55)';const n=1+Math.floor(R()*3);for(let k=0;k<n;k++){const px=-18+k*16+R()*6;c.beginPath();c.arc(px,-14,5,0,7);c.fill();c.fillRect(px-6,-9,12,22)}
   if(i===4){c.fillStyle='#3a7cc8';c.beginPath();c.arc(-6,-16,6,0,7);c.fill()}
   if(i===9){c.fillStyle='#f0f0f0';c.fillRect(-26,-30,52,10);c.fillStyle='#1a1a1a';c.font='bold 8px monospace';c.fillText('NARC IN THE',-24,-22)}
   c.fillStyle='#5a4a3a';c.font='9px monospace';c.fillText(i===17?'01:31':'2006',-28,36);c.restore()}
  c.fillStyle='#c8b090';c.font='bold 14px monospace';c.fillText('CTRL+ALT+CON 1 · MAY 2006 · THE UNDERCROFT',360,188)});
 tex('mothscreen',256,96,(c,w,h)=>{c.fillStyle='#071209';c.fillRect(0,0,w,h);c.fillStyle='#8affc1';c.font='bold 15px monospace';c.fillText('TELL THE MOTH',12,24);c.font='12px monospace';c.fillText('FINAL · SUN 16:00',12,46);c.fillText('KEYS PRESENT · 4 NEEDED',12,66);c.fillStyle='#4a8a6a';c.fillText('▮▮▮▮▮▯▯ uptime 7101d',12,86)});
 tex('ownroom',256,360,(c,w,h)=>{c.fillStyle='#e9e0c8';c.fillRect(0,0,w,h);noise(c,w,h,600,'#b8a888',.5);c.fillStyle='#1a1418';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText('OWN THE',w/2,90);c.fillText('ROOM',w/2,130);c.font='22px monospace';c.fillText('01:00 · SUNDAY',w/2,190);c.fillText('hosted by vhale',w/2,224);c.font='italic 18px serif';c.fillText('bring your worst',w/2,270);c.strokeStyle='#1a1418';c.lineWidth=3;c.strokeRect(10,10,w-20,h-20)});
}
/* the booth on Ring South: built with the convention centre, drawn at x 18..20.6 and placed 5 m west (x 13..15.6),
   clear of the charging kiosk and the bench */
function buildBooth(){undercroftTextures();placed(-5,boothBody)}
function boothBody(){
 const x0=18,x1=20.6,z0=31.5,z1=33.8,h=2.5,W=MT.woodDark,P=mt('mothpaper',0,.9,0,{r:.85});
 box(x0,0,z0,x0+.12,h,z1,W);box(x1-.12,0,z0,x1,h,z1,W);box(x0-.04,h,z0-.06,x1+.04,h+.14,z1,W);
 box(x0-.06,0,z0-.06,x0+.18,h,z0+.06,W,{col:false});box(x1-.18,0,z0-.06,x1+.06,h,z0+.06,W,{col:false});box(x0,h-.32,z0-.04,x1,h,z0+.06,W,{col:false});
 panel((x0+x1)/2,0,z1-.02,x1-x0-.24,h,'n',P);panel(x0+.13,0,(z0+z1)/2,z1-z0-.1,h,'e',P);panel(x1-.13,0,(z0+z1)/2,z1-z0-.1,h,'w',P);ceilQ(x0+.12,z0,x1-.12,z1,h-.01,MT.plain('#1a121e'));
 // the curtain, half drawn, in heavy folds
 for(let i=0;i<5;i++){const a=x0+.14+i*.17;box(a,.02,z0+.02+(i%2)*.04,a+.17,h-.34,z0+.08+(i%2)*.04,MT.velvet,{col:false})}box(x0+.12,h-.36,z0-.02,x1-.12,h-.32,z0+.02,MT.brass,{col:false});
 // a stool, a shelf, a cream telephone from about 1975, a little brass sign
 box(19.1,0,32.55,19.5,.5,32.95,MT.plain('#3a2620'),{col:false});box(19.05,.5,32.5,19.55,.55,33,MT.velvet,{col:false});
 box(18.3,1.0,33.2,20.3,1.04,33.7,W,{col:false});box(19.0,1.04,33.3,19.55,1.15,33.62,MT.gloss('#efe6d2'),{col:false});box(18.98,1.15,33.34,19.57,1.21,33.44,MT.gloss('#efe6d2'),{col:false});
 box(19.18,1.1,33.24,19.37,1.112,33.32,MT.plain('#3a3a3a'),{col:false});
 panel(19.3,h+.16,z0-.08,2.2,.38,'n',sign('TELL THE MOTH','#e9e3da','#2a1a2a',512,88));
 panel(20.75,1.2,z0+.4,.4,.5,'e',sign('NOBODY LISTENS','#c8b090','#1a121e',200,250));
 addLight(19.3,2.1,32.7,[1,.82,.55],3.2,.4);
}
/* the Undercroft: its own place */
function buildUndercroft(){
 region('under',{fog:[.05,.035,.03],fr:[6,46]});G.regions.under.amb=[.22,.18,.16];
 const X0=1000,X1=1028,Z0=-12,Z1=12,H=3.6,B=MT.brick,F=MT.woodDark;
 door('h',Z1,1001.6,2.2,2.6);
 room({x0:X0,z0:Z0,x1:X1,z1:Z1,h:H,fl:mt('wood','#6a4a3a',.5,0,{r:.7}),wa:B,ce:mt('brick','#5a3a30',.5,0,{r:.95}),n:'The Undercroft',mc:'#3a2a24'});
 // the vault: brick ribs across the ceiling, and four fat brick piers
 for(let x=X0+2;x<X1;x+=4)box(x-.22,H-.42,Z0,x+.22,H,Z1,B,{col:false,b:1});
 for(const[x,z]of[[1008,-4],[1008,4],[1016,-4],[1016,4]])box(x-.32,0,z-.32,x+.32,H,z+.32,B);
 // the bar along the west wall, its bottles still on the shelves, three pumps, a dust sheet thrown over one end
 box(1002.3,0,-9,1003.1,1.05,3,F);box(1002.2,1.05,-9.1,1003.2,1.1,3.1,MT.wood,{col:false});
 for(const z of[-6,-3,0])box(1002.55,1.1,z-.06,1002.67,1.5,z+.06,MT.chrome,{col:false});
 panel(X0+.22,1.0,-3,10,1.5,'e',MT.bottles);box(X0+.2,.98,-8.2,X0+.5,1.02,2.2,MT.woodDark,{col:false});box(X0+.2,1.78,-8.2,X0+.5,1.82,2.2,MT.woodDark,{col:false});
 box(1002.2,1.1,1.2,1003.25,1.18,3.15,MT.linen,{col:false});box(1003.2,.3,1.2,1003.26,1.18,3.15,MT.linen,{col:false});
 // tables under dust sheets, chairs stacked on them like sleeping ghosts
 for(const[x,z]of[[1006,-8],[1011,-8.5],[1006,0],[1012,0],[1006,8],[1011,8.5],[1019.5,6]]){box(x-.62,0,z-.62,x+.62,.8,z+.62,MT.linen);box(x-.4,.8,z-.38,x+.4,1.3,z+.38,MT.linen,{col:false});box(x-.2,1.3,z-.18,x+.2,1.42,z+.22,MT.linen,{col:false})}
 // the stage, eight inches high; the screen still pulled down; a banner from 2006
 box(1023,0,-7,X1,.2,7,F,{walk:true});box(1022.95,0,-7,1023.05,.2,7,MT.plain('#2a1a14'),{col:false});
 panel(X1-.22,1.1,0,6,2.5,'w',MT.plain('#e2dccd'));box(X1-.3,3.6,-3.1,X1-.2,3.72,3.1,MT.metal,{col:false});
 panel(X1-.21,3.0,0,7,.46,'w',sign('CTRL+ALT+CON · 2006','#ffd166','#2a1a14',640,48));
 // the projector, bolted to the ceiling, pointing at the screen it last lit up twenty years ago
 box(1015.2,3.05,-.35,1016.1,3.32,.35,MT.plain('#4a4a50'),{col:false,b:1});box(1016.1,3.12,-.12,1016.24,3.26,.12,MT.plain('#1a1a1e'),{col:false});box(1015.58,3.32,-.06,1015.7,H-.42,.06,MT.metal,{col:false});
 // the DJ booth by the stage, and on it the Mothbox: grey, sealed, a keyhole-shaped reader, green lights, a little screen
 box(1019,0,-10.6,1021.6,1.0,-8.2,F);box(1018.9,1.0,-10.7,1021.7,1.05,-8.1,MT.wood,{col:false});
 box(1019.6,1.05,-9.9,1020.8,1.42,-8.85,MT.gloss('#4a4f58'),{col:false});panel(1020.2,1.13,-8.84,.62,.24,'s',mt('mothscreen',0,1,1,{k:1.2}));
 for(let i=0;i<5;i++)box(1019.72+i*.08,1.32,-8.85,1019.76+i*.08,1.36,-8.83,MT.glow(i===4?'#ffd166':'#8affc1',2.2),{col:false});
 box(1020.55,1.2,-8.86,1020.72,1.36,-8.84,MT.plain('#1a1a1e'),{col:false});box(1020.6,1.22,-8.87,1020.67,1.3,-8.85,MT.glow('#b8d8a8',1.4),{col:false});
 for(let i=0;i<3;i++)box(1019+i*.9,.02,-10.9,1019.05+i*.9,.06,-10.62,MT.plain('#1a1a1e'),{col:false});
 // forty photographs on the north wall; a hand-made poster on a pier
 panel(1011,.95,Z0+.22,9.4,1.76,'s',mt('con06',0,1,0,{r:.8}));
 panel(1016,1.0,-3.67,.9,1.26,'s',mt('ownroom',0,1,0,{r:.8}));
 // the payphone: black and chrome, a slot for coins that don't exist any more
 box(1004.2,.95,Z1-.32,1004.85,1.75,Z1-.2,MT.plain('#18181c'));box(1004.28,1.38,Z1-.36,1004.4,1.68,Z1-.32,MT.chrome,{col:false});box(1004.55,1.2,Z1-.34,1004.77,1.6,Z1-.32,MT.chrome,{col:false});
 // the way out: a stair passage up to the bricks Pam paid a builder to lay badly
 room({x0:1000.5,z0:Z1,x1:1002.7,z1:18,h:3.4,fl:MT.concrete,wa:B,ce:MT.concrete,sides:'swe',nofloor:1,n:''});
 floorQ(1000.5,Z1,1002.7,13,0,MT.concrete);surf(1000.5,Z1,1002.7,13,0);stairs(1000.5,13,1002.7,17,0,2.4,'z+',MT.concrete,{sides:1});slab(1000.5,17,1002.7,18,2.4,.3,MT.concrete);
 for(let i=0;i<6;i++)box(1000.6+(i%3)*.7,2.4+Math.floor(i/3)*.3,17.8,1001.2+(i%3)*.7,2.68+Math.floor(i/3)*.3,18,B,{col:false});
 // bare bulbs, dusty; the Mothbox's own glow; a little light on the stairs
 for(const[x,z]of[[1005,-6],[1005,6],[1013,0],[1021,-4],[1021,4]]){box(x-.06,3.0,z-.06,x+.06,3.12,z+.06,MT.glow('#ffd8a0',2.4),{col:false});box(x-.01,3.12,z-.01,x+.01,H-.42,z+.01,MT.plain('#1a1a1a'),{col:false});addLight(x,2.9,z,[1,.78,.5],9,.55)}
 addLight(1020.2,1.6,-8.2,[.55,1,.72],3.5,.4);addLight(1001.6,2.6,15,[1,.85,.6],5,.4);addLight(1026,2.2,0,[.9,.85,.8],6,.25);
 area('undercroft','The Undercroft','under',[X0,Z0,X1,Z1],[1001.6,10.6,0,0],'undercroft');
 area('undstairs','Cellar stairs','under',[1000.5,Z1,1002.7,18],[1001.6,12.8,Math.PI,0],'undercroft',{sub:1});
}
/* the ways down, in the convention centre region: the steel door behind the boilers, the cellar steps in the garden */
function buildCellarWays(){
 // plant room, west wall, just north of the boilers
 panel(-263.78,BY,-18,1.2,2.15,'e',MT.plain('#5a5f66'));box(-263.8,BY+1,-17.55,-263.72,BY+1.12,-17.45,MT.plain('#2a2a2a'),{col:false});box(-263.79,BY+1.5,-18.3,-263.77,BY+1.62,-17.7,MT.plain('#7a7a2a'),{col:false});
 // the Halcyon Garden: Fern's potting shed in the gap between the west lawns, and the cellar steps beside it
 const sx0=-173.4,sx1=-170.4,sz0=27,sz1=31;box(sx0,0,sz0,sx1,2.2,sz1,{side:mt('timber','#6a5a3a',.5,0,{r:.8}),top:MT.plain('#3a3a3a')});
 box(sx1-.02,0,28.4,sx1+.02,1.9,29.4,MT.plain('#4a5a3a'),{col:false});box(sx1,1.4,27.4,sx1+.02,1.8,28.2,MT.glass,{col:false});
 for(let i=0;i<3;i++)box(sx1+.1,0,27.2+i*.4,sx1+.4,.3,27.5+i*.4,MT.plain('#a0603a'),{col:false});
 box(-173.4,0,31.6,-171.2,.3,31.8,MT.lime);box(-173.4,0,33.6,-171.2,.3,33.8,MT.lime);box(-173.4,0,31.6,-173.2,.3,33.8,MT.lime);
 floorQ(-173.2,31.8,-171.2,33.6,.02,MT.plain('#0e0c0c'));box(-173,0,32,-171.4,.25,33.4,MT.plain('#1a1414'),{col:false});colBox(-173.4,31.6,-171.2,33.8,0,.9);
 box(-171.25,.3,32,-171.2,1.0,32.12,MT.chrome,{col:false});box(-171.25,.95,32,-171.2,1.0,33.4,MT.chrome,{col:false});
}
