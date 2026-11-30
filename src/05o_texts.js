/* ============ TEXTS THAT WANT A REPLY ============
   TEXTQ[g+'_'+i] arrives the part of the day after you see scene i of g's route. Answer in Messages.
   Each reply has its own answer back, and moves closeness. */
function tqAdd(g,i,t,...r){TEXTQ[g+'_'+i]={t,replies:r.map(([t,a,n])=>({t,a,fx:{[g]:n||3}}))}}
/* delivered at the start of the next part of the day, never in the middle of a scene with them */
function tqQueue(g,i){for(const k of[g+'_'+i,g+'_'+i+'b'])if(TEXTQ[k]&&!S.f['tq_'+k]){S.tqp=S.tqp||[];if(!S.tqp.includes(k))S.tqp.push(k)}}
function tqFlush(){if(!S||!S.tqp||!S.tqp.length)return;const l=S.tqp.splice(0);for(const k of l)textQ(k.split('_')[0],k)}
tqAdd('ellie',1,'I put her napkin up. The moth one. On the wall behind the till, in a little frame from the pound shop. Is that weird? A man asked what it was and I said "a regular".',
 ['Not weird. Perfect.','Good. Because I\'ve also kept her table. Indefinitely. Mr Demir says I\'m running a museum.',4],
 ['She\'d have hated being on a wall.','She would! She\'d have drawn a moth over it. I\'m keeping it anyway. She can haunt me about it.',3]);
tqAdd('ellie',2,'The croissants this morning had 243 layers and I counted them in my head while I was folding and thought about you the entire time. That\'s all. That\'s the text.',
 ['I thought about the layers too. Mostly the butter.','Correct. The butter is the point. Everything else is just there to hold the butter up.',4],
 ['That\'s the nicest text I\'ve ever had.','Then you\'ve had very boring texts. I\'m going to send you better ones. Prepare yourself.',5]);
tqAdd('nyx',1,'Your staff card twin works on every door in this building except the one I actually wanted. Which is the gym. Who locks a gym.',
 ['Rich people who don\'t want to be seen on a treadmill.','Ha. Okay. That\'s good. That\'s the correct answer. You\'re learning.',4],
 ['Why do you want the gym?','I don\'t. I want to know why it\'s locked. That\'s the whole job. That\'s the whole personality.',3]);
tqAdd('nyx',3,'I rang Jamie. Didn\'t tell him anything. Just asked about the garden centre. He talked about compost for twenty minutes. Best phone call of my life.',
 ['Tell him one day.','Maybe. One day. When I\'m braver. You\'re a bad influence. Keep being one.',5],
 ['Twenty minutes of compost. Living the dream.','He\'s very passionate about mulch. I didn\'t know. Thirty years and I didn\'t know.',4]);
tqAdd('ada',1,'I\'ve made a challenge for you. It\'s in your inbox. It\'s a picture of a duck. The flag is in the duck. Good luck. (It\'s not in the duck.)',
 ['Is it in the duck?','IT IS IN THE DUCK. I lied. That\'s part of the challenge. Social engineering.',4],
 ['I\'m not falling for the duck.','You\'re no fun. You\'re correct, but you\'re no fun.',3]);
tqAdd('ada',3,'Told my mum about 2022. On the phone. She said "I know, darling, you told me in your sleep in 2023." I have so many questions.',
 ['Mums know everything.','THEY DO. It\'s a security nightmare. Mums are the original Moth.',4],
 ['How did she take it?','She said "did you eat today". That was it. That was the whole response. I cried for an hour.',5]);
tqAdd('priya',1,'Your threat model is still on my desk. I\'ve added a line. "Rule four: let people help." I hate it. It\'s correct.',
 ['Does that rule apply to you?','No. Rules are for other people. ...that\'s a joke. It applies to me. I\'m working on it.',5],
 ['I\'ll frame it.','Don\'t frame it. Shred it. It\'s a threat model. Burn after reading. Then frame the ashes.',3]);
tqAdd('priya',3,'Thank you for not saying anything. In the quiet room. Most people say something. You didn\'t.',
 ['You didn\'t need me to.','No. I didn\'t. And you knew. That\'s rarer than a good password.',5],
 ['Anytime.','I\'ll hold you to that. I keep records. You know I keep records.',4]);
tqAdd('juno',1,'chat has made you an emote. it\'s a little hood. 4000 people have used it in 20 mins. you are a meme now. im sorry. im not sorry',
 ['Delete it.','I can\'t delete it. It belongs to the people now. It\'s bigger than both of us.',2],
 ['Use it responsibly.','Responsibly?? On MY channel?? ...okay. Okay. I\'ll use it responsibly. Wholesome hood only.',4]);
