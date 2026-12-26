/* ============ PETRA and ASTRID ============ */
/* Petra: car hacker. Logs every car in the car park for fun. Stole cars at fifteen for a man her dad owed. */
SC.petra0=`
[bg carhack]
~ The Car Hacking Village: three cars with their bonnets up and their dashboards out, laptops wired into their guts, and a woman in burnt-orange overalls lying under one of them with only her boots showing.
petra.n: If you're here to ask if I can hack your Tesla, the answer's yes and the price is your dignity.
~ She rolls out on a creeper, grease on her cheek, a spanner in her teeth, and takes the spanner out to grin.
[meet petra]
petra.h: Petra. Cars. Cars are just computers with wheels and anxiety. Come here. Listen to this one's anxiety.
~ She plugs a cable into the car and turns a laptop round. Lines of hex, scrolling. The car, talking to itself: the door's shut, the door's shut, the door's shut, the tyre's a bit low.
? "It never stops talking."
 [fx petra:4 skill:2]
 petra.n: Never. Everything in it is shouting at everything else, all day, and nobody checks who's shouting. That's the whole problem with cars. And people.
? "Can you make the horn go?"
 [fx petra:6]
 [sfx applause]
 ~ She can. She does. Four people in the village jump and one swears and the whole room claps.
 petra.h: Every time! Never gets old.
petra.n: I've got a scanner in the van down in the car park. Logs every car that comes in and out, by the noise it makes. For fun. I'm very fun.
[sum Petra, in the Car Hacking Village: cars are computers with wheels and anxiety. She has a scanner in her van logging every car in the car park, for fun.]
`;
SC.petra1=`
[bg carhack]
~ Petra has you lying under a car on the second creeper, next to her, with a torch in your teeth.
petra.n: That box. That's the gateway. Everything goes through it. Brakes, doors, radio, the bit that tells the insurance company how hard you brake. Your car grasses on you to your insurer. Did you know that?
? "I work for an insurer."
 [fx petra:4]
 petra.s: You what? Get out from under my car.
 petra.h: Joking. Stay. Tell me everything. I've always wanted to meet a grass.
? "I didn't."
 [fx petra:3 skill:2]
 petra.n: Course you didn't. Nobody does. It's in the terms and conditions, page forty.
[game pipe n=3 title="The gateway" who=petra mult=3]
petra.n: My dad's car's a 1998 Škoda. It's got one computer and it's afraid of me. I rebuilt it from scrap after he died. Every bolt. That's my favourite car in the world and it's the only one I can't hack, because there's nothing in it to hack.
[sum Under a car on a creeper, Petra showed you the gateway: the box that tells your insurer how hard you brake. Her favourite car is her dad's old Škoda, with nothing in it to hack.]
`;
SC.petra2=`
[bg carpark]
~ Petra's van, back doors open, three screens on a camping table. She's scrolling through Monday night.
if wit('petra')
 petra.n: Every car in, every car out. By the noise its key fob makes. Monday night, after midnight, it's quiet. Then this.
 ~ 01:40. A grey estate, registered to a car-sharing scheme the con uses for staff. Out. 02:31. In.
 petra.a: That's the con's pool car. The one with the stupid CTRL+ALT+CON wrap on the doors. Owen Pryce has had the fob all week. I've seen him. He parks like a coward.
 [clue estate]
 petra.n: Fifty-one minutes. The river's twenty minutes away. Twenty there, twenty back, eleven minutes of something.
else
 petra.d: Nothing. Monday night, nothing. I'd unplugged the scanner to charge my phone. The one night. The one night of the whole week.
 petra.n: I've been logging cars in this car park every year for four years and I unplugged it to charge my phone.
 ~ She bangs her forehead very gently against the van door, three times.
petra.n: Do you know what makes me angry? People think machines are the ones that lie. Machines don't lie. People make machines say things.
[sum Petra went through her car park logs for Monday night.]
`;
SC.petra3=`
[bg plaza]
~ Petra's dad's car: a 1998 Škoda, dark green, one working speaker, a smell of oil and pine air freshener. She drives you round the Conference Quarter at one in the morning with the windows down, very fast, very well.
if clue('part4')
 petra.n: Do you want to know what I told the Moth? You're going to hear it on Sunday anyway, and I'd rather you heard it at fifty miles an hour.
else
 petra.n: Do you want to know what I told the Moth? I've never said it to anybody with a face. I can only do it at fifty miles an hour.
petra.n: My dad owed money to a man. Not a nice man. When I was fifteen the man came to me, not my dad, me, and said, "You're good with cars. Your dad can pay me back in cars."
petra.d: Fourteen cars. Over a year. I was the best in the city at fifteen. My dad never knew. He thought the man just forgot about the money. He died thinking a bad man had been kind to him once.
petra.n: I told the Moth when I was twenty-two. She said, "You paid a debt that wasn't yours." I said, "I stole fourteen cars." She said, "Yes. Both."
? "You protected him."
 [fx petra:8]
 petra.h: I protected him. And I loved it. That's the bit I never said. I loved every single one of those cars.
? Turn the speaker up
 [fx petra:10]
 ~ The one speaker crackles. Something from 1998, loud, terrible. Petra laughs and puts her foot down and the Quarter goes past in streaks of neon.
[sum Petra drove you round the Quarter at one in the morning in her dad's old Škoda and told you about the fourteen cars she stole at fifteen to pay his debt. He never knew.]
`;
SC.petra4=`
[bg aero]
[meet astrid]
~ The Aerospace Village. Petra and Astrid at Astrid's bench, with Astrid's radio, Petra's laptop and the con pool car's key fob, which Petra has, somehow, acquired.
petra.n: Cars phone home. Every pool car does. Where it is, every minute. The scheme keeps it for a month. I can't get into the scheme.
astrid.n: You don't need to get in. The car shouts it. Every minute, on a frequency. I've been recording that frequency all week by accident, because it's next to a weather satellite I like.
~ Twenty minutes later they have it. Monday night, the pool car's own little shout, minute by minute. Out of the car park at 01:40. The ring road. The Quayside. Stopped on the Quayside bridge for ninety seconds at 01:58. Then the ring road again, all the way round, past the turning, and all the way round once more. Back by 02:31.
[clue estate]
petra.a: Ninety seconds on a bridge at two in the morning.
astrid.d: And then he couldn't make himself come back. Look. He went past the turning twice.
~ They look at each other: the loudest person in the building and the quietest, with the same expression.
astrid.h: That was very good. We should do that again. Not the murder part.
petra.h: Not the murder part.
[fx petra:4 astrid:4]
[sum Petra and Astrid caught the con's pool car shouting its position on Monday night: out at 01:40, stopped on the Quayside bridge for ninety seconds at 01:58, back at 02:31.]
`;
SC.petra5=`
[bg carpark]
~ The top deck of the car park, open to the sky. The Škoda parked across three spaces because Petra doesn't believe in lines. Engine off. Windows down. The Halcyon's neon on the windscreen.
petra.n: I've practised this. Out loud. In the van. To a spanner. So if it sounds rehearsed it's because it is.
petra.n: I like you. You're the first person all week who's asked me what's wrong with a car instead of whether I can break into it. And you stay under the car with me when you could get out from under it.
petra.d: That's the speech. The spanner liked it better.
? "I liked it."
 [fx petra:12]
 petra.h: Yeah?
 ~ She leans across the handbrake and kisses you with grease on her cheek and the smell of oil and pine, and the one working speaker plays something from 1998, badly.
? "Say it again without the spanner."
 [fx petra:12]
 petra.s: Without the... you're horrible. Fine.
 petra.n: I like you.
 ~ She says it looking straight at you, and for once she isn't loud at all.
[flag petra_ready]
[sum On the top of the car park, engine off, Petra said something she'd practised on a spanner.]
`;
/* Astrid: radio and satellites. On the con roof every night with an antenna. Reported a colleague once; nobody spoke to her again. */
SC.astrid1=`
[bg conroof]
~ The convention centre roof at night. Astrid's big antenna on its tripod, pointing at a part of the sky that looks like nothing. A camping chair, a flask, a laptop with a waterfall of green on it.
astrid.n: You came. Sit. That's the chair. I brought two. I always bring two. Nobody ever comes.
astrid.n: Listen. Put these on.
~ Static. And in the static, a whistle that rises and falls, and a sort of chirp, over and over.
astrid.h: That's the space station. Going over now. Look up. There. The bright one moving. That's eight people, in a tin can, at seventeen thousand miles an hour, and they're saying hello to anyone who's listening.
? "Can they hear us?"
 [fx astrid:6]
 astrid.n: If you had a licence and the right radio, you could talk to them. I did once. I said, "Hello, can you see my house?" He said, "It's cloudy, sorry."
? "Do you do this every night?"
 [fx astrid:5]
 astrid.n: Every night of every con. It's the only time I'm somewhere high enough. And it's the only time I don't feel like there's nobody to talk to. There's always someone up there.
[sum On the con roof, Astrid let you listen to the space station going over: eight people, saying hello to anyone listening.]
`;
SC.astrid2=`
[bg conroof]
~ Astrid has her laptop on her knees and her headphones round her neck and a look you haven't seen on her before.
if wit('astrid')
 astrid.n: I record everything. All night. It's how I find the good bits afterwards. Monday night I was recording the whole band. The con's radios as well. I don't listen to those. They're boring. Who's got the gaffer tape, where's Gary.
 astrid.d: I listened to Monday night this morning.
 ~ She plays it. Channel four. Con Ops. 01:05. Wind, breathing, a man walking fast up stairs. "She's going up. I'll handle it."
 [clue radio]
 astrid.n: That's him. Pryce. I've heard him on channel four all week asking where the gaffer tape is. That's his voice.
 astrid.d: I've had it since Tuesday and I didn't listen till today. I didn't want to know what I'd got.
else
 astrid.d: I've been through Monday night. All of it. I record everything. I had the antenna pointed at a satellite going over the sea at one o'clock. I recorded fourteen minutes of weather pictures of the Atlantic.
 astrid.n: If I'd pointed it at the building I'd have heard everything. Every radio. I pointed it at the sea.
 ~ She shows you one of the pictures. Grey swirls of cloud over grey water. 01:12. A beautiful picture of nothing.
astrid.n: Radio's just light you can't see. It goes everywhere. People think a thing's private if they say it quietly. Nothing's private. It's just that nobody's listening.
[sum Astrid went back through what she recorded on Monday night.]
`;
SC.astrid3=`
[bg conroof]
~ Astrid is lying on her back on the gravel next to the antenna, looking straight up. She pats the gravel beside her.
astrid.n: I worked at the space agency for six years. Ground stations. I was very happy. Then a colleague faked some test results on a sensor. A small thing. It would probably have been fine.
astrid.n: I reported it. Properly. With dates. And it wasn't fine, as it turned out. It would have failed in orbit. They fixed it.
astrid.d: And nobody spoke to me again. He was popular. I wasn't anything. A year of people leaving the kitchen when I came in. I left.
astrid.n: I told the Moth. Not because it was a secret. Because nobody else would listen to it. She said, "You were right." Three words. I'd waited a year for someone to say them.
? "You were right."
 [fx astrid:10]
 astrid.d: ...that's four words now. You've added one.
 astrid.h: Thank you. I'm going to cry, but in a nice way, at the sky.
? "Is that why you listen to satellites? Because they can't leave the kitchen?"
 [fx astrid:8]
 astrid.h: Yes. Exactly that. They have to come round again. Every ninety minutes. Whether they like you or not.
[sum Lying on the gravel, Astrid told you why she left the space agency: she reported a colleague, she was right, and nobody spoke to her for a year.]
`;
SC.astrid4=`
[bg station]
[meet pia]
~ Central Station, the concourse after the evening rush. Pia with her violin case. Astrid with her laptop and a pair of headphones with a splitter so two people can listen at once.
astrid.n: I collect old radio. Local programmes, the kind nobody keeps. I've got eleven thousand hours. There's one from 2005. "Buskers of Central Station". Twenty minutes, on a station that doesn't exist any more.
pia.s: 2005?
~ Astrid puts the headphones on Pia and presses play.
[sfx tape]
[music lacewingradio]
~ The station's noise, twenty years ago, the same and different. A presenter with a terrible jingle. Then a violin. The tune. "Lacewing". Played faster than Pia plays it, more joyful, with one bar she plays differently.
~ And then a voice, a girl's, a bit out of breath: "I'm Nell. I'm nineteen. I play here Thursdays. This one's mine. It's called Lacewing, because they're tiny, and they're green, and nobody ever notices them, and they eat all the aphids."
[clue song]
[sfx tapestop]
[music off]
~ Pia takes the headphones off. She's holding them in both hands.
if f('bar7')
 pia.d: That's Mira's bar. The seventh. That's exactly how Mira hummed it.
 pia.n: She was ten. She's carried it round all this time and she got it right.
else
 pia.d: That bar. The seventh bar. I've been playing it wrong for two years. The moth lady hummed it wrong. She must have remembered it wrong.
 pia.n: Twenty years and she remembered one bar wrong.
 [flag bar7]
[music auto]
astrid.d: I'll send you the file. I'll send it to her sister. I'll send it to everyone who should have it.
[fx pia:6 astrid:6]
[sum In Astrid's archive of old radio: a 2005 programme about buskers at Central Station, and Nell, nineteen, playing "Lacewing" and saying it was hers.]
`;
SC.astrid5=`
[bg conroof]
~ The con roof at two in the morning. The antenna's packed away. Astrid's laid two blankets on the gravel and a flask between them.
astrid.n: The meteor shower peaks at two-fourteen. I'm not going to count them. I always count them. I'm not going to.
~ The first one goes over at 02:09, a scratch of white across the black, there and gone.
astrid.h: One. Sorry. Sorry, I said I wouldn't.
~ Then another. Then three at once. You lie there on the gravel side by side and the sky does what it's done every summer for ten thousand years.
? Take her hand
 [fx astrid:12]
 astrid.n: Oh.
 ~ She stops counting at nine.
? "Tell me about the next satellite."
 [fx astrid:10]
 astrid.h: The next one's a very old weather satellite. It goes over at 02:31. It sends pictures of clouds to anybody who asks. I told you about it the day we met.
 astrid.d: That was the first thing I ever told you. I'd been practising it since Linden Street.
~ At 02:31 the weather satellite goes over, faint, steady, giving its pictures away. Astrid doesn't look up. She's looking at you.
[flag astrid_ready]
[sum A meteor shower on the con roof. Astrid stopped counting.]
`;
