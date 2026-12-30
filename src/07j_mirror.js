/* ============ STILL WATER IS A WMIR ============
   What a river shows you is the town upside down: the undersides of the bridges, the backs of things, all of it things
   that aren't in the picture you're looking at, so they can't be borrowed from it. This draws the place a second time,
   from as far below the water as you are above it, cut off at the waterline, at a fraction of the size. The water's
   material (wa, in 33_city.js) looks into that picture along each ripple's own direction.
   Only one level of water can be the mirror at a time: a few times a second it looks for water along twenty lines of
   sight, and the nearest it finds is the one. No water in view, and none of this costs anything. */
const WMIR=(()=>{let T=null,rt=null,vc=null,last=null;const U={refT:{value:null},refM:{value:null},refY:{value:-1e9},refOn:{value:0},mirK:{value:0}},seen={at:-9,list:[],lt:-9,y:null,d:0,miss:0};
const SIZE={high:.5,medium:.36,low:0};
/* the nearest water you can see */
function find(){const now=performance.now()/1000,cam=G.cam,q=seen;if(q.reg!==WD.reg){q.reg=WD.reg;q.lt=-9;q.at=-9;q.y=null}if(now-q.at<.35&&!G.meterCut)return q.y===null?null:q;q.at=now;T=G.T;
 if(now-q.lt>1.2||G.meterCut){q.lt=now;q.list.length=0;G.regions[WD.reg].obj.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.material&&/^wa(:|$)/.test(o.material.name||''))q.list.push(o)})}
 let b=null;if(q.list.length){const R=q.R=q.R||new T.Raycaster(),v=new T.Vector2();R.near=.05;R.far=9000;for(const y of[-.92,-.55,-.24,-.05])for(const x of[-.85,-.42,0,.42,.85]){R.setFromCamera(v.set(x,y),cam);if(R.ray.direction.y>=0)continue;const h=R.intersectObjects(q.list,false)[0];if(h&&(!b||h.distance<b.distance))b=h}}
 if(!b){if(++q.miss>3)q.y=null}else{q.miss=0;const y=b.point.y;q.y=q.y===null||Math.abs(y-q.y)>.5||G.meterCut?y:q.y+(y-q.y)*.5;q.d=b.distance}return q.y===null?null:q}
function step(){const K=SIZE[G.q]||0,reg=WD.reg;U.refOn.value=0;if(!K||reg!=='city'&&reg!=='world'||window.__noMir||S&&S.hz)return;const cam=G.cam,r=G.r;cam.updateMatrixWorld(true);const b=find();if(!b)return;const cp=cam.position,y=b.y;if(cp.y<y+.05||cp.y>y+420)return;
 const W=Math.max(64,r.domElement.width*K|0),H=Math.max(64,r.domElement.height*K|0);
 if(!rt){rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,depthBuffer:true});vc=new T.PerspectiveCamera();U.refT.value=rt.texture}else if(rt.width!==W||rt.height!==H)rt.setSize(W,H);
 const e=cam.matrixWorld.elements,f=new T.Vector3(-e[8],-e[9],-e[10]),u=new T.Vector3(e[4],e[5],e[6]);vc.position.set(cp.x,2*y-cp.y,cp.z);f.y=-f.y;u.y=-u.y;vc.up.copy(u);vc.lookAt(vc.position.clone().add(f));vc.near=cam.near;vc.far=cam.far;vc.updateMatrixWorld(true);vc.matrixWorldInverse.copy(vc.matrixWorld).invert();vc.projectionMatrix.copy(cam.projectionMatrix);
 U.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
 /* the near plane is laid along the water, so nothing under it gets in the way */
 const pl=new T.Plane(new T.Vector3(0,1,0),-(y-.04)).applyMatrix4(vc.matrixWorldInverse),c=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),p=vc.projectionMatrix.elements,q=new T.Vector4((Math.sign(c.x)+p[8])/p[0],(Math.sign(c.y)+p[9])/p[5],-1,(1+p[10])/p[14]);c.multiplyScalar(2/c.dot(q));p[2]=c.x;p[6]=c.y;p[10]=c.z+1;p[14]=c.w;vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
 const o=r.getRenderTarget(),ac=r.autoClear,rz=G.revZOn,gl=G.glossU.value,gi=GIU.giOn.value,A=ATMO.U,cn=A.cN.value,sk=G.sky.position.clone(),hid=[];G.revZOn=false;G.glossU.value=0;GIU.giOn.value=0;U.mirK.value=1;A.cN.value=Math.max(6,cn*.5|0);G.sky.position.copy(vc.position);
 for(const m of[G.beacon,G.pinB,G.rain&&G.rain.a,G.rain&&G.rain.b])if(m&&m.visible){m.visible=false;hid.push(m)}
 /* other water is in this picture too, and can't be looking at it while it's being drawn */U.refT.value=null;r.autoClear=true;r.setRenderTarget(rt);try{r.render(G.scene,vc)}finally{U.refT.value=rt.texture;r.setRenderTarget(o);r.autoClear=ac;G.revZOn=rz;G.glossU.value=gl;GIU.giOn.value=gi;U.mirK.value=0;A.cN.value=cn;G.sky.position.copy(sk);for(const m of hid)m.visible=true}
 U.refY.value=y;U.refOn.value=1;last=b}
return{step,U,find,get last(){return last}}})();
/* looking the reflection up: P a point on the water, R the way the light goes on from there, k how far off the things in it are, w how much the ripples smear it upright */
const MIRGL=`uniform sampler2D refT;uniform mat4 refM;uniform float refY,refOn;
vec3 mirAt(vec3 P,vec3 R,float k,float w,float j){vec3 s=vec3(0.);for(int i=0;i<3;i++){vec3 r=normalize(vec3(R.x,max(R.y+w*((float(i)+j)/3.-.33),.004),R.z));vec4 c=refM*vec4(P+r*k,1.);vec2 u=clamp(c.xy/c.w,vec2(.002),vec2(.998));s+=min(textureLod(refT,u,clamp(w*9.,0.,2.5)).rgb,vec3(24.));}return s*.3333;}
`;
