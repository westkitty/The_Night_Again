// ---- whatever walks, flies or hangs over the city. every pose is worked out from the clock alone, never from the pose before it ----
const GLB={};const MESH={};
const Qt={mul:(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],
  rot:(q,v)=>{const[x,y,z,w]=q,a=2*(y*v[2]-z*v[1]),b=2*(z*v[0]-x*v[2]),c=2*(x*v[1]-y*v[0]);return[v[0]+w*a+y*c-z*b,v[1]+w*b+z*a-x*c,v[2]+w*c+x*b-y*a]},
  ax:(a,t)=>{const s=Math.sin(t/2),n=V.norm(a);return[n[0]*s,n[1]*s,n[2]*s,Math.cos(t/2)]},inv:q=>[-q[0],-q[1],-q[2],q[3]],
  arc:(a,b)=>{const u=V.norm(a),v=V.norm(b),c=V.cross(u,v),w=1+V.dot(u,v);if(w<1e-5)return[1,0,0,0];const l=Math.hypot(...c,w);return[c[0]/l,c[1]/l,c[2]/l,w/l]}};
// three rows of a matrix, where the shader wants them
const row3=(o,i,q,p)=>{const x=Qt.rot(q,[1,0,0]),y=Qt.rot(q,[0,1,0]),z=Qt.rot(q,[0,0,1]);for(let r=0;r<3;r++)o.set([x[r],y[r],z[r],p[r]],i*12+r*4)};
// ---- where the feet go. a step is taken when standing where it is would no longer do, and it stays where it is put ----
function footfalls({at,legs,C,sw,t0,t1,eps=8,snap}){
  const W=legs.map((g,k)=>{const nom=t=>{const[x,z,y]=at(t),o=typeof g.o=='function'?g.o(t):g.o,c=Math.cos(y),s=Math.sin(y);return[x+o[0]*c+o[1]*s,z-o[0]*s+o[1]*c]};
    let cur=nom(t0);const st=[];for(let t=t0+(g.ph%1)*C;t<t1;t+=C){const b=t+sw*C;let to=nom(b+.5*(1-sw)*C);if(snap)to=snap(to,k,b);if(Math.hypot(to[0]-cur[0],to[1]-cur[1])>eps){st.push({a:t,b,x0:cur[0],z0:cur[1],x:to[0],z:to[1],k});cur=to}}return{st,o:nom(t0)}});
  // [x, z, how far through the air, whether it is in the air]
  const foot=(k,t)=>{const{st,o}=W[k];let p=[o[0],o[1],0,0];for(const s of st){if(t<s.a)break;if(t>=s.b)p=[s.x,s.z,0,0];else{const u=(t-s.a)/(s.b-s.a),e=ss(0,1,u);p=[mix(s.x0,s.x,e),mix(s.z0,s.z,e),Math.sin(PI*Math.pow(u,.85)),u]}}return p};
  return{W,foot,all:W.flatMap(w=>w.st).sort((a,b)=>a.b-b.b)}}
// what is under a list of footfalls: which buildings, when, and how. each: [t, x, z, radius, manner, dx, dz, only if taller than]
function trodden(city,ev){const hit=new Map();for(const[t,x,z,r,m,dx=0,dz=1,tall=0]of ev){const i0=Math.floor((x-r-50)/PX),i1=Math.floor((x+r+50)/PX),j0=Math.floor((z-r-50)/PZ),j1=Math.floor((z+r+50)/PZ);
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)for(const b of city.byBlock.get(i+','+j)||[]){if(b.H<tall)continue;const qx=Math.max(0,Math.abs(b.x-x)-b.wx*.8),qz=Math.max(0,Math.abs(b.z-z)-b.wz*.8);if(qx*qx+qz*qz>r*r)continue;const h=hit.get(b.id);if(!h||t<h.t)hit.set(b.id,{t,m,d:V2(dx||b.x-x,dz||b.z-z)})}}return hit}
// a way through the city: a smooth line, walked at a pace that starts and stops gently
function way_(pts,t0,t1,ramp=3){const S=[],n=240,B=u=>{const k=pts.length-1,f=u*k,i=Math.min(k-1,f|0),v=f-i,g=j=>pts[Math.max(0,Math.min(k,i+j))],c=q=>{const a=g(-1)[q],b=g(0)[q],d=g(1)[q],e=g(2)[q];return .5*(2*b+(d-a)*v+(2*a-5*b+4*d-e)*v*v+(3*b-a-3*d+e)*v*v*v)};return[c(0),c(1)]};
  let L=0,p=B(0);S.push([0,...p]);for(let i=1;i<=n;i++){const q=B(i/n);L+=Math.hypot(q[0]-p[0],q[1]-p[1]);S.push([L,...q]);p=q}
  const D=t1-t0,r=Math.min(ramp,D/2),v=L/(D-r),dist=t=>{const u=Math.max(0,Math.min(D,t-t0));return u<r?v*u*u/(2*r):u>D-r?L-v*(D-u)*(D-u)/(2*r):v*(u-r/2)},
    on=l=>{l=Math.max(0,Math.min(L,l));let a=0,b=n;while(b-a>1){const m=a+b>>1;if(S[m][0]<=l)a=m;else b=m}const f=(l-S[a][0])/Math.max(1e-6,S[b][0]-S[a][0]);return[mix(S[a][1],S[b][1],f),mix(S[a][2],S[b][2],f)]};
  return t=>{const l=dist(t),q=on(l),a=on(l-26),b=on(l+26);return[q[0],q[1],Math.atan2(-(b[0]-a[0]),-(b[1]-a[1]))]}}
