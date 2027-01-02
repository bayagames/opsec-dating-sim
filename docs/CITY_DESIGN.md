# Off the Record: the open city

A second way to play. Same city as the story (Linden Street, Central Station, Brindle & Co, the Conference Quarter),
same people, but open: a clock, money, a bed, a laptop, and everything connected to everything.
Started from the title. It has its own save (`slotKey('city')`), and `S.city` marks a city game.

## The one rule
Nothing is a cutscene of hacking. A web shop is a program (in the game's Python) with a database (in the game's SQL)
on a computer (with files, users, logs, a firewall) on a network. If its code is careless, it can be broken the way
careless code is really broken, and if you fix the code, it stays fixed. Police read the same log files you can delete.
All of it is simulated: every host, company, person and address is invented and nothing can reach the real internet.

## Layers (each file only knows the ones above it)
| file | what |
|---|---|
| `20_crypto.js` | `CR`: md5, sha1, sha256, hmac, pbkdf2, aes-ctr, base64, crc32 (real ones, checked against Node) |
| `21_sql.js` | `SQL`: a database that parses and runs SQL (joins, group by, union, subqueries, sqlite_master) |
| `22_python.js`, `22b`-`22d` | `PY`: Python turned into JavaScript generators, with its own object model, so scripts can't touch the page. `22c` the runner and the built-ins, `22d` the standard library |
| `23_host.js` | `HOST`: a computer. Files with owners and modes, users, services, processes, firewall, logs, packages |
| `24_net.js` | `NET`: addresses, routers and NAT, DNS, Wi-Fi, Bluetooth, VPNs, onion routes, who sees which address |
| `25_shell.js` | `SH`: a shell (pipes, redirects, variables, loops, functions, scripts, jobs) |
| `26_cmds.js`, `26b`, `26c` | the commands: everyday ones, network ones, security tools. `D()` files the manual page too |
| `27_web.js` | `WEB`: HTTP between simulated hosts, server apps written in Python, templates, cookies, sessions |
| `27b_post.js` | mail servers: SMTP, POP3 and IMAP you can speak by hand |
| `28a_town.js`, `28b_people.js` | `TOWN` the map as plain facts; `FOLK` who lives here and the password that says too much about them |
| `28g_cold.js`, `36_zero.js` | `ZERO` "Zero logs", the city's own story: what Hush keeps, and what you do about it. `28g` is the machine and everybody's rows; `36` is the letter, the meeting and the four ways out, each detected from the state of the simulation (`post()` reads mailboxes, `ink()` what was sent to the paper, `ash()` the two databases, `yes()` your reply) |
| `28c_sites.js`, `28d_sites2.js`, `28e_targets.js`, `28f_letters.js` | `SITES`: the public sites, the hidden ones, offices, homes, the machinery of the city, everybody's mail |
| `29_desk.js`, `29b`-`29e` | `DESK`: the screen of a computer. `29b` terminal, files, editor; `29c` the browser; `29d` mail, network, settings, guides; `29e` whose computer it looks like |
| `30_eco.js`, `30b_work.js` | `ECO` money, things, homes, vehicles, time; `WORK` coding jobs, repairs, bounties, contracts, and the "what next" line |
| `31_cops.js` | `COP`: being seen, the wanted level, cases, evidence, warrants |
| `32_guides.js`, `guides.md` | the guides. `tools/guidetest.js` runs every command in them |
| `33_city.js` | `CGL`: the city's own light and materials (windows you can see rooms through, shop interiors, vehicles, water, signs) |
| `33b_build.js`, `33bb_market.js`, `33bc_gardens.js`, `33c_blocks.js`, `33d_city.js` | `CB` parts of buildings, `MKT` the market square, `GDN` gardens, allotments and works yards, `CITYPLAN` what goes where, `CTY` and `CT` loading it and the clock |
| `33e_inside.js`, `33f_rooms.js`, `33g`-`33l` | `INN` what happens indoors, `RM` how a room is made, then the rooms: civic, known, grand, shops, trade, homes |
| `34_cars.js`, `34b_life.js`, `34c_traffic.js`, `34d_drive.js` | `CARS` how vehicles look, `LIFE` lights, screens and pedestrians, `VEH` traffic and physics, `DRV` you at the wheel |
| `35_play.js`, `35b_phone.js`, `35c_street.js`, `35d_places.js`, `35e_law.js` | `PLAY` the save and the day, `LAP`/`CPH`/`MAP` laptop, phone and map, `STREET` what you can do with what's in front of you, `PLACES` every counter, `LAW` arrest (which is game over), questions, handing yourself in, hospital |
| `28h_land.js` | `LAND` the country round the city as plain facts: heights, roads, woods, fields, the coast, the lake, and the forty-one places in it (`SITE`) |
| `28i_outer.js` | the computers of those places: a dam, a drive-in's projector, a golf club, a weather station, a boat |
| `33m_land.js`, `33n_wild.js`, `33o_kit.js`, `33oa_beasts.js` | `COUNTRY` the ground, water and roads; trees, hedges, grass and light; `KIT` things to build a place from; animals |
| `33p_north.js`, `33q_west.js`, `33r_south.js`, `33s_east.js` | the forty-one places themselves, one builder each |
| `36a_acts.js` | `ACTS` what every activity shares: starting and stopping, score cards, records, what it pays and what it teaches |
| `36b`-`36k` | the activities: fishing, golf, rides and races, music, things to do outdoors, nature, town games, secrets, shops, and the machines in the country |
| `37_love.js`, `37a_people.js`, `37b`-`37f` | `LOVE` where all twenty-two people are at any hour, what they think of you, dates, moving in; what each of them likes; their scenes |
| `37j_tale.js`, `37k_tales.js`, `37l_tales.js` | `TALE` one long story for each of the twenty-two: five parts, each with something to go and do, a choice in the middle that changes the end, and something that stays afterwards. The facts come from `STORY_BIBLE.md` and the `_hearts` files; check both before changing a line |
| `37a_bond.js`, `37h_vows.js`, `37i_wed.js` | `BOND` what is between you: five threads (trust, spark, ease, knowing, care), ten knots, a mood a day for everybody, fifty-odd cards of affection in seven suits, girlfriend and soulmate; the words for each of the twenty-two; `WED` rings, asking, the invitation, the wedding, arguments, anniversaries, divorce, and how many people each floor of the House may marry |
| `38_rise.js`, `38b_season.js` | `RISE` seven skills with five perks each, eight chapters, three small things a day, what the next good thing to do is; the eight evenings |
| `39_join.js` | `TIES` the story's week carried into the city (one lasting change for each of the fifteen endings), and an evening in the city during the story's week |

