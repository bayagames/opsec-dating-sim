/* ============ DATA: clues, mysteries, leads, items, achievements, day cards, endings ============
   The story: docs/STORY_BIBLE.md. Pam Teague (the Moth) recorded twenty years of confessions; she dies on the first
   night; her switch publishes everything at 16:00 on Sunday unless four of the seven keys say otherwise. */
/* clues: s = short label (toasts, the case board), t = the full note, m = which mysteries they speak to */
const CLUE={
 // m1 The Fall
 ididnt:{s:'"I didn\'t fall"',t:'Pam, recorded before she died, on the booth phone at midnight: "If you\'re hearing this I didn\'t make it. Then I didn\'t fall."',m:['m1','m7']},
 button:{s:'The button',t:'Under the hydrangea where Pam landed, something the police missed: a brown cardigan button with a bit of thread still through it.',m:['m1','m7']},
 kernel:{s:'KERNEL\'s last game',t:'The top score on every cabinet in the Retro Arcade belongs to KERNEL. The newest is dated Tuesday 00:31: forty minutes before Pam fell. People don\'t set personal bests on their way to kill themselves.',m:['m1']},
 cups:{s:'Two cups',t:'On the plant deck: Pam\'s tartan flask, and two cups. One has tea in it. One was never drunk.',m:['m1','m7']},
 gravel:{s:'The gravel',t:'The gravel at the edge of the plant deck is churned in a half-circle, the way it goes when two people move their feet at once.',m:['m1']},
 hospice:{s:'The booking',t:'In Pam\'s room: a confirmation for a hospice bed in August. You don\'t book a bed you don\'t mean to be alive for.',m:['m1']},
 note:{s:'The "note"',t:'The police call it a suicide note. It\'s one line, torn off a longer page: "I\'m sorry. I should have said it years ago." It\'s the last line of her confession script.',m:['m1']},
 // m2 Seven
 seven:{s:'Seven badges',t:'Tilly made seven moth badges for Pam in March: black boards, a white moth, a secure chip each. Pam said they were "for the people who were there".',m:['m2']},
 shamir:{s:'The chip',t:'Your moth badge holds one share of a key, and a line of firmware: THRESHOLD 4 OF 7. Any four shares make the key. Three make nothing.',m:['m2']},
 onefor:{s:'One for each',t:'Pam\'s recording: "One for each of us who stood on that stair. And one for her sister, because she has more right than any of us."',m:['m2','m3']},
 lindapin:{s:'Linda\'s parcel',t:'The Friday before the con, Linda opened a parcel at work: a moth badge and a card. "It\'s time, Lin. Sunday the 5th. P."',m:['m2','m12']},
 wrenpin:{s:'"For Nell"',t:'Wren got a moth badge in the post a fortnight ago, no return address, wrapped in a note that said only: "For Nell."',m:['m2','m3']},
 margepin:{s:'Marge\'s lanyard',t:'Among twenty years of ribbons on Marge\'s lanyard, one black moth badge she keeps turned to face her chest.',m:['m2','m6']},
 // m3 Lacewing
 wrenphoto:{s:'Wren\'s photo',t:'A girl of nineteen on the steps of Central Station with a violin case and a terrible fringe. Nell Calloway. Wren keeps it in her phone case.',m:['m3']},
 clipping:{s:'The clipping',t:'The Ledger, July 2006: "STUDENT, 19, DIES IN HOTEL FALL. Eleanor Calloway was attending a computer event at the Halcyon. Police say there are no suspicious circumstances."',m:['m3']},
 song:{s:'The song',t:'The tune Pam paid Pia to learn is called "Lacewing". Nell wrote it. She used to busk it at Central Station in 2005.',m:['m3']},
 part1:{s:'Part One',t:'"Forty of us in a basement. We called it a con, like we were in on something. On the last night we played a game." Pam\'s voice, on every screen in Hall A.',m:['m3']},
 tillynell:{s:'Tilly\'s friend',t:'Tilly was eighteen at the first con. Her only friend there was a girl called Nell, who played violin and laughed with her whole face.',m:['m3']},
 inquest:{s:'The inquest',t:'The 2006 inquest: misadventure. Seven witness statements, and every one says Nell "went up for some air". The same four words, seven times.',m:['m3','m6']},
 // m4 The Projector
 part2:{s:'Part Two',t:'"T. told me she\'d been arrested once. I gave it to V.H. He put it on the projector. NARC IN THE ROOM. O.P. started the chant."',m:['m4','m5']},
 draft4:{s:'Draft four',t:'Victor\'s keynote draft, in Delphine\'s folder: "Twenty years ago I ran the projector at the first CTRL+ALT+CON. I\'ve been trying to show people the truth ever since." Crossed out. Put back. Crossed out.',m:['m4','m9']},
 photo06:{s:'The photo wall',t:'In the Undercroft, CON 1 in forty photos. One: a young Victor at a laptop under the projector, grinning. Another: five founders on the stage. One of them has blue hair and is, unmistakably, your boss.',m:['m4','m12']},
 programme:{s:'The programme',t:'The CON 1 programme, photocopied, 2006. Last line: "01:00 · OWN THE ROOM · hosted by vhale · bring your worst".',m:['m4']},
 vesperword:{s:'Dinner-party story',t:'Vesper: Victor tells the story of the first con at dinner parties. The projector, the room going quiet. He tells it as a joke, and he stops just before the end.',m:['m4','m9']},
 // m5 The Second Person
 part3:{s:'Part Three',t:'"I followed her up. There were two of us on that roof when she went over. The other one has never said so. I\'m giving them until Sunday."',m:['m5']},
 lindasaid:{s:'4 AM',t:'Linda: at four in the morning, Owen came to her room soaked to the skin, sat on the floor and said "I only wanted the phone." She never asked what he meant. She knew.',m:['m5','m6']},
 wethair:{s:'Wet hair',t:'A CON 1 photo stamped 01:31: everyone dry, in the basement, except Owen, whose hair and shoulders are soaked. It started raining at 00:40. The roof is the only outside.',m:['m5']},
 mothlog:{s:'Pam\'s log',t:'From Pam\'s laptop: "O. was on the stair, and then he wasn\'t on the stair. Twenty years. He has never once said it."',m:['m5','m7']},
 // m6 The Cover
 part4:{s:'Part Four',t:'"M. wrote the story before the ambulance came, and we all learned it. L. knew and said nothing. V. paid. And then I built a booth and asked you all for your secrets."',m:['m6']},
 margehand:{s:'The incident sheet',t:'A 2006 incident sheet from the Con Ops archive box, in Marge\'s round handwriting: "went up for some air". The phrase is underlined twice.',m:['m6']},
 margetape:{s:'Marge, 2009',t:'Mira: in 2009 Marge went into the booth, sat down and said, "I made them say it. I\'d make them say it again." Then she walked out. Eleven seconds of tape.',m:['m6']},
 lindasilence:{s:'"Marge told us"',t:'Linda: "Marge sat us down at half two in the morning and told us what we\'d seen. By the time the police came, we had."',m:['m6']},
 lawyer:{s:'Who paid',t:'The Calloway family\'s complaint in 2006 was answered by a very expensive firm. The invoice went to a company that later became Lumen.',m:['m6','m9']},
 // m7 The Killer
 radio:{s:'01:05',t:'Astrid\'s recording of the Con Ops radio channel, 01:05 on Tuesday. A man, out of breath: "She\'s going up. I\'ll handle it." Owen\'s voice.',m:['m7']},
 cut:{s:'Sixteen minutes',t:'The hotel\'s camera on the 13th floor service stair skips from 01:03 to 01:19. The footage was trimmed at 02:10 by a Con Ops login.',m:['m7','m8']},
 sketch:{s:'The end of the bar',t:'Bea\'s sketchbook, Monday night: Pam at a table, and at the end of the bar a man in a cardigan watching her over a glass he isn\'t drinking. The bar clock says 00:47.',m:['m7']},
 queries:{s:'00:58',t:'Con Ops admin looked up the live location of one badge at 00:58 on Tuesday. Pam\'s. Then it went on looking up six more, every day since.',m:['m7','m10']},
 estate:{s:'The pool car',t:'The con\'s grey pool car, whose key fob Owen Pryce has had all week, left the car park at 01:40 on Tuesday and came back at 02:31. The river is twenty minutes each way.',m:['m7']},
 doorway:{s:'The doorway',t:'Yuki was in the arcade at 00:31. Pam beat her own score, said "I\'m meeting someone on the roof, wish me luck", and went. A man in a brown cardigan was waiting at the door.',m:['m7']},
 scratches:{s:'"Roses"',t:'Fern saw Owen at the garden tap at six on Tuesday morning, washing scratches off his hands. He said "roses". The hotel\'s roses are on the other side of the building.',m:['m7']},
 vod:{s:'The VOD',t:'In the corner of Juno\'s late stream: the hotel lift lobby at 01:20, and a man in a brown cardigan pressing the button over and over.',m:['m7']},
 heard:{s:'Through the window',t:'Mira, in Room 1322, under the plant deck, at eleven minutes past one on Tuesday: her mother\'s voice through the open window above. "Owen. Don\'t."',m:['m7','m5']},
 laptop:{s:'Pam\'s laptop',t:'Pam\'s laptop is in Suite 1313, Victor\'s suite, on a desk with a Bastion forensics kit. The police never had it.',m:['m7','m9']},
 // m8 The Frame
 framelog:{s:'The leak',t:'A badge log posted on Friday: your badge on the 13th floor service stair at 01:10 on Tuesday. "The last person to see her."',m:['m8']},
 rawlog:{s:'Raw logs',t:'Sunny\'s raw badge capture for 01:10 on Tuesday: your badge in Room 1337, not moving. The posted log and the raw one disagree about one line.',m:['m8']},
 alibi:{s:'Your alibi',t:'At 01:12 on Tuesday you weren\'t alone, and someone will say so.',m:['m8']},
 export:{s:'"Fix the export"',t:'Dave: on Friday morning Owen asked him to "re-run the badge export, there\'s a typo". He watched Owen change a line, then thanked him for his help.',m:['m8']},
 editstamp:{s:'08:14',t:'The leaked file\'s metadata: last saved 08:14 on Friday, on a machine called CONOPS-02.',m:['m8']},
 // m9 The Buyer
 bastion:{s:'Bastion\'s job',t:'Bastion Security have been hired, "on behalf of the family", to break into Pam\'s laptop. The invoice goes to Lumen.',m:['m9']},
 offer:{s:'The offer',t:'Victor, over dinner: two million pounds and a job for one moth badge. "She wanted it to go to someone who\'d look after it. I look after things."',m:['m9']},
 burglars:{s:'The van',t:'Mr Demir\'s shop camera on Linden Street, Thursday 21:52: a white van, two men, and on one of their jackets a security firm logo Lumen uses at every event.',m:['m9']},
 deck:{s:'The deck',t:'A Lumen board deck Delphine shouldn\'t have: "PROJECT MOTH: acquisition of a sensitive archive. Value: leverage, not revenue."',m:['m9']},
 // m10 The Thief
 emptybox:{s:'The empty drawer',t:'Tilly\'s moth badge went from a locked drawer in the Badge Lab on Thursday night. Nothing broken. Nothing else touched.',m:['m10']},
 picks:{s:'The lock',t:'Under a loupe, the drawer lock has the bright little scratches of someone very good with picks, and very fast.',m:['m10']},
 brief:{s:'The brief',t:'Nyx\'s job, from an anonymous broker: "Retrieve seven items. Black badge, white moth. Discretion. Do not ask what they are." Fee: a lot.',m:['m10']},
 broker:{s:'The card',t:'The broker\'s fee was paid with a prepaid card bought on a Con Ops expense account.',m:['m10','m7']},
 // m11 The Daughter
 will:{s:'The will',t:'Noor: Pam\'s will leaves everything to her daughter, Mira, except her "digital estate", which goes to whoever holds her badge.',m:['m11']},
 silver:{s:'Silver',t:'A 2006 photo of Pam at thirty-three: the same silver streak, the same way of standing with one foot behind the other, as the woman on the roof.',m:['m11']},
 lacescore:{s:'LACEWING, 40,400',t:'The oldest cabinet in the Retro Arcade was in the basement at the first con. Second on its score table: LACEWING, 1 July 2006. A few hours later Nell Calloway was dead. Nobody has ever cleared the table. KERNEL\'s name is right above hers.',m:['m3']},
 babysat:{s:'The babysitter',t:'Nell used to babysit Pam\'s little girl. The girl still knows "Lacewing" by heart, including the bar everyone else gets wrong.',m:['m11','m3']},
 miraname:{s:'The register',t:'The hotel register, 13th floor: Room 1322, M. Teague, booked for a week, paid in cash.',m:['m11']},
 // m12 Halflight
 chair:{s:'The empty chair',t:'Monday night, through the Grill\'s glass: the founders\' reunion table laid for five. Four came.',m:['m12']},
 halflight:{s:'halflight',t:'An old forum, 2006: the last post by a user called halflight. "I\'m out. Don\'t look for me. Look after each other." Registered email: l.ashworth.',m:['m12']},
 margelin:{s:'"Lin"',t:'Marge, seeing Linda in the bar, put a hand on the wall before she said anything. Then: "Lin."',m:['m12']},
 // m13 Source? (secret: only from Pam's phone messages)
 raid05:{s:'The 2005 raid',t:'Pam\'s third message: "In 2005 a crew Victor ran with was raided. Somebody had talked. He spent a year trying to find out who."',m:['m13']},
 pamarrest:{s:'Pam, 2005',t:'Pam\'s fifth message: "I was arrested once, too. Did you know that? Nobody does. They let me go the same afternoon. Ask yourself why."',m:['m13']},
 notnell:{s:'"Not what they said"',t:'Pam\'s last message: "She was never what they put on that screen. You know that by now, if you\'re the kind of person I think you are."',m:['m13']}
};
/* mysteries: answer a (index into opts), and the clues that prove it (any three) */
const MYST={
 m1:{n:'The Fall',q:'How did Pam die?',opts:['She jumped: she was dying','She slipped in the dark','Someone pushed her','She was never on the roof'],a:2,ev:['ididnt','button','kernel','cups','gravel','hospice','note'],xp:20},
 m2:{n:'Seven',q:'What are the moth badges?',opts:['Memorial badges for the twentieth','Seven shares of one key: any four open it','Trackers on seven people','Gifts. Nothing more'],a:1,ev:['seven','shamir','onefor','lindapin','wrenpin','margepin'],xp:20},
 m3:{n:'Lacewing',q:'Who was Nell Calloway?',opts:['A founder who walked away','A nineteen-year-old who died at the first con','A hacker who faked her own death','Someone Pam made up'],a:1,ev:['wrenphoto','clipping','song','part1','tillynell','inquest','onefor','wrenpin','babysat'],xp:20},
 m4:{n:'The Projector',q:'Who put Nell\'s secret on the screen in 2006?',opts:['Pam','Victor Hale','Owen Pryce','Marge'],a:1,ev:['part2','draft4','photo06','programme','vesperword'],xp:25},
 m5:{n:'The Second Person',q:'Who was on the roof with Nell and Pam?',opts:['Victor Hale','Marge','Owen Pryce','Linda'],a:2,ev:['part3','lindasaid','wethair','mothlog','part2'],xp:30},
 m6:{n:'The Cover',q:'Who turned a death into an accident?',opts:['The police, honestly','Marge','Victor\'s lawyers','Nobody: it was an accident'],a:1,ev:['part4','margehand','lindasilence','inquest','margepin','lawyer','lindasaid','margetape'],xp:25},
 m7:{n:'The Killer',q:'Who killed Pam?',opts:['Wren Calloway','Mira','Owen Pryce','Victor Hale','Nobody: she jumped'],a:2,ev:['button','radio','cut','sketch','queries','estate','doorway','scratches','vod','laptop','mothlog','ididnt','cups','broker','heard'],xp:35},
 m8:{n:'The Frame',q:'Who put your badge on the stairs?',opts:['Nobody: the logs are right','Owen, with Con Ops admin','Victor\'s people','Wren'],a:1,ev:['framelog','rawlog','alibi','export','editstamp','cut'],xp:25},
 m9:{n:'The Buyer',q:'What does Victor Hale want?',opts:['To bury his part in 2006','To own the archive: twenty years of leverage','To save the con','Nothing. He\'s grieving'],a:1,ev:['bastion','offer','burglars','deck','laptop','draft4','vesperword','lawyer'],xp:25},
 m10:{n:'The Thief',q:'Who is taking the moth badges?',opts:['Owen, in person','Nyx, hired through a broker','Juno, for content','Mira, for her mother'],a:1,ev:['emptybox','picks','brief','broker','queries'],xp:20},
 m11:{n:'The Daughter',q:'Who is Mira?',opts:['Pam\'s apprentice','Pam\'s daughter','A journalist on the story','The real Moth'],a:1,ev:['will','silver','babysat','miraname'],xp:20},
 m12:{n:'Halflight',q:'Who is Linda Ashworth, really?',opts:['Just your boss','A founder of CTRL+ALT+CON','An insurance investigator on Pam\'s case','Pam\'s sister'],a:1,ev:['lindapin','photo06','chair','halflight','margelin'],xp:20},
 m13:{n:'Source?',q:'Who talked to the police in 2005?',opts:['Nell','Pam','Tilly','Owen','Nobody talked'],a:1,ev:['raid05','pamarrest','notnell'],xp:40,secret:1}
};
/* witnesses change every run: three of these six saw something on Monday night (S.wit) */
const WITS=['bea','astrid','yuki','petra','fern','juno'];
const wit=g=>!!(S&&S.wit&&S.wit.includes(g));
/* leads: investigations that take a part of the day. w = where (area), when() = available, risk 0-3 */
const LEADS={
 flowerbed:{m:'m1',n:'Where she landed',d:'The police tape is down already. The garden under the plant deck, where Fern found her.',w:'garden',when:()=>day()>=2&&done('d2_sirens')&&!clue('button'),risk:0},
 arcade:{m:'m1',n:'KERNEL\'s scores',d:'The top score on every cabinet in the Retro Arcade belongs to someone called KERNEL. Every year. Who plays at that hour?',w:'arcade',when:()=>day()>=2&&!clue('kernel'),risk:0},
 plantdeck:{m:'m1',n:'The plant deck',d:'Where it happened. Behind the fence on the hotel roof, up the housekeeping stairs. Not for guests.',w:'plantdeck',when:()=>day()>=3&&!clue('gravel'),risk:2},
 pamroom:{m:'m1',n:'Pam\'s room',d:'Room 1310 is sealed with a police sticker that comes off with a fingernail and goes back on.',w:'corridor',when:()=>day()>=2&&day()<=4&&!clue('hospice'),risk:2},
 badgedump:{m:'m2',n:'Dump the moth badge',d:'The Badge Lab has a programmer and a microscope. What exactly is on the chip Pam gave you?',w:'badgelab',when:()=>day()>=2&&done('d2_badge')&&!clue('shamir'),risk:0,need:()=>rank('skill')>=1,needT:'Skill rank 1 (Novice)'},
 clipping:{m:'m3',n:'The Ledger\'s 2006 archive',d:'The press room has the paper\'s archive on a terminal nobody uses. July 2006.',w:'press',when:()=>day()>=3&&!clue('clipping'),risk:0},
 inquest:{m:'m6',n:'The inquest file',d:'Noor can get the 2006 inquest file. Reading it takes an afternoon and a strong stomach.',w:'library',when:()=>day()>=4&&met('noor')&&!clue('inquest'),risk:0},
 archivebox:{m:'m6',n:'The Con Ops archive box',d:'Con Ops keeps a box from every year since 2006. Programmes, rotas, incident sheets. Owen keeps the key.',w:'conops',when:()=>day()>=3&&!clue('margehand'),risk:2},
 photowall:{m:'m4',n:'The photo wall',d:'Forty photos of the first con, pinned to the Undercroft\'s brick. Look properly this time.',w:'undercroft',when:()=>f('found_under')&&!clue('photo06'),risk:0},
 stairs:{m:'m7',n:'The stair camera',d:'The hotel keeps footage for thirty days. The security office is staffed by one man and a kettle.',w:'security',when:()=>(day()>=4||f('keycard'))&&!clue('cut'),risk:2,need:()=>rank('skill')>=2||met('yuki'),needT:'Skill rank 2, or Yuki'},
 radio:{m:'m7',n:'Astrid\'s recordings',d:'Astrid records everything on the air around the con, every night. Monday night\'s files are still on her laptop.',w:'aero',when:()=>wit('astrid')&&met('astrid')&&day()>=2&&!clue('radio'),risk:0},
 sketch:{m:'m7',n:'Bea\'s sketchbook',d:'Bea draws the bar while she works. She was working on Monday night.',w:'bar',when:()=>wit('bea')&&met('bea')&&day()>=2&&!clue('sketch'),risk:0},
 estate:{m:'m7',n:'The car park scanner',d:'Petra\'s been logging every car that comes and goes, for fun. Monday night is in there.',w:'carpark',when:()=>wit('petra')&&met('petra')&&day()>=2&&!clue('estate'),risk:0},
 doorway:{m:'m7',n:'Ask Yuki about Monday',d:'Yuki was in the arcade until two on Monday night. She always is.',w:'arcade',when:()=>wit('yuki')&&met('yuki')&&day()>=2&&!clue('doorway'),risk:0},
 tap:{m:'m7',n:'Ask Fern about the morning',d:'Fern was in the garden from five. What else did she see before the sirens?',w:'garden',when:()=>wit('fern')&&met('fern')&&day()>=2&&!clue('scratches'),risk:0},
 vod:{m:'m7',n:'Juno\'s late stream',d:'Juno streamed until two on Monday. The camera was pointed at the skybridge.',w:'creator',when:()=>wit('juno')&&met('juno')&&day()>=2&&!clue('vod'),risk:0},
 queries:{m:'m7',n:'What Con Ops is watching',d:'Priya\'s SOC can see the con network\'s admin traffic. Who has been looking up whose badge?',w:'soc',when:()=>day()>=3&&!clue('queries'),risk:0,need:()=>rank('skill')>=2||scn('priya')>=2,needT:'Skill rank 2, or Priya'},
 suite:{m:'m9',n:'Listen at 1313',d:'Victor\'s suite on the 13th floor. Room service in, Bastion people in, nobody out.',w:'corridor',when:()=>day()>=3&&!clue('laptop'),risk:2},
 bastion:{m:'m9',n:'The Bastion booth',d:'Bastion have a booth in the Expo Hall and a very new intern. Rin works for them.',w:'vendor',when:()=>day()>=2&&met('rin')&&!clue('bastion'),risk:1},
 rawlog:{m:'m8',n:'Sunny\'s raw capture',d:'The posted log has been edited. The raw capture is in the NOC, if Sunny kept it.',w:'noc',when:()=>day()>=5&&f('framed')&&!clue('rawlog')&&(f('sunny_logs')||aff('sunny')>=15),risk:1},
 editstamp:{m:'m8',n:'Pull apart the leak',d:'The file that put you on the stairs was edited somewhere. Files remember where.',w:'room1337',when:()=>day()>=5&&f('framed')&&!clue('editstamp'),risk:0,need:()=>rank('skill')>=2,needT:'Skill rank 2 (Practitioner)'},
 lock:{m:'m10',n:'Tilly\'s drawer',d:'Look at the lock under the Badge Lab\'s microscope.',w:'badgelab',when:()=>clue('emptybox')&&!clue('picks'),risk:0},
 register:{m:'m11',n:'The hotel register',d:'The back office keeps a printed list of who\'s on which floor. Who is the silver-haired woman?',w:'backoffice',when:()=>day()>=3&&f('met_mira')&&!clue('miraname'),risk:2},
 forum:{m:'m12',n:'An old forum',d:'Search the 2006 forums for the founders\' handles. Marge, Owen, vhale, packet_pam and one you don\'t know.',w:'room1337',when:()=>day()>=2&&done('d1_bar')&&!clue('halflight'),risk:0,need:()=>rank('skill')>=1,needT:'Skill rank 1 (Novice)'},
 lawyer:{m:'m6',n:'Who paid in 2006',d:'Saoirse has the Calloways\' old correspondence. Somebody\'s lawyer answered it.',w:'press',when:()=>day()>=4&&met('saoirse')&&!clue('lawyer'),risk:0},
 linden:{m:'m9',n:'Mr Demir\'s camera',d:'The barber across from Proof has a camera over his door. It sees the whole street.',w:'bakery',when:()=>f('burgled')&&!clue('burglars'),risk:0}
};
const ITEMS={};
/* texts that want an answer (Messages): filled in by the story */
const TEXTQ={};
const DAYCARD={0:['Prologue','The Friday before','Three days before the con'],1:['Monday, day 1','','CTRL+ALT+CON opens tonight'],2:['Tuesday, day 2','','Five days to Sunday at four'],3:['Wednesday, day 3','','Four days to Sunday at four'],4:['Thursday, day 4','','Three days to Sunday at four'],5:['Friday, day 5','','Two days to Sunday at four'],6:['Saturday, day 6','','Tomorrow at four'],7:['Sunday, day 7','','Today at four']};
/* endings: title, one line, tier */
const ENDINFO={
 source:['Source?','All seven keys, all seven messages, and the eighth file. Pam asked you for a source. Here it is.','secret'],
 sender:['Return to Sender','Three thousand secrets go home to the people who told them. One goes to everyone.','true'],
 edit:['The Edit','Her confession goes out with the names in it. Everything else burns.','good'],
 frontpage:['Front Page','Saoirse decides what the public needs to know. She mostly gets it right.','good'],
 testimony:['Testimony','The box is wiped. The man who wiped it is in a cell.','mixed'],
 burn:['Burn It All','Every secret is safe. So is everyone who did it.','mixed'],
 ghost:['Ghost','You and Mira, a box of other people\'s lives, and no forwarding address.','mixed'],
 release:['Everything, All at Once','At four o\'clock, three thousand secrets and one confession. Nobody chose which.','mixed'],
 proof:['Proof','You went home on Friday. The bread still needs making. Sunday happens without you.','mixed'],
 buried:['Buried','The box is wiped. Pam fell. Nell slipped. The con goes on.','bad'],
 acquired:['Acquired','Two million pounds, a lanyard, and a man who now owns twenty years of everyone.','bad'],
 newmoth:['The New Moth','Next year there\'s a booth with a phone in it. You\'re on the other end.','bad'],
 suspect:['Suspect','You ran. On Sunday morning they found you, and you had nothing.','bad'],
 lacewing:['Lacewing','Twenty years after her sister, Wren goes up the same stairs. Only one person comes down.','bad'],
 lastlogin:['Last Login','You went up to the roof on your own. Nobody came up after you.','bad']
};
const ENDORDER=Object.keys(ENDINFO);
/* achievements: [name, description, hidden until earned] */
const ACH={
 quickhands:['Quick Hands','Beat your own best time at something you do with your hands.'],barry:['Barry','Get walked out by the same guard three times.'],odd:['Odd Jobs','Do ten favours in one week.'],triple:['Three Out of Three','Do all of a day\'s favours.'],onemoth:['Up There','Find a moth sticker.'],allmoths:['Forty Moths','Find every moth sticker.'],screentime:['Screen Time','Put something up on a screen that isn\'t yours.'],allseeing:['All-Seeing','Jump through five cameras without coming back down.'],shutter:['Say Cheese','Take a photo in photo mode.'],lanes142:['Sorry, Linda','Beat Linda\'s 118 at the Halcyon Lanes.'],turkey:['Turkey','Bowl three strikes in one game.'],sing90:['Somebody Clapped','Sing a song at 90% or better.'],
 first_hang:['Quality Time','Spend part of a day with someone.'],
 tastes:['Read the Room','Pick exactly the right way to spend time with someone.'],
 first_event:['On the Programme','Go to a con event.'],events6:['Con Veteran','Go to six con events in one run.'],
 first_lead:['Following Up','Work a lead.'],
 first_solve:['Case Closed','Solve a mystery on the case board.'],
 all_solved:['The Whole Board','Solve all twelve mysteries in one run.'],
 clues10:['Collector','Find ten clues.'],clues30:['Evidence Locker','Find thirty clues.'],clues_all:['Nothing Gets Past You','Find every clue in one run.'],
 met5:['Networking','Meet five people.'],met12:['Social Engineer','Meet twelve people.'],met_all:['Everybody Knows Your Name','Meet all twenty-two.'],
 maxlove:['Head Over Heels','Reach full affection with someone.'],
 love2:['Busy Heart','Finish two people\'s stories in one run.'],love3:['Overbooked','Finish three people\'s stories in one run.'],
 skill_r1:['Novice','Reach Skill rank 1.'],skill_r2:['Practitioner','Reach Skill rank 2.'],skill_r3:['Specialist','Reach Skill rank 3.'],skill_r4:['Expert','Reach Skill rank 4.'],skill_r5:['Elite','Reach Skill rank 5.'],
 clout_r1:['Lurker','Reach Clout rank 1.'],clout_r2:['Known Face','Reach Clout rank 2.'],clout_r3:['Notable','Reach Clout rank 3.'],clout_r4:['Con Famous','Reach Clout rank 4.'],clout_r5:['Legend','Reach Clout rank 5.'],
 doxxed:['Doxxed','Hit 100 Exposure.'],doxxed3:['Glutton for Punishment','Get doxxed three times in one run.'],
 lowkey:['Low Profile','End a day of the con with Exposure at 10 or less.'],
 ghostfoot:['Ghost','Reach Sunday without adding to your Footprint once.'],
 rich:['Bug Bounty Hunter','Hold £200 at once.'],
 perfect_gift:['Paying Attention','Give someone a gift they love.'],
 worked:['Gig Economy','Work a shift for money.'],
 broker:['Data Broker','Buy someone\'s secrets from PEOPLEFINDR. You know what you did.'],
 shopper:['Retail Therapy','Buy something in a shop.'],
 gifts5:['Thoughtful','Give gifts to five different people.'],
 ctf_win:['Capture the Flag','Win the CTF finals with Ada.'],
 dave:['Dave Knows Things','Hear what Dave did on Friday morning.'],
 train:['Commuter','Take the train during the con.'],
 office:['Working From Office','Go back to Brindle & Co during the con.'],
 talks5:['Front Row','Go to five talks or workshops.'],
 night_owl:['Night Owl','Spend a Late night slot with someone.'],
 survivor:['Clean Week','Finish the con without being doxxed once.'],
 confess:['Tell the Moth','Tell Pam the truth when she asks.'],
 alibi:['Alibi','Be with someone at 01:12 on Tuesday morning.'],
 cleared:['Not Guilty','Clear your own name on Friday.'],
 keeper:['Keyholder','Hold four of the seven keys.'],
 seven:['Seven','Hold all seven keys at once.',1],
 calls:['Old Phones','Hear all seven of Pam\'s messages.',1],
 undercroft:['Where It Started','Find the Undercroft.',1],
 kernel:['KERNEL','Read the last high score.'],
 ml_between:['Between Them','Put your name between KERNEL\'s and LACEWING\'s on the cabinet by the arcade door.'],
 ml_top:['Too Near the Light','Beat KERNEL at MOTHLIGHT.',1],
 vigil:['Candles','Go to the vigil in the courtyard.'],
 openmic:['Tell It Yourself','Stand up at the open mic.'],
 stopped:['Not Today','Stop Owen taking Tilly away.'],
hz_saw:['Somebody\'s There','See someone who isn\'t.',1],
 hz_knock:['1313','Knock.',1],
 hz_photo:['Back Row','Look at the photographs for long enough.',1],
 hz_line:['Bad Line','Pick up an old phone after midnight.',1],
 hz_name:['Taken','Try a name that belongs to someone else.',1],
 hz_in:['Off the Hook','Pick up the receiver, the week after the week after.',1],
 hz_seven:['Seven Rings','Answer every phone in the dark.',1],
 hz_rest:['Lights Up','Let them go.',1],
 hz_again:['Again','Start the week again. You always do.',1],
 hz_ten:['Ten Times','Die ten times in the dark. She fell more.',1],
 decoy:['Varnish','Give Owen something that looks like something it isn\'t.',1],
 nightcall:['Stay On the Line','Stay on the phone with Ellie until it\'s over.'],
 injected:['Friends in Need','Have someone you know step into the story for you.'],
 hints5:['Riddler','Learn five hints.'],hints_all:['Nothing Left to Learn','Learn every hint.'],
 replay:['Rerun','Replay a scene from the postgame.'],
 tree10:['Cartographer','Find ten different endings.'],
 epilogue:['The Week After','Walk around after everything.',1],
 money500:['Comfortable','Earn £500 across all your runs.'],
 newgame:['Again','Start a second run.']
};
for(const k of ENDORDER)ACH['end_'+k]=['Ending: '+ENDINFO[k][0],ENDINFO[k][1],1];
for(const g of ROM)ACH['love_'+g]=['In Love: '+CH[g].name,'Finish '+CH[g].name+'\'s story.'];
for(const m in MYST)ACH['solve_'+m]=['Solved: '+MYST[m].n,MYST[m].q,MYST[m].secret?1:0];
/* nothing on the list gives the story away: an "In Love" achievement appears once you've met that person (in any run),
   a "Solved" one once that mystery has turned up on your case board. Endings, and anything that counts runs or
   endings, stay out of sight until the postgame opens */
