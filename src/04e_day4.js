/* ============ DAY 4, THURSDAY ============
   Part Two goes to every phone. "T." is Tilly to anyone who was there, and Owen comes to take her "for her safety".
   The NOC: Sunny and the logs Owen wants gone. Linda walks into the hotel bar. Ellie's call from the bakehouse while
   your flat is burgled. With Mira, late: the Undercroft. */
SC.d4_part2=`
[hide]
[sfx buzzall]
~ 12:00. Every phone in the building at once, a sound like a flock of birds taking off. The screens in the halls stay dark: Owen has had them unplugged. It doesn't matter. Everybody's holding one.
moth: Part two. Why she went up.
moth: Her name was Nell. Her handle was lacewing. When she was seventeen she'd been arrested once, for something small and stupid. T. told me. T. was eighteen, and her friend, and worried about her. I'm the one who used it.
moth: I gave it to V.H. He'd spent a year looking for someone to blame for something. At one in the morning he put it on the projector. Two words and her handle. NARC IN THE ROOM. lacewing.
moth: O.P. started the chant. You'd know the word. Everybody in that basement knew the word. Forty people saying it in time.
moth: She ran. Up the back stairs. Up onto the roof. Tomorrow I'll tell you about the roof.
[clue part2]
~ The con's chat goes from silence to a waterfall in eleven seconds.
~ "V.H. is Victor Hale, it's obviously Victor Hale" · "O.P.??? Owen Pryce?" · "the deputy chair??" · "who's T" · "who was at the first one, anyone, who's T" · and then, from someone with a 2006 badge as their avatar: "Tilly Marsh was there. She was eighteen. She did the badges even then."
* Tilly.
`;
SC.d4_tilly=`
[bg badgelab]
~ The Badge Lab is full of people who aren't there to solder. Phones up. Someone's streaming. Someone's saying "just tell us what you did" in the reasonable voice people use when they've already decided.
~ Tilly is at her bench with her hands flat on it, goggles on, looking at nothing. She hasn't said a word. She's still holding the iron.
if met('juno')
 ~ At the back, Juno, with her ring light on a stick, whispering to her chat. She sees you and lowers the phone half an inch. Not all the way.
~ Owen Pryce comes through the crowd with two men in security fleeces and his arms out, palms down, calming everyone.
owen.n: Okay. Okay, folks, let's give her some room. Tilly, love. Come with us up to Con Ops. Just till this calms down. For your safety.
~ Tilly looks at Owen. Then she looks at you. Her hand goes to the front of her dungarees, where the moth is.
? Step in between them. "She's staying with me."
 if aff('tilly')>=8||rank('clout')>=2||f('keycard')||f('owen_out')||f('told_hart')
  [fx tilly:10 exp:6]
  [flag tilly_guarded]
  [ach stopped]
  ~ Owen looks at you for a long second. He looks at the phones. There are a lot of phones.
  owen.h: No, course! Whatever Tilly wants. Tilly, anything you need. Anything.
  ~ He goes. The men in fleeces go with him. The crowd, deprived of anything to watch, starts to drift.
  if aff('tilly')>=15
   tilly.d: He wanted this. He didn't want me, he wanted this.
   ~ She unclips the moth from her dungarees and puts it in your hand and closes your fingers over it with both of hers.
   tilly.n: Keep it away from him. Please. I can't. I've never been able to keep anything away from anyone.
   [call giveKey('tilly','me')]
  else
   tilly.n: Thank you. I don't... thank you.
   * She keeps her hand over the moth the whole time she says it.
 else
  [fx tilly:3 exp:6]
  owen.n: I appreciate that. I do. But I'm deputy chair, and she's a member of staff, and this is for her own good.
  ~ The men in fleeces close in, gently. Tilly lets them. At the door she looks back at you, and then she's gone.
  [flag tilly_conops]
  [call giveKey('tilly','owen')]
  * By the evening, someone on the con chat says Tilly's "resting" in Con Ops. Someone else says Owen's holding "a few of her things for safekeeping".
? "Tilly. Give me your badge. Now. Before he takes it."
 [fx tilly:-8]
 tilly.s: You sound like him. You sound exactly like him.
 ~ But she gives it to you. She'd give anyone anything if they asked in that voice. That's what's wrong.
 [call giveKey('tilly','me')]
 [flag tilly_conops]
 ~ Owen takes her up to Con Ops. Her hands are empty all the way to the door.
? Let him take her. You can't fight Con Ops in front of eighty phones
 [flag tilly_conops]
 [call giveKey('tilly','owen')]
 ~ Owen puts his arm round her shoulders and steers her out, talking softly the whole way, and the eighty phones follow them to the door.
[sum Part Two went to every phone: "lacewing", the projector, the chant. "T. told me." The con worked out that T. was Tilly, and mobbed the Badge Lab. Owen Pryce came to take her to Con Ops "for her safety".]
`;
SC.d4_noc=`
[bg noc]
~ The Network Operations Centre: a concrete room under the con, cold as a fridge, a wall of screens, two hundred blinking lights and a coffee machine with a handwritten sign that says DO NOT.
~ A tall woman in a hi-vis tabard is on the phone, a radio, and a keyboard at the same time. Short bleached hair. She doesn't look up.
sunny.n: Network's up, don't jinx it. If you're here about Wi-Fi, the answer's no. If you're here about the website, the answer's I can't.
[meet sunny]
sunny.n: Sunny Adeyemi. NOC lead. I keep four thousand people online for a week on four hours' sleep. What do you want?
? "What's Owen done to the network?"
 sunny.o: Oh, you've noticed. Everyone's noticed.
? "You look like you need a coffee."
 [fx sunny:5]
 sunny.h: I need eleven. That machine makes one and then takes a nap. Like me.
sunny.n: Owen's ordered a lockdown. All the badge data, every badge, who was near who, when, to be "centralised in Con Ops". And the raw captures down here deleted by midnight. For data protection.
sunny.a: For data protection. From the man who's had me pulling badge locations for him all week.
sunny.n: Somebody in Con Ops has been asking the badge system where particular people are. A handful of names. Every day since Tuesday. First query was at two minutes to one on Tuesday morning.
* Two minutes to one. Fourteen minutes before Pam fell.
sunny.n: I don't know why I'm telling you. You've got a face people tell things to. That's a curse, by the way, not a compliment.
? "Keep a copy. Before midnight. Just in case."
 [fx sunny:4]
 [flag asked_sunny]
 sunny.n: That's not a small thing to ask. That's my job, if he finds out. And my last one went the same way.
 sunny.o: I'll think about it. Ask me again when I've slept.
? "Do what he says. It's his network."
 [fx sunny:-2]
 sunny.n: It's not his network. It's four thousand people's network. He just has the password.
~ The door opens. Owen, with two coffees, one of which he gives to Sunny with a smile.
owen.h: Midnight, Sunny. Thanks so much. Compliance. I know, I know. Boring. Necessary.
sunny.n: Yes, Owen.
~ When he's gone she pours the coffee into the plant pot without looking at it.
[sum In the NOC, Sunny Adeyemi told you Owen has ordered every raw badge capture deleted by midnight. Someone in Con Ops has been looking up where certain people's badges are, every day since Tuesday. The first query was at 00:58.]
`;
SC.d4_linda=`
[bg bar]
if wit('bea')&&!f('sketch_safe')
 ~ There's a stranger behind the bar tonight: a young man in a waistcoat that doesn't fit. Bea's sketchbook isn't by the till.
 "Barman": Bea? Suspended. This afternoon. Somebody from the con complained about something. Missing stock or something. She was in tears. Bea doesn't cry.
 [flag bea_suspended]
 * Bea was behind this bar on Monday night, drawing everyone in it.
~ At the end of the bar, in a navy blazer, with a glass of tonic water she isn't drinking, is your boss.
linda.n: Don't.
> Linda?
linda.n: Don't ask me why I'm here. Not yet. Sit down. Order something. I'm told the tea's very good.
~ She looks older than she does at work, and less like your boss than anyone you've ever met.
linda.n: I took the rest of the week as leave. First time in eleven years. HR thought I was dying. I'm not. Somebody else did.
~ The door behind you opens. Marge, in her purple hoodie, with a clipboard, on her way somewhere. She sees Linda and puts one hand flat on the wall.
marge.d: Lin.
[clue margelin]
linda.n: Hello, Marge.
marge.n: Twenty years. Twenty years, and you walk in on a Thursday.
linda.n: She sent me a card. You got one too.
~ Marge's hand goes to her lanyard, to the black moth turned to face her chest. She doesn't answer. She goes back out the way she came, faster.
[clue margepin]
[call knowKey('marge')]
~ Across the room, at Victor's table, Victor Hale raises his glass to Linda. Linda looks at him until he puts it down.
? "You're L."
 [fx linda:6 skill:2]
 linda.o: I'm L. I'm the one who said nothing. "L. knew." That'll be Saturday, I expect. She always did build to a finish.
? "You were there. In 2006."
 [fx linda:4]
 linda.n: I was thirty-four. I had blue hair and a handle and a lot of opinions about operating systems. I was in the bar that night. I wasn't on the stairs.
 linda.d: I wasn't on the stairs. That's the sentence I've been living in.
? Say nothing. Let her drink her tonic
 [fx linda:8]
 linda.n: That's the second time you've done that to me. It's very effective. I might start using it in appraisals.
linda.n: Have you still got hers? Pam's badge?
? "Yes."
 linda.n: Good. Don't give it to me. Don't give it to anybody. I've got mine in my bag and I haven't taken it out since she sent it. I can't look at it.
 [call knowKey('linda')]
? "Why do you want to know?"
 [fx linda:3]
 linda.h: Good. That's the right question. Keep asking it. Even of me. Especially of me.
 [call knowKey('linda')]
[sum Linda, your boss, walked into the hotel bar. Marge saw her and called her "Lin". Linda is L, a founder: "the one who said nothing". She has her badge in her bag and can't look at it.]
`;
SC.d4_call=`
[hide]
~ 21:52. Your phone. ELLIE. Not a text. A call.
ellie.d: (whispering) Are you there? Are you there? Please be there.
ellie.d: There's someone upstairs. In your flat. I'm in the bakehouse, I came down to start the sourdough, and there's someone upstairs. Two people. I can hear them through the ceiling. They're taking your flat apart.
~ Under her voice, very faint through the phone: a thump. Something heavy dragged across floorboards. Your floorboards.
? "Stay where you are. Don't make a sound. Get behind the proving cabinet."
 [fx ellie:6]
 [flag call_hide]
 ellie.d: I'm behind it. It's warm. There's a mop in my back. Stay on the phone. Don't you dare hang up.
? "Get out the back. Into the yard and over to Mr Demir's."
 [fx ellie:3]
 [flag call_run]
 ellie.d: The back door's right under the stairs. They'll hear it. They'll hear me.
 ~ A long breath. A latch, slow. Cold air on the line, a bin lid, footsteps on wet stone. Then her breathing, fast, in a doorway somewhere.
 ellie.d: I'm out. I'm in Mr Demir's doorway. I can see your window. There's a torch going round in it.
? "Call 999 from the shop phone. Leave me on this one."
 [fx ellie:4]
 [flag call_police]
 ellie.d: The shop phone's by the till. The till's by the stairs. Okay. I'm going on my hands and knees. This floor's disgusting. I washed this floor.
 ~ You hear her crawling. You hear the old phone's receiver lift. You hear her whisper the address, twice, and then your name, for some reason, as though the operator would know you.
~ You stay on the line. You're standing in a hotel forty minutes away, and you aren't. You're on Linden Street, under your own floorboards, with the phone pressed so hard to your ear it hurts.
~ The stairs creak. Footsteps on them. Two men. Coming down.
"Man (on the phone)": ...nothing. Laptop, drives. No black thing. The kid's got it on them.
"Man (on the phone)": Leave the bread.
~ A door. A van. Gone.
[call S.f.burgled=1]
[ach nightcall]
~ Ellie doesn't say anything. Down the line you can hear the proving cabinet humming. Then she says your name, very small, to check you're still there.
ellie.d: They said "the kid's got it on them". That's you. You're the kid. What have you got on you?
? Tell her the truth. All of it
 [fx ellie:8]
 [flag ellie_knows]
 ~ You tell her. Pam. The booth. The badge. The box. She listens, and when you stop she doesn't say anything for long enough that you check the call hasn't dropped.
 ellie.a: I'm still here. I'm so angry I've started kneading something. I'm not going anywhere, I'm just angry.
? "Something of Pam's. I'll explain tomorrow. I'm coming home."
 [fx ellie:4]
 ellie.d: Tomorrow. First train. Promise me.
? "I can't tell you. It's safer if you don't know."
 [fx ellie:-4]
 ellie.a: Safer. They were in your flat. I was under them. Don't you tell me about safer.
[call inject('burglary')]
~ Blue lights on Linden Street, through the phone. A police radio. Ellie, talking to someone, saying "my upstairs", saying "computer person", saying "no, nothing from the shop, they didn't want the shop."
[sum At 21:52 Ellie rang from the bakehouse: two men were upstairs, taking your flat apart. You stayed on the line. They took your laptop and drives and left the bread. "The kid's got it on them."]
`;
SC.d4_under=`
[bg plant]
~ The plant room under the hotel at half past midnight: boilers the size of buses, a laundry press breathing steam, and Mira in black jeans and a black jumper with her silver hair stuffed under a hat, looking like a burglar from a children's book.
mira.n: You came. Good. Show me.
~ You hold up the map. Behind the second boiler, where the map has an arrow: a steel door painted exactly the colour of the wall, with a new padlock on an old hasp.
mira.h: She paid a builder to do a bad job. She'd have paid a locksmith to do a bad job as well.
~ Mira picks the padlock with two hairpins in about the time it takes to say so.
? "Where did you learn that?"
 mira.o: My mother. Where do you think. Christmas, age eleven. Other children got bikes.
? Hold the torch steady and say nothing
 [fx mira:4]
~ A corridor. Bricks at the end of it, the mortar soft as cake. Two of them are already loose. Behind them, cold air, and stairs going down, and a smell of old beer and older dust.
[bg undercroft]
[cut pan undercroft]
~ The Undercroft.
~ A low brick room with a vaulted ceiling, the size of a big pub, sealed since 2010. Dust sheets over the tables and chairs, all the same height, as if everyone had sat down first. A bar along one wall with the bottles still on it, labels from another decade. A little stage at the far end, eight inches high. And bolted to the ceiling over it, a projector. A big grey old one. Pointing at a pull-down screen that's still pulled down.
~ Along one wall, forty photographs pinned to the brick. Young faces, bad hair, a lot of laptops.
~ And in the DJ booth beside the stage, a small grey server humming to itself, green lights, a little screen with white text on it.
[cut off]
~ TELL THE MOTH · 2 OF 5 SENT · NEXT: FRI 12:00 · FINAL: SUN 16:00 · KEYS PRESENT: 1 OF 4
* Your badge. It can feel your badge.
[flag found_under]
[ach undercroft]
~ Mira has gone straight to the photographs. She's standing in front of one in particular: a woman of thirty-three in a cardigan with a silver streak in her dark hair, laughing at the camera.
mira.d: She was beautiful. Nobody tells you your mum was beautiful. You find out from a photo in a basement.
[clue silver]
~ Next to it, a photo of a girl of nineteen with a violin case, holding a little girl of about ten on her hip. The little girl has dark hair and a furious expression and is holding the violin bow like a sword.
mira.s: That's me. That's... she used to babysit me. Nell. I'd forgotten. How do you forget that? She used to play me to sleep.
[clue babysat]
~ Mira sits down on the edge of the little stage, under the projector, and puts her face in her hands, and doesn't make a sound.
? Sit down next to her
 [fx mira:8]
 ~ You sit. Up close the server hums, and the old projector bolted to the vault above you ticks now and then, though nobody's switched it on in twenty years.
? Go and look at the box
 [fx skill:3]
 ~ A sealed case, no ports you can see, a keyhole-shaped reader the size of a moth's wing on the front. A sticker in Pam's handwriting: "Four. Not three."
mira.n: She kept this running for twenty years. In the dark. Under everyone's feet. While they danced upstairs.
mira.a: And on Sunday it's going to tell everyone everything, and she won't even be here to watch it.
mira.n: Thank you. For bringing me. I mean it. I don't say that.
* On the wall by the bar there's a payphone. A real one, black and chrome, with a slot for coins that don't exist any more.
[sum With Mira, you found the Undercroft: the sealed room under the Halcyon where the first con happened. Dust sheets, the bar, the projector, forty photographs, and the Mothbox humming in the DJ booth: "Keys present: 1 of 4". Nell used to babysit Mira.]
`;
