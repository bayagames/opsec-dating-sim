# The planet

One world the size of the Earth (6,371 km), from one seed, walkable everywhere. It replaces the idea of "the city and the
country round it": the old city and its countryside are taken apart and rebuilt as places on the planet.

## What is by hand and what isn't
| by hand | worked out from the seed |
|---|---|
| the continents: every outline, mountain range, tableland, lake, big island and island group (`tools/planet/world.js`) | coast in detail, fjords, hills, rivers, wind and rain, climate, what grows |
| sixty groups of countries: where, language, way of building, wealth, rank, politics, every country's name (`tools/planet/lore.js`) | borders, cities (names, size, site), railways, motorways, airports, airlines, flags, money |
| home: Brannock in Tarrow, its centre and forty-one places round it | the other thirty kilometres of Brannock, every other city, town, village, farm, station and airport |

## Files (each only knows the ones above it)
| file | what |
|---|---|
| `tools/planet/world.js`, `shape.js`, `bake.js` | the drawing of the world, what weathers it, and what packs it small. Run by hand when the map is to change |
| `tools/planet/lore.js`, `make.js`, `fields.js`, `airports.js` | groups, cultures, governments; then settles the land; then finds room for airfields. Run by hand after the above; they write `41_atlas.js` and `41c_fields.js` |
| `40_globe.js` | `GLOBE` shape, height, climate: pure functions of a spot |
| `40c_land.js` | what kind of country it is: some twenty landscapes in ragged regions, and each region's name |
| `41_atlas.js`, `41b_atlas.js`, `41c_fields.js` | the facts, packed; `ATLAS` unpacked, with questions to ask it |
| `41d_charts.js`, `41e_seas.js` | finding a way by water; every harbour and lane, packed (made by `tools/planet/seas.js`) |
| `42_earth.js` | the land a square at a time: ground, water, fields, roads, plants, and the map tiles |
| `42b_town.js` | towns and cities: streets, blocks, plots, buildings, near and far |
| `42c_ports.js` | stations |
| `42cb_halls.js` | the front of the station: fifteen kinds, chosen by how the country builds (`LIKE`) and altered by which city it is. Everything local to the hall, minus v is the street. Whatever's drawn that you could walk into goes through `so()` |
| `42d_air.js`, `42e_terminal.js` | airfields and what's inside a terminal |
| `42f_harbour.js` | where a harbour's quay, piers, berths, hall, marina and lighthouse are. `o.row` is the waterfront: houses with something open in the bottom, one big thing, and what a port needs behind. `o.yd(a, b)` says whether that stretch is where the containers go |
| `42ba_avenue.js` | what a street is like: ten kinds of avenue, each country's lamps, letterboxes, bins and road paint, and what's strung across the old streets |
| `42g_civic.js` | what towns are for: schools, markets, theatres, breweries, squares, parks, and the yards behind the houses |
| `42h_sights.js` | something worth walking to in nearly every two kilometres: which kind, where in the square, its name and its story |
| `42i_things.js`, `42j_wonders.js` | the kinds themselves: about sixty for the country, about twenty for towns |
| `42bb_kit.js` | what makes one city not another: its landmark, its quarters, old walls, skybridges, cranes, roof terraces, metro lines |
| `42bc_grow.js` | cities that grow: old roads, river, walls, villages, rings and railways, then districts, streets and blocks (every city but home and the made-up ports: `T.isNew`) |
| `42bf_looks.js` | how each of the 34 styles builds: its streets and what they're paved with, what fills a block, roofs, colours, what's on the front and the top, and what goes up when something comes down |
| `42bd_plots.js` | what stands in those blocks: plots cut from the streets, buildings in the shape of their plot, each in its own shade; squares, downtowns, landmarks |
| `42be_lanes.js` | the roads of a grown city: junctions, bridges, quays, roundabouts, the motorway on legs, kerbs, far-off blocks, the map |
| `42l_nature.js`, `42m_works.js`, `42n_odd.js` | more kinds of sight: waterfalls, volcanoes, caves; dams, refineries, megastructures; one-in-a-thousand objects, nomads, outposts, towns that do one thing |
| `42o_wires.js` | pylon lines between big towns, in each country's own shape |
| `42p_front.js` | the seafront of every town that has a sea. It follows the real shoreline (half a kilometre at a time, always worked out the same way so the pieces join), and each stretch is a promenade, a beach or a quay. `T.frontBig(i, j)` is the big thing on that stretch: a pier, a marina, a wheel, a sea pool, a lighthouse, houses on stilts, steps, a lido. It's called `T.shore`, because `T.front` is the front of an airport |
| `42k_wayside.js` | the small things: one in most of the 256 metre squares of open country. A bench, a well, a hut, a signpost to real cities, a piano. `T.nook(i, j)` is the one in a square |
| `43_world.js` | `WORLD` where you are, the ground under you, loading and unloading, the workers that do the sums |
| `43b_streets.js` | traffic and people in streets that nobody drew |
| `43a_script.js`, `43c_folk.js` | shop names in other alphabets; the solid people in everybody else's streets |
| `43n_feast.js` | `FEAST` festivals worked out from a town's number and the date |
| `43p_metro.js`, `43q_quarters.js` | the underground, lifts to roofs; telling you which quarter you've walked into |
| `43d_keep.js` | `KEEP` saving where you and your cars are, anywhere |
| `43e_explore.js` | `WANDER` finding things, the Gazetteer on your phone, three-word addresses, and postcards |
| `43r_views.js` | `VIEWS` links to an exact view, the best view nearby, treasure trails, mysteries over five countries, sets |
| `43s_swim.js` | `SWIM` swimming, diving, reefs, kelp, and climbing up ledges |
| `43t_glide.js` | `GLIDE` hang-gliders, balloons and sledges |
| `43u_busk.js` | `BUSK` a tune for every town on its country's instrument, and a table game for every country |
| `43v_boats.js` | `BOATS` other people's boats, on rivers and canals: twenty-one kinds, by country and by how wide the water is. All worked out from the clock. Wave, or ask for a lift |
| `43w_front.js` | `FRONT` what there is to do at a pier, a marina, a wheel and the rest |
| `43x_manners.js` | `MANNERS` each country's way of saying hello, and two more rules. You're told once |
| `44e_skies.js` | rare skies: eclipses, comets, tornadoes, sandstorms, rainbows |
| `43f_fitout.js`, `43g_plans.js` | rooms: what they're fitted with, and the plans they're laid out to |
| `43h_words.js`, `43i_rooms.js` | what's for sale and what's said; `ROOMS` going in and out of any door on the planet |
| `43j_kerb.js` | `KERB` things on the pavement that do something: kiosks, stalls, café tables, phone boxes, letterboxes, benches, tram and bus stops |
| `43k_round.js` | `ROUND` what the phone's map says anywhere but home: what there is to see near you, the doors you can go through, how to get about, and a cab there. `HINT` is what a question mark says before you've been: every kind of sight in `T.KD` should have one |
| `43m_wayside.js` | `WAYSIDE` what you can do with them |
| `43n_beasts.js` | `BEASTS` about sixty kinds of animal, built from measurements, living where that climate and that country would have them, and birds going over |
| `44_rail.js`, `46_stations.js` | `RAIL`, `TKT` trains, tickets, boards |
| `44b_deck.js` | what the world looks like from above the clouds |
| `44c_air.js` | mist, light through trees, dust, leaves, fireflies, aurora |
| `44d_clime.js` | `CLIME` the light and the air of a place: haze, sky, colour of the sun |
| `45_chart.js` | `CHART` the maps |
| `47a_airways.js`, `47b_jets.js` | `WAYS` airlines and the timetable; `JETS` the aircraft |
| `47c_seaways.js`, `47d_ships.js` | `SEAS` ships and their timetable; `SHIPS` what they're made of, inside and out |
| `48_fly.js`, `48b_airport.js` | `FLY` everything in the air, and you in it; `PORT` everything you do at an airport |
| `48d_sea.js`, `48e_harbour.js`, `48f_helm.js` | `SEA` every ship near you, and the one you're on; `QUAY` everything you do at a harbour and aboard; `HELM` boats of your own |
| `48c_ears.js`, `13d_world.js` | `EARS` what anywhere sounds like; the tunes and the air it uses |
| `49_rank.js` | `RANK` floors, passports, borders, the map you're allowed to see |
| `49b_week.js` | `WEEK` one life: the weekend before the con, the ways into it, what happens if you're late or stay away, and coming home |
| `49c_saga.js` | `SAGA`, `ACHV`, `RUNP` the frame a story hangs on. See `SAGAS.md` |