tqAdd('juno',3,'June. Not Juno. Thank you for calling me June in the arcade. Nobody has in six years.',
 ['Night, June.','Night. Night night. Okay. I\'m going to scream into a pillow now. Good scream.',5],
 ['I like June.','June likes you. Juno also likes you but Juno would say it with seven emojis.',5]);
tqAdd('kit',1,'One of the LEDs you soldered is the brightest one on the left wing. I\'ve named it after you. I didn\'t ask. That\'s how naming works.',
 ['I\'m honoured.','You should be. The others are called things like "Left 14" and "Annoying".',4],
 ['What did you name it?','Your handle. In capitals. It\'s a very bright LED, it can take capitals.',4]);
tqAdd('kit',3,'Wore the armour to breakfast. Took the helmet off to eat. A man at the next table said "you\'re very tall" and I said "yes" and that was the whole thing. Progress??',
 ['Huge progress.','HUGE. I said one word to a stranger with my actual face. I\'m basically a public speaker now.',5],
 ['What did you have for breakfast?','Beans. In armour. Never again. The beans got everywhere. I mean everywhere.',4]);
tqAdd('rin',1,'Update: I am being extremely adequate. I have been adequate at this laptop for four hours. My boss thinks I\'m struggling. I\'m eating worms.',
 ['Keep being adequate.','I will be the most adequate analyst Bastion has ever seen. They\'ll write about my adequacy.',4],
 ['How many worms?','Three. The metre ones. I\'m vibrating. It\'s fine.',3]);
tqAdd('rin',2,'I\'ve ironed the skirt. For Monday. I\'ve also ironed the suit. Just in case I chicken out. I\'m not going to chicken out. I ironed both.',
 ['Iron both. Wear the skirt.','Okay. Okay. Both ironed, one worn. That\'s a plan. That\'s a threat model.',5],
 ['Whatever you wear, they\'re lucky to have you.','They\'re not, but thank you, I\'m going to screenshot that and look at it in the lift.',4]);
tqAdd('bea',1,'Drew you again. From memory. You\'re harder from memory. You keep moving in my head.',
 ['Send it?','Absolutely not. You only get to see the finished ones. That\'s the rule. I made it just now.',4],
 ['Sorry for moving.','Don\'t be sorry. It\'s a good problem. Most people sit very still in my head.',5]);
tqAdd('bea',3,'Room 14 is open late on Thursdays. If you ever want to see something with my name nowhere on it.',
 ['It\'s a date.','...it is, isn\'t it. Huh. Okay. I\'ll bring a pencil and we\'ll write my name on the wall. Small.',6],
 ['I\'d love to.','Good. I\'ve never taken anyone. I\'ll stand next to it and look smug.',4]);
tqAdd('mira',1,'The cat\'s called Kernel and it hates me. I went to the neighbour\'s to see it. It hissed. It\'s her cat. It knows.',
 ['Give it time.','I\'ve been giving everything time for twelve years. Fine. The cat can have a week.',4],
 ['Cats know everything.','Cats and mothers. I\'ve met both now. I\'m outnumbered.',4]);
tqAdd('mira',3,'I\'ve told you something I haven\'t told anyone. Don\'t make me regret it.',
 ['You won\'t.','No. I don\'t think I will. That\'s the most frightening thing anyone\'s ever said to me.',6],
 ['I\'ll keep it.','Like her. Keep it like her. No. Better than her. Keep it like someone who doesn\'t write it down.',5]);
tqAdd('saoirse',1,'(Dave Plumbing): Your tap\'s fixed. In plumbing terms that means I\'ve had a good afternoon. Coffee tomorrow?',
 ['Yes. Bring a wrench.','I don\'t own a wrench. I own nine notebooks. Same thing in a crisis.',5],
 ['Who is this?','Ha. Good. Very good. That\'s exactly right. Coffee tomorrow, Dave.',4]);
tqAdd('saoirse',3,'I don\'t usually tell people about 2021. I don\'t know why I told you. I think it\'s because you didn\'t ask.',
 ['Thank you for telling me.','Off the record, I\'m glad I did. On the record, no comment.',5],
 ['Is he okay? The man?','He sends me a card at Christmas. He signs it from his dog. I don\'t know what that means. I think it means yes.',5]);
tqAdd('sunny',1,'Network\'s still up. Thanks for the stare. You can come and stare at the screens any night. It\'s very romantic. It isn\'t. It\'s a NOC.',
 ['Best date I\'ve had all year.','Then you\'ve had a terrible year. Same. Come back tomorrow, I\'ll bring two coffees.',5],
 ['I\'ll bring the coffee.','Proper coffee? Oh, you absolute legend. Bring two. Bring three. Bring a vat.',4]);
