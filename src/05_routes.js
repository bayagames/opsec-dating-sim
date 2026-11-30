/* ============ THE TWENTY-TWO: who they are, when their scenes open, what they say in passing ============
   Six scenes each (Linda four): meeting them (0, free, or in the story), four times together (1-4, scene 4 is
   always with someone else from the cast), and the last one (5). Scenes live in SC[id+n] (05a-05k).
   req[i] = {d: earliest day, a: closeness, sk/cl: Skill/Clout rank, c: a condition, y: why it's waiting} */
const RQ=(...o)=>[{},...o];
const BASE=()=>RQ({a:5,d:1},{a:15,d:2},{a:26,d:3},{a:38,d:4},{a:50,d:5});
route('ellie',{loc:'lobby',blurb:'The baker downstairs. Not a hacker. Does things properly.',
 req:RQ({a:0,d:3},{a:15,d:3},{a:24,d:5,c:()=>f('burgled'),y:'after Thursday night'},{a:36,d:5},{a:50,d:6}),
 sum:['','You showed Ellie the con, and she told you what Pam was like at six in the morning.','At four in the morning, in the hotel kitchen, Ellie taught you to laminate dough, and told you about Busan.','In your burgled flat, after midnight, Ellie decided not to be scared.','Ellie and Bea compared notes on the woman they\'d both served her last tea.','Ellie told you what she\'s decided about Busan. Then she asked you something.'],
 hello:['There you are. Have you eaten? You haven\'t eaten.','Hello, upstairs. I brought a knot. I always bring a knot. It\'s a problem.'],
 idle:['Everyone here is so nice. Strange, but nice. Like a village of owls.','A man tried to pay for a croissant with a QR code tattoo. I said cash or card, sir.','Someone asked me what my threat model is. I said pigeons.','I keep wanting to text Pam a photo of the pastries here. They\'re terrible. She\'d have laughed.']});
route('nyx',{loc:'lockpick',blurb:'Breaks into buildings for a living. Doesn\'t ask what\'s in the box. Yet.',req:BASE(),
 sum:['','Nyx took you through the hotel\'s back corridors and showed you how buildings really keep people out.','Nyx showed you her job: seven black badges, an anonymous client, a lot of money.','Nyx told you about her brother, and the eighteen months he did for her.','Nyx and Priya, red team and blue, set a trap for the broker together.','Nyx offered to take the one thing Owen sleeps next to.'],
 hello:['You. Good. I was getting bored of people who say "in theory".','Back again. Either you like locks or you like me. Don\'t pick.'],
 idle:['Most office doors open with a credit card and confidence.','Three people have told me today how they\'d theoretically rob a bank. None of them would get past the revolving door.','You\'re standing like a pentester. Weight on the back foot. Ready to run. Good.']});
route('ada',{loc:'ctf',blurb:'CTF prodigy. Pam paid her first ticket. Thinks she\'s a fraud.',req:BASE(),
 sum:['','You and Ada stayed in the CTF Arena until the scoreboard was the only light.','Ada found a challenge Pam wrote in 2011. It was a phone number.','Ada told you what she did to win in 2022, before a box could.','Ada and Yuki went through KERNEL\'s scores and the hotel\'s cameras frame by frame.','After the finals, on the con roof, Ada stopped compiling her thoughts and said one.'],
 hello:['Oh! You. Hi. Sorry. I was in a loop. A mental one.','Do you want to see something cursed? I\'ve found something cursed.'],
 idle:['The scoreboard is written in Perl. I\'m going to be thinking about that all day.','Sorry, I was compiling. Not code. Thoughts.','I renamed my hotspot "Pretty Fly for a Wi-Fi". I regret nothing.']});
route('priya',{loc:'soc',blurb:'Blue team. Professionally paranoid. Has a reason.',req:BASE(),
 sum:['','Priya taught you threat modelling, and asked what yours is now.','Priya showed you who in Con Ops has been looking up whose badge.','Priya told you about the man who found her, and the night she found him back.','Priya and Sunny traced the noon broadcasts to a room under the hotel.','Priya turned her phone off for an hour. For you.'],
 hello:['Have you updated your phone today? I\'ll wait.','You\'re one of about four people here I don\'t have to explain things to. Sit.'],
 idle:['Fourteen people here have their home address in their hotspot name. Fourteen.','I don\'t do small talk. This is medium talk. Feel honoured.','Someone just plugged a USB stick they found into a con laptop. I need a minute.']});
