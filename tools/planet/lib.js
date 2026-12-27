/* the game's own geography, in node. want: 'atlas' too, or anything after it by name */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),z=require('zlib');
const src=fs.readFileSync(R+'/src/40_globe.js','utf8');const fn=(s,n,e)=>(0,eval)('('+s.slice(s.indexOf('function '+n),s.lastIndexOf(e))+')');
const GLOBE=fn(src,'globeOf','const GLOBE=')();const bin=path.join(__dirname,'.shapes.bin');
function atlas(){const D=(0,eval)('('+fs.readFileSync(R+'/src/41_atlas.js','utf8').split('const ATLASD=')[1].trim().replace(/;$/,'')+')');GLOBE.load(GLOBE.unpack(z.inflateRawSync(Buffer.from(D.shapes,'base64'))));const ff=R+'/src/41c_fields.js';if(!global.NOFIELDS&&fs.existsSync(ff))D.fields=fs.readFileSync(ff,'utf8').split('ATLASD.fields="')[1].split('"')[0];const s=fs.readFileSync(R+'/src/41b_atlas.js','utf8');const AA=fn(s,'atlasOf','/* unpacking is not')(GLOBE,D).read(z.inflateRawSync(Buffer.from(D.nums,'base64')));const sf=R+'/src/41e_seas.js';if(!global.NOSEAS&&fs.existsSync(sf))AA.seas(z.inflateRawSync(Buffer.from(fs.readFileSync(sf,'utf8').split('ATLASD.seas="')[1].split('"')[0],'base64')));return AA}
if(fs.existsSync(bin))GLOBE.load(GLOBE.unpack(z.inflateRawSync(fs.readFileSync(bin))));
module.exports={GLOBE,R,fs,path,fn,atlas};