Everything in 40 to 42 is pure (no page, no drawing) so node can test it and a worker can run it. The timetables are too.

## The map of the world
One flat map that joins up at the sides: X runs 0 to 40,030 km east and comes round again, Z is kilometres south of the equator.

- Hesper: the old wet continent, home. One mountain wall across it, forty small countries, a warm sea underneath.
- Norrhavn: the roof of the world, fjords below and ice above, joined to Shenlu at its eastern end.
- Shenlu: the biggest land and the most people. Aravanti ran into its south side and the highest mountains are where they met.
- Qadir: the hinge between Hesper, Umbara and the east. Umbara: desert, rainforest, two rift lakes, and a hook at the bottom.
- Talasi: the island sea. Ostara: a crescent round a shallow warm sea. Aurel: alone in the south-east.
- Columbe, with the Eye (an old crater, now a round bay with an island in it), and Corazal hung from it by a thread.
- Albedo: the ice.

Rain is worked out by blowing wind over that for a while, so deserts are where deserts would be: about one part in fifteen is dry.

## Why everywhere is different
Nobody placed any of this. Each layer is a function of the spot and of the layers above it, so what turns up belongs there.

1. **Landscape** (`40c_land.js`). The world is cut into ragged regions about seventy kilometres across. Each is one kind of country,
   picked from what its climate and height allow: drowned karst, red desert with islands of rock, stone pillars, terraces, badlands, salt.
   It bends the ground and says what grows and what colour things are.
   Over all of it, whatever the region, go **the hills between**: ridges, scarps or round hills, so there's something on the skyline from nearly
   anywhere. They leave a valley for each river and main road, stop short of towns, and keep out from under aircraft coming in to land.
   `node tools/planet/skyline.js` says what share of places still have a dull view.
