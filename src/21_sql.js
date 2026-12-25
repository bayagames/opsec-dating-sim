/* ============ DATABASES ============
   A small SQLite: it parses and runs the text it's given, exactly as given. That matters, because the sites in this city
   that build their queries by gluing strings together are open to injection for the real reason, not because a flag says so.
   A database is plain data: {t:{users:{c:[{n,t,pk,nn,uq,d}],r:[[...]],ai,sql}}}, so it saves with everything else. */
const SQL=(()=>{
const err=m=>{const e=Error(m);e.sql=1;return e};
const KW=new Set('select from where and or not in like glob between is null as on join left inner cross outer natural group by having order limit offset union all except intersect distinct insert into values update set delete create table drop alter add column rename to if exists primary key unique default autoincrement case when then else end cast pragma begin commit rollback transaction replace ignore asc desc using check references index view vacuum explain collate isnull notnull with escape'.split(' '));
function lex(s){const o=[];let i=0;const n=s.length;while(i<n){const c=s[i];
 if(/\s/.test(c)){i++;continue}
 if(c==='-'&&s[i+1]==='-'){while(i<n&&s[i]!=='\n')i++;continue}
 if(c==='/'&&s[i+1]==='*'){const e=s.indexOf('*/',i+2);i=e<0?n:e+2;continue}
 if(c==="'"){let j=i+1,v='';for(;;){if(j>=n){o.push({k:'x',x:s.slice(i)});return o}if(s[j]==="'"){if(s[j+1]==="'"){v+="'";j+=2;continue}break}v+=s[j++]}o.push({k:'s',v,x:s.slice(i,j+1)});i=j+1;continue}
 if(c==='"'||c==='`'||c==='['){const q=c==='['?']':c,j=s.indexOf(q,i+1);if(j<0){o.push({k:'x',x:s.slice(i)});return o}o.push({k:'i',v:s.slice(i+1,j),q:c==='"',x:s.slice(i,j+1)});i=j+1;continue}
 let m=/^(0x[0-9a-f]+|(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)/i.exec(s.slice(i,i+40));if(m){const v=/^0x/i.test(m[0])?parseInt(m[0],16):+m[0];o.push({k:'n',v,f:/[.e]/i.test(m[0])&&!/^0x/i.test(m[0]),x:m[0]});i+=m[0].length;if(/[a-z_]/i.test(s[i]||'')){o.push({k:'x',x:m[0]+/^\w*/.exec(s.slice(i))[0]});return o}continue}
 m=/^[A-Za-z_\u0080-\uffff][\w$\u0080-\uffff]*/.exec(s.slice(i,i+200));if(m){const l=m[0].toLowerCase();o.push(KW.has(l)?{k:'k',v:l,x:m[0]}:{k:'i',v:m[0],x:m[0]});i+=m[0].length;continue}
 m=/^(\|\||<=|>=|<>|!=|==|<<|>>|[-+*\/%=<>(),.;&|~])/.exec(s.slice(i,i+2));if(m){o.push({k:'o',v:m[0],x:m[0]});i+=m[0].length;continue}
 if(c==='?'){o.push({k:'p',v:null,x:c});i++;continue}
 m=/^[:@$]\w+/.exec(s.slice(i,i+60));if(m){o.push({k:'p',v:m[0].slice(1),x:m[0]});i+=m[0].length;continue}
 o.push({k:'x',x:c});return o}
 return o}
function parse(src){const t=lex(src);let p=0,pn=0;const out=[];
 const pk=()=>t[p],bad=()=>{throw err(t[p]&&t[p].k==='x'?'unrecognized token: "'+t[p].x+'"':t[p]?'near "'+t[p].x+'": syntax error':'incomplete input')};
 const isK=(...w)=>t[p]&&t[p].k==='k'&&w.includes(t[p].v),isO=v=>t[p]&&t[p].k==='o'&&t[p].v===v;
 const K=w=>{if(isK(w)){p++;return true}return false},O=v=>{if(isO(v)){p++;return true}return false};
 const nK=w=>{if(!K(w))bad()},nO=v=>{if(!O(v))bad()};
 const SOFT=new Set('replace key index view check ignore column add rename to if end begin asc desc all cast glob like left'.split(' '));
 const id=()=>{const x=t[p];if(x&&(x.k==='i'||x.k==='s'||(x.k==='k'&&SOFT.has(x.v)))){p++;return x.k==='k'?x.x:x.v}bad()};
 const list=f=>{const a=[f()];while(O(','))a.push(f());return a};
 function expr(){return or()}
 function or(){let a=and();while(K('or'))a={t:'or',a,b:and()};return a}
 function and(){let a=not();while(K('and'))a={t:'and',a,b:not()};return a}
 function not(){if(isK('not')&&!(t[p+1]&&t[p+1].k==='k'&&t[p+1].v==='exists')){p++;return{t:'not',a:not()}}return cmp()}
 function cmp(){let a=rel();for(;;){
  if(O('=')||O('=='))a={t:'b',o:'=',a,b:rel()};else if(O('!=')||O('<>'))a={t:'b',o:'!=',a,b:rel()};
  else if(isK('is')){p++;const n=K('not');a={t:'is',n,a,b:rel()}}
  else if(K('isnull'))a={t:'is',a,b:{t:'v',v:null}};else if(K('notnull'))a={t:'is',n:1,a,b:{t:'v',v:null}};
  else{let q=p,n=false;if(isK('not')&&t[p+1]&&t[p+1].k==='k'&&['in','like','between','glob','null'].includes(t[p+1].v)){p++;n=true}
   if(n&&K('null'))a={t:'is',n:1,a,b:{t:'v',v:null}};
   else if(K('like')){const b=rel();a={t:'like',n,a,b,e:K('escape')?rel():null}}else if(K('glob'))a={t:'glob',n,a,b:rel()};
   else if(K('between')){const lo=rel();nK('and');a={t:'btw',n,a,lo,hi:rel()}}
   else if(K('in')){if(O('(')){if(isK('select')||isK('values')){const s=select();nO(')');a={t:'in',n,a,s}}else{const l=isO(')')?[]:list(expr);nO(')');a={t:'in',n,a,l}}}else a={t:'in',n,a,s:{t:'sel',core:[{cols:[{star:1}],from:[{n:id(),as:null}]}],ops:[]}}}
   else{p=q;return a}}}}
 function rel(){let a=bit();for(;;){const o=t[p]&&t[p].k==='o'&&['<','<=','>','>='].includes(t[p].v)&&t[p].v;if(!o)return a;p++;a={t:'b',o,a,b:bit()}}}
 function bit(){let a=add();for(;;){const o=t[p]&&t[p].k==='o'&&['&','|','<<','>>'].includes(t[p].v)&&t[p].v;if(!o)return a;p++;a={t:'b',o,a,b:add()}}}
 function add(){let a=mul();for(;;){const o=isO('+')?'+':isO('-')?'-':0;if(!o)return a;p++;a={t:'b',o,a,b:mul()}}}
 function mul(){let a=con();for(;;){const o=isO('*')?'*':isO('/')?'/':isO('%')?'%':0;if(!o)return a;p++;a={t:'b',o,a,b:con()}}}
 function con(){let a=un();while(O('||'))a={t:'b',o:'||',a,b:un()};if(K('collate'))id();return a}
 function un(){if(O('-'))return{t:'neg',a:un()};if(O('+'))return un();if(O('~'))return{t:'inv',a:un()};return prim()}
 function prim(){const x=t[p];if(!x)bad();
  if(x.k==='n'||x.k==='s'){p++;return{t:'v',v:x.v,x:x.x,fl:x.f}}
  if(x.k==='p'){p++;return{t:'p',n:x.v===null?pn++:x.v}}
  if(O('(')){if(isK('select')||isK('values')){const s=select();nO(')');return{t:'sub',s}}const e=expr();if(isO(',')){const l=[e];while(O(','))l.push(expr());nO(')');return{t:'row',l}}nO(')');return e}
  if(K('null'))return{t:'v',v:null,x:x.x};
  if(isK('not','exists')){const n=K('not');nK('exists');nO('(');const s=select();nO(')');return{t:'ex',n,s}}
  if(K('case')){const b=isK('when')?null:expr(),w=[];while(K('when')){const c=expr();nK('then');w.push([c,expr()])}if(!w.length)bad();const e=K('else')?expr():null;nK('end');return{t:'case',b,w,e}}
  if(K('cast')){nO('(');const a=expr();nK('as');const ty=id();nO(')');return{t:'cast',a,ty:ty.toUpperCase()}}
  if(x.k==='i'||(x.k==='k'&&SOFT.has(x.v))){const nx=t[p+1];
   if(nx&&nx.k==='o'&&nx.v==='('){p+=2;const n=x.x.toLowerCase();if(O('*')){nO(')');return{t:'f',n,star:1,a:[]}}const d=K('distinct'),a=isO(')')?[]:list(expr);nO(')');return{t:'f',n,a,d}}
   p++;if(O('.')){if(O('*'))return{t:'star',of:x.v};return{t:'c',tb:x.v,n:id(),x:x.v}}
   return{t:'c',n:x.v,q:x.q}}
  bad()}
 function core(){if(K('values')){const r=list(()=>{nO('(');const l=list(expr);nO(')');return l});return{vals:r}}
  nK('select');const c={distinct:K('distinct')||(K('all'),false)};c.cols=list(()=>{if(O('*'))return{star:1};const s=p,e=expr();if(e.t==='star')return{star:1,of:e.of};let as=null;const txt=src.slice?t.slice(s,p).map(x=>x.x).join(''):'';if(K('as'))as=id();else if(t[p]&&(t[p].k==='i'||t[p].k==='s'))as=id();return{e,as,txt}});
  if(K('from')){c.from=[src1()];for(;;){if(O(',')){c.from.push(Object.assign(src1(),{j:'cross'}));continue}let j=null;if(K('left')){K('outer');j='left'}else if(K('inner'))j='inner';else if(K('cross'))j='cross';if(!K('join')){if(j)bad();break}const s=src1();s.j=j||'inner';if(K('on'))s.on=expr();else if(K('using')){nO('(');s.using=list(id);nO(')')}c.from.push(s)}}
  if(K('where'))c.where=expr();if(K('group')){nK('by');c.group=list(expr);if(K('having'))c.having=expr()}return c}
 function src1(){if(O('(')){const s=select();nO(')');K('as');return{s,as:t[p]&&t[p].k==='i'?id():null}}const n=id();let as=null;if(O('.'))return{n:id(),as};if(K('as'))as=id();else if(t[p]&&t[p].k==='i')as=id();return{n,as}}
 function select(){const s={t:'sel',core:[core()],ops:[]};while(isK('union','except','intersect')){const o=t[p++].v;s.ops.push(o==='union'&&K('all')?'all':o);s.core.push(core())}
  if(K('order')){nK('by');s.order=list(()=>{const e=expr();if(K('collate'))id();const d=K('desc');if(!d)K('asc');return{e,d}})}if(K('limit')){s.limit=expr();if(K('offset'))s.offset=expr();else if(O(',')){s.offset=s.limit;s.limit=expr()}}return s}
 function coldef(){const c={n:id(),t:''};while(t[p]&&t[p].k==='i')c.t+=(c.t?' ':'')+t[p++].v.toUpperCase();if(c.t&&O('(')){while(!O(')')){if(!t[p])bad();p++}}
  for(;;){if(K('primary')){nK('key');K('asc')||K('desc');c.pk=1;if(K('autoincrement'))c.ai=1}else if(K('not')){nK('null');c.nn=1}else if(K('null'));else if(K('unique'))c.uq=1;else if(K('default')){if(O('(')){c.d=expr();nO(')')}else c.d=un()}else if(K('check')){nO('(');expr();nO(')')}else if(K('references')){id();if(O('(')){list(id);nO(')')}}else if(K('collate'))id();else break}return c}
 function stmt(){if(isK('select','values'))return select();const s0=p;
  if(isK('insert','replace')){let m=K('replace')?'replace':(p++,null);if(!m&&K('or'))m=K('replace')?'replace':K('ignore')?'ignore':bad();nK('into');const s={t:'ins',n:id(),m};if(O('(')){s.cols=list(id);nO(')')}if(K('default')){nK('values');s.vals=[[]];s.cols=[]}else s.sel=select();return s}
  if(K('update')){const s={t:'upd',n:id()};nK('set');s.set=list(()=>{const n=id();nO('=');return[n,expr()]});if(K('where'))s.where=expr();return s}
  if(K('delete')){nK('from');const s={t:'del',n:id()};if(K('where'))s.where=expr();return s}
  if(K('create')){if(K('unique'));if(K('index')){if(K('if')){nK('not');nK('exists')}const n=id();nK('on');id();nO('(');list(expr);nO(')');return{t:'nop',ix:n}}nK('table');const s={t:'crt'};if(K('if')){nK('not');nK('exists');s.ine=1}s.n=id();if(K('as')){s.as=select();return s}nO('(');s.c=[];do{if(isK('primary')){p++;nK('key');nO('(');s.cpk=list(id);nO(')')}else if(isK('unique')&&t[p+1]&&t[p+1].v==='('){p+=2;s.cuq=(s.cuq||[]).concat([list(id)]);nO(')')}else if(t[p]&&/^foreign$/i.test(t[p].x)){while(t[p]&&!isK('references'))p++;p++;id();if(O('(')){list(id);nO(')')}}else s.c.push(coldef())}while(O(','));nO(')');s.sql=t.slice(s0,p).map(x=>x.x).join(' ').replace(/ ([,)])/g,'$1').replace(/\( /g,'(');return s}
  if(K('drop')){if(!K('table'))nK('index');const s={t:'drop'};if(K('if')){nK('exists');s.ie=1}s.n=id();return s}
  if(K('alter')){nK('table');const s={t:'alt',n:id()};if(K('add')){K('column');s.add=coldef()}else{nK('rename');if(K('to'))s.to=id();else{K('column');s.from=id();nK('to');s.col=id()}}return s}
  if(K('pragma')){const n=id();let a=null;if(O('(')){a=id();nO(')')}else if(O('=')){p++}return{t:'prag',n:n.toLowerCase(),a}}
  if(isK('begin','commit','rollback','vacuum','end')){p++;K('transaction');return{t:'nop'}}
  bad()}
 while(p<t.length){if(O(';'))continue;const s=stmt();s.np=pn;out.push(s);if(p<t.length&&!O(';'))bad()}
 return out}
/* ---- values: null, number, text, bytes ---- */
const isNum=v=>typeof v==='number',num=v=>{if(v===null)return null;if(isNum(v))return v;const m=/^\s*[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?/i.exec(String(v));return m?+m[0]:0};
const str=v=>v===null?null:isNum(v)?(Number.isInteger(v)?String(v):String(+v.toPrecision(15))):v instanceof Uint8Array?CR.T(v):String(v);
const rk=v=>v===null?0:isNum(v)?1:typeof v==='string'?2:3;
const cmp=(a,b)=>{const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===3){a=CR.hex(a);b=CR.hex(b)}return a<b?-1:a>b?1:0};
const truth=v=>v===null?null:num(v)!==0;
const like=(p,s,ic,e)=>{let r='';for(let i=0;i<p.length;i++){const c=p[i];if(e&&c===e){r+=p[++i].replace(/[^\w\s]/g,'\\$&');continue}r+=ic?(c==='%'?'[^]*':c==='_'?'[^]':c.replace(/[^\w\s]/g,'\\$&')):(c==='*'?'[^]*':c==='?'?'[^]':c.replace(/[^\w\s\[\]]/g,'\\$&'))}return new RegExp('^'+r+'$',ic?'i':'').test(s)};
const AGG=new Set(['count','sum','avg','min','max','group_concat','total']);
const hasAgg=e=>{if(!e||typeof e!=='object')return false;if(Array.isArray(e))return e.some(hasAgg);if(e.t==='sel')return false;if(e.t==='f'&&AGG.has(e.n)&&!((e.n==='min'||e.n==='max')&&e.a.length>1))return true;return Object.values(e).some(v=>v&&typeof v==='object'&&hasAgg(v))};
let NOW=()=>new Date();
const dt=(a,f)=>{let d;const s=str(a[0]===undefined?'now':a[0]);if(s===null)return null;if(s==='now')d=new Date(NOW());else if(/^\d+(\.\d+)?$/.test(s))d=new Date(+s*1000);else d=new Date(s.replace(' ','T')+(s.length>10?'Z':'T00:00:00Z'));for(const m of a.slice(1)){const q=/^([+-]?\d+)\s*(second|minute|hour|day|month|year)s?$/i.exec(str(m)||'');if(q){const n=+q[1],u=q[2].toLowerCase();if(u==='month')d.setUTCMonth(d.getUTCMonth()+n);else if(u==='year')d.setUTCFullYear(d.getUTCFullYear()+n);else d=new Date(+d+n*{second:1e3,minute:6e4,hour:36e5,day:864e5}[u])}}if(isNaN(d))return null;return f(d)};
const P2=n=>String(n).padStart(2,'0'),isoD=d=>d.toISOString().slice(0,10),isoT=d=>d.toISOString().slice(11,19);
const FN={length:a=>a===null?null:str(a).length,upper:a=>a===null?null:str(a).toUpperCase(),lower:a=>a===null?null:str(a).toLowerCase(),abs:a=>a===null?null:Math.abs(num(a)),round:(a,n)=>{if(a===null)return null;const k=10**(n||0);return Math.round(num(a)*k)/k},
 substr:(s,i,n)=>{if(s===null||i===null)return null;s=str(s);i=num(i);let b=i>0?i-1:i<0?Math.max(0,s.length+i):0;if(n===undefined)return s.slice(b);n=num(n);if(i===0)n--;return n<0?s.slice(Math.max(0,b+n),b):s.slice(b,b+n)},
 coalesce:(...a)=>{for(const v of a)if(v!==null)return v;return null},nullif:(a,b)=>cmp(a,b)===0?null:a,iif:(c,a,b)=>truth(c)?a:b,instr:(a,b)=>a===null||b===null?null:str(a).indexOf(str(b))+1,replace:(a,b,c)=>a===null?null:str(b)===''?str(a):str(a).split(str(b)).join(str(c)),
 trim:(a,c)=>{if(a===null)return null;a=str(a);if(c===undefined)return a.trim();const s=new Set(str(c));let i=0,j=a.length;while(i<j&&s.has(a[i]))i++;while(j>i&&s.has(a[j-1]))j--;return a.slice(i,j)},ltrim:a=>a===null?null:str(a).trimStart(),rtrim:a=>a===null?null:str(a).trimEnd(),
 hex:a=>CR.hex(CR.B(a===null?'':a instanceof Uint8Array?a:str(a))).toUpperCase(),unicode:a=>a===null||str(a)===''?null:str(a).codePointAt(0),char:(...a)=>String.fromCodePoint(...a.map(num)),typeof:a=>a===null?'null':isNum(a)?(Number.isInteger(a)?'integer':'real'):a instanceof Uint8Array?'blob':'text',quote:a=>a===null?'NULL':isNum(a)?str(a):"'"+str(a).replace(/'/g,"''")+"'",
 random:()=>Math.floor(Math.random()*2**52),sqlite_version:()=>'3.45.1',md5:a=>CR.H('md5',str(a)),sha1:a=>CR.H('sha1',str(a)),changes:()=>0,last_insert_rowid:()=>0,
 min:(...a)=>a.includes(null)?null:a.reduce((x,y)=>cmp(x,y)<=0?x:y),max:(...a)=>a.includes(null)?null:a.reduce((x,y)=>cmp(x,y)>=0?x:y),
 date:(...a)=>dt(a,isoD),time:(...a)=>dt(a,isoT),datetime:(...a)=>dt(a,d=>isoD(d)+' '+isoT(d)),strftime:(f,...a)=>dt(a,d=>str(f).replace(/%(.)/g,(m,c)=>({Y:d.getUTCFullYear(),m:P2(d.getUTCMonth()+1),d:P2(d.getUTCDate()),H:P2(d.getUTCHours()),M:P2(d.getUTCMinutes()),S:P2(d.getUTCSeconds()),s:Math.floor(d/1000),w:d.getUTCDay()}[c]??m))),
 printf:(f,...a)=>{let i=0;return str(f).replace(/%(\d*)(?:\.(\d+))?([sdif%])/g,(m,w,p,c)=>{if(c==='%')return'%';const v=a[i++];let o=c==='s'?str(v)??'':c==='f'?num(v).toFixed(p===undefined?6:+p):String(Math.trunc(num(v)));return o.padStart(+w||0,w[0]==='0'?'0':' ')})}};
FN.ifnull=FN.coalesce;FN.substring=FN.substr;FN.format=FN.printf;FN.concat=(...a)=>a.map(v=>str(v)??'').join('');
const aff=(v,t)=>{if(v===null||v instanceof Uint8Array)return v;if(/INT/.test(t)){if(isNum(v))return v;return /^\s*[+-]?\d+(\.0*)?\s*$/.test(v)?+v:v}if(/CHAR|CLOB|TEXT/.test(t))return str(v);if(/REAL|FLOA|DOUB|NUM|DEC|BOOL|DATE/.test(t)&&!isNum(v)&&/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*$/i.test(v))return +v;return typeof v==='boolean'?+v:v};
const MASTER={c:['type','name','tbl_name','rootpage','sql'].map(n=>({n,t:'TEXT'}))};
function run(db,sql,params,multi){db.t=db.t||{};const st=parse(sql);if(!st.length)return{cols:[],rows:[],changes:0,lastId:db.last||0};if(st.length>1&&!multi)throw err('You can only execute one statement at a time.');
 const P=params||[],np=st.reduce((n,s)=>Math.max(n,s.np||0),0);if(Array.isArray(P)&&np!==P.length)throw err(`Incorrect number of bindings supplied. The current statement uses ${np}, and there are ${P.length} supplied.`);
 const tab=n=>{const k=Object.keys(db.t).find(k=>k.toLowerCase()===n.toLowerCase());if(k)return[db.t[k],k];if(/^sqlite_(master|schema)$/i.test(n))return[{c:MASTER.c,r:Object.entries(db.t).map(([k,t],i)=>['table',k,k,i+2,t.sql||mkSql(k,t)])},'sqlite_master',1];throw err('no such table: '+n)};
 // a row set in scope: list of {as, cols, row}; outer scopes chain through .up
 function find(e,E){const n=e.n.toLowerCase();for(let s=E;s;s=s.up){if(e.tb===undefined&&s.alias&&s.alias.has(n)&&s.useAlias)return s.alias.get(n)();let hit=0,v;for(const q of s.src){if(e.tb!==undefined&&q.as.toLowerCase()!==e.tb.toLowerCase())continue;let i=q.cols.findIndex(c=>c.toLowerCase()===n);if(i<0&&n==='rowid'&&q.tb){i=q.tb.c.findIndex(c=>c.pk&&/INT/.test(c.t));if(i<0){hit++;v=q.row?(q.tb.r.indexOf(q.row)+1):null;continue}}if(i>=0){if(hit&&!q.nat)throw err('ambiguous column name: '+e.n);if(!hit)v=q.row?q.row[i]:null;hit++}}if(hit)return v;if(e.tb===undefined&&s.alias&&s.alias.has(n))return s.alias.get(n)()}
  if(e.q)return e.n;throw err('no such column: '+(e.tb!==undefined?e.tb+'.':'')+e.n)}
 function ev(e,E){switch(e.t){
  case'v':return e.v;case'p':{const v=Array.isArray(P)?P[e.n]:P[e.n];if(v===undefined)throw err('You did not supply a value for binding '+(isNum(e.n)?e.n+1:':'+e.n)+'.');return typeof v==='boolean'?+v:v}
  case'c':return find(e,E);case'neg':{const v=ev(e.a,E);return v===null?null:-num(v)}case'inv':{const v=ev(e.a,E);return v===null?null:~num(v)}
  case'or':{const a=truth(ev(e.a,E));if(a)return 1;const b=truth(ev(e.b,E));return b?1:a===null||b===null?null:0}
  case'and':{const a=truth(ev(e.a,E));if(a===false)return 0;const b=truth(ev(e.b,E));return b===false?0:a===null||b===null?null:1}
  case'not':{const a=truth(ev(e.a,E));return a===null?null:+!a}
  case'is':{const r=cmp(ev(e.a,E),ev(e.b,E))===0;return +(e.n?!r:r)}
  case'b':{let a=ev(e.a,E),b=ev(e.b,E);if(a===null||b===null)return null;switch(e.o){case'||':return str(a)+str(b);case'+':return num(a)+num(b);case'-':return num(a)-num(b);case'*':return num(a)*num(b);case'/':{const x=num(a),y=num(b);if(!y)return null;return Number.isInteger(x)&&Number.isInteger(y)&&!e.b.fl&&!e.a.fl?Math.trunc(x/y):x/y}case'%':{const y=Math.trunc(num(b));return y?Math.trunc(num(a))%y:null}case'&':return num(a)&num(b);case'|':return num(a)|num(b);case'<<':return num(a)*2**num(b);case'>>':return Math.floor(num(a)/2**num(b))}
   // a number column against quoted digits compares as numbers, like the real thing
   if(isNum(a)&&typeof b==='string'&&/^\s*[+-]?[\d.]+\s*$/.test(b)&&e.a.t==='c')b=+b;else if(isNum(b)&&typeof a==='string'&&/^\s*[+-]?[\d.]+\s*$/.test(a)&&(e.b.t==='c'||e.a.t==='c'))a=+a;
   const c=cmp(a,b);return +(e.o==='='?c===0:e.o==='!='?c!==0:e.o==='<'?c<0:e.o==='<='?c<=0:e.o==='>'?c>0:c>=0)}
  case'like':case'glob':{const a=ev(e.a,E),b=ev(e.b,E);if(a===null||b===null)return null;const r=like(str(b),str(a),e.t==='like',e.e?str(ev(e.e,E)):null);return +(e.n?!r:r)}
  case'btw':{const a=ev(e.a,E),l=ev(e.lo,E),h=ev(e.hi,E);if(a===null||l===null||h===null)return null;const r=cmp(a,l)>=0&&cmp(a,h)<=0;return +(e.n?!r:r)}
  case'in':{const a=ev(e.a,E);let l;if(e.s){const r=sel(e.s,E);if(r.cols.length!==1)throw err(`sub-select returns ${r.cols.length} columns - expected 1`);l=r.rows.map(x=>x[0])}else l=e.l.map(x=>ev(x,E));if(a===null)return null;let nl=0;for(let v of l){if(v===null){nl=1;continue}if(isNum(a)&&typeof v==='string'&&/^[\d.]+$/.test(v))v=+v;if(cmp(a,v)===0)return e.n?0:1}return nl?null:e.n?1:0}
  case'ex':{const r=sel(e.s,E).rows.length>0;return +(e.n?!r:r)}
  case'sub':{const r=sel(e.s,E);if(r.cols.length!==1)throw err(`sub-select returns ${r.cols.length} columns - expected 1`);return r.rows.length?r.rows[0][0]:null}
  case'case':{if(e.b){const b=ev(e.b,E);for(const[c,v]of e.w){const x=ev(c,E);if(b!==null&&x!==null&&cmp(b,x)===0)return ev(v,E)}}else for(const[c,v]of e.w)if(truth(ev(c,E)))return ev(v,E);return e.e?ev(e.e,E):null}
  case'cast':{const v=ev(e.a,E);if(v===null)return null;return/INT/.test(e.ty)?Math.trunc(num(v)):/REAL|FLOA|DOUB|NUM/.test(e.ty)?num(v):str(v)}
  case'f':{if(AGG.has(e.n)&&!((e.n==='min'||e.n==='max')&&e.a.length>1)){const g=E&&E.grp;if(!g)throw err('misuse of aggregate function '+e.n.toUpperCase()+'()');
    if(e.star)return g.length;const sv=E.src.map(q=>q.row);let v=[];for(const r of g){E.src.forEach((q,i)=>q.row=r[i]);const G0=E.grp;E.grp=null;const x=ev(e.a[0],E);E.grp=G0;if(x!==null)v.push(x)}let sep=',';if(e.n==='group_concat'&&e.a[1])sep=str(ev(e.a[1],E));E.src.forEach((q,i)=>q.row=sv[i]);if(e.d){const s=new Set();v=v.filter(x=>{const k=rk(x)+':'+str(x);if(s.has(k))return false;s.add(k);return true})}
    switch(e.n){case'count':return v.length;case'sum':return v.length?v.reduce((a,b)=>a+num(b),0):null;case'total':return v.reduce((a,b)=>a+num(b),0);case'avg':return v.length?v.reduce((a,b)=>a+num(b),0)/v.length:null;case'min':return v.length?v.reduce((a,b)=>cmp(a,b)<=0?a:b):null;case'max':return v.length?v.reduce((a,b)=>cmp(a,b)>=0?a:b):null;default:return v.length?v.map(str).join(sep):null}}
   const f=Object.prototype.hasOwnProperty.call(FN,e.n)&&FN[e.n];if(!f)throw err('no such function: '+e.n.toUpperCase());return f(...e.a.map(a=>ev(a,E)))??null}
  case'row':throw err('row value misused');case'star':throw err('near "*": syntax error')}}
 function load(s,up){if(s.s){const r=sel(s.s,up);return{as:s.as||'',cols:r.cols,rows:r.rows}}const[t,k]=tab(s.n);return{as:s.as||k,cols:t.c.map(c=>c.n),rows:t.r,tb:t}}
 function one(c,up){if(c.vals){const rows=c.vals.map(r=>r.map(e=>ev(e,{src:[],up})));if(rows.some(r=>r.length!==rows[0].length))throw err('all VALUES must have the same number of terms');return{cols:rows[0].map((_,i)=>'column'+(i+1)),rows}}
  const src=(c.from||[]).map(s=>Object.assign(load(s,up),{j:s.j,on:s.on,using:s.using})),E={src:src.map(s=>({as:s.as,cols:s.cols,tb:s.tb,row:null})),up};
  src.forEach((s,i)=>{if(s.using)E.src[i].nat=1});
  // columns out
  const cols=[],outE=[];for(const q of c.cols){if(q.star){if(!src.length)throw err('no tables specified');let any=0;src.forEach((s,i)=>{if(q.of&&s.as.toLowerCase()!==q.of.toLowerCase())return;any=1;s.cols.forEach((n,k)=>{if(s.using&&s.using.some(u=>u.toLowerCase()===n.toLowerCase()))return;cols.push(n);outE.push(()=>E.src[i].row?E.src[i].row[k]:null)})});if(q.of&&!any)throw err('no such table: '+q.of)}else{cols.push(q.as||(q.e.t==='c'?q.e.n:q.txt));outE.push(q.e)}}
  const val=(o)=>typeof o==='function'?o():ev(o,E);E.alias=new Map();c.cols.forEach(q=>{if(q.as)E.alias.set(q.as.toLowerCase(),()=>ev(q.e,E))});
  // names are checked even when no row gets that far, as SQLite does
  const chk=e=>{if(!e||typeof e!=='object'||e.t==='sel')return;if(Array.isArray(e))return e.forEach(chk);if(e.t==='c')find(e,E);if(e.t==='f'&&!AGG.has(e.n)&&!Object.prototype.hasOwnProperty.call(FN,e.n))throw err('no such function: '+e.n.toUpperCase());for(const k in e)if(k!=='t'&&typeof e[k]==='object')chk(e[k])};
  c.cols.forEach(q=>chk(q.e));chk(c.where);if(c.where&&hasAgg(c.where))throw err('misuse of aggregate: '+(c.where.n||'COUNT').toUpperCase()+'()');chk(c.group);
  let hits=[],ops=0;const go=i=>{if(++ops>2e6)throw err('interrupted');if(i===src.length){if(!c.where||truth(ev(c.where,E)))hits.push(E.src.map(q=>q.row));return}const s=src[i];let any=0;for(const r of s.rows){E.src[i].row=r;if(s.on&&!truth(ev(s.on,E)))continue;if(s.using&&!s.using.every(u=>cmp(find({n:u},{src:E.src.slice(0,i)}),find({n:u},{src:[E.src[i]]}))===0))continue;any=1;go(i+1)}if(!any&&s.j==='left'){E.src[i].row=null;go(i+1)}E.src[i].row=null};
  go(0);const set=r=>E.src.forEach((q,i)=>q.row=r?r[i]:null);const agg=c.group||c.cols.some(q=>hasAgg(q.e))||hasAgg(c.having);const out=[];
  if(agg){const gs=new Map();if(c.group){for(const h of hits){set(h);E.useAlias=1;const k=c.group.map(g=>{const e=g.t==='v'&&isNum(g.v)?outE[g.v-1]:g,v=typeof e==='function'?e():ev(e,E);return rk(v)+':'+str(v)}).join('\u0001');E.useAlias=0;if(!gs.has(k))gs.set(k,[]);gs.get(k).push(h)}}else gs.set('',hits);
   for(const g of gs.values()){E.grp=g;set(g[g.length-1]);if(c.having&&!truth(ev(c.having,E)))continue;out.push({r:outE.map(val),h:g[g.length-1],g})}}
  else for(const h of hits){set(h);out.push({r:outE.map(val),h})}
  let res=out;if(c.distinct){const s=new Set();res=out.filter(o=>{const k=o.r.map(v=>rk(v)+':'+str(v)).join('\u0001');if(s.has(k))return false;s.add(k);return true})}
  return{cols,rows:res.map(o=>o.r),ctx:res,E,set}}
 function sel(s,up){let R=one(s.core[0],up);const multi=s.ops.length;s.ops.forEach((o,i)=>{const B=one(s.core[i+1],up);if(B.cols.length!==R.cols.length)throw err(`SELECTs to the left and right of ${o==='all'?'UNION ALL':o.toUpperCase()} do not have the same number of result columns`);const k=r=>r.map(v=>rk(v)+':'+str(v)).join('\u0001');if(o==='all')R={cols:R.cols,rows:R.rows.concat(B.rows)};else{const S1=new Set(B.rows.map(k)),seen=new Set(),rows=(o==='union'?R.rows.concat(B.rows):R.rows.filter(r=>S1.has(k(r))===(o==='intersect'))).filter(r=>{const q=k(r);if(seen.has(q))return false;seen.add(q);return true});rows.sort((a,b)=>{for(let j=0;j<a.length;j++){const c=cmp(a[j],b[j]);if(c)return c}return 0});R={cols:R.cols,rows}}});
  let rows=R.rows;if(s.order){const ix=s.order.map((o,oi)=>{if(o.e.t==='v'&&isNum(o.e.v)){if(o.e.v<1||o.e.v>R.cols.length)throw err(`${oi+1}${['st','nd','rd'][oi]||'th'} ORDER BY term out of range - should be between 1 and ${R.cols.length}`);return o.e.v-1}if(o.e.t==='c'&&o.e.tb===undefined){const i=R.cols.findIndex(c=>c.toLowerCase()===o.e.n.toLowerCase());if(i>=0)return i}if(multi)throw err('1st ORDER BY term does not match any column in the result set');return -1});
   const keyed=rows.map((r,i)=>({r,k:s.order.map((o,j)=>{if(ix[j]>=0)return r[ix[j]];const c=R.ctx[i];R.set(c.h);R.E.grp=c.g||null;return ev(o.e,R.E)})}));keyed.sort((a,b)=>{for(let j=0;j<s.order.length;j++){const c=cmp(a.k[j],b.k[j]);if(c)return s.order[j].d?-c:c}return 0});rows=keyed.map(x=>x.r)}
  if(s.limit){const L=num(ev(s.limit,{src:[],up})),O=s.offset?num(ev(s.offset,{src:[],up})):0;rows=rows.slice(O,L<0?undefined:O+L)}return{cols:R.cols,rows}}
 function put(t,k,row,mode){t.c.forEach((c,i)=>{row[i]=row[i]===undefined?null:aff(row[i],c.t)});const pi=t.c.findIndex(c=>c.pk&&/INT/.test(c.t));if(pi>=0&&row[pi]===null){let m=t.ai||0;for(const r of t.r)if(isNum(r[pi])&&r[pi]>m)m=r[pi];row[pi]=m+1}
  for(let i=0;i<t.c.length;i++)if(t.c[i].nn&&row[i]===null){if(mode==='ignore')return 0;throw err(`NOT NULL constraint failed: ${k}.${t.c[i].n}`)}
  const U=t.c.map((c,i)=>c.pk&&!t.cpk||c.uq?[i]:null).filter(Boolean).concat(t.cu||[]);for(const u of U){const j=t.r.findIndex(r=>r!==row&&u.every(i=>row[i]!==null&&cmp(r[i],row[i])===0));if(j>=0){if(mode==='replace')t.r.splice(j,1);else if(mode==='ignore')return 0;else throw err('UNIQUE constraint failed: '+u.map(i=>k+'.'+t.c[i].n).join(', '))}}
  if(pi>=0)t.ai=Math.max(t.ai||0,row[pi]);return 1}
 let out={cols:[],rows:[],changes:0,lastId:db.last||0};
 for(const s of st){switch(s.t){
  case'sel':{const r=sel(s,null);out={cols:r.cols,rows:r.rows,changes:0,lastId:db.last||0,sel:1};break}
  case'ins':{const[t,k,ro]=tab(s.n);if(ro)throw err('table sqlite_master may not be modified');const ix=(s.cols||t.c.map(c=>c.n)).map(n=>{const i=t.c.findIndex(c=>c.n.toLowerCase()===n.toLowerCase());if(i<0)throw err(`table ${k} has no column named ${n}`);return i}),R=s.vals||sel(s.sel,null).rows;let n=0;for(const v of R){if(v.length!==ix.length)throw err(s.cols?`${v.length} values for ${ix.length} columns`:`table ${k} has ${t.c.length} columns but ${v.length} values were supplied`);const row=t.c.map((c,i)=>{const j=ix.indexOf(i);return j>=0?v[j]:c.d?ev(c.d,{src:[]}):null});if(put(t,k,row,s.m)){t.r.push(row);n++;const pi=t.c.findIndex(c=>c.pk&&/INT/.test(c.t));db.last=pi>=0?row[pi]:t.r.length}}out={cols:[],rows:[],changes:n,lastId:db.last};db.dirty=1;break}
  case'upd':case'del':{const[t,k,ro]=tab(s.n);if(ro)throw err('table sqlite_master may not be modified');const E={src:[{as:k,cols:t.c.map(c=>c.n),tb:t,row:null}]};const chk=()=>{E.src[0].row=null;if(s.where)ev(s.where,E);if(s.set)for(const[,e]of s.set)ev(e,E)};chk();const hit=t.r.filter(r=>{E.src[0].row=r;return!s.where||truth(ev(s.where,E))});if(s.t==='del')t.r=t.r.filter(r=>!hit.includes(r));else{const ix=s.set.map(([n])=>{const i=t.c.findIndex(c=>c.n.toLowerCase()===n.toLowerCase());if(i<0)throw err('no such column: '+n);return i});for(const r of hit){E.src[0].row=r;const v=s.set.map(([,e])=>ev(e,E)),o=r.slice();ix.forEach((i,j)=>r[i]=v[j]);try{put(t,k,r)}catch(e){o.forEach((x,i)=>r[i]=x);throw e}}}out={cols:[],rows:[],changes:hit.length,lastId:db.last||0};db.dirty=1;break}
  case'crt':{if(Object.keys(db.t).some(k=>k.toLowerCase()===s.n.toLowerCase())){if(s.ine)break;throw err(`table ${s.n} already exists`)}if(s.as){const r=sel(s.as,null);db.t[s.n]={c:r.cols.map(n=>({n,t:''})),r:r.rows}}else{const t={c:s.c.map(c=>{const o={n:c.n,t:c.t};for(const k of['pk','nn','uq','ai','d'])if(c[k])o[k]=c[k];return o}),r:[],sql:s.sql};const cx=l=>l.map(n=>{const i=t.c.findIndex(c=>c.n.toLowerCase()===n.toLowerCase());if(i<0)throw err('no such column: '+n);return i});if(s.cpk){if(s.cpk.length===1)t.c[cx(s.cpk)[0]].pk=1;else t.cu=[cx(s.cpk)]}if(s.cuq)t.cu=(t.cu||[]).concat(s.cuq.map(cx));db.t[s.n]=t}db.dirty=1;break}
  case'drop':{const k=Object.keys(db.t).find(k=>k.toLowerCase()===s.n.toLowerCase());if(!k){if(s.ie)break;throw err('no such table: '+s.n)}delete db.t[k];db.dirty=1;break}
  case'alt':{const[t,k]=tab(s.n);if(s.add){t.c.push({n:s.add.n,t:s.add.t,d:s.add.d});const v=s.add.d?ev(s.add.d,{src:[]}):null;t.r.forEach(r=>r.push(v))}else if(s.to){delete db.t[k];db.t[s.to]=t}else{const c=t.c.find(c=>c.n.toLowerCase()===s.from.toLowerCase());if(!c)throw err(`no such column: "${s.from}"`);c.n=s.col}delete t.sql;db.dirty=1;break}
  case'prag':{if(s.n==='table_info'&&s.a){const[t]=tab(s.a);out={cols:['cid','name','type','notnull','dflt_value','pk'],rows:t.c.map((c,i)=>[i,c.n,c.t,+!!c.nn,c.d?str(ev(c.d,{src:[]})):null,+!!c.pk]),changes:0,sel:1}}break}}}
 return out}
const mkSql=(k,t)=>`CREATE TABLE ${k} (${t.c.map(c=>c.n+(c.t?' '+c.t:'')+(c.pk?' PRIMARY KEY':'')+(c.ai?' AUTOINCREMENT':'')+(c.nn?' NOT NULL':'')+(c.uq?' UNIQUE':'')).join(', ')})`;
/* make a database in one go: make({users:['id INTEGER PRIMARY KEY, name TEXT',[[1,'a']]]}) */
function make(o){const db={t:{}};for(const k in o){run(db,`CREATE TABLE ${k} (${o[k][0]})`);const t=db.t[k];t.r=(o[k][1]||[]).map(r=>r.slice());const pi=t.c.findIndex(c=>c.pk&&/INT/.test(c.t));if(pi>=0)t.ai=t.r.reduce((m,r)=>Math.max(m,r[pi]||0),0)}return db}
const setNow=f=>{NOW=f};
return{run,make,parse,str,mkSql,setNow}})();
