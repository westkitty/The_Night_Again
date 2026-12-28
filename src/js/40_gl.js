// ---- the renderer ----
const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,powerPreference:'high-performance',preserveDrawingBuffer:/[?&]keep/.test(location.search)});
const okGL=gl&&gl.getExtension('EXT_color_buffer_float');if(gl)gl.getExtension('OES_texture_float_linear');
const UN={uBlk:0,uFa:1,uFb:2,uF0:3,uF1:4,uSky:5,uN2:6,uN3:7,uMir:8,uSh:9,uCol:10,uDepth:11,uVol:12,uTex:13,uBloom:14,uFc:15,uHist:8,uHistD:10,uSkyC:12};
// ---- an ending is woven into the shared shaders at their "#hook" lines, so a program only ever carries the
// endings it is about to show. a "kit" is every program for one night: '0' the city as it is, '3' one ending, '2+5' two
const DEFS={ENDED:1,SUNCLOUD:'1.',CARDARK:0,CARPET:1,RUBTINT:'vec3(1.)',DEBRISK:'1.',DUSTK:'1.',HEATK:'1.',RUBK:'1.',FLAMES:'.6',CARCRUSH:1,POSTBLOW:0,CARDUST:0,TREEFALL:1,MILKY:'.38',SKYSTEPS:9,SMOKE:'0.',SELFSHADE:0,GLASSBLOW:0,CHAR:0,RUBSKIN:1,FARPOWK:'1.',FARPOW:'4.',GDUST:1,MUD:'vec3(.060,.052,.040)',KEEPS:1,KSPREAD:'1.',HOLD:0,MECHS:0};
const FLOATS=new Set(['SUNCLOUD','DEBRISK','DUSTK','HEATK','RUBK','FLAMES','MILKY','SMOKE','FARPOWK','FARPOW','KSPREAD']),LEAST=new Set(['KEEPS','RUBSKIN','CARPET','FARPOW','FARPOWK']);
function defines(E){const o={};for(const k in DEFS){if(k=='MECHS'){o[k]=E.reduce((a,e)=>e.mech.reduce((b,m)=>b|1<<m,a),0);if(E.length>1)o[k]|=1<<1|1<<2;continue}if(!E.length&&k=='HEATK'){o[k]='0.';continue}
    const v=E.map(e=>e.defs[k]).filter(x=>x!==undefined);let x=DEFS[k];if(k=='ENDED')x=E.length?1:0;else if(typeof v[0]=='string')x=v[0];else if(v.length){const all=E.map(e=>e.defs[k]===undefined?+DEFS[k]:e.defs[k]);x=LEAST.has(k)?Math.min(...all):Math.max(...all)}
    if(FLOATS.has(k)){x=String(+x);if(!/[.e]/.test(x))x+='.'}o[k]=x}
  return Object.entries(o).map(([k,v])=>`#define ${k} ${v}`).join('\n')+'\n#define MECH(n) (((MECHS>>(n))&1)==1)\n'}
const PART={};function parts(key){if(!PART[key]){const o=PART[key]={};let k='';for(const l of(EGLSL[key]||'').split('\n')){const m=/^\/\/@(\w+)/.exec(l);if(m){k=m[1];o[k]=o[k]||''}else if(k)o[k]+=l+'\n'}}return PART[key]}
const HOOKS=new Set();for(const k in GLSL)GLSL[k].replace(/\/\/#hook (\w+)/g,(_,h)=>HOOKS.add(h));
function src(n,E){return GLSL[n].replace(/\/\/#include (\w+)/g,(_,k)=>GLSL[k+'.glsl']).replace(/\/\/#hook (\w+)/g,(_,h)=>E.map((e,i)=>{const b=parts(e.key)[h];if(!b)return'';
  const head=`\n#define TT ${i?'(uT-uOff)':'uT'}\n#define EP ${i?'uEp2':'uEp'}\n#define XX(i) ${i?'uXb':'uXa'}[i]\n`,tail='\n#undef TT\n#undef EP\n#undef XX\n';return head+(h=='common'?b:`${i?'if(uT>uOff)':''}{\n${b}}`)+tail}).join(''))}
const TEXTS=new Map(),SHD=new Map(),par=gl&&gl.getExtension('KHR_parallel_shader_compile');
function program(v,f,def,E){const H='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n'+def+'\n',a=H+src(v,E),b=H+src(f,E),id=a+'\0'+b;let p=TEXTS.get(id);if(p){p.uses++;return p}
  p=gl.createProgram();p.sh=[[gl.VERTEX_SHADER,a,v],[gl.FRAGMENT_SHADER,b,f]].map(([t,x,n])=>{const s=gl.createShader(t);gl.shaderSource(s,x);gl.compileShader(s);gl.attachShader(p,s);s.n=n;s.x=x;return s});gl.linkProgram(p);p.n=v+'+'+f;p.u={};p.uses=1;p.id=id;p.done=false;TEXTS.set(id,p);return p}
