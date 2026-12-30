# OPSEC Dating Simulator

A first-person 3D visual novel about love, lies and leaving your Bluetooth on, and an open city where every computer works.

One life, in one world:

- **The convention.** A week at CTRL+ALT+CON: twenty-two people to get to know, thirteen mysteries, fifteen endings. It starts soon after you do, and it's where the game teaches you how it works.
- **Off the Record.** Everything round it. A small flat, an old laptop, not much money and the rent due on Friday. Work, shop, buy places, break into things, get caught. You can also start here, after the con, without playing the week.

## Play
Open `index.html` in a browser (or serve the folder). It needs `vendor/three.bundle.js` and the `art/` folder next to it. Music, ambience and sound are synthesised at runtime with Web Audio; there are no audio files apart from footsteps.

A new game is one life on one planet. It begins on a Friday, two and a half days before a hacker convention, with a job on a help desk, a flat over a bakery and about forty pounds. You can go to the con, go late, or not go. When the week is over you go home, and there is a whole world left: twelve continents, every country with its own cities, trains, airports and rules about who is let in. `docs/PLANET.md` says how that works.

Each story in the world is a saga, with its own ways in, endings, achievements and postgame. How a saga ends decides whether your run goes on and what the world is like after it. There is one saga so far, the con. `docs/SAGAS.md` says how the frame works.

## Off the Record
The whole city runs on simulated computers: about a hundred and fifty of them, each with files, users, logs, services and a firewall, on networks with routers, DNS, Wi-Fi, VPNs and onion routes. A website is a program (in the game's own Python) with a database (in the game's own SQL). If the code is careless you can break it the way careless code is really broken, and if you fix the code it stays fixed. The street asks the same computers what to do: change the row and the traffic lights change.

There is a story in it if you follow the line at the top of the screen: a boat that was never built, and then a letter from somebody who knows too much about you. The game never asks which ending you want. It looks at the machines, the mail and the newspaper, and works out what you did.

There are 43 guides in the game, from "Your first hour" to setting up a server, a VPN and a hidden site, and every command in them is run by a test. Everything is invented and sealed in. No host, company, person or address is real, and nothing you type can reach the real internet: commands only ever talk to the simulation, and pages are drawn in a frame that is cut off from the network.

Round the city there is a country: a coast with a pier, a port and a lighthouse, hills with an observatory, a dam, woods, farms, a stately home, forty-one places in all, each with something to do and most with a computer that runs it. There are about seventy things to do, from night fishing to kart cups to a wire moth hidden in every one of those places.

Everyone from the story lives there too. They have jobs, evenings and days off, and they can be met, befriended, taken out, argued with and moved in with. If you have finished the story, bring that week with you: who you were with remembers, and each ending leaves something behind. It works the other way as well. During the week at the con you can take somebody on a train to the sea for a few hours, and the last one back is at two.

Being caught by the police is the end of that life. You can go back to a morning you have already had.

How it is put together is in `docs/CITY_DESIGN.md`.

## The planet
The world is the size of the Earth: 40,000 km round, twelve continents, 288 countries, 3,667 cities and the ground in between, all made from one seed. The continents, the groups of countries and your own country are laid out by hand; the rest follows from them. Land is built round you as you go, so nothing loads and nothing is stored.

