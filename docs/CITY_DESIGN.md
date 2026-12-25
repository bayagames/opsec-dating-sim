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
| `22_python.js` | `PY`: Python turned into JavaScript generators; own object model, so scripts can't touch the page |
| `23_host.js` | `HOST`: a computer. Files with owners and modes, users, services, processes, firewall, logs, packages |
| `24_net.js` | `NET`: addresses, routers and NAT, DNS, Wi-Fi, Bluetooth, VPNs, onion routes, who sees which address |
| `25_shell.js` | `SH`: a shell (pipes, redirects, variables, loops, functions, scripts, jobs) |
| `26_cmds.js` | the commands |
| `27_web.js` | `WEB`: HTTP between simulated hosts, server apps written in Python, cookies, sessions |
| `28_sites.js` | the companies, their networks and sites, the people who work there, the hidden web |
| `29_desk.js` | `DESK`: the screen of a computer: boot, login, windows, terminal, browser, editor, mail, settings |
| `30_eco.js` | `ECO`: bank, crypto, shops, devices, vehicles, homes, businesses, jobs |
| `31_cops.js` | `COP`: evidence, cases, warrants, wanted level, arrest, court |
| `32_guides.js` | the guides |
| `33_city.js` | the city: map, streaming, buildings, interiors, light |
| `34_life.js` | traffic, driving, people, the clock |
| `35_play.js` | things you can use in the street, and the contracts |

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
