/* ============ ELLIE and NYX ============ */
/* Ellie: the baker downstairs. Pam's six o'clock regular. Busan, by Sunday. Where she is depends on the week (ellieHome). */
SC.ellie1=`
[call ellieBG()]
if ellieHome()
 ~ Proof after closing: chairs on tables, the radio on low, Ellie sitting on the counter swinging her heels against the cupboard under the till.
else
 ~ You take Ellie round the con. She wants to see everything and she wants to hold onto your sleeve while she sees it, which makes everything take twice as long.
 ~ The Lockpick Village delights her. The CTF Arena frightens her. In the Expo Hall a man tries to sell her a USB cable that's also a keylogger and she buys a lanyard off him out of pity.
ellie.n: Can I tell you about her? Pam? Nobody's asked me. Everyone talks about her like she was a famous person. She wasn't famous at six in the morning.
? "Tell me."
 [fx ellie:6]
ellie.n: She read the paper from the back. Always. Sport first, then the letters, then the news last, like dessert. She did the crossword in pen. If she got one wrong she drew a little moth over it instead of crossing it out.
ellie.h: Once she forgot her purse. She drew me a moth on a napkin and said "IOU". Next morning she paid, and then asked for the napkin back. I said no. It's in the till. Under the float.
ellie.n: She said something about you once. Do you want to know what?
? "Yes."
 ellie.n: She said, "Your upstairs is the only person I've met who says 'I don't know' when they don't know." She said it like it was the best thing she'd ever heard about anybody.
 ellie.o: I said, "He also says 'I don't know' when you ask him if he wants a second knot, and he always wants a second knot." She laughed. I don't think I ever heard her laugh before that.
 * "He." Ellie always gets it slightly wrong. You've never once corrected her, and she's never once noticed.
? "Only if it's nice."
 [fx ellie:3]
 ellie.s: It's nice. It's very nice. I'm not telling you now, you'll get big-headed.
ellie.n: I keep thinking I should have asked her things. Where she lived. If she had anyone. Three years, and the most personal thing I know about her is that she hated raisins.
ellie.d: She didn't hate raisins. I don't even know that. She just never bought anything with raisins in. That's not the same as hating them.
? Take her hand
 [fx ellie:8]
 ~ You take it. Hers is warm, and dusty with flour even when she's been nowhere near flour, like it's part of her skin.
 ellie.h: Oh. Okay. Hello.
 ellie.n: That's... yes. That's fine. Leave that there.
? "You knew her better than most people did."
 [fx ellie:5]
 ellie.n: I knew how she liked her tea. Maybe that's the same thing. Maybe that's all anyone knows about anyone.
[sum Ellie told you about Pam at six in the morning: the paper from the back, the crossword in pen, a moth drawn over every mistake.]
`;
SC.ellie2=`
[call ellieBG()]
if ellieHome()
 ~ Four in the morning, the bakehouse behind Proof. The ovens are coming up to heat with a sound like distant applause. Ellie has a slab of dough on the bench and a block of butter beaten flat between sheets of paper.
else
 ~ Four in the morning, the Halcyon's kitchen. The night chef has let Ellie in "because she looked at me like that", and gone to sleep in a chair. She has a slab of dough on the steel bench and a block of butter beaten flat between sheets of paper.
ellie.n: I can't sleep, so I'm laminating. Come here. Wash your hands. Wash them again. You type with those.
~ She shows you. Butter in the middle of the dough, fold it like a letter, roll it, turn it, fold it, chill it. Again. Twenty-seven layers, then eighty-one, then two hundred and forty-three.
[game timing kind=solder n=3 title="Fold and turn" who=ellie mult=3]
ellie.h: That one's yours. Look. You can see your layers. They're a bit drunk, but they're layers.
ellie.n: Can I tell you something I haven't told anyone? Not even Mr Demir, and I tell Mr Demir everything. He doesn't listen. That's why.
ellie.n: My halmeoni has a bakery. In Busan. Forty years. It's called Hana. Her knees have gone, and my uncle doesn't want it, and she rang me last month and said, "Ellie-ya, come home and take it, or I sell it in June."
ellie.d: I've never even been home. Not properly. Not as a grown-up. "Home." I don't know why I keep saying it like that.
ellie.n: She wants an answer by Sunday. Same Sunday as yours. Isn't that stupid? Everybody wants an answer by Sunday.
? "You should go."
 [fx ellie:4]
 ellie.n: Yeah. Everyone would say that. You're supposed to say that.
 * She sounds as though you've told her something she already knew, and was hoping not to hear.
? "Do you want to go?"
 [fx ellie:8]
 ellie.s: Nobody's asked me that. Everyone's asked me if I'm going. Nobody's asked if I want to.
 ellie.n: I don't know. I want her bakery not to end. I want my bakery not to end. I want to know what my grandmother's kitchen smells like when it's mine.
? "Don't go."
 [fx ellie:6]
 ellie.d: Don't. Don't say that unless you mean it, because I'll listen.
 [flag ellie_asked]
~ She folds the dough one last time and wraps it and puts it to rest, and stands with her floury hands held up in front of her like a surgeon.
ellie.h: Two hundred and forty-three layers. And all you can see from the outside is one croissant.
[sum At four in the morning Ellie taught you to laminate dough, and told you about Hana: her grandmother's bakery in Busan, hers if she says yes by Sunday.]
`;
SC.ellie3=`
[call ellieBG()]
if ellieHome()
 ~ Midnight. Your flat. The police have been and gone and left fingerprint powder on everything, grey, like a fire that never got going. Ellie has come up the stairs with a bin bag and a bottle of something blue for the surfaces.
else
 ~ Midnight. Room 1337. Ellie is sitting on the end of the bed with her shoes off and her knees up, in the way of someone who's been brave all day and has just stopped.
ellie.d: I keep hearing it. Through the ceiling. The dragging. I was in the bakehouse at three this morning and a pigeon landed on the skylight and I nearly called the police on a pigeon.
ellie.n: They didn't touch the shop. They didn't want the shop. I don't know if that's better or worse.
? "I'm sorry. This is my fault."
 [fx ellie:3]
 ellie.a: No. Don't. You don't get to have it. It was two men in a van. It's their fault. I'm not having you make it about you.
? Sit next to her and don't fix anything
 [fx ellie:7]
 ~ You sit. After a while she leans on you, the whole weight of her, like a building settling.
ellie.n: I've decided something. I'm not going to be scared in my own building. I've worked in that building since I was twenty-one. I know which floorboard goes and which pipe bangs. They're not having it.
ellie.n: Teach me something. Not the green numbers. Something real. Something I can do with my phone right now that makes me harder to... whatever they did to you.
? Set up two-factor on her bank and her email, with an app, and show her how
 [fx ellie:8 skill:3]
 [flag ellie_2fa]
 ~ Ten minutes. Her email, her bank, the bakery's account, the supplier portal. She scans every code herself, and every time it works she says "ha" quietly, like she's won something.
 ellie.h: That's it? That's what stops them? Why didn't anyone tell me that's all it is?
? Show her how to check what's public about her
 [fx ellie:6 skill:2]
 ~ You search her name together. Her address is on a people-finder site, next to the word "relatives" and a guess at her age that's four years out. She reads it twice and then asks how to make them take it down, and does it herself, form by form.
 ellie.o: Thirty-one, it says. I'm twenty-six. That's the most offensive thing anyone's done all week, including the burglary.
ellie.n: Better. I feel better. Isn't that stupid? Someone was in your flat and I feel better because I've got a code that changes every thirty seconds.
* It's not stupid. A code that changes every thirty seconds is most of what anyone's got.
[sum The night after the burglary, Ellie decided not to be scared in her own building, and you taught her how to lock her doors on the internet.]
`;
SC.ellie4=`
[call ellieBG()]
if ellieHome()
 ~ Bea comes down on the train. She's suspended, or she's off, or she just wanted to see the bakery she's heard about all week; she won't say which. She stands in the doorway of Proof and reads the menu board out loud to herself, every line, prices included.
 [meet bea]
else
 ~ Closing time in the hotel bar. Ellie's on a stool at the end of the counter with a hot chocolate Bea made her, the proper kind, with the cream and the dusting.
 [meet bea]
bea.n: So you're Ellie. The bags. The little croissants on the bags. Pam showed me one once. Kept it in her purse.
ellie.s: She kept it? She kept a bag?
bea.n: Folded up small. She got it out on Monday night and showed it to me when I asked her what she was smiling about.
~ The two of them look at each other across the counter. Two women who've spent their whole working lives giving people what they asked for, and noticing what they didn't.
ellie.n: What did she drink? On Monday. At the end.
bea.n: Builder's tea. No sugar. A pot for two. She always ordered for two. Every year. I asked her once who the other cup was for and she said "a girl who never comes".
ellie.d: She did that at mine. Every morning. Two cups. I thought she was being polite. In case someone joined her.
~ Neither of them says anything for a moment.
bea.h: Right. I'm going to draw you. Both of you. Sit still. Ellie, that's not still. That's just slower.
~ It takes four minutes. Ellie and you, side by side, done in biro on the back of a menu. Ellie's mouth is open because she was laughing. You look like someone who's been told a secret and liked it.
ellie.h: Can I keep it? Can I put it up in the shop?
bea.o: Only if you put my name on it. Small. In the corner. Nobody ever puts my name on anything.
? "I'll write it on myself."
 [fx ellie:6 bea:6]
 ~ You write BEA DOYLE in the corner, in the smallest capitals you can manage. Bea reads it, and turns the menu to the light, and reads it again.
? "Pam ordered two cups for twenty years."
 [fx ellie:4 bea:4]
 * One for her. One for Nell. In a basement bar, in a bakery, at the same table by the window, every morning, every year.
[sum Ellie and Bea compared notes on Pam: builder's tea, no sugar, and always a cup for two. "A girl who never comes."]
`;
SC.ellie5=`
[call ellieBG()]
if ellieHome()
 ~ Late. Proof with the lights off except the one over the proving cabinet. Ellie has laid one table, the one by the window, Pam's table, with two cups and a pot of builder's tea, and is sitting in Pam's chair.
else
 ~ Late. The Halcyon Café with its shutter half down. Ellie has talked the night staff into letting her lay one table by the window, with two cups and a pot of builder's tea.
ellie.n: Sit down. It's for you. The other cup. I'm not doing the thing where it goes cold.
ellie.n: I've decided. About Busan.
~ She pours. She does it the way Pam liked it, too strong, no sugar.
ellie.n: I'm going. In June. For a year. To learn her kitchen before it's mine, and then to decide if it's mine.
ellie.d: I'm not asking your permission. I want that clear. I'd go if you hated it.
ellie.n: I'm asking something else.
~ She puts her hand flat on the table next to yours. Not on it. Next to it.
ellie.n: Would you come?
? "Yes."
 [fx ellie:12]
 [flag ellie_together]
 ellie.d: You can't just say yes. You don't speak Korean. You don't know what a hotteok is. You'll be useless.
 ellie.h: Yes. Okay. Yes.
? "I can't. But I'll be here when you get back. I'll keep your table."
 [fx ellie:8]
 [flag ellie_wait]
 ellie.n: Pam's table.
 ellie.h: Okay. A year. You can do a year. Text me a dot every night. Not a croissant. A dot.
? "Don't go. Stay. Please."
 [fx ellie:6]
 [flag ellie_stay]
 ellie.d: That's not fair. You know that's not fair.
 ~ She looks at the cup for a long time.
 ellie.n: Ask me again on Monday. When it's over. Ask me when there's nobody dead.
~ She puts her hand on top of yours. Floury, warm, certain.
ellie.n: Three years I've drawn croissants on your bags. You never once said anything about them.
> I kept all of them. In a drawer.
ellie.s: You did not.
> Two hundred and eleven.
if f('tea_line')
 ~ For a moment she can't say anything at all. Then she does the thing she did on Wednesday in the lobby, the laughing and the crying at once, and this time you get some of it on your sleeve.
else
 ~ For a moment she can't say anything at all. Then she laughs, and it goes wrong halfway through, and she has to use the tea towel.
ellie.h: You absolute idiot. You absolute, absolute idiot.
~ She kisses you across Pam's table, over the two cups, and the tea goes cold anyway.
[flag ellie_ready]
[sum Ellie decided: Busan, in June, for a year. Then she asked you to come. You told her about the drawer with two hundred and eleven paper bags in it.]
`;
/* Nyx: red teamer. Hired by an anonymous broker to collect seven black badges. Doesn't ask what's in the box, yet. */
SC.nyx0=`
[bg lock]
~ The Lockpick Village: long tables of clear acrylic locks, a queue of people learning to feel for pins, and at the end a woman in a leather jacket picking a high-security padlock without looking at it, while explaining to three teenagers how a hotel keycard works.
if f('nyx_seen')
 nyx.h: Oh look. I did eleven thousand steps because of you on Wednesday. Sit down. You've earned a lesson.
else
 nyx.n: You've been watching for five minutes. Either sit down and learn or move along and let somebody else not learn.
[meet nyx]
nyx.n: Nyx. I break into buildings. People pay me to, which makes it a job and not a crime. Mostly.
? "Show me."
 [game timing kind=pins n=3 title="Pins" who=nyx mult=3]
 nyx.o: Huh. You've got patient hands. Most of it's that. Everyone thinks it's clever. It's patience and a good ear.
? "Is it legal?"
 [fx nyx:-2]
 nyx.a: Ask me if I've got a contract. The answer's yes. Ask me if I've read it. The answer's also yes. Ask me anything else and you can find another bench.
?(f('nyx_seen')) "Why were you following me?"
 nyx.s: Was I? Must have been my evil twin. She's a nightmare. She's got my coat and everything.
 [fx nyx:3]
~ Her eyes go to your chest. To the black badge with the white moth.
nyx.n: That's a nice badge. Hang onto it.
* She says it like advice, not a compliment.
nyx.n: I'm on a job this week, so I'm not drinking and I'm not being nice. Come back if you want to learn something. Don't come back if you want a friend.
[sum Nyx, at the Lockpick Village: she breaks into buildings for a living, and she's on a job this week. She looked at your black badge as though she'd been asked to.]
`;
SC.nyx1=`
[bg luggage]
~ Nyx walks you through the hotel the way the guests never see it. A door by the lifts that says STAFF and isn't locked. A corridor with laundry cages. The luggage room, which opens if you push it while you pull it.
[flag luggage]
nyx.n: Every building has two buildings in it. The one on the plans, and the one the people who work in it actually use. The second one's always got a door propped open with a fire extinguisher.
nyx.n: Cameras point at the doors people use. Nobody points a camera at a laundry cage.
? "How do you know all this?"
 nyx.h: I've broken into this hotel three times. Twice for money. Once because the bar wouldn't serve me after eleven.
? "Teach me the card readers."
 [fx skill:4 nyx:4]
 ~ She shows you. The staff cards here are the old kind, fifteen years old, the sort that say their number out loud to anyone with the right reader in their pocket. She has the right reader in her pocket. She has, you discover, a lot of things in her pocket.
 nyx.n: Here. Somebody in housekeeping touched in next to me this morning. Now that card exists twice. Don't use it on anything that's going to get you shot.
 [flag keycard]
nyx.n: Can I ask you something? Professionally.
nyx.n: If someone asked you to get them seven of something, and they wouldn't tell you what, and the money was very good, and the somethings were all on people. Would you ask what they were?
? "Yes. Always."
 [fx nyx:3]
 nyx.n: Mm. That's what I used to say.
? "Depends on the money."
 [fx nyx:-2]
 nyx.o: That's what I say now. It sounds worse out of your mouth.
? "Nyx. Is it badges? Black ones?"
 [fx nyx:5]
 nyx.s: ...I'm going to stop asking you hypothetical questions.
[sum Nyx showed you the hotel's second building: the staff corridors, the luggage room, and how to give a staff card a twin. She asked you, hypothetically, about a job collecting seven things.]
`;
SC.nyx2=`
[bg bar]
~ Nyx is in the corner of the bar with a lime and soda, and a phone she puts face up on the table when you sit down. She never puts her phone face up.
nyx.n: You asked about black badges. I'm going to show you something, and you're going to tell me the truth, and if you don't I'm going to know.
~ The brief. From an anonymous broker, sent through three apps that delete themselves. "Retrieve seven items. Black badge, white moth print. Discretion. Do not ask what they are." Photos underneath. Tilly's bench in the Badge Lab. Marge's lanyard. A chain round a lifeguard's neck. Your own chest, at the bar on Monday night.
[clue brief]
nyx.n: Fee's very good. Half up front. I've already been paid half.
nyx.n: What are they?
? Tell her everything. Pam, the box, the keys, what goes out on Sunday
 [fx nyx:8 exp:4]
 [flag nyx_knows]
 ~ She listens with her face completely still. When you get to the bit about three thousand people's worst nights, she puts the phone face down.
 nyx.a: I don't do dead women. I don't do... that. I steal from companies. I steal from people who can afford it. I don't steal somebody's worst night out of a box so a man in a cardigan can bury it.
 nyx.n: Change of plan, then. I'll do the job. I'll just deliver to a different address.
? "I don't know what they are."
 [fx nyx:-4]
 nyx.o: Liar. You're wearing one. You know exactly what it is, and you don't trust me, which is fair, which is smart, and which means on Thursday night I go and do my job.
 * Thursday night. Tilly's bench.
? "Don't take Tilly's. Please. Whatever else."
 [fx nyx:4]
 nyx.n: Why? What's Tilly to you?
 > She made them. She was eighteen. She's been sorry about something for twenty years and it wasn't even her fault.
 nyx.d: ...Damn it.
 ~ She doesn't promise anything. She doesn't say no either.
 [flag nyx_tilly]
[sum Nyx showed you her job: seven black moth badges, an anonymous broker, half paid up front. Photos of Tilly, Marge, a lifeguard's chain, and you.]
`;
SC.nyx3=`
[bg roof]
~ The hotel roof terrace, the public side, away from the fence. Nyx is sitting on the back of a bench with her boots on the seat, smoking a cigarette she isn't lighting.
nyx.n: I gave up four years ago. I just like holding them. It gives my hands something to do that isn't illegal.
if clue('part4')
 nyx.n: Part Four. "Three thousand and eleven of you." I did the maths. I'm one of the three thousand and eleven.
elif f('nyx_knows')
 nyx.n: That box of hers. Everybody's worst night, you said. I've been trying to remember if I ever sat in that booth. That's a lie. I remember exactly.
else
 nyx.n: That booth downstairs with the moth on it. I sat in it once. I've had it in my head all week and I don't like it in there.
 ~ You tell her there's a tape. You'd want to know. She takes the cigarette out of her mouth and looks at the end of it as if it had gone out.
? "What did you tell it?"
 [fx nyx:3]
 nyx.o: Straight in. No foreplay. All right.
? Sit next to her and wait
 [fx nyx:6]
 ~ She shifts her boots along the seat to make room. You count two buses before she says anything.
nyx.n: I was sixteen. I did a house on our estate. Some old boy's telly and his wife's jewellery. I was good even then. My brother Jamie was nineteen and he had a record, and I'd borrowed his trainers.
nyx.d: They got a print. His trainers, my feet. He did eighteen months. He never said it was me. Not to the police, not to Mum, not to me. He came out and he bought me a pint and never mentioned it.
nyx.n: I told the Moth in 2019. I'd never told anyone. I've never even told Jamie I know he knows.
nyx.n: So that's what's in the box about me. On Sunday it goes out with my name on it, and Jamie reads it on his phone at work. He works at a garden centre. He's happy.
? "I won't let that happen."
 [fx nyx:8]
 nyx.a: Don't promise me things. People promise me things. It's my least favourite.
 nyx.n: ...but if you're going to, mean it.
? "Maybe he'd want to know you told someone."
 [fx nyx:5]
 nyx.s: Huh. I hadn't thought of it like that. That's horrible. I hate that you might be right.
if f('nyx_knows')
 nyx.n: For what it's worth. Thursday night, Tilly's drawer. I did the job. I just delivered it to you.
* She's never once told you she likes you. She's told you the worst thing she's ever done instead, which on reflection might be the same thing, in her language.
[sum On the roof terrace, Nyx told you she's one of the three thousand and eleven: a break-in at sixteen, and the eighteen months her brother did for it without a word.]
`;
SC.nyx4=`
[bg soc]
[meet priya]
~ The Blue Team SOC: a wall of dashboards, three people in headphones, and Priya at the main desk with her arms folded, looking at Nyx like Nyx has walked mud across her carpet.
priya.n: You brought a red teamer into my SOC.
nyx.h: Hello, blue team. Love what you've done with the place. Very defensive.
priya.a: Don't touch anything. Don't plug anything in. Don't look at my screens.
nyx.o: I've already looked at your screens. You've got a rogue access point on the fourth floor of the con and you're pretending it's a printer.
priya.s: ...It is a printer. It's a printer that's also an access point.
~ It takes twenty minutes of this before either of them says anything useful. Then Nyx puts her phone face up on the desk, and Priya leans in despite herself.
nyx.n: The broker who hired me. I want to know who he is. Three apps, all self-deleting. Payment on a prepaid card.
priya.n: Prepaid cards have to be bought somewhere. Bought with something.
[game pipe n=3 title="Follow the money" who=priya mult=2]
~ Priya finds it. She finds it the way she finds everything: slowly, then all at once. The prepaid card was bought at the Con Store on Monday with a corporate expense card, and the expense card belongs to the CTRL+ALT+CON operations budget.
[clue broker]
priya.d: Con Ops. Somebody in Con Ops hired a burglar with the con's own money.
nyx.a: I'm not a burglar. I'm a security consultant.
priya.n: You're a burglar.
nyx.h: I'm a burglar.
~ For one second they both grin at each other, red and blue, and you get the feeling you've just seen the start of something, though not the something either of them would admit to.
[sum Nyx and Priya, red team and blue, followed the broker's money together: the prepaid card was bought on a Con Ops expense account.]
`;
SC.nyx5=`
[bg roof]
~ The roof terrace again, late, the city all lit up below like something spilled. Nyx is waiting with two lime and sodas and her jacket round her shoulders instead of on.
nyx.n: Owen Pryce sleeps in 1308. He takes a sleeping pill at one in the morning. He puts his badge on the bedside table next to a photo of his mum. I know because I've been in there. Twice. For fun.
nyx.n: Saturday. Late. I can have it in your hand by three. One more key, and he's got one fewer.
? "Do it."
 [fx nyx:6]
 [flag nyx_lift]
 nyx.h: Good. I love it when people say yes. Nobody ever just says yes.
? "Too dangerous. Not for this."
 [fx nyx:3]
 nyx.o: Everything's too dangerous. That's the fun part. Fine. Your call. It's always your call, that's what I like about you.
nyx.n: There's another thing. Not a job.
~ She takes something out of her jacket. A key. An ordinary flat key on a ring with a little enamel padlock on it.
nyx.n: My flat. Nobody's ever had one. Not Jamie. Not anyone. I change the locks every six months, for fun.
nyx.d: I'm not going to change them this time. That's all. That's the whole speech. I practised a longer one and it was worse.
? Take the key
 [fx nyx:10]
 ~ You take it. It's warm from her pocket.
 nyx.h: Don't lose it. If you lose it I'll have to break in. Into my own flat. Again.
? Kiss her
 [fx nyx:12]
 ~ She kisses you back slowly, with one hand flat on your chest, and when she stops she's grinning, which you didn't expect from Nyx.
[flag nyx_ready]
[sum On the roof terrace, Nyx offered to lift the badge Owen sleeps next to, and gave you the only key to her flat.]
`;
