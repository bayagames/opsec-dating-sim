/* ============ PROLOGUE: Read Receipt. A Friday, two weeks before the con ============
   Morning in the flat, breakfast at Proof (and the woman with the moth brooch in the corner), a day at Brindle & Co,
   Linda's parcel, Ellie at the door with Pam's envelope, and at 3:04 AM, packet_pam. The frame is moth.log: a few
   terse lines all day of someone writing down your Friday, which the player sees and you don't. It's Pam's. */
SC.p_wake=`
[chapter 0]
[bg flat]
[hide]
[wake flat]
sms moth.log: 07:12:04 · alarm dismissed (third attempt) · awake
sms moth.log: 07:12:10 · phone unlocked · Linden St, Flat 1A
~ You don't see any of that. You weren't meant to.
~ Friday. Flat 1A, over Proof bakery on Linden Street. Two weeks to the day before CTRL+ALT+CON.
~ Your alarm is the noise of a dial-up modem connecting. You picked it because it's the one sound you can't sleep through, and because part of you thinks of waking up as logging on.
~ Three monitors glow on the desk. The left one still has a thread you started at three in the morning, fourteen months ago:
~ "honestly most firewalls are a joke if you know what you're doing"
~ Fourteen upvotes. One reply, from someone called packet_pam: "source?"
* You never answered. You didn't have one. You still look at it some mornings, the way you press a bruise to see if it's still there.
* Online you're {h}. You've had the handle since you were fourteen. Offline you're the IT helpdesk at Brindle & Co Insurance, which means you reset passwords and tell people, kindly, that the printer is not haunted.
~ The middle monitor has an email you've opened eleven times.
~ "CTRL+ALT+CON 20 · Your ticket is confirmed. Seven days of talks, villages and the longest-running Capture the Flag in the country. Badge pickup Monday 14th, 18:00, Halcyon Convention Centre. Twenty years. Be excellent to each other."
~ Under it, in smaller type: "Tell the Moth returns for the twentieth. Bring your worst."
* Everyone online knows about the booth. You've never been anywhere near it. You have, more than once, lain awake working out what you'd say.
? Post the ticket on the forum
 ~ "see you all at CTRL+ALT+CON 20 😎 staying at the Halcyon". You attach a photo of the ticket, barcode and all, and post it before your judgement has its shoes on.
 [fx clout:3 foot:3]
 [flag posted_ticket]
 ~ Thirty seconds later: "see u there king".
 sms moth.log: 07:14:51 · posted: ticket, barcode, hotel · copied
? Close the laptop. It's a work day
 [fx skill:2]
 ~ The forum has waited fourteen months for you to say something true. It can wait till tonight.
 sms moth.log: 07:14:51 · nothing posted · good
[unlock move]
~ Up through the floorboards: cinnamon. Ellie's been at it since four.
[sum A Friday, two weeks before the con. Fourteen upvotes, and packet_pam's "source?", fourteen months unanswered.]
`;
SC.p_bakery=`
[bg bakery]
~ Proof is small enough that three customers make a queue and four make a fire hazard. The radio's on low. The coffee machine hisses like a cat with views.
ellie.h: Morning, upstairs. The usual?
[meet ellie]
~ Ellie Park: owner, head baker, only baker. There's flour on her cheek in more or less the same place every day, as if she's been signed.
[unlock aff]
ellie.s: One cinnamon knot and a flat white you could stand a spoon in. I've been practising saying it the way you'd say it. "Flat white. Strong. Ship it."
? "That's not how I say it."
 [fx ellie:3]
 ellie.o: It's exactly how you say it. You said "ship it" about toast.
? "Perfect. Ship it."
 [fx ellie:5]
 ellie.h: See? Fluent. Next week I'm doing "have you tried turning it off and on again".
? "You've been rehearsing me?"
 [fx ellie:4]
 ellie.b: No. A bit. It's a slow morning. Shut up.
~ She bags the knot and draws a tiny croissant on the bag in biro. She draws one on every bag. Nobody asked her to and nobody has asked her to stop.
~ In the corner, at the little table by the window, a woman of about fifty-five is reading a newspaper beside a pot of tea she's let go cold. Grey bob, round glasses, a sage cardigan, and on the cardigan a brooch: a silver moth, wings open.
ellie.n: That's Pam. Six o'clock every morning for three years. Tea, no sugar, never eats a thing. She asks about you.
? "She asks about me?"
 ellie.s: Every week or so. "How's your upstairs? Still up at three in the morning?" I said I don't know what you do at three in the morning. I said I don't want to know.
? "Why would she ask about me?"
 ellie.o: Either she's lonely or she's a spy. I've got two theories and I'm sticking with both.
~ The woman folds her paper and looks straight at you, as if she's been waiting for you to look first.
pam.n: You're the one who never answers.
* Something happens to your face.
pam.h: Ellie says you're up at three. I'm up at three. It's a good time. Nobody's watching.
? "Sorry, have we met?"
 pam.n: Not properly. Not yet.
? "Somebody's always watching at three. That's the point of three."
 [fx skill:2]
 pam.h: Oh, that's good. Hold on to that.
 [flag pam_liked]
? Smile, say nothing, take your coffee
 pam.o: Quite right. Never talk to strange women in bakeries.
~ She leaves exact change under the saucer and goes out into Linden Street without looking back. The bell over the door rings, and settles.
ellie.b: Okay. That was weird. That was weird, wasn't it? She's never spoken to anybody.
ellie.n: Different weird thing. The card reader keeps saying "update required" and I don't trust it. It's got a tone.
? "Only update from the app. Never from a link someone sends you."
 [fx ellie:5 skill:2]
 ellie.h: Look at you. Useful before nine.
? "Turn it off and on again."
 [fx ellie:3]
 ~ She does. It updates. She looks at you as though you've brought a pigeon back from the dead.
[sum Breakfast at Proof. Pam, the woman with the moth brooch who's sat in the corner every morning for three years, spoke to you for the first time: "You're the one who never answers."]
`;
SC.p_door=`
[hide]
~ Linden Street at half seven: Mr Demir rolling up the barber's shutter, a van unloading flour, a pigeon taking a croissant flake apart with real violence.
sms moth.log: 07:41:22 · left home · on foot · usual route
[bg office]
~ Forty minutes later the lift opens on the third floor of the Brindle & Co tower, and your day turns into other people's problems.
`;
SC.p_office=`
[hide]
~ Brindle & Co Insurance, third floor. Grey carpet, grey desks, and a poster of a rowing eight above the word TEAMWORK, older than anybody in the room.
~ The IT helpdesk is you, a stapler, and the Accounts printer, which has hated you since the day you met.
linda.n: {h}. Good. Half of Claims got the same email at nine, and Claims will click anything that promises a refund. Clear the queue before somebody buys something.
[meet linda]
~ Linda Ashworth, Head of Operations. Glasses on a chain, a voice that's never been raised in your hearing and has never needed to be. She runs forty people, a budget, and a document called "Things {h} Has Fixed That Were Not Broken".
linda.o: Then come and see me. Something came in the post and I want an opinion from someone who'll tell me if I'm being paranoid.
* Linda doesn't do paranoid. Linda does spreadsheets.
[sum A day at Brindle & Co. Linda wanted an opinion on something that had come in the post.]
`;
SC.p_queue=`
[hide]
~ Forty-seven tickets. Thirty-one of them say URGENT!!! and all thirty-one arrived in the same minute.
* Thirty-one people don't panic at 09:02 by coincidence. One person makes thirty-one people panic at 09:02.
[unlock skill]
[game phish pool=3,10,4,8,11 title="Helpdesk queue" noexp=1 res=pQueueRes]
if f('office_good')
 linda.h: Every one. You're wasted on us. Don't repeat that, they'll want to pay you.
 [fx skill:4]
else
 linda.a: Gary's already clicked the gift card one. Gary has bought eleven gift cards. He doesn't know who for. He seems happy.
~ Across the office, Gary from Accounts is waving at you with both arms, like a man landing a plane.
`;
SC.p_gary=`
[hide]
gary.h: Mate. Mate. Is it true you're going to a hacker thing? Linda says you're going to a hacker thing.
~ Gary Pugh, Accounts. Thirty-four. Owns a jet ski, lives two hours from the sea. Today's T-shirt says I PAUSED MY GAME TO BE HERE.
[unlock clout]
? "Yeah. I could take this building offline from my phone."
 [fx clout:6]
 gary.o: No way. Don't, though. My fantasy league's on it.
? "I'm going to learn things. I read a lot."
 [fx skill:2]
 gary.h: Respect. Can you un-buy eleven gift cards? Asking for me.
? "It's a conference. It's mostly talks."
 [fx skill:1]
 gary.s: Talks. Right. "Talks."
 ~ He winks so hard his whole face gets involved.
gary.n: My cousin went once. He said there's a booth where you tell a phone your worst secret and nobody ever finds out. He told it he once ate a whole Christmas cake in a lay-by.
gary.h: Then he told everyone at Christmas. So. The weak link there was my cousin.
gary.n: Anyway, Linda's had a parcel. She's been looking at it for an hour like it's a dead bird. You'd better go.
`;
SC.p_parcel=`
[bg lindaoffice]
[hide]
~ Linda's office is the only room on the floor with a door that shuts and a plant that's alive. She's at the window. On the desk: a padded envelope, opened neatly along the seam, and what came out of it.
~ A circuit board the size of a playing card, matte black, with a white moth printed across it, wings open. A small chip in the middle. A clip on the back for a lanyard.
~ And a card, blue ink, a careful hand: "It's time, Lin. Sunday the 24th. P."
linda.n: Shut the door.
linda.n: You're the IT person. What is that?
? Pick it up and look at it properly
 [fx skill:3 linda:3]
 ~ Under the moth, a secure element, the kind they put in bank cards. A coin cell. An antenna trace round the edge. No screen, no buttons. On the back, very small, someone has signed the board: tm.
 > It's a con badge. A custom one. The chip's for keeping something. A key, maybe. Something somebody wants kept safe.
 linda.o: A key.
 [flag parcel_looked]
? "It's a con badge. CTRL+ALT+CON does fancy ones."
 linda.o: Does it.
[clue lindapin]
~ She takes it back and puts it in the inside pocket of her blazer, and does the button up over it.
linda.n: That conference of yours. Do they still do the booth? With the telephone.
> Tell the Moth? It's famous. People queue for an hour.
linda.n: People queue for an hour.
~ She says it flatly, like something she's had to say to a lot of people this month.
? "Linda, have you been to CTRL+ALT+CON?"
 linda.a: I've been to a great many conferences, {h}. They blur. Like motorways.
 * That isn't a no. Linda answers questions. It's the main thing about her.
? "Who's P?"
 linda.n: Somebody I've owed a phone call for about twenty years.
? Say nothing. If she wants to tell you, she will
 [fx linda:4]
 linda.n: Thank you.
 * You're not sure what for.
linda.n: Do me a favour while you're there. Don't go up on the roof.
> The roof?
linda.o: Of the hotel. It isn't safe. Never was. Go home, {h}. Two weeks and you're free.
[sum Linda had a parcel: a black badge with a white moth on it, and a card. "It's time, Lin. Sunday the 24th. P." She asked if they still do the booth, and told you not to go up on the roof.]
`;
SC.p_lift=`
[hide]
~ The lift says GOING DOWN. So does the sun.
sms moth.log: 17:06:40 · left work · 7h 51m at desk · Lin kept the door shut all afternoon
[bg flat]
`;
SC.p_home=`
[bg flat]
[hide]
~ Evening. You eat something that didn't come in a box and then, to be fair to the box, something that did.
[sfx knock]
~ At nine there's a knock: two short, one long. Ellie's knock. She's the only person who knocks at all.
ellie.h: I've got bread that won't sell and a problem that isn't a problem, and I've decided you're the person for both.
~ She's out of the apron and into a jumper with a hole in the cuff she's put her thumb through. She sits on the arm of your sofa as if it's her sofa. By now it partly is.
ellie.n: Problem first. My Wi-Fi password's on the chalkboard behind the counter. People ask, I point. Somebody said that's bad.
? "It's bad. Let me set up a guest network."
 [fx ellie:6 skill:3]
 ~ Ten minutes on her phone: a new network called PROOF-GUEST, a password that changes every week, and the old one wiped off the chalkboard. She watches as if you're doing a card trick.
 ellie.h: That's it? I thought there'd be green numbers falling down the screen.
 [flag ellie_wifi]
? "It's fine. Who's going to hack a bakery?"
 [fx ellie:2]
 ellie.o: That's what I said! Then someone on the news hacked a toaster. I've got four ovens.
~ She takes a bread bag out of her tote. Then, more carefully, an envelope. Cream, heavy, sealed. On the front, in blue ink, in the hand you saw on Linda's desk six hours ago: "For upstairs. If I ever stop coming in."
ellie.n: Pam gave me this. This morning, after you'd gone. She said, "Keep it somewhere safe and give it to your upstairs if I ever stop coming in." Then she paid for a month of teas. In advance.
ellie.b: That's a strange thing to say to a baker, isn't it? People stop coming in all the time. They move. They go gluten-free.
? "Can I open it?"
 ellie.a: No! She said if she stops coming in. She hasn't. She always comes in. It's going in the safe.
? "Put it in your safe. Don't tell anyone you've got it."
 [fx ellie:4 skill:2]
 ellie.n: That's what I was going to do. I have got a safe. It's mostly got the float in it and a photo of my halmeoni.
[flag ellie_envelope]
ellie.n: She said one other strange thing. Not today. Ages ago. It was raining and nobody was in, and she said, "I let a girl fall once."
ellie.d: I thought she meant, like, a friend. Let her down. I made her a hot chocolate. I didn't know what else to do.
* Linda: don't go up on the roof.
~ Ellie stays another hour. You watch half a film about a heist that would never work. At one point her head is on your shoulder and neither of you says anything about it. At one point it isn't.
ellie.h: Night, upstairs. Don't stay up till three.
[sum Ellie brought up bread and an envelope Pam had left with her: "For upstairs. If I ever stop coming in." It went in her safe. Once, Pam told her, "I let a girl fall once."]
`;
SC.p_night=`
[bg flat]
[hide]
~ 03:04. You're awake, because you're always awake at three. The forum's quiet. Down in the square a fox is screaming as though it's been wronged.
~ Then a notification you haven't had in fourteen months.
sms packet_pam: You never answered me.
sms packet_pam: Fourteen months ago I asked you for a source. You didn't make one up. Do you know how rare that is?
sms packet_pam: So I'm going to give you one instead.
sms packet_pam: CTRL+ALT+CON. Monday night, 21:40, the hotel bar. Don't post about it. Don't bring your phone to the table.
sms packet_pam: And {h}: you post from a Wi-Fi network called PROOF-UPSTAIRS. Anyone who walks past the bakery can see it. That's how I knew it was you. Change it, love.
[unlock phone]
* You look at the router. The router looks back.
? "Who is this?"
 sms packet_pam: You know who this is. You saw me this morning.
 [flag replied_pam]
? "Okay. I'll be there."
 [fx skill:2]
 sms packet_pam: Good.
 [flag replied_pam]
? Don't answer. Not again
 ~ You put the phone face down. It lies on the desk like a held breath.
 sms packet_pam: That's all right. You'll come.
~ You rename the network. It takes a minute. It should have taken a minute three years ago.
[fx foot:-2]
sms moth.log: 03:11:09 · network renamed · good
sms moth.log: 03:11:30 · decision: yes. last entry on {h}. I'm sorry for what comes next. · p
~ You don't see that either.
[sum At 3:04 AM packet_pam messaged you after fourteen months: Monday night, 21:40, the hotel bar. She knew you by your Wi-Fi's name. It was Pam.]
`;
function pQueueRes(ok,n){if(ok>=4)S.f.office_good=1}
/* going to sleep: one line, a different one each night (Day 1 has its own: it's the night Pam dies) */
SC.sleep=`
[hide]
if day()===0
 ~ Two weeks. You fall asleep thinking about a woman in a sage cardigan, and wake up thinking about Monday.
elif day()===2
 ~ You lie in the dark with the phone on your chest. Her voice is still in your ear. It doesn't leave.
elif day()===3
 [sfx thud]
 ~ Somewhere below you a door bangs, and you're up on one elbow before you know why. Just a door. Just a hotel.
elif day()===4
 ~ You sleep with the moth badge in your fist. In the morning there's a white moth printed on your palm.
elif day()===5
 ~ You don't sleep so much as stop being awake for a while.
elif day()===6
 ~ Tomorrow at four. You count the keys again in the dark, by feel.
else
 ~ Lights out.
`;
SC.sleep1=`
[hide]
~ The bed in 1337 is enormous and smells of somebody else's washing powder. You lie on top of it in your clothes, with Pam's badge on your chest, and the hotel ticks and hums around you.
if S.alibi
 ~ At 01:12 you're not on your own. You'll be glad of that later, and you'll hate that you're glad.
else
 ~ At 01:12 you're asleep. Somewhere above you something happens that you'll spend the rest of the week trying to hear.
`;
