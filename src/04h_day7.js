/* ============ DAY 7, SUNDAY ============
   Positions. Owen finds the Undercroft. 15:40 at the Mothbox (four keys) or 16:00 on the stage (the switch runs).
   The roof. Then whatever's left of the afterparty, and the ending (06_finale.js endingKey). */
SC.d7_positions=`
[bg hotel]
[hide]
~ Sunday. The light comes up over the con's glass roof at ten to six, same as every morning this week.
~ Eight hours. Your phone is full of people asking where they should stand.
if f('victor_owen')
 if met('vesper')
  ~ A text from Vesper, sent at four in the morning: "He gave Owen his badge last night. In the corridor. They didn't shake hands. I'm sorry, darling. I saw it through a door."
 else
  ~ A text from a number you don't know, sent at four in the morning: "V gave O his moth last night. Thought you'd want to know. A friend."
 * Victor couldn't buy it. So he's helping bury it. Owen's got at least two now.
[game plan]
~ You send it round. One by one the replies come back. A thumbs up. A "ok". A "terrified, yes". A moth emoji, from someone who's worked out what it means.
if taskOf('cellar')
 * {=CH[taskOf('cellar')].name} has the Undercroft. Between Owen and the box.
else
 * Nobody's on the Undercroft. If Owen finds it, it's you and him.
[sum Sunday. Positions: who holds the Undercroft, who stays with Wren, who proves it to DS Hart, who keeps the founders on the stage.]
`;
SC.d7_arrest=`
[hide]
[sfx knock]
~ 08:02. A knock you don't recognise. Three, flat, official.
hart: It's Hart. Open the door, please.
~ He looks as if he's slept less than you. He has two uniformed officers with him and a piece of paper he doesn't want to read out.
hart.d: I asked you for something better than your word. You ran instead. I've got a log, a camera, a dead woman and a superintendent, and you've given me nothing to put against any of them.
hart.d: I'm sorry. I think I am, anyway.
[call S.f.end='suspect']
[call goEnd()]
`;
SC.d7_call=`
[hide]
~ 12:10. Your phone.
if taskOf('cellar')
 ~ {=CH[taskOf('cellar')].name}, from the Undercroft: "He's here. Owen. He came through the plant room with a fire axe off the wall. Get down here."
else
 ~ A number you don't know. Breathing. Then a voice you do.
 owen.n: I know where it is. I followed you down there on Thursday. Come and talk to me. Just you. Bring them. Bring what's in your pocket.
`;
SC.d7_owen=`
[bg undercroft]
[cut pan undercroft]
~ The Undercroft, with the lights on. Somebody has pulled the dust sheets off, and the room looks the way it must have looked in 2006 for one second before you notice the dust on everything.
~ Owen Pryce is standing in front of the DJ booth with a red fire axe in both hands. He's in the brown cardigan. The one he stopped wearing on Tuesday. One button's missing.
[cut off]
if owenKeys()>=4&&!taskOK('cellar')
 owen.d: Four. Look. I've got four.
 ~ He opens one hand off the axe handle. Four black moths in his palm, one with a corner chipped where somebody prised it out of a locked drawer.
 owen.d: I put them on it at nine o'clock. It said hello. It said hello, Owen, and then it asked me what I'd like to do, and I stood here for three hours and I couldn't say it out loud. Not to her.
 owen.d: So I got the axe. I thought hitting it would be easier than telling it. There's a sticker. In her writing. "Hitting it won't help, Owen."
 ~ He laughs, high and short, and then puts the back of his hand against his mouth like he's embarrassed by it.
else
 owen.d: It won't break. I've hit it eleven times. It doesn't even dent. There's a sticker on it. In her writing. "Hitting it won't help, Owen."
 ~ He laughs, high and short, and then puts the back of his hand against his mouth.
 owen.d: She knew me so well. Twenty years. She knew I'd come down here with an axe.
if taskOK('cellar')
 [call inject('owen')]
 if taskOf('cellar')
  ~ {=CH[taskOf('cellar')].name} is between him and the box, arms by their sides. Owen looks at them, and at the axe, and then puts the axe down on the bar as carefully as a pint.
 [flag owen_stopped]
 owen.n: I only wanted the phone.
 ~ He says it to the photographs on the wall.
 owen.n: Both times. Nell had her phone and she was going to tell the police about the game, and I only wanted the phone. And Pam had her phone, with all of it on it, and she wouldn't stop, she just wouldn't, she said "I'm giving you till Sunday, Owen, say it yourself", and I only wanted the phone.
 owen.d: I didn't mean the first time. I want you to know that. I didn't mean the first time.
 * He doesn't say he didn't mean the second time.
 [clue lindasaid]
 if taskOK('proof')||solved('m7')
  ~ Feet on the stairs. DS Hart, out of breath, with two officers behind him and a folder under his arm that someone has put together very carefully, in order.
  hart.a: Owen Pryce. I'd like you to come with me. I'd like you to bring the axe, actually, and the cardigan, if you'd be so kind.
  [flag owen_taken]
  [call keysGo('owen','gone')]
  ~ Owen goes without a word. At the bottom of the stairs he stops and looks back at the room. At the stage. At the projector.
  owen.d: It was a good con, though. Wasn't it. It was a good con.
 else
  ~ Then he's past you, quick for a man in a cardigan, up the stairs and gone before anyone can decide whether to stop him.
  * Upwards. He went upwards.
elif owenKeys()>=4
 owen.n: Stay there. Please. Just stand there and watch. I can't do it with nobody watching. I've tried.
 if romCount()>=1
  ~ Feet on the stairs. Fast. Someone who didn't wait to be told.
  ~ {=CH[choosePartner()].name}, at the bottom of the steps, breathing hard, with the look of somebody who's come down thirteen floors of fire stairs in one go and will be doing it again if they have to.
  ~ Owen looks at the two of you. Two people watching is one too many. He puts the four moths down on the bar in a little row, very neatly, like change, and the axe beside them, and goes past you both up the stairs.
  * You pick them up. They're warm from his hand.
  [call keysGo('owen','me')]
  [flag owen_stopped]
 else
  ~ He turns to the box and puts them against the reader under Pam's sticker, one by one. A little screen says KEYS PRESENT: 4 OF 4. Then it asks him a question, and with you there to hear it, he answers it.
  ~ The green lights go out one at a time, like a street at dawn.
  [flag box_wiped]
  owen.d: That's it. That's it done. It never happened. None of it ever happened.
  ~ He goes up the stairs. You hear him all the way up, one step at a time, both feet on each.
else
 owen.n: Give them to me.
 ~ He doesn't lift the axe. He's between you and the stairs, the room's very small, and there's nobody else in it.
 if myKeys()>=1&&romCount()>=1
  ~ Feet on the stairs. Fast. Someone who didn't wait to be told.
  ~ {=CH[choosePartner()].name}, at the bottom of the steps, breathing hard, with the look of somebody who's come down thirteen floors of fire stairs in one go and will be doing it again if they have to.
  ~ Owen looks at the two of you. He looks at the axe in his hands as though somebody else put it there. Then he drops it and goes past you both, up the stairs, and is gone.
  [flag owen_stopped]
 elif myKeys()>=1&&f('decoy')
  ~ You put your hand in your pocket and feel two kinds of moth. The real ones, gone smooth from being held all week. And one with a little ridge on the back where Bea's varnish ran.
  ~ You give him that one.
  ~ He doesn't look at it properly. His hands are shaking too much. He turns and presses it to the reader under Pam's sticker, and the screen thinks about it for a second.
  ~ KEY NOT RECOGNISED.
  owen.a: No. No, it's... she made it so...
  ~ He tries it again. Then the other way up. Then he looks at you, and at your hand still in your pocket, and he understands, and he's too tired to do anything about it.
  ~ He leaves the axe and Bea's moth on the bar and goes up the stairs.
  [flag owen_fooled]
  [flag owen_stopped]
  [ach decoy]
 elif myKeys()>=1
  ~ You could fight him. You think about it. He's a frightened man with an axe, and you're a person with a hoodie and a lanyard.
  ~ He takes them out of your pocket himself, one at a time, and says "sorry" each time, like a man taking change out of a tip jar.
  * Not someone nice. Not someone official. Not someone you love.
  [call keysGo('me','owen')]
  [flag owen_robbed]
 else
  ~ You've got nothing to give him. He works that out from your face.
 if f('owen_stopped')
  [sfx thud]
  ~ Upstairs, a door bangs. Then another. Upwards.
 elif owenKeys()>=4
  ~ He turns to the box with four black moths in his hand and puts them, one by one, against the reader under Pam's sticker. A little screen says KEYS PRESENT: 4 OF 4. Then it asks him a question, and with you there to hear it, he answers it.
  ~ The green lights go out one at a time, like a street at dawn.
  [flag box_wiped]
  owen.d: There. There. It's done. It never happened. None of it ever happened.
  ~ He goes up the stairs. You hear him all the way up, slow, like an old man.
 else
  owen.a: {=['None','One','Two','Three'][owenKeys()]||'Three'}. {=['None','One','Two','Three'][owenKeys()]||'Three'}. It wants four. She made it want four.
  [sfx thud]
  ~ He drops the axe and goes up the stairs at a run. Above you, a door bangs. Then another. Upwards.
[sum At midday Owen found the Undercroft, with a fire axe and the brown cardigan, one button missing. "I only wanted the phone. Both times."]
`;
SC.d7_box=`
[bg undercroft]
[hide]
~ 15:40. The Undercroft is quiet. Up above, four thousand people are walking into Hall A, and the room under the hotel ticks and hums, and the box's little fan comes on and goes off again.
[cut mothbox]
~ The Mothbox. The little screen: TELL THE MOTH · 4 OF 5 SENT · FINAL: 16:00 · KEYS PRESENT: {=myKeys()} OF 4.
~ You put them against the reader one at a time. Pam's. Then the others, whoever's they were. Each one clicks, like a lock, like a tongue against teeth.
~ The screen goes white. Then black. Then, in her font, the one she used on the badges:
~ KEY ACCEPTED. HELLO, {h}. YOU HAVE TWENTY MINUTES. WHAT WOULD YOU LIKE TO DO?
[cut off]
if S.plan==='seven'&&myKeys()>=7&&callsHeard()>=7&&solved('m13')
 ~ And under that, smaller, a line that wasn't on the screen a moment ago: 7 OF 7. THERE IS AN EIGHTH FILE. YOU ASKED FOR A SOURCE.
* Three thousand and eleven people. One girl on a roof. One woman in a garden.
?(f('sender_idea')&&hasKey('wren')&&solved('m7')&&baseMyst().filter(m=>solved(m)).length>=9) Give them back. Every recording to the person who made it. Pam's confession, with the names, to everyone || The one she wished she'd chosen
 [call S.f.box='sender']
 ~ It takes nineteen of the twenty minutes. Three thousand and eleven files, three thousand and eleven people, matched by voice and badge and year, each one sealed with a key only its owner holds. Then one file, the last, with five names in it, addressed to everyone.
 ~ At 15:59 you press the last key. Somewhere above you four thousand phones buzz at once.
?(S.plan==='seven'&&myKeys()>=7&&callsHeard()>=7&&solved('m13')) Open the eighth file || Source?
 [call S.f.box='source']
 ~ You open it. It's short. Her voice, older than in the other recordings, tired, and very calm.
 moth: You asked for a source. Here it is.
 moth: In 2005 I was arrested. I gave the police names to go home the same afternoon. Victor's crew. Victor spent a year trying to find out who.
 moth: At the first con he was getting close. And Tilly told me her friend had been arrested once. And I gave Victor a name that wasn't mine.
 moth: Nell was never a narc. I was. She went up onto that roof because of something I did to save myself, and I've spent twenty years building a church so I'd never have to say it.
 moth: Tilly didn't kill her. Tell Tilly. Tell her before anything else.
 moth: Send it with the rest. Send it first.
 ~ You send it first.
? Send her confession out, with the names. Burn everyone else's || The founders, not the three thousand
 [call S.f.box='edit']
 ~ You choose one file to send and three thousand and eleven to destroy. The box asks you if you're sure, twice. The second time it adds, in her font: "Good."
?(scn('saoirse')>=3) Give the key to Saoirse. Let her decide what the public needs || A journalist's judgement
 [call S.f.box='frontpage']
 ~ You ring her. She's at the top of the stairs before you've finished saying it, notebook out, already asking the right questions.
?(scn('mira')>=3) Give it to Mira. It's her mother's || And go with her
 [call S.f.box='ghost']
 ~ Mira comes down the stairs before you've finished ringing. She's been sitting on the top step all afternoon.
? Stop it. Burn everything. Even hers || Every secret safe, everyone safe
 [call S.f.box='burn']
 ~ The box asks you if you're sure. You say yes. It asks you again. You say yes. It doesn't say "good".
? Let it run. All of it. She wanted it out || Three thousand and eleven people
 [call S.f.box='let']
 ~ You take the keys back out of the reader, one by one, and stand there while the clock on the little screen goes 15:58, 15:59.
? Keep it. Take the archive with you || Nobody else gets to decide
 [call S.f.box='keep']
 ~ The box asks you where you'd like it copied. You've got a drive in your pocket. You've always got a drive in your pocket.
* 16:00.
`;
SC.d7_stage=`
[bg stage]
[hide]
[cut hallA_crane marge]
~ 15:55. Hall A, full. Not for a keynote: for a clock. The big wall shows a countdown that nobody put there. 00:05:00. 00:04:59.
if f('marge_turned')
 ~ Marge walks out onto the stage without a megaphone. She stands at the lectern with her hands flat on it and waits until the hall is quiet, which takes a long time, and then a longer time.
 marge.n: My name's Marge. I'm M. I made the story. On the stairs, at twenty past one in the morning, in July two thousand and six, I made it up and I made the others say it, and I've been saying it since.
 marge.d: Nell Calloway didn't go up for some air. She went up because we drove her up there. And she didn't fall on her own.
 ~ Somewhere at the back, a red hoodie stands up and doesn't sit down again.
 if f('linda_stage')||scn('linda')>=3
  ~ Then a woman in a navy blazer walks up the steps at the side of the stage and stands beside her. Your boss.
  linda.n: I'm L. I knew. I said nothing for twenty years. I'm not going to say anything clever now. I just wanted you to see my face.
 if f('tilly_stage')||scn('tilly')>=3
  ~ Then Tilly, in her goggles, holding the rail all the way up the steps.
  tilly.d: I'm T. I told. I've been sorry every day since I was eighteen.
elif f('tilly_stage')
 ~ The stage is empty for a long time. A lectern, a microphone, and nobody at either. Marge is in the front row with her hands in her lap.
 ~ Then Tilly, in dungarees and goggles, by herself, holding the rail all the way up the steps.
 if scn('tilly')>=5
  * On your chest, the little badge she made you lights up. Warm white. She's near.
 tilly.d: Hi. Um. I make the badges.
 ~ A few people laugh, kindly, the way you laugh at someone you've known for twenty years.
 tilly.d: I'm T. Nobody else is coming up, so it's just T. I told Pam my friend had been arrested once, because I was frightened for her. And Pam gave that to Victor, and Victor put it on the screen, and Nell went up onto the roof.
 tilly.d: I was eighteen. Somebody told me this week that that matters. I'm going to try and believe them.
 ~ In the front row, Marge puts her face in her hands.
else
 ~ The stage is empty. A lectern and a microphone, and nobody at either. Marge is in the front row with her hands in her lap, looking at them.
if f('box_wiped')
 ~ 00:00:03. 00:00:02. 00:00:01.
 ~ 00:00:00.
 ~ Nothing happens.
 ~ The countdown sits at zero on the big wall, and four thousand people sit underneath it, and nothing comes. No voice. No names. No files. A wiped box under a hotel, and a website that says ERROR 404.
 [cut off]
 * He did it. Twenty years, and it's twenty years again.
else
 ~ 00:00:00.
 ~ The wall goes white.
 moth: Part five. The names.
 moth: Marge Okafor wrote the story. Linda Ashworth knew. Victor Hale put her on the screen. Tilly Marsh told me she'd been arrested, because she was frightened for her. Owen Pryce was on the roof with me when she went over. I'm Pam Teague. I followed her up there. I am so sorry.
 moth: Her name was Eleanor Calloway. Everyone called her Nell. She played the violin at Central Station. She was nineteen.
 if !S.f.box
  moth: And now everything else. Everyone. I'm sorry. I'm sorry. I don't know how else to stop.
  [sfx buzzall]
  ~ On every phone in the hall a new link. tellthemoth.net/archive. Three thousand and eleven files. A search box. By name, by year, by badge.
  ~ Four thousand people go quiet. Then, here and there across the hall, the little blue light of a phone screen, then dozens, as people start to type their own names into the box.
 [cut off]
if f('kit_wings')
 ~ At the side of the stage, in the dark, somebody is standing in a pair of silver wings. Kit. Not posing. Just standing there, like a person at a graveside.
 if f('kit_lit')
  ~ The wings start to glow. Faintly at first, the edges of the veins, the way they did in the workshop with three of you counting. Then brighter. Four thousand badges in one room, close enough to count.
  ~ They light all the way.
if f('pia_stage')
 ~ And then Pia, with her violin, walking out to the middle of the stage as though somebody's told her she's allowed.
 ~ She plays "Lacewing". With her arm up. On a stage, in front of four thousand people, which is the one place in the world she couldn't lift it. It's the tune from the station. Half the hall has walked past it all week without knowing what it was.
 ~ It doesn't have an ending. She stops in the middle of a phrase, and lowers the bow, and nobody claps, because nobody wants to be the one who breaks it.
[sum At four o'clock in Hall A, the clock ran out.]
`;
SC.d7_roof=`
[bg plantdeck]
[hide]
[cut pan plantdeck]
if f('owen_taken')
 ~ The plant deck at dusk. Nobody's up here. The gravel's been raked again. Pam's tartan flask is still on the air-con unit where she left it on Monday night, and the two cups, and nobody's moved them because nobody's been told they're allowed to.
 [sfx pour]
 ~ You pour what's left into the cups. It's stone cold. You drink one and leave the other.
 if met('wren')&&!f('wren_gone')
  ~ Wren comes up after a while and sits on the unit beside you with her knees up, the way Mira sat, the way Pam sat.
  wren.d: They've charged him. Both. Nell and her. Hart rang me himself. He said "both", twice, like he thought I hadn't heard.
  wren.n: I thought I'd feel something. I feel like I've put down a really heavy bag and I don't know what to do with my arms.
  ~ She drinks the other cup of cold tea without asking, and pulls a face, and drinks the rest anyway.
 [sum On the roof at dusk: Pam's flask, two cold cups, and the city.]
else
 ~ The housekeeping stairs, two at a time. The door wedged open with a folded towel. The plant deck, the gravel, the wind.
 ~ Owen is on the side with no wall. Not on the edge: near it. He's holding something in his hand. A phone, in a tartan case. Pam's phone. He's had it all week.
 if !taskOK('wren')&&met('wren')&&!f('wren_gone')&&!(hasKey('wren')||aff('wren')>=38)
  ~ And Wren is between you and him. She's got the whistle in one hand and nothing in the other. She doesn't need anything in the other. Owen's a step from the edge and he's looking at her face, which is her sister's face, twenty years older.
  wren.a: Say it. Say her name. Say it, and then you can go however you want to go.
  owen.d: Nell. Nell Calloway. I only wanted the phone.
  wren.a: Say it again.
  ? "Wren. Don't. It's what he did. It's not what you do."
   if aff('wren')>=26
    ~ She looks at you over her shoulder for a long moment. Then she blows the whistle three times, loud enough to hurt, which is what you do to clear a pool.
    wren.d: Out of the water, Owen. Everyone out of the water.
    ~ He sits down in the gravel. When Hart comes up the stairs a minute later, Owen's still sitting there, and Wren's standing over him with her arms folded like a lifeguard, which is what she is.
    [flag owen_taken]
   else
    ~ She doesn't look round. You don't know her well enough. Nobody does, any more. That was the point of her.
    [call S.f.end='lacewing']
  ?((solved('m7')||taskOK('proof'))) "He'll go to prison for the rest of his life. For both of them. I can prove it. Don't give him a quicker way out."
   [fx wren:10]
   ~ Wren's shoulders come down an inch. Then another.
   wren.d: Both of them.
   > Both of them.
   ~ She steps back. Owen sits down in the gravel and puts Pam's phone down in front of him like an offering, and when Hart comes up the stairs a minute later, nobody's moved.
   [flag owen_taken]
  ? Say nothing. It's hers to decide
   [call S.f.end='lacewing']
 else
  owen.d: You came up. Course you did. She'd have come up. She always came up.
  owen.n: I only wanted the phone. Both times. Here. Have it. Have the phone.
  ~ He holds it out. He's very near the edge. The wind's pulling at his cardigan.
  if romCount()>=1
   ~ Feet on the stairs behind you. {=CH[choosePartner()].name}, who followed you up without asking, because some people do.
   ~ Owen looks past you at them, at the two of you, and something in his face gives up. He sits down in the gravel and puts the phone down in front of him, and when Hart comes up a minute later, nobody's moved.
   [flag owen_taken]
  else
   ? Take the phone from him
    ~ You step forward and take it. His hand closes on your wrist.
    owen.d: I'm sorry. I'm so sorry. I only wanted
    ~ The gravel moves. The way it does when two people move their feet at once.
    [call S.f.end='lastlogin']
   ? "Sit down, Owen. Hart's on his way. Just sit down."
    ~ He looks at you and blinks, slowly, like you've said his name in a crowd.
    ~ Then he sits down. He puts the phone on the gravel. He puts his face in his hands. When Hart comes up the stairs he doesn't look up.
    [flag owen_taken]
    [fx skill:5]
   ? "Go on, then."
    ~ He looks at you for a long time.
    ~ Then he goes.
    * Three people have gone over this wall. One of them deserved it. It doesn't feel the way you thought it would. It doesn't feel like anything.
    [flag owen_fell]
    [flag owen_taken]
[sum The roof, at dusk.]
`;
SC.d7_party=`
[bg ballroom]
[hide]
~ There was supposed to be an afterparty. 0xFF, the last night, the big one. Somebody's still running it, more or less. The lights are on, the bar's open, and half the people who came are standing in small groups not dancing.
~ It doesn't matter. It's the end of the week. Whatever happened at four o'clock, happened.
[call goEnd()]
`;
