/* ============ RIN and BEA ============ */
/* Rin: malware analyst at Bastion (he/him). Bastion is hired "for the family" to break Pam's laptop; Rin's assigned. */
SC.rin0=`
[bg chill]
~ The Chill-out Lounge: bean bags, lava lamps, a projector showing a fish tank screensaver on a loop. From behind the biggest bean bag, a cloud of lilac hair and a laptop covered in cat stickers.
rin.n: Hi. Sorry. Hi. I'm not hiding. I'm working remotely. From behind a bean bag.
[meet rin]
rin.h: Rin. Rin Takahashi. He, him. I take malware apart for a living, at Bastion, which is a very serious company, which is why I'm hiding behind a bean bag. Worm?
~ He holds out a gummy worm the length of your forearm.
? Take the worm
 [fx rin:6]
 rin.h: Oh, a worm person. Thank God. I can't be friends with people who refuse a worm.
? "Why are you hiding?"
 [fx rin:3]
 rin.d: My boss rang. They've got a job for me this week. A special one. "Discreet." I hate discreet. Discreet means somebody's going to cry.
rin.n: Come back if you want to see something horrible taken apart. I've got a lava lamp I'm suspicious of.
[sum Rin Takahashi, malware analyst at Bastion, behind a bean bag with a metre-long gummy worm. His boss has a "discreet" job for him this week.]
`;
SC.rin1=`
[bg chill]
~ Rin's laptop is closed. That's never happened before. He's sitting on top of it on the bean bag, as though it might get out.
rin.n: The job. They sent it this morning. A laptop. A woman's laptop. "On behalf of the family, recovery of personal data, deceased." Lumen are paying. Lumen are always paying. Bastion does all of Lumen's security work.
[clue bastion]
rin.d: It's got a moth sticker on the lid. It's hers. It's the lady from the garden. They've given me a dead woman's laptop and told me to get into it by Saturday.
rin.n: The family. She's got a daughter. I looked it up. The daughter hasn't signed anything. Nobody from the family has signed anything. My boss said, "Don't worry about the paperwork, Rin."
? "Don't do it."
 [fx rin:4]
 rin.a: Then I lose my job, and they give it to someone at Bastion who'll do it without the face I'm making.
? "Who actually asked for it? Not the family."
 [fx rin:6 skill:2]
 rin.n: Victor Hale. Through our CEO. Graham Pike's been on the phone to him four times today. I know because Graham does a special voice for Victor. It's very sad.
? "Do it slowly."
 [fx rin:7]
 rin.s: ...oh. Oh, that's clever. Slowly. Very, very slowly. "Rin's adequate, sir. Rin's doing his best."
 rin.h: I can be extremely adequate.
[sum Rin's discreet job: Bastion has been hired, "for the family", to break into Pam's laptop by Saturday. Lumen is paying. Victor Hale asked for it.]
`;
SC.rin2=`
[bg hotel]
~ Rin's room on the 11th floor. On the bed, laid out like evidence: a grey suit, a white shirt, a navy tie. On the back of the door, on a hanger: a pleated lilac skirt, ironed, and a pair of pink socks that go all the way up.
rin.n: These are the two Rins. Mr Takahashi, Bastion, grey. And Rin. Who only exists four days a year, in this building.
rin.n: At work nobody's ever seen the second one. I've been there six years. They think I'm "a bit quiet".
? "Which one's you?"
 [fx rin:6]
 rin.d: That's the question, isn't it. I think the skirt one. I think the skirt one's me and the suit one's a costume. But I spend three hundred and sixty-one days a year in the costume.
? "They're both you."
 [fx rin:8]
 rin.h: That's the kind thing to say. Nobody's ever said the kind thing.
if clue('part4')
 rin.n: There's something else. It's in the box. On Sunday it goes out with my name on it.
else
 rin.n: There's something else. If you're going to like either of them, you'd better have it first.
rin.d: When I was twenty I wrote ransomware for money. Once. I needed the rent. Somebody bought it and used it on a hospital trust in the north. Their systems were down for three days. Nobody died. Probably. I've never been able to find out for sure.
rin.n: I told the Moth in 2019 and the Moth said, "Then spend the rest of your life taking it apart." I've been taking it apart ever since. That's what my job is. Penance with a payslip.
? "That's why you're good at it."
 [fx rin:6]
 rin.n: That's why I'm good at it. Yes. I hate that that's why.
? Sit on the bed between the two Rins
 [fx rin:9]
 ~ He laughs and sits down next to you, on the grey suit, on purpose.
 rin.h: Look at that. Creased. Mr Takahashi's going to be furious.
[sum In his room, Rin showed you the two Rins: a grey suit for three hundred and sixty-one days a year, a lilac skirt for four. And what's in the box with his name on it.]
`;
SC.rin3=`
[bg chill]
~ Rin is sitting cross-legged on the bean bag, holding a USB stick up to the lava lamp's light, turning it like a jeweller.
rin.n: I'm in. I got in this morning. She was very good. I was better, which I'm not proud of.
rin.n: I've made the image. Every file. It's on this. Bastion's copy is on the server, and they're giving it to Victor tonight.
rin.d: There's a log on it. A text file. Twenty years. moth.log. Everything she ever noticed about everyone. And at the bottom, the last thing she wrote, at five past one on Tuesday.
? "Give me a copy."
 [fx rin:4]
 rin.s: That's... that's a fireable offence. That's a prisonable offence, probably, I'd have to look it up.
 rin.d: Okay.
 ~ He puts the stick in your hand.
 [flag rin_image]
 [clue mothlog]
? "What do you want to do with it?"
 [fx rin:10]
 rin.n: Nobody's ever asked me that at work.
 rin.n: I want it to go to the person it belongs to. And that's you, isn't it. The lawyer says you're the executor.
 ~ He puts the stick in your hand.
 [flag rin_image]
 [clue mothlog]
? "Wipe it. Bastion's copy too."
 [fx rin:2]
 rin.a: I can't wipe their server. They'd know in a minute. And then there'd be no copy anywhere except Victor's.
 ~ He thinks. Then he gives you the stick anyway.
 [flag rin_image]
 [clue mothlog]
~ You read the last line on his laptop before he closes it.
~ "01:05 · going up. O. asked to talk. said I would. he's frightened. so am I. last entry. sorry, {h}. you were the right choice."
[sum Rin broke into Pam's laptop, and gave you a copy of everything on it, including moth.log: twenty years of what she noticed. Her last entry, at 01:05 on Tuesday: "O. asked to talk."]
`;
SC.rin4=`
[bg plantdeck]
[meet mira]
~ The plant deck, late. Mira on her air-con unit. Rin standing about four metres away from her, holding a tablet in both hands like a tray of drinks, too frightened to come closer.
rin.n: Hello. Hi. I'm Rin. I'm the person who broke into your mum's laptop. I'm sorry. I've got something for you. I didn't look at them. Well, I had to look at them to know what they were. I didn't look at them after that.
mira.a: You broke into my mother's laptop.
rin.d: Yes. For a man you'd hate. I'm sorry. But I kept something back.
~ He holds out the tablet. A folder. "M." Four hundred photographs. A baby in a hospital blanket. A girl of five with a violin bow, furious. A girl of ten on the steps of a basement, eating a lolly, with a nineteen-year-old in a terrible fringe. A girl of seventeen, silver streak just starting, refusing to smile. And then nothing, for twelve years. And then a photo of a train ticket to the Conference Quarter, for Sunday, bought three weeks ago.
mira.d: She bought a ticket for me. In my name. She was going to send it.
~ Mira doesn't cry. She looks at every photo, one at a time, swiping slowly. It takes twenty minutes. Rin stands there holding the tablet the whole time and doesn't move his arms once.
mira.n: Thank you. I don't say that.
rin.h: That's okay. I don't usually do anything worth saying it for.
[fx mira:6 rin:6]
[sum Rin gave Mira the photographs from her mother's laptop: twelve years of her, then nothing, then a train ticket in her name.]
`;
SC.rin5=`
[bg naps]
~ The nap pods: a row of white capsules with sliding doors, booked in half-hours. Rin has booked two next to each other and then, apparently, given up and got into one with you, with a metre-long gummy worm across both of your laps.
rin.n: I've got something brave to say and I can only say it lying down in a capsule. That's just who I am.
rin.n: On Monday I'm going to go into Bastion in the skirt.
rin.d: No statement. I'm just tired of the grey one. And if they fire me I'll find somewhere that doesn't. And if I can't, I'll take malware apart for a charity for no money, and eat a lot of worms.
rin.n: That's not the brave thing. That's the practice brave thing.
rin.d: The brave thing is I like you. A lot. Too much for a capsule. I've been taking you apart all week to see how you work and you just... work.
? "I like you too. Both Rins."
 [fx rin:12]
 rin.h: Both! Okay. Mr Takahashi's going to be insufferable.
? Bite the other end of the worm
 [fx rin:12]
 ~ It's a long worm. It takes a while to meet in the middle. Rin is laughing too much to do it properly and does it anyway.
[flag rin_ready]
[sum In the nap pods, with a metre-long gummy worm, Rin said the bravest thing he's ever said.]
`;
/* Bea: hotel bartender. She drew Monday night. Owen gets her suspended if he finds out what's in the sketchbook. */
SC.bea1=`
[bg bar]
~ After closing. Chairs up on tables. Bea's cashing up with a pencil behind her ear and her sketchbook open on the bar, and she slides a napkin across to you without looking up.
if f('late')
 ~ It's Pam, in biro, at the corner table on Monday night, looking at the door. And across from her, in the empty chair, you. Bea's put you in. She hadn't met you yet, so she guessed, and she's got your ears nearly right.
else
 ~ It's you, in biro, at the corner table on Monday night. And Pam, across from you, her hand on the moth badge. Bea's caught the exact moment Pam's hand let go of it and yours hadn't quite taken it.
bea.n: Drew it while I was pouring. I draw everyone. It's a sickness. You can have it.
? "This is really good."
 [fx bea:6]
 bea.o: I know it's good. I did three years at art school before I ran out of money. Everybody says "this is really good" like I'm a dog that's learned to open a door.
? "You caught her hand."
 [fx bea:8]
 bea.n: Yeah. That's the only bit that matters. The hands. People do their faces for you. They forget their hands.
bea.n: She'd come in every year. Monday night. Pot of tea for two, no sugar, sit in the corner with her back to the wall. Tip me a tenner and ask what I'd been drawing.
bea.d: Nobody else ever asked. Six years behind this bar and she was the only one.
[sum After closing, Bea gave you a napkin: Pam at the corner table on Monday night, and you across from her.]
`;
SC.bea2=`
[bg bar]
~ Bea's sketchbook, open on the bar between you. Monday night, page after page. People at the bar. People at the tables. The Grill through the glass, four people at a table for five.
if wit('bea')
 ~ And one page she turns quickly and then turns back to. Pam at the corner table at twelve-something, after dinner, alone, two cups. And at the end of the bar, in a cardigan, a man with a beard holding a glass he isn't drinking, watching her. Bea's put the bar clock in the corner of the drawing, because she always does: 00:47.
 [clue sketch]
 bea.n: That's him. The deputy one. Pryce. He sat there forty minutes and didn't drink. I nearly asked him if he was all right. I drew him instead.
 bea.d: Somebody from Con Ops came round this morning asking if I'd "seen anything unusual". He looked at my sketchbook. He asked if he could borrow it.
 ? "Photograph every page. Now. Send it to DS Hart."
  [fx bea:6 skill:2]
  [flag sketch_safe]
  ~ You do it together, page by page, on the bar, with Bea holding the book open and the light from the till behind it.
  bea.n: Done. Now if they want it they'll have to want it off the police.
 ? "Hide it."
  [fx bea:4]
  ~ She puts it in the ice machine, in a freezer bag, under the ice. Nobody ever looks in the ice machine.
else
 ~ Pam on her own, at the corner table, at twelve-something. Two cups. Her hand flat on the table next to the second one.
 bea.n: That's the last one I've got of her. After dinner she came back in for twenty minutes and sat there on her own. Then she went off towards the con. To the arcade, she said. She played the arcade every year.
 bea.d: She left the second cup full. She always did.
bea.n: You want to know what's worse than drawing someone the night they die? Not knowing you were doing it.
[sum Bea's sketchbook: Monday night, page after page. Pam at the corner table after dinner, alone, two cups.]
`;
SC.bea3=`
[bg terrace]
~ The bar's terrace in the lane, fairy lights and an outdoor heater that works on one side. Bea's on her break, her feet up on the railing, sketchbook shut for once.
if clue('part4')
 bea.n: Do you want to know what I told the Moth? You're going to find out on Sunday anyway, so you might as well hear it from someone with a nice voice.
else
 bea.n: Do you want to know what I told the Moth? I've been trying it out on the drawings and they just sit there.
bea.n: Art school. Third year. I couldn't pay the rent. A man I met in a pub paid me to paint something "in the style of". A small landscape. Nineteenth century. I did it in nine days.
bea.d: It hangs in a gallery now. A public one. Room fourteen. It's got a little card next to it with somebody else's name on it, and a date two hundred years before I was born.
bea.n: I go and look at it on my birthday. It's the best thing I've ever done and nobody can ever know I did it.
? "That's the saddest thing I've ever heard."
 [fx bea:6]
 bea.o: You've had a week, you've heard sadder.
? "That's incredible. Two hundred years."
 [fx bea:8]
 bea.h: I know! The varnish was the hard bit. You have to bake it.
bea.n: Here's the thing. If you need something that looks like something it isn't, this week, I'm the person. A lanyard. A pass. A badge.
? "Can you make a moth badge? Black, white moth. That would fool someone for a minute."
 [fx bea:6]
 [flag decoy]
 bea.s: A fake key. For the man in the cardigan.
 bea.h: Give me one night and Tilly's photo of the back.
? "A Con Ops pass."
 [fx bea:4]
 [flag keycard]
 bea.n: Easy. They laminate them at a print shop on the corner. I've got a laminator under the bar. Don't ask why.
[sum On the terrace, Bea told you about the painting in Room 14 with somebody else's name on it. She offered to make you something that looks like something it isn't.]
`;
SC.bea4=`
[bg garden]
[meet fern]
~ Behind the hotel, by the bins and the kitchen door, the only place staff can smoke. Bea and Fern on two upturned crates, Bea smoking, Fern not, both of them in their aprons.
bea.n: Six years we've worked in the same building and we've never sat down.
fern.n: You're always in the bar. I'm always in the garden. Different weather.
~ They compare Monday night like two people laying out a jigsaw on a table. Bea: Pam at the corner table at 00:47, the man in the cardigan at the end of the bar. Fern: the hose at five, the shoe on the grass, the glasses on the path.
fern.n: And Pryce at the garden tap at six. Washing his hands. They were scratched. He said "roses".
bea.a: The roses are on the other side.
fern.n: I know where the roses are. I planted the roses.
[clue scratches]
if wit('bea')
 [clue sketch]
~ They sit in silence for a bit. Bea starts drawing Fern on the back of a delivery note, without asking. Fern lets her.
bea.n: You're easy to draw. You don't move your face.
fern.h: I'm told that a lot.
[fx bea:4 fern:4]
[sum Bea and Fern, by the bins on their break, put Monday night together: the man at the end of the bar at 00:47, and the same man washing scratched hands at the garden tap at six.]
`;
SC.bea5=`
[bg bar]
~ The bar, closed, the chairs up, one lamp on. Bea has set up an easel in the middle of the floor and a chair in front of it, and she points at the chair without a word.
bea.n: Sit. Don't move. Don't talk. Don't look at me like that. Look at the door.
~ It takes two hours. The only sound is the brush and, once, the ice machine. She paints the way she pours: no wasted movement, total concentration, no apology.
~ At the end of it she puts the brush down in a jar of water and doesn't pick it up again.
bea.n: Done. Don't look yet.
bea.d: That's the first thing I've made in six years with my own name on it.
~ She turns the easel round. It's you. It's very good. It's better than you. It's how she sees you, and you're not ready for how that feels.
? "Bea."
 [fx bea:12]
 bea.h: Shut up. Don't. I know.
~ She kisses you with paint on her hands and doesn't care, and leaves a blue thumbprint on your jaw that you find in the mirror the next morning and don't wash off till lunch.
[flag bea_ready]
[sum The bar was closed. Bea painted you, signed it with her own name, and then put the brush down.]
`;
