/* ============ MORE OF THE PUBLIC INTERNET: search, news, people, code, work, money, hiding places ============ */
(()=>{const S1=SITES,{web,mkdb,head,run,Q}=S1;const HR=3600;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
/* ---- Lantern: finds pages. The index is built from what each site says about itself ---- */
S1.lantern=()=>web('lantern',{names:['lantern.qtr','www.lantern.qtr'],title:'Lantern',desc:'Look things up.',kw:'search find',
 app:head('index.db','wick')+`WORDS = re.compile(r'[a-z0-9]+')

@app.route('/')
def home():
    q = request.args.get('q', '').strip()
    if not q:
        return render_template('home.html')
    terms = WORDS.findall(q.lower())
    found = []
    for r in db().execute('SELECT * FROM pages').fetchall():
        text = (r['title'] + ' ' + r['body'] + ' ' + r['url']).lower()
        score = 0
        for t in terms:
            if t in r['title'].lower():
                score += 5
            score += min(text.count(t), 4)
        if score >= len(terms):
            found.append((score, r))
    found.sort(key=lambda x: -x[0])
    return render_template('results.html', q=q, rows=[r for s, r in found[:14]], n=len(found))

@app.route('/ip')
def ip():
    # what the rest of the world sees when you knock
    return request.remote_addr + '\\n', 200, {'Content-Type': 'text/plain'}
`+run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Lantern</title><style>body{margin:0;height:100vh;background:radial-gradient(circle at 50% 38%,#ffeab0 0,#f6c765 16%,#8a4b1f 46%,#24130c 85%);display:grid;place-items:center;font-family:Georgia,serif;color:#2b160b}form{text-align:center;margin-top:-6vh}h1{font:400 64px Georgia,serif;margin:0 0 20px}input{width:min(520px,80vw);padding:15px 22px;font:19px Georgia,serif;border:0;border-radius:30px;background:#fffaf0;outline-offset:4px}</style><form><h1>Lantern</h1><input name=q autofocus aria-label="Search"></form></html>`,'results.html':`<!doctype html><html lang=en><meta charset=utf-8><title>{{ q }} | Lantern</title><style>body{margin:0;background:#fffaf0;font:16px/1.5 Georgia,serif;color:#2b160b}header{background:#8a4b1f;padding:14px 28px;display:flex;gap:20px;align-items:center}header a{color:#ffe6a8;font-size:26px;text-decoration:none}input{width:min(480px,60vw);padding:9px 16px;font:17px Georgia,serif;border:0;border-radius:20px}main{padding:20px 28px 60px;max-width:700px}article{margin:0 0 22px}h2{font:400 20px Georgia,serif;margin:0}h2 a{color:#7a3108}cite{font:normal 13px Verdana;color:#5d7a3a}p{margin:3px 0 0}</style><header><a href="/">Lantern</a><form><input name=q value="{{ q }}"></form></header><main><p>{{ n }} found</p>{% for r in rows %}<article><h2><a href="{{ r.url }}">{{ r.title }}</a></h2><cite>{{ r.url }}</cite><p>{{ r.body|truncate(190) }}</p></article>{% else %}<p>Nothing. Try fewer words.</p>{% endfor %}</main></html>`},
 db:{'index.db':()=>{const rows=[];for(const s of S1.LIST){if(s.id==='lantern')continue;const b=(s.tls?'https://':'http://')+s.dom+'/';rows.push([s.title,b,s.desc+' '+s.kw]);for(const p of s.pages)rows.push([p[1],b+p[0],p[2]||s.desc])}for(const g of S1.guideIndex?S1.guideIndex():[])rows.push(g);return mkdb({pages:['title TEXT, url TEXT, body TEXT',rows]})}}});
/* ---- The Ledger: the paper. New stories are put in its database when things happen (30, 31) ---- */
S1.ledger=()=>web('ledger',{names:['ledger.qtr','www.ledger.qtr'],title:'The Ledger',desc:'News for the Quarter: crime, council, business, sport, lobsters.',kw:'news newspaper story crime police court breaking article saoirse quinn petal ferreira',users:[['petal','9Rookery-lane',{}],['saoirse','n0-metadata-ever-again',{}]],pages:[['tips','Send The Ledger a document','How to reach our reporters safely.']],
 app:head('news.db','inkwell-52')+`@app.route('/')
def home():
    rows = db().execute('SELECT * FROM stories ORDER BY id DESC LIMIT 14').fetchall()
    return render_template('home.html', top=rows[0], rows=rows[1:])

@app.route('/story/<int:i>')
def story(i):
    r = db().execute('SELECT * FROM stories WHERE id = ?', (i,)).fetchone()
    if not r:
        abort(404)
    return render_template('story.html', r=r)

@app.route('/tips')
def tips():
    return render_template('tips.html')
`+run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>The Ledger</title><style>body{margin:0;background:#fbfbf8;color:#16181a;font:17px/1.6 "Palatino Linotype",Palatino,Georgia,serif}header{padding:26px 40px 14px;display:flex;align-items:end;justify-content:space-between}header a{font:700 46px/1 "Palatino Linotype",Palatino,serif;text-decoration:none;color:#0b4a3f}header small{color:#5a625f}main{max-width:1000px;margin:auto;padding:12px 40px 60px}a{color:inherit}.top{background:#0b4a3f;color:#f3f7f2;padding:34px 38px;margin-bottom:26px}.top h1{font-size:42px;line-height:1.08;margin:0 0 10px;font-weight:700}.top a{text-decoration:none}.row{display:grid;grid-template-columns:1fr 1fr;gap:24px 40px}h2{font-size:22px;line-height:1.2;margin:0 0 4px}.row a{text-decoration:none}.row a:hover h2{text-decoration:underline}.k{color:#a53b1f;font-size:14px}article{max-width:660px}article h1{font-size:44px;line-height:1.07;margin:16px 0}.st{font-size:20px;color:#444c49}</style><header><a href="/">The Ledger</a><small><a style="font:14px Georgia;color:#5a625f;text-decoration:underline" href="/tips">Tell us something</a></small></header><main>{% block b %}{% endblock %}</main></html>`,'home.html':`{% extends "layout.html" %}{% block b %}<div class=top><a href="/story/{{ top.id }}"><h1>{{ top.head }}</h1><p>{{ top.stand }}</p></a></div><div class=row>{% for r in rows %}<a href="/story/{{ r.id }}"><div class=k>{{ r.sect }}</div><h2>{{ r.head }}</h2><p>{{ r.stand }}</p></a>{% endfor %}</div>{% endblock %}`,'story.html':`{% extends "layout.html" %}{% block b %}<article><div class=k>{{ r.sect }}, {{ r.at }}</div><h1>{{ r.head }}</h1><p class=st>{{ r.stand }}</p>{% for p in r.body.split('\\n') %}<p>{{ p }}</p>{% endfor %}<p><i>{{ r.author }}</i></p></article>{% endblock %}`,'tips.html':`{% extends "layout.html" %}{% block b %}<article><h1>Tell us something</h1><p>Documents beat rumours. Send them to <b>tips@ledger.qtr</b>, and before you do, look at what the file says about you: who made it, on what, when. (<i>exiftool</i> will tell you. We learned this the hard way.)</p><p>If you would rather we never knew who you were, we are also at <b>inkwell7q3xv.onion</b>.</p></article>{% endblock %}`},
 db:{'news.db':()=>mkdb({stories:['id INTEGER PRIMARY KEY, sect TEXT, head TEXT, stand TEXT, body TEXT, author TEXT, at TEXT',[
 [1,'Business','Brindle pays out on lobster','A lorry, a roundabout, and four hundred live claimants.','The insurer confirmed it had settled "in full and in butter".\nGilbert Thorne, director of claims, declined to comment beyond saying that the matter was closed and that he was allergic.','Petal Ferreira','15 June'],
 [2,'Sport','Rovers lose','Again.','Westbank Rovers 0, Everyone Else 3.\nThe manager said there were positives. He was asked to name one.','Sport desk','18 June'],
 [3,'Council','Bridge "will reopen", says document nobody has read','It is 340 pages long. We read it.','Page 212 says October.\nBeatrix Lund, head of planning, thanked The Ledger for its interest and asked which October we would like.','Petal Ferreira','19 June'],
 [4,'Technology','Your street lamp has a password, and it is "admin"','A Guildhall engineer raised eleven tickets about it. We have read them too.','Half the street lights in the south of the city are switched by one controller at the Foundry Works substation, installed in 2004.\nAnyone standing by the fence with a laptop can see its Wi-Fi. The Ledger did not join it. Several of our readers have.\nHarbour Grid said it "takes security seriously", which is what everyone says next.','Saoirse Quinn','20 June'],
 [5,'Culture','A compass worth two million, behind a door that does not shut','The Maritime Museum\'s alarm company went bust in March.','The gold compass of the *Constance* goes back on show this week.\n"We are very relaxed about it," said the museum, in a tone that was not.','Petal Ferreira','21 June'],
 [6,'City','After the con, the Quarter gets back to normal','A month on from CTRL+ALT+CON, the badges have gone and some of the people have stayed.','You can tell who they are. They sit facing the door. They read the certificate before the menu.\nLinden Street has four new regulars, the arcade has a queue for one particular machine, and someone has put a small brass moth on the station clock.\nThe council says it will be removed. The council has said that three times.','Saoirse Quinn','22 June']]]})}});
/* ---- Perch: where people tell strangers their pet's name ---- */
S1.perch=()=>web('perch',{names:['perch.qtr','www.perch.qtr'],title:'Perch',desc:'See what everyone is up to.',kw:'social network friends posts profile people who photos perch',users:[['ops','perch-ops-81x',{groups:['sudo']}]],
 app:head('perch.db','tweet-tweet-boom')+`def me():
    return session.get('u')

@app.route('/')
def home():
    rows = db().execute('SELECT posts.*, users.name, users.colour FROM posts JOIN users ON users.handle = posts.who ORDER BY posts.at DESC LIMIT 30').fetchall()
    return render_template('home.html', rows=rows, me=me())

@app.route('/u/<h>')
def user(h):
    u = db().execute('SELECT * FROM users WHERE handle = ?', (h,)).fetchone()
    if not u:
        abort(404)
    rows = db().execute('SELECT posts.*, users.name, users.colour FROM posts JOIN users ON users.handle = posts.who WHERE who = ? ORDER BY at DESC', (h,)).fetchall()
    return render_template('user.html', u=u, rows=rows, me=me())

@app.route('/find')
def find():
    q = request.args.get('q', '')
    like = '%' + q + '%'
    rows = db().execute('SELECT * FROM users WHERE name LIKE ? OR job LIKE ? OR bio LIKE ? ORDER BY name', (like, like, like)).fetchall()
    return render_template('find.html', rows=rows, q=q, me=me())

@app.route('/login', methods=['GET', 'POST'])
def login():
    err = None
    if request.method == 'POST':
        h = re.sub(r'[^a-z0-9_]', '', request.form['handle'].lower())
        con = db()
        u = con.execute('SELECT * FROM users WHERE handle = ?', (h,)).fetchone()
        pw = hashlib.sha1(request.form['password'].encode()).hexdigest()
        if not u and h:
            con.execute("INSERT INTO users(handle, name, pass, bio, job, colour, mod) VALUES (?, ?, ?, '', '', '#7a8a99', 0)", (h, h, pw))
            con.commit()
            session['u'] = h
            return redirect('/')
        if u and u['pass'] == pw:
            session['u'] = h
            session['mod'] = u['mod']
            return redirect('/')
        err = 'Wrong password.'
    return render_template('login.html', err=err)

@app.route('/post', methods=['POST'])
def post():
    if not me():
        return redirect('/login')
    text = request.form['text'][:600]
    con = db()
    con.execute('INSERT INTO posts(who, text, at, seen) VALUES (?, ?, ?, 0)', (me(), text, int(time.time())))
    con.commit()
    return redirect('/')

@app.route('/report/<int:i>', methods=['POST'])
def report(i):
    con = db()
    con.execute('INSERT INTO reports(post, who, done) VALUES (?, ?, 0)', (i, me() or 'guest'))
    con.commit()
    return redirect('/?reported=1')

@app.route('/mod')
def mod():
    if not session.get('mod'):
        abort(403)
    rows = db().execute('SELECT reports.id AS rid, posts.*, users.name, users.colour FROM reports JOIN posts ON posts.id = reports.post JOIN users ON users.handle = posts.who WHERE reports.done = 0').fetchall()
    users = db().execute('SELECT handle, name, mail, phone FROM users WHERE phone IS NOT NULL ORDER BY name').fetchall()
    return render_template('mod.html', rows=rows, users=users, me=me())
`+run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Perch</title><style>*{box-sizing:border-box}body{margin:0;background:#dfeef5;color:#16303c;font:16px/1.5 "Trebuchet MS",Verdana,sans-serif}header{background:#fff;padding:12px 28px;display:flex;gap:18px;align-items:center;position:sticky;top:0}header .l{font:700 27px "Trebuchet MS";color:#1f7fa6;text-decoration:none}header form{flex:1}header input{padding:8px 15px;border-radius:18px;border:2px solid #cfe2ea;width:260px;font:inherit}main{max-width:640px;margin:22px auto 60px;padding:0 16px}.post{background:#fff;border-radius:4px 22px 22px 22px;padding:15px 20px;margin:0 0 13px;display:grid;grid-template-columns:46px 1fr;gap:4px 14px}.av{width:46px;height:46px;border-radius:50% 50% 50% 8px;color:#fff;display:grid;place-items:center;font-weight:700;grid-row:1/3}.post a{color:inherit;font-weight:700;text-decoration:none}.t{color:#6f8a97;font-size:13px}.rep{background:none;border:0;color:#8aa3ae;font:13px "Trebuchet MS";cursor:pointer;padding:0;text-decoration:underline}textarea{width:100%;height:74px;border:2px solid #cfe2ea;border-radius:14px;padding:11px;font:inherit;resize:none}button.go{background:#1f7fa6;color:#fff;border:0;border-radius:18px;padding:9px 20px;font:700 15px "Trebuchet MS";cursor:pointer}.prof{background:#1f7fa6;color:#fff;padding:30px;border-radius:4px 30px 30px 30px;margin-bottom:16px}.prof h1{margin:0}form.lg{background:#fff;padding:26px;border-radius:4px 26px 26px 26px;display:grid;gap:10px}form.lg input{padding:10px;border:2px solid #cfe2ea;border-radius:10px;font:inherit}td{padding:4px 10px;background:#fff}</style><header><a class=l href="/">Perch</a><form action=/find><input name=q placeholder="Find someone"></form>{% if me %}<a href="/u/{{ me }}">@{{ me }}</a>{% else %}<a href="/login">Log in</a>{% endif %}</header><main>{% block b %}{% endblock %}</main></html>`,
'_p.html':`<div class=post><span class=av style="background:{{ r.colour }}">{{ r.name|first }}</span><div><a href="/u/{{ r.who }}">{{ r.name }}</a> <span class=t>@{{ r.who }}</span></div><div>{{ r.text|safe }}{% if not mod %}<form method=post action="/report/{{ r.id }}"><button class=rep>Report</button></form>{% endif %}</div></div>`,
'home.html':`{% extends "layout.html" %}{% block b %}{% if request.args.get('reported') %}<p>Thanks. A moderator will look at it soon.</p>{% endif %}{% if me %}<form method=post action=/post style="margin-bottom:16px"><textarea name=text placeholder="What is going on?"></textarea><button class=go>Post</button></form>{% endif %}{% for r in rows %}{% include "_p.html" %}{% endfor %}{% endblock %}`,
'user.html':`{% extends "layout.html" %}{% block b %}<div class=prof><h1>{{ u.name }}</h1>@{{ u.handle }}{% if u.job %}, {{ u.job }}{% endif %}<p>{{ u.bio }}</p></div>{% for r in rows %}{% include "_p.html" %}{% endfor %}{% endblock %}`,
'find.html':`{% extends "layout.html" %}{% block b %}{% for u in rows %}<div class=post><span class=av style="background:{{ u.colour }}">{{ u.name|first }}</span><div><a href="/u/{{ u.handle }}">{{ u.name }}</a> <span class=t>{{ u.job }}</span></div><div>{{ u.bio }}</div></div>{% else %}<p>Nobody called “{{ q }}”.</p>{% endfor %}{% endblock %}`,
'login.html':`{% extends "layout.html" %}{% block b %}<form class=lg method=post><b>Log in, or pick a new name</b>{% if err %}<span style="color:#b3382c">{{ err }}</span>{% endif %}<input name=handle placeholder="Handle" autocomplete=username><input name=password type=password placeholder="Password" autocomplete=current-password><button class=go>Go</button></form>{% endblock %}`,
'mod.html':`{% extends "layout.html" %}{% block b %}<h1>Reported posts</h1>{% set mod = 1 %}{% for r in rows %}{% include "_p.html" %}{% else %}<p>All quiet.</p>{% endfor %}<h1>People</h1><table>{% for u in users %}<tr><td>@{{ u.handle }}<td>{{ u.name }}<td>{{ u.mail }}<td>{{ u.phone }}</tr>{% endfor %}</table>{% endblock %}`},
 db:{'perch.db':()=>{const C=['#c0573a','#2f7a6b','#7a4a9a','#b8863b','#31689a','#a03a5c','#4a7a35'];const P=[];FOLK.all.forEach((p,i)=>p.posts.forEach((t,j)=>P.push([p.h,esc(t),1782086400-((i*37+j*211)%9000)*60])));P.sort((a,b)=>a[2]-b[2]);return mkdb({users:['handle TEXT PRIMARY KEY, name TEXT, pass TEXT, bio TEXT, job TEXT, colour TEXT, mail TEXT, phone TEXT, mod INT',FOLK.all.map((p,i)=>[p.h,p.n,CR.H('sha1',p.pw),p.bio,p.job,C[i%7],p.mail,S1.phone(p),0]).concat([['moderator','Perch moderation',CR.H('sha1','gW5!perch.on.it'),'We read what you report.','Moderation','#16303c',null,null,1]])],posts:['id INTEGER PRIMARY KEY, who TEXT, text TEXT, at INT, seen INT',P.map((r,i)=>[i+1,r[0],r[1],r[2],1])],reports:['id INTEGER PRIMARY KEY, post INT, who TEXT, done INT',[]]})}}});
/* ---- Shed: other people's code, including what they deleted ---- */
const REPOS={
'volt/shop':['The Volt website',[['jamie','2025-11-02','first version',{'README.md':'# Volt shop\n\nThe website for Volt, High Street.\n','app.py':'# see the server for the real one\n'}],['jamie','2026-01-14','deploy script',{'deploy.sh':'#!/bin/bash\nscp -r . web@volt.qtr:/srv/volt/\nssh web@volt.qtr "sudo systemctl restart volt"\n'}]]],
'guildhall/junctions':['Traffic light controllers, client library',[['raf.m','2024-03-11','talk to a junction',{'README.md':'# junctions\n\nTalks to the traffic light controllers over HTTP, on the Guildhall network only.\n\n    python3 jx.py 10.40.2.10 status\n    python3 jx.py 10.40.2.10 set 14 green-ns\n\nJunctions are numbered west to east, then north to south, from 1.\n','jx.py':`import sys, requests\n\nHOST, CMD = sys.argv[1], sys.argv[2]\nKEY = open('key.txt').read().strip()\n\nif CMD == 'status':\n    for j in requests.get(f'http://{HOST}/junctions').json():\n        print(j['id'], j['name'], j['mode'])\nelif CMD == 'set':\n    r = requests.post(f'http://{HOST}/set', data={'id': sys.argv[3], 'mode': sys.argv[4]}, headers={'X-Key': KEY})\n    print(r.status_code, r.text)\n`,'key.txt':'jx-7741-amber\n'}],['raf.m','2024-03-11','remove key from repo!!',{'key.txt':null,'.gitignore':'key.txt\n'}],['raf.m','2025-06-30','note about modes',{'MODES.md':'auto, green-ns, green-ew, all-red, flash-amber\n\nPlease do not leave anything in green-ns overnight. You know who you are. It was me.\n'}]]],
'brightside/player':['Runs on every one of our screens',[['demo','2025-02-01','signage player',{'README.md':'# player\n\nEach screen asks the console for its message once a minute.\n\nConsole: https://console.brightside.qtr\n','player.py':`import time, requests\n\nSCREEN = open('/etc/screen').read().strip()\n\nwhile True:\n    r = requests.get('https://console.brightside.qtr/api/screen/' + SCREEN)\n    show(r.json()['text'])\n    time.sleep(60)\n`}]]],
'moth/tools':['Small sharp things. Read before you run.',[['nyx','2026-05-30','scan, spray, sniff',{'README.md':'# tools\n\nWritten for people who are allowed to. You know if that is you.\n\n- portscan.py: open ports, no fuss\n- dirs.py: pages a site forgot to mention\n- spray.py: one password, many accounts (slower than hydra, quieter too)\n- sqli.py: is that login form gluing strings together?\n','portscan.py':`import socket, sys\n\nhost = sys.argv[1]\nfor port in [21, 22, 23, 25, 53, 80, 110, 139, 143, 443, 445, 554, 1883, 3306, 5000, 5432, 8000, 8080, 8443, 9001]:\n    s = socket.socket()\n    s.settimeout(0.4)\n    try:\n        s.connect((host, port))\n        print(port, 'open')\n    except OSError:\n        pass\n    s.close()\n`,'dirs.py':`import sys, requests\n\nbase, words = sys.argv[1].rstrip('/'), sys.argv[2]\nfor w in open(words):\n    w = w.strip()\n    r = requests.get(base + '/' + w, allow_redirects=False, verify=False)\n    if r.status_code != 404:\n        print(r.status_code, '/' + w, len(r.text))\n`,'spray.py':`import sys, time, requests\n\n# python3 spray.py URL users.txt PASSWORD "text that means it failed"\nurl, users, pw, bad = sys.argv[1:5]\nfor u in open(users):\n    u = u.strip()\n    r = requests.post(url, data={'username': u, 'email': u, 'handle': u, 'password': pw})\n    if bad not in r.text:\n        print('works:', u, pw)\n    time.sleep(0.3)  # four a second gets noticed. three is a person in a hurry\n`,'sqli.py':`import sys, requests\n\n# python3 sqli.py URL FIELD OTHERFIELD\nurl, field, other = sys.argv[1:4]\nok = requests.post(url, data={field: 'x', other: 'x'})\nhurt = requests.post(url, data={field: "x'", other: 'x'})\nif hurt.status_code == 500 and ok.status_code != 500:\n    print('A single quote broke it. The input is being glued into the SQL.')\n    r = requests.post(url, data={field: "' OR 1=1 -- ", other: 'x'})\n    print('Now logged in as whoever comes first:', r.url, r.cookies.get_dict())\nelse:\n    print('Handles a quote properly. Try something else.')\n`}]]],
'priya/hardening':['A checklist for people who own a server now',[['priya','2026-06-02','the list',{'README.md':'# hardening\n\n1. `sudo passwd` for every account that came with a password.\n2. Keys, not passwords: `ssh-copy-id`, then `PasswordAuthentication no` in /etc/ssh/sshd_config.\n3. `sudo ufw enable`, allow only what you serve.\n4. `sudo apt install fail2ban`.\n5. Read /var/log/auth.log once a week. It is the most honest diary you will ever keep.\n','check.sh':`#!/bin/bash\n# what would I tell you off for?\ngrep -qi '^PasswordAuthentication no' /etc/ssh/sshd_config || echo "- ssh still takes passwords"\ngrep -qi '^PermitRootLogin yes' /etc/ssh/sshd_config && echo "- root can log in over ssh"\nsudo ufw status | grep -q inactive && echo "- no firewall"\n[ -d /etc/fail2ban ] || echo "- nothing blocks people who guess"\nfind / -perm -4000 -type f 2>/dev/null | grep -vE '/(su|sudo|passwd)$' | sed 's/^/- unusual setuid program: /'\necho done\n`}]]],
};S1.REPOS=REPOS;
S1.shed=()=>web('shed',{names:['shed.qtr'],title:'Shed',desc:'Where people keep their code.',kw:'code git repository source clone open source download tools',pages:Object.keys(REPOS).map(k=>[k,k+' on Shed',REPOS[k][0]]),
 app:head('/srv/shed/x.db','woodworm')+`ROOT = '/srv/shed/repos/'

def load(path):
    p = ROOT + path + '/.git/objects.json'
    if '..' in path or not os.path.exists(p):
        abort(404)
    return json.load(open(p))

def names():
    return [(a + '/' + b, open(ROOT + a + '/' + b + '/.git/description').read()) for a in sorted(os.listdir(ROOT)) for b in sorted(os.listdir(ROOT + a))]

def history(g):
    out, c = [], g['head']
    while c:
        out.append(dict(g['c'][c], id=c))
        c = g['c'][c]['p']
    return out

@app.route('/')
def home():
    return render_template('home.html', repos=names())

@app.route('/<who>/<name>')
def repo(who, name):
    g = load(who + '/' + name)
    files = g['c'][g['head']]['f']
    return render_template('repo.html', path=who + '/' + name, files=files, log=history(g), readme=files.get('README.md', ''))

@app.route('/<who>/<name>/objects.json')
def objects(who, name):
    return jsonify(load(who + '/' + name))

@app.route('/<who>/<name>/file/<path:f>')
def show(who, name, f):
    g = load(who + '/' + name)
    files = g['c'][g['head']]['f']
    if f not in files:
        abort(404)
    return render_template('file.html', path=who + '/' + name, f=f, text=files[f])

@app.route('/<who>/<name>/commit/<c>')
def commit(who, name, c):
    g = load(who + '/' + name)
    if c not in g['c']:
        abort(404)
    new = g['c'][c]
    old = g['c'][new['p']]['f'] if new['p'] else {}
    ch = [(k, old.get(k), new['f'].get(k)) for k in sorted(set(old) | set(new['f'])) if old.get(k) != new['f'].get(k)]
    return render_template('commit.html', path=who + '/' + name, c=new, id=c, ch=ch)
`+run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Shed</title><style>body{margin:0;background:#efe7da;color:#2c2118;font:15px/1.5 Tahoma,Verdana,sans-serif}header{background:repeating-linear-gradient(90deg,#6b4a2f 0 58px,#634329 58px 60px);padding:15px 32px}header a{color:#fff3e0;font:700 25px Tahoma;text-decoration:none}main{max-width:900px;margin:22px auto 60px;padding:0 26px}a{color:#8a3d12}.b{background:#fffdf8;border:1px solid #cbb898;padding:15px 20px;margin-bottom:14px}h1{font-size:25px;margin:0 0 14px}pre{font:13.5px/1.5 "Courier New",monospace;white-space:pre-wrap;margin:0}.f a{display:block;padding:5px 0;border-bottom:1px solid #eadfca}.add{background:#ddefd2}.del{background:#f6d9d2}.sm{color:#7a6752;font-size:13px}code{background:#e5d9c2;padding:3px 7px}</style><header><a href="/">Shed</a></header><main>{% block b %}{% endblock %}</main></html>`,'home.html':`{% extends "layout.html" %}{% block b %}<h1>Out in the open</h1>{% for n, d in repos %}<div class=b><a href="/{{ n }}"><b>{{ n }}</b></a><br>{{ d }}</div>{% endfor %}{% endblock %}`,'repo.html':`{% extends "layout.html" %}{% block b %}<h1>{{ path }}</h1><p><code>git clone https://shed.qtr/{{ path }}</code></p><div class="b f">{% for f in files %}<a href="/{{ path }}/file/{{ f }}">{{ f }}</a>{% endfor %}</div>{% if readme %}<div class=b><pre>{{ readme }}</pre></div>{% endif %}<h1>History</h1><div class=b>{% for c in log %}<p><a href="/{{ path }}/commit/{{ c.id }}">{{ c.m }}</a><br><span class=sm>{{ c.a }}, {{ c.t }}, {{ c.id[:7] }}</span></p>{% endfor %}</div>{% endblock %}`,'file.html':`{% extends "layout.html" %}{% block b %}<h1><a href="/{{ path }}">{{ path }}</a> / {{ f }}</h1><div class=b><pre>{{ text }}</pre></div>{% endblock %}`,'commit.html':`{% extends "layout.html" %}{% block b %}<h1>{{ c.m }}</h1><p class=sm>{{ c.a }}, {{ c.t }}, in <a href="/{{ path }}">{{ path }}</a></p>{% for k, a, b in ch %}<div class=b><b>{{ k }}</b>{% if a is not none %}<pre class=del>{{ a }}</pre>{% endif %}{% if b is not none %}<pre class=add>{{ b }}</pre>{% endif %}</div>{% endfor %}{% endblock %}`},db:{'x.db':()=>mkdb({x:['a TEXT',[]]})},
 setup(h){for(const k in REPOS){SH.mkgit(h,'/srv/shed/repos/'+k,REPOS[k][1],{u:33,g:33,bare:1});h.put('/srv/shed/repos/'+k+'/.git/description',REPOS[k][0],{u:33,g:33})}}});
/* ---- the exchange ---- */
S1.quark=()=>web('quark',{names:['quark.qtr','www.quark.qtr'],title:'Quark Exchange',desc:'Buy and sell Quarks, the city\'s own coin.',kw:'crypto coin quark qrk bitcoin exchange wallet trade price chart buy sell',org:'Quark Exchange',
 app:head('ex.db','2b0e5c7718')+`def price():
    return db().execute('SELECT p FROM prices ORDER BY t DESC LIMIT 1').fetchone()['p']

@app.route('/')
def home():
    rows = [r['p'] for r in db().execute('SELECT p FROM prices ORDER BY t DESC LIMIT 96').fetchall()][::-1]
    lo, hi = min(rows), max(rows)
    pts = ' '.join('%.1f,%.1f' % (i * 760 / max(1, len(rows) - 1), 230 - (p - lo) / (hi - lo + 0.0001) * 200) for i, p in enumerate(rows))
    return render_template('home.html', p=rows[-1], lo=lo, hi=hi, pts=pts, ch=(rows[-1] / rows[0] - 1) * 100)

@app.route('/api/price')
def api():
    return jsonify(price=price(), unit='GBP')
`+run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Quark {{ p|money }}</title><style>body{margin:0;background:#1a1033;color:#efe6ff;font:16px/1.5 "Lucida Sans Unicode","Lucida Grande",sans-serif}main{max-width:880px;margin:auto;padding:40px 34px}h1{font:400 74px/1 "Lucida Sans Unicode",sans-serif;margin:0}.up{color:#8ef0c0}.dn{color:#ff9d8a}svg{width:100%;background:#231645;margin:24px 0;display:block}a.b{background:#efe6ff;color:#1a1033;padding:12px 24px;text-decoration:none;font-weight:700;margin-right:10px;display:inline-block}</style><main><p>1 Quark</p><h1>{{ p|money }}</h1><p class="{{ 'up' if ch >= 0 else 'dn' }}">{{ '%+.1f'|format(ch) }}% in four days, between {{ lo|money }} and {{ hi|money }}</p><svg viewBox="0 0 760 250"><polyline points="{{ pts }}" fill="none" stroke="#b79bff" stroke-width="3"/></svg><a class=b href="pay:quark?do=buy">Buy</a><a class=b href="pay:quark?do=sell">Sell</a><p>Your wallet lives on your own computer, in a file called wallet.json. Whoever has the twelve words in it has the coins. That includes whoever finds them on your laptop.</p></main></html>`},
 db:{'ex.db':()=>{const r=[];let p=41.2;for(let i=0;i<120;i++){const u=parseInt(CR.H('md5','q'+i).slice(0,6),16)/0xffffff-.5;p=Math.max(9,p*(1+u*.055+Math.sin(i/17)*.004));r.push([i-120,Math.round(p*100)/100])}return mkdb({prices:['t INT, p REAL',r]})}}});
/* ---- Fairplay: get paid for breaking things politely ---- */
S1.fairplay=()=>web('fairplay',{names:['fairplay.qtr'],title:'Fairplay',desc:'Companies that will pay you to find their mistakes, and thank you.',kw:'bug bounty report vulnerability reward disclosure security hacker legal money work',pages:[['rules','Fairplay: the rules','What you may and may not do.']],
 app:head('fair.db','good-sport')+`@app.route('/')
def home():
    rows = db().execute('SELECT * FROM programs ORDER BY top DESC').fetchall()
    return render_template('home.html', rows=rows)

@app.route('/rules')
def rules():
    return render_template('rules.html')

@app.route('/p/<slug>', methods=['GET', 'POST'])
def program(slug):
    con = db()
    p = con.execute('SELECT * FROM programs WHERE slug = ?', (slug,)).fetchone()
    if not p:
        abort(404)
    msg = None
    if request.method == 'POST':
        con.execute('INSERT INTO reports(slug, kind, proof, how, state, said) VALUES (?, ?, ?, ?, ?, ?)', (slug, request.form['kind'], request.form['proof'].strip(), request.form['how'][:2000], 'new', ''))
        con.commit()
        msg = 'Thanks. Somebody will try it and get back to you, usually within the hour.'
    mine = con.execute('SELECT * FROM reports WHERE slug = ? ORDER BY id DESC', (slug,)).fetchall()
    return render_template('program.html', p=p, msg=msg, mine=mine)
`+run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Fairplay</title><style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#10261c;font:16px/1.55 "Gill Sans","Gill Sans MT",Calibri,sans-serif}header{background:#1c8a57;color:#fff;padding:22px 40px}header a{color:#fff;font:700 30px "Gill Sans",Calibri;text-decoration:none}main{max-width:880px;margin:auto;padding:26px 40px 60px}.p{display:grid;grid-template-columns:1fr auto;padding:18px 0;border-bottom:2px solid #dcebe3;text-decoration:none;color:inherit}.p b{font-size:20px}.p em{font:700 24px "Gill Sans",Calibri;color:#1c8a57}h1{font-size:34px;margin:0 0 10px}form{display:grid;gap:11px;background:#eef7f2;padding:22px;margin:20px 0}input,select,textarea{padding:10px;border:1px solid #9fc5b1;font:inherit}textarea{height:110px}button{background:#10261c;color:#fff;border:0;padding:12px;font:700 16px Calibri;cursor:pointer}.st{padding:10px 14px;border-left:5px solid #1c8a57;background:#eef7f2;margin:8px 0}</style><header><a href="/">Fairplay</a></header><main>{% block b %}{% endblock %}</main></html>`,'home.html':`{% extends "layout.html" %}{% block b %}<h1>They asked. You may.</h1><p>Every company here has agreed, in writing, to be tested. <a href="/rules">Read the rules</a> first: outside them it is a crime, and inside them it is a living.</p>{% for r in rows %}<a class=p href="/p/{{ r.slug }}"><span><b>{{ r.name }}</b><br>{{ r.scope }}</span><em>up to £{{ r.top }}</em></a>{% endfor %}{% endblock %}`,'rules.html':`{% extends "layout.html" %}{% block b %}<h1>The rules</h1><p>Test only the addresses a program lists. Look, do not take: one record proves it, five hundred is theft. Do not break it for the people using it. Tell them, wait, and only then tell anybody else.</p><p>A report needs a <b>proof</b>: every program hides a line that begins <code>FP-</code> somewhere that should be private. If you can quote it, you were in.</p>{% endblock %}`,'program.html':`{% extends "layout.html" %}{% block b %}<h1>{{ p.name }}</h1><p>{{ p.about }}</p><p><b>You may test:</b> {{ p.scope }}</p><p><b>They pay:</b> up to £{{ p.top }}. A fix that works, sent with the report, adds a half.</p>{% if msg %}<div class=st>{{ msg }}</div>{% endif %}<form method=post><b>Report something</b><select name=kind><option>SQL injection</option><option>Script injection (XSS)</option><option>Command injection</option><option>Template injection</option><option>Reading files it should not</option><option>Seeing other people's data</option><option>Broken login or password</option><option>Trusting the browser (prices, amounts)</option><option>Something else</option></select><input name=proof placeholder="The proof line, FP-..."><textarea name=how placeholder="How you did it, so they can do it too"></textarea><button>Send the report</button></form>{% for r in mine %}<div class=st><b>{{ r.kind }}</b>: {{ r.state }}. {{ r.said }}</div>{% endfor %}{% endblock %}`},
 db:{'fair.db':()=>mkdb({programs:['slug TEXT PRIMARY KEY, name TEXT, scope TEXT, about TEXT, top INT',S1.PROGS],reports:['id INTEGER PRIMARY KEY, slug TEXT, kind TEXT, proof TEXT, how TEXT, state TEXT, said TEXT',[]]})}});
/* slug, name, scope, about, top prize. The proof lines are planted by the targets themselves (28e) */
S1.PROGS=[['proof','Proof bakery','order.proof.qtr','Online orders for Linden Street\'s bakery. The owner\'s nephew wrote it. Be kind.',250],['ironworks','Ironworks','app.ironworks.qtr','Members\' app: visits, lockers, classes.',400],['uni','Quarter University','portal.uni.qtr','Coursework and grades. Students, this includes you. Especially you.',900],['northgate','Northgate Logistics','track.northgate.qtr','Parcel tracking for the public and for drivers.',1200],['guildhall','The Guildhall','guildhall.qtr','Council website, including the "is it down?" tool.',1500],['lobster','The Lucky Lobster','play.luckylobster.qtr','Slots and tables. Prove a game can be predicted.',3000],['brindle','Brindle & Co Insurance','staff.brindle.qtr','Staff portal. After last month they would quite like to know.',4000]];
/* ---- Gigwell: small honest work. Code is run against tests (30_eco.js) ---- */
S1.gigwell=()=>web('gigwell',{names:['gigwell.qtr'],title:'Gigwell',desc:'Small jobs for people with a computer: scripts, repairs, websites, deliveries.',kw:'job work freelance gig coding python script helpdesk repair courier money legal',
 app:head('gigs.db','well-well-well')+`@app.route('/')
def home():
    rows = db().execute("SELECT * FROM gigs WHERE state IN ('open', 'yours') ORDER BY state DESC, pay DESC").fetchall()
    return render_template('home.html', rows=rows)

@app.route('/g/<int:i>')
def gig(i):
    g = db().execute('SELECT * FROM gigs WHERE id = ?', (i,)).fetchone()
    if not g:
        abort(404)
    return render_template('gig.html', g=g, said=request.args.get('said'))

@app.route('/g/<int:i>/take', methods=['POST'])
def take(i):
    con = db()
    con.execute("UPDATE gigs SET state = 'yours' WHERE id = ? AND state = 'open'", (i,))
    con.commit()
    return redirect('/g/%d' % i)

@app.route('/g/<int:i>/send', methods=['POST'])
def send(i):
    con = db()
    con.execute('UPDATE gigs SET answer = ? WHERE id = ?', (request.form['answer'], i))
    con.commit()
    return redirect('/g/%d?said=Sent.+Checking+it+now.' % i)
`+run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Gigwell</title><style>*{box-sizing:border-box}body{margin:0;background:#fdf4e3;color:#33241a;font:16px/1.55 Candara,Optima,"Segoe UI",sans-serif}header{padding:22px 40px;background:#e8643c}header a{font:700 28px Candara,Optima,sans-serif;color:#fff;text-decoration:none}main{max-width:860px;margin:auto;padding:24px 40px 60px}.g{display:grid;grid-template-columns:90px 1fr;gap:18px;padding:16px 0;border-bottom:1px solid #ecd9b8;color:inherit;text-decoration:none}.g em{font:700 25px Candara;color:#b83f1a}.y{background:#e8643c;color:#fff;padding:2px 8px;font-size:13px}textarea{width:100%;height:210px;font:14px/1.5 "Courier New",monospace;padding:13px;border:2px solid #ecd9b8;background:#fff}button{background:#33241a;color:#fdf4e3;border:0;padding:12px 24px;font:700 16px Candara;cursor:pointer}pre{background:#fff;padding:16px;font:14px/1.5 "Courier New",monospace;white-space:pre-wrap}.said{background:#33241a;color:#fdf4e3;padding:10px 16px}</style><header><a href="/">Gigwell</a></header><main>{% block b %}{% endblock %}</main></html>`,'home.html':`{% extends "layout.html" %}{% block b %}<h1>Work going</h1>{% for g in rows %}<a class=g href="/g/{{ g.id }}"><em>£{{ g.pay }}</em><span><b>{{ g.title }}</b> {% if g.state == 'yours' %}<span class=y>yours</span>{% endif %}<br>{{ g.who }}. {{ g.short }}</span></a>{% else %}<p>Nothing just now. New work goes up every morning.</p>{% endfor %}{% endblock %}`,'gig.html':`{% extends "layout.html" %}{% block b %}<h1>{{ g.title }}</h1><p>{{ g.who }} pays <b>£{{ g.pay }}</b></p>{% if said %}<p class=said>{{ said }}</p>{% endif %}{% if g.note %}<p class=said>{{ g.note }}</p>{% endif %}<pre>{{ g.brief }}</pre>{% if g.state == 'open' %}<form method=post action="/g/{{ g.id }}/take"><button>Take the job</button></form>{% elif g.state == 'yours' and g.kind == 'code' %}<form method=post action="/g/{{ g.id }}/send"><textarea name=answer spellcheck=false>{{ g.answer or g.start }}</textarea><button>Send it</button></form>{% elif g.state == 'yours' %}<p>It is yours. The details are in your mail.</p>{% else %}<p>Done, and paid.</p>{% endif %}{% endblock %}`},
 db:{'gigs.db':()=>mkdb({gigs:['id INTEGER PRIMARY KEY, kind TEXT, title TEXT, who TEXT, short TEXT, brief TEXT, start TEXT, pay INT, state TEXT, answer TEXT, note TEXT, ref TEXT',[]]})}});
/* ---- somewhere to stand that isn't home ---- */
const vpnApp=(k,css,o)=>head('vpn.db',o.secret)+`@app.route('/', methods=['GET', 'POST'])
def home():
    conf = None
    if request.method == 'POST':
        pub = request.form['pub'].strip()
        con = db()
        t = con.execute('SELECT * FROM tickets WHERE code = ? AND pub IS NULL', (request.form['code'].strip(),)).fetchone()
        if t and re.match(r'^[A-Za-z0-9+/]{43}=$', pub):
            con.execute('UPDATE tickets SET pub = ? WHERE code = ?', (pub, t['code']))
            con.commit()
            conf = True
        else:
            conf = False
    return render_template('home.html', conf=conf)

@app.route('/buy', methods=['POST'])
def buy():
    ref = '${o.pre}' + str(random.randint(100000, 999999))
    con = db()
    con.execute('INSERT INTO orders(ref, name, ship, items, total, paid, sent, at) VALUES (?, ?, ?, ?, ?, 0, 0, ?)', (ref, '', 'mail', '["${k}"]', ${o.price}, int(time.time())))
    con.commit()
    return redirect('/order/' + ref)

@app.route('/order/<ref>')
def order(ref):
    o = db().execute('SELECT * FROM orders WHERE ref = ?', (ref,)).fetchone()
    if not o:
        abort(404)
    return render_template('order.html', o=o)

@app.route('/api/paid', methods=['POST'])
def paid():
    want = hmac.new(b'${S1.PAYKEY}', (request.form['ref'] + ':' + request.form['amount']).encode(), 'sha256').hexdigest()
    if want != request.form.get('sig', ''):
        return 'bad signature', 403
    con = db()
    con.execute('UPDATE orders SET paid = 1 WHERE ref = ? AND total <= ?', (request.form['ref'], float(request.form['amount']) + 0.001))
    con.commit()
    return 'ok'
`+run(5000);
const vpnTpl=(css,o)=>({'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>${o.n}</title><style>*{box-sizing:border-box}body{margin:0;font:17px/1.55 ${o.font}}${css}form{display:grid;gap:10px;max-width:520px}input{padding:11px;font:15px "Courier New",monospace;border:1px solid #888}button{padding:12px 24px;border:0;font:700 16px ${o.font};cursor:pointer;justify-self:start}pre{font:14px/1.5 "Courier New",monospace;white-space:pre-wrap;padding:14px;overflow:auto}</style><main><h1>${o.head}</h1><p>${o.blurb}</p><form method=post action=/buy><button>${o.buy}</button></form><h2>Switch it on</h2><ol><li>Make a key on your computer: <code>wg genkey | tee key | wg pubkey</code></li><li>Give us the public half, with the ticket code from your mail.</li></ol><form method=post><input name=code placeholder="Ticket code"><input name=pub placeholder="Public key, 44 characters"><button>Register my key</button></form>{% if conf %}<p>Done. Put this in <code>/etc/wireguard/${o.k}.conf</code>, with your own private key, then <code>sudo wg-quick up ${o.k}</code>.</p><pre>[Interface]\nPrivateKey = (the one you kept)\nAddress = 10.66.0.2/32\n\n[Peer]\nPublicKey = ${CR.b64(CR.sha256('wgserver'+o.k))}\nEndpoint = ${o.ep}\nAllowedIPs = 0.0.0.0/0</pre>{% elif conf is not none %}<p><b>That code has been used, or that is not a public key.</b></p>{% endif %}${o.small}</main></html>`,'order.html':`<!doctype html><html lang=en><meta charset=utf-8><title>${o.n}</title><style>*{box-sizing:border-box}body{margin:0;font:17px/1.55 ${o.font}}${css}a.btn{padding:12px 24px;display:inline-block;font-weight:700;text-decoration:none}</style><main><h1>{{ o.ref }}</h1>{% if o.paid %}<p>Paid. Your ticket code is in your mail.</p>{% else %}<p>{{ o.total|money }}, once, for ever.</p><a class=btn href="pay:${o.id}?ref={{ o.ref }}&amount={{ '%.2f'|format(o.total) }}">Pay</a>{% endif %}</main></html>`});
S1.VPN={hush:{n:'Hush VPN',ep:null,keeps:true},hollow:{n:'Hollow',ep:null,keeps:false}};
S1.vpns=()=>{const DB=()=>mkdb({tickets:['code TEXT PRIMARY KEY, pub TEXT',[]],orders:['ref TEXT PRIMARY KEY, name TEXT, ship TEXT, items TEXT, total REAL, paid INT, sent INT, at INT',[]]});
 const reg=(id,n,ips,keeps,host)=>{const ep=NET.pubip(host)+':51820';S1.VPN[id].ep=ep;const D=NET.defs.get(host);const V={name:n,exits:ips,host,get keys(){const h=NET.H(host),d=h.raw('/srv/'+id+'/vpn.db');const o={};for(const r of SQL.run(d.c.db,'SELECT pub FROM tickets WHERE pub IS NOT NULL').rows)o[r[0]]=1;return o}};NET.vpns[ep]=V;for(const ip of ips)NET.who[ip]={k:'vpn',n,keeps,id}};
 web('hush',{names:['hush.qtr','www.hush.qtr'],title:'Hush VPN',desc:'Military-grade privacy. Zero logs. 100% anonymous. Trusted by 4 million users.',kw:'vpn privacy hide address anonymous no logs secure',org:'Hush Global Ltd',app:vpnApp('vpn_hush','',{secret:'hu5h',pre:'H',price:29}),tpl:vpnTpl('body{background:linear-gradient(160deg,#3b1fa8,#0f8fd0);color:#fff;min-height:100vh}main{max-width:760px;margin:auto;padding:60px 34px}h1{font-size:50px;line-height:1.05}button,a.btn{background:#ffe14a;color:#241a55}pre{background:#0004}code{background:#0004;padding:2px 6px}small{opacity:.55;font-size:10px}',{k:'hush',id:'hush',n:'Hush VPN',font:'Verdana,sans-serif',head:'Go completely invisible.',blurb:'Military-grade encryption. Zero logs*. Trusted by 4 million people. £29 for life.',buy:'Get invisible for £29',ep:NET.pubip('hush')+':51820',small:'<small>*We may retain connection records (address, time, exit) for up to 90 days for service quality and will provide them where a court asks us to.</small>'}),db:{'vpn.db':DB},open:[51820],users:[['deploy',CR.H('md5','dephush').slice(0,12),{}],['support','invisible4life',{gecos:'Support team'}]],setup:h=>S1.ZERO&&S1.ZERO.front(h)});
 web('hollow',{names:['hollow.qtr'],title:'Hollow',desc:'A VPN run by three people and a cat. We were raided in March. They took an empty disk home.',kw:'vpn privacy no logs small',org:'Hollow Collective',app:vpnApp('vpn_hollow','',{secret:'n0thing-here',pre:'N',price:60}),tpl:vpnTpl('body{background:#e6e3da;color:#26241f}main{max-width:640px;margin:0;padding:70px 34px 60px 90px}h1{font-weight:400;font-size:38px}button,a.btn{background:#26241f;color:#e6e3da}pre{background:#d5d1c4}code{background:#d5d1c4;padding:2px 6px}',{k:'hollow',id:'hollow',n:'Hollow',font:'"Book Antiqua",Palatino,serif',head:'We keep nothing.',blurb:'Not "zero logs". Nothing: the servers have no disks. In March the constabulary took one away, and gave it back. £60, once.',buy:'Buy a ticket, £60',ep:NET.pubip('hollow')+':51820',small:'<p>We cannot help you if you log in to your own bank through it. Think about what else says it was you.</p>'}),db:{'vpn.db':DB},open:[51820]});
 reg('hush','Hush VPN',[1,2,3].map(i=>NET.pubip('hushx'+i)),true,'hush');reg('hollow','Hollow',[1,2,3,4].map(i=>NET.pubip('hollowx'+i)),false,'hollow')};
/* ---- Tern Hosting: a computer that is yours, somewhere else ---- */
S1.tern=()=>web('tern',{names:['tern.qtr','www.tern.qtr'],title:'Tern Hosting',desc:'Your own server, in a minute, with an address of its own.',kw:'server vps hosting rent computer website host cloud root ssh',org:'Tern Hosting',
 app:head('tern.db','arctic-circle')+`PLANS = {'egg': ('Egg', 6, 1, 1024), 'chick': ('Chick', 18, 4, 8192), 'tern': ('Tern', 55, 12, 32768)}

@app.route('/')
def home():
    return render_template('home.html', plans=PLANS)

@app.route('/buy/<plan>', methods=['POST'])
def buy(plan):
    if plan not in PLANS:
        abort(404)
    ref = 'T' + str(random.randint(100000, 999999))
    con = db()
    con.execute('INSERT INTO orders(ref, name, ship, items, total, paid, sent, at) VALUES (?, ?, ?, ?, ?, 0, 0, ?)', (ref, request.form.get('host', 'box')[:20], 'mail', json.dumps(['vps_' + plan]), PLANS[plan][1], int(time.time())))
    con.commit()
    return redirect('/order/' + ref)

@app.route('/order/<ref>')
def order(ref):
    o = db().execute('SELECT * FROM orders WHERE ref = ?', (ref,)).fetchone()
    if not o:
        abort(404)
    return render_template('order.html', o=o)

@app.route('/api/paid', methods=['POST'])
def paid():
    want = hmac.new(b'${S1.PAYKEY}', (request.form['ref'] + ':' + request.form['amount']).encode(), 'sha256').hexdigest()
    if want != request.form.get('sig', ''):
        return 'bad signature', 403
    con = db()
    con.execute('UPDATE orders SET paid = 1 WHERE ref = ? AND total <= ?', (request.form['ref'], float(request.form['amount']) + 0.001))
    con.commit()
    return 'ok'
`+run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Tern Hosting</title><style>*{box-sizing:border-box}body{margin:0;background:#dbe4e6;color:#132227;font:16px/1.5 "Franklin Gothic Medium","Arial Narrow",Arial,sans-serif}header{padding:46px 46px 10px}h1{font-size:62px;line-height:.98;margin:0;max-width:700px;letter-spacing:-1.5px}.g{display:grid;grid-template-columns:1fr 1.25fr 1.6fr;align-items:end;padding:30px 46px}.p{padding:24px;color:#fff;background:#2d6b78}.p+.p{background:#1d4a55}.p+.p+.p{background:#d8482b}.p b{font-size:30px;display:block}.p i{font-style:normal;font-size:38px}input{padding:9px;border:0;width:100%;margin:10px 0;font:14px "Courier New",monospace}button{background:#fff;color:#132227;border:0;padding:10px 18px;font:700 15px Arial;cursor:pointer}p{max-width:620px;padding:0 46px 50px}</style><header><h1>A computer of your own, somewhere else.</h1></header><div class=g>{% for k, v in plans.items() %}<form class=p method=post action="/buy/{{ k }}" style="padding-bottom:{{ 24 + loop.index * 26 }}px"><b>{{ v[0] }}</b><i>£{{ v[1] }}</i> a week<br>{{ v[2] }} cores, {{ v[3] }} MB<input name=host placeholder="name it" value="box"><button>Rent it</button></form>{% endfor %}</div><p>The root password comes by mail. Change it the moment you are in: people start guessing at new servers within the hour. We keep records of who rents what, and we answer letters from the police.</p></html>`,'order.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Tern Hosting</title><style>body{margin:0;background:#1d4a55;color:#fff;font:18px/1.5 Arial;padding:70px}a{background:#d8482b;color:#fff;padding:13px 26px;text-decoration:none;font-weight:700;display:inline-block}</style><h1>{{ o.ref }}</h1>{% if o.paid %}<p>Paid. The address and root password are in your mail.</p>{% else %}<p>{{ o.total|money }} for the first week.</p><a href="pay:tern?ref={{ o.ref }}&amount={{ '%.2f'|format(o.total) }}">Pay</a>{% endif %}</html>`},
 db:{'tern.db':()=>mkdb({orders:['ref TEXT PRIMARY KEY, name TEXT, ship TEXT, items TEXT, total REAL, paid INT, sent INT, at INT',[]]})}});
})();
