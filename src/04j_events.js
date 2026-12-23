/* ============ THE CON PROGRAMME: optional events. Each takes the part of the day it's on. ============ */
event('quiz',{d:2,s:1,w:'food',n:'Village Row pub quiz (food court)'});
event('vigil',{d:2,s:4,w:'courtyard',n:'⏳ Candles for Pam (the courtyard)',miss:'missed_vigil'});
event('lockcomp',{d:3,s:2,w:'lockpick',n:'The Lockpicking Contest'});
event('karaoke',{d:3,s:4,w:'bar',n:'Hacker Karaoke'});
event('doxtalk',{d:4,s:2,w:'hallC',n:'Talk: "Doxxing Is Not a Prank"',ws:['hallC']});
event('film',{d:4,s:3,w:'film',n:'Film night: a very bad hacker film'});
event('jeopardy',{d:4,s:5,w:'hallB',n:'Hacker Jeopardy'});
event('badgehunt',{d:5,s:0,w:'badgelab',n:'The Badge Hunt',when:()=>!S.f.wanted});
event('poolparty',{d:5,s:4,w:'pool',n:'Lumen\'s pool party',ws:['pool','hotelL2']});
event('arcadecup',{d:5,s:5,w:'arcade',n:'The Retro Arcade Cup'});
event('parade',{d:6,s:0,w:'cosplay',n:'The Cosplay Parade'});
event('isspass',{d:6,s:2,w:'conroof',n:'Watching the space station go over',ws:['aero','conroof']});
event('lastnight',{d:6,s:5,w:'roof',n:'The night before: the roof terrace',ws:['roof']});
const cameo=(g,line,a)=>met(g)?[L(lookOf(g),'h',line),FX({[g]:a||4})]:[];
SC.ev_quiz=`
[bg food]
~ The Village Row pub quiz, in the food court, at lunchtime, with a whiteboard and a man with a microphone who is clearly having the best day of his life.
"Quizmaster": Round one: protocols. Round two: famous hacks. Round three: guess the con from the badge. Round four: Gary.
~ Nobody knows what round four is. Round four turns out to be photos of one volunteer called Gary in increasingly unlikely places.
[game quiz n=3]
if met('ada')
 ada.h: We came third! We came third with two people and a sandwich!
~ For forty minutes nobody mentions the garden. Then the man with the microphone says "last orders on answer sheets" and you all look out of the window.
[fx clout:3]
`;
SC.ev_vigil=`
[bg courtyard]
[ach vigil]
~ The courtyard at night, the glass walls of the Ring all round it lit from inside like a lantern. Somebody's put out four hundred tea lights in jars, and people have brought more. Candles on the fountain's edge. Candles on the benches. A paper moth, folded from a con programme, on every one.
~ Nobody organised it. Somebody left one jar on the fountain at nine with a Post-it on it that said PAM, and by ten the con shop had run out of candles.
~ Marge stands at the fountain with her hands round a jar and doesn't say anything. The candle in it keeps going out, and she keeps lighting it.
~ Owen lights a candle with a plaster across the back of his hand, and stands with his head bowed for exactly as long as everyone else.
if met('wren')
 ~ At the edge, by the glass, a red hoodie, not lighting anything. Watching the founders, one at a time.
if met('fern')
 fern.n: She'd have hated this. Four hundred candles. She'd have been worried about the fire regulations.
if met('tilly')
 ~ Tilly puts a little circuit board down among the candles: a badge with one LED on it, lit, warm white, that she must have made this afternoon.
* Someone put her on the roof. Someone in this courtyard is holding a candle for her.
[fx skill:2]
`;
SC.ev_lockcomp=`
[bg lock]
~ The Lockpicking Contest: ten tables, ten locks, a countdown clock, and a crowd three deep. Nyx is judging. Nyx is a terrifying judge.
[game pins n=3 title="The contest"]
if met('nyx')
 nyx.h: Not bad. Not bad at all. Third. You were faster than the man in the hat and he's been doing this for thirty years and he's very upset.
else
 ~ A woman in a leather jacket with a pink streak stamps your scorecard without looking at you and says "patient hands", which you'll later learn is the highest praise she gives.
[fx skill:4 clout:4]
`;
SC.ev_karaoke=`
[bg bar]
~ Hacker Karaoke. Somebody's wired the bar's jukebox into a laptop and the laptop into a projector, and the lyrics come up green on black like a terminal.
~ The first act is three people from the ICS Village singing a power ballad about industrial control systems. Nobody knows how it got into the song list. Everybody knows the words.
if met('bea')
 bea.s: Every year I swear I'll book this night off. Every year I'm here, pouring for people singing about firewalls.
if met('juno')
 juno.h: I'm not streaming this. I'm not. I'm streaming this.
~ Then the laptop says your name. In green. The whole bar turns.
? Sing something loud and terrible, and commit
 [fx clout:8 exp:3]
 ~ You commit. It's terrible. It's the best ninety seconds of the week. When you finish, somebody shouts "AGAIN" and somebody else shouts "NEVER" and both of them are right.
? Duet with whoever's nearest
 [fx clout:5]
 ~ A man in a full suit of armour turns out to have a beautiful tenor. You don't know who he is. You'll never know. You sang a duet with a knight.
? Pass the mic
 [fx skill:1]
 ~ You pass. A woman behind you takes it and sings something in Welsh, slowly, and the whole bar goes quiet for the first time all night.
`;
SC.ev_doxtalk=`
[bg hallC]
~ Hall C, Track 3. A quiet woman at the lectern who works for a harassment helpline. No slides. Just her.
"Speaker": I'm going to tell you what happened to six people after somebody posted something about them as a joke. I won't use their names. You'll see why.
~ For forty minutes nobody looks at their phone. Number four is a teenager who was told a game had "picked her". Number six is a woman who lost her job because of a screenshot of something she said at nineteen.
"Speaker": Every one of them said the same thing to me. "It was everyone at once." Not one person. Everyone. That's what doxxing is. It's not a hack. It's a crowd.
* Forty people in a basement. A projector. Everyone at once.
[fx skill:8 foot:-2]
`;
SC.ev_film=`
[bg film]
~ Film night, in the film room on Level 1: a hacker film from 1995 so bad that the audience has a script of things to shout at it.
~ The hero hacks a mainframe by flying through a 3D city made of files. The audience shouts "THAT'S NOT HOW FILE SYSTEMS WORK" in perfect unison. A man in the front row has seen it forty times and cries at the end.
~ For two hours nobody in the room is thinking about a roof. It's the most generous thing anyone's done all week.
[fx clout:3]
if met('rin')
 rin.h: (from the next seat, through a mouthful of worm) The mainframe has a screensaver. It's of the mainframe.
`;
SC.ev_jeopardy=`
[bg hallB]
~ Hacker Jeopardy, Hall B, Thursday, late. Three contestants, a host in a sequinned jacket, and a scoring system nobody understands.
[game quiz n=3]
~ You come second. You'd have won if the last answer hadn't been "What is the printer on the third floor of Brindle & Co?", which is unfair, because the printer on the third floor of Brindle & Co is a personal enemy and you couldn't bring yourself to say its name.
[fx skill:4 clout:5]
`;
SC.ev_badgehunt=`
[bg badgelab]
~ The Badge Hunt: every con badge has a game hidden in its firmware, and every year Tilly hides the clues all over the building. This year she nearly cancelled it. She didn't.
if met('tilly')
 tilly.h: I couldn't not. Everyone was looking forward to it. And it gave me something to do with my hands that wasn't... anyway. Clue one's in the lifts.
~ Clue one's in the lifts. Clue two's in the arcade, in KERNEL's high score, in the initials, read backwards. Clue three's in the courtyard fountain, which means wet sleeves.
[game pipe n=3 title="The Badge Hunt"]
[sfx badge]
~ At the end of it, your badge plays a little tune on its tiny speaker. Eight notes. You recognise them after a second: the start of "Lacewing".
* She hid it in four thousand badges. Pam's song. In every badge in the building.
[fx skill:5 clout:3]
`;
SC.ev_poolparty=`
[bg pool]
~ Lumen's pool party: inflatable flamingos, a DJ, a free bar, and Victor Hale in a linen shirt at the deep end, shaking hands.
~ It's supposed to be "a celebration of community, in Pam's honour". There's a banner. Everybody's drinking the free drinks and nobody's looking at the banner.
if met('wren')
 ~ Wren's on the lifeguard chair with her whistle in her mouth, watching Victor and nobody else.
if met('vesper')
 ~ Vesper sings two songs by the pool and then puts the microphone down in the middle of the third one and walks out. The DJ doesn't notice for a full minute.
? Get in the pool
 [fx clout:6 exp:5]
 ~ You get in. Fully clothed. Half the party follows. It's a disaster. It's the best thing that's happened at a Lumen event in years.
? Stand by the glass and watch Victor
 [fx skill:3]
 ~ He shakes a hundred hands. He remembers ninety-eight names. Twice, between handshakes, he looks at his phone, and his face changes, and then changes back.
`;
SC.ev_arcadecup=`
[bg arcade]
~ The Retro Arcade Cup, a knockout tournament on six machines, at midnight, with a trophy made out of a joystick glued to a mug.
~ You've drawn the cabinet by the door. MOTHLIGHT. Nobody in the room is old enough to remember where it came from. Ninety seconds, highest score goes through.
[game mothlight n=3 title="The Arcade Cup" time=90]
if met('yuki')
 yuki.h: You got knocked out by a nine-year-old. A NINE-YEAR-OLD. Whose kid is that? Why is there a kid here at midnight? She's very good.
~ KERNEL's names stay at the top of every board. Nobody minds. Somebody's put a little paper moth on the top of the Galaga cabinet.
[fx clout:4]
`;
SC.ev_parade=`
[bg cos]
~ The Cosplay Parade, Saturday morning, the whole Cosplay Hall turned into a runway. Robots. Knights. A man dressed as a fax machine.
if met('kit')
 if f('kit_wings')
  ~ And at the end, last, without the armour, a tall woman in a plain grey dress, with a pair of moth wings two metres across on her back, white, veined in silver, glowing faintly at the edges.
  ~ The hall goes quiet. Then it does something you've never heard a hall do. It doesn't cheer. It stands up.
  kit.d: (afterwards, shaking) I didn't win. I didn't want to. I just wanted them to see her.
 else
  ~ Kit walks in full armour, visor down, to a roar. She wins. She always wins.
~ The fax machine comes third. He's thrilled.
[fx clout:5]
`;
SC.ev_isspass=`
[bg conroof]
~ The con's roof, Saturday afternoon, sun on the gravel. Astrid has organised forty people with cheap radios to listen to the space station going over.
~ It goes over at 15:38, a dot of light in a blue sky, faint, and forty little radios chirp at once.
if met('astrid')
 astrid.h: There. There it is. Say hello. They can't hear you, but say it anyway.
~ Somebody says hello. Then somebody else. Then forty people on a roof are saying hello to the sky, and laughing at themselves, and saying it again.
[fx skill:4]
`;
SC.ev_lastnight=`
[bg roof]
~ The hotel's roof terrace, the night before Sunday. Someone's brought a portable speaker and someone else has brought blankets, and two hundred people are lying on the warm tiles round the pool looking up.
~ Nobody's playing anything loud. Somebody's playing "Lacewing", from a recording a woman with an antenna found in her archive, quietly, on a loop.
* Tomorrow at four.
if ROM.filter(loved).length
 ~ Somebody lies down next to you without asking. You don't have to look to know who.
[fx exp:-6]
`;

