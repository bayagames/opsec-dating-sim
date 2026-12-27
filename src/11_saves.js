/* ============ SAVE SLOTS ============ */
const NSLOT=5;
const slotKey=i=>'opsec5_p'+PROF+'_'+(i==='auto'?'auto':'slot_'+i);
function readSlot(i){try{const t=LS.get(slotKey(i));return t?JSON.parse(t):null}catch(e){return null}}
function delSlot(i){try{localStorage.removeItem(slotKey(i))}catch(e){}}
function stamp(){if(G.ok&&S.inWorld)S.pos=[WD.reg,WD.x,WD.z,WD.yaw,WD.y];S.savedAt=Date.now();S.where=(WD.area&&AREAS[WD.area])?AREAS[WD.area].n:(S.day===0?'Home':'')}
function writeSlot(i){stamp();LS.set(slotKey(i),JSON.stringify(S))}
function canSave(){return S&&!S.ending&&!$('vn').classList.contains('on')&&($('world').classList.contains('on')||$('hub').classList.contains('on'))}
function fmtTime(t){if(!t)return'';const d=new Date(t);return d.toLocaleDateString(undefined,{day:'numeric',month:'short'})+' '+d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})}
/* a save as a line and a row of faces: whoever you'd got closest to */
/* a week that has had its ending: it stays had. To end it differently you start again */
const weekDone=s=>!!(s&&s.rid&&(META.done||[]).includes(s.rid));
function slotLine(s){if(!s)return'<b>Empty</b>';const met=ROM.filter(g=>s.f&&s.f['met_'+g]),top=met.filter(g=>((s.aff||{})[g]||0)>=20).sort((a,b)=>s.aff[b]-s.aff[a]).slice(0,4);
 return`<b>${esc(s.h)}</b><span>${!s.v||s.v<5?'An old save. It starts again.':s.day?DAYN[s.day]+' '+SLOTN[s.slot||0].toLowerCase()+', day '+s.day:'Prologue'}${s.where?'. '+esc(s.where):''}</span><small>${weekDone(s)?'This week has had its ending. Start again to see another.':`${met.length} ${met.length===1?'person':'people'} met. Saved ${fmtTime(s.savedAt)}`}</small>${top.length?`<div class="sface">${top.map(g=>`<span class="face" style="--c:${CH[g].col}">${head(g,'n')}</span>`).join('')}</div>`:''}`}
