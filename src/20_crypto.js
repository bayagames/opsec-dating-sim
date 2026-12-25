/* ============ CRYPTOGRAPHY ============
   The real algorithms (checked against Node's), because passwords in this city are stored as real hashes and cracked by
   really trying words. Everything works on arrays of bytes; the helpers turn text into them. */
const CR=(()=>{
const enc=new TextEncoder(),dec=new TextDecoder();
const B=s=>typeof s==='string'?enc.encode(s):s instanceof Uint8Array?s:Uint8Array.from(s||[]);
const T=b=>dec.decode(B(b));
const hex=b=>{let o='';for(const v of b)o+=(v<16?'0':'')+v.toString(16);return o};
const unhex=h=>{h=String(h).replace(/[\s:]/g,'');if(h.length%2||/[^0-9a-f]/i.test(h))throw Error('Non-hexadecimal digit found');return Uint8Array.from({length:h.length/2},(_,i)=>parseInt(h.substr(i*2,2),16))};
const rol=(x,n)=>(x<<n)|(x>>>(32-n)),ror=(x,n)=>(x>>>n)|(x<<(32-n));
function pad(m,big){const n=m.length,L=((n+8>>6)+1)*64,b=new Uint8Array(L);b.set(m);b[n]=128;const v=new DataView(b.buffer),hi=Math.floor(n/536870912),lo=(n<<3)>>>0;if(big){v.setUint32(L-8,hi);v.setUint32(L-4,lo)}else{v.setUint32(L-8,lo,true);v.setUint32(L-4,hi,true)}return v}
const words=(a,big)=>{const o=new Uint8Array(a.length*4),v=new DataView(o.buffer);a.forEach((x,i)=>v.setUint32(i*4,x>>>0,!big));return o};
const MK=Array.from({length:64},(_,i)=>Math.floor(Math.abs(Math.sin(i+1))*4294967296)|0),MS=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];
function md5(s){const v=pad(B(s));let a0=0x67452301,b0=0xefcdab89|0,c0=0x98badcfe|0,d0=0x10325476;const w=new Int32Array(16);
 for(let o=0;o<v.byteLength;o+=64){for(let i=0;i<16;i++)w[i]=v.getInt32(o+i*4,true);let a=a0,b=b0,c=c0,d=d0;
  for(let i=0;i<64;i++){let f,g;const r=i>>4;if(r===0){f=(b&c)|(~b&d);g=i}else if(r===1){f=(d&b)|(~d&c);g=(5*i+1)&15}else if(r===2){f=b^c^d;g=(3*i+5)&15}else{f=c^(b|~d);g=(7*i)&15}
   f=(f+a+MK[i]+w[g])|0;a=d;d=c;c=b;b=(b+rol(f,MS[r*4+(i&3)]))|0}
  a0=(a0+a)|0;b0=(b0+b)|0;c0=(c0+c)|0;d0=(d0+d)|0}return words([a0,b0,c0,d0])}
function sha1(s){const v=pad(B(s),1),h=[0x67452301,0xefcdab89|0,0x98badcfe|0,0x10325476,0xc3d2e1f0|0],w=new Int32Array(80);
 for(let o=0;o<v.byteLength;o+=64){for(let i=0;i<16;i++)w[i]=v.getInt32(o+i*4);for(let i=16;i<80;i++)w[i]=rol(w[i-3]^w[i-8]^w[i-14]^w[i-16],1);let[a,b,c,d,e]=h;
  for(let i=0;i<80;i++){const f=i<20?((b&c)|(~b&d))+0x5a827999:i<40?(b^c^d)+0x6ed9eba1:i<60?((b&c)|(b&d)|(c&d))+(0x8f1bbcdc|0):(b^c^d)+(0xca62c1d6|0),t=(rol(a,5)+f+e+w[i])|0;e=d;d=c;c=rol(b,30);b=a;a=t}
  h[0]=(h[0]+a)|0;h[1]=(h[1]+b)|0;h[2]=(h[2]+c)|0;h[3]=(h[3]+d)|0;h[4]=(h[4]+e)|0}return words(h,1)}
const SK=new Int32Array(64),SH0=[];{let n=2,k=0;const fr=x=>((x-Math.floor(x))*4294967296)|0;while(k<64){let p=1;for(let i=2;i*i<=n;i++)if(n%i===0){p=0;break}if(p){if(k<8)SH0.push(fr(Math.sqrt(n)));SK[k++]=fr(Math.cbrt(n))}n++}}
function sha256(s){const v=pad(B(s),1),h=SH0.slice(),w=new Int32Array(64);
 for(let o=0;o<v.byteLength;o+=64){for(let i=0;i<16;i++)w[i]=v.getInt32(o+i*4);for(let i=16;i<64;i++){const x=w[i-15],y=w[i-2];w[i]=(w[i-16]+(ror(x,7)^ror(x,18)^(x>>>3))+w[i-7]+(ror(y,17)^ror(y,19)^(y>>>10)))|0}
  let[a,b,c,d,e,f,g,q]=h;for(let i=0;i<64;i++){const t=(q+(ror(e,6)^ror(e,11)^ror(e,25))+((e&f)^(~e&g))+SK[i]+w[i])|0,u=((ror(a,2)^ror(a,13)^ror(a,22))+((a&b)^(a&c)^(b&c)))|0;q=g;g=f;f=e;e=(d+t)|0;d=c;c=b;b=a;a=(t+u)|0}
  [a,b,c,d,e,f,g,q].forEach((x,i)=>h[i]=(h[i]+x)|0)}return words(h,1)}
/* SHA-512 family: 64-bit words kept as pairs of 32 */
const p512=[];{let n=2;while(p512.length<80){let k=1;for(let i=2;i*i<=n;i++)if(n%i===0){k=0;break}if(k)p512.push(n);n++}}
const iroot=(n,k)=>{let x=1n<<BigInt(Math.ceil(n.toString(2).length/k)+1);for(;;){const y=k===2?(x+n/x)>>1n:(2n*x+n/(x*x))/3n;if(y>=x)return x;x=y}},M64=(1n<<64n)-1n,hl=v=>[Number(v>>32n)|0,Number(v&0xffffffffn)|0];
let K512=null;const V512={sha512:null,sha384:null};function init512(){K512=new Int32Array(160);p512.forEach((p,i)=>{const[a,b]=hl(iroot(BigInt(p)<<192n,3)&M64);K512[i*2]=a;K512[i*2+1]=b});V512.sha512=p512.slice(0,8).flatMap(p=>hl(iroot(BigInt(p)<<128n,2)&M64));V512.sha384=p512.slice(8,16).flatMap(p=>hl(iroot(BigInt(p)<<128n,2)&M64))}
const W5=new Int32Array(160);function s5(name,s,len){if(!K512)init512();const m=B(s),n=((m.length+17+127)>>7)<<7,u=new Uint8Array(n);u.set(m);u[m.length]=128;const v=new DataView(u.buffer);v.setUint32(n-4,(m.length*8)>>>0);v.setUint32(n-8,Math.floor(m.length/536870912));const H=V512[name].slice(),w=W5;
 for(let o=0;o<n;o+=128){for(let i=0;i<32;i++)w[i]=v.getInt32(o+i*4);for(let i=32;i<160;i+=2){let h=w[i-30],l=w[i-29];const ah=(h>>>1|l<<31)^(h>>>8|l<<24)^h>>>7,al=(l>>>1|h<<31)^(l>>>8|h<<24)^(l>>>7|h<<25);h=w[i-4];l=w[i-3];const bh=(h>>>19|l<<13)^(l>>>29|h<<3)^h>>>6,bl=(l>>>19|h<<13)^(h>>>29|l<<3)^(l>>>6|h<<26);const lo=(al>>>0)+(bl>>>0)+(w[i-31]>>>0)+(w[i-13]>>>0);w[i+1]=lo|0;w[i]=(ah+bh+w[i-32]+w[i-14]+Math.floor(lo/4294967296))|0}
  let[ah,al,bh,bl,ch,cl,dh,dl,eh,el,fh,fl,gh,gl,hh,hl2]=H;for(let i=0;i<160;i+=2){const Sh=(eh>>>14|el<<18)^(eh>>>18|el<<14)^(el>>>9|eh<<23),Sl=(el>>>14|eh<<18)^(el>>>18|eh<<14)^(eh>>>9|el<<23),xh=(eh&fh)^(~eh&gh),xl=(el&fl)^(~el&gl);const l1=(hl2>>>0)+(Sl>>>0)+(xl>>>0)+(K512[i+1]>>>0)+(w[i+1]>>>0),t1l=l1|0,t1h=(hh+Sh+xh+K512[i]+w[i]+Math.floor(l1/4294967296))|0;const Rh=(ah>>>28|al<<4)^(al>>>2|ah<<30)^(al>>>7|ah<<25),Rl=(al>>>28|ah<<4)^(ah>>>2|al<<30)^(ah>>>7|al<<25),jh=(ah&bh)^(ah&ch)^(bh&ch),jl=(al&bl)^(al&cl)^(bl&cl);const l2=(Rl>>>0)+(jl>>>0),t2l=l2|0,t2h=(Rh+jh+(l2>4294967295?1:0))|0;hh=gh;hl2=gl;gh=fh;gl=fl;fh=eh;fl=el;let q=(dl>>>0)+(t1l>>>0);el=q|0;eh=(dh+t1h+(q>4294967295?1:0))|0;dh=ch;dl=cl;ch=bh;cl=bl;bh=ah;bl=al;q=(t1l>>>0)+(t2l>>>0);al=q|0;ah=(t1h+t2h+(q>4294967295?1:0))|0}
  const z=[ah,al,bh,bl,ch,cl,dh,dl,eh,el,fh,fl,gh,gl,hh,hl2];for(let i=0;i<16;i+=2){const q=(H[i+1]>>>0)+(z[i+1]>>>0);H[i+1]=q|0;H[i]=(H[i]+z[i]+(q>4294967295?1:0))|0}}return words(H,1).slice(0,len)}
const sha512=s=>s5('sha512',s,64),sha384=s=>s5('sha384',s,48);sha512.bs=sha384.bs=128;
const ALG={md5,sha1,sha256,sha384,sha512},HLEN={md5:16,sha1:20,sha256:32,sha384:48,sha512:64};
function hmac(alg,k,m){const H=ALG[alg],z=H.bs||64;k=B(k);if(k.length>z)k=H(k);const a=new Uint8Array(z).fill(54),b=new Uint8Array(z).fill(92);k.forEach((v,i)=>{a[i]^=v;b[i]^=v});return H(cat(b,H(cat(a,B(m)))))}
const cat=(...a)=>{a=a.map(B);const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let p=0;for(const x of a){o.set(x,p);p+=x.length}return o};
function pbkdf2(alg,pw,salt,n,len){let o=[];for(let i=1;o.length<len;i++){let u=hmac(alg,pw,cat(salt,[i>>>24,i>>>16&255,i>>>8&255,i&255])),t=Array.from(u);for(let k=1;k<n;k++){u=hmac(alg,pw,u);for(let j=0;j<t.length;j++)t[j]^=u[j]}o=o.concat(t)}return Uint8Array.from(o.slice(0,len))}
/* AES, encryption direction only: counter mode needs no other */
const SB=new Uint8Array(256);{let p=1,q=1;do{p=p^(p<<1)^(p&128?283:0);p&=255;q^=q<<1;q^=q<<2;q^=q<<4;q&=255;if(q&128)q^=9;const r=(x,n)=>((x<<n)|(x>>(8-n)))&255;SB[p]=q^r(q,1)^r(q,2)^r(q,3)^r(q,4)^99}while(p!==1);SB[0]=99}
const x2=v=>((v<<1)^(v&128?27:0))&255;
function aesKey(k){const nk=k.length/4,nr=nk+6,w=[];for(let i=0;i<nk;i++)w.push([k[4*i],k[4*i+1],k[4*i+2],k[4*i+3]]);let rc=1;for(let i=nk;i<4*(nr+1);i++){let t=w[i-1].slice();if(i%nk===0){t=[SB[t[1]]^rc,SB[t[2]],SB[t[3]],SB[t[0]]];rc=x2(rc)}else if(nk>6&&i%nk===4)t=t.map(v=>SB[v]);w.push(w[i-nk].map((v,j)=>v^t[j]))}return{w,nr}}
function aesBlk(K,b){let s=Array.from(b);const add=r=>{for(let i=0;i<16;i++)s[i]^=K.w[r*4+(i>>2)][i&3]};add(0);for(let r=1;r<=K.nr;r++){s=s.map(v=>SB[v]);const t=s.slice();for(let i=0;i<16;i++)s[i]=t[(i+(i&3)*4)&15];if(r<K.nr)for(let c=0;c<16;c+=4){const[a,b2,c2,d]=s.slice(c,c+4),e=a^b2^c2^d;s[c]=a^e^x2(a^b2);s[c+1]=b2^e^x2(b2^c2);s[c+2]=c2^e^x2(c2^d);s[c+3]=d^e^x2(d^a)}add(r)}return s}
function aesCtr(key,iv,data){const K=aesKey(B(key)),c=Array.from(B(iv)),d=B(data),o=new Uint8Array(d.length);for(let i=0;i<d.length;i+=16){const k=aesBlk(K,c);for(let j=0;j<16&&i+j<d.length;j++)o[i+j]=d[i+j]^k[j];for(let j=15;j>=0;j--){c[j]=(c[j]+1)&255;if(c[j])break}}return o}
const b64=b=>{let s='';b=B(b);for(const v of b)s+=String.fromCharCode(v);return btoa(s)};
const unb64=t=>{const s=atob(String(t).replace(/\s/g,'').replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(s,c=>c.charCodeAt(0))};
let CT32=null;function crc32(b){if(!CT32)CT32=Int32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?(n>>>1)^0xedb88320:n>>>1;return n});let c=-1;for(const v of B(b))c=CT32[(c^v)&255]^(c>>>8);return(c^-1)>>>0}
const H=(alg,s)=>hex(ALG[alg](s));
/* the line in /etc/shadow. $5$ is salted sha256 here with one round, not the real five thousand (so a wordlist finishes
   while you watch); the guide says so. md5 is bare, the way old sites really stored it */