const turnTo=(a,b,k)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return a+d*k};

// ---- Dexter. his own model, his own bones ----
let DEX=null,DEXIMG=null;
function openGLB(b64){const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const dv=new DataView(u.buffer),n=dv.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(u.subarray(20,20+n))),o=28+n;
  const acc=i=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView],c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type],T={5126:Float32Array,5123:Uint16Array,5121:Uint8Array,5125:Uint32Array}[a.componentType],at=o+(v.byteOffset||0)+(a.byteOffset||0),N=a.count*c,w=T.BYTES_PER_ELEMENT,st=v.byteStride||c*w;
    if(st==c*w)return new T(u.buffer.slice(at,at+N*w));const r=new T(N),d=new T(u.buffer.slice(at,at+st*a.count));for(let i=0;i<a.count;i++)for(let k=0;k<c;k++)r[i*c+k]=d[i*st/w+k];return r};
  const im=j.images[0],v=j.bufferViews[im.bufferView];return{j,acc,img:new Blob([u.subarray(o+(v.byteOffset||0),o+(v.byteOffset||0)+v.byteLength)],{type:im.mimeType})}}
// ready before the first frame, so that nothing ever has to wait for him
async function wakeBeings(){if(!GLB.dexter||DEX)return;const g=openGLB(GLB.dexter),{j,acc}=g,sk=j.skins[0],N=j.nodes,name=N.map(n=>n.name),par=N.map(()=>-1);N.forEach((n,i)=>(n.children||[]).forEach(c=>par[c]=i));
  DEXIMG=await createImageBitmap(g.img,{premultiplyAlpha:'none',colorSpaceConversion:'none'});
  const idle=j.animations.find(a=>a.name=='idle'),L=N.map(n=>({t:n.translation||[0,0,0],r:n.rotation||[0,0,0,1]}));for(const c of idle.channels){const v=acc(idle.samplers[c.sampler].output);if(c.target.path=='translation')L[c.target.node]={...L[c.target.node],t:[...v.slice(0,3)]};if(c.target.path=='rotation')L[c.target.node]={...L[c.target.node],r:[...v.slice(0,4)]}}
  rig({name,par,L,joints:sk.joints,ib:acc(sk.inverseBindMatrices),g})}
// the bones and how they hang, without the skin: enough to know where every part of him is
function rig({name,par,L,joints,ib,g}){const P=[],R=[],go=i=>{if(P[i])return;if(par[i]<0){P[i]=L[i].t;R[i]=L[i].r;return}go(par[i]);P[i]=V.add(P[par[i]],Qt.rot(R[par[i]],L[i].t));R[i]=Qt.mul(R[par[i]],L[i].r)};L.forEach((_,i)=>go(i));
  const id=Object.fromEntries(name.map((n,i)=>[n,i])),sub=L.map((_,i)=>L.map((_,k)=>k).filter(k=>{for(let q=k;q>=0;q=par[q])if(q==i)return true;return false}));
  DEX={g,P,R,id,sub,joints,ib,S:430};
  DEX.legs=[['LeftHind',['LeftUpLeg','LeftLeg','LeftHindFoot','LeftHindToeBase']],['LeftFront',['LeftArm','LeftForeArm','LeftFrontFoot','LeftFrontToeBase']],['RightHind',['RightUpLeg','RightLeg','RightHindFoot','RightHindToeBase']],['RightFront',['RightArm','RightForeArm','RightFrontFoot','RightFrontToeBase']]].map(([n,b])=>{const c=b.map(x=>id[x]);return{n,b:c,o:[P[c[3]][0],P[c[3]][2]],h:P[c[3]][1]}})}
