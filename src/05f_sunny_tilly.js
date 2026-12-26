/* ============ SUNNY and TILLY ============ */
/* Sunny: NOC lead. Works under Owen. Has the raw badge logs he wants gone. Covered up a breach once, never again. */
SC.sunny1=`
[bg noc]
~ The NOC at three in the morning: the screens, the hum, the cold. Sunny has her feet on the desk and a radio on her chest like a cat, and three alarms going that she's ignoring because they're not the important three.
sunny.n: Sit. Make yourself useful. That screen. When a line goes red, tell me. When two go red, shout.
[game pipe n=3 title="Night shift" who=sunny mult=3]
sunny.h: Not bad. You've got the stare. The NOC stare. Like you're watching a pan of milk.
sunny.n: Four thousand people's packets go through this room. Every search, every message, every "how do I tell if my badge is tracking me". I don't read them. I could. I don't. That's the job. It's the only job.
sunny.d: And now my boss wants a list of where seven people are, twice a day. And I give it to him. Because he's my boss.
? "Stop giving it to him."
 [fx sunny:4]
 sunny.a: And then he does it himself, with my login, and I'm the one in the log. You learn things, in a NOC.
? "Who's on the list?"
 [fx sunny:6]
 sunny.n: Tilly Marsh. Marge. The lifeguard. A woman called Ashworth from Thursday. Victor Hale, which is interesting. You.
 sunny.o: And until Tuesday, Pam Teague. He looked her up at two minutes to one. I keep coming back to that.
[sum You worked a night shift in the NOC with Sunny. She's been giving Owen a list of where seven people are, twice a day, because he's her boss.]
`;
SC.sunny2=`
[bg noc]
~ 23:40. Sunny is sitting in front of a terminal with a command typed and not run. Her finger's on the key. It's been on the key for a while.
sunny.n: Twenty minutes. Owen said midnight. Wipe the raw captures. "Data protection." Every badge, every minute, since Monday. Gone.
sunny.d: I've done this before. Not this. Something like this. My last job. My boss said "make it go away" and I made it go away, and I've been sorry for three years.
? "Keep a copy. Wipe the rest. He'll never know."
 if aff('sunny')>=12||f('asked_sunny')
  [fx sunny:8]
  [flag sunny_logs]
  ~ She looks at you for a long moment. Then she plugs in a battered external drive with DO NOT written on it in marker, copies four days of a building's every movement onto it, and runs the wipe on the rest.
  sunny.n: If anyone asks, I'm terrible at my job. I've lost a drive. Drives get lost all the time.
 else
  [fx sunny:2]
  sunny.n: I don't know you well enough to go to prison for you.
  ~ She runs the wipe. Then she sits there with her hands in her lap, looking at the screen saying COMPLETE.
? "Don't run it. Tell him no."
 [fx sunny:6]
 sunny.a: You don't tell Owen no. You tell Owen "yes, Owen" and then you do what you were going to do.
 if aff('sunny')>=10
  ~ She copies it first. Then she runs it. Then she says "yes, Owen" to the empty room, in exactly his voice, and laughs, and stops.
  [flag sunny_logs]
? Say nothing. It's her decision
 [fx sunny:6]
 ~ She takes her finger off the key. She takes a drive out of a drawer. She doesn't say anything either.
 [flag sunny_logs]
[sum At 23:40 Sunny sat in front of a command that would wipe four days of the con's badge logs, because Owen said midnight.]
`;
SC.sunny3=`
[bg carpark]
~ The car park, two in the morning. Concrete, strip lights, the smell of petrol and wet tyres. Sunny's sitting on the bonnet of a hatchback that isn't hers, with two cans of something that claims to be coffee.
sunny.n: I come down here to breathe. The NOC's got no windows. Neither has this, but it's got a ramp, and the ramp's got sky at the top.
sunny.n: You asked me why I'm like this about the logs. Here's why.
sunny.d: My last job. A hospital trust. Somebody left a database open to the internet for nine months. Forty thousand patients. Names, conditions, what they were being treated for. I found it. I reported it to my boss.
sunny.d: He said the reputational risk was "disproportionate". He said nobody had accessed it, probably. He said close it and don't write anything down. I closed it. I didn't write anything down. Nobody was ever told.
sunny.n: I told the Moth in 2023. I said, "Forty thousand people don't know someone could've read about their cancer." She said, "Then the next time, write it down." So I write everything down now. Everything.
? "You kept the logs this time."
 [fx sunny:8]
 sunny.h: I kept the logs this time. Yeah. Took me three years and a dead woman.
? "Forty thousand people still don't know."
 [fx sunny:6]
 if clue('part4')
  sunny.d: On Sunday they might. I've been thinking that might be the best thing that box does all week.
 else
  sunny.d: There's a form. On the regulator's website. I open it about once a month. I've got as far as page two.
[sum In the car park at two in the morning, Sunny told you what she covered up at the hospital trust: forty thousand patients, nine months, and her boss saying "don't write anything down".]
`;
SC.sunny4=`
[bg carpark]
[meet petra]
~ The car park, by a battered white van with its back doors open and three radios on a camping table inside. Petra in overalls with a soldering iron. Sunny in hi-vis with her arms folded. They've known each other for a total of nine minutes and they're already arguing.
petra.n: Con Ops radios are analogue. Channel four. He's on it every hour.
sunny.n: I know what channel he's on. I set up the channels.
petra.h: Then why haven't you jammed him?
sunny.a: Because it's illegal, and also because I hadn't thought of it.
~ An hour later: a little box Petra's built, a laptop of Sunny's, and the van's roof aerial. They can't jam it. That really is illegal, Sunny says, quite firmly. But they can hear it, and they can tell, by the way the signal moves between the van and the NOC's mast, where the radio is in the building.
[game pipe n=3 title="Channel four" who=sunny mult=2]
petra.h: There. That's him. Level 2, Con Ops. Walking towards the hotel. Sunday, wherever he goes, we'll know a minute before he gets there.
[flag radio_track]
sunny.n: That's... actually that's very good. I hate that it's very good.
petra.n: I know. I'm very good. Nobody ever believes it because of the overalls.
[fx sunny:4 petra:4]
[sum Sunny and Petra built a way to follow Owen's radio round the building. On Sunday, wherever he goes, they'll know a minute before he gets there.]
`;
SC.sunny5=`
[bg conroof]
~ The convention centre's roof. Gravel, air vents, Astrid's big antenna in the corner, the Halcyon's tower lit up across the lane. Sunny lies down on her back on the gravel with her radio on her chest, like she's been shot.
sunny.n: Don't panic. I'm fine. I'm lying down. I never lie down. The radio's always going.
~ She takes it off her chest. She looks at it. She switches it off. The little red light goes out.
sunny.d: Four thousand people. Ten minutes. Somebody else can hold them for ten minutes.
? Lie down next to her
 [fx sunny:12]
 ~ The gravel's cold through your hoodie. Above you, nothing but orange cloud and a plane blinking towards the airport.
 sunny.h: This is the best ten minutes I've had all year.
 ~ She finds your hand on the gravel without looking.
? "Take twenty."
 [fx sunny:10]
 sunny.s: Twenty? Twenty. You're a very bad influence.
 sunny.h: Lie down, then. If I'm going to be irresponsible I want company.
sunny.n: When this is done. Monday. I'm going to take a week off and sleep for six days and on the seventh I'm going to take you somewhere with no Wi-Fi.
[flag sunny_ready]
[sum On the con roof, Sunny switched her radio off and lay down on the gravel, for ten minutes, and then twenty.]
`;
/* Tilly: badge designer. Nell's friend at the first con, at eighteen. The first confession the Moth ever heard was hers. */
SC.tilly1=`
[bg badgelab]
~ Tilly's bench. A con badge in pieces under the magnifier, like a patient. She's explaining it to you whether you asked or not, which is how Tilly says hello.
tilly.n: Coin cell. Eight lights. A little chip that talks to the badges near it, so they can play a game, and so you can find your friends. That's all. That's all it's supposed to do.
tilly.n: And the moth ones are different. Look.
~ She plugs your moth badge into a programmer with two fingers, holding her breath. Lines of firmware scroll up a screen.
tilly.n: Secure element. A share. Not a key, a share of one. And this line here.
~ THRESHOLD 4 OF 7.
[clue shamir]
tilly.d: Any four of them make the key. Three of them make nothing. She asked me to make it so that no one person could ever decide. Not even her.
tilly.n: I thought it was beautiful, when I built it. It's the most careful thing I've ever made.
? "It is beautiful."
 [fx tilly:8]
 tilly.h: You think so? I didn't know if it was beautiful or just complicated. Sometimes they're the same.
? "Who has the other six?"
 [fx tilly:4]
 tilly.n: She never told me. "The people who were there." I've got one. I can guess some of the rest. I don't want to guess.
[sum Tilly showed you what's on the moth badges: one share of a key each. Threshold four of seven. "So that no one person could ever decide. Not even her."]
`;
SC.tilly2=`
[bg badgelab]
~ Tilly has a shoebox on her bench, with tape on the corners where it's been opened and shut a lot. Inside: a 2006 badge. A laminated card with a hole punched in it, a red lanyard, and in marker: tm.
tilly.n: The first one. I made forty of these with a laminator in my mum's kitchen. I was eighteen. I thought it was the most important thing that had ever happened to anyone.
tilly.n: There was a girl there called Nell. Nineteen. A violin case everywhere she went. She was the only other person my age in the whole building. We sat on the stage at the back and ate crisps and she laughed at everything. With her whole face. Nobody laughs with their whole face. She did.
[clue tillynell]
tilly.d: We were friends for three days. Three. I've thought about her every day for twenty years.
? "What happened to her, Tilly?"
 [fx tilly:4]
 if clue('part1')
  tilly.d: You know what happened. You've heard the parts.
 else
  tilly.d: She went up on the roof. This roof. That's what happened. They said it was for some air.
 tilly.n: I'll tell you what I did. Not today. I've never said it to a person. Only to a phone.
? Sit with her and look at the old badge
 [fx tilly:8]
 ~ You turn it over in your hands. tm, in marker, a little smudged. Twenty years of a shoebox.
 tilly.h: She drew a violin on the back of mine. Look. Under the tape. A little violin.
[sum Tilly showed you her badge from the first con, laminated in her mum's kitchen. She was eighteen, and for three days her only friend there was Nell, who laughed with her whole face.]
`;
SC.tilly3=`
[bg badgelab]
~ The Badge Lab, after midnight, everyone gone. Tilly has turned off every iron in the room and every light except the one over her bench.
tilly.n: I'm going to say it to a person. You. Once.
tilly.d: On the Saturday night Nell told me she'd been arrested when she was seventeen. Something small. A website. She was frightened somebody at the con knew. She made me promise not to tell.
tilly.d: And I told Pam. Because Pam was a grown-up, and kind, and I was worried. I said, "Is Nell in trouble? Somebody might know she was arrested." And Pam said, "Thank you for telling me, Tils."
tilly.n: Six hours later it was on the projector.
tilly.d: I went into the booth the next year. The very first night it existed. I was the first one in. I said, "I killed my friend," and the Moth said, "No, you didn't, love," and I said, "Yes, I did," and I walked out.
if clue('part2')
 tilly.n: That's T. That's what T. did.
else
 tilly.n: It's coming out. Pam said she'd call me T. She said nobody would know who T. was. Everybody's going to know who T. was.
? "You were eighteen and you were worried about her. You didn't put it on a screen."
 [fx tilly:10]
 tilly.d: I gave it to the person who did.
 > You gave it to someone you trusted.
 ~ She puts her face in her hands.
? Hold her hand. Don't say anything
 [fx tilly:10]
 ~ Her hand is covered in little burns, years of them, white and shiny. She holds on very hard.
if keyAt('tilly')==='tilly'
 tilly.n: Here. Take mine. I can't be one of the four. I can't be the one who decides. I already decided once.
 [call giveKey('tilly','me')]
elif hasKey('tilly')
 tilly.n: You've got mine already. Keep it. Don't give it back. Please don't ever give it back.
else
 tilly.d: They took mine. Out of the drawer. I keep thinking, good, I didn't want it anyway. And then I keep checking the drawer.
[sum After midnight in the Badge Lab, Tilly told you what T. did: Nell told her a secret on the Saturday, and she told Pam, because she was worried. Six hours later it was on the projector. The first confession the Moth ever heard was hers.]
`;
SC.tilly4=`
[bg pool]
[meet wren]
~ The pool, closed, blue lights under the water. Tilly at the edge in her dungarees, holding the shoebox. Wren on the lifeguard chair, very still, the way she goes when something matters.
tilly.d: I'm Tilly. Tilly Marsh. I'm T.
wren.n: I know who you are. I've known for two years. You walked past this pool last July with a towel round your neck and I hid in the float cupboard.
tilly.d: I told. I told Pam. She was my friend and she trusted me and I...
~ Wren gets down off the chair. She comes over and stands in front of Tilly, a head taller, red hoodie, whistle, and for a second you don't know what she's going to do.
wren.n: You were eighteen.
tilly.d: That's not...
wren.a: You were eighteen. My mum was forty-four. Marge was forty-three. Pam was thirty-three. Victor was thirty-two. They were the grown-ups. You were the kid who sat on the stage eating crisps with my sister.
~ Tilly makes a noise you've never heard an adult make.
~ Wren puts her arms round her. Awkwardly, all elbows, like nobody's hugged her back in a while either.
wren.d: She wrote about you. In her diary. Mum's got it. "Met a girl called Tilly who makes badges. She's the best person here."
[flag tilly_wren]
[flag tilly_stage]
[fx tilly:6 wren:6]
[sum Tilly met Nell's sister at the edge of a dark pool. "You were eighteen," Wren said, and then she said what Nell wrote in her diary about Tilly.]
`;
SC.tilly5=`
[bg badgelab]
~ The Badge Lab, Saturday night. Tilly has a small box on her bench, wrapped in brown paper and a bit of red lanyard for a ribbon.
tilly.n: I made you something. Don't open it in front of me. Open it in front of me.
~ A badge. Not a con badge, not a moth. A little round board the size of a coin, with one LED in the middle, warm white. On the back, in the solder mask, your handle, and under it: tm.
tilly.n: It does one thing. When I'm near, it lights up. Only for my badge. Nobody else's.
tilly.h: It's very stupid. It's the stupidest thing I've ever made. I made it in an hour. I made it four times because I kept getting it wrong.
? "It's not stupid."
 [fx tilly:12]
 ~ The LED is on. It's on because she's standing right there, as close as she's ever stood to you, looking at the floor.
 tilly.d: It's on. Look. It knows.
? Pin it on, right now
 [fx tilly:12]
 ~ You pin it next to the moth. It lights up straight away. Tilly makes a small sound and covers her face with both hands and looks at you through her fingers.
tilly.n: On Sunday I'm going to stand up there. With Marge, if she does. With Linda, if she does. By myself if nobody does. I'm going to say "I'm T." I've decided.
[flag tilly_ready]
[flag tilly_stage]
[sum Tilly made you a badge with one light in it, that only lights up when she's near. It lit up straight away.]
`;