2. **Towns** (`42b_town.js`). A town's plan comes from its culture, its age, its hills and its water. Thirty-four styles of building.
   **Grown cities** (`T.isNew(c)`: all of them but home and the ports; `T.allOld=true` puts the old sheets back to compare) don't use any of what follows. `T.grow.city(P)` is the history, in metres
   from the middle; `T.plots.get(P,i)` is one quarter of it, made when it's wanted; `T.lanes.paint` draws a square. The ground under one is
   gentler than the country round it (`T.ease`): it comes down to the river and has a proper hill or two.
   Laying one out takes up to a second or two, so the page never does it (`T.remote`; it says so in the console if something tries). Workers do, and send
   back in `out.know` the few things the page asks about: where the landmark is and where each two kilometres' surprise is (`T.spot`, `T.learn`).
   Until they have, the page's answer is "don't know", and nothing may remember that as "none". Metro stops (`KT.metro`) are cheap enough to work out
   anywhere, and a quarter finds room for the ones that come up in it (`V.tubes`). Trains on legs go along the longest big roads (`rails`, `legs`).
   `V.net` is two sheets of squared paper on which everybody walks to where they're going by the easiest way, so main roads go round hills, share
   bridges and run together; `g.busy(x,z)` says how many people pass a spot, and shops, height and rebuilding follow it. `g.hills` have a road over
   them and streets that go round; `g.towns` were swallowed and keep their own high street, church and builders (`styleOf`); `g.out(x,z)` is how far
   out of town it feels, and past .8 it's fields. `V.invent` writes each city's own book of street patterns (`g.book`): sizes, frames and rules.
   `T.looks.LOOK[style]` (`42bf_looks.js`) is what makes one style not another, and the place to start if two look alike: `mix` is the street patterns from the core outwards,
   `how` what fills a block (`rows` wall to wall, `court` houses round a yard, `solid` back to back, `comp` huts behind a wall, `loose` one at a time), `rf` the roofs, `c`/`rc`/`tr` the paint, and
   `top`/`face` how often each thing goes on the roof or the front (water tanks, wind towers, prayer flags, shutters, signs). A city then leans all of it its own way in `taste`.
   A quarter next to another district may be built the neighbour's way (`q.o`), and a few plots in every street have been rebuilt since (`late`): `IN` in the same file says what with,
   how often (`lf`) and how high (`lh`), and `NEW` what each of those looks like.
   `RD` is what the small streets are made of (`rd`, by age: old, middling, new, and `tar` is tarmac), how wide they are (`wd`), the pavement (`pv`) and how likely the old town's main roads are to
   match (`big`). `T.looks.road(style, city, age, district)` gives the answer: most districts go along with the city's favourite. Loose ground gets no zebra crossings, and nobody paints lines on cobbles.
   To compare cities, draw `T.grow.city(P)` for several with `T.allNew=true`.
   Blocks are filled from what the neighbourhood is, and the ground behind them is divided into yards with a use.
   Then the streets (`42ba_avenue.js`): each town picks up to four kinds of avenue it likes (tramlines, a walk with stalls, cycle tracks,
   water down the middle, dust), and each country has its own street furniture. A building that would stand in the road is made
   narrower or shallower until it doesn't, or isn't built.
   A main road stops at the edge of town (`T.townCut`): it comes down to the level of the first avenue, the avenue leaves a gap for it, and the
   town's own streets take over. `l.tw` says which pieces of a road that is, and `l.tj` where they join. If the first avenue is in the water, it keeps
   its bridge and tries the next.