// o: at [x,y,z,yaw], drop, slide, pitch, roll, bend (spine), neck [yaw,pitch,roll], jaw, tail [lift,swing], feet [[x,y,z] in the world, or {m:[x,y,z]} beside his own body], toe [..]
function dexPose(o){const D=DEX,I=D.id,P=D.P.map(p=>[...p]),R=D.R.map(r=>[...r]),k=D.S;
  const turn=(b,q)=>{const c=P[b];for(const i of D.sub[b]){if(i!=b)P[i]=V.add(c,Qt.rot(q,V.sub(P[i],c)));R[i]=Qt.mul(q,R[i])}},shift=v=>{for(const i of D.sub[I.Hips])P[i]=V.add(P[i],v)},X=[1,0,0],Y=[0,1,0],Z=[0,0,1],T=(n,a,t)=>t&&turn(I[n],Qt.ax(a,t));
  shift([o.sway||0,-(o.drop||0),-(o.slide||0)]);T('Hips',X,o.pitch||0);T('Hips',Z,o.roll||0);const b=o.bend||[0,0,0];for(const s of['Spine','Spine1','Spine2','Spine3']){T(s,X,b[0]/4);T(s,Y,b[1]/4);T(s,Z,b[2]/4)}
  const cy=Math.cos(o.at[3]),sy=Math.sin(o.at[3]),un=p=>{const x=(p[0]-o.at[0])/k,y=(p[1]-o.at[1])/k,z=(p[2]-o.at[2])/k;return[x*cy-z*sy,y,x*sy+z*cy]};
  const n=o.neck||[0,0,0];T('Neck',Y,n[0]*.35);T('Neck',X,n[1]*.45);T('Neck1',Y,n[0]*.25);T('Neck1',X,n[1]*.2);T('Head',Y,n[0]*.4);T('Head',X,n[1]*.35+(o.nod||0));T('Head',Z,n[2]);T('Jaw',X,-(o.jaw||0));
  const tl=o.tail||[0,0];for(let i=1;i<=6;i++){T('Tail'+i,X,(i==1?-(o.pitch||0)*.8:0)+tl[0]/6);T('Tail'+i,Y,tl[1]/6)}
  D.legs.forEach((g,q)=>{const f=o.feet[q],to=f.m||V.add(un(f),[0,g.h,0]),[a,b1,c,e]=g.b,A=P[a],seg=[V.sub(P[b1],A),V.sub(P[c],P[b1]),V.sub(P[e],P[c])];
    // three lengths and one number: how far folded. the leg keeps the bends it was born with, more or less of them
    const an=seg.map(s=>Math.atan2(s[2],-s[1])),ln=seg.map(s=>Math.hypot(s[1],s[2])),sm=seg.reduce((x,y)=>V.add(x,y)),am=Math.atan2(sm[2],-sm[1]),w=V.sub(to,A),d=Math.hypot(...w),make=t=>seg.map((s,i)=>{const z=am+(an[i]-am)*(1+t);return[s[0],-Math.cos(z)*ln[i],Math.sin(z)*ln[i]]}),len=t=>Math.hypot(...make(t).reduce((x,y)=>V.add(x,y)));
    let lo=-1,hi=3.2;for(let i=0;i<22;i++){const m=(lo+hi)/2;if(len(m)>d)lo=m;else hi=m}const F=make((lo+hi)/2),al=Qt.arc(F.reduce((x,y)=>V.add(x,y)),w);
    [[a,b1],[b1,c],[c,e]].forEach(([i,n],s)=>turn(i,Qt.arc(V.sub(P[n],P[i]),Qt.rot(al,F[s]))));
    const flat=Qt.mul(Qt.ax(X,(o.toe||[0,0,0,0])[q]),D.R[e]);turn(e,Qt.mul(flat,Qt.inv(R[e])))});
  const out=new Float32Array(480),yq=Qt.ax(Y,o.at[3]);D.joints.forEach((b,i)=>{const m=D.ib.subarray(i*16,i*16+16),q=Qt.mul(yq,R[b]),p=V.add([o.at[0],o.at[1],o.at[2]],V.mul(Qt.rot(yq,P[b]),k)),cx=Qt.rot(q,[m[0],m[1],m[2]]),cy2=Qt.rot(q,[m[4],m[5],m[6]]),cz=Qt.rot(q,[m[8],m[9],m[10]]),ct=V.add(V.mul(Qt.rot(q,[m[12],m[13],m[14]]),k),p);for(let r=0;r<3;r++)out.set([cx[r]*k,cy2[r]*k,cz[r]*k,ct[r]],i*12+r*4)});
  out.head=V.add([o.at[0],o.at[1],o.at[2]],V.mul(Qt.rot(yq,P[I.Head]),k));return out}
