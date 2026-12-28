// ---- the renderer ----
const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,powerPreference:'high-performance',preserveDrawingBuffer:/[?&]keep/.test(location.search)});
const okGL=gl&&gl.getExtension('EXT_color_buffer_float');if(gl)gl.getExtension('OES_texture_float_linear');
const UN={uBlk:0,uFa:1,uFb:2,uF0:3,uF1:4,uSky:5,uN2:6,uN3:7,uMir:8,uSh:9,uCol:10,uDepth:11,uVol:12,uTex:13,uBloom:14};
function src(n){return GLSL[n].replace(/\/\/#include (\w+)/g,(_,k)=>GLSL[k+'.glsl'])}
function program(v,f,def=''){const H='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n'+def+'\n';const p=gl.createProgram();
  p.sh=[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].map(([t,n])=>{const s=gl.createShader(t);gl.shaderSource(s,H+src(n));gl.compileShader(s);gl.attachShader(p,s);s.n=n;return s});gl.linkProgram(p);p.n=v+'+'+f;p.u={};return p}
function finish(p){if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(p.n+': '+p.sh.map(s=>s.n+' '+gl.getShaderInfoLog(s)).join('\n')+gl.getProgramInfoLog(p));
  gl.useProgram(p);const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),k=a.name.replace('[0]','');p.u[k]={l:gl.getUniformLocation(p,a.name),t:a.type};if(UN[k]!==undefined)gl.uniform1i(p.u[k].l,UN[k])}return p}
function set(p,o){for(const k in o){const u=p.u[k];if(!u||UN[k]!==undefined)continue;const v=o[k];switch(u.t){case gl.FLOAT:gl.uniform1f(u.l,v);break;case gl.INT:gl.uniform1i(u.l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u.l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u.l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u.l,v);break;case gl.FLOAT_MAT3:gl.uniformMatrix3fv(u.l,false,v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(u.l,false,v)}}}
function tex(w,h,i,f,t,data=null,{mip=0,rep=0,near=0}={}){const x=gl.createTexture();gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,data);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,near?gl.NEAREST:mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,near?gl.NEAREST:gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,rep==2?gl.REPEAT:gl.CLAMP_TO_EDGE);if(mip)gl.generateMipmap(gl.TEXTURE_2D);x.w=w;x.h=h;return x}
const hdr=(w,h,o)=>tex(w,h,gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT,null,o);
function fbo(cs,d){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);cs.forEach((c,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,c,0));gl.drawBuffers(cs.length?cs.map((_,i)=>gl.COLOR_ATTACHMENT0+i):[gl.NONE]);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);f.w=(cs[0]||d).w;f.h=(cs[0]||d).h;return f}
const bind=(u,t,k=gl.TEXTURE_2D)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(k,t)};
const mips=t=>{gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D)};
function vao(list,idx){const a=gl.createVertexArray();gl.bindVertexArray(a);for(const[b,at]of list){gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[loc,n,stride,off,div]of at){gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,stride*4,off*4);gl.vertexAttribDivisor(loc,div||0)}}if(idx)gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bindVertexArray(null);return a}
const buf=(d,t=gl.ARRAY_BUFFER)=>{gl.bindVertexArray(null);const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};

function noise2(n){ // four tiling fields that are not the same as one another
  const R=rng(5),o=new Uint8Array(n*n*4);
  for(let c=0;c<4;c++){const a=new Float32Array(n*n);let amp=1;for(let f=8;f<=128;f*=2){const g=new Float32Array(f*f);for(let i=0;i<f*f;i++)g[i]=R();
      for(let y=0;y<n;y++){const v=y/n*f,j=v|0,fy=v-j,wy=fy*fy*(3-2*fy);for(let x=0;x<n;x++){const u=x/n*f,i=u|0,fx=u-i,wx=fx*fx*(3-2*fx),i1=(i+1)%f,j1=(j+1)%f;a[y*n+x]+=amp*mix(mix(g[j*f+i],g[j*f+i1],wx),mix(g[j1*f+i],g[j1*f+i1],wx),wy)}}amp*=.55}
    let s=0,q=0;for(const v of a){s+=v;q+=v*v}s/=n*n;const sd=Math.sqrt(q/(n*n)-s*s);for(let i=0;i<n*n;i++)o[i*4+c]=Math.max(0,Math.min(255,127.5+(a[i]-s)/sd*46))}
  return tex(n,n,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,o,{mip:1,rep:2})}