## Adding things
- **A command:** `D('name','how to call it','what it does',async(a,io)=>…)` in one of the `26` files.
- **A site:** `S1.name=()=>web('name',{names:['name.qtr'],title,desc,kw,app:head('x.db','secret')+'…python…',db})` in `28c` or `28d`.
- **A machine:** `dev('id',{lan,oct,host,users,setup(h){…}})` in `28e`. A resident's laptop is `lt-<their id>`.
- **A place with a door:** a rectangle in `TOWN.P`, a front in `33c_blocks.js`, a room in `33g`-`33l`, a counter in `35d_places.js`.
- **A shop window:** `F.shop(…, kind, …)`. The kinds are listed above `shop()` in `33_city.js`.
- **A vehicle:** numbers in `CARS.SPEC`; the body is worked out from them.
- **A guide:** `=== id | shelf | title` in `guides.md`. Mark commands with ```` ```sh ```` so the test runs them.

- **A place in the country:** a rectangle in `LAND.SITE`, a builder of the same name in `33p`-`33s` (coordinates are local, the front faces south), a machine in `28i` if it has one.
- **An activity:** `ACTS.def('kind',{label,do})`, then `act('kind',x,z)` in the place's builder. End it with `ACTS.done(kind,{q,xp,best})`, where q is how well it went, 0 to 3. Dates, records, skills and the daily three all read that one call.
- **A scene for somebody:** `SC.c_<id>_<name>` in the script language (see `01c_script.js`), and a line in their list in `37a` that says when it can happen.
- **A flower bed or a lawn:** `K.bed(x0,z0,x1,z1,{k,c})` plants two or three of the eight kinds; anything laid with `sf:grass` grows its own daisies, and nothing grows through what is laid over it (`CGL.cover`).

## The land
`LAND.ground(x,z)` is the only height there is: the wheels, your feet, the trees and the far terrain all ask it. The city stands on a level square in the middle.
Grass is a square of tufts that goes round with you, each always in the same place. Trees within about eighty metres are real and the rest are pictures of the same trees, taken while the city loads.

## Time
One game minute is one real second (a day is 24 minutes). `CT.t` counts game minutes from day 1, 00:00.

## Evidence
Doing a thing leaves things: a log line with an address, a camera that saw you, a witness, a payment.
`COP.crime(kind,{where,host,seen})` opens or feeds a case. Detectives work a case by collecting what is still there when
they look: they pull logs from the host (delete them first and there's nothing to pull), ask the VPN or phone company
who had that address (some keep records, some don't), fetch camera footage (loop or wipe the recorder first).
Enough evidence that points at you is a warrant; a warrant is a raid. Street crimes raise the wanted level at once.

## Money
Legal: bug bounties (checked by running an attack against your patched code), helpdesk visits, coding jobs with tests,
courier and taxi driving, hosting, market. Not legal: data, card and account theft kept abstract, door codes, contracts.
Everything has a price in risk as well as pounds.
