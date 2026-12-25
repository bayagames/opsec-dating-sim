/* Runs every ```sh box in src/guides.md inside the game's own computers, without a browser, and prints what each one said.
     node tools/guidetest.js            all guides, only the boxes that failed or complained
     node tools/guidetest.js -v sqli    one guide, everything
   Words after ```sh: skip (needs a person, a place or a running program), lan=ID (go there and join its Wi-Fi first),
   on=HOST as=USER (typed on that computer), wait (let a minute pass first), tor (needs the tor service), vps (on a rented
   server). Python boxes are run too: a guide must not teach code that does not work. */
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../src/');
const args=process.argv.slice(2),V=args.includes('-v'),only=args.filter(a=>a[0]!=='-');
global.S=null;global.toast=()=>{};global.WD={reg:'city',x:-123,z:-228,y:.12};
global.CT={t:540,get h(){return this.t%1440/60},get day(){return Math.floor(this.t/1440)+1},hm(t){const m=((t===undefined?this.t:t)%1440);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')},wd(t){return['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][Math.floor((t??this.t)/1440)%7]}};
global.CARS={PAINTS:['#fff'],plate:()=>'QT26 ABC',SPEC:new Proxy({},{get:()=>({n:'car'})})};
const src=fs.readdirSync(D).filter(f=>/^2[0-8]\w*\.js$|^30_eco\.js$/.test(f)).sort().map(f=>fs.readFileSync(D+f,'utf8')).join('\n').replace(/^const ([A-Z][A-Z0-9]{1,5})=/gm,'var $1=');(0,eval)(src);
NET.speed=0;const fresh=()=>{CT.t=540;Object.assign(WD,{x:-123,z:-228});S={h:'sam',money:62,city:ECO.fresh({name:'Sam Okafor',user:'sam',pw:'moth',host:'moth'})};ECO.build();NET.speed=0};
const cut=s=>s.replace(/\x1b\[[0-9;]*m/g,'').replace(/<style>[\s\S]*?<\/style>/g,'<style/>').replace(/data:image[^"']+/g,'data:..').replace(/<svg[\s\S]*?<\/svg>/g,'<svg/>').split('\n').slice(0,V?60:14).map(l=>l.slice(0,V?400:200)).join('\n');
const guides=('\n'+fs.readFileSync(D+'guides.md','utf8')).split('\n=== ').slice(1).map(g=>{const i=g.indexOf('\n'),[id,k,t]=g.slice(0,i).split('|').map(x=>x.trim());return{id,k,t,b:g.slice(i+1).replace(/\{user\}/g,'sam')}});
(async()=>{let n=0,bad=0;const ids=new Set(guides.map(g=>g.id));
for(const g of guides){if(only.length&&!only.includes(g.id))continue;fresh();let vps=null;const cwd={};
 for(const m of g.b.matchAll(/\]\(guide:(\w+)\)/g))if(!ids.has(m[1])){bad++;console.log(`${g.id}: links to a guide that is not there: ${m[1]}`)}
 for(const m of g.b.matchAll(/```(\w+)([^\n]*)\n([\s\S]*?)\n```/g)){const[,lang,o,code]=m;const opt=k=>(new RegExp('\\b'+k+'=(\\S+)').exec(o)||[])[1];if(lang==='sh'&&/\bskip\b/.test(o)||!/^(sh|py)$/.test(lang))continue;n++;
  let id='me',u='sam';if(opt('lan')){const p=TOWN.P[NET.lans[opt('lan')].id]||{};const a=NET.aps.find(a=>a.lan===opt('lan'));Object.assign(WD,{x:p.dx??a.pos.x,z:p.dz??a.pos.z});if(NET.H('me').lan!==opt('lan')){const r=await SH.exec(NET.H('me'),'sam',`nmcli dev wifi connect "${a.ssid}" password "${a.pw0||a.pw||''}"`);if(r.code)console.log(g.id,'JOIN',r.out+r.err)}}
  if(opt('on')){id=opt('on');u=opt('as')}if(/\bvps\b/.test(o)){if(!vps){const K=S.city;K.vps.push({id:'vps1',k:'vps_chick',n:'yourname',pw:'x',due:9e9});ECO.pack();const s=JSON.parse(JSON.stringify(S.city));S.city=s;ECO.build();NET.speed=0;vps=1}id='vps1';u='root'}
  if(/\bwait\b/.test(o))for(let i=0;i<3;i++){CT.t++;ECO.clock();for(const h of NET.live.values())SH.cron(h);await new Promise(r=>setTimeout(r,20))}
  if(/\btor\b/.test(o)&&!NET.H('me').ports[9050])await SH.exec(NET.H('me'),'root','apt install -y tor torsocks >/dev/null; systemctl start tor');
  const h=NET.H(id);h.sudoT={[u]:9e15};let r;const c=lang==='py'?`cat > /tmp/g.py <<'PYEND'\n${code}\nPYEND\npython3 /tmp/g.py`:`cd ${cwd[id+u]||'~'}\n${code}\nEC=$?\npwd > /tmp/.cwd\nexit $EC`;
  if(lang==='py'&&/session|db\(\)|db\.execute|abort|name, password/.test(code)&&!/^def|^print/m.test(code)){n--;continue}
  const t0=Date.now();try{r=await Promise.race([SH.exec(h,u,c),new Promise(q=>setTimeout(()=>q({out:'',err:'STILL RUNNING AFTER 20 s',code:99}),2e4))])}catch(e){r={out:'',err:'CRASH '+e.stack,code:98}}
  const w=h.raw('/tmp/.cwd');if(w)cwd[id+u]=String(w.c).trim();const f=r.code||r.err.replace(/^\s+"sam <.*$/gm,'').replace(/^(Cloning into|remote:|Receiving objects|Resolving|Connection to \S+ \d+ port .* succeeded|Using default input|Loaded \d+ password|Press Ctrl-C|\d+g |Use the "--show"|Session completed|Created symlink|gpg: encrypted with|\s+"sam <\s*% Total|WARNING: apt).*$/gm,'').trim();if(f)bad++;
  if(f||V)console.log(`\n${f?'!!':'ok'} ${g.id} [${id}] exit ${r.code} ${Date.now()-t0} ms\n${code.split('\n').map(l=>'   $ '+l).join('\n')}\n${cut(r.out)}${r.err?'\nerr: '+cut(r.err):''}`)}}
console.log(`\n${guides.length} guides, ${n} boxes run, ${bad} to look at`);process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(2)});
