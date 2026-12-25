/* ============ WHAT THEY SAY, 5: the rest ============
   talked: enough for today. notyet: you hardly know them. twogifts: a second present. cancel: you called it off.
   mustgo: they have to go. forgive, over, over2: after you were seen with somebody else, or not seen at all.
   at_...: something they only say in one place, when you walk in together */
HEART.more=(id,src)=>{const o=HEART.L[id];for(const l of src.split('\n')){const q=l.indexOf(':');if(q>0)o[l.slice(0,q).trim()]=l.slice(q+1).split('|').map(s=>s.trim()).filter(Boolean)}};
HEART.more('ellie',`talked: I've got to get on! There's a tray doing something it shouldn't. Come back tomorrow, I'll have thought of more.
notyet: We've only just met! I don't even know what your favourite bread is!
twogifts: You've already given me something today! I'll get spoilt. I'll get a crown.
cancel: Oh. Okay. No, that's fine. I'll... I'll put my coat back on its hook.
mustgo: I've got to go, I've got dough waiting for me. That was so nice. That was so much nicer than sleeping.
forgive: Okay. Thank you for saying it. Next time tell me first, and then I can be sad on purpose.
over: I think we've stopped, haven't we? You and me. I kept making two teas. I'm going to go back to making one. You're still allowed in for buns.
over2: Then I think you should go, and I'll go and see to the ovens. I'm not cross. I'm just not very good at sharing. I thought I would be.
t_rec: You're on the noticeboard at the post office. I drew you a hat. It looks nothing like you now.
at_mill: Oh, look at the WHEEL! That's a real one! That's been going round since before there were clocks in it!
at_wind: Hello, Mr Oake! He can't hear me. Hello, Mr Oake!
at_pier: Somebody's frying something. No. Two things. The second one's better.
at_orchard: Can we just stand here? It smells like a pie that hasn't happened yet.`);
HEART.more('nyx',`talked: That's my words for the day. I only get about two hundred.
notyet: I don't know you. I know your shoes. Shoes isn't enough.
twogifts: Two in one day? What've you done?
cancel: Fine. I'd already picked the lock on the place. It's just sitting there, open. It's fine.
mustgo: I'm off. Don't watch me go, you won't see it, you'll only feel stupid.
forgive: Yeah. All right. You've got one of those. That was it. That was the one.
over: I'm changing the locks. It's not a threat, it's just what I do. It was good, some of it. Second drawer down, there's your spare key. I never cut you a copy.
over2: Right. Well. I've been in and out of better places than this. Mind how you go.
t_rec: There's a file on you. I've read it. The handwriting's shocking, and so's the parking.
at_needle: Fifty-six metres, and one bloke with a torch. Look at it. It's gagging for it.
at_palm: Glass house. Whole house. Made of glass. I'd be embarrassed to rob it.
at_golf: That fence is for show. The members know it, the foxes know it.
at_nine: ...Oh, hello. That's a DOOR.`);
HEART.more('ada',`talked: My brain's full! It's a good full! I need to go and sort it into piles!
notyet: I don't have enough data on you yet. I've got one data point. It's nice! But it's a dot.
twogifts: Another one? That's a sequence! What comes next? No, don't tell me!
cancel: Oh. Right. Null result. That's okay. That's still a result.
mustgo: I've got to go, I've got forty scripts to mark. I'll be marking them, but I'll be thinking about this.
forgive: Okay. That was a proper answer. It had a subject and a verb. I'm still a bit sad, but it's going down.
over: I've done the graph, and I don't want to show you, because it only goes one way. I think we were a really good first half of something. Come to Thursdays. Please do still come to Thursdays.
over2: I thought I might be a person who's fine with that, so I waited, to see. And I'm not. That's all right. That's something I know now.
t_rec: Did you know that your police number's a prime? I'm not saying it's good. I'm just saying it's a prime.
at_clerks: Don't count them. DON'T count them. ...I've counted them.
at_obs: Every one of those is a number, and nobody's told it. Isn't that lovely?
at_nine: Those markings are in base eleven. Why would anyone... WHY WOULD ANYONE. I love this place.
at_parade: The odds on that machine are appalling. Look at the size of that claw! It's a lie with a string on!`);
HEART.more('priya',`talked: That's enough for one day. I'm not used to being asked things. It's like using a muscle.
notyet: No. Nothing personal. I've known you for nine minutes, and for four of them you had your back to me.
twogifts: One's a kindness. Two's a pattern. Save it for tomorrow.
cancel: Understood. I'd told someone where I'd be, for once. I'll untell them.
mustgo: I need to be in before eleven. It isn't a rule. It's just when I start counting cars.
forgive: Thank you. I'd rather have a bad fact than a good guess. Don't make me guess.
over: I've been waiting for you to come round, and tonight I noticed that I was waiting the way that I used to wait. I don't do that any more. I'm not angry. I'm locking up.
over2: Then no. I'm sorry. I like to know who's got a key.
t_rec: Your record came up in a search I was running. I closed the tab. Then I opened it again and I wrote "misunderstood" in the margin.
at_marsh: Nobody can come up behind you here. You'd hear their boots a mile off. It's bliss.
at_sun: That's the hut. Two in the morning. Can you hear it humming? Terribly polite.
at_boats: Water on three sides. One road. Very good. ...And it's pretty, as well.
at_parade: Forty cameras, and nobody's watching any of them. It's a shame. It's a nice night.`);
HEART.more('juno',`talked: I've got to go live, I've got to go live! Save it! Hold that thought! Write it on your hand!
notyet: I don't know you know you! I just know you! There's a bit in between!
twogifts: AGAIN? Are you dying? Am I dying?
cancel: Oh. That's okay! That's totally okay! I'm doing the voice, but it's okay!
mustgo: I've got to shoot off, my mum's ringing at nine and if I don't pick up she calls the café.
forgive: Okay. Okay! That was a real sorry, I can tell, you didn't do a face. Come here. Don't do it again, though.
over: Hey. So. I don't think I'm on in your head any more. You know? Like I'm a tab you've got open. I'm going to close it, 'cos you won't. Still mates? Still crisps?
over2: Oh, wow. Okay. Um. I've got no bit for this. I'm going to go. I'm going to go before I do a bit.
t_rec: You've got a MUGSHOT! It's your best photo! You look so SURPRISED!
at_pier: SMELL THAT! That's DOUGHNUTS! That's a DOUGHNUT WIND!
at_fest: It's so LOUD! I can feel it in my FILLINGS! I LOVE it!
at_magnus: Look at him! He's got a moustache made of LIGHT BULBS! Who WAS he? I want to BE him!
at_light: It's gone all quiet. I'm okay. I'm okay with it. I'm okay. ...Can I just hum?`);
HEART.more('kit',`talked: I need to go and be quiet for a bit. It's not you. It was nice. It's just that I've used it all up.
notyet: I'm sorry. I'm not very good at quickly.
twogifts: That's two. I've only got the one shelf.
cancel: Okay. That's all right. I'll hang it back up. The dress, I mean.
mustgo: I'd better go. I've got thirty-one tails to stuff. That's a real sentence.
forgive: Thank you. I'd made up a whole person who didn't mind. I'm glad I don't have to be her.
over: I think I've been wearing this one for a while after it stopped fitting. I kept letting it out. I'm going to stop now. You were kind to me. I'm going to keep the coat pattern.
over2: Oh. Then I'll... I'm going to go behind the rail. I think that I'll be there for a while.
t_rec: I saw your picture at the station. They'd got your collar all wrong. I nearly asked if I could fix it.
at_marsh: Shh. There. Third post along. Look at the NECK on him.
at_crescent: All those curtains. I want to go in every one of these houses and feel their curtains.
at_magnus: Somebody sewed that. That whole big top. By hand. Look at the size of the stitches.
at_vans: Oh, no. There's a rack. There's a rack of coats. Hold my bag. I'll be a minute. I'll be an hour.`);
HEART.more('rin',`talked: I'm all talked out. I've got about one word left, and I need it for the bus driver.
notyet: I'm a bit shy, still. Ask me when we've shared a packet of something.
twogifts: Two! You'll have to stop. I'll cry, and I'll rust something.
cancel: Oh. All right. I'll eat both the picnics. I'll be brave about it.
mustgo: I've got to go and be at work. Look after yourself. There's a worm in your pocket. I put it there earlier.
forgive: Thank you. It's better out than in. That's what I tell the laptops.
over: I've been looking at this for a while, and I don't think that it's broken, I think it's just finished. That's allowed. Things can just finish. Please still bring me your laptop.
over2: Ah. No. I don't think I can. I'd only be sad in the corner, and you'd be able to hear the wrappers.
t_rec: They've got you on their computers. I know, because I fixed their computers. I didn't touch it! I just waved at you.
at_services: This is my favourite place in the world. Look at the CARPET.
at_lido: Is it deep? I don't mind that it's deep. I'd just like to know.
at_fest: There are balloons. There are SO MANY BALLOONS. Which way's the exit? Hold my hand.
at_drive: Back row or front row? Front row. You can smell the popcorn machine.`);
HEART.more('bea',`talked: That'll do for now, love. I've got to save some for the paying ones.
notyet: You're all right, but I don't know you from a bar stool, love. Give it a week.
twogifts: Another? Give over. I'll start to think that you want something.
cancel: Right you are. I'll go and tell my shoes.
mustgo: I've got to open up, or Quin'll do the specials board, and he can't spell "chicken".
forgive: Thanks, love. I've heard a lot of sorries across that bar. That's one of the good ones.
over: I went to draw you last night, and I couldn't get you. I'd forgotten the way your mouth goes. I think that's how you know, isn't it? No hard feelings. There's a drink here for you, any time, and you'll be paying for it.
over2: I see. No. No, thanks, love. I've been the second-best chair in the house before.
t_rec: You've got a record! I've put you up behind the bar. You're between the darts team and the teeth.
at_light: I've not got a white that white. I'd have to leave the paper alone.
at_vine: You sit down, and somebody comes to YOU. They come to YOU, and they ask what you'd LIKE. I'm going to faint.
at_marsh: Look at that. That's four greys and a mistake. That's the best sky I've ever seen.
at_clerks: They look like last orders. Nine blokes who won't go home.`);
HEART.more('mira',`talked: That's all I can say without knowing what you'll say next. Tomorrow.
notyet: I don't go anywhere with someone I can't guess. And I can't, yet. It's very annoying.
twogifts: Again? People who give two things in one day are usually about to leave.
cancel: I see. I'd got as far as the platform. No, it's all right. I know my way back from platforms.
mustgo: I have to go. I'd rather leave before I want to. It's a system.
forgive: Yes. I heard it. That one was true all the way down.
over: You stopped looking up when I came in. It was the ninth. I waited a while to be sure. I'm not going to make you say it, I know how much you'd hate that. Take care of your left shoulder. You sleep on it.
over2: I knew before you'd finished breathing in. No. I spent a long time being somebody's other thing.
t_rec: Two constables were discussing you on the up escalator. One of them's rather on your side.
at_light: She let me hold the switch. I was nine. I thought that I was doing it all.
at_needle: You can hear all of it from up here, and none of it. I could live on a hill like this.
at_beach: Nobody's ever told a secret on a beach. It's too windy. You'd have to shout.
at_boats: It's very still. I keep waiting for it to say something.`);
HEART.more('saoirse',`talked: I've to file by six. Hold the rest of it. Hold it exactly like that. Don't let anyone else ask you.
notyet: I don't go off with a source till I've checked them out. Give me a day. I'll have your school reports.
twogifts: Two in a day? That's not a gift, that's a campaign.
cancel: Cancelled. No reason given. D'you know what I do to people who give no reason? ...No, go on. It's grand.
mustgo: I've to run. There's a councillor who only lies before ten.
forgive: That's a full retraction, on page one, in the same size type. I'll accept that.
over: I'll say this straight. There was a story here, and it's gone cold, and I've kept ringing it. I'm going to put it in the cabinet now. Not under "S". I'll put it somewhere I'd be glad to find it.
over2: No. I'd only investigate. I'd be awful. I'd have a wall.
t_rec: I've read your record. The spelling! "Suspishious". I'm running that. I'm not running that.
at_dam: See that sign? "Water quality: good." Who says? Good compared with WHAT?
at_stadium: There's a man there in a scarf who knows something about the turnstiles.
at_marina: Forty boats. Nine names on the lot. Eight of them are the same fella.
at_golf: Every bad thing that's ever happened in this city was agreed right over there, by that flag.`);
HEART.more('sunny',`talked: I've got nine things flashing. NINE. I'm so sorry. You're the only one that isn't.
notyet: I'd love to, but I don't really know you yet, and I've only got about four hours a week.
twogifts: Again? You've got to stop, I've not got anything to give you! Do you want a cable?
cancel: Oh, okay. No worries. I'll just go and stand in the server room. It's warm.
mustgo: That's me. I'm back on at six. Can you walk me? You don't have to talk. Just be on that side.
forgive: Thanks. I'll write it down, and I'll put "resolved". I'll put "resolved, monitoring".
over: Hey. I think we've dropped. It's nobody's fault, it just happens to long lines. I didn't want to just let it time out, so. This is me saying it. I hope you sleep.
over2: I can't. I'm on call for four hundred and six people. I needed there to be one place where I wasn't in a queue.
t_rec: You've got a police record! You're in the shared drive! They've put you in the folder with the Christmas rota!
at_camp: Is that... no bars. There's no BARS! Look! Look at my phone! It's just a CLOCK!
at_boats: Can we lie down? Not for any reason. Can we just lie down on that?
at_sun: Forty thousand panels. That's a lot of plugs. No. No! I'm looking at the FLOWERS.
at_plots: That's my marrow. Say hello. He's called Gateway.`);
HEART.more('tilly',`talked: I must get back to my beetles. They don't mind, but I do.
notyet: Oh! I don't think I know you quite well enough. I'd worry about it the whole time, and I'd drop something.
twogifts: Another one? Oh, no, no. I haven't written the label for the first one!
cancel: Never mind! These things happen! I'll just take my hat off.
mustgo: I'd better go home. The kiln's on, and it gets anxious.
forgive: Thank you. It's only a crack. I'm quite good with cracks. You put a bit of gold in.
over: I've been sitting here trying to mend it, and I've got all the bits, and there just isn't a join. I don't think it's broken. I think that it was two things. You'll always be on the wall here. You'll be in a very good light.
over2: Oh. No, I don't think I could. I'd be so polite about it, and it'd make me ill.
t_rec: I saw your notice at the station! I corrected the punctuation. I hope that's all right.
at_magnus: Oh, the ironwork! Look at the ironwork! Somebody's put a tiny snail on every single bracket!
at_chapel: There's one of mine up here somewhere. I remember the pork pie.
at_dot: They've got it upside down! The big dish! No, they haven't. I have.
at_light: That lens is older than the Queen of anywhere. I'd like to be left alone with it and a very soft cloth.`);
HEART.more('petra',`talked: Enough mouth. Now hands. Come back tomorrow.
notyet: I don't get in with people I don't know. I've been the person they shouldn't get in with.
twogifts: Two! Is one of them stolen? Which one? I won't be angry. I'll be interested.
cancel: So. Okay. I'll put the good engine back in the bad car.
mustgo: Hob's on his own with a gearbox. If I don't go he'll sing to it.
forgive: Good. You said it with your real face. Now it's done. I don't keep a thing in the workshop if it's done.
over: I listened, and it's not running any more. We can keep turning the key, but that's just noise. It was a good one! It did so many miles! Go. Close the door nicely.
over2: No. I don't share a car, and I don't share a spanner, and I don't share this.
t_rec: You have a RECORD! I did fourteen, and I've got nothing! It isn't fair! Is there a certificate?
at_quarry: Oh. Oh, look at that RAMP. Who left that here? For ME?
at_kart: He's seen me. He's putting up the sign. "NOT HER". Hello, Clive!
at_services: Forty lorries, all asleep. Listen to them ticking. It's like cows.
at_field: That one. With the yellow wing. I could have that in the air by Thursday.`);
HEART.more('astrid',`talked: I'll be quiet now, if you don't mind. Stay, if you like. You can be quiet as well.
notyet: I think that we've only just made contact. Let's not rush the handshake.
twogifts: Oh, another? One a day, dear. I like to have something to look back at.
cancel: Received. No, it's quite all right. The sky'll keep. It's very good at that.
mustgo: There's a pass at twenty past. I'd like to be under it. You were lovely company. You didn't interrupt once.
forgive: Thank you. That came through very clearly, and I know it was a long way to send it.
over: I think we've each gone behind something. It isn't anybody's doing, it's only how orbits go. I'll leave the set on. If you're ever passing, I'd be so pleased to hear you say hello.
over2: No, I don't think so. I've quite a small receiver. There's really only room for the one.
t_rec: I heard your name on the police band. They pronounced it beautifully.
at_obs: Home. Look up. No, higher. There. Good evening.
at_needle: That's a very vulgar amount of power. You can hear it in your teeth. I'm so jealous.
at_dot: Four dishes, all pointing at the same bit of nothing. I wonder what they think that they'll hear.
at_light: Three seconds on, and nine off. Somebody chose that, you know. Somebody sat down and gave it a rhythm.`);
HEART.more('yuki',`talked: ok that's my social done. i've got like one percent left and it's for the walk home
notyet: um. no? sorry. you're level one.
twogifts: that's two in a day. that's got to be a glitch. i'm not reporting it
cancel: k. it's fine. i'd already done the route in my head. it was a good route
mustgo: i've got a thing. there's a run at midnight. you can watch? you don't have to. you can, though.
forgive: ok. thanks. saved over it. it's gone.
over: i think you stopped playing and left the controller on. i did that thing where i kept going anyway in case you came back. it's fine. gg. it was a really good one. i'm keeping the save
over2: no. sorry. i don't do three player. i'm bad at it. i'd just stand in a corner
t_rec: you've got a RECORD. you beat me to it. what category
at_parade: ok. that one, that one, not that one, that one's rigged. the fishing one's for babies.
at_nine: this is a secret level. this is LITERALLY a secret level. don't touch anything. touch EVERYTHING.
at_kart: you can cut the third corner. there's a gap in the tyres. nobody's found it. don't tell petra.
at_clerks: the draw distance on this is insane.`);
HEART.more('vesper',`talked: Hush, now. Always leave a little in the glass.
notyet: Darling, we've barely been introduced. At least let me find out that you're unsuitable.
twogifts: Two? Darling. One's charming. Two's a payment plan.
cancel: Naturally. Things come up. I've used that one myself. I had the earrings in and everything.
mustgo: I must fly. I've a room full of sad men, and they do so hate to be kept waiting.
forgive: Well. You said it without a drink in your hand. I've married into less.
over: I've always been so good at leaving, and now I find that I've been left, by inches, by somebody who's too nice to say so. So I'll do it for you, darling. There. Wasn't that elegant? I shall be wretched until Thursday.
over2: No, darling. I've been the other suitcase. I know just how it gets carried.
t_rec: A record! How divine! Do they do requests?
at_marina: I had dinner on that one. The one with the ridiculous horn. I climbed out of that window.
at_parade: Look at it! It's all front! It's all lights and no back to it! I feel so at HOME.
at_vine: One sniffs it, one looks at the ceiling, and one says "Hm." They think that you're a duchess.
at_camp: It's a field. It's... yes. It's a field, darling. Which part of it do we go into?`);
HEART.more('delphine',`talked: I'm out of sincerity. There's a delivery at nine.
notyet: I don't know who you're with, what you want, or who does your hair. Another time.
twogifts: Two in a day. In my world, that's an inducement.
cancel: I see. "Unforeseen circumstances." I invented that one. It's always somebody's lunch.
mustgo: I've a seven o'clock in the morning with a man who says "synergy". Pray for me.
forgive: That was a proper apology. It had no "if" in it. Do you know, I charge people four figures to be shown how to do that.
over: I've written this nine times, and I've taken something out each time, and here's what's left. I was happy. It's stopped. Thank you. D.
over2: No. I've spent my life standing next to things while somebody explained that they were fine.
t_rec: Your police record reads very badly. It's the adverbs. Let me have it for an hour.
at_palm: It's thirty degrees, and nobody can hear a telephone. I'd like to be buried here.
at_crescent: I live there. The tall one. It's got nine rooms, and I use a chair.
at_stadium: They do it again every week, you know. Knowing perfectly well how it'll go. I find that very moving.
at_golf: That's a client. That's a client. That one's a client's alibi.`);
HEART.more('noor',`talked: I'll have to adjourn. I've somebody in a cell who's started to explain himself.
notyet: I'd need to know a great deal more about you. I'd need two forms of identification.
twogifts: I have to declare anything over one a day. That's not true. But it feels as though it ought to be.
cancel: Noted. With regret. I'd put it in ink.
mustgo: I've got to go, I'm in court at nine, and I've still got to do my cuffs.
forgive: I accept that. In full and final settlement. I shan't bring it up in the costs.
over: I gave it every extension that I could think of. I think that we've run out of time, and for once in my life I don't think that it's anybody's fault. No costs. No order. You were very good to me.
over2: Then I'm withdrawing. With great respect. I've seen how joint custody goes.
t_rec: I've read your charge sheet. There are four errors on the first page. I've had it framed.
at_clerks: Nine of them, in a ring, not moving, for four thousand years. I've been before that bench.
at_hall: That's an illegal hedge. It's a foot over. I'm not saying anything. It's a FOOT over.
at_beach: I don't have to be anywhere. I'm looking for my watch, and I don't have to be anywhere.
at_village: The hall minutes go back to 1911. There's a dispute about a goose. It's still open.`);
HEART.more('fern',`talked: I've said more today than I did in April. I'd better go and tell it to the beans.
notyet: I don't, with people I've just met. I hope you don't mind. The roses are nice, just there, if you want to sit.
twogifts: You gave me one already. I'm still looking at it.
cancel: That's quite all right. It'll rain, anyway. I'll be glad of the rain.
mustgo: It's getting on. The birds have gone in. I like to go in when they do.
forgive: Thank you. It's a clean cut, that. A clean cut heals. It's the ones that you hide that go bad.
over: I think it's gone over. It does that. You mustn't be sorry, it flowered for ages. I'll keep the seeds. The gate's still on the latch for you. It always will be. It's just that I shan't be listening for it.
over2: No, love. I don't think that I'd be able to breathe. I'm glad you asked me out loud, though. You've no idea.
t_rec: There was a policeman at the gate about you. I gave him a cabbage. He forgot what he'd come for.
at_palm: Mind the big one's leaf. He's sulking. I moved his chair.
at_orchard: They've been pruned by someone who loves them. You can always see it. It's in the elbows.
at_marsh: Listen. ...No, it's stopped. It heard us being pleased.
at_crescent: That wisteria's a hundred and forty. It's holding up the house. They think it's the other way about.`);
HEART.more('wren',`talked: I've got to MOVE! I've been standing still for ages! My legs are going funny!
notyet: I don't know you! You might be weird! Do a cartwheel! ...No, still no. But that was good!
twogifts: ANOTHER one? You're mental! I love it!
cancel: Aw. Okay. No, it's fine! I'll just go in the sea! I was going to go in the sea anyway!
mustgo: Got to go! Up at five! Pool doesn't open itself! It sort of does, but I've got to be there!
forgive: Yeah. All right. Okay. I kicked that bin really hard, though. You owe a man a bin.
over: Right, I'm just going to jump in. I don't think that we're a thing any more. I think we got out and nobody said. It's okay! I've had a cry and I've had a swim. Are we mates? We'd better be mates. You still can't float.
over2: No. I can't. I'm rubbish at losing people a bit at a time. I'd rather do it all in one go.
t_rec: You've got a RECORD? For CRIME? Did you RUN? How FAR?
at_cove: This is my best one. This is my secret best one. You can't tell ANYBODY. Last one in's a KIPPER!
at_lido: Look at it! It's so BLUE! It's so COLD! There's a man in it who's BLUE!
at_light: Nell brought me up here once. She told me that the lamp was a trapped moon. I believed her till I was TWELVE.
at_dam: You're not allowed to swim in it. I've asked. I've asked LOADS.`);
HEART.more('pia',`talked: I've lost my place. I need to go back to the start of the page. Tomorrow?
notyet: Oh! I don't really know you yet. I know your footsteps. They're nice! But I don't know the rest of it.
twogifts: Another one! You'll have me doing an encore!
cancel: That's okay! That's fine! I'll just... it's a rest. It's only a rest. They're part of it.
mustgo: I've got to go, it's the last train, and it's got a really good squeak.
forgive: Okay. Thank you. It's resolved. That's a real thing, in music. It goes "nngh", and then it goes "ahh".
over: I've been playing your tune, and it's got an ending now. I didn't put one in. I just got to it. It's a really nice one. It isn't sad. It goes down a step, and then it holds. Come and hear it, some time. Stand up, though.
over2: Oh. I don't think I can do a trio. I'd just keep stopping to listen.
t_rec: I heard them reading out your name at the station! I put a bit of harmony under it!
at_chapel: Clap. Go on, clap once. ...Hear that? It's still going. It's STILL going.
at_magnus: That organ's got a wrong note, and it's been wrong for a hundred years. It'd be awful if they fixed it.
at_fest: They're all sat on the grass! That's not chairs! I can do GRASS!
at_wind: It creaks in six-eight. The whole windmill's a JIG.`);
HEART.more('linda',`talked: I believe that's time. No actions, no owners. Lovely.
notyet: I hardly know you. I spent thirty-one years going to things with people I hardly knew.
twogifts: Another? I'm going to have to buy a shelf.
cancel: Quite all right. I'd only moved my whole life round to make room for it. I'm teasing. A little.
mustgo: I'm going home, to do nothing at all, very slowly.
forgive: Thank you. You did that in one sentence, and it didn't have the word "however" in it.
over: I shall say it, since I've learned what it costs not to. I think that we've drifted, and I'd rather wave than pretend I haven't noticed. I had a wonderful time. I was irresponsible on nine separate occasions. I've listed them.
over2: No, my dear. I've sat on enough committees.
t_rec: I've seen your record. I used to do appraisals. I'd have put "shows initiative".
at_golf: That sign says "Forward planning". I aim for the "P".
at_magnus: That's my bench. That's my bench, and that's the corner. There. Did you see their FACES?
at_marina: That one's called "Deferred Income". That one's "Bonus Time". It's a very sad harbour, if you can read.
at_beach: I had a picture of this beach on my computer. For eleven years. I used to minimise things to look at it.`);
