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
| `40_globe.js` | `GLOBE` shape, height, climate: pure functions of a spot |
| `tools/planet/world.js`, `shape.js`, `bake.js` | the drawing of the world, what weathers it, and what packs it small. Run by hand when the map is to change |
| `tools/planet/lore.js`, `make.js` | groups, cultures, governments; then settles the land. Run by hand after the above; writes `41_atlas.js` |
| `41_atlas.js`, `41b_atlas.js` | `ATLASD` the facts, packed (0.9 MB); `ATLAS` unpacked, with questions to ask it |
| `42_lay.js` | `LAY` what stands where, worked out a square at a time: villages, roads, city streets, blocks, plots, fields |
| `43_world.js` | `WORLD` where you are, the ground under you, loading and unloading, the worker that does the sums |
| `44_*` | ground, water, plants, by climate |
| `45_*` | towns and cities: near ones built properly, far ones as walls with lit windows |
| `46_*` | railways and trains |
| `47_*` | airports |
| `48_*` | airlines, the timetable, everything in the air, flying as a passenger |
| `49_*` | rank, passports, borders, the map you're allowed to see |

Everything in 40 to 42 is pure (no page, no drawing) so node can test it and a worker can run it.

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

## Where am I
Game metres are home's own numbers (x east, z south, Central Station near 0,0)
as long as you're within 24 km of home. Further out the numbers start again round x = 49152 and are moved along every few
kilometres, so nothing shakes and nothing of home's answers by mistake. `WORLD.here(x,z)` gives map kilometres.

## Home
Brannock is a poor port of 1.4 million on the east coast of Hesper. The old centre is one district of it: its streets carry on into
the rest, the ring road is gone, the viaduct is part of the real main line, and the forty-one places are out where such places
would be (the dam up in the hills, the golf club in the good suburbs, the lighthouse on its head), up to twenty kilometres away.

## Railways
A track is a line on the ground (or on arches, or in a tunnel) from the atlas's routes. Trains are not simulated one by one across the
world; each has a timetable that is a pure function of the clock, so any train can be asked where it is at any minute, and the
ones near you are drawn there. You ride in real time or sleep through to a stop.

## Flights
The same idea: every airline flies its routes at set hours; weather, demand, distance, politics and rank decide which exist and what
they cost. Delays come from weather and are worked out the same way for everyone, so the departures board, the sky and the
phone agree. Big airports, small airports, security, passport control, gates, boarding, seat, take-off, cruise you can skip, landing.
Breaking into air traffic control is for later.

## Rank: the House
The whole world keeps one register of people, ten floors of it: Cellar, Scullery, Hall, Parlour, Landing, Gallery, Study, Terrace,
Belvedere, Spire. Tarrow is the only country in the world on the bottom floor, and everybody in it is Cellar, so to begin with
no border on Earth will open for you. Every other country is Scullery or above. You may only date your own floor, and countries, trains, lounges
and quarters of cities ask for a floor at the door. Floors have nothing to do with where your family comes from: every continent
has high floors and low ones in it. For now it's a law that is enforced and a slow way up; the long climb gets written later.

## The map
Nobody hands you a map of the world. You have the streets you've walked and what's on the board at the station. Higher floors, travel
and prying open the rest.

## Starting
No car, not much money. The convention starts in a few days. Turning up on another day of it changes things. Its people are mostly
there that week and have their own lives round it. Afterwards the game goes on: the planet is the postgame.

## Room left for later
Stories elsewhere hang on a `where` (country, city, place), a floor and what you know; the atlas has a slot per city for one.
No new sagas and no new people yet.
