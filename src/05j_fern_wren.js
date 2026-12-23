/* ============ FERN and WREN ============ */
/* Fern: the hotel gardener. Found Pam. Keeps bees, and a key Pam asked her to keep. Her name isn't Fern. */
SC.fern1=`
[bg roof]
~ The hotel's roof terrace, round the side, behind a trellis of jasmine nobody's allowed past: four white beehives on a low platform, humming. Fern in a veil and gloves, lifting a frame out of one of them as slowly as if it were made of glass.
fern.n: Don't flap. They don't mind you if you don't flap. Stand where I'm standing.
~ The frame is heavy and gold and alive. Bees walk over Fern's gloves like she's furniture.
fern.n: This one's Margaret. That's Dolores. That's Big Susan, she's the angry one. I name them after the queens. I made the names up. Pam learned them all. Every year she'd come up and say "how's Big Susan" like Big Susan was a cousin.
fern.d: She came up on Monday afternoon. Before the ceremony. She stood here for an hour. She said, "I'm going to do something on Sunday, Fern, and I'm going to need someone to look after the bees."
fern.d: I thought she meant while she was busy.
? "You found her. On Tuesday."
 [fx fern:6]
 fern.n: I found her. I've found a lot of things in that garden. Rings. Phones. A tortoise, once. Never a person.
 fern.d: I can't go near the hydrangeas. I water them from the path now. With the long hose.
? Hold the frame while she checks the next one
 [fx fern:8]
 ~ It's warm. It hums against your palms. A bee walks over your thumb and decides you're furniture too.
 fern.h: Look at that. Big Susan likes you. She doesn't like anyone.
[sum Fern showed you the beehives on the hotel roof: Margaret, Dolores, Big Susan. Pam learned all their names, and on Monday asked Fern to look after them.]
`;
SC.fern2=`
[bg garden]
~ Behind the potting shed at the bottom of the Halcyon Garden, where the guests never come: a slope of ivy, a rusted handrail, and steps going down into the ground to a door with a padlock on it so old it's gone green.
fern.n: The old cellar steps. They used to bring the beer down this way, when the hotel was a dump. Before your time. Before mine.
fern.n: Pam gave me a key. Four years ago. She said, "Keep this somewhere safe, Fern. If anyone ever asks you for the cellar key, and they're the right person, you'll know." I said "how will I know?" She said "they'll have my badge."
~ Fern looks at your chest.
fern.n: You've got her badge.
~ She takes a key on a bit of garden twine out of her apron and puts it in your hand.
[flag fern_key]
if f('found_under')
 * The other way into the Undercroft. If anybody's watching the plant room, they won't be watching a gardener's shed.
else
 ? Go down
  [fx fern:4]
  ~ The padlock fights for a while. The door doesn't. Behind it, cold air and a stone passage and, at the bottom, a room nobody's walked into for sixteen years except one woman in a cardigan.
  [bg undercroft]
  [cut pan undercroft]
  ~ The Undercroft. A low brick vault. Dust sheets over tables like sleeping ghosts. A bar with its bottles still on it. A little stage, a projector bolted to the ceiling, a pull-down screen, forty photographs pinned to the wall. And in the DJ booth, a small grey box humming to itself, green lights, a little screen.
  [cut off]
  ~ TELL THE MOTH · FINAL: SUN 16:00 · KEYS PRESENT: {=myKeys()} OF 4
  [flag found_under]
  [ach undercroft]
  fern.d: She came down here every year. On her own. I thought she was checking the wine. There's no wine. It's all gone off.
 ? Not yet
  fern.n: It'll keep. It's kept for sixteen years.
[sum Fern took you to the old cellar steps behind the potting shed and gave you the key Pam asked her to keep for "the right person". They'll have my badge.]
`;
SC.fern3=`
[bg garden]
~ The garden at dusk, Fern on her knees in a bed of lavender, pulling weeds out by hand, one at a time, as though each one has personally wronged her.
fern.n: My name isn't Fern.
fern.n: I chose it off a list. In a refuge. Six years ago. The woman who ran it gave me a list of names and said "pick one you can answer to without thinking". I picked Fern because it's a thing that grows in the shade.
fern.d: My husband's been looking for me ever since. He's very good at finding things. He works in IT, which is funny, if you think about it, in this building.
fern.n: I told the booth. In 2021. My first year here. I sat in it and said, "I'm hiding in the garden of a hotel full of people who can find anyone, and I've never felt so safe." And the Moth laughed. A proper laugh. Then she said, "Nobody looks at the gardener."
fern.d: I didn't know it was her. All those years. Bees. Big Susan. She knew.
? "You're safe here."
 [fx fern:6]
 fern.n: I'm safe while nobody's looking. That's not the same thing. It's close.
? "What's your real name?"
 [fx fern:-2]
 fern.a: No.
 ~ Then, after a while, quietly: "Thank you for asking, though. Nobody ever does. They just call me Fern."
? Kneel down next to her and pull weeds
 [fx fern:10]
 ~ You do. She shows you which ones are weeds. You get it wrong twice. She doesn't mind.
[sum In the lavender bed at dusk, Fern told you her name isn't Fern. She chose it in a refuge, off a list, because it grows in the shade.]
`;
SC.fern4=`
[bg garden]
[meet wren]
~ The garden at night. Fern sitting on the bench by the tool shed. Wren in her red hoodie on the grass in front of the hydrangeas, which Fern has started watering again, from the path, with the long hose.
fern.n: I've known who you are since your first week. You came down here on your break and stood in front of that flowerbed for twenty minutes, and then you came back the next day and did it again.
wren.n: You never said.
fern.n: You never said either.
fern.d: I've seen you go up the housekeeping stairs at night. To the roof. Lots of nights. I've stood at the bottom of them until you came down again. Every time.
~ Wren looks at Fern for a long moment. You've never seen Wren lost for something to say.
wren.d: ...every time?
fern.n: Every time. I was going to keep doing it. Nobody looks at the gardener.
~ Wren gets up off the grass and sits next to Fern on the bench, close, the way a little sister sits.
[flag fern_wren]
[fx fern:6 wren:6]
[sum In the garden, Fern told Wren she's known who she was since her first week, and has stood at the bottom of the roof stairs every night Wren went up, until she came down.]
`;
SC.fern5=`
[bg garden]
~ The garden at midnight. Fern has strung the little lights through the trees herself, every one, and switched them all on. The fountain's off. The hydrangeas are watered. The garden smells of cut grass and lavender and the rain that's coming.
fern.n: I don't let people into the garden at night. It's mine at night. Everyone else gets it in the day.
fern.n: You can have it at night. If you want it.
? "I want it."
 [fx fern:12]
 ~ She takes your hand and walks you round it, path by path, bed by bed, telling you the name of everything. She knows the name of everything. She chose every name herself.
? Ask her what she'd call you
 [fx fern:12]
 fern.s: What I'd call you? Like a plant?
 fern.h: Something hardy. Something that grows anywhere you put it. Something that comes back every spring when you've given up on it.
 fern.d: I'd call you by your name. That's what I'd do. I'd learn it and I'd use it.
~ Under the lights, by the lavender, she kisses you. Her hands are cold, and there's soil on your collar afterwards that neither of you put there on purpose.
[flag fern_ready]
[sum In the garden at night, under the lights she strung herself, Fern let you in.]
`;
/* Wren: Nell's little sister. Lifeguard, podcaster. Has a key in the post "for Nell". Wants it all out, and wants someone dead. */
SC.wren1=`
[bg pool]
~ The pool hut: a cupboard of floats, a first aid kit, a laptop on a shelf, and a microphone in a sock, on a stand made of a broken mop. Wren in the chair, headphones round her neck.
wren.n: Welcome to The Shallow End. Forty-one listeners. Episode forty-three: "The Moth".
wren.n: I'm going to play you episode one. Nobody's heard it except my nan, and she thought it was the radio.
~ She plays it. A girl's voice, younger, nervous, too close to the microphone: "My name's Wren Calloway. When I was five, my sister went up to the roof of a hotel and didn't come down. Everyone says it was an accident. This podcast is going to find out if they're right."
wren.d: I was nineteen when I made that. The same age as her. I thought it'd take a year.
wren.n: Forty-two episodes later I've got a lifeguard's job at the hotel, a master key I'm not supposed to have, a list of five names, and forty-one listeners.
? "And now?"
 [fx wren:6]
 wren.a: And now the moth lady's done the whole thing for me in five parts on every phone in the building, and she's dead, and I didn't get to ask her a single question.
? "Your nan's a listener?"
 [fx wren:8]
 wren.h: My nan is my biggest fan. She leaves a review every week. Five stars. "Lovely voice, too dark."
[sum Wren played you the first episode of The Shallow End, recorded at nineteen: "This podcast is going to find out if they're right."]
`;
SC.wren2=`
[bg pool]
~ The pool after closing, the lights under the water on, everything blue. Wren sitting on the edge with her trouser legs rolled up and her feet in.
wren.n: You want to know about her? Properly? Not the photo. Not "nineteen, violin". Her.
wren.n: She had the worst fringe in the history of fringes. She cut it herself with kitchen scissors. She played the violin at Central Station every Thursday and spent every penny on strings. She did voices for my teddies. Every teddy had a different voice and a different backstory and two of them were divorced.
wren.d: She let me sleep in her bed when there was thunder. That's the one I actually remember. The rest I've had to get from other people. Mum. Her friends. Photos. I've built her out of other people's bits.
if !clue('wrenpin')
 wren.n: And two weeks ago, this.
 ~ She pulls a chain out from under her hoodie: a black badge, a white moth.
 wren.n: In the post. No return address. "For Nell." I've worn it every day. I don't even know what it is.
 [clue wrenpin]
 [call knowKey('wren')]
else
 ~ Her hand's on the black moth under her hoodie the whole time she talks.
? "What would she want?"
 [fx wren:6]
 wren.a: She'd want me to have a life. Everyone says that. I've had a podcast instead.
? Put your feet in the water next to hers
 [fx wren:8]
 ~ It's freezing. She laughs at your face, a real laugh, and splashes you.
[sum At the pool after closing, Wren told you about Nell: the fringe, the violin, the teddies' voices. She let Wren sleep in her bed when there was thunder.]
`;
SC.wren3=`
[bg pool]
~ The pool hut. Wren isn't in the chair. She's sitting on the floor with her back against the cupboard of floats, and she has a list in her hand, and the list has five names on it, and one of them is circled so hard the pen's gone through.
if clue('part3')
 wren.n: I know who it was. You know who it was. Everyone who's listened to Part Three knows who it was.
else
 wren.n: "O.P. started the chant." I know who it was. I've been through every rota they ever printed. There's only ever been one O.P.
wren.a: I've thought about it every day for twenty years. Not court. Not prison. Him, on that roof, on the side with no wall, and me.
if f('wren_doxxed')||f('juno_pile')
 wren.a: And this week ninety thousand people called me a murderer on a stream and somebody put "NARC" under my door. The same word. The same word they said to her.
? "That's what he did. It's not what you do."
 [fx wren:6]
 wren.a: Don't. Don't tell me what I do. Nobody gets to tell me what I do. Twenty years of people telling me what Nell did.
 ~ But she doesn't stop listening.
? "Nell would want him in a courtroom with her name read out. Not off a roof with nobody's."
 [fx wren:10]
 [flag wren_calm]
 wren.d: ...her name read out.
 wren.n: Eleanor Calloway. Nobody's said it out loud in a courtroom. It was "the deceased". For two hours. "The deceased."
 ~ She takes the chain off over her head and holds the black moth up to the light, as if it might have changed.
 wren.d: You hold it. I can't be trusted with it. I'd push every button on that box and then go and find him.
 [call giveKey('wren','me')]
? "I'll help you."
 [fx wren:4]
 [flag wren_revenge]
 wren.o: Yeah?
 wren.d: Yeah. Okay. I knew you would. Everyone helps me, in the end. They just don't help me with the right thing.
 ~ She puts the chain back under her hoodie.
[sum In the pool hut, Wren told you what she wants to do to the man on her list: him, on the side of the roof with no wall, and her.]
`;
SC.wren4=`
[bg press]
[meet saoirse]
~ The press room after everyone's gone. Saoirse at a folding table with a recorder. Wren opposite her with a laptop, the two of them like a very small, very serious interview panel.
saoirse.n: I found you through the podcast. A year ago. Episode eleven, the one about the inquest. I listened to it on a train and missed my stop.
wren.s: Episode eleven's got six listens. Six. One of them was you?
saoirse.h: Two of them were me.
saoirse.n: Whatever happens on Sunday, my story runs on Monday. Nell's in it. I want her in it properly. Not "a nineteen-year-old". Her. I need your help.
~ Wren opens her laptop. A folder: NELL. Photos. A diary, scanned, page by page. Seventeen hours of interviews with people who knew her. A tape of her busking.
wren.d: Forty-two episodes of building her out of other people's bits. Here. Have the bits.
saoirse.d: I'll be careful with every one of them.
wren.n: Be careful with her fringe. She'd hate anyone seeing the fringe.
[flag wren_story]
[fx wren:6 saoirse:6]
[sum In the empty press room, Wren gave Saoirse everything she has on Nell: photos, a diary, seventeen hours of interviews, a tape of her busking. "Be careful with her fringe."]
`;
SC.wren5=`
[bg pool]
~ The pool, after midnight, every light off. Only the exit signs, and the city through the glass wall, and the water black and flat like a road.
wren.n: Night swim. Lifeguard's privileges. Don't tell the hotel. Don't run.
~ She dives in. You get in one step at a time, making a noise about it. It's warmer than you thought. She surfaces next to you, hair flat, and for once, for the first time all week, she doesn't say anything.
~ The two of you float on your backs in the dark, looking at the ceiling. There's nothing on the ceiling. That's the point.
? "You've stopped narrating."
 [fx wren:12]
 wren.h: I've stopped narrating. Write that down. Episode forty-four: "I Stopped Narrating."
 wren.d: Twenty years I've been telling myself the story so I wouldn't have to be in it.
? Find her hand in the water
 [fx wren:12]
 ~ She holds on. You float like that, hand in hand, turning slowly, while the exit signs go round.
wren.n: When this is over I'm going to stop doing the podcast. Episode forty-four's the last one. It's called "Eleanor". I'm going to read her diary out. All of it. And then I'm going to go and have a life, like everyone keeps saying.
~ She kisses you in the deep end, which is against every rule she's ever enforced.
[flag wren_ready]
[sum A night swim, the pool lights off. Wren stopped narrating.]
`;
