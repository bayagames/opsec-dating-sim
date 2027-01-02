/* ============ THE LONG STORIES, 2: Tilly, Petra, Astrid, Yuki, Vesper, Delphine, Noor, Fern, Wren, Pia, Linda ============ */
TALE.add('tilly','A hundred and one lights',['Wire | do wmoth, card made 1 | Find one of her moths, and make something yourself. She would like to see your hands do it.','The other maker | with castle, go beach | Build something with her that will be gone by teatime.','Who carries them | wait 1, go door:museum | The museum has asked. Go with her.','The hundredth | pay 90, eve 1 | Ninety pounds of little bulbs, and an evening out, so that she will put the pliers down.','Down to the sea | go parade, go pier | The Parade, after dark. Then the end of the pier.'],
['{n} lit a hundred and one moths, and people carried them to the sea.','The lights come back every year. So does a bit of money',45,['a little boy\'s written to ask if his moth\'s cold. i\'ve made it a scarf','i said thank you! somebody said "it\'s beautiful" and i just said THANK YOU! i had to sit down']],`
== 1a
tilly.n: I had an idea, and I've been trying to un-have it.
tilly.n: I've only ever made them small. So that nobody'd mind them. And I thought, what if there was one that LIT UP? And then I thought, what if there were a hundred?
tilly.b: I'm frightened I'll make them all the same. Would you find one of the old ones? And then make me something. Anything. I want to see how somebody does it who doesn't know how.
== 1b
~ She holds the thing you made up to the window. It's crooked, and it's got a sort of leg. She turns it round for a very long time.
tilly.h: It's got NO idea what it is! Oh, I love it! I haven't made anything that didn't know what it was for twenty years!
? "It's a moth."
 tilly.b: It is. It's a moth that's had a day. It's number one. I'm starting with that.
 [love 5]
? "It's rubbish, Tilly."
 tilly.h: It's only wire! That's MY line! You've got to say thank you now! I had to!
 [love 5]
== 2a
tilly.n: I can't start. I've got all the wire out, and I keep thinking, what if somebody drops one?
tilly.n: I'd like to make a thing that's MEANT to get broken. I thought perhaps a sandcastle. I've never done one without a plan.
== 2b
~ The sea takes the left tower first. She grabs your sleeve. Then it takes the gate, and the little shell over the gate. She's holding her breath.
tilly.o: It's gone. It's all gone!
tilly.b: ...I'm all right. Look. I'm all right! I thought I'd have to lie down!
tilly.d: Nell would've jumped on it. She'd have jumped on it at the START.
== 3a
tilly.n: There's thirty done. They go on sticks. And the museum's rung up. They'd like them. They've got a room, with a rope.
tilly.d: They'd be ever so safe. Will you come? I want to look at the rope.
== 3b
~ It's a lovely room. It's cool and grey, and there's a very nice rope. She stands behind it, where the people would stand.
tilly.n: You can't hear the sea from here.
? "Give them to people. Let them carry them."
 tilly.o: People? With HANDS?
 tilly.b: They'd get jam on them. Some would get bent. They'd get... they'd be somebody's. They'd each be somebody's.
 [call TALE.way('tilly','carry')]
 [love 5]
? "Hang them where she fell asleep on your shoulder."
 tilly.d: The coach road. All the way down to the front.
 tilly.b: You remembered that. About the dribbling. I only told you once.
 [call TALE.way('tilly','road')]
 [love 6]
== 4a
tilly.n: There's ninety-nine. I need bulbs for them, and it's ninety pounds, and I've not slept in a bed since Sunday.
tilly.d: And I can't do the hundredth. I know who it is. I've had the wire in my hand for three days. Could you take it off me? And take me somewhere with a pudding?
== 4b
tilly.n: I did it when we got in. It took eleven minutes. I didn't make her neat.
~ It's a moth, asleep, with its wings every which way, and its head on one side. It looks as if it's leaning on somebody.
tilly.d: I've been making her carefully for twenty years. She wasn't CAREFUL. She once ate a candle.
tilly.h: There. That's you, you great lump. That's just like you.
== 5a
tilly.n: It's tonight. I don't have to do anything. I've only got to walk down a road.
tilly.b: I'm going to be a hundred yards long. I've never been more than about five foot two. Will you walk next to me? You can have number one. It's the one with the leg.
== 5b
~ The lights go off on the Parade, all at once. You can hear the sea, and about a thousand people not talking.
if TALE.is('tilly','carry')
 ~ Then there's one, at the top of the hill. It's gold, and it's wobbling. Then there are ten. Then the whole road's moving, and it's children mostly, and a postman, and a woman with one on her wheelchair. They're all holding them up, with jam on.
else
 ~ Then the first one comes on, up at the top of the coach road, and then the next, and the next, one after another, all the way down the hill, as though somebody very small were running, with a light.
~ At the end of the pier she takes the hundredth one and hangs it over the water. It's asleep. It's got the whole sea to dribble on.
tilly.d: That's a hundred. You said a hundred and one, on the poster. I can't count.
~ You hold up the crooked one. It's got a leg. It's lit.
tilly.b: Oh. Oh no. No, that one's not for the sea. That one's coming home.
"A woman going past": Did you make these? They're beautiful.
tilly.h: Thank you! I did! I made every single one!
[kiss]
[love 8]
`);
TALE.add('petra','Number fifteen',['A dead car | go quarry, pay 150 | There is a car in Scour Quarry. A hundred and fifty pounds, if you help to push.','It has to want to | with kart, card flirt 1 | Race her. She says that she cannot build for somebody until she has seen them lose.','Colour | wait 1, with paint | Paint. She has had a feeling about the colour.','Whose car is it | eve 1, go door:garage | Take her out. Then she has something to ask, at the garage.','Start it | go field | Larkfield Aerodrome. There is a very long, very flat bit.'],
['{n} built a car from nothing, and did not steal any of it.','Track-day money, when it wins. It often wins',60,['somebody offered me nine thousand for the car. i laughed so much he bought me lunch','kid came to the garage. fifteen. he had the LOOK. i gave him a broom and a spanner. he picked the spanner']],`
== 1a
petra.n: Fourteen cars I took. You know this. I've never made one. Isn't that stupid? I can open anything, and I've never MADE anything.
petra.h: There's one in the quarry. At the bottom! It's been there for thirty years! The man wants a hundred and fifty for it, and we've got to get it up the hill ourselves. Are you strong?
> No.
petra.h: Good! Me neither! Come on!
== 1b
~ It takes five hours, a rope, and a tractor that you had to be very nice to. It has no engine, no doors, and a bush.
petra.b: Look at her. She's PERFECT.
? "There's a tree in the back seat."
 petra.h: I know! It's a passenger! It stays until she runs!
 [love 5]
? "What is it?"
 petra.s: Nobody knows. It's the front of one car, and it's the back of another car, and somebody has been very drunk in the middle. She's like me.
 [love 4]
== 2a
petra.n: I build a car for a person. So I have to know how you lose. Winning, everybody is the same. They go "woo". Losing, I see who you are.
petra.h: So I will destroy you, in a small car, and then you say something nice to me while you're angry. This is science.
== 2b
petra.n: You brake too early, and then you're sorry, and then you go too fast to say sorry.
> That's...
petra.b: That's you with everything. It's all right. I'll give her good brakes. And I'll give you a second gear that forgives you.
== 3a
petra.n: She's got an engine! It's from a milk van! It's FURIOUS! And it's got doors. They don't match, but they both click. I made sure of the click.
petra.n: Now it's paint. The colour's important, and I don't want to say what I think, because I want to see if you think it as well. Sleep one night. Then we do some.
== 3b
~ She's lined up thirteen little tins on the wing. She's standing in front of two of them, quite badly, so that you can't see.
? "Pale blue."
 petra.d: Like the one with the rabbit in.
 > Like that.
 petra.b: I thought it also. I thought, no, that's sad. And then I thought, no. It's the last colour that I was sorry in. So now it can be the first colour that I'm not.
 [call TALE.way('petra','blue')]
 [love 6]
? "Every colour. All thirteen."
 petra.o: ALL of them?
 petra.h: One for each year since I stopped! YES! It'll look like a SWEET SHOP! The police will see us from the MOON!
 [call TALE.way('petra','eleven')]
 [love 5]
== 4a
petra.d: She's nearly done. And I'm walking round her, and I'm angry, and I don't know why I'm angry.
petra.n: Take me somewhere with no cars. Is there a place? And then the garage. I want to ask you, and I want to be holding something when I ask.
== 4b
~ She's holding a spanner. She's been turning it over for quite some time.
petra.d: All the cars I ever drove had a name in them. In the papers, in the door. Somebody else's. So I never looked. And this one, the papers came. There's a space.
petra.n: I don't know how you write it. I've never had to write it. I thought, if I do it wrong, then it isn't mine.
? "Write 'Petra'. That's all it needs."
 ~ She leans on the wing and writes it, with her tongue between her teeth. It takes up the whole box, and some of the next box.
 [love 6]
? "Write both of us."
 petra.o: Both? Then if I go, you've got half a car!
 > Then don't go.
 petra.b: ...That's a very good lock. That's the best lock I've ever seen.
 [love 7]
== 5a
petra.h: Today! It's today! There's the airfield, it's two kilometres, there's NOTHING in the way! There's one sheep!
petra.d: It might not start. Nobody tells you that. When you steal one, they always start. Somebody else has done the worrying.
== 5b
~ It doesn't start. It coughs, and something falls off. She gets out, looks at the something, and throws it in the long grass.
~ It starts.
if TALE.is('petra','blue')
 ~ It goes down the runway like a bit of sky that's late for something. In the back seat the bush is bent double, and on its lap there's a rabbit, with a belt on.
else
 ~ It goes down the runway like a fairground falling down the stairs. Thirteen colours, and a bush, and somebody screaming in two languages, and it's joy.
~ At the far end she stops, very gently, exactly between two lines. She turns the key off. She sits with both hands on the wheel.
petra.d: It's so quiet. There's always been somebody coming after me, at this bit.
~ There's nobody coming. There's one sheep.
petra.b: I can just sit here. It's my car. I can sit in it as long as I like!
petra.b: Close your door properly. I want to hear the click.
[kiss]
[love 8]
`);
TALE.add('astrid','The last pass',['Tick | with scope | Look through the big telescope with her. She has had some news, and she would like to be looking at something else.','Everyone who touched her | with morse, do radio | Forty people built that satellite. Help her to find out who is still listening.','What she should say | wait 1, card words 1 | There is room for a last message. It has to be very short.','A place to stand | go light, eve 1 | She wants a dark horizon. And a supper, first. She is being brave about it.','Down | with sleepout, go beach | One night out under it. And then be there.'],
['{n} brought her satellite home, and it burned the whole width of the sky.','The observatory pays for the open nights',40,['forty-one children tonight. one asked if the stars mind being looked at. I have been thinking about it since','I have a garden chair now. I face it at the house, some evenings.']],`
== 1a
astrid.n: I've had a letter. It's very well put. They've done the sums on my old satellite, and she's coming down. It'll be about a fortnight.
astrid.n: She's only the size of a washing machine. There won't be anything left to land.
astrid.d: I've known it since I was twenty-six. It was I who did the sums. Come and look at something further off with me. I'd like a bit of perspective, and I seem to have mislaid mine.
== 1b
~ You take turns at the eyepiece. It's a smudge. It's the light of four hundred billion suns, she says, and it set off before there were people.
astrid.d: It doesn't help as much as it usually does.
? "She isn't a smudge. She's yours."
 astrid.b: Yes. That's just the trouble with perspective. It's a marvellous thing, until it's somebody you know.
 [love 6]
? "Is she still ticking?"
 astrid.n: Every ninety minutes she comes over, and says what time it is. I've never had the heart to tell her that nobody asked.
 [love 5]
== 2a
astrid.n: There were forty of us. We signed her on the inside, in pencil, where the engineers wouldn't see. I've no idea where they've all got to.
astrid.n: There's a fellow I hear in the Morse, some nights. He's got a fist like Ted Hale. I'd like you to listen, and tell me that I'm being foolish.
== 2b
~ It's very faint. She writes it down, one letter at a time. Then she takes off her glasses.
astrid.d: "IS SHE STILL UP". That's all he's sending. He's been sending it every night since they switched her off. He's just been asking.
~ She puts her hand on the key. It's been a while. She is slow, and very clear. YES TED.
astrid.b: There are nineteen of us. He's got a list. He's had it stuck up on the fridge.
== 3a
astrid.n: She can still listen, you know. She's got one good ear. We can send her something, and she'll say it to everyone, all the way round, for the last day and a half.
astrid.n: There's room for forty letters. I've done nine drafts. They all sound like me. Sleep on it. And then come and say something nice to me, and we'll see if it scans.
== 3b
? "Tell her she can stop."
 ~ She writes it down. She counts the letters with the end of her pencil. YOU CAN STOP NOW. THANK YOU. WE HEARD YOU.
 astrid.d: That's thirty-four. There's room to spare. It's what I'd like someone to... well. Yes. It's that one.
 [call TALE.way('astrid','stop')]
 [love 6]
? "Ask everybody to look up."
 astrid.n: LOOK UP. THIS IS ME. I WAS HERE ALL ALONG.
 astrid.h: That's not very scientific.
 astrid.b: I think that I may have been writing about someone else, for a moment.
 [call TALE.way('astrid','look')]
 [love 6]
== 4a
astrid.n: She'll come in from the west, very low, over the sea. I'd like to go and see if you can get a clear horizon from the Gannet Head light.
astrid.n: And I'd like supper. I'd like there to be candles, and for somebody to ask me what I do.
== 4b
~ Somebody asked her what she did. It was you. She told you for an hour and a half, and drew on the tablecloth.
astrid.b: I've lived on my own for eleven years, and I've told myself that it was for the quiet. I think that perhaps I was leaving the line clear. In case she needed something.
astrid.b: I noticed this evening that I'd forgotten to listen out. It was a whole supper. She went over twice.
== 5a
astrid.n: It's Thursday, at four minutes past three. Ted's sums agree with mine. They differ by a second, and he's wrong.
astrid.d: I'd like to lie out under her for one night. Just an ordinary one, while she's up. And then, when she comes in, I'd like to hold on to somebody. I shan't be any use.
== 5b
~ The beach, at three in the morning. There are nineteen people in deckchairs, and a great many flasks. Nobody had asked them to dress up. They've all dressed up.
~ 03:04. There's nothing. Somebody coughs.
if TALE.is('astrid','look')
 ~ And then, all along the coast, in the windows, and out on the sea wall, you can see small lights. They heard her. They've come out in their slippers, hundreds of them, and they're looking up.
else
 ~ On Ted's radio the tick goes by, and it's slow, and then there's the gap where the next one ought to be. She heard. She's stopped.
~ Then the sky's torn open, from one side to the other. It's green, and then white, and gold, and it makes no sound at all. It takes eleven seconds. It lights up every face on the beach.
astrid.d: Oh, well DONE. Well done. Well done, my old love.
~ It's dark again. You can hear nineteen people breathing. She hasn't let go of your hand. She's going to leave a mark.
astrid.n: There's nobody up there now. I don't have to listen out.
astrid.b: How very strange. I can hear you quite clearly.
[kiss]
[love 8]
`);
TALE.add('yuki','Any percent',['Level one | with dance, go door:uni | She is making a game. She needs to see how somebody moves when they do not care who is looking. So do you.','Playtest | do maze, do arcade, card show 1 | Get lost in something. Lose at something. Then do something daft where people can see, for reference.','The ending | eve 1, card quiet 1 | It has no ending. She cannot do endings.','Her name on it | pay 200, wait 2 | Two hundred pounds for a stall, and two days for her to decide if she is going to stand behind it.','Press start | go door:hotel | The Conference Quarter. There is a stall, and a very long table.'],
['{n} made a game about walking home, and put her own name on it.','Your cut. You are in the credits',50,['someone finished it in 4 minutes. i watched. then they went back and walked. i\'m fine. there\'s something in both my eyes','review says "nothing happens and i cried". PUT THAT ON THE BOX']],`
== 1a
yuki.n: ...so. if i said i was making a thing.
> What thing?
yuki.o: a game. don't. don't do a face. it's tiny. it's you walking home.
> Me?
yuki.b: you, a person. it's a game about walking home, and you can't go fast. i've made a game that you CAN'T SPEEDRUN. i think i'm ill.
yuki.n: i can't do how people move. i only know how they move when they're going somewhere. can we dance? badly? and then come to the computer room and look at it?
== 1b
~ It's a small grey street. There's a small person in it. You press the key and they walk, with their shoulders up, and one foot just slightly late.
> That's my walk.
yuki.n: that's your walk. it took me nine nights. you've got a thing with your left foot.
? "What do you do in it?"
 yuki.n: you get home.
 > And then?
 yuki.b: that's the thing. i don't know. i've never looked.
 [love 5]
? "There's a cat."
 yuki.h: there's a CAT. it's by the bollard. it's the only thing in it that's finished.
 [love 6]
== 2a
yuki.n: i need to know where people go when nobody's told them where to go. so go and get lost. properly lost. and then lose at something in the arcade. and then, um.
yuki.b: do something stupid in front of people. i want to see what it looks like when it doesn't kill you.
== 2b
yuki.n: okay, so i took notes. you went the wrong way eleven times, and nine of those you were smiling.
yuki.o: i've put them all in. every wrong way. there's a whole street now that isn't on the way to anything. it's got a chip shop.
yuki.d: i've spent six years taking out the bits where nothing happens. there's SO much good stuff in there. i threw it all away.
== 3a
yuki.d: i can't do the end. you get to the door, and then it just stops. i've done it forty times. there's a big "WELL DONE", and i hate it.
yuki.n: can we just go out? and then not do anything after? i want to see how a night ends when it isn't a run.
== 3b
~ You're outside her door. Neither of you has gone in. It's been about ten minutes, and nobody's said that it has.
yuki.o: this is it. isn't it. this bit. this is the end.
? "Nobody wants to go in."
 yuki.b: so the game doesn't stop. you're just at the door, and you can stay as long as you want. there's no timer. you have to decide to go in.
 [call TALE.way('yuki','door')]
 [love 6]
? "Somebody's left the light on."
 yuki.d: ...and the window's yellow. it's been grey the whole game, and you come round the corner and it's yellow.
 yuki.b: somebody's in. that's all. somebody's in.
 [call TALE.way('yuki','light')]
 [love 6]
== 4a
yuki.n: there's a table. at the quarter. it's for small games. it's two hundred quid, and you have to stand there. behind it. while people play it. at you.
yuki.d: it says "name of developer". i put "n/a". can i have two days?
== 4b
yuki.n: okay. i put my name. my real one. both halves of it. i typed it, and i looked at it, and i went and stood in the shower with my clothes on.
yuki.b: but it's still there. i checked. i'm in the programme. i'm between a game about bees and a game about a bigger bee.
== 5a
yuki.o: it's now. it's today. it's NOW. i've been sick twice, and one of those was just to see.
yuki.n: you don't have to do anything. just stand where i can see you. be my save point.
== 5b
~ For an hour nobody stops. It's between two bees. Yuki's got so far down behind the table that there's only a fringe.
~ Then there's a boy of about twelve. He sits down. He tries to run, and it won't let him. He sighs. And then he sees the cat, and he stops, and he stays there for quite some time.
~ There are four people behind him. Then there are nine. Nobody's talking. They're all watching a small grey person walk home.
if TALE.is('yuki','light')
 ~ He comes round the last corner, and the window's yellow. He makes a little noise. Behind him, a big man in a wrestling T-shirt puts his hand over his eyes.
else
 ~ He gets to the door. He doesn't go in. He stands there for four minutes, and the whole queue lets him. Then he turns round, and walks back to say goodnight to the cat.
"The boy": Who made this?
~ There's a silence. You can see the fringe. It thinks about it. Then it comes up, and there's a face under it, and the rest of her.
yuki.n: me. i did. i'm yuki.
"The boy": It's really slow.
yuki.h: YEAH!
"The boy": Can I do it again?
~ She's holding on to the back of your shirt, under the table, where nobody can see. She doesn't let go of it until they turn the lights off.
yuki.b: walk me home. the long way. i want to see every single bit.
[kiss]
[love 8]
`);
TALE.add('vesper','The song in the iron',['Out of the hatbox | with karaoke | Sing with her at Sing at Sea. Somebody else\'s song. It is the last time, she says.','A key change | go chapel, do vinyl | She would like to hear how it sounds in an empty chapel. And she wants you to find out what is being played.','The man from the label | eve 1, card flirt 1 | There is a contract. She would like to be taken out by somebody who does not want to sign her.','One take | pay 300, card touch 1, wait 1 | Three hundred pounds of studio. And she will want somebody to hold on to in the booth.','Her own name | go pier, do bells | The end of the pier. She is on last. And somebody has to ring the bell.'],
['{n} sang her own song, under her own name, and nobody asked for the other one.','Royalties. They are small, and they come in a pink envelope',50,['Darling. A taxi driver was humming it. I didn\'t tell him. I tipped him forty pounds and I wept.','They want me to do the dead lady\'s song on television. I said, she isn\'t available. I am.']],`
== 1a
vesper.n: I got it out last night. The song. I unfolded it. It's got a mark on it in the shape of an iron.
vesper.d: And I put it back. Nine years, and it's the only thing I own that frightens me, and I've owned a snake.
vesper.n: Come and sing something dreadful with me. Somebody else's. I should like to say goodbye to it properly, with a drink with an umbrella in.
== 1b
~ You murder it. It's wonderful. Forty people are on their feet, and a man's crying into a pineapple.
vesper.s: You see? That's the trouble. It WORKS. They're crying, and I'm wondering if I've left the gas on.
? "What do you wonder about in yours?"
 vesper.d: ...Nothing. There isn't any room in there for the gas.
 [love 6]
? "Sing me one line of it."
 vesper.b: In here? With the pineapple?
 ~ She leans in and sings you one line, in your ear, and it isn't her voice. You've never heard whose it is. You think that it might be hers.
 [love 7]
== 2a
vesper.n: I need to hear it with nobody in the room. There's a little chapel on a hill. They say that if you sing in it you can hear what God would have cut.
vesper.h: And have a dig through the records for me, darling. Find out what the young are crying to. I don't want to be behind.
== 2b
~ She sings it from the back, in her coat, with her hands in her pockets. It takes three minutes. When it's over it goes on for a bit, up in the roof, without her.
vesper.d: There's no trick in it. Did you notice? I kept listening for the trick.
vesper.b: I'm thirty-two. I've got a trick for getting out of a CHAIR.
== 3a
vesper.n: There's a man. There's always a man. He's from a label, he's got lovely shoes, and he'd like to put it out. He only wants to change the one word.
> Which word?
vesper.s: "I".
vesper.n: Take me somewhere with low lights, and say something outrageous. I want to remember what it's like to be wanted for the whole of myself, and not as a catalogue.
== 3b
vesper.n: So he'd like it to be "she". "She waited up." It's more universal. He's probably right. He's got figures.
? "It's 'I' or it's nothing."
 vesper.h: Oh, I did hope that you'd say that. I wanted to hear someone say it who wasn't drunk.
 [call TALE.way('vesper','i')]
 [love 6]
? "Put it out yourself. Put your real name on it."
 vesper.o: My REAL... darling, nobody's heard that since the registrar.
 vesper.d: My mother picked it. She sang it up the stairs. ...Well. There's a thought. There's a horrible, horrible thought.
 [call TALE.way('vesper','name')]
 [love 6]
== 4a
vesper.n: I've found a room. It's above a tyre shop. It's three hundred pounds for the day, and the man's deaf in one ear, so it'll be in mono.
vesper.d: I shall need a hand to hold. I've never said that to anybody, they always thought it was part of the act. Give me a night first. I want to lose my voice, and get it back.
== 4b
~ The booth's about the size of a wardrobe. She has hold of your hand. The red light comes on. She does it in one.
~ On the tape, just before the last verse, there's a tyre going down. Nobody says anything.
"The man with one ear": Want to go again?
vesper.b: No, thank you. I don't believe I'd mean it any more than that.
== 5a
vesper.n: I'm on last, at the end of the pier, in the open air. Four hundred chairs. The poster says "and special guest", because I wouldn't tell them.
vesper.d: I've only ever gone on as somebody, do you see. I've no idea what one does with one's ARMS. Ring that bell for me, darling. Up at the chapel. So that I'll know which way's home.
== 5b
~ There isn't a dress. There's a jumper with a hole in the elbow. She walks out in it, in front of four hundred people, and there's a silence, and you can hear it wondering who she is.
if TALE.is('vesper','name')
 vesper.n: Good evening. My name's Dorothy Clegg. I've been lying to you for eleven years, and it's been the most marvellous fun.
else
 vesper.n: Good evening. I've got a great many songs that belong to other people. I've left them at home. This one begins with the word "I".
~ She sings it. She doesn't do anything with her arms. They just hang there, and it's the bravest thing about it.
~ It ends. Nobody claps. There's the sea, and a chair creaks. She looks at you, and for one second she's terrified.
~ And then an old boy in the third row says, out loud, to nobody, "That was me. That was about me." And then it's like a wall coming down.
~ In the wings she's shaking so much that she can't hold the glass. You hold it for her.
vesper.d: They didn't ask where the other one had gone. They didn't ASK.
vesper.b: You never have, either. I noticed that first. I've noticed it every day.
[kiss]
[love 8]
`);
TALE.add('delphine','Thirty-one chairs',['The list | card quiet 1, go door:keystone | She says thirty-one names in the lift. Go up in it with her.','The first door | bring flowers, go vans | Flowers, and a caravan at Sunny Sands. She has written what she is going to say on a card. Take the card off her.','What they want | wait 2, eve 1 | She has been to eleven of them. She is not eating.','A room | pay 500, go door:guild | Five hundred pounds, for a room. She will not let her firm pay for it.','Say it | go door:guild, card touch 1 | The Guildhall. Hold her hand first. She will say that it is not necessary.'],
['{n} went to all thirty-one doors, and then said it out loud.','She works for the families now. Her own fee goes in two halves',60,['Lunch: soup. Bread. A plum. I am told this is to be a weekly report.','I got in the lift and someone got in at nine and I said good morning to him. Just that. We had quite a chat.']],`
== 1a
delphine.n: I want to show you something, and it's only a lift.
delphine.d: I put their names up on a street, for thirty-one minutes. It was a great deal better than nothing. And then I went back to work, and I got in the lift, and I said them all again. I thought that it would stop.
== 1b
~ It's forty seconds. She says them to the door, in a level voice. At the top it goes "ping", and she walks out, and she's someone who has never been sorry in her life.
? "Who's it for?"
 delphine.d: I beg your pardon?
 delphine.d: ...Me. It's for me. It's a very small, private, tasteful punishment, and I'm the only one who gets anything out of it.
 [love 6]
? "Number nine. Who was he?"
 delphine.n: Daniel Okafor. Line four. Twenty-two.
 > Who WAS he?
 delphine.d: I don't know. I know how to spell him.
 [love 6]
== 2a
delphine.n: Daniel's mother. I've an address. It's a holiday park, and she lives there all the year round. We've spoken, on the telephone, for four minutes. I've written down what to say.
delphine.d: It's a good card. It's balanced, and it takes responsibility without creating any. Would you take it away from me before I get to the door? And I think that one brings flowers. Nobody's ever told me whether that makes it worse.
== 2b
~ You take the card. She stands on the step of the caravan, with a bunch of flowers, and nothing whatever to say.
delphine.d: I'm... it was I who wrote it. That the fire doors were open. They weren't. I'd seen the photograph. I knew that they weren't.
~ Mrs Okafor looks at her for a very long time. Then she says, "You'd better find something to put those in."
~ It's two hours. There are a great many photographs. On the way back, Delphine gets as far as the gate, and has to hold on to it.
delphine.d: He did impressions of the foreman. He was learning the trumpet. He was dreadful.
delphine.d: She asked if I was eating.
== 3a
delphine.n: I've done eleven. One of them threw a shoe. I thought that was very fair.
delphine.d: I've a system. I go in the evenings, I go by myself, and I don't say anything that begins with "but". Could you... I think I'd like to be made to have dinner.
== 3b
~ She has eaten half a potato. She's looking at it as though it had asked her a question.
delphine.n: They don't want money. I offered. I've sold the flat. They want somebody who was there to have SAID it. With the word "locked" in it, and the word "lied". In a room, with a person writing it down.
? "Then say it. To all of them at once."
 delphine.d: I'd be finished.
 > Would you mind?
 delphine.o: ...No. How extraordinary. No, I don't believe I would.
 [call TALE.way('delphine','room')]
 [love 6]
? "Ask THEM to speak. You just carry the chairs."
 delphine.d: They'd do it far better. Mrs Okafor's got a thing about a trumpet that I'd have charged forty thousand for.
 delphine.b: I could carry a chair. I'd quite like to carry a chair.
 [call TALE.way('delphine','chairs')]
 [love 6]
== 4a
delphine.n: I need a room. The Guildhall's got one, and it's five hundred pounds. My firm's offered to pay. They think that it's a launch.
delphine.n: I don't want it to be their money. I don't think that it ought to be all mine, either. I've done everything else about this by myself, and look at me.
== 4b
~ It's a big cold room with a good floor. You've put out thirty-one chairs, one for each family. She's gone along the row and straightened every one, and then she's gone back and made them a bit less straight.
delphine.d: They'll be able to see one another. Do you know, they've never all met? I kept them apart. It was in the plan. "Engage individually." I'd forgotten that I wrote that.
== 5a
delphine.n: It's tonight. There's a woman coming from the inquest. They're opening it again. I haven't written anything. I've been sitting in front of a piece of paper for an hour, and I've drawn a small horse.
delphine.b: There's no need for you to hold my hand. It isn't necessary in the least. I'm only mentioning where it is.
== 5b
~ There are thirty-one chairs, and there's somebody in every one of them. There's a tea urn. Somebody has brought a trumpet, and it's on his mother's knee.
if TALE.is('delphine','chairs')
 ~ Mrs Okafor stands up, in a good hat. She tells them about the trumpet. Then the next one stands up. It takes an hour and three quarters, and Delphine's at the back the whole time, standing, by the stacked chairs, so that everyone can see who it was.
 ~ When it's finished, they all turn round and look at her.
 delphine.d: The doors were locked. I knew, and I said that they weren't. I lied. That's all of it. It's quite short, if you take out everything that I added.
else
 ~ She stands up at the front. There isn't a lectern. She hasn't got a card.
 delphine.d: My name is Delphine Vos. The doors were locked. I'd seen the photograph, and I told the newspapers that they were open. I'd met none of you. I've met you now, and I'd like to say it to your faces. I lied, and I'm sorry.
~ The woman from the inquest has written it down. Nobody claps, because it isn't that sort of evening. But someone pushes out a chair with their foot. It's the thirty-second. You hadn't put out thirty-two.
~ It's raining when you get out. She stands in it. She hasn't got an umbrella, and she hasn't noticed.
delphine.d: Tomorrow I'll get in that lift, and I'll know who they all are. I think I may say good morning to them, instead.
delphine.b: And then I may have to talk to whoever's in there. I'm told that one just... starts.
[kiss]
[love 8]
`);
TALE.add('noor','The fifteenth',['A form with a date on it | go door:guild, card quiet 1 | The Guildhall, room four. She is going to appeal something that closed four years ago.','Somebody who remembers | with book, do phonebox | There was a case in 1926. And there is a phone number that only works from a call box.','Layla | eve 1, wait 1 | His daughter wants to meet, somewhere that is not a corridor. Noor has ironed nine shirts.','The small print | pay 350, card care 1 | The fee is three hundred and fifty pounds. Make her stop and eat something while she reads.','Gate two | go port | Brannock Port. The boat is due in at half past six. She has been there since four.'],
['{n} won the appeal. He came home on the fifteenth.','She keeps you out of trouble, and sends you half of what she charges the guilty',45,['Won one before lunch. Had lunch. Both facts are on the record.','I slept till nine. There is a fairy, and it is me, and she is off duty.']],`
== 1a
noor.n: You were there. In the corridor. You know about the Tuesday and the Wednesday.
noor.d: They've said no. To Layla. On the fourteenth. They were very sorry, and it was out of time.
noor.n: So I've found something. There's a rule. If it's the representative's mistake, and if the representative says so, in writing, and under oath... It's never been used. I don't think that anyone ever wanted to.
> What happens to you?
noor.n: Oh, they might strike me off. Come and watch me hand it in. I'd like a witness, and I'd like it to be one who won't be sensible at me.
== 1b
~ It's a form with fourteen boxes. She fills it in standing up. In the last box it says "Reason for late submission". She writes: MINE.
noor.d: I've been so careful for four years. I've four alarms. I've never been late for anything since. It's the easiest thing in the world, to be careful when it doesn't help.
? "It helps now."
 noor.b: We'll see. ...Yes. Thank you. Strike that, I don't know why I said "we'll see".
 [love 5]
? "One word. You've never written one word in your life."
 noor.h: I did a draft. It had footnotes.
 [love 5]
== 2a
noor.n: I need a precedent. There's supposed to be a case from 1926, with a ship's cook in it. It isn't on any computer. It'll be in a book with a broken back, and I read too fast when I'm frightened. Read it with me.
noor.n: And there's a clerk who was on the desk that night. He won't take a call from a mobile. He's very old-fashioned. Would you find a phone box?
== 2b
noor.h: "The fault of the advocate is not the fault of the man." Nineteen twenty-six! Listen to it! It's BEAUTIFUL!
noor.d: And the clerk remembers me. He says I came in on the Wednesday with it in a folder, and I said, "I'm early." He's thought about it ever since. He said that he'd never heard a person be so wrong so politely.
== 3a
noor.d: She's written. Layla. I've only ever met her in corridors. She'd like to meet me in a café, like people. She says that she's got a question.
noor.d: I'll need a day. And then, would you take me out somewhere the night before, and not talk about it? I've ironed nine shirts, and I've only the one body.
== 3b
~ It was a café with sticky tables. Layla had a rucksack. She's nineteen. She asked her question, and it was: "Does he know that it was you?"
noor.d: And I said no. I said, "No, I've never told him." I've been writing to him for four years. I've signed them "your solicitor".
? "Tell him. Before the hearing, not after."
 noor.d: He might tell me to drop it. He's every right.
 noor.n: ...Yes. He's every right. That's rather what one would be giving him. I'll write tonight.
 [call TALE.way('noor','told')]
 [love 6]
? "Let Layla tell him. It's theirs."
 noor.n: I'd be hiding behind a girl of nineteen.
 > You'd be letting her be first to know something.
 noor.b: ...Nobody's ever let her be first. Overruled. I mean, I am. I'm overruled.
 [call TALE.way('noor','layla')]
 [love 6]
== 4a
noor.n: There's a hearing. There's a fee. It's three hundred and fifty pounds, and it's due on the FIFTEENTH. Do you see that? Of all the days. I want to pay it on the tenth. I'd like to pay it in person, and get a receipt, and have the receipt witnessed.
noor.d: And I've read the bundle eleven times. I can't see it any more. The words have all gone to ants.
== 4b
~ She's asleep on the bundle. There's toast in her hand. You take the toast. She says, very clearly, without waking up, "Page forty," and you look at page forty.
~ There's a stamp on it. It's very faint. RECEIVED. It's the Tuesday.
~ You wake her. She looks at it for a good minute.
noor.o: It was in the tray. It was in THEIR tray. I'd sent a copy. I sent a copy on the Monday, to be careful, and it was IN THE TRAY.
noor.d: I wasn't late. I was never... I've been so...
~ You move the bundle. It's going to get wet.
== 5a
noor.n: Nineteen minutes. That's how long the judge took. It's been four years, and it took her nineteen minutes, and she said "obviously".
noor.b: He's on the evening boat. Gate two. He lands on the fifteenth. I've checked. I've checked with the harbour, and with the ferry, and with a man who was only painting a bollard.
== 5b
~ Brannock Port at sunset. There's a girl at the barrier with a rucksack, and she's standing on her toes. Noor's forty feet behind her, behind a pillar, in her good suit.
> You could go closer.
noor.d: No. It's theirs. I only came to see that it's the right day.
~ The gate opens. There's a man with a carrier bag. He's smaller than you'd thought. The girl goes under the barrier, and you look at something else for a while.
~ When you look back, he's seen the pillar. He's walking over. Noor stands up very straight, like somebody who's about to be sentenced.
if TALE.is('noor','told')
 "The man": You told me it was your mistake. Nobody has ever told me that it was their mistake. Not one, in four years, in five offices. Only you. I said to them, "This one is my lawyer."
else
 "The man": My daughter told me. She told me all of it. She said, "Baba, be angry for one day, and then we will have them both to dinner." So. I have been angry for one day. It was Tuesday.
~ He shakes her hand, and doesn't let go of it, and then it isn't really a handshake.
~ Later, when they've gone, she's sitting on the bollard. It's wet. There's paint all over the good suit.
noor.b: What time is it?
> I don't know.
noor.h: Nor do I! Isn't that marvellous? I've absolutely no idea!
[kiss]
[love 8]
`);
TALE.add('fern','A garden nobody owns',['The worst bit of ground | do allot, go door:garage | Dig something over. Then come and see what is behind the garage.','Seeds | with apples, do bees | Apples for the pips, and somebody has to ask the bees.','A letter with a crest on | wait 2, card quiet 1 | They want it for eleven parking spaces. Sit with her.','Everybody\'s spade | bring plant, eve 1 | A plant that is hard to kill. And an evening that is not in a garden.','Gate | go door:garage, with sunrise | See it with her, first thing, before anybody.'],
['{n} made a garden out of eleven parking spaces, and nobody can take it away.','Vegetables, and the odd envelope through your door',35,['the blackbird\'s nested in the no parking sign.','a man sat on the bench for two hours. didn\'t want anything. i gave him a tomato']],`
== 1a
fern.n: There's a bit of ground behind the garage. It's got a fridge in it, and a shopping trolley. Nobody wants it. I've been walking past it for a year.
fern.b: It faces south.
fern.n: I'd like you to get some soil under your nails first. Then come and stand in it. I don't want anyone telling me what's wrong with it who hasn't dug.
== 1b
~ It's a slab of cracked concrete with a fridge on it. She's looking at it the way people look at the sea.
fern.n: See that? In the crack.
~ It's a poppy. It's about two inches high. It's the only red thing in the whole street.
fern.d: Nobody put that there. It's come up by itself, in the worst place there is. I know how it feels.
? "So we move the fridge."
 fern.h: So we move the fridge.
 [love 5]
? "Who owns it?"
 fern.n: I didn't ask. I've found that if you ask, somebody does.
 [love 5]
== 2a
fern.n: I don't want to buy it all from a shop. I'd like it to be made of things that have come from somewhere. Will you come and get some apples with me? I want the pips. It'll be seven years before there's an apple.
fern.b: I used to do everything in pots. You can carry a pot. This is going in the ground.
fern.n: And have a word with the bees. You have to tell them when there's something new. It's only manners.
== 2b
~ The concrete's up. There's black earth under it. She's been on her knees since five, and there are four people watching over the wall, and one of them has got a spade.
fern.n: I didn't ask him. He just came. He says his nan had sweet peas.
fern.d: I used to get a feeling when people looked at me. Here. I keep waiting for it, and I've got mud up my nose, and it hasn't come.
== 3a
fern.d: There's been a letter. It's got a crest on it. It says "the owner", and it says "eleven parking spaces". It's very polite. It says fourteen days.
fern.d: I packed a bag. I didn't decide to. I looked down and I'd packed it. Come and sit with me. Not now. In a day or two, when I've found out if I'm still here.
== 3b
~ She's still here. The bag's on the bench. She has unpacked the trowel.
fern.n: I've always been good at leaving. You just go, and you get a new name off a pot. I could have a garden anywhere.
? "You could. But that poppy's here."
 fern.d: ...Yes. It hasn't got a bag, has it?
 fern.n: All right. I'll stay, and be a nuisance. I've never been a nuisance. I'll want a hat.
 [call TALE.way('fern','stay')]
 [love 6]
? "Get so many people in it that nobody dares."
 fern.h: Like ground elder.
 fern.b: You can't get rid of ground elder. You can dig for years. I'd always thought that it was a weed. It's just got friends.
 [call TALE.way('fern','elder')]
 [love 6]
== 4a
fern.n: They're all bringing something. One thing each. There's a rule, it's got to be alive. I'd like one from you. Something that's hard to kill. I'll put it by the gate.
fern.b: And then would you take me out? Somewhere with a floor. I've got a frock. It's got a pocket, for string.
== 4b
~ There are sixty-one plants, and there's a boy with a cactus that he's called Gary. Yours is by the gate. She's put a label on it, and it's got your name on, in pencil.
fern.n: It's only pencil. So it can be altered.
~ She looks at it. She gets out a pen.
fern.b: No. I don't think that it will be.
== 5a
fern.n: It's the fourteen days tomorrow. He's coming himself, the owner. At nine.
fern.n: I'd like to see the sun come up on it with you. Before I know. I want to have had it, just the once, when it wasn't anybody's.
== 5b
~ First light. There are sweet peas up the garage wall. There's a bench made out of a fridge. Everything's wet and nothing's in a straight line. A blackbird's telling everybody.
~ Nine o'clock. It's a very old man, in a very old suit, with a folder.
if TALE.is('fern','elder')
 ~ There are a hundred and forty people in the garden. No one's saying anything. They're just gardening. You can't see one square foot of ground that hasn't got somebody on it.
else
 ~ There's only Fern, in a hat. She's standing in front of the poppy. She isn't tall. She doesn't step back.
~ He looks at it all. He opens his folder, and looks in that, and then he looks at the sweet peas for a long time.
"The old man": My mother had those. On that wall. There was a house here. They knocked it down for the road, and then there wasn't a road.
"The old man": I can't very well put a Vauxhall on it.
~ He tears the letter in half, and then he can't find anywhere to put it. Fern shows him the compost.
~ They want a sign for the gate. Somebody's brought the paint. She writes THIS IS EVERYBODY'S, and she stands back. Then she bends down, and puts two words at the bottom, quite small: Fern Albright.
~ She's got the bag with her. You hadn't noticed. It's the one that she packs. She holds it out to you by the handle.
fern.n: It's been under my bed for six years. It's got two jumpers in it, and a torch, and sixty pounds. It was so that I could go in four minutes.
fern.b: I'd like you to have it. Use it for the shopping. I shan't be wanting it.
[kiss]
[love 8]
`);
TALE.add('wren','The long way round',['Cold | with swim | In the water with her. She is going to shout.','Eight kids and a map | go lido, with row | The Lido, to meet the team. Then get a boat, because somebody will have to.','The bit in the middle | wait 1, card care 1, eve 1 | She has stopped sleeping. Look after her, and take her somewhere with a roof.','Grease | pay 160, do fish | A hundred and sixty pounds of goose fat, hats and soup. And learn where the current goes: ask a fish.','Gannet Head | go light, go cove | Be at the light when they start, and at Gull Cove when they come in.'],
['{n} swam all the way round Gannet Head, and did not do it by herself.','The swimming club pays its way now, and yours',40,['OTIS DID A LENGTH UNDERWATER. HE SAYS HE SAW A SHARK. IT WAS A PLASTER','i floated today. just FLOATED. for AGES. nobody was holding me and i didn\'t check']],`
== 1a
wren.n: Right! So! You know Gannet Head? With the light on? It's four miles round. By water.
wren.h: I want to SWIM it!
> Has anyone ever done it?
wren.n: My sister was going to. She had it on the wall, with pins in it. I've got the map. It's got her chips on.
wren.n: Come in with me. I need to know if I'm being brave, or if I'm being daft, and I can only tell when I'm cold.
== 1b
~ It's so cold that you forget your own name. She's next to you, pink as a prawn, with her teeth going like a typewriter.
wren.h: B-B-BRAVE! It's BRAVE! I CAN TELL!
? "It's both!"
 wren.h: IT'S BOTH! IT'S ALWAYS BOTH! That's the whole SECRET!
 [love 5]
? "I can't feel my legs!"
 wren.h: YOU DON'T NEED THEM! THE SEA'S GOT YOU!
 [love 5]
== 2a
wren.n: So I told the Tuesday lot. I said I was going to swim round the Head, and it went all quiet, and Otis said, "All of us?"
wren.o: And I said YES! I don't know why I said yes! He's NINE! Come and tell them. And then we'll need to go out in a boat, and see how big it is, because I think that it might be quite BIG.
== 2b
~ It's big. From down here, the Head goes up like the side of a cathedral. The water round the bottom of it is black, and it's going sideways.
wren.d: Oh. It's really the sea, isn't it?
wren.n: A relay. Half a mile each, and someone in the water with them the whole time. I'd be in for all of it. I'd just sort of be the bit in between.
== 3a
wren.d: I had a dream. I was holding somebody up, and I was going, "I've got you," and I looked, and there was nobody on my hand.
wren.d: I've had it four times. I've not told the kids. Would you just sit on me for a bit? And then take me somewhere dry?
== 3b
~ She's had two puddings. She's got the map out on the table. There are the pins, and there's the chip fat. Next to the Head, in a big round hand, it says: ME, AGE 20!!
wren.d: I'm doing it for her. I keep saying that. And I'm so scared that I'll get round there, and it'll still be just me.
? "Do it for the eight who'll be in the water."
 wren.o: ...They ARE going to be in the water. They're going to be right there. They'll be all over me. Otis bites.
 [call TALE.way('wren','kids')]
 [love 6]
? "Cross out 'age 20'. Put yours."
 ~ She gets a pen. She looks at it for ages. She doesn't cross anything out. She writes underneath it: AND ME, AGE 25!!
 [call TALE.way('wren','me')]
 [love 6]
== 4a
wren.h: Goose fat! You need GOOSE FAT! And hats, and nine flasks, and a whistle! It's a hundred and sixty quid! I've got eleven!
wren.n: And catch a fish for me. I'm serious! They know where the water goes. My sister said, "If you want to know about a place, ask somebody who lives there."
== 4b
~ You tell her where you caught it, and which way it was facing. She puts a pin in.
wren.h: So it turns! At the corner! It pushes you IN! It's not trying to kill you, it's trying to take you HOME!
wren.n: She'd got a pin there. I thought that it was in the wrong place. It's been in the wrong place for twenty years. It wasn't.
== 5a
wren.n: Saturday! Six in the morning! They've all got their hats! Otis has got his shark hat on OVER his hat!
wren.d: I need someone at the start, and somebody at the end. I've only got one of you. Can you run?
== 5b
~ You ran. You're up to your knees in Gull Cove with nine flasks and a towel the size of a tent. Half the town's behind you. There's nothing on the water.
~ Then somebody's gran says, "There."
~ They come round the corner, and it's right where the pin is. It's a row of little hats, going up and down. One of them's got a fin.
if TALE.is('wren','kids')
 ~ You can hear them before you can see them properly. They're all shouting it, all eight of them, in time, at Wren: "WE'VE GOT YOU! WE'VE GOT YOU! WE'VE GOT YOU!"
else
 ~ At the end, they all stop swimming. They let her go in front. She does the last fifty yards on her own, on her back, with her face to the sky, and she's holding up both her hands.
~ Her feet touch. She stands up. She's blue, she's got goose fat in her ears, and she's crying so hard that she has to hold on to a child.
wren.h: I DID IT! WE DID IT! IT'S FOUR MILES!
wren.d: I thought she'd be there. When I got round. I know it's stupid. I thought I'd come round the corner, and she'd be there, with the chips.
~ You've got the chips. You've had them inside your coat. You'd thought about it.
wren.b: ...Oh, you... You ABSOLUTE...
[kiss]
[love 8]
`);
TALE.add('pia','An orchestra of anybody',['Who else? | with busk | Play in the street with her. She wants to see who stops.','Nine people and a saw | do vinyl, go door:station | Find a tune everybody has got in their head somewhere. Then meet them, at Central Station.','Wrong notes | eve 1, card words 1 | It sounds dreadful. Take her out. Tell her something true.','Chairs | pay 200, do silent | Two hundred pounds of chairs. And find out what it is like to dance to something only you can hear.','18:04 | go door:station, do bells | Central Station, at rush hour. And somebody has to do the bells.'],
['{n} stopped Central Station for eleven minutes, and nobody missed a train. They held the trains.','The hat goes round. It comes back heavier than it went',45,['we\'ve got a tuba!!! he\'s a dentist!!! he cried in the slow bit!!!','mum rang. she was humming. she didn\'t say anything about it. she was just HUMMING']],`
== 1a
pia.n: So I was playing, and this man stopped, with a briefcase. And he was doing THIS. With his fingers. On the briefcase. He was playing the left hand!
pia.h: He used to play the piano! He sells INSURANCE! And I thought, how many of them are there? Just walking past, with a whole tune in their hands, and nobody knows?
pia.n: Come out and play with me. You don't need to be good. I want to watch their fingers.
== 1b
pia.h: FOURTEEN! I counted fourteen! There was a lady doing a drum thing on a pushchair! The BABY was doing it!
? "Ask them to play."
 pia.o: What, just ASK? Just go up to somebody and say, "Excuse me, you're a cellist"?
 pia.h: ...That's the best sentence anybody could EVER say to you!
 [love 5]
? "An orchestra of people who are late for something."
 pia.h: YES! And it'd have to be SHORT! Because of the TRAINS!
 [love 6]
== 2a
pia.n: I put up a notice. It said, "Did you used to play something? Tuesday, platform nine." I think it'll be just me and a pigeon.
pia.n: I need a tune. One that everybody's already got, and doesn't know they've got. You're good at going through old records. Find me one, and then come and be there, so there's two of us and a pigeon.
== 2b
~ There are nine of them. There's a cello that's been in a loft since 1988. There's a boy with a recorder. There's a very serious man with a saw.
~ She hums them the tune that you found. There's a silence. And then, all over the platform, people's faces go, one after another, like lamps coming on.
"The man with the saw": My mother used to sing that.
pia.b: Everybody's mum did. I think that's what it's FOR.
== 3a
pia.d: It's awful. It's so awful. There are thirty-one of them now, and nobody's in the same key, and the saw's in a key that's not ON anything.
pia.d: And I stood up at the front to sort it out, and I was the lady with the pencil. I WAS her. I had an actual pencil. Can we go out? And can you say something nice, that's true? It's got to be true.
== 3b
pia.n: I've been thinking about it all through pudding. I could get rid of the bad ones. There'd be eleven left, and it'd be lovely.
? "Write the wrong notes in."
 pia.o: Write them... so that if he always plays it flat, then that's the NOTE?
 pia.h: So you can't get it WRONG! I've just got to write it round who they ARE! I'll be up all NIGHT!
 [call TALE.way('pia','flat')]
 [love 6]
? "Break the pencil."
 ~ She gets it out of her hair. She looks at it. It makes a very small, clean snap. It's an A.
 pia.b: That's better. I'm not going to conduct. I'm going to sit in the middle and play, and they can just listen to each other.
 [call TALE.way('pia','middle')]
 [love 6]
== 4a
pia.n: They're nearly all of them over sixty. They've got to have chairs. It's two hundred quid for fifty, and they're ORANGE!
pia.d: And there'll be people sitting down. Looking. I'm going to be in front of people in chairs, and I'm one of the people in chairs. Go to the quiet disco for me? I want to know if you can tell who's happy when you can't hear what they've got on.
== 4b
> You can tell. It's all in the shoulders.
pia.h: I KNEW it! I knew it was shoulders! So I don't need to look at their FACES!
pia.b: I've only ever been scared of faces. I'm going to look at everybody's shoulders. Yours are good. Yours are in a major key.
== 5a
pia.n: It's tonight. It's 18:04. I asked the station, and the lady said no, and then she said, "Do you need a triangle?"
pia.d: I lifted my arm this morning. Just to see. It went all the way up. Would you get the bells to go? At four minutes past? It starts with bells. I wrote you in.
== 5b
~ Central Station, rush hour. Two thousand people are looking at the board. There's an orange chair in the middle of the concourse. Nobody notices. A man with a briefcase sits down on it.
~ 18:04. A long way off, up on the hill, there's a bell.
~ She stands up. She's tiny. She lifts her arm, and it goes all the way up.
if TALE.is('pia','flat')
 ~ It's the strangest sound in the world. It's flat, and it's late, and it wobbles, and every bit of it's meant. The saw comes in on the note that isn't on anything, and it turns out to be the note that the whole tune had been waiting for.
else
 ~ She doesn't look at any of them. She shuts her eyes. Fifty-two people breathe in, all at once, and there's nobody telling them to.
~ People stop. They put their bags down. A guard takes his hat off. Someone by the barrier starts to sing, then it's everybody, and you can see two thousand people remembering their mothers.
~ The 18:10 doesn't go. The driver's got his window down.
~ When it stops, nobody moves. She's still got her bow in the air. Then she sees a woman in the front with a pencil. The woman's put it down.
pia.d: I did it to people in CHAIRS.
pia.b: Did you hear the bell? It was in the right PLACE! You're in it! You're in the actual tune! You're bar ONE!
[kiss]
[love 8]
`);
TALE.add('linda','Things I have not done',['The list | with donkey | A donkey, to begin with. She has written it at the top in capitals.','Number four | with karaoke, card show 1 | Number four is "sing, in public, with my mouth open". Do it with her.','Number eleven | with fly, wait 1 | Number eleven has a small aeroplane in it. She would like a day to put her affairs in order.','Number nineteen | go door:keystone, eve 1 | There is one she has crossed out twice. It is the building where she used to work.','The last one | go marina, with seaswim | Halyard Marina. And then the sea. She has brought a towel with an anchor on.'],
['{n} got to the end of the list, and bought a boat.','A consultancy of one. She charges shamefully, and halves it',60,['Have been sick over the side of my own boat. Tremendous. L.','A young man asked whether I was "still working". I said that I was on a list. He apologised. I meant MY list.']],`
== 1a
linda.n: I've made a list. It's twenty-two things. One has always been good at a list.
> What's it a list of?
linda.b: Things I haven't done. I began it at a budget meeting, in 2011. The first one says DONKEY.
linda.n: I'd prefer not to go by myself. I've done the risk assessment, and the chief risk is that somebody sees.
== 1b
~ It's called Kevin. It went eleven yards, and stopped, and looked at the sea. She sat on it with her handbag on her arm. She sat on it for some time.
linda.h: That was absolutely ridiculous. I've never felt so tall.
? "What's number two?"
 linda.n: "Eat a whole one." I didn't write down a whole what. I've been very much enjoying finding out.
 [love 5]
? "Somebody saw."
 linda.o: Who?
 > Everybody.
 linda.b: ...And nothing's happened. How very interesting. I'd budgeted for something to happen.
 [love 5]
== 2a
linda.n: Number four. "Sing, in public, with my mouth open." I was in a choir for nine years. I mimed.
linda.n: And would you do something foolish yourself? Where people can see it? I'd like not to be the worst-behaved person in the room, until I've had some practice.
== 2b
~ She did it with her eyes shut and both hands on the microphone, as though it were a rope. She was good. She was very good. She was the last person in the room to find out.
linda.d: Nine years. I stood in the second row, and I opened and shut my mouth like a carp.
linda.b: I had a VOICE. I had it all that time, and I was lending it to the altos.
== 3a
linda.n: Number eleven says "aeroplane (small)". I've sat in the big ones. One has a hot towel. I'd like one where you can see the bolts.
linda.n: Give me a day, would you? I want to label the freezer.
== 3b
~ She had the stick for four minutes. Nobody was holding the other one. She turned left, because she felt like it.
linda.b: There's one that I've not read you. It's number nineteen. I've crossed it out twice. It says, "Tell them."
linda.d: I ran that department for a very long time. There was a young woman in accounts who noticed what was going on, and she said so, and we let her go. I signed it. I had a very nice pen.
? "Find her."
 linda.d: I know where she is. I've always known where she is. That's the sort of person that I was.
 [call TALE.way('linda','her')]
 [love 6]
? "Tell the whole board."
 linda.h: At the annual meeting. I've still one share. They have to let me speak, if I've one share.
 [call TALE.way('linda','board')]
 [love 6]
== 4a
linda.n: It's tomorrow. At Keystone. I've got the good coat out. I keep finding that I've put it back.
linda.b: Would you take me out after it? I don't mind how it goes. I'd like to have a thing in the diary that's on the far side.
== 4b
if TALE.is('linda','her')
 ~ She's called Ruth. She came down to the lobby on her lunch. Linda had said that she'd be brief. She wasn't. She said all of it, standing up, next to a rubber plant.
 linda.d: She said, "I always wondered if it was you." And I said that it was. And she said, "I've got my own firm now." She's got forty people! She gave me her CARD!
else
 ~ "Any other business," they said, and a woman at the back in a good coat stood up with one share. It took her six minutes. She used the word "cowardice", and she used it about herself, twice.
 linda.d: Nobody said anything. And then the girl who does the minutes looked up, and said, "Could you spell that, please? I want to get it right."
linda.b: I ticked it. I did it in the lift. My hand shook, and it's gone through the paper.
== 5a
linda.n: There's one left. It was the last, and it was a joke. I'd had some sherry. It says, "Boat".
linda.b: I've found one, at the marina. She's very small. I've paid for half. I thought that I'd leave the other half open. And there's a thing that one does first, I'm told. One gets in the water with her. I've brought a towel.
== 5b
~ She's fourteen feet long, and she's got one sail, and it's red. There's a space on the back where the name goes. There's a pot of white paint.
linda.n: I've thought about it a good deal. I'd considered PRUDENCE. I considered LESSONS LEARNED.
~ She kneels down on the pontoon, in a wet bathing costume, with her hair flat on her head, and she paints it herself. The letters are very even. It says: ANY OTHER BUSINESS.
~ You go out past the wall. She's got the rope in her hand, and she's shouting at the wind in the voice that she used to use for auditors. It does as it's told.
~ She takes out the list. It's soft with folding. There are twenty-two ticks on it. She turns it over.
linda.b: There's nothing on the back.
? "Then start another one."
 linda.h: Yes. I believe I shall. I've a pencil in my hat.
 ~ She writes for a moment. She shows you. It says: 1. THIS, AGAIN.
 [love 4]
? "Throw it in the sea."
 linda.o: I couldn't POSSIBLY. That's littering.
 ~ She makes it into a hat, and she puts it on you.
 [love 4]
linda.b: I'm fifty-four years old. I've known you about five minutes. I don't intend to be discreet about it.
[kiss]
[love 6]
`);
