# OPSEC Dating Simulator: story bible

Working reference for the story. Spoilers for everything, including the secret.

## The idea in one paragraph

For twenty years CTRL+ALT+CON has had a booth where you can pick up an old phone and tell the Moth a secret.
Nobody knows who the Moth is. The Moth never writes anything down. That's the rule, and it's a lie: the Moth is
Pam Teague, the gentle co-founder who hands out privacy stickers and tea, and she recorded every confession. Pam
is dying. On the Sunday of the 20th con she means to confess to what the founders did to a nineteen-year-old on
the hotel roof at the first con, in 2006, and she has rigged a dead man's switch that will publish her confession
and the whole archive of everyone else's at 16:00. She chooses a nobody to decide what happens to it: you, the
one person at the con nobody has anything on. On Monday night she gives you her key. By Tuesday morning she's at
the bottom of the same wall. The game is about being known. Love asks you to be known, and safety asks you not to be.

**Theme:** to be loved you have to be known; to be safe you have to stay unknown. Every relationship costs you
exposure, and every secret you learn about someone is power you didn't ask for. Exposure kills (Nell),
surveillance meant as care is still surveillance (Pam), institutions protect themselves (Marge), and the only
honest way to hold someone's secret is to give it back (Return to Sender).

**Tone:** warm, funny people in a dark week. The jokes stay, but the week has a body at the start of it
and a girl at the bottom of it. Dialogue is short, specific and British. People interrupt themselves, and nobody
announces their feelings in complete sentences.