MESH.dexter=()=>{const{j,acc}=DEX.g,p=j.meshes[0].primitives[0],a=p.attributes,b=(d,t)=>buf(d,t),uv=acc(a.TEXCOORD_0),u4=new Float32Array(uv.length*2);for(let i=0;i<uv.length/2;i++){u4[i*4]=uv[i*2];u4[i*4+1]=uv[i*2+1]}
  const ix=acc(p.indices),v=vao([[b(acc(a.POSITION)),[[0,3,3,0]]],[b(acc(a.NORMAL)),[[1,3,3,0]]],[b(u4),[[2,4,4,0]]],[b(new Float32Array(acc(a.JOINTS_0))),[[3,4,4,0]]],[b(acc(a.WEIGHTS_0)),[[4,4,4,0]]]],b(ix,gl.ELEMENT_ARRAY_BUFFER));
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE17);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,DEXIMG);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  return{v,n:ix.length,t:gl.UNSIGNED_SHORT,tex:t}};

// ---- things made here, out of tubes. every point is tied to one or two bones ----
function maker(){const o=[],ix=[];const M={
    // pts, thickness at u [across, up], sides, bone at u ([i] or [i,j,weight of j]), material
    tube(pts,r,sides,bone,mat,up=[0,1,0],cap=true){const n0=o.length/16,n=pts.length;let l=0;for(let i=0;i<n;i++){const u=i/(n-1),d=V.norm(V.sub(pts[Math.min(n-1,i+1)],pts[Math.max(0,i-1)])),a=V.norm(V.cross(Math.abs(V.dot(d,up))>.97?[1,0,.01]:up,d)),b=V.cross(d,a),q=r(u),[ra,rb]=q.length?q:[q,q],B=bone(u);if(i)l+=Math.hypot(...V.sub(pts[i],pts[i-1]));
        for(let k=0;k<=sides;k++){const t=k/sides*2*PI,c=Math.cos(t),s=Math.sin(t),e=V.add(V.mul(a,c*ra),V.mul(b,s*rb)),nn=V.norm(V.add(V.mul(a,c/Math.max(ra,.01)),V.mul(b,s/Math.max(rb,.01))));o.push(...V.add(pts[i],e),...nn,l,k/sides,mat,u,B[0],B[1]||0,0,0,1-(B[2]||0),B[2]||0)}}
      // two of the four bones are never used
      for(let i=0;i<n-1;i++)for(let k=0;k<sides;k++){const a=n0+i*(sides+1)+k,b=a+sides+1;ix.push(a,b,a+1,a+1,b,b+1)}
      if(cap)for(const e of[0,n-1]){const m=o.length/16,B=bone(e/(n-1)),d=V.norm(V.sub(pts[e],pts[e?n-2:1]));o.push(...pts[e],...d,e?l:0,0,mat,e?1:0,B[0],B[1]||0,0,0,1-(B[2]||0),B[2]||0);for(let k=0;k<sides;k++)ix.push(m,n0+e*(sides+1)+k,n0+e*(sides+1)+k+1)}return M},
    done(){const S=16,b=buf(new Float32Array(o));return{v:vao([[b,[[0,3,S,0],[1,3,S,3],[2,4,S,6],[3,4,S,10],[4,2,S,14]]]],buf(new Uint32Array(ix),gl.ELEMENT_ARRAY_BUFFER)),n:ix.length,t:gl.UNSIGNED_INT}}};return M}
