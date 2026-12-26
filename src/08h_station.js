/* ============ CENTRAL STATION: a Victorian terminus with a modern concourse ============ */
/* Plan (x across, z along the tracks; north = -z):
     concourse   x 700..772, z 20..48   honey stone and emerald tile under a white diagrid roof on two steel trees; ticket
                 office and machines on the west wall, Pasty Palace, Platform Coffee and Paper & Co on the east, the
                 departures board and clock hanging over the barrier line, three glazed portals onto the taxi rank (south)
     barriers    z 20.5..21.5, one wide gate open (the train is on Platform 4)
     walkway     z 12..20 behind the barriers, across the ends of the tracks (buffer stops below)
     train shed  x 700..772, z -66..12: one 72 m span arch of white iron ribs, glazed in the middle, boarded and slated
                 at the sides; seven platforms on four islands; the train waits at Platform 4 with a door open
     beyond      the tracks run north out of the shed in a brick cutting, under a road bridge, into the city
   The sun is baked through both glass roofs, so the ribs, glazing bars and diagrid throw their shadows. */
const STB=-1.1,SZN=-66,SZW=12,SAR=(x)=>8+18*Math.sqrt(Math.max(0,1-((x-736)/36)**2));
/* ---- a coach, seen from outside: one curved section, drawn along the track. put(kind,quad,normals,uv,colour) receives
   the faces, so the same shape serves the train built into the station and the one that pulls out of it (09d_train.js).
   zf = the front of the train, L = coach length; the front (and, with o.tail, the back) tapers to a nose ---- */
