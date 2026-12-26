/* the whole generator in node, for tests: await require('./earth.js')() */
const L=require('./lib.js');module.exports=async()=>{const A=await L.atlas(),rd=f=>L.fs.readFileSync(L.R+'/src/'+f,'utf8'),fn=(s,n)=>(0,eval)('('+s.slice(s.indexOf('function '+n))+')');const E=fn(rd('42_earth.js'),'earthOf')(L.GLOBE,A),T=fn(rd('42b_town.js'),'townOf')(L.GLOBE,A,E);E.use(T);return{G:L.GLOBE,A,E,T}};