function noise3(n){const R=rng(9),a=new Float32Array(n*n*n);let amp=1;
  for(let f=4;f<=16;f*=2){const g=new Float32Array(f*f*f);for(let i=0;i<g.length;i++)g[i]=R();const ix=[],w=[];for(let x=0;x<n;x++){const u=x/n*f,i=u|0,t=u-i;ix.push([i,(i+1)%f]);w.push(t*t*(3-2*t))}
    for(let z=0;z<n;z++)for(let y=0;y<n;y++){const[z0,z1]=ix[z],[y0,y1]=ix[y];for(let x=0;x<n;x++){const[x0,x1]=ix[x],G=(X,Y,Z)=>g[(Z*f+Y)*f+X];a[(z*n+y)*n+x]+=amp*mix(mix(mix(G(x0,y0,z0),G(x1,y0,z0),w[x]),mix(G(x0,y1,z0),G(x1,y1,z0),w[x]),w[y]),mix(mix(G(x0,y0,z1),G(x1,y0,z1),w[x]),mix(G(x0,y1,z1),G(x1,y1,z1),w[x]),w[y]),w[z])}}amp*=.5}
  let s=0,q=0;for(const v of a){s+=v;q+=v*v}s/=a.length;const sd=Math.sqrt(q/a.length-s*s),o=new Uint8Array(a.length);for(let i=0;i<o.length;i++)o[i]=Math.max(0,Math.min(255,127.5+(a[i]-s)/sd*44));
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_3D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,n,n,n,0,gl.RED,gl.UNSIGNED_BYTE,o);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,w,gl.REPEAT);return t}

const G={},FOV=1/Math.tan(26*PI/180);
const PROGS={city:['city.vert','city.frag'],citySh:['city.vert','shadow.frag'],ground:['ground.vert','ground.frag'],water:['ground.vert','water.frag'],skymap:['quad.vert','skymap.frag'],sky:['quad.vert','sky.frag'],star:['star.vert','dot.frag'],
  field:['field.vert','field.frag'],volume:['quad.vert','volume.frag'],compose:['quad.vert','compose.frag'],down:['quad.vert','down.frag'],up:['quad.vert','up.frag'],final:['quad.vert','final.frag'],lamp:['lamp.vert','dot.frag'],one:['one.vert','dot.frag'],debris:['debris.vert','debris.frag'],flame:['flame.vert','flame.frag'],mote:['mote.vert','dot.frag'],tree:['tree.vert','tree.frag']};