const TRX=[[1.05,-1],[1.36,-.78],[1.45,-.4],[1.475,.3],[1.48,.52],[1.478,.98],[1.425,1.93],[1.35,2.45],[1.16,2.92],[.74,3.26],[0,3.4]];
function trainForm(c,zf,cars,L,lv,put,o){o=o||{};
 const K=TRX.length,kind=i=>i===0?['body','#2b2e38']:i===3?['body',lv.band]:i===5?['glass','#0c121b']:i>=7?['body',lv.roof]:['body',lv.body];
 const NS=[[0,1,1],[.7,.99,.97],[1.4,.95,.86],[2.05,.86,.68],[2.6,.7,.5],[2.95,.46,.36],[3.05,.2,.3]];
 const at=(i,s,sx,sy,z)=>{const[x,y]=TRX[i];return[c+s*x*sx,y>.3?.3+(y-.3)*sy:y+(1-sx)*.25,z]};
 const nrmP=(i,s)=>{const a=TRX[Math.max(0,i-1)],b=TRX[Math.min(K-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return i===K-1?[0,1,0]:[s*dy/l,-dx/l,0]};
 const strip=(z0,z1,q0,q1,wind)=>{for(const s of[-1,1])for(let i=0;i<K-1;i++){let[kd,col]=kind(i);if(wind&&i>=5&&i<9)[kd,col]=['glass','#0c121b'];const n0=nrmP(i,s),n1=nrmP(i+1,s),t=(q0[0]-q1[0])*1.6,N=n=>{const l=Math.hypot(n[0],n[1],t);return[n[0]/l,n[1]/l,(z0>z1?-1:1)*(q0===q1?0:t)/l]};put(kd,[at(i,s,q0[0],q0[1],z0),at(i,s,q1[0],q1[1],z1),at(i+1,s,q1[0],q1[1],z1),at(i+1,s,q0[0],q0[1],z0)],[N(n0),N(n0),N(n1),N(n1)],[Math.abs(z1-z0),.6],col)}};
 const nose=(z,d)=>{for(let j=0;j<NS.length-1;j++){const a=NS[j],b=NS[j+1];strip(z+d*a[0],z+d*b[0],[a[1],a[2]],[b[1],b[2]],j>=1&&j<=3)}
  // the end of it, the coupling cover and four lamps
  const a=NS[NS.length-1],e=z+d*3.05;for(let i=0;i<K-1;i++)put('body',[at(i,-1,a[1],a[2],e),at(i,1,a[1],a[2],e),at(i+1,1,a[1],a[2],e),at(i+1,-1,a[1],a[2],e)],[[0,0,d],[0,0,d],[0,0,d],[0,0,d]],[.4,.4],i===0?'#2b2e38':lv.body);
  for(const s of[-1,1])for(const[h,w]of[[.62,.3]]){const zz=z+d*2.5,x=c+s*.82;put(d>0?'lampR':'lampW',[[x-w/2*s,h,zz+d*.33],[x+w/2*s,h,zz-d*.05],[x+w/2*s,h+.13,zz-d*.1],[x-w/2*s,h+.13,zz+d*.28]],[[0,0,d],[s*.6,0,d*.8],[s*.6,0,d*.8],[0,0,d]],[1,1],'#ffffff')}};
 for(let k=0;k<cars;k++){const za=zf-k*(L+.5),zb=za-L;strip(za-.12,zb+.12,[1,1],[1,1]);
  for(const[z,d]of[[za,1],[zb,-1]])if(!((d>0&&k===0)||(d<0&&k===cars-1&&o.tail))){strip(z-d*.12,z,[1,1],[.95,.97]);for(const s of[-1,1])for(let i=0;i<K-1;i++)put('body',[at(i,-1,.95,.97,z),at(i,1,.95,.97,z),at(i+1,1,.95,.97,z),at(i+1,-1,.95,.97,z)],[[0,0,d],[0,0,d],[0,0,d],[0,0,d]],[1,1],'#3a3d48')}else{strip(z-d*.12,z,[1,1],[1,1]);nose(z,d)}
  if(k<cars-1)for(const s of[-1,1])put('body',[[c+s*1.15,-.6,zb],[c+s*1.15,-.6,zb-.5],[c+s*1.15,3,zb-.5],[c+s*1.15,3,zb]],[[s,0,0],[s,0,0],[s,0,0],[s,0,0]],[.5,3],'#1c1d24');
  // doors by each end, lit windows between them, a thin line of livery over the glass
  const D=[za-3.2,zb+3.2],dw=.72;for(const s of[-1,1]){const X=(i,e)=>c+s*(TRX[i][0]+e),side=(z0,z1,i0,i1,e,kd,col,uv)=>put(kd,[[X(i0,e),TRX[i0][1],z0],[X(i0,e),TRX[i0][1],z1],[X(i1,e),TRX[i1][1],z1],[X(i1,e),TRX[i1][1],z0]],[nrmP(i0,s),nrmP(i0,s),nrmP(i1,s),nrmP(i1,s)],uv||[Math.abs(z1-z0),1],col);
   for(const d of D){for(let i=2;i<7;i++)side(d+dw,d-dw,i,i+1,.012,i===5?'glass':'body',i===5?'#0c121b':lv.door);for(const q of[-dw,0,dw])for(let i=2;i<7;i++)side(d+q+.02,d+q-.02,i,i+1,.018,'body','#23252e');for(const q of[-dw/2,dw/2])side(d+q+.3,d+q-.3,5,6,.016,'win','#ffffff',[.4,1])}
   for(const[a,b]of[[za-.5,D[0]+dw+.25],[D[0]-dw-.25,D[1]+dw+.25],[D[1]-dw-.25,zb+.5]]){const len=a-b;if(len<1)continue;const n=Math.max(1,Math.round(len/2));for(let i=0;i<n;i++)side(a-len*i/n-.09,a-len*(i+1)/n+.09,5,6,.008,'win','#ffffff',[1,1])}}
  // bogies, wheels and the gear between them
  for(const bz of[za-3.6,zb+3.6]){for(const s of[-1,1]){put('body',[[c+s*1.1,STB+.25,bz+1.5],[c+s*1.1,STB+.25,bz-1.5],[c+s*1.1,-.7,bz-1.4],[c+s*1.1,-.7,bz+1.4]],[[s,0,0],[s,0,0],[s,0,0],[s,0,0]],[3,.5],'#191a20');if(o.wheel)for(const w of[-.95,.95])o.wheel(c+s*1.0,STB+.42,bz+w,s)}}}}
function stationTextures(){
 for(const[k,s]of[['stoneFloor',256],['ashlar',256],['platSurf',128]])tex(k,s,s,()=>{}); // painted on the graphics card (07d_surface.js)
 tex('sleepers',128,128,(c,w,h)=>{c.fillStyle='#6a645c';c.fillRect(0,0,w,h);noise(c,w,h,4200,'#3a3630',.5);noise(c,w,h,2600,'#9a948a',.4);
  for(let i=0;i<4;i++){const y=i*32+8;c.fillStyle='#5a4a3a';c.fillRect(6,y,w-12,16);c.fillStyle='#00000030';c.fillRect(6,y+13,w-12,3);for(let k=0;k<6;k++){c.fillStyle='#4a3a2a';c.fillRect(10+rnd()*(w-30),y+2+rnd()*10,14,1)}}grain(c,w,h,8)});
 tex('tactile',64,64,(c,w,h)=>{c.fillStyle='#e8c24a';c.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle='#b8922e';c.beginPath();c.arc(8.6+x*16,8.8+y*16,5,0,7);c.fill();c.fillStyle='#f8dc7a';c.beginPath();c.arc(7.6+x*16,7.4+y*16,4.2,0,7);c.fill()}});
 // one bay of the train, from outside: the lit saloon, two seat backs, a rack, somebody's rucksack
 tex('trainWin',256,128,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6d7a86');g.addColorStop(.35,'#43505e');g.addColorStop(1,'#1c2530');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff3d8';c.fillRect(0,8,w,9);c.fillStyle='#fff3d855';c.fillRect(0,17,w,14);c.fillStyle='#8a97a4';c.fillRect(0,38,w,4);
  for(const x of[26,150]){c.fillStyle='#1d6d72';rr(c,x,62,76,80,12);c.fill();c.fillStyle='#f2ead8';rr(c,x+16,60,44,20,7);c.fill();c.fillStyle='#134c52';c.fillRect(x+36,84,4,50)}c.fillStyle='#e8745c';rr(c,60,20,34,18,5);c.fill();c.fillStyle='#ffffff16';c.beginPath();c.moveTo(40,0);c.lineTo(96,0);c.lineTo(30,h);c.lineTo(-20,h);c.fill()});
 const amber='#ffc04a';
 tex('depart',1024,256,(c,w,h)=>{c.fillStyle='#0b0a12';c.fillRect(0,0,w,h);c.fillStyle='#17141f';for(let i=0;i<6;i++)c.fillRect(14,58+i*32,w-28,28);c.textBaseline='middle';const F=(s,wt)=>c.font=`${wt||700} ${s}px "Atkinson Hyperlegible Mono","B612 Mono",monospace`;c.fillStyle=PAL.paper;dFont(c,'Departures',400,40,900);c.fillText('Departures',20,30);F(32);c.fillStyle=amber;c.textAlign='right';c.fillText('09:08',w-22,31);
  const R=[['09:12','Conference Quarter','4','On time'],['09:20','Harbourside','2','On time'],['09:31','Northgate Parkway','6','Delayed'],['09:40','Airport Express','1','On time'],['09:44','Millbrook','5','Cancelled'],['10:02','The Coast','7','On time']];
  R.forEach((r,i)=>{const y=73+i*32;F(23);c.textAlign='left';c.fillStyle=i?amber:'#ffe9b0';c.fillText(r[0],26,y);c.fillText(r[1],150,y);c.textAlign='center';c.fillText(r[2],640,y);c.textAlign='right';c.fillStyle=r[3]==='On time'?'#7df0b8':'#ff7d8e';c.fillText(r[3],w-26,y)});c.fillStyle='#00000038';for(let i=0;i<6;i++)c.fillRect(14,71+i*32,w-28,1.5)});
 tex('pfBoard',512,128,(c,w,h)=>{c.fillStyle='#0b0a12';c.fillRect(0,0,w,h);c.textBaseline='middle';c.fillStyle=amber;c.font='700 31px "Atkinson Hyperlegible Mono","B612 Mono",monospace';c.fillText('Conference Quarter',18,36);c.font='600 21px "Atkinson Hyperlegible Mono","B612 Mono",monospace';c.fillText('Calling at Halcyon only',18,78);c.fillStyle='#7df0b8';c.fillText('On time',18,106);c.fillStyle='#ffe9b0';dFont(c,'4',60,96,900);c.fillText('4',438,66)});
 tex('clockF',256,256,(c,w,h)=>{c.fillStyle='#fbf3e0';c.fillRect(0,0,w,h);c.translate(128,128);c.fillStyle='#1b1a22';for(let i=0;i<60;i++){c.save();c.rotate(i/60*6.2832);c.fillRect(i%5?-1:-3.4,-118,i%5?2:6.8,i%5?9:20);c.restore()}for(let i=1;i<13;i++){const a=i/12*6.2832;c.font='700 25px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText(['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i],Math.sin(a)*82,-Math.cos(a)*82)}
  const H=(a,l,q)=>{c.save();c.rotate(a);c.beginPath();c.moveTo(-q,14);c.lineTo(-q*.7,-l*.7);c.lineTo(0,-l);c.lineTo(q*.7,-l*.7);c.lineTo(q,14);c.fill();c.restore()};H((9+8/60)/12*6.2832,60,6);H(8/60*6.2832,96,4.4);c.fillStyle='#c8963c';c.beginPath();c.arc(0,0,8,0,7);c.fill()});
 // through the ticket office glass: a lamp, a rack of timetables, a mug that has seen everything
 tex('ticketIn',256,192,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffe6b8');g.addColorStop(1,'#c98f58');c.fillStyle=g;c.fillRect(0,0,w,h);for(let r=0;r<3;r++){c.fillStyle='#7a4a2a';c.fillRect(14,34+r*38,150,4);for(let i=0;i<13;i++){c.fillStyle=['#2f7f7c','#e8745c','#fbf3e0','#ffc23a','#3a4a8a'][(i*7+r*3)%5];c.fillRect(18+i*11,12+r*38+(i%3)*2,9,22-(i%3)*2)}}c.fillStyle='#2a1c18';rr(c,176,90,64,50,5);c.fill();c.fillStyle='#8fe6d0';rr(c,181,95,54,38,3);c.fill();c.fillStyle='#2f6a5a';for(let i=0;i<4;i++)c.fillRect(186,101+i*8,18+((i*17)%24),3);c.fillStyle='#5a3422';c.fillRect(0,150,w,42);c.fillStyle='#7a4a2c';c.fillRect(0,148,w,6);c.fillStyle='#fbf3e0';rr(c,40,128,20,22,4);c.fill();c.strokeStyle='#fbf3e0';c.lineWidth=4;c.beginPath();c.arc(62,138,7,-1.4,1.4);c.stroke();c.fillStyle='#3a4a8a';rr(c,92,96,46,54,14);c.fill()});
 tex('tvm',128,192,(c,w,h)=>{c.fillStyle='#12303c';c.fillRect(0,0,w,h);c.fillStyle='#c8f2ee';rr(c,10,12,w-20,96,6);c.fill();c.fillStyle='#12303c';dFont(c,'Where to?',w-36,26,900);c.textBaseline='middle';c.fillText('Where to?',18,30);['#e8745c','#ffc23a','#2f8a86','#7a68c8'].forEach((q,i)=>{c.fillStyle=q;rr(c,18+(i%2)*48,48+(i>>1)*27,43,22,4);c.fill()});c.fillStyle='#0a1a22';rr(c,20,122,40,10,3);c.fill();rr(c,70,118,38,24,3);c.fill();for(let i=0;i<6;i++){c.fillStyle='#8fb0b8';c.fillRect(74+(i%3)*11,121+(i>>1&1)*10,8,7)}c.fillStyle='#ffc23a';rr(c,18,156,92,24,5);c.fill();c.fillStyle='#12303c';dFont(c,'Coins welcome',84,15,800);c.fillText('Coins welcome',22,169)});
 const menu=(k,bg,fg,ac,T,L)=>tex(k,512,192,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=ac;c.textBaseline='middle';dFont(c,T,w-40,34,900);c.fillText(T,20,26);L.forEach((r,i)=>{const y=62+i*26;c.font='600 20px "Atkinson Hyperlegible Next","Atkinson Hyperlegible",sans-serif';c.fillStyle=r[2]?ac:fg;c.textAlign='left';c.fillText(r[0],20,y);c.textAlign='right';c.fillText(r[1],w-20,y);c.textAlign='left';c.fillStyle=fg+'30';c.fillRect(20,y+12,w-40,1)})});
 menu('menuB','#3a160e','#ffeedd','#ffc23a','Hot now',[['Cheese and onion','3.20'],['Steak','3.80'],['Cheese and onion, large','4.10',1],['Sausage roll','2.60'],['Tea or coffee','2.20']]);
 menu('coffeeB','#0f3336','#f2fbf6','#ffb8a0','Coffee',[['Flat white','3.10'],['Cappuccino','3.20'],['Oat anything','+0.40'],['Tea','2.20'],['Raised eyebrow','free',1]]);
 // a wall of magazines: every cover a different lie
 tex('papers',512,256,(c,w,h)=>{c.fillStyle='#2a1c18';c.fillRect(0,0,w,h);const Q=['#e8745c','#2f8a86','#ffc23a','#fbf3e0','#3a4a8a','#d8609a','#7a68c8','#8fc45a'],TT_=['HULL','WHICH VPN?','KNITS','LOCKS','PUZZLES','YES CHEF','BIRDS','TRAINS','MOTH','FERNS','THE COAST','NAPS'];for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=6+i*56,y=6+r*84,k=(i*5+r*3)%8;c.fillStyle=Q[k];c.fillRect(x,y,50,74);c.fillStyle=k===2||k===3?'#1b1a22':'#fff7ea';const t=TT_[(i+r*4)%12];c.textBaseline='top';dFont(c,t,44,14,900);c.fillText(t,x+3,y+4);c.fillStyle=Q[(k+3)%8];if((i+r)%3===0){c.beginPath();c.arc(x+25,y+46,16,0,7);c.fill()}else if((i+r)%3===1){c.beginPath();c.moveTo(x+6,y+68);c.lineTo(x+25,y+26);c.lineTo(x+44,y+68);c.fill()}else c.fillRect(x+10,y+28,30,34);c.fillStyle='#ffffff18';c.fillRect(x,y,8,74)}});
}
function buildStation(){
 stationTextures();
 region('station',{fog:[.78,.8,.86],fr:[120,560],day:1});const RG=G.regions.station;RG.amb=[.66,.64,.64];RG.sky=1;RG.skyK=.62;RG.lmCap=12;RG.lmPages={high:4,medium:3,low:2};
 const SUN=[.42,.74,.52];RG.skyBox=[660,-1,-92,814,34,64];G.sun.station={d:SUN,c:[1,.9,.74],k:2.8,c0:[736,6,-14],half:68,res:4096};
 const K=dr(),PT=(c,r)=>mt('white',c,.5,0,{r:r||.45}),BR_=MT.brass,FB=MT.fabric,WI=mt('white','#f2ece0',.5,0,{r:.4}),EM='#1f6a58',GRN=mt('white',EM,.5,0,{r:.35}),TL=mt('metro','#2f8a70',.25,0,{r:.16}),DK=mt('white','#1c2a2c',.5,0,{r:.4}),
  M={brick:mt('brick','#e0a078',.7,0,{r:.9}),stone:mt('limestone','#f4e4c8',.5,0,{r:.24}),plat:mt('platSurf','#f0e8dc',.5,0,{r:.85}),cope:mt('concrete','#efe8dc',.5,0,{r:.7}),tact:mt('tactile',0,2.5,0,{r:.8}),yellow:PT('#ffcf4a',.6),
   steel:mt('metal','#d8dce4',.5,0,{r:.3,m:.7}),wall:mt('ashlar','#ffeccb',1/2.4,0,{r:.8}),trim:mt('limestone','#fbf0da',.5,0,{r:.6}),board:mt('timber','#ffeed4',.5,0,{r:.8}),slate:mt('slate',0,.5,0,{r:.8}),sleep:mt('sleepers',0,1/2.6,0,{r:.95}),gravel:mt('gravel','#d8cec4',.5,0,{r:1}),
   rail:mt('metal','#8a8a90',.5,0,{r:.3,m:.8}),black:PT('#16161c',.4),oak:mt('oak',0,.6,0,{r:.45}),stoneW:mt('concrete','#e4dac8',.5,0,{r:.8}),lead:MT.plain('#5a5e66')};
 // long things are laid in pieces so no lightmap patch is longer than a page
 const longZ=(z0,z1,f,step)=>{step=step||24;for(let z=z0;z<z1-1e-6;z+=step)f(z,Math.min(z1,z+step))};
 const flo=(x0,z0,x1,z1,y,m,step)=>longZ(z0,z1,(a,b)=>floorQ(x0,a,x1,b,y,m),step);
 const mapR=(x0,z0,x1,z1,n,c)=>(MAPR.station=MAPR.station||[]).push({x0,z0,x1,z1,y:0,n,c:c||'#4a4a5a'});
 roomOf(700,20,772,48,9,0);roomOf(700,-66,772,20,16,0);
 /* ================= THE TRAIN SHED ================= */
 const ISL=[[704.55,715.45,'1','2'],[723.55,734.45,'3','4'],[742.55,753.45,'5','6'],[761.55,772,'7',null]];
 const TRK=[703,717,722,736,741,755,760],BEDS=[[700,704.55],[715.45,723.55],[734.45,742.55],[753.45,761.55]];
 // track beds: ballast, sleepers, rails, from the buffers out of the shed and away to the north
 G.lmK=1;
 for(const[x0,x1]of BEDS){flo(x0,SZN,x1,SZW,STB,M.gravel,26);quad([x1,STB,SZW],[x0,STB,SZW],[x0,0,SZW],[x1,0,SZW],M.brick,(x1-x0)*.7,.8)}
 for(const c of TRK){flo(c-1.3,SZN,c+1.3,11.2,STB+.012,M.sleep,26.2);for(const k of[-1,1])longZ(SZN,11.4,(a,b)=>box(c+k*.7175-.035,STB+.012,a,c+k*.7175+.035,STB+.17,b,M.rail,{col:false}),26.2);
  // buffer stop: a red beam on raked legs, two sprung buffers, a red lamp
  const RD=PT('#d8323c',.35);kSoft(c-1.15,STB+.72,11.2,c+1.15,STB+1.2,11.6,.06,RD,{});for(const k of[-.72,.72]){box(c+k-.09,STB,11.3,c+k+.09,STB+.9,11.5,K.st,{col:false});kBeam([c+k,STB+.8,11.5],[c+k,STB+.05,11.95],.1,.1,K.st);kTube([[c+k,STB+.94,11.2],[c+k,STB+.94,10.9]],.09,K.st,9);kDiscZ(c+k,STB+.94,10.88,.2,.05,K.k,14)}for(const k of[-.36,0,.36])box(c+k-.1,STB+.74,11.19,c+k+.1,STB+1.18,11.2,PT('#fbf3e6'),{col:false});box(c-.09,STB+1.2,11.32,c+.09,STB+1.42,11.48,MT.glow('#ff2a3a',2.2),{col:false,b:1})}
 // the platforms: tiled faces, a white coping, tactile strip and yellow line, an invisible rail so nobody steps off
 for(const[a,b]of ISL){flo(a,SZN,b,SZW,0,M.plat,26);for(let z=SZN;z<SZW;z+=26)surf(a,z,b,Math.min(SZW,z+26),0);
  for(const[e,s]of[[a,1],[b,-1]]){if(e>=771.9)continue;
   longZ(SZN,SZW,(z0,z1)=>{if(s>0)quad([e,STB,z0],[e,STB,z1],[e,0,z1],[e,0,z0],M.brick,(z1-z0)*.7,.8);else quad([e,STB,z1],[e,STB,z0],[e,0,z0],[e,0,z1],M.brick,(z1-z0)*.7,.8)},26);
   const X=(d0,d1)=>[Math.min(e+s*d0,e+s*d1),Math.max(e+s*d0,e+s*d1)];
   longZ(SZN,SZW,(z0,z1)=>{let[p,q]=X(-.03,.45);box(p,-.06,z0,q,.02,z1,M.cope,{col:false});[p,q]=X(.45,.85);box(p,0,z0,q,.012,z1,M.tact,{col:false});[p,q]=X(1,1.08);box(p,0,z0,q,.006,z1,M.yellow,{col:false})},26);
   const[p,q]=X(0,.06);colBox(p,SZN,q,SZW,0,1.6)}
  railing(a,SZN+.2,Math.min(b,771.8),SZN+.2,0,{h:1.1,m:GRN})}
 // the walkway across the ends of the tracks, behind the barriers
 floorQ(700,SZW,772,20,0,M.plat);surf(700,SZW,772,20,0);floorQ(700,19.4,772,20,.004,TL);
 for(const[x0,x1]of BEDS){colBox(x0,SZW,x1,SZW+.15,0,1.6);railing(x0+.1,SZW+.08,x1-.1,SZW+.08,0,{h:1.05,m:GRN});kPlanter(x0+.6,SZW+.35,x1-.6,SZW+.85,.5,0,GRN)}
 mapR(700,SZN,772,SZW,'Platforms','#3a3a44');mapR(700,SZW,772,20,'','#4a4a5a');
 // side walls: brick between stone-capped piers, a dado of emerald tile, and in every other bay something to look at
 const RIBZ=[];for(let k=0;k<=10;k++)RIBZ.push(20-8.6*k);
 for(const[x,s]of[[700,1],[772,-1]]){const t0=s>0?x-.4:x,t1=s>0?x:x+.4;longZ(SZN,20,(z0,z1)=>box(t0,STB,z0,t1,8,z1,M.brick,{col:true}),21.5);
  RIBZ.forEach((z,i)=>{if(z>19)return;const B=(a,b,y0,y1,d0,d1,m,c)=>kWall('v',x,s,z+a,z+b,y0,y1,d0,d1,m,c);B(-.4,.4,STB,7.3,0,.5,M.brick,1);B(-.48,.48,0,.5,0,.58,M.trim);B(-.5,.5,7.3,7.5,0,.6,M.trim);B(-.6,.6,7.5,8,0,.75,M.trim);
   const c=z+4.3;if(c<19&&x===772||x===772&&i>0){kWall('v',x,s,z+.4,z+8.2,0,1.5,0,.03,TL);kWall('v',x,s,z+.4,z+8.2,1.5,1.58,0,.06,M.trim);if(i%2)kLightbox('v',x,s,c,4.4,2.1,2.4,[superM('SLEEP|BADLY|ELSEWHERE','#fbf3e6',4.4,2.4),superM('MIND|THE GAP|MIND IT','#ffd166',4.4,2.4),superM('PASTY?|PASTY.','#ffb27a',4.4,2.4),superM('SEE IT|SAY IT|LOG IT','#8ff0c4',4.4,2.4)][(i>>1)%4],8);else kOnWall('v',x,s,c,3.6,2.1,2.7,MT['art'+((i>>1)%4)])}
   if(x===700&&z>-60){for(let k=0;k<3;k++){const a=z+1.6+k*2.1;kWall('v',x,s,a,a+1.5,1.4,3.6,0,.04,M.trim);kOnWall('v',x+s*.04,s,a+.75,1.3,1.5,2,[superM('HALCYON|has beds','#f6dcb0',1.3,2),superM('20|CTRL|ALT|CON','#ff8a98',1.3,2),superM('THE|COAST|10:02','#8fd8ff',1.3,2)][(k+i)%3])}}})}
 // the arch: white ribs, purlins, the roof skin (glass in the middle, boarded and slated at the sides), glazing bars
 {const N=24,P=[];for(let i=0;i<=N;i++){const x=700+72*i/N;P.push([x,SAR(x)])}
  for(const z of RIBZ){for(let i=0;i<N;i++){const[a,ya]=P[i],[b,yb]=P[i+1];kBeam([a,ya-.32,z],[b,yb-.32,z],.1,.5,WI,[0,0,1]);kBeam([a,ya-.08,z],[b,yb-.08,z],.34,.06,WI,[0,0,1]);kBeam([a,ya-.57,z],[b,yb-.57,z],.34,.06,WI,[0,0,1])}}
  for(let i=1;i<N;i++){const[x,y]=P[i];longZ(SZN,20,(z0,z1)=>box(x-.06,y-.2,z0,x+.06,y-.05,z1,WI,{col:false,b:1}),21.5)}
  for(let i=0;i<N;i++){const[a,ya]=P[i],[b,yb]=P[i+1],mid=(a+b)/2,glass=Math.abs(mid-736)<26,len=Math.hypot(b-a,yb-ya);
   if(glass){longZ(SZN,20,(z0,z1)=>quad([a,ya,z0],[b,yb,z0],[b,yb,z1],[a,ya,z1],MT.glass,1,1),43);
    for(let z=SZN+2.15;z<20;z+=2.15)if(!RIBZ.some(r=>Math.abs(r-z)<.3))kBeam([a,ya-.04,z],[b,yb-.04,z],.05,.07,WI,[0,0,1])}
   else longZ(SZN,20,(z0,z1)=>{quad([a,ya,z0],[b,yb,z0],[b,yb,z1],[a,ya,z1],M.board,len/1.2,(z1-z0)/1.2);quad([a,ya+.05,z0],[a,ya+.05,z1],[b,yb+.05,z1],[b,yb+.05,z0],M.slate,(z1-z0)/2,len/2)},21.5)}
  box(733.5,26,SZN,738.5,26.9,20,{side:WI,top:M.lead},{col:false});
  for(const z of[SZN,20])for(let i=0;i<N;i++){const[a,ya]=P[i],[b,yb]=P[i+1];kBeam([a,ya-.9,z],[b,yb-.9,z],.5,.5,WI,[0,0,1])}
  for(let i=0;i<N;i++){const[a,ya]=P[i],[b,yb]=P[i+1];const lo=12;if(Math.max(ya,yb)<=lo)continue;
   if(Math.min(ya,yb)>lo)quad([a,lo,19.9],[b,lo,19.9],[b,Math.min(ya,yb),19.9],[a,Math.min(ya,yb),19.9],MT.glass,1,1);
   if(ya<yb)tri([a,Math.max(lo,ya),19.9],[b,Math.max(lo,ya),19.9],[b,yb,19.9],MT.glass);else tri([a,Math.max(lo,yb),19.9],[b,Math.max(lo,yb),19.9],[a,ya,19.9],MT.glass)}
  for(let x=704;x<770;x+=4){const y=SAR(x);if(y>13)box(x-.05,12.6,19.85,x+.05,y-.1,19.95,WI,{col:false})}
  // trusses of lamps slung between the ribs, over every island
  for(const[a,b]of ISL){const x=(a+Math.min(b,771))/2;for(let k=1;k<9;k+=2){const z=RIBZ[k]-4.3;kTube([[x,7.2,z],[x,SAR(x)-.6,z]],.012,K.k,4);kLathe(x,6.5,z,[[0,.42],[.06,.44],[.3,.26],[.62,.1],[.7,.05]],GRN,22);kDisc(x,6.52,z,.4,MT.glow('#fff0d2',1.9),22,1);if(k<8)addLight(x,6.3,z,[1,.92,.76],13,.9,1)}}}
 // light thrown up into the boarded sides of the roof
 for(const x of[706.5,765.5])for(const z of[12,-6,-24,-42,-58])addLight(x,8.6,z,[1,.9,.74],15,1);
 // cast-iron lamps down the platforms: a fluted column, two arms, two opal globes, two baskets of flowers
 const post=(x,z,lit)=>{kLathe(x,0,z,[[0,.17],[.08,.17],[.12,.12],[.5,.1],[.56,.14],[.62,.075],[2.3,.055],[2.36,.09],[2.42,.055],[3.7,.045],[3.74,.08],[3.86,.02],[3.95,0]],GRN,12);for(const s of[-1,1]){kTube([[x,3.35,z],[x+s*.3,3.62,z],[x+s*.62,3.6,z],[x+s*.66,3.44,z]],.022,GRN,6);kLathe(x+s*.66,3.08,z,[[0,0],[.03,.09],[.12,.17],[.2,.175],[.3,.12],[.36,.07]],MT.glow('#fff0d2',1.7),14);kLathe(x+s*.66,3.42,z,[[0,.09],[.05,.05]],BR_,9);
   if(lit){kTube([[x+s*.1,2.5,z],[x+s*.52,2.52,z],[x+s*.52,2.38,z]],.012,GRN,5);kLathe(x+s*.52,2.05,z,[[0,0],[.08,.14],[.2,.2]],PT('#3a2a20',.9),10);kFoliage(x+s*.52,z,2.2,.52,3,x+z+s)}}colBox(x-.14,z-.14,x+.14,z+.14,0,3);if(lit)addLight(x,3,z,[1,.89,.7],8.5,.8)};
 for(const z of[6,-8,-22,-36,-50])post(729,z,z>-40);for(const z of[4,-16,-36])post(710,z,z>-30);for(const z of[4,-16,-36])post(748,z,z>-30);post(766.5,-2,true);post(766.5,-24);
 /* platform furniture */
 {for(const[a,b,l,r]of ISL){const cx=(a+Math.min(b,771.8))/2;for(const x of[cx-1.6,cx+1.6])box(x-.05,0,10.81,x+.05,3.5,10.91,GRN,{col:false});kSoft(cx-1.8,3.4,10.74,cx+1.8,4.3,10.98,.05,GRN,{});for(const s of[-1,1]){kSuper('h',10.86+s*.12,s,cx,3.3,3.46,.78,r?(s>0?l+'   '+r:r+'   '+l):l,'#fff4dc');if(r)kWall('h',10.86,s,cx-.03,cx+.03,3.56,4.14,.12,.13,PT('#ffcf4a'))}colBox(cx-1.7,10.75,cx+1.7,10.97,0,2)}
  // the platform 4 indicator over the train
  kSoft(727.3,3,6.84,730.7,3.94,7.16,.05,M.black,{});for(const s of[-1,1])kOnWall('h',7+s*.16,s,729,3.1,3.08,.78,mt('pfBoard',0,1,1,{k:1.35}));for(const x of[727.6,730.4])box(x-.05,0,6.95,x+.05,3,7.05,GRN);
  const bench=(x,z)=>{for(const s of[-1,1]){for(let i=0;i<4;i++)box(x+s*(.05+i*.11),.44,z-1.1,x+s*(.14+i*.11),.475,z+1.1,M.oak,{col:false,b:1});for(let i=0;i<3;i++)box(x+s*.02,.56+i*.13,z-1.1,x+s*.05,.66+i*.13,z+1.1,M.oak,{col:false})}for(const d of[-1,0,1]){kTube([[x-.46,.42,z+d],[x-.42,.02,z+d]],.024,GRN,6);kTube([[x+.46,.42,z+d],[x+.42,.02,z+d]],.024,GRN,6);kTube([[x-.48,.43,z+d],[x+.48,.43,z+d]],.02,GRN,6);kTube([[x,.43,z+d],[x,.96,z+d]],.024,GRN,6)}colBox(x-.48,z-1.1,x+.48,z+1.1,0,.92)};
  for(const z of[0,-12,-28])bench(729,z);for(const z of[-2,-26])bench(710,z);for(const z of[-6,-26])bench(748,z);kBin(729,-6,0,EM);kBin(729,-20,0,EM);kBin(748,-10,0,EM);
  kVend('v',728.6,-1,-14.5,0,0);kVend('v',728.6,1,-14.5,0,1);box(728.56,.05,-15,728.64,1.95,-14,K.k);
  // the waiting shelter: curved glass, an oak bench, one heater that works
  {const x0=726.4,x1=731.6,z0=-46,z1=-40,g=MT.glass;for(let i=0;i<8;i++){const a=-.5+i/8,b=-.5+(i+1)/8,Y=t=>2.75-1.1*t*t,X=t=>729+t*6;quad([X(a),Y(a),z1+.3],[X(b),Y(b),z1+.3],[X(b),Y(b),z0-.3],[X(a),Y(a),z0-.3],g,1,1)}for(const z of[z0-.3,(z0+z1)/2,z1+.3]){const p=[];for(let i=0;i<=8;i++){const t=-.5+i/8;p.push([729+t*6,2.75-1.1*t*t,z])}kTube(p,.035,GRN,6)}
   for(const[x,z]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1]])box(x-.05,0,z-.05,x+.05,2.5,z+.05,GRN);box(x0,.12,z0-.01,x1,2.3,z0+.01,g,{col:false});box(x0-.01,.12,z0,x0+.01,2.3,z1,g,{col:false});box(x1-.01,.12,z0,x1+.01,2.3,z1,g,{col:false});for(const y of[.12,2.3]){box(x0,y-.03,z0-.03,x1,y+.03,z0+.03,GRN,{col:false,b:1});for(const x of[x0,x1])box(x-.03,y-.03,z0,x+.03,y+.03,z1,GRN,{col:false,b:1})}colBox(x0,z0-.05,x1,z0+.05,0,2.4);colBox(x0-.05,z0,x0+.05,z1,0,2.4);colBox(x1-.05,z0,x1+.05,z1,0,2.4);
   kSeatBench(729,z0+.45,4.4,'x',0,{w:.5,m:M.oak,led:0});kLine(727.2,z0+1.4,730.8,z0+1.4,2.4,2.6,'#ffb27a',5,.7)}
  // luggage, forgotten or resting; a trolley of parcels; a cello
  for(const[x,z,c,h]of[[727.8,-1.2,'#e8745c',.62],[730.2,-12.7,'#2f7f7c',.7],[730.25,-13.1,'#ffc23a',.5],[709,-3.4,'#3a4a8a',.66],[749.1,-7,'#d8609a',.6]])kSuitcase(x,0,z,c,h,h*.7);
  {const x=747,z=9;kSoft(x-.7,.24,z-1,x+.7,.32,z+1,.02,M.oak,{b:1});for(const a of[-.55,.55])for(const b of[-.75,.75])kDiscX(x+a+.05,.14,z+b,.14,K.k,1,12);for(const a of[-.55,.55])for(const b of[-.75,.75])kDiscX(x+a-.03,.14,z+b,.14,K.k,-1,12);kTube([[x-.6,.3,z+.98],[x-.6,1.1,z+1.05],[x+.6,1.1,z+1.05],[x+.6,.3,z+.98]],.02,BR_,6);let i=0;for(const[a,b,w,h,d]of[[-.62,-.9,.6,.5,.7],[.02,-.92,.6,.4,.6],[-.6,-.1,.8,.44,.8],[.24,-.2,.4,.6,.7],[-.5,-.8,.5,.34,.5]]){kCarton(x+a+w/2,.32+(i>3?.5:0),z+b+d/2,w,h,d,i);i++}colBox(x-.7,z-1,x+.7,z+1.1,0,1.1)}}
 /* ================= THE TRAINS ================= */
 // the train on Platform 4 is a model of its own (09d_train.js), so it can pull out of the station; this one stays
 {const gm={body:c=>mt('white',c,.5,0,{r:.24,m:.12}),glass:c=>mt('white',c,.5,0,{r:.06,m:.5}),win:()=>mt('trainWin',0,1,1,{k:.62}),lampR:()=>MT.glow('#ff3040',2),lampW:()=>MT.glow('#fff4d8',2.2)};
  trainForm(755,4.4,3,23.4,{body:'#25386e',band:'#ffc23a',door:'#ffc23a',roof:'#aab0ba'},(kd,q,n,uv,col)=>pq(q[0],q[1],q[2],q[3],gm[kd](col),n,kd==='win'?[[0,0],[1,0],[1,1],[0,1]]:[[0,0],[uv[0],0],[uv[0],uv[1]],[0,uv[1]]]),{wheel:(x,y,z,s)=>kDiscX(x+s*.12,y,z,.42,K.st,s,14)});colBox(753.4,-70,756.6,8,-1,3.2);
  vfx('smoke',{b0:[755,3.7,-30],n:12,size:.25,col:[.75,.75,.78],op:.08,sp:.5})}
 /* ================= THE CONCOURSE ================= */
 const CY=12;
 // the floor: honey stone in a frame of emerald and brass, a compass where the two routes cross
 floorQ(700.2,20,771.8,47.8,0,M.stone);surf(700.2,20,771.8,47.8,0);mapR(700,20,772,48,'Concourse','#4a4a5a');
 {const E=mt('marble','#2f7a62',.4,0,{r:.18}),C=mt('marble','#e07a5c',.4,0,{r:.18}),F=(a,b,c,d,h,m)=>floorQ(a,b,c,d,h,m);for(const[a,b,c,d]of[[700.7,22.6,771.3,23.2],[700.7,46.6,771.3,47.2],[700.7,23.2,701.3,46.6],[770.7,23.2,771.3,46.6]])F(a,b,c,d,.004,E);for(const[a,b,c,d]of[[701.45,23.36,770.55,23.4],[701.45,46.4,770.55,46.44],[701.45,23.4,701.49,46.4],[770.51,23.4,770.55,46.4]])F(a,b,c,d,.006,BR_);for(const x of[712,724,748,760])F(x-.02,23.4,x+.02,46.4,.005,BR_);
  const cx=736,cz=34;kDisc(cx,.006,cz,5.4,E,56);kDisc(cx,.008,cz,5.2,M.stone,56);kDisc(cx,.01,cz,4.3,E,56);kDisc(cx,.012,cz,4.24,mt('marble','#fbf0dc',.4,0,{r:.18}),56);for(let i=0;i<16;i++){const a=i/16*6.2832,l=i%4===0?4.1:i%2===0?3.1:2.1,w=i%4===0?.75:.5,P=(q,r)=>[cx+Math.sin(q)*r,.015+(i%4===0?.004:i%2===0?.002:0),cz-Math.cos(q)*r],N=[0,1,0];pt([cx,.015,cz],P(a+.39*.5,w),P(a,l),i%4===0?E:BR_,[N,N,N]);pt([cx,.015,cz],P(a,l),P(a-.39*.5,w),i%4===0?C:mt('marble','#d8b070',.4,0,{r:.18}),[N,N,N])}kDisc(cx,.022,cz,.3,BR_,24);[['N',0],['E',1],['S',2],['W',3]].forEach(([t,k])=>{const a=k*1.5708;kSuper2(cx+Math.sin(a)*4.72,cz-Math.cos(a)*4.72,.02,.5,.5,t,'#1f6a58')})}
 // the south wall: three great arched portals and two arched windows, piers between, a frieze
 const ARW=[[709.5,5.4,2.6,10.4],[724,6.4,0,10.4],[736,6.4,0,10.4],[748,6.4,0,10.4],[762.5,5.4,2.6,10.4]];
 for(const[x,w,y0,y1]of ARW)door('h',48,x,w,y1-y0,y0,1);
 door('v',700,42.6,1.3,2.3,0,1);
 wallLine('v',700,20,47.8,0,CY,M.wall,1);wallLine('v',772,20,47.8,0,CY,M.wall,-1);wallLine('h',48,700,772,0,CY,M.wall,-1);
 for(const[x,w,y0,y1]of ARW){const r=w/2,sy=y1-r,n=16,z0=47.8,z1=48;for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n,A=[x+Math.cos(a)*r,sy+Math.sin(a)*r],Bb=[x+Math.cos(b)*r,sy+Math.sin(b)*r],uv=[[A[0]/2.4,A[1]/2.4],[Bb[0]/2.4,Bb[1]/2.4],[Bb[0]/2.4,y1/2.4],[A[0]/2.4,y1/2.4]],N=[0,0,-1],S=[0,0,1];
   pq([A[0],A[1],z0],[Bb[0],Bb[1],z0],[Bb[0],y1,z0],[A[0],y1,z0],M.wall,[N,N,N,N],uv);pq([A[0],A[1],z1],[Bb[0],Bb[1],z1],[Bb[0],y1,z1],[A[0],y1,z1],M.wall,[S,S,S,S],uv);const na=[-Math.cos(a),-Math.sin(a),0],nb=[-Math.cos(b),-Math.sin(b),0];pq([A[0],A[1],z0],[Bb[0],Bb[1],z0],[Bb[0],Bb[1],z1],[A[0],A[1],z1],M.trim,[na,nb,nb,na],[[0,0],[1,0],[1,.2],[0,.2]])}
  const p=[[x+r+.1,y0,z0-.03]];for(let i=0;i<=n;i++){const a=Math.PI*i/n;p.push([x+Math.cos(a)*(r+.1),sy+Math.sin(a)*(r+.1),z0-.03])}p.push([x-r-.1,y0,z0-.03]);kTube(p,.13,M.trim,6);kSoft(x-.24,y1-.1,z0-.3,x+.24,y1+.5,z0+.02,.05,M.trim,{});
  // white glazing bars, a fanlight like half a wheel
  const g=47.92,bar=(a,b,c,d,t)=>box(Math.min(a,c)-t,Math.min(b,d),g-.04,Math.max(a,c)+t,Math.max(b,d),g+.04,WI,{col:false,b:1});quad([x+r,y0,g],[x-r,y0,g],[x-r,sy,g],[x+r,sy,g],MT.glass,1,1);for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n;tri([x,sy,g],[x+Math.cos(b)*r,sy+Math.sin(b)*r,g],[x+Math.cos(a)*r,sy+Math.sin(a)*r,g],MT.glass)}
  for(let i=0;i<=4;i++)bar(x-r+w*i/4,y0,x-r+w*i/4,sy,.045);box(x-r,sy-.07,g-.06,x+r,sy+.07,g+.06,WI,{col:false,b:1});for(let i=1;i<8;i++){const a=Math.PI*i/8;kBeam([x+Math.cos(a)*r*.36,sy+Math.sin(a)*r*.36,g],[x+Math.cos(a)*r,sy+Math.sin(a)*r,g],.06,.06,WI)}{const q=[];for(let i=0;i<=12;i++){const a=Math.PI*i/12;q.push([x+Math.cos(a)*r*.36,sy+Math.sin(a)*r*.36,g])}kTube(q,.035,WI,5)}
  if(!y0){box(x-r,3,g-.06,x+r,3.12,g+.06,WI,{col:false,b:1});for(const s of[-1,1])kTube([[x+s*.16,.85,g-.1],[x+s*.16,1.65,g-.1]],.022,BR_,7);box(x-r,0,g-.05,x+r,.24,g+.05,GRN,{col:false});colBox(x-r,47.7,x+r,48,0,6);kSoft(x-1.7,3.2,g-.24,x+1.7,3.72,g-.1,.04,GRN,{});kSuper('h',g-.24,-1,x,3.1,3.26,.4,x===736?'Taxis':'Way out','#fff4dc')}
  else{box(x-r-.2,y0-.16,z0-.34,x+r+.2,y0,z1,M.trim,{col:false,b:1})}}
 // piers with lamps, the tile dado, the cornice and a line of gold lettering
 {const pier=(o,f,s,a)=>{const B=(p,q,y0,y1,d0,d1,m,c)=>kWall(o,f,s,a+p,a+q,y0,y1,d0,d1,m,c);B(-.5,.5,0,10.7,0,.28,M.wall,1);B(-.6,.6,0,.5,0,.38,GRN);B(-.56,.56,.5,1.7,0,.32,TL);B(-.6,.6,1.7,1.8,0,.36,M.trim);B(-.58,.58,10,10.12,0,.34,BR_);B(-.62,.62,10.3,10.7,0,.4,M.trim);kSconce(o,f+s*.28,s,a,3.5,'#fff0d2',7,.75)},dado=(o,f,s,a0,a1)=>{for(const[p,q]of kRuns(o,o==='h'?48:f<710?700:772,a0,a1,0,1.6,.2)){if(q-p<.3)continue;kWall(o,f,s,p,q,0,.2,0,.06,GRN);kWall(o,f,s,p,q,.2,1.7,0,.03,TL);kWall(o,f,s,p,q,1.7,1.8,0,.08,M.trim)}};
  for(const a of[704.4,715.8,730,742,756.2,767.6])pier('h',47.8,-1,a);for(const a of[22,32.2,40.4])pier('v',700.2,1,a);dado('h',47.8,-1,700.2,771.8);dado('v',700.2,1,20,47.8);
  for(const[o,f,s,a0,a1]of[['h',47.8,-1,700.2,771.8],['v',700.2,1,20.2,47.8],['v',771.8,-1,20.2,47.8],['h',20.2,1,700.2,771.8]]){kWall(o,f,s,a0,a1,10.7,10.95,0,.42,M.trim);kWall(o,f,s,a0,a1,10.95,11.7,0,.12,mt('white','#1f6a58',.5,0,{r:.5}));kWall(o,f,s,a0,a1,11.7,11.86,0,.5,M.trim);kWall(o,f,s,a0,a1,11.86,12,0,.62,M.trim);kWall(o,f,s,a0,a1,10.66,10.7,.36,.4,MT.glow('#ffe6bc',1.5))}
  kSuper('h',47.68,-1,736,22,11.02,.62,'CENTRAL STATION','#ffdc92');kSuper('h',47.68,-1,712,12,11.1,.46,'WEST TO THE COAST','#ffdc92');kSuper('h',47.68,-1,760,12,11.1,.46,'NORTH TO THE CITY','#ffdc92');kSuper('v',700.32,1,34,16,11.1,.46,'EST. 1868, LATE SINCE','#ffdc92');kSuper('v',771.68,-1,34,16,11.1,.46,'TRAINS, PASTIES, REGRETS','#ffdc92')}
 // the screen wall over the barrier line, on a riveted girder
 box(700,7.1,19.8,772,CY,20.2,M.wall,{col:false});box(700.2,6.4,19.74,771.8,7.1,20.26,WI,{col:false,b:1});for(const y of[6.36,7.06])box(700.2,y,19.62,771.8,y+.08,20.38,WI,{col:false,b:1});for(let i=0;i<48;i++)box(701+i*1.5-.03,6.44,19.68,701+i*1.5+.03,7.06,20.32,WI,{col:false});for(let i=0;i<5;i++){const x=707+i*14.5;if(Math.abs(x-736)<9)continue;kDiscZ(x,8.9,20.24,1.1,.06,M.trim,30);kDiscZ(x,8.9,20.28,.96,.05,GRN,30);kSuper('h',20.31,1,x,1.4,8.3,1.2,'CS','#ffdc92')}
 // the glass roof on a white steel diagrid, held up by two steel trees
 box(700.2,CY,20.2,771.8,CY+.04,47.8,MT.glass,{col:false});
 {const bx0=700.2,bx1=771.8,bz0=20.2,bz1=47.8,sp=6;const clip=(x,z,dx,dz)=>{let t0=-1e9,t1=1e9;for(const[p,d,lo,hi]of[[x,dx,bx0,bx1],[z,dz,bz0,bz1]]){if(Math.abs(d)<1e-9)continue;let a=(lo-p)/d,b=(hi-p)/d;if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b)}return t1>t0?[[x+dx*t0,z+dz*t0],[x+dx*t1,z+dz*t1]]:null};
  for(let c=bx0-30;c<bx1+30;c+=sp){for(const[dx,dz,yo]of[[1,1,0],[1,-1,.02]]){const s=clip(c,bz0,dx,dz);if(!s)continue;kBeam([s[0][0],CY-.2-yo,s[0][1]],[s[1][0],CY-.2-yo,s[1][1]],.3,.16,WI,[0,1,0])}}
  for(const[tx,tz]of[[718,34],[754,34]]){kLathe(tx,0,tz,[[0,.62],[.1,.6],[.16,.46],[1.2,.36],[3.4,.28],[5.2,.3],[6.2,.38]],WI,26);kRing(tx,.18,tz,.5,.03,BR_,26,6);for(let i=0;i<8;i++){const a=i*.7854+.3927,R=i%2?6.4:5,P=(t,y)=>[tx+Math.cos(a)*t,y,tz+Math.sin(a)*Math.min(t,5.4)];kTube([P(.18,5.4),P(.7,7.4),P(2.2,9.6),P(R*.72,10.9),P(R,11.7)],[.2,.17,.14,.11,.08],WI,9)}
   // a round bench under each, planted, lit from inside
   kLathe(tx,0,tz,[[0,1.28],[.08,1.28],[.09,1.42],[.4,1.46],[.44,1.5]],GRN,34);kLathe(tx,.44,tz,[[0,1.52],[.05,1.52],[.05,1.0],[-.02,.98]],M.oak,34);kRing(tx,.06,tz,1.33,.018,MT.glow('#ffe2b0',1.8),34,4);kDisc(tx,.42,tz,1,PT('#2e2018',.95),24);for(let i=0;i<9;i++){const a=i*.698;kFoliage(tx+Math.cos(a)*.74,tz+Math.sin(a)*.74,.42,.62,[0,3,1][i%3],i+tx)}colBox(tx-1.1,tz-1.45,tx+1.1,tz+1.45,0,.9);colBox(tx-1.45,tz-1.1,tx+1.45,tz+1.1,0,.9);for(const q of[-1,1])addLight(tx+q*2.4,8.4,tz,[1,.93,.8],12,.8)}}
 // the departures board, and the clock everyone agrees to meet under
 {const z=22.6;kSoft(726.6,5.9,z-.2,745.4,8.85,z+.2,.08,DK,{});for(const s of[-1,1])kOnWall('h',z+s*.2,s,736,18.4,6.1,2.56,mt('depart',0,1,1,{k:1.35}));box(726.6,8.85,z-.22,745.4,8.95,z+.22,BR_,{col:false});box(726.6,5.82,z-.22,745.4,5.9,z+.22,BR_,{col:false,b:1});for(const x of[729,743])kTube([[x,8.95,z],[x,CY-.3,z]],.035,WI,7);addLight(736,5.6,25.4,[1,.86,.6],11,.8);
  const cz=30,cy=7.7,r=.86;kTube([[736,cy+r,cz],[736,CY-.25,cz]],.035,BR_,8);kLathe(736,cy-r*1.02,cz,[[0,0],[.1,r*.46],[r*.5,r*.85],[r*1.02,r*.98],[r*1.54,r*.85],[r*1.94,r*.46],[r*2.04,.05],[r*2.2,.05]],BR_,28);for(let i=0;i<4;i++){const a=i*1.5708,n=[Math.sin(a),0,Math.cos(a)],u=[n[2],0,-n[0]],R=.7,D=r*.99,N=[n,n,n],P=(q)=>[736+n[0]*D+u[0]*Math.cos(q)*R,cy+Math.sin(q)*R,cz+n[2]*D+u[2]*Math.cos(q)*R],T=q=>[.5+Math.cos(q)*.47,.5+Math.sin(q)*.47];for(let k=0;k<24;k++){const p=k/24*6.2832,q=(k+1)/24*6.2832;pt([736+n[0]*D,cy,cz+n[2]*D],P(p),P(q),mt('clockF',0,1,1,{k:1.05}),N,[[.5,.5],T(p),T(q)])}const ring=[];for(let k=0;k<=28;k++)ring.push(P(k/28*6.2832));kTube(ring,.05,BR_,6)}}
 // the barrier line: gates every 1.4 m with glass paddles shut; one wide gate open opposite Platforms 3 and 4
 {const z0=20.5,z1=21.5,GC=PT('#eef0f0',.28),pad=mt('white','#bfeee0',.5,0,{glass:1});for(let k=0;k<=34;k++){if(k===13)continue;const x=712+1.4*k,ok=k===12||k===14;kSoft(x-.14,.04,z0-.06,x+.14,1.0,z1+.06,.1,GC,{});box(x-.11,0,z0,x+.11,.05,z1,K.k,{col:false});box(x-.1,1.0,z0+.1,x+.1,1.012,z1-.1,DK,{col:false});box(x-.06,1.012,z0+.62,x+.06,1.018,z0+.84,MT.glow(ok?'#7df0b8':'#ff6478',2),{col:false});box(x-.142,.3,z0+.14,x+.142,.33,z1-.14,MT.glow(ok?'#7df0b8':'#ffb27a',1.4),{col:false});colBox(x-.15,z0,x+.15,z1,0,1.1);
   if(k<34&&k!==12)for(const[a,b]of[[x+.15,x+.69],[x+.71,x+1.25]]){box(a,.34,z0+.48,b,1.24,z0+.52,pad,{col:false});box(a,1.24,z0+.475,b,1.262,z0+.525,MT.glow('#aef5e0',1.1),{col:false});colBox(a,z0+.4,b,z0+.6,0,1.2)}}
  for(const[x0,x1]of[[700.2,711.85],[759.75,771.8]]){box(x0,.1,20.98,x1,1.2,21.0,pad,{col:false});box(x0,1.2,20.95,x1,1.26,21.03,BR_,{col:false,b:1});for(let x=x0+.1;x<x1;x+=1.9)box(x-.025,0,20.96,x+.025,1.2,21.02,K.st,{col:false});colBox(x0,20.9,x1,21.05,0,1.3)}
  for(const x of[728.75,731.65])kTube([[x,1,21],[x,2.8,21]],.035,GRN,8);kSoft(728.6,2.5,20.88,731.8,3.02,21.12,.05,GRN,{});for(const s of[-1,1])kSuper('h',21+s*.12,s,730.2,3,2.56,.4,s>0?'Platforms 3, 4':'Way out','#fff4dc')}
 // the west wall: the ticket office, machines, left luggage
 {const f=700.2,B=(a,b,y0,y1,d0,d1,m,c)=>kWall('v',f,1,a,b,y0,y1,d0,d1,m,c);B(23.2,31.4,0,1.05,0,.5,mt('walnut',0,.6,0,{r:.4}),1);B(23.1,31.5,1.05,1.12,0,.66,mt('marbleDark',0,.4,0,{r:.18}));for(const a of[23.2,25.78,28.42,31])B(a,a+.4,1.12,3.3,0,.42,mt('walnut',0,.6,0,{r:.4}));B(23.1,31.5,3.3,3.96,0,.5,GRN);B(23,31.6,3.96,4.08,0,.62,BR_);kSuper('v',f+.5,1,27.3,7.4,3.38,.5,'Ticket Office','#fff4dc');
  for(let i=0;i<3;i++){const c=24.7+i*2.62;kOnWall('v',f+.02,1,c,2.2,1.12,2.16,mt('ticketIn',0,1,1,{k:i===1?.32:1}));kWall('v',f,1,c-1.1,c+1.1,1.12,3.3,.34,.35,MT.glass);for(const d of[-.6,.6])B(c+d-.02,c+d+.02,1.12,3.3,.33,.38,BR_);B(c-1.1,c+1.1,2.5,2.54,.33,.38,BR_);B(c-.3,c+.3,1.12,1.16,.2,.6,BR_);if(i===1){B(c-1.06,c+1.06,1.4,2.9,.36,.37,PT('#d8c8a8',.9));kSuper('v',f+.375,1,c,1.7,1.95,.4,'BACK AT TEN','#c43a3a')}else addLight(f+1.4,2.7,c,[1,.84,.6],4.5,.5)}
  for(let i=0;i<4;i++){const z=33.6+i*1.4,CB=PT(['#e8745c','#2f8a86','#e8745c','#2f8a86'][i],.3);kSoft(f,.06,z-.45,f+.62,1.86,z+.45,.07,CB,{});box(f,0,z-.4,f+.56,.07,z+.4,K.k,{col:false});colBox(f,z-.45,f+.62,z+.45,0,1.8);kOnWall('v',f+.62,1,z,.72,.62,1.08,mt('tvm',0,1,1,{k:1.15}))}kSuper('v',f,1,35.7,5,2.5,.5,'Any machine, any mood','#1f6a58');addLight(f+1.6,2.4,35.7,[.8,.95,1],4.5,.4);
  for(const[c,t]of[[42.6,'Left luggage and teas'],[45.9,'Toilets']]){const open=c<44;B(c-.7,c-.54,0,2.4,0,.14,M.trim);B(c+.54,c+.7,0,2.4,0,.14,M.trim);B(c-.7,c+.7,2.24,2.4,0,.14,M.trim);if(!open)B(c-.54,c+.54,0,2.24,0,.05,GRN);if(!open)kDiscX(f+.055,1.62,c,.2,mt('white','#dff0ea',.5,0,{r:.1}),1,20);if(!open)kTube([[f+.08,.95,c+.4],[f+.08,1.2,c+.4]],.016,BR_,6);kSuper('v',f,1,c,2.1,2.52,.36,t,'#1f6a58')}}
 /* the east wall: Pasty Palace, Platform Coffee, Paper & Co. Real shops: a counter, a back bar, lamps, a striped blind */
 const shop=(z0,z1,name,c1,c2,menu,kind)=>{const x0=765.6,x1=766.6,f=771.8,mid=(z0+z1)/2,W1=PT(c1,.4),TI=mt('metro',c1,.25,0,{r:.2}),wl=mt('walnut',0,.6,0,{r:.4});
  box(x1,0,z0,f,.02,z1,M.oak,{col:false});kWall('v',f,-1,z0,z1,0,3.6,0,.04,TI);for(const z of[z0,z1-.18])box(x0,0,z,f,3.6,z+.18,W1);box(x0+.6,3.5,z0,f,3.62,z1,W1,{col:false,b:1});box(x0-.12,3.1,z0-.08,x0+.34,4.0,z1+.08,W1,{col:false,b:1});box(x0-.16,4.0,z0-.12,x0+.38,4.1,z1+.12,BR_,{col:false});box(x0-.14,3.06,z0-.08,x0-.1,3.1,z1+.08,MT.glow('#ffe2b0',1.7),{col:false,b:1});kOnWall('v',x0-.12,-1,mid,z1-z0-.7,3.22,.66,mt(superM(name,'#fff2d8',z1-z0-.7,.66).t,0,1,1,{k:1.35,cut:1}));colBox(x1,z0,f,z1,0,3.6);
  box(x0+.04,.1,z0+.4,x1-.06,1.02,z1-.4,wl);for(let i=0;i<Math.floor((z1-z0-.8)/.16);i++)box(x0,.12,z0+.42+i*.16,x0+.04,1.0,z0+.54+i*.16,i%2?PT(c2,.5):W1,{col:false});box(x0+.08,0,z0+.44,x1-.1,.1,z1-.44,K.k,{col:false});kSoft(x0-.08,1.02,z0+.36,x1,1.1,z1-.36,.02,MT.marble,{b:1});colBox(x0-.05,z0+.36,x1,z1-.36,0,1.1);
  kPastryCase(x0+.06,z0+.9,x0+.62,mid+.4,1.1,.5,'w');kOnWall('v',x1+.9,-1,mid,z1-z0-1.6,2.42,.98,mt(menu,0,1,1,{k:1.15}));kWall('v',x1+.92,-1,z0+.7,z1-.7,2.36,3.46,-.04,.0,K.k);
  // the back bar: shelves of the thing they sell, lit from under
  box(f-.6,0,z0+.2,f-.04,.92,z1-.2,wl,{col:false});box(f-.64,.92,z0+.2,f-.04,.98,z1-.2,MT.marble,{col:false,b:1});for(const y of[1.5,2.0]){box(f-.34,y,z0+.3,f-.04,y+.04,z1-.3,M.oak,{col:false,b:1});box(f-.06,y-.03,z0+.3,f-.045,y,z1-.3,MT.glow('#ffdca0',1.6),{col:false,b:1})}
  if(kind){kBottles('v',f-.04,-1,z0+.4,z1-.4,1.54,.12,4);for(let i=0;i<16;i++)kMug(f-.2,2.04,z0+.5+i*.34,['#fbf3e6','#ffb8a0','#2f8a86'][i%3]);G.arc=null;{const ez=mid+.2,ch=MT.chrome;kSoft(f-.56,.98,ez-.5,f-.1,1.42,ez+.5,.05,ch,{});for(const d of[-.24,.24]){kTube([[f-.6,1.2,ez+d],[f-.86,1.17,ez+d]],.016,K.k,5);kLathe(f-.66,1.14,ez+d,[[0,.04],[.07,.045]],ch,10)}}}
  else{for(let r=0;r<2;r++)for(let i=0;i<13;i++)kPastry(f-.2,1.545+r*.5,z0+.55+i*.46,[0,1,4][(i+r)%3],i);for(let i=0;i<2;i++){const z=z0+1.6+i*2.2;kSoft(f-.58,.98,z-.6,f-.08,1.46,z+.6,.04,MT.chrome,{});box(f-.6,1.05,z-.5,f-.58,1.38,z+.5,MT.glow('#ff9a4a',1.2),{col:false})}}
  box(x0+.1,1.1,z1-1.7,x0+.5,1.36,z1-1.24,DK,{col:false});box(x0+.16,1.36,z1-1.64,x0+.2,1.62,z1-1.3,DK,{col:false});box(x0+.2,1.38,z1-1.62,x0+.204,1.6,z1-1.32,MT.glow('#bfeee0',1),{col:false});for(let i=0;i<3;i++){const z=z0+1.4+i*(z1-z0-2.8)/2;kPendant(x0+.45,3.5,z,.95,.17,'#ffe0a8',4.4,.5,c2)}kAwning('v',x0-.12,-1,mid,z1-z0+.1,3.04,.9,.34,c1,'#fff4e4')};
 shop(22.5,29.5,'Pasty Palace','#c9452e','#ffc23a','menuB',0);shop(32,38.5,'Platform Coffee','#1f6a68','#ffb8a0','coffeeB',1);
 vfx('steam',{b0:[766.2,1.5,26],n:12,size:.5,op:.18,sp:.9});vfx('steam',{b0:[767.4,1.4,33.2],n:12,size:.45,op:.2,sp:1.1});
 {const f=771.8,wl=mt('walnut',0,.6,0,{r:.4}),B=(a,b,y0,y1,d0,d1,m,c)=>kWall('v',f,-1,a,b,y0,y1,d0,d1,m,c);B(41.4,46.7,0,3.1,0,.05,wl);for(const a of[41.3,46.6])B(a,a+.16,0,3.1,0,.5,PT('#ffc23a',.4),1);for(let r=0;r<4;r++){const y=.28+r*.66;B(41.46,46.6,y-.05,y,0,.36-.05*r,wl);for(let i=0;i<4;i++){const c=42.1+i*1.27;kWall('v',f-.12+.03*r,-1,c-.62,c+.62,y,y+.58,0,.012,K.k)}for(let i=0;i<2;i++)kOnWall('v',f-.14+.03*r,-1,42.74+i*2.56,2.5,y,.58,mt('papers','#ffffff',1,0,{r:.5}))}kWallCol('v',f,-1,41.3,46.8,0,2,.4);
  box(f-.62,3.1,41.2,f,3.95,46.9,PT('#ffc23a',.4),{col:false,b:1});kOnWall('v',f-.62,-1,44.05,5,3.22,.6,superM('Paper & Co','#1f3a3a',5,.6));box(f-.6,3.04,41.3,f-.55,3.1,46.8,MT.glow('#fff0d2',1.7),{col:false,b:1});addLight(f-1.5,2.8,44,[1,.93,.8],5.5,.7);
  kExt([[768.6,45.6],[769.7,45.6],[769.7,46.6],[768.6,46.6]],.0,.86,PT('#ffc23a',.45),wl);colBox(768.6,45.6,769.7,46.6,0,1);for(let i=0;i<3;i++)kLathe(768.85+i*.3,.86,46.1,[[0,.1],[.28,.12],[.3,.12]],PT(['#e8745c','#2f8a86','#7a68c8'][i],.3),12);for(let i=0;i<3;i++)kFoliage(768.85+i*.3,46.1,1.1,.4,3,i+3)}
 /* seating, trees, the piano, the payphone */
 for(const[x,z]of[[728,40],[744,40],[722.5,44.6],[749.5,44.6]]){kSeatBench(x,z,3,'x',0,{w:.95,m:M.oak});for(const d of[-1.05,1.05])kSoft(x+d-.4,.46,z-.42,x+d+.4,.52,z+.42,.03,FB(d<0?'#2f8a86':'#e8745c'),{})}
 for(const[x,z]of[[711.4,28.6],[758.6,42.6]]){kPotTree(x,z,0,.95,.8,5.2,1.7,{m:PT('#f2ece0',.5)});colBox(x-.95,z-.95,x+.95,z+.95,0,1)}for(const[x,z]of[[702,24+8.1],[702.2,47],[770.4,40],[770.6,30.8]])kPlant(x,z,1.7,0,'#e6d9c2');
 {const x=708,z=45.2,bl=PT('#e8745c',.2);kSoft(x-.78,.0,z-.3,x+.78,1.24,z+.32,.04,bl,{});colBox(x-.78,z-.5,x+.78,z+.32,0,1.25);kSoft(x-.82,1.24,z-.34,x+.82,1.3,z+.36,.02,bl,{b:1});kSoft(x-.76,.64,z-.56,x+.76,.72,z-.28,.02,bl,{b:1});box(x-.68,.72,z-.54,x+.68,.745,z-.32,PT('#fffaf0',.25),{col:false});for(let i=0;i<20;i++)if(![2,6,9,13,16].includes(i))box(x-.665+i*.0665+.045,.745,z-.46,x-.665+i*.0665+.08,.765,z-.32,M.black,{col:false});for(const s of[-1,1]){box(x+s*.7-.04,0,z-.52,x+s*.7+.04,.66,z-.44,bl,{col:false});}kPaper(x,.95,z-.31,0);box(x-.3,.82,z-.35,x+.3,1.1,z-.33,PT('#fffaf0',.9),{col:false});kStool(x,z-1.05,.5,FB('#2f8a86'));kSuper('h',z-.306,-1,x,1.2,.28,.26,'PLAY ME','#fff2d8');for(let i=0;i<6;i++)kDiscZ(x-.62+i*.25,.14+.05*(i%2),z-.305,.05+.02*(i%3),.01,PT(['#ffc23a','#2f8a86','#fbf3e6'][i%3]),12)}
 {const x=712,z=45.5;kLathe(x,0,z,[[0,.2],[.03,.2],[.05,.05],[1,.045]],GRN,12);kSoft(x-.34,.95,z-.2,x+.34,2.0,z+.26,.08,GRN,{});box(x-.27,1.02,z-.21,x+.27,1.92,z-.2,PT('#0f2a26',.4),{col:false});kSoft(x-.2,1.1,z-.3,x+.2,1.72,z-.2,.03,MT.chrome,{});kSoft(x-.17,1.2,z-.38,x-.07,1.64,z-.3,.03,K.k,{});for(let i=0;i<12;i++)box(x+.0+(i%3)*.055,1.24+Math.floor(i/3)*.055,z-.306,x+.04+(i%3)*.055,1.275+Math.floor(i/3)*.055,z-.3,PT('#fbf3e6'),{col:false});box(x-.02,1.52,z-.306,x+.17,1.62,z-.3,MT.glow('#a8f0d0',1),{col:false});box(x-.3,1.94,z-.22,x+.3,1.97,z-.18,MT.glow('#fff0d2',1.8),{col:false});colBox(x-.34,z-.36,x+.34,z+.26,0,2);kBin(713,45.5,0,'#e8745c');addLight(x,1.9,z-.9,[1,.95,.8],2.6,.35)}
 // globes over the concourse, and a warm pool of light where the busker stands
 for(const x of[707,730,742,765])for(const z of[27.6,41])kGlobe(x,CY-.25,z,4,.36,'#fff0d2',10,.72);
 kGlobe(715.5,CY-.25,36.4,5.4,.3,'#ffdca0',9,.8);addLight(715.5,2.4,36,[1,.86,.66],6,.5);
 vfx('dust',{b0:[702,.4,21],b1:[770,9,47],n:160,size:1.2,col:[1,.92,.8],op:.28,sp:.5});
 vfx('dust',{b0:[702,.4,-60],b1:[770,12,12],n:200,size:1.4,col:[1,.92,.8],op:.26,sp:.4});
 vfx('birds',{b0:[712,14,-50],b1:[760,20,-10],n:7,size:.5,col:[.3,.3,.34],op:.9,sp:.5});
 // sunbeams: down through the concourse roof and the shed glazing
 for(const[x0,z0,x1,z1]of[[708,24,716,30],[730,34,740,40],[752,24,760,30],[718,40,726,46]])vfx('beam',{pts:[[x0,CY,z0],[x1,CY,z0],[x1,CY,z1],[x0,CY,z1]],sun:SUN,floor:.01,len:16,op:.022});
 for(const[x0,z0,x1,z1]of[[720,-40,730,-30],[740,-20,750,-10],[726,-6,734,2]])vfx('beam',{pts:[[x0,24,z0],[x1,24,z0],[x1,24,z1],[x0,24,z1]],sun:SUN,floor:0,len:30,op:.018});
 /* ================= OUTSIDE ================= */
 G.lmK=.3;
 // the forecourt and taxi rank, seen through the portals
 {const P=0,Y=-.12;floorQ(690,47.8,782,62,P,MT.pavers);floorQ(690,62,782,72,Y,MT.road);floorQ(690,72,782,76,P,MT.pavers);box(690,Y,62,782,P,62.15,M.stoneW,{col:false});box(690,Y,71.85,782,P,72,M.stoneW,{col:false});for(let x=692;x<780;x+=6)floorQ(x,66.9,x+3,67.05,Y+.01,PT('#f0ece4',.8));
  box(700,5.6,48,772,5.75,52.5,WI,{col:false,b:1});for(const x of[706,718,730,742,754,766]){kLathe(x,0,52.4,[[0,.16],[.1,.16],[.16,.09],[5.6,.07]],WI,12)}
  car(722,65,'x','#1a1a20',{y:Y,taxi:1});car(728,65,'x','#1a1a20',{y:Y,taxi:1});car(745,69,'x','#c0304a',{y:Y});car(760,65,'x','#1a1a20',{y:Y,taxi:1});
  for(const[x,z]of[[716,57],[756,57],[736,58.5]])kPotTree(x,z,P,1,.7,4.8,1.6);
  [[680,704,18],[704,722,14],[722,744,22],[744,762,16],[762,790,26]].forEach(([x0,x1,h],i)=>{cityBuilding(x0+.02,76,x1-.02,92,P,h,i*3+1);const w=(x1-x0)/Math.round((x1-x0)/8);for(let a=x0+w/2;a<x1;a+=w)shopfront('h',75.9,-1,a,w-.1,Math.round(a)%16)});
  for(const x of[696,712,760,776])kStreetLamp(x,61.4,P);for(const x of[700,770])kTree(x,74,P,6,2.1)}
 // north: the tracks run out of the shed in a brick cutting, under a road bridge, past a signal gantry, into the city
 {G.lmK=.2;const z0=-560,z1=SZN;flo(700,z0,772,z1,STB,M.gravel,48);for(const c of TRK){flo(c-1.3,z0,c+1.3,z1,STB+.012,M.sleep,46.8);for(const k of[-1,1])longZ(z0,z1,(a,b)=>box(c+k*.7175-.035,STB+.012,a,c+k*.7175+.035,STB+.17,b,M.rail,{col:false}),46.8);kTube([[c,5.3,-66],[c,5.3,-300]],.014,K.k,3)}
  for(const z of[-84,-130,-180,-240,-300]){for(const x of[701,771])box(x-.12,STB,z-.12,x+.12,7.2,z+.12,K.st,{col:false});kTruss([701,6.9,z],[771,6.9,z],.5);for(const c of TRK)kTube([[c,6.7,z],[c,5.3,z]],.02,K.k,4)}
  for(const[x,s]of[[700,-1],[772,1]]){const t0=s<0?x-.6:x,t1=s<0?x:x+.6;longZ(z0,z1,(a,b)=>box(t0,STB,a,t1,4.5,b,M.brick,{col:false}),41);longZ(z0,z1,(a,b)=>box(t0-.1,4.5,a,t1+.1,4.8,b,M.stoneW,{col:false}),41);for(let i=0;i<14;i++)kFoliage(x+s*.9,-74-i*13,4.6,2.2,i%4,i+x)}
  box(696,4.2,-160,776,5.6,-150,{side:M.brick,top:MT.road},{col:false,b:1});box(696,5.6,-160,776,6.6,-159.6,M.brick,{col:false});box(696,5.6,-150.4,776,6.6,-150,M.brick,{col:false});
  car(720,-157.6,'x','#2a4a8a',{y:5.6});car(752,-152.4,'x','#ffd166',{y:5.6});{const bx=740,bz=-155,m=PT('#d8323c',.25);kSoft(bx-5.5,5.95,bz-1.25,bx+5.5,9.9,bz+1.25,.22,m,{});for(const y of[6.9,8.7])box(bx-5.3,y,bz+1.25,bx+5.3,y+.8,bz+1.27,PT('#10161e',.1),{col:false})}
  // the signal gantry
  for(const x of[701.3,770.7])box(x-.2,STB,-110.2,x+.2,7.4,-109.8,K.st,{col:false});kTruss([701,7.1,-110],[771,7.1,-110],.6);
  for(const c of TRK){kSoft(c-.3,5.1,-110.2,c+.3,6.7,-109.9,.05,M.black,{});for(const[h,q,k]of[[6.3,'#7df0b8',c===736],[5.9,'#ffc23a',0],[5.5,'#ff2a3a',c!==736]])kDiscZ(c,h,-109.88,.13,.03,k?MT.glow(q,2.6):PT('#2a2a30'),14)}
  floorQ(600,-560,700-.7,SZN,4.5,MT.city(5,'#4a4a52'));floorQ(772.7,-560,880,SZN,4.5,MT.city(5,'#4a4a52'));
  for(let i=0;i<20;i++){const zz=-80-i*24,hh=10+(i*7%3)*4;cityBuilding(672,zz-22,690,zz,4.5,4.5+hh,i);cityBuilding(782,zz-22,800,zz,4.5,6.5+hh,i+31)}
  for(const[x,z]of[[694,-90],[694,-140],[778,-120],[778,-200],[694,-230]])kTree(x,z,4.5,7,2.6);
  vfx('birds',{b0:[680,30,-260],b1:[800,44,-140],n:18,size:1.1,col:[.18,.17,.2],op:.9,sp:.7})}
 // the city beyond: blocks all the way round, taller to the north
 G.lmK=.05;floorQ(200,-900,1270,500,STB-.3,MT.city(5,'#3a3a42'));
 for(let i=-7;i<=7;i++)for(let j=-8;j<=5;j++){const a=700+i*66,b=-30+j*62,x1=a+54,z1=b+50,cx=a+27,cz=b+25;if(x1>668&&a<804&&(z1<-60||b<100&&z1>-60)&&!(b>=92))continue;if(x1>690&&a<782&&b<94)continue;const d=Math.hypot(cx-736,(cz+60)*.9);if(d>470||d<70)continue;cityBlock(a,b,x1,z1,14+22*hsh(i,j)+90*Math.exp(-((cx-650)**2+(cz+330)**2)/16000)+70*Math.exp(-((cx-880)**2+(cz+260)**2)/12000),i*17+j*5+60,STB-.3,d<230?27:54)}
 G.lmK=1;
 /* ================= LEFT LUGGAGE AND TEAS =================
    A low, warm room behind the west wall that the station forgot to modernise: an oak counter with a brass grille and forty years of other
    people's cases behind it, a bank of green lockers, an iron stove, two settles, a tea hatch. */
 {G.lmK=.9;const X0=684,X1=699.8,Z0=36.4,Z1=47.6,H=3.5,CR=mt('white','#efe2c4',.5,0,{r:.7}),BG=mt('white','#2c5a4c',.5,0,{r:.42}),WD=mt('oak','#8a5a34',.6,0,{r:.38}),WK=mt('walnut',0,.6,0,{r:.4}),BK=K.k,GN=PT('#3a6a58',.35),B=(o,f,s)=>(a,b,y0,y1,d0,d1,m,c)=>kWall(o,f,s,a,b,y0,y1,d0,d1,m,c);
  roomOf(X0,Z0,X1,Z1,H,0);floorQ(X0,Z0,X1+.2,Z1,.002,mt('checker','#cdbfa4',.8,0,{r:.3}));surf(X0,Z0,X1+.2,Z1,0);ceilQ(X0,Z0,X1,Z1,H,CR);mapR(X0,Z0,X1,Z1,'Left luggage','#4a5a4a');
  wallLine('v',X0,Z0,Z1,0,H,CR,1);wallLine('h',Z0,X0,X1,0,H,CR,1);wallLine('h',Z1,X0,X1,0,H,CR,-1);
  quad([X1,0,Z0],[X1,0,42.6-.65],[X1,H,42.6-.65],[X1,H,Z0],CR,2,1);quad([X1,0,42.6+.65],[X1,0,Z1],[X1,H,Z1],[X1,H,42.6+.65],CR,2,1);quad([X1,2.3,42.6-.65],[X1,2.3,42.6+.65],[X1,H,42.6+.65],[X1,H,42.6-.65],CR,1,1);
  // tongue-and-groove to the shoulder, a rail, beams
  for(const[o,f,s,a0,a1]of[['v',X0+.2,1,Z0+.2,Z1-.2],['h',Z0+.2,1,X0+.2,X1],['h',Z1-.2,-1,X0+.2,X1],['v',X1,-1,Z0+.2,41.9],['v',X1,-1,43.3,Z1-.2]]){const q=B(o,f,s);q(a0,a1,0,1.35,0,.03,BG);q(a0,a1,1.35,1.42,0,.07,WD);q(a0,a1,0,.16,0,.05,WD);for(let a=a0+.18;a<a1;a+=.18)q(a-.006,a+.006,.16,1.35,.03,.036,BK);q(a0,a1,H-.14,H,0,.1,WD)}
  for(let x=X0+2.6;x<X1-1;x+=3.2)box(x-.11,H-.24,Z0,x+.11,H,Z1,WD,{col:false,b:1});
  // the counter and its grille
  {const x=689.4,z0=Z0+.2,z1=42.2;box(x,0,z0,x+.5,1.0,z1,WK);kSoft(x-.08,1.0,z0,x+.62,1.07,z1+.05,.02,WD,{b:1});for(let z=z0+.3;z<z1-.2;z+=.95)box(x+.5,.16,z,x+.52,.88,z+.75,BG,{col:false,b:1});colBox(x,z0,x+.5,z1,0,2.4);
   for(let z=z0+.08;z<z1-1.7;z+=.11)kTube([[x+.3,1.07,z],[x+.3,2.2,z]],.007,BR_,5);for(const y of[1.1,1.75,2.2])kTube([[x+.3,y,z0],[x+.3,y,z1-1.65]],.014,BR_,6);kTube([[x+.3,1.07,z1-1.65],[x+.3,2.55,z1-1.65]],.03,BR_,8);kTube([[x+.3,1.07,z1],[x+.3,2.55,z1]],.03,BR_,8);kSuper('v',x+.36,1,(z0+z1)/2-.6,3.8,2.28,.3,'Left luggage','#ffdc92');
   kLathe(x+.3,1.07,z1-.35,[[0,.05],[.02,.06],[.05,.055],[.07,.012],[.085,.012]],BR_,14);box(x+.08,1.07,z1-1.3,x+.44,1.11,z1-.72,WK,{col:false});quad([x+.1,1.112,z1-.74],[x+.42,1.112,z1-.74],[x+.42,1.112,z1-1.28],[x+.1,1.112,z1-1.28],mt('white','#f6ecd2',.5,0,{r:.85}),1,1);box(x+.255,1.112,z1-1.28,x+.265,1.116,z1-.74,BK,{col:false});kBanker(x+.24,1.07,z0+.7);
   // behind it: racks to the ceiling, a rolling ladder, everything nobody came back for
   for(const zz of[z0+.02,(z0+z1)/2,z1-.06])box(X0+.2,0,zz,X0+.92,2.95,zz+.06,WD);for(const y of[.12,.95,1.72,2.42,2.95])box(X0+.2,y,z0,X0+.92,y+.05,z1,WD,{col:false});
   const CC=['#7a4a2a','#2f4a6a','#8a2f34','#3a5a3a','#c9a05a','#4a3a5a','#1f6a68','#b5652f'];let i=0;for(const y of[.17,1.0,1.77,2.47])for(let z=z0+.4;z<z1-.3;z+=.52+hsh(z,y)*.3){i++;if(hsh(z*3.1,y)<.16)continue;const h=.34+hsh(y,z)*.24,w=.36+hsh(z,y*2)*.2;if(y>2.4&&h>.42)continue;if(i%6===5){kLathe(X0+.55,y,z,[[0,.2],[.02,.22],[.2,.22],[.22,.2],[.24,.02]],PT(CC[i%8],.6),16)}else kSuitcase(X0+.56,y,z,CC[(i*3)%8],h,w);box(X0+.75,y+h*.4,z-.03,X0+.76,y+h*.4+.09,z+.03,PT('#f6ecd2',.8),{col:false})}
   for(const zz of[39.2,39.75])kBeam([X0+1.0,2.75,zz],[X0+1.75,0,zz],.05,.05,WD);for(let k=1;k<9;k++)box(X0+1.72-k*.083,k*.3,39.2,X0+1.8-k*.083,k*.3+.03,39.75,WD,{col:false});
   // one shelf on its own, at eye height, with a small brass number
   box(X0+.2,1.5,43,X0+.62,1.54,44.6,WD,{col:false,b:1});box(X0+.28,1.54,43.55,X0+.52,1.6,43.95,PT('#e8d8b0',.85),{col:false});kDiscX(X0+.215,1.78,43.75,.07,BR_,1,14);kVase(X0+.42,1.54,44.3,.3,MT.gloss('#2f6f7a'),1);addLight(X0+1,2.4,43.7,[1,.86,.6],3,.5)}
  // lockers down the north side of the public half
  {const f=Z0+.2;for(let i=0;i<9;i++)for(let r=0;r<3;r++){const x=690.9+i*.62,y=.1+r*.72;box(x,y,f,x+.6,y+.7,f+.55,GN,{col:false,b:1});box(x+.05,y+.05,f+.55,x+.55,y+.65,f+.565,PT(['#3f7260','#356352','#437a66'][(i+r)%3],.3),{col:false});box(x+.45,y+.3,f+.565,x+.5,y+.4,f+.585,BR_,{col:false});kDiscZ(x+.16,y+.52,f+.568,.045,.01,PT('#f2ead2',.5),10)}box(690.9,0,f,696.5,.1,f+.55,BK,{col:false});box(690.85,2.26,f,696.55,2.34,f+.6,WD,{col:false,b:1});colBox(690.9,f,696.5,f+.56,0,2.3);for(let i=0;i<4;i++)kSuitcase(691.6+i*1.3,2.34,f+.3,['#8a2f34','#c9a05a','#2f4a6a','#3a5a3a'][i],.36,.4)}
  // the stove, a scuttle, a rug, two settles and a round table with the day's cups
  {const x=698.4,z=38.4;kLathe(x,.0,z,[[0,.34],[.06,.36],[.1,.26],[.2,.26],[.24,.34],[.8,.34],[.86,.28],[.92,.12]],mt('metal','#2a2c30',.6,0,{r:.5,m:.5}),18);box(x-.36,.34,z-.13,x-.33,.62,z+.13,MT.glow('#ff8a3a',1.9),{col:false});kTube([[x,.9,z],[x,3.5,z]],.08,BK,10);colBox(x-.36,z-.36,x+.36,z+.36,0,1.2);floorQ(x-1,z-1,x+1,z+1,.006,mt('slate',0,.8,0,{r:.6}));addLight(x-.7,.7,z,[1,.5,.2],3.4,.9);kGlobe&&0}
  kRug(693.4,40.2,697.4,43.6,.004,MT.fabric('#8a3a34'),'#e0c48a',2,2);
  const settle=(z,s)=>{kSoft(693.6,.38,z-.26,696.6,.48,z+.26,.04,MT.fabric('#2f6a5a'),{b:1});box(693.6,.0,z-.24,696.6,.38,z+.24,WD);kSoft(693.6,.48,s>0?z+.18:z-.26,696.6,1.25,s>0?z+.26:z-.18,.03,WD,{b:1});for(const x of[693.5,696.52])box(x,0,z-.28,x+.08,.78,z+.28,WD);colBox(693.5,z-.28,696.6,z+.28,0,1.2)};settle(45.9,1);
  table(695.1,42.0,.9,.9,WD);kMug(694.9,.76,41.8,'#fbf3e6');kMug(695.35,.76,42.2,'#2f8a86');quad([694.95,.765,42.4],[695.3,.765,42.35],[695.27,.765,42.12],[694.92,.765,42.17],mt('trNews',0,1,0,{r:.85}),1,1);for(const[x,z]of[[694.2,42.1],[696.05,41.8]])kStool(x,z,.46,WD,0);
  // the tea hatch in the south-west corner
  {const f=Z1-.2;box(685.4,0,f-.7,689.4,.98,f,BG);kSoft(685.3,.98,f-.78,689.5,1.05,f,.02,WD,{b:1});colBox(685.4,f-.7,689.4,f,0,2);for(const y of[1.5,1.95]){box(685.5,y,f-.24,689.3,y+.03,f,WD,{col:false});for(let i=0;i<14;i++)if(hsh(i,y)>.2)kMug(685.7+i*.26,y+.03,f-.13,['#fbf3e6','#2f8a86','#e8745c','#ffd166'][i%4])}kLathe(686.2,1.05,f-.35,[[0,.14],[.03,.16],[.42,.16],[.46,.13],[.5,.03],[.54,.03]],MT.brass,18);kTube([[686.2,1.16,f-.5],[686.2,1.16,f-.58],[686.2,1.1,f-.58]],.012,MT.brass,6);kPastryCase(687.4,f-.62,688.7,f-.12,1.05,.32,'n');kSuper('h',f-.02,-1,687.4,2.4,2.3,.34,'Teas','#2c5a4c');kPendant(687.4,H,f-.5,.9,.16,'#ffd9a0',4.5,.9,'brass')}
  // pictures, a clock that is right, a notice board
  kPicture('h',Z1-.2,-1,692.3,1.0,1.65,1.1,superM('HALCYON|by the sea','#f6dcb0',1,1.1));kPicture('h',Z1-.2,-1,697.8,1.0,1.65,1.1,superM('The night|mail','#9fd4c8',1,1.1));kDiscX(X1-.03,2.75,40.1,.34,BR_,-1,28);kOnWall('v',X1-.045,-1,40.1,.44,2.53,.44,mt('clockF',0,1,1,{k:.9}));kPicture('v',X1,-1,45.4,1.3,1.6,.95,mt('ticketIn',0,1,1,{k:.4}));
  for(const[x,z]of[[692.2,39.6],[696.6,40.2],[692.2,44.4],[696.6,44.6]])kGlobe(x,H-.02,z,.55,.17,'#ffe0b0',6,.8);kPlant(699.2,47,1.1,0,'#c9704a');kPlant(690.6,47,.8,0,'#2f6f7a');G.lmK=1}
 /* ================= areas ================= */
 const A=(k,n,r,sp,bg,o)=>area(k,n,'station',r,sp,bg,o);
 A('station','Central Station',[700,20,772,48],[736,45,0,0],'train');
 A('leftlug','Left luggage and teas',[683.8,36.4,699.9,47.8],[698.6,42.6,1.5708,0],'train');
 A('platform','Platform 4',[700,SZN,772,20],[729.7,17,0,0],'train');
}
