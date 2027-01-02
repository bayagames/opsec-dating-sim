/* ============ THE LONG STORIES, 1: Ellie, Nyx, Ada, Priya, Juno, Kit, Rin, Bea, Mira, Saoirse, Sunny ============
   TALE.add(who, title, [chapter | what it needs | what to do, as they would put it], [how it ended, what it does for you, money a week, texts afterwards], script).
   == 1a is where they ask, == 1b is when it is done. TALE.way marks the choice, and the last chapter asks TALE.is */
TALE.add('ellie','The oven in Little Marrow',['Cold oven | go village | Go and look at an oven with her, in Little Marrow.','Something to put in it | with bread, go wind | Bake with her, and go and talk to the mill about flour.','Whose is it? | pay 400, eve 1 | The roof needs four hundred pounds. And take her out, she has stopped talking about anything else.','A reason to walk up the hill | bring honey, card made 1 | A jar of honey for the first loaf, and make her something with your hands.','Light it | wait 1, with bread | Bake the night before, the two of you.'],
['{n} lit the oven in Little Marrow, and it has not been cold since.','A share of the Saturday takings, every week',45,['oven\'s at 240 and there\'s a QUEUE. in a VILLAGE. there are only nine houses!!','somebody cried at the rye. good crying. i gave them another rye']],`
== 1a
ellie.n: Can I tell you something and you don't say "that's a lot of work"?
> It sounds like a lot of work.
ellie.h: There's an OVEN. In Little Marrow. In a wall! It's as old as the church, and they keep a lawnmower in it.
ellie.n: Come and stand in front of it with me. I need to know if it's an oven, or if it's just me.
== 1b
~ It is an oven. It is the size of a small car, and somebody has written 1781 over the door and then, underneath, in pencil, STILL HOT.
ellie.d: There hasn't been a loaf out of this village since before my mum was born. They get it off a lorry. It comes in a BAG.
ellie.b: I could do Saturdays. Just Saturdays. Nobody'd have to know if it went wrong.
? "I'd know. I'd be there."
 ellie.b: Oh. Then it's got to go right, hasn't it?
 [love 4]
? "What does Tom say?"
 ellie.s: Tom's said it's a lot of work.
 [love 2]
== 2a
ellie.n: A new oven doesn't know you. You can't just walk in with any old flour. It's like bringing a friend to a first date.
ellie.n: I want to do a bake with you, a proper one. And then I want to go up to the Marrow Windmill and ask them nicely for their flour.
== 2b
~ She has two sacks of flour in the back, with the seat belts on.
ellie.h: He gave me the first one for nothing. He said his granddad used to sell to that oven. He had it in a BOOK.
ellie.n: And our loaf. It's a bit ugly. It's got a face like a knee. I'm calling it that. The Knee.
> You can't sell a loaf called the Knee.
ellie.h: Watch me.
== 3a
ellie.d: So. Two things. The roof over it's got a hole, and it's four hundred pounds. And a man's rung up.
ellie.n: He's from Brindle and Co. He says it's a "heritage offer". He'd pay for everything, and it'd have a little card on it with my face.
ellie.d: I can't think. Take me somewhere where there's no bread. Then I'll know.
== 3b
ellie.n: I've been thinking about his little card with my face. I kept trying to like it.
? "Keep it yours. Your name, your oven, your mess."
 ellie.h: Mine. Okay. Mine! Say it again, so I'm frightened and then not.
 [call TALE.way('ellie','hers')]
 [love 5]
? "Give it to the village. Everybody gets a key and a Saturday."
 ellie.o: Everybody? Mrs Pell? Mrs Pell burns WATER.
 ellie.b: ...You should see her hands, though. She's got baker's hands. Nobody ever asked her.
 [call TALE.way('ellie','all')]
 [love 5]
~ She rings the man from Brindle and Co. She is so nice about it that it takes him four minutes to find out that the answer is no.
== 4a
ellie.n: People'll come once, to be polite. I need a reason for them to come twice.
ellie.h: Honey. In the crust, just a bit, so the whole lane smells of it. From bees that LIVE there. And I want you to make something for the wall. I don't mind what. I want it to be lumpy.
== 4b
~ It goes up on a nail next to the 1781. It is lumpy. She steps back, and then steps forward again and makes it slightly less straight.
ellie.b: There. Now it's got us in it as well.
ellie.n: I did a test one with the honey. I left it on the wall to cool, and I came back, and there were four children and a postman, and no loaf.
== 5a
ellie.d: It's tomorrow. It's TOMORROW. What if it's cold in the middle? What if nobody comes? What if they DO?
ellie.n: Bake with me tonight. The whole lot. I don't want to do the night before by myself. I've done a lot of night befores by myself.
== 5b
~ Five to six on a Saturday morning, in a lane with no street lamps. There is a red light in the wall, where there has not been one for sixty years.
if TALE.is('ellie','all')
 ~ There are seven people in aprons. Mrs Pell is at the door with a wooden peel as long as she is, and the face of somebody who has been waiting since 1961.
 ellie.b: I'm not doing anything. Look. I'm just standing here. It's going, and I'm just standing here!
 ellie.d: I thought I'd mind.
else
 ~ There is a board over the door. It says ELLIE'S. It's the first time you have ever seen it written down, and she keeps going outside to check.
 ellie.b: It's got my name on. If it's bad bread, it's MY bad bread. Isn't that brilliant?
~ The first loaf comes out. It's the Knee. She breaks it in two with her bare hands, which hurts, and gives you the bigger half.
ellie.n: I picked a small life, and I said that to you once like it was sad. It isn't small. It just starts early.
ellie.b: Stay there. Right there. I want you in it when I think about this.
[kiss]
[love 8]
`);
TALE.add('nyx','Fourteen things',['The carrier bag | do maze, go door:pawn | She wants to see you get out of somewhere. Then meet her things, at Second Chance.','Number nine | go vans, card quiet 1 | One of the fourteen lives at Sunny Sands. She will not want to talk on the way back.','What a lock is for | wait 1, go skate | There is a room at The Bowl, and some kids who should not learn it the way she did.','The one she kept | eve 1, with sunrise | Keep her company for a night. All of it.','Ring the bell | go crescent | Hilltop Crescent. The front door, this time.'],
['{n} gave all fourteen back. Some of them by the front door.','She keeps an eye on your doors. A little money, from the Tuesday class',30,['kid opened her first padlock today. eleven seconds. shes furious. she wanted ten','walked past a window that was open. kept walking. telling you because nobody else would clap']],`
== 1a
nyx.n: If I showed you a bag, would you be weird about it?
> What's in the bag?
nyx.s: See, that's weird already.
nyx.n: Fourteen things. I took them off people who didn't deserve it, back when I'd say that they did. I never sold them. Work out why, and I'll buy you chips.
nyx.n: First I want to see how you are with a way out. Do a maze. Then come to Second Chance with me.
== 1b
~ She empties the bag on the counter between two guitars. A christening spoon. A radio. One ice skate. None of it is worth a bus fare.
nyx.d: The good stuff I sold. This is what was next to it. You grab, and you get home, and there's somebody's spoon.
nyx.n: I want to put them back. I don't know how you put things back. I've only got the one direction.
? "One at a time."
 nyx.n: That's going to take ages.
 > Yeah.
 nyx.b: ...All right.
 [love 4]
? "You could post them."
 nyx.a: And they open a box, and it's their dead mum's spoon, from nobody? No.
 nyx.n: It was a good question, though. I did the envelope and everything.
 [love 2]
== 2a
nyx.n: I've done eight. Through letter boxes. Little notes. "Found this." Coward stuff.
nyx.d: Number nine hasn't got a letter box. It's a caravan. Come with me, and then, after, could you just not say anything for a bit?
== 2b
~ A woman in a towelling robe looks at the radio for a long time. Then she turns it on. It still works. It is still on her station.
nyx.d: She said, "I knew it'd turn up." Like she'd put it down somewhere. She gave me a BISCUIT.
nyx.n: I'd got a whole speech. I'd got running shoes on.
~ She eats the biscuit. It takes her most of the way home.
== 3a
nyx.n: There's some kids at The Bowl. One of them's good. Really good. He did my van in forty seconds and then he sat in it, because he didn't know what else you do.
nyx.n: There's a room there with a table. I keep thinking about that table. Give me a day, then come and look at it, and tell me I'm being thick.
== 3b
~ It is a bare room with a strip light. She has already bought twenty padlocks. She is pretending that they were in the van.
nyx.n: If I teach them to open things, what am I doing? Really?
? "Giving them somewhere to be good at it."
 nyx.b: ...Yeah. That's it. I'd have given my teeth for that.
 [call TALE.way('nyx','class')]
 [love 5]
? "Teach them to fit locks, not pick them."
 nyx.s: That's so boring. That's Jamie's whole life, that.
 nyx.n: He sleeps, though. He sleeps like a dog. ...Yeah. All right. Both ends of it.
 [call TALE.way('nyx','trade')]
 [love 5]
== 4a
nyx.n: There's one I haven't told you about. It's not in the bag. I'm wearing it.
~ It's the ring on the cord around her neck. You have never asked about it. You noticed that she had noticed.
nyx.d: Take me out. And then can we just stay out? I want to still be up when it gets light. I don't want to do this one in the dark.
== 4b
~ The sun does the gasworks first, and then the roofs. She has the ring in her hand.
nyx.d: I told everyone it was my gran's. It was somebody's gran's.
nyx.n: I've had it ten years. I hold on to it when I'm scared. That's the worst bit. It WORKS.
? "You could hold on to something else."
 ~ She looks at your hand for a while, like a lock she hasn't seen before. Then she takes it.
 [love 6]
? "It'll work for her as well."
 nyx.d: Yeah. I bet it does. I bet she's been scared for ten years without it.
 [love 5]
== 5a
nyx.n: It's Hilltop Crescent. Number three. She's eighty-one. I know which window.
nyx.h: We're not using the window.
== 5b
~ She stands in front of the bell for so long that the security light goes off. She waves one arm to put it back on. Then she rings.
~ It's an old lady with a stick. Nyx says all of it, standing up, without once looking at the exits. Then she holds out the ring.
~ The old lady puts it on. It doesn't go over the knuckle any more. They both look at that.
"The old lady": Well. That was a horrible thing to do. Do you want to come in?
if TALE.is('nyx','class')
 nyx.d: I've got a class at six. Kids. I could... I could bring them. They could do your window. It's a rubbish window.
else
 nyx.d: I've got a van. I fit locks now. I could do that window. It's a really bad window. I wouldn't charge. Ever.
~ It's an hour before she comes out. She has cake in a napkin. She's got nothing round her neck, and she keeps touching the place.
nyx.b: Fourteen. That's the lot. I don't have to be anywhere.
nyx.n: You came to all of it. You just stood there, every time. Do you know how hard that is to find?
[kiss]
[love 8]
`);
TALE.add('ada','The Halloran letter',['A very old problem | do book, go door:uni | Find an old book, and come to her office at the university.','Nine, and then not | with stones | Count the Nine Clerks again, with her, out loud.','Somebody else\'s answer | wait 2, card care 1 | She is not sleeping. Look after her while she waits.','The key | do bells, with crypt | Ring the bells at St Osyth\'s. Then go down into the crypt with her.','What it said | eve 1, go obs | An evening out first. Then somewhere high up, to open it.'],
['{n} solved the Halloran letter, after a hundred and sixty years.','She gets asked to speak about it, and gives you half',40,['a SCHOOL wrote to me. they\'ve found a mistake on page 9. they\'re RIGHT. i\'m so happy','i keep expecting to miss it. the not knowing. turns out there\'s loads more of it about']],`
== 1a
ada.n: Do you want to see the thing I've never been able to do?
~ It's a photocopy of a photocopy. Six lines of numbers in brown ink.
ada.n: The Halloran letter. 1861. He was the clerk at St Osyth's, and he wrote it to somebody called M, and he died, and nobody's ever read it. I've had eleven goes. I had my first when I was twelve.
ada.h: It's a book cipher. I'm SURE it's a book. Will you bring me one? Any one, as old as you can find. I want to look at how they spelled things. And then come up to the department, I'll make you sit in the good chair.
== 1b
~ The good chair has one arm. She has the book open next to the letter, and her nose about an inch from both.
ada.o: They count the title page! In 1861 they'd count the TITLE PAGE! I've been one page out since I was TWELVE!
? "So it works now?"
 ada.h: No! It's still rubbish! But it's DIFFERENT rubbish!
 [love 4]
? "Of all the people to be off by one."
 ada.b: ...Don't. Oh, don't. That's going on my grave.
 [love 5]
== 2a
ada.n: There's a word that comes up twice, where the number's too big for any book. I think that it isn't a page. I think it's a place.
ada.n: "Count us, and the one that is not there." He lived under the hill with the stones on it. Come and count them with me. You go one way round and I'll go the other.
== 2b
ada.n: Nine.
> Ten.
ada.h: Ten! You got TEN! You're not supposed to get ten!
~ She walks your way round, with her hand on every one. At the last she stops. There's a dip in the grass next to it, where one used to be.
ada.d: You counted the gap. You counted the one that isn't there. That's what it SAYS. Nobody was ever wrong. They were just standing in different places.
== 3a
ada.d: There's a man in Utrecht. He's written to me. He says he's done it. He's had it since March, and he's publishing in two days.
ada.d: I know that I'm supposed to be pleased. It's the truth, it doesn't matter who's holding it. I've eaten a whole box of cereal with my hands.
== 3b
ada.n: It's out. He's wrong. He's made it say "the gold is under the altar". They always make it say gold.
ada.d: And I was so relieved that I felt sick, and now I don't know what I'm doing it for.
? "Write to him. Do it together."
 ada.o: With HIM? He thinks it's GOLD!
 ada.h: ...He did find the second alphabet, though. I never had that. He's clever. He's just greedy. I could be his title page.
 [call TALE.way('ada','both')]
 [love 5]
? "You're doing it for M. She never got her letter."
 ~ She puts the cereal down.
 ada.d: Oh. ...Yes. It isn't a puzzle, is it? It's post.
 [call TALE.way('ada','post')]
 [love 6]
== 4a
ada.n: The five numbers on the bottom. Five bells. I want to hear them in HIS order. Would you? I'd do it, but I'd be counting, and then I'd fall off.
ada.b: And then there's the crypt. I'd like somebody to hold on to in the crypt. Scientifically.
== 4b
~ It's on the wall behind the third tomb, where you would only see it if you were a clerk, and bored, and had a knife. A poem. Nine lines. And then a line that somebody has scratched out.
ada.o: It's the KEY. It's been on the WALL. It's been on the wall for a hundred and sixty YEARS!
~ She's gripping your arm. You don't think that it's scientific.
== 5a
ada.n: I've got it. It works. It comes out. I did the first word and I shut the book.
> What's the first word?
ada.b: "Dearest."
ada.d: I've wanted this since I was twelve, and when I've read it I won't want it any more. Can we have one evening where I still don't know? And then somewhere with a lot of sky.
== 5b
~ You hold the torch. She reads it out, and she doesn't count anything.
~ "Dearest Mary. There are nine of them, and every fool counts nine. I have put a tenth in the grass where we sat, and only you will know to look. I am no good at saying it, so I have made it difficult. You always liked that. If you have read this then you have taken more trouble over me than anyone alive. Marry me. J."
ada.d: She never got it. It was in his coat.
if TALE.is('ada','both')
 ~ She rings Utrecht. It's four in the morning there. There is a silence, and then a very large man, a long way off, blowing his nose.
 ada.b: He says it's better than gold. He says he's putting my name first. I said alphabetical. He said, "It IS alphabetical."
else
 ~ In the morning, you find Mary in the churchyard, in the corner with the nettles. Ada reads it to her, all the way through, with her finger under the words.
 ada.b: Delivered. Hundred and sixty years. I've had worse from the council.
ada.n: "You have taken more trouble over me than anyone alive." That's you, that is. That's what you do. I've got the data.
[kiss]
[love 8]
`);
TALE.add('priya','A day off',['One hour | do film, card quiet 1 | Show her that an hour can go by. You go first.','One afternoon | with rockpool | An afternoon at the beach, with the phone in the bag.','The rota | wait 2, go door:dc | Go with her to the data centre, and meet who is holding it.','One night | with camp | A night in a field. No signal. She has checked.','A day off | go beach, go light, eve 1 | A whole day. She has made a plan, and the plan is that there is no plan. There is a map.'],
['{n} took a day off, and the lights stayed on.','She has gone over all your accounts. A little saved each week',35,['day off. bought a peach. that\'s it. that\'s the message','someone else caught one at 3am. i slept through it. i\'ve had it framed']],`
== 1a
priya.n: I've got sixty-one days of leave. They've written to me. They used the word "liability".
> When was your last day off?
priya.d: Define "off".
priya.n: I'd like to practise. Start small. An hour. You do it first, go and watch something, and report back. And then sit with me while I don't look at anything.
== 1b
priya.n: So nothing happened. For an hour.
> Nothing happened.
priya.s: How do you know?
~ It's a real question. You think about it properly.
? "I don't. I just wasn't there for it."
 priya.d: ...That's horrible. That's the worst thing anybody's ever said to me.
 priya.b: I'd like to try it.
 [love 5]
? "Somebody would've rung."
 priya.n: They'd have rung ME. That's rather the trouble.
 [love 3]
== 2a
priya.n: An afternoon. I've put it in the calendar. I've called it "maintenance".
priya.n: Somewhere with things to look at that haven't got a light on them. I've read about rock pools. They've got a perimeter, I think I'd understand them.
== 2b
~ She has been crouched over the same pool for forty minutes. There's a crab in it. She hasn't said a word. Her phone's in your bag.
priya.h: He checks the left side, and then he checks the right side, and then he goes back and checks the left side.
> And?
priya.b: And nobody's told him he can stop. Look at him. He's exhausted. I want to give him a biscuit.
== 3a
priya.n: If I go away for a day, somebody has to sit in my chair. There's a boy called Dev. He's twenty-three. He's very good, and he whistles.
priya.d: I've written him some notes. It's ninety pages. Give me two days to make it shorter, and then come with me and stop me handing it over.
== 3b
~ Dev is at her desk. He's whistling. He stops when he sees her, and he stands up, and knocks over a plant.
priya.n: I've got the notes here. I've got them down to forty.
? "Give him the one page that matters."
 ~ She looks at the forty pages. She takes a pen out and writes on the back of the last one: RING ME IF YOU ARE FRIGHTENED. NOT BEFORE. She gives him that.
 [call TALE.way('priya','trust')]
 [love 5]
? "Ask him what he'd do."
 priya.n: ...If it was three in the morning, and the east rack went quiet.
 "Dev": I'd check if it was the cleaner. It's always the cleaner.
 priya.o: It took me two YEARS to find out it was the cleaner.
 [call TALE.way('priya','ask')]
 [love 5]
== 4a
priya.n: A night. There's a wood in the north, and there isn't a mast for six miles. I looked for a field with one bar. I want you to know that I looked, and that I've picked the other one.
== 4b
~ At two in the morning you wake up and she's sitting outside the tent, with her hands in her lap. It's completely dark. She isn't holding anything.
priya.n: It's two o'clock. It's when things happen.
~ You listen. Something small walks over a leaf.
priya.d: That's all there is. That's the whole log.
priya.b: Come and sit in it with me.
== 5a
priya.n: Saturday. A whole one. From when I wake up until when I go to sleep. I've given Dev the pager. I gave it to him with both hands, and I had to do it twice.
priya.h: I've drawn a map. There's sand, and a lighthouse, and supper. There aren't any times on it. I did put times on. I've rubbed them out. You can still see them if you hold it up to the light.
== 5b
~ It's half past ten at night. She's sunburnt on one side. She's had a peach, a donkey has sneezed on her, and she's been asleep on the sand with her mouth open.
~ Your phone rings. It's Dev.
if TALE.is('priya','trust')
 "Dev": I'm not frightened! I just wanted to say. Something happened, and I did it. That's all. Is that all right?
else
 "Dev": It was the cleaner! At ten past eight! I KNEW it was the cleaner!
~ She listens, and she says "Good," and she says "Go home, Dev," and she gives you your phone back, and she looks at the sea for some time.
priya.d: They only need to be right once, and I have to be right all day. I used to say that to people at PARTIES.
priya.b: I'd quite like to be wrong tomorrow. I'd like to be wrong till about eleven, if you're not busy.
[kiss]
[love 8]
`);
TALE.add('juno','Two hours of nothing',['The empty chair | with arcade | Play the machines with her. No camera. She will twitch.','A bad idea at a good time | go drive, do film | She has found a screen. Go and look at it, and see something on it first.','Who it\'s for | eve 1, card words 1 | Take her out. Tell her something true.','A thousand jigsaws | pay 250, with paint | Two hundred and fifty pounds of jigsaws, and help her to paint the sign.','Nothing, live | go drive | The Starlight. Friday. Bring a cushion.'],
['{n} did two hours of nothing at the Starlight, and four hundred people stayed to the end.','A share of the Fridays',55,['friday: a man did a whole corner piece. the HORNS. four hundred cars. i\'ve peaked','didn\'t film lunch. lunch was SO good. you\'ll never know']],`
== 1a
juno.n: Right. Experiment. Arcade. You and me. And I'm not filming it, and I'm not going to SAY I'm not filming it, in a voice, like I'm being filmed not filming it.
> You're doing it now.
juno.a: I KNOW I'm doing it now!
== 1b
~ She won something, and her hand went up, to hold up a phone that wasn't there. It stayed up for a second by itself.
juno.d: Did you see that? That was my arm. It did that by itself.
juno.n: If I do a thing and nobody sees it, I honestly can't tell if I had a nice time. Did I have a nice time?
? "You screamed at a plastic duck."
 juno.h: I DID have a nice time!
 [love 4]
? "I saw it."
 juno.b: ...Yeah. You did. One's enough, isn't it? One's loads.
 [love 5]
== 2a
juno.n: You know that jigsaw stream? The quiet one? That one person watched?
juno.h: She wrote to me. She's a nurse. She puts it on when she gets in. She said, "It's like having somebody in." I want to do that, but BIG. I want to do it on the biggest screen there is. Go and see something at the Starlight, tell me what the sound's like, and then come and stand in the car park with me and go "ooh".
== 2b
~ The screen's as big as a block of flats. She's standing under it with her arms out, and she comes up to about the bottom row of pixels.
juno.n: Two hours. Me, and a jigsaw, and a lamp. No talking. People can just come and be in their cars near each other.
juno.o: It's the worst idea I've ever had. NOBODY would come. I love it so much I feel sick.
== 3a
juno.d: So I told my sponsor. They're into it. They want a countdown, and a "moment" every eleven minutes. With a drink in it.
juno.d: They'd pay for the whole thing. I said I'd ring them back. I said it in the VOICE. Take me out and don't let me do the voice.
== 3b
juno.n: I did a whole evening. I didn't do the voice once. I checked.
juno.n: So. They pay for it and there's a "moment". Or it's us, and there isn't.
? "No moments. That's the whole point of it."
 juno.h: No moments! Zero moments! It's going to be the most boring thing that's ever HAPPENED!
 [call TALE.way('juno','pure')]
 [love 5]
? "Take their money, and give it to the nurses."
 juno.o: ...Oh, that's EVIL. They'd have to say YES. In PUBLIC.
 [call TALE.way('juno','nurse')]
 [love 5]
== 4a
juno.n: I've worked it out. Everybody gets a jigsaw. In the car. So it's not watching me do one, it's just all of us doing one. I need about two hundred and fifty quid's worth of charity-shop jigsaws, and I need a sign, and I can't spell "nothing" in a straight line.
== 4b
~ The sign says TONIGHT: NOTHING. It's four metres long. There's a handprint on the O, which is yours, and another on the G, which was an accident.
juno.h: Look at it. LOOK at it! It's so stupid! I made it, and you can't even like and subscribe to it!
juno.b: You've got paint on your ear. I'm leaving it. That's mine.
== 5a
juno.d: It's tonight and it's raining. It's RAINING. Nobody's going to sit in a car park in the rain and do half a jigsaw of a canal.
juno.n: Come and sit at the front. If it's just you, I'm doing it anyway. I mean it. I've never meant anything so much in my life, I've got a RASH.
== 5b
~ Four hundred and six cars. They've all got their little lights on. It looks like a town that wasn't there this morning.
~ On the screen, forty feet high, a girl does a jigsaw and doesn't say anything.
~ After twenty minutes, her leg stops. After an hour, you can hear the rain on four hundred roofs, and somebody's baby, and nobody minding.
if TALE.is('juno','nurse')
 ~ In the front row there's an ambulance. They've done a whole lighthouse. On the door there's a sticker of a fizzy drink, very small, next to a very big number.
else
 ~ At the end she puts the last piece in. It isn't the last piece. There's one missing. She looks at the hole, and she looks straight out at everybody, and shrugs. Four hundred horns.
~ She finds your car. She gets in, and she's soaked, and she doesn't say one single word for eleven minutes. You count.
juno.b: ...I had a nice time.
juno.b: I didn't check. I just KNOW.
[kiss]
[love 8]
`);
TALE.add('kit','Somebody for you to be',['Measurements | card touch 1, with dance | She needs to see how you move. She is going to be very professional about it.','Cloth | do donkey, go door:pawn | There is a coat on a hook at Second Chance. First, she wants you to go on a donkey. Trust her.','Who is it? | eve 2 | Two evenings out. She is watching how you sit.','The lining | bring flowers, card words 1, wait 1 | Something that grew. She wants to put it where nobody will look.','Wear it | go hall | Brannock Hall. There is a party. You are going as somebody.'],
['{n} made you a coat, and there was nobody in it but you.','Half of the commissions that came in off the back of it',60,['a man rang. he wants "one like theirs". i said i can\'t, it\'s only got one of them in it','i left the bus at my full height today. twelve bags.']],`
== 1a
kit.b: I make people up for a living. I've done a hundred and nine. And I look at you, and I can't see who you'd come as.
kit.n: It's bothering me. I'd like to do you one. A whole one. It takes me about five months, normally, only I've already done quite a lot of it in my head. On buses.
kit.b: I'd have to measure you. And I'd have to see you dance. I'm sorry.
== 1b
~ She measures your arm, writes it down, and then measures it again, slower.
kit.b: That's... it was right the first time. I was just making sure.
kit.n: You dance with your elbows in. You're leaving room for people. Nobody's ever told you that you could have the room, have they?
? "You fold up. I do elbows."
 kit.d: Oh. ...Yeah. We're the same coat.
 [love 5]
? "What else do you see?"
 kit.b: I'm not saying. It's going in the pattern.
 [love 4]
== 2a
kit.n: I've found the cloth. It's on a hook in Second Chance. It's a terrible coat, but it's MADE of a good one.
kit.h: And would you go on a donkey for me? I need to see what your back does when you've got no dignity left.
== 2b
~ She has the coat in pieces across the counter before the man's finished counting the change. Inside the collar there's a name on a tape. Somebody called R. ABEL, Class 4.
kit.d: His mum sewed that. Look, it's tiny. She'll have done that by a lamp.
kit.n: I'm keeping it in. You're not the first one in it. I think that's nicer, don't you? Nobody starts from nothing.
== 3a
kit.d: I'm stuck. I've done the shoulders and I've done the back, and I don't know who it's FOR. Who are you, when you go somewhere?
kit.n: Take me to two places. Different ones. I'll just watch. I won't be weird. I'll be a bit weird.
== 3b
kit.n: You were the same. Both times. I had two columns, and I wrote the same things in both.
kit.d: Everybody I've ever made something for wanted to be somebody else for a day. What do I do with somebody who doesn't?
? "Make me the same, only easier to see."
 kit.o: ...Oh. Bright. Bright, and it MOVES. Oh, you're going to hate it, it's going to be so good.
 [call TALE.way('kit','loud')]
 [love 5]
? "Make something you'd wear as well."
 kit.b: Me?
 kit.d: I don't make them for me without somebody else in. ...Two. I could do two. They could be off the same cloth.
 [call TALE.way('kit','pair')]
 [love 6]
== 4a
kit.n: There's a thing I do that I don't tell people. I put something in the lining. In all of them. There's a bus ticket in Steve's.
kit.b: Could you bring me some flowers? I'll press one. I want it to be one that you picked up and thought of me with. And then say something. I'll stitch it in. You don't get to see where.
== 4b
~ She writes what you said on a strip of tape, in the same tiny capitals as R. ABEL, CLASS 4, and she folds it, and it goes under the needle. That's that. It's in there.
kit.b: A hundred and nine, and I've never told anybody about the linings.
kit.n: If it's ever cold, it's just under your left hand.
== 5a
kit.b: It's done. It's on the door. Don't look at it. There's a thing at Brannock Hall, and everybody goes as somebody.
kit.d: I haven't got anyone to go as. I had nine on the rail and I put them all back. I'm coming as Kit. I might be sick.
== 5b
~ There are two hundred people under the chandeliers. There are four Cleopatras and a horse.
if TALE.is('kit','pair')
 ~ You come down the stairs in the same cloth, cut two ways. Hers goes all the way to the floor, because there is all that way to go. She has not folded up at all.
else
 ~ It's red, the coat. It's as red as a bus. When you turn round, it turns round a moment after you, like applause.
"A Cleopatra": I love it! Who are you meant to be?
~ You look at Kit. Kit looks at the Cleopatra. You can see her reach for a name and not need one.
kit.h: Nobody. They're just like that.
~ You dance. Your elbows are out. She is six foot tall, in a room full of other people, and every bit of it's her.
kit.b: I always thought that the best one I'd ever make would be somebody I'd like to be. I didn't think it'd be somebody I'd like to stand next to.
[kiss]
[love 8]
`);
TALE.add('rin','Ward six',['Eleven dead laptops | pay 120, go door:volt | A hundred and twenty pounds of parts, and go to Volt with him to spend it.','Saturday people | with radio | Mend something with an aerial. Then listen to it together.','The sign on the door | wait 1, go door:hosp | The hospital wants to know his name for a sign. Go with him.','Number eight | card care 1, eve 1 | One of the kids has done something. He needs feeding before he talks to them.','Open | bring loaf, go door:hosp | A loaf you made yourself, and the two of you, at the hospital.'],
['{n} runs the mending room on ward six. It has his name on the door.','A few paid repairs come your way',40,['a nine year old fixed a monitor today and then charged me 20p. i paid','someone rang and asked for "the mending man". i said speaking. i said SPEAKING']],`
== 1a
rin.n: You know ward six? They've got a cupboard. It's got eleven laptops in it, and they're all broken, and the kids on the ward haven't got any. You can see the cupboard from the beds.
rin.b: I could do that. That's just screws. I'd need some parts, and I'd need somebody to come to Volt with me, because the man in there talks to me like I'm a shoplifter.
> Are you?
rin.h: Not THIS year.
== 1b
~ It takes him two nights. Nine of them work. The other two have been used to make the nine.
rin.n: They're rubbish. They're a bit sticky. There's one that only does it in Welsh.
rin.d: There was a little lad and he just opened it, and typed his name. He did it about forty times. He didn't want to do anything else with it.
? "You gave him a door with his name on."
 rin.b: ...I've only got one of them myself. It was a sticker.
 [love 5]
? "What about the other two?"
 rin.h: Donors. I said a few words.
 [love 4]
== 2a
rin.n: They asked if I'd come back Saturday. And do it WITH them. With kids! And screwdrivers! I said, "Do you know who I am?" and the nurse said, "You're the laptop man."
rin.n: I want to start them on something that can't go wrong. A radio. You get a noise at the end. Come and help me see if it works.
== 2b
~ It's a radio in a biscuit tin. It gets one station, and that's a man reading out the height of the tide. You both listen to all of it.
rin.h: That's somebody's voice. In a biscuit tin. I did that with a bit of wire!
rin.d: I spent years making things stop. Do you know how much easier it is? It takes ten minutes. It took all DAY to do a tin.
== 3a
rin.d: They want to do a sign. For the room. And a lady from the office wants to know what my full name is. For the sign.
rin.d: If they look it up, they'll find it. What I did. It was THEIR hospital. Give me a day to be sick, and then come in with me?
== 3b
~ It's a small office with a plant. The lady from the office has a form, and a biro, and a folder that she hasn't opened.
? "Tell her. Before she opens it."
 rin.d: It was me. Seven years ago. The three days. I wrote it. I didn't aim it at you. I don't think that makes it better.
 ~ She puts the biro down. It's very quiet. She says, "I was on nights that week. We did it all on paper." And then, "How are you spelling 'Rin'?"
 [call TALE.way('rin','told')]
 [love 6]
? "Let her ask, if she wants to."
 ~ She looks at him, and she looks at the folder, and she puts it in a drawer. "I've read it, love," she says. "I read it in March. How are you spelling 'Rin'?"
 rin.o: In MARCH?
 [call TALE.way('rin','knew')]
 [love 5]
== 4a
rin.d: It's Ollie. Bed eight. He's fourteen. He got into the nurses' rota from his bed, and gave everybody Christmas off.
> That's...
rin.d: I KNOW it's good! It's really good! It's what I'd have done! And they've asked me to talk to him, and I've got no idea what to say, and I've had nothing but crisps since Tuesday.
== 4b
rin.n: I didn't tell him off. I asked him who was on the ward at Christmas, if they'd all got it off. And he went white. He hadn't thought. You don't think.
rin.n: So I gave him the job. He's doing the rota. A proper one. He's got a waiting list for swaps, and it's FAIR. The sister cried.
rin.b: Nobody ever asked me that. "Who's on the ward?" It's just one question. I'd have stopped.
== 5a
rin.n: They're opening it on Friday. Properly. There's a ribbon. Somebody's got to hold the ribbon while somebody cuts it, and I thought, that's two jobs.
rin.b: And there ought to be something to eat. That you made. I'd like there to be a thing on the table that's from my actual life.
== 5b
~ It's a small room with long benches, and a window on to the ward. There are twelve children, four drips and a great many screwdrivers.
~ The sign's brass. It says THE MENDING ROOM, and under that, RIN. He keeps breathing on it and wiping it with his sleeve.
if TALE.is('rin','told')
 ~ The lady from the office makes a speech. She says that everybody in this building has had something of theirs broken, and that it's good to have someone about who knows how it's done. She looks at him when she says it. He looks back.
else
 ~ Ollie makes a speech. It's four words. He says, "This is Rin. He's sound." He sits down again as red as a fire bucket.
~ He cuts the ribbon. You're holding the other end. He cuts it very close to your hand, and doesn't let go of his bit.
rin.d: I used to think you'd get a day when it was paid off. I don't think there is one. I think that you just get Saturdays.
rin.b: I'd like you in them. If you're free. I'd like you in about four thousand of them.
[kiss]
[love 8]
`);
TALE.add('bea','The ceiling of the Packet',['A damp patch | with paint | Paint something with her. Anything. She has not held a big brush in years.','Two hundred faces | with sketch, do quiz | Sit for her. Then do the quiz, and tell her who was in.','Who pays for plaster | pay 300, card flirt 1 | The plaster is three hundred pounds. And flirt with her while she is up the ladder.','The blank bit | with fish, wait 1 | Take her fishing. She needs to look at water, and not say anything to anybody.','Time, please | eve 1, go door:packet | One evening that is not in a pub. Then one that is.'],
['{n} painted the ceiling of the Packet, and people drink lying down.','You drink for nothing, and there is a tin for the painter',45,['coach party. all flat on their backs. had to step over a vicar','someone found the mouse. took them a fortnight. gave them a pint']],`
== 1a
bea.n: See that damp patch? Over the dartboard? I've been looking at that for six years. It looks like a woman with her arms up.
bea.n: I was thinking I might... no. It's daft. It's a pub.
> Bea.
bea.b: I was thinking I might paint the ceiling. There. Now come and hold a brush with me somewhere, before I go off it.
== 1b
~ She starts with her wrist, and then it's her elbow, and then it's all of her, and there's paint up the wall.
bea.h: Oh, I'd forgotten! You do it from your FEET! I've been doing beer mats since I was twenty-five, I've been painting with my fingernails!
? "You've got blue in your hair."
 bea.b: Leave it. It can say I was busy.
 [love 4]
? "Do the ceiling."
 bea.d: Say it again, but like I've already bought the ladder.
 [love 5]
== 2a
bea.n: It's the regulars. It's everybody who's ever been in. All up there together, looking down at their own table. So you've got to be in it. Sit still and think about something you'd not tell a barmaid.
bea.n: And do the quiz for me, love. I'm always serving. I never get to see their faces when they know one.
== 2b
~ She shows you the drawing. You're in the corner by the fruit machine, turned half away. She has done the back of your neck.
> You said necks don't lie.
bea.b: Yours doesn't. Look what it's saying.
~ You look. It's a very good drawing. Your neck's looking at the bar.
== 3a
bea.n: It wants plaster first. Three hundred. And the brewery's written. They'd LOVE it. They'd like a nice ship, and their name on the sail.
bea.h: I'm going up that ladder to think. Come and say something filthy to me while I'm up there, it helps with the height.
== 3b
bea.n: So the brewery's paying for a ship, or it's me paying for who I like.
? "Nobody ever cried at a ship."
 bea.h: No, they did not. Right. I'll tell him where he can sail it.
 [call TALE.way('bea','faces')]
 [love 5]
? "Give them their ship. Then put everybody on it."
 bea.o: ...On the SHIP? All of them? Old Harold at the wheel? Oh, that's wicked. And he can have his name on a sail, and I can have a mouse wiping its bum on it.
 [call TALE.way('bea','ship')]
 [love 5]
== 4a
bea.d: I've got a gap. Right in the middle. I've done two hundred and six people, and I've left a gap the size of a person, and I keep painting round it.
bea.n: Take me somewhere there's nobody to pour for. Let's catch nothing. I'm not to be asked what I'm having.
== 4b
~ It's an hour before she says anything. The float goes under twice. Neither of you mentions it.
bea.d: It's me. The gap. I've drawn everybody who ever came in, and I never put who was behind the bar. I didn't do it on purpose. I just didn't think that I was IN it.
? "Put her in the middle."
 bea.d: I don't know what the back of my own neck looks like.
 > I do.
 [love 7]
? "Two hundred people would've noticed."
 bea.b: Would they? ...Yes. Bless them. They would.
 [love 5]
== 5a
bea.n: It's done. I've had a sheet pinned up for a week, and I'm charging them a pound to guess.
bea.h: Take me out first. Somewhere with somebody else behind the bar. I want to walk into that place from the front, in a frock, like a customer.
== 5b
~ Somebody pulls the sheet. For a moment there's no sound but the fridge. Then, one by one, the whole pub lies down on the floor.
if TALE.is('bea','ship')
 ~ It's a ship. It fills the sky. They're all aboard, every one of them, hanging off the ropes and singing, and there's Harold at the wheel, who died in the spring. His wife's got her hand over her mouth, and she's laughing.
else
 ~ It's them. Two hundred and seven faces, looking down, and every one of them has just been told something good. People are pointing up at themselves, and going quiet.
~ And in the middle, pulling a pint, there's a woman with blue in her hair. She's the only one who's looking at anybody in particular. It takes you a moment to see where you're sitting.
bea.b: I thought that it was going to be how I see them. It's not, is it? It's how they see me. I've been looked at for six years, and I never once turned round.
bea.n: You did, though. You said "what about you", and you left your coat on the hook. Shove over, love. There's room on this floor for two.
[kiss]
[love 8]
`);
TALE.add('mira','Forty minutes',['A quiet place | with lighthouse | Go up the Gannet Head light with her, and say as little as you can.','Water, a gate, a tin roof | with birds, do dam | She is collecting sounds. She would like the marsh, with you. And the dam, if you would not mind.','Side two | wait 1, card quiet 1 | Sit in a room with her while she listens.','The voice on the end | go door:station, eve 1 | Platform two. And an evening out first, so there is something to come back from.','Press play | with sunrise | One more recording. She has to be up for it.'],
['{n} filled the tape.','She mends people\'s old recordings now, and sends you half',40,['a man brought in his father\'s answering machine. there\'s a cough on it. he was very happy with the cough','I recorded you washing up. I hope that\'s all right. It was in a major key.']],`
== 1a
mira.n: The blank tape. My mother's. You'll remember it. Forty minutes of a room.
mira.n: I've been wondering what it was for. She was a careful person. She didn't waste tape. I think that she'd meant to put something on it, and then hadn't known what one puts.
mira.b: I'd like to fill it. I'd like the first thing to be high up, and I'd rather not go by myself.
== 1b
~ At the top she sets the machine down and presses the button, and holds up one finger. Neither of you breathes much. There's wind, a gull, and your jacket.
mira.n: Four minutes. Thank you. Most people can't do ten seconds. They clear their throats.
? Say nothing
 ~ She smiles at the machine. After a while you understand that it's still running.
 mira.b: I've kept that. That's you, understanding something.
 [love 6]
? "What did you hear?"
 mira.h: Your watch. It's a little fast. I suppose we all are, up there.
 [love 4]
== 2a
mira.n: I've made a list. I've forty minutes, and I don't want to put in anything that I wouldn't want to hear if I were dying. It's surprising how much that gets rid of.
mira.n: The marsh, at the hide. I'd like you there. And water, a great deal of it, all at once. They let you work the gates at the dam, if you ask. I find I can't be near that one. It's too like shouting.
== 2b
~ She plays the marsh and the dam back to you, one after the other, with one side of the headphones each.
mira.n: There's a place at eleven minutes where the birds all stop. Listen. There. And then one of them starts again.
mira.d: I've played that bit a good deal. I'd like to know how it decided.
== 3a
mira.d: I've found something. I'd only ever played one side.
~ She turns the cassette over. On the other side, in pencil, so faint that it's more of a dent, it says: M.
mira.d: I'm going to need a day. And then I'd like you to be in the room. You needn't do anything. I'd like to hear you not doing it.
== 3b
~ It's a hiss. It's the same room: the clock, the radiator. Then a chair, and somebody sits down close to the microphone and breathes in, to speak. And then there's a click.
~ That's all there is. It's two seconds long. Mira plays it again. And again.
mira.d: She was going to say something. She'd got as far as the breath.
? "That's the part you can hear. What she meant is all in it."
 mira.d: Yes. I can hear her smile. You can hear it, you know, it changes the shape. She breathed in, and she was smiling.
 [call TALE.way('mira','breath')]
 [love 6]
? "Answer her."
 ~ It's a long time before she moves. Then she leans in to the microphone, and breathes in.
 [call TALE.way('mira','answer')]
 [love 6]
== 4a
mira.n: There are six minutes left. I know what they are. It's platform two, at 19:52. It's every evening that I stood there, and didn't get on.
mira.b: I'd like to go somewhere with you first, and have soup, and be a person who's had an evening. And then go and get it. Like fetching a coat.
== 4b
~ The train comes in, and the doors open. She holds the microphone out to it, at arm's length, as if she were feeding it. The doors shut. It goes.
mira.h: Do you know, it's only a train.
mira.b: I'd always thought that it was in a minor key. It was just me, standing too close.
== 5a
mira.n: There's one minute left. I've been keeping it. I thought that I'd know.
mira.b: I'd like it to be somewhere early, when things are only just starting, and I'd like it if you forgot that I was recording. I'll know if you're pretending.
== 5b
~ The light comes up. You forget about it, just as she asked. You say something about the cold, you drop a glove, and you laugh, and she says, "You've got it on the wrong hand." And then there's a click, and it's the end of the tape.
~ She winds it back, and labels it, in ink. She's very neat. It says: FORTY MINUTES.
if TALE.is('mira','answer')
 ~ She plays it to you from the beginning. The clock, the radiator. Somebody breathes in, and is about to speak. And then Mira's voice, quite clear: "Hello, Mum. I'm here. Go on, I've got time." And then the wind, and the gull.
else
 ~ She plays it to you from the beginning. Somebody breathes in, smiling, to tell her something. And what comes next is the wind, and a gull, and a marsh, and a train, and you with your glove on the wrong hand.
mira.d: I've listened to other people all my life. I thought that I was finding out what they were hiding. I think that I was only trying to hear what it sounds like in a room where somebody's glad you're in it.
mira.b: It sounds like that.
[kiss]
[love 8]
`);
TALE.add('saoirse','The village under the lake',['A church bell | do dam, go dam | Work the gates at Tern Dam. Then go back there with her, when the water is low.','Everybody who signed | do book, with quiz | The parish book. And the quiz, because the man who knows is always at the quiz.','Who it belongs to | eve 1, card words 1 | She has the story. She wants to be talked out of it, or into it.','The last house | wait 2, go village | Little Marrow. There is somebody who will talk to both of you, or to neither.','Print it | go boats, go dam | The boathouse, and then the dam. There is going to be a crowd.'],
['{n} told the story of the village under the lake, and it was told right.','A cut of the book',50,['they\'ve put me on a shelf under "local". LOCAL. i\'m from four hundred miles away. i\'m made up','letter today from a woman of ninety. "you got the smell of the kitchen". i\'m done. i can retire']],`
== 1a
saoirse.n: Did anyone ever tell you there's a village under that lake?
> Under Tern Dam?
saoirse.h: Houses, a pub, a church. Fifty-eight people. They let the water in, in 1951. There's those who'll tell you that you can hear the bell. You can't, of course. It's a grand line, though, isn't it? That's what's the matter with it.
saoirse.n: Let a bit out for me, and we'll go and look at what sticks up.
== 1b
~ With the water down, there's the top of a wall, and there's a gatepost. There's a gate still on it. It's shut.
saoirse.d: They shut the gate. They knew there were forty feet of water coming, and somebody went back, and shut the gate.
? "So the sheep wouldn't get out."
 saoirse.d: Jesus. ...Yes. That's exactly what it'd be.
 [love 5]
? "There's your first line."
 saoirse.n: It is. And it's not mine. I'll have to go and find out whose it is.
 [love 5]
== 2a
saoirse.n: They all signed. That's what the water company says. Fifty-eight signatures, and everyone delighted. I want to see the parish book, and I want to see who could write.
saoirse.h: And there's an old fella does the quiz at the Packet who was a boy there. He'll not talk to the press. He might talk to somebody who gets the capital of Peru.
== 2b
~ She has the two lists side by side on a beer mat.
saoirse.a: Nineteen of them signed in the same hand. Nineteen! And four of them had been dead since the war. Dead men, delighted to move!
saoirse.n: There's a name on the company's side, too. He signed for all of it. And he's got a granddaughter who sits on the council.
~ She says it very quietly. It's the quiet that worries you.
== 3a
saoirse.d: I've got it. It's the best thing I've ever had. I could ruin that woman by Friday, and she was born in 1970.
saoirse.d: I've a headline. It came to me in the bath. It's a beautiful headline, and I want you to take me out, and get it off me.
== 3b
saoirse.n: I've printed a name before without looking at it. You know that. You sat in the car.
? "Ring her first. Before anything."
 saoirse.d: And say what? "Your granddad drowned a village, will you hold?"
 > More or less.
 saoirse.n: ...More or less. Yes. That's what I should have done the last time. It's the whole of the job, and it's the bit that I skip.
 [call TALE.way('saoirse','ring')]
 [love 6]
? "Leave her out. It's about the fifty-eight."
 saoirse.n: It'd be half as loud.
 saoirse.d: ...It'd be twice as true. God, I hate that. I hate it when you're right in a pub.
 [call TALE.way('saoirse','them')]
 [love 5]
== 4a
saoirse.n: There's one left. Peg Dunmore. She's ninety-four. She's in Little Marrow, and she's run off two documentaries with a broom.
saoirse.n: I've written her a letter. By hand, like a Christian. Give it two days, and come with me. You've got the face of somebody who'd carry coal in.
== 4b
~ You carry the coal in. It takes an hour. By the time you've done the kindling, they're both crying, and there's a cake.
saoirse.n: It was her. The gate. She was eighteen. Her da said, "Leave it, it doesn't matter now." And she said she'd never in her life left a gate open, and she wasn't going to start because of a LAKE.
saoirse.b: She asked me who you were. I said that you were with me. She said, "I should hope so."
== 5a
saoirse.n: It's out tomorrow. Nine thousand words. I've read it to Peg down the phone, and she made me take out an adjective.
saoirse.b: She wants to go back. There's a fella with a boat. They're letting the water right down, and there are fifty people coming, God knows from where. Will you come? I'm no good at an ending. I keep asking it questions.
== 5b
~ The lake's gone down to the chimneys. There are fifty or sixty people on the bank, and not one of them is talking. Peg's in the front of the boat in her good hat.
if TALE.is('saoirse','ring')
 ~ There's a woman in a council lanyard by the water, a bit apart. She's holding a box. She gives it to Peg: fifty-eight letters that were never answered. Her granddad had kept every one. Peg takes the box. Then she takes the woman's arm.
else
 ~ Saoirse reads out the names. All fifty-eight, and where they lived. She doesn't say who did it. When she gets to the dead men, somebody on the bank says, "That's my uncle," in a voice like a door opening.
~ Peg gets out at the gatepost, up to her wellingtons in mud. She opens the gate. She stands there a minute. And then she leaves it open.
saoirse.d: She left it OPEN. I didn't... I hadn't got my notebook. I haven't got that written down.
? "You don't have to have it written down."
 ~ She looks at her empty hands. Then she gives you one of them.
 [love 3]
? "I saw it too."
 saoirse.b: Two sources. Right. Then it happened.
 [love 3]
saoirse.b: I've chased things all my life because I thought that the truth was away off down the road somewhere. And it's only whoever's standing beside you, seeing it at the same time.
[kiss]
[love 6]
`);
TALE.add('sunny','The ninth notebook',['Everything she has been asked | do dam, go sun | She has nine notebooks. Work one job from them, and go and look at another with her.','Who else knows? | with radio, card care 1 | There is an old man on the radio who knows how the lamps work. Feed her first.','A very big drawing | pay 180, with paint | A hundred and eighty pounds of paper. And paint with her, she wants to do the river blue.','Teach it | wait 1, go door:uni | Somebody has to be told. Several somebodies. At the university, with a projector.','Hand it over | with swing, go door:grid | A go on the swing. Then hand over the keys.'],
['{n} drew the whole city\'s wiring on one sheet of paper, and gave it away.','The city pays her for the map, and she insists on halves',55,['it broke at 4am. they FIXED it. from the map. nobody rang. i\'m just lying here. it\'s amazing','ate a pear. standing up. in a field. no reason']],`
== 1a
sunny.n: So you know I write everything down. I've got nine notebooks. And I was lying there, and I thought, if I got hit by a bus, then the traffic lights on Exchange Road would stop in about eleven days.
> What?
sunny.h: It's fine! I go and press a thing. On Thursdays. I've just never told anybody that it's a thing.
sunny.n: Would you do one of mine? The dam. Just so somebody else has. And then come to the solar place with me, because I've got a page on that, and it only says "??? HOT".
== 1b
sunny.n: You did it. You did the dam, and it's fine, and I was sat at home.
sunny.d: I had a sandwich. I didn't know what to do with my other hand.
? "How many of these are there?"
 sunny.n: Two hundred and twelve.
 sunny.h: It's fine!
 > Sunny.
 sunny.d: ...It's two hundred and twelve, isn't it. That's not fine. That's a lot of Thursdays.
 [love 5]
? "I can do Thursdays."
 sunny.b: You can't just say that to someone. I've gone all wobbly. I had a whole face ready.
 [love 5]
== 2a
sunny.n: There's a man. On the radio, on the old bit, where it's just people saying numbers. He did the street lamps for forty years. He's called Len, and nobody's ever asked him anything.
sunny.n: I want to ask him. Will you sit with me? And I've not... I might not have eaten. What day is it?
== 2b
~ He talks for three hours. He knows which lamp has a wasps' nest in it. He knows which one he left crooked, for a girl. At the end he says, "I thought that was all going to go with me."
sunny.d: I've got nine notebooks, and he's got forty years, and it's all in his HEAD. That's all it is, a city. It's about six tired people who know where the tap is.
== 3a
sunny.n: I'm going to draw it. All of it. On one bit of paper. Every wire and tap and switch, and who knows about it. I need a hundred and eighty quid of paper. It's a big bit of paper.
sunny.b: And I want the river to be blue. It doesn't need to be. I just think you'd want to look at it more.
== 3b
~ It covers the whole floor. You're both in your socks. There are two hundred and twelve little red dots, and next to every one it says "Sunny".
sunny.d: I look ill. Don't I? On there. It looks like I've got a rash.
? "Put somebody else's name next to every one."
 sunny.n: So it's always two. Nobody's ever the only one. ...That's good. That's just a BUDDY system. We had that for the SWIMMING baths.
 [call TALE.way('sunny','two')]
 [love 5]
? "Put it on a wall, where everybody can see."
 sunny.o: Everybody? Like, outside? So that some little old lady could go, "I know that tap"?
 sunny.h: ...There'd be SO many old ladies.
 [call TALE.way('sunny','wall')]
 [love 5]
== 4a
sunny.d: They want me to do a talk. At the university. To the people who're meant to be in charge of it all. I've got a projector and everything.
sunny.n: Give me a day to do the slides. And then come. And if I say "it's fine", throw something.
== 4b
~ She says it's fine once, on slide four. You throw a biscuit. Forty engineers watch it go past.
sunny.h: Sorry. It's NOT fine. That's the whole talk. It's not been fine for years, and it hasn't fallen over, and you all thought that was the same thing. It was people like me not sleeping. Any questions?
~ There's a silence. Then a woman at the back puts her hand up, and says, "Which one shall I take?" And then another hand goes up.
== 5a
sunny.n: I've got one dot left. It's the Thursday one. The traffic lights. I've kept it. I don't know why I've kept it.
sunny.b: I do know why. If I give it away, then I'm just somebody. Take me on that swing in the wood first. I want to find out what my legs do.
== 5b
~ At Harbour Grid, there's a girl with a lanyard who can't be more than twenty. Sunny shows her the cupboard, and the thing, and how you press it. Then she takes a key off her ring and holds it out.
~ She holds it out for quite a long time. Then she lets go of it.
if TALE.is('sunny','wall')
 ~ Out on the street, the map's four storeys high. There's a man up a ladder adding a stopcock. There are nine old ladies, and they're having an argument about a drain. It's the best thing that you've ever seen.
else
 ~ The girl writes her name next to the dot. There's a space next to it. "Who's my other one?" she says. And a boy by the door says, "Me. I'm good at Thursdays."
sunny.d: It's Thursday. I haven't got to be anywhere.
~ She sits down on the kerb. She watches the lights go red, and amber, and green. They do it all by themselves.
sunny.h: Look at that! Isn't that PRETTY? I never got to just look!
sunny.b: Ask me how I am. Go on. Ask me, I've got a new answer.
> How are you?
sunny.b: I don't know! Come and find out!
[kiss]
[love 8]
`);
