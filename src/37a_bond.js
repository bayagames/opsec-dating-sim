/* ============ WHAT IS BETWEEN YOU ============
   Closeness (LOVE.me(id).a) is the weather: it comes and goes with how the week went. This is the ground under it. Five
   threads, 0 to 100 each, that grow slowly and are only lost by doing something to lose them. Every 50 in all ties a knot,
   ten knots in a whole bracelet, and the knots are what girlfriend, marriage and soulmate are made of.
   Moods: everybody has one every day, and you find out which by looking. Cards: the ways to show somebody, dealt by where
   you are, what the weather's doing and how well you know each other. Weddings and the days after them are in 37i_wed.js,
   the words in 37h_vows.js. */
const BOND=(()=>{
const L=LOVE,E=ECO,R=Math.random,{min,max,round,floor}=Math,cl=(x,a,b)=>max(a,min(b,x)),one=a=>a[floor(R()*a.length)],k=()=>S&&S.city,me=L.me,he=id=>id==='rin';
const W={};
function add(id,src){const o=W[id]={};for(const l of src.split('\n')){const i=l.indexOf(':');if(i>0)o[l.slice(0,i).trim()]=l.slice(i+1).trim()}for(const q of['loves','v','spot'])o[q]=(o[q]||'').split(/\s+/).filter(Boolean)}
/* a line of theirs, never the same one twice running; and a run of lines, one after another */
const say=(id,q)=>{const a=String((W[id]||{})[q]||'').split('|').map(s=>s.trim()).filter(Boolean);if(!a.length)return'';const p=me(id),u=p.bu=p.bu||{},i=u[q]===undefined?floor(R()*a.length):(u[q]+1)%a.length;u[q]=i;return a[i]};
const seq=(id,q,xs)=>String((W[id]||{})[q]||'').split(/\s\/\s/).filter(Boolean).map((t,i)=>({w:id,x:(xs||['h','b','h','d'])[i%4],t:sub(t)}));
const tx=(t,id)=>L.tx(t,id);
/* ---------- the threads ---------- */
const TH=[['trust','Trust','#7be0c3','Turning up. Telling the truth when it costs you.'],['spark','Spark','#ff7a6b','Flirting, kissing, doing something a bit stupid together.'],['ease','Ease','#ffd166','Time with nothing going on in it.'],['know','Knowing','#8fc7ff','Asking, listening, and remembering it on Thursday.'],['care','Care','#c9a4ff','Looking after, and being looked after.']],TI={};TH.forEach((t,i)=>TI[t[0]]=i);
function threads(id){const p=me(id);if(!p.b){const s=[0,2,11,20,30,40,48][p.st]||0;p.b=[0,1,2,3,4].map(()=>round(s+p.a*.06));if(p.pal)p.b[1]=min(p.b[1],6);p.b[3]+=min(8,Object.keys(p.know||{}).length);if(p.st>=5&&!p.pal&&!p.gfT)p.gfT=CT.t;p.kn=knots(id)}return p.b}
const sum=id=>threads(id).reduce((a,b)=>a+b,0),knots=id=>min(10,floor((me(id).b||[0]).reduce((a,b)=>a+b,0)/50+1e-6));
/* somebody from a saga only goes so far until you have been through it and carried the run on */
const carried=id=>{const p=me(id);if(!(p.from>0))return false;const c=SAGA.chain();return c.some(q=>SAGA.BY[q.s]&&(SAGA.BY[q.s].cast||[]).includes(id))};
const wed=id=>me(id).wed||null,eng=id=>me(id).eng||null;
function cap(id){const p=me(id);let c=[5,16,32,48,62,80,86][p.st]||5;if(p.eng)c=90;if(p.wed)c=100;if(p.pal)c=min(c+10,80);return carried(id)?c:min(c,60)}
const capWhy=id=>{const p=me(id);return!carried(id)&&p.st>=4?'You met in a saga. Finish it, and carry the run on, and there is more.':p.wed?'':p.pal?'':p.st<4?'More of this when you are closer.':p.st===4?'It goes further when you are a couple.':'The last of it is for people who have married.'};
/* n of a thread, for a reason. The same reason over and over is worth less each time, and a day only holds so much */
function feed(id,th,n,key,big){if(!k()||!id||!L.IDS.includes(id))return 0;const p=me(id),b=threads(id),i=TI[th];if(i===undefined||!n)return 0;if(th==='spark'&&p.pal)return 0;
 if(n>0){if(key){const N=p.nov=p.nov||{},q=N[key]||[0,CT.day],c=max(0,q[0]-(CT.day-q[1])*.5);n*=[1,.75,.55,.4,.3,.22][min(5,floor(c))];N[key]=[c+1,CT.day]}if((W[id]||{v:[]}).v.includes(th))n*=1.3;if(!big){if(!p.bd2||p.bd2[0]!==CT.day)p.bd2=[CT.day,0,0,0,0,0];n=min(n,max(0,7-p.bd2[i+1]));p.bd2[i+1]+=n}n=min(n,max(0,cap(id)-b[i]))}
 const a=b[i];b[i]=cl(b[i]+n,0,100);const kn=knots(id);if(kn>(p.kn||0)){p.kn=kn;tied(id,kn)}else if(kn<(p.kn||0))p.kn=kn;return b[i]-a}
const give=(id,o,key,m,big)=>{const r={};for(const q in o){const d=feed(id,q,o[q]*(m===undefined?1:m),key?key+q[0]:null,big);if(Math.abs(d)>.05)r[q]=d}return r};
/* what a knot does */
const KN=[null,['{She} has your number under your name, and not under "con?"','{She} writes to you first.'],['{She} has a name for you','It is {pet}. You do not get to choose it.'],['{She} would say yes if you asked','To being your {gf}, when the rest is right.'],['A key, on a hook, with your name on','{Her} door is open to you at any hour.'],['You can tell from the way {she} puts a cup down','You hold one more card.'],['{She} has thought about it','About being married, that is. To you.'],['One free go','Once a week, something you do wrong does not count.'],['There is nobody else like this','If nobody is closer to you, {she} is your soulmate.'],['{She} would drop anything','What {she} can do for you comes round twice as often.'],['The whole bracelet','Five threads, ten knots. It does not come off.']];
const She=(t,id)=>tx(String(t).replace(/\{Her\}/g,he(id)?'His':'Her').replace(/\{pet\}/g,`"${(W[id]||{}).pet||'you'}"`).replace(/\{gf\}/g,he(id)?'boyfriend':'girlfriend'),id);
function tied(id,n){const q=KN[n];if(!q||me(id).quietK)return;mem(id,She(q[0],id));RISE.q.push({big:n%2===0||n>6?1:0,p:1,ic:'hearts',c:CH[id].col,t:`${CH[id].name}: knot ${n}`,s:She(q[0]+'. '+q[1],id)});RISE.xp('charm',10+n*3);if(n===10)ach('b_ten')}
const mem=(id,t)=>{const p=me(id),m=p.mem=p.mem||[];if(m.some(x=>x[1]===t))return;m.push([round(CT.t),t]);if(m.length>40)m.splice(6,1)};
/* ---------- what happens elsewhere, and what it's worth ---------- */
const EV={talk:{know:1.1,ease:.5},topic:{know:4,trust:1},rather:{know:1.6},walk:{ease:.8},gift:{care:1.8},gift2:{care:3,know:1.5},bday:{care:5},fav:{trust:7,care:3},ontime:{trust:2},late:{trust:-1},stood:{trust:-7},honest:{trust:6},lie:{trust:-8},seen:{trust:-5},stay:{spark:4,ease:2},kiss:{spark:2.4},eve:{ease:2.2,know:1},eve0:{ease:1},text:{care:.9},text2:{care:1.4,spark:.5},livein:{ease:7,care:4},crime:{spark:1.8,trust:.6},crimeno:{trust:-3},help:{trust:1},law:{trust:-2},tone:{ease:1.2,spark:.7},did2:{ease:1.4,spark:1,know:.8},did1:{ease:1.1},new:{know:1.3}},BIG={topic:1,fav:1,honest:1,livein:1,bday:1};
function on(ev,id,m){if(!k()||!id||!EV[ev])return;const p=me(id);if(EV[ev].trust<0&&knots(id)>=7&&CT.day-(p.grace||-99)>6){p.grace=CT.day;return}give(id,EV[ev],EV[ev].trust<0?null:ev,m,BIG[ev])}
function date(id,q,i){const p=me(id);give(id,{ease:q*1.6,spark:L.lit(id)||p.st>=3?q*1.6:0,know:1,trust:.8},'date'+i,1,1);if(p.dates===1)mem(id,`The first evening out. ${i&&L.IDEA[i]?L.IDEA[i][1]:'Out'}.`);if(q===3)mem(id,`${i&&L.IDEA[i]?L.IDEA[i][1]:'An evening'}. Neither of you looked at the time.`);if(p.wed)p.wed.lastD=CT.day}
/* ---------- moods ---------- */
/* [name, suits that go down well, suits that do not, how it shows]: 'low' and 'tender' show differently in everybody */
const MO={bright:['in a good mood',['flirt','show'],[],['{n} is humming. {She} does not know that {she} is.','{n} waves at you from much too far away, and then has to keep it up.','{n} has bought two of something, and is holding out the bigger one.']],
tired:['worn out',['care','quiet'],['show','flirt'],['{n} has read the same sign three times.','{n} says "what?" to something you said a while ago.','{n} is leaning on a wall as though it were helping.']],
low:['a bit low',['touch','words'],['flirt','show'],null],
restless:['restless',['show','flirt'],['quiet'],['{n} is tapping something. It was {her} foot, and now it is your arm.','{n} has suggested three places to go, and started walking to a fourth.','{n} keeps looking at the end of the street.']],
tender:['soft today',['words','touch','made'],['show'],null],
prickly:['prickly',['care','quiet'],['touch','flirt','words'],['{n} says {she} is fine. It has corners.','{n} shuts a drawer. It was already shut.','{n} answers the question, and only the question.']]};
const MID=Object.keys(MO),hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return((h^h>>>13)>>>0)/4294967296};
function mood(id){const p=me(id),V=LIVES[id],h=CT.h;if(p.row)return'prickly';if(p.cold&&CT.t<p.cold)return'prickly';if(L.bday(id))return'bright';const w=(floor(CT.t/1440)+6)%7;const r=hash(id+CT.day+(h<14?'a':'b'));if(h>V.work[2]%24&&h<V.work[2]%24+2.5&&r<.55)return'tired';if(p.a>60&&r>.72)return'tender';return MID[floor(r*5.999)]}
const known=id=>{const p=me(id);return p.mk&&p.mk[0]===CT.day&&p.mk[1]===mood(id)};
const WDN={Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday',Sun:'Sunday'},wday=t=>{const d=CT.wd(t);return WDN[d]||d};
const tell=id=>{const m=mood(id);return tx(MO[m][3]?MO[m][3][floor(hash(id+CT.day+'t')*3)]:W[id][m],id)};
/* ---------- the cards ---------- */
const SU={words:['Words','#8fc7ff','M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z'],touch:['Touch','#ff8fb8','M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13Z'],flirt:['Flirting','#ff7a6b','M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-2.500 1-4 2.500-5.500C9 11 10 12 11 12c1.500-2 .5-6 1-10Z'],care:['Looking after','#c9a4ff','M4 8h13v2h1.500a3.500 3.500 0 0 1 0 7H16a5 5 0 0 1-5 4H9a5 5 0 0 1-5-5V8Zm13 4v3h1.500a1.500 1.500 0 0 0 0-3H17ZM7 2h2v4H7Zm5 0h2v4h-2Z'],quiet:['Quiet','#7be0c3','M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2Z'],made:['Made by hand','#ffb35c','M20.500 3.500a2.800 2.800 0 0 0-4 0L4 16l-1.500 5.500L8 20 20.500 7.500a2.800 2.800 0 0 0 0-4ZM14 9l1.500 1.500-8 8L6 17Z'],show:['Where people can see','#ffd166','M12 1l2.600 6.200L21 5l-2.200 6.400L25 14l-6.200 2.600L21 23l-6.400-2.200L12 27l-2.600-6.200L3 23l2.200-6.400L-1 14l6.200-2.600L3 5l6.400 2.200Z']};
const SX=Object.keys(SU),mark=(s,c)=>`<svg viewBox="-1 0 26 27" aria-hidden="true"><path fill="${c||SU[s][1]}" d="${SU[s][2]}"/></svg>`;
const out=()=>!PLAY.inn&&WD.reg==='city',home=()=>PLAY.inn&&k().homes[PLAY.inn],late=()=>CT.h>19||CT.h<4,wet=()=>ACTS.rain()>.25,sk=(s,n)=>RISE.lv(s)>=n;
/* id, suit, what it says on the card, stage it takes, threads, what happens, when it can come up, what it costs */
const CARD=[];const C_=(id,s,n,st,f,t,when,cost)=>CARD.push({id,s,n,st,f,t,when,cost:cost||0});
C_('notice','words','Say one thing you have noticed',1,{care:1.5,know:1.5},'It is a small thing, and it is true, and nobody else could have said it.');
C_('ten','words','"What were you like when you were ten?"',1,{know:3},'You get a long answer. There is a shed in it.');
C_('job','words','Tell {her} about your worst job',1,{know:1,ease:2},'You do the voices. It gets worse, the more you remember.');
C_('ask3','words','Ask the next question, and then the one after',2,{know:3,trust:.6},'Most people stop at one.');
C_('sorry','words','Say sorry for the small thing from before',2,{trust:3},'You had both been pretending it had not happened. It was tiny. It had been there, though.');
C_('miss','words','"I missed you. It was only since breakfast."',3,{care:2,spark:1},'You had not planned to say it. It sits there on the table between you, looking pleased with itself.');
C_('secret','words','Tell {her} something you have never told anybody',3,{trust:4,know:1.5},'It takes three goes to get started. {n} does not help, and does not look away.');
C_('fear','words','Ask what {she} is frightened of',3,{know:3,trust:1},'{n} starts with spiders, and waits to see if you will wait.');
C_('love','words','"I love you."',4,{spark:2.5,trust:2.5},'You say it in the ordinary voice, the one you use for asking where the scissors are.');
C_('old','words','Describe the two of you at eighty',5,{ease:2.5,care:2},'There is a shed in this one as well. There is an argument about the shed.');
C_('bump','touch','Bump {her} shoulder with yours',2,{ease:1.5,spark:1},'{n} bumps back. Neither of you mentions it. It goes on for about a street.');
C_('collar','touch','Put {her} collar straight',2,{care:1.5,spark:1.2},'It was not very crooked.');
C_('hug','touch','Hold on to {her}',2,{care:2,ease:1},'You count to three, which is polite, and then you both forget to stop.');
C_('hand','touch','Take {her} hand',3,{spark:2,ease:1},'You both look straight ahead, like people carrying something that might spill.');
C_('lean','touch','Put your head on {her} shoulder',3,{ease:2.5,trust:1},'{n} goes very still, in the way people do when a cat has sat on them.');
C_('brow','touch','Kiss {her} on the forehead',4,{care:3,ease:1},'It is the sort of kiss that means "I have got the keys, you go on up".');
C_('kiss','touch','Kiss {her}',4,{spark:3},'The world goes on without the two of you for a bit, and does not seem to need anything.');
C_('dance','touch','Dance with {her}. There is no music',4,{spark:2,ease:2},'You tread on each other in something like three-four time.',()=>late()||home());
C_('feet','touch','"Give me your feet."',5,{care:3,ease:2},'{n} gives them to you the way people hand over a passport. Four minutes later {she} has no bones.',home);
C_('back','touch','Run your hand down {her} back',5,{spark:3.5},'You go slowly. You get to the end and start again from the top, in case you missed any.',()=>home()&&late());
C_('face','flirt','"You have something on your face. It is a nice face."',2,{spark:1.5,ease:1},'It is a terrible line. You deliver it with great sincerity.');
C_('eyes','flirt','Hold {her} eye for a second too long',2,{spark:2.2},'One second. Two. Somebody has to look away. Nobody is volunteering.');
C_('dare','flirt','Dare {her}',2,{spark:2,ease:1},'You do not say what. You raise an eyebrow, and leave it up.');
C_('low','flirt','Lower your voice',3,{spark:2.6},'You say something completely ordinary about the bus, about an octave down, quite near {her} ear.');
C_('hypo','flirt','Ask a very hypothetical question',3,{spark:2,know:1.2},'"Just supposing," you say, and you go on supposing for some time.');
C_('detail','flirt','Tell {her} what you would do if nobody was about',4,{spark:3.4},'You are specific. You use your hands at one point, and then put them back in your pockets.');
C_('ear','flirt','Whisper it, with people there',4,{spark:3,trust:.8},'Seven words. {n} nods, as if you had said something about parking, and goes slowly and completely pink.',out);
C_('wear','flirt','Put on the thing {she} likes you in',4,{spark:2.6,know:1},'You do not say anything about it. You reach for something on a high shelf.',home);
C_('button','flirt','Undo one button. Take your time',5,{spark:4},'It is only a button. It takes the two of you quite a while to be sure of that.',()=>home()&&late());
C_('coat','care','Give {her} your coat',1,{care:2.5},'You are now extremely cold, and you say that you never feel it.',()=>out()&&(wet()||late()));
C_('ate','care','"Have you eaten?" And then do something about it',1,{care:2.5},'The answer was "sort of". You come back with something hot in a paper bag.',null,5);
C_('carry','care','Carry the heavy one',1,{care:1.5,trust:1},'You do not ask which it is. It is always the one they have picked up.');
C_('tea','care','Make it how {she} has it',2,{care:2,know:1.5},'You do not ask. You watch {her} find out, on the first sip, that you did not need to.',()=>!!PLAY.inn);
C_('chore','care','Do the thing {she} has been putting off',3,{care:3,trust:1.2},'It takes eleven minutes. It had been on the list since February.');
C_('ownc','care','The thing nobody ever does for {her}',2,{care:3,know:1},'You had to watch for quite a while to find out what it was.');
C_('remember','care','Ask how the thing on Tuesday went',2,{care:1.5,know:2},'{n} had forgotten telling you. You can see it, {her} going back to look for when.');
C_('guard','care','Stand on the side the traffic is on',2,{care:1.5,trust:1.5},'You do it without a word, every time you cross. Somewhere round the fourth street, {n} sees.',out);
C_('call','care','Ring work. Say {she} is not coming in',4,{care:3,spark:1},'You do an excellent cough on {her} behalf. They ask who is speaking. "The cough," you say.');
C_('sleep','care','Let {her} sleep. Do everything else',5,{care:4,ease:1},'You do it in your socks. You even do the bins in your socks.',home);
C_('sit','quiet','Sit down next to {her}, and leave it at that',1,{ease:2.2},'The bench does its job. Some weather goes past.');
C_('watch','quiet','Look at whatever {she} is looking at',1,{ease:1.5,know:1},'It is a pigeon on a parapet, making up its mind. You are both on its side.');
C_('long','quiet','Go the long way round',2,{ease:2.5},'It is a mile further, and neither of you has mentioned it, and both of you know.',out);
C_('read','quiet','Read next to each other',2,{ease:2.5,know:.6},'Every now and then one of you laughs, and does not explain.');
C_('record','quiet','Listen to one side of a record, all of it',3,{ease:2.5,know:1},'You are not allowed to talk until it clicks. It clicks. You still do not.',()=>!!home());
C_('roof','quiet','Find some sky and lie under it',3,{ease:2.5,spark:1},'You point at one. {n} says it is a plane. You watch it be a plane.',()=>out()&&late()&&!wet());
C_('sofa','quiet','Fall asleep on the sofa, both of you',5,{ease:4,trust:1},'You wake at three, with a dead arm and no wish to do anything about it.',()=>home()&&late());
C_('ownm','made','Something only you would think of making',2,{care:2.5,spark:1,know:1},'Three evenings, it took. You hid it under the sink whenever {she} came round.');
C_('note','made','Hide a note in {her} pocket',2,{care:1.5,spark:1},'It is folded very small. {n} will find it on a bad afternoon, looking for change.');
C_('draw','made','Draw {her} on whatever there is',2,{know:2,care:1},'The ears are wrong. The look is exactly right, and you have no idea how you did it.');
C_('tape','made','A list of songs, with the reason beside each',2,{know:2,ease:1.2},'Number four says "you will know". Number nine says "sorry about the accordion".');
C_('paper','made','Fold {her} a ring out of a receipt',4,{spark:2,care:1.5},'It is for two coffees and a bun. It fits. Nobody makes a joke for a moment.');
C_('wire','made','Mend something of {hers}, badly, by hand',3,{care:2.5,trust:1},'It works. It looks like it has been in a war, but it works.',()=>sk('hands',3));
C_('code','made','A tiny program that says good morning to {her}',3,{care:2,know:1.5},'It runs at seven. It knows about the weather, and it knows about {her}, and it gets one of them right.',()=>sk('tech',3));
C_('cook','made','Cook for {her}',3,{care:3,ease:1.5},'You follow the recipe as far as the third line, and after that you follow your heart. Nobody is taken ill.',()=>home()&&(k().larder||0)>0);
C_('poem','made','Write {her} a poem. Read it out',4,{spark:1.5,trust:3},'It rhymes in two places, and you are sorry about one of them.');
C_('intro','show','Introduce {her} to somebody as your favourite',2,{trust:2,care:1},'It is a man with a ladder. He says he is very pleased for you both.',out);
C_('wall','show','Write both your names on something',2,{spark:1.5,ease:1},'It will come off in the rain. That is what you tell the man.',out);
C_('lock','show','Make {her} the picture on your phone',3,{care:1.5,trust:1.5},'You do it in front of {her}, and then you put the phone face up on the table.');
C_('shout','show','Shout it across the street',3,{spark:2.5},'A window opens. Somebody shouts back that they are happy for you, and would you keep it down.',out);
C_('song','show','Sing {her} a bit of something, out loud, here',3,{spark:2,ease:1},'You know four lines. You sing those four lines until they have made their point.',out);
C_('public','show','Kiss {her} where everybody can see',4,{spark:3,trust:1.5},'A bus goes by, and somebody on the top deck claps. It is hard to clap on a bus.',out);
const BYID={};for(const c of CARD)BYID[c.id]=c;
const avail=id=>{const p=me(id),d=p.gd&&p.gd[0]===CT.day?p.gd[1]:[];return CARD.filter(c=>c.st<=p.st&&!(p.pal&&(c.s==='flirt'||['kiss','love','brow','back','feet','public','paper','hand'].includes(c.id)))&&!d.includes(c.id)&&(!c.when||c.when()))};
/* a hand: as many suits as there are, and mostly what you haven't tried */
function deal(id,n,keep){const p=me(id),A=avail(id).filter(c=>!keep.includes(c.id)),o=keep.slice(),sc=c=>R()+((p.cu||{})[c.id]?0:.5)+(o.some(x=>BYID[x].s===c.s)?-1.4:0)+(c.when?.25:0);while(o.length<n&&A.length){let b=0,bs=-9;A.forEach((c,i)=>{const s=sc(c);if(s>bs){bs=s;b=i}});o.push(A.splice(b,1)[0].id)}return o}
/* 0 no, 1 fine, 2 good, 3 very */
function take(id,c,last){const w=W[id],m=MO[mood(id)];let s=1;if(w.loves.includes(c.s))s+=1;if(w.cool===c.s)s-=1.3;if(m[1].includes(c.s))s+=1;if(m[2].includes(c.s))s-=1.4;if(last===c.s)s-=.6;const u=((me(id).nov||{})['c_'+c.id+Object.keys(c.f)[0][0]]||[0])[0];if(u>2)s-=.4;return s>=2.5?3:s>=1.6?2:s>=.5?1:0}
function play(id,cid,last){const c=BYID[cid],p=me(id),r=take(id,c,last),m=[0,.6,1,1.5][r];if(!p.gd||p.gd[0]!==CT.day)p.gd=[CT.day,[]];p.gd[1].push(cid);p.cu=p.cu||{};if(r>0)TALE.card(id,c.s);const first=!p.cu[cid];p.cu[cid]=(p.cu[cid]||0)+1;if(c.cost)STREET.till(c.cost,'99999999','A warm paper bag');
 const su=p.su=p.su||{};su[c.s]=(W[id].loves.includes(c.s))?1:W[id].cool===c.s?-1:0;p.mk=[CT.day,mood(id)];p.last=CT.t;
 const got=r?give(id,c.f,'c_'+cid,m):{};const a=L.up(id,[-1.5,.6,1.5,2.6][r],{mute:1});let x='n',t='';
 if(!r){x='s';t=say(id,'no')}else if(r===1){x='s';t=L.line(id,'t_ok','bye')}else{x=r>2?'b':'h';t=cid==='kiss'||cid==='public'?L.line(id,'kiss'):cid==='hug'||cid==='lean'?L.line(id,'hug'):['button','back'].includes(cid)?say(id,'night'):c.s==='touch'||cid==='eyes'||cid==='wear'?say(id,'touch'):c.s==='care'&&cid!=='ownc'||c.s==='made'&&cid!=='ownm'||['ten','job','ask3','fear','sorry','secret','hypo','old','dare'].includes(cid)?(R()<.7?say(id,'glad'):L.line(id,'t_yes')):say(id,c.s)||L.line(id,'t_yes')}
 if(r&&(cid==='kiss'||cid==='public'))p.kiss=(p.kiss||0)+1;if(r&&cid==='love'&&!p.ily){p.ily=CT.t;mem(id,'You said it first. Out loud, in the ordinary voice.');give(id,{trust:4,spark:4},null,1,1)}if(r>2&&first)mem(id,tx(({words:'You said the right thing, for once.',touch:'You held on, and so did {she}.',flirt:'You made {her} forget what {she} was saying.',care:'You looked after {her}, and {she} let you.',quiet:'Nothing happened, and it was lovely.',made:'You made {her} something. {She} kept it.',show:'You did it in front of everybody.'})[c.s],id));
 return{r,x,t,got,a,first}}
/* ---------- what it takes ---------- */
const facts=id=>{const p=me(id);return Object.keys(p.tn||{}).length+Object.keys(p.know||{}).length+Object.keys(p.su||{}).length+Object.keys(p.pf||{}).length+Object.keys(p.seen||{}).filter(x=>/^t\d/.test(x)).length};
const others=id=>L.IDS.filter(x=>x!==id&&L.lit(x)),wives=()=>L.IDS.filter(x=>me(x).wed);
/* how many people one person may be married to. The House decides, as it does most things */
const LIM=[1,2,2,2,3,3,4,4,5,99],lim=()=>LIM[RANK.f()]||1;
const lawT=()=>{const f=RANK.f(),n=lim();return`${RANK.N[f]}: ${n===1?'one person, once at a time':n>9?'as many as will have you':`up to ${['','','two','three','four','five'][n]} people`}`};
function reqs(id,w){const p=me(id),b=knots(id),T=(t,h,n)=>({t:tx(t,id),h:min(h,n),n,ok:h>=n});
 if(w==='gf')return[T('Three knots between you',b,3),T('Evenings out together',p.dates||0,4),T('{She} is warm to you: 70',round(p.a),70),T('Things you know about {her}',facts(id),8),T('What {she} asked you to do, done',p.fav>=3?1:0,1),T('Nobody in the dark about it',others(id).every(x=>me(x).open)?1:0,1)];
 const o=others(id);return[T('Six knots between you',b,6),T('Evenings out together',p.dates||0,10),T('{She} is warm to you: 80',round(p.a),80),T('Days as a couple',p.gfT?floor((CT.t-p.gfT)/1440):0,7),T('Things you know about {her}',facts(id),16),T('You came through a saga, and carried on',carried(id)?1:0,1),...(o.length?[T('Everyone else you are seeing knows',o.filter(x=>me(x).open).length,o.length)]:[]),T(`The House allows it (${lawT()})`,wives().length<lim()?1:0,1)]}
const ok=(id,w)=>reqs(id,w).every(r=>r.ok),left=(id,w)=>reqs(id,w).filter(r=>!r.ok).length;
/* the one you're closest to of anybody, if it's close enough */
function soul(){let b=null,bs=399.99;for(const id of L.IDS){const p=k().love&&k().love.p[id];if(!p||p.pal||p.st<5||!p.b||!carried(id))continue;const s=sum(id);if(s>bs){bs=s;b=id}}return b}
const isSoul=id=>!!me(id).sm&&soul()===id;
function label(id){const p=me(id),q=he(id);if(p.pal||p.st<5)return null;const s=p.wed?q?'Husband':'Wife':p.eng?q?'Fiancé':'Fiancée':q?'Boyfriend':'Girlfriend';return isSoul(id)?p.wed?s+' and soulmate':'Soulmate':s}
/* ---------- asking ---------- */
function askGf(id){const p=me(id);if(!ok(id,'gf')){const r=reqs(id,'gf').filter(r=>!r.ok);return[{w:id,x:'s',t:sub(L.line(id,'t_ok'))},{t:tx(`{n} would like to say yes. You can see it. ${r.length===1?'There is one thing':'There are '+r.length+' things'} in the way: ${r.map(q=>q.t.replace(/: \d+$/,'').replace(/^./,c=>c.toLowerCase())).join('; ')}.`,id)}]}
 return[{w:'me',t:`"I'd like you to be my ${he(id)?'boyfriend':'girlfriend'}." You have said it now. You look at a lamp post.`},...seq(id,'gf'),()=>{p.st=5;p.gf=1;p.gfT=CT.t;L.kissed();give(id,{trust:6,spark:6},null,1,1);mem(id,`${he(id)?'Boyfriend':'Girlfriend'}. You asked, and ${he(id)?'he':'she'} said yes.`);E.note(`${CH[id].name} is your ${he(id)?'boyfriend':'girlfriend'}`,CH[id].col);ach('b_gf');if(RISE.beat)RISE.beat('love',id,5)}]}
/* telling somebody, before they find out */
function confess(id){const p=me(id),o=others(id).filter(x=>!(p.told||{})[x]),n=o.map(x=>CH[x].name),N=n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0];return[{w:'me',t:`"There is something you should hear from me. I am also seeing ${N}."`},()=>{p.told=p.told||{};o.forEach(x=>p.told[x]=1);if(LIVES[id].law>0||p.a>68||knots(id)>=4||p.open){p.open=1;on('honest',id);return[{w:id,x:'s',t:sub(L.line(id,'open')||'At least that is a sentence with no lies in it. Give me a day. I might be all right with it.')}]}p.cold=CT.t+1440;L.up(id,-8,{free:1});on('honest',id,.5);return[{w:id,x:'d',t:'Thank you for telling me. I\'d like to go home now. I\'m not saying no. I\'m saying that I\'d like to go home.'},{t:tx('{n} needs a day. Ask again when you are closer.',id)},()=>{p.told=null}]}]}
/* ---------- the minute you take ---------- */
let UI=null;
const canHand=id=>{const p=me(id);return p.st>=1&&!p.jeal&&!(p.hT&&CT.t-p.hT<170)},turns=id=>min(5,2+floor(knots(id)/3)+(me(id).st>1?1:0));
const mini=(id,g)=>threads(id).map((v,i)=>`<i style="--c:${TH[i][2]};--v:${round(v)}%;--w:${round(v-((g||{})[TH[i][0]]||0))}%" title="${TH[i][1]}"></i>`).join('');
/* the bracelet: five threads winding round each other as far as they have got, a knot for every fifty */
function braid(id,o){o=o||{};const w=640,h=o.h||96,m=h/2,A=h*.3,b=threads(id),c=cap(id),av=sum(id)/5,X=v=>14+(w-28)*v/100;const y=(i,x)=>m+A*Math.sin(x/w*Math.PI*9+i*Math.PI*.4)*(1-.25*Math.cos(x/w*Math.PI*3+i));const path=(i,to)=>{let d='';for(let v=0;v<=to+.01;v+=1.25)d+=(d?'L':'M')+X(v).toFixed(1)+' '+y(i,X(v)).toFixed(1);return d};
 return`<svg class="braid" viewBox="0 0 ${w} ${h}" role="img" aria-label="${TH.map((t,i)=>`${t[1]} ${round(b[i])}`).join(', ')}. ${knots(id)} of 10 knots">${TH.map((t,i)=>`<path d="${path(i,100)}" class="gh" stroke="${t[2]}"/>`).join('')}${c<100?`<path d="M${X(c)} 6V${h-6}" class="cp"/>`:''}${[0,1,2,3,4].map(i=>b[i]>.6?`<path d="${path(i,b[i])}" class="th sh"/><path d="${path(i,b[i])}" class="th" stroke="${TH[i][2]}"/>`:'').join('')}${[1,2,3,4,5,6,7,8,9,10].map(n=>{const x=X(n*10)-(n===10?6:0),g=av>=n*10-1e-6;return`<g class="kt ${g?'on':''}"><rect x="${x-7}" y="${m-A-9}" width="14" height="${A*2+18}" rx="7"/>${g?`<path d="M${x-3} ${m-A}v${A*2}M${x+3} ${m-A}v${A*2}"/>`:''}</g>`}).join('')}</svg>`}
function hand(id,then){const p=me(id);p.hT=CT.t;threads(id);const n=4+(knots(id)>=5?1:0);UI={id,then,left:turns(id),h:deal(id,n,[]),n,last:null,lg:[],got:{},t:known(id)?tx(`{n} is ${MO[mood(id)][0]}.`,id)+' '+tell(id):tell(id),x:'n',who:0,a0:p.a};WD.active=false;WD.vx=WD.vz=0;const e=UI.e=document.createElement('div');e.id='hand';e.setAttribute('role','dialog');e.setAttribute('aria-label','A minute with '+CH[id].name);e.style.setProperty('--c',CH[id].col);$('app').appendChild(e);document.body.classList.add('talking','inhand');addEventListener('keydown',key,true);draw();sfx('open')}
function draw(){const{e,id,h}=UI,p=me(id),w=W[id];const end=UI.left<=0||!h.length;
 e.innerHTML=`<div class="hdl"><div class="hp2 ${UI.r>1?'yes':UI.r===0?'no':''}">${por(lookOf(id),UI.x)}</div></div><div class="hdr"><div class="hdt"><b>${esc(CH[id].name)}</b><small>${esc(L.stage(id))}</small><span class="trn" aria-label="${UI.left} left">${Array.from({length:turns(id)},(_,i)=>`<i class="${i<UI.left?'':'u'}"></i>`).join('')}</span></div><div class="say ${UI.who?'':'nar'}" aria-live="polite">${UI.nar?`<p class="na">${esc(UI.nar)}</p>`:''}<p>${esc(UI.t)}</p></div>${Object.keys(UI.g||{}).length?`<div class="gt">${Object.keys(UI.g).map(q=>`<span style="--c:${TH[TI[q]][2]}">${TH[TI[q]][1]} <b>${UI.g[q]>0?'+':'−'}${Math.max(.1,Math.abs(UI.g[q])).toFixed(1).replace(/\.0$/,'')}</b></span>`).join('')}</div>`:''}</div>
 <div class="fan ${end?'end':''}" style="--n:${h.length}">${end?`<div class="fin">${braid(id,{h:84})}<p>${esc(finT())}</p><button class="btn pri" data-x>${L.mate()===id?'Walk on':'Leave it there'}</button></div>`:h.map((c,i)=>{const q=BYID[c],s=(p.su||{})[q.s];return`<button class="cd" data-i="${i}" style="--i:${i-(h.length-1)/2};--s:${SU[q.s][1]}"><span class="sm">${mark(q.s,'#1d1138')}<em>${SU[q.s][0]}</em></span><b>${esc(tx(q.n,id))}</b><span class="ft">${s>0?'<i class="lv">Goes down well</i>':s<0?'<i class="nt">Not really '+(he(id)?'his':'her')+' thing</i>':''}${q.cost?`<i>${E.gbp(q.cost)}</i>`:''}${(p.cu||{})[c]?'':'<i class="nw">New</i>'}</span></button>`}).join('')}</div>${end?'':`<button class="hx" data-x aria-label="Stop here">×</button>`}`;
 e.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>go(+b.dataset.i));e.querySelectorAll('[data-x]').forEach(b=>b.onclick=close);const f=e.querySelector(end?'[data-x]':'[data-i]');if(f&&!document.body.classList.contains('touchui'))f.focus({preventScroll:true})}