- **Somewhere to find** in nearly every two kilometres of it: a castle, a wreck, a field of teapots, a flyover that stops, each with its own name and its own story. Nobody placed them. What you find goes in the Gazetteer on your phone.
- **Something to stop for** every few hundred metres in between: a bench, a well, a signpost with real places on it, a hut you can sleep in, a grand piano. You can sit, climb, drink, read, leave a coin or get in the bath.
- **Animals** that belong where they are. Every country has its own cows. There are camels in the desert, reindeer on the tundra, penguins at one end and polar bears at the other. Tame ones let you come up to them, wild ones don't. The Gazetteer keeps count.
- **Every door opens.** Bars, bakeries, museums, baths, casinos, schools: what's inside comes from the country and the door.
- **Every street does something.** Each country has its own lamps, trams and letterboxes. Buy the local paper, sit outside a café, answer a ringing phone box, or take a tram to somewhere in town you haven't seen. The map on your phone shows what is round you wherever you are, with a hint about each place you have not been, and a cab to it.
- **Three words** are the address of anywhere. Send somebody the words, or the link, and they can step into a postcard of the place and look round.
- **Trains** run on 4,001 railways between those cities, whether or not you're watching. You buy a ticket, find the platform and sit down. Every big station has its own front, built the way that country builds: glass arches, columns, stepped gables, tiled roofs in tiers, a carved tower, a mosaic. There's a cab rank outside, and you can tell the driver to take you somewhere you'd like. Taxis are for short hops, like home to the station. You don't start with a car.
- **Flights** leave from 1,435 airports, with airlines, five kinds of plane, delays, security and passports. You ride them from the gate to the gate.
- **Ships** sail from harbours in nearly every town by the sea: ferries of a few hours, overnight boats and ocean liners that take days, with a panelled hall, a saloon with a dance floor and a sun deck with a pool. You buy a ticket and walk aboard, or hire or buy a boat of your own and steer it anywhere there's water.
- **The Register** gives everybody a rank, and countries only let in the ranks they like. Your country is alone at the bottom. Going up takes a long time.
- **There is no world map** at first. You get the parts you've been to or paid for.

`docs/PLANET.md` has the details.

## Character art
Everyone is drawn in code (`por()` in `01a_figure.js`, `fullSVG()` in `07b_chars.js`), Ellie included: `DRAWN` in
`01_engine.js` lists the looks that ignore their art file (hers is still in `art/chars/`; take her out of the list and
run `python3 build.py` to bring it back). To give somebody drawn art, export the same pose from the character
creator once per expression (same canvas, 2560x5120, feet on the same line), then either:

- open `tools/import.html` in a browser, drop the SVGs in (it recognises the creator's file names and, if the
  character is named after its look id, the character too), check the preview, download `<look>.js`, and upload it
  to `art/chars/` on GitHub; or
- `node tools/artprep.js <look> <folder of SVGs>` (or `n=… h=… o=… s=… b=… a=… d=…`).

No rebuild is needed: `index.html` already has a tag for every look's file and skips the ones that don't exist.
A file holds the body once plus the changing part of the face per expression (about 250 KB). The portrait, the face
shots and the 3D figure all switch over, and heights from the creator carry into the world. Missing expressions fall
back (angry → neutral, teary → worried), and a look without art borrows its base character's (`ellie2` → `ellie`,
`kitc` → `kit`, `davex` → `dave`). Run `python3 build.py` only when a new look is added to `CH`.

## Build
Source lives in `src/`. To rebuild `index.html` after editing:

    python3 build.py

`src/guides.md` holds the in-game guides; `build.py` puts them in `32_guides.js`. After a build, `node --check /tmp/all.js` catches two files using the same name.

`build.py` joins `src/style/*.css` and `src/*.js` (each in filename order) and the two halves of the logo (`src/style/logo1.svg`, `logo2.svg`) into `src/template.html`, and writes `index.html`. The fonts are in `vendor/fonts` (all Open Font License), so nothing is fetched from anywhere else.

`vendor/three.bundle.js` is three.js r170 plus the post-processing addons the game uses (bloom, GTAO ambient occlusion, FXAA, output), bundled from `tools/three-entry.js`:

    npm i three@0.170.0 esbuild@0.24.0
    npx esbuild tools/three-entry.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --outfile=vendor/three.bundle.js

## Test (under a minute)
Serve the folder (`python3 -m http.server 8123`), then with Playwright installed:

    node tools/storytest.js 12
    node tools/storytest.js ends
    node tools/storytest.js routes
    node tools/uitest.js [folder for screenshots, or -] [address] [only screens matching this pattern]