function finish(p){if(p.done)return p;p.done=true;if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(p.n+': '+p.sh.map(s=>{const l=gl.getShaderInfoLog(s)||'';return l&&s.n+' '+l+[...l.matchAll(/0:(\d+)/g)].slice(0,4).map(m=>'\n>> '+s.x.split('\n')[m[1]-1]).join('')}).join('\n')+gl.getProgramInfoLog(p));
  gl.useProgram(p);const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),k=a.name.replace('[0]','');p.u[k]={l:gl.getUniformLocation(p,a.name),t:a.type};if(UN[k]!==undefined)gl.uniform1i(p.u[k].l,UN[k])}for(const s of p.sh){gl.detachShader(p,s);gl.deleteShader(s)}p.sh=null;return p}
function set(p,o){for(const k in o){const u=p.u[k];if(!u||UN[k]!==undefined)continue;const v=o[k];switch(u.t){case gl.FLOAT:gl.uniform1f(u.l,v);break;case gl.INT:gl.uniform1i(u.l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u.l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u.l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u.l,v);break;case gl.FLOAT_MAT3:gl.uniformMatrix3fv(u.l,false,v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(u.l,false,v)}}}
function tex(w,h,i,f,t,data=null,{mip=0,rep=0,near=0}={}){const x=gl.createTexture();gl.activeTexture(gl.TEXTURE17);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,data);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,near?gl.NEAREST:mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,near?gl.NEAREST:gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,rep==2?gl.REPEAT:gl.CLAMP_TO_EDGE);if(mip)gl.generateMipmap(gl.TEXTURE_2D);x.w=w;x.h=h;return x}
const hdr=(w,h,o)=>tex(w,h,gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT,null,o);
function fbo(cs,d){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);cs.forEach((c,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,c,0));gl.drawBuffers(cs.length?cs.map((_,i)=>gl.COLOR_ATTACHMENT0+i):[gl.NONE]);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);f.w=(cs[0]||d).w;f.h=(cs[0]||d).h;return f}
const bind=(u,t,k=gl.TEXTURE_2D)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(k,t)};
const mips=t=>{gl.activeTexture(gl.TEXTURE17);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D)};
function vao(list,idx){const a=gl.createVertexArray();gl.bindVertexArray(a);for(const[b,at]of list){gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[loc,n,stride,off,div]of at){gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,stride*4,off*4);gl.vertexAttribDivisor(loc,div||0)}}if(idx)gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bindVertexArray(null);return a}
const buf=(d,t=gl.ARRAY_BUFFER)=>{gl.bindVertexArray(null);const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};

function noise2(n){ // four tiling fields that are not the same as one another
  const R=rng(5),o=new Uint8Array(n*n*4);
  for(let c=0;c<4;c++){const a=new Float32Array(n*n);let amp=1;for(let f=8;f<=128;f*=2){const g=new Float32Array(f*f);for(let i=0;i<f*f;i++)g[i]=R();
      for(let y=0;y<n;y++){const v=y/n*f,j=v|0,fy=v-j,wy=fy*fy*(3-2*fy);for(let x=0;x<n;x++){const u=x/n*f,i=u|0,fx=u-i,wx=fx*fx*(3-2*fx),i1=(i+1)%f,j1=(j+1)%f;a[y*n+x]+=amp*mix(mix(g[j*f+i],g[j*f+i1],wx),mix(g[j1*f+i],g[j1*f+i1],wx),wy)}}amp*=.55}
    let s=0,q=0;for(const v of a){s+=v;q+=v*v}s/=n*n;const sd=Math.sqrt(q/(n*n)-s*s);for(let i=0;i<n*n;i++)o[i*4+c]=Math.max(0,Math.min(255,127.5+(a[i]-s)/sd*46))}
  return tex(n,n,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,o,{mip:1,rep:2})}
function noise3(n){const t=gl.createTexture(),f=gl.createFramebuffer(),p=G.p.noise;gl.activeTexture(gl.TEXTURE17);gl.bindTexture(gl.TEXTURE_3D,t);gl.texStorage3D(gl.TEXTURE_3D,Math.floor(Math.log2(n))+1,gl.RGBA8,n,n,n);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,w,gl.REPEAT);
  gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,n,n);gl.useProgram(p);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);for(let z=0;z<n;z++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,t,0,z);set(p,{uZ:(z+.5)/n,uN:n});quad()}
  gl.generateMipmap(gl.TEXTURE_3D);gl.deleteFramebuffer(f);return t}

const G={now:'0'},SEGS=6000,segs=new Float32Array(12*SEGS),FOV=1/Math.tan(26*PI/180);
const PROGS={city:['city.vert','city.frag'],cityB:['city.vert','city.frag','#define BROKEN'],cityM:['city.vert','city.frag','#define LITE'],cityMB:['city.vert','city.frag','#define LITE\n#define BROKEN'],citySh:['city.vert','shadow.frag'],cityShB:['city.vert','shadowb.frag'],prop:['prop.vert','prop.frag'],carpet:['carpet.vert','debris.frag'],bolt:['bolt.vert','bolt.frag'],ground:['ground.vert','ground.frag'],water:['ground.vert','water.frag'],skymap:['quad.vert','skymap.frag'],sky:['quad.vert','sky.frag'],star:['star.vert','dot.frag'],
  field:['field.vert','field.frag'],volume:['quad.vert','volume.frag'],compose:['quad.vert','compose.frag'],down:['quad.vert','down.frag'],up:['quad.vert','up.frag'],final:['quad.vert','final.frag'],lamp:['lamp.vert','dot.frag'],one:['one.vert','dot.frag'],debris:['debris.vert','debris.frag'],flame:['flame.vert','flame.frag'],mote:['mote.vert','dot.frag'],tree:['tree.vert','tree.frag'],
  actor:['actor.vert','actor.frag'],actorSh:['actor.vert','shadow.frag'],grow:['grow.vert','grow.frag'],growSh:['grow.vert','shadow.frag']};
