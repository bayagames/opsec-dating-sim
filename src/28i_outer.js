/* ============ THE COUNTRY IS COMPUTERS TOO ============
   One machine for each place outside the city that has a plug: a lighthouse, a dam, sixteen thousand solar panels, a golf
   club's lawn sprinklers. 36k_more.js reads them every couple of seconds and the place does what the row says. Each has one
   weak spot, and each weak spot is something a guide teaches. */
(()=>{const S1=SITES,{web,mkdb,head,dev,net}=S1,L=LAND.SITE,FP=S1.FP;
const at=(id,dx,dz,y)=>({reg:'city',x:L[id].x+(dx||0),z:L[id].z+(dz||0),get y(){return(L[id].y||0)+(y===undefined?1.5:y)}});
const run0=`
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=80)
`;
const pg=(t,css,b)=>`<!doctype html><html lang=en><meta charset=utf-8><title>${t}</title><style>*{box-sizing:border-box}${css}</style>${b}</html>`;
const LOOKS=['film','night','cream','red','sea','pink','matrix'];
const opts=`{% for l in ${JSON.stringify(LOOKS).replace(/"/g,"'")} %}<option {{ 'selected' if l == r.look }}>{{ l }}</option>{% endfor %}`;
S1.outer=()=>{
/* ---------- Gannet Head Light: the password is on the wall outside ---------- */
net('gannetnet',{name:'Gannet Head Light',cidr:'10.18.71',ap:{ssid:'GannetHead',pw:'gannet1871',pos:at('light',6,-4,8),pw0:-24},admin:'keeper:gannet1871'});
dev('gannet',{lan:'gannetnet',oct:10,host:'lamp',ver:'Ubuntu 18.04',rootpw:null,users:[['keeper','gannet1871',{groups:['sudo']}]],pos:at('light',6,-4,20),org:'Gannet Head Light',title:'The lamp',
 setup(h){h.put('/home/keeper/for-whoever-is-next.txt','The lamp turns on its own now. It asks this machine what to do.\n\n  turn    goes round. rpm says how fast. Two is right. Do not be clever.\n  still   stops where it is\n  morse   says whatever is in "say", over and over\n  off     do not\n\nIf you turn it off there is a coastguard and he is called Derek and he will ring.\nThe Wi-Fi is the name of the place and the year on the board outside. My niece says that is a bad password. My niece does not live up here.\n',{u:1000,g:1000})},
 app:head('/srv/web/lamp.db','fresnel')+`MODES = ['turn', 'still', 'morse', 'off']

def lamp():
    return db().execute('SELECT * FROM lamp WHERE id = 1').fetchone()

@app.route('/')
def home():
    return render_template('lamp.html', l=lamp(), modes=MODES)

# no login. If you have climbed all the way up here you are allowed
@app.route('/set', methods=['POST'])
def set_():
    m = request.form['mode']
    if m not in MODES:
        abort(400)
    rpm = max(0, min(40, int(request.form.get('rpm', 2))))
    con = db()
    con.execute('UPDATE lamp SET mode = ?, rpm = ?, say = ? WHERE id = 1', (m, rpm, request.form.get('say', '')[:40]))
    con.commit()
    return redirect('/')
`+run0,tpl:{'lamp.html':pg('Gannet Head','body{margin:0;background:#0d1b2a;color:#ffe9b8;font:18px/1.6 Georgia,serif;padding:8vh 10vw}h1{font-size:54px;font-weight:400;margin:0}form{margin-top:30px;display:grid;gap:14px;max-width:460px}input,select{font:inherit;background:#132a40;color:#ffe9b8;border:0;border-bottom:2px solid #ffe9b8;padding:8px}button{font:inherit;background:#ffe9b8;color:#0d1b2a;border:0;padding:12px;cursor:pointer}','<h1>The lamp is {{ "off" if l.mode == "off" else "lit" }}.</h1><p>Eighteen sea miles in clear weather. Fourteen in most weather. In fog it is a rumour.</p><form method=post action="/set"><label>What it does <select name=mode>{% for m in modes %}<option {{ "selected" if m == l.mode }}>{{ m }}</option>{% endfor %}</select></label><label>Turns a minute <input name=rpm value="{{ l.rpm }}"></label><label>What it says, in morse <input name=say value="{{ l.say }}" maxlength=40></label><button>Tell the lamp</button></form>')},
 db:{'lamp.db':()=>mkdb({lamp:['id INTEGER PRIMARY KEY, mode TEXT, rpm INT, say TEXT',[[1,'turn',2,'']]]})}});
/* ---------- the Starlight: a poster page that hands over any file you ask for ---------- */
net('starnet',{name:'The Starlight Drive-in',cidr:'10.18.12',ap:{ssid:'Starlight Guest',sec:'open',pos:at('drive',8,-36)},admin:'admin:popcorn',fwd:['443 10.18.12.10:443','80 10.18.12.10:80']});
web('starlight',{lan:'starnet',oct:10,names:['starlight.qtr'],host:'booth',title:'The Starlight Drive-in',desc:'Films under the actual sky. Bring a blanket and a jump lead.',kw:'cinema film drive-in movie car date screen',org:'The Starlight Drive-in',pos:at('drive',14,-36),users:[['reel','RewindPlease',{}]],
 app:head('star.db','sprocket')+`import config

@app.route('/')
def home():
    return render_template('home.html', r=db().execute('SELECT * FROM reel WHERE id = 1').fetchone())

@app.route('/poster')
def poster():
    # posters are text files because the scanner broke
    f = request.args.get('f', 'tonight.txt')
    try:
        return '<pre style="font:20px Courier New;padding:40px">' + open('/srv/starlight/posters/' + f).read() + '</pre>'
    except OSError:
        abort(404)

@app.route('/booth', methods=['GET', 'POST'])
def booth():
    if request.method == 'POST' and request.form.get('pin') == config.BOOTH_PIN:
        session['ok'] = 1
    if not session.get('ok'):
        return render_template('pin.html')
    return render_template('booth.html', r=db().execute('SELECT * FROM reel WHERE id = 1').fetchone())

@app.route('/booth/set', methods=['POST'])
def set_():
    if not session.get('ok'):
        abort(403)
    con = db()
    con.execute('UPDATE reel SET text = ?, look = ? WHERE id = 1', (request.form['text'][:80], request.form.get('look', 'film')))
    con.commit()
    return redirect('/booth')
`+S1.run(5000),
 tpl:{'home.html':pg('The Starlight','body{margin:0;min-height:100vh;background:linear-gradient(#0b0820,#2a1650 60%,#c2542e);color:#ffd98a;font:20px/1.5 "Palatino Linotype",Palatino,serif;text-align:center;padding:9vh 6vw}h1{font-size:76px;margin:0;font-weight:400;font-style:italic}a{color:#fff}','<h1>The Starlight</h1><p>Tonight, on the big wall:</p><h2 style="font-size:40px">{{ r.text if r.text != "THE SECOND KETTLE" else "See the board by the gate" }}</h2><p>Gates at seven. Tune your car to 87.9 for the sound, or guess.</p><p><a href="/poster?f=tonight.txt">Tonight\'s poster</a>, <a href="/poster?f=rules.txt">the rules</a></p>'),'pin.html':pg('Booth','body{background:#120c24;color:#ffd98a;font:20px Palatino,serif;padding:20vh 0;text-align:center}input,button{font:inherit;padding:10px}','<form method=post>The projection booth. PIN: <input name=pin type=password> <button>Up the ladder</button></form>'),'booth.html':pg('Booth','body{background:#120c24;color:#ffd98a;font:18px Palatino,serif;padding:60px}input,select,button{font:inherit;padding:9px;margin-right:8px}','<h1>The booth</h1><form method=post action="/booth/set"><input name=text size=48 value="{{ r.text }}"> <select name=look>'+opts+'</select> <button>On the wall</button></form>')},
 db:{'star.db':()=>mkdb({reel:['id INTEGER PRIMARY KEY, text TEXT, look TEXT',[[1,'THE SECOND KETTLE','film']]]})},
 setup(h){const w=t=>[t,{u:33,g:33}];h.put('/srv/starlight/config.py',`# do not put this on the website (Dennis)\nBOOTH_PIN = '7788'\nFAIRPLAY = '${FP('starlight')}'\n`,{u:33,g:33});h.put('/srv/starlight/posters/tonight.txt',...w('THE SECOND KETTLE\n\nHe thought he had put it on.\nHe had not put it on.\n\nCert. PG. Contains steam.\n'));h.put('/srv/starlight/posters/rules.txt',...w('1. Lights off.\n2. Engines off.\n3. If the car next to you is steamed up, the car next to you is none of your business.\n4. No fireworks. (Dennis.)\n'))}});
/* ---------- the Long Field: a crew login made of string and hope ---------- */
net('fieldnet',{name:'The Long Field',cidr:'10.18.40',ap:{ssid:'LongField Crew',pw:'mudmudmud',pos:at('fest',0,40)},admin:'admin:mudmudmud',fwd:['443 10.18.40.10:443','80 10.18.40.10:80']});
web('longfield',{lan:'fieldnet',oct:10,names:['longfield.qtr'],host:'field',title:'The Long Field',desc:'It was meant to be three days. That was in June.',kw:'festival music band stage tent lineup',org:'The Long Field',pos:at('fest',-10,40),
 app:head('field.db','wellies')+`@app.route('/')
def home():
    con = db()
    return render_template('home.html', acts=con.execute('SELECT * FROM lineup ORDER BY size DESC').fetchall(), crew=session.get('crew'), r=con.execute('SELECT * FROM wall WHERE id = 1').fetchone(), err=request.args.get('err'))

@app.route('/crew', methods=['POST'])
def crew():
    u, p = request.form['user'], request.form['pass']
    row = db().execute("SELECT * FROM crew WHERE user = '" + u + "' AND pass = '" + p + "'").fetchone()
    if row:
        session['crew'] = row['user']
        session['note'] = row['note']
        return redirect('/')
    return redirect('/?err=The+gate+says+no')

@app.route('/wall', methods=['POST'])
def wall():
    if not session.get('crew'):
        abort(403)
    con = db()
    con.execute('UPDATE wall SET text = ?, look = ? WHERE id = 1', (request.form['text'][:80], request.form.get('look', 'pink')))
    con.commit()
    return redirect('/')

@app.route('/bill', methods=['POST'])
def bill():
    if not session.get('crew'):
        abort(403)
    con = db()
    con.execute('INSERT INTO lineup(act, stage, at, size) VALUES (?, ?, ?, ?)', (request.form['act'][:40], 'Main', '21:00', max(1, min(9, int(request.form['size'])))))
    con.commit()
    return redirect('/')
`+S1.run(5000),
 tpl:{'home.html':pg('The Long Field','body{margin:0;background:#ffdf3a;color:#3a1258;font:900 18px/1.05 "Arial Black",Impact,sans-serif;padding:30px 5vw 60px}h1{font-size:12vw;margin:0;color:#e8566c;letter-spacing:-.05em}.a{margin:22px 0;display:flex;flex-wrap:wrap;gap:4px 22px;align-items:baseline}form{background:#3a1258;color:#ffdf3a;padding:18px;margin-top:20px;transform:rotate(-.6deg)}input,select,button{font:700 16px Arial;padding:9px;border:0;margin:4px}button{background:#e8566c;color:#fff;cursor:pointer}','<h1>The Long Field</h1><p>Three days in June. It is not June. Nobody has gone home.</p><div class=a>{% for a in acts %}<span style="font-size:{{ 12 + a.size * 7 }}px">{{ a.act }}</span>{% endfor %}</div>{% if crew %}<form method=post action="/wall">On the big screen: <input name=text size=40 value="{{ r.text }}"> <select name=look>'+opts+'</select><button>Up</button></form><form method=post action="/bill">Add to the bill: <input name=act placeholder="Who"> size <input name=size size=2 value=3><button>Book them</button></form><p>Note on your file: {{ session.note }}</p>{% else %}<form method=post action="/crew">Crew gate <input name=user placeholder=name> <input name=pass type=password placeholder=password> <button>Let me in</button> {{ err or "" }}</form>{% endif %}')},
 db:{'field.db':()=>mkdb({crew:['user TEXT PRIMARY KEY, pass TEXT, note TEXT',[['moz','w3llies!0nfeet',`Runs the screen. Also the generator. ${FP('longfield')}`],['dee','glowstick','Lost property. Has eleven left shoes.']]],lineup:['id INTEGER PRIMARY KEY, act TEXT, stage TEXT, at TEXT, size INT',[[1,'THE LONG WEEKEND','Main','22:30',9],[2,'Doctor Kettle','Main','21:00',7],[3,'Velvet Tarmac','Main','19:30',6],[4,'Sad Donkeys','Tent','18:00',4],[5,'Gerald','Tent','17:00',3],[6,'Somebody\'s Dad','Tent','16:00',2]]],wall:['id INTEGER PRIMARY KEY, text TEXT, look TEXT',[[1,'THE LONG FIELD\nIt was meant to be three days','pink']]]})}});
/* ---------- the Kiln: the year is on the chimney ---------- */
net('kilnnet',{name:'The Kiln, scoreboard',cidr:'10.18.86',ap:{ssid:'KILN-SCOREBOARD',pw:'kiln1886',pos:at('stadium',0,-30,8),pw0:-22},admin:'admin:kiln1886'});
dev('kiln',{lan:'kilnnet',oct:10,host:'scoreboard',ver:'ScoreMaster 3',rootpw:'scoremaster',users:[],pos:at('stadium',0,-30,10),org:'The Kiln',title:'Scoreboard',
 setup(h){h.banner='SCOREMASTER 3. Default login root / scoremaster. CHANGE THIS.'},
 app:head('/srv/web/score.db','offside')+`@app.route('/')
def home():
    return render_template('s.html', s=db().execute('SELECT * FROM board WHERE id = 1').fetchone())

@app.route('/set', methods=['POST'])
def set_():
    f = request.form
    con = db()
    con.execute('UPDATE board SET home = ?, away = ?, hs = ?, aws = ?, msg = ? WHERE id = 1', (f['home'][:16], f['away'][:16], int(f['hs']) % 100, int(f['aws']) % 100, f['msg'][:36]))
    con.commit()
    return redirect('/')
`+run0,tpl:{'s.html':pg('ScoreMaster','body{margin:0;background:#111;color:#ffb52a;font:26px "Courier New",monospace;padding:40px}input{background:#000;border:2px solid #ffb52a44;color:#ffb52a;font:inherit;padding:8px;width:9em}input.n{width:3em;font-size:60px}input.m{width:26em}button{font:inherit;background:#ffb52a;border:0;padding:12px 26px;margin-top:20px;cursor:pointer}','<form method=post action="/set"><input name=home value="{{ s.home }}"> <input class=n name=hs value="{{ s.hs }}"> <input class=n name=aws value="{{ s.aws }}"> <input name=away value="{{ s.away }}"><p><input class=m name=msg value="{{ s.msg }}"></p><button>GOAL</button></form>')},
 db:{'score.db':()=>mkdb({board:['id INTEGER PRIMARY KEY, home TEXT, away TEXT, hs INT, aws INT, msg TEXT',[[1,'ATHLETIC','VISITORS',0,0,'Next match today at three']]]})}});
/* ---------- Halcyon Golf Club: the lawn has an API and the API has no lock ---------- */
net('golfnet',{name:'Halcyon Golf Club',cidr:'10.18.9',ap:{ssid:'Halcyon Members',pw:'mulligan',pos:at('golf')},admin:'admin:mulligan',fwd:['443 10.18.9.10:443','80 10.18.9.10:80']});
web('halcyon',{lan:'golfnet',oct:10,names:['halcyon.qtr'],host:'clubhouse',title:'Halcyon Golf Club',desc:'Est. 1904. The waiting list is nine years. The waiting list has a waiting list.',kw:'golf club members links greens sport',org:'Halcyon Golf Club',pos:at('golf',0,20),
 app:head('golf.db','niblick')+`@app.route('/')
def home():
    return render_template('home.html', n=db().execute('SELECT COUNT(*) AS n FROM members').fetchone()['n'], said=request.args.get('said'))

@app.route('/robots.txt')
def robots():
    r = make_response('User-agent: *\\nDisallow: /api/irrigation\\nDisallow: /members/\\n')
    r.headers['Content-Type'] = 'text/plain'
    return r

@app.route('/members/<int:num>')
def member(num):
    # TODO check they are logged in
    m = db().execute('SELECT * FROM members WHERE num = ?', (num,)).fetchone()
    if not m:
        abort(404)
    return render_template('card.html', m=m)

@app.route('/join', methods=['POST'])
def join():
    con = db()
    s = con.execute('SELECT * FROM members WHERE num = ? AND word = ?', (request.form['sponsor'], request.form['word'])).fetchone()
    if not s:
        return redirect('/?said=Your+sponsor+does+not+know+you.')
    con.execute('INSERT INTO members(name, since, word, remark) VALUES (?, ?, ?, ?)', (request.form['name'][:40], 2026, 'fairway', 'Sponsored by ' + s['name']))
    con.commit()
    return redirect('/?said=Welcome+to+Halcyon.+Jackets+must+be+worn.')

@app.route('/api/irrigation')
def zones():
    return jsonify([dict(z) for z in db().execute('SELECT * FROM zones').fetchall()])

@app.route('/api/irrigation/<int:i>', methods=['GET', 'POST'])
def zone(i):
    con = db()
    if request.method == 'POST':
        con.execute('UPDATE zones SET on_ = ? WHERE id = ?', (1 if request.values.get('on') in ('1', 'true', 'yes') else 0, i))
        con.commit()
    z = con.execute('SELECT * FROM zones WHERE id = ?', (i,)).fetchone()
    return jsonify(dict(z)) if z else ('no such green', 404)
`+S1.run(5000),
 tpl:{'home.html':pg('Halcyon Golf Club','body{margin:0;background:#f7f5ec;color:#173a2a;font:19px/1.7 "Book Antiqua",Garamond,serif}header{background:#173a2a;color:#e8dfb8;padding:70px 9vw}h1{font-weight:400;font-size:58px;margin:0}main{padding:36px 9vw;max-width:760px}input,button{font:inherit;padding:8px 12px;border:1px solid #173a2a;background:#fff;margin:4px 0}button{background:#173a2a;color:#e8dfb8;cursor:pointer}','<header><h1>Halcyon</h1>Golf, since 1904. Members only, since 1904.</header><main><p>{{ n }} members. The waiting list is nine years long, unless you are sponsored.</p>{% if said %}<p><b>{{ said }}</b></p>{% endif %}<form method=post action="/join"><h2>Be sponsored</h2>Your name <input name=name><br>Sponsor\'s membership number <input name=sponsor size=4><br>Sponsor\'s word <input name=word><br><button>Apply</button></form><p>Members may see their card at /members/ followed by their number.</p></main>'),'card.html':pg('Member','body{background:#173a2a;padding:12vh 0;font:20px/1.6 Garamond,serif}div{background:#f7f5ec;color:#173a2a;width:440px;margin:auto;padding:34px 40px}','<div><h2>{{ m.name }}</h2>Member {{ m.num }}, since {{ m.since }}<br>Word: <i>{{ m.word }}</i><p>{{ m.remark }}</p></div>')},
 db:{'golf.db':()=>mkdb({members:['num INTEGER PRIMARY KEY, name TEXT, since INT, word TEXT, remark TEXT',[[1,'The Club Secretary',1988,'mashie',`Do not read this card out. ${FP('halcyon')}`],[2,'Sir Alaric Brannock',1961,'peacock','Asleep in the bar. Has been asleep in the bar.'],[3,'Gideon Marsh',2009,'dividend','Pays for everyone. Ask why. (Do not ask why.)'],[4,'Commodore Pell',1979,'gin','Not to be seated near member 2'],[5,'Mrs A. Thorne-Lacey',2015,'bunker','Has never lost']]],zones:['id INTEGER PRIMARY KEY, name TEXT, on_ INT',[[1,'First green',0],[2,'Second green',0],[3,'Third green',0],[4,'Fourth green',0],[5,'Fifth green',0],[6,'Sixth green',0],[7,'Terrace lawn',0]]]})}});
/* ---------- the Marram Grand: ask it about a booking in the wrong tone of voice ---------- */
net('grandnet',{name:'The Marram Grand',cidr:'10.18.33',ap:{ssid:'Grand Guest',sec:'open',pos:at('parade',0,-20)},admin:'admin:ballroom',fwd:['443 10.18.33.10:443','80 10.18.33.10:80']});
web('grand',{lan:'grandnet',oct:10,names:['marramgrand.qtr'],host:'frontdesk',title:'The Marram Grand',desc:'Two hundred rooms, a ballroom, and the sea.',kw:'hotel room sea parade night suite ballroom',org:'The Marram Grand',pos:at('parade',0,-26),
 app:head('grand.db','gilt')+`@app.route('/')
def home():
    ref = request.args.get('ref')
    rows, err = [], ''
    if ref:
        try:
            rows = db().execute("SELECT ref, name, room, night FROM bookings WHERE ref = '" + ref + "'").fetchall()
        except Exception as e:
            err = str(e)
    return render_template('home.html', rows=rows, ref=ref, err=err, desk=session.get('desk'), all=db().execute('SELECT * FROM bookings ORDER BY room').fetchall() if session.get('desk') else [])

@app.route('/desk', methods=['POST'])
def desk():
    h = hashlib.md5(request.form['pass'].encode()).hexdigest()
    row = db().execute('SELECT * FROM staff WHERE name = ? AND hash = ?', (request.form['name'], h)).fetchone()
    if row:
        session['desk'] = row['name']
    return redirect('/')

@app.route('/desk/book', methods=['POST'])
def book():
    if not session.get('desk'):
        abort(403)
    con = db()
    con.execute('INSERT INTO bookings(ref, name, room, night, paid) VALUES (?, ?, ?, ?, ?)', ('MG%04d' % random.randint(1000, 9999), request.form['name'][:40], int(request.form['room']), 'tonight', 1))
    con.commit()
    return redirect('/')
`+S1.run(5000),
 tpl:{'home.html':pg('The Marram Grand','body{margin:0;background:#7a1f2b;color:#f6e6c4;font:19px/1.6 "Didot","Bodoni MT",Georgia,serif;padding:7vh 9vw}h1{font-size:72px;font-weight:400;margin:0;line-height:1}input,button{font:inherit;padding:9px 12px;border:1px solid #f6e6c4;background:transparent;color:inherit}button{background:#f6e6c4;color:#7a1f2b;cursor:pointer}table{margin-top:20px;border-collapse:collapse}td{padding:4px 26px 4px 0}','<h1>The Marram<br>Grand</h1><p>The sea is included.</p><form>Your booking reference <input name=ref value="{{ ref or \'\' }}" placeholder="MG2041"> <button>Find me</button></form>{% if err %}<p><i>The desk said: {{ err }}</i></p>{% endif %}{% if rows %}<table>{% for r in rows %}<tr><td>{{ r.ref }}<td>{{ r.name }}<td>Room {{ r.room }}<td>{{ r.night }}{% endfor %}</table>{% elif ref and not err %}<p>We do not seem to be expecting you.</p>{% endif %}{% if desk %}<h2>Good evening, {{ desk }}</h2><form method=post action="/desk/book"><input name=name placeholder=Guest> room <input name=room size=4 value=313> <button>Tonight, with our compliments</button></form><table>{% for b in all %}<tr><td>{{ b.room }}<td>{{ b.name }}<td>{{ b.night }}{% endfor %}</table>{% else %}<form method=post action="/desk" style="margin-top:80px;opacity:.7">Staff <input name=name size=8> <input name=pass type=password size=10> <button>Desk</button></form>{% endif %}')},
 db:{'grand.db':()=>mkdb({bookings:['id INTEGER PRIMARY KEY, ref TEXT, name TEXT, room INT, night TEXT, paid INT',[[1,'MG2041','Mr and Mr Okonjo-Bell',212,'tonight',1],[2,'MG2042','The Marram Bowls Association',14,'tonight',0],[3,'MG1313','(do not let this room)',313,'every night since 1931',1],[4,'MG2047','G. Marsh',400,'tonight',0]]],staff:['id INTEGER PRIMARY KEY, name TEXT, hash TEXT, note TEXT',[[1,'hattie',CR.H('md5','seaside'),'Front desk. Nights'],[2,'manager',CR.H('md5','Grand!1893!Grand'),`Keep this to yourself: ${FP('grand')}`]]]})}});
/* ---------- the mast on Tern Needle: a script with a password in it ---------- */
net('needlenet',{name:'Tern Needle transmitter',cidr:'10.18.56',ap:{ssid:'TERN-NEEDLE',pw:'56metresofsky',pos:at('needle',0,0,10),pw0:-20},admin:'admin:56metresofsky'});
dev('needle',{lan:'needlenet',oct:10,host:'transmitter',ver:'Ubuntu 20.04',rootpw:null,users:[['engineer','Ether4Real',{groups:['sudo']}]],pos:at('needle',0,0,4),org:'Tern Needle transmitter',title:'What is on the air',
 setup(h){h.put('/srv/web/files/README','Everything the mast says is one line in air.db, table "air".\nput-on-air.sh changes it. It works from anywhere on this network.\n');h.put('/srv/web/files/put-on-air.sh','#!/bin/bash\n# usage: ./put-on-air.sh "what to say"\n# TODO take the password out of this before Monday\ncurl -s -u engineer:Ether4Real -d "line=$1" http://10.18.56.10/air\n',{m:0o755});h.put('/srv/web/files/old-schedule.txt','06:00 Farming\n07:00 More farming\n12:00 The weather, at length\n18:00 Somebody reading out the names of boats\n00:00 A tone\n')},
 app:head('/srv/web/air.db','ionosphere')+`@app.route('/')
def home():
    return render_template('air.html', a=db().execute('SELECT * FROM air WHERE id = 1').fetchone())

@app.route('/files/')
@app.route('/files/<name>')
def files(name=None):
    if not name:
        return '<pre>' + '\\n'.join('<a href="/files/' + f + '">' + f + '</a>' for f in sorted(os.listdir('/srv/web/files'))) + '</pre>'
    if '/' in name or name.startswith('.'):
        abort(403)
    return '<pre>' + open('/srv/web/files/' + name).read().replace('<', '&lt;') + '</pre>'

@app.route('/air', methods=['POST'])
def air():
    a = request.authorization
    if not a or a.username != 'engineer' or a.password != 'Ether4Real':
        return 'engineers only', 401
    con = db()
    con.execute('UPDATE air SET line = ? WHERE id = 1', (request.form['line'][:140],))
    con.commit()
    return 'on air: ' + request.form['line'][:140] + '\\n'
`+run0,tpl:{'air.html':pg('Tern Needle','body{margin:0;background:#dfe7ea;color:#1d2f38;font:18px/1.6 "Trebuchet MS",sans-serif;padding:60px}b{display:block;font-size:34px;line-height:1.25;margin:14px 0;max-width:24em}','On the air now, on every radio in the county:<b>{{ a.line or "Music, mostly." }}</b><p>Handy things for engineers are in <a href="/files/">files</a>.</p>')},
 db:{'air.db':()=>mkdb({air:['id INTEGER PRIMARY KEY, line TEXT',[[1,'']]]})}});
/* ---------- Gantry Solar: a hut that is not locked ---------- */
net('gantrynet',{name:'Gantry Solar',cidr:'10.18.2',ap:{ssid:'GantrySolar-Setup',sec:'open',pos:at('sun',58,14)},admin:'admin:admin'});
dev('gantry',{lan:'gantrynet',oct:10,host:'inverter',ver:'Debian 10',rootpw:'sunshine',users:[['antonio','sunshine',{groups:['sudo']}]],pos:at('sun',58,14),org:'Gantry Solar',title:'The sun, in numbers',
 setup(h){const o={u:1000,g:1000};h.put('/home/antonio/ola.sh','#!/bin/bash\n# diz ola todas as noites, para eu saber que ainda estas ai\n# (says hello every night, so I know you are still there)\necho "ola, ainda aqui" | nc -u -w1 antonio.casa.qtr 2222\n',{...o,m:0o755});h.put('/var/spool/cron/crontabs/antonio','0 2 * * * /home/antonio/ola.sh\n',{u:1000,g:1000,m:0o600});h.put('/home/antonio/LEIA-ME.txt','To the next person,\n\nI built this. I am seventy-one and I live by the sea now.\nThe meter pays by the kilowatt into whatever account is in the table "feed". Please leave that alone.\nIf it is sunny, it would be nice to know.\n\nAntonio\n',o)},
 app:head('/srv/web/sun.db','photon')+`@app.route('/')
def home():
    return render_template('sun.html', f={r['k']: r['v'] for r in db().execute('SELECT * FROM feed').fetchall()})
`+run0,tpl:{'sun.html':pg('Gantry Solar','body{margin:0;background:#f8c53a;color:#22303c;font:22px/1.5 Verdana,sans-serif;padding:10vh 8vw}b{font-size:90px;display:block;line-height:1}','<b>{{ f.kw }} kW</b>and paying into account {{ f.payee }}.<p>There is no log in. There is nothing to log in to. It is the sun.</p>')},
 db:{'sun.db':()=>mkdb({feed:['k TEXT PRIMARY KEY, v TEXT',[['kw','4200'],['payee','10000044']]]})}});
/* ---------- Tern Dam: three gates and a sticker ---------- */
net('ternnet',{name:'Tern Valley Water',cidr:'10.18.38',ap:{ssid:'TVW-DAM-CONTROL',pw:'patience38',pos:at('dam',12,-14),hidden:true},admin:'admin:patience38',arpwatch:1});
dev('terndam',{lan:'ternnet',oct:10,host:'dam-control',ver:'SluiceView 4.1',rootpw:'sluice',users:[['operator','patience38',{}]],pos:at('dam',12,-14),org:'Tern Valley Water',title:'SluiceView',
 setup(h){h.put('/home/operator/handover.txt','Gate 1 sticks. Gate 2 is the good one. Gate 3 is for show.\nOver 30 on two gates at once and the siren goes and the Lido gets it about an hour later.\nWrite WHY in the book. The green book. Not on here. Here can be changed.\n',{u:1000,g:1000})},
 app:head('/srv/web/dam.db','penstock')+`@app.route('/')
def home():
    return render_template('dam.html', g=db().execute('SELECT * FROM gates').fetchall(), ok=session.get('ok'))

@app.route('/login', methods=['POST'])
def login():
    if request.form['pass'] == 'patience38':
        session['ok'] = 1
    return redirect('/')

@app.route('/gate/<int:i>', methods=['POST'])
def gate(i):
    if not session.get('ok'):
        abort(403)
    con = db()
    con.execute('UPDATE gates SET pct = ? WHERE id = ?', (max(0, min(100, int(request.form['pct']))), i))
    con.commit()
    return redirect('/')
`+run0,tpl:{'dam.html':pg('SluiceView','body{margin:0;background:#c7ccd1;color:#10202c;font:16px Tahoma,Verdana,sans-serif}h1{background:#1d3a5f;color:#fff;font-size:18px;margin:0;padding:12px 18px}.g{display:inline-block;background:#e6e9ec;border:2px outset #fff;margin:18px 0 0 18px;padding:14px;width:200px}.b{height:160px;background:#5a6b78;position:relative;margin-bottom:10px}.b i{position:absolute;left:0;right:0;bottom:0;background:#6fc3e8}input{width:60px;font:inherit}button{font:inherit}','<h1>SluiceView 4.1, Tern Dam</h1>{% for x in g %}<div class=g>Gate {{ x.id }}: {{ x.pct }}%<div class=b><i style="height:{{ x.pct }}%"></i></div>{% if ok %}<form method=post action="/gate/{{ x.id }}"><input name=pct value="{{ x.pct }}"> <button>Set</button></form>{% endif %}</div>{% endfor %}{% if not ok %}<form method=post action="/login" style="margin:24px 18px">Operator password <input name=pass type=password style="width:140px"> <button>OK</button></form>{% endif %}')},
 db:{'dam.db':()=>mkdb({gates:['id INTEGER PRIMARY KEY, pct INT',[[1,4],[2,6],[3,4]]]})}});
/* ---------- Apex Karting: it believes any lap you tell it about ---------- */
net('apexnet',{name:'Apex Karting',cidr:'10.18.77',ap:{ssid:'Apex Pit Wall',pw:'chequered',pos:at('kart')},admin:'admin:chequered',fwd:['443 10.18.77.10:443','80 10.18.77.10:80']});
web('apex',{lan:'apexnet',oct:10,names:['apex.qtr'],host:'timing',title:'Apex Karting',desc:'Live timing. Leave your ego in the locker. The lockers are a pound.',kw:'kart karting race track laps timing',org:'Apex Karting',pos:at('kart'),
 app:head('apex.db','marbles')+`@app.route('/')
def home():
    con = db()
    r = make_response(render_template('home.html', laps=con.execute('SELECT * FROM laps ORDER BY secs LIMIT 8').fetchall(), pit=request.cookies.get('role') == 'marshal', gov=con.execute("SELECT v FROM rules WHERE k = 'governor'").fetchone()['v']))
    if not request.cookies.get('role'):
        r.set_cookie('role', 'guest')
    return r

# the karts post here when they cross the line
@app.route('/api/lap', methods=['POST'])
def lap():
    d = request.get_json(silent=True) or request.form
    con = db()
    con.execute('INSERT INTO laps(name, secs) VALUES (?, ?)', (str(d['name'])[:16], float(d['secs'])))
    con.commit()
    return jsonify(ok=True)

@app.route('/governor', methods=['POST'])
def governor():
    if request.cookies.get('role') != 'marshal':
        abort(403)
    con = db()
    con.execute("UPDATE rules SET v = ? WHERE k = 'governor'", (max(20, min(95, int(request.form['v']))),))
    con.commit()
    return redirect('/')
`+S1.run(5000),
 tpl:{'home.html':pg('Apex Karting','body{margin:0;background:#e0e0dc;color:#111;font:italic 900 20px Arial,sans-serif;background-image:repeating-linear-gradient(100deg,#e0e0dc 0 60px,#d6d6d0 60px 120px)}h1{background:#e8421f;color:#fff;margin:0;padding:24px 5vw;font-size:64px;transform:skewY(-1.5deg)}table{margin:44px 5vw;border-collapse:collapse}td{padding:7px 30px 7px 0;border-bottom:3px solid #111;font-size:28px}form{margin:0 5vw 40px}input,button{font:inherit;padding:8px}','<h1>APEX</h1><table>{% for l in laps %}<tr><td>{{ l.name }}<td>{{ l.secs }}{% endfor %}</table>{% if pit %}<form method=post action="/governor">Marshals: every kart limited to <input name=v size=3 value="{{ gov }}"> per cent <button>Set</button></form>{% endif %}<!-- karts: POST name and secs to /api/lap. The pit wall page looks at the role cookie -->')},
 db:{'apex.db':()=>mkdb({laps:['id INTEGER PRIMARY KEY, name TEXT, secs REAL',[[1,'PETRA',29.9],[2,'PETRA',30.3],[3,'Big Ron',34.9],[4,'Little Ron',35.2],[5,'HOB',36.8],[6,'Vicar',39.1],[7,'Stag do (sick)',61.7]]],rules:['k TEXT PRIMARY KEY, v INT',[['governor',62]]]})}});
/* ---------- Amusements: how hard should the claw squeeze ---------- */
net('amusenet',{name:'Marram Amusements',cidr:'10.18.21',ap:{ssid:'AmuseStaff',pw:'jackpot',pos:at('parade',30,-10)},admin:'admin:jackpot'});
dev('amuse',{lan:'amusenet',oct:10,host:'back-office',ver:'BusyLinux 1.30',rootpw:'jackpot',users:[],pos:at('parade',30,-10),org:'Marram Amusements',title:'Machine settings',
 app:head('/srv/web/amuse.db','tilt')+`@app.route('/')
def home():
    return render_template('a.html', m=db().execute('SELECT * FROM machines').fetchall())

@app.route('/set', methods=['POST'])
def set_():
    con = db()
    con.execute('UPDATE machines SET v = ? WHERE id = ?', (max(0, min(100, int(request.form['v']))), int(request.form['id'])))
    con.commit()
    return redirect('/')
`+run0,tpl:{'a.html':pg('Machine settings','body{margin:0;background:#2d0a4e;color:#fff;font:18px "Comic Sans MS","Chalkboard SE",cursive;padding:40px}form{margin:12px 0}input[name=v]{width:70px;font:inherit;padding:6px}button{font:inherit;background:#ff5ad0;color:#fff;border:0;padding:7px 14px;cursor:pointer}small{opacity:.7}','<h1>How lucky are we feeling?</h1>{% for x in m %}<form method=post action="/set"><input type=hidden name=id value="{{ x.id }}">{{ x.name }}: <input name=v value="{{ x.v }}"> <button>Set</button> <small>{{ x.note }}</small></form>{% endfor %}')},
 db:{'amuse.db':()=>mkdb({machines:['id INTEGER PRIMARY KEY, name TEXT, v INT, note TEXT',[[1,'Claw grip',30,'60 is honest. We are not honest.'],[2,'Penny falls tilt',20,'More tilt, more pennies stay up'],[3,'Songs per pound',1,'People do not count']]]})}});
/* ---------- the Palm House: the weather indoors ---------- */
net('palmnet',{name:'The Palm House',cidr:'10.18.64',ap:{ssid:'Palm House Visitors',sec:'open',pos:at('palm')},admin:'admin:orchid'});
dev('palmhouse',{lan:'palmnet',oct:10,host:'climate',ver:'GrowControl 2',rootpw:'grow',users:[['fern','moss&patience',{}]],pos:at('palm'),org:'The Palm House',title:'Weather, indoors',
 setup(h){h.put('/srv/web/notes.txt','Visitors and the climate computer are on the same Wi-Fi. I keep saying.\n\nThe ghost orchid only opens in the dark, and only when it is over 90 per cent damp.\nAt night we get that for free. By day you would have to tell the house it was night.\nPlease do not tell the house it is night.\n  F.\n')},
 app:head('/srv/web/palm.db','stomata')+`@app.route('/')
def home():
    return render_template('p.html', c={r['k']: r['v'] for r in db().execute('SELECT * FROM climate').fetchall()}, notes=open('/srv/web/notes.txt').read())

@app.route('/set', methods=['POST'])
def set_():
    con = db()
    for k in ('blinds', 'damp', 'heat'):
        if k in request.form:
            con.execute('UPDATE climate SET v = ? WHERE k = ?', (request.form[k][:8], k))
    con.commit()
    return redirect('/')
`+run0,tpl:{'p.html':pg('GrowControl','body{margin:0;background:#e4efdc;color:#1f3d25;font:18px/1.6 Candara,"Gill Sans",sans-serif;padding:50px 7vw}h1{font-weight:400;font-size:44px;margin:0 0 20px}input,select,button{font:inherit;padding:7px 10px}button{background:#1f3d25;color:#e4efdc;border:0;cursor:pointer}pre{white-space:pre-wrap;font:inherit;background:#fff8;padding:18px;max-width:640px}','<h1>Weather, indoors</h1><form method=post action="/set">Blinds <select name=blinds><option {{ "selected" if c.blinds == "open" }}>open<option {{ "selected" if c.blinds == "shut" }}>shut</select> Damp <input name=damp size=3 value="{{ c.damp }}">% Heat <input name=heat size=3 value="{{ c.heat }}">° <button>Make it so</button></form><pre>{{ notes }}</pre>')},
 db:{'palm.db':()=>mkdb({climate:['k TEXT PRIMARY KEY, v TEXT',[['blinds','open'],['damp','70'],['heat','24']]]})}});
/* ---------- Scour Quarry: the times on the hut come from here ---------- */
net('scournet',{name:'Scour Quarry',cidr:'10.18.55',ap:{ssid:'ScourSiteOffice',pw:'firehole',pos:at('quarry')},admin:'admin:firehole',fwd:['443 10.18.55.10:443','80 10.18.55.10:80']});
web('scour',{lan:'scournet',oct:10,names:['scour.qtr'],host:'siren',title:'Scour Quarry',desc:'Blasting times for the neighbours. Sorry about the china.',kw:'quarry blasting stone neighbours noise',org:'Scour Quarry',pos:at('quarry'),
 app:head('scour.db','overburden')+`PASSWORD = 'firehole'

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST' and request.form.get('pass') == PASSWORD:
        session['ok'] = 1
    return render_template('home.html', t=db().execute('SELECT * FROM times ORDER BY at').fetchall(), ok=session.get('ok'))

@app.route('/move/<int:i>', methods=['POST'])
def move(i):
    if not session.get('ok'):
        abort(403)
    if not re.match(r'^\\d\\d:\\d\\d$', request.form['at']):
        abort(400)
    con = db()
    con.execute('UPDATE times SET at = ? WHERE id = ?', (request.form['at'], i))
    con.commit()
    return redirect('/')

@app.route('/.git/HEAD')
def oops():
    return 'ref: refs/heads/main\\n'

@app.route('/.git/logs/HEAD')
def oops2():
    return 'a1f0 9c2e gaffer <gaffer@scour.qtr> commit: change the password to firehole so Kev can remember it\\n9c2e 77b1 gaffer <gaffer@scour.qtr> commit: Kev can not remember it\\n'
`+S1.run(5000),
 tpl:{'home.html':pg('Scour Quarry','body{margin:0;background:#3d3a35;color:#f2ead8;font:22px/1.5 Rockwell,"Roboto Slab",serif;padding:8vh 8vw}h1{font-size:64px;margin:0}td{padding:6px 40px 6px 0;font-size:34px}input,button{font:inherit;padding:6px}','<h1>Next bang</h1><table>{% for x in t %}<tr><td>{{ x.at }}<td>{{ x.what }}{% if ok %}<td><form method=post action="/move/{{ x.id }}"><input name=at size=5 value="{{ x.at }}"> <button>Move it</button></form>{% endif %}{% endfor %}</table><p>If you hear the horn you are either in the right place or you are not.</p>{% if not ok %}<form method=post><input name=pass type=password placeholder="gaffer"> <button>In</button></form>{% endif %}')},
 db:{'scour.db':()=>mkdb({times:['id INTEGER PRIMARY KEY, at TEXT, what TEXT',[[1,'12:00','North face'],[2,'16:00','South face']]]})}});
/* ---------- the road signs: a lid, a sticker, and three words of your choosing ---------- */
net('signnet',{name:'County road signs',cidr:'10.18.99',ap:{ssid:'ROADSIGN-04',pw:'DOTS',pos:at('services',30,-30,5),pw0:-22},admin:'admin:DOTS',fwd:['443 10.18.99.10:443','80 10.18.99.10:80']});
web('signs',{lan:'signnet',oct:10,names:['signs.roads.qtr'],host:'sign-master',title:'County road signs',desc:'Service page. If you are not an engineer you have taken a wrong turning.',kw:'roads traffic sign motorway county engineer',org:'County Roads',pos:at('services',30,-30),
 app:head('signs.db','cateye')+`# the manual says to change this on day one
USERS = {'admin': 'DOTS'}

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST' and USERS.get(request.form.get('user', '')) == request.form.get('pass'):
        session['ok'] = 1
    return render_template('home.html', s=db().execute('SELECT * FROM signs').fetchall(), ok=session.get('ok'))

@app.route('/set/<int:i>', methods=['POST'])
def set_(i):
    if not session.get('ok'):
        abort(403)
    con = db()
    con.execute('UPDATE signs SET text = ?, lim = ? WHERE id = ?', (request.form['text'][:34], max(0, min(90, int(request.form.get('lim') or 0))), i))
    con.commit()
    return redirect('/')
`+S1.run(5000),
 tpl:{'home.html':pg('Road signs','body{margin:0;background:#00573d;color:#fff;font:700 20px "Transport","Helvetica Neue",Arial,sans-serif;padding:40px}h1{border:4px solid #fff;border-radius:14px;padding:16px 24px;display:inline-block;font-size:38px;margin:0 0 20px}form{margin:10px 0}input,button{font:inherit;padding:8px}button{background:#ffd23e;border:0;cursor:pointer}','<h1>County road signs</h1>{% if ok %}{% for x in s %}<form method=post action="/set/{{ x.id }}">{{ x.name }}: <input name=text size=34 value="{{ x.text }}"> limit <input name=lim size=3 value="{{ x.lim or \'\' }}"> <button>Show</button></form>{% endfor %}<p>A limit is the law for as long as the sign says so. Traffic will believe you.</p>{% else %}<p>Model VMS-300. The login is on the sticker inside the lid. The manual is at the depot. The sticker says what the manual says: admin, and what the sign is made of.</p><form method=post><input name=user placeholder=user> <input name=pass type=password placeholder=password> <button>Engineers</button></form>{% endif %}')},
 db:{'signs.db':()=>mkdb({signs:['id INTEGER PRIMARY KEY, name TEXT, text TEXT, lim INT',[[1,'Southway','SERVICES 1/2 MILE. BE KIND',0],[2,'Shore Road','MIND THE DUCKS',0],[3,'North road','WET ROAD, DRY WIT',0]]]})}});
};
/* ---------- four more who will pay to be told ---------- */
S1.PROGS.push(['starlight','The Starlight Drive-in','starlight.qtr','Our website is from 2009 and so is the projectionist. Read a file you should not be able to.',350],['halcyon','Halcyon Golf Club','halcyon.qtr','Member cards. The Secretary is very sure nobody can see the Secretary\'s.',800],['longfield','The Long Field','longfield.qtr','Get through the crew gate without a password. We did, by accident.',950],['grand','The Marram Grand','marramgrand.qtr','The booking search. What the manager wrote in the staff list would do.',1900]);
S1.OUT=['gannet','starlight','longfield','kiln','halcyon','grand','needle','gantry','terndam','apex','amuse','palmhouse','scour','signs'];
})();