route('juno',{loc:'creator',blurb:'Streamer. CyberJuno. Fifty thousand viewers, nobody to sit with.',req:RQ({a:5,d:2},{a:15,d:3},{a:26,d:3},{a:38,d:4},{a:50,d:5}),
 sum:['','You went live on Juno\'s stream. Fifty thousand people. You were careful, or you weren\'t.','Juno\'s "Who killed the Moth?" stream went huge, and her chat found a name.','Off camera, Juno told you what she did when she was nineteen.','Juno and Wren, face to face.','Camera off, ring light off. Juno, just Juno, in the Sky Garden.'],
 hello:['Hiii! I\'m not live, you can be normal. Be normal. You\'re not being normal.','Chat says hi! Chat isn\'t on. In spirit, chat says hi.'],
 idle:['I learned what a port is today. I\'m telling everyone. I\'m unbearable.','Someone in chat asked if you\'re my boyfriend or girlfriend or what. I said "technical advisor". Chat said "sure, babe".','Do you think I\'d look good in a hacker hood? Ironically. But also not.']});
route('kit',{loc:'cosplay',blurb:'Cosplayer and maker. The Moth once talked her down for three hours.',req:BASE(),
 sum:['','Kit taught you to solder, and showed you what Pam had commissioned from her: moth wings.','Kit told you about a night in 2024, a booth, and three hours on the phone with the Moth.','You helped Kit fix the armour, and she told you who she is out of it.','Kit and Tilly put a light inside the wings.','On the cosplay stage after hours, Kit took the helmet off.'],
 hello:['Oh! Hi! Mind the glue gun. It\'s armed.','You again. Good. I need someone to hold this exactly still for forty seconds.'],
 idle:['I\'ve burned myself on the glue gun six times today. A record.','If you need anything foamed, I\'m your girl.','Armour\'s just a very complicated hug you give yourself.']});
route('rin',{loc:'lounge',blurb:'Malware analyst at Bastion (he/him). Has been given a dead woman\'s laptop to break.',req:BASE(),
 sum:['','Rin told you about his job this week: "a deceased person\'s laptop, for the family".','In his room, a mirror, a skirt, and a confession that wasn\'t about malware.','Rin decided which side of a USB stick he was on.','Rin gave Mira her mother\'s photographs back.','In the nap pods, with a metre-long gummy worm, Rin said the bravest thing he\'s ever said.'],
 hello:['Hi. Hi. Sit. Worm?','Oh good, it\'s you. I was about to analyse the lava lamp again.'],
 idle:['I\'ve analysed the lava lamp. It isn\'t phoning home. Rare, for this con.','Do you want a worm? You look like you need a worm.','My laptop\'s called Gremlin. It earned it.']});
route('bea',{loc:'bar',blurb:'Bartender. Sees everything. Draws all of it.',req:BASE(),
 sum:['','After closing, Bea showed you the napkin she drew you on, with Pam.','Bea showed you Monday night in her sketchbook.','On the terrace, Bea told you about the painting with her name nowhere on it.','Bea and Ellie, two women who served Pam, compared notes.','The bar was closed. Bea painted you, and then put the brush down.'],
 hello:['Hoodie. The usual? You don\'t have a usual. I\'ve decided your usual.','Oh, it\'s you. Good. Everyone else is saying "blockchain".'],
 idle:['Someone tried to pay with an NFT. I gave him a napkin.','You\'re the only one who says thank you. Keep it up. It\'s noticed.','This week I\'ve drawn three hundred people. Nobody\'s ever asked to see.']});
route('mira',{loc:'plantdeck',blurb:'Silver hair. Pam\'s daughter. Listened to the tapes at eighteen.',req:RQ({a:5,d:3},{a:15,d:4},{a:26,d:4},{a:38,d:5},{a:50,d:6}),
 sum:['','Mira told you what she inherited, and what she didn\'t.','Mira told you what she knows about everyone here, and offered to tell you one.','Mira told you what she heard through her window at eleven minutes past one.','Mira and Noor, and the will.','Mira told you her real name. All of it.'],
 hello:['You came back. People rarely come back.','Ask me something worth answering.'],
 idle:['Every lit window down there is somebody telling an app where they are.','I like the wind up here. It can\'t be recorded.','My mother sat in a cupboard for nineteen years. I sit on roofs. We\'re very different.']});
