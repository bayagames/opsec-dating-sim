/* ============ THE EVENINGS ============
   One at the end of each chapter of the season (38_rise.js). They ask you along first; you can always say not yet. */
RISE.EVE={
1:{by:'ellie',at:['proof'],h:20.4,ask:'we are on the roof of the bakery with everything that did not sell. there is a chair with your name on it. it is written in flour so be quick'},
2:{by:'petra',at:['light'],h:19.6,ask:'I am taking the van to the lighthouse. There is a flask and there are three people who will not stop singing. Come and be a fourth'},
3:{by:'kit',at:['pier'],h:20.8,ask:'end of the pier, tonight, half eight? bea is drawing people for a pound and juno has PROMISED not to film it'},
4:{by:'petra',at:['kart'],h:21.2,ask:'The man at Apex has gone home and he has left me the keys, because kart four was making a noise. It was not making a noise'},
5:{by:'nyx',at:['dam'],h:21.8,ask:'tern dam. bring nothing with a radio in it'},
6:{by:'mira',at:['obs'],h:22.2,ask:'Astrid has the big dome until midnight and there is a gap in the cloud. I would like it if you came. I am told that is how one says it.'},
7:{by:'pia',at:['fest'],h:20.2,ask:'they have left the big stage UP. nobody is on it. nobody is even near it. are you thinking what I am thinking'},
8:{by:'ellie',at:['pier'],h:21,ask:'ok so there is NOT a party on the pier. do not come to the pier at nine. definitely do not wear something nice'}};
Object.assign(SC,{
sn_1:`
~ There's a ladder behind Proof that the fire service has written to Ellie about. At the top of it there's a flat roof, five chairs that don't match, and a crate of bread that nobody bought.
ellie.h: You came! Sit in that one. Not that one, that one's a bucket.
nyx.n: She's been up here since seven writing names on furniture.
ellie.b: It's called hosting.
~ The Quarter goes about its evening, three floors down. Somebody across the way is practising the trombone, or losing an argument with one.
ada.n: I looked at your laptop's logs. Not in a bad way. You've typed "help" ninety times.
> Is that a lot?
ada.h: It's the right number. The ones who worry me type it twice and then stop.
nyx.n: What do you think of it, then? The street.
? "I know what the lamp posts are called."
 nyx.h: They've got addresses. Good. Most people live on a road for thirty years and never ask it anything.
 [love nyx 3]
? "I like that everybody knows my order."
 ellie.h: One roll and a look at the cakes! I've told everyone. It's on the BOARD.
 [love ellie 3]
? "It's louder than my old one."
 ada.s: I sleep with a fan on. In winter as well. I'll send you the exact model.
 [love ada 3]
~ Ellie cuts the last loaf into five, and gives you the end, which is apparently an honour.
ellie.s: You were so grey when you moved in. You were like a photograph of a bus stop. And now look! You've got flour on your knee.
nyx.n: Season's only just started. There's a whole country past the ring road. You've not even been in the sea.
~ When you get up to go there's a paper bag on your chair. Inside is eighty pounds, "for the shelf you put up", and a mug. You have never put up a shelf.`,
sn_2:`
~ Petra's van has one seat, a mattress and a dashboard that says it's 1997. She drives it as if it were made of eggs.
petra.n: You hear that? Tick, tick. That's not a fault. That's her thinking.
~ Gannet Head is all wind and grass. The lamp comes round every ten seconds and turns everybody white, one after another.
yuki.h: Okay. I timed it. If you leave the door as the light passes, you can get to the edge and back before it sees you. Eleven seconds for me. Wren did fourteen.
wren.b: I'm a lifeguard. I'm slow at running towards cliffs on PURPOSE.
petra.n: Tea. It's got whisky in it. If you're driving it's got regret in it.
> How far have you been?
petra.d: Me? In a straight line? Four hundred miles, when I was fifteen, in somebody else's Mallard. I got to the sea and I didn't know what you did next. So I went back.
? "You could keep going now."
 petra.s: I could. Every morning I could. That's why I don't need to.
 [love petra 4]
? "What do you do, at the sea?"
 wren.n: You swim parallel to the beach. That's all there is to know. Everybody drowns trying to go straight home.
 [love wren 4]
? Run for the edge as the light passes.
 ~ You leave the door, the grass goes by in the dark, your hand slaps the rail, and you're back against the wall when the white comes round again.
 yuki.s: ...Ten and a half. That's not. Hold on. Do it again.
 [love yuki 4]
~ The light goes round. Out on the water something with no lights on goes quietly past, and Petra watches it until it's gone.
petra.n: There's a lot out here that nobody's looking at. I'd look, if I were you. You're good at it.
~ She gives you a coil of rope. She doesn't say what it's for. She says it has never let her down, and then looks as if she wishes she'd put it another way.`,
sn_3:`
~ The end of the pier, half past eight. Bea has a stool, a lamp, and a card that says PORTRAITS £1, HONEST ONES £2.
kit.h: I've had four done. In the first three I'm lovely, and in the honest one I'm checking whether anybody's looking.
bea.n: Everybody checks. You do it like you're about to be told off.
juno.h: I am not filming. I want that noted. My phone's in Kit's BOOT.
~ Below the boards the sea is putting something down and picking it up again.
bea.n: Sit. Don't do a face. That's a face.
? Pay for the honest one.
 ~ It takes her four minutes. You look like somebody listening to a noise in another room, and quite liking it.
 bea.s: There. That's what you do. When people talk. You look like you're going to need it later.
 [love bea 5]
? Pay for the nice one.
 ~ It's very nice. You have cheekbones. You look like your own cousin who did well.
 kit.h: Oh, I hate it. I love it. Put it on a passport.
 [love kit 4]
? Take the pencil off her and draw the three of them.
 ~ You're bad at it. You draw three potatoes on a pier, and each of the potatoes is unmistakably who it is.
 juno.h: That's ME. How is that me? It's a potato and it's got my whole personality!
 [love juno 5]
kit.n: You know a lot of people now. I was counting. When we met you knew the man who reads the meter.
juno.n: I had three hundred thousand people. I couldn't have got a lift to the hospital.
~ Nobody says anything clever for a moment. It's one of the better moments.
kit.s: Here. I made this and it's got a mistake in it, down by the end. I left it in. You can always tell it's yours.`,
sn_4:`
~ Apex Karting, with the floodlights off and a string of bulbs on instead. Eight karts are lined up on the grid with their noses on the paint. Kart four has a bow on it.
petra.h: She was making a noise. A sort of "drive me" noise.
priya.n: For the record, I asked whether we had permission, and I was told "a kind of permission".
ada.n: I've done the gear ratios. You want to brake eleven metres after you want to.
priya.b: That's not maths, that's a cry for help.
? Take kart four.
 petra.s: Good. Don't look at the wheel. Look where you wish you were.
 ~ You win by the length of a shoe. Ada comes second and spends ten minutes explaining that she was cold.
 [love petra 4]
? Give kart four to Priya.
 priya.o: Me? I drive a Pip. I indicate in car parks.
 ~ She laps all three of you. She does it with both hands on the wheel at ten to two. She looks more frightened of herself than of anything on the track.
 priya.h: Don't tell work.
 [love priya 5]
? Race Ada for her fan.
 ada.h: Not the fan. Fine. THE FAN.
 ~ You lose the fan by a nose. She pats it, back at the bench, where it turns out she brought it with her.
 [love ada 5]
~ Afterwards you sit on the tyres. The bulbs swing. The whole place smells of hot rubber and somebody else's chips.
petra.d: When I stole them I was never in them, you know? I was already thinking about the next one. This, I'm in.
priya.n: I think that's the first time I've gone fast without somebody chasing me.
petra.n: Money comes and it goes. Keep something with an engine, that's all. Then when it's time to go you can decide whether to.`,
sn_5:`
~ Tern Dam at ten at night: two hundred thousand tons of water, a concrete wall, and Nyx, sitting on the wall with her legs over the side.
nyx.n: Listen to that. That's one gate, open a hand's width.
sunny.n: I've read their control system's manual. It's eleven pages. Four of them are about the kettle.
rin.n: I found the password. I didn't use it. It was on a sticker, and the sticker said "do not put password on sticker".
~ Down in the dark the river goes on carrying the reservoir to the sea, a bit at a time.
sunny.d: I had a list, at my old job. Things I knew were broken. It was forty thousand people long. My boss said, does anyone else know? And I said no. As if that were the good news.
rin.n: I was the other end of that. I was what it was for.
nyx.n: And you've been round the whole county, haven't you? I've seen the scoreboard. I saw the lawn at the golf club. Forty men in visors, running.
? "I put it all back."
 sunny.s: That's the bit nobody ever sees. I see it. I look for it, actually.
 [love sunny 5]
? "I left them a note about the kettle."
 rin.h: Did you tell them about the sticker? They'll have made a second sticker, about the first one.
 [love rin 5]
? "I didn't put all of it back."
 nyx.n: No. You wouldn't be sitting like that.
 nyx.s: You know how to open it, and you know who lives underneath. As long as you always know both.
 [love nyx 5]
~ She holds something out over the drop, thinks about it, and gives it to you instead. Two phones, still in their plastic, and three blank white cards.
nyx.n: I was going to throw those in. I thought I'd stopped. It turns out I've only stopped by myself.`,
sn_6:`
~ The big dome at Brannock Hill turns with a noise like a very old lift. There's a slot of sky in the middle of it, and Astrid is standing under the slot with her arms folded, daring it to cloud over.
astrid.n: Saturn. You have six minutes. Do not breathe on it.
~ You look. It's small and complete, and exactly like the drawing.
> It looks fake.
astrid.h: Everybody says this! It's the only honest thing up there and everybody says this.
saoirse.n: I've three sources who'll tell me what you did last month, and they don't agree on your height.
mira.n: I've heard four of them. In one of them you're called Denise.
saoirse.h: I liked Denise. Denise had a plan.
? "Which one do you think is right?"
 mira.s: I was given a great many people to listen to, once. The ones I liked weren't the ones with nothing to hide. They were the ones who sounded the same when they thought it was off.
 mira.n: You sound the same.
 [love mira 6]
? "Don't print any of them."
 saoirse.n: I'd need it confirmed by somebody who knows you. And look at this lot. They're a wall.
 saoirse.s: I burned someone once, by being quick. I'm very slow now. You're safe with me, I've got terrible deadlines.
 [love saoirse 6]
? Go back to Saturn.
 ~ You go back to Saturn. After a while Astrid stands next to you and says nothing, and it's extremely companionable.
 astrid.s: Nobody talked to me for eight months, at the agency. So I got used to looking at things that take eighty minutes to answer. It's nice when somebody's here in the same room.
 [love astrid 6]
~ The slot goes dark. A bit of cloud, quite small, has found the only place it could be in the way.
mira.n: Well. We had six minutes. I've known marriages do worse.
~ She walks you down to the gate. At the bottom she gives you a lamp with a green glass shade. It was her mother's, she says, and it's no good to her: it only ever made her want to stay up.`,
sn_7:`
~ The Long Field, after everybody. A mile of flattened grass and one enormous stage with nothing on it but Pia, a violin and a traffic cone.
pia.h: They left the POWER on. I touched a cable and the whole hill went "mmmm".
tilly.n: I've found forty wristbands and somebody's teeth.
vesper.n: Darling, that's not a festival, that's a christening.
~ Vesper walks to the front of the stage and stands where the light would be. She doesn't do anything. It's suddenly a stage.
pia.d: I can't do it if there's chairs.
vesper.n: There are no chairs. There's a field. It's the most polite audience in the world: it's already lying down.
? Sit down in the grass, in the middle, and face the front.
 pia.o: You're SITTING.
 ~ She looks at you for a while. Then she puts the violin up, shuts her eyes, and plays the whole thing to one person who's sitting down.
 pia.s: ...I did it with a chair in it. You were a chair!
 [love pia 7]
? Ask Vesper to sing it with her.
 ~ They've never played together. By the second verse you'd swear that somebody had written it for them, and that whoever it was had been very sad and very funny.
 vesper.s: Six years I sang to one man eating his dinner. Do you know, he never once put down his fork.
 [love vesper 7]
? Get up there and do the lights.
 ~ You find the desk, and the desk has a network socket, and Tilly finds the smoke. It's the best-lit concert ever given to nobody.
 tilly.h: You've still got it on your face! That's the face! I made seven little badges for people with that face.
 [love tilly 7]
~ It goes on until the generator coughs. In the quiet you can hear the skylarks deciding whether to bother.
tilly.n: That's a long weekend, that. I had one of those in 2006. I've been living off it ever since.
~ When you get home there's a car outside. It's small and old and a very good colour. The note on the seat says: it was in bits, now it isn't, close the doors properly. P.`,
sn_8:`
~ There is not a party on the pier. There are paper lanterns, a cake the size of a door, a man asleep on the drums, and everybody you've met since you moved in, all of whom shout.
ellie.h: SURPRISE! Did you know? You knew. You've got a nice shirt on.
nyx.n: She sent the invitation to my server. It had "secret party" in the filename.
~ They've strung the bulbs all the way to the end. From here you can see the lot. The Needle, blinking. The big wheel. The dark place that's the dam, and the light going round and round on Gannet Head as if it had lost something.
petra.n: I can see four roads from here that I've driven too fast with you in the car.
linda.n: I gave you a reference, when you left. They rang me. I said, "Conscientious, but wouldn't look up." I should like to withdraw that.
mira.n: Somebody ought to say something.
ellie.o: Not me. I'll cry in the icing.
nyx.n: You do it. You're the one who came upstairs with a laptop and no idea.
? "I only came for the cheap rent."
 ~ It gets the biggest laugh of the night. It's also true, which is the other thing that's funny about it.
 [love ellie 6]
? "I don't know what any of you see in me. I looked. It wasn't in the logs."
 nyx.s: No. It's all in RAM.
 ada.h: That's the nicest thing she has ever said to anyone. I'm writing it down.
 [love nyx 6]
? Say nothing. Cut the cake.
 ~ You cut the cake. Inside, in four layers, very wobbly, is a map of the Quarter. You've given Petra the ring road and Mira the station.
 mira.s: That was a good speech.
 [love mira 6]
if RISE.mine()
 ~ Later on, a warm shoulder arrives against yours at the rail. {=CH[RISE.mine()].name} doesn't say anything. You both look at the lights for a bit, and then you look at each other looking.
 [love mine 6]
~ Nobody goes home. Somebody finds a radio. Pia finds the tune that's on the radio. Some time after two, the man on the drums wakes up, looks about him, and comes in exactly on the beat.`});
/* whoever it is for you, if there is somebody */
RISE.mine=()=>{const L=LOVE.IDS.filter(i=>LOVE.me(i).live||LOVE.lit(i)).sort((a,b)=>(LOVE.me(b).live?100:0)+LOVE.me(b).a-(LOVE.me(a).live?100:0)-LOVE.me(a).a);return L[0]||null};
/* paper lanterns down both sides of the pier, from the party on */
COUNTRY.EXTRA.push(['the lanterns',()=>{const p=LAND.SITE.pier,g=(p.y||0)+.04;['#ff8a6b','#ffd166','#8fe3d0','#e7a6ff'].forEach((c,j)=>{const L=[];for(let i=j;i<34;i++)if(i%4===j)L.push({p:[p.x+42+i*3.85,g+3.55-Math.sin((i%4+.5)/4*Math.PI)*.35,p.z+(i%2?6:-6)],r:[0,i,0]});
 const o=COUNTRY.thing(()=>{const M=CB.M,Y=[-.3,-.24,-.12,0,.12,.24,.3],R=[.1,.2,.29,.32,.29,.2,.1];for(let i=0;i<6;i++)M.cyl('em',0,Y[i],0,R[i],Y[i+1],R[i+1],12,c);M.cyl('pl',0,-.36,0,.1,-.3,.1,10,'#3a2a5c');M.cyl('pl',0,.3,0,.1,.36,.1,10,'#3a2a5c');M.rod('pl',[0,.36,0],[0,.9,0],.012,'#3a2a5c');M.rod('pl',[0,-.36,0],[0,-.62,0],.02,c)},{p:[p.x+105,g,p.z],L,far:620,hide:1,tick(o,t){L.forEach((l,i)=>{l.r[0]=Math.sin(t*1.3+i*1.7+j)*.12;l.r[2]=Math.cos(t*1.1+i*2.1+j)*.1})}});
 RISE.LAN=(RISE.LAN||[]).concat([o])})}]);
