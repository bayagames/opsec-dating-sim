/* step one of making the world: draw the shapes and keep the result (tools/planet/.shapes.bin, not in the repo). About 20 seconds */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..');const GLOBE=(0,eval)('('+fs.readFileSync(R+'/src/40_globe.js','utf8').match(/function globeOf\(\)\{[\s\S]*?\nconst api[\s\S]*?return api\}/)[0]+')')();
const P=require('./shape.js')(GLOBE,require('./world.js'));// coasts keep their detail; the middle of a sea doesn't need any
for(let k=0;k<P.f.length;k++)if(P.f[k]<=0){P.mt[k]=P.pl[k]=0;if(P.f[k]<-60)P.rain[k]=0}
const u=GLOBE.pack({f:P.f,mt:P.mt,pl:P.pl,wet:P.rain});const z=require('zlib').deflateRawSync(u,{level:9});fs.writeFileSync(path.join(__dirname,'.shapes.bin'),z);console.log('shapes',u.length,'to',z.length,'bytes');
