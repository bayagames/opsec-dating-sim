/* ============ DELPHINE and NOOR ============ */
/* Delphine: Lumen's head of communications. Writes Victor's words, and this week Marge's. Buried a story once. */
SC.delphine1=`
[bg cafe]
~ The Halcyon Café at eight in the morning. Delphine in a steel-blue suit at a table for two, a black coffee, two phones, and a laptop open on a document called STATEMENT_v7_FINAL_FINAL.
delphine.n: Sit. I've nine minutes before Victor wakes up. I'm going to try to find out what you know, and you're going to try to find out what I know, and we're both going to pretend that isn't what's happening.
? "Fine. What are you writing?"
 [fx delphine:4]
 delphine.o: Marge's statement. About Pam. Victor offered her our comms team, and Marge said yes, because Marge has never written a press release in her life and it's showing.
 ~ She turns the laptop. "A private and tragic loss to our whole community. Pam had been unwell for some time. We ask for privacy for her family." The word "roof" isn't in it. The word "death" isn't in it.
 delphine.n: "Loss", not "death". "Unwell", not "dying". "Privacy for her family", which means "stop asking". I can make anything sound like a gift. It's the only thing I'm good at.
? "You first."
 [fx delphine:6]
 delphine.h: Oh, I like you. That's very annoying.
 delphine.n: I know Victor wants something Pam had, and I know he wants it more than he's wanted anything since I've worked for him. I don't know what it is. I'd like to.
delphine.n: Your nine minutes are up. Mine are, anyway.
[sum Over coffee, Delphine showed you the statement she's writing for Marge: "a private and tragic loss". No "roof". No "death".]
`;
SC.delphine2=`
[bg lumenlounge]
~ The Lumen Lounge before it opens, chairs on tables. Delphine at the bar with a printout and a red pen, and an expression you haven't seen on her: unsure.
delphine.n: Victor's speaking on Sunday. Before the keynote. "A tribute to Pam, and a word about trust." I've written four drafts. This is the fourth.
~ She slides it across. Halfway down, a sentence crossed out in red, then written back in, then crossed out again: "Twenty years ago I ran the projector at the first CTRL+ALT+CON. I've been trying to show people the truth ever since."
[clue draft4]
delphine.n: He put that in himself. In his own hand. He crossed it out. He put it back. He crossed it out. Three times between midnight and three.
if clue('part2')
 delphine.d: And then Part Two came out. "V.H. put it on the projector." And I understood what I'd been typing up for him for three days.
else
 delphine.d: And on Wednesday a dead woman told four thousand people about a game with a projector. I was standing next to him. He was mouthing the words. Not hers. His.
? "What are you going to do?"
 [fx delphine:6]
 delphine.n: My job. Probably. That's what I always do. I'm extremely good at my job.
 delphine.d: I'm also, it turns out, very tired of it.
? "Keep a copy."
 [fx delphine:6 skill:2]
 delphine.o: I keep a copy of everything. It's the only reason I'm still employed.
[sum Delphine showed you draft four of Victor's Sunday speech. In his own hand, crossed out three times: "Twenty years ago I ran the projector at the first CTRL+ALT+CON."]
`;
SC.delphine3=`
[bg pdining]
~ The hotel's private dining room, empty, the long table under dust sheets. Delphine sitting at the end of it with her shoes off and a glass of red she's finally drinking.
delphine.n: Do you know what I told the Moth? 2018.
delphine.n: I worked for a clothing company. A factory we used in another country caught fire. Locked doors. Thirty-one people. I wrote the statement. "Tragic." "Investigating." "Our thoughts are with." And a line, a small one, that the fire "began in an area where workers were known to smoke".
delphine.d: It wasn't true. I knew it wasn't true when I wrote it. It was the line that moved the story. It moved it from us to them. It worked beautifully.
delphine.n: I've been very good at my job ever since.
~ She takes a folder out of her bag and lays it on the dust sheet. A board deck. Lumen's logo. "PROJECT MOTH · acquisition of a sensitive archive · value: leverage, not revenue."
[clue deck]
delphine.n: I'm not supposed to have that. I'm not supposed to have a great many things. I've got them all. Every one. I've been keeping them for six years, waiting to see what kind of person I am.
? "What kind of person are you?"
 [fx delphine:8]
 delphine.d: I don't know yet. I'll find out on Sunday. Same as everyone.
? "Thirty-one people."
 [fx delphine:6]
 delphine.d: Thirty-one people. I can name them. I learned the names. That's the only thing I've ever done about it.
[sum In the empty private dining room, Delphine told you what she wrote in 2018, and showed you what Lumen's board calls Project Moth: "value: leverage, not revenue".]
`;
SC.delphine4=`
[bg lumenlounge]
[meet vesper]
~ The Lumen Lounge after hours. Vesper at the piano with the lid up, not playing. Delphine at the bar with her laptop shut. Six years in the same room, three nights a year, and this is the first time either of them has spoken to the other without Victor standing between them.
vesper.n: You write his words.
delphine.n: You sing his songs.
vesper.o: He chooses the songs.
delphine.o: He chooses the words. I just make them sound like a gift.
~ They look at each other: two women who've laughed at the same man's stories for six years, at the same tables, at the right moments.
vesper.d: Do you know what he says about you? When you're not there? "Delphine could make a funeral sound like a product launch."
delphine.d: He says you're "the best investment I ever made".
~ A long pause. Vesper plays one chord on the piano, very softly, a sad one.
delphine.n: I'm resigning. On Sunday. In writing. With copies.
if f('vesper_ready')
 vesper.n: I've given notice.
 delphine.s: You haven't.
 vesper.h: Darling, I have. My lawyer's furious. Come and have a drink with me and she can be furious at both of us.
else
 vesper.n: I've been reading my contract. In the bath. I'm on page sixty.
 delphine.s: You've been reading it?
 vesper.h: Darling, somebody has to. There's a way out on page forty-one. I think he put it there for himself.
[flag delphine_turn]
[fx delphine:6 vesper:6]
[sum Delphine and Vesper, six years in the same room on either side of Victor, recognised each other. Delphine is resigning on Sunday, in writing, with copies.]
`;
SC.delphine5=`
[bg pdining]
~ The private dining room again. The dust sheets off the table now, two places laid at the far end, candles, two glasses. Delphine in a plain dark jumper you didn't know she owned.
delphine.n: I sent it. The resignation. At six. And the folder, all of it, to a journalist who'll be careful with it, and to Noor Haddad, who'll be more careful.
delphine.d: I've never done a thing in my life without knowing exactly how it would read. I've no idea how this one reads.
~ She reaches up and takes the pins out of her hair, one by one, and puts them in a little pile next to her glass, and her hair comes down past her shoulders and she looks, for the first time all week, like a person who isn't at work.
delphine.n: I've wanted to do that since Tuesday.
? "You look like someone I haven't met."
 [fx delphine:12]
 delphine.h: That's the nicest thing anyone's ever said to me and I'm going to pretend I wrote it.
? Kiss her
 [fx delphine:12]
 ~ She kisses you, and gets her lipstick on your chin, and says "oh, for God's sake" and wipes it off with her thumb, and kisses you again.
delphine.n: No press release. Nothing. Nobody gets told. This one's mine.
[flag delphine_ready]
[sum In the empty private dining room, after sending her resignation and every document she'd kept for six years, Delphine took her hair down.]
`;
/* Noor: Pam's solicitor. Made you executor without asking. Missed a deadline once. */
SC.noor1=`
[bg library]
~ The library, the green lamps, Noor with three box files and a fountain pen she keeps clicking the lid of.
noor.n: Executor. Lesson one, since nobody's going to give you one.
noor.n: You don't own anything. You look after it, until it goes where it's meant to go. You're a very well-dressed postman.
noor.n: Lesson two. "What she wanted" and "what she wrote down" are never the same. Pam wrote down "decide better than I did". That's not an instruction. That's a prayer.
? "What would you do?"
 [fx noor:6]
 noor.o: I'm a lawyer. I'd delay. I'd write a letter. I'd ask a judge for directions and wait eleven months.
 noor.d: Which, as you'll notice, isn't an option on Sunday at four.
? "Can I say no? Can I just not be the executor?"
 [fx noor:4]
 noor.n: You can renounce. It's a form. Then it falls to a court to appoint someone, and the court takes months, and the box goes off on Sunday at four either way.
 noor.h: So yes. You can say no. It just doesn't do anything.
noor.n: Lesson three. Eat something. Executors always forget to eat.
[sum Noor told you what an executor is: a very well-dressed postman. Pam's "decide better than I did" reads to her like a prayer.]
`;
SC.noor2=`
[bg library]
~ The library, after dark. Noor has got hold of the 2006 inquest file through methods she describes as "entirely proper and also extremely boring". It's two hundred pages. She's read it twice. She makes you read it with her.
~ Seven witness statements. Marge. Owen. Victor. Linda. Pam. Two attendees who were in the basement bar. And in every statement, in different handwriting, the same four words.
~ "Went up for some air."
[clue inquest]
noor.n: Seven people. Seven statements. The same phrase, word for word. People don't do that. Not on their own. They say "she went outside", "she needed a breather", "she went to get some air". They don't all say "went up for some air".
noor.d: Somebody gave them that phrase. And the coroner read it seven times and didn't notice, because coroners read a lot of statements at four in the afternoon.
noor.n: Misadventure. That's the verdict. It means "her own fault, nobody else's". Twenty years on her mother's death certificate.
? "Can it be reopened?"
 [fx noor:6 skill:2]
 noor.n: If there's new evidence, the Attorney General can apply to the High Court. It's rare. It takes years.
 noor.h: A recording of the founders confessing would count as new evidence. I'd quite like to be the one who files it.
? "Seven people learned a sentence."
 [fx noor:6]
 noor.n: Seven people learned a sentence, and said it under oath. That's not misadventure. That's a rehearsal.
[sum In the library, you and Noor read the 2006 inquest: seven witness statements, and in every one the same four words. "Went up for some air."]
`;
SC.noor3=`
[bg library]
~ Noor isn't reading. She's sitting with her hands round a cup of tea, her fountain pen capped on the table in front of her, which for Noor is like a soldier laying down a rifle.
if !clue('part4')
 ~ You've told Noor what's in the box. You had to. She's the only person you're legally allowed to be frightened in front of.
noor.n: I told the booth something in 2019. I'll tell you, because on Sunday you might decide whether it goes out, and you should know what you're deciding.
noor.n: A client. A nurse. Joseph. His appeal against deportation had a filing deadline. A Friday. I'd been... I wasn't well that year. In my head. I'd stopped sleeping. I'd stopped opening post.
noor.d: I missed it by a day. A day. The court wouldn't extend it. He was on a plane in a fortnight. He had a daughter here. She was six.
noor.n: I went to the booth because I couldn't tell my own firm. The Moth said, "Then never miss another one." I haven't. Not one. Not in seven years. I'm the most punctual solicitor in the country. It's a penance with a diary.
? "Did you ever find him?"
 [fx noor:8]
 noor.n: I write to him every year. He writes back. He's well. He's remarried. His daughter's thirteen. She's here, with her aunt. He forgave me in his first letter.
 noor.d: I've never forgiven me. That's the difference between us.
? Take the cap off her pen and hand it back to her
 [fx noor:10]
 ~ She looks at the pen, and at you, and laughs, the first time you've heard her laugh.
 noor.h: Back to work. Yes. That's how I do it.
[sum Noor told you about the filing deadline she missed in 2019, by one day, during the worst year of her life. Her client Joseph was deported. He forgave her in his first letter.]
`;
SC.noor4=`
[bg garden]
[meet fern]
~ The Halcyon Garden in the evening, the little lights on in the trees. Noor sitting on a bench in her blazer with a box file on her knee. Fern on the grass in front of her, very still, the way she is with bees.
fern.n: I'm not Fern. Fern's a name I chose. Off a list. In a refuge.
fern.d: My husband's name is on everything I used to be. My old name. My old job. Every form I ever filled in. He's looked for me for six years. He nearly found me twice.
noor.n: Then we'll make it so he can't. Properly. Not a name off a list. A name on a court order, with your address sealed, and a non-molestation order with a power of arrest attached.
fern.s: Can you do that?
noor.n: I can do that by Wednesday. For free, before you ask. I'm owed a great deal of goodwill by a great many judges.
~ Fern doesn't cry. She counts the lights in the trees under her breath and loses her place twice.
fern.n: I'd like to keep Fern. As the name. I've grown into it.
noor.h: Then Fern it is. On the order. On everything.
[flag fern_safe]
[fx fern:6 noor:6]
[sum In the garden, Fern told Noor the name she used to have, and Noor told her the name she'll have on a court order by Wednesday: Fern.]
`;
SC.noor5=`
[bg library]
~ The library at midnight. Noor has closed every box file and stacked them in a neat tower on the table. One file left open in front of her: PAM TEAGUE · ESTATE.
noor.n: Last file. I always close the last file by hand. A ritual. It's very boring to watch. Watch anyway.
~ She writes the date in the corner, in fountain pen. She signs it. She closes it, squares it on top of the tower, and puts the pen down beside it with its cap on.
noor.n: There. Whatever you decide on Sunday, the paperwork's done. You'll have been a very good executor. You'll have been the best executor I've ever had, and I've had two hundred and nine.
? "Two hundred and nine?"
 [fx noor:10]
 noor.h: I count things. It's a problem. My therapist says it's "a strategy".
? Take her hand across the table
 [fx noor:12]
 ~ She looks at it. She doesn't move hers away.
 noor.d: This is very unprofessional.
 noor.h: Do it again.
noor.n: When this is over I'm going to take a holiday. My first in seven years. Somewhere with no post. I'm going to miss a deadline on purpose, a very small one, to see what it feels like.
[flag noor_ready]
[sum In the library at midnight, Noor closed the last file by hand, and didn't move her hand away.]
`;