const CRY={1:md5,5:sha256,6:sha512,apr1:md5};
const shadow=(pw,salt,k)=>{k=k||5;return'$'+k+'$'+salt+'$'+b64(CRY[k]((k==='apr1'?'apr':'')+salt+pw)).replace(/=+$/,'').replace(/\+/g,'.')};
const check=(pw,h)=>{if(!h||h==='*'||h==='!')return false;const m=/^\$(1|5|6|apr1)\$([^$]*)\$/.exec(h);if(m)return shadow(pw,m[2],m[1])===h;if(/^[0-9a-f]{32}$/i.test(h))return H('md5',pw)===h.toLowerCase();if(/^[0-9a-f]{40}$/i.test(h))return H('sha1',pw)===h.toLowerCase();if(/^[0-9a-f]{64}$/i.test(h))return H('sha256',pw)===h.toLowerCase();return pw===h};
/* WPA2 for real: the pairwise master key is 4096 rounds, which is what makes it slow. Here 2 */
const wpa=(essid,pw)=>hex(pbkdf2('sha1',pw,essid,2,32));
return{B,T,hex,unhex,md5,sha1,sha256,sha384,sha512,HLEN,ALG,hmac,pbkdf2,aesCtr,b64,unb64,crc32,H,shadow,check,wpa,cat}})();