const finT=()=>{const g=UI.lg.filter(r=>r>1).length,b=UI.lg.filter(r=>!r).length,id=UI.id;return tx(!UI.lg.length?'Another time.':g>=3?'You could not have put a foot wrong. {n} is going to think about this on the way home.':g>=2?'That was a good few minutes.':b>=2?'{n} was somewhere else today. It happens. You read it wrong, and you will read it better.':'It was nice. Nice is not nothing.',id)};
function go(i){if(!UI||UI.left<=0)return;const{id,h}=UI,c=h[i];if(!c)return;const r=play(id,c,UI.last);UI.last=BYID[c].s;UI.r=r.r;UI.x=r.x;UI.nar=tx(BYID[c].t,id);UI.t=sub(tx(r.t||'…',id));UI.who=1;UI.g=r.got;UI.lg.push(r.r);UI.left--;h.splice(i,1);UI.h=UI.left>0?deal(id,UI.n,h):[];sfx(r.r>2?'win':r.r>1?'good':r.r?'select':'error');draw()}
function key(ev){if(!UI)return;const q=ev.key;if(/^[1-5]$/.test(q)){ev.preventDefault();ev.stopImmediatePropagation();return go(+q-1)}if(q==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();return close()}if(q==='ArrowLeft'||q==='ArrowRight'){ev.preventDefault();ev.stopImmediatePropagation();const B=[...UI.e.querySelectorAll('.cd')],j=B.indexOf(document.activeElement),n=B[(j+(q==='ArrowRight'?1:B.length-1))%B.length]||B[0];if(n)n.focus();return}if(q===' '||q==='Enter'||q==='Tab'){ev.stopImmediatePropagation();return}ev.stopImmediatePropagation()}
function close(){if(!UI)return;const u=UI;UI=null;removeEventListener('keydown',key,true);u.e.remove();document.body.classList.remove('talking','inhand');const d=me(u.id).a-u.a0;if(u.then)u.then();else PLAY.hub();const D=L.st().date;if(D&&D.on&&D.who===u.id)D.sp=cl(D.sp+u.lg.reduce((a,r)=>a+[-4,1,4,7][r],0),0,100);void d;PLAY.save&&PLAY.save()}
/* ---------- something on the phone: one a day each ---------- */
const TXT=[['morning','Good morning','care',1,'good morning. it is {wx} and i thought of you first'],['day','Ask how it went','words',1,'how did it go? all of it. start with the worst bit'],['pic','A picture of something daft','quiet',1,'saw this and it is you. i cannot explain it. it is a bollard'],['think','"I keep thinking about last night"','flirt',4,'i keep thinking about last night. i have put salt in two coffees'],['home','"Come home. I have run you a bath"','flirt',5,'come home. i have run you a bath. it is a big bath'],['list','Three things you like about {her}','words',3,'three things. 1 your hands. 2 how you say "right then". 3 i am saving for later']];
const txts=id=>{const p=me(id);return p.txd===CT.day?[]:TXT.filter(t=>p.st>=t[3]&&!(p.pal&&t[2]==='flirt'))};
function text(id,q){const p=me(id),T=TXT.find(t=>t[0]===q);if(!T||p.txd===CT.day)return;p.txd=CT.day;const nm=CH[id].name,r=take(id,{s:T[2],id:'x',f:{care:1}},null);k().msgs.push({who:nm,t:tx(T[4].replace('{wx}',wet()?'raining':'not raining'),id),at:CT.t,r:1,me:1});give(id,T[2]==='flirt'?{spark:2}:T[2]==='words'?{know:1.2,care:.8}:{care:1.6},'x'+q,[.3,.7,1,1.3][r]);L.up(id,[0,1,1.5,2][r],{mute:1});setTimeout(()=>L.send(id,r>1?say(id,T[2]==='care'||T[2]==='quiet'?'glad':T[2]):r?L.line(id,'t_ok'):say(id,'no')),1600+R()*2000)}
for(const[q,a,b,h]of[['b_gf','Put a Name On It','Ask somebody, and have them say yes.'],['b_soul','Nobody Else Like This','Have a soulmate.'],['b_eng','Down on One Knee','Ask somebody to marry you.'],['b_wed','For as Long as It Runs','Get married.'],['b_ann','Same Time Next Month','Remember an anniversary.'],['b_ten','Ten Knots','Finish a bracelet.'],['b_mend','Come Back In','Make up after a real argument.'],['b_two','With Everybody\'s Permission','Be married to two people who both know about it.',1]])ACH[q]=[a,b,h||0];
return{wday,W,TH,MO,SU,CARD,BYID,add,say,seq,threads,sum,knots,cap,capWhy,carried,feed,give,on,date,mem,mood,known,tell,mark,avail,take,play,reqs,ok,left,facts,others,wives,lim,lawT,LIM,soul,isSoul,label,askGf,confess,canHand,hand,braid,mini,KN,She,TXT,txts,text,he,get ui(){return UI}}})();