route('saoirse',{loc:'press',blurb:'Investigative journalist, The Ledger. Wren brought her Nell\'s story.',req:RQ({a:5,d:3},{a:15,d:3},{a:26,d:4},{a:38,d:4},{a:50,d:5}),
 sum:['','Saoirse showed you how a newsroom checks a story, and protects a source.','Saoirse asked you to be her source.','Saoirse told you about the source she burned with a PDF.','Saoirse and Delphine talked off the record for an hour.','On the plaza at midnight, Saoirse put her notebook away.'],
 hello:['On the record or off? Joking. Mostly.','Sit. I\'ve got eleven minutes before my editor rings.'],
 idle:['Every story has three versions: what happened, what people say happened, and what you can prove.','Lumen\'s press office has rung me six times today. That\'s how I know I\'m close.','I write in shorthand. It isn\'t secure. It\'s just illegible.']});
route('sunny',{loc:'noc',blurb:'Runs the con network. Works for Owen. Has the logs.',req:RQ({a:5,d:4},{a:15,d:4},{a:26,d:5},{a:38,d:5},{a:50,d:6}),
 sum:['','You worked a night shift in the NOC with Sunny.','Owen told Sunny to wipe the logs. Sunny decided.','In the car park at 2 AM, Sunny told you what she covered up at her last job.','Sunny and Petra went after Owen\'s radio.','On the con roof, Sunny turned her radio off.'],
 hello:['Network\'s up. Don\'t jinx it. What do you need?','Talk fast, I\'ve got four thousand people\'s packets in my hands.'],
 idle:['Someone\'s named their hotspot "FBI Surveillance Van 4". Where are the other three?','Uptime ninety-nine point nine. That point one is someone plugging a router into a router.','I sleep in shifts. The shifts are ten minutes long.']});
route('tilly',{loc:'badgelab',blurb:'Designed the badges, and the seven moths. Was eighteen at the first con.',req:BASE(),
 sum:['','Tilly showed you how a badge works, and what Pam\'s seven do.','Tilly told you about Nell, who laughed with her whole face.','Tilly told you the first secret anyone ever told the Moth. Hers.','Tilly met Nell\'s sister.','Tilly gave you the badge she made just for you.'],
 hello:['Oh! Hello! Is your badge all right? Show me your badge.','Hi! Sorry. Flux. It\'s fine, it\'s rosin, it smells like pine trees.'],
 idle:['Four thousand badges. I soldered the first hundred myself. My eyebrows grew back.','If you hear one going three short and a long, it wants a new battery.','I can\'t look at the black ones. I made them and I can\'t look at them.']});
route('petra',{loc:'carhack',blurb:'Car hacker. Loud. Logs every car in the car park, for fun.',req:BASE(),
 sum:['','Petra showed you how a car talks to itself, and how anyone can listen.','Petra went through her car park logs for Monday night.','Petra took you for a drive round the Quarter at night, windows down.','Petra and Astrid went hunting Owen\'s radio.','On the top of the car park, engine off, Petra said something she\'d practised.'],
 hello:['Hey! Grab a spanner. Don\'t touch the red one. Touch the red one.','You again! Good. Hold this wire. Don\'t lick it.'],
 idle:['Cars are just computers with wheels and anxiety.','My car\'s done three hundred thousand miles on one working speaker. It\'s perfect.','Someone asked if I can hack their Tesla. I said I can hack their attitude.']});
route('astrid',{loc:'aero',blurb:'Listens to satellites. Was on the con roof every night with an antenna.',req:BASE(),
 sum:['','Astrid taught you to listen to the sky with a radio cheaper than a pizza.','Astrid went back through Monday night\'s recordings.','Astrid told you why she left the space agency.','Astrid and Pia found Nell\'s violin in an old radio programme.','A meteor shower on the con roof. Astrid stopped counting them.'],
 hello:['Shh. Listen. That\'s a satellite. Hello.','Oh! You came. The space station goes over at 21:14. You should be here.'],
 idle:['There are eight thousand satellites up there. Most of them are listening. A few are singing.','Radio is just light you can\'t see. I think that\'s romantic. Nobody else does.','Every plane over the city shouts where it is. Very honest, planes.']});
