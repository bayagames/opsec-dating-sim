# Sagas

A saga is one of the game's stories. It happens in one place, over a set stretch of days, to whoever turns up. There is one so far: CTRL+ALT+CON. This page says how the frame works and what a new saga has to bring.

The code is in `src/49c_saga.js`.

## How a run works

- A run is one life. It starts on Friday 26 June and time moves forward.
- A saga can only be entered through one of its ways in, on the days it is happening. If you don't go, it happens without you.
- Every saga ends in one of its own endings. The ending decides three things: whether the run goes on, what is different about the world afterwards, and who is in it with you.
- After an ending you can carry on in the world, or start again from the beginning. If the ending stops the run, you can go back to the morning after the last saga you finished.
- To see another ending of the same saga you start again. Saves from a week that has had its ending can't be loaded, and mornings from before it are cleared.
- A file that has never been to the con gets some grace. When registration shuts on Thursday, Ellie rings, and you can still go from wherever you are.

## Who you can meet

Everybody you can be close to belongs to a saga. `SAGA.knows(id)` is true once you've met them in one, in this run or in the ending the run was carried on from. Until then:

- they aren't in the city, and somebody else minds their counter
- messages that would have come from them come from where they work instead (`VOICE`)
- they aren't on the People page

Text that names one of them should go through `SAGA.tx(text)`. Texts, emails, notes, street remarks, shop rows and goals already do.

## What a saga brings

```js
SAGA.add({
  id:'con', n:'CTRL+ALT+CON', at:'The Halcyon, Brannock', area:'home',
  from:7*1440, to:14*1440, dates:'29 June to 5 July',   // game minutes; 0 is midnight on Monday 22 June
  blurb:'...', art:'sixteen',                           // a chapter banner for its card
  cast:ROM,                                             // who can be met there
  order:ENDORDER, info:ENDINFO,                         // endings: [name, line, tier]
  rooms:['map','ends','scenes','records','after'],      // its postgame pages
  state(){ /* 'soon', 'open', 'on', 'done' or 'missed' */ },
  ways:[{id:'train', n:'The 16:12', d:'...'}],         // hid:1 keeps one off the list until it's been found
  ends:{source:{go:1, w:{...}, mod:{...}, say:['...']}}
});
```

For each ending:

| Field | What it does |
| --- | --- |
| `go` | 1 if the run can carry on afterwards, 0 if it stops there |
| `w` | Facts about the world, read later with `SAGA.world('tapes')` |
| `mod` | Numbers that move: `shop` (prices), `gig`, `bounty` and `jar` (pay), `heat` (how long before the police come looking; above 1 is longer) |
| `say` | Lines for the ending card and the run page. Say every number that moves |

`mod` values multiply across every saga in the run.

The saga's own code has to call:

1. `SAGA.entered(id, way)` when the player goes in.
2. `SAGA.finish(id, ending, {who, met, at, via})` when the run goes on, before the first morning.
3. `SAGA.keep()` once that morning has begun. This is the place a run can be picked up from.
4. `SAGA.stopRun(id, ending)` if the ending has `go:0`.

The con does this in `49b_week.js` (`go`, `ended`, `home`) and `39_join.js` (`carry`).

## Achievements

`ACHV` in the same file sorts every achievement into four groups:

- **Anywhere**: the run, work and travel
- **Places**: Brannock, the sea, and each continent
- **People**: two for each person, plus the one for finishing their story. Their names stay hidden until you've met them
- **Sagas**: each saga's own, which also appear in its postgame

Add one to `N` with its name, its line, a test (or `null` if something else awards it), whether it is hidden, and where it belongs.