const seg_=(a,b,n=1)=>Array.from({length:n+1},(_,i)=>V.mix(a,b,i/n)),arcPts=(R,a0,a1,n,f)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n);return f(Math.cos(a)*R,Math.sin(a)*R,a)});
const rib=(u,n,k)=>1+k*Math.pow(Math.abs(Math.sin(u*n*PI)),6);
// a loom: unclosed rings about a spindle, and what it draws out between them. the small one, some sixty metres across
MESH.craft=()=>{const m=maker(),R=30;m.tube(arcPts(R,1.25,5.2,90,(x,y,a)=>[x,9*Math.sin(a*1.6),y]),u=>{const e=Math.sqrt(Math.sin(PI*Math.min(1,Math.max(0,u))));return[(1.2+3.6*e)*rib(u,34,.10),(.7+2.0*e)*rib(u,34,.10)]},12,()=>[0],0);
  m.tube(arcPts(R*.92,3.5,7.6,60,(x,y)=>[x*.42,y+2,x*.9]),u=>(.5+1.6*Math.sin(PI*u))*rib(u,20,.12),9,()=>[1],0);m.tube([[0,17,0],[0,9,0],[0,3,0],[0,-3,0],[0,-9,0],[0,-15,0],[0,-22,0]],u=>.4+3.3*Math.pow(Math.sin(PI*Math.min(1,u*1.05)),2),10,()=>[0],0);
  for(let i=0;i<18;i++){const a=1.35+i*.215;m.tube([[Math.cos(a)*(R-2),9*Math.sin(a*1.6),Math.sin(a)*(R-2)],[Math.cos(a)*2.1,-2+2*Math.sin(i),Math.sin(a)*2.1]],()=>.16,4,()=>[0],1,[0,1,0],false)}
  for(let k=0;k<5;k++){const a=1.5+k*.85,x=Math.cos(a)*R*.95,z=Math.sin(a)*R*.95;m.tube(seg_([x,9*Math.sin(a*1.6),z],[x*.9,-46-k*9,z*.9],10),u=>.42*(1-u*.7),5,u=>{const f=u*3,i=Math.min(2,f|0);return[i?1+i:0,2+i,f-i]},1)}return m.done()};
// the large one. two and a half kilometres, and no two of its rings agree
MESH.ship=()=>{const m=maker(),tilt=(p,a,b)=>Qt.rot(Qt.mul(Qt.ax([1,0,0],a),Qt.ax([0,0,1],b)),p),bow=(R,a0,a1,n,a,b,o,lift,w,h,sides,bone,k)=>m.tube(arcPts(R,a0,a1,n,(x,y,t)=>V.add(o,tilt([x,lift*Math.sin((t-a0)/(a1-a0)*PI),y],a,b))),u=>{const e=Math.pow(Math.sin(PI*sat(u*.98+.01)),.55);return[(5+w*e)*rib(u,k,.09),(4+h*e)*rib(u,k,.09)]},sides,()=>[bone],0);
  // five bows, none of them closed, none of them level with another
  bow(1380,2.35,5.35,170,.05,-.16,[60,20,-60],-190,86,34,16,0,92);bow(1120,-.95,1.55,140,-.13,.20,[-90,40,80],-260,74,30,15,1,70);bow(760,.95,4.0,130,.22,.07,[40,-60,-40],-150,58,26,14,2,56);bow(700,3.6,6.1,110,-.25,-.12,[-30,-70,60],-120,50,24,13,1,48);bow(400,.3,4.7,96,.10,.30,[0,-110,0],-60,38,22,12,2,40);
  // the spindle they hang from, and it is longer than all of them
  m.tube(Array.from({length:90},(_,i)=>{const u=i/89;return[60*Math.sin(u*5),320*Math.sin(PI*u)-240*Math.pow(1-u,3)*1.6+90,mix(-2900,2050,u)]}),u=>{const e=Math.pow(Math.sin(PI*Math.pow(u,.8)),.8);return[(4+104*e)*rib(u,84,.10),(4+76*e)*rib(u,84,.10)]},18,()=>[0],0);
  for(let i=0;i<9;i++){const z=-1500+i*330,s=i%2?1:-1;m.tube(Array.from({length:14},(_,k)=>{const u=k/13;return[s*(60+u*(560+90*Math.sin(i*2.1))),300-60*u-430*u*u,z+230*u*u]}),u=>[(30-27*u)*rib(u,12,.2),(18-15*u)],8,()=>[0],0)}
  // and the fingers, reaching down
  for(let i=0;i<7;i++){const a=i/7*2*PI+.2,r=150+60*(i%3);m.tube(Array.from({length:18},(_,k)=>{const u=k/17;return[Math.cos(a)*(r*(1-.55*u)+150*Math.sin(PI*u)),60-(520+130*(i%2))*u,Math.sin(a)*(r*(1-.55*u)+150*Math.sin(PI*u))]}),u=>[(34-31*u)*rib(u,14,.16),(26-23*u)*rib(u,14,.16)],9,()=>[2],0)}
  const hang=(R,a0,a1,n,a,b,o,lift,bone,L)=>{for(let i=0;i<n;i++){const u=(i+.5)/n,t=mix(a0,a1,u),p=V.add(o,tilt([Math.cos(t)*R,lift*Math.sin(u*PI),Math.sin(t)*R],a,b));m.tube(seg_(p,[p[0]*.97,p[1]-L*(.3+.7*Math.pow(Math.sin(i*.37),2)),p[2]*.97],3),v=>1.7*(1-.75*v),4,()=>[bone],1)}};
  hang(1380,2.5,5.2,64,.05,-.16,[60,20,-60],-190,0,230);hang(760,1.1,3.9,46,.22,.07,[40,-60,-40],-150,2,170);
  const string=(R,a0,a1,n,a,b,o,lift,bone)=>{for(let i=0;i<n;i++){const u=(i+.5)/n,t=mix(a0,a1,u),p=V.add(o,tilt([Math.cos(t)*R,lift*Math.sin(u*PI),Math.sin(t)*R],a,b));m.tube(seg_(p,[40*Math.sin(u*9),150,mix(-900,900,u)],2),()=>1.25,4,()=>[bone],1)}};
  string(1120,-.8,1.4,40,-.13,.20,[-90,40,80],-260,1);string(400,.4,4.6,44,.10,.30,[0,-110,0],-60,2);return m.done()};
