/* ============ EVERYTHING ELSE WITH A NETWORK CABLE ============
   Offices, shops, homes and the machinery of the city. The city you walk around in reads its state from these
   computers: the traffic lights ask 'junctions', the big screens ask 'console', the street lamps ask 'lamps', the police
   work from 'cad' and the cameras record to 'argus'. Change the row and you change the street. */
(()=>{const S1=SITES,{web,mkdb,head,Q}=S1,P=TOWN.P;
const FP=S1.FP=s=>'FP-'+CR.H('md5','proof-'+s).slice(0,12);
const run0=(p,d)=>`
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=${p||80}${d?', debug=True':''})
`;
const at=(id,dx,dz,y)=>({reg:'city',x:P[id].x+(dx||0),z:P[id].z+(dz||0),y:y||1});
/* a gadget: one small web program on a private network */
const dev=(id,o)=>NET.add({id,lan:o.lan,oct:o.oct,names:o.names,host:o.host||id,org:o.org,pos:o.pos,cert:o.cert,gen:()=>HOST.linux({id,name:o.host||id,ver:o.ver||'BusyLinux 1.36',rootpw:o.rootpw===undefined?'admin':o.rootpw,users:o.users||[],ssh:o.ssh,hw:o.hw,kind:o.kind,setup(h){if(o.app)WEB.site(h,{dir:'/srv/'+(o.dir||'web'),name:'web',user:'root',files:{'app.py':o.app,...Object.fromEntries(Object.entries(o.tpl||{}).map(([k,v])=>['templates/'+k,v])),...o.static},db:Object.fromEntries(Object.entries(o.db||{}).map(([k,v])=>[k,typeof v==='function'?v():v])),desc:o.title||'web page'});if(o.nics)h.nics=o.nics;if(o.fw){h.fw.on=true;h.fw.def='deny';h.fw.rules=o.fw.map(p=>typeof p==='object'?p:{port:p,act:'allow'})}if(o.setup)o.setup(h)}})});S1.dev=dev;
/* ---- the box in every hallway ---- */
const HUBT={'hub.html':`<!doctype html><html lang=en><meta charset=utf-8><title>{{ name }}</title><style>*{box-sizing:border-box}body{margin:0;background:#eceff1;color:#263238;font:14px/1.5 Arial,Helvetica,sans-serif}header{background:#37474f;color:#fff;padding:13px 24px;display:flex;gap:18px}header b{flex:1}header a{color:#cfd8dc}main{max-width:720px;margin:20px auto;padding:0 18px}section{background:#fff;padding:16px 20px;margin-bottom:14px}h2{font-size:16px;margin:0 0 10px}input{padding:7px;border:1px solid #90a4ae;font:inherit;margin:0 8px 8px 0}button{padding:8px 14px;background:#37474f;color:#fff;border:0;cursor:pointer}td{padding:4px 14px 4px 0}pre{margin:0;font:13px "Courier New",monospace;white-space:pre-wrap}.e{color:#b71c1c}</style><header><b>{{ name }}</b>{% if session.ok %}<a href="/logout">Log out</a>{% endif %}</header><main>{% if not session.ok %}<section><h2>Log in to your hub</h2>{% if err %}<p class=e>{{ err }}</p>{% endif %}<form method=post action=/login><input name=username placeholder=Username><input name=password type=password placeholder=Password><button>Log in</button></form><p>The first password is on the sticker underneath.</p></section>{% else %}<section><h2>Wi-Fi</h2><form method=post action=/wifi><table><tr><td>Name<td>{{ ssid }}<tr><td>Password<td><input name=pw value="{{ pw }}"></table><button>Save</button></form></section><section><h2>On your network</h2><pre>{{ leases }}</pre></section><section><h2>Open to the outside</h2><pre>{{ fwd or 'nothing' }}</pre><form method=post action=/forward><input name=port placeholder="Outside port" size=9><input name=to placeholder="192.168.1.20:22" size=18><button>Open it</button></form></section><section><h2>Hub password</h2><form method=post action=/password><input name=new placeholder="New password"><button>Change</button></form></section>{% endif %}</main></html>`};
const HUBPY=nm=>`from flask import Flask, request, session, redirect, render_template
import re

app = Flask(__name__)
app.secret_key = open('/etc/machine-id').read().strip()

def rd(p):
    try:
        return open(p).read()
    except OSError:
        return ''

def wifi():
    c = rd('/etc/wifi.conf')
    g = lambda k: (re.search(k + r'=(.*)', c) or [0, ''])[1]
    return g('ssid'), g('wpa_passphrase')

@app.route('/')
def home():
    s, p = wifi()
    return render_template('hub.html', name='${nm}', ssid=s, pw=p or '(none: anyone can join)', leases='\\n'.join(l.split('DHCPACK(br0) ')[-1] for l in rd('/var/log/dhcp.log').splitlines()[-12:]) or 'nobody', fwd=rd('/etc/forwards'), err=request.args.get('err'))

@app.route('/login', methods=['POST'])
def login():
    u, _, p = rd('/etc/hub.conf').strip().partition(':')
    if request.form.get('username') == u and request.form.get('password') == p:
        session['ok'] = 1
        return redirect('/')
    return redirect('/?err=Wrong+username+or+password')

@app.route('/logout')
def logout():
    session.clear()
    return redirect('/')

@app.route('/wifi', methods=['POST'])
def setwifi():
    if session.get('ok'):
        s, p = wifi()
        open('/etc/wifi.conf', 'w').write('ssid=%s\\nwpa_passphrase=%s\\n' % (s, request.form['pw']))
    return redirect('/')

@app.route('/password', methods=['POST'])
def setpw():
    if session.get('ok') and request.form['new']:
        open('/etc/hub.conf', 'w').write('admin:' + request.form['new'] + '\\n')
    return redirect('/')

@app.route('/forward', methods=['POST'])
def forward():
    if session.get('ok') and re.match(r'^\\d+\\.\\d+\\.\\d+\\.\\d+:\\d+$', request.form['to']) and request.form['port'].isdigit():
        open('/etc/forwards', 'a').write(request.form['port'] + ' ' + request.form['to'] + '\\n')
    return redirect('/')
`+run0(80);
/* a private network with its router and its Wi-Fi */
const net=S1.net=(id,o)=>{const L=NET.lan({id,cidr:o.cidr||'192.168.1',gw:o.gw===null?null:id+'-rt',name:o.name,kind:o.kind||'office',pub:o.pub,isp:o.isp});if(o.ap&&o.ap.sec==='open')L.open=true;
 if(o.gw!==null)NET.add({id:id+'-rt',lan:id,oct:1,host:'router',org:o.name,gen:()=>HOST.linux({id:id+'-rt',name:'router',ver:'HubOS 3.1',rootpw:o.rootpw||CR.H('md5','rt'+id).slice(0,12),users:[],ssh:o.gwssh||false,setup(h){WEB.site(h,{dir:'/srv/hub',name:'hub',user:'root',files:{'app.py':HUBPY(o.hub||'HomeHub 4'),'templates/hub.html':HUBT['hub.html']}});h.put('/etc/hub.conf',(o.admin||'admin:admin')+'\n',{m:0o600});h.put('/etc/forwards',(o.fwd||[]).join('\n')+(o.fwd&&o.fwd.length?'\n':''));h.put('/etc/wifi.conf',o.ap?`ssid=${o.ap.ssid}\nwpa_passphrase=${o.ap.pw||''}\n`:'');h.put('/etc/machine-id',CR.H('md5','mid'+id)+'\n');h.put('/var/log/dhcp.log',(o.leases||[]).map(x=>`dnsmasq-dhcp: DHCPACK(br0) ${x}`).join('\n')+(o.leases?'\n':''));if(o.arpwatch)h.arpwatch=1}})});
 if(o.ap)NET.ap({ssid:o.ap.ssid,sec:o.ap.sec||'wpa2',lan:id,pos:o.ap.pos||o.pos,pw:o.ap.pw,pw0:o.ap.pw0,hidden:o.ap.hidden,clients:o.ap.clients||[0,1,2].map(i=>HOST.mac('cl'+id+i))});return L};
/* ---- a camera with a web page. What it sees is drawn by the 3D city (<img src="cam:ID">) ---- */
const CAMS=S1.CAMS=Object.create(null);
const cam=(id,o)=>{CAMS[id]={id,...o};if(o.lan&&o.lan!=='council')dev(id,{lan:o.lan,oct:o.oct,host:id,rootpw:o.rootpw||'peep1234',pos:{reg:'city',x:o.x,z:o.z,y:o.y},title:'Peep camera',app:head('/srv/web/x.db','peep')+`NAME = ${JSON.stringify(o.n)}

def conf():
    return dict(l.strip().split('=', 1) for l in open('/etc/peep.conf') if '=' in l)

@app.route('/', methods=['GET', 'POST'])
def home():
    c = conf()
    err = ''
    if request.method == 'POST':
        if request.form['username'] == c['user'] and request.form['password'] == c['pass']:
            session['ok'] = 1
        else:
            err = 'No.'
    return render_template('cam.html', name=NAME, c=c, err=err)

@app.route('/record', methods=['POST'])
def record():
    if not session.get('ok'):
        abort(403)
    c = conf()
    c['record'] = 'no' if c['record'] == 'yes' else 'yes'
    open('/etc/peep.conf', 'w').write(''.join('%s=%s\\n' % kv for kv in c.items()))
    return redirect('/')

@app.route('/api/frame')
def frame():
    if request.headers.get('X-Peep') != conf()['pass']:
        abort(403)
    return jsonify(cam='${id}', record=conf()['record'])
`+run0(80),tpl:{'cam.html':`<!doctype html><html lang=en><meta charset=utf-8><title>{{ name }}</title><style>body{margin:0;background:#101418;color:#d9e2ea;font:15px Arial,sans-serif;padding:22px}input{padding:8px;margin:0 8px 0 0;border:0}button{padding:8px 16px;border:0;background:#d9e2ea;cursor:pointer}img{width:100%;max-width:760px;display:block;margin:14px 0;background:#000;aspect-ratio:16/9}</style><b>{{ name }}</b>{% if session.ok %}<img src="cam:${id}" alt="live picture"><form method=post action=/record>{{ 'Recording' if c.record == 'yes' else 'Not recording' }} <button>{{ 'Stop recording' if c.record == 'yes' else 'Record again' }}</button></form>{% else %}<p>{{ err }}</p><form method=post><input name=username placeholder=user><input name=password type=password placeholder=password><button>Watch</button></form>{% endif %}</html>`},setup(h){h.put('/etc/peep.conf',`user=${o.user||'admin'}\npass=${o.pass||'peep'}\nrecord=yes\n`,{m:0o600})}})};
S1.camOn=id=>{const c=CAMS[id];if(!c)return false;if(c.lan==='council'){const h=NET.H('argus');if(!h||h.down||h.svc('web').st!=='active')return false;const r=SQL.run(h.raw('/srv/web/argus.db').c.db,'SELECT live FROM cams WHERE id = ?',[id]).rows[0];return!!(r&&r[0])}const h=NET.H(id);return!!h&&!h.down&&/record=yes/.test(String((h.raw('/etc/peep.conf')||{}).c||''))};
/* the sort of person who lives here, on their own network */
const pick=(p,L)=>L[(p.i*7+3)%L.length];
const home=p=>{const id='h-'+p.id,old=p.born<1975||p.id==='jo'||p.id==='tom'||p.id==='hal',sharp=['mags','vic2','win'].includes(p.id);const c='192.168.'+(1+p.i%9*10);
 net(id,{name:p.last+' home',kind:'home',cidr:c,ap:{ssid:sharp?'':pick(p,['HomeHub-','SKYE','Linkup-','HomeHub-'])+(sharp?'':CR.H('md5',p.id).slice(0,4).toUpperCase()),hidden:sharp,pw:p.wifi,pos:{reg:'city',x:p.hx,z:p.hz,y:4}},admin:old?'admin:admin':'admin:'+(sharp?CR.H('md5','x'+p.id):p.pw),leases:[`${c}.20 ${HOST.mac('lt-'+p.id)} ${p.first.toLowerCase()}s-laptop`,`${c}.31 ${HOST.mac('ph-'+p.id)} ${p.first.toLowerCase()}s-phone`]});
 if(sharp)NET.aps[NET.aps.length-1].ssid='vane-'+p.id;
 NET.add({id:'lt-'+p.id,lan:id,oct:20,host:p.first.toLowerCase()+'s-laptop',org:p.last+' home',pos:{reg:'city',x:p.hx,z:p.hz,y:4},gen:()=>HOST.linux({id:'lt-'+p.id,name:p.first.toLowerCase()+'s-laptop',kind:'laptop',rootpw:sharp?null:p.pw,users:[[p.first.toLowerCase(),p.pw,{groups:['sudo']}]],ssh:['cal','raf','dev','win','ollie','hal','gil','sav','hob'].includes(p.id)?undefined:false,hw:{cpu:4,ghz:2.4,wifi:1,bt:1},setup(h){const u=p.first.toLowerCase(),H='/home/'+u,U=h.user(u),o={u:U.uid,g:U.gid};const put=(f,t,m)=>{const d=f.split('/').slice(0,-1).join('/');if(d)h.put(H+'/'+d,null,o);h.put(H+'/'+f,t,{...o,m:m||0o644})};
  put('Documents/passwords.txt',sharp?'You were hoping.\n':`perch: ${p.h} / ${p.pw}\nbank: ${p.mail} / ${p.pw}${old?'\nhub: admin / admin (do not change, last time nothing worked for a week)':''}\nwifi: ${p.wifi}\n${p.org?`work: ${p.mail.split('@')[0]} / ${p.id==='ollie'?'Clint2024!6':p.pw}\n`:''}`,0o600);
  put('.config/browser/logins.json',JSON.stringify(sharp?[]:[{site:'perch.qtr',user:p.h,pass:p.pw},{site:'harbourmutual.qtr',user:p.mail,pass:p.pw},{site:'pouch.qtr',user:p.h,pass:p.pw}],null,1),0o600);
  put('.config/mail/account',JSON.stringify({addr:p.mail,name:p.n}),0o600);put('Documents/diary.txt',DIARY[p.id]||`${p.bio}\n`);put('Pictures/'+(p.thing.split(' ')[0].toLowerCase().replace(/[^a-z]/g,'')||'photo')+'.jpg',SH.jpg?SH.jpg({Make:'Pebble','Camera Model Name':'Pebble 6','Create Date':'2026:06:1'+(p.i%9)+' 18:2'+(p.i%9)+':04','GPS Position':`${(-p.hz/1e5+51.5).toFixed(5)}, ${(p.hx/1e5-.12).toFixed(5)}`,Artist:p.n,'Image Description':p.thing}):'');
  const w=WALL[p.id];if(w)put('wallet.json',JSON.stringify({coin:'QRK',addr:S1.waddr(w[0]),words:w[0],balance:w[1]},null,1),0o600);const x=FILES[p.id];if(x)for(const f in x)put(f,x[f]);
  if(p.id==='mags'){h.fw.on=true;h.fw.def='deny'}}})})};
const DIARY={dev:'June\n\nWeb person gone. Asked what "backup" means and whether it should be on the website. Nobody knew.\n',cal:'things to do before results\n- stop thinking about results\n- email prof ashe re: ONE MARK\n- fix set for thursday\n- do NOT message nightjar about the grade thing (messaged nightjar about the grade thing)\n',gil:'14 June. H. asking about Harrow again. Told her it is above her grade.\n19 June. The Ledger rang. How do they have this number.\n20 June. Move the Astrea Marine papers off the office server. Tonight.\n21 June. Did not move them. Regatta.\n',sav:'Kestrel: 48 grand. Worth it.\nThe app opens it, the app starts it. If I lose the phone I walk home.\nPIN for the app is the PIN for everything. 8989.\n',dot:'Gerald and I had a lovely chat with the bank man. He has asked for the little numbers on the back this time.\nGerald did not like his voice.\n',ollie:'Case system password: Clint2024!6 (the 6 is because it is June. clever)\nMags says I should not write it down. This is typed.\n',jo:'till login is on the yellow note on terminal 1. teller1 / Tuesday22. they never change it because then we would have to change the note\n',lenny:'Claudine up 40% on the week.\nThat kid with the notebook is back at the slots. Writing down the TIME of each spin. Weirdo.\n',augie:'Rounds: 22:00, 00:00, 02:00, 04:00. Tea at 02:30.\nAlarm panel code is still 1-2-3-4, installer said change it, installer then went bankrupt.\n',hal:'Harrow claim: paid three times. Same broker, same boat company. I raised it. I was told it was above my grade.\nI kept copies. S:/claims/harrow. If they delete it I still have the numbers.\n',vic2:'No.\n',raf:'junction controller key is in the readme. was in the readme. took it out of the readme. it is definitely gone\n',augustin:''};
const WALL={sav:['kestrel paint villa grease mirror ladder yacht onion tuxedo gravel lemon ninety',61.4],lenny:['claw butter tank claw butter tank wheel seven bar cherry bell seven',18.2],cal:['pizza noodle bass drop pizza noodle ramen exam panic sleep never again',1.05],gil:['astrea harrow marine regatta spinnaker halyard compass brandy ledger silence partner tide',212.7],hob:['marlin gasket chrome piston velvet dashboard sunday polish wrench radio rust mercy',7.3]};S1.WALL=WALL;WALL.old=['gerald millet mirror bell swing cuttlebone sunday kettle window whistle yellow goodnight',34.2];S1.OLDPIC='My nephew bought me some Quarks in 2019 and said Auntie, hide the words\nwhere only you would look. So here they are, in Gerald.\n\n'+WALL.old[0]+'\n\nIt is for his old age. If I have forgotten, and you are reading this and\nyou are not me: I am at 15 Viaduct Street, and the kettle is on.\n\nD. Penn\n';S1.waddr=w=>'qk1'+CR.H('sha256',String(w).trim().toLowerCase().split(/\s+/).join(' ')).slice(0,30);
const FILES={gil:{'Documents/astrea-marine-ltd.txt':'ASTREA MARINE LTD\nDirector: G. Thorne (nominee: S. Lang)\n\nReceived from Brindle & Co Insurance, claim ref HARROW:\n  03 March   £48,200\n  11 April   £48,200\n  02 June    £48,200\n\nSame claim. Same boat. The boat does not exist.\n'},cal:{'uni/notes.md':'# distributed systems\n\n- the coursework download page is ?file=\n- it does not check what the file IS\n- did not touch it. telling nobody. told lucy. told the whole pub\n'},raf:{'work/junctions.txt':'jx controller 10.40.2.10, port 80\nargus 10.40.2.11 (cameras). login argus / argus, yes really\nkey: see git history lol\n'},nadia:{'work/handheld.txt':'handheld login for the depot scanners: depot / northgate\n'},mei:{'work/lockers.txt':'locker controller 192.168.30.12. no login. "it is only lockers" - installer\n'}};
/* ==== the whole city ==== */
S1.targets=()=>{for(const p of FOLK.all)home(p);
/* ---- Proof: the first one everybody breaks ---- */
net('proof',{name:'Proof bakery',cidr:'192.168.4',ap:{ssid:'Proof Guest',sec:'open',pos:at('proof')},admin:'admin:admin',fwd:['80 192.168.4.10:80','443 192.168.4.10:443','22 192.168.4.10:22']});
web('orderproof',{lan:'proof',oct:10,dir:'proof',names:['order.proof.qtr','proof.qtr'],host:'proof-orders',title:'Proof',desc:'Bread, cakes and coffee on Linden Street. Order the night before, collect warm.',kw:'bakery bread croissant cake sourdough order linden street',org:'Proof bakery',users:[['nephew','minecraft1',{groups:['sudo']}]],pos:at('proof'),
 app:head('bakery.db','crust')+`@app.route('/')
def index():
    rows = db().execute('SELECT * FROM products ORDER BY id').fetchall()
    return render_template('index.html', products=rows, user=session.get('user'), said=request.args.get('said'))

@app.route('/login', methods=['GET', 'POST'])
def login():
    error = None
    if request.method == 'POST':
        u = request.form['username']
        p = request.form['password']
        q = f"SELECT * FROM users WHERE name = '{u}' AND password = '{p}'"
        row = db().execute(q).fetchone()
        if row:
            session['user'] = row['name']
            session['staff'] = row['staff']
            return redirect('/admin' if row['staff'] else '/')
        error = 'Wrong username or password.'
    return render_template('login.html', error=error)

@app.route('/order', methods=['POST'])
def order():
    con = db()
    con.execute('INSERT INTO orders(who, what, day) VALUES (?, ?, ?)', (request.form.get('who', '')[:40], request.form.get('what', '')[:40], request.form.get('day', '')[:20]))
    con.commit()
    return redirect('/?said=Ordered.+See+you+in+the+morning.')

@app.route('/admin')
def admin():
    if not session.get('staff'):
        return redirect('/login')
    return render_template('admin.html', orders=db().execute('SELECT * FROM orders ORDER BY id DESC').fetchall(), note=db().execute('SELECT text FROM notes').fetchone()['text'])
`+S1.run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Proof</title><style>*{box-sizing:border-box}body{margin:0;background:#c9743e;color:#2f170a;font:18px/1.5 "Hoefler Text","Baskerville Old Face",Garamond,serif}.top{padding:44px 44px 26px}.top a{color:inherit;text-decoration:none}h1{font:italic 78px/1 "Hoefler Text",Garamond,serif;margin:0;color:#ffeccd}main{background:#ffeccd;margin:0 44px 44px;padding:32px 36px}ul{list-style:none;padding:0;columns:2;column-gap:44px}li{display:flex;justify-content:space-between;border-bottom:2px dotted #c9743e;padding:8px 0;break-inside:avoid}input,select{padding:10px;font:inherit;border:2px solid #c9743e;background:#fff8ea}button{padding:11px 22px;font:inherit;background:#2f170a;color:#ffeccd;border:0;cursor:pointer}.err{background:#2f170a;color:#ffeccd;padding:9px 14px}table{width:100%;border-collapse:collapse}td{border-bottom:1px solid #c9743e;padding:7px}form{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}</style><div class=top><a href="/"><h1>Proof</h1></a>Linden Street. Up since four.</div><main>{% block b %}{% endblock %}</main></html>`,'index.html':`{% extends "layout.html" %}{% block b %}{% if said %}<p class=err>{{ said }}</p>{% endif %}<ul>{% for p in products %}<li><span>{{ p.name }}</span><span>{{ p.price|money }}</span></li>{% endfor %}</ul><form method=post action=/order><input name=who placeholder="Your name"><select name=what>{% for p in products %}<option>{{ p.name }}</option>{% endfor %}</select><select name=day><option>Tomorrow</option><option>The day after</option></select><button>Keep one for me</button></form><p><a href="/login">Staff</a></p>{% endblock %}`,'login.html':`{% extends "layout.html" %}{% block b %}{% if error %}<p class=err>{{ error }}</p>{% endif %}<form method=post><input name=username placeholder=Username><input name=password type=password placeholder=Password><button>Log in</button></form>{% endblock %}`,'admin.html':`{% extends "layout.html" %}{% block b %}<h2>Orders</h2><table>{% for o in orders %}<tr><td>{{ o.who }}<td>{{ o.what }}<td>{{ o.day }}</tr>{% endfor %}</table><p>{{ note }}</p>{% endblock %}`},
 db:{'bakery.db':()=>mkdb({users:['id INTEGER PRIMARY KEY, name TEXT, password TEXT, staff INT',[[1,'admin','Sourd0ugh!',1],[2,'ellie','b4ke-at-four',1],[3,'tom','bramble88',1]]],products:['id INTEGER PRIMARY KEY, name TEXT, price REAL',[[1,'Sourdough',4.5],[2,'Croissant',2.4],[3,'Cinnamon bun',3],[4,'Rye with seeds',4.8],[5,'Lemon cake, a slice',3.2],[6,'Cheese twist',2.8],[7,'Coffee',2.6],[8,'A whole cake with a name on it',24]]],orders:['id INTEGER PRIMARY KEY, who TEXT, what TEXT, day TEXT',[[1,'Dorothy P','Rye with seeds','Tomorrow'],[2,'Constabulary (12)','Cinnamon bun','Tomorrow'],[3,'Gerald','(a budgie) Rye with seeds','Tomorrow']]],notes:['text TEXT',[['Note to self: ask nephew what this means: '+FP('proof')]]]})}});
/* ---- cafés and the pub ---- */
net('cafe',{name:'Tern Coffee',cidr:'192.168.12',ap:{ssid:'Tern Coffee',sec:'open',pos:at('cafe')},admin:'admin:admin'});
net('packet',{name:'The Packet Inn',cidr:'192.168.77',ap:{ssid:'Packet Inn',pw:'penguin1',pos:at('packet')},admin:'admin:quizmaster77'});
dev('jukebox',{lan:'packet',oct:30,host:'jukebox',pos:at('packet'),title:'Jukebox',app:head('/srv/web/juke.db','b-side')+`@app.route('/')
def home():
    return render_template('juke.html', rows=db().execute('SELECT * FROM songs').fetchall(), on=db().execute('SELECT song FROM playing').fetchone()['song'])

@app.route('/play', methods=['POST'])
def play():
    con = db()
    con.execute('UPDATE playing SET song = ?', (int(request.form['id']),))
    con.commit()
    return redirect('/')
`+run0(80),tpl:{'juke.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Jukebox</title><style>body{margin:0;background:#3a0d18;color:#ffd9a0;font:20px/1.5 "Cooper Black",Georgia,serif;padding:30px}button{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:#5a1526;border:0;padding:12px 18px;margin:6px 0;cursor:pointer}.on{background:#ffd9a0;color:#3a0d18}</style><h1>The Packet Inn jukebox</h1><form method=post action=/play>{% for s in rows %}<button name=id value="{{ s.id }}" class="{{ 'on' if s.id == on }}">{{ s.name }}</button>{% endfor %}</form></html>`},db:{'juke.db':()=>mkdb({songs:['id INTEGER PRIMARY KEY, name TEXT',[[1,'Lacewing'],[2,'Something slow'],[3,'Thursday set (DJ Cal)'],[4,'The Lobster Stomp'],[5,'Nothing. Silence. Please']]],playing:['song INT',[[2]]]})}});
/* ---- shops ---- */
net('voltnet',{name:'Volt',cidr:'192.168.21',ap:{ssid:'VOLT-STAFF',pw:'Rovers1974',pos:at('volt')},admin:'admin:Rovers1974'});cam('cam-volt',{lan:'voltnet',oct:40,n:'Volt, shop floor',x:-141,z:-141,y:3.1,yaw:Math.PI,pit:-.35,pass:'peep'});
net('capsnet',{name:'Caps Lock',cidr:'192.168.8',kind:'netcafe',ap:{ssid:'CapsLock_Guest',pw:'capslockcapslock',pos:at('caps')},admin:'admin:RIN-was-here-4'});cam('cam-caps',{lan:'capsnet',oct:40,n:'Caps Lock, door',x:-114.5,z:-137.4,y:3,yaw:0,pit:-.4,pass:'peep'});
for(let i=1;i<=4;i++)NET.add({id:'caps'+i,lan:'capsnet',oct:10+i,host:'caps-0'+i,org:'Caps Lock',pos:at('caps'),gen:()=>HOST.linux({id:'caps'+i,name:'caps-0'+i,kind:'desk',rootpw:'fridge-magnet-9',users:[['guest','guest',{}]],ssh:false,hw:{cpu:4,ghz:2.8,wifi:0},setup(h){h.put('/home/guest/README.txt','Three pounds an hour. Files are wiped when you log out.\nThe camera over the door is real. The one over the kettle is a sticker.\n',{u:1000,g:1000})}})});
net('keynet',{name:'Keystone Lettings',cidr:'192.168.33',ap:{ssid:'Keystone',pw:'duke1961',pos:at('keystone')},admin:'admin:admin'});dev('key-pc',{lan:'keynet',oct:20,host:'front-desk',ver:'Ubuntu 22.04',rootpw:null,users:[['prudence','duke1961',{groups:['sudo']}]],pos:at('keystone'),setup(h){h.put('/home/prudence/doorcodes.csv','place,code\nAlder Point (street door),5937\nExchange Heights (service door),2604\nSailmaker\'s Yard,1815\nFoundry Road lock-ups,0909\nRidge House gate,7722\n',{u:1000,g:1000,m:0o640})}});
net('garnet',{name:'Hob\'s Garage',cidr:'192.168.55',ap:{ssid:'hobs',pw:'marlin74',pos:at('garage')},admin:'admin:admin'});
/* ---- Ironworks: one number different and you are someone else ---- */
net('gymnet',{name:'Ironworks',cidr:'192.168.30',ap:{ssid:'Ironworks Members',pw:'liftheavy',pos:at('gym')},admin:'admin:admin',fwd:['80 192.168.30.10:80','443 192.168.30.10:443']});
web('gym',{lan:'gymnet',oct:10,names:['app.ironworks.qtr','ironworks.qtr'],host:'ironworks-app',title:'Ironworks',desc:'Gym on the High Street. Members can see their visits and lockers in the app.',kw:'gym fitness weights member locker class',org:'Ironworks',pos:at('gym'),
 app:head('gym.db','reps')+`@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        con = db()
        n = con.execute('SELECT MAX(id) AS m FROM members').fetchone()['m'] + 1
        con.execute("INSERT INTO members(id, name, phone, locker, note, visits) VALUES (?, ?, '', NULL, 'Trial', '[]')", (n, request.form['name'][:40]))
        con.commit()
        session['id'] = n
        return redirect('/')
    return render_template('home.html', id=session.get('id'))

@app.route('/api/member/<int:i>')
def member(i):
    if not session.get('id'):
        abort(401)
    m = db().execute('SELECT * FROM members WHERE id = ?', (i,)).fetchone()
    if not m:
        abort(404)
    return jsonify(id=m['id'], name=m['name'], phone=m['phone'], locker=m['locker'], note=m['note'], visits=json.loads(m['visits']))
`+S1.run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Ironworks</title><style>*{box-sizing:border-box}body{margin:0;background:#22282b;color:#f1f1ec;font:17px/1.45 Impact,"Arial Narrow",sans-serif;letter-spacing:.3px}main{max-width:640px;margin:auto;padding:46px 30px}h1{font-size:84px;line-height:.9;margin:0 0 22px;color:#ff6a3a}form,pre{background:#2f373b;padding:22px}input{width:100%;padding:12px;border:0;font:18px Arial}button{margin-top:10px;width:100%;padding:13px;border:0;background:#ff6a3a;color:#22282b;font:22px Impact;cursor:pointer}pre{font:15px/1.6 "Courier New",monospace;white-space:pre-wrap;letter-spacing:0}</style><main><h1>Pick it up. Put it down.</h1>{% if id %}<p>You are member {{ id }}. Your card:</p><pre id=o>...</pre><script>fetch('/api/member/{{ id }}').then(r=>r.json()).then(j=>{document.getElementById('o').textContent=JSON.stringify(j,null,2)})</script>{% else %}<form method=post><input name=name placeholder="Your name" required><button>Start a free trial</button></form>{% endif %}</main></html>`},
 db:{'gym.db':()=>{const M=FOLK.all.filter((p,i)=>i%2===0||['mei','gil','sav','jo'].includes(p.id));return mkdb({members:['id INTEGER PRIMARY KEY, name TEXT, phone TEXT, locker INT, note TEXT, visits TEXT',[[1001,'(private)','',1,FP('ironworks'),'[]']].concat(M.map((p,i)=>[1002+i,p.n,S1.phone(p),i%3?null:10+i,'',JSON.stringify([p.out[0],p.out[0]+1,p.out[1]].map((x,k)=>`${['Mon','Wed','Fri'][k]} ${String((x+k*2)%24).padStart(2,'0')}:15`))]))]})}}});
dev('lockers',{lan:'gymnet',oct:12,host:'lockers',pos:at('gym'),title:'Locker controller',app:head('/srv/web/l.db','clunk')+`@app.route('/')
def home():
    return jsonify([dict(id=r['id'], open=r['open']) for r in db().execute('SELECT * FROM lockers').fetchall()])

@app.route('/open/<int:i>', methods=['POST'])
def openit(i):
    con = db()
    con.execute('UPDATE lockers SET open = 1 WHERE id = ?', (i,))
    con.commit()
    return 'clunk'
`+run0(80),db:{'l.db':()=>mkdb({lockers:['id INTEGER PRIMARY KEY, open INT',Array.from({length:24},(_,i)=>[i+1,0])]})}});
/* ---- the university: ?file= ---- */
net('uninet',{name:'Quarter University',cidr:'10.77.0',ap:{ssid:'QU-Student',pw:'turing1912',pos:at('uni')},admin:'admin:n0-student-may-pass',fwd:['80 10.77.0.10:80','443 10.77.0.10:443'],kind:'uni'});
web('unip',{lan:'uninet',oct:10,names:['portal.uni.qtr','uni.qtr'],host:'portal',title:'Quarter University',desc:'Student portal: coursework, grades, timetable.',kw:'university student grades coursework degree portal turing',org:'Quarter University',pos:at('uni'),users:[['ashe','P=NP?maybe1955',{groups:['sudo']}],['registry','marks-and-spencer',{}]],
 app:head('/srv/unip/uni.db','lecture-theatre-3')+`ADMIN_TOKEN = open('/srv/unip/private/registry.token').read().strip()

@app.route('/')
def home():
    return render_template('home.html', files=['handbook.txt', 'distributed-systems.txt', 'exam-dates.txt'])

@app.route('/coursework')
def coursework():
    name = request.args.get('file', '')
    try:
        text = open('/srv/unip/files/' + name).read()
    except OSError as e:
        return render_template('file.html', name=name, text=str(e)), 404
    return render_template('file.html', name=name, text=text)

@app.route('/grades', methods=['GET', 'POST'])
def grades():
    row = None
    if request.method == 'POST':
        row = db().execute('SELECT * FROM grades WHERE num = ? AND born = ?', (request.form['num'], request.form['born'])).fetchone()
    return render_template('grades.html', row=row, asked=request.method == 'POST')

@app.route('/registry/set', methods=['POST'])
def setgrade():
    if request.headers.get('X-Token') != ADMIN_TOKEN:
        abort(403)
    con = db()
    con.execute('UPDATE grades SET mark = ? WHERE num = ?', (int(request.form['mark']), request.form['num']))
    con.execute('INSERT INTO audit(num, mark, at, ip) VALUES (?, ?, ?, ?)', (request.form['num'], int(request.form['mark']), int(time.time()), request.remote_addr))
    con.commit()
    return 'ok'
`+S1.run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Quarter University</title><style>*{box-sizing:border-box}body{margin:0;background:#f7f8fb;color:#1a2242;font:16px/1.55 Cambria,Georgia,serif}header{background:#1a2242;color:#f3d27a;padding:20px 40px;font-size:24px}header a{color:inherit;text-decoration:none}main{max-width:780px;padding:26px 40px 60px}a{color:#234fb0}input{padding:9px;font:inherit;border:1px solid #98a2c4;margin-right:8px}button{padding:10px 18px;background:#1a2242;color:#f3d27a;border:0;font:inherit;cursor:pointer}pre{background:#fff;border-left:5px solid #f3d27a;padding:16px 20px;font:14px/1.55 "Courier New",monospace;white-space:pre-wrap}.m{font-size:54px;margin:0}</style><header><a href="/">Quarter University</a></header><main>{% block b %}{% endblock %}</main></html>`,'home.html':`{% extends "layout.html" %}{% block b %}<h1>Student portal</h1><p><a href="/grades">See your mark</a></p><h2>Coursework</h2><ul>{% for f in files %}<li><a href="/coursework?file={{ f }}">{{ f }}</a></li>{% endfor %}</ul>{% endblock %}`,'file.html':`{% extends "layout.html" %}{% block b %}<h1>{{ name }}</h1><pre>{{ text }}</pre>{% endblock %}`,'grades.html':`{% extends "layout.html" %}{% block b %}<h1>Your mark</h1><form method=post><input name=num placeholder="Student number"><input name=born placeholder="Year of birth"><button>Look</button></form>{% if row %}<h2>{{ row.name }}, {{ row.course }}</h2><p class=m>{{ row.mark }}</p><p>{{ 'A pass is 40.' if row.mark >= 40 else 'A pass is 40. Speak to your tutor.' }}</p>{% elif asked %}<p>No match.</p>{% endif %}{% endblock %}`},
 static:{'files/handbook.txt':'Welcome to Turing House.\n\nDoors open at eight. The coffee machine on floor two remembers what you did.\nStudent numbers are QU followed by four digits. They are on your card, and on everyone else\'s.\n','files/distributed-systems.txt':'DISTRIBUTED SYSTEMS, coursework 2\n\nA distributed system is one where a computer you have never heard of can stop you handing in your coursework.\nDiscuss.\n','files/exam-dates.txt':'All of them have been.\nMarks: 24 June.\n','private/registry.token':'reg_'+CR.H('md5','reg').slice(0,20)+'\n','private/proof.txt':FP('uni')+'\n'},
 db:{'uni.db':()=>mkdb({grades:['num TEXT PRIMARY KEY, name TEXT, born INT, course TEXT, mark INT',[['QU2041','Callum Strand',2004,'Distributed systems',39],['QU2042','Lucy Marr',2005,'Distributed systems',71],['QU2043','Idris Vane',2003,'Distributed systems',58],['QU2044','Bo Tran',2004,'Distributed systems',44],['QU2045','Freya Holt',2004,'Distributed systems',66]]],audit:['num TEXT, mark INT, at INT, ip TEXT',[]]})}});
/* ---- Northgate: the parcels ---- */
net('northnet',{name:'Northgate Logistics',cidr:'10.33.0',ap:{ssid:'NORTHGATE-SCAN',pw:'northgate',pos:at('north')},admin:'admin:biscuit90',fwd:['80 10.33.0.10:80','443 10.33.0.10:443'],kind:'office'});
web('northweb',{lan:'northnet',oct:10,names:['track.northgate.qtr','northgate.qtr'],host:'track',title:'Northgate Logistics',desc:'Track a parcel anywhere in the city.',kw:'parcel track delivery courier depot logistics',org:'Northgate Logistics',pos:at('north'),users:[['nadia','biscuit90',{groups:['sudo']}]],
 app:head('north.db','signed-for')+`HANDHELD = 'depot:northgate'

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/track')
def track():
    r = db().execute('SELECT * FROM parcels WHERE num = ?', (request.args.get('num', '').strip().upper(),)).fetchone()
    return render_template('track.html', r=r)

@app.route('/static/handheld.js')
def js():
    return ("// for the depot scanners. do not ship this to the public site\\nconst API='/api/parcel/';\\nconst AUTH='Basic '+btoa('" + HANDHELD.split(':')[0] + ":'+localStorage.pw);\\n", 200, {'Content-Type': 'text/javascript'})

def scanner():
    import base64
    a = request.headers.get('Authorization', '')
    return a.startswith('Basic ') and base64.b64decode(a[6:]).decode() == HANDHELD

@app.route('/api/parcel/<num>', methods=['GET', 'POST'])
def api(num):
    if not scanner():
        abort(401)
    con = db()
    r = con.execute('SELECT * FROM parcels WHERE num = ?', (num,)).fetchone()
    if not r:
        abort(404)
    if request.method == 'POST':
        con.execute('UPDATE parcels SET dest = ? WHERE num = ?', (request.form['dest'], num))
        con.commit()
        return jsonify(ok=True)
    return jsonify(num=r['num'], who=r['who'], dest=r['dest'], what=r['what'], worth=r['worth'], state=r['state'], note=r['note'])

@app.route('/api/today')
def today():
    if not scanner():
        abort(401)
    return jsonify([dict(num=r['num'], who=r['who'], dest=r['dest'], what=r['what'], worth=r['worth'], state=r['state'], note=r['note']) for r in db().execute('SELECT * FROM parcels ORDER BY num').fetchall()])
`+S1.run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Northgate</title><script src="/static/handheld.js"></script><style>body{margin:0;background:#ff8a1f;color:#1d1206;font:18px/1.4 "Arial Black",Arial,sans-serif;min-height:100vh}main{padding:80px 50px}h1{font-size:64px;line-height:.95;margin:0 0 30px;max-width:640px}input{padding:16px;font:20px "Courier New",monospace;border:5px solid #1d1206;width:min(420px,70vw)}button{padding:16px 26px;font:20px "Arial Black";background:#1d1206;color:#ff8a1f;border:5px solid #1d1206;cursor:pointer}</style><main><h1>It is here somewhere.</h1><form action=/track><input name=num placeholder="NG40021"><button>Find it</button></form></main></html>`,'track.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Northgate</title><style>body{margin:0;background:#1d1206;color:#ff8a1f;font:18px/1.5 "Arial Black",Arial,sans-serif;padding:70px 50px}h1{font-size:50px;margin:0}a{color:inherit}</style>{% if r %}<h1>{{ r.num }}</h1><p>{{ r.state }}</p><p>Going to {{ r.dest.split(',')[-1] }}</p>{% else %}<h1>Not one of ours.</h1>{% endif %}<p><a href="/">Another</a></p></html>`},
 db:{'north.db':()=>mkdb({parcels:['num TEXT PRIMARY KEY, who TEXT, dest TEXT, what TEXT, worth INT, state TEXT, note TEXT',[['NG40018','D. Penn','Alder Point, Southfield','Budgie seed, 5 kg',11,'On the van',''],['NG40019','Quarter University','Turing House, Linden Street','Coffee machine, second attempt',640,'In the depot',''],['NG40020','S. Lang','Ridgeway, Hilltop','Kestrel GT spare key',900,'In the depot','signature'],['NG40021','The Lucky Lobster','North Embankment','LIVE LOBSTERS (4)',160,'In the depot','noisy'],['NG40022','Volt','High Street','Ember 90 graphics cards (6)',9900,'In the depot','insured'],['NG40023','(held)','Constabulary, High Street','sealed',0,'Held',FP('northgate')],['NG40024','G. Thorne','Hill Road, Hilltop','Documents',0,'In the depot','sender: Astrea Marine Ltd'],['NG40025','Maritime Museum','South Embankment','Display case glass',2100,'On the van','fragile, obviously']]]})}});
/* ---- the Guildhall: a helpful little tool, and behind it the machinery of the streets ---- */
NET.lan({id:'council',cidr:'10.40.2',gw:null,name:'Guildhall operations',kind:'council'});
net('guildnet',{name:'The Guildhall',cidr:'10.40.1',ap:{ssid:'Guildhall Public',sec:'open',pos:at('guild')},admin:'admin:b34trix-no',fwd:['80 10.40.1.10:80','443 10.40.1.10:443'],kind:'council'});
web('guildweb',{lan:'guildnet',oct:10,names:['guildhall.qtr','www.guildhall.qtr'],host:'gh-web',title:'The Guildhall',desc:'Quarter city council: planning, parking, bins, bridges.',kw:'council guildhall planning parking bins bridge traffic camera lights',org:'The Guildhall',pos:at('guild'),users:[['deploy','gh-deploy-2021',{}],['sunny','8Kestrel+willow+salt',{groups:['sudo']}]],pages:[['status','Is it down? Guildhall network check','Type a council computer and see whether it answers.']],
 app:head('/srv/guildweb/gh.db','rotten-borough')+`@app.route('/')
def home():
    return render_template('home.html', rows=db().execute('SELECT * FROM notices ORDER BY id DESC').fetchall())

@app.route('/status', methods=['GET', 'POST'])
def status():
    out = ''
    host = request.form.get('host', '')
    if request.method == 'POST' and host:
        out = os.popen('ping -c 1 ' + host + ' 2>&1').read()
    return render_template('status.html', host=host, out=out)
`+S1.run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>The Guildhall</title><style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#1b1b1b;font:19px/1.5 Arial,sans-serif}header{background:#5b2140;color:#fff;padding:14px 34px;font-weight:700;font-size:26px}header a{color:#fff;text-decoration:none}main{max-width:820px;padding:30px 34px 70px}h1{font-size:44px;margin:0 0 18px}a{color:#5b2140}input{padding:9px;font:inherit;border:3px solid #1b1b1b;width:300px}button{padding:10px 18px;font:700 19px Arial;background:#1f6b3b;color:#fff;border:0;cursor:pointer}pre{background:#f1edf0;padding:16px;font:15px/1.5 "Courier New",monospace;white-space:pre-wrap}article{border-left:6px solid #5b2140;padding-left:18px;margin:0 0 24px}</style><header><a href="/">The Guildhall</a></header><main>{% block b %}{% endblock %}</main></html>`,'home.html':`{% extends "layout.html" %}{% block b %}<h1>What do you need?</h1><p><a href="/status">Check whether one of our computers is down</a></p>{% for r in rows %}<article><b>{{ r.head }}</b><br>{{ r.body }}</article>{% endfor %}{% endblock %}`,'status.html':`{% extends "layout.html" %}{% block b %}<h1>Is it down?</h1><p>Type its name or address, for example <b>10.40.2.10</b>.</p><form method=post><input name=host value="{{ host }}"> <button>Check</button></form>{% if out %}<pre>{{ out }}</pre>{% endif %}{% endblock %}`},
 db:{'gh.db':()=>mkdb({notices:['id INTEGER PRIMARY KEY, head TEXT, body TEXT',[[1,'Bins','Thursday. It has always been Thursday.'],[2,'The bridge','Please see the document.'],[3,'Street cameras','Forty-one of our cameras record to one machine for seven days. You may ask for a picture of yourself in writing.']]]})},
 setup(h){h.nics=['council'];h.raw('/home/deploy').m=0o755;h.put('/home/deploy/proof.txt',FP('guildhall')+'\n',{u:1000,g:1000,m:0o644});h.put('/home/deploy/ops-notes.txt','ops network is 10.40.2.0/24, this box is on both\n\n.10 junctions (traffic lights). wants X-Key\n.11 argus (cameras). argus / argus\n.12 permits\n',{u:1000,g:1000})}});
dev('junctions',{lan:'council',oct:10,host:'junctions',ver:'Ubuntu 16.04',rootpw:'raf-green',users:[['raf','greenlight92',{groups:['sudo']}]],pos:at('guild'),title:'Junction controller',org:'The Guildhall',app:head('/srv/web/jx.db','stop-go')+`KEY = 'jx-7741-amber'
MODES = ('auto', 'green-ns', 'green-ew', 'all-red', 'flash-amber')

@app.route('/junctions')
def all_():
    return jsonify([dict(id=r['id'], name=r['name'], mode=r['mode']) for r in db().execute('SELECT * FROM junctions ORDER BY id').fetchall()])

@app.route('/set', methods=['POST'])
def set_():
    if request.headers.get('X-Key') != KEY:
        return 'wrong key', 403
    if request.form['mode'] not in MODES:
        return 'modes: ' + ', '.join(MODES), 400
    con = db()
    con.execute('UPDATE junctions SET mode = ? WHERE id = ? OR ? = \\'all\\'', (request.form['mode'], request.form['id'], request.form['id']))
    con.execute('INSERT INTO log(at, ip, id, mode) VALUES (?, ?, ?, ?)', (int(time.time()), request.remote_addr, request.form['id'], request.form['mode']))
    con.commit()
    return 'ok'
`+run0(80),db:{'jx.db':()=>mkdb({junctions:['id INTEGER PRIMARY KEY, name TEXT, x REAL, z REAL, mode TEXT',TOWN.J.filter(j=>j.i>=0).map((j,i)=>[i+1,TOWN.V[j.i].n+' / '+TOWN.H[j.j].n,j.x,j.z,'auto'])],log:['at INT, ip TEXT, id TEXT, mode TEXT',[]]})}});
const SC=[['Linden Street east',-66,-222,0,-.35],['High Street, police',-118,-118,Math.PI*.25,-.35],['High Street, Mill Lane',-55,-122,Math.PI*.75,-.3],['Old Town square',42,-150,-Math.PI*.75,-.3],['Central Avenue north',69,-222,-Math.PI*.75,-.3],['High Street, Central',69,-120,-Math.PI*.25,-.3],['Exchange, bank corner',190,-122,Math.PI*.75,-.35],['Exchange Road north',292,-222,Math.PI*.25,-.3],['Guildhall Street',173,-38,Math.PI*.75,-.35],['North Embankment, casino',112,-36,Math.PI*.5,-.3],['Station steps',-186,64,Math.PI*.1,-.3],['Station Road bridge',-172,-38,-Math.PI*.9,-.25],['Central Bridge',70,60,Math.PI,-.25],['Museum front',54,64,-Math.PI*.5,-.3],['Viaduct Street',-68,178,Math.PI*.6,-.3],['Foundry Road',172,262,-Math.PI*.6,-.3],['Docks gate',292,178,Math.PI*.25,-.3],['Eastgate',322,-122,Math.PI*.75,-.3],['Ridgeway, hotel',172,-236,-Math.PI*.7,-.3],['University steps',-108,-236,-Math.PI*.6,-.3],['Hill Road',-292,-222,Math.PI*.8,-.3],['Alder Point',-392,218,-Math.PI*.6,-.25]];
SC.forEach(([n,x,z,yaw,pit],i)=>{CAMS['c'+(i+1)]={id:'c'+(i+1),n,x,z,y:6.2,yaw,pit,lan:'council',street:1}});
dev('argus',{lan:'council',oct:11,host:'argus',ver:'Ubuntu 18.04',rootpw:'argus-root-01',users:[['argus','argus',{groups:['sudo']}]],pos:at('guild'),title:'Argus camera recorder',org:'The Guildhall',app:head('/srv/web/argus.db','hundred-eyes')+`@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST' and request.form.get('user') == 'argus' and request.form.get('pass') == 'argus':
        session['ok'] = 1
    if not session.get('ok'):
        return render_template('login.html')
    return render_template('wall.html', cams=db().execute('SELECT * FROM cams').fetchall(), recs=db().execute('SELECT * FROM recs ORDER BY at DESC LIMIT 60').fetchall())

@app.route('/cam/<c>')
def one(c):
    if not session.get('ok'):
        return redirect('/')
    r = db().execute('SELECT * FROM cams WHERE id = ?', (c,)).fetchone()
    return render_template('one.html', r=r)

@app.route('/cam/<c>/toggle', methods=['POST'])
def toggle(c):
    if not session.get('ok'):
        abort(403)
    con = db()
    con.execute('UPDATE cams SET live = 1 - live WHERE id = ?', (c,))
    con.commit()
    return redirect('/cam/' + c)

@app.route('/rec/<int:i>/delete', methods=['POST'])
def delete(i):
    if not session.get('ok'):
        abort(403)
    con = db()
    con.execute('DELETE FROM recs WHERE id = ?', (i,))
    con.commit()
    return redirect('/')
`+run0(80),tpl:{'login.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Argus</title><body style="background:#0b1220;color:#9fd0ff;font:16px Consolas,monospace;padding:60px"><h1>ARGUS 4</h1><form method=post><input name=user placeholder=user> <input name=pass type=password placeholder=password> <button>Enter</button></form></html>`,'wall.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Argus</title><style>body{margin:0;background:#0b1220;color:#9fd0ff;font:14px/1.5 Consolas,"Lucida Console",monospace;padding:18px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.g a{color:inherit;text-decoration:none;background:#14213a;padding:9px}.off{opacity:.4}table{width:100%;margin-top:16px;border-collapse:collapse}td{border-top:1px solid #22355a;padding:5px}button{background:#22355a;color:#9fd0ff;border:0;padding:4px 9px;cursor:pointer}</style><b>ARGUS 4: {{ cams|length }} cameras</b><div class=g>{% for c in cams %}<a href="/cam/{{ c.id }}" class="{{ '' if c.live else 'off' }}">{{ c.id }}<br>{{ c.name }}</a>{% endfor %}</div><table>{% for r in recs %}<tr><td>{{ r.at }}<td>{{ r.cam }}<td>{{ r.what }}<td><form method=post action="/rec/{{ r.id }}/delete"><button>Delete</button></form></tr>{% endfor %}</table></html>`,'one.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Argus</title><body style="margin:0;background:#0b1220;color:#9fd0ff;font:16px Consolas,monospace;padding:18px"><a href="/" style="color:inherit">All cameras</a><h2>{{ r.name }}</h2>{% if r.live %}<img src="cam:{{ r.id }}" alt="live picture" style="width:100%;max-width:820px;aspect-ratio:16/9;background:#000">{% else %}<p>NO SIGNAL</p>{% endif %}<form method=post action="/cam/{{ r.id }}/toggle"><button>{{ 'Switch it off' if r.live else 'Switch it on' }}</button></form></html>`},db:{'argus.db':()=>mkdb({cams:['id TEXT PRIMARY KEY, name TEXT, x REAL, z REAL, live INT',SC.map((c,i)=>['c'+(i+1),c[0],c[1],c[2],1])],recs:['id INTEGER PRIMARY KEY, cam TEXT, at TEXT, what TEXT, who TEXT',[]]})}});
dev('permits',{lan:'council',oct:12,host:'permits',ver:'Ubuntu 20.04',rootpw:null,users:[['beatrix','houseboat70',{}]],org:'The Guildhall',pos:at('guild'),setup(h){h.put('/srv/permits/bridge.txt','p. 212: "October"\n');h.put('/srv/permits/lobster-licence.txt','Premises licence, The Lucky Lobster.\nCondition 4: machines must be random. Certificate attached: "seeds from the clock, which changes every second".\n')}});
/* ---- Brightside: the big screens ---- */
net('brightnet',{name:'Brightside Media',cidr:'192.168.60',ap:{ssid:'Brightside',pw:'BrightIdea85',pos:at('bright')},admin:'admin:BrightIdea85',fwd:['443 192.168.60.10:443','80 192.168.60.10:80']});
web('console',{lan:'brightnet',oct:10,names:['console.brightside.qtr','brightside.qtr'],host:'console',title:'Brightside Media',desc:'Every advertising screen in the city. Reach 200,000 people twice.',kw:'advertising billboard screen media sign brightside',org:'Brightside Media',pos:at('bright'),users:[['brigid','BrightIdea85',{groups:['sudo']}]],
 app:head('screens.db','eyeballs')+`USERS = {'brigid': 'BrightIdea85', 'demo': 'demo'}

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        if USERS.get(request.form['username']) == request.form['password']:
            session['u'] = request.form['username']
        return redirect('/')
    if not session.get('u'):
        return render_template('login.html')
    return render_template('home.html', rows=db().execute('SELECT * FROM screens').fetchall(), u=session['u'])

@app.route('/set/<int:i>', methods=['POST'])
def set_(i):
    if not session.get('u'):
        abort(403)
    con = db()
    con.execute('UPDATE screens SET text = ?, look = ?, who = ? WHERE id = ?', (request.form['text'][:90], request.form.get('look', 'red'), session['u'], i))
    con.commit()
    return redirect('/')

@app.route('/api/screen/<int:i>')
def api(i):
    r = db().execute('SELECT * FROM screens WHERE id = ?', (i,)).fetchone()
    return jsonify(id=i, text=r['text'], look=r['look'])
`+S1.run(5000),tpl:{'login.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Brightside</title><body style="margin:0;background:#ff2e63;color:#fff;font:700 20px 'Century Gothic',Futura,sans-serif;padding:70px"><h1 style="font-size:70px;margin:0 0 24px">LOOK UP.</h1><form method=post><input name=username placeholder=user style="padding:12px;border:0;font:inherit"> <input name=password type=password placeholder=password style="padding:12px;border:0;font:inherit"> <button style="padding:12px 20px;border:0;font:inherit;background:#252a34;color:#fff;cursor:pointer">In</button></form><p style="font-size:15px">Want a look round? Ask us for the demo login.</p></html>`,'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Brightside console</title><style>body{margin:0;background:#252a34;color:#fff;font:16px 'Century Gothic',Futura,sans-serif;padding:26px}form{display:grid;grid-template-columns:200px 1fr 110px 80px;gap:10px;margin:8px 0;align-items:center}input,select{padding:9px;border:0;font:inherit}button{background:#ff2e63;color:#fff;border:0;padding:10px;font:inherit;cursor:pointer}</style><h1>Hello, {{ u }}</h1>{% for r in rows %}<form method=post action="/set/{{ r.id }}"><span>{{ r.name }}</span><input name=text value="{{ r.text }}"><select name=look>{% for l in ['red','night','cream','matrix','sea'] %}<option {{ 'selected' if l == r.look }}>{{ l }}</option>{% endfor %}</select><button>Show</button></form>{% endfor %}</html>`},
 db:{'screens.db':()=>mkdb({screens:['id INTEGER PRIMARY KEY, name TEXT, x REAL, z REAL, text TEXT, look TEXT, who TEXT',[[1,'Exchange Road',300,-130,'HARBOUR MUTUAL\nMoney, kept somewhere sensible','sea','brigid'],[2,'High Street',-60,-130,'VOLT\nIf it has a fuse','cream','brigid'],[3,'Central Avenue',60,-230,'THE LUCKY LOBSTER\nLose with us','red','brigid'],[4,'Station',-180,70,'HUSH VPN\nGo completely invisible*','night','brigid'],[5,'South Embankment',60,70,'MARITIME MUSEUM\nSee the gold compass','sea','brigid'],[6,'Eastgate',460,-130,'WHEELHOUSE\nDrive it away today','red','brigid'],[7,'Foundry',60,270,'BRINDLE & CO\nBecause something will happen','cream','brigid'],[8,'Stadium way',-300,-130,'WESTBANK ROVERS\nMaybe this week','night','brigid']]]})}});
/* ---- Harbour Grid: one old box, half a city of lamps ---- */
net('gridnet',{name:'Harbour Grid',cidr:'10.5.5',ap:{ssid:'HG-SUBSTATION-5',pw:'12345678',pos:at('grid')},admin:'admin:admin',kind:'grid'});
dev('lamps',{lan:'gridnet',oct:10,host:'lamp-controller',ver:'LampLogic 2.0 (2004)',rootpw:'admin',users:[['engineer','engineer',{groups:['sudo']}]],pos:at('grid'),org:'Harbour Grid',title:'Lamp controller',setup(h){h.banner='LAMPLOGIC 2.0  HARBOUR GRID  AUTHORISED ENGINEERS ONLY';h.put('/etc/systemd/system/telnetd.service','[Unit]\nDescription=telnet\n\n[Service]\nExecStart=/usr/sbin/telnetd\n\n[Install]\nWantedBy=multi-user.target\n');h.put('/usr/sbin/telnetd',HOST.elf('telnetd'),{m:0o755});h.en.add('telnetd');h.put('/home/engineer/README','lamps list\nlamps off ZONE      (ZONE: hilltop linden oldtown exchange eastgate westbank southbank docks southfield foundry)\nlamps on ZONE\n',{u:1000,g:1000});h.put('/usr/local/bin/lamps','#!/bin/bash\nDB=/srv/web/lamps.db\ncase "$1" in\n  list) sqlite3 $DB "SELECT zone, state FROM lamps" ;;\n  on|off) sqlite3 $DB "UPDATE lamps SET state = \'$1\' WHERE zone = \'$2\'"; echo "$2 $1" ;;\n  *) echo "lamps list | on ZONE | off ZONE" ;;\nesac\n',{m:0o755});h.node({uid:0,gid:0,gids:[]},'/srv/web/lamps.db').m=0o666},
 app:head('/srv/web/lamps.db','fuse')+`@app.route('/')
def home():
    return '<pre>' + '\\n'.join('%-12s %s' % (r['zone'], r['state']) for r in db().execute('SELECT * FROM lamps').fetchall()) + '</pre>'
`+run0(80),db:{'lamps.db':()=>mkdb({lamps:['zone TEXT PRIMARY KEY, state TEXT',['hilltop','linden','oldtown','exchange','eastgate','westbank','southbank','docks','southfield','foundry'].map(z=>[z,'on'])]})}});
/* ---- the Lucky Lobster: random, seeded from the clock ---- */
net('lobnet',{name:'The Lucky Lobster',cidr:'192.168.7',ap:{ssid:'LobsterStaff',pw:'jackpot777',pos:at('lobster')},admin:'admin:jackpot777',fwd:['80 192.168.7.10:80','443 192.168.7.10:443']});
web('lobplay',{lan:'lobnet',oct:10,names:['play.luckylobster.qtr','luckylobster.qtr'],host:'play',title:'The Lucky Lobster',desc:'Slots online, tables on the embankment. Certified random.',kw:'casino slots gamble arcade lobster game win money play',org:'The Lucky Lobster',pos:at('lobster'),users:[['leonard','jackpot777',{groups:['sudo']}]],
 app:head('lob.db','butter')+`REELS = ['claw', 'seven', 'bell', 'cherry', 'bar', 'butter']
PAYS = {'claw': 40, 'seven': 20, 'bell': 10, 'cherry': 6, 'bar': 5, 'butter': 4}

def player():
    if 'p' not in session:
        session['p'] = 'p%06d' % random.randint(0, 999999)
    con = db()
    r = con.execute('SELECT * FROM players WHERE id = ?', (session['p'],)).fetchone()
    if not r:
        con.execute('INSERT INTO players(id, chips, streak) VALUES (?, 0, 0)', (session['p'],))
        con.commit()
        r = con.execute('SELECT * FROM players WHERE id = ?', (session['p'],)).fetchone()
    return r

@app.route('/')
def home():
    return render_template('home.html', p=player(), now=int(time.time()))

@app.route('/fair')
def fair():
    return render_template('fair.html')

@app.route('/spin', methods=['POST'])
def spin():
    p = player()
    bet = int(request.form.get('bet', 1))
    if bet < 1 or bet > 50 or bet > p['chips']:
        return jsonify(error='Bet 1 to 50 chips, and only chips you have.'), 400
    now = int(time.time())
    if now == session.get('last'):
        return jsonify(error='One spin a second.'), 429
    session['last'] = now
    r = random.Random(now)
    reels = [r.choice(REELS) for _ in range(3)]
    win = bet * PAYS[reels[0]] if reels[0] == reels[1] == reels[2] else bet if len(set(reels)) == 2 and reels.count('claw') == 2 else 0
    streak = p['streak'] + 1 if win else 0
    con = db()
    con.execute('UPDATE players SET chips = chips + ?, streak = ? WHERE id = ?', (win - bet, streak, p['id']))
    con.commit()
    out = dict(reels=reels, win=win, chips=p['chips'] + win - bet, at=now)
    if streak >= 4:
        out['note'] = '${FP('lobster')}'
    return jsonify(out)

@app.route('/order/<ref>')
def order(ref):
    o = db().execute('SELECT * FROM orders WHERE ref = ?', (ref,)).fetchone()
    return render_template('order.html', o=o)

@app.route('/chips', methods=['POST'])
def chips():
    n = max(10, min(500, int(request.form.get('n', 50))))
    ref = 'L' + str(random.randint(100000, 999999))
    con = db()
    con.execute('INSERT INTO orders(ref, name, ship, items, total, paid, sent, at) VALUES (?, ?, ?, ?, ?, 0, 1, ?)', (ref, player()['id'], 'chips', json.dumps([n]), n, int(time.time())))
    con.commit()
    return redirect('/order/' + ref)

@app.route('/cash', methods=['POST'])
def cash():
    p = player()
    if p['chips'] > 0:
        con = db()
        con.execute('INSERT INTO cashouts(player, account, amount, done) VALUES (?, ?, ?, 0)', (p['id'], request.form['account'].strip(), p['chips']))
        con.execute('UPDATE players SET chips = 0 WHERE id = ?', (p['id'],))
        con.commit()
    return redirect('/')

@app.route('/api/paid', methods=['POST'])
def paid():
    want = hmac.new(b'${S1.PAYKEY}', (request.form['ref'] + ':' + request.form['amount']).encode(), 'sha256').hexdigest()
    if want != request.form.get('sig', ''):
        return 'bad signature', 403
    con = db()
    o = con.execute('SELECT * FROM orders WHERE ref = ? AND paid = 0', (request.form['ref'],)).fetchone()
    if o:
        con.execute('UPDATE orders SET paid = 1 WHERE ref = ?', (o['ref'],))
        con.execute('UPDATE players SET chips = chips + ? WHERE id = ?', (int(o['total']), o['name']))
        con.commit()
    return 'ok'
`+S1.run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>The Lucky Lobster</title><style>*{box-sizing:border-box}body{margin:0;background:#9c1c1c;color:#fff2d6;font:18px/1.4 "Bookman Old Style",Bookman,Georgia,serif;text-align:center;padding:26px}h1{font-size:52px;margin:0 0 4px}.r{display:flex;justify-content:center;gap:12px;margin:22px 0}.r span{width:150px;height:130px;background:#fff2d6;color:#9c1c1c;display:grid;place-items:center;font-size:27px;font-weight:700}button{background:#f4b41a;color:#4a0d0d;border:0;padding:14px 30px;font:700 20px Georgia;cursor:pointer}input{padding:13px;border:0;font:18px Georgia;width:120px;text-align:center}form{margin:16px 0}#m{min-height:28px}a{color:inherit}</style><h1>The Lucky Lobster</h1><p>{{ p.chips }} chips. A chip is a pound.</p><div class=r><span id=a>claw</span><span id=b>claw</span><span id=c>claw</span></div><p id=m></p><input id=bet value=1 aria-label="Bet"> <button onclick="go()">Spin</button><form method=post action=/chips><input name=n value=50><button>Buy chips</button></form><form method=post action=/cash><input name=account placeholder="account no." style="width:180px"><button>Cash out</button></form><p><a href="/fair">Is it fair?</a></p><script>function go(){fetch('/spin',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'bet='+document.getElementById('bet').value}).then(r=>r.json()).then(j=>{var m=document.getElementById('m');if(j.error){m.textContent=j.error;return}['a','b','c'].forEach(function(k,i){document.getElementById(k).textContent=j.reels[i]});m.textContent=(j.win?'You win '+j.win+'!':'The house thanks you.')+' '+j.chips+' chips. '+(j.note||'')})}</script></html>`,'fair.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Fair?</title><body style="margin:0;background:#fff2d6;color:#4a0d0d;font:18px/1.6 Georgia,serif;padding:50px;max-width:680px"><h1>Of course it is fair.</h1><p>Every spin makes its own <code>random.Random(seed)</code>, and the seed is the time in whole seconds, which is never the same twice. Three draws from claw, seven, bell, cherry, bar, butter, in that order. You can check our arithmetic yourself, and nobody ever has.</p><p><a href="/">Back to the lobster</a></p></html>`,'order.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Chips</title><body style="margin:0;background:#9c1c1c;color:#fff2d6;font:20px Georgia;padding:60px"><h1>{{ o.total|money }} of chips</h1>{% if o.paid %}<p>They are on your table. <a style="color:inherit" href="/">Play</a></p>{% else %}<a style="background:#f4b41a;color:#4a0d0d;padding:14px 26px;text-decoration:none" href="pay:lobplay?ref={{ o.ref }}&amount={{ '%.2f'|format(o.total) }}">Pay</a>{% endif %}</html>`},
 db:{'lob.db':()=>mkdb({players:['id TEXT PRIMARY KEY, chips INT, streak INT',[]],orders:['ref TEXT PRIMARY KEY, name TEXT, ship TEXT, items TEXT, total REAL, paid INT, sent INT, at INT',[]],cashouts:['id INTEGER PRIMARY KEY, player TEXT, account TEXT, amount REAL, done INT',[]]})}});cam('cam-lob',{lan:'lobnet',oct:40,n:'Lobster, gaming floor',x:144,z:-41,y:3.4,yaw:Math.PI,pit:-.3,pass:'jackpot777'});
/* ---- the museum ---- */
net('musnet',{name:'Maritime Museum',cidr:'192.168.90',ap:{ssid:'Museum Staff',pw:'nineletters',pos:at('museum')},admin:'admin:admin',kind:'museum'});
dev('alarm',{lan:'musnet',oct:20,host:'alarm-panel',ver:'SafeNest 3 (unsupported)',rootpw:'safenest',pos:at('museum'),org:'Maritime Museum',title:'SafeNest alarm',app:head('/srv/web/alarm.db','beep')+`tries = {'n': 0}

@app.route('/')
def home():
    return render_template('alarm.html', zones=db().execute('SELECT * FROM zones').fetchall(), ok=session.get('ok'))

@app.route('/code', methods=['POST'])
def code():
    if request.form['code'] == open('/etc/alarm.code').read().strip():
        session['ok'] = 1
    return redirect('/')

@app.route('/zone/<z>', methods=['POST'])
def zone(z):
    if not session.get('ok'):
        abort(403)
    con = db()
    con.execute("UPDATE zones SET armed = 1 - armed WHERE id = ?", (z,))
    con.commit()
    return redirect('/')
`+run0(80),tpl:{'alarm.html':`<!doctype html><html lang=en><meta charset=utf-8><title>SafeNest</title><body style="margin:0;background:#e8efe4;color:#22301f;font:18px Verdana;padding:36px"><h1>SafeNest</h1>{% if ok %}{% for z in zones %}<form method=post action="/zone/{{ z.id }}"><p>{{ z.name }}: <b>{{ 'armed' if z.armed else 'off' }}</b> <button>{{ 'Switch off' if z.armed else 'Arm' }}</button></p></form>{% endfor %}{% else %}<form method=post action=/code><input name=code type=password placeholder="Four-digit code" maxlength=4><button>Enter</button></form>{% endif %}</html>`},db:{'alarm.db':()=>mkdb({zones:['id TEXT PRIMARY KEY, name TEXT, armed INT',[['door','Back door',1],['hall','Main hall, movement',1],['case','Compass case',1]]]})},setup(h){h.put('/etc/alarm.code','1234\n',{m:0o600})}});cam('cam-mus',{lan:'musnet',oct:40,n:'Museum, main hall',x:13,z:114,y:4,yaw:0,pit:-.35,pass:'peep'});
/* ---- station, hotel, scrapyard ---- */
net('statnet',{name:'Quarterline Railway',cidr:'10.8.0',ap:{ssid:'Station Free Wi-Fi',sec:'open',pos:at('station')},admin:'admin:mind-the-gap',kind:'station'});
dev('board',{lan:'statnet',oct:50,host:'departures',rootpw:'departures',pos:at('station'),org:'Quarterline Railway',title:'Departures board',app:head('/srv/web/board.db','mind-the-gap')+`@app.route('/')
def home():
    return jsonify([dict(id=r['id'], due=r['due'], dest=r['dest'], note=r['note']) for r in db().execute('SELECT * FROM trains ORDER BY id').fetchall()])

@app.route('/edit', methods=['POST'])
def edit():
    # internal use only, so no login
    con = db()
    con.execute('UPDATE trains SET dest = ?, note = ? WHERE id = ?', (request.form['dest'][:26], request.form.get('note', '')[:20], int(request.form['id'])))
    con.commit()
    return 'ok'
`+run0(80),db:{'board.db':()=>mkdb({trains:['id INTEGER PRIMARY KEY, due TEXT, dest TEXT, note TEXT',[[1,'06','Ashford Sands','On time'],[2,'14','Brannock Halt','On time'],[3,'21','Westbank','Delayed: lobster'],[4,'33','The Docks','On time'],[5,'40','Ridge Park','Cancelled'],[6,'52','Somewhere else','On time']]]})}});
net('hotelnet',{name:'The Halcyon Hotel',cidr:'10.13.0',ap:{ssid:'Halcyon Guest',sec:'open',pos:at('hotel')},admin:'admin:h4lcy0n-d4ys',kind:'hotel'});
net('scrapnet',{name:'Barnaby\'s Breakers',cidr:'192.168.66',ap:{ssid:'tyson',pw:'tysonthegoose',pos:at('breakers')},admin:'admin:tysonthegoose'});
/* ---- Brindle & Co: your old job ---- */
net('brindle',{name:'Brindle & Co Insurance',cidr:'10.16.0',ap:{ssid:'BRINDLE-CORP',pw:'Brindle&Co-Summer-2026',pos:{...at('brindle'),y:58}},admin:'admin:16th-floor-Beige',fwd:['443 10.16.0.10:443','80 10.16.0.10:80'],arpwatch:1});
web('staff',{lan:'brindle',oct:10,names:['staff.brindle.qtr','brindle.qtr'],host:'staff',title:'Brindle & Co Insurance',desc:'Because something will happen. Home, motor, marine, lobster.',kw:'insurance claims brindle office staff portal job',org:'Brindle & Co Insurance',pos:{...at('brindle'),y:58},users:[['itops','b31ge-carpet-16',{groups:['sudo']}]],
 app:head('staff.db','4f2a90cc18de')+`@app.route('/')
def home():
    if session.get('u'):
        me = db().execute('SELECT * FROM staff WHERE user = ?', (session['u'],)).fetchone()
        docs = db().execute('SELECT * FROM docs WHERE level <= ? ORDER BY name', (me['level'],)).fetchall()
        return render_template('in.html', me=me, docs=docs)
    return render_template('home.html', err=request.args.get('err'))

@app.route('/login', methods=['POST'])
def login():
    r = db().execute('SELECT * FROM staff WHERE user = ?', (request.form['username'].strip().lower(),)).fetchone()
    if r and r['pass'] == hashlib.sha256((r['salt'] + request.form['password']).encode()).hexdigest():
        session['u'] = r['user']
        return redirect('/')
    return redirect('/?err=Wrong+username+or+password')

@app.route('/forgot', methods=['GET', 'POST'])
def forgot():
    r = None
    said = ''
    if request.values.get('user'):
        r = db().execute('SELECT * FROM staff WHERE user = ?', (request.values['user'].strip().lower(),)).fetchone()
    if r and request.method == 'POST' and request.form.get('answer'):
        if request.form['answer'].strip().lower() == r['answer'].lower():
            new = request.form['new']
            con = db()
            con.execute('UPDATE staff SET pass = ? WHERE user = ?', (hashlib.sha256((r['salt'] + new).encode()).hexdigest(), r['user']))
            con.commit()
            said = 'Changed. You can log in now.'
        else:
            said = 'That is not what you told us.'
    return render_template('forgot.html', r=r, said=said)

@app.route('/doc/<int:i>')
def doc(i):
    if not session.get('u'):
        return redirect('/')
    me = db().execute('SELECT * FROM staff WHERE user = ?', (session['u'],)).fetchone()
    d = db().execute('SELECT * FROM docs WHERE id = ? AND level <= ?', (i, me['level'])).fetchone()
    if not d:
        abort(403)
    return render_template('doc.html', d=d)
`+S1.run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Brindle & Co</title><style>*{box-sizing:border-box}body{margin:0;background:#ddd3c2;color:#33302a;font:16px/1.55 "Times New Roman",serif}header{background:#8c7f6a;color:#fff;padding:20px 40px;font-size:25px}header a{color:#fff;text-decoration:none}main{max-width:780px;margin:26px auto;background:#f7f3ea;padding:30px 40px}input{padding:8px;border:1px solid #8c7f6a;font:inherit;margin:0 8px 8px 0}button{background:#33302a;color:#f7f3ea;border:0;padding:9px 18px;font:inherit;cursor:pointer}pre{white-space:pre-wrap;font:15px/1.55 "Courier New",monospace}.e{color:#9b2c14}</style><header><a href="/">Brindle &amp; Co Insurance</a></header><main>{% block b %}{% endblock %}</main></html>`,'home.html':`{% extends "layout.html" %}{% block b %}<h1>Because something will happen.</h1><h2>Staff</h2>{% if err %}<p class=e>{{ err }}</p>{% endif %}<form method=post action=/login><input name=username placeholder="first.last"><input name=password type=password placeholder=Password><button>Log in</button></form><p><a href="/forgot">Forgotten your password?</a></p>{% endblock %}`,'forgot.html':`{% extends "layout.html" %}{% block b %}<h1>Prove it is you</h1>{% if said %}<p class=e>{{ said }}</p>{% endif %}{% if r %}<form method=post><input type=hidden name=user value="{{ r.user }}"><p>{{ r.question }}</p><input name=answer placeholder="Your answer"><input name=new type=password placeholder="New password"><button>Change it</button></form>{% else %}<form><input name=user placeholder="first.last"><button>Next</button></form>{% endif %}{% endblock %}`,'in.html':`{% extends "layout.html" %}{% block b %}<h1>Good morning, {{ me.name }}</h1><p>{{ me.job }}</p><ul>{% for d in docs %}<li><a href="/doc/{{ d.id }}">{{ d.name }}</a></li>{% endfor %}</ul>{% endblock %}`,'doc.html':`{% extends "layout.html" %}{% block b %}<h1>{{ d.name }}</h1><pre>{{ d.body }}</pre>{% endblock %}`},
 db:{'staff.db':()=>{const s=(u,n,j,pw,q,a,l)=>{const salt=CR.H('md5','salt'+u).slice(0,8);return[u,n,j,salt,CR.H('sha256',salt+pw),q,a,l]};return mkdb({staff:['user TEXT PRIMARY KEY, name TEXT, job TEXT, salt TEXT, pass TEXT, question TEXT, answer TEXT, level INT',[s('halima.osei','Halima','Payroll clerk','Pudding94','What is your pet called?','Pudding',2),s('gilbert.thorne','Gilbert','Director of claims','Astrea1968','What is the name of your boat?','Astrea',4),s('gary','Gary','Accounts','gary','What is your name?','Gary',1),s('linda.ashworth','Linda','(left the company)','x'+CR.H('md5','linda'),'What do you regret?','silence',3)]],docs:['id INTEGER PRIMARY KEY, name TEXT, level INT, body TEXT',[[1,'Biscuit rota',1,'Gary, Gary, Gary, somebody else please, Gary.'],[2,'Payroll, June',2,'Closes Thursday.\n\nReference for the auditors: '+FP('brindle')],[3,'Risk register, note from L. Ashworth',3,'Item 9: one person can approve, pay and close a claim.\nI have raised this. I am raising it again, on my way out.'],[4,'Claim file HARROW',4,'Policy: yacht "Harrow", 14 m\nClaimant\'s broker: Astrea Marine Ltd\nPaid: 03 March £48,200 / 11 April £48,200 / 02 June £48,200\nApproved by: G. Thorne\nPaid by: G. Thorne\nClosed by: G. Thorne\n\nSurveyor\'s report: (missing)']]]})}},setup(h){h.f2b=6;h.nics=[]}});
dev('claims',{lan:'brindle',oct:20,host:'claims-files',ver:'Ubuntu 22.04',rootpw:null,users:[['gilbert','Astrea1968',{}],['halima','Pudding94',{}]],org:'Brindle & Co Insurance',pos:{...at('brindle'),y:58},setup(h){h.put('/srv/claims/harrow',null,{u:1000,g:1000,m:0o750});h.put('/srv/claims/harrow/payments.csv','date,to,account,amount,approved,paid,closed\n2026-03-03,Astrea Marine Ltd,20418842,48200,G Thorne,G Thorne,G Thorne\n2026-04-11,Astrea Marine Ltd,20418842,48200,G Thorne,G Thorne,G Thorne\n2026-06-02,Astrea Marine Ltd,20418842,48200,G Thorne,G Thorne,G Thorne\n',{u:1000,g:1000,m:0o640});h.put('/srv/claims/harrow/survey.txt','Surveyor: "I went to the marina. There is no boat. There has never been a boat. The berth has a duck in it."\n',{u:1000,g:1000,m:0o640});h.put('/srv/claims/lobster/settled.txt','In full, and in butter.\n')}});
/* ---- the bank ---- */
NET.lan({id:'bankcore',cidr:'10.20.0',gw:null,name:'Harbour Mutual core',kind:'bank'});
net('branch',{name:'Harbour Mutual, Exchange Road',cidr:'10.21.0',ap:{ssid:'HM-Branch-Staff',pw:'Tuesday22!',pos:at('bank')},admin:'admin:V1ctor-Says-No',kind:'bank',arpwatch:1});S1.bank();
dev('core',{lan:'bankcore',oct:5,names:null,host:'core',ver:'Ubuntu 22.04',rootpw:null,users:[['ledger','x-'+CR.H('md5','ledger').slice(0,12),{}],['amsel','Tr0ub4dor&3',{groups:['sudo']}]],org:'Harbour Mutual',title:'Core ledger',fw:[8080,22],app:head('/srv/web/core.db','core')+`TOKEN = 'web-frontend-4411'

def acc(con, num):
    return con.execute('SELECT * FROM accounts WHERE num = ?', (num,)).fetchone()

@app.before_request
def check():
    if request.headers.get('X-Service') != TOKEN:
        return jsonify(error='not a service'), 403

@app.route('/login', methods=['POST'])
def login():
    r = db().execute('SELECT * FROM accounts WHERE mail = ?', (request.form['email'],)).fetchone()
    if r and r['pass'] == hashlib.sha256((r['num'] + request.form['password']).encode()).hexdigest():
        return jsonify(num=r['num'])
    return jsonify(error='no')

@app.route('/account', methods=['POST'])
def account():
    con = db()
    a = acc(con, request.form['num'])
    if not a:
        return jsonify(error='no such account')
    tx = con.execute('SELECT * FROM tx WHERE frm = ? OR dest = ? ORDER BY id DESC LIMIT 25', (a['num'], a['num'])).fetchall()
    return jsonify(num=a['num'], name=a['name'], balance=a['balance'], tx=[dict(at=t['at'], ref=t['ref'], amount=t['amount'] if t['dest'] == a['num'] else -t['amount']) for t in tx])

@app.route('/move', methods=['POST'])
def move():
    con = db()
    a, b = acc(con, request.form['frm']), acc(con, request.form['to'])
    amount = float(request.form['amount'])
    if not b:
        return jsonify(error='There is no account with that number.')
    if amount <= 0 or a['balance'] < amount:
        return jsonify(error='There is not enough in the account.')
    con.execute('UPDATE accounts SET balance = ROUND(balance - ?, 2) WHERE num = ?', (amount, a['num']))
    con.execute('UPDATE accounts SET balance = ROUND(balance + ?, 2) WHERE num = ?', (amount, b['num']))
    con.execute('INSERT INTO tx(at, frm, dest, amount, ref) VALUES (?, ?, ?, ?, ?)', (time.strftime('%d %b %H:%M'), a['num'], b['num'], amount, request.form.get('ref', '')))
    con.commit()
    return jsonify(ok=True)
`+run0(8080),db:{'core.db':()=>{const A=FOLK.all.map(p=>[p.acc,p.n,p.mail,CR.H('sha256',p.acc+p.pw),p.bal]);const firm=(n,b,k)=>[k,n,n.toLowerCase().replace(/[^a-z]/g,'')+'@firm','x',b];A.push(firm('Volt',84200,'10000001'),firm('Keystone Lettings',210400,'10000002'),firm('Wheelhouse',141000,'10000003'),firm('Pouch float',52000,'10000004'),firm('The Lucky Lobster',402000,'10000005'),firm('Brindle & Co Insurance',2840000,'10000006'),firm('Astrea Marine Ltd',144600,'20418842'),firm('Harbour Mutual suspense',0,'00000000'),firm('Quark Exchange',610000,'10000007'),firm('Fairplay',95000,'10000008'),firm('Gigwell',61000,'10000009'),firm('Tern Hosting',73000,'10000010'),firm('Hush Global Ltd',318000,'10000011'),firm('Hollow Collective',4100,'10000012'),firm('Constabulary, fines',27000,'10000013'),firm('Harbour Grid',188000,'10000014'),firm('Northgate Logistics',96000,'10000015'),firm('Second Chance',21000,'10000016'),firm('Hob\'s Garage',14200,'10000017'),firm('Barnaby\'s Breakers',52000,'10000018'),firm('Quarter Mobile',240000,'10000019'),firm('Brightside Media',73000,'10000020'),firm('St Brannock\'s Hospital',900000,'10000021'),firm('Cash',9000000,'99999999'));return mkdb({accounts:['num TEXT PRIMARY KEY, name TEXT, mail TEXT, pass TEXT, balance REAL',A],tx:['id INTEGER PRIMARY KEY, at TEXT, frm TEXT, dest TEXT, amount REAL, ref TEXT',[[1,'03 Mar 09:12','10000006','20418842',48200,'HARROW'],[2,'11 Apr 09:15','10000006','20418842',48200,'HARROW'],[3,'02 Jun 09:11','10000006','20418842',48200,'HARROW'],[4,'12 Jun 09:00','10000005','10000011',2400,'audience report'],[5,'12 Jun 09:01','10000002','10000011',900,'audience report'],[6,'12 Jun 09:04','10000006','10000011',1850,'audience report'],[7,'15 Jun 08:00','10000011',FOLK.by.vic2.acc,4000,'consultancy']]],opening:['num TEXT PRIMARY KEY, balance REAL',A.map(a=>[a[0],a[4]])]})}},setup(h){h.logbody=0;h.put('/srv/web/README','Balances here are checked every night at 02:00 against yesterday\'s balance plus everything in tx.\nIf they do not agree, Victor gets a phone call, and then you do.\n')}});
dev('teller1',{lan:'branch',oct:31,host:'teller1',ver:'Ubuntu 18.04',rootpw:null,users:[['teller1','Tuesday22',{}]],org:'Harbour Mutual',pos:at('bank'),nics:['bankcore'],setup(h){h.put('/etc/hosts','127.0.0.1 localhost\n10.20.0.5 core\n');h.put('/home/teller1/till.py',`# the till. talks straight to core, so be nice to it\nimport requests, sys\n\nCORE = 'http://core:8080'\nH = {'X-Service': 'web-frontend-4411'}\n\ndef look(num):\n    print(requests.post(CORE + '/account', data={'num': num}, headers=H).json())\n\ndef move(frm, to, amount, ref=''):\n    print(requests.post(CORE + '/move', data={'frm': frm, 'to': to, 'amount': amount, 'ref': ref}, headers=H).json())\n\nif sys.argv[1] == 'look':\n    look(sys.argv[2])\nelif sys.argv[1] == 'move':\n    move(*sys.argv[2:])\n`,{u:1000,g:1000})}});cam('cam-bank',{lan:'branch',oct:40,n:'Harbour Mutual, tills',x:215,z:-141.5,y:3.6,yaw:Math.PI,pit:-.32,pass:'V1ctor-Says-No'});
/* ---- the police ---- */
web('police',{names:['constabulary.qtr','www.constabulary.qtr'],title:'Quarter Constabulary',desc:'Report a crime, or read about other people\'s.',kw:'police crime report wanted constabulary station',org:'Quarter Constabulary',app:head('pub.db','allo-allo')+`@app.route('/')
def home():
    return render_template('home.html', rows=db().execute('SELECT * FROM wanted ORDER BY id DESC').fetchall())

@app.route('/report', methods=['POST'])
def report():
    con = db()
    con.execute('INSERT INTO tips(text, at, done) VALUES (?, ?, 0)', (request.form['text'][:500], int(time.time())))
    con.commit()
    return redirect('/?thanks=1')
`+S1.run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Quarter Constabulary</title><style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#111c3a;font:17px/1.5 "Segoe UI",Arial,sans-serif}header{background:repeating-linear-gradient(90deg,#111c3a 0 34px,#ffd53d 34px 68px) 0 100%/100% 12px no-repeat,#111c3a;color:#fff;padding:26px 40px 38px;font-size:28px;font-weight:700}main{display:grid;grid-template-columns:1.4fr 1fr;gap:36px;padding:30px 40px 60px;max-width:1040px}.w{background:#111c3a;color:#fff;padding:18px;margin-bottom:12px}.w b{color:#ffd53d}textarea{width:100%;height:120px;padding:10px;border:2px solid #111c3a;font:inherit}button{background:#ffd53d;border:0;padding:11px 20px;font:700 17px "Segoe UI",Arial;cursor:pointer}</style><header>Quarter Constabulary</header><main><section><h1>We would like to talk to</h1>{% for r in rows %}<div class=w><b>{{ r.name }}</b><br>{{ r.why }}</div>{% else %}<p>Nobody, today. It is very quiet. We do not trust it.</p>{% endfor %}</section><section><h2>Tell us something</h2>{% if request.args.get('thanks') %}<p>Got it. Thank you.</p>{% endif %}<form method=post action=/report><textarea name=text placeholder="What did you see?"></textarea><button>Send</button></form><p>Emergencies: 000. A budgie is not an emergency, Dorothy.</p></section></main></html>`},db:{'pub.db':()=>mkdb({wanted:['id INTEGER PRIMARY KEY, name TEXT, why TEXT',[]],tips:['id INTEGER PRIMARY KEY, text TEXT, at INT, done INT',[]]})}});
net('police',{name:'Quarter Constabulary',cidr:'10.110.0',ap:{ssid:'QC-INTERNAL',pw:'halt-who-goes-there',pos:at('police'),hidden:false},admin:'admin:c0nst4bul4ry-9',kind:'police',arpwatch:1});
const cop=(id,oct,host,users,o)=>dev(id,{lan:'police',oct,host,ver:'Ubuntu 22.04',rootpw:null,users,org:'Quarter Constabulary',pos:at('police'),...o});
cop('desk1',21,'front-desk',[['sol','femi&ada',{}]],{setup(h){h.put('/home/sol/handover.txt','Night handover\n- cell 2 is singing again\n- cad login for the new lad is ollie, tell him to stop writing it down\n- vault copies cad at 03:00 every night. if cad falls over, copy it back from vault\n',{u:1000,g:1000})}});
cop('cad',10,'cad',[['ollie','Clint2024!6',{}],['mags','kL9$vane-orchid',{groups:['sudo']}]],{fw:[22,80],setup(h){h.f2b=5;const n=h.node({uid:0,gid:0,gids:[]},'/srv/web/cad.db');n.m=0o660;n.g=1000;h.put('/home/ollie/how-to.txt','cad is just a website with a database under it (Mags told me)\n\n  http://cad.police/   or   sqlite3 /srv/web/cad.db\n\ntables: cases, evidence, warrants, vehicles\nEVERYTHING IS COPIED TO THE VAULT AT 3 AM so do not panic if you break it. I broke it.\n',{u:1000,g:1000})},title:'Case system',app:head('/srv/web/cad.db','evening-all')+`USERS = {'ollie': 'Clint2024!6', 'mags': 'kL9$vane-orchid', 'sol': 'femi&ada'}

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST' and USERS.get(request.form['user']) == request.form['pass']:
        session['u'] = request.form['user']
    if not session.get('u'):
        return render_template('login.html')
    return render_template('cases.html', rows=db().execute('SELECT * FROM cases ORDER BY id DESC').fetchall(), u=session['u'])

@app.route('/case/<int:i>')
def case(i):
    if not session.get('u'):
        return redirect('/')
    return render_template('case.html', c=db().execute('SELECT * FROM cases WHERE id = ?', (i,)).fetchone(), ev=db().execute('SELECT * FROM evidence WHERE kase = ?', (i,)).fetchall(), w=db().execute('SELECT * FROM warrants WHERE kase = ?', (i,)).fetchall())
`+run0(80),tpl:{'login.html':`<!doctype html><html lang=en><meta charset=utf-8><title>CAD</title><body style="margin:0;background:#c9d1e0;font:15px Tahoma;padding:70px"><form method=post style="background:#eef1f7;border:2px outset #fff;padding:22px;width:300px;display:grid;gap:8px"><b>CAD: Constabulary only</b><input name=user placeholder=user><input name=pass type=password placeholder=password><button>OK</button></form></html>`,'cases.html':`<!doctype html><html lang=en><meta charset=utf-8><title>CAD</title><style>body{margin:0;background:#c9d1e0;font:14px Tahoma;padding:14px}table{background:#fff;width:100%;border-collapse:collapse}td,th{border:1px solid #8f9bb3;padding:6px;text-align:left}th{background:#2a3a5e;color:#fff}</style><p>Logged in as {{ u }}</p><table><tr><th>No.<th>What<th>State<th>Officer<th>Suspect<th>Sure</tr>{% for c in rows %}<tr><td><a href="/case/{{ c.id }}">{{ c.id }}</a><td>{{ c.title }}<td>{{ c.state }}<td>{{ c.officer }}<td>{{ c.suspect }}<td>{{ c.sure }}%</tr>{% else %}<tr><td colspan=6>No open cases</tr>{% endfor %}</table></html>`,'case.html':`<!doctype html><html lang=en><meta charset=utf-8><title>CAD</title><style>body{margin:0;background:#c9d1e0;font:14px/1.5 Tahoma;padding:14px}div{background:#fff;border:1px solid #8f9bb3;padding:10px;margin:6px 0}</style><a href="/">All cases</a><h2>{{ c.id }}: {{ c.title }}</h2><p>{{ c.state }}, {{ c.officer }}. {{ c.notes }}</p>{% for e in ev %}<div><b>{{ e.kind }}</b> {{ e.at }}: {{ e.what }} (worth {{ e.pts }})</div>{% endfor %}{% for x in w %}<div style="background:#ffe9e4"><b>WARRANT</b> {{ x.kind }}, {{ x.state }}</div>{% endfor %}</html>`},
 db:{'cad.db':()=>mkdb({cases:['id INTEGER PRIMARY KEY, title TEXT, kind TEXT, state TEXT, officer TEXT, suspect TEXT, sure INT, opened TEXT, place TEXT, notes TEXT',[[401,'Goose bit council officer','assault','closed','DC Pike','Tyson',100,'11 Jun 14:20','Barnaby\'s Breakers','Goose declined to comment.'],[402,'Screens on Exchange Road showed a cat','computer','open','DI Doyle','unknown',10,'14 Jun 08:05','Brightside Media','Used the demo login. Complaints: none. Requests for the cat to come back: 61.']]],evidence:['id INTEGER PRIMARY KEY, kase INT, kind TEXT, what TEXT, at TEXT, pts INT, src TEXT',[[1,401,'witness','Four people and the goose','11 Jun 14:31',90,''],[2,402,'log','Login demo from an onion relay','14 Jun 09:12',5,'console']]],warrants:['id INTEGER PRIMARY KEY, kase INT, who TEXT, kind TEXT, at TEXT, state TEXT',[]],vehicles:['plate TEXT PRIMARY KEY, model TEXT, state TEXT, at TEXT',[]]})}});
cop('vault',11,'vault',[['backup','c0ld-storage-3am',{}],['mags','kL9$vane-orchid',{groups:['sudo']}]],{fw:[22],setup(h){h.put('/srv/copies',null,{u:1000,g:1000});h.put('/home/backup/README','cad.db comes here at 03:00. Seven are kept.\n',{u:1000,g:1000})}});
cam('cam-police',{lan:'police',oct:40,n:'Constabulary, evidence room',x:-118,z:-79,y:3,yaw:Math.PI*.7,pit:-.35,pass:'c0nst4bul4ry-9'});cam('cam-police2',{lan:'police',oct:41,n:'Constabulary, front desk',x:-150,z:-117,y:3.2,yaw:0,pit:-.35,pass:'c0nst4bul4ry-9'});
/* ---- the range: break this one, that's what it is for ---- */
net('under',{name:'The Undercroft',cidr:'10.0.13',ap:{ssid:'undercroft',pw:'ownthespace',pos:at('under')},admin:'admin:ask-nyx-nicely',kind:'range'});
dev('range1',{lan:'under',oct:101,host:'range-1',ver:'Ubuntu 22.04',rootpw:CR.H('md5','r1').slice(0,10),users:[['student','sunshine',{}]],pos:at('under'),org:'The Undercroft',setup(h){h.put('/etc/motd','THE RANGE, box 1. You are allowed. Read flag.txt, then find the one that belongs to root.\n');h.put('/home/student/flag.txt','moth{first_door}\n',{u:1000,g:1000});h.put('/root/flag.txt','moth{and_now_you_are_everyone}\n',{m:0o600});h.put('/usr/local/bin/cleanup.sh','#!/bin/bash\nrm -f /tmp/*.tmp\n',{m:0o777});h.put('/etc/cron.d/cleanup','* * * * * root /usr/local/bin/cleanup.sh\n')}});
dev('range2',{lan:'under',oct:102,host:'range-2',ver:'Ubuntu 22.04',rootpw:CR.H('md5','r2').slice(0,10),pos:at('under'),org:'The Undercroft',title:'Range 2',app:head('/srv/web/r2.db','practice')+`@app.route('/', methods=['GET', 'POST'])
def home():
    said = ''
    if request.method == 'POST':
        q = "SELECT * FROM users WHERE name = '%s' AND pass = '%s'" % (request.form['username'], request.form['password'])
        r = db().execute(q).fetchone()
        said = 'Hello ' + r['name'] + '. ' + r['flag'] if r else 'No.'
        with open('/var/log/range2.log', 'a') as f:
            f.write((r['name'] if r else '-') + ' ' + request.remote_addr + '\\n')
    return '<title>Range 2</title><body style="font:20px Georgia;padding:40px;background:#241a33;color:#efe6ff"><h1>Range 2</h1><p>Log in as anyone. Then get the flag that belongs to keeper.</p><form method=post><input name=username placeholder=username> <input name=password placeholder=password> <button>Try</button></form><p>' + said + '</p>'
`+run0(80,1),db:{'r2.db':()=>mkdb({users:['id INTEGER PRIMARY KEY, name TEXT, pass TEXT, flag TEXT',[[1,'guest','guest','(no flag for guests)'],[2,'keeper',CR.H('md5','kp'),'moth{quotes_are_doors}']]]})}});
/* ---- the ones only reachable the long way round ---- */
const onion=S1.onion=(id,name,o)=>{web(id,{names:[name],tls:false,cert:null,org:null,rootpw:CR.H('md5','on'+id),users:[],...o,title:null});NET.rec[name]=[{t:'A',v:id,p:80}];const d=NET.defs.get(id);d.ip=d.ip;return name};
S1.ON={jar:'nightjar4vtx2qml.onion',thimble:'thimble7wzkq9pd.onion',ink:'inkwell7q3xv.onion'};
onion('nightjar',S1.ON.jar,{app:head('jar.db','wide-mouth')+`@app.route('/')
def home():
    con = db()
    return render_template('home.html', jobs=con.execute("SELECT * FROM jobs WHERE state IN ('open', 'taken') ORDER BY id DESC").fetchall(), talk=con.execute('SELECT * FROM talk ORDER BY id DESC LIMIT 20').fetchall())

@app.route('/job/<int:i>', methods=['GET', 'POST'])
def job(i):
    con = db()
    if request.method == 'POST':
        con.execute("UPDATE jobs SET state = 'taken' WHERE id = ? AND state = 'open'", (i,))
        if request.form.get('proof'):
            con.execute('UPDATE jobs SET proof = ? WHERE id = ?', (request.form['proof'][:4000], i))
        con.commit()
        return redirect('/job/%d' % i)
    j = con.execute('SELECT * FROM jobs WHERE id = ?', (i,)).fetchone()
    if not j:
        abort(404)
    return render_template('job.html', j=j)
`+S1.run(5000),tpl:{'layout.html':`<!doctype html><html lang=en><meta charset=utf-8><title>nightjar</title><style>body{margin:0;background:#1c1a17;color:#cfc4ae;font:16px/1.6 "Courier New",Courier,monospace;padding:34px 40px 60px;max-width:860px}a{color:#e6b45a}h1{font-weight:400;font-size:30px;margin:0 0 6px}.j{padding:12px 0;border-top:1px dashed #5a5140}.p{color:#e6b45a}.t{color:#8f8570}textarea{width:100%;height:150px;background:#2a2620;color:#cfc4ae;border:0;padding:10px;font:inherit}button{background:#e6b45a;color:#1c1a17;border:0;padding:9px 18px;font:inherit;cursor:pointer}</style>{% block b %}{% endblock %}</html>`,'home.html':`{% extends "layout.html" %}{% block b %}<h1>nightjar</h1><p class=t>work, no names. paid in quarks when it is done, checked before it is paid.</p>{% for j in jobs %}<div class=j><a href="/job/{{ j.id }}">{{ j.title }}</a> <span class=p>{{ j.pay }} QRK</span>{% if j.state == 'taken' %} (yours){% endif %}<br><span class=t>{{ j.short }}</span></div>{% else %}<p>quiet tonight.</p>{% endfor %}<h1 style="margin-top:40px">talk</h1>{% for t in talk %}<p><b>{{ t.who }}</b>: {{ t.text }}</p>{% endfor %}{% endblock %}`,'job.html':`{% extends "layout.html" %}{% block b %}<p><a href="/">back</a></p><h1>{{ j.title }}</h1><p class=p>{{ j.pay }} QRK</p>{% for l in j.body.split('\\n') %}<p>{{ l }}</p>{% endfor %}{% if j.note %}<p class=p>{{ j.note }}</p>{% endif %}{% if j.state == 'open' %}<form method=post><button>take it</button></form>{% elif j.state == 'taken' and j.want %}<form method=post><p>{{ j.want }}</p><textarea name=proof>{{ j.proof or '' }}</textarea><button>hand it over</button></form>{% endif %}{% endblock %}`},
 db:{'jar.db':()=>mkdb({jobs:['id INTEGER PRIMARY KEY, title TEXT, short TEXT, body TEXT, pay REAL, state TEXT, want TEXT, proof TEXT, note TEXT, ref TEXT',[]],talk:['id INTEGER PRIMARY KEY, who TEXT, text TEXT',[[1,'finch','whoever put the cat on exchange road: respect'],[2,'nobody','reminder that hush keeps records for 90 days. it says so. in white. on white. size ten'],[3,'ladder','the cameras write to ONE machine. one. think about that'],[4,'marl','do not sell stolen cars to anyone who asks for the logbook'],[5,'finch','the lobster has a page called /fair and it is the funniest thing i have ever read'],[6,'nobody','a detective reads logs. if there is no log there is nothing to read. if there is a HOLE in the log, that is a log'],[7,'pike_','hi im new here. is this anonymous'],[8,'ladder','hello officer']]]})}});
onion('thimble',S1.ON.thimble,{app:head('shop.db','pin-cushion')+`@app.route('/')
def home():
    return render_template('home.html', rows=db().execute('SELECT * FROM products').fetchall())

@app.route('/buy/<sku>', methods=['POST'])
def buy(sku):
    con = db()
    p = con.execute('SELECT * FROM products WHERE sku = ?', (sku,)).fetchone()
    ref = 'X' + str(random.randint(100000, 999999))
    con.execute("INSERT INTO orders(ref, name, ship, items, total, paid, sent, at) VALUES (?, '', 'drop', ?, ?, 0, 0, ?)", (ref, json.dumps([sku]), p['price'], int(time.time())))
    con.commit()
    return redirect('/order/' + ref)

@app.route('/order/<ref>')
def order(ref):
    o = db().execute('SELECT * FROM orders WHERE ref = ?', (ref,)).fetchone()
    return render_template('order.html', o=o)

@app.route('/api/paid', methods=['POST'])
def paid():
    con = db()
    con.execute('UPDATE orders SET paid = 1 WHERE ref = ?', (request.form['ref'],))
    con.commit()
    return 'ok'
`+S1.run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>thimble</title><style>body{margin:0;background:#e9e4d4;color:#2a2730;font:16px/1.5 "American Typewriter","Courier New",monospace;padding:36px 44px}h1{font-weight:400;font-size:40px;margin:0}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:28px}.i{border-top:3px solid #7d2a4a;padding-top:10px}button{background:#7d2a4a;color:#e9e4d4;border:0;padding:8px 14px;font:inherit;cursor:pointer}</style><h1>thimble</h1><p>small useful things. left for you in a locker, nobody meets anybody.</p><div class=g>{% for p in rows %}<div class=i>{{ p.pic|safe }}<b>{{ p.name }}</b><p>{{ p.blurb }}</p><form method=post action="/buy/{{ p.sku }}"><button>{{ '%.2f'|format(p.price) }} QRK</button></form></div>{% endfor %}</div></html>`,'order.html':`<!doctype html><html lang=en><meta charset=utf-8><title>thimble</title><body style="margin:0;background:#e9e4d4;color:#2a2730;font:18px 'Courier New',monospace;padding:60px"><h1 style="font-weight:400">{{ o.ref }}</h1>{% if o.paid %}<p>station lockers. you will get a number.</p>{% else %}<a style="background:#7d2a4a;color:#e9e4d4;padding:12px 20px;text-decoration:none" href="pay:thimble?ref={{ o.ref }}&amount={{ '%.2f'|format(o.total) }}&coin=qrk">pay {{ '%.2f'|format(o.total) }} QRK</a>{% endif %}</html>`},
 db:{'shop.db':()=>mkdb({products:['sku TEXT PRIMARY KEY, name TEXT, price REAL, pic TEXT, blurb TEXT',Object.entries(S1.DARK).map(([k,g])=>[k,g.n,g.q,S1.pic(g.pic,120,g.col),g.d])],orders:['ref TEXT PRIMARY KEY, name TEXT, ship TEXT, items TEXT, total REAL, paid INT, sent INT, at INT',[]]})}});
onion('inkwell',S1.ON.ink,{app:head('ink.db','drip')+`@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        con = db()
        con.execute('INSERT INTO docs(text, at, read) VALUES (?, ?, 0)', (request.form['text'][:20000], int(time.time())))
        con.commit()
        return render_template('home.html', ok=True)
    return render_template('home.html', ok=False)
`+S1.run(5000),tpl:{'home.html':`<!doctype html><html lang=en><meta charset=utf-8><title>Inkwell</title><body style="margin:0;background:#0b4a3f;color:#f3f7f2;font:18px/1.6 Palatino,Georgia,serif;padding:60px;max-width:720px"><h1 style="font-size:46px;margin:0 0 10px">Inkwell</h1><p>The Ledger's back door. We do not know who you are, and we have made sure we cannot find out. Paste what you have.</p>{% if ok %}<p><b>Thank you. A reporter will read it today.</b></p>{% endif %}<form method=post><textarea name=text style="width:100%;height:240px;font:15px 'Courier New',monospace;padding:12px"></textarea><button style="background:#f3f7f2;color:#0b4a3f;border:0;padding:12px 24px;font:700 17px Georgia;cursor:pointer">Leave it here</button></form></html>`},db:{'ink.db':()=>mkdb({docs:['id INTEGER PRIMARY KEY, text TEXT, at INT, read INT',[]]})}});
/* post offices: every domain with people in it */
for(const p of FOLK.all){const d=p.mail.split('@')[1];if(!NET.dns(d,'MX').length){NET.dset(d,'MX','mail.'+d);if(['brindle.qtr','harbourmutual.qtr','constabulary.qtr'].includes(d))NET.dset(d,'TXT','v=spf1 ip4:'+NET.pubip('mx'+d)+' -all')}if(!WEB.MB[p.mail])WEB.MB[p.mail]={box:[],who:p.id}}
for(const d of['postbox.qtr','ledger.qtr','guildhall.qtr'])if(!NET.dns(d,'MX').length)NET.dset(d,'MX','mail.'+d);for(const a of['tips@ledger.qtr','hello@guildhall.qtr'])WEB.MB[a]=WEB.MB[a]||{box:[]};
for(const p of FOLK.all)if(p.id==='mags')NET.who[NET.lans['h-mags'].pub].keeps=true;
};
/* what the other shop sells, in Quarks */
S1.DARK={d_picks:{n:'pick set',q:.9,pic:'pick',d:'twelve picks, two tension bars, a practice lock. your fingers are the hard part.',f:{tool:'picks'}},d_burner:{n:'burner phone',q:.7,pic:'old',d:'no name on it. bin it when it has done one job.',f:{burner:1}},d_plates:{n:'clean plates',q:3.2,pic:'card',col:'#f1d94b',d:'belong to a car that belongs to nobody. for one vehicle.',f:{plates:1}},d_mask:{n:'plain clothes',q:.5,pic:'hood',d:'grey hood, scarf, nothing anybody would remember to mention.',f:{tool:'hood'}},d_vest:{n:'hi-vis and a clipboard',q:.6,pic:'vest',d:'walk in like you are late. nobody stops hi-vis.',f:{tool:'vest'}},d_jam:{n:'the hush box',q:9,pic:'wand',d:'every radio within thirty metres gives up for a minute. cameras, badges, phones, yours.',f:{tool:'jammer'}},d_relay:{n:'the long arm',q:14,pic:'reader',col:'#3a4a6a',d:'two boxes. one near the key, one near the car. they introduce each other.',f:{tool:'relay'}},d_safe:{n:'container 40-117',q:90,pic:'box',d:'a room on no list. the docks. power from a lamp-post.',f:{home:'safe'}},d_list:{n:'word list, 40,000 lines',q:1.1,pic:'usb',d:'passwords from places that should have been more careful, sorted by how often.',f:{list:1}}};
/* build it all, in the order things depend on each other */
S1.build=saved=>{S1.LIST.length=0;for(const k in CAMS)delete CAMS[k];for(const k in WEB.MB)delete WEB.MB[k];NET.reset(saved);for(const k in NET.vpns)delete NET.vpns[k];S1.shops();S1.pouch();S1.ledger();S1.perch();S1.shed();S1.quark();S1.fairplay();S1.gigwell();S1.vpns();if(S1.cold)S1.cold();if(S1.outer)S1.outer();S1.tern();S1.targets();if(S1.guides)S1.guides();if(S1.letters)S1.letters();S1.lantern();NET.dset('archive.quarter.qtr','A',NET.pubip('archive'));NET.dset('postbox.qtr','TXT','v=spf1 include:postbox ~all')};
})();