route('yuki',{loc:'arcade',blurb:'Speedrunner. Glitch hunter. Has been chasing KERNEL\'s scores for three years.',req:RQ({a:5,d:2},{a:15,d:4},{a:26,d:4},{a:38,d:5},{a:50,d:5}),
 sum:['','Yuki showed you KERNEL\'s scores, and who KERNEL was.','Yuki went through the hotel\'s camera footage, frame by frame.','Yuki told you about the record she lost on stage.','Yuki played live on Juno\'s stream, looking at you, not the chat.','After hours, the arcade was yours, and Yuki let you win. She says she didn\'t.'],
 hello:['Frame-perfect timing. Hi. Watch this.','You! Two-player. Now. I need someone to beat.'],
 idle:['Every game\'s got a wall you can walk through if you hit it at the right angle.','Personal best nine forty. World record nine thirty-eight. I hate those two seconds.','KERNEL\'s still top of every board. I\'m never deleting it now.']});
route('vesper',{loc:'lumenlounge',blurb:'Sings in the Lumen Lounge. Six years on Victor\'s arm.',req:BASE(),
 sum:['','After her second set, Vesper told you Victor had asked her to be nice to you.','Vesper told you about six years in a gilded room.','Vesper told you the numbers on Victor\'s safe.','Vesper and Bea, across a bar.','On the roof, no microphone, Vesper sang one song for nobody but you.'],
 hello:['Darling. You came to hear me. Or to watch me. Which?','Sit. The second set is for people who stay.'],
 idle:['A room tells you everything if you sing quietly enough.','Every song\'s a confession if you take it slowly.','The man with the scar never claps. I always notice who never claps.']});
route('delphine',{loc:'lumenlounge',blurb:'Lumen\'s head of communications. Writes Victor\'s words, and this week, Marge\'s.',req:RQ({a:5,d:2},{a:15,d:3,cl:1},{a:26,d:3},{a:38,d:4},{a:50,d:5}),
 sum:['','Over coffee, Delphine showed you the statement she wrote for Marge: "tragic".','Delphine showed you draft four of Victor\'s keynote.','Delphine told you what she buried at her last job, and showed you what Victor\'s board calls Project Moth.','Delphine and Vesper recognised each other.','In the empty private dining room, Delphine took her hair down.'],
 hello:['You again. I\'m beginning to think you\'re following me. That\'s my job.','I have nine minutes and a headache. Use them well.'],
 idle:['Never say "death", say "loss". Never say "roof". I wrote that this morning.','Victor rehearses his spontaneous jokes four times.','I can make anything sound like a gift. That\'s the problem with me.']});
route('noor',{loc:'library',blurb:'Pam\'s solicitor. Made you her executor without asking.',req:RQ({a:5,d:3},{a:15,d:4},{a:26,d:4},{a:38,d:5},{a:50,d:5}),
 sum:['','Noor told you what an executor actually does.','In the library, you and Noor read the 2006 inquest, every page.','Noor told you about the deadline she missed.','Noor and Fern, and a name.','In the library at midnight, Noor closed the last file.'],
 hello:['Ah. My executor. Sit.','I\'ve read four hundred pages of probate law today. Distract me.'],
 idle:['Consent you can\'t refuse isn\'t consent. It\'s a toll booth.','The law\'s slow. So is erosion. Both get there.','Pam wrote "be kind to the executor" in the margin of her will. In pencil. I didn\'t charge her for it.']});
route('fern',{loc:'garden',blurb:'The hotel gardener. Found her. Keeps bees on the roof and a key nobody explained.',req:BASE(),
 sum:['','Fern showed you the beehives on the hotel roof, and the names she made up for them.','Fern showed you the old cellar steps, and the key Pam asked her to keep.','Fern told you her name isn\'t Fern.','Fern and Wren, who work in the same building and never talk.','In the garden at night, under the little lights, Fern let you in.'],
 hello:['Mind the hose. Hello. You\'re very quiet for a hacker.','Oh, hello. The roses are being dramatic today.'],
 idle:['Bees can recognise faces. Not yours yet. Give it time.','The hotel pays me to make it look like nobody works here.','I can\'t go near the hydrangeas. I water them from the path.']});