// what comes up from under the streets: a hoop that walks. bones 0 the hub, 1 the hoop, then five legs of three
const LEG5=Array.from({length:5},(_,k)=>k/5*2*PI+.31);
MESH.walker=()=>{const m=maker();m.tube(arcPts(66,-1.15,4.29,110,(x,y)=>[x,y+30,0]),u=>{const e=Math.pow(Math.sin(PI*u),.4);return[(1.4+6.5*e)*rib(u,46,.12),(1.4+9*e)*rib(u,46,.12)]},11,()=>[1],0,[0,0,1]);
  m.tube([[0,34,0],[0,20,0],[0,8,0],[0,0,0],[0,-8,0],[0,-20,0],[0,-34,0]],u=>1+12*Math.pow(Math.sin(PI*u),1.6),14,()=>[0],0);for(let i=0;i<26;i++){const a=-1.05+i*.205;m.tube([[Math.cos(a)*62,Math.sin(a)*62+30,0],[0,4+14*Math.sin(i*1.7),0]],()=>.24,4,()=>[1],1,[0,0,1],false)}
  LEG5.forEach((a,k)=>{const c=Math.cos(a),s=Math.sin(a),b=2+k*3;[[62,8.4,5.2],[78,6.4,4],[88,5.2,.6]].forEach(([L,r0,r1],i)=>m.tube(Array.from({length:12},(_,q)=>[0,-L*q/11,0]),u=>mix(r0,r1,u)*rib(u,8,.22)*(1+.5*Math.exp(-u*14)),8,()=>[b+i],0,[0,0,1]));});return m.done()};
// one limb of any number of straight pieces: from the hip to the foot, bending the way it is told
const limb=(out,i,A,to,L,pole)=>{const w=V.sub(to,A),d=Math.min(Math.hypot(...w),L.reduce((x,y)=>x+y)*.995),dir=V.norm(w),up=V.norm(V.sub(pole,V.mul(dir,V.dot(pole,dir))));let lo=0,hi=2.6;
  // each piece leans from the straight line by a share of one angle, the first most, the last most the other way
  const sh=L.length==3?[1,.1,-1.05]:[1,-1],q=t=>{let x=0,y=0;for(let k=0;k<L.length;k++){x+=L[k]*Math.cos(sh[k]*t);y+=L[k]*Math.sin(sh[k]*t)}return[x,y]};for(let k=0;k<22;k++){const m=(lo+hi)/2;if(Math.hypot(...q(m))>d)lo=m;else hi=m}
  const t=(lo+hi)/2,e=q(t),fix=-Math.atan2(e[1],e[0]);let p=A;const J=[A];L.forEach((l,k)=>{const g=sh[k]*t+fix,v=V.add(V.mul(dir,Math.cos(g)),V.mul(up,Math.sin(g))),x=V.norm(V.cross(v,Math.abs(v[1])>.99?[1,0,0]:pole)),z=V.cross(x,V.mul(v,-1)),y=V.mul(v,-1);for(let r=0;r<3;r++)out.set([x[r],y[r],z[r],p[r]],(i+k)*12+r*4);p=V.add(p,V.mul(v,l));J.push(p)});return J};