const WANTS={cityB:e=>e.length,cityMB:e=>e.length,cityShB:e=>e.length,carpet:e=>e.length,debris:e=>e.length,flame:e=>e.length,bolt:e=>e.length,mote:e=>e.length,actor:e=>e.some(x=>x.actors),actorSh:e=>e.some(x=>x.actors),grow:e=>e.some(x=>x.grow),growSh:e=>e.some(x=>x.grow)};
const KITS=new Map();
const kitKey=F=>F?F.parts.map(c=>c.E.id).join('+'):'0';
// ask for a night's programs; they are made in the background where the machine allows it
function kit(key){let K=KITS.get(key);if(K){K.used=performance.now();return K}
  const E=key=='0'?[]:key.split('+').map(i=>ENDS[+i]),D=defines(E);K={key,p:{},ready:false,used:performance.now(),t0:performance.now()};for(const k in PROGS)if(!WANTS[k]||WANTS[k](E))K.p[k]=program(PROGS[k][0],PROGS[k][1],D+(PROGS[k][2]||''),E);KITS.set(key,K);
  if(KITS.size>6){const old=[...KITS.values()].filter(x=>x!==K&&x.key!='0'&&x.key!=G.now).sort((a,b)=>a.used-b.used)[0];if(old){KITS.delete(old.key);for(const k in old.p){const p=old.p[k];if(--p.uses<1){TEXTS.delete(p.id);gl.deleteProgram(p)}}}}return K}
function kitReady(key,wait=false){const K=kit(key);if(K.ready)return true;if(!wait&&par)for(const k in K.p)if(!K.p[k].done&&!gl.getProgramParameter(K.p[k],par.COMPLETION_STATUS_KHR))return false;
  if(!wait&&!par){for(const k in K.p)if(!K.p[k].done){finish(K.p[k]);return false}} // no way to ask, so one at a time
  const bad=[];for(const k in K.p)try{finish(K.p[k])}catch(e){bad.push(e.message)}if(bad.length)throw new Error([...new Set(bad)].join('\n'));K.ready=true;K.took=performance.now()-K.t0;return true}