tqAdd('sunny',3,'I wrote it down. The hospital thing. All of it. Sent it to the regulator at 4am. They\'ll hate me. Good.',
 ['Proud of you.','Don\'t. I\'ll cry in the NOC and the servers will think it\'s a leak.',6],
 ['Forty thousand people.','Forty thousand people. Yeah. Took me two years. Took me two minutes to send. Funny that.',5]);
tqAdd('tilly',1,'Your badge says you\'ve been near my badge four times today. I checked. I shouldn\'t have checked. I\'m telling you I checked because otherwise it\'s creepy.',
 ['It\'s still a bit creepy.','IT IS. I know. I\'m sorry. I\'m deleting the log. I\'m keeping the number. Four.',4],
 ['Five, now. I\'m outside.','...oh. Oh! Hello! Come in! I\'ll put the kettle on! Mind the flux!',6]);
tqAdd('tilly',3,'I said it to a person. For the first time. It\'s been twenty years and it was you and a microscope light. Thank you.',
 ['It wasn\'t your fault.','I\'m trying to believe that. I\'m at about forty percent. Up from zero. That\'s a lot of percent.',6],
 ['Any time, Tilly.','Don\'t say any time, I\'ll take you up on it. I\'ve got a lot of twenty years to get through.',5]);
tqAdd('petra',1,'The red wire was a joke. There is no red wire. There\'s never a red wire. I\'ve been saying "don\'t touch the red one" for four years and nobody\'s noticed.',
 ['I noticed.','You did not. You touched it twice. It\'s not a wire, it\'s a shoelace.',4],
 ['Legend.','I know. I KNOW. It\'s the longest joke I\'ve ever told and you\'re the first person I\'ve explained it to.',5]);
tqAdd('petra',3,'Took the Škoda for a wash. First time in three years. It doesn\'t look right clean. I miss the dirt. Is that a metaphor? I don\'t do metaphors.',
 ['It\'s definitely a metaphor.','Ugh. Fine. It\'s a metaphor. I\'m getting it dirty again tomorrow.',4],
 ['Clean suits it.','You\'re just saying that. ...it does a bit. Don\'t tell it.',4]);
tqAdd('astrid',1,'The weather satellite went over at 21:14. It sent a picture of the clouds over the Quarter. You\'re under one of them. I checked.',
 ['Which one?','The third one from the left. It looks like a teapot. You\'re under the teapot.',5],
 ['Send me the picture.','Sending. It\'s grey. It\'s the nicest grey I\'ve ever seen. I\'m sorry, I\'m very tired.',4]);
tqAdd('astrid',3,'Four words. "You were right." Plus one. I\'ve been saying it to myself all day. It\'s working. It\'s embarrassing how well it\'s working.',
 ['You were right.','Five words again. Stop it. Don\'t stop it.',6],
 ['It should work. It\'s true.','I know it\'s true. I\'ve always known. I just needed someone else to know it out loud.',5]);
tqAdd('yuki',1,'Played Galaga for three hours. Didn\'t beat KERNEL. Didn\'t try. Just played. Is that what normal people do with games? Just play them?',
 ['Yes. That\'s the whole idea.','WILD. Okay. I\'m going to just play something. Nothing\'s timed. I feel naked.',4],
 ['Did you have fun?','I think so? I didn\'t look at a timer once. I don\'t know who I am.',5]);
tqAdd('yuki',3,'Watched the clip again. Alone this time. It was worse alone. Come and watch it with me again sometime. It\'s better with you there.',
 ['Anytime.','Okay. Okay. Don\'t say anytime, I\'ll take it literally, I\'m a speedrunner.',5],
 ['Or we could just not watch it.','...yeah. Yeah. We could just not. That\'s an option, isn\'t it. I forgot that was an option.',5]);
tqAdd('vesper',1,'Darling. Victor asked how it went with you tonight. I told him you were "very guarded". Do try to stay that way. It\'s good for both of us.',
 ['I\'ll be a fortress.','A fortress. How dull. How sensible. Good.',4],
 ['Are you all right?','Nobody asks me that. Ask me again tomorrow. I might have an answer.',5]);
tqAdd('vesper',3,'If you used the numbers, I don\'t want to know. If you didn\'t, I don\'t want to know. I\'d like to know.',
 ['You don\'t want to know.','I knew you\'d say that. That\'s exactly right. That\'s my favourite answer.',5],
 ['Thank you, Vesper.','Don\'t thank me, darling. I just remembered I\'ve got hands.',5]);
