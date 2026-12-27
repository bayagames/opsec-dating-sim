/* ============ TURNING UP LATE, OR NOT AT ALL ============
   The story as it goes when you weren't there on Monday night (49b_week.js decides when each of these plays).
   w_*: out in the open world, before you get to the con. l_*: walking in on another day. x0: meeting someone the
   first two days would have introduced. S.f.late is the day you arrived (2 to 4); it stays unset on Monday, whatever train you took,
   because f('late') means "you weren't there on Monday night". */

/* ---------- the weekend before ---------- */
SC.w_sat=`
[hide]
~ Saturday, ten in the morning. The whole building smells of bread and you've slept through most of it.
~ You check, and the message is still there. Monday night, 21:40, the hotel bar. You didn't dream it.
* Two days until the con. You've lived here for three years and you've mostly seen it from a bus.
`;
SC.w_mon=`
[hide]
~ Monday. The con opens tonight. Your bag has been by the door since yesterday and there is still nothing in it.
~ The train's at 16:12, from Central Station. Your ticket's on your phone, next to nine things you've been meaning to read.
`;
/* ---------- five past one on Tuesday morning. You weren't at the bar, so she rings ---------- */
SC.w_call=`
[hide]
~ Five past one in the morning, and your phone is ringing. Nobody rings. People who ring at this hour are drunk, or in hospital, or your mum.
~ It isn't a number you know.
? Answer it
? Let it ring
 ~ It rings out. It starts again before you've put it down.
 * All right. All right.
~ Wind, a lot of it. Then a teacup going down on a saucer, out of doors.
pam.n: There you are, love. I had them make a second cup, in case. I drank it in the end.
? "Who is this?"
 pam.h: You've dropped croissant in front of me every morning for three years. You know who it is.
? "Pam?"
 pam.h: Well done. That usually takes people longer.
* The corner table at Proof. Sage cardigan, moth brooch, one sugar. packet_pam.
? "I'm sorry. I should have come."
 pam.n: You should, a bit. Never mind. You'd have hated the bar.
? "How did you get this number?"
 pam.h: It's at the bottom of your forum profile, in white, on white. Take it off, love.
pam.n: I haven't long, so I'll say it in the wrong order. There's a telephone in a box at that con. People pick it up and tell it the worst thing they've ever done. Nineteen years they've been doing it. They call it the Moth.
pam.n: That's me. I'm the Moth.
pam.n: And I'm dying. Pancreas. They give me until the autumn. So I've no reason to lie to you, which I'm finding very restful.
~ She says it in the voice she uses for the weather.
pam.n: On Sunday at four I'm telling everyone about something we did, twenty years ago, at the first one, under that hotel. It goes out whether I'm brave enough or not. I've seen to that.
pam.n: But there's more on there than me. There's everything anybody ever told the Moth, and I can't decide about it. I've listened to it all too many times. I can't hear it straight any more.
pam.n: There are seven little black badges with a white moth on. Any four of them make a key. The key opens a box, and whoever opens the box decides. I want you to have mine.
[flag pam_said_seven]
? "Why me? You don't know me."
 pam.n: Because you're the one person coming to this who nobody's got anything on. Tonight you're not even in the building.
 pam.h: And you never made up a source. I've known professors who'd have made up a source.
? "Give it to somebody you trust."
 pam.n: I've been through them, love. I've got tapes of all of them.
pam.n: It's behind the hotel bar with a girl called Bea. It's in an envelope with your silly name on. Come and get it when you've stopped being cross with me for ringing.
pam.a: Then keep it on you. Don't give it to someone nice, or someone official. If anybody asks you for it, that's how you'll know.
pam.n: Now then. It's a tradition. What's the worst thing you've ever done?
? Tell her the truth
 ~ You tell her, more or less in a whisper. It's easier to a phone. That must be how she's done it all these years. She listens to the end, and the wind does the talking for a bit.
 pam.n: Thank you. I'll keep that.
 [flag confessed]
 [ach confess]
? Tell her something that sounds bad and isn't
 pam.o: Hm. That's a story, not a secret. Never mind. It's a good instinct, lying to me. Keep it.
 [flag lied_pam]
? "I'm not playing."
 pam.h: Good. Nobody should. I spent nineteen years hoping someone would say that to me.
 [flag refused_pam]
pam.n: If I'm about tomorrow, I'll ring you at midnight and tell you the rest. If I'm not about, the phone will ring you anyway. I'm good with phones.
~ Behind her, a door. A heavy one, the sort with a bar across it.
pam.n: That's somebody. I'd better go, love.
pam.n: And {h}? Don't go up on any roofs.
~ The line stays open for a second longer than it should. Wind. A voice, too far from the phone to be words. Then nothing.
~ The screen says 01:11. Six minutes.
[flag pam_call]
[sum Pam rang at five past one on Tuesday morning, from somewhere windy. She's the Moth. She's dying. On Sunday at four something about the first con goes out, and she's left you her moth badge behind the hotel bar: one of seven, and four make a key. Then a door opened behind her.]
`;
/* ---------- Tuesday: the last number she rang ---------- */
SC.w_hart=`
[hide]
~ A number you don't know, in daylight, which is worse.
hart.n: Is that {h}? I've got you down here as {h}. I'm hoping it's a nickname.
hart.n: Detective Sergeant Hart, Quarter Constabulary. A woman called Pamela Teague was found in the garden of the Halcyon Hotel at five this morning. She'd come off the roof.
* The door with the bar across it. All that wind.
hart.d: I'm sorry. Her phone's missing, but the network says the last call it made was to you. Five past one, for six minutes. She was dead by quarter past. I'd like to know what she said.
? Tell him all of it
 [flag told_hart]
 [fx skill:2]
 ~ You tell him. Sunday at four, the seven badges, the door. He doesn't interrupt once. You can hear him running out of page.
 hart.n: A door. You're sure about the door.
 hart.h: Thank you. Most people say "nothing much".
? "She said she was ill. She said goodnight."
 [fx skill:1]
 hart.n: Six minutes of goodnight.
 ~ He leaves a gap there for you to fall into. You stand very still at the edge of it.
hart.n: I've got a convention here with four thousand people in it who won't tell me what their names are. They might tell you. Registration's open from nine until two.
hart.n: I can't make you come. I'd just think about whether you want to hear the rest of it from the news.
[flag hart_rang]
[sum DS Hart rang. Pam was found in the garden of the Halcyon at five this morning. The last call she made was to you.]
`;
/* what the booth says at midnight on Tuesday. The same tape, whoever is holding the phone */
SC.booth_tape=`
moth: If you're hearing this, it's midnight on Tuesday and I didn't come. Which means I can't. So I didn't fall, love. Whatever they've told you. Whatever there's a note saying. I didn't fall.
moth: I've known for a while someone might try to stop Sunday. I've told them tonight, at dinner. So if anything's happened to me, it happened because of what I told them.
[clue ididnt]
moth: Here's the rest. There are seven badges. One for each of us who stood on that stair twenty years ago. And one for her sister, because she's got more right than any of us.
[clue onefor]
moth: Any four make a key. The key opens the box. The box is where we started. Ellie has a map.
moth: From Wednesday, at noon, the box will start telling everyone what we did. A part a day. Initials only. On Sunday at four it says the names.
moth: And then it says everything else.
~ A pause. On the tape, she breathes out, and you hear a teacup touch a saucer.
moth: Everything else is everyone. Everything anybody ever told the Moth. I recorded it, love. All of it. Nineteen years. I'm sorry. I'm so sorry. I thought if I knew everything, nobody would ever fall again.
moth: I couldn't decide what to do with it. That's why you've got my key. Find three more. Decide better than I did.
moth: Oh, and. I like old phones. I've left a few more messages. Pick up the old ones.
`;
SC.w_tape=`
[hide]
~ Midnight. Your phone rings. There's no number this time and no name. Where the number should be there's a small white moth.
* If I'm not about, the phone will ring you anyway.
~ It rings four times. On the fifth you pick it up.
~ A click. The hiss of tape. Then her voice, so close you turn round.
[scene booth_tape]
~ Click. Dial tone. Your phone doesn't have a dial tone.
* She has a key put by for you behind a bar, and somebody made sure she didn't get to Sunday. You're the only person who knows she said so.
~ Who do you tell?
? Ring DS Hart back. Now || ⚑ Changes the week
 [flag path_police]
 [fx skill:3]
 ~ He answers on the ninth ring and sounds as if he's been asleep in a chair.
 hart.s: You're telling me she's rung you again.
 > I'm telling you she knew somebody might kill her.
 hart.s: Right. I'm finding a pen. I've found a pen. Come in tomorrow and I'll take a statement, three o'clock, the hotel meeting rooms. Don't tell anyone else, and I mean especially not anyone with a con lanyard.
? Tell nobody. Not yet || ⚑ Changes the week
 [flag path_alone]
 [fx skill:4]
 * Somebody at that con killed her, and they can find out who she rang as easily as the police did. Until you know which of them it was, you know nothing.
[sum At midnight your phone rang by itself. Pam, recorded: "I didn't fall." Seven badges, any four make a key; from Wednesday noon the box tells everyone what the founders did, a part a day, and on Sunday at four the names, and every confession the Moth ever heard. She recorded them all.]
`;
/* what comes out of every phone in the country at noon on Wednesday */
SC.part1_tape=`
moth: Hello, all. It's Pam. If you're hearing this in Hall A, I'm sorry for the shock. If you're hearing it on your phone, I'm sorry for that as well.
`;
SC.part1_rest=`
moth: This is the first of five. I'll be quick. I've had twenty years to make it short.
moth: In July two thousand and six, forty of us met in a basement under the Halcyon Hotel. We called it a con, as though we were in on something. Five of us organised it. I'll call them M, O, V, L and P. P is me.
moth: On the last night we played a game. You had to find out something true about somebody else in that room and put it on the projector. We called it Own the Room. We thought we were very clever.
moth: There was a girl there. Nineteen. She played the violin. At one in the morning she went up onto the roof of this hotel, and she didn't come down. You were told she'd gone up for some air.
moth: Tomorrow I'll tell you why she went up.
`;
SC.w_part1=`
[hide]
[sfx buzzall]
~ Noon. Every phone in earshot goes at once, yours included. Nobody has touched theirs. They're all lit, and they're all talking, in the same voice, not quite in time.
[scene part1_tape]
[scene part1_rest]
[clue part1]
~ The voices stop, raggedly, one phone after another. Everyone nearby is looking at the same address. tellthemoth.net. A countdown. 4 days, 3 hours, 58 minutes.
* You've been carrying her about in your pocket since Tuesday, and now everyone else is too.
[sum At noon on Wednesday every phone in the country played Part One of five, in Pam's voice: forty people in a basement in 2006, a game called Own the Room, a nineteen-year-old who went up to the roof and didn't come down.]
`;
/* ---------- walking in ---------- */
SC.l_mon=`
[hide]
if S.f.late_how==='walk'
 ~ You walk it. Half the people coming the other way are carrying pizza and the other half are carrying servers.
else
 [bg station]
 ~ You make a later train, by a distance you'd rather not discuss. It's standing room only and there's a soldering iron in everybody's bag.
 ~ On the concourse somebody was playing the violin. You didn't have time to stop.
[unlock map]
`;
SC.l_in=`
[bg plaza]
[hide]
[cut pan plaza]
~ {=S.f.late===2?'Tuesday':S.f.late===3?'Wednesday':'Thursday'}. The Conference Quarter: a plaza of wet stone, a hotel tower with HALCYON in red neon on the top, and a convention centre that's all glass. The CTRL+ALT+CON banner is three storeys tall. Somebody has tied a black ribbon to the bottom corner of it.
if S.f.late===2
 ~ Four thousand people, and it's quiet. They're standing in twos and threes with their backs to the hotel. Round the side there's blue and white tape, and over the hedge the top of a white tent.
elif S.f.late===3
 ~ The tape's still up round the garden. The tent has gone, and there are garage carnations tied to the railings all the way to the lobby doors.
else
 ~ Everyone has a phone in their hand and nobody's looking at the banner. "Who's T?" somebody says as you go past. "Has anybody worked out who T is?"
[cut off]
[bg con]
~ Registration has gone from a wall of tables to one table, with one volunteer behind it who has been crying and would like you not to mention it.
"Volunteer": Name? Or handle. Or nothing. You can write "nothing" if you want. People do. Sorry. I did have a funnier way of saying that.
~ She prints you a badge: a little circuit board with a blue LED and a coin cell, still warm. Number 2207. It comes with a receipt, and the receipt says {=S.lateAt||'10:20'}, {=DAYN[S.f.late]}.
* You put the receipt in your wallet. You don't know why. You keep receipts.
[flag d1_badge receipt]
[unlock notes]
[unlock money]
dave.d: First con? Same. I'm Dave. I move the chairs. I moved one for her, on Monday, and she said "thank you, love, you're a gentleman".
~ He's a big man in a green hoodie and sunglasses, indoors, and you don't think the sunglasses are for the look any more.
? "Are you all right, Dave?"
 [flag dave_kind]
 dave.s: You're the first person who's asked. No. But thanks. That's nice. People are mostly nice.
? "Where's the hotel bar?"
 dave.n: Over the Link, off the Promenade. It's not open. It's not really shut, either.
[scene l_bea]
if S.f.late===2
 [scene l_hart]
[scene l_room]
`;
SC.l_bea=`
[bg bar]
~ The hotel bar in daylight is one woman with a ginger bun and a pencil through it, drying a glass that's been dry for some time.
[meet bea]
bea.n: We're not open. Nobody's told me to go home, though, so.
? "I think Pam left something for me."
 bea.s: You're {h}.
? "I'm {h}."
 bea.s: Oh. Oh, you're real.
~ She gets it out from under the till: an envelope, with your handle on the front in blue ink, in a careful hand.
bea.d: She sat over there from twenty to ten, with a pot for two. Every time that door went she sat up. She gave it three-quarters of an hour, and then she brought me this and said, "If they don't come, they'll come."
bea.n: I said, Pam, that doesn't mean anything. She said it would.
~ Inside is a black circuit board with a white moth printed across it, wings open.
* The same as Linda's.
[call giveKey('pam','me')]
? "Did you draw her?" There's a sketchbook open by the till
 [fx bea:5]
 bea.d: I draw everybody. I wish I hadn't done that one. She's looking at the door.
? "Thank you for keeping it."
 [fx bea:3]
 bea.n: Somebody asked, you know. If she'd left anything. I said no. I don't know why I said no.
 ~ She doesn't say who, and when you ask, she says it was busy.
? Order a tea
 [fx bea:4]
 bea.o: One sugar, milk first? ...Sorry. She told me how you take it. In case you were late.
`;
SC.l_room=`
[bg hotel]
[hide]
~ Room 1337, on the thirteenth floor. It's been yours since Monday. There are {=S.f.late-1===1?'a chocolate':S.f.late-1===2?'two chocolates':'three chocolates'} on the pillow, one for each night nobody slept here.
~ Above you, through the ceiling, something hums. A plant room. The roof.
* Linda said not to go up on the roof. Pam said it as well. You look at the ceiling for a while.
if S.f.late>=4
 ~ On the desk, where you put it down: Pam's other envelope, the cream one. Ellie pushed it under your door last night. A letter, and a map in careful pencil of somewhere underground.
 ~ "Dear upstairs. If Ellie's given you this, I've stopped coming in. She makes the best tea in the city and I never once told her so. Tell her for me."
 ~ "The box is under the Halcyon, in the room where we started. There are two ways in: a door behind the boilers in the plant room, and the old cellar steps in the garden. Four keys. Not three. Three is a committee. Four is a decision. P."
 [flag map]
[wake room1337]
[unlock room]
[unlock time]
[unlock map]
[unlock exp]
[unlock clues]
[unlock hang]
[flag d1_open d1_checkin d1_room]
if S.f.late===2
 [sum You got to the con a day late. Pam had waited for you at the corner table until twenty-five past ten, and left her moth badge with Bea, the bartender: one of seven, and four make a key. You have Room 1337.]
elif S.f.late===3
 [sum You got to the con on Wednesday. Pam had waited for you in the bar on Monday night, and left her moth badge with Bea, the bartender: one of seven, and four make a key. You have Room 1337.]
else
 [sum You got to the con on Thursday, with Pam's letter and her map of the Undercroft in your pocket. Her moth badge was waiting behind the bar, with Bea. One of seven. You have Room 1337.]
`;
/* DS Hart in the lobby, for whoever comes on the day he rang */
SC.l_hart=`
[bg lobby]
[hide]
~ In the lobby a man in a raincoat is losing an argument with a coffee machine. He looks at your badge, and then at you.
if S.f.hart_rang
 hart.n: {h}. Hart. We spoke. You sound taller.
else
 hart.n: {h}? Hart, Quarter Constabulary. I've been ringing you. You were the last number she called.
~ He writes your room number in a notebook and gives you a card with a coffee ring on it.
hart.n: If anything else rings you, ring me.
`;
/* ---------- people the first days would have introduced ---------- */
SC.pia0=`
~ She's young, early twenties, in a beanie and a long scarf, with a violin case open at her feet, a few coins in it, and a laminated sign: REQUESTS £2 · NOT THAT ONE.
pia.n: You can stand there. Standing's free. It's two pounds if you want to talk to the violin.
[meet pia]
? "What were you playing just now?"
 pia.h: Nobody ever asks about that one. It's called "Lacewing". Nobody's recorded it.
 [flag heard_lacewing]
? Drop a fiver in the case
 [fx pia:4 money:-5]
 pia.s: That's a request's worth and two more. You can have "Lacewing", then. It's the good one.
 [flag heard_lacewing]
pia.n: A lady paid me to learn it. Hummed it at me twice until I'd got it down on paper. Twenty pounds every Thursday, to stand there with her eyes shut and hear it once. Moth brooch. Cardigan.
* You know that cardigan.
[sum At Central Station, a busker called Pia plays a tune called "Lacewing". A woman with a moth brooch paid her every Thursday to hear it.]
`;
SC.astrid0=`
~ A woman in round glasses and a navy cardigan with tiny stars on it is holding a radio the size of a paperback up to nothing in particular, like someone showing a baby the view.
astrid.n: You can stand there. The antenna doesn't bite. It listens.
[meet astrid]
astrid.h: Astrid. It's your first one, isn't it. You look like you're in an exam you didn't revise for.
? "What are you listening to?"
 [fx astrid:5]
 astrid.h: Satellites, mostly. They talk all the time and nobody listens. There's a very old weather one that sends a picture of the clouds to anybody who asks.
? "Is that legal?"
 [fx astrid:3 skill:1]
 astrid.o: Listening is legal. Hearing is complicated.
astrid.n: I'm on the roof of the con centre every night with the big antenna. If you can't sleep. A lot of people can't sleep, the first year.
[flag astrid_roof]
[sum You met Astrid, who listens to satellites. She's on the con roof every night with her antenna.]
`;
SC.fern0=`
~ A woman in a gardener's apron, mud to the knees, is watering a bed that's already under water. She's been watering it for some time.
? Turn the tap off
 [fx fern:6]
 ~ You find it behind the shed. The water stops. She looks at the end of the hose, and then at you.
? "I think they've had enough."
 [fx fern:3]
 ~ She looks down, and moves the hose, and doesn't turn it off.
fern.n: I know they've had enough. I don't know what else to do with my hands.
[meet fern]
fern.d: I found her. I come out at five, before the guests are up. She was in the hydrangeas, on her side, like she'd lain down for a minute. Her glasses were on the path. I shouldn't have picked them up. I just didn't want anyone to step on them.
fern.n: She came up every year to see the bees. She knew all their names. I'd made the names up and she learned them anyway.
[sum Fern, the Halcyon's gardener, found Pam on Tuesday morning. Pam used to come and see her bees.]
`;
SC.wren0=`
~ Red hoodie, a whistle round her neck, fair hair cut short and badly. She's been watching you for some time and wants you to know it.
wren.n: You're the phone call.
> I'm what?
wren.n: Five past one, Tuesday, six minutes. Gary on hotel security owes me, and the coppers talk in front of him like he's furniture. I'm Wren. Lifeguard. I've got a podcast with forty-one listeners and I'm the only person here who thinks she didn't jump.
[meet wren]
wren.n: Twenty years ago this week a girl went off that roof. Same side. Nineteen. They said she'd gone up for some air.
~ She gives you her phone. A photograph: a girl on the steps of Central Station with a violin case and a truly terrible fringe, laughing at whoever's holding the camera.
wren.d: Nell. My sister. I was five. I don't remember her face. I remember that.
[clue wrenphoto]
? Tell her what Pam said to you
 [fx wren:8 exp:3]
 [flag told_wren_bar]
 ~ You tell her about the door. She doesn't interrupt, which you'll learn later is the most unusual thing she ever does.
 wren.n: So somebody came out onto that roof while she was still on the phone.
? "She told me to keep it to myself."
 [fx wren:2]
 wren.o: Course she did. Fine. I always find out. It just takes me longer and I'm ruder about it.
wren.n: I'm at the pool till four and then I'm everywhere. Don't talk to anyone in a cardigan.
[sum Wren Calloway, the hotel lifeguard, knew that you were Pam's last call. Her sister Nell, nineteen, fell from the same roof at the first con, twenty years ago this week.]
`;
SC.tilly0=`
~ A short woman with seafoam braids and goggles pushed up on her head sees the black badge next to your con one, and her face goes white.
tilly.s: Where did you get that?
[meet tilly]
? "Pam left it for me."
 tilly.d: She left it for you. Right. Yes. She would.
? "It's mine."
 tilly.a: It's not. I made it. Look at the back.
~ In the solder mask, tiny: tm.
tilly.n: Tilly Marsh. I made seven of those for her in March. She wanted the expensive chips. I asked who they were for and she said "for the people who were there", and I did know where, and I didn't say anything else. I never do.
[clue seven]
~ She takes something out of the front of her dungarees. A black board, a white moth.
tilly.n: She said I'd know what to do with it on Sunday. I don't.
[call knowKey('pam','tilly')]
tilly.n: Keep it on you. That's what she told me. And if somebody asks for it...
> That's how you'll know.
[sum Tilly Marsh designed every badge at the con, and recognised yours: she made seven of them for Pam in March, "for the people who were there". She has one.]
`;
SC.vesper0=`
~ A woman in a long black dress, with nobody listening to her, is picking out an old song very slowly with one finger.
vesper.n: You're the one who didn't come to the bar on Monday.
[meet vesper]
? "Does everyone know about that?"
 [fx vesper:4]
 vesper.o: Darling, she had the only table with a view of the door, and she'd put lipstick on. The whole room was waiting for you.
? "I got there in the end."
 [fx vesper:3]
 vesper.n: People do. It's a pity about the end.
vesper.n: Vesper. I sing for Lumen's money, upstairs. If a man with a very good suit asks you what she gave you, you're allowed to be stupid. I find it saves such a lot of time.
[sum Vesper sings in the Lumen Lounge, for Victor Hale's money. She told you that you're allowed to be stupid if he asks about the badge.]
`;
SC.delphine0=`
~ A tall blonde woman in a steel-blue suit is on two phones. She finishes both of them before she looks at you, and then she looks at you very thoroughly.
delphine.n: The late arrival. Delphine. I do communications for Lumen, which this week means that I sit in rooms and take words out of things.
[meet delphine]
? "Which words?"
 [fx delphine:5]
 delphine.o: "Roof." "Fell." "Founders." I took out "sorry" this morning. It had been in for an hour.
? "Were you a friend of Pam's?"
 [fx delphine:3]
 delphine.n: No. I read her file. I think I would have liked to be.
delphine.n: Mr Hale would like to meet you. He'll be charming. I'd be grateful if you'd say as little as possible, because afterwards I have to write it down.
[sum Delphine works for Victor Hale at Lumen, and spends her days taking words out of statements about Pam.]
`;
SC.noor0=`
~ A woman in a jade headscarf and a dark blazer stands up when she sees the black badge, as if you were a judge.
noor.n: Noor Haddad. I was Pam Teague's solicitor. I've been trying to find out who has that since Tuesday morning.
[meet noor]
noor.n: Her will is mostly ordinary. Her flat and her books go to her daughter, Mira. One clause isn't ordinary. Her "digital estate" goes to the holder of that badge. Whom she appoints as her executor.
[clue will]
? "What does that mean?"
 noor.n: That whatever she kept, wherever she kept it, you have the legal right to deal with it, and nobody else does. Not even the company that rang me at seven this morning claiming to act "for the family".
? "I didn't ask for this."
 noor.h: Very few executors do. It isn't a prize. It's a job.
noor.n: There's also a sealed letter for you, "to be opened on Saturday". She was very particular about Saturday. If anyone tries to take anything of hers from you before then, you ring me.
[sum Noor Haddad, Pam's solicitor: everything goes to Pam's daughter, Mira, except her "digital estate", which goes to whoever holds her moth badge. You. There's a sealed letter to be opened on Saturday.]
`;
SC.mira0=`
~ Silver hair, very long, a black jumper, and the look of somebody who has been in the same place for hours and would like to be left in it.
mira.n: You've got my mother's badge on.
[meet mira]
? "I'm sorry."
 mira.a: Everyone's sorry. There's a queue.
? "You're Mira."
 [fx mira:4 skill:2]
 mira.s: Noor. Of course it was Noor.
mira.n: I hadn't spoken to her for twelve years. She wrote to me and said "come on Sunday, I'm going to put it right." And she rang you. The last thing she did was ring somebody, and it was you.
? Tell her what her mother sounded like
 [fx mira:8]
 ~ You tell her about the teacup, and the wind. That she said she was finding it restful. Mira looks at the floor and nods, slowly, several times, as if you were giving her directions.
? "I don't know why she did."
 [fx mira:3]
 mira.d: Because you'd answer. She'd have listened to four hundred tapes to work out who'd answer.
mira.a: She recorded them, you know. Everyone who ever told the Moth anything. I found the tapes under her bed when I was eighteen.
if day()===4&&S.slot<5
 mira.n: There's a room under this hotel. "Where we started." You've got a map, you keep touching your pocket. Tonight. Half past midnight, the plant room. Help me find it before somebody else decides what she was.
 ? "I'll be there." || ⚑ Changes the week
  [flag mira_yes]
  [fx mira:10]
  mira.h: Wear something dark. Don't tell Noor.
 ? "I can't. I'm sorry." || ⚑ Changes the week
  [flag mira_no]
  mira.o: No. Nobody ever can. That's the family business.
else
 [flag mira_no]
[sum You met Mira: Pam's daughter. Twelve years without a word, then a letter, "come on Sunday". At eighteen she found her mother's tapes and listened to every one.]
`;
/* ---------- the last call: Thursday afternoon, for somebody who has never been ---------- */
SC.w_last=`
[hide]
~ Thursday, just after two. Your phone rings. For once there's a name on it.
ellie.b: It's me! I'm at the con, I'm behind the registration table, I'm not supposed to be. Don't ask. I made them scones.
ellie.n: So they've shut. They shut at two. But there's a badge here with your name on, and the lady has got her hand on the printer plug, and I've said you're parking.
> I'm not parking.
ellie.s: I know you're not PARKING. I'm saying I can keep her talking for about as long as a scone takes.
* You look at where you are, and then at how far that is from the Halcyon. People have done stupider things for less.
`;
/* ---------- home again ---------- */
SC.w_back=`
[hide]
~ Monday. Flat 1A. The radiator is knocking, and downstairs an oven door bangs, and for a second you don't remember any of it.
~ Then you do, all at once, in order.
~ There's a con badge on the hook where your keys go. The LED has gone out. It takes a coin cell, and you haven't got one.
if S.f.back_job
 ~ There's a letter from Brindle & Co on the mat, in the kind of envelope that has a window in it.
* So that was a week. There's a rather large amount of world left over.
`;
SC.w_missed=`
[hide]
~ Monday, the sixth of July. The con's over. They've taken down the banner, and by lunchtime there'll be nothing on that plaza but pigeons.
~ You still have a number in your phone with no name on it. Six minutes, Tuesday, 01:05.
* You could have gone. You think it quite calmly, putting the kettle on. You'll go on thinking it.
`;