const ACHPG=k=>k.startsWith('end_')||k==='tree10'||k==='newgame';
function metEver(g){if(META.met&&META.met[g]||META.routes&&META.routes[g])return true;const sc=META.seenSc||{};for(const k in sc)if(k.startsWith(g)&&/^\D+\d$/.test(k)&&k.replace(/\d$/,'')===g)return true;return false}
function achSpoil(k){if(META.ach[k])return false;if(k.startsWith('love_'))return!metEver(k.slice(5));if(k.startsWith('solve_')){const m=k.slice(6);return!(META.mseen&&META.mseen[m]||META.solved&&META.solved[m])}return false}
function achVis(){const pg=typeof pgOpen==='function'&&pgOpen();return Object.keys(ACH).filter(k=>pg||!ACHPG(k))}
/* what a tile shows: [title, line, masked]. Love and Solved ones stay on the list but keep their names to
   themselves until you've met that person or come across that mystery in some run */
function achShow(k){const a=ACH[k],on=!!META.ach[k];
 if(!on&&achSpoil(k))return k.startsWith('love_')?['In Love: ???','Someone you haven\'t met yet.',1]:['Solved: ???','A mystery you haven\'t come across yet.',1];
 if(a[2]&&!on)return['???','Hidden. Keep playing.',1];return[a[0],a[1],0]}
