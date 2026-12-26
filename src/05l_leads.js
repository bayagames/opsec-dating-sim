/* ============ LEADS, PAM'S MESSAGES, DAVE, SOLVED CASES ============ */
SC.lead_flowerbed=`
[bg garden]
~ The tape's gone. Somebody's raked the soil in the bed under the hydrangeas and put the fallen heads in a neat pile by the path. It's the neatest bed in the garden.
~ You get down on your knees and go through the bed with your fingers, the way Fern would, slowly, the bit the police didn't bother with because the police were looking for a fall.
~ Under the lowest leaves, pressed into the soil, something round and brown, with a bit of thread still through the holes. A button. A cardigan button, the leather kind.
[clue button]
* Somebody was wearing a brown cardigan, close enough to her for a button to come off in her hand.
`;
SC.lead_arcade=`
[bg arcade]
~ The Retro Arcade, mid-morning, nobody playing. Every cabinet's high score table cycles past in attract mode. KERNEL. KERNEL. KERNEL.
~ Galaga. KERNEL, 412,880. You take a photo of the screen. The cabinet's little internal clock stamps the entry: Tuesday, 00:31.
[clue kernel]
[ach kernel]
* Forty-one minutes before she went over the wall, Pam was in here setting a personal best and laughing at a machine.
`;
SC.lead_plantdeck=`
[bg plantdeck]
~ Up the housekeeping stairs at dusk, the towel still wedged in the door. The plant deck. Gravel, steel boxes humming, the side with no wall.
[call riskRoll(2,'A security guard on his rounds, torch first, then him. "Guests aren\\'t allowed up here." He walks you all the way back to the lifts and writes your room number down.')]
~ On top of an air-con unit, where nobody's thought to look because it's where you'd put a flask: a tartan flask, and two plastic cups. One has a skin of cold tea in it. The other's clean and dry. Never poured.
[clue cups]
~ And at the edge, where they've raked the gravel smooth, the rake's missed a bit near the steel box. A half-circle, churned up. The way gravel goes when two people move their feet at the same time.
[clue gravel]
`;
SC.lead_pamroom=`
[bg corridor]
~ Room 1310. A police sticker over the door frame, the kind that says DO NOT ENTER and comes off with a fingernail.
[call riskRoll(2,'You\\'re halfway through putting the sticker back when a voice behind you says "Can I help you?" A man in a grey suit with a scar through one eyebrow. He watches you all the way to the lift.')]
~ Inside, it's very tidy. A cardigan on the back of the chair, the sage one. Fourteen books on the bedside table, all with bookmarks. A sponge bag. A framed photo of a ten-year-old girl with a violin bow, scowling.
~ In the drawer of the desk, under the hotel's notepaper, a letter on headed paper from a hospice on the coast. "We're pleased to confirm a room for you from 1st August." And a sheet of paper, torn across the bottom. The top half of a page. Handwritten, Pam's blue ink, a list of five names, crossed through one by one, and at the end of the torn edge, half a word: "sai".
[clue hospice]
* The bottom half is in an evidence bag at the police station. "I'm sorry. I should have said it years ago."
`;
SC.lead_badgedump=`
[bg badgelab]
~ The Badge Lab's programmer, a microscope, and a volunteer who says "go on then" and doesn't watch.
[game pipe n=3 title="Read the chip"]
~ The moth badge's chip gives up its secrets slowly: a secure element, one share of a key, a public label nobody bothered to hide.
~ THRESHOLD 4 OF 7. Any four shares make the key. Three make nothing at all.
[clue shamir]
`;
SC.lead_clipping=`
[bg press]
~ The press room's old terminal, The Ledger's archive, a search box. July 2006.
~ Page eleven. Two paragraphs. "STUDENT, 19, DIES IN HOTEL FALL. Eleanor Calloway was attending a computer event at the Halcyon Hotel. Police say there are no suspicious circumstances. A spokesman for the event said organisers were 'devastated'."
[clue clipping]
~ No photograph. Next to it, a story about a council parking scheme, three times as long.
`;
SC.lead_inquest=`
[bg library]
~ Noor has got the 2006 inquest file through methods she describes as "entirely proper and extremely boring". She leaves you alone with it and a pot of tea, which is how you know she's read it.
~ Seven witness statements. Marge. Owen. Victor. Linda. Pam. Two attendees from the basement bar. Different handwriting, different spelling, different years of school.
~ And in every one, the same four words. "Went up for some air."
[clue inquest]
* Seven people don't say the same sentence by accident. Somebody taught it to them.
`;
SC.lead_archivebox=`
[bg conops]
~ Con Ops, after hours. A cupboard at the back with twenty archive boxes, one for every year, and a padlock Owen keeps the key to.
[call riskRoll(2,'Owen, at the door, with two coffees. "Oh! Hello. Looking for something?" He smiles the whole time. He watches you put the box back.')]
~ 2006. A thin box. Forty badges, laminated. A photocopied programme. And a carbon-copy incident sheet, filled in at 02:35 on the Sunday morning, in round handwriting you've seen on every rota in this office.
~ "Attendee E. Calloway went up for some air." The phrase is underlined. Twice.
[clue margehand]
~ The programme, folded in quarters: "01:00 · OWN THE ROOM · hosted by vhale · bring your worst".
[clue programme]
`;
SC.lead_photowall=`
[bg undercroft]
~ The Undercroft, with a torch. Forty photographs on the brick, curling at the corners, pinned up sixteen years ago by someone who wanted them to stay exactly here.
~ The founders on the little stage, arms round each other. Marge in a fleece. Owen with a fringe. Victor in a leather jacket. Pam, thirty-three, with a silver streak. And a woman with bright blue hair and a pint, laughing, who is unmistakably your boss.
~ Victor at a laptop under the projector, grinning at the camera, his hand on the keyboard.
[clue photo06]
~ And one stamped 01:31 in the corner, the old cameras did that, of the bar: everyone dry, laughing, sitting. Except Owen, at the end, soaked through, hair flat to his head, staring at nothing.
[clue wethair]
* It started raining at twenty to one. The roof's the only outside.
`;
SC.lead_stairs=`
[bg security]
~ The hotel's security office: one guard, one kettle, one recorder with thirty days of every camera in the building on it.
if true
 [call riskRoll(2,'The guard wakes up while you\\'re at the recorder. "What are you doing? Out. Out."')]
 [game spot keys=cctv title="The stair camera"]
 ~ Frame 93,798: 01:03. Frame 93,799: 01:19. Sixteen minutes between two frames, and the recorder's own log, which nobody thought to edit: EDIT · 02:10 · conops-admin.
 [clue cut]
`;
SC.lead_radio=`
[bg aero]
~ Astrid's bench in the Aerospace Village, a laptop with a waterfall of green on it, and Monday night's files in a folder called MON 2026-06-29.
astrid.d: I record everything. I don't listen to the con's channels, they're boring. I listened to this one this morning. I've been sitting here since.
~ Channel four. Con Ops. 01:05. Wind. Somebody breathing hard on stairs. Then a man's voice, low and quick: "She's going up. I'll handle it."
[clue radio]
astrid.n: That's Pryce. He's been on channel four all week asking where the gaffer tape is.
`;
SC.lead_sketch=`
[bg bar]
~ Bea's sketchbook, on the bar, open at Monday night. She turns the pages without saying anything and stops at one.
~ Pam at the corner table after dinner, two cups. And at the end of the bar a man in a cardigan with a beard, a glass in his hand he isn't drinking from, watching her. The bar clock in the corner of the drawing: 00:47.
[clue sketch]
bea.n: Forty minutes he sat there. Didn't drink. I nearly asked him if he was all right. I drew him instead. I always draw them instead.
`;
SC.lead_estate=`
[bg carpark]
~ Petra's van, back doors open. A scanner, a screen, Monday night scrolling past in key fobs.
~ 01:40. The con's grey pool car, the one with the CTRL+ALT+CON wrap on the doors. Out. 02:31. Back.
petra.a: Owen Pryce has had that fob all week. I've seen him park it. He parks like a coward. Fifty-one minutes, at two in the morning. The river's twenty minutes each way.
[clue estate]
`;
SC.lead_doorway=`
[bg arcade]
~ Yuki is at her usual machine. When you ask about Monday night she stops playing in the middle of a level, which you've never seen her do.
yuki.d: I was here. Dig Dug. A lady in a cardigan came in at ten past twelve and played Galaga and got the best score I've ever seen and typed KERNEL and laughed at it.
yuki.n: She said, to the machine, "I'm meeting someone on the roof, wish me luck." And there was a man at the door, waiting. Brown cardigan. Beard. He'd been there a while. He didn't come in.
[clue doorway]
`;
SC.lead_tap=`
[bg garden]
~ Fern is deadheading roses on the far side of the garden, by the lobby windows. When you ask about Tuesday morning she stops, and looks at the roses, and then at you.
fern.n: Before the sirens. Six o'clock. Mr Pryce at the garden tap, by the shed. Washing his hands. Washing them for a long time.
fern.n: They were scratched. The backs of them. Like he'd been in a hedge. I said, "You all right, Mr Pryce?" He said, "Roses."
fern.a: The roses are here. On this side. He was over there. There's nothing over there with thorns. I planted everything over there. I'd know.
[clue scratches]
`;
SC.lead_vod=`
[bg stream]
~ Juno's VODs. Monday night's stream, two hours, mostly Juno doing a tier list of con snacks. The camera's pointed out of the pod's little window, across the skybridge, at the hotel's lift lobby.
~ At 01:20, in the corner, out of focus: a man in a brown cardigan in the lift lobby, pressing the button. Again. Again. Again. He doesn't stop pressing it until the doors open.
[clue vod]
juno.d: That's... oh. That's him, isn't it. That's been on my channel all week. Four thousand people have watched that and laughed at my snack tier list.
`;
SC.lead_queries=`
[bg soc]
if true
 ~ The Blue Team SOC lets anyone watch the con network's admin traffic on a big screen, as long as you don't touch anything.
 [game pipe n=3 title="Admin traffic"]
 ~ Con Ops to the badge system: "locate" and a badge number. Tuesday 00:58, one badge. Then every day since, the same handful of numbers. One of them's yours.
 [clue queries]
`;
SC.lead_suite=`
[bg corridor]
~ The 13th floor at the far end, past the lifts. Suite 1313. A room service trolley outside the door with three plates on it and nobody eating.
[call riskRoll(2,'The door opens while you\\'re still standing there. A man with a scar through one eyebrow. "Can I help you?" You say you were looking for the ice machine. He points, and watches you walk to it.')]
~ When the door opens for the trolley, you see in: a desk by the window, a grey box stencilled BASTION, and wired into it a laptop with a moth sticker on the lid.
[clue laptop]
`;
SC.lead_bastion=`
[bg vendor]
~ The Bastion booth in the Expo Hall: glossy, grey, a screen showing a looping video of a padlock. An intern with very straight teeth.
[call riskRoll(1,'"Are you press?" says the intern. "I\\'m meant to say we don\\'t talk to press." She calls someone. You leave.')]
~ You ask about forensic recovery. She's very proud. "We're doing one this week! A really sad one. A lady who died. Recovering her personal data for the family. Lumen asked us, they're our biggest client."
[clue bastion]
`;
SC.lead_rawlog=`
[bg noc]
~ The NOC. Sunny puts a battered external drive on the desk between you, the one with DO NOT on it in marker.
sunny.n: Raw capture. Everything every badge said to every reader, Monday to Thursday. Before Owen's "compliance".
~ Tuesday, 01:10:44. Badge 2207. Your badge. Reader: 13F-R1337. Signal: weak, through a wall. Not moving.
sunny.a: Your room. Not the stairs. The posted one's been changed. One line.
[clue rawlog]
`;
SC.lead_editstamp=`
[bg hotel]
~ Room 1337, the posted log on your screen. Files remember things. People forget files remember things.
[game spot keys=leak title="The leaked file"]
~ Created Tuesday at 03:00, the nightly export. Saved again on Friday at 08:14. On a machine called CONOPS-02.
[clue editstamp]
`;
SC.lead_lock=`
[bg badgelab]
~ Tilly's drawer, under the Badge Lab's microscope. Tilly holds the light. Her hands are steady for the first time all week, because it's a technical problem.
tilly.n: Look. There. And there. Bright little scratches on the pins. Somebody very good, and very fast. Twenty seconds, maybe.
[clue picks]
`;
SC.lead_register=`
[bg backoffice]
~ The hotel's back office: filing cabinets, a microwave, a printout pinned to the wall of who's in which room on which floor.
[call riskRoll(2,'The night manager, back from the microwave. "Guests aren\\'t allowed back here, sir, madam, whoever you are." Very polite. Very final.')]
~ Thirteenth floor. 1322: M. TEAGUE. Arrived Sunday. Paid in cash. A week.
[clue miraname]
* Sunday. Not Tuesday. She was in the building the night her mother died.
`;
SC.lead_forum=`
[bg hotel]
~ Room 1337, your laptop, an old forum archive from 2006 that's been dead for fifteen years and kept alive by one man in Finland as a hobby.
~ marge_ops. vhale. packet_pam. o_pryce. And a fifth handle you don't recognise, with a blue avatar.
~ halflight. Last post, August 2006: "I'm out. Don't look for me. Look after each other." Registered email, half visible in an old cache: l.ashworth@...
[clue halflight]
* Linda.
`;
SC.lead_lawyer=`
[bg press]
~ Saoirse has a box of letters from Wren's mum: everything the Calloways sent and everything they got back, in 2006 and 2007. Most of them are condolences. One of them isn't.
~ A reply to Mrs Calloway's letter asking the con what really happened. Two pages from a law firm, very polite, very final, threatening action if she "continued to make unfounded allegations". Saoirse has stapled an invoice to it, from somewhere she won't say. Billed to a company that later became Lumen.
[clue lawyer]
saoirse.n: Victor paid a lawyer to frighten a grieving mother. In 2006. That's the man who's going to stand up on Sunday and talk about trust.
`;
SC.lead_linden=`
[bg bakery]
~ Mr Demir's barber's shop, across from Proof. He's very pleased to be asked. He's been waiting all week for someone to ask.
"Mr Demir": I have the camera for the shutter. For the kids who spray things. Look. Thursday. Here.
~ 21:52. A white van, no name on the side. Two men. Gloves. One of them has a jacket with a security firm's logo on the back, a little grey shield you've seen on the men at every Lumen event this week.
[clue burglars]
"Mr Demir": I give it to the police already. They say "thank you". That is all they say.
`;
/* ---- Pam's messages: old phones (see pickUp in 04o_system.js). The first is the booth, in the story ---- */
SC.call2=`
moth: The white phone in the lobby. Good. You found the 2011 one, or someone did for you. I wrote that challenge for a girl who never came back to play it.
moth: Here's something for you about Tilly. She thinks it was her. She thinks it's been her for twenty years, because she told me about Nell, and I used it. She's never once thought about who I told, or why I was listening so hard.
moth: She was eighteen. She was frightened for her friend. It was never her. Tell her that, if I can't.
moth: Five more. I'm sorry they're scattered about. I like making people walk.
`;
SC.call3=`
moth: Central Station. The payphone by the bin, where I stand on Thursdays. Has Pia played it today? Tell her the seventh bar's wrong. I always hummed it wrong. Nell would have laughed at me.
moth: Here's something you won't find on a website. In 2005, a crew Victor ran with was raided. Card numbers, mostly. Somebody had talked to the police. He spent the next year trying to find out who. He was very, very angry.
[clue raid05]
moth: Remember that. It'll matter at the end.
`;
SC.call4=`
moth: Hello, Lin.
moth: Oh. It's not Lin, is it. It's you. Of course it's you. She'd never have picked up. She lets it ring.
moth: Then tell her for me. Tell her I was in the corridor at four that morning. I saw him go into her room soaked through, and I saw her put a towel round him through the gap in the door, and make him tea, and sit with him. Tell her it was a kind thing to do and a cowardly thing, both, and I've done worse, much worse, than either.
moth: And tell her the printer. She'll know.
`;
SC.call5=`
moth: Proof. The shop phone. I've watched Ellie answer this phone three thousand times. "Proof, hello, sorry, we've only got the plain ones left."
moth: I was arrested too, once, you know. Did you know that? Nobody does. Not even Lin. 2005. They had me in a room for six hours. And they let me go the same afternoon. Ask yourself why somebody gets let go the same afternoon.
[clue pamarrest]
moth: Tell Ellie I liked her tea. I never said. I said it in the letter. Say it out loud for me, would you. It's better out loud.
`;
SC.call6=`
moth: The guard's phone, Coach B. They never take these out. Nobody's used one since 1998.
moth: I want to tell you why I chose you. Not the bit about the source. The real bit.
moth: Fourteen months ago, at three in the morning, I was walking down Linden Street, because I walk at three, I always have, and I looked up, and your window was lit, and you were at your desk, and you were reading something and you looked so... unguarded. Nobody had ever told you anything awful. You'd never had to keep a single thing for anybody.
moth: I wanted one person to decide this who'd never had to carry anything. I'm sorry. I gave you the heaviest thing I own. That's not a gift. I know it's not.
`;
SC.call7=`
moth: The Undercroft. The payphone. It was on the wall the night it happened. People queued at it to ring their mums and say they'd be late. Nell rang hers from here at eleven, to say she'd made a friend.
if callsHeard()>=7
 moth: If you've heard all seven of these, you're the kind of person who asks for sources. Fourteen months ago you didn't make one up. Now you've walked all over the city looking for one.
 moth: So here's mine. If you've got all seven keys, the box will show you a file I've never shown anybody. Not Lin. Not Marge. Not Mira. It's the source. It's where it all started.
 moth: She was never what they put on that screen. You know that by now, if you're who I think you are.
 [clue notnell]
else
 moth: There are others. Old phones. You've missed some. If you want to know where all this really started, you'll have to go and find them.
 moth: Ask for a source, love. You're good at it.
`;
/* ---- Dave: a volunteer in Con Ops, and the one who watched Owen change a line ---- */
const DAVEOK=[()=>S.day>=2,()=>S.day>=4,()=>f('framed')&&f('dave_kind'),()=>f('dave_told')&&S.day>=6];
SC.dave0=`
[hide]
~ Dave, without the sunglasses, sitting on a stack of chairs in the Expo Hall, holding his stress ball and not squeezing it.
dave.d: I moved her chair. On Monday. At the ceremony. Back row. She said, "Thank you, love, you're a gentleman," and I've never been called a gentleman in my life.
dave.d: I didn't know who she was. I just moved a chair.
? Sit down next to him on the chairs
 [flag dave_kind]
 ~ You sit. He gives you the stress ball to hold. It's a very Dave thing to do. It's also, somehow, helpful.
? "You were kind to her. That counts."
 [flag dave_kind]
 dave.h: Yeah? Okay. I'm going to remember that. That's going on my LinkedIn.
`;
SC.dave1=`
[hide]
~ Dave, in a STAFF lanyard now, carrying a box of cables with the importance of a man carrying a crown.
dave.h: Owen's got me on data protection! Proper stuff. "Compliance." I'm basically in charge of the badge exports. Well. I press the button. But it's an important button.
dave.n: He says there's people at the con trying to make trouble about Pam. Spreading stuff. He says it's really important nobody tampers with the logs.
* Nobody tampers with the logs.
`;
SC.dave2=`
[hide]
~ Dave finds you. Not the other way round. He's white, and the stress ball's gone, and he keeps looking over his shoulder in a way that's so obvious it's almost brave.
dave.d: Can I tell you something? I don't know who else to tell. You were nice to me. The first day. Most people weren't.
dave.d: This morning, eight o'clock, Owen asked me to re-run Tuesday's badge export. "There's a typo." I sat there and he leant over me and changed a line. One line. Your badge. "The stairs" instead of your room. Then he said "thanks, Dave, great work," and patted me on the back.
dave.n: And then at ten it was on every channel with your face on it. And I thought, that's the typo. That's the typo, isn't it.
[clue export]
[flag dave_told]
[ach dave]
dave.d: I'll say it. To the police. To whoever. I'm not very clever but I know what a typo is and that wasn't one.
`;
SC.dave3=`
[hide]
dave.h: I told the detective. All of it. He wrote it down. He said "thank you, Mr Dawson," and nobody's called me Mr Dawson since school.
dave.n: Owen won't look at me. I keep standing where he has to walk past. I've never done anything like that before.
`;
/* ---- solving cases: a moment when it lands ---- */
SC.solved_m7=`
[hide]
* Owen. Owen Pryce, deputy chair, in his brown cardigan, with his clipboard and his two coffees and his hands out, palms down, calming everybody.
* Twenty years ago he wanted a girl's phone on a roof. On Monday night he wanted a woman's phone on the same roof.
if !f('told_hart_owen')
 ? Ring DS Hart and give him all of it, in order
  [flag told_hart_owen]
  [fx exp:6 skill:3]
  hart.s: ...that's not a feeling. That's a folder. Bring it to me, and bring it in order. My superintendent can't read things that aren't in order.
 ? Not yet. Not till you're sure he can't wipe it all first
  * He's got Con Ops. He's got the network, the badges, the cameras. Show your hand too soon and he deletes the table.
`;
SC.solved_m13=`
[hide]
* Pam. It was Pam, in 2005, in an interview room, who talked. And in 2006 Victor was hunting for whoever it was, and Tilly told Pam a frightened girl had been arrested once.
* She gave him a name that wasn't hers.
* "If you've got all seven keys, the box will show you a file I've never shown anybody."
`;
SC.solved_m10=`
[hide]
* Nyx. Paid with a card bought on Con Ops money. Somebody in that office hired a burglar to collect seven keys, and Nyx doesn't know whose they are.
if met('nyx')&&!f('nyx_knows')
 * Unless somebody tells her.
`;
