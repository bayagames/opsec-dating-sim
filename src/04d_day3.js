/* ============ DAY 3, WEDNESDAY ============
   Ellie and the envelope. Pam's memorial in Hall A, interrupted at noon by Part One. The afternoon depends on who
   you told (Hart, Marge, Wren, nobody). Noor and the will. The roof at night: Mira. ⚑ B: help her, give her up, walk away. */
SC.d3_ellie=`
[bg lobby]
~ Ellie's in the lobby with a tote bag and a cake tin, standing in the middle of all that marble like somebody who's been dropped off at the wrong school.
ellie.d: It was on the news. Her name. They said "a woman, 54, attending a technology event". Like that's all she was.
~ She doesn't hug you so much as walk into you and stay there.
ellie.n: I got the first train. I left Mr Demir's nephew in charge of the till. He's fifteen. Everything's going to be free by lunch.
? "I'm glad you came."
 [fx ellie:6]
 ellie.h: Are you? Good. I didn't know if I was being weird. I was being a bit weird. I cried on the train next to a man eating a pasty.
? "You didn't have to come."
 [fx ellie:2]
 ellie.o: She stopped coming in. You know what she said. I brought it.
~ She takes the cream envelope out of the cake tin, where she's put it under a layer of cinnamon knots so that nobody on the train would think to steal it.
ellie.n: "For upstairs. If I ever stop coming in." She's stopped coming in. So.
~ Inside: two sheets. A letter in blue ink. And a map, hand-drawn, of somewhere underground.
~ "Dear upstairs. If Ellie's given you this, I've stopped coming in. I'm sorry. She makes the best tea in the city and I never once told her so. Tell her for me."
~ "The box is under the Halcyon, in the room where we started. They bricked it up in 2010 and made a poor job of it, because I paid the builder to. There are two ways in: a door behind the boilers in the plant room, and the old cellar steps in the garden. Fern has the key to the steps. She doesn't know what it's for."
~ "Four keys. Not three. Three is a committee. Four is a decision. Don't let anyone make you hold it alone. P."
[flag map]
~ The map is the hotel's basement, in careful pencil, with an X in a room that isn't on any floor plan you've seen. Written in the room: UNDERCROFT. And in tiny writing under that: where we started.
ellie.n: Is it bad? Your face is doing the thing.
? Read her the line about the tea
 [fx ellie:8]
 ~ You read it. Ellie puts both hands over her mouth and laughs and cries at the same time, which you didn't know people actually did outside of films.
 ellie.d: She never said. Three years. She never even said "nice tea".
 ellie.h: Oh, she's so annoying. I'm going to miss her so much.
? "It's a map. I'll explain later. Not here."
 [fx ellie:3 skill:1]
 ellie.n: Not here. Okay. I can do not here. I'm good at not here. Ask anyone who's ever asked me how I am.
ellie.n: I've got to go back tonight. Somebody has to make tomorrow's bread, and it isn't Mr Demir's nephew.
ellie.n: But I'm here till the last train. If you want me.
[sum Ellie came up on the first train with Pam's envelope: a letter, and a map of a room under the Halcyon that isn't on any plan. The Undercroft: "where we started". Fern has the key to the garden steps. "Four keys. Not three."]
`;
SC.d3_memorial=`
[bg stage]
[hide]
[cut hallA_crane marge]
~ Hall A at noon. They've put her photo on the big wall: Pam at some con years ago, laughing, a mug in each hand, too much of her own face on show to be anybody's idea of a good picture. She'd have hated it. That's probably why someone chose it.
~ Four thousand people, and it's the quietest you've heard the building.
marge.n: I've known Pam Teague since before most of you were born. She came to the first one of these with a carrier bag full of cables and a flask. She came to every one since.
marge.d: She'd been unwell. She hadn't told many of us. She...
~ The wall flickers. Pam's photo blinks and goes, and in its place a single line in white on black: TELL THE MOTH · PART ONE OF FIVE.
~ The clock in the corner of the screen says 12:00:00.
moth: Hello, all. It's Pam. If you're hearing this in Hall A, I'm sorry for the shock. If you're hearing it on your phone, I'm sorry for that as well.
~ Four thousand phones light up at once. The same voice comes out of all of them, a half-second behind, like an echo in a cathedral.
moth: This is the first of five. I'll be quick. I've had twenty years to make it short.
moth: In May two thousand and six, forty of us met in a basement under the Halcyon Hotel. We called it a con, as though we were in on something. Five of us organised it. I'll call them M, O, V, L and P. P is me.
moth: On the last night we played a game. You had to find out something true about somebody else in that room and put it on the projector. We called it Own the Room. We thought we were very clever.
moth: There was a girl there. Nineteen. She played the violin. At one in the morning she went up onto the roof of this hotel, and she didn't come down. You were told she'd gone up for some air.
moth: Tomorrow I'll tell you why she went up.
~ Then the hall goes black. Not the screen. Everything. The house lights, the stage, the exit signs for a heartbeat before the emergency lights come up green and weak.
~ Somewhere at the back, a man's voice on a radio, very loud in the dark: "...I said all of it, cut all of it..."
[clue part1]
~ Phones stay lit in the dark like a field of candles. On every one of them, the same address: tellthemoth.net. A countdown. 4 days, 3 hours, 59 minutes.
~ On the stage, Marge hasn't moved. She's holding the lectern with both hands, the way she held the police tape.
if met('tilly')
 ~ In the third row, Tilly is on her feet. She's looking at the stage as if she's eighteen and it's 2006 and she's just understood something. Then she's pushing her way out along the row.
if met('wren')
 ~ Down by the barrier, a red hoodie. Wren isn't looking at the screen. She's looking along the front row, face by face, and her lips are moving, like she's counting.
~ In the front row, Victor Hale is completely still. His phone is in his hand and he isn't looking at it.
[cut off]
[sum At Pam's memorial in Hall A, at noon exactly, the screens played Part One of five, in Pam's voice: forty people in a basement in 2006, a game called Own the Room, a nineteen-year-old who went up to the roof and didn't come down. Somebody cut the power. It's online anyway, with a countdown to Sunday.]
`;
SC.d3_hart=`
[bg meeting]
~ Meeting Room 2: a long table, a jug of water, a flipchart someone has drawn a duck on. DS Hart, with a fresh coffee he's already given up on.
~ And Owen Pryce, in a grey jumper, sitting at the end of the table with a notebook open.
"DS Hart": Mr Pryce is here at the con's request. Liaison. Is that all right?
owen.h: Just to help. Make sure the con's doing everything it should. I'll be quiet as a mouse.
? "No. I'd like to talk to you on your own."
 [fx skill:3]
 [flag owen_out]
 "DS Hart": Fair enough. Mr Pryce?
 owen.n: Of course. Of course! Completely understand. Room's all yours.
 ~ He goes. He leaves the notebook on the table, open, and then comes back for it, smiling, before the door's shut.
? "That's fine."
 [fx exp:6]
 [flag owen_knows]
 ~ Owen writes the date at the top of a clean page and underlines it twice.
~ You tell Hart about the booth. The phone ringing at midnight. "I didn't fall."
"DS Hart": I went and picked up that phone this morning. Dial tone. There's a box in the wall behind it with a battery and a little computer that's been wiped clean. Somebody got there before me. Or she set it to do that.
"DS Hart": Here's what I'll tell you, because you came to me. The note in her pocket says one line: "I'm sorry. I should have said it years ago." The paper's torn across the top. It's the bottom of a longer page.
[clue note]
"DS Hart": And there's a booking in her handbag for a hospice bed in July. And her phone's gone. Her daughter says she never went anywhere without it.
[clue hospice]
"DS Hart": Officially it's a sad thing that happened to a sick woman. Unofficially I've got a lot of things that don't sit right, and a superintendent who'd like it to be a sad thing by Friday.
"DS Hart": Keep your head down. If anyone at this con asks you for anything, you tell me.
[sum You gave DS Hart your statement. The "suicide note" is the torn bottom of a longer page. Pam had a hospice bed booked for July. Her phone is missing.]
`;
SC.d3_marge=`
[bg conops]
~ Con Ops on Level 2: radios charging in a row, a wall of rotas, a kettle that's been on all week, and Marge in the middle of it at a desk covered in other people's problems.
marge.n: There you are. Sit down, pet. Owen, the door.
~ Owen shuts it. He's in a grey jumper today. He smiles at you with his whole face, which is more face than the moment needs.
owen.h: Sorry. Sorry, everybody's been through the wringer. Marge says Pam left you a message. Must have been a shock. Was it a shock?
? Tell him what it said
 [fx exp:8]
 [flag owen_knows]
 ~ You tell him. "I didn't fall." Owen nods all the way through, as though he's agreeing with something.
 owen.n: She wasn't well, you know. In herself. In her head, toward the end. I loved her. We all did. But she wasn't well.
? "It was private. She left it for me."
 [fx skill:2]
 owen.n: Course. Course it was. Private. Good.
 * He writes the word "private" on his notebook, and you watch him do it.
marge.n: I want you on the team this week. Volunteer. Proper lanyard, staff doors, the lot. I want you where I can see you, and I want you safe.
~ She hangs a red STAFF lanyard round your neck with both hands, like a medal.
[flag keycard]
[flag owen_knows]
marge.n: Whatever she told you. Whatever's on that website. She was poorly, and she was sad for a long time, and sad people say things. You understand me?
? "Marge. What happened in 2006?"
 marge.d: We were young. I wasn't young. I should have been the grown-up. That's all I'll say about 2006 in this room.
 ~ Owen goes and puts the kettle on, although it's already on.
? "I understand."
 [fx clout:3]
 marge.h: Good. Good. You're a sensible one. She always did pick the sensible ones.
if f('gave_marge')
 ~ On Marge's lanyard, two black moths now, side by side, both turned to face her chest.
[sum Marge put a red STAFF lanyard round your neck: staff doors, and somewhere she can see you. Owen Pryce knows what Pam's message said, or wants to.]
`;
SC.d3_wren=`
[bg pool]
~ The pool's closed: a chain across the door, a sign that says MAINTENANCE in Wren's handwriting. Wren is sitting on the lifeguard chair with a laptop on her knees and four hotel keycards fanned out like a poker hand.
wren.n: Don't say it. I know. I've been up all night. I've also been busy.
wren.n: Housekeeping keeps a master key in the linen room on thirteen and nobody signs it out. I've known that for two years. I just never had a good enough reason. Now I do.
~ A list on hotel notepaper. Owen Pryce, 1308. Marge, 1302. Victor Hale, Suite 1313. L. Ashworth, 1306, arriving Thursday.
wren.n: I've done Owen's room. Nothing. Clean. A suit bag and seven identical grey jumpers.
wren.o: He's worn the same brown cardigan every day for two years. I've seen him in it four hundred times. Today he's in a grey jumper. Tell me that's nothing.
* It isn't nothing. It isn't proof.
wren.n: Tonight I'm doing Victor's. Thirteen-thirteen. You coming?
? Talk her out of it. "If they catch you, you're no use to Nell."
 [fx wren:6]
 [flag wren_calm1]
 wren.a: Don't do that. Don't use her name to make me be sensible.
 ~ She doesn't say anything. The fan in the laptop spins up and down. Then she shuts it.
 wren.d: Fine. Fine. Not tonight. You're annoying, you know that? Nell would have liked you.
? "I'm coming."
 [fx wren:8 exp:6]
 [flag wren_suite]
 ~ At two in the morning the 13th floor is a long carpet and a lot of silence. Wren's master key opens 1313 on the second try.
 [call riskRoll(2,'Krall\\'s voice in the corridor, close: "Who\\'s in there?" You\\'re out through the connecting door with your heart in your mouth and the carpet burning under your socks.')]
 ~ A suite the size of your flat. On the desk, a laptop with a sticker of a moth on the lid, plugged into a grey forensics box with BASTION stencilled on the side.
 [clue laptop]
 wren.d: That's hers. That's her laptop. In his room.
? Let her go on her own
 [fx wren:-4]
 [flag wren_alone]
 wren.o: Fine. I'm used to it.
 ~ At three in the morning your phone buzzes: "Got caught by a man with a scar. Suspended. Don't. I'm fine. I'm not fine. W."
 [flag wren_suspended]
[sum Wren has the founders' room numbers and a housekeeping master key. Owen has stopped wearing his brown cardigan.]
`;
SC.d3_tail=`
[hide]
~ It takes you until the Ring to notice. A woman in a black leather jacket, a hot pink streak through dark hair, who stops at the noticeboard when you stop at the noticeboard and walks when you walk.
~ She's good. She's very good. She's in every reflection you look for her in.
? Turn round and walk straight up to her
 [fx skill:2]
 [meet nyx]
 nyx.h: Oh, well done. Most people take an hour. You took twenty minutes. I'm almost insulted.
 nyx.n: Nyx. I pick locks. I was admiring your badge. The black one. Where'd you get it?
 ? "A friend."
  nyx.o: Lucky you. Lot of people would like a friend like that this week.
 ? "Why do you want to know?"
  nyx.n: Professional interest. I'm a collector.
 * She smiles. It doesn't go anywhere near her eyes, which are on your chest.
 [flag nyx_seen]
? Lose her: through the food court, out by the kitchens
 [game timing kind=pins n=3 title="Lose the tail"]
 [fx skill:3 foot:-1]
 ~ Out through the food court, through a door that says STAFF, round a trolley of trays and out by the bins. When you look back she isn't there. When you get to your room, a business card has been slid under the door. On it, a lock, drawn in pen, and: "Nicely done. N."
 [flag nyx_seen]
? Let her follow. See where it goes
 [fx exp:8]
 ~ She follows you all afternoon. At four she peels off at the Lockpick Village and sits down at a bench of practice locks as though she's been there all along.
 [flag nyx_seen]
* Somebody's interested in who has a black moth badge. Pam said: if anyone asks.
[sum Someone followed you all afternoon: a woman in a leather jacket with a pink streak in her hair, very interested in your black badge.]
`;
SC.d3_noor=`
[bg library]
~ The hotel library on the mezzanine: green lamps, leather chairs, a terminal nobody uses and a lot of books nobody reads. A woman in a jade headscarf and a dark blazer is sitting with a laptop and a box file, and stands up when you come in.
noor.n: Noor Haddad. I'm a solicitor. I was Pam Teague's solicitor. Thank you for coming. Please sit.
[meet noor]
noor.n: I'll be direct, because I've had a very long two days. Pam made a will in March. Most of it is ordinary. Her flat, her savings, her books, to her daughter, Mira, who I have been trying to reach since Tuesday morning.
[clue will]
noor.n: One clause is not ordinary. "My digital estate, meaning all my devices, accounts and data, wherever they are held, I leave to the holder of my moth badge, whom I appoint my digital executor."
~ She looks at your chest.
noor.h: Which, I'm told, is you.
? "What does that mean?"
 noor.n: It means that whatever Pam kept, wherever she kept it, you have the legal right to deal with it. Nobody else does. Not the police without a warrant, not the con, and not, for example, a company that rang me at seven this morning claiming to act "for the family".
 noor.o: The family is one daughter who hasn't spoken to her mother in twelve years. I don't think she hired Lumen's lawyers.
? "I didn't ask for this."
 noor.n: Very few executors do. It isn't a prize. It's a job. You read everything, and then you do what the person would have wanted, which is never quite what they wrote down.
noor.n: She also left me a sealed letter "for the executor, to be opened on Saturday". I'll give it to you then. She was very particular about Saturday.
noor.n: If anyone tries to take anything from you that was hers, you call me. Here. That's my mobile. I answer it.
[sum Noor Haddad, Pam's solicitor: Pam's will leaves everything to her daughter, Mira, except her "digital estate", which goes to whoever holds her moth badge. You. Lumen's lawyers have already rung, "for the family".]
`;
SC.d3_roof=`
[bg plantdeck]
[cut pan plantdeck]
~ Up the housekeeping stairs on thirteen, through a door somebody's wedged open with a folded towel. The plant deck: gravel, humming steel boxes, a low wall on three sides. On the fourth side there's no wall. Just the edge, and the dark, and thirteen floors.
~ Somebody's on top of an air-con unit near that side, knees up, arms round them. Silver hair, very long, lifting in the wind.
[cut off]
mira.n: If you've come to tell me to come away from the edge, I'm nowhere near it. If you've come to look at where she went over, it's there. The gravel's different. They've raked it.
[meet mira]
? "I'm sorry. Did you know her?"
 mira.a: Did I know her.
 ~ She laughs, without any of the laugh in it.
? Sit down on the unit next to her
 [fx mira:6]
 ~ She shifts up an inch to make room. It's not an invitation. It's not not one.
? "You're Mira."
 [fx mira:4 skill:2]
 mira.s: Who told you that? Noor. Of course it was Noor.
mira.n: She was my mother. I hadn't spoken to her for twelve years. She wrote to me three weeks ago and said "come on Sunday, I'm going to put it right." I got on a train. I got here. I thought, tomorrow, I'll find her tomorrow. Tomorrow I'll be brave.
mira.d: And then she did this. Or somebody did. And now I'll never know which version of her I'd have got.
mira.n: Do you know what she did? What she really did? She sat in a cupboard and she recorded people. Every one of them. I found the tapes under her bed when I was eighteen. Four hundred tapes, then. I listened to all of them in one summer.
mira.a: Everyone at this con thinks the Moth is a priest. My mother was a microphone.
~ She turns her head and looks at you properly for the first time. Her eyes are grey and very tired.
mira.n: You've got her badge. And you've got something else, because you keep touching your pocket like it's going to bite you. A map.
mira.n: It's under here somewhere, isn't it. "Where we started." She used to say it at Christmas. "Where we started", and then she'd go quiet.
mira.n: Help me find it. Tomorrow night. Late. I'm the only family she's got left, and I want to see what she was before somebody else decides for me.
? "Tomorrow night. I'll meet you." || ⚑ Changes the week
 [flag mira_yes]
 [fx mira:10]
 mira.h: Plant room. Hotel basement. Half past midnight. Wear something dark. Don't tell Noor.
? Say yes. Then go down and tell DS Hart she was on the roof || ⚑ Changes the week
 [flag mira_hart]
 [fx skill:2]
 mira.h: Plant room. Half past midnight, tomorrow.
 ~ Downstairs, you ring the number on the card. Hart listens, and sighs, and says, "The daughter. On the roof. Right." Then: "Did you know she checked in on Monday? Not Tuesday. Monday. Room 1322."
 * Monday. She was in the building the night her mother died.
 [clue miraname]
? "I can't. I'm sorry." || ⚑ Changes the week
 [flag mira_no]
 mira.o: No. Course not. Nobody ever can. That's the family business.
~ Below, the city goes on doing what it does at night: lit windows, a night bus, a siren a long way off going somewhere that isn't here.
[sum On the roof, where Pam went over, you met Mira: Pam's daughter. Twelve years without a word, then a letter, "come on Sunday". At eighteen she found her mother's tapes and listened to every one.]
`;
