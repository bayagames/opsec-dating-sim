/* ============ THE PUBLIC INTERNET ============
   Every site here is a Python program with a SQL database, on a computer, on a network (27_web.js). Several were
   written by somebody in a hurry. Nothing marks which: you find out the way anyone does, and a fixed line of code
   really does fix it. SITES.build() lays the whole network down; the dark side and the targets are in 28d and 28e. */
const SITES=(()=>{
const LIST=[],Q=v=>v===null||v===undefined?'NULL':typeof v==='number'?String(v):"'"+String(v).replace(/'/g,"''")+"'";
/* a database from its tables: {name:['col type, …',[row,…]]} */
const mkdb=T=>{const d={t:{}};for(const n in T){const[c,R]=T[n];SQL.run(d,`CREATE TABLE ${n}(${c})`);const names=c.split(',').map(x=>x.trim().split(/\s+/)[0]);for(let i=0;i<(R||[]).length;i+=40)SQL.run(d,`INSERT INTO ${n}(${names.join(',')}) VALUES ${R.slice(i,i+40).map(r=>'('+names.map((_,k)=>Q(r[k])).join(',')+')').join(',')}`)}return d};
const head=(db,secret,more)=>`from flask import Flask, request, session, redirect, render_template, render_template_string, abort, jsonify, flash, make_response
import sqlite3, hashlib, hmac, time, os, json, random, re
${more||''}
app = Flask(__name__)
app.secret_key = '${secret}'

def db():
    con = sqlite3.connect('${db}')
    con.row_factory = sqlite3.Row
    return con

`;
const run=(port,dbg)=>`
if __name__ == '__main__':
    app.run(host='127.0.0.1', port=${port||5000}${dbg?', debug=True':''})
`;
const CERT='Quarter Trust Services R3';
/* one computer that is a website. o: names, title, desc, kw (search), app, tpl, db, static, users, rootpw, setup, tls, lan, oct, org */
function web(id,o){const dirn='/srv/'+(o.dir||id);if(o.title)LIST.push({id,dom:o.names[0],title:o.title,desc:o.desc,kw:(o.kw||'')+' '+o.names[0],pages:o.pages||[],tls:o.tls!==false});
 return NET.add({id,lan:o.lan,oct:o.oct,names:o.names,host:o.host||id,org:o.org||'Tern Hosting',cert:o.cert===null?null:{cn:o.names[0],alt:o.names,iss:o.iss||CERT,exp:o.exp},pos:o.pos,ip:o.ip,gen:()=>HOST.linux({id,name:o.host||id,ver:o.ver,rootpw:o.rootpw||CR.H('md5','root'+id).slice(0,14),users:o.users||[['deploy',CR.H('md5','dep'+id).slice(0,12),{}]],hw:o.hw,setup(h){const f={'app.py':o.app};for(const k in o.tpl||{})f['templates/'+k]=o.tpl[k];for(const k in o.static||{})f[k]=o.static[k];const d={};for(const k in o.db||{})d[k]=typeof o.db[k]==='function'?o.db[k]():o.db[k];if(o.app)WEB.site(h,{dir:dirn,name:o.dir||id,files:f,db:d,port:o.port,desc:o.title});WEB.front(h,[{names:o.names,port:o.port||5000,tls:o.tls,extra:(o.extra||'')+(o.app?'':''),root:o.app?undefined:o.root||'/var/www/'+id}]);if(!o.app)for(const k in o.static||{})h.put('/var/www/'+id+'/'+k,o.static[k]);h.fw.on=o.fw!==false;h.fw.def='deny';h.fw.rules=[80,443,22].concat(o.open||[]).map(p=>({port:p,act:'allow'}));if(o.setup)o.setup(h,dirn)}})})}
/* ---- little pictures, drawn once and used by every shop ---- */
const sv=(b,w)=>`<svg viewBox="0 0 120 80" width="${w||120}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`,R=(x,y,w,h,f,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r||0}"/>`,Ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,Pa=(d,f,s,w)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"`:''}/>`;
const PIC={laptop:c=>R(28,14,64,42,'#23262d',4)+R(32,18,56,34,c||'#6fb7c9',1)+Pa('M18 60h84l-5 7H23z','#9aa1ab'),gpu:c=>R(14,24,92,34,c||'#2b2f38',4)+Ci(40,41,13,'#0f1115')+Ci(78,41,13,'#0f1115')+Pa('M40 41m-9 0a9 9 0 0118 0M78 41m-9 0a9 9 0 0118 0',null,'#7d8794',3)+R(22,58,52,5,'#caa24a'),stick:c=>R(46,16,28,36,c||'#2f6f4f',4)+R(51,52,18,14,'#b9c0c9',1)+R(54,56,4,5,'#555')+R(62,56,4,5,'#555'),ant:c=>Pa('M20 44h80',null,'#4a5058',5)+[30,42,54,66,78,90].map((x,i)=>Pa(`M${x} ${20+i*2}V${68-i*2}`,null,c||'#c7ccd2',4)).join(''),wand:c=>R(30,40,60,22,c||'#22252b',4)+Pa('M42 40V12M78 40V16',null,'#3a3f47',6)+Ci(60,51,3,'#6fe08a'),card:c=>R(24,18,72,46,c||'#f4f1ea',6)+R(24,28,72,8,'#2b2f38')+R(32,46,14,10,'#d8b45a',2),reader:c=>R(34,10,52,60,c||'#d9512c',10)+Ci(60,34,14,'#2a1712')+Pa('M54 34a6 6 0 0112 0',null,'#ffb38a',3)+R(48,56,24,6,'#2a1712',3),board:c=>R(26,18,68,44,c||'#1f7a4d',3)+R(48,30,20,18,'#111')+R(28,22,14,8,'#c9c9c9')+R(80,34,14,14,'#c9c9c9')+Ci(33,56,2.4,'#e8d06a')+Ci(41,56,2.4,'#e8d06a'),phone:c=>R(42,8,36,64,'#1c1f25',6)+R(45,14,30,50,c||'#8fb8d8',2),old:c=>R(44,8,32,64,c||'#4b5563',7)+R(49,16,22,18,'#9db07a',2)+[0,1,2].map(i=>[0,1,2].map(j=>R(50+j*7.5,40+i*8,5,5,'#cfd5dd',1)).join('')).join(''),pick:c=>Pa('M20 22h64l8 6',null,'#8a929c',4)+Pa('M20 40h60l10-6',null,'#8a929c',4)+Pa('M20 58h66v-8',null,'#8a929c',4)+R(12,18,22,8,'#4a2f1c',3)+R(12,36,22,8,'#4a2f1c',3)+R(12,54,22,8,'#4a2f1c',3),bar:c=>Pa('M22 62L88 20q10-6 12 4',null,c||'#b3382c',8),vest:c=>Pa('M40 14l14 6 12 0 14-6 14 12-8 12v32H34V38l-8-12z',c||'#e8e23a')+R(34,42,52,6,'#d7dade')+R(34,54,52,6,'#d7dade'),hood:c=>Pa('M42 18q18-14 36 0l16 14-8 12-6-5v31H40V39l-6 5-8-12z',c||'#3a3f4a')+Pa('M50 24q10 12 20 0',null,'#23262d',4),cap:c=>Pa('M30 46q2-28 30-28t30 28z',c||'#27405e')+Pa('M58 46h44q-6 10-22 8H30z','#1b2d43'),router:c=>R(22,40,76,24,c||'#eef0f2',5)+Pa('M34 40V14M86 40V14',null,'#5a616b',4)+[0,1,2,3].map(i=>Ci(36+i*10,52,2.6,i<3?'#46c46f':'#c8ccd1')).join(''),rack:c=>R(34,6,52,68,'#1b1e24',3)+[0,1,2,3,4].map(i=>R(38,10+i*12.5,44,10,c||'#30353f',1)+Ci(43,15+i*12.5,1.8,'#4fd47d')+Ci(49,15+i*12.5,1.8,'#e8b04a')).join(''),usb:c=>R(26,30,46,20,c||'#5b4bd6',4)+R(72,34,18,12,'#c5cad1'),cam:c=>R(30,20,46,30,c||'#2a2e36',6)+Ci(53,35,11,'#0d0f13')+Ci(53,35,5,'#4a7fb5')+Pa('M53 50v14M38 68h30',null,'#5a616b',5),desk:c=>R(20,8,54,44,'#1f232b',3)+R(24,12,46,34,c||'#7a6fd0',1)+R(40,52,14,8,'#9aa1ab')+R(80,10,24,58,'#262a33',3)+Ci(92,22,4,'#6fe0c0'),key:c=>Ci(38,40,15,c||'#caa24a')+Ci(38,40,6,'#fff')+Pa('M53 40h46v12M86 40v10',null,c||'#caa24a',7),
 bike:c=>Pa('M32 54l14-26h30l12 26M46 28l16 26 14-26M42 22h10M76 22h10',null,c||'#c0392b',4)+Pa('M32 54m-14 0a14 14 0 1028 0a14 14 0 10-28 0M88 54m-14 0a14 14 0 1028 0a14 14 0 10-28 0',null,'#2b2f38',4),scoot:c=>Pa('M84 14h12M90 14l-8 44H34',null,c||'#23262d',6)+Ci(32,64,7,'#23262d')+Ci(86,64,7,'#23262d'),moped:c=>Pa('M24 52q4-24 26-20l14 8h16l6-24h10',null,c||'#2f7a6b',9)+Ci(32,60,11,'#23262d')+Ci(92,60,11,'#23262d'),
 car:c=>Pa('M10 54q0-14 14-15l16-15q3-3 8-3h26q6 0 10 4l12 13q14 2 14 14v6H10z',c||'#c0392b')+Pa('M34 38l11-11q2-2 5-2h8v13zM62 25h12q4 0 7 3l9 10H62z','#bcd4e2')+Ci(32,58,10,'#22252b')+Ci(88,58,10,'#22252b')+Ci(32,58,4,'#aab')+Ci(88,58,4,'#aab'),van:c=>Pa('M10 58V20q0-5 5-5h58q4 0 7 4l16 19q14 2 14 10v10z',c||'#e8eaed')+Pa('M74 22l14 16H70V22z','#a9c4d4')+Ci(32,60,10,'#22252b')+Ci(90,60,10,'#22252b'),gt:c=>Pa('M6 56q0-10 14-13l24-14q8-5 20-5 14 0 24 8l12 9q14 2 14 11v6H6z',c||'#d4582a')+Pa('M44 40l12-9q4-2 8-2v11zM68 29q12 0 20 9l2 2H68z','#22303c')+Ci(30,58,11,'#1a1c21')+Ci(92,58,11,'#1a1c21')+Ci(30,58,5,'#c9ced6')+Ci(92,58,5,'#c9ced6'),
 flat:c=>R(28,8,64,66,c||'#b98a64')+[0,1,2,3].map(i=>[0,1,2].map(j=>R(35+j*19,14+i*15,11,9,(i+j)%3?'#f5e6b8':'#5b6b7c')).join('')).join(''),house:c=>Pa('M18 38L60 10l42 28v34H18z',c||'#e9e5dc')+Pa('M12 40L60 8l48 32',null,'#4a3a30',5)+R(52,48,16,24,'#31506b')+R(28,46,14,12,'#9fc1d1')+R(78,46,14,12,'#9fc1d1'),box:c=>R(16,28,88,34,c||'#a8432f')+[0,1,2,3,4,5,6].map(i=>R(22+i*12,30,3,30,'#0002')).join('')};
const pic=(k,w,c)=>sv((PIC[k]||PIC.usb)(c),w);
/* ---- what can be bought. k: kind, f: what it does once it's yours (30_eco.js) ---- */
const GOODS={
slate14:{n:'Slate 14',c:'Computers',p:640,k:'laptop',pic:'laptop',d:'8 cores, 16 GB, Wi-Fi that can listen as well as talk. Runs everything on this page.',f:{hw:{cpu:8,ghz:3.2,ram:16384,disk:512000,gpu:.4,mon:1}}},
forge16:{n:'Forge 16',c:'Computers',p:1480,k:'laptop',pic:'laptop',col:'#d97b3a',d:'12 fast cores and a real graphics card. Warm. Loud. Quick.',f:{hw:{cpu:12,ghz:3.9,ram:32768,disk:1024000,gpu:1.6,mon:1}}},
anvil:{n:'Anvil workstation',c:'Computers',p:3900,k:'desk',pic:'desk',d:'24 cores, room for two cards. Lives on a desk at home, answers over SSH from anywhere.',f:{hw:{cpu:24,ghz:4.4,ram:131072,disk:4096000,gpu:2,gpus:2}}},
rack1:{n:'Rack server, used',c:'Computers',p:1100,k:'server',pic:'rack',d:'32 slow cores that never sleep. Needs somewhere with power and nobody trying to.',f:{hw:{cpu:32,ghz:2.4,ram:262144,disk:8192000,gpu:0}}},
ember40:{n:'Ember 40',c:'Graphics cards',p:520,k:'gpu',pic:'gpu',d:'Games, video, and about two billion guesses a second.',f:{gpu:2}},
ember90:{n:'Ember 90',c:'Graphics cards',p:1650,k:'gpu',pic:'gpu',col:'#7a2230',d:'The big one. Check the door frame first.',f:{gpu:6.5}},
longear:{n:'Longear USB adapter',c:'Radio',p:45,k:'dongle',pic:'stick',d:'A better Wi-Fi radio on a stick. Twice the reach, and a proper monitor mode.',f:{wifi:2}},
fishbone:{n:'Fishbone antenna',c:'Radio',p:85,k:'dongle',pic:'ant',d:'Points at one thing, four times as far away. Looks exactly like a man on a roof looks.',f:{wifi:4}},
bluejay:{n:'Bluejay dongle',c:'Radio',p:18,k:'dongle',pic:'stick',col:'#2f5fb0',d:'Bluetooth that hears three streets.',f:{bt:3}},
tamarin:{n:'Tamarin badge tool',c:'Radio',p:95,k:'tool',pic:'reader',d:'Reads door badges held near it and writes them to blanks. For your own badges, says the box.',f:{tool:'tamarin'}},
blank5:{n:'Blank badges, five',c:'Radio',p:9,k:'badge',pic:'card',d:'White cards with nothing on them yet.',f:{blank:5}},
crumb:{n:'Crumb Zero',c:'Small computers',p:38,k:'crumb',pic:'board',d:'A whole Linux computer the size of a biscuit. Plug it into a network socket and it stays there.',f:{crumb:1}},
bastion:{n:'Bastion home router',c:'Small computers',p:140,k:'router',pic:'router',d:'Guest network, VPN, and a firewall that says no by default.',f:{router:1}},
webcam:{n:'Peep camera',c:'Small computers',p:32,k:'cam',pic:'cam',d:'Stick it somewhere, watch from anywhere. Change the password. Please.',f:{cam:1}},
pebble:{n:'Pebble phone',c:'Phones',p:180,k:'phone',pic:'phone',d:'A phone with a real terminal on it.',f:{phone:1}},
usb3:{n:'USB sticks, three',c:'Phones',p:12,k:'usb',pic:'usb',d:'For moving files between computers that should not meet.',f:{usb:3}},
/* vehicles */
bicycle:{n:'Bicycle',c:'Two wheels',p:140,k:'veh',pic:'bike',s:'wheel',d:'One previous owner, no gears worth mentioning.',f:{veh:'bike'}},
escoot:{n:'E-scooter',c:'Two wheels',p:320,k:'veh',pic:'scoot',s:'wheel',d:'Folds up. Fits in a boot.',f:{veh:'scoot'}},
moped:{n:'Tern 125',c:'Two wheels',p:950,k:'veh',pic:'moped',s:'wheel',d:'Goes between things.',f:{veh:'moped'}},
pip:{n:'Pip 1.0, used',c:'Cars',p:2900,k:'veh',pic:'car',col:'#6aa3b8',s:'wheel',d:'Small, honest, smells of dog.',f:{veh:'pip'}},
corvane:{n:'Corvane van',c:'Vans',p:6400,k:'veh',pic:'van',s:'wheel',d:'Holds a rack, a ladder, or six people who trust each other.',f:{veh:'van'}},
marlin:{n:'Marlin saloon',c:'Cars',p:14500,k:'veh',pic:'car',col:'#28323f',s:'wheel',d:'The sort of car nobody remembers seeing.',f:{veh:'marlin'}},
kestrel:{n:'Kestrel GT',c:'Cars',p:48000,k:'veh',pic:'gt',s:'wheel',d:'0 to 62 in 3.4 seconds. Opens with an app.',f:{veh:'gt'}},
/* homes */
h_bedsit:{n:'Flat 61, Alder Point',c:'To buy',p:62000,rent:95,k:'home',pic:'flat',col:'#8f8a84',s:'keystone',d:'One room, fourteenth floor, whole-city view, three hundred Wi-Fi networks in range.',f:{home:'bedsit'}},
h_lockup:{n:'Lock-up 9, Foundry Road',c:'To buy',p:9000,rent:35,k:'home',pic:'box',col:'#7a828c',s:'keystone',d:'Concrete, roller door, three-phase power. No window, no neighbours.',f:{home:'lockup'}},
h_loft:{n:'Unit 4, Sailmaker\'s Yard',c:'To buy',p:240000,rent:310,k:'home',pic:'flat',col:'#a45f43',s:'keystone',d:'A loft in an old sail factory. Brick, beams, good floor for heavy machines.',f:{home:'loft'}},
h_villa:{n:'Ridge House',c:'To buy',p:1200000,rent:1900,k:'home',pic:'house',s:'keystone',d:'Glass and concrete on the hill. Pool, garage for four, cameras on every corner.',f:{home:'villa'}},
h_pent:{n:'Exchange Heights, 26th floor',c:'To buy',p:2400000,rent:3600,k:'home',pic:'flat',col:'#5f7890',s:'keystone',d:'The whole top floor. The lift opens into it.',f:{home:'pent'}},
/* businesses */
b_caps:{n:'Caps Lock internet café',c:'Businesses',p:38000,k:'biz',pic:'desk',s:'keystone',d:'Twelve computers, a kettle, open all night. Takes about £240 a day.',f:{biz:'caps'}},
b_garage:{n:'Hob\'s Garage',c:'Businesses',p:85000,k:'biz',pic:'van',s:'keystone',d:'Hobart wants to retire. Two lifts, a spray booth, loyal customers. About £520 a day.',f:{biz:'garage'}},
b_rows:{n:'Six terraced houses, Foundry Road',c:'Businesses',p:310000,k:'biz',pic:'house',s:'keystone',d:'Tenants in place. About £1,600 a day before the boilers.',f:{biz:'rows'}},
b_lob:{n:'The Lucky Lobster',c:'Businesses',p:1500000,k:'biz',pic:'flat',col:'#b3382c',s:'keystone',d:'Arcade, casino, licence until 2031. About £9,000 a day, on a good day.',f:{biz:'lobster'}},
};
const PAYKEY='pk_live_7Qz9mthr40';/* the shops and the bank share this, to sign "yes, that was paid" */
/* ---- the three shops are one program with different paint, and different corners cut ---- */
const shopPy=(id,o)=>head('shop.db',o.secret)+`PAY_KEY = '${o.key||PAYKEY}'
SHOP = '${o.name}'

def cart():
    return session.get('basket', [])

@app.route('/')
def home():
    cat = request.args.get('c', '')
    con = db()
    if cat:
        rows = con.execute('SELECT * FROM products WHERE cat = ? ORDER BY price', (cat,)).fetchall()
    else:
        rows = con.execute('SELECT * FROM products ORDER BY rowid').fetchall()
    cats = [r['cat'] for r in con.execute('SELECT DISTINCT cat FROM products')]
    return render_template('home.html', rows=rows, cats=cats, cat=cat, n=len(cart()))

@app.route('/search')
def search():
    q = request.args.get('q', '')
${o.sqli?`    sql = "SELECT sku, name, price, pic, blurb FROM products WHERE name LIKE '%" + q + "%' ORDER BY price"
    rows = db().execute(sql).fetchall()`:`    rows = db().execute('SELECT sku, name, price, pic, blurb FROM products WHERE name LIKE ? ORDER BY price', ('%' + q + '%',)).fetchall()`}
    return render_template('search.html', rows=rows, q=q, n=len(cart()))

@app.route('/p/<sku>')
def product(sku):
    p = db().execute('SELECT * FROM products WHERE sku = ?', (sku,)).fetchone()
    if not p:
        abort(404)
    return render_template('product.html', p=p, n=len(cart()))

@app.route('/basket', methods=['GET', 'POST'])
def basket():
    b = cart()
    if request.method == 'POST':
        p = db().execute('SELECT * FROM products WHERE sku = ?', (request.form['sku'],)).fetchone()
        if not p:
            abort(404)
${o.tamper?`        # price comes with the form so offers show straight away
        price = float(request.form.get('price', p['price']))
        b.append({'sku': p['sku'], 'name': p['name'], 'price': price})`:`        b.append({'sku': p['sku'], 'name': p['name'], 'price': p['price']})`}
        session['basket'] = b
        return redirect('/basket')
    if request.args.get('drop'):
        i = int(request.args['drop'])
        session['basket'] = b[:i] + b[i + 1:]
        return redirect('/basket')
    return render_template('basket.html', b=b, total=sum(x['price'] for x in b), n=len(b))

@app.route('/checkout', methods=['POST'])
def checkout():
    b = cart()
    if not b:
        return redirect('/basket')
    ref = '${o.pre}' + str(random.randint(100000, 999999))
    con = db()
    con.execute('INSERT INTO orders(ref, name, ship, items, total, paid, sent, at) VALUES (?, ?, ?, ?, ?, 0, 0, ?)',
                (ref, request.form.get('name', ''), request.form.get('ship', 'home'), json.dumps([x['sku'] for x in b]), round(sum(x['price'] for x in b), 2), int(time.time())))
    con.commit()
    session['basket'] = []
    session['last'] = ref
    return redirect('/order/' + ref)

@app.route('/order/<ref>')
def order(ref):
    o = db().execute('SELECT * FROM orders WHERE ref = ?', (ref,)).fetchone()
    if not o:
        abort(404)
    names = [db().execute('SELECT name FROM products WHERE sku = ?', (s,)).fetchone()['name'] for s in json.loads(o['items'])]
    return render_template('order.html', o=o, names=names, shop='${id}', n=len(cart()))

@app.route('/api/paid', methods=['POST'])
def paid():
    ref = request.form['ref']
    amount = float(request.form['amount'])
${o.nosig?`    # TODO check the signature (ask the bank how)`:`    want = hmac.new(PAY_KEY.encode(), (ref + ':' + request.form['amount']).encode(), 'sha256').hexdigest()
    if not hmac.compare_digest(want, request.form.get('sig', '')):
        return 'bad signature', 403`}
    con = db()
    o = con.execute('SELECT * FROM orders WHERE ref = ?', (ref,)).fetchone()
    if not o or amount + 0.001 < o['total']:
        return 'no such order, or not enough', 400
    con.execute('UPDATE orders SET paid = 1 WHERE ref = ?', (ref,))
    con.commit()
    return 'ok'
`+run(5000);
const shopTpl=(css,nm,tag,foot,L)=>({'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>{% block t %}${nm}{% endblock %}</title><style>*{box-sizing:border-box}body{margin:0}a{color:inherit}img,svg{display:block;max-width:100%}button,input,select{font:inherit}${css}</style><header><a class=logo href="/">${tag}</a><form action=/search><input name=q placeholder="${L.search}" value="{{ request.args.get('q','') }}"></form><a class=bk href="/basket">${L.basket}{% if n %} ({{ n }}){% endif %}</a></header><main>{% block b %}{% endblock %}</main><footer>${foot}</footer></html>`,
'home.html':`{% extends "layout.html" %}{% block b %}<nav class=cats><a href="/" class="{{ '' if cat else 'on' }}">${L.all}</a>{% for c in cats %}<a href="/?c={{ c|urlencode }}" class="{{ 'on' if c==cat else '' }}">{{ c }}</a>{% endfor %}</nav><div class=grid>{% for p in rows %}<a class=card href="/p/{{ p.sku }}"><span class=pic>{{ p.pic|safe }}</span><b>{{ p.name }}</b><i>{{ p.blurb }}</i><em>{{ p.price|money }}{% if p.rent %}<small> or £{{ p.rent }} a week</small>{% endif %}</em></a>{% endfor %}</div>{% endblock %}`,
'search.html':`{% extends "layout.html" %}{% block b %}<h1>{{ rows|length }} for “{{ q }}”</h1><div class=grid>{% for p in rows %}<a class=card href="/p/{{ p.sku }}"><span class=pic>{{ p.pic|safe }}</span><b>{{ p.name }}</b><i>{{ p.blurb }}</i><em>{{ p.price|money if p.price is number else p.price }}</em></a>{% else %}<p>Nothing by that name.</p>{% endfor %}</div>{% endblock %}`,
'product.html':`{% extends "layout.html" %}{% block t %}{{ p.name }} | ${nm}{% endblock %}{% block b %}<div class=one><span class=pic>{{ p.pic|safe }}</span><div><h1>{{ p.name }}</h1><p>{{ p.blurb }}</p><p class=price>{{ p.price|money }}</p><form method=post action=/basket><input type=hidden name=sku value="{{ p.sku }}"><input type=hidden name=price value="{{ p.price }}"><button>${L.add}</button></form>{% if p.rent %}<form method=post action=/basket><input type=hidden name=sku value="{{ p.sku }}:rent"><button class=alt>Rent it: £{{ p.rent }} a week</button></form>{% endif %}<p class=sm>${L.note}</p></div></div>{% endblock %}`,
'basket.html':`{% extends "layout.html" %}{% block b %}<h1>${L.basket}</h1>{% if b %}<table>{% for x in b %}<tr><td>{{ x.name }}<td class=r>{{ x.price|money }}<td class=r><a href="/basket?drop={{ loop.index0 }}">Remove</a>{% endfor %}<tr class=tot><td>Total<td class=r>{{ total|money }}<td></table><form method=post action=/checkout class=co><label>Name<input name=name autocomplete=name></label><label>${L.ship}<select name=ship>${L.opts}</select></label><button>${L.go}</button></form>{% else %}<p>Nothing in it yet.</p>{% endif %}{% endblock %}`,
'order.html':`{% extends "layout.html" %}{% block b %}<h1>Order {{ o.ref }}</h1><ul>{% for x in names %}<li>{{ x }}</li>{% endfor %}</ul><p class=price>{{ o.total|money }}</p>{% if o.paid %}<p class=ok>Paid. ${L.done}</p>{% else %}<p>Waiting for payment.</p><a class=btn href="pay:{{ shop }}?ref={{ o.ref }}&amount={{ '%.2f'|format(o.total) }}">Pay with your bank</a>{% endif %}{% endblock %}`});
const prods=s=>Object.entries(GOODS).filter(([,g])=>(g.s||'volt')===s).flatMap(([k,g])=>[[k,g.n,g.c,g.p,pic(g.pic,150,g.col),g.d,g.rent||null]].concat(g.rent?[[k+':rent',g.n+' (first week)',"To rent",g.rent,pic(g.pic,150,g.col),g.d+' By the week, first week up front.',null]]:[]));
const shopDb=(s,custs)=>()=>mkdb({products:['sku TEXT PRIMARY KEY, name TEXT, cat TEXT, price REAL, pic TEXT, blurb TEXT, rent REAL',prods(s)],orders:['ref TEXT PRIMARY KEY, name TEXT, ship TEXT, items TEXT, total REAL, paid INT, sent INT, at INT',[]],customers:['id INTEGER PRIMARY KEY, name TEXT, email TEXT, pass TEXT, phone TEXT',custs]});
const phone=p=>'0'+(7700900000+(parseInt(CR.H('md5','ph'+p.id).slice(0,5),16)%999));
const custs=n=>FOLK.all.filter((p,i)=>(i*7+n)%3).map((p,i)=>[i+1,p.n,p.mail,CR.H('md5',p.pw),phone(p)]);
const SHIP='<option value=home>My home address</option><option value=locker>Parcel locker, Central Station</option><option value=shop>I will collect it</option>';
function shops(){
web('volt',{names:['volt.qtr','www.volt.qtr'],title:'Volt',desc:'Computers, graphics cards, radios, phones and small computers. High Street, open till eight.',kw:'laptop computer gpu graphics card antenna wifi badge usb phone shop electronics buy crumb',users:[['web','voltweb2023',{}],['devinder','Rovers1974',{groups:['sudo']}]],
 app:shopPy('volt',{secret:'volt-secret-2023',name:'Volt',pre:'V',sqli:1,tamper:1}),tpl:shopTpl(`body{background:#f7d417;color:#111;font:15px/1.45 "Arial Narrow",Arial,sans-serif}header{display:flex;gap:18px;align-items:center;padding:14px 26px;border-bottom:4px solid #111}.logo{font:900 40px/1 "Arial Black",Impact,sans-serif;letter-spacing:-3px;text-decoration:none}header form{flex:1}header input{width:100%;padding:9px 12px;border:3px solid #111;background:#fff}.bk{font-weight:700}main{padding:22px 26px 50px;max-width:1080px;margin:auto}.cats{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px}.cats a{padding:5px 11px;border:2px solid #111;text-decoration:none;font-weight:700}.cats .on{background:#111;color:#f7d417}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.card{background:#fffbe0;border:3px solid #111;padding:14px;text-decoration:none;display:flex;flex-direction:column;gap:5px}.card:hover{background:#fff}.card i{font-style:normal;flex:1}.card em{font:900 22px/1.1 Arial;font-style:normal}.card small{font:12px Arial}.pic{height:100px;display:grid;place-items:center}.one{display:grid;grid-template-columns:1fr 1.2fr;gap:30px;background:#fffbe0;border:3px solid #111;padding:26px}.one svg{width:260px}h1{font:900 34px/1.05 Arial;margin:0 0 12px}.price{font:900 34px Arial;margin:8px 0}button,.btn{background:#111;color:#f7d417;border:0;padding:12px 20px;font-weight:800;cursor:pointer;display:inline-block;text-decoration:none}.sm{font-size:13px}table{width:100%;border-collapse:collapse;background:#fffbe0}td{padding:10px 12px;border:2px solid #111}.r{text-align:right}.tot{font-weight:900}.co{display:grid;gap:10px;max-width:360px;margin-top:18px}.co label{display:grid;gap:3px;font-weight:700}.co input,.co select{padding:8px;border:2px solid #111}.ok{background:#111;color:#f7d417;padding:10px 14px;font-weight:800;display:inline-block}footer{padding:18px 26px;border-top:4px solid #111;font-size:13px}`,'Volt','VOLT','Volt, High Street. If it has a fuse, we have an opinion. Staff: the discount is not public.',{search:'Search parts',basket:'Basket',all:'Everything',add:'Put it in the basket',note:'Delivered in about two hours, or to a locker.',ship:'Send it to',opts:SHIP,go:'Order it',done:'It is on its way.'}),
 db:{'shop.db':shopDb('volt',custs(1))},
 setup(h,d){const w={u:33,g:33};h.put('/var/www/old/site-2023.zip',SH.enpk?SH.enpk('PK\x03\x04',[['app.py',h.text(d+'/app.py',{uid:0,gids:[]})],['notes.txt','Handover notes\n\n- search builds the SQL by hand, meant to fix\n- basket trusts the price in the form (see product.html). meant to fix\n- ssh login is web / voltweb2023, please change it when I go\n\nIt was nice working with you all. Mostly.\n']]):'');const c=h.raw('/etc/nginx/nginx.conf');c.c=c.c.replace('    location / {','    location /backup/ {\n        alias /var/www/old/;\n        autoindex on;\n    }\n    location / {')}});
web('keystone',{names:['keystone.qtr'],title:'Keystone Lettings',desc:'Flats, lofts, lock-ups and businesses, to rent or to buy, across the city.',kw:'flat home house rent buy property loft villa penthouse lock-up business letting agent',
 app:shopPy('keystone',{secret:'k3yst0ne_9f1b77',name:'Keystone',pre:'K'}).replace("@app.route('/api/paid'",`LETTER = '''<div class="letter"><p>Dear NAME,</p><p>Thank you for asking about {{ p.name }}. We would be glad to show you round at TIME. Please bring something with your name on it.</p><p>Prudence Vance<br>Keystone Lettings</p></div>'''

@app.route('/viewing/<sku>', methods=['GET', 'POST'])
def viewing(sku):
    p = db().execute('SELECT * FROM products WHERE sku = ?', (sku,)).fetchone()
    if not p:
        abort(404)
    out = ''
    if request.method == 'POST':
        text = LETTER.replace('NAME', request.form['name']).replace('TIME', request.form['when'])
        out = render_template_string(text, p=p)
        db().execute('INSERT INTO viewings(sku, name, at) VALUES (?, ?, ?)', (sku, request.form['name'][:80], request.form['when'][:40]))
    return render_template('viewing.html', p=p, out=out, n=len(cart()))

@app.route('/api/paid'`),tpl:{...shopTpl(`body{background:#f3f1ec;color:#1d2a24;font:16px/1.55 Georgia,"Times New Roman",serif}header{display:flex;gap:26px;align-items:center;padding:20px 44px;background:#17392c;color:#f3efe2}.logo{font:italic 27px Georgia,serif;text-decoration:none}header form{flex:1;text-align:right}header input{padding:7px 12px;border:1px solid #4e7566;background:#1f4a3a;color:#fff;width:230px}main{max-width:1040px;margin:auto;padding:34px 44px 60px}.cats{display:flex;gap:22px;border-bottom:1px solid #c5c0b0;margin-bottom:24px}.cats a{padding:0 0 9px;text-decoration:none}.cats .on{border-bottom:3px solid #b8863b}.grid{display:grid;grid-template-columns:1fr 1fr;gap:28px}.card{display:grid;grid-template-columns:150px 1fr;column-gap:18px;text-decoration:none;align-content:start}.card .pic{grid-row:1/4;background:#dfe5dc;height:118px;display:grid;place-items:center}.card b{font-size:19px}.card i{font-style:normal;font-size:14.5px;color:#4d5a53}.card em{font-style:normal;color:#8a5f1d;font-size:18px}.card small{font-size:14px}.one{display:grid;grid-template-columns:1fr 1fr;gap:40px}.one .pic{background:#dfe5dc;height:300px;display:grid;place-items:center}.one svg{width:280px}h1{font-weight:400;font-size:34px;margin:0 0 14px}.price{font-size:28px;color:#8a5f1d}button,.btn{background:#17392c;color:#fff;border:0;padding:11px 20px;cursor:pointer;display:inline-block;text-decoration:none;margin:0 0 8px}.alt{background:#b8863b}.sm{color:#6a746e;font-size:14px}table{width:100%;border-collapse:collapse}td{padding:11px 4px;border-bottom:1px solid #c5c0b0}.r{text-align:right}.tot{font-weight:700}.co{display:grid;gap:12px;max-width:380px;margin-top:22px}.co label{display:grid;gap:4px}.co input,.co select{padding:8px;border:1px solid #a9a591;background:#fff}.letter{background:#fff;padding:26px 30px;box-shadow:0 1px 5px #0003;margin-top:22px;max-width:560px}footer{padding:22px 44px;color:#6a746e;font-size:14px}`,'Keystone Lettings','Keystone Lettings','Keystone Lettings, High Street. Members of nothing in particular.',{search:'Street or area',basket:'Your offer',all:'All',add:'Make an offer at the asking price',note:'<a href="/viewing/{{ p.sku }}">Book a viewing</a>. Keys are handed over the moment the money lands.',ship:'Keys to',opts:'<option value=hand>Hand them to me</option>',go:'Send the offer',done:'The keys are yours.'}),'viewing.html':`{% extends "layout.html" %}{% block b %}<h1>See {{ p.name }}</h1><form method=post class=co><label>Your name<input name=name required></label><label>When<input name=when placeholder="Thursday, 3 pm" required></label><button>Write my letter</button></form>{{ out|safe }}{% endblock %}`},db:{'shop.db':()=>{const d=shopDb('keystone',[])();SQL.run(d,'CREATE TABLE viewings(id INTEGER PRIMARY KEY, sku TEXT, name TEXT, at TEXT)');return d}},users:[['prudence','duke1961',{groups:['sudo']}]]});
web('wheel',{names:['wheelhouse.qtr'],title:'Wheelhouse',desc:'New and used cars, vans, scooters and bicycles. Eastgate retail park.',kw:'car van scooter bicycle moped vehicle drive buy kestrel marlin dealer',
 app:shopPy('wheel',{secret:'wheels-on-fire',name:'Wheelhouse',pre:'W',nosig:1}),tpl:shopTpl(`body{background:#fff;color:#15181d;font:15px/1.5 Verdana,Geneva,sans-serif}header{display:flex;gap:20px;align-items:center;padding:0 30px;background:#c81e2b;color:#fff;height:66px}.logo{font:italic 900 28px "Trebuchet MS",sans-serif;text-decoration:none}header form{flex:1}header input{padding:8px 14px;border:0;width:260px;border-radius:20px}main{max-width:1100px;margin:auto;padding:28px 30px 60px}.cats{display:flex;gap:18px;margin-bottom:22px;font-weight:700}.cats a{text-decoration:none;color:#59606b}.cats .on{color:#c81e2b}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.card{text-decoration:none;border-bottom:4px solid #e6e8eb;padding-bottom:12px}.card:hover{border-color:#c81e2b}.card .pic{height:150px;display:grid;place-items:center;background:linear-gradient(#eef1f4,#d9dee4)}.card b{display:block;font-size:18px;margin-top:10px}.card i{font-style:normal;color:#59606b;font-size:13px;display:block;min-height:38px}.card em{font-style:normal;font-weight:700}.one{display:grid;grid-template-columns:1.3fr 1fr;gap:34px}.one .pic{background:linear-gradient(#eef1f4,#cfd5dc);height:320px;display:grid;place-items:center}.one svg{width:340px}h1{font:italic 900 34px "Trebuchet MS",sans-serif;margin:0 0 12px}.price{font-size:28px;font-weight:700}button,.btn{background:#c81e2b;color:#fff;border:0;padding:12px 22px;border-radius:24px;font-weight:700;cursor:pointer;display:inline-block;text-decoration:none}.sm{color:#59606b;font-size:13px}table{width:100%;border-collapse:collapse}td{padding:12px 6px;border-bottom:1px solid #dfe3e8}.r{text-align:right}.tot{font-weight:700}.co{display:grid;gap:12px;max-width:360px;margin-top:20px}.co label{display:grid;gap:4px}.co input,.co select{padding:9px;border:1px solid #b5bcc6;border-radius:4px}footer{padding:20px 30px;background:#15181d;color:#aab1bb;font-size:13px}`,'Wheelhouse','Wheelhouse','Wheelhouse, Eastgate. Part exchange welcome. Tyson the goose is not welcome.',{search:'Find a car',basket:'My order',all:'Everything',add:'Buy it',note:'Waiting for you in the yard, keys in, five minutes after we see the money.',ship:'Hand-over',opts:'<option value=shop>I will drive it away</option>',go:'Order it',done:'It is in the yard with your name on it.'}),db:{'shop.db':shopDb('wheel',custs(2))},users:[['sales','wheel3r',{}]]});
}
/* ---- the bank: careful people. The way in is not through the website ---- */
const bankCss=`*{box-sizing:border-box}body{margin:0;background:#e9f0f1;color:#0f2b33;font:15px/1.5 "Segoe UI",Tahoma,sans-serif}header{background:#0c3b47;color:#fff;padding:18px 40px;display:flex;align-items:center;gap:26px}header b{font:600 21px Georgia,serif;flex:1}header a{color:#bfe3e6}main{max-width:900px;margin:30px auto;padding:0 30px}.big{font:300 46px Georgia,serif;margin:0}.acc{background:#fff;padding:26px 30px;border-left:8px solid #16798a}table{width:100%;border-collapse:collapse;background:#fff;margin-top:22px}td,th{padding:10px 16px;border-bottom:1px solid #d5e1e3;text-align:left}.r{text-align:right;font-variant-numeric:tabular-nums}.in{color:#15734a}form.f{background:#fff;padding:24px 30px;display:grid;gap:12px;max-width:420px;margin-top:22px}label{display:grid;gap:4px}input{padding:9px;border:1px solid #9db7bc;font:inherit}button{background:#16798a;color:#fff;border:0;padding:11px;font:inherit;cursor:pointer}.err{background:#fbe3dd;color:#8a2b17;padding:10px 14px}.hero{background:#0c3b47;color:#fff;margin:0;max-width:none;padding:60px 40px}.hero h1{font:400 44px/1.1 Georgia,serif;max-width:620px;margin:0 0 14px}.sm{color:#55707a;font-size:13px}`;
function bank(){web('bank',{names:['harbourmutual.qtr','www.harbourmutual.qtr'],title:'Harbour Mutual',desc:'Current accounts, savings and business banking since 1871.',kw:'bank account money transfer statement balance savings login',org:'Harbour Mutual',rootpw:'7#hV-lantern-Quay',users:[],setup(h){h.nics=['bankcore'];h.put('/etc/hosts','127.0.0.1\tlocalhost\n127.0.1.1\tbank\n10.20.0.5\tcore.harbourmutual.qtr core\n')},
 app:`import requests
`+head('/srv/bank/cache.db','7d1f0a2c9be84bd1a6f3c0e95512ab77')+`CORE = 'http://core.harbourmutual.qtr:8080'
fails = {}

def core(path, **data):
    r = requests.post(CORE + path, data=data, headers={'X-Service': 'web-frontend-4411'}, timeout=5)
    return r.json()

@app.route('/')
def home():
    if session.get('num'):
        return redirect('/account')
    return render_template('home.html')

@app.route('/login', methods=['POST'])
def login():
    who = request.form.get('email', '').strip().lower()
    n, since = fails.get(who, (0, 0))
    if n >= 5 and time.time() - since < 3600:
        return render_template('home.html', err='Too many tries. This account is locked for an hour.'), 429
    a = core('/login', email=who, password=request.form.get('password', ''))
    if a.get('num'):
        fails.pop(who, None)
        session['num'] = a['num']
        return redirect('/account')
    fails[who] = (n + 1, time.time())
    return render_template('home.html', err='That email and password do not match.'), 401

@app.route('/logout')
def logout():
    session.clear()
    return redirect('/')

@app.route('/account')
def account():
    if not session.get('num'):
        return redirect('/')
    a = core('/account', num=session['num'])
    return render_template('account.html', a=a)

@app.route('/transfer', methods=['POST'])
def transfer():
    if not session.get('num'):
        return redirect('/')
    try:
        amount = round(float(request.form['amount']), 2)
    except ValueError:
        amount = 0
    if amount <= 0:
        return render_template('account.html', a=core('/account', num=session['num']), err='Enter an amount above zero.')
    r = core('/move', frm=session['num'], to=request.form['to'].strip(), amount=amount, ref=request.form.get('ref', '')[:40])
    if r.get('error'):
        return render_template('account.html', a=core('/account', num=session['num']), err=r['error'])
    return redirect('/account')

@app.route('/statement/<num>.csv')
def statement(num):
    if not session.get('num'):
        abort(401)
    a = core('/account', num=num)
    out = make_response('date,what,amount\\n' + ''.join('%s,%s,%.2f\\n' % (t['at'], t['ref'], t['amount']) for t in a.get('tx', [])))
    out.headers['Content-Type'] = 'text/csv'
    return out
`+run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Harbour Mutual</title><style>${bankCss}</style><header><b>Harbour Mutual</b>{% if session.num %}<a href="/account">Account</a><a href="/logout">Log out</a>{% endif %}</header>{% block b %}{% endblock %}</html>`,'home.html':`{% extends "layout.html" %}{% block b %}<div class=hero><h1>Money, kept somewhere sensible.</h1><p>Owned by the people who bank with us since 1871.</p></div><main><form class=f method=post action=/login>{% if err %}<div class=err>{{ err }}</div>{% endif %}<label>Email<input name=email autocomplete=username></label><label>Password<input name=password type=password autocomplete=current-password></label><button>Log in</button><span class=sm>We will never ring you to ask for this.</span></form></main>{% endblock %}`,'account.html':`{% extends "layout.html" %}{% block b %}<main><div class=acc><div>{{ a.name }}, account {{ a.num }}</div><p class=big>{{ a.balance|money }}</p><a href="/statement/{{ a.num }}.csv">Download statement</a></div>{% if err %}<div class=err>{{ err }}</div>{% endif %}<form class=f method=post action=/transfer><b>Send money</b><label>Account number<input name=to></label><label>Amount<input name=amount></label><label>Reference<input name=ref></label><button>Send it</button></form><table><tr><th>When<th>What<th class=r>Amount</tr>{% for t in a.tx %}<tr><td>{{ t.at }}<td>{{ t.ref }}<td class="r {{ 'in' if t.amount > 0 else '' }}">{{ t.amount|money }}</tr>{% endfor %}</table></main>{% endblock %}`},db:{'cache.db':()=>mkdb({x:['a TEXT',[]]})}});}
/* ---- PouchPay: a payments app by two people who had never made one ---- */
function pouch(){web('pouch',{names:['pouch.qtr'],title:'Pouch',desc:'Send money to friends in one tap. Pay later, laugh now.',kw:'pay money send app friends transfer wallet pouch',users:[['jules','pouchy-pouch',{groups:['sudo']}]],
 app:head('pouch.db','hop-hop-hop')+`LIMIT = 300

def me():
    if 'u' not in session:
        return None
    return db().execute('SELECT * FROM users WHERE handle = ?', (session['u'],)).fetchone()

@app.route('/')
def home():
    u = me()
    feed = db().execute('SELECT * FROM pays ORDER BY id DESC LIMIT 12').fetchall()
    return render_template('home.html', u=u, feed=feed, msg=request.args.get('msg'))

@app.route('/join', methods=['POST'])
def join():
    h = re.sub(r'[^a-z0-9_]', '', request.form['handle'].lower())[:16]
    con = db()
    row = con.execute('SELECT * FROM users WHERE handle = ?', (h,)).fetchone()
    pw = hashlib.md5(request.form['password'].encode()).hexdigest()
    if row and row['pass'] != pw:
        return redirect('/?msg=Wrong+password')
    if not row:
        con.execute('INSERT INTO users(handle, pass, balance, sent) VALUES (?, ?, 0, 0)', (h, pw))
        con.commit()
    session['u'] = h
    return redirect('/')

@app.route('/send', methods=['POST'])
def send():
    u = me()
    if not u:
        return redirect('/')
    try:
        amount = float(request.form['amount'])
    except ValueError:
        return redirect('/?msg=How+much?')
    con = db()
    to = con.execute('SELECT * FROM users WHERE handle = ?', (request.form['to'].lower().lstrip('@'),)).fetchone()
    if not to:
        return redirect('/?msg=Nobody+by+that+name')
    if amount > u['balance']:
        return redirect('/?msg=You+do+not+have+that+much')
    if u['sent'] + amount > LIMIT:
        return redirect('/?msg=Daily+limit+is+300')
    con.execute('UPDATE users SET balance = balance - ?, sent = sent + ? WHERE handle = ?', (amount, abs(amount), u['handle']))
    con.execute('UPDATE users SET balance = balance + ? WHERE handle = ?', (amount, to['handle']))
    con.execute('INSERT INTO pays(frm, dest, amount, note, at) VALUES (?, ?, ?, ?, ?)', (u['handle'], to['handle'], amount, request.form.get('note', '')[:60], int(time.time())))
    con.commit()
    return redirect('/?msg=Sent')

@app.route('/cashout', methods=['POST'])
def cashout():
    u = me()
    if not u or u['balance'] <= 0:
        return redirect('/?msg=Nothing+to+cash+out')
    con = db()
    con.execute('INSERT INTO cashouts(handle, account, amount, done) VALUES (?, ?, ?, 0)', (u['handle'], request.form['account'].strip(), u['balance']))
    con.execute('UPDATE users SET balance = 0 WHERE handle = ?', (u['handle'],))
    con.commit()
    return redirect('/?msg=On+its+way+to+your+bank')
`+run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Pouch</title><style>*{box-sizing:border-box}body{margin:0;background:#ffd9e6;color:#4b1236;font:16px/1.45 "Trebuchet MS",sans-serif}header{padding:22px 34px;display:flex;justify-content:space-between;align-items:center}header b{font-size:32px;letter-spacing:-1px}main{display:grid;grid-template-columns:1fr 1fr;gap:26px;padding:10px 34px 50px;max-width:980px;margin:auto}form,section{background:#fff;border-radius:26px;padding:24px;display:grid;gap:11px;align-content:start;margin-bottom:18px}input{border:2px solid #f0b2c9;border-radius:14px;padding:11px;font:inherit}button{background:#e0387a;color:#fff;border:0;border-radius:16px;padding:12px;font:700 16px "Trebuchet MS";cursor:pointer}.bal{font-size:46px;font-weight:700}.m{background:#4b1236;color:#ffd9e6;padding:10px 34px}li{padding:7px 0;border-bottom:1px solid #f7d3e0;list-style:none}ul{padding:0;margin:0}</style><header><b>pouch</b><span>{% if u %}@{{ u.handle }}{% endif %}</span></header>{% if msg %}<div class=m>{{ msg }}</div>{% endif %}<main><div>{% if u %}<section>In your pouch<span class=bal>{{ u.balance|money }}</span></section><form method=post action=/send><b>Send</b><input name=to placeholder="@who"><input name=amount placeholder="How much"><input name=note placeholder="What for"><button>Send it</button></form><form method=post action=/cashout><b>Cash out</b><input name=account placeholder="Harbour Mutual account number"><button>To my bank</button></form>{% else %}<form method=post action=/join><b>Join or log in</b><input name=handle placeholder="Handle" autocomplete=username><input name=password type=password placeholder="Password" autocomplete=current-password><button>Hop in</button></form>{% endif %}</div><section><b>Lately</b><ul>{% for p in feed %}<li>@{{ p.frm }} paid @{{ p.dest }} {{ p.amount|money }}<br><small>{{ p.note }}</small></li>{% endfor %}</ul></section></main></html>`},
 db:{'pouch.db':()=>{const L=FOLK.all.filter(p=>p.born>1978);const n=['pizza','rent!!','the thing','sorry','taxi','lobster fund','you know what for','climbing','cat food','gig tickets'];return mkdb({users:['handle TEXT PRIMARY KEY, pass TEXT, balance REAL, sent REAL',L.map((p,i)=>[p.h,CR.H('md5',p.pw),Math.round((20+(parseInt(CR.H('md5','po'+p.id).slice(0,4),16)%28000)/100)*100)/100,0])],pays:['id INTEGER PRIMARY KEY, frm TEXT, dest TEXT, amount REAL, note TEXT, at INT',n.map((t,i)=>[i+1,L[i%L.length].h,L[(i*5+3)%L.length].h,[12,340,8.5,20,14.2,5,60,9,17.4,44][i],t,1782000000+i*4000])],cashouts:['id INTEGER PRIMARY KEY, handle TEXT, account TEXT, amount REAL, done INT',[]]})}}})}
return{LIST,web,mkdb,head,run,pic,PIC,GOODS,PAYKEY,shops,bank,pouch,phone,CERT,Q,custs}})();