3. **Sights** (`42h_sights.js`). The planet is cut into squares two kilometres across, and nearly every one has something in it. A kind says how
   much it wants a piece of ground (`w`, or `cw` in a town), the square is searched for the best spot, and the kind rolls its own
   measurements. The name is in the language of the country. The story is put together from a person, a year, a deed, and an ending that goes with the deed.
   Between the sights there are **wayside things** (`42k_wayside.js`), one to most squares of a quarter of a kilometre. A kind says how much room it needs,
   how steep the ground can be, and how much it belongs there. It never goes in a road, a river, a house or somebody's wheat.
   **Animals** (`43n_beasts.js`) are the same idea with half kilometre squares, but they're worked out where you are and not in the workers. A kind is a
   line of measurements in `Q` (four legs) or `B` (two), and a line in `SP` for its name, how many there are together and where it lives. Each is eight
   drawings, standing, grazing and six of a step, and an animal shows whichever it's up to.
4. **Rooms** (`43f` to `43i`). Every door has a number, and the number is the whole of what's inside.
   On the pavement, `avenueOf` writes down everything that does something (`out.use`, five numbers each: kind, x, y, z and a number), and `KERB` works it:
   a kiosk is a room with no room, a stop lists real places in the same city, and one phone box in six is ringing.

To add a kind of sight, put it in `42i_things.js` or `42j_wonders.js` with `R` its radius, `w` or `cw`, `q` its measurements, `d` how it's drawn, and
`n`, `is`, `t`, `a` its words. Give it `top` if it can be climbed. Then run the check below.

`WANDER.words(X,Z)` turns any square into three ordinary words, the same three for everybody, and a fourth narrows it to eighty metres. A link ending
`#to=word-word-word` offers a postcard of the place: you can step in, look round and step out again, and you haven't travelled.