## You
`{h}`, IT helpdesk at Brindle & Co Insurance; Flat 1A above Proof bakery on Linden Street. Online you're a
hacker; offline you reset passwords. Your 3 AM forum post ("honestly most firewalls are a joke if you know what
you're doing") got fourteen upvotes and one reply, from packet_pam: "source?". You never answered. That's why Pam
chose you: you didn't make one up. Gender is never stated.

## The past (what really happened)

**2005.** Victor Hale ("vhale", 31) ran with a carding crew; it was raided after someone talked to the police.
The informant was **Pam** ("packet_pam", 33), who'd been caught on the edge of it and gave names to save herself.
Victor spent a year hunting the narc.

**July 2006, CTRL+ALT+CON 1.** Forty people in the Halcyon Hotel's basement function room, the **Undercroft**
(then a cheap hotel; sealed in the 2010 renovation). Founders: **Marge** (43, university sysadmin), **Pam**,
**Linda Ashworth** ("halflight", 34), **Owen Pryce** (24, did the website) and **Victor**. Also there:
**Tilly Marsh** (18) and her new friend **Nell Calloway** ("lacewing", 19), who busked violin at Central Station
and once babysat Pam's daughter Mira.

Last night: a drunk game called **Own the Room**, hosted by vhale: dig up something true about another attendee
and put it on the projector. Tilly, worried, had told Pam that Nell had been arrested at 17 for something small.
Victor was getting close to finding the narc, so Pam gave him a name that wasn't hers: lacewing. At 01:00 the
projector said **NARC IN THE ROOM: lacewing**. Owen started the chant. Nell ran up to the roof. Pam followed her,
and Owen followed Pam. On the plant deck (no railing then), Nell was on the phone, saying she'd report the game.
Owen grabbed for the phone and she stepped back. Pam saw her go over.

Marge found them on the stairs and made the story: Nell went up alone, drunk, and slipped. Victor paid for a
lawyer and for CON 2. Owen told Linda at 4 AM, crying. Linda said nothing to anyone and left the scene a month
later for an insurance company ("I assess risk. It's the only thing I'm qualified for"). Tilly believed for twenty
years that telling Pam had killed Nell. The coroner said misadventure. Wren Calloway was five.

**2007 on.** Pam started the Confessional booth ("Tell the Moth") at CON 2 as penance, a place where secrets were
safe, and recorded every one, because she thought that if she knew everything nobody would ever fall again. Tilly's
was the first. Three thousand confessions in twenty years: a CISO's affair, a speaker's plagiarism, Kit's worst
night (Pam talked her down for three hours), Ada's cheat, and so on. Mira found the archive at 18 and left home, cutting her mother off.

**2026.** Pam has months to live. She records "Tell the Moth", her confession in five parts, and sets a switch on
the **Mothbox**, a server in the sealed Undercroft wired into the hotel network: it needs a check-in every night;
miss one and Parts 1-4 go out at noon Wednesday to Saturday (initials only), then at **16:00 Sunday** Part Five
with full names **and the whole archive**. She can't decide whether the archive should go, so she builds a
brake: a key split into **seven shares** (Shamir, any four), hidden in seven moth badges Tilly made for her.
One for each person who shares the guilt and one for the person with the most right to decide:
**Pam's own, Tilly, Linda, Marge, Owen, Victor and Wren** (posted anonymously, "for Nell"). Pam gives hers to
you. With four you can stop, change or open the switch at the Mothbox.

**Monday of the con.** Pam meets you at the bar, then tells the founders at their reunion dinner that she'll
confess on Sunday and that Part Three names the second person on the roof unless he names himself first. At 01:05
Owen says on the Con Ops radio "She's going up. I'll handle it." At 01:12 Pam falls from the plant deck into the
garden. This time Owen decided. He takes her phone and laptop bag, cuts 01:03-01:19 out of the hotel's stair
camera, and walks back through the 13th floor. Pam had a brown cardigan button in her hand. Marge works out what
happened by Tuesday lunchtime and protects him again: "tragic, she was unwell". Victor gets Pam's laptop from Owen
and hires Bastion (Rin) to crack it, because he wants the archive for himself: twenty years of confessions from
people who now run security for banks and governments.

**The secret layer.** Pam's last confession, the eighth file, opens only with all seven shares after hearing all
seven of her phone messages. Nell was never the narc. Pam was. "Source?"

## Cast: the datable twenty-two

Each has a personal arc (six scenes: meeting, four hangouts, the last; Linda has four), a link to Pam and the plot,
a secret Pam recorded (some), a place in the finale, and ways to go wrong. Scene 4 is a crossover with someone else.

| id | who | link to the story | their secret | finale task | crossover (scene 4) |
|---|---|---|---|---|---|
| ellie | Ellie Park, 26, baker, Proof | Pam's 6 AM regular for three years; Pam asked her about you; holds Pam's envelope (letter + Undercroft map); Pam once told her "I let a girl fall once"; Thursday night she's in the bakehouse when your flat is burgled | she's been offered her grandmother's bakery in Busan and is waiting to see if you'll ask her to stay | the human story | Bea (two women who served Pam her last drinks) |
| nyx | Nyx, 28, red teamer | hired anonymously (broker; the client is Owen) to "retrieve seven pins"; steals Tilly's on Thursday night unless she knows the truth | her brother did eighteen months for a break-in she did at 16 | hold the Undercroft; can lift Owen's share Saturday night | Priya (red and blue set a trap for the broker) |
| ada | Ada Mensah, 22, CTF prodigy | Pam paid her first ticket at 16; Pam wrote a challenge still in the CTF bank (it points to a phone) | in 2022 she won with a flag someone leaked to her | get the truth on screen / rebuild the key | Yuki (KERNEL's high scores) |
| priya | Priya Raman, 30, blue team | sees Con Ops running badge-location queries on specific people (the keepers) | she once stood outside her stalker's house all night with a can of petrol, and went home | prove it was murder | Sunny (trace the noon broadcast to the basement) |
| juno | Juno, 25, streamer | her "Who killed the Moth?" stream turns her chat on Wren, the same thing that happened to Nell in 2006 | at 19 she started a pile-on against a classmate who left school | get it out everywhere | Wren (the apology, or the reckoning) |
| kit | Kit, 26, cosplayer | Pam commissioned moth wings and a mask for Sunday; in 2024 the Moth talked her down for three hours | that night | the human story / disguises | Tilly (a light in the wings) |
| rin | Rin Takahashi, 27 (he/him), Bastion analyst | Bastion is hired "for the family" to crack Pam's laptop; Rin's assigned | at 20 he wrote ransomware for money; one hit a hospital | prove it was murder | Mira (her mother's photos) |
| bea | Bea Doyle, 31, hotel bartender | served you and Pam on Monday; she draws everything (sketch: Owen at the end of the bar, 00:47); Owen gets her suspended | a forgery of hers hangs in a public gallery | watch Victor | Ellie |
| mira | Mira, 30, silver hair | Pam's estranged daughter (Mira Teague); arrives too late; on the roof every night; a suspect; heir to everything but the Mothbox | she listened to the archive at 18 and has kept everyone's secrets since | the Mothbox | Noor (the will) |
| saoirse | Saoirse Quinn, 32, The Ledger | working on Nell's story from Wren's podcast; Pam promised her Sunday | she burned a source with metadata left in a PDF | get it out everywhere | Delphine (off the record about 2006) |
| sunny | Sunny Adeyemi, 29, NOC lead | works under Owen; has the raw badge logs; Owen orders her to wipe them | at her last job she covered up a breach of 40,000 patient records because her boss asked | prove it was murder / the network | Petra (jam Owen's radio) |
| tilly | Tilly Marsh, 38, badge designer | Nell's friend at CON 1; made the seven moth badges; holds one | the first confession: she told Pam about Nell's arrest (and believes it killed her) | get the truth on screen | Wren (Nell's friend meets Nell's sister) |
| petra | Petra Novak, 28, car hacker | Owen's grey estate left the car park at 01:40 Tuesday (telematics) | at 15 she stole cars for a man her dad owed | hold the Undercroft | Astrid (triangulate the Con Ops radio) |
| astrid | Astrid Lund, 31, radio | on the con roof every night with an antenna; recorded the Con Ops channel at 01:05 | left the space agency after reporting a colleague; nobody spoke to her again | get it out everywhere | Pia (a 2005 radio piece with Nell's violin) |
| yuki | Yuki Tanabe, 22, speedrunner | KERNEL, holder of every arcade score, is Pam: last game 00:31; finds the 16 minutes cut from the stair camera | she lost a record on stage and still has the clip she never shows anyone | get the truth on screen | Juno (live, looking at you) |
| vesper | Vesper Lane, 32, singer | six years as Victor's companion; he asks her to be nice to you; she knows 1313's safe | what she saw Victor do to make a problem go away | watch Victor; can open the safe | Bea (the safe) |
| delphine | Delphine Vos, 38, Lumen comms | writes the con's "tragic accident" statement for Marge; Victor's speech drafts say "I ran the projector at the first con" | the factory fire story she buried | hold the stage | Vesper (two women in Victor's orbit) |
| noor | Noor Haddad, 33, lawyer | Pam's lawyer; Pam's will names you executor of her digital estate (legal right to the Mothbox) | she missed a filing deadline during a breakdown; her client was deported | hold the stage | Fern (a name change) |
| fern | Fern Albright, 35, hotel gardener | found Pam at 05:10; the button in her hand; keeps the key to the old cellar steps into the Undercroft | her name isn't Fern; she's hiding from her ex-husband | keep Wren close | Wren (Fern knew who Wren was all along) |
| wren | Wren Calloway, 25, lifeguard, podcaster | Nell's sister; got a moth badge in the post "for Nell"; a suspect; wants it all out, and wants someone dead | she's been letting herself into the founders' rooms for two years | (she is the task) | Saoirse (the podcast and the paper) |
| pia | Pia Reyes, 23, busker | Pam paid her to learn one tune every Thursday: "Lacewing", which Nell wrote | she sleeps at the station; she froze at her conservatory audition | the human story | Mira (Nell babysat Mira; she knows the tune) |
| linda | Linda Ashworth, 54, your boss | a founder ("halflight"); gets a moth badge in the prologue; arrives Thursday; Owen told her at 4 AM in 2006 and she kept quiet for twenty years | that silence | hold the stage (founders) | (four scenes, no crossover) |

**Linda** is datable but small: four scenes, slow, wry, and aware of every reason not to ("I'm your manager, I'm
twenty-eight years older than you, and I was a coward once. I'd rather not be a cliché twice."). Her last scene
resolves gently: she resigns from Brindle and tells you to ask again when she isn't your boss.

## Not datable
- **Pam Teague** (54): the Moth. Alive in the prologue (glimpsed at Proof) and Monday (ceremony, the bar). After
  that, a voice: the noon broadcasts and seven recorded phone messages (`moth:` lines).
- **Marge** (63): con chair, the mother of the community, author of the 2006 story. Protects Owen again. Can be
  turned on Saturday at the wake (give you her share, stand on stage) or not (her share goes to Owen).
- **Owen Pryce** (44): deputy chair, Con Ops. Runs the network, the badges, the radio and the cameras. Killed Pam.
  Escalates: Tilly "for her safety", the broker and Nyx, Bea's suspension, the log wipe, the frame on Friday, the
  Undercroft on Sunday, the roof.
- **Victor Hale** (52): Lumen CEO, headline sponsor, founder. Wants the archive, not buried but owned. Has Pam's
  laptop; Krall's men burgle Flat 1A on Thursday; offers you £2m on Friday.
- **Silas Krall** (46): Victor's head of security. Doors, cars, men in the corridor of the 13th floor.
- **Dave** (29): con volunteer in Con Ops this year. Owen asks him to "fix the log export" on Friday. He can be the
  one who tells you (if you were kind to him on Monday).
- **DS Hart**: the detective (a named voice, no portrait). Tired, decent, outranked.
- **Gary** (34): Accounts. Comic. Knows nothing, says everything.
- Unused looks kept in the code: Pike (Bastion's CEO, a cameo in Rin's route), Ashgrove, Jonah.

## Small true things that have to stay true

- **KERNEL is Pam.** Every cabinet in the Retro Arcade has KERNEL at the top. Her last game is Galaga, 412,880, at
  00:31 on the Tuesday she died, forty minutes before she fell: nobody sets a personal best on the way to that.
- **MOTHLIGHT**, the wooden cabinet by the arcade door, was in the hotel basement at the first con. You can play it.
  Its table has never been cleared: KERNEL 61,050 (29 June 2019), LACEWING 40,400 (1 July 2006), KERNEL 33,800 (2011),
  YUK 21,950, DAVE 12. LACEWING is Nell, and that score is from the evening before she died; reading it is a clue for
  the third mystery. It took Pam thirteen years to pass her. Going in between the two, or over both, is worth seeing.
- **"Lacewing"** is Nell's tune. Pam always hums one bar of it wrong; Nell's recording (2005, in Astrid's archive)
  has the bar right. The score uses both, and which one you hear tells you who a scene belongs to.
- Ada's CTF team is the **Segfault Sisters**. Nobody but Pam ever uses the name KERNEL.

## The week (S = story beat, F = free)
Six parts a day: Morning 08:40, Midday 12:10, Afternoon 15:20, Evening 18:30, Night 21:40, Late 00:30.

- **Prologue, the Friday before ("Read Receipt").** Framed by `moth.log`, terse lines of someone writing
  down your day (you never see them; the player does). Proof: Ellie, and the moth lady in the corner, who asks you
  one odd question. Brindle: the helpdesk queue (phishing game), Gary, and Linda with a parcel she didn't expect: a
  moth badge and a card, "It's time, Lin. Sunday the 5th. P." She asks you, as the IT person, what it is; then
  whether "they still do the booth". Evening: Ellie with leftover bread and an envelope Pam left her "for upstairs,
  if I ever stop coming in", which she puts in her safe. 3 AM: packet_pam DMs you after fourteen months. The log
  signs off: "— p".
- **Day 1 Monday ("Tell the Moth").** Pack; Proof (Pam didn't come in, for the first time in three years, and paid
  for a week of teas in advance); Central Station (Pia playing a tune that stops you); the train (Astrid); arrival:
  badge, the opening ceremony (Marge's twentieth speech; the founders; the spotlight finds Pam at the back, and you
  know her), check-in, Room 1337. Night: the bar (Bea), then **Pam**: who she is, that she's dying, Sunday, the
  badge ("It's mine. Don't let anyone hold it, not even someone you love."), "what's the worst thing you've ever
  done?" (she keeps it), and midnight tomorrow at the booth. Through the Grill's glass: the founders' table, one
  chair empty. Late night: free. Who you're with at 01:12 is your alibi.
- **Day 2 Tuesday ("Misadventure").** Morning: sirens; the garden; Fern on an upturned pot; DS Hart; Marge. Midday:
  Wren finds you ("You were the last person she talked to.") and tells you about her sister. Afternoon: the Badge Lab:
  Tilly sees your badge ("I made seven of these.") and breaks. Evening: Victor's tribute in the Lumen Lounge (Vesper
  sings, Delphine manages, Victor notices your badge). Night: free (the candlelight vigil in the courtyard). Late:
  **the booth at midnight**: the phone rings, and it's Pam, recorded: "If you're hearing this I didn't make it to
  midnight. Then I didn't fall. Do you understand me? I didn't fall." The shares, the switch, Sunday at four.
  ⚑ **A. Who do you tell?** DS Hart (`path_police`), Marge (`path_marge`), Wren (`path_wren`), or nobody (`path_alone`).
- **Day 3 Wednesday.** Morning: Ellie arrives with the envelope (the letter, the Undercroft map, "Fern has the other
  key"). Midday: **Marge's memorial in Hall A, interrupted at noon by Part One** on every screen; Owen pulls the
  power after four minutes; it's online anyway. Afternoon: the branch's beat (Hart's interview with Owen sitting in;
  Marge hands you a STAFF lanyard; Wren with the founders' room numbers; someone following you). Evening: Noor finds
  you (Pam's will: you're executor of her digital estate). Night: **the roof**: Mira, where her mother fell.
  ⚑ **B. Mira asks you to help her find her mother's box.** Yes (`mira_yes`: Thursday late night, the plant room
  and the Undercroft), tell Hart she was on the roof (`mira_hart`: she's held, and she won't forgive it), or walk
  away (`mira_no`).
- **Day 4 Thursday.** Midday: **Part Two** goes to every phone. "T." is Tilly to everyone who was there; she's mobbed
  in the Badge Lab, and Owen arrives with security to take her to Con Ops "for her safety". Stop him or not.
  Afternoon: the NOC: Sunny, Owen's lockdown, the logs he wants gone. Evening: **Linda** walks into the hotel bar.
  Night: Ellie's call from the bakehouse: someone's upstairs in your flat. You stay on the phone. Late: free (with
  Mira, the Undercroft).
- **Day 5 Friday ("Proof").** Morning: the train home with Linda (her part of it); Proof, police tape, Ellie.
  Midday: **Part Three** on your phone at home ("there were two of us on the roof"); free time at home (the office,
  Proof, the station). Ellie decides whether to come back with you (or you stay: **Proof**). Afternoon: **the frame**:
  badge logs put you on the fire stairs at 01:10. ⚑ **C.** Turn yourself in, run (`wanted`), or clear your name
  (needs an alibi, Sunny's raw logs, Rin's image of the laptop, or Dave). Evening: **Victor's offer** at the Grill.
  ⚑ **D.** Take it (`sold`), pretend (`inside`), refuse.
- **Day 6 Saturday.** Midday: **the CTF finals** (Ada), and **Part Four** on the big screen: the cover story, and
  "I recorded you all." The con turns on itself. Afternoon: the branch (Suite 1313; the Lumen booth; hiding). Evening:
  **the wake** in the ballroom: the founders, Marge's choice, Linda's, and people on the open mic telling their own
  secrets before the box can. Night: **the council** ⚑ **E. the plan.** Late: free (Nyx's lift, last scenes).
- **Day 7 Sunday ("Sixteen Hundred").** Morning: positions. Midday: Owen finds the Undercroft. Afternoon: 15:40 at
  the Mothbox, or 16:00 on the stage. Evening: the roof. Night: the afterparty, or what's left of one.

**The weekend between.** After the prologue you live Saturday and Sunday in the open city (`49b_week.js`), and nothing says you
have to get on the train. If you come on another day (`04q_late.js`):

- You weren't at the bar, so Pam's six minutes are all on the phone: 01:05 on Tuesday, the wind, the door with the bar across it,
  "any four of them make a key". She says "seven" to you whatever you answer.
- Hart rings at half past nine on Tuesday, because yours is the last number she called. If you were at home, Ellie is your alibi.
- The midnight message and the first noon broadcast reach you by phone if you still haven't come.
- Your badge receipt is printed with the day and time, and on Friday it clears you: you weren't in the building.
- If you never come, tellthemoth.net goes dark at nine minutes to four on Sunday, the coroner says misadventure, and Owen gets a
  standing ovation. Hart keeps a drawer for the ones they don't believe.

## The seven shares
`S.sh` maps each share to its holder: `pam, tilly, linda, marge, owen, victor, wren` → `'me' | 'owen' | 'victor' |
'gone' | <the person>`. Four opens the box.

| share | starts with | how you get it | how Owen gets it |
|---|---|---|---|
| pam | you (Monday) | | you give it to Marge on Tuesday (path_marge, "give it to me") |
| tilly | Tilly | her scene 3; or stop Owen on Thursday with ♥15 | Nyx steals it Thursday night (unless Nyx knows the truth, or you have it) |
| linda | Linda | her scene 2, or on the train if you're close | she gives it to Marge at the wake, and it goes where Marge's goes |
| marge | Marge | turn her at the wake (Part Four seen, The Cover solved, the right words) | if not turned, she gives it to Owen at the wake |
| owen | Owen | Nyx's lift, Saturday late night (her scene 5) | |
| victor | Victor | Suite 1313's safe (inside + Vesper), or Vesper's scene 3 | (Victor never gives) |
| wren | Wren | her scene 3, or path_wren with ♥26 by the council | (she keeps it) |

At the box: you with four or more decide; else Owen with four, if he gets past whoever holds the Undercroft,
buries it; else the switch runs at 16:00. Nyx's thief and Owen's daily moves make neglect cost something: whoever you
don't look after is who he gets to.

## Mysteries (case board) and clues
Pick the answer and three clues that prove it. Wrong costs Exposure.
1. **The Fall** (m1): how did Pam die? Someone pushed her.
2. **Seven** (m2): what are the moth badges? Shares of one key.
3. **Lacewing** (m3): who was Nell Calloway? A nineteen-year-old who died at the first con.
4. **The Projector** (m4): who put Nell on the screen? Victor Hale.
5. **The Second Person** (m5): who was on the roof with Nell and Pam? Owen.
6. **The Cover** (m6): who made it an accident? Marge.
7. **The Killer** (m7): who killed Pam? Owen Pryce.
8. **The Frame** (m8): who put your badge on the stairs? Owen, with Con Ops admin.
9. **The Buyer** (m9): what does Victor want? To own the archive.
10. **The Thief** (m10): who's taking the badges? Nyx, hired through a broker.
11. **The Daughter** (m11): who is Mira? Pam's daughter.
12. **Halflight** (m12): who is Linda? A founder.
13. **Source?** (m13, secret): who talked to the police in 2005? Pam.

Witnesses change every run: three of Bea (sketch), Astrid (radio), Yuki (KERNEL's 00:31), Petra (Owen's car), Fern
(the button) and Juno (a VOD) saw something on Monday night (`S.wit`); the others saw nothing. The Killer can be
proved many ways, so each run's investigation runs differently.

## Pam's seven messages (the secret hunt)
Old phones that ring once you pick them up after Tuesday midnight. `S.calls`:
1. the booth (story, Tuesday late); 2. the hotel lobby's white courtesy phone; 3. the payphone at Central
Station; 4. Linda's desk phone at Brindle; 5. Proof's shop phone; 6. the guard's phone in Coach B; 7. the 2006
payphone in the Undercroft. The first one says "I like old phones." The last one says that if you've heard them all
you're the kind of person who asks for sources, and with all seven shares the box will show you hers.

## The noon broadcasts
"Tell the Moth", Pam's voice. Part One (Wed, the memorial): the room, the game, initials. Part Two (Thu, every
phone): lacewing, "T. told me", "I gave it to V.H.", "O.P. started it". Part Three (Fri): the roof, "there were two
of us"; "the other one has until Sunday". Part Four (Sat, the finals): "M. wrote the story. L. knew. V. paid." And:
"I built a booth and asked you for your secrets. I recorded them." Part Five (Sun 16:00): names and the archive,
unless someone with four keys has chosen otherwise.

## Chapters
| Day | Chapters |
|---|---|
| Prologue | Read Receipt |
| 1 | Tell the Moth |
| 2 | Misadventure |
| 3 | The Statement (police) · Family Business (Marge) · The Shallow End (Wren) · Dark Mode (nobody) |
| 4 | Next of Kin (helped Mira) · Person of Interest (gave her to Hart) · Packet Loss (walked away) |
| 5 | Proof |
| 6 | Sold (took the money) · Inside Man (pretended) · Wanted (ran) · The Wake |
| 7 | Sixteen Hundred (no key) · The Undercroft (you hold four) · Seven (secret) |

## Endings (15)
| key | title | tier | how |
|---|---|---|---|
| sender | Return to Sender | true | four keys including Wren's, The Killer solved, nine mysteries solved: stop the archive, publish the confession, give every recording back to whoever made it |
| edit | The Edit | good | four keys: Part Five with names goes out, the archive burns |
| frontpage | Front Page | good | four keys and Saoirse close: she decides what's in the public interest |
| testimony | Testimony | mixed | Owen buries the box, but you proved he killed Pam and Hart takes him |
| burn | Burn It All | mixed | four keys: stop everything; Nell's truth dies twice |
| ghost | Ghost | mixed | four keys and Mira close: she takes the box, and you go with her |
| release | Everything, All at Once | mixed | the switch runs: the confession and three thousand secrets |
| proof | Proof | mixed | Friday: stay home with Ellie |
| buried | Buried | bad | Owen with four, past your guard: the box is wiped, Pam "fell" |
| acquired | Acquired | bad | you sold your key to Victor |
| newmoth | The New Moth | bad | four keys: you keep it |
| suspect | Suspect | bad | you ran on Friday, and on Sunday morning Hart found you with nothing |
| lacewing | Lacewing | bad | on the roof, Wren does what she came for |
| lastlogin | Last Login | bad | you went up to the roof alone, and nobody came |
| source | Source? | secret | all seven keys and all seven messages: the eighth file |

The roof on Sunday evening comes after the box: if Owen hasn't been taken, he goes up, Wren goes after him unless
she's with you, and what happens up there can override the box (Lacewing, Last Login). Every ending runs: the
outcome, a final night with whoever you love, and a line for each of them afterwards.

## Systems
- **Exposure** resets each morning to your Footprint; at 100 you're doxxed and the day restarts. Owen's admin access
  makes it worse once he knows you know (path_marge, path_police, clearing your name). Wanted doubles every gain.
- **Skill / Clout** ranks gate technical and social leads.
- **Routes:** six scenes, closeness thresholds 0/5/15/26/38/50, earliest days 1/1/2/3/4/5 (or later if the plot
  needs). Before a hangout, choose how to spend it (quiet, fun, reckless, the case); everyone loves one, hates one.
  Talk shop once a day. One gift a day each. People you're dating notice if you vanish for a day.
- **People stepping in** (`INJ`): at the burglary, the frame, Part Four and Owen's move, people you're close to act.
- **Positions** (Sunday morning): eight jobs, one person each; the right person holds, someone who loves you holds
  harder. Hold the Undercroft decides whether Owen reaches the box; Prove it was murder decides whether Hart takes
  him; the rest decide how the ending reads. What people did for you in the week makes a job easier whoever
  takes it (`TASKPLUS`, shown on the council screen): Sunny and Petra on channel four (Undercroft), Fern at the foot
  of the stairs (Wren), Delphine resigning or Pia's song (stage), Vesper free of her earpiece (Victor), Yuki's stream
  or Kit's wings (screens), Juno with Nell's episode (out), Kit's wings or Wren's diary line (who they were), Dave's
  word or the original export (proof).
- **Owen at midday Sunday**: with someone holding the Undercroft he stops. Otherwise he wants your keys. Someone who
  loves you comes down the stairs; Bea's fake moth (if you asked her for one) fools the reader and him; or he takes
  them. If he already has four he can't bring himself to tell the box alone: someone watching is enough for him to
  do it, two people is too many, and he leaves them on the bar for you.
- **The stage at four**: Marge if she turned, Linda and Tilly beside her; Tilly alone if she decided to and Marge
  didn't. Kit in Nell's wings (they light all the way with four thousand badges in the room) and Pia playing
  "Lacewing" with her arm up, if their routes got there.

## Locations added
- **The Confessional** (Ring · South, by the courtyard doors): a curtained booth, a stool, a 1970s phone, moth-wing
  wallpaper, the sign TELL THE MOTH. Flowers from Tuesday.
- **The Undercroft** (its own place under the hotel, reached by the old door in the plant room or the cellar steps
  behind Fern's shed): the 2006 function room, vaulted brick, dust sheets, the bar with its bottles still on it, the
  little stage, the projector bolted to the ceiling, a wall of photos from CON 1, the payphone, and the Mothbox
  humming in the DJ booth with its countdown.

## Testing
`python3 build.py`, serve the folder, then `node tools/storytest.js 12` (whole runs), `ends` (every ending with
every partner) and `routes` (the three story-heavy paths twice each: four keys, Return to Sender, and Source? with every
message and all seven keys).

## After the week after (secret, spoilers)
Unlocked once all fifteen endings are found (the first postgame visit after says only "Somewhere in the Ring, a phone
is off the hook"). In the week after, the Confessional's receiver hangs off its shelf, breathing. Picking it up
starts the night: the con at 03:12 forever, lamps failing, the cast gone except a few of the crowd standing still in
the dark, and seven phones ringing. The voice isn't Pam's. The premise: every week the player replayed happened again
for the people in it, and they remember all of it. Nell falls so there's a story; every new game is another fall.
- Phones (one recording each): the registration desk (Marge, the mop in 2006), the noodle bar (Ellie, her teeth),
  Village Row (Nyx, what the burglars left in the freezer), the arcade (Yuki, KERNEL's score is a count), Hall A
  (Victor, what two words weigh), the Halcyon lobby (Linda, the document of every Sunday), the garden path (Nell,
  her own voice for the first time). Then down through the plant room to the Undercroft.
- Listeners creep up your trail only while you aren't looking. Ushers follow it by sound (running, the torch,
  answering phones) and are lost by hiding, unless one saw you go in. Torch (T), limited sprint, a dozen hiding
  places. Death is a face and a line, and you're back at the last phone you answered.
- The Undercroft: forty places laid, an audience that stands up while you look away, and the box: "Let them go"
  (Lights Up) or "Again" (the title has somebody in it from then on, and the rare things happen more often).
- Nothing touches saves or progress; META.hz keeps the count of deaths and how it ended.
- Scattered through the normal game: a figure far off at night that's gone when you look again, Room 1313's
  knocking, texts from an unknown number that vanish, someone in this year's lanyard in the 2006 photo, the booth's
  line after midnight, names that are taken (Nell, Pam, Moth, Eleanor, halflight, KERNEL). Secret achievements mark
  each one.
