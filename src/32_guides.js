/* ============ THE GUIDES ============
   Written in src/guides.md, one after another, each starting with "=== id | shelf | title". build.py puts the text in
   here. {user} is whoever is reading. A word after ```sh says where the command belongs (tools/guidetest.js runs them all). */
{const T=/*GUIDES*/[];const me=()=>typeof S!=='undefined'&&S&&S.city?S.city.user:'you';
for(const g of T)DESK.GUIDES.push({id:g[0],k:g[1],t:g[2],raw:g[3],get b(){return this.raw.replace(/\{user\}/g,me())}})}