The first plays twelve whole runs with no 3D (`?test`) and reports endings, keys held, the plan, chapters, the three witnesses, how far each route got, texts received, errors and missing scenes. The second plays every ending with every possible partner to its ending card and lints every scene. The third plays the three story-heavy strategies twice each: gathering four keys, the true ending (Return to Sender), and the secret one (every phone message and all seven keys). `uitest.js` opens the title, a conversation, a chapter card, every phone app, postgame page, shop, minigame and ending card with an empty, a half-finished and a full save, on a wide screen, a laptop, and a phone held both ways, and reports errors, broken text and anything that runs off the side. To photograph a few screens: `node tools/uitest.js shots http://localhost:8123/index.html '^upright half app'`. In game, F9 or the backtick key opens the debug menu.

    node tools/guidetest.js [-v] [guide ids]

runs every command in every guide against the simulated city, with no browser, and lists any that fail or say something the guide doesn't expect. Run it after changing a command, a site or a guide.

## How the screens look
Two materials. **Paper** (white, plum ink, a slight tilt, a crisp shadow) is anything the game hands you or asks you to press: choices, buttons, badges, letters, the map, clues on the case board. **Night** (dark, see-through plum, no outlines) is anything you just read: the dialogue box, panels, the page behind an app. Icons, items and achievements are die-cut stickers, `stk('name')` in `01d_stickers.js`, and every app has its own colour (`APPC`).

Three fonts: Anybody (`--df`) for names, titles and buttons, narrow and heavy when it's big; Atkinson Hyperlegible Next (`--bf`) for everything you read; VT323 (`--tf`) only on things that really are terminals. The colours are at the top of `src/style/01_base.css`. Labels are plain sentences: no capitals for decoration, no dots between facts.

