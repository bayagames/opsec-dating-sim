/* ============ ENDINGS ============
   Each ending: what happened (SC.end_<k>, with what became of the founders), the last night with whoever you love
   (finalNight: a few lines each, darker after a bad ending), and a coda, then the card. See 06_finale.js endingKey. */
/* the last night: [after a good or mixed ending, after a bad one] */
const ROMEPI={
 ellie:['ellie.h: Ellie falls asleep on your shoulder in the back of a taxi with a paper bag in her lap. On the bag, in biro, a croissant wearing a little lanyard, and two cups next to it.','ellie.d: Ellie holds your hand on the train home and doesn\'t let go, even when she\'s asleep, even at the station.'],
 nyx:['nyx.h: Nyx picks the lock of the hotel\'s roof door for no reason at all, and you sit up there with her till dawn, her key in your pocket.','nyx.n: Nyx doesn\'t say anything for a long time. Then she says, "Next time, let me do the dangerous bit," and means all of it.'],
 ada:['ada.h: Ada falls asleep on the floor of the CTF Arena with her head on your knee and three laptops still running round her like a campfire.','ada.d: Ada sits with you until it gets light and keeps asking if you\'ve eaten, the way Pam used to ask her.'],
 priya:['priya.h: Priya turns both her phones off again, at your table in the ballroom, in front of everyone. Nobody else knows what it costs. You do.','priya.n: Priya takes your hand under the table and says, very quietly, "You drove home. That\'s what happened. You drove home."'],
 juno:['juno.h: Juno\'s phone is in a bag under a bench three metres away all night. She keeps looking at you instead.','juno.d: Juno doesn\'t stream it. She just stays. It\'s the bravest thing she\'s done all week.'],
 kit:['kit.h: Kit wears the moth wings to the afterparty, and they glow brighter every time someone stands near her, and by midnight half the ballroom is standing near her.','kit.d: Kit takes the helmet off and leaves it off, and sits with you in the empty Cosplay Hall until the cleaners come.'],
 rin:['rin.h: Rin falls asleep in a nap pod with a gummy worm half eaten and his skirt on, and his work phone, at the bottom of the pool where he threw it.','rin.d: Rin sits with you on the floor of the chill-out lounge and takes your hand apart finger by finger, as if he\'s checking how it works.'],
 bea:['bea.h: Bea pours you the cheap pint and a packet of crisps and draws you, on a napkin, at the end of the bar, laughing.','bea.d: Bea closes the bar at midnight for the first time in six years and sits with you on the terrace under the heater that works on one side.'],
 mira:['mira.h: Mira sits with you on the plant deck with her mother\'s flask, and pours two cups, and for the first time in twenty years somebody drinks the second one.','mira.d: Mira says "Miranda" out loud, to herself, as if she\'s testing whether it still fits. It does.'],
 saoirse:['saoirse.h: Saoirse\'s phone rings eleven times at dinner. She lets it. She\'s holding your hand on the table where anyone can see.','saoirse.d: Saoirse doesn\'t write anything down all night. You watch her not do it. It looks like it hurts.'],
 sunny:['sunny.h: Sunny switches her radio off for the whole night, and sleeps eleven hours with her head on your shoulder, and the network stays up anyway.','sunny.d: Sunny sits with you in the NOC while it powers down, rack by rack, until the room\'s finally silent.'],
 tilly:['tilly.h: Tilly\'s little badge on your chest is lit all night, because she never once goes more than ten feet away.','tilly.d: Tilly holds your hand in both of hers, the burns on her fingers white and shiny, and keeps saying "it wasn\'t you either", very quietly, as if it might help.'],
 petra:['petra.h: Petra drives you round the Quarter at three in the morning with the windows down and the one speaker playing something terrible from 1998, very loud.','petra.d: Petra parks the Škoda on the top deck of the car park, engine off, and you sit in it till dawn, not talking.'],
 astrid:['astrid.h: Astrid takes you up on the con roof and lets you have both sides of the headphones, and the weather satellite goes over at 02:31, giving its pictures away.','astrid.d: Astrid lies on the gravel with you and doesn\'t point at anything in the sky. She just looks.'],
 yuki:['yuki.h: Yuki plays Galaga till four in the morning with you on her lap, and every time you die she takes the hit for you.','yuki.d: Yuki sits with you in the closed arcade with every cabinet in attract mode, flashing, and doesn\'t play a single one.'],
 vesper:['vesper.h: Vesper sings one more song, to nobody, on the hotel roof, without a microphone or an earpiece, and then comes and sits on your coat.','vesper.d: Vesper stays all night, barefoot, and doesn\'t sing at all. She says she\'s saving it.'],
 delphine:['delphine.h: Delphine\'s phone has two hundred missed calls from Victor. She drops it in the fountain in the garden and laughs until she has to sit down.','delphine.d: Delphine writes nothing all night. For a woman who writes for a living, it\'s a kind of prayer.'],
 noor:['noor.h: Noor misses a deadline, a tiny one, on purpose, at midnight, and squeezes your hand when the clock goes past it.','noor.d: Noor sits with you in the library and reads you the law on appeals, out loud, gently, like a bedtime story.'],
 fern:['fern.h: Fern takes you round the garden at night with all the little lights on and tells you the name of everything, and then the name of nothing, and then her own.','fern.d: Fern sits with you by the hives at dawn. Big Susan walks across your hand and decides you\'re furniture.'],
 wren:['wren.h: Wren takes you for a night swim, lights off, and floats beside you holding your hand, and doesn\'t narrate a single second of it.','wren.d: Wren sits on the lifeguard chair with you in her lap and her whistle in her fist until it gets light.'],
 pia:['pia.h: Pia plays you the end of the song with no ending. It has one now. She wrote it this afternoon.','pia.d: Pia plays "Lacewing" on Platform 4 after the last train, the right seventh bar, for nobody but the two of you and the pigeons.'],
 linda:['linda.h: Linda buys you a coffee on Tuesday morning, in a café that isn\'t near the office, and says "yes", and then, because she\'s Linda, "provisionally".','linda.d: Linda sits with you in the empty bar with her tonic water and says, "Well. I\'ve assessed worse risks," and doesn\'t let go of your hand.']
};
const BADEND=k=>ENDINFO[k]&&ENDINFO[k][2]==='bad';
function finalNight(){const k=S.endK,who=ROM.filter(loved).sort((a,b)=>aff(b)-aff(a));if(!who.length||k==='lastlogin')return[];
 const out=[N(BADEND(k)?'The last night. Not the one anybody planned.':'The last night. Whatever\'s left of the afterparty, and the people you came out of the week with.')];
 for(const g of who){const ln=ROMEPI[g][BADEND(k)?1:0];const m=ln.match(/^(\w+)\.(\w): (.*)$/);out.push(m?L_(m[1],m[2],m[3]):N(ln))}
 if(who.length>1)out.push(N(who.length===2?'At some point in the night '+CH[who[0]].name+' and '+CH[who[1]].name+' meet each other properly, and look at each other, and then at you. Nobody says anything. There\'s time for that.':'At some point in the night everyone you love ends up at the same table, looking at each other, and then at you. There will be a conversation about this. It isn\'t tonight.'));
 return out}
