/* ============ DAY 5, FRIDAY: Proof ============
   The train home with Linda (her part of 2006). Proof and the flat; Ellie asks you to stay (Proof). Part Three on
   your phone: "there were two of us". The frame: a badge log puts you on the stairs at 01:10. ⚑ C: turn yourself
   in, run, or clear your name. Victor's offer at the Grill. ⚑ D: take it, pretend, refuse. */
SC.d5_lobby=`
[bg lobby]
~ 07:50. Linda is in the lobby with her coat over her arm and two coffees, one of which she hands you without asking.
linda.n: I heard about your flat. The police rang the emergency contact on your HR file, which is me, which I've never once regretted until six o'clock this morning.
linda.n: I'm coming with you.
? "You don't have to."
 linda.o: I know. That's never stopped me doing anything.
? "Why?"
 linda.n: Because I'm still your manager. And because it's my fault. Not the burglary. The rest of it. Come on, the 08:22 won't wait. They never do.
? "Thank you."
 [fx linda:5]
 linda.n: Don't thank me yet. You'll have heard what I've got to tell you by the time we get there.
`;
SC.d5_board=`
[bg carriage]
[hide]
[call trainSeat('linda')]
~ Coach B is nearly empty. Friday morning, going the wrong way.
`;
SC.d5_ride=`
[bg carriage]
~ Linda has the window seat with her back to the engine. She's taken her glasses off the chain and is holding them in both hands, which you've never seen her do.
linda.n: I'll tell you what I know, and you'll find I know less than you'd hope and more than I should.
linda.n: I was in the bar that night. The basement bar. Thirty-four, blue hair, a handle and a pint. When the projector came on I was laughing at something Marge had said.
linda.n: I didn't say the word. I want that on the record. I didn't say it. I didn't stop it either. Forty people, and I was one of the ones who looked at their shoes.
linda.d: I went outside for some air. Isn't that funny. For some air. The ambulance came while I was in the lane.
linda.n: At half past two Marge sat us all down in the back room and told us what we'd seen. She was very calm. She was very kind. By the time the police came, we'd seen it.
[clue lindasilence]
linda.n: A month later I left. Insurance. I assess risk for a living, {h}. It's the only thing I'm qualified for: knowing what things cost.
~ The train goes into a tunnel and comes out of it, and she still hasn't put her glasses back on.
if aff('linda')>=20||scn('linda')>=2
 linda.n: There's something else. Something I've never said. Not on a train. Ask me again somewhere I can stand up and walk away.
 ~ She opens her bag, takes out the black moth badge, holds it for a moment as though it might be hot, and puts it on the table between you.
 linda.n: Take it. I can't be trusted with a decision. I proved that twenty years ago in a basement.
 ? Take it
  [call giveKey('linda','me')]
  [fx linda:6]
  linda.n: Thank you. Don't tell me what you do with it. I'd only have an opinion.
 ? "Keep it. You might need to decide something yourself, for once."
  [fx linda:10]
  [flag linda_keeps]
  linda.d: That's an unkind thing to say to a woman on a train.
  linda.n: It's also correct. Damn you.
else
 linda.n: That's all I'll say on a train. I've said more in twenty minutes than I've said in twenty years. I'd like to look out of the window now.
[hold linda off]
[bg bakery]
[sum On the train home, Linda told you her part: she was in the basement bar in 2006, she didn't chant and didn't stop it, and at half past two Marge sat them down and told them what they'd seen.]
`;
SC.d5_proof=`
[bg bakery]
~ Linden Street looks exactly the same, which is the worst thing about it. Mr Demir's shutter, the flour van, the pigeons. Blue and white tape across the narrow door beside the bakery, the one that goes up to your flat.
~ Inside Proof, Ellie is baking. Of course she is. The trays are coming out of the oven as if it's any Friday. Her eyes are red, and her hands are completely steady.
ellie.d: Don't. If you're nice to me I'll stop, and if I stop I won't start again. Here. Coffee. Drink it.
~ Upstairs: every drawer out, every cushion opened, the rack in the box room empty, cables hanging out of the wall. They took the laptop and every drive in the flat. They left the monitors. They left the plastic plant.
~ On the bathroom mirror, written in a finger in the dust of Ellie's flour, a drawing of a moth, and nothing else written anywhere.
* They were telling you they know what you've got.
ellie.n: The police said "opportunistic". I said, "they left the telly". They wrote that down.
~ Ellie looks at Linda. Linda looks at Ellie.
ellie.s: You're Linda. From work. The one with the document.
linda.o: You're Ellie. From downstairs. The one with the croissants on the bags. I've seen them. They're very good.
~ Ellie pushes a coffee across the counter at her. Linda takes it. That seems to be that.
if f('ellie_knows')
 ellie.n: I know what it is now. You told me. I can't stop thinking about her sitting in that corner every morning knowing all of that.
ellie.n: Stay. Please. Just stay here. Let them do their Sunday. You've done enough, you've done more than enough, Pam wouldn't want...
ellie.d: I don't know what Pam would want. I didn't even know where she lived.
~ The proving cabinet hums. The street goes past the window. You could stay. You could just stay.
? Stay. Let Sunday happen without you || ⚑ This ends your week
 [fx ellie:15]
 [flag stayed_home]
 [call S.f.end='proof']
 [call goEnd()]
? "I have to go back. She gave it to me."
 [fx ellie:3]
 ellie.n: I know. I know you do. I just had to ask.
 ? "Come with me."
  [fx ellie:8]
  [flag ellie_back]
  ellie.h: Oh, thank God. I was going to come anyway. I've packed. It's behind the till.
  ellie.n: Mr Demir's nephew can do Saturday. Everything will be free. I don't care.
 ? "Keep the bakery open. I'll ring you every night."
  [fx ellie:4]
  [flag ellie_home]
  ellie.n: Every night. I'll answer at three if I have to. I'm up anyway.
[sum Back on Linden Street: your flat taken apart, your laptop and drives gone, a moth drawn in flour on the bathroom mirror. Ellie baking as though it was any Friday. She asked you to stay.]
`;
SC.d5_part3=`
[hide]
[sfx buzzall]
~ 12:00. Ellie's phone, Linda's phone, your phone, the radio behind Ellie's counter, which has somehow got hold of it, all at once.
moth: Part three. The roof.
moth: I followed her up. I told myself I was going to say sorry. I think I wanted to make sure she wasn't going to tell anybody what I'd done. I still don't know which. Twenty years, and I don't know which.
moth: It was raining. She was on the plant deck, on the side with no wall, on the phone to somebody. She said, "I'm telling them about the game. All of it. Tonight."
moth: There were two of us on that roof when she went over. I was one. The other one has never told a soul.
moth: I'm giving them until Sunday.
[clue part3]
[sfx tapestop]
~ The radio goes back to the traffic. A lorry's shed its load on the ring road.
~ Linda has put both hands flat on Ellie's counter. She's getting flour on her cuffs and she hasn't noticed.
linda.n: Two of them.
* She knows. Of course she knows. "L. knew."
[sum Part Three, at noon: Pam followed Nell up to the roof. Nell was on the phone, saying she'd tell everyone about the game. "There were two of us on that roof when she went over." The other one has until Sunday.]
`;
SC.d5_frame=`
[hide]
[sfx buzzall]
~ It starts as one notification. Then forty. Then your phone gets hot in your hand.
~ The con's channel. Every con channel. A post from the official Con Ops account, pinned:
~ "IN THE INTERESTS OF TRANSPARENCY. We have shared the following with police. We ask attendees not to speculate." Under it, {=f('late')?'a page of phone records. Pam\\'s number, and yours. Tuesday, 01:05. Six minutes':'a still from the bar camera on Monday night: you and Pam at the corner table, her hand on the badge, your hand reaching for it'}.
~ And under that, a line from the badge system's log: 01:10:44 · BADGE 2207 · 13F SERVICE STAIR.
~ Badge 2207 is yours.
if f('receipt')
 * Badge 2207 was printed on {=DAYN[S.f.late]}. You were standing there. You've got a receipt.
[flag framed]
[clue framelog]
[fx exp:30]
~ Four thousand people who are very good at finding people have started finding you. Your room number. Your forum handle. The photo of your ticket, if you posted it. Somebody has already found Proof.
"DS Hart (a voicemail)": It's Hart. You need to come and see me. Today, please. I'd much rather you came to me than I came to you. Please don't make me do this in a corridor.
[call inject('frame')]
if S.alibi
 [call alibiSays()]
* Owen. Con Ops. "In the interests of transparency."
? Go to DS Hart and tell him everything || ⚑ Changes the week
 [flag turned_in]
 if f('receipt')||S.alibi||f('sunny_logs')||clue('rawlog')||clue('mothlog')||f('dave_told')||f('told_hart')||clue('editstamp')
  [fx exp:-20]
  [flag cleared]
  [ach cleared]
  if f('receipt')
   ~ You put the receipt on the table. He reads it, and then he reads the leaked log, and then he goes back to the receipt.
   hart.s: So at ten past one on Tuesday morning this badge went up the stairs, and {=S.f.late===2?'nine hours':S.f.late===3?'a day and a half':'two and a half days'} later somebody made it.
  else
   hart.s: Hang on. So the log says the stairs, and the raw capture says your room.
  if S.alibi
   hart: And {=CH[S.alibi].name} says you were with them at ten past one. Says it quite loudly.
  if f('told_hart')
   hart: And you {=f('late')?'told me about that door on Tuesday morning, when you could have said goodnight and hung up':'walked up to me on Tuesday morning and gave me your name'}. People who've done it don't usually.
  hart.h: Go on. Go. I'm going to have a word with Con Ops about the meaning of "transparency".
  * Somewhere above you, in an office on Level 2, a man in a grey jumper is going to hear about that.
  [flag owen_knows]
 else
  [fx exp:-6]
  hart.d: I believe you. I'd like to. I've got a log that says one thing and you saying another, and a superintendent who'd like this to be a nice simple story by Monday.
  hart.a: Don't leave the Quarter. Don't go up on any roofs. And find me something better than your word.
  [flag held_word]
? Run. Through the staff corridors, out past the bins, gone || ⚑ Changes the week
 [flag wanted]
 [fx exp:10 skill:2]
 ~ You go out of the back of wherever you are and keep going, hood up, head down, the badge turned to face your chest like Marge's.
 * Every gain counts double now. Every camera is a question. Until you can prove that log's a lie, there's nowhere in the Quarter that's yours.
?(rank('skill')>=2) Prove the log's been edited. Now. In public || ⚑ Changes the week
 [game pipe n=3 hard=1 title="Pull the leak apart" res=frameRes]
 if f('frame_proved')
  [fx exp:-18 clout:6]
  [flag cleared]
  [ach cleared]
  [clue editstamp]
  ~ You post it under the Con Ops post, in reply: the leaked file's metadata. Last saved Friday, 08:14, on a machine called CONOPS-02. Four days after the night it claims to describe.
  ~ The pile-on doesn't stop. It turns round.
  [flag owen_knows]
 else
  [fx exp:8]
  ~ You get halfway, and halfway isn't proof. Somebody screenshots your attempt and calls it "a confession with extra steps".
  [flag held_word]
[sum A post from Con Ops "in the interests of transparency": you and Pam on Monday night, and a badge log putting your badge on the 13th floor service stair at 01:10. Four thousand people started looking for you.]
`;
function frameRes(ok,n){if(ok>=n-1)S.f.frame_proved=1}
/* the person you were with at 01:12 on Tuesday, standing up for you */
function alibiSays(){const g=S.alibi;if(!g||!CH[g])return[];addClue('alibi');
 const lines={ellie:S.f.late?'They were upstairs. I live under them. They were on the phone till gone ten past, and then they walked up and down till three. They walk like a wardrobe.':'They were with me. On the phone. All night. I have the call log, I\'m not an idiot.',linda:'I was their manager long before I was anybody\'s suspect. They were with me in the bar till two. I don\'t lie about timesheets.',wren:'They were with me. In the pool hut. Arguing about a podcast. Ask the camera, I know where the camera is.',bea:'They were at my bar till close and helping me stack chairs after. I\'ve got a drawing. I always have a drawing.'};
 return[L_(g,'a',lines[g]||'They were with me at ten past one. I\'ll say it to anyone. I\'m saying it to all of you.'),FX({exp:-10})]}