function initGL(city){
  G.p={noise:finish(program('quad.vert','noise.frag','',[]))};kitReady('0',true);G.v0=gl.createVertexArray();
  // a box with its own normals, and no two faces sharing a corner
  const v=[],ix=[];const ax=[[0,1,2],[1,2,0],[2,0,1]];for(const[a,b,c]of ax)for(const s of[1,-1]){const n0=v.length/6;for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const P=[0,0,0],N=[0,0,0];P[a]=s;P[b]=p*s;P[c]=q;N[a]=s;v.push(...P,...N)}ix.push(n0,n0+1,n0+2,n0,n0+2,n0+3)}
  const box=buf(new Float32Array(v)),bi=buf(new Uint16Array(ix),gl.ELEMENT_ARRAY_BUFFER),cb=buf(city.C);G.nC=city.C.length/16;
  const ch=(d,o=0)=>[[2,4,16,o,d],[3,4,16,o+4,d],[4,4,16,o+8,d],[5,4,16,o+12,d]],bx=[[0,3,6,0],[1,3,6,3]];
  G.vCity=vao([[box,bx],[cb,ch(1)]],bi);G.aCity=o=>{gl.bindBuffer(gl.ARRAY_BUFFER,cb);for(const[l,n,s,f]of ch(1,o*16))gl.vertexAttribPointer(l,n,gl.FLOAT,false,s*4,f*4)};
  const ob=buf(city.O),rv=[],ri=[],RN=28;for(let i=0;i<=RN;i++){const a=i/RN*2*PI,c=Math.cos(a),q=Math.sin(a);rv.push(c,-1,q,c,0,q,c,1,q,c,0,q)}for(let i=0;i<RN;i++){const a=i*2;ri.push(a,a+1,a+2,a+2,a+1,a+3)}for(const y of[1,-1]){const m=rv.length/6;rv.push(0,y,0,0,y,0);for(let i=0;i<=RN;i++){const a=i/RN*2*PI;rv.push(Math.cos(a),y,Math.sin(a),0,y,0)}for(let i=0;i<RN;i++)y>0?ri.push(m,m+2+i,m+1+i):ri.push(m,m+1+i,m+2+i)}
  G.nO=city.O.length/16;G.iO=ri.length;G.vO=vao([[buf(new Float32Array(rv)),bx],[ob,ch(1)]],buf(new Uint16Array(ri),gl.ELEMENT_ARRAY_BUFFER));
  let hc=0;for(let i=0;i<G.nC;i++){const o=i*16,c=city.C;if(c[o+12]==4&&Math.abs(c[o+4]-HERO.at[0])<c[o+8]&&Math.abs(c[o+5]-HERO.at[1])<=c[o+9]&&c[o+6]>0&&Math.abs(c[o+6]+c[o+10]-HERO.at[2])<.1)hc=i}
  G.vOne=vao([[cb,ch(1,hc*16)]]);
  // building list for the map seen from above; and pieces and flames handed out by size
  const bb=[],db=[],fl=[];for(const b of city.B)if(b.kind<2){bb.push(b.x,b.z,b.id,b.H,b.W,0,0,0);const n=Math.min(9,1+Math.round(b.H*b.W/900));for(let i=0;i<n;i++)db.push([b.x,b.z,b.id,b.H,b.W]);const m=Math.min(7,2+Math.round(b.H/40));for(let i=0;i<m;i++)fl.push(b.x,b.z,b.id,b.H,b.W)}
  const R=rng(3);for(let i=db.length-1;i>0;i--){const j=R()*(i+1)|0;[db[i],db[j]]=[db[j],db[i]]}
  G.nB=bb.length/8;G.vField=vao([[buf(new Float32Array(bb)),[[0,4,8,0],[1,4,8,4]]]]);G.nD=db.length;G.vDeb=vao([[box,bx],[buf(new Float32Array(db.flat())),[[2,4,5,0,1],[3,1,5,4,1]]]],bi);G.nF=fl.length/5;G.vFl=vao([[buf(new Float32Array(fl)),[[0,4,5,0,1],[1,1,5,4,1]]]]);
  // ground: fine in the city, coarser toward the hills
  const n=420,w=u=>u*3050+Math.sign(u)*Math.pow(Math.max(0,Math.abs(u)-.0),9)*11000;const xs=[],zs=[],g=[],gi=[];for(let i=0;i<=n;i++){xs.push(w(i/n*2-1));zs.push(w(i/n*2-1)-300)}for(let x=1086;x<1196;x+=3.5)xs.push(x);for(let z=-2716;z<-2680;z+=5)zs.push(z);xs.sort((a,b)=>a-b);zs.sort((a,b)=>a-b);const nx=xs.length,nz=zs.length;for(const z of zs)for(const x of xs)g.push(x,z);for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;gi.push(a,a+nx,a+1,a+1,a+nx,a+nx+1)}
  G.nG=gi.length;G.vG=vao([[buf(new Float32Array(g)),[[0,2,2,0]]]],buf(new Uint32Array(gi),gl.ELEMENT_ARRAY_BUFFER));
  const S=rng(77),st=[];for(let i=0;i<8200;i++){let d;do{d=[S()*2-1,S()*2-1,S()*2-1]}while(Math.hypot(...d)>1||Math.hypot(...d)<.1);d=V.norm(d);if(i%2){d[1]*=.22;d=V.norm(d)}st.push(...d,Math.min(26,.42/Math.pow(S()+.004,.62)))}
  G.nS=8200;G.vS=vao([[buf(new Float32Array(st)),[[0,4,4,0]]]]);G.nP=city.P.length/8;G.vP=vao([[buf(city.P),[[0,4,8,0],[1,4,8,4]]]]);
  const q=[];for(let c=0;c<6;c++)for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])q.push(x,y,c);G.nT=city.T.length/4;
  // cars and posts are built from a few plain blocks: [middle, half size, part]
  const pm=[],pi=[];const solid=(x,y,z,a,b,c,k,tp=1)=>{for(const[A,B,C]of ax)for(const s of[1,-1]){const n0=pm.length/7;for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const P=[0,0,0],N=[0,0,0];P[A]=s;P[B]=p*s;P[C]=q;N[A]=s;if(P[1]>0){P[0]*=tp;P[2]*=tp<1?tp*1.02:1}if(tp<1&&A!=1)N[1]=.45;pm.push(x+P[0]*a,y+P[1]*b,z+P[2]*c,k,...N)}pi.push(n0,n0+1,n0+2,n0,n0+2,n0+3)}};
  solid(0,.62,0,.9,.28,2.2,0);solid(0,.60,0,.84,.24,2.28,0);solid(0,1.12,-.25,.80,.27,1.15,1,.80);solid(0,1.41,-.25,.62,.035,.86,0);for(const x of[-.82,.82])for(const z of[-1.35,1.35])solid(x,.32,z,.12,.32,.33,2);
  G.iCar=pi.length;solid(0,3.9,0,.075,3.9,.075,8);solid(0,.3,0,.17,.3,.17,8);solid(0,7.9,.75,.05,.05,.8,8);solid(0,7.86,1.45,.13,.06,.34,8);G.iPost=pi.length-G.iCar;
  const pb=buf(new Float32Array(pm)),pe=buf(new Uint16Array(pi),gl.ELEMENT_ARRAY_BUFFER),cr=[],ps=[];for(let i=0;i<city.P.length;i+=8){const k=city.P[i+3],a=city.P.subarray(i,i+8);if(k==3)cr.push(...a);else if(k==0)ps.push(...a)}
  const pv=d=>vao([[pb,[[0,4,7,0],[1,3,7,4]]],[buf(d),[[2,4,8,0,1],[3,4,8,4,1]]]],pe),cars=new Float32Array(cr.length+city.K.length);cars.set(cr);cars.set(city.K,cr.length);// only what is near enough to be seen as a car or a post is ever sent
  const near=(src,cap,test)=>{const b=gl.createBuffer(),d=new Float32Array(cap*8);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d.byteLength,gl.DYNAMIC_DRAW);const o={v:vao([[pb,[[0,4,7,0],[1,3,7,4]]],[b,[[2,4,8,0,1],[3,4,8,4,1]]]],pe),n:0,at:null};
    o.see=e=>{if(o.at&&Math.hypot(e[0]-o.at[0],e[2]-o.at[2])<30)return;o.at=[...e];let n=0;for(let i=0;i<src.length&&n<cap;i+=8)if(test(src,i,e)){for(let k=0;k<8;k++)d[n*8+k]=src[i+k];n++}o.n=n;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferSubData(gl.ARRAY_BUFFER,0,d,0,n*8)};return o};
  G.cars=near(cars,6000,(a,i,e)=>a[i+3]>3.5?Math.hypot(a[i]-e[0],a[i+2]-e[2])<660:Math.abs(a[i+6]-(Math.abs(a[i+7])<1.5?e[0]:e[2]))<660);G.posts=near(new Float32Array(ps),2500,(a,i,e)=>a[i+1]<8.5&&Math.hypot(a[i]-e[0],a[i+2]-e[2])<500);
  G.vCarpet=vao([[box,bx]],bi);G.boltB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.boltB);gl.bufferData(gl.ARRAY_BUFFER,12*4*SEGS,gl.DYNAMIC_DRAW);G.vBolt=vao([[G.boltB,[[0,4,12,0,1],[1,4,12,4,1],[2,4,12,8,1]]]]);G.meshes={};G.cb=cb;G.cells=city.cells;G.ownT=city.own;G.vT=vao([[buf(new Float32Array(q)),[[0,3,3,0]]],[buf(city.T),[[1,4,4,0,1]]]]);
  G.n2=noise2(512);G.n3=noise3(+(/[?&]noise=(\d+)/.exec(location.search)||[])[1]||128);
  const f=(w,h)=>tex(w,h,gl.RGBA32F,gl.RGBA,gl.FLOAT,null,{near:1});G.fa=f(128,128);G.fb=f(128,128);G.fc=f(128,128);G.blk=tex(64,64,gl.RGBA32F,gl.RGBA,gl.FLOAT,new Float32Array(16384).fill(INF),{near:1});
  G.f0=hdr(256,256,{mip:1});G.f1=hdr(256,256);G.fField=fbo([G.f0,G.f1]);G.sky=hdr(1024,512,{mip:1,rep:1});G.skyC=hdr(1024,512,{mip:1,rep:1});G.fSky=fbo([G.skyC,G.sky]);
  G.sh=tex(2048,2048,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);G.fSh=fbo([],G.sh);
  G.black=tex(1,1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  const sm=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);G.ms=Math.min(4,sm&&sm.length?sm[0]:0);
}
function upload(F){for(const[t,d,n]of[[G.fa,F.fa,128],[G.fb,F.fb,128],[G.fc,F.fc,128],[G.blk,F.bl,64]]){gl.activeTexture(gl.TEXTURE17);gl.bindTexture(gl.TEXTURE_2D,t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,n,n,gl.RGBA,gl.FLOAT,d)}for(const c of G.cells){c.t0=1e9;for(const i of c.ids)if(F.fa[i*4+1]>.5)c.t0=Math.min(c.t0,F.fa[i*4])}
  if(G.growV){gl.deleteVertexArray(G.growV.v);gl.deleteBuffer(G.growV.b);G.growV=null}for(const c of F.parts)if(c.E.grow){const d=c.E.grow(c),b=buf(d);G.growV={b,n:d.length/11,v:vao([[b,[[0,4,11,0],[1,4,11,4],[2,3,11,8]]]])}}G.now=kitKey(F)}
