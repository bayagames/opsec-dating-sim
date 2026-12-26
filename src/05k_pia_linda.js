/* ============ PIA and LINDA ============ */
/* Pia: busker at Central Station. Pam paid her to learn "Lacewing". Sleeps at the station. Froze at an audition. */
SC.pia1=`
[bg station]
~ Central Station, the concourse, mid-afternoon. Pia in her spot by the departures board, playing something by Bach to a crowd of nobody, and doing it beautifully anyway.
pia.n: You came back. Most people just come through.
pia.d: I saw the news. The lady at the con. It said "fifty-four, attending a technology event". I knew it was her before it said. I don't know how.
pia.n: She came every Thursday. Two years. She'd stand right there, by the bin, the same place every time, with her eyes shut, and I'd play it, and she'd say "thank you, love" and get the 14:20.
pia.d: She never once told me her name. I called her the Thursday lady. In my head. To the pigeons.
? "Her name was Pam."
 [fx pia:6]
 pia.n: Pam. Huh. That's a nice name. It's a bit short for her. She felt like a longer name.
? "She asked about your E string. The one that snapped."
 if f('pam_pia')
  [fx pia:10]
  pia.s: She what?
  > On Monday night. She said "on three strings, did she", and then she didn't say anything for a while.
  pia.d: ...oh. Oh. Okay. Give me a minute. Give me a minute.
 else
  [fx pia:4]
  pia.n: She'd have liked that. Playing it on three. She liked things that kept going when they shouldn't.
~ She tucks the violin under her chin and plays something else. Not "Lacewing". Something with no name, that she seems to be making up as she goes, for the bin where a woman used to stand.
[sum Pia told you about the Thursday lady: two years, the same spot by the bin, eyes shut, "thank you, love", and the 14:20.]
`;
SC.pia2=`
[bg station]
~ The station after the evening rush. Pia has moved her case to the far end of the concourse, away from the board, where it's quieter.
pia.n: I'm going to play it properly. All of it. The way I never play it for money. You don't have to put anything in the case.
~ She plays "Lacewing". Not the eight bars you heard the first time. The whole thing: a verse that climbs, a bit in the middle that goes somewhere sad and doesn't stay there, a last section that's almost a dance. It's four minutes long. The station keeps going round it like water round a stone.
[clue song]
pia.n: She hummed it to me. Twice, the first time. I wrote it down on a napkin. She said a girl wrote it, a girl who used to play here, before my time. She said the girl played it on Thursdays.
pia.d: I've been playing a dead girl's song for a dead woman for two years, and I didn't know either of them, and it's the thing I'm proudest of.
? "Nell. Her name was Nell."
 [fx pia:8]
 pia.n: Nell. Pam and Nell. That's... I've got their names now. I didn't have either of them on Monday.
? Put a fiver in the case anyway
 [fx pia:6]
 pia.o: I said you didn't have to.
 pia.h: Thank you. I'll buy strings. She'd have wanted strings.
[sum At the quiet end of the concourse, Pia played "Lacewing", all of it, the way she never plays it for money. A girl wrote it, Pam told her. A girl who played here on Thursdays.]
`;
SC.pia3=`
[bg platform]
~ Platform 4 after the last train. Empty, cold, the iron roof full of pigeons settling. Pia is sitting on a bench with her case on her lap and a sleeping bag rolled up under the bench, which she hasn't mentioned.
pia.n: You've noticed the sleeping bag.
? "I've noticed the sleeping bag."
 [fx pia:6]
? "What sleeping bag?"
 [fx pia:8]
 pia.h: Liar. You're nice. You're a nice liar.
pia.n: Nine months. Since the summer. The night staff let me use the waiting room. Gerald on the barriers brings me a tea at five. It's fine. It's mostly fine.
pia.d: I was at a conservatory. I had a scholarship. In my second year I had the big audition, the one that decides everything, and I walked out on the stage and I couldn't lift my arm. Just couldn't. I stood there for a minute and a half with the bow at my side.
pia.n: I never went back. Couldn't pay the rent without the scholarship. Couldn't tell my mum. She thinks I'm still there. She tells her friends about my recitals.
pia.d: I play for strangers because strangers don't mark you. They just walk past or they don't.
? "You can lift your arm now. Every day. I've watched you."
 [fx pia:10]
 pia.s: ...I can, can't I. I did it about four hundred times today.
? "Tell your mum."
 [fx pia:6]
 pia.d: Not yet. Maybe. When I've got something to tell her that isn't just the bad half.
[sum On Platform 4 after the last train, Pia told you about the audition where she couldn't lift her arm, and the waiting room the night staff let her sleep in.]
`;
SC.pia4=`
[bg station]
[meet mira]
~ Central Station, late. Pia playing to an empty concourse. Mira, silver hair under a hood, standing by the bin. The same bin.
~ Pia starts "Lacewing". Mira's head comes up like a dog hearing its name.
mira.s: Where did you learn that?
pia.n: A lady taught me. A Thursday lady. She hummed it.
mira.d: My mother. That was my mother.
if f('bar7')
 ~ Mira walks over. She stands in front of Pia, very close.
 mira.n: You're playing the seventh bar right. She never sang it right. Who taught you it right?
 pia.n: Nell. There's a tape.
 mira.d: ...she used to play it to get me to sleep. I was ten. I knew that tune before I knew my times tables.
 [clue babysat]
 ~ Pia plays it again from the top. Mira hums the seventh bar with her, very quietly, a beat late, like somebody finding a light switch in a house they used to live in.
else
 ~ Mira walks over. She stands in front of Pia, very close, and hums the seventh bar. Not the way Pia plays it. Slightly different. Higher, and then down.
 mira.n: That's how it goes. That bar. Nell played it like that. I was ten. She used to play it to get me to sleep. I knew it before I knew my times tables.
 [clue babysat]
 [flag bar7]
 pia.s: That's the bar I've been getting wrong.
 mira.h: My mother always sang it wrong. She had a terrible ear. She'd have hummed it wrong to you.
 ~ Pia plays it again with Mira's seventh bar. It's better. Even you can hear it. The tune stops sounding like it's looking for something.
~ Mira doesn't cry. She stands there with her eyes shut, by the bin, where her mother used to stand.
[fx pia:6 mira:6]
[sum At the station, Mira heard Pia playing "Lacewing" and hummed her the seventh bar the way Nell played it, the way Pam always hummed wrong.]
`;
SC.pia5=`
[bg platform]
~ Platform 4 after the last train. The departure board says nothing. The pigeons are asleep. Pia has her violin out and nobody to play it to but you.
pia.n: One more song. Not for money, and not for Pam or Nell either. This one's yours.
~ It's something she wrote. You can tell. It's not finished; it stops in the middle of a phrase and she laughs and starts it again from the top.
pia.n: It hasn't got an ending yet. That's on purpose. I'm going to finish it when I know how this week ends.
pia.n: And on Sunday. At the keynote. If you want. I'll play "Lacewing". On a stage. With my arm up.
? "I want."
 [fx pia:12]
 pia.d: Okay. Oh, God. I'm going to need a dress. I'm going to need shoes.
 [flag pia_stage]
? Kiss her
 [fx pia:12]
 ~ She kisses you with the violin still under her arm, carefully, so as not to knock the bridge, and then not carefully at all.
[flag pia_ready]
[sum On Platform 4, after the last train, Pia played one more song, one with no ending yet.]
`;
/* Linda: your boss. "halflight". L. knew. Four scenes. */
SC.linda1=`
[bg terrace]
~ The bar's terrace in the lane, under the heater that works on one side. Linda in her blazer with a tonic water, sitting on the warm side, which she has clearly claimed.
linda.n: Sit on the cold side. You're young. You'll survive.
linda.n: halflight. That was me. Blue hair, a leather jacket I still have and can't wear, and very strong opinions about kernel scheduling. I was quite good. I was better than Victor. I was nearly as good as Pam.
[clue halflight]
linda.n: I was L. The one who sorted the money and booked the basement and made sure there were enough chairs. Somebody has to make sure there are enough chairs.
linda.d: After that night I couldn't do any of it. Not the chairs, not the code, not the jacket. I got a job where risk is a number in a spreadsheet and nothing ever goes up a staircase.
? "You were good at it. I've read your old posts."
 [fx linda:6]
 linda.s: You've read... oh, God. The ones about kernel scheduling?
 > The ones about kernel scheduling.
 linda.h: I was right about all of it, you know. Every one. Nobody listened.
? "Do you miss it?"
 [fx linda:8]
 linda.n: Every day. I fix the printer at Brindle when you're at lunch. Did you know that? I've fixed it four times. You get the credit. I let you.
[sum On the terrace, Linda told you who halflight was: blue hair, a leather jacket, strong opinions about kernel scheduling. She fixes the Brindle printer while you're at lunch.]
`;
SC.linda2=`
[bg library]
~ The library, the green lamps, Linda in a leather chair with her glasses in her hands and nothing to read. She's chosen somewhere she can stand up and walk away from. You notice the door's behind her.
linda.n: Here's the thing I've never said. Not on a train.
linda.n: At four in the morning, that night, Owen came to my room. I was thirty-four, he was twenty-four, a kid who did our website. He was soaked to the skin. He sat on the floor with his back against my door and he said, "I only wanted the phone."
linda.d: That's all he said. Over and over. "I only wanted the phone." I didn't ask what phone. I didn't ask what he meant. I put a towel round him and made him a tea and sat with him until it got light.
linda.n: And at three the next afternoon, when the police came and asked if anyone had seen anything, I said "she went up for some air", like Marge told us to, and I never said a word about the floor or the towel or the phone. For twenty years.
[clue lindasaid]
linda.d: "L. knew." That's what she'll say. She's right. That's all I am. I'm the one who knew.
? "You were frightened."
 [fx linda:8]
 linda.n: I was frightened. Yes. That's never once been a good enough reason, in twenty years of assessing it.
? "You can say it on Sunday. Yourself. Before the box does."
 [fx linda:10]
 [flag linda_stage]
 linda.s: On a stage. In front of four thousand people.
 linda.n: I've given presentations to the board of an insurance company. Four thousand hackers can't be worse than that.
if keyAt('linda')==='linda'&&!f('linda_keeps')
 ~ She takes the black moth out of her bag and puts it on the arm of your chair.
 linda.n: I can't be one of the four. I've already decided something once, by not deciding. You do it.
 [call giveKey('linda','me')]
[sum In the library, Linda told you what she'd never said: at four in the morning Owen came to her room soaked to the skin and said, over and over, "I only wanted the phone."]
`;
SC.linda3=`
[bg library]
~ The library late. Linda's sitting at the big table with a sheet of hotel notepaper and a fountain pen she's borrowed from Noor, writing a letter in a hand that doesn't shake.
linda.n: My resignation. From Brindle. Effective Monday. Eleven years.
linda.n: I'm not resigning because of Sunday. I'm resigning because I've spent eleven years assessing risk at a company that has never once been brave, and I took the job because it would never once ask me to be.
linda.n: Do you know what I'm going to do? I haven't the faintest idea. That's the first time I've said that since I was thirty-four.
? "Linda. Can I say something that isn't about work?"
 [fx linda:10]
 linda.o: You've never once said anything to me that wasn't about work. I've kept a document.
 > I like you. Not as my boss.
 ~ She puts the pen down. She takes her glasses off the chain and holds them, the way she did on the train.
 linda.n: I'm your manager. I'm twenty-eight years older than you. And I was a coward once. I'd rather not be a cliché twice.
 linda.d: Ask me again on Tuesday. When I'm not your manager. When the box has done whatever it does. When I've stood up on a stage and been the person I should have been.
 linda.h: If you still want to, after that. I'll say yes to a coffee. A coffee. We'll see about the rest.
? "Whatever you do next, you'll be good at it."
 [fx linda:8]
 linda.n: I was always good at things. That was never the problem. The problem was always whether I'd do them.
~ She signs the letter. She folds it into three, precisely, and puts it in an envelope, and writes BRINDLE & CO · HR on the front, and puts it on the table in front of you.
linda.n: Post that for me on Monday. Don't read it. There's a line about the printer.
[flag linda_ready]
[flag linda_stage]
[sum In the library, Linda wrote her resignation from Brindle after eleven years. "Ask me again on Tuesday. When I'm not your manager."]
`;
