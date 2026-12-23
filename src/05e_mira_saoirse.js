/* ============ MIRA and SAOIRSE ============ */
/* Mira: Pam's daughter. Found the tapes at eighteen and listened to every one. Was in Room 1322 on Monday night. */
SC.mira1=`
[bg plantdeck]
~ The plant deck. Mira is on her air-con unit with her knees up, in the same black jumper, as if she hasn't moved since the last time you saw her, and possibly she hasn't.
if f('mira_hart')&&!f('mira_forgave')
 mira.a: Six hours. In an interview room with a radiator that only works on one side. "Did you go up on the roof on Monday night, Miss Teague." "Did you argue with your mother." "Did you know you inherit."
 mira.a: Somebody told them I was on the roof. Somebody I'd asked for help.
 ? "It was me. I'm sorry. I was frightened you'd done it."
  [fx mira:6]
  [flag mira_forgave]
  mira.n: ...Well. At least you're not lying about it. Everyone in my life lies about it.
  mira.n: I was frightened I'd done it too. For about a day. That's what grief does. It makes you a suspect in your own head.
 ? Say nothing
  [fx mira:-4]
  mira.o: Coward. Fine. Sit down anyway. I'm too tired to be angry at the only person who comes up here.
  [flag mira_forgave]
mira.n: Noor read me the will. Do you want to know what I get?
mira.n: A two-bedroom flat above a launderette on Mill Lane, four thousand books, a cat that's at the neighbour's, and a lot of debt, because she spent everything on a server under a hotel.
mira.a: And you get the server. A stranger from a bakery gets my mother's life's work and I get a cat.
? "I didn't ask for it. I'd give it to you if I could."
 [fx mira:6]
 mira.n: Would you? I don't think you would. I think you'd want to decide, the same as she did. That's what she saw in you. Someone who'd want to decide.
? "She chose me because I wasn't in it. You're in all of it."
 [fx mira:8]
 mira.d: ...yes. That's exactly it. That's horrible and exactly it.
mira.n: What's the cat called?
> I don't know.
mira.h: Kernel. Of course it is. Of course she called the cat Kernel.
[sum Mira told you what she inherits: a flat above a launderette on Mill Lane, four thousand books, debts, and a cat called Kernel. You get the server.]
`;
SC.mira2=`
[bg plantdeck]
~ Mira is lying on her back on the gravel, looking up. Too much light from the city for stars. She does it anyway.
mira.n: Do you know what it's like to walk around this building knowing? I listened to the tapes from 2007 to 2014. Four hundred and something people. Half of them are here. I pass them in the corridor. I know what they did.
mira.n: There's a man on the Expo floor selling password managers who once sent his wife's sister a photograph he shouldn't have. There's a speaker on Track 2 who stole her whole PhD. There's a woman who runs security for a bank who left her baby in a car for an hour in 2010, on a hot day. The baby was fine. The baby's sixteen now.
mira.d: I've carried them all for twelve years. My mother's library. I never told anyone a word. I'm just like her. That's the joke.
mira.n: I could tell you one. About someone you care about. I know who you've been sitting with all week.
? "Tell me."
 [fx mira:-2 exp:4]
 [flag mira_told]
 mira.o: Course you do. Everybody does, when it comes to it.
 mira.n: Marge went into the booth in 2009. She sat down and said, "I made them say it. I'd make them say it again." Then she got up and walked out. Eleven seconds, the whole tape.
 [clue margetape]
? "No. It's theirs."
 [fx mira:10]
 mira.s: ...nobody's ever said no. In twelve years. I've offered it to people. To see. Everyone says yes.
 mira.n: She'd have liked you. That's annoying. I wanted to be the only one who did.
mira.n: Owen's the only founder who never went in the booth. Twenty years. I checked every tape I had. Not once.
[sum On the gravel, Mira told you what it's like to walk round the con knowing what half of it did. She offered you one secret about someone you know.]
`;
SC.mira3=`
[bg plantdeck]
~ Mira isn't on her unit. She's standing on the side with no wall, a metre back from the edge, looking down. When she hears you she doesn't turn round.
mira.n: I haven't told anyone this. Not Noor, not the police, not in six hours of questions. You'll see why in a minute.
mira.n: I got here on Sunday. Not Tuesday. Sunday. I booked a room on thirteen in my old name. 1322. It's right under here. I watched her for two days. In the lobby. At the arcade. At the bar with you. I couldn't do it. Twelve years, and I couldn't walk up to my mother and say hello.
mira.d: On Monday night I was lying on the bed in 1322 with the window open. I heard her come up. I know her footsteps. And then someone else's.
mira.d: And at eleven minutes past one, through the window, I heard her say, "Owen. Don't."
[clue heard]
mira.d: And I didn't go up. I lay there. I thought it was an argument. Founders, arguing. I thought, I'll go up when they've finished. I'll go up and say hello.
mira.n: I was asleep when Fern found her. I was asleep.
? "You couldn't have known."
 [fx mira:6]
 mira.a: I could've gone up. That's the only sentence. Twelve years and two days and one flight of stairs.
? Stand next to her, a metre from the edge, and say nothing
 [fx mira:10]
 ~ You stand there. After a while her hand finds your sleeve and holds on, hard enough to stretch the cuff.
mira.n: Now you know why I didn't tell the police. The estranged daughter, in the building, under the roof, who didn't go up. They'd have stopped looking.
[sum Mira was in Room 1322, under the plant deck, on Monday night. At 01:11, through the open window, she heard her mother say, "Owen. Don't." She didn't go up.]
`;
SC.mira4=`
[bg library]
[meet noor]
~ The hotel library, the green lamps. Noor at the big table with the box file. Mira opposite her, arms folded, as far back in her chair as the chair goes.
noor.n: Miss Teague. Thank you for coming. You've been very hard to find.
mira.o: That's the idea.
noor.n: The will. Everything to you, except the digital estate, which goes to the holder of the badge. And one more thing, which I was told to give you in person, and only if you came.
~ An envelope. Blue ink. "Miranda."
~ Mira looks at it for a long time. She doesn't open it.
mira.d: She used my name. Nobody's used my name in twelve years.
noor.n: I'll be honest with you both, because I'm too tired not to be. Legally, the box is the executor's. Morally, I've no idea. I'm a lawyer. We don't do morally after six.
mira.n: If you wanted to, could you give it to me? The box?
noor.n: The executor could. An executor can give anything to a beneficiary. It would be entirely legal and entirely their decision.
~ Mira looks at you and opens her mouth and shuts it again.
[fx mira:4 noor:4]
[clue will]
[sum Noor read Mira the will, and gave her a letter in her mother's handwriting addressed to "Miranda". The executor could give her the box, if the executor chose to.]
`;
SC.mira5=`
[bg plantdeck]
~ The plant deck at two in the morning. Mira has opened the letter. It's in her lap, read so many times it's gone soft at the folds.
mira.n: Do you want to know what it says? It's one line. Twelve years and she wrote one line.
mira.d: "You were right to go, and I was wrong to let you, and I'd do both again, and I love you, and that's all four of the true things I know."
~ She folds it very small and puts it inside her jumper.
mira.n: My name's Miranda Teague. Nobody's called me Miranda since I was eighteen. I chose "Mira" because it's "look", in Spanish. I'd spent a whole summer with headphones on. I wanted to be somebody who looked.
mira.n: I'm tired of looking.
? "Miranda."
 [fx mira:12]
 mira.d: Don't. Don't use it nicely. I'm not ready for it nicely.
 mira.h: ...say it again.
? Kiss her
 [fx mira:12]
 ~ She kisses you. It's slow and a bit clumsy, and the whole time she keeps one hand pressed flat over the letter inside her jumper.
~ Below you, the city's windows go out one by one. The wind can't be recorded. She's always said so.
[flag mira_ready]
[sum Mira opened her mother's letter: four true things. Then she told you her real name.]
`;
/* Saoirse: investigative journalist, The Ledger. Wren brought her Nell's story. Pam promised her Sunday. */
SC.saoirse0=`
[bg press]
~ The press room on Level 2: folding tables, bad coffee, a dozen people on laptops pretending they aren't all writing the same story. In the corner a woman with red curly hair and a trench coat is writing in a notebook in shorthand, very fast, and doesn't look up.
saoirse.n: If you're here to tell me something off the record, sit. If you're here to ask me what I know, get in the queue.
[meet saoirse]
saoirse.n: Saoirse Quinn. The Ledger. I've been working on a story about a girl who died at the first one of these for a year. A lifeguard with a podcast brought it to me. Forty-one listeners. I was one of them.
saoirse.n: Pam Teague rang me three weeks ago and said, "Come on Sunday. You'll want to be in the room." And now she's dead and there's a countdown on a website and I'm in the room.
? "I knew her. For an hour."
 [fx saoirse:5 exp:3]
 saoirse.s: You're the one at the bar. On the camera. Oh, you're going to be very interesting to me, aren't you.
? "What do you know?"
 [fx saoirse:2]
 saoirse.o: Get in the queue.
saoirse.n: Rule one. Nothing you say to me is off the record unless you say so first. Not after. First. People get that wrong and then they cry.
[sum Saoirse Quinn, The Ledger: she's been working on Nell Calloway's story for a year. Pam rang her three weeks ago: "Come on Sunday. You'll want to be in the room."]
`;
SC.saoirse1=`
[bg press]
~ Saoirse's cleared a corner of the press room table and laid out three things: her notebook, a printout, and a cup of coffee she's using as a paperweight.
saoirse.n: Lesson. If you're going to be useful to me this week, you need to know how this works.
saoirse.n: A thing isn't true because someone told me. It's true when I've got two people who don't know each other who'll say it, or one document that can't have been faked, or one person who'd lose everything by saying it and says it anyway.
saoirse.n: And if someone tells me something, I protect them. Not their name. Them. Their phone, their email, the time they met me, the café we met in, the camera over the café door.
? "Show me how you'd protect me."
 [fx saoirse:6 skill:4]
 ~ She does. A different phone for her. A messaging app with messages that vanish. Never the same café twice. Never her name in your contacts, a plumber's.
 saoirse.h: I'm in your phone as "Dave Plumbing". It's very convincing. I've never fixed a tap in my life.
? "What if the person who told you was wrong?"
 [fx saoirse:5]
 saoirse.d: Then I'm wrong in print, with my name on it, forever. That's why I'm careful. That's why I'm slow. That's why I'm boring at parties.
[sum Saoirse showed you how a newsroom checks a story, and how she'd protect you if you told her one.]
`;
SC.saoirse2=`
[bg press]
~ Saoirse is on her second notebook of the day. When you sit down she closes it.
saoirse.n: I'm going to ask you for something, and it's fine to say no, and if you say yes I need you to mean it.
saoirse.n: Be my source. Not for gossip. For the truth about Monday night. You were the last person she trusted. When this runs, it should be your account and not a badge log.
? "Yes. On the record, when it's time."
 [fx saoirse:8 exp:5]
 [flag saoirse_source]
 saoirse.n: Good. Then from now on, we do it properly. Different phone. Plumbing.
? "Yes. But never my name."
 [fx saoirse:8 skill:2]
 [flag saoirse_source]
 saoirse.h: That's what I'd have said. Never your name. I'll go to prison first. I nearly have, twice.
? "No. Not yet."
 [fx saoirse:3]
 saoirse.n: That's fair. Most people who say "not yet" mean it. Most people who say "yes" straight away are lying to me.
[sum Saoirse asked you to be her source: your account of Monday night, before a badge log tells it for you.]
`;
SC.saoirse3=`
[bg plaza]
~ The plaza at night, wet stone, the Halcyon's neon on the puddles. Saoirse is sitting on the steps of the con with her notebook shut on her knee.
saoirse.n: I'm going to tell you why I'm careful. Then you'll understand why I'm frightened of Sunday.
saoirse.n: 2021. A man at a water company told me they were dumping sewage and lying about it. He gave me a spreadsheet. I put a screenshot of the spreadsheet in the story.
saoirse.d: The screenshot had his username in the corner of the window. Tiny. Grey. I didn't see it. My editor didn't see it. The water company saw it in twenty minutes.
saoirse.n: He lost his job. His pension. His marriage, he told me later, though he said that wasn't my fault, which was a lie he told to be kind. The story ran. The sewage stopped. He works in a petrol station.
saoirse.d: I told the Moth. In 2022. I said, "I protected the story and not the person." She said, "Then you'll never do it again." And I haven't.
? "Sunday is three thousand of that."
 [fx saoirse:8]
 if clue('part4')
  saoirse.n: Three thousand of that. Yes. And one story that's true and has to run. And I don't know how you do one without the other.
 else
  saoirse.s: Three thousand of what?
  ~ You say "off the record" first, the way she taught you. Then you tell her about the tapes.
  saoirse.d: ...right. So there's one story that's true and has to run, and it's in the same box as all that. And I don't know how you get one out without the other.
? Sit down beside her on the cold step
 [fx saoirse:8]
 ~ You sit. She puts the notebook in her coat pocket. She doesn't take it out again for an hour.
[sum On the steps of the con, Saoirse told you about the source she burned in 2021, with a username in the corner of a screenshot.]
`;
SC.saoirse4=`
[bg lumenlounge]
[meet delphine]
~ The Lumen Lounge after hours, the piano shut, the blue logo off for once. Saoirse and Delphine on two velvet chairs either side of a low table, a bottle of wine between them, both of them holding glasses neither is drinking.
delphine.n: Off the record.
saoirse.n: Off the record.
delphine.n: Properly off. Not "I'll find a way to use it" off.
saoirse.a: I've never once found a way to use it. Ask anyone.
delphine.o: I have. They said you once waited four years for someone to say something on the record you'd heard off it.
saoirse.h: Three and a half.
~ It goes on like that for twenty minutes, two people who've spent their careers on opposite sides of every press release circling each other. Then Delphine puts her glass down.
delphine.n: Victor tells the story of the first con at dinner parties. The projector. "I was a kid with a big mouth." He stops just before the end. Every time.
delphine.d: And in 2006, when the girl's mother wrote to the con, the reply came from a law firm that billed a company he owned. I've seen the invoice. It's in a box in our archive labelled MISC.
[clue lawyer]
saoirse.n: Can I...
delphine.n: Off the record.
saoirse.n: I know. I'm just going to sit here and want it very much.
[fx saoirse:4 delphine:4]
[sum Saoirse and Delphine talked off the record for an hour. In 2006, Nell's mother's letter was answered by a law firm billing a company Victor owned.]
`;
SC.saoirse5=`
[bg plaza]
~ Midnight on the plaza. The con's banner flapping above you, TWENTY YEARS · BE EXCELLENT TO EACH OTHER. Saoirse with her hands in her coat pockets.
saoirse.n: I've got my story. Most of it. Whatever happens on Sunday, it runs on Monday, and it'll be true, and I'll be careful with every name in it.
saoirse.n: There's one name that's not going in it.
~ She takes out the notebook, opens it, and tears out a page. Your handle, a time, a place, in shorthand. She folds it very small and gives it to you.
saoirse.n: That's the only copy. You were never my source. You were just someone I met at a conference.
? "Just someone you met at a conference?"
 [fx saoirse:12]
 saoirse.h: Someone I met at a conference who I'd quite like to take to dinner, somewhere with no press in it, if there is anywhere.
? Kiss her
 [fx saoirse:12]
 ~ She kisses you with her notebook still in her hand, and then puts it in her pocket, which for Saoirse is the same as closing her eyes.
[flag saoirse_ready]
[sum On the plaza at midnight, Saoirse tore your name out of her notebook and gave it to you. Then she put the notebook away.]
`;