route('wren',{loc:'pool',blurb:'Lifeguard. True-crime podcaster. Nell\'s little sister.',req:RQ({a:5,d:2},{a:15,d:3},{a:26,d:4},{a:38,d:4},{a:50,d:5}),
 sum:['','Wren played you an episode of The Shallow End. Forty-one listeners.','Wren told you about Nell, and showed you the badge that came in the post.','Wren told you what she wants to do to whoever it was.','Wren and Saoirse, the podcast and the paper.','A night swim. The pool lights off. Wren stopped narrating.'],
 hello:['No running by the pool. That includes walking quickly. Hi.','Psst. Got a minute? I\'ve got a theory. I\'ve got eleven theories.'],
 idle:['Episode forty-three: The Case of the Missing Towels. It\'s a two-parter.','Everyone thinks lifeguards just sit there. We\'re watching. Constantly.','Sometimes I come up here at night and float. Don\'t tell the hotel.']});
route('pia',{loc:'station',blurb:'Busks at Central Station. Learned one tune for a woman with a moth brooch.',req:BASE(),
 sum:['','Pia told you about the Thursday lady.','Pia played you "Lacewing" properly, all of it, the version she never plays for money.','At Platform 4 after the last train, Pia told you where she sleeps.','Pia and Mira, and a song Mira learned before she could read.','On Platform 4, after the last train, Pia played one more song.'],
 hello:['Request something. Anything. Except that one.','You came back. Most people just come through.'],
 idle:['The 15:40\'s late again. Bach it is.','A man gave me a tenner and asked for "anything sad". I played the timetable.','People tell buskers things they don\'t tell anybody. I\'m a very cheap therapist.']});
route('linda',{loc:'bar',blurb:'Your boss. A founder. "L. knew."',
 req:[{},{a:5,d:4,c:()=>done('d4_linda'),y:'when she gets here'},{a:15,d:5},{a:28,d:6}],
 sum:['','In the hotel bar, Linda told you who halflight was.','Linda told you what happened at four in the morning in 2006.','Linda resigned. Then she told you to ask her again.'],
 hello:['{h}. Sit down. Not on the stool, I can\'t talk to someone on a stool.','Ah. My most persistent direct report.'],
 idle:['I\'m on leave. It\'s horrible. I keep trying to do appraisals of the furniture.','Marge keeps looking at me as though I\'m a ghost. I suppose I am.','I haven\'t drunk anything stronger than tonic since 2006. Don\'t make it a thing.']});
for(const g in ROUTES)ROUTES[g].gift=ROUTES[g].gift||'';
/* ============ DATING: how you spend time with someone matters ============ */
const TASTE={
 ellie:['quiet','bold','This. Just this. A bench and you and nothing on fire.','That\'s a lot. Can we do something smaller next time?','She lights up whenever things slow down.'],
 nyx:['bold','fun','Now you\'re talking. Somewhere with a lock on it.','A party. With people. You\'re lucky I like you.','She only relaxes when something\'s a bit illegal.'],
 ada:['work','bold','A problem! For us! Best date ever. I mean best thing.','That\'s, um. I\'m going to need a minute. And a whiteboard.','She\'s happiest when there\'s a puzzle on the table.'],
 priya:['quiet','bold','Phones off. Door shut. Perfect threat model.','Reckless is a word I put in incident reports.','Anywhere without cameras is her idea of luxury.'],
 juno:['fun','quiet','Yes! Chaos! I\'m in!','Quiet. Right. I\'ll just sit. In it. Silently.','She hates silence. Silence is dead air.'],
 kit:['work','fun','Build something? With me? Get the glue gun.','Crowds and noise. My armour isn\'t that thick.','Give her something to make and she\'ll talk for hours.'],
 rin:['fun','bold','Snacks and nonsense. You know me too well.','Ah. Danger. My favourite. I\'m lying.','He relaxes when there\'s sugar and silliness.'],
 bea:['quiet','work','Somewhere nobody needs a drink from me. Bliss.','Work. On my night off. Course.','She serves people all day. Give her quiet.'],
 mira:['bold','fun','Finally. Something that feels like breathing.','Fun. I\'ve heard of it.','She trusts people who take risks with her.'],
 saoirse:['work','quiet','Notes out. Tell me everything.','Quiet. Lovely. Now I\'m thinking about my story.','The story is her love language.'],
 sunny:['quiet','work','Somewhere the radio can\'t reach. Please.','I literally just came off shift.','She never gets to switch off. Let her.'],
 tilly:['work','bold','Can I bring my iron? I\'m bringing it.','Risky? Me? I\'ll hold your sleeve.','Making things is how she says hello.'],
 petra:['bold','quiet','Floor it.','Sitting still. My least favourite activity.','She\'s happiest doing something slightly dangerous at speed.'],
 astrid:['quiet','fun','Somewhere dark, with sky. Perfect.','Loud. I\'ll be at the edge.','Quiet and a view of the sky is all she wants.'],
 yuki:['fun','work','Games! Snacks! Yes!','Homework. On a date. Oh no.','She plays to relax. Let her play.'],
 vesper:['bold','work','Darling. Danger. You do know how to treat a girl.','Work. How very like work.','She\'s bored by anything safe.'],
 delphine:['quiet','fun','No microphones. No brief. Thank God.','A party. Wonderful. I\'ve been to four hundred.','She\'s exhausted by performing. Give her quiet.'],
 noor:['work','bold','A case? Together? I\'ll get my pen.','Reckless. I\'ll draft your bail application.','She thinks best with a problem in front of her.'],
 fern:['quiet','bold','The garden at night. Yes.','That sounds like it involves a lot of people and no plants.','Somewhere green and quiet is her whole heart.'],
 wren:['fun','work','Yes! Go! Can I record it? I won\'t record it.','I do enough investigating on the podcast.','She wants to stop watching and start doing.'],
 pia:['fun','work','Something silly! I never get silly!','Work. On a Thursday. I play on Thursdays.','She\'s been sad for a year. She wants to laugh.'],
 linda:['quiet','fun','Somewhere with a door that shuts. Thank you.','Fun. I\'m fifty-four and on leave from a building I hate. Fine. Fun.','She\'s spent twenty years being in charge of rooms. Give her one with nobody in it.']};