const encodeSave=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
function decodeSave(t){t=(t||'').trim();let o=null;try{o=JSON.parse(t)}catch(e){try{o=JSON.parse(decodeURIComponent(escape(atob(t))))}catch(e2){}}if(!o||typeof o!=='object'||!o.h||o.ch===undefined||!o.aff||!o.stage)throw new Error('That doesn\'t look like an OPSEC Dating Simulator save.');return o}
function exportSave(o){
 const name=`opsec-${String(o.h).replace(/[^a-z0-9_-]/gi,'')||'save'}-day${o.day||0}.json`;
 try{const b=new Blob([JSON.stringify(o,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)}catch(e){}
 return name;
}
/* renders the saves panel into el; mode 'title' or 'phone' */
function savesPanel(el,mode,rerender){
 const live=mode==='phone';const can=live&&canSave();
 const rows=[['auto','Autosave']].concat(Array.from({length:NSLOT},(_,i)=>[String(i+1),'Slot '+(i+1)]));
 el.innerHTML=`${live?`<p class="lead">${can?'Save to any slot. Loading replaces your current game.':'You can save while exploring, not in the middle of a conversation.'}</p>`:'<p class="lead">Saves live in this browser. Export them to a file to keep them safe or move them to another device.</p>'}
 <div id="saveList">${rows.map(([k,n])=>{const s=readSlot(k);return`<div class="slot ${s?'':'none'}"><div class="sno">${k==='auto'?stk('time'):k}</div><div class="info">${slotLine(s)}</div><div class="acts">${live&&k!=='auto'?`<button class="btn" data-a="save" data-k="${k}" ${can?'':'disabled'}>${s?'Overwrite':'Save here'}</button>`:''}${s?`<button class="btn pri" data-a="load" data-k="${k}" ${weekDone(s)?'disabled':''}>${weekDone(s)?'Finished':'Load'}</button><button class="btn" data-a="exp" data-k="${k}">Export</button><button class="btn" data-a="del" data-k="${k}">Delete</button>`:''}</div></div>`}).join('')}</div>
 <h4>Bring in a save</h4><p class="small">Choose a file you exported, or paste its code.</p>
 <label class="btn">Choose a save file<input type="file" id="impFile" accept=".json,.txt,application/json,text/plain" style="display:none"></label>
 <textarea class="codebox" id="impCode" placeholder="Paste a save code here"></textarea>
 <div class="row"><button class="btn" id="impGo">Load pasted code</button></div><p class="small" id="impMsg"></p><div id="expBox"></div>`;
 const confirmBtn=(b,fn)=>{if(b.dataset.c){fn();return}b.dataset.c=1;const t=b.textContent;b.textContent='Tap again to confirm';setTimeout(()=>{if(b.isConnected){b.textContent=t;delete b.dataset.c}},2500)};
 el.querySelectorAll('#saveList .btn').forEach(b=>b.onclick=()=>{const k=b.dataset.k,a=b.dataset.a;
  if(a==='save'){const go=()=>{writeSlot(k);toast('Saved to slot '+k,'var(--mint)');rerender()};readSlot(k)?confirmBtn(b,go):go()}
  if(a==='load'){const go=()=>{const s=readSlot(k);if(s)resumeGame(s)};live?confirmBtn(b,go):go()}
  if(a==='del')confirmBtn(b,()=>{delSlot(k);toast('Save deleted','var(--coral)');rerender()});
  if(a==='exp'){const s=readSlot(k);if(!s)return;const n=exportSave(s);$('expBox').innerHTML=`<p class="small" style="margin-top:12px">Downloading <b>${esc(n)}</b>. If nothing downloaded (some embedded viewers block downloads), copy this save code and keep it somewhere safe:</p><textarea class="codebox" readonly id="expCode">${encodeSave(s)}</textarea><div class="row"><button class="btn" id="expCopy">Copy code</button></div>`;$('expCopy').onclick=()=>{const t=$('expCode');t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast('Copied','var(--mint)'),()=>{try{document.execCommand('copy');toast('Copied','var(--mint)')}catch(e){}})}catch(e){try{document.execCommand('copy')}catch(e2){}}};$('expBox').scrollIntoView({block:'nearest'})}
 });
 const takeImport=txt=>{try{const o=decodeSave(txt);o.ending=null;$('impMsg').textContent='Save found: '+o.h+', day '+(o.day||0)+'. Loading…';setTimeout(()=>resumeGame(o),250)}catch(e){$('impMsg').textContent=e.message}};
 $('impFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>takeImport(String(r.result));r.readAsText(f)};
 $('impGo').onclick=()=>takeImport($('impCode').value);
}
function savesScreen(){
 const draw=()=>{ov(`<div class="card svc"><h3>Load game</h3><div id="spanel"></div><div class="row"><button class="btn pri" id="sx2">Back</button></div></div>`);savesPanel($('spanel'),'title',draw);$('sx2').onclick=closeOv};draw();
}
function resumeGame(s){
 beatBusy=false;
 closeOv();$('ov').classList.remove('phoneov','mapov');
 // saves from before the week was rebuilt (chapters, nine people) can't be carried over: start that player again
 if(!s.v||s.v<5){S=fresh(s.h||'n00b');S.resume='pro';startPrologue();return}
 S=s;if(!S.msgs)S.msgs=[];if(!S.log)S.log=[];
 // credits became money; gifts became ordinary things
 if(S.money===undefined){S.money=(S.cred||0)+20;delete S.cred;if(S.unl.cred)S.unl.money=1}for(const k in S.inv)if(!ITEMS[k])delete S.inv[k];for(const g in S.gifted)if(S.gifted[g]===true)S.gifted[g]=1;
 // quit during the prologue: it's one scene, so it starts again
 if(S.day===0){const h=S.h,r=S.f.canrewind,l=S.life;S=fresh(h);if(l)S.life=l;if(r)S.f.canrewind=1;S.resume='pro';startPrologue();return}
 if(!WD.touch&&window.THREE)tryLock();
 initWorld(()=>{
 if(S.pos&&G.ok&&G.regions[S.pos[0]])teleport(S.pos[0],S.pos[1],S.pos[2],S.pos[3],S.pos[4]||0);else if(G.ok)teleportArea(S.wakeAt||'room1337');
 WD.area=null;if(!S.snap)snapDay();save();
 hub();
 })
}