function sizeGL(w,h){
  w=Math.max(16,w|0);h=Math.max(16,h|0);if(G.w==w&&G.h==h)return;G.w=w;G.h=h;
  for(const t of G.sized||[])gl.deleteTexture(t);for(const f of G.fs||[])gl.deleteFramebuffer(f);for(const r of G.rb||[])gl.deleteRenderbuffer(r);
  G.sized=[];G.fs=[];G.rb=[];const T=(a,b,o)=>{const t=hdr(a,b,o);G.sized.push(t);return t},F=(c,d)=>{const f=fbo(c,d);G.fs.push(f);return f};
  G.col=T(w,h);G.dep=tex(w,h,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null,{near:1});G.sized.push(G.dep);G.fCol=F([G.col],G.dep);
  const rb=(fm,a,s,x,y)=>{const r=gl.createRenderbuffer();G.rb.push(r);gl.bindRenderbuffer(gl.RENDERBUFFER,r);s?gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,fm,x,y):gl.renderbufferStorage(gl.RENDERBUFFER,fm,x,y);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r)};
  G.fMS=G.fCol;if(G.ms>1){G.fMS=gl.createFramebuffer();G.fs.push(G.fMS);gl.bindFramebuffer(gl.FRAMEBUFFER,G.fMS);rb(gl.RGBA16F,gl.COLOR_ATTACHMENT0,G.ms,w,h);rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT,G.ms,w,h);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!=gl.FRAMEBUFFER_COMPLETE)G.fMS=G.fCol}
  G.mw=w>>1;G.mh=h>>1;G.mir=T(G.mw,G.mh,{mip:1});G.fMir=F([G.mir]);rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT,0,G.mw,G.mh);
  G.vw=Math.ceil(w/2.5);G.vh=Math.ceil(h/2.5);G.vols=[0,1].map(()=>{const v=T(G.vw,G.vh),d=T(G.vw,G.vh);return{v,d,f:F([v,d])}});G.prev=null;G.cmp=T(w,h);G.fCmp=F([G.cmp]);
  G.bl=[];let a=w,b=h;for(let i=0;i<6;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);const t=T(a,b),u=T(a,b);G.bl.push({d:t,fd:F([t]),u,fu:F([u]),w:a,h:b})}
}
const target=(f,w,h)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h)};
const quad=()=>{gl.bindVertexArray(G.v0);gl.drawArrays(gl.TRIANGLES,0,3)};
// which neighbourhoods can be seen from here, nearest first; far enough out, pieces may have come into view from next door
function seen(VP,eye,pad,reach){const out=[];const pl=[];for(const[i,s]of[[0,1],[0,-1],[1,1],[1,-1]])pl.push([0,4,8,12].map(k=>VP[k+3]+s*VP[k+i]));
  for(const c of G.cells){const x0=c.x0-pad,x1=c.x1+pad,z0=c.z0-pad,z1=c.z1+pad,y0=pad>300?-1200:-60,y1=c.h+20+pad;const dx=Math.max(x0-eye[0],0,eye[0]-x1),dz=Math.max(z0-eye[2],0,eye[2]-z1),d=Math.hypot(dx,dz);if(d>reach)continue;
    if(pl.every(p=>p[0]*(p[0]>0?x1:x0)+p[1]*(p[1]>0?y1:y0)+p[2]*(p[2]>0?z1:z0)+p[3]>=0))out.push([d,c])}
  return out.sort((a,b)=>a[0]-b[0]).map(a=>a[1])}
