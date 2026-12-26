/* ============ ADA and PRIYA ============ */
/* Ada: CTF prodigy. Pam paid her first ticket at sixteen. Won in 2022 with a flag someone leaked her, and told the booth. */
SC.ada0=`
[bg ctf]
~ The CTF Arena: four hundred laptops, a four-sided scoreboard hanging from the ceiling like a chandelier of shame, and the smell of solder and instant noodles.
~ At the end of one table a small woman in round glasses and a mint hoodie is typing with one hand and holding a tissue with the other, and the tissue is losing.
ada.s: Sorry. Sorry. I'm fine. I've got hay fever. Indoors. In a basement.
[meet ada]
ada.n: Ada. Ada Mensah. I'm on the... I'm sort of the... I won this, a few years ago. Don't look at me like that, it was a fluke.
? "Are you all right?"
 [fx ada:5]
 ada.d: No. Pam paid for my first ticket. When I was sixteen. Some lady on a forum messaged me and said "you should come, I'll pay", and my mum said it was a scam and it wasn't a scam. It was Pam.
 ada.n: She sat with me at lunch every year. She never once asked me about my scores. She asked if I'd eaten.
? "Show me what you're working on."
 [fx ada:3 skill:2]
 ada.h: Oh. Okay. Yes. It's a binary that pretends to be a calculator and is actually a very rude letter. Look.
? "A fluke?"
 ada.o: A fluke. Everyone thinks I'm a genius. I think I'm a person who got lucky once in public.
 * The way she says it, she's said it to herself a thousand times and not once believed the version where she's wrong.
ada.n: Come back if you want to learn something. I explain things badly but very fast.
[sum Ada Mensah, CTF prodigy, crying into a binary: Pam paid her first ticket when she was sixteen and sat with her at lunch every year.]
`;
SC.ada1=`
[bg ctf]
~ The Arena at night, half the lights off, the scoreboard glowing on its own like a fish tank. Ada has two laptops, a third on her knees, and a challenge open called "inbox zero" that she keeps laughing at.
ada.h: You came! Sit. Okay. This one. Somebody's hidden a flag in an email client. Find it before I do. You won't. Try.
[game pipe n=3 title="Inbox zero" who=ada mult=3]
ada.n: See, you're good. You're better than you think you are. Everyone here is better than they think they are, except the ones who think they're brilliant. They're usually exactly as good as they think, which is the worst thing to be.
ada.n: Pam used to sit right there. That chair. She'd bring a flask and pretend to read. She wasn't reading. She was watching who got stuck, and then she'd go and stand behind them, not saying anything, until they got unstuck.
if clue('part1')
 ada.d: I didn't know she was the Moth. Nobody did. I told that booth something when I was nineteen. I keep thinking: she was sitting in that chair, every year, knowing.
 ? "Did she treat you any differently?"
  [fx ada:5]
  ada.n: No. That's the thing. She knew the worst thing I ever did and she still asked if I'd eaten.
 ? "What did you tell it?"
  [fx ada:-1]
  ada.a: Not yet. I'm not... I'll tell you. Not tonight.
else
 ada.d: I put my bag on it this morning so nobody would sit there. Then I felt stupid. Then I left the bag.
 ? Move the bag and sit in the chair
  [fx ada:6]
  ~ You hold her bag on your knees and don't say anything. After a minute the typing starts again, faster than before.
 ? "Leave the bag."
  [fx ada:4]
  ada.n: Yeah? Okay. It's got my lunch in it, though. So at some point there'll have to be a system.
[sum Ada and you stayed in the CTF Arena until the scoreboard was the only light. Every year, Pam used to sit in the chair behind her.]
`;
SC.ada2=`
[bg ctf]
~ Ada has found something and she's vibrating.
ada.s: Look. Look look look. The challenge bank. Every challenge since 2008 is still in there. And there's one from 2011, author packet_pam, called "Old Phones". Nobody's solved it in fifteen years.
ada.n: It's a recording. A dial tone, and then tones. Old phone tones. Pam was a phone phreak before she was anything, she told me once, she used to whistle into payphones to get free calls.
[game spot keys=old title="Old Phones" who=ada mult=4]
~ Twenty minutes. Ada does the tones, you do the frequencies. The flag comes out in pieces: LOBBY. WHITE. PHONE. PICK. UP.
ada.d: Pick up. "Pick up the white phone in the lobby." In 2011. She wrote this in 2011.
[flag ada_phone]
* The hotel lobby has a white courtesy phone on a pillar by reception. You've walked past it twenty times.
ada.n: And the flag format isn't FLAG. It's LACEWING. LACEWING{...}. I thought that was just a word she liked.
? "It's a person. Was."
 [fx ada:5]
 ada.d: Oh.
 ~ She takes her glasses off and cleans them on her hoodie, both lenses, and then both lenses again.
? "She was leaving notes for someone who'd ask the right question."
 [fx ada:4 skill:2]
 ada.h: That's the most Pam thing I've ever heard.
[sum Ada found a challenge Pam wrote in 2011, "Old Phones", that nobody had solved. The answer: pick up the white phone in the hotel lobby.]
`;
SC.ada3=`
[bg ctf]
~ Ada isn't at her table. She's in the corridor outside the Arena, sitting on the floor with her back to the wall and her knees up and her laptop shut.
ada.n: Sit with me. On the floor. I can't do this standing up.
if !clue('part4')
 ~ You tell her about the tapes first. It doesn't seem fair to let her say it without knowing. She nods for quite a long time.
 ada.d: Okay. So it's on a tape. Then I'd rather you got it from me than from the tape.
ada.n: 2022. The final. I was nineteen. Somebody messaged me the last flag at four in the morning. No name. Just the flag. I don't know who. I didn't ask.
ada.d: I could've not used it. I sat looking at it for nine minutes. And then I submitted it, and I won by four points, and everyone said "genius", and I went into that booth on the Sunday and told a telephone.
ada.n: That's what's in the box about me. On Sunday everyone finds out I'm the fraud I always said I was. At least I'll have been right.
? "You were nineteen, and frightened, and someone handed you a shortcut."
 [fx ada:6]
 ada.d: That's not an excuse.
 > No. It's a reason. They're different.
 ada.n: ...yeah. Yeah, okay. They are.
? "Tell them yourself. Before the box does."
 [fx ada:8]
 [flag ada_confess]
 ada.s: Before Sunday?
 ada.n: You're right. You're horribly right. I'd rather lose it with my own mouth than have it read out by my dead friend.
? "You've been brilliant every year since. That's the proof."
 [fx ada:4]
 ada.o: Brilliant on top of a lie is still a lie with a hat on.
 ada.h: But thank you. I'm going to remember you said it.
[sum Ada told you what she did in 2022: a leaked flag at four in the morning, nine minutes of looking at it, and a win by four points. The booth knows.]
`;
SC.ada4=`
[bg arcade]
[meet yuki]
~ The Retro Arcade: original cabinets, blinking, a carpet patterned with space invaders. Ada and Yuki are sitting on the floor between two machines with three laptops and a printout of every high score in the room.
yuki.n: KERNEL. Every board. Every year since 2008. Nobody's ever beaten KERNEL. I've been chasing KERNEL for three years.
ada.h: And I've worked out KERNEL's timestamps line up exactly with Pam's flights in. Every year. KERNEL plays the night she arrives.
yuki.d: KERNEL was Pam.
~ The newest entry on the Galaga board: KERNEL, 412,880, Tuesday 00:31.
[clue kernel]
[ach kernel]
yuki.n: She set a personal best forty minutes before she died. People don't set personal bests on their way to... you don't. You just don't.
ada.n: There's something else. The arcade's camera can see across the skybridge into the hotel lift lobby. And the hotel's stair camera is on the same recorder, because the hotel's cheap.
~ The two of them work it like a speedrun: Yuki on frames, Ada on timestamps, both of them talking at once and finishing each other's sentences without noticing.
[game spot keys=cctv title="Frame by frame" who=yuki mult=3]
yuki.a: Stop. Back one. There. The stair camera jumps. One frame it's 01:03:12, the next it's 01:19:40. Same light, same dust on the lens. Sixteen minutes, gone.
ada.n: Edited at 02:10. With a login from Con Ops. It's in the recorder's own log. They forgot the recorder keeps a log.
[clue cut]
~ Ada and Yuki look at each other: two small furious people on the floor of an arcade at midnight, who have just done something nobody else in the building could have done.
yuki.h: That was the best run I've ever been on.
ada.h: Same. Don't make it weird.
[sum Ada and Yuki proved KERNEL was Pam (her last game at 00:31), and found sixteen minutes cut out of the hotel's stair camera with a Con Ops login.]
`;
SC.ada5=`
[bg roof]
~ After the finals. The hotel roof terrace, the public side, the lights of the Quarter. Ada has her hood down for the first time all week. She's holding a paper cup of tea she isn't drinking, in two hands, like Pam.
if f('ctf_won')
 ada.h: We won. We won and I didn't need anybody's flag. I keep checking the scoreboard to make sure it's still true.
else
 ada.h: Second. By eleven points. Eleven clean points. I've never been so happy to lose anything.
if f('ada_confess')
 ada.n: I told them. The organisers. Before the final. They said they'd look into 2022 and then they said "play anyway". I played anyway.
ada.n: I've been compiling something all week. In my head. It's not finished, it's got bugs in it, but if I wait until it hasn't got bugs I'll never run it.
ada.d: I like you. Not "you're nice". I like you. You stood behind me when I was stuck and didn't say anything until I got unstuck, and only one other person ever did that, and she's...
~ She stops. She puts the tea down.
? "I like you too. Bugs and all."
 [fx ada:12]
 ~ Ada laughs so hard she has to sit down on the terrace's edge, and then she kisses you, badly, enthusiastically, with her glasses knocked sideways.
 ada.h: Sorry. Sorry. That was a first build. I'll iterate.
? Take her hand and say nothing
 [fx ada:10]
 ~ She looks at your hands, both of hers round one of yours, as if she's checking it compiles.
 ada.h: Okay. It works. I don't know why it works. I'm not going to touch it.
[flag ada_ready]
[sum After the finals, on the roof terrace, Ada stopped compiling her thoughts and ran one.]
`;
/* Priya: blue team. Professionally paranoid. Someone once found her. She once found him back. */
SC.priya0=`
[bg soc]
~ The Blue Team SOC: a wall of dashboards, three people in headphones, and at the main desk a woman in a navy blazer with her hair in a tight ponytail, counting something on her fingers with an expression of real pain.
priya.n: Fourteen. Fourteen people at this conference have named their hotspot after their home address. Fifteen. Fifteen.
[meet priya]
priya.n: Priya. Blue team. I watch the con network for people doing stupid things, and this week that's everyone.
~ Her eyes go to your chest, to the black badge.
priya.n: Is that a hardware key? It looks like a hardware key. Can I see?
? Hold it out
 [fx priya:-2]
 priya.a: No! Put it away. Never let someone who's just asked to look at your key look at your key. Good grief.
 priya.n: I'm sorry. That was a test. I'm not sorry, actually. You failed it.
? "No."
 [fx priya:6 skill:2]
 priya.h: Good. Oh, that's good. Nobody ever says no. Sit down. I like you already.
priya.n: Come back if you want to see what four thousand people's mistakes look like as a graph. It's very soothing. It's the only thing that is.
[sum Priya, in the Blue Team SOC: fifteen people at the con have named their hotspot after their home address. She asked to see your badge, as a test.]
`;
SC.priya1=`
[bg soc]
~ Priya has cleared half of her desk, which you suspect is a big gesture for Priya, and put a pad of paper on it.
priya.n: Threat model. Four questions. What are you protecting. Who from. What happens if you fail. How much effort is it worth.
priya.n: Most people do this for their phone and their bank. You're going to do it for whatever's going on with you, because something is.
? Do it honestly: a key, from whoever killed the woman who gave it to you
 [fx priya:8 skill:4]
 [flag priya_knows]
 ~ She writes it down without blinking. A key. From a murderer. If I fail: three thousand people. Effort: everything.
 priya.d: Right. That's... a threat model. That's a very good threat model. I hate it.
 priya.n: Rule one. Assume he can see your badge's location. He probably can. Rule two. Assume anything you say near your phone, he can hear eventually. Rule three. People are the weak point. Not you. The people you love. They'll be asked.
? Keep it general: "someone's after something I've got"
 [fx priya:4 skill:3]
 priya.n: Vague is a threat model too. It's a bad one. Here's the general advice: everything you love is an attack surface.
priya.n: You know what my threat model is? Mine personally?
priya.o: One man. Thirty-eight. He lives in Leeds. I know his car. That's my threat model. Everything I do is in that sentence.
[sum Priya made you write your threat model down: what you're protecting, who from, and what it costs if you fail. Hers is one man in Leeds.]
`;
SC.priya2=`
[bg soc]
~ Priya waves you round to her side of the desk without looking up. Then she looks up, checks the room, checks the door, and turns one screen towards you.
priya.n: You asked me nothing, so I'm telling you nothing. This is just a screen that happens to be on.
~ The con network's admin traffic. A list of queries from Con Ops to the badge system: "locate", then a badge number, then a time.
~ Tuesday 00:58: one badge. Pam's.
~ And then every day since: the same seven or eight numbers. Tilly's. A volunteer's lanyard that's probably Marge's. A staff number from the hotel pool. Yours.
[clue queries]
priya.a: Somebody in Con Ops looked up where Pam was fourteen minutes before she went off that roof. And then they started looking up where a list of other people are. Every morning, every evening. Like a shepherd counting sheep.
priya.n: You're on the list. Twice a day.
? "Can you stop him seeing me?"
 [fx priya:6 skill:3]
 ~ She shows you. A badge is a radio; radios can be quietened. She wraps your con badge in two layers of something silver from her bag and tells you to take it out only when you want to be seen.
 [flag badge_quiet]
 priya.n: It'll look like your battery died. Batteries die all the time. Nobody suspects a dead battery.
? "Can you keep a copy of this?"
 [fx priya:4]
 priya.n: I already have. Three copies. One on a drive in my shoe. Don't ask which shoe.
[sum Priya showed you the Con Ops admin queries: someone looked up Pam's badge at 00:58 on Tuesday, then started tracking seven or eight more people every day since. You're one of them.]
`;
SC.priya3=`
[bg quiet]
~ The Quiet Room on Level 1. Low light, bean bags, a sign that says SHH, which nobody has ever needed to be told in here. Priya is sitting very upright on a bean bag, which shouldn't be possible.
priya.n: You've earned the story. Not because you asked. Because you didn't.
priya.n: I was twenty-four. I left a job, and the man I'd worked with didn't like that I'd left. He found my new flat from a photo of a sunset I posted. The angle of the church spire. He worked it out from the angle of a spire.
priya.n: He was outside for two years. Not doing anything. Just outside. The police said, "has he done anything?"
priya.d: In 2021 I found out where he lived. It took me an afternoon. I drove there at two in the morning with a petrol can in the passenger footwell. I parked opposite his house. I sat there until the sun came up.
priya.n: I didn't do anything. I drove home. I put the can back in the garage. I went into that booth that summer and told it, because I had to tell something, and I couldn't tell a person.
priya.d: That's my worst thing. Not that I did it. That I sat there for four hours and I don't know, I genuinely don't know, what would have happened if the sun had come up an hour later.
? "You drove home. That's what happened."
 [fx priya:8]
 priya.n: That's what she said. Through the wall, in that silly voice changer. "You drove home, love." I'd forgotten that till this week.
? Say nothing. Let it sit
 [fx priya:6]
 ~ She sits with it. So do you. After a while she takes your hand without looking at you, very formally, as though she's signing for a parcel.
[sum In the Quiet Room, Priya told you about the man who found her from a photo of a church spire, and the night in 2021 she sat outside his house with a petrol can until the sun came up.]
`;
SC.priya4=`
[bg noc]
[meet sunny]
~ The NOC. Priya and Sunny, two women who've been running the con's network from opposite ends of the building all week without ever being in the same room, standing in front of the same screen with their arms folded in exactly the same way.
priya.n: The noon broadcasts. They don't come from outside. They come from inside the hotel's own network. Something on a cable.
sunny.n: The hotel's network's a mess. Fifteen years of cables nobody labelled. There's a run that goes under the garden and stops dead in a wall that isn't on the plans.
[game pipe n=3 title="Trace it" who=sunny mult=2]
sunny.s: There. Basement. Under the garden. A switch port that's been up for twenty years with one device on it and nothing else, and the device phones home every night at three. Every night but Tuesday.
* Every night but the first one she didn't check in.
[flag traced]
priya.n: Sunny. Owen told you to wipe the raw logs.
sunny.a: Owen tells me a lot of things.
priya.n: Did you?
~ Sunny looks at Priya. Then at you. Then she reaches under the desk and pulls out a battered external drive with a sticker on it that says DO NOT in her handwriting.
sunny.n: I'm not supposed to have this. I've got it. I've been looking at it every night like it's a bomb.
[flag sunny_logs]
priya.h: Good. Three copies. One in your shoe.
sunny.n: I don't put things in my shoe.
priya.n: You do now.
[sum Priya and Sunny traced the noon broadcasts to a cable that ends in a wall under the hotel garden. And Sunny never wiped the raw badge logs.]
`;
SC.priya5=`
[bg quiet]
~ The Quiet Room again, late, when it's empty. Priya is sitting on the floor with her back to a bean bag and both her phones in her hand.
priya.n: I'm going to do something. Don't make it a thing.
~ She turns off the first phone. Then the second. She puts them face down on the carpet, as far from her as her arm goes, like Pam's at the bar.
priya.n: That's the first time I've done that in five years. Off. Not airplane mode. Off.
priya.d: If anything happens in the next hour I won't know. Nobody can see where I am. Except you.
? "Then I'll keep watch."
 [fx priya:10]
 priya.h: That's the most romantic thing anyone's ever said to me and it's a security posture.
? Sit down next to her and turn yours off too
 [fx priya:12]
 ~ You do. The two dark phones lie side by side on the carpet. The room is so quiet you can hear the building breathe.
 priya.n: Oh. Oh, that's. Okay. That's a lot. That's a good lot.
~ For an hour nobody can find either of you. She leans her head on your shoulder at minute four and doesn't move until minute sixty, and at minute sixty she says "again tomorrow?", and means it.
[flag priya_ready]
[sum Priya turned both her phones off for an hour, for the first time in five years. Nobody could see where she was, except you.]
`;