tqAdd('delphine',1,'The statement went out. "A private and tragic loss." I read it on the news an hour later and didn\'t recognise it as mine. That\'s new.',
 ['That\'s a good sign.','Is it? I think it\'s a symptom. I\'ll let you know which by Sunday.',4],
 ['Write a true one.','Nobody would print it. ...I\'m going to write it anyway. For a drawer. A very full drawer.',5]);
tqAdd('delphine',3,'Thirty-one names. I said them all out loud tonight in my room. It took four minutes. I\'d never said them out loud.',
 ['That matters.','I don\'t know if it does. But it\'s four minutes I owed. I\'ll do it again tomorrow.',6],
 ['I\'m glad you told me.','So am I. I think. My professional instinct says deny everything. I\'m ignoring it.',5]);
tqAdd('noor',1,'Executor\'s homework: eat something. I\'ll know if you haven\'t. I have a very good sense for executors who haven\'t eaten.',
 ['I\'ve eaten.','You\'re lying. I can tell from the punctuation. Go and eat.',3],
 ['Eating now. Toast.','Toast is acceptable. Toast is the minimum. Proud of you.',5]);
tqAdd('noor',3,'Joseph wrote back. I sent him a photo of the con. He said "you look tired, Noor, eat something". Everyone in my life is telling me to eat.',
 ['Listen to him.','I\'m listening. I\'ve ordered room service. I\'ve ordered two puddings. For legal reasons.',5],
 ['Can I bring you something?','...yes. Yes, you can. Something with chips. I\'ll draft a thank-you.',6]);
tqAdd('fern',1,'Big Susan stung the night manager. He deserved it. I\'m not going to say why. He knows why.',
 ['Good girl, Big Susan.','She is a very good girl. I\'ve given her extra sugar water. Don\'t tell the hotel.',4],
 ['Is he all right?','He\'s fine. He\'s very dramatic. He\'s asked for a day off. Big Susan wins again.',4]);
tqAdd('fern',3,'Thank you for asking my name. You didn\'t need to know it. You asked anyway. That\'s different.',
 ['Fern\'s a good name.','It is. I\'m keeping it. I just liked being asked.',6],
 ['I\'ll ask again when you\'re ready.','I might be ready one day. I\'ll tell you in the garden. Under the lights.',5]);
tqAdd('wren',1,'episode 44 is going to be about you. i\'m joking. it\'s going to be about nell. you\'re in it though. as "a hoodie".',
 ['Credit me as "a hoodie".','You\'re credited. "And a hoodie, without whom." That\'s what it says. I\'ve written it.',5],
 ['Can I hear it first?','Nobody hears it first. Nan hears it first. You can hear it second. That\'s a big honour.',4]);
tqAdd('wren',3,'I took the chain off. In the shower. First time in two weeks. Put it back on after. But I took it off.',
 ['That\'s a start.','It\'s a start. Don\'t make it a whole thing. It\'s a small thing. It\'s a whole thing.',6],
 ['Proud of you.','Shut up. I\'m not crying in the pool hut. I am. Shut up.',5]);
tqAdd('pia',1,'Played it on all four strings today. Gerald on the barriers stopped and listened to the whole thing. Gerald never stops for anything.',
 ['Gerald has taste.','Gerald has a tea for me every morning at five. Gerald is my favourite person after you. Don\'t tell Gerald.',5],
 ['Next time I\'ll stop too.','You always stop. That\'s why I play it when I see you coming.',5]);
tqAdd('pia',3,'Rang my mum. Didn\'t tell her. Asked how she was. She said "how are your recitals". I said "good". Next time.',
 ['Next time.','Next time. When I\'ve played on a real stage again. With my arm up.',5],
 ['She loves you either way.','I know. That\'s the worst part. She\'d be so nice about it. I can\'t stand it.',5]);
tqAdd('linda',1,'For the record, I fixed the printer for the fifth time this morning. Remotely. From a hotel bar. Don\'t tell Gary.',
 ['Your secret\'s safe.','Is it. You\'re the only person at this conference I\'d believe that from.',5],
 ['You\'re wasted in insurance.','I know. I\'ve known for eleven years. It\'s been a very comfortable waste.',4]);
tqAdd('linda',2,'I\'ve told you more this week than I\'ve told anybody in twenty years. Don\'t make a document of it.',
 ['No document.','Good. I\'d have to read it. I read everything with my name on it. It\'s a curse.',5],
 ['Just a short one.','One page. Single-spaced. No bullet points. I\'ll allow one bullet point.',4]);