/* 100 exposure: somebody puts all of you in one post. Then the day starts again. */
SC.doxxed=`
if (S.fails||0)===0
 ~ It starts with one buzz. Then the phone doesn't stop, it just walks itself slowly along the table.
 sms Unknown: is this u
 sms Unknown: it's u isn't it
 ~ Somebody's put it all in one post. Your name, your real one. Your street. A photo of your front door that you took yourself, for a parcel, in March. Your badge photo with the hotel corridor behind it and the room number in focus.
 ~ None of it was secret. That's what gets you. Every bit of it was yours, and you put it out there, one piece at a time, on days when it didn't matter.
 if met('ellie')
  sms Ellie: there's a man outside the shop taking pictures of your window??
  sms Ellie: i've given him a bun and told him you moved
 ~ By ten there are two people you've never met sitting outside 1337 with a pizza. They're very friendly. They'd just like to ask you a few things about the roof.
 * One day. If I could have just the one day back.
elif (S.fails||0)===1
 ~ You know the sound this time. One buzz, a gap, then all of them.
 ~ It's a better post than the last one. There's a map. Somebody's drawn your walk from the station with little numbered pins, and pin four is the bench where you ate a sandwich and cried a bit.
 sms Unknown: pin 4 is my favourite
 if met('noor')
  sms Noor: Don't reply to any of them. Not even to be funny.
 else
  ~ You type a reply. You delete it. You type a funnier one. You delete that too.
 * I'd do it differently. I know I said that last time.
else
 ~ You turn the phone face down before it starts. It starts.
 ~ You don't read it. You already know what's in it: the door, the street, the bench. You could write it yourself by now. In a way you did.
 [sfx knock]
 ~ Out in the corridor somebody knocks on 1337, and waits, and then says your name. The real one. They say it kindly, the way you'd say it to somebody on the wrong side of a railing.
 wh1sper: YOU KEEP COMING BACK TO THIS ONE
 ~ And the light under the door goes out.
~ You shut your eyes.
`;