// ---- Leviathan: it has six legs, a jaw for the deep, and a lamp to see by. forward is -z ----
const LV={sp:[[-250,150],[-170,150],[-90,152],[0,150],[90,148],[175,140],[260,120],[350,92],[450,62],[560,40]],hip:[[-150,.0],[0,1],[150,2]]}; // [z, height] down its back
MESH.leviathan=()=>{const m=maker(),S=LV.sp,zs=z=>{let i=0;while(i<8&&z>S[i+1][0])i++;return[i,i+1,sat((z-S[i][0])/(S[i+1][0]-S[i][0]))]},Y=z=>{const[i,j,w]=zs(z);return mix(S[i][1],S[j][1],w)},half=(z)=>{const u=(z+250)/810;return[(64*Math.pow(sat(1-u),.75)+4)*(1-.35*Math.exp(-Math.pow((z+250)/60,2)))*(1+.10*Math.exp(-Math.pow((z)/90,2))),(56*Math.pow(sat(1-u),.8)+4)*(1-.25*Math.exp(-Math.pow((z+250)/60,2)))]};
  const Z=Array.from({length:70},(_,i)=>mix(-262,560,i/69));m.tube(Z.map(z=>[0,Y(z),z]),u=>half(mix(-262,560,u)),30,u=>zs(mix(-262,560,u)),2);
  // the mantle: a sail of ribs and skin all down the back
  for(let i=0;i<34;i++){const z=-215+i*21,h=(28+86*Math.sin(PI*Math.min(1,(i+2)/30))*(.82+.18*Math.sin(i*2.1)))*(1-i/48),B=zs(z),y0=Y(z)+half(z)[1]*.8;for(const s of[-1,1])m.tube(Array.from({length:7},(_,k)=>{const u=k/6;return[s*(8+30*u+h*.30*u*u),y0+h*u,z+30*u*u+16*u]}),u=>[1.1*(1-u*.7),(11.5*(1-.55*u))],6,()=>B,5,[1,0,0])}
  // the head: long, low and wide, and most of it mouth
  m.tube(Array.from({length:22},(_,i)=>{const u=i/21;return[0,150+18*Math.sin(u*2.6)-10*u,-235-215*u]}),u=>[mix(56,30,Math.pow(u,1.4))*Math.pow(1-Math.pow(u,7),.5)+2,(34-16*u)*Math.pow(1-Math.pow(u,7),.5)+2],22,()=>[10],2);
  m.tube(Array.from({length:18},(_,i)=>{const u=i/17;return[0,120-14*Math.sin(u*2.2)+4*u,-245-198*u]}),u=>[mix(50,29,u)*Math.pow(1-Math.pow(u,6),.5)+2,(17-8*u)*Math.pow(1-Math.pow(u,6),.5)+1.5],18,()=>[11],2);
  for(let i=0;i<13;i++)for(const s of[-1,1]){const u=i/12,z=-275-168*u,x=s*(mix(47,24,u)),h=16+16*hq(i,s+2);m.tube([[x,133,z],[x*.97,133-h*.6,z-3],[x*.9,133-h,z-1]],t=>2.6*(1-t)+.2,5,()=>[10],6);m.tube([[x*.92,118,z+6],[x*.9,118+h*.5,z+3],[x*.84,118+h*.9,z+4]],t=>2.3*(1-t)+.2,5,()=>[11],6)}
  for(const s of[-1,1])for(let k=0;k<4;k++)m.tube(seg_([s*(44-k*5),160+k*2.5-k*k*.6,-300-k*26],[s*(52-k*5),162+k*2.5-k*k*.6,-301-k*26],3),u=>(6.8-k*1.2)*Math.sqrt(1-.8*u*u),9,()=>[10],4);
  // the lamp, on its stalk
  m.tube(Array.from({length:19},(_,i)=>[0,i*8,0]),u=>4.6*(1-.62*u),8,u=>{const f=u*3,i=Math.min(2,f|0);return i<2?[12+i,13+i,f-i]:[14]},2,[0,0,1]);m.tube(Array.from({length:11},(_,i)=>[0,138+i*3.4,0]),u=>16*Math.sqrt(Math.max(0,1-Math.pow(u*2-1,2)))+.2,14,()=>[14],4,[0,0,1]);
  for(let k=0;k<7;k++){const a=k*.9;m.tube(seg_([Math.cos(a)*12,150,Math.sin(a)*12],[Math.cos(a)*24,86-k*6,Math.sin(a)*24],5),u=>1.1*(1-u*.8),4,()=>[14],4)}
  for(let k=0;k<6;k++){const b=15+k*3;[[84,27,15],[88,16,10],[44,11,17]].forEach(([L,r0,r1],i)=>m.tube(Array.from({length:10},(_,q)=>[0,-L*q/9,0]),u=>[mix(r0,r1,u)*(1+.18*Math.sin(u*PI)),mix(r0,r1,u)*(1+.10*Math.sin(u*PI))],13,()=>[b+i],2,[0,0,1]));for(let t=-1;t<2;t++)m.tube([[t*9,-38,-8],[t*17,-43,-24],[t*21,-44,-38]],u=>8*(1-u)+1,7,()=>[b+2],2)}
  return m.done()};