**The check.** A square that throws in a worker is simply missing in the game, with nothing said. So after touching anything from `40c` to `42k`:

    node tools/planet/check.js [seconds] [seed] [air | towns | big | again | coast | wires | land] [1/3]

It makes airports, a town of each style, every landscape and every sight at several sizes, then anywhere at all until the time is up.

**A thing can stand outside its own square.** A town block belongs to the square its middle is in, and can reach half a kilometre past the edge. Anything
that looks up walls, doors, floors or trees goes through the list of squares close by and asks each how far it reaches (`43_world.js`, `within`).

## Keeping it light

Building geometry is freed from ordinary memory once the graphics card has it (`bu0` in `43_world.js`), except water, which the mirror measures
against. Squares you've left are kept up to a weight, not a number (`held`, in `43_world.js`), and less of one on a phone. Anything a worker remembers
goes through `lru()` in `42_earth.js` so `E.slim(k)` can shrink it. The quality names are `low`, `medium` and `high`; there's no `med`.

In the game a piece of a square that goes wrong is left out, and the rest of the square is still there; the console says which. The checker sets `E.strict`, so there it's an error.

`node tools/planet/beauty.js 12 SEED folder` goes to places nobody chose, photographs them, and lays the pictures out dullest first. It can't tell beautiful from ugly. It can tell
empty from full, which is most of what goes wrong.

`node tools/planet/check.js 45 SEED towns`, `... big` and `... land` build squares all over the planet and say what's wrong with any of them. They can run
side by side, and `towns` can be split between several with `1/3`, `2/3`, `3/3`.

## Where am I
Game metres are home's own numbers (x east, z south, Central Station near 0,0) as long as you're within 24 km of home. Further out
the numbers start again round x = 8192 and are moved along every few kilometres, so nothing shakes and nothing of home's answers by
mistake. `WORLD.toMap(x,z)` gives map kilometres, `WORLD.toHere(X,Z)` the other way. Home's own ground is 4.2 m below what the map
says; abroad, 0 is the sea.

