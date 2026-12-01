/* ============ DAY 6, SATURDAY ============
   (Wanted: waking up in hiding.) The CTF finals and Part Four on the scoreboard: the cover story, and "I recorded
   you all". The afternoon: the Lumen booth (Sold) or Suite 1313 (Inside Man). The wake in the ballroom: Pam's
   Saturday letter, the open mic, Linda, and Marge's choice. The council: ⚑ E, the plan. Late: Nyx's lift. */
SC.d6_hiding=`
[hide]
if f('found_under')
 [bg undercroft]
 ~ You wake up under a dust sheet in the Undercroft, on three chairs pushed together, with the Mothbox humming three feet away like a fridge in a holiday let. It's the only room in the Quarter that isn't on a camera.
elif scn('fern')>=2
 [bg garden]
 ~ You wake up in Fern's potting shed on a pile of compost sacks, with a blanket over you that smells of tomato leaves and a note on a seed packet: "Tea in the flask. Don't come out till nine. F."
else
 [bg naps]
 ~ You wake up in a nap pod booked under the name "D. Cooper", with your hood up and your knees round your ears. Outside the pod someone is reading your forum posts aloud to a friend, laughing.
* Every camera's a question today. Every gain counts double. And if you can't prove that log's a lie by tonight, Hart's going to stop being patient.
`;
SC.d6_finals=`
[bg stage]
[hide]
[cut hallA_crane]
~ The CTF finals: Hall A, the big wall turned into a scoreboard, sixty teams, four thousand people who've half forgotten about the week for an hour and are screaming at a leaderboard instead.
if met('ada')
 ~ Ada's team is third with forty minutes to go. Ada herself is at the front table with her hood up and three laptops open, typing so fast she looks like she's playing the piano.
 ada.s: Oh! You came! Don't talk to me. Do talk to me. Stand there. Stand there and be calm at me.
 ? Stand behind her and be calm at her
  [game pipe n=3 hard=1 title="The last flag" who=ada mult=3 res=ctfRes]
  if f('ctf_won')
   [ach ctf_win]
   [fx ada:8 clout:10]
   ~ At 11:58 the scoreboard puts Ada's team on top by forty points. Ada stands up, sits down, stands up again, and puts both hands over her face.
  else
   [fx ada:4]
   ~ Second. By eleven points. Ada laughs, which you didn't expect, and says "clean, though, clean" to nobody in particular.
 ? Leave her to it and watch from the stands
  [fx ada:2]
~ At 12:00:00 the scoreboard goes black.
[cut off]
~ TELL THE MOTH · PART FOUR OF FIVE. The sound system's still on. Somebody has forgotten to unplug the sound system.
moth: Part four. The story.
moth: M. found us on the stairs. She looked at us, and at the rain on us, and she made a story before the ambulance came. Nell went up on her own. Nell had been drinking. Nell went up for some air. M. made us say it until it sounded like something we remembered.
moth: L. knew. L. was told, at four in the morning, by the other one. L. said nothing. For twenty years.
moth: V. paid. For the lawyer, when Nell's mother wrote to us. For the second con. For all of it after that.
moth: And I built a booth.
moth: I put a phone in a box, and I asked all of you to tell me your worst thing, and I promised you nobody was listening. I was listening. I recorded every one. Nineteen years. Three thousand and eleven of you.
moth: On Sunday at four, with our names, I'm going to let them all go. Every one. People like us gave up the right to secrets the night we made one up about a girl.
moth: Unless four of the seven decide otherwise. You know who you are.
[clue part4]
~ For a second Hall A is completely silent.
~ Then four thousand people who've told the Moth something, or know someone who has, or aren't sure, all breathe in at once, and for a second the hall is so quiet you can hear the projector fan.
~ Somebody near the front is sick. Somebody is crying in a way that isn't crying. A man in a speaker's lanyard walks straight out of the fire exit and keeps going. Three rows back, someone says, very clearly, "I was nineteen. I was nineteen when I told it that."
~ In the front row, Marge is on her feet with her hands out, palms down, the way Owen does it. Nobody is looking at her.
[call inject('part4')]
[sum At the CTF finals, the scoreboard played Part Four: Marge made the story, Linda knew and said nothing, Victor paid. And Pam built a booth and recorded every confession for nineteen years. Three thousand and eleven. On Sunday at four, all of them go, unless four of the seven decide otherwise.]
`;
function ctfRes(ok,n){if(ok>=n-1)S.f.ctf_won=1}
SC.d6_booth=`
[bg con]
~ The Lumen booth in the Foyer: white curved walls, a blue logo turning slowly on top, iPads on stands, and you, in a Lumen lanyard, standing behind a counter with a name badge that says your handle and, under it, HEAD OF TRUST.
~ Victor said to stand here for an hour. "Be seen. It helps." It's been forty minutes. Everyone you know has walked past.
if met('wren')
 ~ Wren walked past at ten past two. She didn't stop. She didn't look. On the way back she stopped long enough to put something down on the counter: a photo of a girl with a violin case and a terrible fringe. Then she went.
if f('ellie_back')
 ~ Ellie came at half past. She stood in front of the counter holding a paper bag, with a croissant drawn on it wearing a little Lumen lanyard, which must have taken her a long time. She put it down. She said, "I thought it was funny when I drew it." She didn't stay.
if met('linda')
 ~ Linda stood on the far side of the Foyer for a full minute with her arms folded, the way she looks at things she's going to put in a document. Then she nodded, once, as though you'd confirmed something, and left.
~ A text from Victor: "Good work. Mine, yours, and two to buy. Owen is selling. Owen will always sell. V."
* He's going to have four. He's going to have all of it. And you're standing under his logo.
[sum You spent the afternoon on the Lumen booth in a Lumen lanyard, while everyone you know walked past. Victor texted: "Mine, yours, and two to buy. Owen is selling."]
`;
SC.d6_inside=`
[bg corridor]
~ Suite 1313. A man with a scar opens the door before you knock. Krall.
~ A suite the size of your flat. Floor-to-ceiling windows over the Quarter, the con's glass roof below like a lake. On the desk: a laptop with a moth sticker on the lid, wired into a grey box stencilled BASTION.
if met('rin')
 ~ And Rin, cross-legged on a desk chair in a grey suit that doesn't fit him, lilac hair scraped back flat, looking at you as though you've walked in on him in the bath.
 rin.s: Oh no. Oh, hi. Hi. This is... I'm working. This is work.
else
 ~ And a small young man with lilac hair scraped back flat, in a grey suit that doesn't fit him, cross-legged on a desk chair, typing.
 [meet rin]
 rin.n: Rin. Bastion. I'm the person who gets sent to break things nobody else can be bothered to. Hi.
victor.n: Pam's laptop. Her family asked us to recover what we can. Rin's the best there is. Aren't you, Rin.
rin.n: I'm adequate.
victor.n: Rin's in. Nearly. And in the wardrobe there's a safe with my badge in it, and tomorrow yours will be next to it, and we'll do something sensible with all of this before four o'clock. Look around. I need ten minutes.
~ His phone has been buzzing since you came in. Part Four is all over every channel there is. He takes it into the bedroom and shuts the door. Krall stays where he is.
? Lean over Rin's shoulder. "What's on it?"
 if scn('rin')>=2||aff('rin')>=15
  ~ Rin doesn't look up. He types something. A window opens: a text file called moth.log. Twenty years of lines.
  rin.n: (very quietly) I copied it twice. Once for him. Once for you. It's on the USB stick in your hoodie pocket, which I put there when you came in, which I'm very proud of.
  [clue mothlog]
  [fx rin:6]
  ~ You read one line before Victor comes back. "O. was on the stair, and then he wasn't on the stair. Twenty years. He has never once said it."
 else
  rin.n: Encrypted. Mostly. She was very good. I'm very good. It's like being in a slow argument.
  [fx rin:2]
? Open the wardrobe
 if f('vesper_safe')
  ~ The safe's a hotel one with a keypad. Vesper's numbers. The door swings open with a polite little beep.
  ~ Inside: a passport, a watch box, a moth badge. You take the badge and close the door, and you're back at the window when Victor comes out.
  [call giveKey('victor','me')]
  [flag stole_victor]
 else
  [call safeRoll()]
  if !f('caught_safe')
   ~ A hotel safe with a keypad. You try his birthday, which is on the Lumen website. You try 1313. You try 2006, and it opens.
   * Of course it's 2006.
   ~ Inside: a passport, a watch box, a moth badge. You take it.
   [call giveKey('victor','me')]
   [flag stole_victor]
? Look at the view and keep your hands where Krall can see them
 [fx skill:2]
 ~ The con's roof, the lane, the hotel garden directly below. You can see the hydrangeas from up here. You can see where the gravel's been raked on the plant deck one floor above the window.
~ Victor comes back with his phone in his hand and his face rearranged.
victor.n: Something's come up. Tomorrow. Bring the badge. We'll talk about the rest when Sunday's under control.
[sum Inside Suite 1313: Pam's laptop wired into a Bastion forensics box, Rin breaking into it for Victor, and a safe in the wardrobe.]
`;
SC.d6_wake=`
[bg ballroom]
[cut pan ballroom]
~ They're calling it a wake. The Grand Ballroom, the chandeliers turned down, the bar open, Pam's photograph on an easel with a mug of cold tea in front of it that somebody keeps replacing with another cold tea.
~ Half the con is here. The other half has gone home, or is on the phone to a lawyer, or is sitting in a stairwell somewhere, trying to remember exactly what they said into that phone in 2014.
[cut off]
~ Noor finds you by the bar with an envelope.
noor.n: Saturday. As instructed. "For the executor." I haven't opened it. I want that noted.
~ Pam's blue ink.
~ "If you're reading this it's Saturday and they've all heard Part Four, and everyone's frightened, and they're right to be. I'm sorry for that. I'm not sorry enough to stop it. I don't trust myself to."
~ "If I were braver, I'd have done something else. I'd have given them all back. Every tape, to the person who made it. Let each of them decide whether their own worst thing is anybody's business. That's what I should have done in 2007 instead of building the booth."
~ "It would take four keys, and knowing who killed me, and her sister's say-so, and a great deal of patience. I didn't have the patience. Maybe you do. P."
[flag sender_idea]
* Give them all back.
~ Up on the little stage by the band's empty chairs, somebody has turned on a microphone. A man in a hoodie with a 2011 badge is standing at it, shaking.
"Man at the mic": I told the Moth I cheated on my wife. 2011. She's here. She's... hi, Jen. I'm telling you before a box does.
~ The room doesn't know what to do. Then someone claps, once. Then another. Then a woman gets up after him. Then a boy who can't be more than twenty. One at a time. Not confessions any more: announcements. People taking their own worst things back out of the box before Sunday, with their own mouths.
? Get up and tell them yours
 if f('confessed')
  [fx exp:15 clout:10 skill:4]
  [ach openmic]
  [flag openmic]
  ~ You walk up. Your knees don't work properly. You say it into the microphone. The same thing you told Pam on Monday, in the same words, because you've only got the one set.
  ~ Nobody claps. A woman in the front row nods, slowly, as though you've told her the time. That's somehow better.
 else
  [fx exp:8 clout:6]
  [ach openmic]
  [flag openmic]
  ~ You never told Pam anything true. You tell them something anyway, something small and real, and your voice shakes in a way that isn't for show, and they clap you down off the stage as if you've done something brave. You think maybe you have.
? Stay in the dark at the back
 * It's their secret to tell. It was always theirs.
if keyAt('linda')==='linda'&&!f('linda_keeps')
 ~ At the edge of the room, Linda has found Marge. You're close enough to hear.
 linda.n: I don't want it. I never wanted it. You decide, Marge. You always did.
 ~ She puts the black moth in Marge's hand and walks away before Marge can close her fingers.
 [call giveKey('linda','marge')]
~ Marge is on the terrace, out past the ballroom doors, on her own, with a cold cup of tea in each hand like she's holding one for someone.
marge.n: Come here, pet. Don't stand in the door like that. You look like the police.
if clue('part4')
 marge.n: You've heard it, then. Everybody's heard it. "M. made a story."
if keysOf('marge')>1
 ~ On her lanyard, more than one black moth now. They click together when she breathes.
?(solved('m6')) "Marge. It's over. Give them to me. And tomorrow, stand up there and say it yourself, before the box does."
 [fx skill:4]
 marge.d: Say it myself.
 marge.n: Do you know what this con is? It's four thousand people who were the weird kid in their school. It's jobs. It's marriages. It's a boy who'd have been in prison and runs a bank's security now. I made a story, and the story kept all that alive.
 marge.d: And she was nineteen.
 ~ For a long time Marge looks at the garden. At the white tent that isn't there any more.
 marge.n: I've been saying "went up for some air" in my head for twenty years. Every time I climb a stair.
 ~ She unclips the black moths from her lanyard, one by one, and puts them in your hand.
 marge.n: Tomorrow. Four o'clock. I'll say it. Don't let me not say it.
 [flag marge_turned]
 [call margeGives('me')]
? "Who are you protecting, Marge? Again?"
 marge.a: Don't. Don't you come out here and do that. You've been here a week.
 marge.n: He's a frightened man who's been frightened for twenty years. He's not a... he couldn't...
 ~ She stops, because she can hear herself.
 marge.n: Go inside, pet.
 * She's going to give them to him. You can see her deciding to, the way you watch a glass go off the edge of a table.
 [flag marge_owen]
? Leave her alone with her tea
 [flag marge_owen]
 ~ You leave her. Later, through the glass, you see Owen come out onto the terrace, and Marge hold out her hand to him, and him take what's in it.
if f('marge_owen')
 [call margeGives('owen')]
[sum At Pam's wake, Noor gave you Pam's Saturday letter: "If I were braver, I'd have given them all back. Every tape, to the person who made it." People queued at a microphone to tell their own secrets before the box could. On the terrace, Marge decided who to give her badge to.]
`;
SC.d6_council=`
[bg library]
[cut pan library]
~ The hotel library after hours. Green lamps. Everyone you trust, or everyone who turned up, which isn't always the same.
if ROM.filter(g=>met(g)&&scn(g)>=3).length>=3
 ~ The room's fuller than you expected. People you've sat with this week, on chairs pulled into a rough circle, with tea Bea's smuggled up from the bar. It looks like the first night of a book club for very tired people.
else
 ~ It's not many people. It's enough to fill one corner of one table, under one lamp.
if met('noor')
 noor.n: Executor's meeting. I'm calling it that so that I can bill someone for it later.
~ On the table, you put down what you've got. The black moths, one by one, in a row.
~ {=myKeys()} of seven. Four opens the box.
if keyAt('wren')==='wren'&&((f('path_wren')||f('wren_calm1'))&&aff('wren')>=20||scn('wren')>=3)&&!f('wren_gone')
 ~ Wren is in the doorway. She's been there a while.
 wren.n: Nell's sister gets a say. That's what the moth lady said. Right. Here's my say.
 ~ She takes the chain off over her head and puts her moth down at the end of your row.
 wren.d: You decide. I don't trust me. I'd push the button on all of them and then go and find him. You know who.
 [call giveKey('wren','me')]
if f('linda_keeps')&&keyAt('linda')==='linda'
 ~ Linda comes in last, in her coat, as though she's only passing.
 linda.n: I've decided something. On my own. First time in twenty years. It's horrible. I don't recommend it.
 ~ She puts hers down next to the others.
 [call giveKey('linda','me')]
 [flag linda_stage]
if f('wanted')&&!f('cleared')
 if clue('rawlog')||clue('editstamp')||clue('mothlog')||f('dave_told')
  ~ Before anything else: you call Hart, and he comes up to the library in his coat, and you lay it out. The raw log. The file's timestamp. What you've got. He listens with his eyes shut.
  "DS Hart": Right. You're not my problem any more. You're my witness. Get some sleep.
  [flag cleared]
  [ach cleared]
 else
  * You're still wanted. You've got nothing that says that log's a lie. If Hart finds you before you find something, Sunday's over.
~ {=myKeys()} of seven, on the table under the lamp.
if myKeys()>=7&&callsHeard()>=7&&solved('m13')
 ~ All seven. And her voice, seven times, on seven old phones, and the question she asked you fourteen months ago, answered.
 ? "The box. Before four. All seven. And I want to see the file she didn't want anyone to see." || ⚑ The plan
  [call S.plan='seven']
  ~ Nobody in the room knows what you mean. That's all right. Pam would have.
 ? "The box. Before four. I'll decide there." || ⚑ The plan
  [call S.plan='box']
elif myKeys()>=4
 ? "We go to the box before four. And I decide." || ⚑ The plan
  [call S.plan='box']
  ~ Nobody argues. Somebody says "you, then", and it isn't unkind.
 ? "We let it run. All of it. We just make sure he can't stop it." || ⚑ The plan
  [call S.plan='hold']
  ~ You put the badges back in your pocket. Four in your pocket and you're not going to use them. Pam would understand that. Maybe.
else
 ~ Fewer than four. Enough to argue about, and not enough to open anything.
 ? "Then we hold the Undercroft. Owen doesn't get to the box. Whatever it says at four, it says." || ⚑ The plan
  [call S.plan='hold']
 ? "Then we get Owen. If we can't stop the box, we can stop him." || ⚑ The plan
  [call S.plan='hart']
~ You talk until the lamps are the only light in the building. Who goes where. Who stands next to who. Who stays with Wren. Who watches the stairs.
* Tomorrow at four.
[sum The night before. In the hotel library, everyone who turned up, and the moth badges on the table in a row: {=myKeys()} of seven.]
`;
SC.d6_lift=`
[bg corridor]
~ 02:40. The 13th floor at its quietest. Nyx is sitting against the wall outside 1308 with a cup of vending-machine tea, looking like someone waiting for a bus.
nyx.n: He took a pill at one. I watched him through the peephole from the inside of a laundry trolley, which I'll be telling my grandchildren about.
nyx.h: Your job: stand there and look like you're lost. You're very good at that.
[game timing kind=pins n=3 title="Room 1308" res=liftRes]
if f('lift_ok')
 ~ The lock gives. Nyx is in and out in under a minute. When she comes out she's holding a black moth by its lanyard, swinging it like a pocket watch.
 nyx.h: He sleeps with it on the bedside table. Next to a picture of his mum. People are so sad.
 [call giveKey('owen','me')]
 [fx nyx:8]
else
 ~ The lock gives on the third go, with a click like a gunshot in the quiet. Inside, someone sits up in bed.
 owen.a: Who's there? Who is that?
 ~ Nyx is already gone. So are you, down the fire stairs three at a time, with your heart trying to get out through your mouth.
 [fx exp:15]
 [flag owen_knows]
[flag lift_done]
`;
function safeRoll(){let p=.45-rank('skill')*.05-(S.inv.hoodie?0.1:0);if(S.inv.espresso){S.inv.espresso--;if(!S.inv.espresso)delete S.inv.espresso;return[N('The triple espresso is still doing its work. Your hands are faster than Krall\'s eyes.')]}
 if(Math.random()<clamp(p,.12,.8)){S.f.caught_safe=1;S.f.victor_knows=1;return[N('A hand on your wrist, very gentle, very strong. Krall. "That\'s Mr Hale\'s wardrobe." He holds on until Victor comes out and sees.'),FX({exp:20})]}
 return[]}
function liftRes(ok,n){if(ok>=2)S.f.lift_ok=1}