// at [x,y,z,yaw], w(i) sideways bend of each joint, h(i) lift, head [yaw,pitch], jaw, lamp swing, feet 6x[x,y,z]
function levPose(o){const out=new Float32Array(480),S=LV.sp,Y=[0,1,0],yq=Qt.ax(Y,o.at[3]),W=p=>V.add([o.at[0],o.at[1],o.at[2]],Qt.rot(yq,p)),rest=S.map(([z,y])=>[0,y,z]),at=[],q=[];
  // outward from the shoulders, both ways
  const ang=i=>o.w(i);for(let i=0;i<S.length;i++){at[i]=[0,0,0]}at[3]=[0,rest[3][1]+o.h(3),0];let a=0;q[3]=0;for(let i=4;i<S.length;i++){a+=ang(i);q[i]=a;const l=S[i][0]-S[i-1][0];at[i]=[at[i-1][0]+Math.sin(a)*l,S[i][1]+o.h(i),at[i-1][2]+Math.cos(a)*l]}a=0;for(let i=2;i>=0;i--){a+=ang(i);q[i]=a;const l=S[i+1][0]-S[i][0];at[i]=[at[i+1][0]-Math.sin(a)*l,S[i][1]+o.h(i),at[i+1][2]-Math.cos(a)*l]}
  const put=(i,r,O,P)=>{const g=Qt.mul(yq,r),p=W(V.sub(P,Qt.rot(r,O)));row3(out,i,g,p)};
  S.forEach((_,i)=>{const n=at[Math.min(S.length-1,i+1)],p=at[Math.max(0,i-1)],pt=Math.atan2(-(n[1]-p[1])+(rest[Math.min(9,i+1)][1]-rest[Math.max(0,i-1)][1]),Math.hypot(n[0]-p[0],n[2]-p[2]));put(i,Qt.mul(Qt.ax(Y,q[i]),Qt.ax([1,0,0],pt)),rest[i],at[i])});
  const hr=Qt.mul(Qt.ax(Y,q[0]+o.head[0]),Qt.mul(Qt.ax([1,0,0],o.head[1]),Qt.ax([0,0,1],o.head[2]||0))),hp=at[0],H0=[0,150,-250];put(10,hr,H0,hp);const jo=V.add(hp,Qt.rot(hr,V.sub([0,126,-250],H0))),jr=Qt.mul(hr,Qt.ax([1,0,0],-o.jaw));put(11,jr,[0,126,-250],jo);
  let sp=V.add(hp,Qt.rot(hr,V.sub([0,178,-330],H0))),sa=-.25+o.lamp[0];for(let k=0;k<3;k++){const r=Qt.mul(hr,Qt.mul(Qt.ax([0,0,1],o.lamp[1]*(k+1)*.4),Qt.ax([1,0,0],-(sa+k*.62))));put(12+k,r,[0,k*48,0],sp);sp=V.add(sp,Qt.rot(r,[0,48,0]))}out.lamp=W(sp);out.head=W(hp);
  for(let k=0;k<6;k++){const s=k<3?-1:1,j=k%3,z=LV.hip[j][0],i=j==0?1:j==1?3:5,hz_=z-S[i][0],A=V.add(at[i],Qt.rot(Qt.ax(Y,q[i]),[s*50,-14,hz_])),f=o.feet[k];limb(out,15+k*3,W(A),[f[0],f[1]+4,f[2]],[84,88,44],Qt.rot(yq,[s*.9,.55,j==2?.5:-.35]))}
  return out}