The stylesheets, in order: `01_base` (colours, fonts, buttons, panels, faces), `02_title`, `03_play` (the world, dialogue, choices), `04_phone`, `05_maps`, `06_cards` (chapter cards, small games, shops, the plan, endings), `07_postgame`, `08_horror`, `09_city` (the city and its phone), `20_scenes` (painted backdrops for when there's no 3D), `21_games` (counters, jobs, small games in the city), `22_desk` (the simulated desktop), `99_last` (reduced motion). Each one ends with its own rules for a phone held upright and sideways.

## How the world looks
Each place has its own few colours, a floor, a wall treatment and a kind of lamp, and nothing is a bare box: walls have skirting, panels and cornices, ceilings have beams, coffers or rafts, and lamps you can see are where the light comes from. Three layers do the work. **Surfaces** (`07d`) carry relief and gloss as well as colour, so grout, grain and pile catch the light. **Light** (`07c`) is worked out once per place and stored: soft shadows, light bounced off floors and walls, and daylight kept separate so it can follow the clock. **Reflections** (`07e`) put the room into polished floors, brass and glass.

To add a room: build the shell with `wallLine` and `floorQ`, then dress it with the kits in `08a`, `08c` and `08e`. Pick materials with `mt(texture, tint, scale, glow, {r, m})`. Lamps are `kPendant`, `kGlobe`, `kSconce` and friends, which draw the fitting and add its light. New shapes should take their randomness from `hsh(a, b)`, because `rnd()` is shared by the whole level.

## Source map
- `01_engine.js`   portraits, VN engine (including Pam's recorded voice, the `moth:` speaker), tutorials, HUD
- `01a_cast.js`    everyone's build and features (LOOKX: height, shoulders, bust, waist, hips, face, eyes, mouth, pose), how each of them stands (STANCE: which hip carries the weight, how far the body is turned, where the feet and the free knee go), colours and drawing helpers
- `01a_faces.js`   the faces, and each character's own seven expressions (FACES)
- `01a_figure.js`  bodies, arms, hands, clothes, shoes, poses and accessories: one connected figure used by the portraits, the phone, the title and the 3D world. `o.back` draws them from behind (hair, pockets, seams, hems, heels, apron strings), for the whole cast and the crowd. The stance is one bend of the whole drawing (`Z.warp`), so clothes, seams and prints move with the body. A build (`B` in LOOKX) sets hips (`hi`, and `hr` for rounder ones), thighs and bust, and from behind `bt` is how full, `sy` how high and `bs` which of six shapes (`SEAT`: round, heart, wide, soft, ath, full). `hc` swaps the hip for one long curve from waist to knee (Sunny, Tilly, Yuki); a higher number brings the thigh in later. `sl` makes the seat longer from top to fold without widening it (Yuki); keep the hem of a pair of shorts well below the fold, or the shape gets cut off. `chest` and `seat` paint the light on them over whatever's worn, and `lift` does that job on dark cloth, where shade can't show. A second outfit is a look of its own (`ellie2`, `kitc`, `rin2`: an entry in `CH`, `LOOKX` and `ARTBASE`), and `lookOf` in `01b_core.js` says who's wearing what today. In the 3D world nobody turns: `faceDir` in `09_world.js` picks the one way each person stands, and you see their back when you walk round behind them. `SPM` in `07b_chars.js` is how big people are
- `01a_hair.js`    hair and hats, front and back
- `01b_core.js`    the week (days and six parts of each), Skill and Clout ranks, closeness, Exposure and its daily reset and fail, clues, achievements, the story summary, what carries over between runs
- `01c_script.js`  the scene language: scenes are written as plain text (`~` narration, `*` thoughts, `name.x:` lines, `moth:` recordings, `?` choices, `if`, `[commands]`) and parsed on first use
- `01d_stickers.js` every icon in the game, drawn as a sticker
- `02_games.js`    minigames you read: quiz, phishing, terminal pipelines, spot-the-difference
- `02b_handson.js` minigames you do with your hands, on one shared frame (`mini`): lockpicking, soldering, folding pastry, losing a tail, a speedrunner's jump, and MOTHLIGHT, an arcade cabinet with its own score table. All work with a mouse, a finger or the keyboard
- `03_data.js`     clues, the thirteen mysteries (one hidden), the witnesses, leads, texts, achievements, the fifteen endings
- `03b_flow.js`    story beats, free time, hangouts, leads, the case board, Sunday's jobs and who is best at each
- `03c_economy.js` money, shops, gifts and what everyone thinks of them, shifts, PEOPLEFINDR
- `03d_chapters.js` the chapters: one a day, which version you get by your choices, their banners (drawn in code)
- `04_days.js`     the calendar: which part of which day belongs to the story, and where the story moves with your choices
- `04a`-`04h`      the prologue and Days 1 to 7 (Pam at the bar, the booth, the noon broadcasts, the burglary, the frame, the offer, the wake, the council, the Mothbox, the roof)
- `04i_endings.js` the fifteen endings and everyone's last night
- `04j_events.js`  the con's timetabled events (quiz, vigil, lockpicking, karaoke, film night, the parade and more)
- `04o_system.js`  the seven keys and who holds them, Pam's seven phone messages, what happens overnight, story injections, who is gone from the week
- `04q_late.js`  turning up at the con on another day, or not at all
- `05_routes.js`   the twenty-two routes' requirements, small talk and the dating rules; `05a`-`05k` their scenes (`05k` has Pia and Linda, your boss)
- `05l_leads.js`   investigations, Pam's messages and Dave
- `05o_texts.js`   texts that want a reply
- `06_finale.js`   hub, shop, Room 1337, Sunday's positions, choosing the ending, the end card
- `06c_postgame.js` the postgame: the week as a tree, endings and how you get them, riddles and plain hints, the week after
- `06d_pgui.js`    the postgame screens
- `06e_title.js`   the title screen: boot, press any key, the menu, files, load
- `docs/STORY_BIBLE.md` the cast, the true history, the keys, the mysteries, the calendar and the endings (spoilers)
- `07_gl.js`       three.js renderer: level builder API, chunked geometry, glass, light pool, per-region environment maps, lightmap packing, bump relief, AO, bloom, colour grade, sky. `LOOK` holds every lighting knob in one place. Everything in one cell of the map shares a single set of vertex buffers: each material draws a slice of it, plain surfaces (any colour, matt or chrome) are one material, and the ambient-occlusion pass draws one mesh per cell, which keeps a busy hall at 1,200 to 1,800 draw calls on High
- `07c_bake.js`    baked lighting, one place at a time (places with a clock also bake how much sky each texel sees, and keep their sun in its own channel, so daylight follows the time of day from either side of the glass): the first visit to a place renders a cube shadow map per light and accumulates them into its lightmaps (soft shadows, falloff, fill, RGBM), caches them in IndexedDB, and frees the previous place's GPU memory. Moving things are lit by `probeAt`
- `07d_surface.js` every floor, wall and cloth as a few lines of GLSL: height, colour and roughness, drawn once into textures the first time a place needs them (`SURF`; `M` is how many metres one tile covers)
- `07e_reflect.js` floors that mirror the room, what brass and glass reflect, and the sky with its clouds, sun, moon and stars
- `07f_art.js`     signs, posters, slides, screens and scoreboards: everything in the world with words or pictures on it
- `07b_chars.js`   full-body character and crowd art
- `08_level.js`    textures and materials
- `08b_level.js`   level helpers + home (flat and bakery)
- `08c_forms.js`   everything that isn't a flat box: turned shapes, bent tubes, soft-edged boxes, and the furniture, plants and lamps made of them
- `08e_dress.js`   what the convention is made of: cladding, felt, big lettering, lightboxes, trussing, shelves, cartons, stage and work lights
- `08u_rooms.js`   the rooms a real building needs: toilets, first aid, the cloakroom, the green room, production, the crew room, lost property, fire exits; and the hotel's bowling lanes, karaoke rooms and washroom
- `08s_suites.js`  the hotel's big rooms, one function each, called from `08j_hotel.js`
- `08t_flat.js`    the paint, joinery and furniture of Flat 1A, the bakery, the bakehouse and the stairs, called from `08f_home.js`
- `08i_site.js`    the site: textures, builder helpers (floors with holes, stair shells, escalators, booths, chandeliers) and the visibility zones (which part of the building can see which)
- `08j_hotel.js`   the Halcyon Hotel, drawn on its own plan and placed 64 m west of it: atrium lobby with a glass front onto its garden, promenade, bar and its terrace in the lane, grill, kitchen, back rooms; mezzanine, ballroom, Lumen Lounge, meeting rooms, library; pool, gym, spa; tower and facades
- `08k_core.js`    the convention core: the Foyer atrium with registration, the cloakroom, the Lumen booth and escalators; the Link and Skybridge to the hotel; Hall C and the Badge Lab; the three-level Ring; the courtyard
- `08l_halls.js`   Hall A (the arena), Hall B, backstage, staff corridors, security, stores, MDF, service corridor, Con Ops/press/speakers, kitchen, break room, loading dock
- `08m_east.js`    the Expo Hall, the south-east concourse, Village Row (two storeys of villages and workshops)
- `08n_south.js`   food court and Sky Garden, cosplay hall, chill-out, nap pods, quiet room, the plaza, the boulevard and the city blocks round the site, the Halcyon Garden, and the outside of the buildings
- `08o_under.js`   car park, NOC, plant room and laundry, hotel basement, service tunnel, the con roof, and the named areas
- `08r_back.js`    what's in the rooms attendees never see: Con Ops, the press room, the speaker lounge, network ops, the plant room and laundry
- `08q_undercroft.js` the Confessional booth on Ring South, the Undercroft (the sealed function room under the hotel where the con began, with the Mothbox), the steel door in the plant room, Fern's potting shed and the cellar steps
- `08d_tower.js`   hotel 13th floor + hotel roof
- `08a_kit.js`     shared props sized in metres (desks, chairs, monitors, plants, lamps, beams, arcade cabinets, bean bags, gym machines, loungers) and turned shapes (`kLathe`)
- `08g_office.js`  Brindle & Co: the third floor of an office tower, with the street below
- `08h_station.js` Central Station: a Victorian train shed, concourse and the tracks out to the city
- `08p_train.js`   the Quarterline train from the inside: three coaches, seats, tables, racks, vestibules, gangways, toilet, bikes
- `09d_train.js`   the train moving: scenery sliding past the windows (fields, terraces, the city, bridges, tunnels, a train the other way), the 16:12 pulling out of Platform 4, the ride itself and arriving
- `08f_home.js`    Proof: a five-level corner building (bakery, Flat 1A, two locked floors, roof terrace) on Linden Street, with the street, square, rear terraces, viaduct and city around it; morning sun baked through real windows
- `09_world.js`    movement, collision, interaction, sprites, minimap, main loop
- `09a_place.js`   who stands where, interactions (phones, the booth, the steel door), crowd, story gates, lifts, train and taxi
- `09b_vfx.js`     cheap GPU effects that make places feel alive: dust, steam, smoke, sunbeams, birds
- `09c_cut.js`    cutscenes (camera moves, close-ups on whoever's speaking, establishing pans) and the title screen's camera
- `09f_weather.js` the week's weather: rain, wet ground, fog and wind, by day and part of day
- `09g_feel.js`    how it feels to be in it: camera focus, jumping, crouching, sliding, climbing, the controller, photo mode
- `09h_play.js`    games you play in the world itself (`WG`: `wgStart({hud, tick, cam, move, down, up, key, pad, end})`): bowling with real pin physics, and karaoke you sing by pitch. On a phone, `g.keysOn` puts an activity's keys on the screen as buttons, and `FINGER` lets one finger drive cars and boats
- `09j_signal.js`  signal sight (V): every device and phone in the room, seen through the walls, and what you can do to each (`DKIND`); looking through cameras; the scan ripple is in the colour grade
- `09k_sneak.js`   people who are looking for you (`agent()`): sight cones, hearing, going to look, giving chase; con security after hours in staff areas with a copied badge
- `09l_jobs.js`    the favours board (three small jobs a day, `JB`, driven by `opEv`), the forty moth stickers, and one-time tips (`guide`)
- `09i_things.js`  what you can do in the con's and the hotel's smaller rooms
- `09e_crowd.js`   the crowd: drawn passers-by in the con's own fashions, standing in groups, sitting in the seats and walking routes
- `10_phone.js`    phone UI and apps (Messages, Calendar, Hearts, Case board, Moth, Stats, Story, Achievements, Bag, Saves, Log, Settings)
- `10c_debug.js`   the debug menu (F9): jump to any day, give keys, clues or Pam's messages, force chapters
- `10b_map.js`     the full-screen map: pan and zoom, level tabs, fast travel grouped by building, search and recents
- `10d_world.js`   the city map: Linden Street, Central Station, Brindle & Co and the Conference Quarter, in three versions (phone, the departures board, the taxi rank)
- `11_saves.js`    save slots, export/import
- `12_input.js`    keyboard + device detection
- `12b_cursor.js`  virtual cursor, so the mouse stays captured through conversations
- `13_audio.js`    the mixer: what plays where and when, crossfades, loudness, one-off sounds, a murmur for each speaker's voice, tape hiss, and surface-aware footsteps (carpet, marble, wood, metal, concrete, grass, gravel)
- `13c_space.js`   sound with a place: the echo of the room you're in, and things that make a noise from where they are (`EMIT`)
- `13b_music.js`   the score and the ambience: instruments, the tune "Lacewing" (Pam's wrong bar and Nell's right one), every loop, and `SCORE`, which says what a scene plays. Loops are rendered in the background the first time they're needed
- `14_horror.js`  secret (spoilers): what happens after every ending has been found, and the rare things scattered through the ordinary game. The debug menu's Give tab can start it
- `20`-`22`        the languages: `20_crypto` (real hashes and ciphers), `21_sql` (a database), `22`-`22d` (Python)
- `23`-`27b`       the computers: `23_host` (one machine), `24_net` (addresses, Wi-Fi, VPNs, who sees which address), `25_shell`, `26`-`26c` (the commands), `27_web` (websites), `27b_post` (mail)
- `28a`-`28g`      what is on them: the map, the people, the sites, the targets, the letters, the machine Hush never mentions
- `29`-`29e`       the desktop: windows, terminal, files, editor, browser, mail, tools, and whose wallpaper it is
- `30`-`32`        money, work, the police, the guides
- `33`-`33l`       the city itself: light, building parts, blocks, and the rooms behind the doors
- `34`-`34d`       vehicles, people on the pavement, traffic, driving
- `35`-`35e`, `36` playing it: the save and the clock, phone and map, the street, the counters, arrest (game over, and the mornings you can go back to), and "Zero logs"
- `28h`, `28i`     the country round the city as facts, and the computers in it
- `33m`-`33s`      the country itself: ground, water, woods, grass, animals, and forty-one places
- `36a`-`36k`      things to do: fishing, golf, races, music, nature, town games, secrets, shops
- `37`-`37f`       the twenty-two people living in the city: where they are, what they think of you, dates, their scenes
- `38`, `38b`      getting better at things: skills, perks, chapters, the day's three small things, the eight evenings
- `39_join.js`     the story and the city as one game: what your week leaves behind, and an evening by the sea during it
- `40`-`49b`       the planet: land, towns, trains, planes, ships, harbours, the map, ranks and the week (`docs/PLANET.md` lists each file)
- `33a_lamps.js`, `44c_air.js` shadows from every lamp, headlight and shop window; mist, light through trees, dust, fireflies and aurora
- `49c_saga.js`    sagas: ways in, endings that carry on or stop, the run and where it can be picked up from, every achievement (`docs/SAGAS.md`)
- `99_boot.js`     startup

## Map
Two separate buildings across a lane, joined by the Link: a glazed two-storey bridge building from the
hotel's Promenade to the con's Foyer, with the Skybridge on its upper floor. The Halcyon Hotel is west:
lobby, café, the bar and its terrace in the lane, the Grill, luggage room, Level 1 (ballroom, meeting
rooms, library, Lumen Lounge), Level 2 (pool, gym, spa), the 13th floor and the roof, with its garden
between its glass front and the Foyer. The Convention Centre is east: the Foyer, Hall C and the Badge Lab,
the Ring around an open courtyard, Hall A and Hall B, the Expo Hall, Village Row, Food Court, Cosplay
Hall, Chill-out, back of house (service corridor, security, MDF, loading dock) and Level 1 (gallery,
workshops, hardware hacking, Creator Corner, Retro Arcade, Con Ops, press, quiet room), with a cloakroom, toilets on both levels, first aid,
a kids' room, a green room, production, a crew room and lost property. The hotel's Level 1 has Halcyon Lanes
(four lanes, bookable) and three karaoke rooms. Underneath:
the car park, network ops, the plant room and the service tunnel, and below the hotel the Undercroft,
sealed since 2010, reached through a steel door in the plant room or the cellar steps behind Fern's
potting shed in the Halcyon Garden. The Confessional, the Moth's booth, stands on Ring South. Areas open as the story needs them
(`GATES` in `09a_place.js`).

## Controls
Desktop: WASD/arrows to walk, Shift to run, mouse to look, E to interact, M for map. The mouse is captured from the moment you press Begin/Continue and stays captured in the 3D world, including during conversations (a drawn cursor appears for choices). Esc, P or Tab opens the phone and frees the mouse; any of the three closes it again (Esc steps back out of an app first). In the postgame, Esc goes back and then closes.
Touch: left stick to walk, drag anywhere else to look, tap the prompt to interact.

In the city: E uses what's in front of you (and gets you out of a vehicle), R opens your laptop, M is the map, and the phone holds your bank, work, bag and guides. In a vehicle: WASD or arrows, Space for the handbrake, C changes the view, L is the lights, H is the horn.

## Deploy to GitHub Pages
Settings → Pages → Build and deployment → Source: "Deploy from a branch" → `main` / `(root)`.
The site is served from `index.html` at the repo root; `.nojekyll` stops Jekyll from processing the files.
Remember to run `python3 build.py` and commit `index.html` after editing `src/`.