function initGL(city){
  G.p={};for(const k in PROGS)G.p[k]=program(...PROGS[k]);for(const k in G.p)finish(G.p[k]);
  // a box with its own normals, and no two faces sharing a corner
  const v=[],ix=[];const ax=[[0,1,2],[1,2,0],[2,0,1]];for(const[a,b,c]of ax)for(const s of[1,-1]){const n0=v.length/6;for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const P=[0,0,0],N=[0,0,0];P[a]=s;P[b]=p*s;P[c]=q;N[a]=s;v.push(...P,...N)}ix.push(n0,n0+1,n0+2,n0,n0+2,n0+3)}
  const box=buf(new Float32Array(v)),bi=buf(new Uint16Array(ix),gl.ELEMENT_ARRAY_BUFFER),cb=buf(city.C);G.nC=city.C.length/16;
  const ch=(d,o=0)=>[[2,4,16,o,d],[3,4,16,o+4,d],[4,4,16,o+8,d],[5,4,16,o+12,d]],bx=[[0,3,6,0],[1,3,6,3]];
  G.vCity=vao([[box,bx],[cb,ch(1)]],bi);
  let hc=0;for(let i=0;i<G.nC;i++){const o=i*16,c=city.C;if(c[o+12]==4&&Math.abs(c[o+4]-HERO.at[0])<c[o+8]&&Math.abs(c[o+5]-HERO.at[1])<=c[o+9]&&c[o+6]>0&&Math.abs(c[o+6]+c[o+10]-HERO.at[2])<.1)hc=i}
  G.vOne=vao([[cb,ch(1,hc*16)]]);
  // building list for the map seen from above; and pieces and flames handed out by size
  const bb=[],db=[],fl=[];for(const b of city.B)if(b.kind<2){bb.push(b.x,b.z,b.id,b.H,b.W,0,0,0);const n=Math.min(9,1+Math.round(b.H*b.W/900));for(let i=0;i<n;i++)db.push([b.x,b.z,b.id,b.H,b.W]);const m=Math.min(7,2+Math.round(b.H/40));for(let i=0;i<m;i++)fl.push(b.x,b.z,b.id,b.H,b.W)}
  const R=rng(3);for(let i=db.length-1;i>0;i--){const j=R()*(i+1)|0;[db[i],db[j]]=[db[j],db[i]]}
  G.nB=bb.length/8;G.vField=vao([[buf(new Float32Array(bb)),[[0,4,8,0],[1,4,8,4]]]]);G.nD=db.length;G.vDeb=vao([[box,bx],[buf(new Float32Array(db.flat())),[[2,4,5,0,1],[3,1,5,4,1]]]],bi);G.nF=fl.length/5;G.vFl=vao([[buf(new Float32Array(fl)),[[0,4,5,0,1],[1,1,5,4,1]]]]);
  // ground: fine in the city, coarser toward the hills
  const n=420,g=[],gi=[],w=u=>u*3050+Math.sign(u)*Math.pow(Math.max(0,Math.abs(u)-.0),9)*11000;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)g.push(w(i/n*2-1),w(j/n*2-1)-300);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;gi.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}
  G.nG=gi.length;G.vG=vao([[buf(new Float32Array(g)),[[0,2,2,0]]]],buf(new Uint32Array(gi),gl.ELEMENT_ARRAY_BUFFER));
  const S=rng(77),st=[];for(let i=0;i<8200;i++){let d;do{d=[S()*2-1,S()*2-1,S()*2-1]}while(Math.hypot(...d)>1||Math.hypot(...d)<.1);d=V.norm(d);if(i%2){d[1]*=.22;d=V.norm(d)}st.push(...d,Math.min(26,.42/Math.pow(S()+.004,.62)))}
  G.nS=8200;G.vS=vao([[buf(new Float32Array(st)),[[0,4,4,0]]]]);G.nP=city.P.length/8;G.vP=vao([[buf(city.P),[[0,4,8,0],[1,4,8,4]]]]);
  const q=[];for(let c=0;c<6;c++)for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])q.push(x,y,c);G.nT=city.T.length/4;G.vT=vao([[buf(new Float32Array(q)),[[0,3,3,0]]],[buf(city.T),[[1,4,4,0,1]]]]);G.v0=gl.createVertexArray();
  G.n2=noise2(512);G.n3=noise3(64);
  const f=(w,h)=>tex(w,h,gl.RGBA32F,gl.RGBA,gl.FLOAT,null,{near:1});G.fa=f(128,128);G.fb=f(128,128);G.blk=tex(64,64,gl.RGBA32F,gl.RGBA,gl.FLOAT,new Float32Array(16384).fill(INF),{near:1});
  G.f0=hdr(256,256,{mip:1});G.f1=hdr(256,256);G.fField=fbo([G.f0,G.f1]);G.sky=hdr(768,384,{mip:1,rep:1});G.fSky=fbo([G.sky]);
  G.sh=tex(2048,2048,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);G.fSh=fbo([],G.sh);
  G.black=tex(1,1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  const sm=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);G.ms=Math.min(4,sm&&sm.length?sm[0]:0);
}
function upload(F){for(const[t,d,n]of[[G.fa,F.fa,128],[G.fb,F.fb,128],[G.blk,F.bl,64]]){gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,n,n,gl.RGBA,gl.FLOAT,d)}}
function sizeGL(w,h){
  w=Math.max(16,w|0);h=Math.max(16,h|0);if(G.w==w&&G.h==h)return;G.w=w;G.h=h;
  for(const t of G.sized||[])gl.deleteTexture(t);for(const f of G.fs||[])gl.deleteFramebuffer(f);for(const r of G.rb||[])gl.deleteRenderbuffer(r);
  G.sized=[];G.fs=[];G.rb=[];const T=(a,b,o)=>{const t=hdr(a,b,o);G.sized.push(t);return t},F=(c,d)=>{const f=fbo(c,d);G.fs.push(f);return f};
  G.col=T(w,h);G.dep=tex(w,h,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null,{near:1});G.sized.push(G.dep);G.fCol=F([G.col],G.dep);
  const rb=(fm,a,s,x,y)=>{const r=gl.createRenderbuffer();G.rb.push(r);gl.bindRenderbuffer(gl.RENDERBUFFER,r);s?gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,fm,x,y):gl.renderbufferStorage(gl.RENDERBUFFER,fm,x,y);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r)};
  G.fMS=G.fCol;if(G.ms>1){G.fMS=gl.createFramebuffer();G.fs.push(G.fMS);gl.bindFramebuffer(gl.FRAMEBUFFER,G.fMS);rb(gl.RGBA16F,gl.COLOR_ATTACHMENT0,G.ms,w,h);rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT,G.ms,w,h);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!=gl.FRAMEBUFFER_COMPLETE)G.fMS=G.fCol}
  G.mw=w>>1;G.mh=h>>1;G.mir=T(G.mw,G.mh,{mip:1});G.fMir=F([G.mir]);rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT,0,G.mw,G.mh);
  G.vw=Math.ceil(w/2.5);G.vh=Math.ceil(h/2.5);G.vol=T(G.vw,G.vh);G.fVol=F([G.vol]);G.cmp=T(w,h);G.fCmp=F([G.cmp]);
  G.bl=[];let a=w,b=h;for(let i=0;i<6;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);const t=T(a,b),u=T(a,b);G.bl.push({d:t,fd:F([t]),u,fu:F([u]),w:a,h:b})}
}
const target=(f,w,h)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h)};
const quad=()=>{gl.bindVertexArray(G.v0);gl.drawArrays(gl.TRIANGLES,0,3)};
// everything on screen follows from s and nothing else
function render(s,out){
  const{w,h}=G,near=2,far=32000,P=M.persp(FOV*(s.zoom||1),w/h,near,far),Vw=M.look(s.eye,s.dir,s.up||[0,1,0]),VP=M.mul(P,Vw),IV=M.inv(VP),px=Math.max(1,h/900),foc=FOV*h/2;
  const U={uE:s.e,uT:s.T,uS:s.S,uC:s.C,uEp:s.ep,uCam:s.eye,uGlow:s.glow,uSun:s.sun,uSunC:s.sunC,uKey:s.key,uKeyC:s.keyC,uTor:s.tor,uVP:VP,uIV:IV,uMirror:0,uJag:s.e?1:0,uHero:[...HERO.cell,1],uHeroP:HERO.at,uRes:[w,h],uStar:s.star,uDark:s.dark,uCl:s.cloud,uAur:s.aur,uFlash:s.flash,uNF:[near,far],uVo:s.vol,uVR:[G.vw,G.vh],uMet:s.met,uMetA:s.metA,uPx:px,uFoc:foc,uMo:s.mote,uRt:V.norm(V.cross(s.dir,[0,1,0])),uShOn:0,uShM:VP,uExp:s.exp,uRew:s.rew,uTime:s.now,uFade:s.fade};
  const use=(k,o)=>{const p=G.p[k];gl.useProgram(p);set(p,U);if(o)set(p,o);return p};
  const common=()=>{bind(0,G.blk);bind(1,G.fa);bind(2,G.fb);bind(3,G.f0);bind(4,G.f1);bind(5,G.sky);bind(6,G.n2);bind(7,G.n3,gl.TEXTURE_3D);bind(9,G.sh)};
  common();for(const u of[8,10,11,12,13,14])bind(u,G.black);
  const city=()=>{gl.bindVertexArray(G.vCity);gl.drawElementsInstanced(gl.TRIANGLES,36,gl.UNSIGNED_SHORT,0,G.nC)},trees=()=>{const n=s.e==8?G.nT:2600;gl.bindVertexArray(G.vT);gl.drawArraysInstanced(gl.TRIANGLES,0,36,n)},cull=b=>b?gl.enable(gl.CULL_FACE):gl.disable(gl.CULL_FACE);
  // from above
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);target(G.fField,256,256);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);use('field');gl.bindVertexArray(G.vField);gl.drawArrays(gl.POINTS,0,G.nB);gl.disable(gl.BLEND);mips(G.f0);
  bind(5,G.black);target(G.fSky,768,384);use('skymap');quad();mips(G.sky);common();
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  // shadows, when something is bright enough to cast them
  if(s.sun[3]>.01){const c=[s.eye[0]+s.dir[0]*900,0,s.eye[2]+s.dir[2]*900],r=2100,sd=s.sun.slice(0,3),up=Math.abs(sd[1])>.95?[1,0,0]:[0,1,0];U.uShM=M.mul(M.ortho(r,10,9000),M.look(V.add(c,V.mul(sd,4500)),V.mul(sd,-1),up));bind(9,G.black);target(G.fSh,2048,2048);gl.clear(gl.DEPTH_BUFFER_BIT);use('citySh',{uVP:U.uShM});gl.disable(gl.CULL_FACE);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);city();gl.disable(gl.POLYGON_OFFSET_FILL);U.uShOn=1;common()}
  // the city upside down, for the water and the wet streets
  target(G.fMir,G.mw,G.mh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);use('city',{uMirror:1});cull(false);city();
  gl.enable(gl.BLEND);gl.depthMask(false);use('lamp',{uMirror:1,uFoc:foc/2,uPx:Math.max(1,px/2)});gl.bindVertexArray(G.vP);gl.drawArrays(gl.POINTS,0,G.nP);gl.depthMask(true);gl.disable(gl.BLEND);mips(G.mir);bind(8,G.mir);
  // the city
  target(G.fMS,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);use('city');cull(!s.e);gl.frontFace(gl.CCW);city();cull(false);
  use('ground',{uWater:0});gl.bindVertexArray(G.vG);gl.drawElements(gl.TRIANGLES,G.nG,gl.UNSIGNED_INT,0);use('water',{uWater:1});gl.drawElements(gl.TRIANGLES,G.nG,gl.UNSIGNED_INT,0);
  use('tree');trees();if(s.e&&s.e!=9){use('debris');gl.bindVertexArray(G.vDeb);gl.drawElementsInstanced(gl.TRIANGLES,36,gl.UNSIGNED_SHORT,0,G.nD)}
  use('sky');quad();gl.enable(gl.BLEND);gl.depthMask(false);
  if(s.dark>.002){use('star');gl.bindVertexArray(G.vS);gl.drawArrays(gl.POINTS,0,G.nS)}
  use('lamp');gl.bindVertexArray(G.vP);gl.drawArrays(gl.POINTS,0,G.nP);use('one',{uHero:[0,0,s.one]});gl.bindVertexArray(G.vOne);gl.drawArraysInstanced(gl.POINTS,0,1,1);
  if(s.glow[1]>.0005){use('flame');gl.bindVertexArray(G.vFl);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,G.nF)}
  if(s.mote[0]>0){use('mote');gl.bindVertexArray(G.v0);gl.drawArrays(gl.POINTS,0,14000)}
  gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
  if(G.fMS!=G.fCol){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,G.fMS);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,G.fCol);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.DEPTH_BUFFER_BIT,gl.NEAREST)}
  bind(8,G.black);bind(11,G.dep);target(G.fVol,G.vw,G.vh);use('volume');quad();
  bind(10,G.col);bind(12,G.vol);target(G.fCmp,w,h);use('compose');quad();
  let t=G.cmp;G.bl.forEach((b,i)=>{bind(13,t);target(b.fd,b.w,b.h);use('down',{uPx2:[.5/b.w,.5/b.h],uFirst:i?0:Math.min(4,s.exp*.35)});quad();t=b.d});
  gl.enable(gl.BLEND);for(let i=G.bl.length-1;i>0;i--){const b=G.bl[i],c=G.bl[i-1];bind(13,b.d);target(c.fd,c.w,c.h);use('up',{uPx2:[1/b.w,1/b.h],uAmt:i>3?1:.85});quad()}gl.disable(gl.BLEND);
  bind(13,G.cmp);bind(14,G.bl[0].d);target(null,out[0],out[1]);use('final',{uRes:out});quad();
}