// one stroke, crooked all the way down, with thinner forks that give out before the ground
function boltPath(b,st){const R=rng(b.seed);const run=(p,q,w0,w1,n,j)=>{let l=p,wl=w0;const pts=[p];let ox=0,oz=0;for(let i=1;i<=n;i++){const t=i/n,k=i<n?1:0;ox=ox*.86+(R()-.5)*j;oz=oz*.86+(R()-.5)*j;const c=V.add(V.mix(p,q,t),[ox*k,(R()-.5)*j*.25*k,oz*k]),w=mix(w0,w1,t);st(l,c,wl,w,[b.k,b.k,b.k],0);l=c;wl=w;pts.push(c)}return pts};
  const len=Math.hypot(...V.sub(b.a,b.b)),m=run(b.a,b.b,b.w||1,.9*(b.w||1),62,56*Math.min(1,len/1300));for(let f=0;f<(b.forks===undefined?6:b.forks);f++){const p=m[6+(R()*44|0)],l=(160+R()*320)*Math.min(1,len/1300);run(p,[p[0]+(R()-.5)*l*1.7,p[1]-l*(.5+.5*R()),p[2]+(R()-.5)*l*1.7],.42*(b.w||1),.04,14,30*Math.min(1,len/1300))}}
// everything on screen follows from s, and, when s.keep allows it, a little from the frame before
let tick=0;
function render(s,out){
  const{w,h}=G,near=1.2,far=32000,P=M.persp(FOV*(s.zoom||1),w/h,near,far),Vw=M.look(s.eye,s.dir,s.up||[0,1,0]),VP=M.mul(P,Vw),IV=M.inv(VP),px=Math.max(1,h/900),foc=FOV*(s.zoom||1)*h/2,keep=G.prev?s.keep||0:0;tick++;
  const K=KITS.get(s.F?kitKey(s.F):'0'),EE=s.F?s.F.parts.map(c=>c.E):[];K.used=performance.now();G.p=Object.assign({noise:G.p.noise},K.p);
  const U={uT:s.T,uS:s.S,uC:s.C,uEp:s.ep,uCam:s.eye,uGlow:s.glow,uSun:s.sun,uSunC:s.sunC,uKey:s.key,uKeyC:s.keyC,uKeyS:s.keyS===undefined?1:s.keyS,uOff:s.off,uEp2:s.ep2,uXa:s.xa,uXb:s.xb,uMoV:s.moteV,uMoC:s.moteC,uVP:VP,uIV:IV,uMirror:0,uPart:0,uHero:[...HERO.cell,1],uHeroP:HERO.at,uRes:[w,h],uStar:s.star,uDark:s.dark,uDisc:s.disc===undefined?1:s.disc,uCl:s.cloud,uAur:s.aur,uFl:s.fl,uNF:[near,far],uVo:s.vol,uVR:[G.vw,G.vh],uPx:px,uFoc:foc,uMo:s.mote,uRt:V.norm(V.cross(s.dir,[0,1,0])),uShOn:0,uShM:VP,uExp:s.exp,uRew:s.rew,uTime:s.now,uFade:s.fade,uKeep:keep,uJ:keep?(tick*.61803399)%1:0,uPV:G.prev||VP};
  const use=(k,o)=>{const p=G.p[k];gl.useProgram(p);set(p,U);if(o)set(p,o);return p};
  const common=()=>{bind(0,G.blk);bind(1,G.fa);bind(2,G.fb);bind(3,G.f0);bind(4,G.f1);bind(5,G.sky);bind(6,G.n2);bind(7,G.n3,gl.TEXTURE_3D);bind(9,G.sh);bind(15,G.fc)};
  common();for(const u of[8,10,11,12,13,14])bind(u,G.black);
  const pad=s.pad,sees=(m,r=1e9,e=s.eye)=>seen(m,e,pad,r);
  const city=cs=>{gl.bindVertexArray(G.vCity);for(let i=0;i<cs.length;i++){let o=cs[i].o,n=cs[i].n;while(i+1<cs.length&&cs[i+1].o==o+n){n+=cs[++i].n}G.aCity(o);gl.drawElementsInstanced(gl.TRIANGLES,36,gl.UNSIGNED_SHORT,0,n)}gl.bindVertexArray(G.vO);gl.drawElementsInstanced(gl.TRIANGLES,G.iO,gl.UNSIGNED_SHORT,0,G.nO);gl.bindBuffer(gl.ARRAY_BUFFER,null)};
  const trees=()=>{const n=EE.some(e=>e.trees)?G.nT:G.ownT;gl.bindVertexArray(G.vT);gl.drawArraysInstanced(gl.TRIANGLES,0,36,n)},cull=b=>b?gl.enable(gl.CULL_FACE):gl.disable(gl.CULL_FACE),loose=EE.some(e=>e.mech.length>0);
  // whatever walks, flies or grows here
  const beings=(sh,o={})=>{if(s.actors.length&&G.p.actor){const p=use(sh?'actorSh':'actor',o);cull(false);for(const a of s.actors){const m=G.meshes[a.mesh]||(G.meshes[a.mesh]=MESH[a.mesh]());set(p,{uB:a.bones,uSkin:a.skin,uTone:a.tone||[0,0,0,0],uHow:sh||o.uMirror?[...(a.how||[0,0,0]).slice(0,3),0]:a.how||[0,0,0,0]});if(!sh)bind(13,m.tex||G.black);gl.bindVertexArray(m.v);const n=!sh&&!o.uMirror&&a.how&&a.how[3]>1?a.how[3]:1;gl.drawElementsInstanced(gl.TRIANGLES,m.n,m.t,0,n)}bind(13,G.black)}
    if(G.growV&&G.p.grow&&s.e){use(sh?'growSh':'grow',o);cull(false);gl.bindVertexArray(G.growV.v);gl.drawArrays(gl.TRIANGLES,0,G.growV.n)}};
  // whole pieces are drawn by a program that never throws a pixel away, so that whatever they hide costs nothing
  const both=(a,b,cs,o={})=>{use(a,{...o,uPart:loose?1:0});cull(!o.uMirror);city(cs);cull(false);if(loose){const hit=cs.filter(c=>s.T>=c.t0);if(hit.length){use(b,{...o,uPart:2});city(hit)}}};
  // from above
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);target(G.fField,256,256);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);use('field');gl.bindVertexArray(G.vField);gl.drawArrays(gl.POINTS,0,G.nB);gl.disable(gl.BLEND);mips(G.f0);
  bind(5,G.black);target(G.fSky,1024,512);use('skymap');quad();mips(G.sky);mips(G.skyC);common();
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  // shadows, held to a grid of their own so their edges do not crawl
  if(s.sun[3]>.01&&s.sun[1]>.03){const n=G.sh.w,r=1700,sd=s.sun.slice(0,3),up=Math.abs(sd[1])>.95?[1,0,0]:[0,1,0],ax=V.norm(V.cross(V.mul(sd,-1),up)),ay=V.cross(ax,V.mul(sd,-1)),g=2*r/n,c0=[s.eye[0]+s.dir[0]*900,0,s.eye[2]+s.dir[2]*900],sn=v=>Math.round(V.dot(c0,v)/g)*g-V.dot(c0,v),c=V.add(c0,V.add(V.mul(ax,sn(ax)),V.mul(ay,sn(ay))));
    U.uShM=M.mul(M.ortho(r,10,9000),M.look(V.add(c,V.mul(sd,4500)),V.mul(sd,-1),up));bind(9,G.black);target(G.fSh,n,n);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);const cs=sees(U.uShM);both('citySh','cityShB',cs,{uVP:U.uShM});beings(true,{uVP:U.uShM});gl.disable(gl.POLYGON_OFFSET_FILL);U.uShOn=1;common()}
  // the city upside down, for the water and the wet streets
  const vis=sees(VP);
  target(G.fMir,G.mw,G.mh);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);both('cityM','cityMB',sees(VP,s.e?2200:3600),{uMirror:1});beings(false,{uMirror:1});
  gl.enable(gl.BLEND);gl.depthMask(false);use('lamp',{uMirror:1,uFoc:foc*G.mh/h,uPx:Math.max(1,px*G.mh/h)});gl.bindVertexArray(G.vP);gl.drawArrays(gl.POINTS,0,G.nP);gl.depthMask(true);gl.disable(gl.BLEND);mips(G.mir);bind(8,G.mir);
  // the city
  target(G.fMS,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.frontFace(gl.CCW);both('city','cityB',vis);
  use('prop');cull(true);if(s.eye[1]<620){G.cars.see(s.eye);G.posts.see(s.eye);gl.bindVertexArray(G.cars.v);gl.drawElementsInstanced(gl.TRIANGLES,G.iCar,gl.UNSIGNED_SHORT,0,G.cars.n);gl.bindVertexArray(G.posts.v);gl.drawElementsInstanced(gl.TRIANGLES,G.iPost,gl.UNSIGNED_SHORT,G.iCar*2,G.posts.n)}cull(false);
  use('ground',{uWater:0});gl.bindVertexArray(G.vG);gl.drawElements(gl.TRIANGLES,G.nG,gl.UNSIGNED_INT,0);use('water',{uWater:1});gl.drawElements(gl.TRIANGLES,G.nG,gl.UNSIGNED_INT,0);
  use('tree');trees();beings(false);
  if(loose){cull(true);use('debris');gl.bindVertexArray(G.vDeb);gl.drawElementsInstanced(gl.TRIANGLES,36,gl.UNSIGNED_SHORT,0,G.nD);if(EE.every(e=>e.defs.CARPET!==0))for(const[n,c]of[[104,3.1],[104,12]]){use('carpet',{uGrid:[n,c]});gl.bindVertexArray(G.vCarpet);gl.drawElementsInstanced(gl.TRIANGLES,36,gl.UNSIGNED_SHORT,0,n*n)}cull(false)}
  bind(12,G.skyC);use('sky');quad();bind(12,G.black);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  if(s.dark>.002){use('star');gl.bindVertexArray(G.vS);gl.drawArrays(gl.POINTS,0,G.nS)}
  use('lamp');gl.bindVertexArray(G.vP);gl.drawArrays(gl.POINTS,0,G.nP);use('one',{uHero:[0,0,s.one]});gl.bindVertexArray(G.vOne);gl.drawArraysInstanced(gl.POINTS,0,1,1);
  if(s.glow[1]>.0005&&G.p.flame){use('flame');gl.bindVertexArray(G.vFl);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,G.nF)}
  if(s.mote[0]>0&&G.p.mote){use('mote');gl.bindVertexArray(G.v0);gl.drawArrays(gl.POINTS,0,14000)}
  if(G.p.bolt&&(s.bolts.length||s.streaks)){let n=0;const st=(a,b,ka,kb,c,w)=>{if(n>=SEGS)return;const o=n*12;segs[o]=a[0];segs[o+1]=a[1];segs[o+2]=a[2];segs[o+3]=ka;segs[o+4]=b[0];segs[o+5]=b[1];segs[o+6]=b[2];segs[o+7]=kb;segs[o+8]=c[0];segs[o+9]=c[1];segs[o+10]=c[2];segs[o+11]=w;n++};for(const b of s.bolts)if(b.k>.02)boltPath(b,st);if(s.streaks)s.streaks(st);
    if(n){gl.bindBuffer(gl.ARRAY_BUFFER,G.boltB);gl.bufferSubData(gl.ARRAY_BUFFER,0,segs,0,n*12);use('bolt');gl.bindVertexArray(G.vBolt);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}}
  gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
  if(G.fMS!=G.fCol){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,G.fMS);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,G.fCol);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,G.fMS);gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT])}
  const[a,b]=G.vols;G.vols=[b,a];bind(8,b.v);bind(10,b.d);bind(11,G.dep);bind(12,G.skyC);target(a.f,G.vw,G.vh);use('volume');quad();G.prev=VP;
  bind(8,G.black);bind(10,G.col);bind(12,a.v);target(G.fCmp,w,h);use('compose');quad();
  let t=G.cmp;G.bl.forEach((b,i)=>{bind(13,t);target(b.fd,b.w,b.h);use('down',{uPx2:[.5/b.w,.5/b.h],uFirst:i?0:Math.min(4,s.exp*.35)});quad();t=b.d});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=G.bl.length-1;i>0;i--){const b=G.bl[i],c=G.bl[i-1];bind(13,b.d);target(c.fd,c.w,c.h);use('up',{uPx2:[1/b.w,1/b.h],uAmt:i>3?1:.85});quad()}gl.disable(gl.BLEND);
  bind(13,G.cmp);bind(14,G.bl[0].d);target(null,out[0],out[1]);use('final',{uRes:out});quad();
}
