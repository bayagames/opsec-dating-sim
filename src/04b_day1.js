/* ============ DAY 1, MONDAY: Tell the Moth ============
   Pack, Proof (Pam didn't come in), Central Station (Pia's tune), the train (Astrid), arrival (badge, the opening
   ceremony, check-in, Room 1337), the bar, and Pam at the corner table. The founders' dinner, one chair empty.
   Pam dies at 01:12. Whoever you're with in the late night is your alibi. */
SC.d1_wake=`
[bg flat]
[hide]
sms moth.log: 06:58:00 · see you tonight
~ Monday. You pack like somebody who's watched a lot of videos about packing: three black T-shirts, a hoodie, the laptop, chargers for things you don't own any more, and a USB stick you put in, take out, and put back in.
* No phone at the table, she said. Nobody has ever asked you to leave your phone anywhere. It's like being asked to leave a hand.
? Pack the old phone as well, the one with nothing on it
 [fx skill:3]
 [flag burner]
 ~ An old handset from the drawer, factory reset, a pay-as-you-go SIM from the corner shop. You feel ridiculous. You also feel brilliant.
? One phone. You're overthinking it
 ~ It's a conference. It's mostly talks.
[unlock exp]
[sfx thud]
~ Downstairs, an oven door bangs. Ellie's been up since four. She always is.
`;
SC.d1_ellie=`
[bg bakery]
ellie.h: There you are. I've made you a knot for the train and I've drawn a little lanyard on the bag. Look. It's got a lanyard.
~ It has. It's very good. The croissant on the bag is wearing it.
ellie.n: She didn't come in.
> Who?
ellie.b: Pam. Six o'clock, every day, three years. Not today. She paid for the month, I know, but she didn't come in. I kept her table. Two people asked if they could sit there and I said it was reserved, like a restaurant.
? "She's at the con. I'm meeting her tonight."
 ellie.s: You're meeting her? Pam? Like, a meeting?
 ellie.o: I knew she was a spy.
 [fx ellie:3]
 [flag told_ellie_pam]
? "She'll turn up. People have days off."
 ellie.n: Not Pam.
? "Do you still have her envelope?"
 ellie.n: In the safe. With the float and halmeoni. Nobody's touching it.
 [fx ellie:2]
ellie.n: Text me when you get there. Not a proper text. Just a dot. So I know the train didn't fall off the rails.
? "I'll send you a croissant emoji."
 [fx ellie:5]
 ellie.h: There isn't one! There's a croissant. It's not the same. It's a supermarket croissant.
? "I'll text you a proper text."
 [fx ellie:4]
 ellie.s: Oh. Okay. Good. That's fine as well.
~ She pushes the bag across the counter and doesn't let go of it straight away, so for a second you're both holding it.
ellie.n: Have the best week. Learn things. Don't get arrested.
[sum Monday. Pam didn't come into Proof, for the first time in three years. Ellie kept her table and gave you a cinnamon knot for the train.]
`;
SC.d1_leave=`
[hide]
~ The bell goes over the door, and Linden Street is bright and cold and smells of bread and diesel.
* A week. You've never been away from here for a week.
[bg station]
`;
SC.d1_concourse=`
[bg station]
[hide]
[cut pan station]
~ Central Station: an iron roof like a ribcage, a departures board that clacks, two hundred people walking fast and not touching.
~ Your train is the 16:12 to the Conference Quarter, Platform 4. You have forty minutes and a cinnamon knot.
~ Somebody on the concourse is playing the violin, and the tune does something to the back of your neck. It's not sad, exactly. It's the shape of something sad, with the sadness taken out and kept for later.
[unlock map]
`;
SC.d1_pia=`
[bg station]
~ She's young, early twenties, in a beanie and a long scarf, a violin case open at her feet with a few coins and a laminated sign: REQUESTS £2 · NOT THAT ONE.
~ She finishes the tune, and the station's noise comes back in.
pia.n: You've stood there for the whole thing. Usually people stop for eight bars and feel bad about it.
[meet pia]
? "What was that? I've never heard it."
 pia.h: You wouldn't have. Nobody's recorded it. It's called "Lacewing".
 [flag heard_lacewing]
? Drop a fiver in the case
 [fx pia:4 money:-5]
 pia.s: That's a request's worth and two more. Do you want one?
? "Is that one of yours?"
 pia.n: No. I wish. It's called "Lacewing". Nobody's recorded it.
 [flag heard_lacewing]
pia.n: There's a lady who comes through every Thursday. Moth brooch, cardigan. She gave me fifty quid the first time to learn it, hummed it at me twice until I'd got it down on paper. Twenty every Thursday since, to hear it once.
pia.o: She stands there with her eyes shut. Then she says "thank you, love" and catches the 14:20. Never anything else. That's my best regular.
* A moth brooch. A cardigan. A woman who sits in the same place every morning and asks for the same thing.
? "Do you know who wrote it?"
 pia.n: She said a girl who used to busk here. Before my time. I asked what happened to her and she said "she stopped coming in."
? "I think I'm meeting her tonight."
 pia.s: The moth lady? Tell her the E string snapped on Thursday and I played it on three. She'll like that.
 [flag pia_msg]
pia.n: Your train's going to go without you. Platform 4. They never wait.
[sum At Central Station, a busker called Pia played a tune called "Lacewing". A woman with a moth brooch pays her every Thursday to hear it.]
`;
SC.d1_board=`
[bg carriage]
[hide]
[call trainSeat('astrid')]
~ Coach B is full of hoodies. Everyone is pretending not to look at everyone else's laptop stickers.
`;
SC.d1_train=`
[bg carriage]
~ The table seat has a woman in round glasses and a navy cardigan with tiny stars embroidered on it. There's a radio on the table in front of her the size of a paperback, its antenna taped to the window with masking tape.
astrid.n: You can sit. The antenna doesn't bite. It listens.
[meet astrid]
astrid.h: Astrid. I'm going to the same place you are, I think. You have the face.
> The face?
astrid.n: People going to their first one look like they're going to an exam they didn't revise for.
? "What are you listening to?"
 astrid.h: Everything. Planes. Ships. Weather balloons. Satellites, mostly. They talk all the time and nobody listens.
 astrid.n: There's one going over now. A weather satellite, very old. It sends a picture of the clouds to anyone who asks, for free, and has done since 1998. I think that's the kindest thing in the sky.
 [fx astrid:5]
? "Is that legal?"
 astrid.o: Listening is legal. Hearing is complicated.
 [fx astrid:3 skill:1]
? "Can I listen?"
 [fx astrid:6]
 ~ She hands you one side of her headphones without a word. Static, and under the static a rhythm, like someone knocking politely on a door a long way away.
 astrid.h: That's a ship. Off the coast. Telling everyone where it is. Very honest, ships.
astrid.n: I'll be on the roof of the con centre every night with the big antenna. If you can't sleep. A lot of people can't sleep, the first year.
[flag astrid_roof]
~ Outside, the fields go by in patches, and then terraces, and then the city coming up out of the ground in concrete.
[hold astrid off]
[bg plaza]
[sum On the train, a woman called Astrid let you listen to a ship off the coast. She'll be on the con roof every night with her antenna.]
`;
SC.d1_doors=`
[bg plaza]
[hide]
[cut pan plaza]
~ The Conference Quarter: a plaza of wet stone, a hotel tower with HALCYON in red neon on the top, and across a lane, the convention centre, all glass, the CTRL+ALT+CON banner three storeys tall.
~ Four thousand people. Lanyards. Rucksacks. Someone with a soldering iron in a holster. Someone else in full plate armour asking a volunteer where the lift is.
~ On the banner under the logo: TWENTY YEARS · BE EXCELLENT TO EACH OTHER. And under that, smaller, a moth.
`;
SC.d1_badge=`
[bg con]
~ Registration is a wall of tables and a volunteer with a lanyard the width of a seatbelt.
"Volunteer": Name? Or handle. Or nothing. You can write "nothing" if you want. People do.
~ She hands you a blank badge: a little circuit board with a blue LED, a coin cell and a space to write on in marker.
? Write {h}
 [fx clout:2]
 ~ {h}, in capitals. The LED blinks as if it's pleased.
? Write nothing
 [fx skill:2 foot:-1]
 ~ The volunteer nods with approval. "Good. You'd be amazed."
? Write your real name
 [fx foot:2]
 ~ The volunteer's eyebrows go up and stay up.
[flag d1_badge]
dave.h: Yo! First con? Same. I'm Dave. I'm volunteering. In Con Ops. Basically I run the place.
~ A big man in a green hoodie and sunglasses, indoors, holding a stress ball with a QR code printed on it.
dave.n: I don't run the place. I move chairs. But I move them for Owen Pryce, who's deputy chair, so. Proximity.
? "Nice to meet you, Dave."
 [fx clout:1]
 [flag dave_kind]
 dave.h: See, that's what I keep saying. People are nice. People are mostly nice.
? "Why are you wearing sunglasses indoors?"
 dave.o: Opsec, bro.
 * Nobody has ever been less findable than Dave thinks he is.
? Squeeze the stress ball
 [flag dave_kind]
 dave.s: Don't scan it! I mean you can. It goes to my LinkedIn.
[unlock notes]
[unlock money]
`;
SC.d1_ceremony=`
[bg stage]
[hide]
[cut hallA_crane marge owen victor]
~ Hall A: four thousand seats on raked stands, an LED wall the size of a house, and a lectern that looks very small.
~ The lights go down. A woman of about sixty walks out in a purple con hoodie, holding a megaphone she doesn't need, because the room has already gone quiet for her.
marge.h: Twenty years, you lot. Twenty years!
~ The hall makes a noise like a stadium.
marge.n: I'm Marge. I'm the chair. I've been the chair since there were forty of us in a basement under that hotel over there, with one projector and a crate of warm lager, and every year I swear it's the last and every year you lot come back.
marge.n: Couple of people you need to know. Owen Pryce, deputy chair, runs Con Ops, which means if anything goes wrong it's his fault.
~ A man in a brown cardigan with a beard and a clipboard waves, too quickly, and laughs at a joke nobody's made.
owen.h: Hi. Hi, all. Badge problems, Con Ops, Level 2. Please be nice to the volunteers.
marge.n: And our headline sponsor, who was in that basement with us, God help him: Victor Hale.
[sfx applause]
~ A tall silver-haired man in a navy suit lifts one hand, palm out, the way people do on stage when they've practised being surprised by applause.
victor.n: Twenty years ago I was a kid with a laptop and a big mouth. Now I'm a man with a laptop and a big mouth. Thank you for having me back. Lumen is very proud.
marge.n: There's one more of us. She never comes up. She's somewhere at the back, refusing.
~ A spotlight swings across the stands, over the faces, up and up, and stops on a woman in a sage cardigan in the very last row, holding a paper cup of tea. She raises it. The hall cheers.
* It's her. The corner table at Proof. Six o'clock every morning for three years.
marge.h: Pam Teague, everybody. She makes the stickers. And she makes the tea, if you ask nicely.
~ The spotlight moves on. Pam has already turned her face away from it.
marge.n: Last thing. For the twentieth: the booth's back. Ring South, by the courtyard. Tell the Moth. Same rules as ever. Nobody listens but the Moth, and the Moth never writes it down.
~ The hall laughs, warmly, the way you laugh at a family joke.
marge.n: Be excellent to each other. And for Christ's sake, drink some water.
[cut off]
[flag d1_open]
[sum The opening ceremony. Marge, the chair; Owen Pryce, her deputy; Victor Hale, of Lumen, the sponsor. And at the back, refusing the spotlight: Pam. The booth is back, Marge said. "The Moth never writes it down."]
`;
SC.d1_checkin=`
[bg lobby]
~ The Halcyon's lobby: marble, brass, a chandelier like a frozen explosion, and a receptionist who has clearly checked in four hundred hackers today and kept her smile through all of them.
"Receptionist": Thirteenth floor. Room 1337. Someone at the con booked those numbers specially, years ago. Everyone wants them.
"Receptionist": Lifts are behind you. The bar opens at seven. Please don't plug anything into the televisions. Someone did. They still only play one film.
[flag d1_checkin]
`;
SC.d1_room=`
[bg hotel]
[hide]
~ Room 1337. Two beds pushed together, a minibar with a padlock on it, and a window that looks straight across the lane at the con centre's glass roof.
~ The 13th floor is quiet. Down the corridor there's a party in 1336 that started before you got here and will finish after you leave.
~ Above you, through the ceiling, something hums. A plant room. The roof.
* Linda: don't go up on the roof. You look at the ceiling. The ceiling hums.
[wake room1337]
[unlock room]
[unlock time]
[flag d1_room]
[text ellie arrived]
[sum Room 1337, on the 13th floor, right under the roof.]
`;
SC.d1_bar=`
[bg bar]
[cut pan bar]
~ The Hotel Bar at 21:40: dark wood, low lamps, two hundred people with lanyards, and the Day 1 social at the volume of a waterfall.
~ The bartender has a ginger bun held up with a pencil, freckles, and a sketchbook open beside the till that she draws in between orders, without looking down.
bea.n: What can I get you? Before you say it, we've run out of Club-Mate. There was nearly a riot.
[meet bea]
? "Whatever you'd drink."
 [fx bea:5]
 bea.h: Nobody's asked me that in six years. You'll get a pint of the cheap one and a packet of crisps, and you'll like it.
? "Something that makes me look like I belong here."
 [fx bea:2 clout:2]
 bea.o: A lanyard and a sense of dread. Free. Here's a lemonade.
? "A tea. If that's allowed."
 [fx bea:4]
 bea.s: Tea. At a hacker social. You're either a narc or you're the best person in here.
* Narc. You don't know yet why the word will stay with you.
bea.n: Corner table's waiting for you, by the way. The lady in the cardigan. She said someone would come in looking nervous and asked for tea, and to send them over.
[cut off]
`;
SC.d1_pam=`
[bg bar]
~ Pam has the corner table, the one with its back to the wall and a view of the door. A pot of tea, two cups, and her phone face down at the far end of the table, as far from her as the table goes.
pam.h: You came. Sit. Not there. There. Back to the room. Good.
[sfx pour]
~ You sit. She pours: milk first, one sugar. That's how you take it. You've never told her.
pam.n: Phone?
? Show her it's switched off, then put it away
 [fx skill:2]
 pam.h: Good. Most people hold it like a hand.
?(f('burner')) Put the old phone on the table, face up
 [fx skill:3]
 pam.s: Oh. You brought a spare. Look at you. I was going to have to teach you that.
? "It's in my pocket. It's fine."
 pam.o: It isn't fine. But it's honest. We'll work on it.
pam.n: I'm Pam Teague. I'm fifty-four. I've been to every one of these since the first, and for nineteen years I've sat in a cupboard on the far side of a wall and listened to people tell a telephone the worst thing they ever did.
pam.n: I'm the Moth.
* There are threads about who the Moth is. A famous hacker, a retired spy, an AI, a collective. Nobody has ever said "a woman in a cardigan who lets her tea go cold".
? "You're the Moth."
 pam.h: I know. It's very disappointing for everyone.
? "Why are you telling me?"
 pam.n: Because on Sunday everybody's going to know, and I wanted one person to hear it from me first.
? "Prove it."
 [fx skill:2]
 pam.h: Ha. Source. Good. You're learning.
 pam.n: Gary from your work has a cousin. Christmas cake. A lay-by on the A34. Twenty fourteen.
 * Gary told you that two weeks ago, by the printer. Pam heard it twelve years ago through a wall.
pam.n: I'm dying, love. Pancreas. They give me until the autumn, and they're usually generous.
~ She says it in the same voice she used for the weather.
? "I'm sorry."
 pam.h: Don't be. I've had a long time to be sorry. I've nearly finished.
? Say nothing. Pour her more tea
 pam.h: Thank you. See. That's better than sorry.
pam.n: On Sunday at four I'm going to tell everyone something that happened here. Not here, here. Under here. Twenty years ago, at the first one. Something we did. The people you saw on that stage tonight, me, and one who wasn't there.
pam.n: I've written it down. I've recorded it. It goes out on Sunday whether I'm brave enough or not, because I set it up so it doesn't need me to be brave.
pam.n: But there's more on there than me. A great deal more. And I can't decide about the rest of it. I've listened to it all too many times. I can't hear it straight any more.
~ She takes something from her cardigan pocket and sets it down between the cups. A black circuit board, a white moth printed across it, wings open.
* The same as Linda's.
pam.n: This is mine. There are seven. Any four of them together make a key, and the key opens a box, and whoever opens the box decides what happens on Sunday. Stop it. Change it. Let it all go.
pam.n: I want you to have mine.
? "Why me? You don't know me."
 pam.n: I know you better than you'd like. That's rather the point.
 pam.h: You're the one person in this building nobody's got anything on. You've never been here. You've never told the booth a thing. You didn't invent a source when you didn't have one. And Ellie says you can't even lie about who had the last biscuit.
? "What's in the box, Pam?"
 pam.n: Everything anyone ever told the Moth.
 * Nineteen years of a booth. You start doing the arithmetic and stop.
? Push it back across the table
 pam.n: I'll leave it there, then. It's a public table. Anyone could pick it up.
 ~ She drinks her tea. After a minute you pick it up, mostly so nobody else will, and she nods as if that settles it.
[call giveKey('pam','me')]
[flag pam_said_seven]
pam.n: Keep it on you. Don't let anyone hold it. Not someone nice. Not someone official. Not someone you love. Especially not someone you love. That's how they get you.
pam.a: I mean it. If anyone asks you for it, that's how you'll know.
pam.n: One more thing, and then I'll let you go and enjoy your con. It's a tradition.
pam.n: What's the worst thing you've ever done?
~ She asks it lightly, like asking for the salt, and then drinks her tea and waits. She's had nineteen years of practice at waiting.
? Tell her the truth
 ~ You tell her. Out loud it's smaller than it's been in your head for years, and she listens to the end without moving.
 pam.n: Thank you. I'll keep that.
 [flag confessed]
 [ach confess]
 * She will, too. You can tell from how she says it.
? Lie. Tell her something that sounds bad and isn't
 pam.o: Hm. That's a story, not a secret. Never mind. It's a good instinct, lying to me. Keep it.
 [flag lied_pam]
? "I'm not playing."
 pam.h: Good. Nobody should. I spent nineteen years hoping someone would say that to me.
 [flag refused_pam]
pam.n: Right. I've a dinner. The founders. First time we've all sat at one table since... since. I'm going to tell them what I've told you, and they'll be very upset, and then I'm going to go and play a video game, because I always do.
pam.n: Tomorrow. Midnight. The booth. I'll tell you the rest, and you can tell me to get lost if you like. Will you come?
? "I'll be there."
 pam.h: Good.
? "Do I have a choice?"
 pam.h: Always. That's the whole thing. That's all of it.
?(f('pia_msg')) "Pia says to tell you her E string snapped on Thursday and she played it on three."
 pam.d: On three strings. Did she.
 ~ For a moment Pam looks at the tablecloth and doesn't say anything at all.
 pam.h: Tell her thank you, love. Tell her I'll be there Thursday.
 [flag pam_pia]
~ She stands, puts on her coat, and for a second rests her hand flat on top of your head. Her palm is very cold.
pam.n: Midnight. Don't be late. And {h}? Don't go up on the roof.
~ Then she's gone between the tables, small and grey and slow, the moth brooch catching the light once at the door.
~ Through the glass wall between the bar and the Grill you can see a table laid for five. Marge. Owen. Victor Hale. Pam takes the fourth chair. The fifth stays empty all evening.
[clue chair]
* Five places, four people. "It's time, Lin. Sunday the 24th."
~ Owen is the first to stand up. He goes out through the far door without his coat. He comes back ten minutes later and his face is the colour of the tablecloth.
[unlock hang]
[sum At the bar, Pam told you she's the Moth, that she's dying, and that on Sunday at four something about the first con goes out. She gave you her moth badge: one of seven; four make a key. "Midnight tomorrow. The booth." Then she sat down to dinner with the founders. One chair stayed empty.]
`;
/* a text Ellie sends when you arrive */
TEXTQ.arrived={t:'Well?? Did the train fall off the rails?? Is it full of hackers?? Have you been hacked??',replies:[
 {t:'Train fine. Full of hackers. Not hacked yet. Room 1337.',fx:{ellie:3,foot:1},a:'1337!! That\'s the leet one! Even I know that one. Don\'t tell anyone else your room number though, I\'m not stupid.'},
 {t:'Here safe. Thank you for the knot. Ate it before the train left the station.',fx:{ellie:5},a:'Of course you did. Next time I\'ll make two. One for the platform.'},
 {t:'🥐',fx:{ellie:4},a:'That\'s a supermarket croissant and you know it. I\'ll allow it. Have a nice time. x'}]};
