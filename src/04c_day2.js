/* ============ DAY 2, TUESDAY: Misadventure ============
   Sirens in the garden; Fern; DS Hart; Marge. A note under your door: Wren, at the pool. Tilly sees your badge.
   Victor's tribute in the Lumen Lounge. Midnight at the booth: Pam's first message. ⚑ A: who do you tell? */
SC.d2_wake=`
[bg hotel]
[hide]
~ 06:20. Sirens. Not passing: arriving. They stop somewhere below your window and keep going, the blue coming up the wall of the room in slow sweeps.
~ Your phone has forty-one notifications. The con's chat: "ambulance in the hotel garden??" "someone fell" "is it a speaker" "don't post photos ffs".
* Don't go up on the roof.
~ You're dressed and in the lift before you've decided anything.
`;
SC.d2_sirens=`
[bg garden]
[cut pan garden]
~ The Halcyon Garden, behind the lobby, under the hotel's north-east wall. Blue and white tape round a flowerbed. A white tent over the hydrangeas. Two police cars parked on the lawn, which nobody is going to forgive.
~ A woman in a gardener's apron is sitting on an upturned terracotta pot by the tool shed, mud to the knees, a hose still running at her feet. Nobody has turned it off.
[cut off]
? Turn off the hose
 [fx fern:6]
 ~ You find the tap. The water stops. She looks up at you as though you've done something enormous.
? Go to the tape
 ~ The tent. A shoe on the grass outside it: a sensible brown lace-up, the kind nobody your age buys.
fern.n: I come out at five. To water before the guests are up. Every day.
[meet fern]
fern.d: She was in the hydrangeas. On her side, like she'd lain down for a minute. Her glasses were on the path. I picked them up. I shouldn't have picked them up. I just didn't want anyone to step on them.
~ Fern. The name's stitched on the apron. She's holding her own hands as if they belong to someone else.
? "Who was it?"
 fern.n: The lady with the moth. She came up every year to see the bees. She knew all their names. I'd made the names up and she learned them anyway.
? Sit down next to her on the edge of the bed
 [fx fern:5]
 ~ You sit. She doesn't say anything else for a while. Neither do you. A blackbird goes on with its morning as if nothing has happened, because for the blackbird nothing has.
* Pam. The brown shoe is Pam's.
~ By the tent, a man in a raincoat with a cup of coffee he's stopped drinking is talking to Marge. Marge is in yesterday's hoodie. She's holding onto the tape with both hands.
"DS Hart": ...from the roof, as far as we can tell. The plant deck. There's no railing on that side, there never has been. And there was a note in her pocket.
marge.d: She wasn't well. She told me last night. She wasn't well.
"DS Hart": So we understand. I'm sorry.
~ Owen Pryce arrives at a jog, in the same brown cardigan as last night, and stops dead at the tape. He doesn't go any closer. He puts his hands in his pockets and takes them straight out again.
owen.d: Oh, God. Oh, Pam. Oh, God.
marge.n: Owen. Get the volunteers. Nobody posts anything. Nobody films anything. Tell them it's a medical thing. Tell them we'll say something at ten.
? Tell DS Hart you were with Pam last night
 [fx exp:6 skill:2]
 [flag told_hart]
 ~ He writes your name in a notebook and your room number under it, and looks at you a beat longer than he looks at anything else.
 "DS Hart": Thank you. People don't usually come over. They usually go back to bed. We'll be in touch.
 * Across the tape, Owen is looking at you too.
? Say nothing. Not here, not yet
 [fx skill:1]
 * She said midnight. Tomorrow at midnight. She can't have meant tonight. She can't have meant this.
[unlock clues]
[sum Pam was found at five in the hotel garden by Fern, the gardener. She'd fallen from the plant deck on the roof. The police say she was unwell, and there was a note in her pocket.]
`;
SC.d2_note=`
[bg hotel]
[hide]
~ There's a note under your door when you get back. Biro on a hotel notepad, the letters pressed so hard they've come through the page.
~ "You were the last person she sat with. I've watched the bar camera. Pool, midday. I'm the one with the whistle. W."
~ Under it, a phone number. Under that, underlined twice: "Come alone. I'm not joking. I don't joke. (I do joke. Not about this.)"
`;
SC.d2_wren=`
[bg pool]
~ The Halcyon's pool is on Level 2: blue light, wet tiles, a glass wall looking over the garden. Down there, the white tent is still up.
~ The lifeguard's chair is empty. The lifeguard is standing at the glass with her arms folded and a whistle round her neck. Red hoodie, fair hair cut short and badly, freckles. Twenty-five, maybe.
wren.n: You came. Good. Sit. Don't go near the deep end, I've just mopped.
[meet wren]
wren.n: Wren Calloway. Lifeguard. Also I host a true-crime podcast called The Shallow End, which has forty-one listeners, one of whom is my nan, so let's say forty.
wren.n: You sat with her for forty-three minutes last night. She bought you tea. She put something on the table and you took it. Then she went to dinner, and at one-twelve she was dead.
? "You watched me on the bar camera?"
 wren.o: Gary on hotel security owes me for not reporting him asleep in the pool hut. Twice. I've seen everything that camera's seen since Sunday.
? "Who are you?"
 wren.n: Somebody who's been waiting twenty years for one of them to fall off that roof. Just not her. I wanted it to be one of the others.
? "I didn't do anything to her."
 wren.h: I know. You'd have to be a genius to fake that face you made when she touched your head. You're not a genius. No offence.
wren.n: Here's the thing nobody's going to tell you. Twenty years ago this week, at the very first one of these, a girl went off that roof. Same deck. Same side. No railing then either. Nineteen. They said she was drunk. They said she went up for some air.
~ She slides her phone across the wet bench. A photograph: a girl on the steps of Central Station with a violin case and a truly terrible fringe, laughing at whoever's holding the camera.
wren.n: Nell. My sister. I was five. I don't remember her face. I remember that.
[clue wrenphoto]
wren.a: And now the moth lady. Same roof. Same week. Same story about being ill and leaving a note. You think that's a coincidence? I don't believe in coincidences. I have a podcast.
? Tell her what Pam told you
 [fx wren:8 exp:3]
 [flag told_wren_bar]
 ~ Not all of it. That Pam was the Moth. That something happened at the first con. That it was going out on Sunday. Wren doesn't interrupt once, which you'll learn later is the most unusual thing she ever does.
 wren.d: Sunday. She was going to say it on Sunday.
 wren.n: Then somebody made sure she didn't.
? "She told me to keep it to myself."
 [fx wren:2]
 wren.o: Course she did. Fine. Keep it. I'll find out. I always find out. It just takes me longer and I'm ruder about it.
? "Tell me about Nell."
 [fx wren:6]
 wren.n: She played the violin at the station for money and spent all the money on more violin strings. She let me sleep in her bed when there was thunder. She was nineteen. That's the whole list. Twenty years and that's the whole list.
wren.n: Got a weird parcel two weeks ago, as well. No return address. I'll tell you about that when I decide whether I like you.
~ Someone cannonballs into the shallow end. Wren blows the whistle without looking.
wren.n: I'm here every day till four and then I'm everywhere. Text the number. Don't tell anyone in a cardigan.
[sum Wren Calloway, the hotel lifeguard, found you: she'd watched you with Pam on the bar camera. Her sister Nell, nineteen, fell from the same roof at the first con, twenty years ago this week.]
`;
SC.d2_badge=`
[bg badgelab]
~ The Badge Lab, on the Foyer's top floor: long benches, soldering irons in their stands, a microscope with a queue, and four thousand blue LEDs reflected in the windows.
~ At the end bench, a short woman with seafoam braids and goggles pushed up on her head is sitting very still in front of an iron that's been left on. The tip has gone black.
"Volunteer": That's Tilly. She made all of them. Every badge. She's been sat like that since nine. Pam was... Pam taught her. Years ago.
~ Tilly looks up as you go past, at your chest, at the black badge clipped next to your con one, and her face goes white.
tilly.s: Where did you get that?
[meet tilly]
? "Pam gave it to me. Last night."
 tilly.d: Last night. She gave it to you last night.
? "It's mine."
 tilly.a: It's not. I made it. I made seven of them. Look. Look at the back.
~ She turns it over. In the solder mask, tiny: tm.
tilly.n: Tilly Marsh. That's me. She asked me in March. Seven boards, black, a white moth, a secure element on each, she wanted the expensive ones. She wouldn't tell me what for. She said "for the people who were there."
[clue seven]
tilly.d: I asked where. She said "you know where, Tils." And I did. And I didn't say anything else, because I never do.
~ She takes something out of the front of her dungarees: a black board, a white moth. The same.
tilly.n: She gave me one. In April. She said I'd know what to do with it on Sunday. I don't. I don't know what to do with it.
[call knowKey('pam','tilly')]
? "Where was 'there', Tilly?"
 tilly.n: The first one. In the basement. I was eighteen. I'm not... I can't, not today. Ask me something else.
 [flag asked_tilly_there]
? "Did she tell you what's happening on Sunday?"
 tilly.n: No. She said I'd want to be sitting down. She said, "You'll want to be sitting down, Tils, but you won't be."
? Turn her iron off
 [fx tilly:6]
 ~ You reach over and click the switch. The tip ticks as it cools. She looks at it, and then at you.
 tilly.h: Thanks. I'd have burned the building down. Pam would have killed me.
 tilly.d: Pam would have...
 ~ She stops.
tilly.n: Keep it on you. That's what she said to me. Keep it on you. If someone asks for it...
> That's how you'll know.
tilly.s: She said that to you as well.
[sum In the Badge Lab, Tilly Marsh, who designed every badge at the con, recognised yours: she made seven of them for Pam in March, "for the people who were there". She has one. She was at the first con. She was eighteen.]
`;
SC.d2_tribute=`
[bg lumenlounge]
[cut pan lumenlounge]
~ The Lumen Lounge on the hotel mezzanine: dark blue velvet, low brass lamps, the Lumen logo glowing on the wall behind the bar like a moon that's been given a budget.
~ It was supposed to be a sponsor reception. Someone has put a framed photograph of Pam on an easel by the piano and a vase of white roses in front of it, and now it's something else.
~ At the piano a woman in a long black dress is singing an old song, slowly, in a voice like something poured. She watches the room while she sings. She watches you come in.
[cut off]
[meet vesper]
~ Near the photograph, a tall blonde woman in a steel-blue suit is murmuring into her phone. "...a private, tragic loss to our whole community, not 'death', 'loss'... no, Marge doesn't want the word 'roof' anywhere..."
[meet delphine]
~ Victor Hale taps a glass. He doesn't need to. The room was waiting for him.
victor.n: I've known Pam Teague for twenty years. She was the conscience of this community. She was the one who told us when we were being idiots, which was often, and she was usually right, which was annoying.
victor.n: She'd been unwell. Some of us knew. She bore it like she bore everything: quietly, and with a cup of tea that had gone cold. To Pam.
~ Two hundred glasses go up. Owen's glass goes up a second late and comes down a second early. He doesn't drink from it.
~ Then Victor is at your elbow, with that smile that arrives before the rest of him.
victor.n: You were the last person she had a drink with. I saw you at the bar. I'm sorry. That's a hell of a first night.
victor.n: Victor. I'd say call me Victor but you were going to anyway.
~ His eyes go down to your chest. To the black badge with the white moth.
victor.n: Oh. She gave you one of those, did she. May I?
~ He holds his hand out, palm up. A nice, warm, reasonable hand.
* If anyone asks you for it, that's how you'll know.
? Keep your hand over it. "I'd rather not, if that's all right."
 [fx skill:3]
 [flag refused_victor]
 victor.h: Of course. Of course. Sentimental value. Pam would've approved. She always did like a person who says no.
 * His hand stays out a moment too long before it goes back in his pocket.
? Let him hold it
 [fx clout:2 exp:4]
 [flag victor_held]
 ~ He turns it over. He looks at the chip for a long time. He reads the tm on the back as though he's memorising it. Then he hands it back, warm from his hand.
 victor.n: Beautiful work. Tilly Marsh. She always did beautiful work. Look after it.
? "Why? Have you got one?"
 [fx skill:2]
 victor.o: You're quick. She'd have liked that. I might have one. Somewhere. In a drawer. Pam gave out a lot of things.
 [call knowKey('victor')]
victor.n: If there's anything you need while you're here, anything at all, you ask for me. I mean that.
~ He moves on. He touches three shoulders on the way to the door and remembers the name of every person he touches.
~ At the piano, the singer has finished her song. She's looking at you over the lid, with an expression you can't read and aren't sure you're meant to.
[sum At the Lumen Lounge, Victor Hale gave a tribute to Pam: "unwell". Then he asked to hold your moth badge.]
`;
SC.d2_booth=`
[bg con]
[hide]
~ Midnight. The Ring is nearly empty: a cleaner, a couple asleep against each other on a bench, the courtyard dark beyond the glass.
~ The booth is on the south side, against the wall. A box of dark wood the size of an old phone box, a velvet curtain, a little brass sign: TELL THE MOTH. Someone has started a pile of flowers in front of it. Garage carnations. A paper moth. A candle in a jar, guttering.
~ Inside: a stool, and on a shelf a telephone, cream and heavy, from about 1975. The wallpaper is printed with moths. It smells of old wood and other people's breath.
~ At 00:00 on your phone, the telephone rings.
* It can't. It's not plugged into anything you can see.
~ It rings four times. On the fifth you pick it up.
[call S.calls[1]=1]
~ A click. The hiss of tape. Then her voice, very close, as though she's leaning on the other side of the wall.
moth: If you're hearing this, it's midnight on Tuesday and I didn't come. Which means I can't. So I didn't fall, love. Whatever they've told you. Whatever there's a note saying. I didn't fall.
moth: I've known for a while someone might try to stop Sunday. I've told them tonight, at dinner. So if anything's happened to me, it happened because of what I told them.
[clue ididnt]
moth: Here's the rest. There are seven badges. One for each of us who stood on that stair twenty years ago. And one for her sister, because she's got more right than any of us.
[clue onefor]
moth: Any four make a key. The key opens the box. The box is where we started. Ellie has a map.
moth: From Wednesday, at noon, the box will start telling everyone what we did. A part a day. Initials only. On Sunday at four it says the names.
moth: And then it says everything else.
~ A pause. On the tape, she breathes out, and you hear a teacup touch a saucer.
moth: Everything else is everyone. Everything anybody ever told the Moth. I recorded it, love. All of it. Nineteen years. I'm sorry. I'm so sorry. I thought if I knew everything, nobody would ever fall again.
moth: I couldn't decide what to do with it. That's why you've got my key. Find three more. Decide better than I did.
moth: Oh, and. I like old phones. I've left a few more messages. Pick up the old ones.
~ Click. Dial tone. You stand in the booth with the receiver against your ear long after there's nothing in it.
[unlock keys]
[call knowKey('pam')]
* Seven badges. You have one. Tilly has one. Linda has one, in a drawer at Brindle. Somebody's sister has one.
* Somebody made sure Pam didn't get to Sunday. And now you're the only person who knows she said so.
~ Who do you tell?
? Call DS Hart. Now. He left a card in the garden || ⚑ Changes the week
 [flag path_police]
 [fx skill:3]
 ~ He answers on the ninth ring and sounds as if he's been asleep in a chair.
 "DS Hart": You're telling me a recording in a phone box says she was murdered.
 > I'm telling you she knew someone might.
 "DS Hart": Right. Right. Statement. Tomorrow, three o'clock, the hotel meeting rooms. Don't tell anyone else. I mean it. Especially not anyone with a con lanyard.
 * He sounds like a man who'd like to believe you and can see his whole week getting longer if he does.
? Find Marge. It's her con. She'll know what to do || ⚑ Changes the week
 [flag path_marge]
 ~ Con Ops is lit at midnight. Marge is in there alone, in a chair with her shoes off, looking at the wall.
 marge.d: Pet. What are you doing up? What is it?
 ~ You tell her. Her face does a lot of things and then does nothing at all, very carefully.
 marge.n: Right. Right. Leave it with me. Have you got her badge?
 * If anyone asks you for it.
 ? Give it to her. She's the chair. It's safer with her
  [call giveKey('pam','marge')]
  [flag gave_marge]
  marge.h: Good. Good lad. Good girl. Good... you know what I mean. I'll keep it with mine.
  ~ She clips it next to a black moth on her own lanyard, the one she keeps turned to face her chest.
  [clue margepin]
  [call knowKey('marge')]
 ? Keep it. "She told me to keep it on me."
  [fx skill:2]
  marge.o: Did she. Did she now. Then you keep it, pet. You keep it on you.
  ~ As she says it, her hand goes to her own lanyard, where something black is turned to face her chest.
  [clue margepin]
  [call knowKey('marge')]
 marge.n: Come and find me tomorrow afternoon. I want you where I can see you.
? Text Wren. It's her sister || ⚑ Changes the week
 [flag path_wren]
 [fx wren:10]
 ~ She's at the booth in six minutes, in pyjama bottoms and the red hoodie, with a torch. She doesn't ask you to repeat it. She makes you repeat it twice.
 wren.n: "One for her sister."
 ~ She pulls a chain out from under the hoodie. On it: a black board, a white moth.
 wren.d: It came in the post. "For Nell." No return address. I thought it was some sick... I thought it was a joke. I've worn it every day.
 [clue wrenpin]
 [call knowKey('wren')]
 wren.a: She knew. The moth lady knew. She sat in that bakery and she knew, and she sent me a badge.
 wren.n: Right. I'm not sleeping. Are you sleeping? You're not sleeping either.
? Tell nobody. Not yet || ⚑ Changes the week
 [flag path_alone]
 [fx skill:4 foot:-2]
 ~ You sit down on the stool in the booth and stay there, with the curtain drawn and the moths on the wallpaper, until the candle outside goes out.
 * Somebody at this con killed her, and somebody at this con knows you sat with her. Until you know which, you know nothing.
 * Pick up the old ones.
[sum At midnight the booth's phone rang. Pam, recorded: "I didn't fall." Seven badges, any four make a key; from Wednesday noon the box tells everyone what the founders did, a part a day, and on Sunday at four the names, and every confession the Moth ever heard. She recorded them all. "Pick up the old ones."]
`;