SC.d5_offer=`
[bg grill]
[cut pan pdining]
~ The Grill's private dining room: dark panelling, a table for twelve set for two, a man with a scar through one eyebrow standing just inside the door as though he's part of it.
~ Victor Hale stands up when you come in, which nobody important ever does.
victor.n: Thank you for coming. I gather you've had an afternoon.
? "Did you have anything to do with that?"
 victor.o: With Owen's little post? No. Owen panics. Owen has always panicked. I find it exhausting.
? Sit down and say nothing
 [fx skill:2]
 victor.h: Good. Most people fill a silence. You let it sit. That's rare. Pam would have said that.
victor.n: I'll be direct, because you'd rather I was. I know what Pam built. Her little library. Nineteen years of people's worst moments, in a box, somewhere in this building.
victor.n: I've read Part Three like everyone else. I know what's coming on Sunday. I put two words on a screen when I was thirty-two years old. I have paid for those two words every day since, and I'll pay for them on Sunday, and I'll deserve it.
victor.n: But the rest of it? The three thousand? Their affairs, their debts, their worst nights? That goes out on Sunday, and people will die. You know that. Some of them will die.
victor.n: In the wrong hands, that library destroys three thousand lives. In the right hands it protects them. Locked away. Looked after. By people who know how to look after things.
~ He slides an envelope across the table. A contract. A number with a lot of zeros. A job title: Head of Trust, Lumen.
victor.n: Two million, and a job where you'd actually matter, for one moth badge. I already have one. I'm buying a second. And the thing with the police this afternoon goes away. I play golf with the Chief Constable. He's terrible at it.
[clue offer]
~ The man by the door hasn't moved at all.
? Take it || ⚑ This changes the week
 [call giveKey('pam','victor')]
 [flag sold]
 [fx money:2000 exp:-15 clout:10]
 if f('wanted')
  [flag cleared]
 victor.h: There. You'll see. This is the kind thing. It's the grown-up thing.
 ~ He takes the badge off your shirt himself. His fingers are shaking and he still manages not to touch you.
 * Not someone nice. Not someone official. Not someone you love.
? "Let me see what I'd be working with first. Tomorrow." || ⚑ This changes the week
 [flag inside]
 [fx skill:3]
 victor.n: A careful buyer. I approve. Suite 1313, tomorrow, after lunch. I'll show you everything. Bring the badge.
 ~ He shakes your hand. His hand is warm and dry and holds on for exactly the right amount of time, which is the most frightening thing about it.
? "No."
 [flag refused_offer]
 [fx skill:4]
 victor.h: Pam said you'd say that. She said it on Monday night, at dinner, about you, and I didn't believe her.
 victor.n: Silas will see you out. Do think about it. The offer stands until I decide it doesn't.
 ~ The man with the scar opens the door for you. As you go past him he says, very quietly, "Room 1337," as though he's just reminding himself.
[sum Victor Hale's offer, at the Grill: two million pounds and a job at Lumen for your moth badge, "to protect" the three thousand. He already has a badge of his own.]
`;