Anything that has to outlive that (a save, a car you left in a field) is written down in map kilometres. Files that keep loose things
in game metres join `WORLD.onOrigin` (the numbers have moved along by this much), `WORLD.preMode` and `WORLD.onMode` (home's
numbers are about to change for the world's, or back). If you stop playing on a train or in the air, you've slept the rest of the way.

## Home
Brannock is a poor port of 1.4 million on the east coast of Hesper. The old centre is one district of it: its streets carry on into
the rest, the ring road is gone, the viaduct is part of the real main line, and the forty-one places are out where such places
would be (the dam up in the hills, the golf club in the good suburbs, the lighthouse on its head), up to twenty kilometres away.

## Railways
A track is a line on the ground (or on arches, or in a tunnel) from the atlas's routes. Trains are not simulated one by one across the
world; each has a timetable that is a pure function of the clock, so any train can be asked where it is at any minute, and the
ones near you are drawn there. You ride in real time or sleep through to a stop.

## Flights
The same idea as the trains: 1,435 airports in five sizes, an airline for nearly every country (big ones
have two) and eight cheap ones nobody admits to using, and a timetable that is a pure function of the clock.
What decides that a flight exists: how many people live at each end and how rich they are, distance, whether the two countries are on
speaking terms, which airline is at home where, and what the aircraft can do (five made-up models, from the propeller-driven
Wren 70 to the four-engined Albatross 500; the longest route is a little over 15,000 km). Fares follow the same things and how late you leave it. Bad weather at either
end makes a flight late in the same way for everybody, so the departures board, the announcements, the sky and the phone agree.

An airport is laid out by `T.airport(a)`: runways laid along the usual wind, taxiways, stands, halls, piers, desks and gates. The land,
the aircraft, the crowd and the map all read that one plan. A stand is given to a flight for as long as it's on the ground, and the runway is
shared out so that two aircraft never want it at once.

Your day: a desk or a machine, security, passports if it's abroad, a gate, a door in a real aircraft, your own seat, the walk round
the cabin, the seat-belt light, the climb through the weather, the towns going by below, and landing somewhere else. The clock
runs as slowly as yours while you ride; you can sleep until it starts to come down.

Breaking into air traffic control is for later. The planes don't crash until then.

## The sea
Nearly every town by the sea has a harbour, and about two thousand lanes join them. Nothing is remembered about a ship: where any of
them is at any minute is worked out from the lane, like the trains. There are three sorts that carry people: a few hours, overnight,
and across an ocean, which takes days.

You buy a ticket in the hall (a car can go too), wait for the board, and walk through a door in the side. Aboard there's a lounge, a
bar, the open deck, and a cabin to sleep in if you've paid for one. The floor you walk on never tips; the motion of the sea is put on
afterwards, view and all.

You can also hire or buy one of four boats at the marina. It's steered by hand and uses fuel. The chart will find a way round the land
to any harbour on Earth and hold the course while you sleep, for as long as the tank lasts. The boat stays where you tie it up.

## Sound
Each continent has a tune of its own and each climate its own air. Aircraft and trains you can hear are the ones that are there: they rise
and fall as they pass, and lose their top end with distance. Airports announce their real flights, yours first.

## Driving
Any car goes anywhere there's ground. It stays where you leave it, on this side of a border or the other, and Longbottom Freight will
bring it home for a price if you can't face going back.

## Rank: the House
The whole world keeps one register of people, ten floors of it: Cellar, Scullery, Hall, Parlour, Landing, Gallery, Study, Terrace,
Belvedere, Spire. Tarrow is the only country in the world on the bottom floor, and everybody in it is Cellar, so to begin with
no border on Earth will open for you. Every other country is Scullery or above. You may only date your own floor, and countries, trains, lounges
and quarters of cities ask for a floor at the door. Floors have nothing to do with where your family comes from: every continent
has high floors and low ones in it. For now it's a law that is enforced and a slow way up; the long climb gets written later.

## The map
Nobody hands you a map of the world. You have the streets you've walked and what's on the board at the station. Higher floors, travel
and prying open the rest.

## Starting: one life (`49b_week.js`, scenes in `04q_late.js`)
A new game is one life, and the week at the con is a part of it.

- **Friday 26 June** is the story's prologue. **Saturday, 10:00** you wake up in the open world with about £40 and no car.
- **The con runs from Monday 29 June to Sunday 5 July.** You can go to it from home on Monday (all of Day 1), from Central
  Station before the 16:12, by a later train or on foot until 20:30, and on Tuesday, Wednesday and Thursday from nine until
  two. After that the doors are shut to you.
- **A different day is a different start.** If you weren't at the bar on Monday night, Pam rings you instead, wherever you are,
  and what you missed reaches you by phone, in the newspaper and in Ellie's bakery. Bea has kept your envelope. People you
  would have met already introduce themselves when you find them. `S.f.late` is the day you came (2 to 4).
- **You can also not go.** The week happens without you, nobody publishes the names, and Monday comes anyway.
- **While it's on** its people are at it: they aren't at work, at home or on a date, others stand in behind their counters, and
  the Undercroft is shut. Ellie is the exception, because somebody has to do the bread.

Two saves are involved. The life is in the city's slot with `S.city.con` = `soon`, `on`, `shut`, `missed` or `done`; the week is an
ordinary story save whose `S.link` names the life it belongs to. An ending then offers "Go home": the life's clock steps
through the week (rent, prices, news), `TIES.carry` brings back what you did, and you get up on Monday 6 July. After that the
planet is the postgame. "Off the Record" on the title starts on that same Monday with no story behind it, and "Only the con"
plays the story on its own.

**The last call.** Registration shuts on Thursday at two. On a file that has never been to the con, Ellie rings then, and you can still
go from wherever you are. After that the week is missed for that run.

What a new saga has to bring is in `SAGAS.md`.

## Room left for later
Stories elsewhere hang on a `where` (country, city, place), a floor and what you know; the atlas has a slot per city for one.
No new sagas and no new people yet.