const AFFCAP=16;
const TONES={quiet:'Somewhere quiet, just the two of you',fun:'Something fun',bold:'Something a bit reckless',work:'Work the case together'};
function tasteOf(g,t){const T=TASTE[g];return !T?0:T[0]===t?1:T[1]===t?-1:0}
function tasteKnown(g,t){return !!(S.taste&&S.taste[g]&&S.taste[g][t]!==undefined)}
/* the approach menu: one tap before every hangout */
function approachMenu(g,go){const T=TASTE[g]||[];S.taste=S.taste||{};
 return[{choice:Object.keys(TONES).map(t=>({t:TONES[t],hint:tasteKnown(g,t)?(S.taste[g][t]>0?'They loved this last time':S.taste[g][t]<0?'They didn\'t enjoy this':'It was fine'):'',then:()=>{const v=tasteOf(g,t);(S.taste[g]=S.taste[g]||{})[t]=v;S.amult=S.amult||{};S.amult[g]=v>0?1.6:v<0?.45:1;
  if(v>0)ach('tastes');const ln=v>0?T[2]:v<0?T[3]:null;return[...(ln?[L(typeof worldLook==='function'?worldLook(g):g,v>0?'h':'d',ln)]:[]),...go(),()=>{if(S.amult)delete S.amult[g];return[]}]}}))}]}
/* how much a moment can move someone: less the closer you are, and only so much a day */
function affGain(k,g){if(g<=0)return g;const hang=!!(S.amult&&S.amult[k]!==undefined);g=g*((S.amult&&S.amult[k])||1)*Math.max(.35,1-S.aff[k]/150);
 // the daily limit is for time you choose to spend together; the story itself is never rationed
 if(!hang)return Math.max(1,Math.round(g));
 const dk=S.day+':'+k;S.affd=S.affd||{};const room=Math.max(0,AFFCAP*(S.loop?3:1)-(S.affd[dk]||0));g=Math.min(Math.round(g),room);S.affd[dk]=(S.affd[dk]||0)+g;return g}
const warmToday=k=>S&&S.affd?S.affd[S.day+':'+k]||0:0;
function seen(g){if(!S)return;S.seenD=S.seenD||{};S.seenD[g]=S.day}
/* people you're dating notice if you disappear for a whole day */
function neglectCheck(d){if(!S||d<2)return;S.seenD=S.seenD||{};for(const g of ROM){if(!dating(g)||loved(g))continue;const last=S.seenD[g]||0;if(last<d-1){S.aff[g]=clamp(S.aff[g]-5,0,100);S.msgs.push({f:g,t:pick(['Everything okay? Haven\'t seen you.','You\'ve gone quiet. Busy saving the world?','Missed you yesterday. Just saying.','Did I do something?']),c:d,s:0,r:0});if(S.unl.aff)toast(CH[g].name+' missed you','var(--dim)')}}}
