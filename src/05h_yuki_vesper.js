/* ============ YUKI and VESPER ============ */
/* Yuki: speedrunner, glitch hunter. Has chased KERNEL's scores for three years. Once faked a run by splicing two. */
SC.yuki0=`
[bg arcade]
~ The Retro Arcade on Level 1: forty cabinets, all original boards, a carpet of space invaders. At the Galaga machine a tiny woman in a red varsity jacket and enormous headphones is playing with such focus that the air round her seems to have gone still.
~ The screen says GAME OVER. The high score table comes up. Every line, top to bottom: KERNEL.
yuki.a: Argh. ARGH. Every board. Every single board.
[meet yuki]
yuki.n: Yuki. Speedrunner. That's KERNEL. KERNEL's held every score in this room for as long as anyone's been coming. I've been trying for three years. I've got close on Galaga. Close isn't anything.
? "Play me. Two-player."
 [fx yuki:6]
 ~ You lose. You lose so badly the machine seems embarrassed for you. Yuki laughs, properly, for the first time, and pushes her headphones down round her neck.
 yuki.h: That was terrible. Again. Now. I need someone to beat.
? "Who's KERNEL?"
 [fx yuki:4]
 yuki.n: Nobody knows. That's the point. Initials don't have faces.
[sum Yuki, in the Retro Arcade: every high score in the room belongs to someone called KERNEL. She's been trying to beat them for three years.]
`;
SC.yuki1=`
[bg arcade]
~ Yuki has a notebook full of KERNEL. Dates, times, scores, the cabinet, in tiny precise handwriting going back three years.
yuki.n: KERNEL only ever plays at the con. Never online. Never at any other arcade. Always late. Always the first night.
if day()>=2
 ~ She turns to the newest page. Galaga. KERNEL. 412,880. Tuesday, 00:31.
 [clue kernel]
 [ach kernel]
 yuki.d: That's KERNEL's best ever. Forty minutes before the lady fell. I've been looking at it all morning.
 if wit('yuki')
  yuki.d: I was here. I was at the Dig Dug machine. A lady in a cardigan came in at ten past twelve and played Galaga for twenty minutes and got the best score I've ever seen anyone get and typed KERNEL and laughed.
  yuki.n: She said, to nobody, to the machine, "I'm meeting someone on the roof, wish me luck." And she went out. And there was a man at the door waiting for her. Brown cardigan. Beard. He'd been there a while. He didn't come in.
  [clue doorway]
  yuki.d: I didn't know who she was. I just thought, that's a good score. That was all I thought.
? "People don't set personal bests on their way to kill themselves."
 [fx yuki:8]
 yuki.a: No, they don't. You don't go out on your best run. You go out on your worst.
? "KERNEL was Pam."
 [fx yuki:6]
 yuki.d: Yeah. I know. I worked it out on Tuesday. I've been chasing a dead woman's scores for three years and she never once knew I was.
[sum Yuki's notebook of KERNEL: always the first night, always late. The newest entry: Galaga, Tuesday, 00:31, KERNEL's best ever.]
`;
SC.yuki2=`
[bg security]
[sfx kettle]
~ The security office: one man and a kettle, as advertised. The man is asleep. Yuki is at his recorder with a USB stick and the absolute calm of someone who has done frame-counting for nine hours straight before.
yuki.n: Don't wake him. He's been on since six. I asked him nicely and he said "fine, love, just don't break it" and fell asleep. That's consent.
yuki.n: The camera on the hotel's thirteenth-floor service stair. Monday night. I'm going to go through it frame by frame. If anything's been touched, I'll see it. I can always see it.
[game spot keys=cctv title="Frame by frame" who=yuki mult=4]
~ It takes her forty minutes and you holding the torch. Then she sits back.
yuki.a: There. One frame it's 01:03. The next frame it's 01:19. Same dust on the lens. Same light. Sixteen minutes, gone, and the recorder knows: it logged the edit. 02:10, a Con Ops login.
[clue cut]
yuki.n: Do you know how I know what a cut looks like? Not from looking. From making one.
[sum In the security office, while the guard slept, Yuki went through the stair camera frame by frame and found sixteen minutes cut out with a Con Ops login.]
`;
SC.yuki3=`
[bg arcade]
~ The arcade after closing, every cabinet in attract mode. Yuki sitting on the floor with her back against KERNEL's Galaga, legs out, headphones off.
yuki.n: When I was seventeen I faked a world record. Not a big game. A small one. Two good runs, spliced together at a loading screen where you can't see the join. I was so good at it nobody saw the join for eight months.
yuki.d: Then somebody did. Frame by frame. The way I did the stair camera. They found the one frame where the music skips. I was banned for a year, everywhere, and everyone I'd ever played with said what you'd expect.
yuki.n: I told the Moth. At nineteen. I said "I'm a liar who's good at making lies look true." She said, "So use it to see when other people are doing it." So I did. I'm the best in the world at finding cuts now. Because I made one.
yuki.d: And then I tried to do it for real. On stage. In front of two thousand people. And I choked on a frame trick I'd done a thousand times. The clip's still out there. "Girl cries at speedrun." Four million views.
? "You found Owen's cut. Nobody else could have."
 [fx yuki:10]
 yuki.h: Nobody else could have. I know. That's the only good thing that ever came out of it.
? "Show me the clip."
 [fx yuki:8]
 ~ She hesitates. Then she shows you. A girl at nineteen on a big stage, her hands shaking, the frame trick going wrong, her face crumpling. Four million views. She's never once watched it with someone.
 yuki.d: ...that's the first time I've watched it with a person. It's worse. It's also better.
[sum In the closed arcade, Yuki told you she faked a world record at seventeen by splicing two runs. That's how she knows what a cut looks like.]
`;
SC.yuki4=`
[bg stream]
[meet juno]
~ Juno's pod, ring light blazing, ninety thousand people. Yuki on the stool in front of a retro cabinet Juno has had wheeled in on a trolley, headphones on, completely calm.
juno.h: Chat. CHAT. This is Yuki. Yuki is going to beat a world record. Live. Now. On my stream. No pressure. Loads of pressure. All of the pressure.
~ The clip's in everyone's head. "Girl cries at speedrun." Chat's already posting it.
~ Yuki doesn't look at chat. She looks at you, standing behind Juno's camera, and does a tiny thing with her eyebrows, and starts.
[game jump n=3 title="Frame-perfect" who=yuki mult=4]
~ She doesn't choke. The frame trick goes. Then the next one. Nine minutes thirty-seven. One second under.
~ Juno screams. Chat screams. Yuki takes her headphones off and looks straight at you, not at the camera, and does the smallest smile anyone has ever done.
if f('framed')
 juno.n: Chat. While you're here. That badge log Con Ops posted on Friday? Yuki can show you, line by line, how a log gets edited. Want to see?
 yuki.h: I would love to show ninety thousand people how a log gets edited.
else
 juno.n: Chat. While you're here. You know how the hotel says its stair camera "had a glitch" on Monday night? Yuki can show you what a glitch looks like, and what a cut looks like. Want to see?
 yuki.h: I would love to show ninety thousand people what a cut looks like.
[flag yuki_stream]
[fx yuki:6 juno:4 clout:6]
[sum Yuki played live on Juno's stream and beat the record by one second, looking at you the whole time, not the chat.]
`;
SC.yuki5=`
[bg arcade]
~ The arcade, after hours, all yours. Yuki has the owner's keys. You don't ask how. Every cabinet's on free play.
yuki.n: Two-player. Galaga. I'm going to beat KERNEL tonight or die trying. You're going to help.
~ You don't help. You're terrible. But somewhere around the fourth stage Yuki stops trying to beat KERNEL and starts trying to keep you alive, steering her ship to take hits meant for yours, laughing.
~ GAME OVER. The table comes up. KERNEL, at the top. Underneath, for the first time in its history, a different name. Yours. Twelve points ahead of Yuki.
? "You let me win."
 [fx yuki:12]
 yuki.a: I did not. I'd never. That's a lie and I'm deeply insulted.
 yuki.h: ...I let you win.
? "You let me have second place under her."
 [fx yuki:12]
 yuki.d: KERNEL stays top. Forever. I'm never beating it now. I don't want to.
~ She leans against the cabinet, shoulder to shoulder with you, the attract mode lighting both your faces in alternate blue and red.
yuki.n: I like you. Frame-perfect. One go. No splices.
[flag yuki_ready]
[sum After hours, the arcade was yours. Yuki let you win. She says she didn't.]
`;
/* Vesper: singer. Six years on Victor's arm. He asks her to be nice to you. She knows the safe. */
SC.vesper1=`
[bg lumenlounge]
~ The Lumen Lounge after the second set. Vesper is at the piano with the lid down, a glass of something amber in front of her, her shoes off under the stool.
vesper.n: Sit. The second set's for people who stay, and you stayed.
vesper.n: I'll save us both some time, darling. Victor asked me to be nice to you this week. "Find out what the kid's got. Be charming. You're good at charming."
? "And are you being nice to me?"
 [fx vesper:6]
 vesper.o: I'm telling you he asked me to. That's the opposite. That's the least nice thing I've done to Victor in six years.
? "Why tell me?"
 [fx vesper:8]
 if f('refused_victor')
  vesper.n: Because I watched you say no to him on Tuesday. Nobody says no to him. Six years I've waited to see it done, and it was a kid in a hoodie with a badge.
 elif f('victor_held')
  vesper.n: Because I watched him hand your badge back on Tuesday. He didn't want to. I've seen him give away cars with less trouble. So now I'm curious, darling, and that's never been good for anybody.
 else
  vesper.n: Because on Tuesday he asked you a question and you asked him one back. I lost my place in the song. Six years, and I've never lost my place.
vesper.n: I'm not on your side. I want that clear. I'm not on anyone's side. I'm a singer. I stand at the front and everyone looks at me and nobody listens.
[sum After her second set, Vesper told you Victor had asked her to be nice to you, and find out what you've got. She's not on your side. She told you anyway.]
`;
SC.vesper2=`
[bg pool]
~ The hotel pool, early, before Wren's on. Vesper in a black swimsuit, sitting on the edge with her feet in the water, no makeup, her hair tied up, looking ten years younger and much more tired.
vesper.n: Six years. He found me singing in a hotel in Lisbon. He said, "You're wasted here." I wasn't. I was happy there. I didn't know that yet.
vesper.n: A flat. A contract. The Lounge every year. Dinners. I stand next to him and he tells stories and I laugh in the right places. There's one story he tells at every dinner. The first con. The projector. "I was a kid with a big mouth." He always stops just before the end. Everyone laughs.
[clue vesperword]
vesper.d: I went into that booth in 2021. I told it I'd watched his security take a man's phone and laptop off him in a car park, and the man's company was gone a month later, and I'd said nothing, and gone to dinner, and laughed in the right places.
? "Leave him."
 [fx vesper:6]
 vesper.a: Darling, it's not a boyfriend. It's a contract. With a very good lawyer. Leaving is a legal process.
 vesper.n: ...but I've started reading the contract. For the first time. That's something.
? Put your feet in the water next to hers
 [fx vesper:8]
 ~ It's cold. She doesn't say anything. After a while she leans her shoulder against yours, the way people do on a bus, as if by accident.
[sum At the pool, early, no makeup, Vesper told you about six years on Victor's arm, the story he tells at every dinner, and what she told the booth in 2021.]
`;
SC.vesper3=`
[bg lumenlounge]
~ The Lumen Lounge, between sets. Vesper is writing something on a napkin in eyeliner pencil, because it's what she's got.
vesper.n: Suite 1313. The wardrobe. A hotel safe with a keypad. He thinks I don't watch his hands. I watch everyone's hands. It's the only part of a person that doesn't perform.
~ She folds the napkin and holds it out. Four numbers.
vesper.d: Two, zero, zero, six. He's very sentimental, for a man with no feelings.
? Take the napkin
 [fx vesper:8]
 [flag vesper_safe]
 vesper.n: If you open it, you didn't get that from me. If you get caught, you didn't get that from me. If you're a very good person and you don't use it at all, burn it and you still didn't get it from me.
? "Could you take it out for me? His badge?"
 [fx vesper:6]
 vesper.s: Could I? Darling. I could take it out and put it back and do my lipstick in between.
 vesper.n: I'll think about it. That's not a no. It's a very expensive "maybe".
 if aff('vesper')>=30
  ~ An hour later a waiter brings a glass of water to your table. Under the coaster is a black badge with a white moth on it.
  [call giveKey('victor','me')]
  [flag vesper_took]
 else
  [flag vesper_safe]
  ~ She tucks the napkin into your top pocket anyway.
[sum Vesper wrote four numbers on a napkin in eyeliner: the safe in Suite 1313. Victor is very sentimental, for a man with no feelings.]
`;
SC.vesper4=`
[bg bar]
[meet bea]
~ The hotel bar, last orders. Vesper at the bar in her stage dress, the only time all week you've seen her on the wrong side of a counter. Bea polishing a glass she's already polished.
bea.n: You're the singer. Victor's singer.
vesper.o: I'm a singer. Victor pays for the room.
bea.n: Six years I've watched you walk in on his arm and laugh at his stories. I've drawn you twenty times.
vesper.s: Twenty?
~ Bea turns the sketchbook round. Page after page of Vesper at Victor's table. In every one, Bea has drawn her hands. Clenched, in all of them. Under the table, where Victor can't see.
vesper.d: ...nobody's ever drawn my hands.
bea.n: I always draw the hands. People do their faces for you.
~ Vesper turns the pages back to the first one and goes through them again. Then she takes off the earpiece she wears when she sings, the one Victor's security talks to her through, and drops it in Bea's ice bucket.
vesper.h: Pour me something, darling. Something I choose.
[flag vesper_free]
[fx vesper:6 bea:6]
[sum Bea showed Vesper twenty drawings of her at Victor's table, hands clenched under it in every one. Vesper dropped her earpiece in the ice bucket.]
`;
SC.vesper5=`
[bg roof]
~ The hotel's roof terrace, after midnight, the pool lit up and empty. No piano. No microphone. No earpiece. Vesper in a coat over her stage dress, barefoot on the tiles.
vesper.n: I've sung for six years for rooms full of people who were looking at the man next to me. I want to sing one song for one person who's looking at me.
~ She sings. Not jazz. Something older, simpler, a song someone's grandmother sings. Her voice in the open air is smaller than in the Lounge, and much better.
~ When she's finished, the city carries on underneath you, and somewhere a night bus sighs.
? "That was for me?"
 [fx vesper:12]
 vesper.h: Darling. Who else is up here.
? Kiss her
 [fx vesper:12]
 ~ She kisses you. Her feet are freezing on the tiles, so she stands on yours, and she's laughing before it's over, at herself, at the coat, at six years.
vesper.n: I gave notice. Tonight. In writing. My lawyer says it's a disaster. I've never been happier about a disaster.
[flag vesper_ready]
[sum On the roof, no microphone, no earpiece, Vesper sang one song for nobody but you. She'd given Victor her notice that night.]
`;