/* what happened to Owen, in one line, wherever the story left him */
function owenFate(){if(S.f.owen_fell)return'Owen Pryce went over the same wall as Nell and Pam. Nobody pushed him. You didn\'t stop him. The inquest takes nine minutes.';
 if(S.f.owen_taken)return'Owen Pryce is charged with the murder of Pamela Teague. In 2006 he was a boy who wanted a phone. In court he says it again: "I only wanted the phone." The jury is out for forty minutes.';
 return'Owen Pryce is never charged. He resigns "for family reasons" and moves to the coast, and every year in July he doesn\'t come back.'}
SC.end_sender=`
[bg stage]
[hide]
~ 16:00. Four thousand phones in Hall A buzz at once.
~ One file, to everyone. Pam's voice, Part Five, with the names in it. Marge Okafor. Linda Ashworth. Victor Hale. Tilly Marsh. Owen Pryce. Pam Teague. And the name they'd all been saying "she" instead of for twenty years: Eleanor Calloway, who everyone called Nell.
~ And then, to three thousand and eleven people, one at a time, all over the world: a second message. A file only they can open, with a key only they hold. "This is yours. It always was. Nobody else has a copy. Do what you like with it."
~ Some of them play it. Some of them delete it without listening. A man in the third row walks up to the microphone on the stage and plays his out loud to the whole hall, and his voice from 2011 shakes, and his voice now doesn't.
~ Nobody gets told anybody else's worst thing. Everybody gets their own back.
if f('marge_turned')
 ~ Marge resigns as chair the same evening, in front of everyone, without a megaphone. She asks to be the person who stacks the chairs next year. They let her.
else
 ~ Marge resigns as chair on Monday, in an email with no greeting. She doesn't come to the next one.
~ {=owenFate()}
~ Victor Hale is gone from Lumen's board within the month. Delphine's folder arrived at the right desks. He tells the projector story at one more dinner party, and stops just before the end, and nobody laughs.
~ Noor files with the Attorney General on Wednesday. In March, the High Court quashes the 2006 verdict. On Nell's death certificate, "misadventure" becomes something else. Wren reads it out on the last episode of The Shallow End, which is called "Eleanor", and has forty-one thousand listeners.
[call finalNight()]
~ A year later. CTRL+ALT+CON 21.
~ There's no booth on Ring South. There's a little brass plaque on the wall where it stood: ELEANOR "NELL" CALLOWAY · SHE PLAYED THE VIOLIN · THURSDAYS. And a line in the code of conduct that wasn't there before: "Nobody owns anyone's secret but them."
~ At the opening ceremony, a busker from Central Station walks onto the main stage with her arm up and plays "Lacewing", with the right seventh bar, to four thousand people, and nobody looks at their phone.
[end sender]
`;
SC.end_source=`
[bg stage]
[hide]
~ 16:00. The eighth file goes first, the way she asked.
~ Pam's voice, older, tired, very calm, in four thousand earpieces and four thousand phones. "In 2005 I was arrested. I gave the police names to go home the same afternoon. Victor's crew. Victor spent a year trying to find out who."
~ "At the first con he was getting close. And Tilly told me her friend had been arrested once. And I gave Victor a name that wasn't mine."
~ "Nell was never a narc. I was."
~ In the third row, Tilly Marsh stands up. She doesn't make a sound. She just stands there, with her hands at her sides, until the people around her stand up too.
~ "Tilly didn't kill her. Tell Tilly. Tell her before anything else."
~ Then the confession, with the names. Then, to three thousand and eleven people, one at a time: their own file, their own key. "This is yours. Nobody else has a copy."
~ It takes the con a long time to understand what it's heard. The gentle woman with the stickers and the tea and the booth. The Moth wasn't the conscience of the community. She was where it went wrong. And she spent twenty years building a church so she'd never have to say so, and then she said so, to you, at the very end, because you asked her for a source.
~ Wren hears it at the back of Hall A with her hood up. She doesn't move for the whole of it. Afterwards she says one thing, to nobody, to the stage: "She wasn't anything they said. She was nineteen, and she wasn't anything they said."
if met('mira')
 ~ Mira hears it on the plant deck, on her own. "She was always the source," she tells you later. "She was always the source of all of it."
~ {=owenFate()}
~ Victor Hale's 1990s are in the papers by Wednesday: the crew, the raid, the year he spent hunting a narc and the nineteen-year-old he decided it was. Lumen lets him go on Friday. Delphine writes the statement. She makes it very plain.
~ In March the High Court quashes the 2006 verdict. The new one has Pam's name in it.
[call finalNight()]
~ Three in the morning, a week later. Flat 1A, over Proof. You can't sleep. You never can, at three.
~ The forum. Your post, fourteen months old now: "honestly most firewalls are a joke if you know what you're doing." Fourteen upvotes. One reply, from packet_pam: "source?"
~ You type. It takes a long time. Then you delete all of it except one word, and post that.
~ "here."
[end source]
`;
SC.end_edit=`
[bg stage]
[hide]
~ 16:00. One file, to everyone. Part Five, with the names in it. Pam's voice, saying each one, then saying her own, then saying "I'm sorry," then saying Nell's.
~ And nothing else. Three thousand and eleven people sit in Hall A, or on trains, or at desks all over the world, waiting for their worst thing to arrive on a stranger's phone, and it doesn't. It's gone. Burned in a box under a hotel by someone they'll never meet.
~ For a week the con argues about whether you had the right. A man in a speaker's lanyard writes four thousand words about consent and executorship. Someone writes a song. Most people just go home and sleep for the first time in days.
if f('marge_turned')
 ~ Marge says it herself, on the stage, a minute before four, so when her name comes out of the speakers the hall already knows. Later, the papers write about the founder who confessed first, and give the others a paragraph each.
else
 ~ Marge hears her name come out of the speakers and sits down on the floor of the stage, and nobody helps her up for a long time.
~ {=owenFate()}
~ Victor Hale is off Lumen's board by Christmas. Noor files on Nell's verdict on Wednesday. It takes a year. It gets done.
[call finalNight()]
~ A year later the con is smaller. Two thousand people, not four. No booth. On Ring South where it stood, somebody has chalked a moth on the floor, and every morning the cleaners wash it off, and every afternoon somebody chalks it on again.
[end edit]
`;
SC.end_frontpage=`
[bg press]
[hide]
~ You give the key to Saoirse at 15:52, at the top of the cellar steps, in the rain. She closes her hand round it and puts the hand in her pocket.
~ 16:00 comes and goes in Hall A with nothing, because the box is hers now, and she's switched it off, and she's taken what's inside it to a room at The Ledger with two lawyers and a very strong kettle.
~ The story runs on Monday. The founders, with names. The first con, the game, the projector, the chant, the roof, the story they all learned. Nell, properly, with Wren's photographs and her diary and her violin. It's the best thing The Ledger's ever printed. It's the best thing Saoirse's ever written.
~ Then, over six weeks, a series. "The Moth Files." Not all of them. Saoirse decides. The bank's head of security who left a baby in a car. A minister's adviser. A judge. "Public interest", every time, argued line by line with the lawyers.
~ Most of them, she gets right. One of them, a man who sold password managers on the Expo floor, she isn't sure about, and runs anyway, and his wife reads it at breakfast. Saoirse goes to see him afterwards. She doesn't tell you what was said.
~ {=owenFate()}
[call finalNight()]
~ A year later Saoirse wins an award. She doesn't go to the ceremony. She sends Wren, who reads out a list of every name in the series that she chose not to print.
[end frontpage]
`;
SC.end_testimony=`
[bg stage]
[hide]
~ 16:00. Nothing. The countdown on the big wall in Hall A sits at zero, and four thousand people sit under it, and no voice comes. The box under the hotel is wiped. Three thousand and eleven secrets, gone. Pam's confession, gone, except for the four parts that already went.
~ But Owen Pryce is in a cell at the central police station, and DS Hart has a folder on his desk that somebody put together very carefully, in order.
~ The button. The cut in the stair camera. The 00:58 query. The man in the cardigan at the end of the bar. "I only wanted the phone."
~ He's charged on Tuesday with the murder of Pamela Teague. In the spring the 2006 inquest is reopened, on the strength of four parts of a dead woman's confession and one man's own words in an interview room. He gives the same answer to both: "I only wanted the phone."
~ The con survives. The archive doesn't. Nobody will ever know what anybody told the Moth. On balance, most of them are relieved, and the ones who aren't don't say so.
~ Marge steps down as chair. The founders' names were never said in Hall A, but they're in a court transcript, which is slower, and lasts longer.
[call finalNight()]
~ A year later, Wren sits in the public gallery every day of the trial with Nell's photo in her phone case. On the last day, the judge says "Eleanor Calloway" out loud, in a courtroom, for the first time. Wren doesn't cry. She records it.
[end testimony]
`;
SC.end_burn=`
[bg stage]
[hide]
~ 16:00. Nothing. The countdown on the wall reaches zero and sits there.
~ You burned it. All of it. Three thousand and eleven secrets, and Pam's confession, and the names, and Nell's.
~ Four thousand people breathe out at once. The con survives. Every one of the three thousand and eleven goes home with their worst thing still theirs. You did that. You'll never know which of them it saved.
~ Marge stays chair. She thanks you, privately, with tears in her eyes, and you understand that she's thanking you for the thing she's been doing for twenty years.
if met('wren')
 ~ Wren finds out what you did from the website, which says ERROR 404 where the countdown used to be. She doesn't speak to you again. The last you see of her is a red hoodie on the plaza on Sunday night, walking away from the hotel and not looking back at it.
~ {=owenFate()}
~ Victor Hale gives a very moving speech at CON 21 about community and trust. Nobody in the room knows. You do.
[call finalNight()]
~ A year later, on the 2nd of July, someone leaves a violin case open on the steps of Central Station with a single white carnation in it. Nobody knows who. You've got a good idea.
[end burn]
`;
SC.end_ghost=`
[bg undercroft]
[hide]
~ You give it to Mira. Her mother's box. Her mother's library. Her mother's whole life.
~ She unplugs it from the wall at 15:58, two minutes before it would have spoken, and puts it in a rucksack, and you carry the other half of its weight up the cellar steps into the rain.
~ 16:00 comes in Hall A and nothing happens. Four thousand people sit under a countdown at zero, and two people walk down Linden Street with a server in a rucksack, and by the time anyone thinks to ask, the flat above the launderette on Mill Lane is empty, and so is yours.
~ {=owenFate()}
~ A cottage, somewhere with no Wi-Fi at all. A cat called Kernel. Mira listens to the tapes at night, one a night, in her mother's chair, with headphones on.
~ Some of them she sends back to their owners, by post, on a USB stick in a padded envelope with no return address. Some of them she sends to newspapers. Some of them she just listens to, and then listens to again.
~ You never ask which. She never says. Some nights you lie awake and hear her laughing at something through the wall, and some nights you hear her crying, and you've learned there's no way to tell from the other side of a wall which tape it is.
[call finalNight()]
~ "I'm my mother's daughter," she says one morning, at breakfast, as though it's just occurred to her. It hasn't. It's the only thing she ever thinks about.
[end ghost]
`;
SC.end_release=`
[bg stage]
[hide]
~ 16:00. The wall goes white.
~ Pam's voice, saying the names. Then the archive: three thousand and eleven files, on a website, searchable by name, by year, by badge number. In Hall A, phone screens light up across the seats, one, then dozens, as people search for their own names.
~ By six o'clock it's on every news site in the country. By midnight it's in eleven languages.
~ A woman who runs security for a bank, who once left her baby in a car for an hour on a hot day in 2010, is on leave by Tuesday. A man who sold password managers on the Expo floor is divorced by the summer. A speaker who stole her whole PhD is stripped of it. A man who stole fourteen cars for his father's debt at fifteen is somebody's headline.
if met('nyx')
 ~ Somewhere in a garden centre, a man called Jamie reads, on his break, on his phone, why he did eighteen months.
if met('kit')
 ~ Kit's night in 2024 is in there. Three hours of it. People listen to it as though it's a podcast. Kit doesn't come out of her flat for a month.
if met('ada')
 ~ Ada's 2022 title is taken off her on Thursday. She'd already given it back, in her head. It still hurts.
~ And on the Wednesday, in Whitby, a man nobody at the con had heard of, who'd told the Moth something in 2012 and never told anyone else, walks into the sea.
~ The founders are named. Nell is named. The truth about the roof is out, all of it, everywhere, forever. It came out with everything else, and nobody chose what went with it.
~ {=owenFate()}
~ There's no CTRL+ALT+CON 21. There never will be.
[call finalNight()]
~ A year later the website's still up. It's been taken down nine times and come back ten. Pam set it up so it doesn't need anyone to be brave.
[end release]
`;
SC.end_proof=`
[bg bakery]
[hide]
~ You stayed.
~ Saturday you help Ellie in the bakehouse from four. You're useless at it. She lets you do the till and then takes it off you. Sunday at four in the afternoon the two of you are sitting at Pam's table in the window with two cups of builder's tea, no sugar, and Ellie's phone propped against the sugar bowl.
~ Whatever happens at four in the Conference Quarter happens without you. You watch it on a five-inch screen like everyone else in the country. You'll never be sure it went the way it would have if you'd been there. You'll think about that at three in the morning for a long time.
~ {=owenFate()}
~ In January, Ellie goes to Busan. Or she doesn't. That's another week, and another story, and you're in it, which is the point.
[call finalNight()]
~ The paper bag on the counter on Monday morning has a croissant drawn on it, and next to the croissant, very small, a moth.
[end proof]
`;
SC.end_buried=`
[bg stage]
[hide]
~ 16:00. Nothing.
~ The countdown sits at zero. The website says ERROR 404. The box under the hotel is wiped, every light dark, and the man who wiped it is in the front row of Hall A with his hands in his lap, looking at the empty stage.
~ Pam's death stays what the note said. Nell's stays what the inquest said. Four parts of a confession, with initials, become "a hoax by a seriously ill woman", in a statement Delphine wrote, or someone like her.
~ Owen Pryce is elected chair of CTRL+ALT+CON in September, unopposed. In his first speech he says the con has "been through a difficult time" and is "stronger together". He's wearing a grey jumper.
~ Marge doesn't come to the next one. Neither does Linda. Tilly makes the badges, and stops at the hundred she can solder herself, and doesn't explain.
if met('wren')
 ~ Wren keeps her job at the pool for one more year, and then one day she doesn't come in, and the hotel finds her whistle on the lifeguard chair.
[call finalNight()]
~ A year later the booth is back on Ring South, with a new phone in it, and a sign: TELL THE MOTH · BE EXCELLENT TO EACH OTHER. Nobody knows who's on the other end. You've got an idea. You never go near it.
[end buried]
`;
SC.end_acquired=`
[bg lumenlounge]
[hide]
~ Victor got four. His, yours, and two that Owen sold him on Saturday night for a promise and a very good lawyer.
~ At 15:50 a man from Bastion in a grey suit walked into the Undercroft with four black moths in a padded envelope, opened the box, and took everything. At 16:00 nothing happened in Hall A. It still doesn't happen, every day, somewhere.
~ Lumen's new "Trust and Safety" division has a very small team and a very large budget. They make phone calls. Polite ones. To a bank's head of security. To a minister's adviser. To a judge. "We'd hate for anything to come out. We're here to help."
~ You're Head of Trust. It's in your email signature. Two million pounds bought a flat with a view of the river and a habit of not looking at the river.
~ {=owenFate()}
~ In September, a woman you met once at the con, at the Blue Team SOC, rings you at three in the morning, crying, because someone from Lumen asked her for a favour.
[call finalNight()]
~ Nobody you love stays. That isn't a punishment. You just stop being someone they can recognise.
[end acquired]
`;
SC.end_newmoth=`
[bg con]
[hide]
~ You kept it.
~ At 15:58 you unplugged the box and put it in a bag, and at 16:00 nothing happened in Hall A, and four thousand people breathed out, and you walked out through the garden with three thousand and eleven people's worst things on your back.
~ You tell yourself you'll give them back. One at a time. When it's safe. When you've decided which.
~ You listen to them at night. Just to know what you're deciding about. Just a few. Just the ones about people you've met.
~ {=owenFate()}
[call finalNight()]
~ A year later. CTRL+ALT+CON 21. On Ring South, by the courtyard doors, there's a booth. Dark wood, a velvet curtain, a stool, a cream telephone from about 1975. A brass sign: TELL THE MOTH.
~ Nobody knows who's on the other end.
~ At three in the morning, on the Saturday, a phone rings in a cupboard on the far side of a wall. You pick up. A voice, young, frightened, says, "I've never told anyone this."
~ "Go on, love," you say, through the voice changer. "It doesn't go any further than me."
~ You press record.
[end newmoth]
`;
SC.end_suspect=`
[bg con]
[hide]
~ They hold you for thirty-six hours. You spend 16:00 on Sunday in an interview room at the central police station, with a radiator that works on one side and a cup of tea that went cold at two.
~ Whatever happened at four o'clock happened without you. A duty solicitor tells you about it at six, reading from her phone.
~ You're released without charge on Tuesday. Nobody announces that. The Con Ops post with your face on it stays up for eight months. When you search your name, it's the first thing. When anyone searches your name, it's the first thing.
~ {=owenFate()}
~ Brindle & Co let you go in July. "A loss of confidence." Gary sends you a card. It's a good card.
[call finalNight()]
~ A year later you get a message from an account you don't recognise: "i know it wasn't you. so does he." No name. You never find out who. You think, sometimes, that it might have been a woman with a tartan flask, a long time ago, writing in a log.
[end suspect]
`;
SC.end_lacewing=`
[bg plantdeck]
[hide]
~ Wren made him say Nell's name. He said it. She made him say it again. He said it again.
~ Then the gravel moved, the way it does when two people move their feet at once. And there were two people on the plant deck, and then there was one.
~ Wren doesn't run. When DS Hart comes up the stairs a minute later she's sitting on the edge of the air-con unit with her whistle in her lap, and she holds her wrists out before he asks.
~ "Three," she says. "Three people off this roof. That's the last one. I promise. That's the last one."
~ The box does what it was going to do. It doesn't matter as much as anyone thought it would. The papers have a better story: the lifeguard, the sister, twenty years, the same roof.
~ Wren pleads guilty. She asks the judge to say her sister's name in the sentencing. He does. It's the first time "Eleanor Calloway" is said in a courtroom.
[call finalNight()]
~ A year later, Wren's podcast has two million listeners. She isn't allowed to make it any more. Someone else reads her letters out.
[end lacewing]
`;
SC.end_lastlogin=`
[bg plantdeck]
[hide]
~ It's very quick.
~ The gravel. His hand on your wrist. Nobody on the stairs. The wind.
~ Thirteen floors is a long way, and not long enough to think anything useful.
~ The garden. The hydrangeas. Fern finds you at five on Monday morning, when she comes out to water before the guests are up.
~ There's no note in your pocket, because there isn't one. They find a black badge with a white moth on it in your fist, and they don't know what it is, and nobody tells them for a week.
~ Owen Pryce is arrested on Thursday. Not for you: for Pam. Somebody had put it all together very carefully, in order, before Sunday. Somebody had been very thorough.
~ In Proof, on Linden Street, there's a paper bag on the counter that nobody collects. It has a croissant drawn on it, wearing a little lanyard.
[end lastlogin]
`;
