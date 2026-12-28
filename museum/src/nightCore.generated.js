/* eslint-disable */
// @ts-nocheck
// Made by src/build.py from The Night, Again. Do not edit: change the artwork's source and build again.
const EGLSL={};
// ---- the register of endings. each one lives in src/endings/ as two files with one name: what happens (.js), and
// what it looks like (.glsl). everything that needs to know about an ending asks here. nothing anywhere else counts them ----
const ENDS=[null],BY={};
const FAMILIES=[['earth','Earth'],['water','Water'],['air','Atmosphere'],['time','Time'],['space','Space'],['visitors','Visitors'],['giants','Giants'],['life','Life']];
// name, family, line (one sentence for the catalogue), D (seconds until it is over), still (how long the quiet after it is kept),
// beats [first sign, strike, height, aftermath], ask (what a touch decides), mech (ways a building may go: see pose.glsl),
// defs (switches for the shared shaders), place(ep), setup(c), fate(f,b,r,c), block(o,x,z,c), light(s,T,c), nums(x,T,c),
// icon (a line drawing, 22 by 22, for the ring in the corner), shots [{t,f(T,c,u)}], shake(T,eye,c), sound {..}, hit(audio,x,c), eye (how far the eye opens), moon (how strong the moon is left)
function ending(key,o){const E=Object.assign({key,still:12,eye:6,moon:.17,gone:[.40,.02],mech:[],defs:{},shots:[],pad:260,sound:{},water:0,beats:[0,2,20,40]},o);E.id=ENDS.length;E.t={D:E.D,still:E.still};ENDS.push(E);BY[key]=E;return E}
// two endings in one night. the first to reach a thing decides what becomes of it, and it is decided once
const PAIRS=[];
// eye: how far the eye opens once the second has begun, when the two would blind each other
const pair=(a,b,at,name,line,eye)=>PAIRS.push({a,b,at,name,line,eye,id:'c'+PAIRS.length});
const lerpAt=(a,t,dt)=>{t=Math.max(0,t/dt);const i=Math.min(a.length-2,t|0),f=Math.min(1,t-i);return mix(a[i],a[i+1],f)};
// a value from a few fixed moments: at(T,[[0,1],[5,3]])
const keys_=(T,l)=>{if(T<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(T<l[i][0]){const u=ss(l[i-1][0],l[i][0],T),a=l[i-1][1],b=l[i][1];return Array.isArray(a)?a.map((v,k)=>mix(v,b[k],u)):mix(a,b,u)}return l[l.length-1][1]};

// ---- small mathematics ----
const PI=Math.PI,sat=x=>x<0?0:x>1?1:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)};
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
  dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  norm:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]};
const M={mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o},
  persp(f,asp,n,z){return new Float32Array([f/asp,0,0,0,0,f,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0])},
  ortho(r,n,z){return new Float32Array([1/r,0,0,0,0,1/r,0,0,0,0,-2/(z-n),0,0,0,-(z+n)/(z-n),1])},
  look(e,f,u0){const s=V.norm(V.cross(f,u0)),u=V.cross(s,f);return new Float32Array([s[0],u[0],-f[0],0,s[1],u[1],-f[1],0,s[2],u[2],-f[2],0,-V.dot(s,e),-V.dot(u,e),V.dot(f,e),1])},
  inv(m){const a=Array.from({length:4},(_,r)=>[m[r],m[4+r],m[8+r],m[12+r],+(r==0),+(r==1),+(r==2),+(r==3)]);
    for(let i=0;i<4;i++){let p=i;for(let r=i+1;r<4;r++)if(Math.abs(a[r][i])>Math.abs(a[p][i]))p=r;[a[i],a[p]]=[a[p],a[i]];const d=a[i][i];for(let k=0;k<8;k++)a[i][k]/=d;for(let r=0;r<4;r++)if(r!=i){const f=a[r][i];for(let k=0;k<8;k++)a[r][k]-=f*a[i][k]}}
    const o=new Float32Array(16);for(let r=0;r<4;r++)for(let c=0;c<4;c++)o[c*4+r]=a[r][4+c];return o}};
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const coast=x=>1420+60*Math.sin(x*.0017+1)+35*Math.sin(x*.0043);

// ---- the lie of the land. the same numbers are in common.glsl ----
const hill=(x,z)=>ss(-1350,-2750,x)*ss(1330,760,z)*(118+34*Math.sin(z*.0021+.6)+10*Math.sin(z*.0083));
const riverX=z=>1140+18*Math.sin(z*.0045),LAKE=[1140,-3520],DAMZ=-2690,VENT=[-3300,-5900],ROADX=-720;
// ---- the city: laid out once, the same every night ----
const PX=120,PZ=84,HERO={x:60,z:42,H:520,cell:[0,78],at:[2.3,306,22]};
const hw=k=>k==0?22:Math.abs(k)%6==0?15:10,hz=k=>Math.abs(k)%7==0?13:8;
const FACE={px:1,nx:2,pz:4,nz:8,py:16,ny:32};
function buildCity(){
  const R=rng(20261228),B=[],C=[],O=[],lampsB=[],byBlock=new Map(),roof=new Float32Array(4096);
  const chunk=(b,x,y,z,hx,hy,hz_,style,mask)=>C.push(b.x,b.z,b.id,b.H,x,y,z,0,hx,hy,hz_,C.length*.013+R()*9,style,mask,b.hue,0);
  const add=(x,z,H,W,kind=0,wx=W/2,wz=W/2)=>{const b={x,z,H,W,wx,wz,id:B.length,hue:R(),kind,g:hill(x,z),r:[R(),R(),R(),R(),R()]};B.push(b);const i=Math.floor(x/PX),j=Math.floor(z/PZ),k=i+','+j;b.i=i;b.j=j;
    if(!byBlock.has(k))byBlock.set(k,[]);byBlock.get(k).push(b);const q=(j+32)*64+i+32;if(q>=0&&q<4096&&kind!=2)roof[q]=Math.max(roof[q],H+b.g);return b};
  // a storey block, cut into the pieces it will one day come apart into
  const tier=(b,y0,y1,cx,cz,wx,wz,nx,nz,step,style,top=true)=>{const n=Math.max(1,Math.round((y1-y0)/step));
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)for(let k=0;k<n;k++){const hx=wx/nx,hz_=wz/nz,hy=(y1-y0)/n/2;let m=0;
      if(i==nx-1)m|=1;if(i==0)m|=2;if(j==nz-1)m|=4;if(j==0)m|=8;if(k==n-1&&top)m|=16;
      chunk(b,cx-wx+hx*(2*i+1),y0+hy*(2*k+1),cz-wz+hz_*(2*j+1),hx,hy,hz_,style,m)}};
  const clutter=(b,y,wx,wz)=>{const n=b.H>40?3:b.H>16?1:0;for(let i=0;i<n;i++){const hx=1.2+R()*wx*.26,hz_=1.2+R()*wz*.26,hy=1+R()*2.4;chunk(b,(R()-.5)*(wx*2-hx*2)*.8,y+hy,(R()-.5)*(wz*2-hz_*2)*.8,hx,hy,hz_,8,31)}};
  // round things: [middle, radius, half height, how much it narrows]
  const round=(b,x,y,z,r,hy,style,nar=0,mask=63)=>O.push(b.x,b.z,b.id,b.H,x,y,z,r,r,hy,r,O.length*.017+R()*9,style,mask,b.hue,1+nar);
  const block=(b,x,y,z,hx,hy,hz_,style)=>chunk(b,x,y,z,hx,hy,hz_,style,63);
  const drum=(b,y0,y1,r,n,style)=>{for(let k=0;k<n;k++){const h=(y1-y0)/n/2;round(b,0,y0+h*(2*k+1),0,r,h,style,0,k==n-1?63:15)}};
  const SITE=new Map(),site=(l,f)=>l.forEach((k,n)=>SITE.set(k,n?()=>{}:f));
  // the old quarter's assembly house: steps, a colonnade, a drum and a dome
  site(['-4,-4','-3,-4'],(cx,cz)=>{const b=add(-360,cz,96,96,0,86,24);b.hue=.62;b.mark='dome';tier(b,0,5,0,0,92,27,6,2,5,12);tier(b,5,27,0,0,80,20,8,1,11,1);for(let i=-11;i<=11;i++)round(b,i*7.3,16,24.4,1.3,11,12);block(b,0,28.5,0,84,1.8,25,12);
    drum(b,30,52,19,2,1);for(let i=0;i<20;i++){const a=i*.314;round(b,Math.cos(a)*21,41,Math.sin(a)*21,.9,9,12)}round(b,0,53,0,22,1.2,12);for(let k=0;k<6;k++){const a0=k/6*1.45,a1=(k+1)/6*1.45,r0=20*Math.cos(a0),r1=20*Math.cos(a1),y0=54+25*Math.sin(a0),y1=54+25*Math.sin(a1);round(b,0,(y0+y1)/2,0,r0,(y1-y0)/2,14,1-r1/r0)}round(b,0,83,0,3,4,15);round(b,0,91,0,1.6,5,14,.9);
    lampsB.push(...[-70,-50,-30,-10,10,30,50,70].map(x=>[b.x+x,7,cz+30]))});
  // two round towers and the bridge between them; a tower like a drum; and the clock
  site(['2,-2'],(cx,cz)=>{for(const s of[-1,1]){const b=add(cx+s*24,cz,236,40,0,18,18);b.hue=.3+.3*s;b.mark='twins';drum(b,0,220,18,12,0);round(b,0,223,0,15,3,12);round(b,0,231,0,6,5,15,.5);if(s<0)for(const y of[120,176])block(b,24,y,0,8,3.4,3.4,9)}});
  site(['-1,3'],(cx,cz)=>{const b=add(cx,cz,178,52,0,25,25);b.hue=.8;b.mark='drum';drum(b,0,168,25,9,3);round(b,0,170,0,26.5,2,12);round(b,0,174,0,14,3,8)});
  site(['-3,1'],(cx,cz)=>{const b=add(cx,cz,128,24,0,30,22);b.hue=.5;b.mark='clock';tier(b,0,22,0,0,34,26,4,3,11,1);tier(b,22,96,0,0,9,9,1,1,18,2);block(b,0,97,0,10.5,1.2,10.5,12);tier(b,98,112,0,0,9.6,9.6,1,1,14,13);block(b,0,113,0,10.8,1.1,10.8,12);for(let k=0;k<4;k++)block(b,0,116+k*4,0,8.6-k*2.3,2,8.6-k*2.3,11)});
  // where the ships used to load: gas holders, silos, chimneys
  site(['-12,13','-11,13'],(cx,cz)=>{for(const[x,r,h]of[[-1390,27,40],[-1326,24,31],[-1270,20,36]]){const b=add(x,cz,h,r*2,0,r,r);b.hue=.1;b.mark='works';drum(b,0,h,r,2,8);round(b,0,h+2,0,r*.98,2,14,.75);for(let i=0;i<12;i++){const a=i*.5236;block(b,Math.cos(a)*(r+1),h/2+3,Math.sin(a)*(r+1),.45,h/2+3,.45,9)}}});
  site(['-14,13'],(cx,cz)=>{for(const s of[-1,1]){const b=add(cx+s*26,cz,132,14,0,8,8);b.hue=.2;b.mark='works';for(let k=0;k<6;k++)round(b,0,11+k*22,0,7-k*.5,11,k==5?12:2,.07);if(s>0)tier(b,0,24,-26,0,20,24,3,2,12,1)}});
  site(['-9,13'],(cx,cz)=>{const b=add(cx,cz,44,60,0,44,14);b.hue=.4;b.mark='works';for(let i=0;i<6;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)round(b,-35+i*14,10.5+k*21,-8+j*16,7,10.5,12);block(b,0,46,0,44,2.6,4,8)});
  // the stadium, open to the sky
  site(['14,-7','13,-7','14,-6','13,-6'],()=>{const b=add(1680,-505,34,190,0,96,70);b.hue=.7;b.mark='bowl';for(let i=0;i<44;i++){const a=i/44*6.283,c=Math.cos(a),s=Math.sin(a);for(let k=0;k<3;k++)block(b,c*(66+k*13),5+k*6,s*(44+k*11),8.5,5+k*6,7.5,k==2?6:12);if(i%11==5){block(b,c*100,28,s*74,.9,28,.9,9);for(let q=-2;q<3;q++)lampsB.push([1680+c*100+q*2.5,57,-505+s*74])}}});
  for(let j=-31;j<17;j++)for(let i=-25;i<25;i++){
    const x0=i*PX+hw(i),x1=(i+1)*PX-hw(i+1),z0=j*PZ+hz(j),z1=(j+1)*PZ-hz(j+1),cx=(x0+x1)/2,cz=(z0+z1)/2;
    if(z1>Math.min(coast(x0),coast(x1))-26)continue;
    if(i>=-5&&i<-1&&j>=-11&&j<-4)continue; // the park
    if(i==9)continue; // the river
    if(SITE.has(i+','+j)){SITE.get(i+','+j)(cx,cz,(x1-x0)/2,(z1-z0)/2);continue}
    if(i==0&&j==0){ // the tall one
      const b=add(HERO.x,HERO.z,HERO.H,56,1);b.hue=.4;
      tier(b,0,250,0,0,28,28,3,3,18,4);tier(b,250,370,0,0,22,22,2,2,17,4);tier(b,370,430,0,0,15,15,2,2,15,4);
      for(const s of[-1,1])for(const t of[-1,1]){tier(b,250,262,s*25,t*25,2,2,1,1,12,12);tier(b,370,380,s*18.4,t*18.4,1.6,1.6,1,1,10,12)}
      tier(b,430,475,0,0,4,4,1,1,15,10);tier(b,475,520,0,0,1.4,1.4,1,1,15,10);continue}
    const g=(x,z,a,c)=>Math.exp(-(((cx-x)/a)**2+((cz-z)/c)**2));
    const d=Math.min(1,g(0,250,820,820)+.55*g(-1650,-1150,420,420)+.6*g(1750,150,420,460));
    const p=R();let nx,nz;if(d>.45){nx=p<.35?1:2;nz=1}else if(d>.16){nx=2;nz=p<.4?1:2}else{nx=p<.25?2:3;nz=2}
    const lx=(x1-x0-6)/nx,lz=(z1-z0-6)/nz;
    for(let a=0;a<nx;a++)for(let c=0;c<nz;c++){
      if(R()<.04)continue;
      const X=x0+3+lx*(a+.5),Z=z0+3+lz*(c+.5),up=hill(X,Z);let wx=lx/2-1.5-R()*3,wz=lz/2-1.5-R()*3;
      let H=8+15*R()+Math.pow(d,1.25)*(36+285*Math.pow(R(),1.75));if(X>-70&&X<200&&Z>42)H=Math.min(H,150);H=Math.min(H,335);if(up>14)H=Math.min(H,34+R()*20);if(X<-900&&Z>880)H=Math.min(H,12+R()*22);if(X>-640&&X<-90&&Z>-336&&Z<170)H=Math.min(H,44+R()*24);
      const s=R(),down=up>1?-9:0,style=H>90?(s<.40?0:s<.54?3:s<.70?1:s<.90?5:6):H>30?(s<.24?1:s<.56?2:s<.68?0:s<.76?3:s<.88?5:6):(s<.68?2:1);
      const b=add(X,Z,H,Math.min(wx,wz)*2,0,wx,wz);
      if(H>85){
        const pod=14+R()*16,q=R();tier(b,0,pod,0,0,wx,wz,2,2,pod,style);b.wx=wx;b.wz=wz;
        wx=Math.min(wx*(.7+.2*R()),30);wz=Math.min(wz*(.78+.2*R()),30);
        if(style==5||q<.22){ // stepping back as it climbs
          const hs=[mix(pod,H,.42+.12*R()),mix(pod,H,.70+.08*R()),mix(pod,H,.88+.05*R()),H],ks=[1,.82,.62,.42];let y=pod;hs.forEach((h,i)=>{tier(b,y,h,0,0,wx*ks[i],wz*ks[i],i<3?2:1,i<3?2:1,17,style);if(i<3)chunk(b,0,h+.5,0,wx*ks[i]+.3,.5,wz*ks[i]+.3,12,63);y=h});tier(b,H,H+5+R()*7,0,0,wx*.2,wz*.2,1,1,12,12);clutter(b,H,wx*.36,wz*.36)}
        else if(q<.5){const m=mix(pod,H,.45+.35*R());tier(b,pod,m,0,0,wx,wz,2,2,17,style);const k=.62+.22*R();tier(b,m,H,0,0,wx*k,wz*k,2,2,17,style);clutter(b,H,wx*k,wz*k);clutter(b,m,wx,wz)}
        else if(q<.72){ // a slab, and a lower one leaning on it
          const s=R()<.5?1:-1,m=mix(pod,H,.5+.3*R());tier(b,pod,H,s*wx*.30,0,wx*.70,wz,2,2,17,style);tier(b,pod,m,-s*wx*.71,0,wx*.29,wz*.8,1,2,17,style);clutter(b,H,wx*.6,wz)}
        else{tier(b,pod,H,0,0,wx,wz,2,2,17,style);tier(b,H,H+4+R()*4,0,0,wx*.55,wz*.55,1,1,9,8);clutter(b,H,wx,wz)}
        if(style!=0&&q>=.22)chunk(b,0,pod+.4,0,b.wx+.35,.45,b.wz+.35,12,63);
        if(H>210&&R()<.5)tier(b,H,H+20+R()*34,0,0,1.1,1.1,1,1,30,8);
      }else if(H>30){
        if(R()<.35){const s=R()<.5?1:-1,m=H*(.45+.35*R());tier(b,down,H,s*wx*.32,0,wx*.68,wz,wx>wz?2:1,2,15,style);tier(b,down,m,-s*wx*.69,0,wx*.31,wz*.9,1,2,15,style);clutter(b,H,wx*.6,wz)}
        else{tier(b,down,H,0,0,wx,wz,2,2,17,style);if(style)chunk(b,0,H+.35,0,wx+.4,.55,wz+.4,12,63);clutter(b,H,wx,wz)}
        if(style==2||style==1){const tx=(R()-.5)*wx,tz_=(R()-.5)*wz;chunk(b,tx,H+3.4,tz_,1.5,1.9,1.5,11,63);chunk(b,tx,H+1,tz_,.9,1,.9,8,63)}}
      else{tier(b,down,H,0,0,wx,wz,wx>=wz?2:1,wx>=wz?1:2,H>17?H/2:30,style);chunk(b,0,H+.25,0,wx+.35,.42,wz+.35,12,63);clutter(b,H,wx,wz);if(style==2&&H>15&&R()<.3)chunk(b,(R()-.5)*wx,H+2.6,(R()-.5)*wz,1.3,1.7,1.3,11,63)}
    }}
  // the elevated road, on its legs
  for(let j=-30;j<14;j++){const z=(j+.5)*PZ,b=add(ROADX,z,17,18,5);b.mark='road';for(let k=0;k<2;k++)chunk(b,0,14,(k-.5)*PZ/2,9.4,1.1,PZ/4+.2,9,63);for(const s of[-1,1]){chunk(b,s*9.3,15.8,0,.25,.75,PZ/2,9,63);chunk(b,s*6.4,6.4,0,1.1,6.4,1.6,9,63)}chunk(b,0,12.2,0,8.4,.9,1.8,9,63);for(const s of[-1,1])lampsB.push([ROADX+s*8.6,21,z+s*20])}
  // the river's own bridges, one to every other street, and the wall it runs between
  for(let j=-30;j<17;j+=2){const z=j*PZ,x=riverX(z);if(z>coast(x)-30)continue;const b=add(x,z,6,60,2);b.mark='span';chunk(b,0,-1.1,0,46,1.3,hz(j)+1,9,63);for(const s of[-1,1]){chunk(b,0,1,s*(hz(j)+.6),46,1,.35,9,63);chunk(b,s*15,-5,0,2.2,4,hz(j)-1,9,63);for(let q=-2;q<3;q++)lampsB.push([x+q*18,6.5,z+s*(hz(j)+.4)])}}
  for(let z=DAMZ+30;z<1330;z+=42){for(const s of[-1,1]){const x=riverX(z)+s*37.5;const j=z/PZ;if(Math.abs(j-2*Math.round(j/2))<.3)continue;const b=add(x,z,2,20,2);b.mark='bank';chunk(b,0,-3.6,0,.9,4.6,21,9,63);lampsB.push([x+s*5,6,z])}}
  // the dam at its head, and the lake it holds
  for(let i=0;i<14;i++){const x=LAKE[0]-312+i*48,b=add(x,DAMZ,88,44,4);b.mark='dam';const mid=Math.abs(i-6.5)<1.6;for(let k=0;k<4;k++)chunk(b,0,(mid?18:20)*(k+.5)+0,6-k*2.6,24.05,mid?9:10,17-k*3.4,16,63);if(mid)chunk(b,0,71.5,8,3,9,8,16,63);else chunk(b,0,82,-3,24,2,1,9,63);if(!mid||i%2)lampsB.push([x,90,DAMZ])}
  // the light at the point, and the wheel on its pier
  {const x=-1960,z=coast(-1960)+16,b=add(x,z,64,14,2);b.mark='light';round(b,0,-1,0,17,4,12,.2);for(let k=0;k<4;k++)round(b,0,9+k*12,0,6-k*.55,6,k%2?12:2,.09);round(b,0,57,0,3.6,2.6,15);round(b,0,61.5,0,3.9,2,14,.9);lampsB.push([x,57,z])}
  {const x=290,z=coast(290)+96,b=add(x,z,96,16,2);b.mark='wheel';for(const s of[-1,1])for(let k=0;k<6;k++)chunk(b,s*(18-k*3),4+k*8.2,3,1,4.3,1,9,63);chunk(b,0,50,0,2.4,2.4,4.6,9,63);for(let i=0;i<20;i++){const a=i/20*6.283;chunk(b,Math.cos(a)*42,50+Math.sin(a)*42,0,2,1.7,1.7,10,63)}
    for(let i=0;i<120;i++){const a=i/120*6.283;lampsB.push([x+Math.cos(a)*39,50+Math.sin(a)*39,z])}for(let s=0;s<10;s++)for(let k=1;k<6;k++){const a=s/10*6.283;lampsB.push([x+Math.cos(a)*k*6.4,50+Math.sin(a)*k*6.4,z])}}
  // the bridge, along the line of the seventh avenue
  const bx=720,bz0=1330,bz1=3930,dy=46,tz=[1930,3230],th=205;
  const deckY=z=>z<bz0?mix(3,dy,ss(960,bz0,z)):dy;
  for(let z=980;z<bz1;z+=160){const b=add(bx,z+80,50,26,2);for(let k=0;k<4;k++){const c=z+20+k*40;chunk(b,0,deckY(c),c-b.z,12,1.6,20.4,9,63)}}
  for(const t of tz){const b=add(bx,t,th,26,3);for(const s of[-1,1])for(let k=0;k<6;k++)chunk(b,s*13.6,-20+(k+.5)*(th+20)/6,0,2.6,(th+20)/12,3.6,9,63);for(const y of[60,125,th-4])chunk(b,0,y,0,13,2.6,2.4,9,63)}
  // piers, and the sheds on them
  for(const px of[-1500,-1130,-660,-250,290,1090,1520]){const z0=coast(px)-6,l=150+R()*90,b=add(px,z0+l/2,13,40,2);for(let k=0;k<4;k++){const c=-l/2+l*(k+.5)/4;chunk(b,0,-.6,c,17,1.5,l/8,9,63);if(k)chunk(b,0,6.2,c-4,12,5.2,l/8-.6,8,63)}for(let k=0;k<6;k++)for(const s of[-1,1])lampsB.push([px+s*15.6,6.5,z0+l*(k+.5)/6])}
  const cable=z=>{const[a,c]=tz;if(z<a)return mix(dy+4,th,Math.pow(sat((z-bz0)/(a-bz0)),1.7));if(z>c)return mix(dy+4,th,Math.pow(sat((bz1-z)/(bz1-c)),1.7));const u=(z-(a+c)/2)/((c-a)/2);return dy+7+(th-dy-7)*u*u};
  for(let z=bz0;z<bz1;z+=160){const b=add(bx,z+80,60,26,2);for(let c=z;c<z+160;c+=10)for(const s of[-1,1]){const y=cable(c+5),dl=Math.abs(cable(c+10)-cable(c));chunk(b,s*13.6,y,c+5-b.z,.55,.6+dl/2,5.2,9,63);if(((c-z)/10|0)%2==0){const h=(y-dy)/2;if(h>2)chunk(b,s*13.6,dy+h,c+5-b.z,.16,h,.16,9,63)}lampsB.push([bx+s*13.6,y+1.4,c+5])}}
  for(let z=1000;z<bz1;z+=40)for(const s of[-1,1])lampsB.push([bx+s*11,deckY(z)+8,z]);
  // points of light
  const P=[];const pt=(x,y,z,k,a=0,b=0,c=0,d=0)=>P.push(x,y,z,k,a,b,c,d);
  for(let k=-24;k<=24;k++)for(let m=-61;m<34;m++){const z=(m+.5)*42;for(const s of[-1,1]){const x=k*PX+s*(hw(k)-2);if(z>-2600&&z<coast(x)-12)pt(x,8,z,0)}}
  for(let k=-30;k<=17;k++)for(let m=-73;m<73;m++){const x=(m+.5)*40,z0=k*PZ;for(const s of[-1,1]){const z=z0+s*(hz(k)-2);if(z>-2600&&z<coast(x)-12)pt(x,8,z,0)}}
  for(const l of lampsB)pt(...l,0);
  for(const b of B)if(b.H>125&&b.kind<2){pt(b.x,b.H+(b.kind?1:3),b.z,1,b.id,b.r[0]*6)}
  for(const t of tz)pt(bx,th+3,t,1,B.find(b=>b.kind==3&&b.z==t).id,1);
  for(let i=0;i<7;i++){const a=R()*6.28;pt((R()-.5)*3000,900+R()*1500,-1500+R()*2500,2,R()*16000,70+R()*60,Math.cos(a),Math.sin(a))}
  let cars=0;while(cars<6200){const ax=R()<.55?0:1,near=R()<.6?.45:1;const k=ax?2*Math.round((R()*2-1)*11*near):Math.round((R()*2-1)*23*near);const w=ax?hz(k):hw(k),dir=R()<.5?1:-1,lane=R()<.5?.28:.66;
    const off=dir*(ax?1:-1)*(w-4)*lane,v=9+(Math.abs(k*7+(lane>.5?3:1)+dir)%5)*1.7;pt(0,0,0,3,v,R()*6000,k*(ax?PZ:PX)+off,ax?dir*2:dir);cars++}
  for(let n=0;n<240;n++){const dir=R()<.5?1:-1;pt(0,0,0,3,17+R()*7,R()*6000,ROADX-dir*(2.6+3.6*(n%2)),dir*1.25)}
  // parked, both sides, nose to tail
  const K=[];for(let k=-22;k<=22;k++)for(let z=-2500;z<1360;z+=6.6){const w=hw(k)-5.1;for(const s of[-1,1]){const x=k*PX+s*w,q=((z/PZ)%1+1)%1;if(R()<.66&&q>.17&&q<.83&&z<coast(x)-20)K.push(x,0,z,4,0,s,R()*997,0)}}
  // trees: the park's own, and the ones that are waiting
  const T=[];while(T.length<2600*4){const x=-600+R()*480,z=-924+R()*588;T.push(x,z,0,9+R()*11)}
  for(let z=-2560;z<1330;z+=13)for(const s of[-1,1])if(R()<.7)T.push(riverX(z)+s*(45+R()*5),z,0,7+R()*5);T.own=T.length/4;let n=0;while(n<26000){const c=R()<.62,x=c?(R()+R()-1)*1700:(R()*2-1)*2900,z=c?(R()+R()-1)*1500+60:mix(-2500,1380,R());if(z<coast(x)-8&&Math.abs(x-riverX(z))>42){T.push(x,z,1,11+R()*R()*24);n++}}
  // sorted into neighbourhoods, so whatever is out of sight can be passed over
  const n16=C.length/16,cs=600,key=i=>(Math.floor(C[i*16+1]/cs)+40)*100+Math.floor(C[i*16]/cs)+40,ord=Array.from({length:n16},(_,i)=>i).map(i=>[key(i),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),S=new Float32Array(C.length),cells=[];
  ord.forEach(([k,i],n)=>{for(let q=0;q<16;q++)S[n*16+q]=C[i*16+q];let c=cells[cells.length-1];if(!c||c.k!=k){c={k,o:n,n:0,x0:1e9,x1:-1e9,z0:1e9,z1:-1e9,h:0,t0:0,ids:new Set()};cells.push(c)}c.n++;c.ids.add(C[i*16+2]);const x=C[i*16]+C[i*16+4],z=C[i*16+1]+C[i*16+6];c.x0=Math.min(c.x0,x-30);c.x1=Math.max(c.x1,x+30);c.z0=Math.min(c.z0,z-30);c.z1=Math.max(c.z1,z+30);c.h=Math.max(c.h,C[i*16+5]+C[i*16+9])});
  return{B,C:S,O:new Float32Array(O),own:T.own,cells,K:new Float32Array(K),P:new Float32Array(P),T:new Float32Array(T),byBlock,roof};
}

// ---- how each building ends: settled in full at the moment of the strike ----
const INF=1e6,V2=(x,y)=>{const l=Math.hypot(x,y)||1;return[x/l,y/l]};
const vnoise=(x,z)=>{const h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};const i=Math.floor(x),j=Math.floor(z),u=ss(0,1,x-i),v=ss(0,1,z-j);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
// what each part of a night knows about itself: its ending, its place, when it begins, and whatever setup() works out
function part(city,E,ep,S,t0,salt=0){ep=E.place?E.place(ep):ep;const R=rng(E.id*7919+Math.round(ep[0])*31+Math.round(ep[1])+salt*104729);
  const c={E,ep,S,t0,city,R,nz:vnoise,seed:E.id*7919+Math.round(ep[0])*31+Math.round(ep[1])+salt*104729,rad:b=>{const x=b.x-ep[0],z=b.z-ep[1],l=Math.hypot(x,z)||1;return[l,x/l,z/l]}};c.d=E.setup?E.setup(c)||{}:{};return c}
const blank=()=>({tc:INF,m:0,d:[1,0],tp:INF,tb:INF,rate:1,arr:INF,k:[0,0,0,0]});
function fates(city,e,ep,S,second=null,salt=0){
  const parts=[part(city,ENDS[e],ep,S,0,salt)];if(second)parts.push(part(city,second.E,second.ep||ep,S,second.at,salt));
  const F=[],fa=new Float32Array(128*128*4),fb=new Float32Array(128*128*4),fc=new Float32Array(128*128*4),bl=new Float32Array(64*64*4).fill(INF),bls=parts.map(()=>new Float32Array(64*64*4).fill(INF));
  const owner=new Uint8Array(city.B.length);
  for(const b of city.B){let best=null;
    parts.forEach((c,n)=>{const R=c.R,r=[R(),R(),R(),R(),R()],an=R()*6.283,f=blank();f.d=[Math.cos(an),Math.sin(an)];c.E.fate(f,b,r,c);
      if(b.kind==2&&f.m&&f.m!=3&&f.m!=4&&f.m!=5&&f.m<8)f.m=b.z<coast(b.x)-40&&b.mark!='span'?1:6;if(b.kind==5&&(f.m==2||f.m==6&&c.E.key!='sink'))f.m=1;if(b.kind==4&&c.E.key!='reservoir'&&f.m!=8&&f.m!=10)f.m=0;
      if(!f.m)f.tc=INF;if(c.t0){for(const k of['tc','tp','tb','arr'])if(f[k]<INF)f[k]+=c.t0;if(f.m==8&&f.k[2]<1e5)f.k[2]+=c.t0;if(f.m==13||f.m==11&&f.k[1])f.k[1]+=c.t0}
      if(!best){best=f;return}
      // whichever takes it first, keeps it. light and fire are lost to whichever comes sooner
      const w=f.tc<best.tc?f:best,l=w===f?best:f;if(w===f)owner[b.id]=n;w.tp=Math.min(w.tp,l.tp);w.tb=Math.min(w.tb,l.tb);w.arr=Math.min(w.arr,l.arr);best=w});
    F[b.id]=best}
  // what falls, falls on something
  for(const b of city.B){const f=F[b.id];if(f.m!=2||b.H<90||parts[owner[b.id]].E.lone)continue;const tl=3.95/(1.55*Math.sqrt(9.8/b.H)*f.rate);
    for(const k of[.4,.7,1]){const x=b.x+f.d[0]*b.H*k,z=b.z+f.d[1]*b.H*k,li=city.byBlock.get(Math.floor(x/PX)+','+Math.floor(z/PZ));if(li)for(const c of li){if(c===b||c.kind)continue;if(Math.hypot(c.x-x,c.z-z)<28){const g=F[c.id],t=f.tc+tl*(.96-.1*k);if(t<g.tc){g.tc=t;g.m=c.H>b.H*.7?2:1;g.d=f.d;g.k=[0,0,0,0];g.tp=Math.min(g.tp,t)}}}}}
  for(let j=-32;j<32;j++)for(let i=-32;i<32;i++){const o=((j+32)*64+i+32)*4,x=(i+.5)*PX,z=(j+.5)*PZ,li=city.byBlock.get(i+','+j)||[];
    const q={tc:INF,tp:INF,tb:INF,ar:INF,i,j};for(const b of li){if(b.kind>1)continue;const f=F[b.id];if(f.m!=12&&f.m!=15&&f.m!=13&&!(f.m==11&&f.k[1]))q.tc=Math.min(q.tc,f.tc);q.tp=q.tp==INF?f.tp:Math.min(q.tp,f.tp);q.tb=Math.min(q.tb,f.tb);q.ar=Math.min(q.ar,f.arr)}
    for(const c of parts)if(c.E.block){const w={tc:INF,tp:INF,tb:INF,ar:INF,i,j,own:c.t0?null:q};if(c.t0){c.E.block(w,x,z,c);for(const k of['tc','tp','tb','ar'])if(w[k]<INF)q[k]=Math.min(q[k],w[k]+c.t0)}else c.E.block(q,x,z,c)}
    bl.set([q.tc,q.tp,q.tb,q.ar],o)}
  // the whole city's light, heat and noise, moment by moment
  const n=520,dt=.25,P=new Float32Array(n),Q=new Float32Array(n),N=new Float32Array(n);let P0=0;const cold=parts.every(c=>c.E.defs.HEATK===0);
  for(const b of city.B){if(b.kind>1)continue;const f=F[b.id],w=(.25+Math.min(b.H,260)*.011)*b.W/30,off=Math.min(f.tp,f.m==12||f.m==15||f.m==13||f.m==11&&f.k[1]?INF:f.tc),v=Math.min(3,b.H*b.W*b.W/6e4+.25);P0+=w;
    const io=Math.min(n,Math.max(0,Math.ceil(off/dt)));for(let i=0;i<io;i++)P[i]+=w;
    if(f.tb<INF&&!cold)for(let i=Math.max(0,f.tb/dt|0);i<n;i++){const a=i*dt-f.tb;Q[i]+=ss(0,7,a)*(1-ss(24,60,a))*(.35+.5*Math.min(v,1.6))}
    if(f.m&&f.tc<120){const i=Math.max(0,f.tc/dt|0),soft=f.m>7&&f.m!=11?.3:1;for(let k=0;k<24&&i+k<n;k++)N[i+k]+=soft*v*Math.exp(-k/9)}}
  const mN=Math.max(1e-3,...N);for(let i=0;i<n;i++){P[i]/=P0;Q[i]/=city.B.length*.55;N[i]/=mN}
  F.forEach((f,i)=>{fa.set([f.tc,f.m,f.d[0],f.d[1]],i*4);fb.set([f.tp,f.tb,f.rate,f.arr],i*4);fc.set(f.k,i*4)});
  const E=ENDS[e],D=second?second.at+second.E.D:E.D;
  return{e,ep:parts[0].ep,S,parts,fa,fb,fc,bl,F,key:parts.map(c=>c.E.key).join('+'),P:t=>lerpAt(P,t,dt),Q:t=>lerpAt(Q,t,dt),N:t=>lerpAt(N,t,dt),D,still:second?second.E.still:E.still,name:second?second.name:E.name,eye:second&&second.eye,salt}}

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

// ---- light, weather and exposure at a moment ----
function rot3(a,t){const[x,y,z]=V.norm(a),c=Math.cos(t),s=Math.sin(t),k=1-c;return new Float32Array([x*x*k+c,x*y*k+z*s,x*z*k-y*s,x*y*k-z*s,y*y*k+c,y*z*k+x*s,x*z*k+y*s,y*z*k-x*s,z*z*k+c])}
const mul3=(a,b)=>{const o=new Float32Array(9);for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o};
// lay the Milky Way across the northern sky, its heart low over the towers
const STAR0=(()=>{const heart=V.norm([.26,.25,-.93]),n0=V.norm([.84,.44,.35]),up=V.norm(V.sub(n0,V.mul(heart,V.dot(n0,heart)))),sd=V.cross(heart,up);return new Float32Array([heart[0],up[0],sd[0],heart[1],up[1],sd[1],heart[2],up[2],sd[2]])})();
const MOON=[...V.norm([-.80,.44,.24])],MOONC=[.66,.79,1.];
const XA=new Float32Array(96),XB=new Float32Array(96);
// a forking discharge, as numbers a machine can repeat: q in 0..1 for the n-th of a run
const hq=(i,n)=>{const s=Math.sin(i*(12.9+n*7.3)+n*41.1)*9281.77;return s-Math.floor(s)};
function moment(F,e,T,C,calm){
  const P=e?F.P(T):1,Q=e?F.Q(T):0;
  const s={e,T,C,F:e?F:null,S:F&&e?F.S:1,ep:e?F.ep:[0,0],ep2:[0,0],off:0,key:[0,0,0,1],keyC:[0,0,0],sun:[...MOON,.085],sunC:MOONC,cloud:[.50,1,0,0],aur:0,flash:0,fl:[0,1300,0,0],bolts:[],mote:[0,0,0,0],moteV:[0,0,0],moteC:[0,0,0],top:420,haze:1.1e-5,day:0,turn:0,
    eye0:6,moon:.17,gone:[.40,.02],adapt:1,seen:0,actors:[],streaks:null,grow:[],xa:XA,xb:XB,pad:e?0:0,steps:0};
  if(e){XA.fill(0);XB.fill(0);F.parts.forEach((c,n)=>{const t=T-c.t0,E=c.E;if(n){s.ep2=c.ep;s.off=c.t0}s.pad=Math.max(s.pad,t>-1?E.pad:0);if(!n||t>0){s.eye0=n&&F.eye||E.eye;s.moon=E.moon;s.gone=E.gone}
      const o={P,Q,C,calm,F,c,d:c.d},was=s.streaks;s.streaks=null;if(!n||t>0)E.light&&E.light(s,Math.max(t,0),o);if(E.nums)E.nums(n?XB:XA,Math.max(t,0),o,s);const now=s.streaks;if(was)s.streaks=now?st=>{was(st);now(st)}:was})}
  const G0=s.gone,gone=e&&s.adapt?ss(G0[0],G0[1],P)*s.adapt:0;
  if(gone>0&&!s.ownSun)s.sun=[...s.sun.slice(0,3),mix(s.sun[3],s.moon,gone)];
  const K=s.keyC,keyL=K[0]*.35+K[2]*.12+s.seen,L=P+Math.min(1,Q*1.3)*.3+keyL+s.day*1.5+s.flash*.10;
  // the eye takes a while to open in the dark
  const dk=ss(.42,0,L),exp=Math.exp(mix(Math.log(2.0/(.55+.45*Math.max(L,.4))),Math.log(s.eye0),dk*dk))*(s.expK||1);
  s.dark=Math.pow(sat(1-L*1.6),2.5)*(1-s.day);s.star=mul3(STAR0,rot3([0,.62,-.78],C*.00004-s.turn));
  s.glow=[P,Q*(s.skyheat===undefined?1:s.skyheat),exp,s.day];s.fl[3]=s.flash;s.vol=[s.top,G.steps||26,s.haze,G.csteps||18];s.exp=exp;s.one=e?mix(1,.5,dk):1;return s}
// ---- where to stand ----
const PATH=[[[1840,150,2950],[420,110,500]],[[900,70,2150],[200,125,250]],[[290,60,1700],[100,120,200]],[[0,92,1250],[0,120,-200]],[[0,96,480],[0,140,-900]],[[-6,190,-420],[-400,60,-900]],[[-560,250,-1250],[-300,60,-300]],[[-1700,330,-900],[60,150,60]],[[-2150,300,300],[60,150,40]],[[-1500,150,1250],[-300,110,300]],[[-300,230,1500],[900,70,-600]],[[900,210,300],[1140,60,-2500]],[[1700,280,-900],[60,170,60]]];
function spline(u){const n=PATH.length;u=((u%n)+n)%n;const i=u|0,f=u-i,g=(k,j)=>PATH[(i+j+n)%n][k],c=(a,b,d,e)=>a.map((_,q)=>.5*(2*b[q]+(d[q]-a[q])*f+(2*a[q]-5*b[q]+4*d[q]-e[q])*f*f+(3*b[q]-a[q]-3*d[q]+e[q])*f*f*f));return[0,1].map(k=>c(g(k,-1),g(k,0),g(k,1),g(k,2)))}
const orbit=(a,r,h,c)=>[[c[0]+Math.sin(a)*r,h,c[2]+Math.cos(a)*r],c];
// the shot in hand: the last one whose time has come. shots are cut together, not flown between
function stand(F,e,T,ct,at){
  if(!e)return[...spline(at/13),0];
  let c=F.parts[0];if(F.parts[1]&&T>=F.parts[1].t0+2)c=F.parts[1];const t=Math.max(0,T-c.t0),S=c.E.shots;let i=0;while(i+1<S.length&&t>=S[i+1].t)i++;
  const u=t-S[i].t,r=S[i].f(t,c,u,Math.max(0,ct-T));r[2]=(c.t0?100:1)+i+(S[i].low?.5:0);return r}
// how high the water stands anywhere, for whoever is flying over it
function seaY(F,T,x,z){let y=-3;for(const c of F.parts)if(c.E.waterY)y=Math.max(y,c.E.waterY(T-c.t0,x,z,c));return y}

// EARTHQUAKE. three fronts cross the city: the great one, and two that come back for what it left
const QV=420,AFTER=[[23,.45,900,-700],[33,.30,-900,500]];
ending('quake',{icon:'M2 11h4l2-5 3 10 3-8 2 3h4',name:'Earthquake',family:'earth',D:46,beats:[0,2,18,36],mech:[1,2,6,15],line:'The street lifts like cloth, and the towers follow it.',ask:'Where it begins',
  defs:{GLASSBLOW:1,CARDUST:1,SMOKE:1},eye:5.6,shake:(T,eye)=>ss(1,3,T)*(1-ss(16,24,T))*.8+AFTER.reduce((a,[t,k,x,z])=>a+k*Math.exp(-Math.pow((T-t-Math.hypot(eye[0]-x,eye[2]-z)/QV-1)/1.6,2)),0),
  fate(f,b,r,c){const[l,dx,dz]=c.rad(b),S=c.S;f.arr=l/QV;f.tp=f.arr+1.5+r[0]*r[0]*15;const soft=c.nz(b.x/520+4,b.z/520); // soft ground gives way first
    if(r[1]>.10/S&&r[1]<.74+.2*soft){f.tc=f.arr+2.5+Math.pow(r[2],.9)*22/Math.sqrt(S);f.m=b.H>60&&r[3]<.5?2:1;for(const[t,k,x,z]of AFTER)if(r[4]>.62&&r[4]<.62+k*.6)f.tc=Math.max(f.tc,t+Math.hypot(b.x-x,b.z-z)/QV+.6+r[0]*2)}
    else if(b.kind==0&&r[1]>=.74){f.m=15;f.tc=f.arr+1+r[2]*3;f.k=[.05+.17*r[0],2.5+r[2]*4,1+soft*6,0]} // the ground under one side of it goes to water
    if(r[4]<.075)f.tb=f.arr+5+r[0]*18;if(b.kind==1){f.tc=36;f.m=2;f.d=V2(-.55,.83)}if(b.kind==3){f.m=2;f.tc=f.arr+9;f.d=[1,0]}if(b.kind==2){f.tc+=r[0]*6}f.rate=.9+.3*r[4]},
  block(o,x,z,c){o.ar=Math.hypot(x-c.ep[0],z-c.ep[1])/QV;o.tp=Math.min(o.tp,o.ar+4)},
  nums(x,T){AFTER.forEach(([t,k,a,b],i)=>x.set([a,b,t,k],i*4))},
  light(s,T){s.mote=[4,.3,0,0];s.top=700},
  shots:[{t:0,low:1,f:(T,c,u)=>[[4,5+u*.4,430-u*4],[-4,46,-300]]},{t:7.5,f:(T,c,u)=>orbit(-.55+u*.02,980-u*4,230,[c.ep[0],50,c.ep[1]])},{t:21,low:1,f:(T,c,u)=>[[1010-u*4,46,1395],[560-u*4,70,2300-u*60]]},{t:29.5,f:(T,c,u)=>orbit(.9+u*.012,760,300,[60,190,42])},{t:43,low:1,f:(T,c,u)=>[[-3,14+u*.4,520-u*3],[10,70,-300]]}],
  sound:{rumble:T=>1.5*ss(.5,3,T)*(1-ss(18,30,T))+AFTER.reduce((a,[t,k])=>a+1.6*k*Math.exp(-Math.pow((T-t-2.5)/2.4,2)),0),crush:T=>.2*ss(1,4,T)*(1-ss(24,40,T)),alarms:1,creak:T=>.5*ss(3,8,T)*(1-ss(38,46,T))}});

// THE SEA. the harbour empties, and then it is returned
ending('sea',{icon:'M2 14c3 0 3-7 8-7 4 0 5 3 5 5-2-2-5-1-5 2 0 2 2 3 4 3h6M2 18h6',name:'The Sea',family:'water',D:68,beats:[0,9,30,56],mech:[2,4],line:'First the harbour empties. Then it is all given back.',ask:'Where it comes ashore',pad:650,gone:[.95,.35],moon:.42,eye:6.2,lone:0,
  defs:{DUSTK:.03,RUBK:.35,DEBRISK:.07,GDUST:0,CARDUST:0,RUBTINT:'vec3(.42,.38,.32)'},
  fate(f,b,r,c){const S=c.S,A=100+60*S,H=b.H+b.g;f.arr=9+(coast(b.x)+2400+(b.x-c.ep[0])**2*6e-5-b.z)/150;f.tp=f.arr-7+r[0]*5;f.d=V2((r[1]-.5)*.7,-1);
    if(b.g>95&&b.H<60){f.tp=f.arr+r[0]*2;return} // the heights keep their feet dry
    if(H<60){f.m=4;f.tc=f.arr+r[2]*3}else if(H<A){f.m=4;f.tc=f.arr+.4+r[2]*r[2]*4}else if(r[3]<.6){f.m=2;f.tc=f.arr+3+r[2]*17}
    if(b.kind==1){f.m=2;f.tc=62;f.d=V2(.35,-.94)}f.rate=.8+.3*r[4];if(b.kind>1){f.m=b.kind==3?2:4;f.tc=f.arr+(b.kind==3?1.5:.2)}},
  block(o,x,z,c){o.ar=9+(coast(x)+2400+(x-c.ep[0])**2*6e-5-z)/150;o.tp=Math.min(o.tp,o.ar)},
  waterY(T,x,z,c){const s=z-(coast(x)+2400-(T-9)*150+(x-c.ep[0])**2*6e-5);return -3+ss(-55,45,s)*(100+60*c.S)*mix(1,.42,ss(46,74,T))*ss(8,17,T)*(.4+.6*Math.exp(-Math.max(s,0)/620))},
  light(s,T){s.cloud=[mix(.40,.66,ss(0,12,T))-.75*ss(46,64,T),1,0,0];s.sun=[...V.norm([-.62,.40,-.48]),mix(.085,.42,ss(10,30,T))]},
  shots:[{t:0,low:1,f:(T,c,u)=>[[250+u*3,8,1452+u*2],[330,28,2600]]},{t:11,f:(T,c,u)=>[[-980+u*8,165,1040],[mix(420,560,ss(0,14,u)),75,2350-u*22]]},{t:25,f:(T,c,u)=>{const k=ss(0,9,u),q=ss(14,40,u);return[[mix(-900,-760,k)+q*260,mix(215,340,k)+45*(c.S-1),1130-q*120],[40,60,mix(900,-250,k)]]}},{t:45,f:(T,c,u)=>orbit(2.35-u*.008,1500,250,[60,110,-60])},{t:58,f:(T,c,u)=>[[-520+u*4,128+8*Math.sin(u*.3),820],[60,190,-60]]}],
  sound:{rumble:T=>ss(6,26,T)*(1-ss(50,70,T))*1.5,ocean:T=>.95*ss(14,30,T)*(1-.6*ss(56,72,T)),hush:T=>ss(2,8,T)*(1-ss(10,16,T)),wash:T=>.55*ss(16,24,T)*(1-ss(48,64,T))}});

// IMPACT. a second sun, silence, and then the news of it crossing the city block by block
const meteor=(ep,T)=>{const k=9-T;return[ep[0]+k*96,k*430+10,ep[1]-k*860]};
ending('impact',{icon:'M3 3l8 8M7 2l5 5M2 7l5 5M15.500 11a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9',name:'Impact',family:'space',D:46,still:14,beats:[0,9,12,30],mech:[2,3],line:'A second sun. Then the news of it, crossing the city block by block.',ask:'Where it lands',pad:650,gone:[.4,.02],eye:5.2,moon:.20,
  defs:{RUBK:.6,GLASSBLOW:1,CHAR:2,CARDUST:1,POSTBLOW:1,SMOKE:1,SELFSHADE:1,FLAMES:.35,RUBTINT:'vec3(.62,.60,.58)'},
  fate(f,b,r,c){const[l,dx,dz]=c.rad(b),S=c.S;f.arr=9+l/520;f.tp=Math.min(f.arr,9+r[0]*.5);f.tc=f.arr+r[2]*.5;f.d=[dx,dz];const k=Math.exp(-l/(950*S+150));
    if(l<1250*S||b.H<45||r[3]<.25){f.m=3;f.rate=.16+1.35*k}else{f.m=2;f.rate=1.5+.9*r[4]}if(l>2300*S&&r[3]>.5){f.m=0}if(r[1]<.09)f.tb=f.arr+1+r[0]*7},
  block(o,x,z,c){o.ar=9+Math.hypot(x-c.ep[0],z-c.ep[1])/520;o.tp=Math.min(o.tp,o.ar)},
  shake(T,eye,c){const a=T-9-Math.hypot(eye[0]-c.ep[0],eye[2]-c.ep[1])/520;return a>0?4*Math.exp(-a*1.1):0},
  nums(x,T,o){const p=meteor(o.c.ep,T),k=Math.pow(sat((T-.2)/8.8),3.2);if(T<9)x.set([...p,.25+2.2*k,...meteor(o.c.ep,T-7),0])},
  light(s,T,o){const ep=o.c.ep;s.ownSun=T<9;s.heatK=.45;if(T<9){const k=Math.pow(sat((T-.2)/8.8),3.2);s.sun=[...V.norm([96,430,-860]),.02+3.6*k];s.sunC=[1,.74,.5];s.seen=s.sun[3]*.6;s.disc=0}
    else{const t=T-9,fl=(o.calm?3:12)*Math.exp(-t*1.7)+6*Math.exp(-t/4)+.9*Math.exp(-t/14);s.key=[ep[0],160+420*(1-Math.exp(-t/3)),ep[1],620];s.keyC=[fl,fl*(.42+.4*Math.exp(-t*1.2)),fl*(.12+.55*Math.exp(-t*1.6))];s.mote=[1,.35*ss(3,10,t),.12,0];s.sun=[...MOON,.085*ss(10,14,T)];if(T>30)s.mote=[3,.5*ss(30,40,T),0,0]}
    s.top=T>9?2700:420;s.adapt=T>12?ss(12,26,T):0;s.cloud=[.30-.2*ss(9,12,T),1,0,0]},
  shots:[{t:0,low:1,f:(T,c,u)=>[[-3,6,1060-u*3],[mix(70,30,u/6),mix(330,150,ss(1,7,u)),-300]]},{t:6.2,f:(T,c,u)=>orbit(-.35+u*.007,mix(2150,2500,ss(3,24,u)),mix(330,520,ss(3,24,u)),[c.ep[0],mix(270,330,ss(3,13,u)),c.ep[1]])},{t:23,f:(T,c,u)=>orbit(1.2+u*.012,1150,310-u*2,[c.ep[0],40,c.ep[1]])},{t:38,f:(T,c,u)=>orbit(2.6+u*.01,2100,170,[c.ep[0],120,c.ep[1]])}],
  sound:{rumble:T=>T<9?1.6*Math.pow(T/9,4):1.7*Math.exp(-(T-9)/9),crush:T=>T<9?.25*Math.pow(T/9,4):0,wind:T=>T>9?.4*Math.exp(-((T-10)**2)/8):0,roar:T=>T<9?.5*Math.pow(T/9,3):0},
  hit(a,x,c,s){const d=Math.hypot(s.eye[0]-c.ep[0],s.eye[2]-c.ep[1])/520;if(x(9))a.thud(1.2,30,5);if(x(9+d)){a.hit('t0',1.3,.4);a.hit('t3',1.2,.3);a.thud(1.3,26,6)}}});

// FIRESTORM. five small fires, a wind, and then one fire that makes its own
const FW=V2(.86,-.5); // the way the wind goes
ending('fire',{icon:'M11 2c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 3 4 1-2 2-5 1-9',name:'Firestorm',family:'air',D:66,beats:[0,2,31,50],mech:[1,2],line:'Five small fires and a wind. Then one fire, that makes its own.',ask:'Where the first one starts',eye:3.4,moon:.13,
  defs:{CHAR:1,CARDUST:1,SMOKE:1.6,FLAMES:1.1,RUBTINT:'vec3(.34)'},
  setup(c){const s=[[c.ep[0],c.ep[1],0]];for(let i=0;i<4;i++){const a=c.R()*6.28,r=500+c.R()*900;s.push([c.ep[0]+Math.cos(a)*r,Math.min(1250,c.ep[1]+Math.sin(a)*r),3+i*2.4])}return{s,eye:[c.ep[0]*.5+180,c.ep[1]*.5-60]}},
  fate(f,b,r,c){let t=1e9;for(const[x,z,t0]of c.d.s){const u=b.x-x,w=b.z-z,al=u*FW[0]+w*FW[1],ac=Math.abs(-u*FW[1]+w*FW[0]);t=Math.min(t,t0+Math.hypot(al>0?al*.62:al*1.9,ac*1.15)/(52+22*c.S)*(.55+.9*c.nz(b.x/340,b.z/340)))}
    const lee=c.nz(b.x/260+7,b.z/260+3); // the wind drops here and there, and a street is passed over
    f.arr=t;f.tp=t-1+r[1]*4;if(t<46&&lee<.72){f.tb=1+t+r[0]*4;if(r[3]>.3){f.m=b.H>110&&r[4]<.35?2:1;f.tc=f.tb+12+r[2]*18}}else f.tp=Math.min(t+8,34+r[0]*9);
    if(b.kind==1){f.tb=33;f.tc=56;f.m=1;f.tp=28}if(b.kind>1&&b.kind!=5){f.m=0;f.tb=INF}},
  block(o,x,z,c){o.tp=Math.min(o.tp,o.ar+2)},
  nums(x,T,o){const[a,b]=o.d.eye;x.set([a,b,ss(24,33,T)*(1-ss(44,52,T)),0,FW[0],FW[1],0,0])},
  light(s,T,o){const k=ss(24,33,T)*(1-ss(44,52,T));s.mote=[1,.95*ss(3,18,T)*(1-ss(50,70,T)),.03,0];s.moteV=[6+18*ss(8,30,T),22*ss(4,20,T),-3-9*ss(8,30,T)];s.top=1100;s.haze=9e-6;s.cloud=[.30,1,0,0];s.skyheat=.22;
    s.key=[o.d.eye[0],240,o.d.eye[1],520];s.keyC=[2.6*k,.95*k,.18*k];if(T>50)s.mote=[3,.55*ss(50,58,T),0,0],s.moteV=[0,0,0]},
  shots:[{t:0,low:1,f:(T,c,u)=>[[2,16+u*.8,720-u*5],[60,60,0]]},{t:10,f:(T,c,u)=>orbit(.5+u*.014,900+u*12,250+u*5,[c.ep[0]*.8,50,c.ep[1]*.8])},{t:27,f:(T,c,u)=>orbit(2.4-u*.014,980,150+u*2,[c.d.eye[0],270,c.d.eye[1]])},{t:46,low:1,f:(T,c,u)=>[[-4,22,560-u*6],[40,170,-100]]},{t:58,f:(T,c,u)=>orbit(-.7+u*.01,1500,420,[60,60,0])}],
  sound:{fire:T=>.9*ss(3,26,T)*(1-ss(48,64,T)),rumble:T=>.7*ss(18,33,T)*(1-ss(42,56,T)),wind:T=>.45*ss(10,32,T)*(1-ss(46,58,T)),alarms:1,crackle:T=>ss(4,20,T)*(1-ss(56,78,T))}});

// TORNADO. a mile of sky comes down to look
const TV=72,torW=c=>{const t=(2350-c.ep[1])/TV;return c.ep[0]-1250*Math.sin(t*.105+c.ep[0]*.001)},torAt=(c,t)=>[c.d.w+1250*Math.sin(t*.105+c.ep[0]*.001),2350-TV*t];
ending('tornado',{icon:'M3 4h16M5 8h12M8 12h8M10 16h4M11 19h1',name:'Tornado',family:'air',D:68,still:9,beats:[0,6,30,62],mech:[1,2,5],line:'A mile of sky comes down to look.',ask:'Which streets it takes',pad:650,eye:4.6,
  defs:{DUSTK:.5,RUBK:.35,GLASSBLOW:1,SKYSTEPS:12,FLAMES:.6,SMOKE:.6,CARDUST:1},
  setup(c){c.d={w:torW(c)};const path=[];for(let t=0;t<72;t+=.2)path.push(torAt(c,t));return{w:c.d.w,path}},
  fate(f,b,r,c){const Rk=330+110*c.S,path=c.d.path,H=b.H;let best=1e9,bt=0;for(let i=Math.max(0,Math.floor((2350-b.z-950)/14.4)),i1=Math.min(path.length,Math.ceil((2350-b.z+950)/14.4));i<i1;i++){const t=i*.2,p=path[i],u=p[0]-b.x,w=p[1]-b.z,q=Math.sqrt(u*u+w*w);if(q<best){best=q;bt=t}if(q<Rk&&f.tc==INF)f.tc=t+r[2]*1.2;if(q<680&&f.tp==INF)f.tp=t+r[0]*2;if(q<650&&f.arr==INF)f.arr=t}
    if(f.tc<INF)f.m=H>100&&r[3]<.5?2:r[1]<(H>60?.7:.4)?5:1;else if(best<900&&r[3]<.75){f.tc=bt+r[2]*3;f.m=H>60?2:1}
    if(f.m==2){const p=torAt(c,f.tc),q=[b.x-p[0],b.z-p[1]];f.d=V2(-q[1]-q[0]*.5,q[0]-q[1]*.5);f.rate=1.3}if(f.tc<INF&&r[4]<.03)f.tb=f.tc-2;if(b.kind==2&&f.m&&f.m!=5)f.m=b.mark=='span'?0:f.m},
  nums(x,T,o){const c=o.c,p=torAt(c,T),k=ss(0,5,T)*(1-ss(62,70,T));x.set([p[0],k,p[1],c.d.w])},
  light(s,T,o){const c=o.c,C=o.C,p=torAt(c,T),k=ss(0,5,T)*(1-ss(62,70,T));s.cloud=[mix(.40,1.08,ss(0,6,T))-.8*ss(66,78,T),1,560*k,1];s.top=1350;s.mote=[2,.8*k,0,0];s.expK=1+.25*k;
    const g=C*.9,i=Math.floor(g),f=g-i,h=Math.sin(i*91.7)*43758.5,q=h-Math.floor(h),hh=n=>hq(i,n);
    if(q>.40){const near=hh(1)>.45,a=hh(2)*6.283,r=near?260+hh(3)*900:900+hh(3)*3200,x=p[0]+Math.cos(a)*r,z=p[1]+Math.sin(a)*r,fk=f*1.11,pulse=Math.exp(-fk*9)+.75*Math.exp(-Math.pow((fk-.16)/.035,2))+.4*Math.exp(-Math.pow((fk-.29)/.04,2));
      s.flash=k*(o.calm?.22:1)*pulse;s.fl=[x,near?900:1500,z,0];s.fl[3]=s.flash*(near?1.15:.95);if(near)s.bolts.push({seed:i*31+7,a:[x,1420,z],b:[x+(hh(4)-.5)*420,z>coast(x)?-3:hill(x,z)+4,z+(hh(5)-.5)*420],k:s.flash})}},
  shots:[{t:0,f:(T,c,u)=>[[-700,190,900],[torAt(c,T+4)[0]*.6,420,2350]]},{t:12,f:(T,c,u)=>{const p=torAt(c,Math.min(T,58)),a=.75+u*.006;return[[p[0]*.72+Math.sin(a)*1650,260,p[1]*.8+Math.cos(a)*1500],[p[0],330,p[1]]]}},{t:28,low:1,f:(T,c,u)=>{const p=torAt(c,T);return[[2,8,p[1]>0?-500:1100],[p[0],230,p[1]]]}},{t:38,f:(T,c,u)=>{const p=torAt(c,Math.min(T,60));return[[p[0]-1100,330,p[1]+1250],[p[0],300,p[1]]]}},{t:60,f:(T,c,u)=>orbit(-.6+u*.01,1300,520,[c.ep[0],20,c.ep[1]])}],
  shake:(T,eye,c)=>{const p=torAt(c,T);return 1.3*Math.exp(-Math.hypot(eye[0]-p[0],eye[2]-p[1])/500)*(1-ss(62,70,T))},
  sound:{rumble:(T,o,s)=>1.1*XA[1],crush:(T,o,s)=>.35*XA[1],wind:T=>.7*ss(0,6,T)*(1-ss(60,70,T)),rain:T=>.14*ss(2,8,T)*(1-ss(58,70,T)),howl:T=>.5*ss(5,14,T)*(1-ss(58,68,T)),thunder:1}});

// THE GROUND OPENS. one street, then the next
ending('sink',{icon:'M2 6h5l1 5 2 7M20 6h-5l-1 5-2 7M7 6l1-3M15 6l-1-3',name:'The Ground Opens',family:'earth',D:58,still:11,beats:[0,3,28,48],mech:[6],line:'One street is missing. Then the one beside it.',ask:'Which street goes first',gone:[.95,.35],moon:.24,eye:6,
  defs:{CARPET:0,DUSTK:.45,RUBK:0,CARCRUSH:0,GDUST:1},
  setup(c){const t=(i,j)=>{const x=(i+.5)*PX,z=(j+.5)*PZ,d=Math.hypot(x-c.ep[0],z-c.ep[1])*(.72+.56*vnoise(i*.45+9,j*.45+9))+vnoise(i*1.7,j*1.7)*130;return 2.5+50*Math.pow(d/(3500*(.75+.25*c.S)),.8)};return{t}},
  fate(f,b,r,c){const[l,dx,dz]=c.rad(b);f.tc=c.d.t(b.i,b.j);f.m=6;f.tp=f.tc-.4-r[0]*2.5;f.d=V2(-dx+(r[1]-.5)*1.4,-dz+(r[2]-.5)*1.4);f.arr=f.tc},
  block(o,x,z,c){const k=x>-3000&&x<3000&&z>-2604&&z+PZ/2<coast(x)-20;o.tc=k?c.d.t(o.i,o.j):INF;o.tp=k?o.tc-1:INF;o.ar=k?Math.max(0,o.tc-1):INF},
  light(s,T,o){const ep=o.c.ep,k=ss(10,34,T)*(1-.45*ss(50,68,T));s.top=520;s.key=[ep[0],-620,ep[1],820];s.keyC=[4.2*k,1.25*k,.26*k];s.mote=[4,.3,0,0]},
  shots:[{t:0,low:1,f:(T,c,u)=>orbit(-.2+u*.02,420+u*22,260+u*9,[c.ep[0],0,c.ep[1]])},{t:14,f:(T,c,u)=>orbit(-.4+u*.018,mix(760,1500,ss(0,26,u)),mix(360,760,ss(0,26,u)),[c.ep[0]*.7,-60,c.ep[1]*.7])},{t:33,f:(T,c,u)=>[[-1250+u*8,300,900],[260,-190,-120]]},{t:47,f:(T,c,u)=>orbit(1.9+u*.01,1500,760,[c.ep[0],-260,c.ep[1]])}],
  shake:T=>.35*ss(1,4,T)*(1-ss(46,58,T)),
  sound:{rumble:T=>1.15*ss(1,4,T)*(1-ss(46,58,T)),creak:T=>.4*ss(0,4,T)*(1-ss(40,54,T)),deep:T=>.6*ss(12,34,T)*(1-ss(60,72,T))}});

// DEEP FREEZE. every light in the city grows a tall ghost of itself; then the glass goes
ending('freeze',{icon:'M11 2v18M3.200 6.500l15.600 9M3.200 15.500l15.600-9M8.500 3.500L11 6l2.500-2.500M8.500 18.500L11 16l2.500 2.500',name:'Deep Freeze',family:'air',D:66,still:13,beats:[0,8,30,56],mech:[1,7],line:'Every light grows a tall ghost of itself. Then the glass begins to go.',ask:'Where the cold comes down',eye:5.2,moon:.44,
  defs:{DUSTK:.5,TREEFALL:0,GDUST:0,HEATK:0,RUBTINT:'vec3(2.5,3.0,3.6)'},
  setup(c){const p=[];for(let i=0;i<110;i++){const x=(c.R()+c.R()-1)*1900,z=(c.R()+c.R()-1)*1500-50,w=c.R();p.push([x,z,.35+c.R()*.8,w<.55?[1,.55,.22]:w<.8?[1,.84,.62]:w<.9?[.5,1,.72]:[1,.25,.2],6+c.R()*12])}return{p}},
  fate(f,b,r,c){const[l]=c.rad(b);f.arr=l/110;f.tp=f.arr+4+r[0]*9;if(b.H>38?r[3]<.62:r[3]<.30){f.tc=f.arr+16+r[2]*Math.max(3,60-f.arr-17);f.m=b.H>38?7:1}if(b.kind==1){f.tc=54;f.m=7}},
  block(o,x,z,c){o.ar=Math.hypot(x-c.ep[0],z-c.ep[1])/110;o.tp=Math.min(o.tp,o.ar+9)},
  light(s,T,o){s.cloud=[mix(.40,.78,ss(0,16,T))-1.25*ss(34,50,T),1,0,0];s.mote=[2,ss(2,16,T)*(1-.72*ss(36,50,T)),0,0];s.haze=mix(1.1e-5,4e-5,ss(3,24,T))-2.6e-5*ss(36,52,T);s.top=600;s.sun=[...V.norm([-.55,.42,-.42]),.085+.12*ss(34,50,T)];
    s.streaks=st=>{for(const[x,z,k,c,h]of o.d.p){const l=Math.hypot(x-o.c.ep[0],z-o.c.ep[1])/110,a=k*ss(l,l+7,T)*(1-ss(l+9,l+17,T));if(a>.01){const y=hill(x,z)+10,H=(180+260*k);for(let i=0;i<4;i++)st([x,y+H*i/4,z],[x,y+H*(i+1)/4,z],a*Math.pow(1-i/4,1.4),a*Math.pow(1-(i+1)/4,1.4),c.map(v=>v*.62),4.2)}}}},
  shots:[{t:0,f:(T,c,u)=>[[-900+u*10,130,1500],[120,170,-100]]},{t:12,f:(T,c,u)=>orbit(-.5+u*.015,1000,mix(190,280,ss(0,20,u)),[c.ep[0]*.6+20,120,c.ep[1]*.6])},{t:32,low:1,f:(T,c,u)=>[[3,6+u*.5,640-u*5],[30,95,-200]]},{t:46,f:(T,c,u)=>orbit(2.5+u*.01,1150,230,[60,190,40])},{t:60,f:(T,c,u)=>[[1560,60,820-u*3],[300,120,-60]]}],
  sound:{wind:T=>.42*ss(2,14,T)*(1-.6*ss(36,52,T)),ice:T=>ss(8,20,T)*(1-ss(56,70,T)),hush:T=>.7*ss(6,30,T)}});

// ABANDONMENT. nothing strikes. everyone has simply gone, and the years are free to do as they like
ending('abandon',{icon:'M4 19C4 9 9 4 19 3c0 10-4 14-12 13M4 19c2-5 5-8 9-10',name:'Abandonment',family:'time',D:66,still:18,beats:[0,4,34,54],mech:[1,2,15],line:'Nothing strikes. Everyone has gone, and the years do as they like.',ask:'Where the first seed falls',lone:1,eye:9,gone:[-1,-2],
  defs:{DUSTK:.12,HEATK:0,TREEFALL:0,CARCRUSH:0,GDUST:0,RUBSKIN:0,FARPOWK:.2,FARPOW:0,CARPET:1},
  fate(f,b,r,c){f.tp=1+r[0]*5;f.arr=0;f.rate=1.2;if(r[3]>.36){f.tc=19+Math.pow(r[2],.75)*39;f.m=b.H>70&&r[4]<.4?2:1}else if(r[3]>.2&&b.kind==0){f.m=15;f.tc=20+r[2]*30;f.k=[.04+.10*r[0],14,1,0]}if(b.kind==1){f.tc=INF;f.m=0}if(b.kind>1){f.m=b.kind==3?0:b.kind==5?1:6;if(r[2]>.6)f.m=0;f.tc=24+r[2]*30}},
  block(o){o.ar=2;o.tp=3},
  nums(x,T){x.set([ss(12,17,T)*(1-ss(24,28,T)),ss(27,30,T)*(1-ss(35,40,T)),ss(6,54,T),0])}, // autumn, winter, and how long it has been
  light(s,T,o){s.turn=T*T*.0016;const a=T<44?T/44*3.0:3.0+.30*(1-Math.exp(-(T-44)/13))-0,ph=a*6.2832-.42,el=Math.sin(ph)*.78,az=Math.cos(ph);const day=ss(-.06,.2,el);s.day=day;s.ownSun=1;
    if(el>0){s.sun=[...V.norm([az*.9,Math.max(el,.02),.46]),2.6*ss(.0,.22,el)];s.sunC=[1,mix(.5,.93,ss(.02,.45,el)),mix(.22,.82,ss(.05,.55,el))]}else s.sun=[...MOON,.17*ss(0,-.12,el)];
    s.cloud=[.46-.35*ss(44,54,T),1,0,0];s.haze=mix(1.1e-5,4.5e-5,day)+2.2e-5*ss(46,58,T);s.mote=[T>27&&T<38?2:4,.55,0,0]},
  shots:[{t:0,low:1,f:(T,c,u)=>[[1,6,980-u*6],[0,60,0]]},{t:12,f:(T,c,u)=>orbit(-.7+u*.012,mix(1000,820,ss(0,40,u)),mix(270,200,ss(0,40,u)),[40,80,60])},{t:34,f:(T,c,u)=>[[-660+u*2,62,-180],[60,90,60]]},{t:46,low:1,f:(T,c,u)=>[[5,7+u*.35,760-u*3.5],[20,70,0]]},{t:62,f:(T,c,u)=>orbit(-1.0+u*.008,1050,230,[60,120,40])}],
  sound:{birds:(T,o,s)=>.6*s.glow[3]*ss(10,30,T),crickets:(T,o,s)=>.5*(1-s.glow[3])*ss(10,24,T),wind:T=>.16*ss(4,20,T),leaves:T=>.3*ss(16,40,T),quiet:1}});

// BLACKOUT. nothing falls. it waits to be asked to stop
ending('blackout',{icon:'M17.500 13.500A7.500 7.500 0 1 1 9 4a6 6 0 0 0 8.500 9.500z',name:'Blackout',family:'time',D:92,still:1e9,waits:1,beats:[0,7,50,92],mech:[],line:'Nothing falls. One district at a time, it stops being a city.',ask:'Which district goes first',pad:0,gone:[-1,-2],
  defs:{CARPET:0,HEATK:0,TREEFALL:0,CARDARK:1,MILKY:1,FARPOW:22,GDUST:0,CARCRUSH:0},
  setup(c){ // the grid is cut into districts, and they go in an order of their own
    const nz=vnoise,ep=c.ep,dist=[];for(let i=-5;i<5;i++)for(let j=-5;j<4;j++){const x=(i+.2+.6*nz(i*3.1,j*7.7))*620,z=(j+.2+.6*nz(i*9.1,j*2.3))*620;dist.push({x,z,k:Math.hypot(x-ep[0],z-ep[1])*.55+nz(i*5.3,j*5.9)*1700})}
    dist.sort((a,b)=>a.k-b.k);dist.forEach((d,n)=>d.t=7+Math.pow(n/(dist.length-1),.85)*43);return{dist,off:(x,z)=>{let m=1e18,t=0;for(const d of dist){const q=(d.x-x)**2+(d.z-z)**2;if(q<m){m=q;t=d.t}}return t}}},
  fate(f,b,r,c){f.tp=c.d.off(b.x,b.z)+r[0]*.7;f.arr=f.tp},
  block(o,x,z,c){o.tp=c.d.off(x,z);o.ar=o.tp},
  light(s,T,o){s.aur=.085*ss(3,16,T);s.cloud=[mix(.40,-.35,ss(4,40,T)),1,0,0];s.sun=[...MOON,.085*ss(36,6,T)];s.haze=mix(1.1e-5,5e-6,ss(20,60,T));s.eye0=mix(3.5,15,ss(44,68,T));s.adapt=0;
    // a substation goes: one blue flash, down among the streets, and then nothing there
    for(const d of o.d.dist){const a=T-d.t;if(a>-.35&&a<.5&&Math.abs(d.x)<2600&&d.z<1200){const k=(o.calm?.25:1)*.42*Math.exp(-Math.pow((a+.05)/.13,2));if(k>s.flash){s.flash=k;s.fl=[d.x,hill(d.x,d.z)+14,d.z,k]}}}},
  shots:[{t:0,f:(T,c,u)=>orbit(-.12+Math.sin(u*.012)*.22,1750,mix(215,170,ss(0,30,u)),[60,150,60])},{t:34,low:1,f:(T,c,u)=>[[3,5,-260+u*4],[0,120,900]]},{t:44,low:1,f:(T,c,u,v)=>{const q0=u+v,ct=44+q0,k=ss(0,14,q0),q=(ct-66)%62,w=ct>66?ss(0,20,q)*(1-ss(38,56,q)):0,a=-.12+Math.sin(ct*.012)*.22;
      const A=[[60+Math.sin(a)*1750,120,60+Math.cos(a)*1750],[60,mix(250,560,k),60]],B=[[61.9,306.3,73.6],[62.3,306.05,64]];return[V.mix(A[0],B[0],w),V.mix(A[1],[B[1][0],B[1][1],mix(A[1][2],64,w)],Math.pow(w,.6))]}}],
  sound:{wind:T=>.10*ss(30,60,T),pad:T=>.85*ss(26,58,T),quiet:1},hit(a,x,c){for(const d of c.d.dist)if(x(d.t)){a.thud(.42,52,1.3);a.hit('t2',.10,1.7)}}});

// THE MOUNTAIN WAKES. it has been on the skyline all along
const PF=300,PF0=26,pfAt=(x,z)=>PF0+Math.hypot(x-VENT[0],z-VENT[1])/PF; // when the grey wall gets here
ending('mountain',{icon:'M2 19l6-9h6l6 9M9 7c-1-2 1-3 0-5M13 7c1-2-1-3 0-5',name:'The Mountain Wakes',family:'earth',D:74,beats:[0,5,46,66],mech:[1,2,3],line:'It has been on the skyline all along.',ask:'Which side of the city it looks toward',eye:5.6,moon:.42,pad:450,
  defs:{RUBTINT:'vec3(.62,.60,.60)',DUSTK:.5,SMOKE:1,HEATK:.8,FLAMES:.35,CARDUST:1,CHAR:0,POSTBLOW:1,TREEFALL:1,GDUST:0},
  setup(c){const R=c.R,b=[];for(let i=0;i<110;i++)b.push([4.5+R()*44,R()*6.283,.25+R()*.75,150+R()*150,R()]);const l=[];for(let i=0;i<46;i++)l.push([7+i*1.12+R()*.9,R(),R(),R(),i*17+3]);return{b,l,a:Math.atan2(c.ep[0]-VENT[0],c.ep[1]-VENT[1])}},
  fate(f,b,r,c){f.arr=pfAt(b.x,b.z);f.tp=r[4]>.86?22+r[0]*14:f.arr-.8+r[0]*1.6;const n=ss(700,-2500,b.z),dx=b.x-VENT[0],dz=b.z-VENT[1];f.d=V2(dx,dz);
    if(b.H<46?r[1]<.45+.5*n:r[1]<.05+.62*n){f.tc=f.arr+r[2]*1.2;f.m=b.H>80||b.z>-600?2:3;f.rate=f.m==3?.22+.5*n:1.3}else if(b.H<20&&r[1]<.8){f.m=1;f.tc=f.arr+3+r[2]*9}
    if(b.kind==0&&b.H<70&&r[4]<.02+.05*n)f.tb=f.arr+1+r[0]*5;if(b.kind>1){f.m=b.kind==4||b.z>1380?0:1;f.tc=f.arr+1}},
  block(o,x,z){o.ar=pfAt(x,z);o.tp=Math.min(o.tp,o.ar)},
  shake:(T,e)=>.35*ss(1,5,T)*(1-ss(50,64,T))+1.2*Math.exp(-Math.pow((T-pfAt(e[0],e[2]))/3,2)),
  nums(x,T,o){const C=o.C;x.set([ss(4,7,T)*(1-.72*ss(54,72,T)),Math.min(4300,(T-4.5)*420),ss(9,30,T),ss(56,74,T)])},
  light(s,T,o){const on=ss(3,7,T)*(1-.65*ss(56,72,T)),fk=.86+.14*Math.sin(o.C*5.1)*Math.sin(o.C*3.3);s.key=[VENT[0],1720,VENT[1],1500];s.keyC=[2.1*on*fk,.60*on*fk,.11*on*fk];s.cloud=[mix(.36,.05,ss(4,20,T)),1,0,0];s.top=560;s.haze=1.1e-5+1.2e-5*ss(20,40,T)*(1-ss(60,72,T));
    s.sun=[...MOON,.085*(1-ss(10,22,T))+.66*ss(56,68,T)];s.adapt=ss(40,58,T);s.mote=[3,ss(14,26,T)*(1-.8*ss(60,74,T)),0,0];s.moteV=[5,-6,8];
    // the column makes its own weather
    for(const[t,a,b,q,seed]of o.d.l){const u=T-t;if(u>0&&u<.42){const k=(o.calm?.3:1)*(Math.exp(-u*9)+.6*Math.exp(-Math.pow((u-.2)/.05,2))),h=700+b*2300,an=a*6.283,r=240+h*.13,A=[VENT[0]+Math.cos(an)*r+h*.12,1500+h,VENT[1]+Math.sin(an)*r+h*.14],B=[A[0]+(q-.5)*1500,1500+h*.3+q*400,A[2]+(a-.5)*900];if(k>s.flash){s.flash=k*.8;s.fl=[A[0],A[1],A[2],0]}s.bolts.push({seed,a:A,b:B,k:k*2.6,forks:4})}}
    s.streaks=st=>{for(const[t,a,q,v,z]of o.d.b){const u=T-t;if(u<0||u>17)continue;const p=w=>{const vx=Math.cos(a)*v*q*.9,vz=Math.sin(a)*v*q*.9;return[VENT[0]+vx*w,1400+v*1.25*w-10.5*w*w,VENT[1]+vz*w]},A=p(u),B=p(Math.max(0,u-.55));if(A[1]<100)continue;const k=Math.exp(-u*.13);st(A,B,k,0,[9,2.6,.45],9+10*z)}}},
  cues(c){return[[3.2,'boom',1.1,.5],[5,'boom',1.4,.42],[8.4,'boom',.8,.55],[14,'boom',.9,.48],[21,'boom',.7,.5],[27,'boom',1.4,.36],[33,'horn',.35,.8,.4],[pfAt(0,200),'t0',1,.38],[pfAt(0,200)+1,'t3',.9,.34]].concat(c.d.l.filter((_,i)=>i%5==0).map(l=>[l[0]+.8,'crack',.22,.42,l[1]-.5]))},
  shots:[{t:0,f:(T,c,u)=>[[380-u*4,250+u*3,1720],[-1500,560+u*18,-3600]]},{t:10,f:(T,c,u)=>[[-160-u*5,260,-420-u*8],[-2700,1500+u*40,-5600]]},{t:23,f:(T,c,u)=>[[1500-u*9,520,640],[-900,330,-2500]]},{t:38.5,low:1,f:(T,c,u)=>[[2,11+u*.3,420],[0,64,-900]]},{t:46,f:(T,c,u)=>[[1050-u*5,430,1350],[-240,130,-500]]},{t:64,f:(T,c,u)=>orbit(.62-u*.01,1250,330,[-120,150,-250])}],
  sound:{rumble:T=>1.5*ss(1,6,T)*(1-ss(58,74,T)),magma:T=>.8*ss(4,9,T)*(1-.7*ss(56,72,T)),roar:(T,o,s)=>1.3*Math.exp(-Math.pow((T-pfAt(s.eye[0],s.eye[2]))/6,2)),hush:T=>.5*ss(16,40,T),deep:T=>.6*ss(2,10,T)*(1-ss(60,74,T))}});

// THE LONG WIND. one wall, then stars, then the other wall
const eyeX=t=>-10800+262*t; // where the middle of it is
ending('wind',{icon:'M2 8h11a3 3 0 1 0-3-3M2 12h15a3 3 0 1 1-3 3M2 16h7',name:'The Long Wind',family:'air',D:86,still:12,beats:[0,10,41,78],mech:[1,2,12],line:'One wall. Then stars, and a silence. Then the other wall.',ask:'Which side gives way first',eye:6.2,moon:.9,pad:520,gone:[.45,.05],
  defs:{DUSTK:.05,RUBK:.45,DEBRISK:.5,GDUST:0,FLAMES:.2,SMOKE:0,SUNCLOUD:1,TREEFALL:0,RUBTINT:'vec3(.62,.60,.56)',FARPOWK:.6},
  fate(f,b,r,c){const first=r[3]<.52+.2*Math.sign((b.x-c.ep[0])*(r[1]-.4)),t0=first?11+18*Math.pow(r[2],.8):53+15*Math.pow(r[2],.9);f.arr=9+r[0]*8;f.d=first?V2(-1,.25*(r[1]-.5)):V2(1,.25*(r[1]-.5));f.tp=8+r[0]*22;
    const low=b.H<30;if(low&&r[4]<.50){f.m=r[1]<.6?12:1;f.tc=t0;f.k=[1,8,64,0];if(f.m==1)f.d=V2(f.d[0],.3)}else if(!low&&r[4]<.055&&b.H<150){f.m=2;f.tc=t0+4;f.rate=.8}else{f.m=12;f.tc=t0;f.k=[(low?.75:.34)*(.5+.8*r[1])*(.8+.2*c.S),16+r[0]*14,52+40*r[2],0]}
    if(b.kind>1){f.m=0;if(b.kind==2&&b.mark!='light'&&b.z>1300&&b.H<20){f.m=2;f.tc=t0}if(b.mark=='wheel'){f.m=2;f.tc=61;f.d=[1,.2]}}if(b.kind==1)f.k=[.22,40,60,0]},
  block(o){o.ar=12;o.tc=INF},
  shake:T=>.55*Math.exp(-Math.pow((T-24)/9,2))+.75*Math.exp(-Math.pow((T-61)/8,2)),
  nums(x,T,o){const g=T<41?Math.exp(-Math.pow((T-25)/10,2)):Math.exp(-Math.pow((T-59)/9,2)),k=Math.max(g,.35*ss(2,12,T)*(1-ss(28,34,T)),.45*ss(50,54,T)*(1-ss(66,80,T)));x.set([eyeX(T),0,k,T<41?-1:1, // the wind: how hard, which way, and how far it has blown
      T<41?-(T*70):(T-41)*70,ss(4,20,T)*(1-.7*ss(68,84,T)),ss(33,37,T)*(1-ss(46,50,T)),0])},
  light(s,T,o){const eye=ss(33,38,T)*(1-ss(46,50,T)),end=ss(70,82,T);s.cloud=[mix(.45,1.15,ss(0,9,T))-.95*end,1,520*ss(4,12,T)*(1-end),1];s.top=700;s.haze=1.1e-5+5.5e-5*ss(5,14,T)*(1-eye)*(1-end);s.sun=[...MOON,.085*(1-ss(4,10,T))+.55*eye+.85*end];s.adapt=ss(20,36,T)*(1-.72*ss(45.5,49,T)*(1-ss(70,78,T)));
    const C=o.C,i=Math.floor(C*.55),f=C*.55-i;if(hq(i,1)>.62&&T>6&&T<70&&!eye){const k=(o.calm?.25:1)*(Math.exp(-f*16)+.5*Math.exp(-Math.pow((f-.09)/.02,2)));s.flash=k*.8;s.fl=[(hq(i,2)-.5)*5000,1500,-1500+(hq(i,3)-.5)*4000,k*.8]}
    // lines come down, and spark where they touch
    s.streaks=st=>{for(let n=0;n<26;n++){const t=10+n*1.05+hq(n,7),u=T-t;if(u<0||u>1.4||eye)continue;const x=(Math.round((hq(n,8)-.5)*16))*PX+18,z=(hq(n,9)-.4)*1800,y=hill(x,z);if(z>coast(x)-40)continue;for(let q=0;q<7;q++){const a=hq(n*7+q,Math.floor(u*22))*6.28,l=3+9*hq(q,Math.floor(u*22)+3);st([x,y+7,z],[x+Math.cos(a)*l,y+7+Math.sin(a)*l*.6,z+Math.sin(a*2.3)*l],1.5,0,[2.5,4.5,9],.5)}}}},
  cues:()=>[[14,'groan',.5,1.1,-.4],[19,'snap',.5,.9,.5],[26,'groan',.6,.8,.2],[33,'horn',.18,.6,-.6],[41,'bell',.14,1,.1],[42.6,'drip',.2,1,.3],[52,'boom',.7,.7],[57,'snap',.6,.7,-.4],[61,'groan',.8,.6],[66,'t3',.7,.6]],
  shots:[{t:0,low:1,f:(T,c,u)=>[[0,8,1190-u*4],[0,70,0]]},{t:9,f:(T,c,u)=>[[820,190,980-u*5],[-200,60,150]]},{t:20,low:1,f:(T,c,u)=>[[2,7,650-u*3],[-8,45,0]]},{t:33,f:(T,c,u)=>[[-120+u*5,330,1500-u*6],[60,430+u*14,-300]]},{t:47,f:(T,c,u)=>[[-900,260,1120],[-2600+u*70,420,-500]]},{t:55,low:1,f:(T,c,u)=>[[-3,8,-300+u*4],[12,40,700]]},{t:67,f:(T,c,u)=>orbit(.5+u*.012,1050,240,[40,110,60])}],
  sound:{gale:T=>1.5*(T<41?Math.exp(-Math.pow((T-24)/11,2)):Math.exp(-Math.pow((T-60)/9,2))),howl:T=>.9*(T<41?Math.exp(-Math.pow((T-25)/8,2)):Math.exp(-Math.pow((T-60)/8,2))),rain:T=>.4*ss(4,12,T)*(1-ss(30,35,T))+.5*ss(49,53,T)*(1-ss(68,80,T)),rumble:T=>.7*Math.exp(-Math.pow((T-60)/9,2)),ocean:T=>.3*ss(8,20,T)*(1-ss(70,84,T)),hush:T=>.16*ss(35,39,T)*(1-ss(45,49,T))}});

// THE HILLS COME DOWN. it rains; then the heights remember that they are only leaning there
const LANES=[[60,430,7.5],[-760,520,15],[-1720,640,24]]; // middle, half width, when; the visitor's touch decides which goes first
ending('hills',{icon:'M2 4c7 0 6 6 10 8s8 2 8 7M2 10c5 0 4 6 9 9M14 5h4v4h-4z',name:'The Hills Come Down',family:'earth',D:62,beats:[0,7,32,52],mech:[1,2,4,9],line:'It rains. Then the heights remember they were only leaning.',ask:'Which slope goes first',eye:5.4,moon:.34,pad:900,
  place:ep=>[-1500,Math.max(-2100,Math.min(560,ep[1]))],
  defs:{DUSTK:.12,RUBK:.5,GDUST:0,CARDUST:0,FLAMES:.08,SMOKE:.3,RUBTINT:'vec3(.62,.50,.38)',DEBRISK:.6,CARCRUSH:1},
  setup(c){const l=LANES.map(a=>[...a]).sort((a,b)=>Math.abs(a[0]-c.ep[1])-Math.abs(b[0]-c.ep[1]));const t=[7.5,16,25.5];return{l:l.map((a,i)=>[a[0],a[1],t[i]])}},
  fate(f,b,r,c){f.tp=INF;for(const[z0,w,t]of c.d.l){const v=(b.z-z0)/w;if(Math.abs(v)>1.05||b.x>-640||b.kind==4)continue;const edge=1-v*v,run=-1300-(b.x),up=b.x<-1420; // riding down, or in the way
      if(up){f.m=9;f.tc=t+Math.max(0,(-1400-b.x)/160)*.55+r[0]*1.1+(1-edge)*1.6;f.d=V2(1,(r[1]-.5)*.24-v*.12);f.k=[(380+470*edge*(.5+.5*c.S))*(.75+.4*r[2])*(b.g>20?1:.55),.10+.05*r[3],(r[4]-.42)*1.1,0];f.arr=f.tc}
      else{const reach=-1420+720*edge*(.65+.35*c.S);if(b.x<reach){f.arr=t+3+(b.x+1420)/80;f.tc=f.arr+r[2]*1.2;f.d=[1,0];f.m=b.H>70&&r[3]<.6?2:9;f.k=[60+170*edge*r[1],.13,(r[4]-.4)*1.3,0];if(b.kind==5){f.m=0;f.tc=INF}}else if(b.x<reach+70&&r[3]<.5){f.arr=t+18;f.tc=f.arr+r[2]*6;f.m=2;f.d=[1,0]}}
      f.tp=Math.min(f.tp,f.arr+r[0]*2-1.5)}
    if(f.tp==INF&&b.x<-900)f.tp=22+r[0]*16;if(f.tp==INF&&r[0]<.25)f.tp=26+r[1]*20;},
  block(o,x,z,c){o.ar=o.tc=INF;for(const[z0,w,t]of c.d.l){const v=(z-z0)/w;if(Math.abs(v)<1&&x<-1420+720*(1-v*v)){o.ar=x<-1420?t+(-1400-x)/300:t+3+(x+1420)/80;o.tc=o.ar;o.tp=Math.min(o.tp,o.ar)}}},
  nums(x,T,o){o.d.l.forEach(([z,w,t],i)=>x.set([z,w,t,0],i*4));x.set([ss(0,5,T)*(1-ss(42,52,T)),0,0,0],12)},
  light(s,T){s.cloud=[mix(.55,.95,ss(0,6,T))-.85*ss(40,54,T),1,260*(1-ss(40,54,T)),0];s.haze=2.6e-5*(1-.6*ss(40,52,T));s.top=560;const d=ss(8,40,T);s.day=.20*d;s.ownSun=1;s.sun=[...V.norm([.80,.20,.42]),.085+1.05*ss(26,54,T)];s.sunC=[1,mix(.79,.72,d),mix(.9,.52,d)];s.expK=1.2},
  shake:(T,e,c)=>c.d.l.reduce((a,[z,w,t])=>a+.8*ss(0,2,T-t)*Math.exp(-Math.max(0,T-t-3)/7)*Math.exp(-Math.hypot(e[0]+1700,e[2]-z)/1500),0),
  cues:c=>c.d.l.flatMap(([z,w,t])=>[[t-2.4,'groan',.6,.7,-.5],[t-.4,'crack',.5,.5,-.4],[t+.4,'boom',1.1,.45,-.3],[t+5,'t0',.8,.42,-.3],[t+8,'t3',.8,.36,-.1]]),
  shots:[{t:0,f:(T,c,u)=>[[-1010+u*3,74,c.d.l[0][0]+470],[-2300,100,c.d.l[0][0]-240]]},{t:11,f:(T,c,u)=>[[-1150,mix(118,150,ss(0,8,u)),c.d.l[0][0]-560],[-1900,40,c.d.l[0][0]+40]]},{t:20,f:(T,c,u)=>[[-900,150,c.d.l[1][0]+640-u*6],[-1900,70,c.d.l[1][0]-60]]},{t:31,low:1,f:(T,c,u)=>[[-742+u*2,24,c.d.l[2][0]+230],[-1500,60,c.d.l[2][0]-60]]},{t:43,f:(T,c,u)=>[[-420,560+u*3,900-u*8],[-1800,20,-650]]}],
  sound:{rain:T=>.42*ss(0,4,T)*(1-ss(40,52,T)),rumble:(T,o)=>o.d.l.reduce((a,[z,w,t])=>a+1.6*ss(-1,2,T-t)*Math.exp(-Math.max(0,T-t-4)/5),0),wash:(T,o)=>o.d.l.reduce((a,[z,w,t])=>a+.5*ss(1,5,T-t)*Math.exp(-Math.max(0,T-t-8)/6),0),alarms:1}});

// THE RESERVOIR. the river has carried a lake above the city for a hundred years
const RV=110,resAt=(x,z)=>{const L=Math.abs(x-riverX(z));return 9.5+(z-DAMZ)/RV+Math.max(0,L-46)/100+3*vnoise(x/300,z/300)},resDepth=(x,z)=>{const L=Math.abs(x-riverX(z));return(30*Math.exp(-L/360)+11*Math.exp(-L/1700))*(.72+.28*ss(1400,-2600,z))};
ending('reservoir',{icon:'M4 4h5l3 15H4zM12 9c3 0 3 3 8 3M13 14c3 0 3 3 7 3',name:'The Reservoir',family:'water',D:88,beats:[0,8,44,78],mech:[1,2,4],line:'For a hundred years the river has held a lake above the city.',ask:'Where the wall gives',eye:5.8,moon:.46,pad:500,gone:[.5,.2],
  place:ep=>[Math.max(840,Math.min(1440,ep[0]>840?ep[0]:1140)),ep[1]],
  defs:{DUSTK:.05,RUBK:.3,DEBRISK:.12,GDUST:0,FLAMES:.25,SMOKE:0,RUBTINT:'vec3(.46,.42,.36)',FARPOWK:.5,FARPOW:20},
  fate(f,b,r,c){const L=Math.abs(b.x-riverX(b.z)),a=resAt(b.x,b.z),D=resDepth(b.x,b.z)*(.7+.3*c.S);f.arr=a;f.d=V2((b.x-riverX(b.z)>0?1:-1)*(.25+.6*ss(60,500,L)),.9);
    if(b.kind==4){f.arr=7+Math.abs(b.x-c.ep[0])/46;f.tc=f.arr+r[0]*.6;f.m=4;f.d=V2((r[1]-.5)*.3,1);f.rate=1.4;f.tp=f.tc-3;return}
    if(b.g>30)return;f.tp=a+r[0]*3;if(b.mark=='bank'){f.m=0;return}if(b.kind==2&&b.z<1330&&L<30){f.m=4;f.tc=a+.4;return}if(b.kind>1){f.m=0;return}
    const push=D*(L<330?1:.6);if(b.H<push*1.35&&r[3]<.9){f.m=4;f.tc=a+.6+r[2]*5}else if(b.H<90&&L<430&&r[3]<.62*(.7+.3*c.S)){f.m=2;f.tc=a+4+r[2]*20;f.rate=.8}else if(L<900&&r[3]<.13){f.m=1;f.tc=a+10+r[2]*22}},
  block(o,x,z,c){o.ar=hill(x,z)>30?INF:resAt(x,z);o.tp=Math.min(o.tp,o.ar)},
  waterY(T,x,z,c){const a=T-resAt(x,z);if(a<0||hill(x,z)>30)return -3;return -3+ss(0,6,a)*(3+resDepth(x,z)*(.7+.3*c.S)*mix(1,.36,ss(8,46,a)))},
  light(s,T,o){s.cloud=[mix(.42,-.15,ss(30,64,T)),1,0,0];s.sun=[...V.norm([.38,.40,-.78]),.085+.40*ss(34,60,T)];s.top=420;s.haze=1.5e-5;s.adapt=ss(20,50,T)},
  nums(x,T,o){x.set([68-58*ss(8,66,T),ss(6,9,T)*(1-ss(50,74,T)),o.c.ep[0],0])},
  shake:(T,e)=>1.1*Math.exp(-Math.pow((T-9)/3,2))*Math.exp(-Math.hypot(e[0]-1140,e[2]+2690)/1200)+.3*ss(8,14,T)*(1-ss(40,60,T)),
  cues:()=>[[2.5,'groan',.7,.6],[5.2,'crack',.6,.5],[6.4,'groan',.9,.5],[7.2,'crack',1,.42],[7.8,'boom',1.3,.4],[9,'boom',1.2,.36],[24,'snap',.6,.7,.3],[31,'t2',.6,.6,-.3],[37,'boom',.6,.6],[60,'drip',.12,1,.3]],
  shots:[{t:0,f:(T,c,u)=>[[1385-u*4,66+u*2,-2280],[1120,62,DAMZ]]},{t:14,f:(T,c,u)=>{const z=DAMZ+RV*(u+3.2);return[[1140+260,155,z+560],[1120,8,z-60]]}},{t:28,f:(T,c,u)=>[[640,190,560+u*4],[1160,10,-420+u*18]]},{t:44,low:1,f:(T,c,u)=>[[-4,14+u*.25,760-u*2],[190,40,-200]]},{t:60,f:(T,c,u)=>[[260-u*4,130+u,1000],[120,150,-200]]},{t:75,f:(T,c,u)=>orbit(-.5+u*.01,1250,190,[180,130,-40])}],
  sound:{rumble:T=>1.5*ss(6,9,T)*(1-ss(38,64,T)),wash:(T,o,s)=>1.1*ss(0,5,T-resAt(s.eye[0],s.eye[2]))*(1-ss(40,70,T))+.5*ss(7,12,T)*(1-ss(50,72,T)),ocean:T=>.5*ss(12,26,T)*(1-.6*ss(60,80,T)),alarms:1}});

// THE RAIN THAT EATS. it falls like any other rain
ending('acid',{icon:'M6 10a4 4 0 0 1 1-7 5 5 0 0 1 9 1 3 3 0 0 1 0 6zM7 14v2M11 13v6M15 14v3',name:'The Rain That Eats',family:'water',D:74,beats:[0,6,40,62],mech:[13,1],line:'It falls like any other rain.',ask:'Where the first drops land',eye:5.6,moon:.40,pad:120,gone:[.5,.08],
  defs:{DUSTK:.06,RUBK:.35,DEBRISK:.25,GDUST:0,FLAMES:0,HEATK:0,SMOKE:0,CARCRUSH:0,TREEFALL:0,KEEPS:0,RUBTINT:'vec3(.62,.66,.46)'},
  fate(f,b,r,c){const[l]=c.rad(b);f.arr=5+l/150;f.tp=f.arr+3+r[0]*15;f.m=13;f.tc=f.arr+2+r[2]*9;f.k=[15+r[1]*13,r[3]<.42*(.6+.4*c.S)?f.arr+36+r[4]*14:1e5,0,0];if(b.H<17&&r[3]<.5){f.k[1]=f.arr+26+r[4]*14}
    if(b.kind==1){f.k=[34,1e5,0,0];f.tc=f.arr+8}if(b.kind==4||b.mark=='bank'||b.mark=='span'){f.m=0}},
  block(o,x,z,c){o.ar=5+Math.hypot(x-c.ep[0],z-c.ep[1])/150;o.tc=INF;o.tp=Math.min(o.tp,o.ar+12)},
  nums(x,T){x.set([ss(4,10,T)*(1-ss(46,58,T)),ss(6,40,T),0,0])},
  light(s,T){const k=ss(2,9,T)*(1-ss(46,60,T));s.cloud=[mix(.45,1.0,ss(0,8,T))-1.15*ss(46,62,T),1,380*k,0];s.haze=1.1e-5+3.2e-5*k;s.top=460;s.sun=[...V.norm([-.6,.42,.45]),.085*(1-k)+.36*ss(48,62,T)];s.sunC=[mix(.66,.78,k),mix(.79,.9,k),mix(1,.6,k)];s.adapt=ss(16,40,T);s.expK=1.05;
    const u=T%7.3-2;if(k>.3&&u>0&&u<.5){s.flash=.30*k*Math.exp(-u*8);s.fl=[-900+1700*Math.sin(Math.floor(T/7.3)*3),1500,-1500,0]}},
  cues(c){const l=[[4.6,'drip',.3,1],[5.1,'drip',.25,1.2,.4],[5.4,'drip',.25,.9,-.4]];for(let t=9;t<56;t+=2.1)l.push([t+hq(t|0,1),hq(t|0,2)<.5?'steam':hq(t|0,2)<.8?'snap':'groan',.22+.2*hq(t|0,3),.6+.6*hq(t|0,4),hq(t|0,5)*1.6-.8]);return l},
  shots:[{t:0,low:1,f:(T,c,u)=>[[3,5.5,250-u*2],[-22,60,-120]]},{t:10,f:(T,c,u)=>orbit(-.62+u*.012,620,200,[c.ep[0]*.7,115,c.ep[1]*.7])},{t:26,low:1,f:(T,c,u)=>[[-2,7+u*.6,590-u*5],[26,120,60]]},{t:39,f:(T,c,u)=>orbit(.7+u*.014,820,260,[50,120,30])},{t:54,low:1,f:(T,c,u)=>[[0,9+u*.6,820-u*7],[20,140,0]]},{t:66,f:(T,c,u)=>orbit(-2.3+u*.012,960,210,[50,170,30])}],
  sound:{rain:T=>.55*ss(4,9,T)*(1-ss(46,58,T)),hiss:T=>.26*ss(7,16,T)*(1-ss(48,62,T)),creak:0,rumble:T=>.25*ss(34,50,T)*(1-ss(58,70,T)),tension:T=>.35*ss(10,30,T)*(1-ss(52,66,T))}});

// THE LIGHTNING AGE. the sky counts the towers, one at a time, and then all together
ending('lightning',{icon:'M12 2L5 12h5l-1 8 8-11h-6z',name:'The Lightning Age',family:'air',D:64,beats:[0,4,36,54],mech:[1,2,14],line:'The sky counts the towers, one at a time. Then all together.',ask:'Which tower it finds first',eye:5.6,moon:.30,
  defs:{GLASSBLOW:1,DUSTK:.45,SMOKE:.8,FLAMES:.4,CARDUST:0,GDUST:1,TREEFALL:0},
  setup(c){const R=c.R,tall=c.city.B.filter(b=>b.kind==0&&b.H>70&&!b.mark).map(b=>[Math.hypot(b.x-c.ep[0],b.z-c.ep[1])*(.55+.9*R()),b]).sort((a,b)=>a[0]-b[0]),hits=[];let t=3.2;
    for(let i=0;i<Math.min(74,tall.length);i++){hits.push({t,b:tall[i][1],seed:i*37+11,r:R(),q:R(),a:R()*6.283});t+=i<6?3.1-.28*i:Math.max(.16,1.15-.021*(i-6))*(.55+.9*R())}
    const at=new Map();hits.forEach((h,i)=>{h.i=i;at.set(h.b.id,h)});return{hits,at,end:t}},
  fate(f,b,r,c){const h=c.d.at.get(b.id);let near=INF,q=null;for(const k of c.d.hits){const l=Math.hypot(k.b.x-b.x,k.b.z-b.z);if(l<150&&k.t<near){near=k.t;q=k}}f.arr=near+.05;f.tp=near<INF?near+(r[0]<.5?0:.7*r[1]):INF;
    if(h){f.arr=f.tp=h.t;f.tc=h.t+.15+r[0]*.5;f.d=[Math.cos(h.a),Math.sin(h.a)];if(h.q<.52){f.m=14;f.k=[b.H*(.42+.34*r[1]),0,0,0]}else if(h.q<.80){f.m=1;f.tc=h.t+.6+r[2]*3}else f.m=0;if(h.q>.30)f.tb=h.t+.8}
    else if(near<INF&&b.H<60&&r[3]<.14){f.tb=near+1+r[2]*5;if(r[4]<.6){f.m=1;f.tc=f.tb+9+r[2]*12}}if(b.kind==1){f.tp=c.d.end;f.arr=c.d.end;f.m=0}if(b.kind>1)f.m=0;if(f.tp==INF&&r[3]<.62)f.tp=36+r[0]*12},
  nums(x,T,o){const h=o.d.hits;let n=0;for(let i=h.length-1;i>=0&&n<22;i--)if(h[i].t<=T){x.set([h[i].b.x,h[i].b.z,h[i].t,h[i].r],n*4);n++}for(;n<22;n++)x.set([0,0,1e6,0],n*4);x.set([ss(38,47,T)*(1-ss(50.5,54,T)),ss(0,8,T)*(1-ss(54,64,T)),0,0],88)},
  light(s,T,o){const calm=o.calm;s.cloud=[mix(.45,1.05,ss(0,7,T))-1.0*ss(53,64,T),1,460*ss(0,8,T)*(1-ss(53,62,T)),.4];s.haze=1.7e-5;s.adapt=ss(28,50,T);
    let best=0;for(const h of o.d.hits){const u=T-h.t;if(u<-.05||u>.62)continue;const k=u<0?0:(calm?.22*Math.exp(-u*5):Math.exp(-u*11)+.5*Math.exp(-Math.pow((u-.21)/.035,2)));const tip=[h.b.x,h.b.H+h.b.g+2,h.b.z];if(k>.02)s.bolts.push({seed:h.seed,a:[tip[0]+(h.r-.5)*700,1350,tip[2]+(h.q-.5)*700],b:tip,k,forks:5});
      if(u>.02&&u<.34){const s2={seed:h.seed+5,a:tip,b:[tip[0]+Math.cos(h.a)*34,hill(tip[0],tip[2])+2,tip[2]+Math.sin(h.a)*34],k:k*.55,forks:1};s.bolts.push(s2)}if(k>best){best=k;s.fl=[tip[0],Math.max(tip[1]*1.25,330),tip[2],0]}}
    // and at the last, one that does not go out
    const f=ss(47,47.6,T)*(1-ss(50.2,51.2,T));if(f>0){const n=Math.floor(o.C*(calm?3:9));for(let i=0;i<3;i++)s.bolts.push({seed:n*3+i,a:[HERO.x+(i-1)*260,1350,HERO.z-120],b:[HERO.x,HERO.H,HERO.z],k:f*(calm?.4:.9),forks:3});best=Math.max(best,f*(calm?.25:.75));s.fl=[HERO.x,640,HERO.z,0]}
    s.flash=best*(calm?.5:1);
    // what is left of the charge, standing on every point that is still a point
    const g=ss(30,42,T)*(1-ss(62,76,T));if(g>0)s.streaks=st=>{for(const b of o.c.city.B){if(b.H<118||b.kind>1)continue;const F=o.F.F[b.id];if(F.m&&T>F.tc)continue;for(let i=0;i<3;i++){const n=Math.floor(o.C*7+b.r[0]*9),a=hq(n+i*5,b.id%17)*6.28,l=5+13*hq(n+i,b.id%23),y=b.H+b.g+(b.kind?0:3);st([b.x,y,b.z],[b.x+Math.cos(a)*l*.5,y+l,b.z+Math.sin(a)*l*.5],g*.9,0,[1.6,1.9,4.4],.55)}}}},
  cues(c){const l=[[47,'boom',1.2,.5],[47,'crack',.9,.35]];c.d.hits.forEach((h,i)=>{if(i<9||i%3==0){const p=Math.max(-.9,Math.min(.9,h.b.x/900));l.push([h.t+.03,'crack',i<9?.7:.4,.55+.3*h.r,p]);l.push([h.t+.25,i%2?'boom':'t'+(i%5),.6,.55+.2*h.q,p])}});return l},
  shots:[{t:0,f:(T,c,u)=>orbit(-.35+u*.012,1250,240,[c.ep[0]*.6,190,c.ep[1]*.6])},{t:12.5,low:1,f:(T,c,u)=>[[-4,9,880-u*4],[24,110,0]]},{t:23,f:(T,c,u)=>orbit(.85+u*.014,880,330,[60,120,60])},{t:36,f:(T,c,u)=>[[-1050+u*6,150,1130],[60,330,40]]},{t:45.5,f:(T,c,u)=>orbit(-.2+u*.02,760,mix(420,470,ss(0,8,u)),[60,480,42])},{t:54,f:(T,c,u)=>orbit(-2.1+u*.012,1000,430,[60,20,60])}],
  sound:{rumble:T=>.7*ss(1,12,T)*(1-ss(52,62,T)),arcs:T=>.05*ss(26,44,T)*(1-ss(62,74,T))+.55*ss(47,47.4,T)*(1-ss(50.2,51,T)),rain:T=>.10*ss(4,14,T)*(1-ss(48,58,T)),tension:T=>.5*ss(8,40,T)*(1-ss(50,60,T)),alarms:1}});

// THE SKY BREAKS. something large and very old comes apart in orbit, without a sound, and then arrives in pieces
ending('sky',{icon:'M19 3l-8 8M20 10l-6 6M12 2L5 9M7 15a2 2 0 1 0 .1 0',name:'The Sky Breaks',family:'space',D:70,beats:[0,9,34,56],mech:[1,2,3],line:'It comes apart in orbit without a sound. Then it arrives.',ask:'Where the first piece comes down',eye:5.6,moon:.12,pad:420,
  defs:{GLASSBLOW:1,DUSTK:.75,SMOKE:.8,FLAMES:.45,CARDUST:1,CHAR:1},
  setup(c){const R=c.R,h=[];const add=(t,x,z,s)=>h.push({t,x,z,s,v:.75+.5*R(),r:R(),k:R()});add(12.5,c.ep[0],c.ep[1],1.15);for(let i=0;i<46;i++){const t=15+30*Math.pow(R(),.85);let x=(R()*2-1)*2100,z=(R()*2-1)*1700-60;if(i%3==0){x*=.45;z*=.45}add(t,x,z,.25+.85*R()*R())}
    h.sort((a,b)=>a.t-b.t);const bits=[];for(let i=0;i<150;i++)bits.push([R(),R(),R(),R(),1.5+R()*4.5]);return{h,bits,big:[...h].filter(q=>q.z<coast(q.x)-40).sort((a,b)=>b.s-a.s).slice(0,20).sort((a,b)=>a.t-b.t)}},
  fate(f,b,r,c){let t=INF,best=null,q=0;for(const h of c.d.h){const l=Math.hypot(b.x-h.x,b.z-h.z),R=(95+215*h.s)*(.8+.3*c.S);if(l<R*1.7){const a=h.t+l/420;if(a<f.arr)f.arr=a;if(l<R&&a<t){t=a;best=h;q=l/R}}}
    if(best){f.tc=t+r[2]*.5;f.d=V2(b.x-best.x,b.z-best.z);f.m=q<.52?3:b.H>70?2:1;f.rate=f.m==3?.22+.5*(1-q)*best.s:1.4;if(q>.72&&r[3]>.55){f.m=0;f.tc=INF}if(r[1]<.16)f.tb=t+1+r[0]*4}f.tp=Math.min(f.arr+r[0]*.4,34+r[4]*26);if(b.kind>1&&f.m==3)f.m=1;if(b.kind==1&&f.m){f.m=0;f.tc=INF}},
  nums(x,T,o){for(let i=0;i<20;i++){const h=o.d.big[i];x.set(h?[h.x,h.z,h.t,h.s]:[0,0,1e6,0],i*4)}x.set([ss(3.8,4.2,T),T,ss(20,60,T),0],80)},
  shake:(T,e,c)=>c.d.h.reduce((a,h)=>{const u=T-h.t-Math.hypot(e[0]-h.x,e[2]-h.z)/700;return u>0?a+2.2*h.s*Math.exp(-u*1.7)*Math.exp(-Math.hypot(e[0]-h.x,e[2]-h.z)/900):a},0),
  light(s,T,o){s.cloud=[mix(.30,.02,ss(0,6,T)),1,0,0];s.disc=1;s.haze=1.1e-5;s.adapt=ss(30,54,T);
    // each piece on its way in, and the light it throws where it lands
    let bk=0;for(const h of o.d.h){const u=T-h.t;if(u>-.35&&u<9){const k=h.s*(u<0?ss(-.35,0,u)*.5:(o.calm?.35:1)*Math.exp(-u*1.5)+.16*Math.exp(-u*.35));const w=k/(1+Math.pow(Math.hypot(h.x-s.ep[0],h.z-s.ep[1])/2600,2));if(w>bk){bk=w;s.key=[h.x,120+130*h.s,h.z,330+260*h.s];s.keyC=[5.2*k,2.9*k,1.25*k]}}}
    if(T>30)s.mote=[1,.35*ss(30,40,T)*(1-ss(58,72,T)),.03,0];
    s.streaks=st=>{const D=[.62,-.34,.71]; // the way it was all going
      for(const h of o.d.h){const u=h.t-T;if(u<-1.2||u>7)continue;const d=V.norm([D[0]+(h.r-.5)*.5,-.42-.25*h.k,D[2]+(h.k-.5)*.5]),sp=560*h.v,y0=hill(h.x,h.z)+4,p=w=>[h.x-d[0]*sp*w,y0-d[1]*sp*w,h.z-d[2]*sp*w],n=9,L=3.4;if(u>0)for(let i=0;i<n;i++){const a=u+L*i/n,b=u+L*(i+1)/n;st(p(a),p(b),Math.pow(1-i/n,1.6),Math.pow(1-(i+1)/n,1.6),i<1?[16,13,10]:i<3?[9,4.6,1.7]:[3.2,1.1,.35],(3+11*h.s)*(1-.5*i/n))}
        else{const f=1+u/1.2;for(let i=0;i<n;i++)st(p(L*i/n),p(L*(i+1)/n),f*.3*Math.pow(1-i/n,2),f*.3*Math.pow(1-(i+1)/n,2),[1.6,.8,.4],(4+13*h.s))}}
      // high up, the first breaking, and all that burns out before it gets here
      const A=ss(4,4.3,T);if(T<34)for(const[a,b,k,q,w]of o.d.bits){const t0=4+a*a*15,u=T-t0;if(u<0||u>w)continue;const c0=[-5200+T*330+(b-.5)*9000*A*ss(4,16,T),5200+(k-.5)*1500,-6800+T*190+(q-.5)*6500*ss(4,16,T)],e=Math.sin(PI*u/w),ln=260+900*k;st(c0,V.add(c0,[-D[0]*ln,-D[1]*ln*.5,-D[2]*ln]),e,0,[4.5,4,3.6],13+18*q)}
      if(T<4.6){const c0=[-5200+T*330,5200,-6800+T*190];st(c0,V.add(c0,[-70,20,-40]),1,.2,[7,7,8],42)}}},
  cues(c){const l=[[4.6,'chord',.22,.5]];c.d.h.forEach((h,i)=>{const p=Math.max(-.9,Math.min(.9,h.x/1500));l.push([h.t+Math.hypot(h.x,h.z-900)/700,'t'+(i%5),.35+.6*h.s,.42+.25*h.r,p]);if(h.s>.55)l.push([h.t+Math.hypot(h.x,h.z-900)/700,'boom',.8*h.s,.5,p])});return l},
  shots:[{t:0,low:1,f:(T,c,u)=>[[-1.5,6,1010-u*2],[-40,250+u*6,-300]]},{t:9.5,f:(T,c,u)=>[[c.ep[0]+760,250,c.ep[1]+1080],[c.ep[0]-90,170,c.ep[1]]]},{t:19,f:(T,c,u)=>orbit(-.6+u*.012,1750,430,[0,150,0])},{t:31,low:1,f:(T,c,u)=>[[-722,24,1020-u*8],[-300,120,-300]]},{t:42,f:(T,c,u)=>orbit(.75+u*.01,1300,520,[0,30,0])},{t:57,f:(T,c,u)=>[[-420+u*3,190,1560],[120,420,-600]]}],
  sound:{roar:(T,o)=>Math.min(1.1,o.d.h.reduce((a,h)=>{const u=h.t-T;return u>0&&u<2.5?a+.4*h.s*(1-u/2.5):a},0)),hush:T=>.3*ss(1,4,T)*(1-ss(9,13,T)),fire:T=>.2*ss(20,40,T)*(1-ss(56,70,T)),alarms:1}});

// THE WEIGHT OF NOTHING. for forty seconds the ground lets go
const UP=46.5;
ending('weight',{icon:'M4 14h5v5H4zM12 10h5v5h-5zM5 5h4v4H5zM14.5 7V2M12.500 4l2-2 2 2',name:'The Weight of Nothing',family:'space',D:66,beats:[0,5,38,UP],mech:[8,1],line:'For forty seconds, the ground lets go.',ask:'Where the ground lets go first',eye:6.4,moon:.75,pad:900,gone:[-1,-2],
  defs:{DUSTK:.6,RUBK:.9,GDUST:1,CARCRUSH:0,CARPET:1,KEEPS:0,FLAMES:.15,TREEFALL:0,KSPREAD:.75,SMOKE:.3},
  fate(f,b,r,c){const[l]=c.rad(b);const a=5+l/118;f.arr=a;f.tp=l<2300*c.S?UP+2.6+r[0]*3.5:INF;if(b.g>30&&l>1700)return;const p=(b.H<40?.80:.62)*(l<1500*c.S?1:ss(2600*c.S,1300*c.S,l));
    if(r[1]<p&&a<40){f.m=8;f.tc=a+r[2]*7;f.k=[(7+19*r[3])*(b.H>90?.55:1),(110+520*r[4]*r[4]+(b.H<40?130:0))*(1-.35*l/2600),UP+.9*r[0],(r[2]-.5)*90]}if(b.kind==1){f.m=8;f.tc=17;f.k=[4.2,150,UP+.4,0]}if(b.kind>1){f.m=b.kind==3||b.kind==4||b.mark=='bank'?0:8;if(b.kind==2&&b.z>1500)f.m=0}},
  block(o,x,z,c){const l=Math.hypot(x-c.ep[0],z-c.ep[1]);o.ar=5+l/118;o.tc=l<2200*c.S?UP+3:INF;o.tp=Math.min(o.tp,l<2300*c.S?UP+3:INF)},
  nums(x,T){const up=T<UP?ss(6,30,T):Math.max(0,1-Math.pow((T-UP)/2.6,2));x.set([up,T<UP?0:1,Math.max(0,T-UP),0])},
  shake:T=>.22*ss(4,8,T)*(1-ss(12,20,T))+2.4*Math.exp(-Math.pow((T-UP-4.2)/2.6,2)),
  light(s,T){s.cloud=[mix(.42,.10,ss(6,26,T)),1,0,.0];s.mote=[4,ss(6,16,T),0,0];s.moteV=T<UP?[-1,7+9*ss(8,26,T),0]:[-1,-14*ss(UP,UP+3,T)*(1-ss(58,70,T)),0];s.moteC=[.02,.02,.024];s.sun=[...V.norm([-.62,.46,.32]),.085+.75*ss(8,30,T)];s.top=900;s.expK=1.05;s.haze=1.2e-5+2e-5*ss(UP+3,UP+8,T)},
  cues:()=>[[4.6,'groan',.5,1.5],[7,'snap',.4,1.2,-.3],[9.5,'groan',.5,.9,.3],[14,'snap',.35,.8,.5],[17.2,'groan',.9,.55],[22,'bell',.14,.7,-.5],[29,'bell',.12,.84,.5],[UP,'chord',.12,1.4],[UP+3.6,'boom',1.4,.4],[UP+4.3,'t0',1.1,.35,-.3],[UP+5,'t3',1.1,.34,.3],[UP+6.2,'boom',1.1,.36],[UP+8,'t1',.7,.4]],
  shots:[{t:0,low:1,f:(T,c,u)=>[[-3,3.4+u*.25,470-u*2],[16,34+u*2,150]]},{t:12.5,f:(T,c,u)=>orbit(-.4+u*.014,880,mix(170,250,ss(0,14,u)),[c.ep[0]*.5,190,c.ep[1]*.5])},{t:26,low:1,f:(T,c,u)=>[[2,7,560-u*3],[30,260+u*3,150]]},{t:36,f:(T,c,u)=>orbit(.8+u*.02,1250,330,[60,230,40])},{t:51.8,f:(T,c,u)=>orbit(1.3+u*.012,1180,300,[60,70,40])}],
  sound:{quiet:0,deep:T=>.9*ss(3,9,T)*(1-ss(UP-1,UP,T)),hush:T=>.2*ss(8,20,T)*(1-ss(UP-.5,UP+.5,T)),singing:T=>.16*ss(14,30,T)*(1-ss(UP-.4,UP,T)),wind:T=>.6*Math.exp(-Math.pow((T-UP-2.4)/1.7,2)),rumble:T=>1.2*ss(UP+3,UP+4,T)*(1-ss(56,68,T))}});

// THE HOLLOW. a place in the air where down is
const HY=470;
ending('hollow',{icon:'M11 7a4 4 0 1 0 .01 0M7 12c-3 2-5 3-5 4 1 2 9-1 13-4s6-6 5-7-3 0-6 2',name:'The Hollow',family:'space',D:66,beats:[0,4,40,53],mech:[10],line:'A place in the air where down is.',ask:'Where it opens',eye:5.4,moon:.36,pad:900,gone:[.75,.2],
  place:ep=>[Math.max(-1100,Math.min(1100,ep[0])),Math.max(-1300,Math.min(700,ep[1]))],
  defs:{DUSTK:.10,CARPET:0,RUBK:0,GDUST:0,CARCRUSH:0,FLAMES:0,HEATK:0,SMOKE:0,KEEPS:0},
  fate(f,b,r,c){const[l]=c.rad(b),reach=1150+650*c.S;f.arr=4+l/60;if(l>reach||b.g>30||b.kind==4)return;const t=6.5+Math.pow(l/reach,1.25)*34+r[0]*2.4;f.m=10;f.tc=t;f.k=[c.ep[0],HY,c.ep[1],8+l/210+r[1]*2.5];f.tp=t+1.5+r[2]*3;if(b.kind==1&&l<200)f.tc=Math.min(f.tc,12)},
  block(o,x,z,c){const l=Math.hypot(x-c.ep[0],z-c.ep[1]),reach=1150+650*c.S;o.tc=l<reach?6.5+Math.pow(l/reach,1.25)*34+1.4:INF;o.ar=o.tc;if(l<reach)o.tp=Math.min(o.tp,o.tc+1)},
  nums(x,T,o){const r=T<1?0:62*ss(3,16,T)+92*ss(12,46,T),end=1-ss(51.4,53,T);x.set([o.c.ep[0],HY,o.c.ep[1],r*end]);x.set([ss(2.5,10,T)*end,(1150+650*o.c.S),ss(8,46,T),Math.exp(-Math.pow((T-53.1)/.28,2))*(o.calm?.3:1)],4)},
  shake:(T,e,c)=>.45*ss(4,30,T)*(1-ss(51,53,T))+3*Math.exp(-Math.pow((T-53.6)/.9,2)),
  light(s,T,o){const k=ss(6,30,T)*(1-ss(51.4,52.6,T)),ep=o.c.ep,pop=Math.exp(-Math.pow((T-53.1)/.3,2))*(o.calm?.25:1);s.key=[ep[0],HY,ep[1],430];s.keyC=[1.5*k+9*pop,.95*k+10*pop,.62*k+13*pop];s.cloud=[mix(.42,.0,ss(4,26,T)),1,0,0];s.haze=1.1e-5;s.top=1000;s.mote=[4,.6*k,0,0];s.sun=[...V.norm([.55,.42,.70]),.085+.42*ss(53,58,T)];s.adapt=ss(20,44,T);
    // the last of the light, taken a long way round
    s.streaks=st=>{for(let i=0;i<150;i++){const a=hq(i,1),t0=9+hq(i,2)*38,u=T-t0,W=5+4*hq(i,3);if(u<0||u>W)continue;const f=w=>{const q=Math.min(1,Math.max(0,w/W)),r=mix(260+1000*a,96,Math.pow(q,1.5)),n=hq(i,4)*6.283+7.5*q*q*q+q,y=mix(20+hq(i,5)*160,HY+20*(hq(i,6)-.5),Math.pow(q,.8));return[ep[0]+Math.cos(n)*r,y,ep[1]+Math.sin(n)*r]};for(let j=0;j<5;j++){const w=u-j*.09;st(f(w),f(w-.09),(1-j/5)*Math.sin(PI*u/W),(1-(j+1)/5)*Math.sin(PI*u/W),hq(i,7)<.7?[3.4,1.9,.8]:[2,2.3,3],1.1)}}}},
  cues:()=>[[3.4,'chord',.2,.45],[7,'groan',.6,.6],[13,'snap',.5,.6,-.4],[20,'groan',.8,.45,.3],[28,'t2',.5,.5],[36,'groan',.9,.4],[51.4,'chord',.25,2.2],[53.2,'boom',1.6,.36],[56,'bell',.15,.5]],
  shots:[{t:0,low:1,f:(T,c,u)=>[[c.ep[0]*0-2,6,c.ep[1]+720],[c.ep[0]*.8,mix(60,300,ss(1,7,u)),c.ep[1]]]},{t:10.5,f:(T,c,u)=>orbit(-.55+u*.016,1350,250,[c.ep[0],HY*.72,c.ep[1]])},{t:25,f:(T,c,u)=>orbit(.75+u*.012,1500,700,[c.ep[0],260,c.ep[1]])},{t:38,low:1,f:(T,c,u)=>orbit(2.2+u*.012,1950,60,[c.ep[0],HY*.8,c.ep[1]])},{t:47,f:(T,c,u)=>orbit(-.2+u*.02,1250,430,[c.ep[0],HY*.6,c.ep[1]])},{t:57,f:(T,c,u)=>orbit(-.5+u*.014,1700,620,[c.ep[0],-60,c.ep[1]])}],
  sound:{pull:T=>1.15*ss(3,34,T)*(1-ss(51.2,52.2,T)),gale:T=>.7*ss(8,34,T)*(1-ss(51.2,52,T)),deep:T=>.8*ss(2,12,T)*(1-ss(51.4,52.4,T)),rumble:T=>.7*ss(8,24,T)*(1-ss(50,53,T))}});

// FIRST CONTACT. nine of them, and they are very careful
const CR=9;
ending('contact',{icon:'M8 6l1.500-3h3L14 6M4 6h14M8 9L5 19M14 9l3 10',name:'First Contact',family:'visitors',D:80,beats:[0,6,42,64],mech:[8],line:'They take one of everything, carefully, and go.',ask:'What they look at first',actors:1,eye:6.4,moon:.36,pad:520,gone:[-1,-2],
  defs:{DUSTK:.10,RUBK:0,GDUST:0,CARCRUSH:0,CARPET:0,KEEPS:0,FLAMES:0,HEATK:0,SMOKE:0,TREEFALL:0,HOLD:1,KSPREAD:0,BEAMS:1},
  setup(c){const R=c.R,q=[],used=new Set();const pickB=(x,z,f)=>{let best=null,k=1e9;for(const b of c.city.B){if(b.g>20||used.has(b.id)||!f(b))continue;const l=Math.hypot(b.x-x,b.z-z);if(l<k){k=l;best=b}}if(best)used.add(best.id);return best};
    // one of each: a tower, a house, a warehouse, a bridge, a clock ...
    const want=[b=>b.kind==0&&b.H>110&&b.H<220&&!b.mark,b=>b.kind==0&&b.H<16,b=>b.kind==0&&b.H>40&&b.H<70,b=>b.mark=='clock',b=>b.kind==0&&b.H>70&&b.H<110,b=>b.mark=='span'&&b.z>-900,b=>b.kind==0&&b.H>20&&b.H<30,b=>b.mark=='works'&&b.H>100,b=>b.kind==0&&b.H>150&&b.H<300&&!b.mark];
    for(let i=0;i<CR;i++){const a=i*2.4,r=i?170+i*105:0,b=pickB(c.ep[0]+Math.cos(a)*r,c.ep[1]+Math.sin(a)*r,want[i]);q.push({b,ph:R()*6.283,y:b.H+b.g+190+i%3*42+60*R(),t:6+i*.75,lift:42+i*.7,go:58+((i*4)%9)*.62,sx:(R()-.5)*2600,sz:-1800-R()*2600,w:26+R()*18,sp:R()})}return{q,ids:new Map(q.map((x,i)=>[x.b.id,x]))}},
  fate(f,b,r,c){const q=c.d.ids.get(b.id);f.arr=INF;if(q){f.m=8;f.tc=q.lift;f.k=[24,q.y-b.g-b.H*.4,1e6,0]}},
  // where one of them is
  one(q,i,T){const down=ss(q.t,q.t+11,T),up=Math.max(0,T-q.go),scan=ss(17,20,T)*(1-ss(38,q.lift-1,T)),hx=q.b.x,hz_=q.b.z,wander=scan*q.w*3;let x=mix(q.sx,hx,Math.pow(down,.7)),z=mix(q.sz,hz_,Math.pow(down,.7)),y=mix(2600,q.y,1-Math.pow(1-down,2.2));
    x+=wander*Math.sin(T*.42+q.ph)+5*Math.sin(T*.7+q.ph);z+=wander*Math.cos(T*.33+q.ph*2)*1.2;y+=6*Math.sin(T*.6+q.ph)+up*up*9+up*4;return[x,y,z,T*.11*(i%2?1:-1)+q.ph,ss(17.5,19.5,T-i*.25)*(1-ss(q.go-3.5,q.go-2,T))]},
  light(s,T,o){const q=o.d.q;q.forEach((c,i)=>{const p=this.one(c,i,T);if(p[1]>5200)return;const B=new Float32Array(480),big=2.1,yq=Qt.mul(Qt.ax([0,1,0],p[3]),Qt.ax([1,0,.5],.30+.12*Math.sin(T*.5+c.ph)));row3(B,0,yq,p.slice(0,3));row3(B,1,Qt.mul(yq,Qt.ax([0,1,0],-T*.5)),p.slice(0,3));
      // what hangs from them trails, and sways late
      for(let k=0;k<3;k++){const a=.07*(k+1)*Math.sin(T*.9+c.ph-k*.8),r=Qt.mul(yq,Qt.ax([1,0,.4],a)),pv=[0,-15*k*big,0],w=V.add(p.slice(0,3),V.sub(Qt.rot(yq,pv),Qt.rot(r,pv)));row3(B,2+k,r,w)}
      for(let q=0;q<60;q++)if(q%4<3)B[q]*=big;s.actors.push({mesh:'craft',bones:B,skin:1,tone:[.4+.8*ss(c.t+4,c.t+12,T),1,0,0]})});
    s.cloud=[.42,1,0,0];s.haze=1.4e-5;s.sun=[...V.norm([.5,.45,.7]),.30];s.adapt=ss(30,60,T);const k=ss(17,20,T)*(1-ss(56,60,T)),p=this.one(q[0],0,T);s.key=[p[0],p[1]-30,p[2],190];s.keyC=[1.0*k,1.35*k,1.7*k];s.top=560;
    // while they are only lights among the lights
    s.streaks=st=>{q.forEach((c,i)=>{const p=this.one(c,i,T),f=ss(1+i*.4,3+i*.4,T)*(1-ss(c.t+6,c.t+12,T))+ss(c.go+3,c.go+6,T)*(1-ss(c.go+14,c.go+17,T));if(f>0)st([p[0]-9,p[1],p[2]],[p[0]+9,p[1]+1,p[2]],f,f,[3,3.6,4.4],19)})}},
  nums(x,T,o){o.d.q.forEach((c,i)=>{const p=this.one(c,i,T);x.set([p[0],p[1]-20,p[2],p[4]*(1+.8*ss(c.lift-1.5,c.lift,T))],i*4);x.set([c.b.x,c.b.z,Math.max(c.b.wx,c.b.wz)+2,ss(c.lift,c.lift+1.5,T)],(i+9)*4)});x.set([ss(34.5,35.2,T)*(1-ss(40,41,T)),0,0,0],72)},
  cues(c){const l=[[3,'chord',.10,1.6]];c.d.q.forEach((q,i)=>{const p=Math.max(-.9,Math.min(.9,q.b.x/900));l.push([18+i*.7,'call',.30,.9+.12*i,p],[q.lift,'chord',.09,1+.12*i,p],[q.lift+.2,'groan',.3,1.2,p])});for(let k=0;k<3;k++)l.push([35.2+k*1.6,'relay',.6,.8],[36+k*1.6,'relay',.5,.7]);l.push([41,'call',.45,.7]);return l},
  shots:[{t:0,f:(T,c,u)=>[[420,150,1500],[-150,mix(700,560,ss(0,9,u)),-1500]]},{t:9.5,f:(T,c,u)=>[[c.d.q[0].b.x+180,260,c.d.q[0].b.z+820],[c.d.q[0].b.x,mix(760,300,ss(0,8,u)),c.d.q[0].b.z]]},{t:19,low:1,f:(T,c,u)=>[[-3,7,620-u*3],[24,130,60]]},{t:28,f:(T,c,u)=>orbit(-.5+u*.016,1050,430,[c.ep[0],140,c.ep[1]])},{t:34.4,f:(T,c,u)=>[[260-u*6,300,1450],[20,170,0]]},{t:41,f:(T,c,u)=>{const q=c.d.q[0];return[[q.b.x-150,q.y+30,q.b.z+760],[q.b.x,mix(q.b.H*.8,q.y-70,ss(1,8,u)),q.b.z]]}},{t:51,f:(T,c,u)=>orbit(.8+u*.014,1150,300,[c.ep[0],240+u*12,c.ep[1]])},{t:67,f:(T,c,u)=>{const q=c.d.q[0];return[[q.b.x-60,390,q.b.z+560],[q.b.x,10,q.b.z]]}}],
  sound:{hum:T=>.5*ss(8,18,T)*(1-ss(60,72,T)),singing:T=>.20*ss(16,24,T)*(1-ss(60,70,T)),deep:T=>.35*ss(10,20,T)*(1-ss(62,74,T)),quiet:1}});

// OCCUPATION. it comes over the mountains without hurrying, and does not leave
const SHZ=T=>mix(-9200,-260,1-Math.pow(1-sat(T/44),1.7)),SHY=T=>mix(1500,1080,ss(6,44,T)),lipT=z=>{let a=0,b=44;if(SHZ(44)+1250<z)return 44;while(b-a>.05){const m=(a+b)/2;if(SHZ(m)+1250>z)b=m;else a=m}return b};
ending('occupation',{icon:'M2 9c4-6 14-6 18 0M5 11.500c3-4 9-4 12 0M8 14c2-2 4-2 6 0M11 14v6',name:'Occupation',family:'visitors',D:88,still:18,beats:[0,14,50,76],mech:[8,1],line:'It comes over the mountains without hurrying, and it does not leave.',ask:'Where it opens',actors:1,eye:6.6,moon:.34,pad:900,gone:[-1,-2],
  place:ep=>[Math.max(-420,Math.min(420,ep[0])),Math.max(-520,Math.min(420,ep[1]))],
  defs:{DUSTK:.35,RUBK:.2,GDUST:0,CARCRUSH:0,CARPET:0,KEEPS:0,FLAMES:0,HEATK:0,SMOKE:0,TREEFALL:0,HOLD:2,KSPREAD:.55},
  fate(f,b,r,c){const[l]=c.rad(b),R=430*(.7+.35*c.S),t=lipT(b.z)+Math.abs(b.x)/900;f.arr=t;f.tp=t+r[0]*2.2+(r[1]<.05?14:0);if(b.kind==1){f.tp=66+r[0];return}
    if(b.kind<2&&l<R&&b.g<20){f.m=8;f.tc=50+l/R*15+r[2]*4;f.k=[34+22*r[3],1010-b.H*.5,1e6,0];f.d=V2(c.ep[0]-b.x,c.ep[1]-b.z);f.k[3]=l*.55}},
  block(o,x,z,c){o.ar=lipT(z);o.tp=Math.min(o.tp,o.ar+1)},
  nums(x,T,o){const k=ss(46,50,T);x.set([0,SHY(T),SHZ(T),k,o.c.ep[0],o.c.ep[1],430*(.7+.35*o.c.S),ss(10,40,T)])},
  shake:T=>.20*ss(12,30,T)*(1-ss(44,52,T))+.45*ss(49,52,T)*(1-ss(68,78,T)),
  light(s,T,o){const y=SHY(T),z=SHZ(T),B=new Float32Array(480),p=[0,y,z],t=.035*Math.sin(T*.11);row3(B,0,Qt.ax([1,0,0],t),p);row3(B,1,Qt.mul(Qt.ax([1,0,.3],t*1.6),Qt.ax([0,1,0],T*.021)),p);row3(B,2,Qt.mul(Qt.ax([.5,0,1],-t*2),Qt.ax([0,1,0],-T*.045)),p);
    const on=ss(4,30,T),op=ss(46,50,T);s.actors.push({mesh:'ship',bones:B,skin:1,tone:[.25+.75*on+.5*op,.12,0,0]});const cv=ss(14,40,T);s.cloud=[mix(.40,.16,ss(0,20,T)),1,0,0];s.sun=[...V.norm([-.55,.42,.72]),.30*(1-.8*cv)];s.haze=1.3e-5+1.2e-5*cv;s.top=1050;s.adapt=ss(30,60,T);s.expK=1.1;
    s.key=[o.c.ep[0],760,o.c.ep[1],620];const k=(.16*cv+.75*op);s.keyC=[.72*k,.95*k,1.15*k];s.mote=[4,.7*op*(1-ss(74,84,T)),0,0];s.moteV=[0,22,0];s.moteC=[.10,.16,.18]},
  cues:()=>[[8,'horn',.35,.42],[17,'horn',.6,.36],[27,'horn',.85,.30],[36,'groan',.7,.4],[44,'chord',.22,.4],[49.4,'boom',1.1,.4],[52,'groan',.8,.6,-.3],[58,'groan',.8,.5,.3],[66,'relay',.9,.6],[74,'chord',.16,.6],[82,'horn',.3,.3]],
  shots:[{t:0,f:(T,c,u)=>[[-420,210,1450-u*3],[-60,330,-1600]]},{t:12,low:1,f:(T,c,u)=>[[-2,7,760-u*3],[4,mix(140,330,ss(2,11,u)),-500]]},{t:24,f:(T,c,u)=>orbit(-.5+u*.012,2300,420,[0,560,0])},{t:36,low:1,f:(T,c,u)=>[[1.5,6,330+u*2],[16,320,60]]},{t:47,f:(T,c,u)=>orbit(.55+u*.012,1350,330,[c.ep[0],420,c.ep[1]])},{t:59,low:1,f:(T,c,u)=>[[c.ep[0]*.1-3,24+u,c.ep[1]+900],[c.ep[0]*.8,430,c.ep[1]]]},{t:71,f:(T,c,u)=>orbit(-.75+u*.008,2500,250,[0,430,0])}],
  sound:{hum:T=>1.0*ss(6,34,T),deep:T=>1.1*ss(8,40,T)*(1-.4*ss(70,86,T)),pull:T=>.5*ss(48,54,T)*(1-ss(68,78,T)),rumble:T=>.6*ss(49,54,T)*(1-ss(66,76,T)),quiet:0}});

// THE VISITORS BELOW. they have been under the streets longer than the streets have. they are finishing something
const WK=4;
ending('below',{icon:'M2 16h5l4-13 4 13h5M9 10h4M6 20h10',name:'The Visitors Below',family:'visitors',D:92,still:16,beats:[0,6,46,78],mech:[13,11,2],line:'They were under the streets before the streets. They are finishing something.',ask:'Where the first one comes up',actors:1,eye:6.8,moon:.62,pad:420,gone:[.6,.1],
  defs:{DUSTK:.45,RUBK:.7,GDUST:0,FLAMES:0,HEATK:0,SMOKE:0,TREEFALL:0,CARDUST:0},
  setup(c){const[ex,ez]=c.ep,cl=(x,z)=>[Math.max(-1300,Math.min(960,x)),Math.min(z,coast(x)-170)],R=c.R,W=[];for(let k=0;k<WK;k++){const a=k*PI/2+.7,r=k?250+60*k:0,s=cl(ex+Math.cos(a)*r,ez+Math.sin(a)*r),pts=[s];let th=a+1.2;for(let i=1;i<6;i++){th+=.75+.3*R();pts.push(cl(ex*.6+Math.cos(th)*(260+130*k+60*R()),ez*.6+Math.sin(th)*(240+110*k+60*R())))}
      const t0=6+k*2.6,go=t0+6,A=way_(pts,go,76-k*1.5,4),at=T=>{const p=A(T);return[p[0],p[1],p[2]]};const f=footfalls({at,legs:LEG5.map((l,i)=>({o:[Math.cos(l)*112,Math.sin(l)*112],ph:((i*2)%5)/5})),C:3.1,sw:.26,t0:go,t1:77,eps:14});W.push({at,f,t0,go,s})}
    const ev=[];for(const w of W)for(const s of w.f.all)ev.push([s.b-.1,s.x,s.z,9,11]);for(const w of W)ev.push([w.t0+1.5,w.s[0],w.s[1],62,2,0,0]);
    // the loom: tower to tower, as they pass
    const T=c.city.B.filter(b=>(b.kind==0&&b.H>88||b.kind==1)&&b.g<20&&Math.hypot(b.x-ex*.6,b.z-ez*.6)<1050).map(b=>{let t=1e9,k=0;W.forEach((w,i)=>{for(let q=w.go;q<76;q+=.5){const p=w.at(q),l=Math.hypot(p[0]-b.x,p[1]-b.z);if(l<330&&q+l/160<t){t=q+l/160;k=i}}});return{b,t,k}}).filter(x=>x.t<76).sort((a,b)=>a.t-b.t),L=[];
    T.forEach((x,i)=>{const near=T.slice(0,i).map(y=>[Math.hypot(x.b.x-y.b.x,x.b.z-y.b.z),y]).filter(q=>q[0]<430).sort((a,b)=>a[0]-b[0]).slice(0,3);near.slice(0,i%3?2:3).forEach(([l,y],n)=>L.push({a:y.b,b:x.b,t:x.t+n*.8,h:.62+.36*R(),g:.62+.36*R(),l}))});
    return{W,L,T:new Map(T.map(x=>[x.b.id,x.t])),hit:trodden(c.city,ev)}},
  fate(f,b,r,c){const t=c.d.T.get(b.id),h=c.d.hit.get(b.id);let q=INF;for(const w of c.d.W)for(const u of[w.t0,w.go+8,w.go+20,w.go+34,w.go+50]){const p=w.at(u);q=Math.min(q,u+Math.hypot(p[0]-b.x,p[1]-b.z)/45)}f.tp=Math.min(74,q)+r[0]*2;f.arr=q;
    if(h&&b.kind!=1&&(b.kind<1||b.kind==5)){f.m=h.m;f.tc=h.t;f.d=h.d;f.k=[.5,0,0,0];f.tp=Math.min(f.tp,h.t);return}
    if(t&&b.kind==0&&r[1]<.55*(.6+.4*c.S)){f.m=13;f.tc=t+1+r[2]*3;f.k=[17+9*r[3],1e6,0,0]}if(b.kind==1){f.m=0;f.tp=t||70}},
  nums(x,T,o){o.d.W.forEach((w,i)=>{const p=w.at(T);x.set([w.s[0],w.s[1],w.t0,0],i*4);x.set([p[0],p[1],ss(w.t0,w.t0+6,T),0],(i+4)*4)});x.set([ss(74,84,T),0,0,0],32)},
  shake:(T,e,c)=>c.d.W.reduce((a,w)=>a+.9*Math.exp(-Math.pow((T-w.t0-2)/2,2))*Math.exp(-Math.hypot(e[0]-w.s[0],e[2]-w.s[1])/600)+w.f.all.reduce((q,s)=>{const u=T-s.b;return u>0&&u<1?q+.35*Math.exp(-u*6)*Math.exp(-Math.hypot(e[0]-s.x,e[2]-s.z)/260):q},0),0),
  light(s,T,o){const ln=[];o.d.W.forEach((w,i)=>{const p=w.at(T),up=ss(w.t0,w.t0+6,T),y0=hill(p[0],p[1]),st=ss(w.go,w.go+3,T)*(1-ss(73,77,T)),hub=[p[0],y0+mix(-230,158,up)+5*Math.sin(T*1.4+i)*st,p[1]],B=new Float32Array(480),yq=Qt.ax([0,1,0],p[2]),q0=Qt.mul(yq,Qt.ax([1,0,0],.07*Math.sin(T*.9+i)));row3(B,0,q0,hub);row3(B,1,Qt.mul(Qt.mul(yq,Qt.ax([0,1,0],T*.13*(i%2?1:-1))),Qt.ax([0,0,1],T*.35)),hub);
      LEG5.forEach((a,k)=>{const f=w.f.foot(k,T),o2=Qt.rot(yq,[Math.cos(a),0,Math.sin(a)]),A=V.add(hub,V.mul(o2,11)),out=up<1?1-up:0,ft=[f[0]-o2[0]*70*out,hill(f[0],f[1])+f[2]*34-230*out*(1-.6*out),f[1]-o2[2]*70*out];limb(B,2+k*3,A,ft,[62,78,88],[o2[0]*.35,1,o2[2]*.35])});
      s.actors.push({mesh:'walker',bones:B,skin:1,tone:[.7+.9*up,.6,0,0]});ln.push([hub,up])});
    s.cloud=[.40,1,0,0];s.haze=1.4e-5;s.adapt=ss(20,50,T);const p=ln[0],e=ss(20,60,T);s.key=[p[0][0],p[0][1],p[0][2],210];s.keyC=[.8*p[1],1.4*p[1],1.6*p[1]];s.sun=[...V.norm([-.6,.5,.5]),.20+.55*ss(8,40,T)];
    const P=(b,h)=>[b.x,b.g+b.H*h,b.z],hum=ss(74,84,T);s.streaks=st=>{for(const l of o.d.L){const u=T-l.t;if(u<0)continue;const g=ss(0,2.2+l.l/200,u),A=P(l.a,l.h),Bq=P(l.b,l.g),sag=l.l*.06,at=v=>{const q=V.mix(A,Bq,v);q[1]-=sag*4*v*(1-v)-hum*2.2*Math.sin(v*PI*3)*Math.sin(T*5+l.t);return q};const n=6;for(let i=0;i<n;i++){const a=i/n*g,b=(i+1)/n*g,k=(.17+.22*hum+1.3*Math.exp(-u*.5))*(.75+.25*Math.sin(T*2.2-i+l.t));st(at(a),at(b),k,k,[.75+.4*hum,1.5,1.7],.62)}}
      // and what they are drawing out just now
      for(const w of ln){let c0=0;for(const l of o.d.L){const u=T-l.t;if(u>-1&&u<2.2&&c0++<5){const Q=P(l.b,l.g);if(Math.hypot(Q[0]-w[0][0],Q[2]-w[0][2])<420)st(w[0],Q,.9,.3,[1.1,1.3,2.2],.7)}}}}},
  cues(c){const l=[];c.d.W.forEach((w,i)=>{const p=Math.max(-.9,Math.min(.9,w.s[0]/800));l.push([w.t0-.6,'groan',.7,.5,p],[w.t0+1,'boom',.9,.5,p],[w.t0+1.6,'t'+(i+1),.7,.55,p]);w.f.all.forEach((s,k)=>{if(k%2==0)l.push([s.b,'step',.28,1.5+.1*i,Math.max(-.9,Math.min(.9,s.x/800))])})});c.d.L.forEach((q,i)=>{if(i%4==0)l.push([q.t+1.8,'ping',.16,.5+.5*hq(i,3),Math.max(-.9,Math.min(.9,q.b.x/900))])});l.push([76,'chord',.25,.8],[84,'chord',.18,1.2]);return l},
  shots:[{t:0,f:(T,c,u)=>[[c.ep[0]-40,230,c.ep[1]+640-u*3],[c.ep[0],mix(20,100,ss(6,11,u)),c.ep[1]]]},{t:13,f:(T,c,u)=>orbit(-.4+u*.014,900,330,[c.ep[0],80,c.ep[1]])},{t:24,low:1,f:(T,c,u)=>{const p=c.d.W[0].at(T);return[[0,9,Math.max(p[1]+430,560)],[p[0]*.5,110,p[1]]]}},{t:36,f:(T,c,u)=>{const p=c.d.W[1].at(T);return[[p[0]+260,330,p[1]+560],[p[0],120,p[1]]]}},{t:48,f:(T,c,u)=>orbit(.7+u*.014,1150,440,[c.ep[0]*.6,120,c.ep[1]*.6])},{t:61,low:1,f:(T,c,u)=>[[3,12+u,560-u*4],[20,190,40]]},{t:74,f:(T,c,u)=>orbit(-.9+u*.01,1250,360,[c.ep[0]*.5,190,c.ep[1]*.5])}],
  sound:{weave:T=>.6*ss(12,30,T)*(1-.4*ss(80,92,T)),rumble:T=>.8*ss(4,7,T)*(1-ss(18,26,T)),hum:T=>.3*ss(10,24,T),singing:T=>.30*ss(74,84,T),quiet:1}});

// LEVIATHAN. where it lives there has never been any light but its own. it has come to see about ours
const LA=2,LB=88;
ending('leviathan',{icon:'M5 13C6 7 11 4 15 4c-2 3-1 6 1 9M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0',name:'Leviathan',family:'giants',D:96,still:16,beats:[0,8,46,86],mech:[1,2,11],line:'Where it lives there has never been any light but its own.',ask:'What it comes ashore for',actors:1,eye:7.0,moon:.30,pad:420,gone:[.55,.05],water:1,
  place:ep=>[Math.max(-300,Math.min(700,ep[0])),Math.max(-500,Math.min(500,ep[1]))],
  defs:{DUSTK:.45,RUBK:.8,GDUST:0,FLAMES:0,HEATK:0,SMOKE:0,TREEFALL:0,CARDUST:0},
  setup(c){const[ex,ez]=c.ep,A=way_([[ex+760,3100],[ex+620,2450],[Math.max(330,ex+260),1750],[Math.max(320,ex+240),1000],[Math.max(330,ex+230),300],[Math.max(300,ex+100),-330],[-60,-560],[-360,-330],[-430,300],[-380,1000],[-260,1800],[-120,2500],[260,3500]],LA,LB,5),sub=T=>1-ss(5,17,T)*(1-ss(74,88,T));
    const at=T=>A(T),legs=[0,1,2,3,4,5].map(k=>({o:[(k<3?-1:1)*132,LV.hip[k%3][0]+(k%3==0?-22:k%3==2?26:0)],ph:[0,.33,.66,.5,.83,.16][k]})),f=footfalls({at,legs,C:2.5,sw:.34,t0:LA,t1:LB+2,eps:20}),ev=[];
    for(const s of f.all)if(s.z<1450){ev.push([s.b-.15,s.x,s.z,18,11]);const dx=s.x-s.x0,dz=s.z-s.z0;for(const u of[.4,.6,.8])ev.push([mix(s.a,s.b,u),mix(s.x0,s.x,ss(0,1,u)),mix(s.z0,s.z,ss(0,1,u)),15,2,dx,dz,42])}
    for(let t=LA;t<LB;t+=.3){const p=at(t),h=[-Math.sin(p[2]),-Math.cos(p[2])];if(p[1]<1700){ev.push([t,p[0]+h[0]*190,p[1]+h[1]*190,52,2,h[0],h[1],88]);const q=at(t-4.5);ev.push([t,q[0],q[1],26,2,h[1],-h[0],30])}}
    const P=[];for(let t=8;t<84;t+=1.5)P.push([t,...at(t)]);return{at,f,sub,hit:trodden(c.city,ev),P}},
  dark(x,z,c){let t=INF;for(const p of c.d.P){const l=Math.hypot(p[1]-x,p[2]-z);t=Math.min(t,p[0]+Math.max(0,l-130)/62)}return t},
  fate(f,b,r,c){const h=c.d.hit.get(b.id);f.arr=this.dark(b.x,b.z,c);f.tp=Math.min(80,f.arr)+r[0]*2.4;if(b.kind==1)f.tp=f.arr+3;if(!h||b.kind==1)return;f.m=h.m;f.tc=h.t;f.d=h.d;f.k=[.4,0,0,0];f.tp=Math.min(f.tp,h.t);f.rate=1.1;if(b.kind>1&&b.kind!=5&&b.z<1300)f.m=0},
  block(o,x,z,c){o.ar=this.dark(x,z,c);o.tp=Math.min(o.tp,o.ar+1)},
  him(T,c){const d=c.d,p=d.at(T),dy=-255*d.sub(T),v=95,gy=(x,z)=>(z<coast(x)-6?hill(x,z):-30*ss(0,300,z-coast(x))),y0=gy(p[0],p[1])*.7+dy,k=ss(LA,LA+5,T)*(1-ss(LB-4,LB+1,T)),feet=[];for(let i=0;i<6;i++){const f=d.f.foot(i,T);feet.push([f[0],gy(f[0],f[1])+dy+f[2]*52,f[1]])}
    const yaw=z=>d.at(T-z/v)[2],near=(a,b)=>turnTo(a,b,1)-a,w=i=>{const z=LV.sp[i][0],z0=LV.sp[i>3?i-1:i+1][0];return Math.max(-.5,Math.min(.5,near(yaw(z0),yaw(z))))+(i>4?.07*Math.sin(T*1.6-i*.8)*(i-3)*.5:0)};
    const roar=ss(44,45.4,T)*(1-ss(48.6,50,T))+ss(21,22,T)*(1-ss(23.6,24.4,T))*.7,br=Math.sin(T*.9),look=ss(50,53,T)*(1-ss(60,64,T));
    const L=levPose({at:[p[0],y0,p[1],p[2]],w,h:i=>4*Math.sin(T*2*PI/2.5-i*.7)*k+3*br,head:[.24*Math.sin(T*.55)-.5*look,-.10+.45*roar+.10*Math.sin(T*.8),.08*Math.sin(T*.7)],jaw:.10+.06*br+.62*roar,lamp:[.14*Math.sin(T*1.3)-.35*roar,.22*Math.sin(T*.9)],feet});L.roar=roar;L.y=y0;return L},
  light(s,T,o){const c=o.c,B=this.him(T,c),eat=ss(10,60,T),glow=.9+1.6*eat,under=B.lamp[1]<-4?.25:1;s.actors.push({mesh:'leviathan',bones:B,skin:2,tone:[(.35+.9*eat)*(1+.8*B.roar),glow,0,0]});s.key=[...B.lamp,230+130*eat];const f=(.9+.1*Math.sin(T*7))*under;s.keyC=[1.05*glow*f,.66*glow*f,.32*glow*f];s.cloud=[.42,1,120*ss(0,10,T),0];s.haze=1.2e-5;s.top=520;s.adapt=ss(20,50,T);s.sun=[...V.norm([.55,.42,.66]),.44];s.skyheat=0;s.keyS=.16;s.seen=-.12;
    // all of it, going to him
    s.streaks=st=>{for(let i=0;i<230;i++){const t0=9+hq(i,1)*70,u=T-t0,W=2.6+2*hq(i,2);if(u<0||u>W)continue;const p=c.d.at(t0),a=hq(i,3)*6.283,r=140+430*Math.sqrt(hq(i,4)),x=p[0]+Math.cos(a)*r,z=p[1]+Math.sin(a)*r-160;if(z>coast(x)-30)continue;const A=[x,hill(x,z)+6+70*hq(i,5)*hq(i,6),z],g=v=>{const q=Math.max(0,Math.min(1,v/W)),e=q*q*(1.6-.6*q),m=V.mix(A,B.lamp,e);m[1]+=70*Math.sin(PI*q)*(1-q);return m};for(let j=0;j<4;j++)st(g(u-j*.07),g(u-j*.07-.07),(1-j/4)*Math.min(1,u*3),(1-(j+1)/4)*Math.min(1,u*3),hq(i,7)<.75?[3.4,2.1,1]:[2,2.4,3.2],1.15)}}},
  nums(x,T,o){const c=o.c,p=c.d.at(T),s=c.d.sub(T),q=this.him(T,c);x.set([p[0],p[1],1-s,ss(3,8,T)*(1-ss(86,94,T))]);x.set([...q.lamp,1],4);x.set([-Math.sin(p[2]),-Math.cos(p[2]),0,0],8)},
  shake:(T,e,c)=>c.d.f.all.reduce((a,s)=>{const u=T-s.b;return u>0&&u<1.5?a+1.0*Math.exp(-u*5)*Math.exp(-Math.hypot(e[0]-s.x,e[2]-s.z)/480)*(1-c.d.sub(T)):a},0)+1.2*ss(44.6,45.4,T)*(1-ss(48,50,T)),
  cues(c){const l=c.d.f.all.filter(s=>s.b>14&&s.b<82).map((s,i)=>[s.b,'step',.5+.3*(i%3==0),.55,Math.max(-.9,Math.min(.9,s.x/1200))]);return l.concat([[4,'call',.35,.30,.4],[21.4,'call',.9,.32,.2],[44.8,'call',1.3,.24],[45,'boom',.8,.4],[66,'call',.6,.28,-.3],[90,'call',.3,.24,-.2]])},
  shots:[{t:0,f:(T,c,u)=>[[c.ep[0]+130,95,1290],[c.ep[0]+600,mix(20,90,ss(8,15,u)),2500-u*22]]},{t:15.5,f:(T,c,u)=>{const p=c.d.at(T);return[[c.ep[0]-240,190,p[1]-820],[p[0],130,p[1]-120]]}},{t:25,f:(T,c,u)=>{const p=c.d.at(T);return[[p[0]-390,330,p[1]-700],[p[0]+10,120,p[1]-110]]}},{t:33,f:(T,c,u)=>{const p=c.d.at(T);return[[p[0]+640,400,p[1]+520],[p[0],110,p[1]-60]]}},{t:43,f:(T,c,u)=>{const p=c.d.at(46);return[[p[0]-520,290,p[1]-480],[p[0]-60,190,p[1]-140]]}},{t:51,f:(T,c,u)=>{const p=c.d.at(T);return[[p[0]-560,330,p[1]+760],[p[0],120,p[1]]]}},{t:64,low:1,f:(T,c,u)=>{const p=c.d.at(T);return[[-4,12,Math.min(1180,p[1]+520)],[p[0],130,p[1]]]}},{t:73,f:(T,c,u)=>{return[[190,150,1060],[c.d.at(T)[0],60,c.d.at(T)[1]]]}},{t:88,f:(T,c,u)=>orbit(.2+u*.008,1500,260,[40,130,60])}],
  sound:{ocean:T=>.5*(1-ss(16,26,T))+.4*ss(70,80,T),breath:T=>.7*ss(10,20,T)*(1-ss(80,90,T)),deep:T=>.7*ss(4,14,T)*(1-ss(82,94,T)),rumble:T=>.6*ss(16,24,T)*(1-ss(72,82,T)),wash:T=>.7*ss(8,13,T)*(1-ss(18,25,T))+.5*ss(72,76,T)*(1-ss(82,90,T)),alarms:1}});

// THE FURIOUS STINKWEASEL. Dexter, who is old, and has somewhere to sit. he means nothing by it.
// whatever he sits on gets up again when he does. that is the one rule of this ending
const DT={on:4,here:34,sit:39,sat:41.5,up:65,off:68,gone:98},dexSit=T=>ss(DT.sit,DT.sat,T)*(1-ss(DT.up,DT.up+2.6,T));
ending('dexter',{icon:'M7 6C4 6 3 10 3 14c2 0 3-2 4-4M15 6c3 0 4 4 4 8-2 0-3-2-4-4M7 6c2-2 6-2 8 0v5c0 5-2 8-4 8s-4-3-4-8zM9 10v.5M13 10v.5M11 14v1',name:'The Furious Stinkweasel',family:'giants',D:100,still:16,beats:[0,DT.on,DT.sit,DT.gone-4],mech:[1,2,11],line:'Dexter is old, and would like to sit down.',ask:'Where he sits',actors:1,eye:5.6,moon:.42,pad:320,gone:[.3,.02],
  defs:{DUSTK:.55,RUBK:.8,SMOKE:.2,FLAMES:.2,HEATK:.35,GDUST:1,TREEFALL:0,CARDUST:0},
  // not on the tall one. somebody is still up, in there
  place:ep=>{let x=Math.max(-520,Math.min(760,ep[0]-90)),z=Math.max(-420,Math.min(760,ep[1]));const dx=x-HERO.x,dz=z-HERO.z,l=Math.hypot(dx,dz);if(l<235){const k=235/(l||1);x=HERO.x+(l?dx:1)*k;z=HERO.z+dz*k}return[x,z]},
  setup(c){const[ex,ez]=c.ep,S=DEX.S,end=[ex-10,ez+120],A=way_([[-3150,-1500],[-2300,-1290],[-1500,-900],[-720,-560],[ex-420,ez-330],[ex-60,ez-90],end],DT.on,DT.here,4),B=way_([end,[ex+40,ez+230],[ex-160,ez+480],[ex-640,ez+520],[-1300,420],[-2100,-120],[-3500,-700]],DT.off,DT.gone,4),yA=A(DT.here)[2],yB=B(DT.off)[2],yS=Math.atan2(.18,-1);
    const at=T=>{if(T<DT.off){const a=A(T);return[a[0],a[1],T<DT.here-5?a[2]:turnTo(a[2],yS,ss(DT.here-5,DT.here+1,T))]}const b=B(T);return[b[0],b[1],turnTo(yS,b[2],ss(DT.off,DT.off+5,T))]};
    const road=(p,k,t)=>k==1&&Math.abs(p[0]-ROADX)<115&&t<DT.here?[ROADX-6,p[1]]:p; // one paw, on the elevated road. of course
    const legs=DEX.legs.map((g,k)=>({ph:[.02,.27,.52,.77][k],o:t=>{const s=dexSit(t);return[g.o[0]*S*(1+(k%2?0:.35)*s),(g.o[1]-(k%2?0:.17)*s)*S]}}));
    const W=footfalls({at,legs,C:3.0,sw:.30,t0:DT.on,t1:DT.gone,eps:16,snap:road}),ev=[];
    for(const s of W.all){ev.push([s.b-.25,s.x,s.z,28,11]);const dx=s.x-s.x0,dz=s.z-s.z0;for(const u of[.3,.45,.6,.75,.9]){const e=ss(0,1,u);ev.push([mix(s.a,s.b,u),mix(s.x0,s.x,e),mix(s.z0,s.z,e),22,2,dx,dz,30+62*Math.sin(PI*Math.pow(u,.85))])}}
    for(let t=DT.on;t<DT.gone;t+=.3){const p=at(t),h=[-Math.sin(p[2]),-Math.cos(p[2])],m=t>DT.here-1&&t<DT.off+1;if(m)continue;ev.push([t,p[0]+h[0]*90,p[1]+h[1]*90,58,2,h[0],h[1],146])}
    const hit=trodden(c.city,ev.filter(e=>e[0]<DT.gone-1));return{at,W,hit,prints:W.all.filter(s=>s.z<coast(s.x)-10),seat:[ex,ez-2]}},
  fate(f,b,r,c){const h=c.d.hit.get(b.id),x=b.x-c.d.seat[0],z=b.z-c.d.seat[1],l=Math.hypot(x/1.02,z/1.12),R=118*(.85+.2*c.S)+b.W*.18;f.arr=l/200;
    if(b.kind==0&&l<R){f.m=11;f.tc=DT.sit+.2+1.1*sat(l/R)+.4*r[0];f.k=[1.3,DT.up+.4+1.5*r[1]+(b.H>125?6.5:0),2.6+r[2],0];if(b.H>125)f.tc=Math.min(f.tc,DT.here-4+r[0]*2);if(h&&h.t<f.tc&&h.t>DT.here-9)f.tc=h.t;return} // non-negotiable
    if(!h||b.kind==1)return;f.m=h.m;f.tc=h.t;f.d=h.d;f.k=[.35,0,0,0];f.rate=1.2;f.tp=h.t+r[0]*.3;if(b.kind>1&&b.kind!=5){f.m=0;f.tc=INF}},
  block(o,x,z,c){},
  // everything he is doing, at one moment
  him(T,c){const d=c.d,at=d.at(T),s=dexSit(T),S=DEX.S,k=ss(DT.on,DT.on+3,T)*(1-ss(DT.here-4,DT.here,T))+ss(DT.off,DT.off+3,T);let mx=0,mz=0,my=0,lift=0;const feet=[],toe=[];
    for(let i=0;i<4;i++){const f=d.W.foot(i,T),g=DEX.legs[i],h=(q=>q[1]<coast(q[0])-6?hill(q[0],q[1]):-6)([f[0],f[1]])+(Math.abs(f[0]-ROADX)<9&&T<DT.here+2?0:0);feet.push([f[0],h+f[2]*(i%2?.15:.11)*S,f[1]]);toe.push(f[3]?-.95*Math.sin(PI*f[3])*(1-f[3]*.7):0);const w=1-.9*Math.min(1,f[2]*1.6);mx+=f[0]*w/2.2;mz+=f[1]*w/2.2;my+=h/4;lift+=f[2]*(i==0||i==1?1:-1)}
    const ph=(T-DT.on)/3*2*PI,br=Math.sin(T*1.05)*(.6+.4*s),e=(a,b,c0,d0)=>ss(a,b,T)*(1-ss(c0,d0,T));
    // sniff at what is under him; look about; scratch; sneeze; look at whoever is watching
    const sniff=e(DT.here-1,DT.here+1,DT.here+3.2,DT.here+4.6),scr=e(46.4,47.6,52.4,53.6),pre=e(55.2,56.6,56.9,57.05),sn=Math.exp(-Math.pow((T-57.12)/.16,2)),look=e(58.5,60.5,64.2,66),peer=e(42,43.5,45,46.4),peep=e(0,.5,3.4,DT.on+1);
    const cam=[c.ep[0]+40,330,c.ep[1]+900],to=V.sub(cam,[at[0],330,at[1]]),want=turnTo(at[2],Math.atan2(-to[0],-to[2]),1)-at[2];
    const ny=.10*Math.sin(ph*.5)*k+.55*peer*Math.sin((T-42)*1.5)+look*Math.max(-1,Math.min(1,want))+.25*sniff*Math.sin(T*1.9)-.35*scr+.3*peep*Math.sin(T*1.2)+.22*s*(1-look)*Math.sin(T*.37+1),np=-.14*k+.05*Math.sin(ph*2)*k-1.0*sniff+.05*sniff*Math.sin(T*11)-.62*s*(1-.15*look)-.05+.34*pre-.36*sn+.10*scr-.10*look;
    const flick=(a,w=.09)=>Math.exp(-Math.pow((T-a)/w,2)),blink=Math.max(flick(41.9),flick(44.7),flick(54),sn*1.2,pre*.7,.95*scr*(.75+.25*Math.sin(T*3)),flick(61.2,.35),flick(63.4,.22),.32*look+.22*s,flick(DT.here+2),flick(12),flick(20),flick(28));
    if(scr>0){const q=Math.sin(T*2*PI*1.55),m=[.105+.012*q,.44+.045*q,.02-.05*q],g=DEX.legs[2],cy=Math.cos(at[2]),sy=Math.sin(at[2]),p=[at[0]+(m[0]*cy+m[2]*sy)*S,my+m[1]*S,at[1]+(-m[0]*sy+m[2]*cy)*S];feet[2]=V.mix(feet[2],p,scr);toe[2]=-1.2*scr}
    const mean=DEX.legs.reduce((q,g,i)=>{const o=typeof g.o=='function'?g.o(T):g.o;return[q[0]+o[0]/4,q[1]+o[1]/4]},[0,0]),cy=Math.cos(at[2]),sy=Math.sin(at[2]);
    let fx=0,fz=0;for(let i=0;i<4;i++){const f=d.W.foot(i,T);fx+=f[0]/4;fz+=f[1]/4}const ox=(fx-at[0])*cy-(fz-at[1])*sy;
    const o={at:[at[0],my,at[1],at[2]],drop:.012+.012*Math.cos(ph*2)*k+.292*s+.05*sniff-.004*br+.03*sn,slide:.135*s,sway:.18*ox/S+.012*Math.sin(ph)*k,pitch:.80*s-.05*sniff+.02*Math.sin(ph*2)*k,roll:.045*Math.sin(ph)*k-.10*scr,bend:[-.12*s+.03*br-.05*sn,.10*Math.sin(ph)*k,-.05*scr],neck:[ny,np,.30*look*Math.sin((T-59)*.6)+.55*scr+.05*Math.sin(ph)*k],jaw:.10*sniff*(.5+.5*Math.sin(T*9))+.5*sn+.12*pre+.06*s*(.5+.5*Math.sin(T*2.1)),tail:[.25*k-.5*s,.35*Math.sin(ph*.5)*k+.30*s*Math.sin(T*.8)*(.4+look)],feet,toe};
    const flap=.16*Math.sin(ph*2+.6)*k+.75*Math.sin((T-57.1)*17)*Math.exp(-Math.max(0,T-57.1)*2.4)*(T>57.1?1:0)+.14*Math.sin(T*2*PI*1.55)*scr+.10*Math.sin(T*.9),B=dexPose(o);B.how=[sat(blink),.05+flap,.05+flap*.85+.12*flick(43.5,.25)+.12*flick(60.7,.2),14];return B},
  light(s,T,o){const B=this.him(T,o.c);s.actors.push({mesh:'dexter',bones:B,skin:0,how:B.how});s.seat=o.c.d.at(T);s.cloud=[.30,1,0,0];s.sun=[...V.norm([.46,.50,.62]),.62];s.sunC=[.80,.86,1];s.haze=1.4e-5;s.adapt=.5;s.expK=1.12;s.top=420},
  nums(x,T,o){const l=o.c.d.prints.filter(p=>p.b<=T).slice(-46),pk=(v,y)=>Math.round(v)+.05+.9*(((y/(2*PI))%1+1)%1);l.forEach((p,i)=>{const y=o.c.d.at(p.b)[2];x[i*2]=pk(p.x,y);x[i*2+1]=Math.round(p.z)});for(let i=l.length*2;i<92;i++)x[i]=1e5},
  shake:(T,e,c)=>c.d.W.all.reduce((a,s)=>{const u=T-s.b;return u>0&&u<2?a+1.5*Math.exp(-u*4)*Math.exp(-Math.hypot(e[0]-s.x,e[2]-s.z)/620):a},0)+(T>DT.sit&&T<DT.sit+8?3*Math.exp(-3*(T-DT.sit-1.6)**2):0)+.8*Math.exp(-Math.pow((T-57.2)/.3,2)),
  cues(c){const l=c.d.W.all.filter(s=>s.b<DT.gone-1).map(s=>[s.b,'step',.35+.9*Math.exp(-Math.hypot(s.x-c.ep[0],s.z-c.ep[1])/1100),.8+.15*(s.k%2),Math.max(-.9,Math.min(.9,s.x/1500))]);
    return l.concat([[1,'sniff',.25,.8,-.5],[2.6,'sniff',.25,.85,-.5],[9,'collar',.3,1,-.5],[DT.here,'sniff',.8,.7],[DT.here+1.1,'sniff',.8,.75],[DT.here+2.2,'huff',.7,.8],[DT.sit+.3,'grumble',.6,.8],[DT.sat-1,'boom',1.4,.45],[DT.sat-.8,'t0',.8,.45],[57.1,'sneeze',1.3,.62],[57.5,'collar',.6,.8],[62.6,'huff',.9,.7],[DT.up,'grumble',.7,.75],[DT.up+.8,'groan',.3,1.6],[DT.off+2,'collar',.4,.9]],Array.from({length:8},(_,i)=>[47.6+i*.645,'scratch',.55,.7]))},
  shots:[{t:0,f:(T,c,u)=>[[-1520,150,-1010+u*2],[-2850,235,-1440]]},{t:7,f:(T,c,u)=>{const p=c.d.at(T);return[[-1010,150,-330],[p[0],200,p[1]]]}},{t:16.5,low:1,f:(T,c,u)=>{const p=c.d.at(T);return[[-745,34,mix(120,60,sat(u/9))],[p[0]+20,185,p[1]]]}},{t:24.5,f:(T,c,u)=>{const p=c.d.at(T);return[[c.ep[0]-60,350,c.ep[1]+900],[p[0],190,p[1]]]}},
    {t:36,f:(T,c,u)=>[[c.ep[0]+300-u*4,340,c.ep[1]+960],[c.ep[0]+20,mix(170,190,ss(3,6,u)),c.ep[1]+60]]},{t:46,f:(T,c,u)=>[[c.ep[0]-620+u*5,330,c.ep[1]+720],[c.ep[0],175,c.ep[1]+40]]},{t:54.5,f:(T,c,u)=>[[c.ep[0]+40,mix(322,330,ss(3,5,u)),c.ep[1]+mix(720,650,ss(3,9,u))],[c.ep[0]-4,mix(262,282,ss(3,7,u)),c.ep[1]+150]]},
    {t:64.6,f:(T,c,u)=>[[c.ep[0]-560,420,c.ep[1]-520],[c.ep[0]-10,90,c.ep[1]+20+u*6]]},{t:76.5,f:(T,c,u)=>{const p=c.d.at(T);return[[c.ep[0]+120,380,c.ep[1]+1100],[p[0]+80,150,p[1]]]}},{t:90,f:(T,c,u)=>[[c.ep[0]+320,330,c.ep[1]+980],[c.ep[0]-200-u*20,90,c.ep[1]-60]]}],
  sound:{rumble:T=>.5*ss(DT.sit,DT.sat,T)*(1-ss(DT.sat,DT.sat+4,T)),breath:T=>.45*ss(DT.here-4,DT.here,T)*(1-ss(DT.off+4,DT.off+12,T)),alarms:1}});

// THE GREEN SILENCE. not years. one night, and it does not need us gone first
ending('green',{icon:'M11 20v-8M6 12a4 4 0 0 1 1-7 4.500 4.500 0 0 1 8 0 4 4 0 0 1 1 7zM11 16l3-2',name:'The Green Silence',family:'life',D:72,still:16,beats:[0,4,40,62],mech:[15,1,8],line:'Not centuries. One night. It does not wait for anyone to leave.',ask:'Where the first root breaks the street',trees:1,eye:4.6,moon:.62,pad:420,gone:[.62,.06],
  defs:{DUSTK:.16,HEATK:0,RUBK:.5,GDUST:0,TREEFALL:0,CARCRUSH:0,FLAMES:0,SMOKE:0,KSPREAD:.12,FARPOWK:.6,FARPOW:22,RUBTINT:'vec3(.52,.60,.42)'},
  setup(c){const R=c.R,g=[];const ok=(x,z,d)=>z<coast(x)-90&&g.every(q=>Math.hypot(q.x-x,q.z-z)>d)&&Math.abs(x-riverX(z))>90;let n=0;const add=(x,z,H,t)=>g.push({x,z,H,t,r:R(),a:R()*6.283,s:R()});add(...c.ep,430,5);
    while(g.length<17&&n++<900){const x=(R()+R()-1)*1750,z=(R()+R()-1)*1400-40;if(Math.abs(x)<34)continue;if(ok(x,z,290))add(x,z,210+R()*250,7+Math.hypot(x-c.ep[0],z-c.ep[1])/62+R()*3)}return{g}},
  fate(f,b,r,c){let best=1e9,q=null;for(const g of c.d.g){const l=Math.hypot(b.x-g.x,b.z-g.z);if(l<best){best=l;q=g}}const[l]=c.rad(b);f.arr=5+l/62;f.tp=f.arr+4+r[0]*12;f.d=V2(b.x-q.x,b.z-q.z);
    if(best<34+q.H*.07){f.m=b.H<120?8:15;f.tc=q.t+1+r[2]*2;f.k=f.m==8?[4+3*r[1],26+b.H*.5+60*r[3],1e6,0]:[.16+.1*r[1],12,0,0]}else if(best<150){f.tc=q.t+3+best/22+r[2]*5;if(b.H<44&&r[1]<.5){f.m=1}else if(r[1]<.75){f.m=15;f.k=[(.05+.20*r[3])*(1-best/190),10+r[2]*10,0,0]}}else if(r[1]<.10&&b.H<60){f.m=1;f.tc=f.arr+22+r[2]*18}
    if(b.kind==1)f.m=0;if(b.kind>1){f.m=b.kind==5&&r[1]<.5?1:0;f.tc=f.arr+14+r[2]*20}},
  block(o,x,z,c){o.ar=5+Math.hypot(x-c.ep[0],z-c.ep[1])/62;o.tp=Math.min(o.tp,o.ar+14)},
  // trunks, limbs, roots, crowns: every point of them knows when it was grown
  grow(c){const o=[],push=(p,birth,off,kind,n)=>o.push(p[0],p[1],p[2],birth,off[0],off[1],off[2],kind,n[0],n[1],n[2]);const R=rng(c.seed+5);
    const tube=(P,r,t0,t1,kind,sides=9)=>{const rings=[];for(let i=0;i<P.length;i++){const d=V.norm(V.sub(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)])),a=V.norm(V.cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),b=V.cross(d,a),u=i/(P.length-1);rings.push({p:P[i],t:mix(t0,t1,u),v:Array.from({length:sides+1},(_,k)=>{const an=k/sides*2*PI,q=r(u)*(1+.13*Math.sin(an*3+i*.9)+.06*Math.sin(an*7+i*2.1)),n=V.add(V.mul(a,Math.cos(an)),V.mul(b,Math.sin(an)));return[V.mul(n,q),n]})})}
      for(let i=0;i+1<rings.length;i++)for(let k=0;k<sides;k++){const A=rings[i],B=rings[i+1];for(const[Q,j]of[[A,k],[B,k],[A,k+1],[A,k+1],[B,k],[B,k+1]])push(Q.p,Q.t,Q.v[j][0],kind,Q.v[j][1])}};
    const leaf=(p,birth,s,kind)=>{const n=V.norm([R()-.5,.55+R()*.5,R()-.5]),a=V.norm(V.cross(n,[R(),.1,R()-.5])),b=V.cross(n,a);for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])push(p,birth,V.add(V.mul(a,x*s),V.mul(b,y*s)),kind+(x*.5+.5)*.2+(y*.5+.5)*.02,n)};
    for(const g of c.d.g){const y0=hill(g.x,g.z)-6,H=g.H*(.85+.2*c.S),rad=9+H*.036,P=[],bend=[Math.cos(g.a)*H*.13,Math.sin(g.a)*H*.13];for(let i=0;i<=15;i++){const u=i/15;P.push([g.x+bend[0]*u*u+6*Math.sin(u*7+g.a),y0+H*u,g.z+bend[1]*u*u+6*Math.cos(u*6+g.a)])}
      const t0=g.t,t1=g.t+17+H*.02;tube(P,u=>rad*(1.9*Math.exp(-u*9)+1-.72*u),t0,t1,0,11);
      for(let k=0;k<9;k++){const a=g.a+k*.71+R()*.4,L=80+R()*150,Q=[];for(let i=0;i<=11;i++){const u=i/11,w=a+Math.sin(u*5+k)*.35;Q.push([g.x+Math.cos(w)*(rad*.6+L*u),hill(g.x+Math.cos(w)*L*u,g.z+Math.sin(w)*L*u)+Math.sin(u*PI*2.2+k)*7*(1-u)+15*Math.exp(-u*5)-2,g.z+Math.sin(w)*(rad*.6+L*u)])}tube(Q,u=>rad*.34*(1-u*.86),t0-1.5+R(),t0+9+R()*5,0,7)}
      for(let k=0;k<11;k++){const h=.52+.46*k/11+R()*.03,a=g.a*2+k*2.4,L=H*(.40-.22*(h-.5))*(.7+.5*R()),s=[mix(g.x,g.x+bend[0],h*h),y0+H*h,mix(g.z,g.z+bend[1],h*h)],Q=[],tb=mix(t0,t1,h);for(let i=0;i<=8;i++){const u=i/8,w=a+.5*Math.sin(u*3+k);Q.push([s[0]+Math.cos(w)*L*u,s[1]+L*.42*Math.pow(u,.7)+3*Math.sin(u*8),s[2]+Math.sin(w)*L*u])}tube(Q,u=>rad*.30*(1-.8*u)*(1.2-h*.5),tb,tb+9,0,6);
        for(let i=3;i<=8;i++)for(let m=0;m<9;m++){const q=Q[i],sp=L*.17;leaf([q[0]+(R()-.5)*sp*2.2,q[1]+(R()-.25)*sp*1.15,q[2]+(R()-.5)*sp*2.2],tb+6+i*.8+R()*5,8+R()*13,1)}
        if(R()<.55){const q=Q[8],D=[],dl=40+R()*110;for(let i=0;i<=6;i++)D.push([q[0]+3*Math.sin(i),q[1]-dl*i/6,q[2]+3*Math.cos(i*1.3)]);tube(D,()=>.8,tb+15,tb+26,0,4);leaf(D[6],tb+31+R()*6,5+R()*6,2)}
        for(let m=0;m<4;m++){const q=Q[5+(R()*4|0)];leaf([q[0]+(R()-.5)*L*.3,q[1]+L*.14*R(),q[2]+(R()-.5)*L*.3],42+R()*16,4+R()*7,2)}}
      }
    // the tall one, wound about
    for(let s=0;s<3;s++){const Q=[];for(let i=0;i<=46;i++){const u=i/46,a=u*15+s*2.094,y=u*478,r=(y<250?41:y<370?33:y<430?23:7+(1-u)*20)+2.5*Math.sin(u*37+s);Q.push([HERO.x+Math.cos(a)*r,y,HERO.z+Math.sin(a)*r])}tube(Q,u=>5.4*(1-.75*u),12,50,0,7);for(let i=4;i<46;i++)for(let m=0;m<5;m++)leaf([Q[i][0]+(R()-.5)*18,Q[i][1]+(R()-.5)*14,Q[i][2]+(R()-.5)*18],14+36*i/46+R()*6,3.5+R()*5,1);for(let i=6;i<46;i+=5)leaf(Q[i],48+R()*12,6+R()*6,2)}
    return new Float32Array(o)},
  nums(x,T){x.set([ss(44,62,T),0,0,0])},
  light(s,T,o){const k=ss(42,62,T);s.cloud=[mix(.44,.06,ss(6,40,T)),1,0,0];s.haze=1.1e-5+2.8e-5*ss(16,44,T);s.sun=[...V.norm([-.52,.62,-.36]),.085+.50*ss(20,50,T)];s.sunC=[.66,.86,.94];s.mote=[4,.25+.75*ss(12,40,T),0,0];s.moteV=[-1,1.4,0];s.moteC=[.12*k+.01,.26*k+.02,.17*k+.01];s.top=520;s.adapt=ss(18,46,T)},
  shake:T=>.25*ss(3,6,T)*(1-ss(20,34,T)),
  cues(c){return[[4.4,'crack',.5,.6],[5,'groan',.6,.8]].concat(c.d.g.slice(1).flatMap((g,i)=>[[g.t-.4,i%2?'groan':'crack',.35,.6+.3*g.r,Math.max(-.9,Math.min(.9,g.x/1100))]]),[[47,'bell',.10,1.5,.4],[54,'bell',.08,1.9,-.4],[61,'chord',.07,1.6]])},
  shots:[{t:0,low:1,f:(T,c,u)=>[[c.ep[0]*0-3,8+u*.3,c.ep[1]+330-u*3],[c.ep[0]*.7,mix(14,90,ss(3,11,u)),c.ep[1]]]},{t:12,f:(T,c,u)=>orbit(-.5+u*.016,900,mix(180,310,ss(0,14,u)),[c.ep[0]*.6,140,c.ep[1]*.6])},{t:26,f:(T,c,u)=>[[-190+u*6,mix(120,175,ss(0,11,u)),1240-u*9],[30,200,60]]},{t:38,f:(T,c,u)=>orbit(.9+u*.014,560,330,[60,mix(190,330,ss(0,12,u)),42])},{t:50,f:(T,c,u)=>orbit(-.9+u*.010,1280,300,[20,150,60])},{t:63,f:(T,c,u)=>orbit(.42+u*.006,790,390,[50,210,30])},{t:69,f:(T,c,u)=>[[260-u*3,26,1790-u*5],[60,170,0]]}],
  sound:{sap:T=>.7*ss(3,12,T)*(1-ss(46,60,T)),creak:0,leaves:T=>.34*ss(12,34,T),deep:T=>.4*ss(4,14,T)*(1-ss(44,60,T)),singing:T=>.10*ss(50,64,T),crickets:T=>.22*ss(54,68,T),quiet:1}});

// two endings in one night, chosen because the first makes the second worse, or stranger. these are not among the twenty-four
pair('quake','reservoir',16,'The Dam Remembers','The ground moves. Then the wall above the city remembers that it moved.');
pair('hills','quake',22,'Nothing Holds','First the heights let go, and then what they were resting on.');
pair('blackout','leviathan',14,'A Light on the Water','The lights go out. Something in the harbour notices that they are gone.');
pair('freeze','green',34,'The Thaw','It freezes to the bone. What comes up through the ice does not mind the cold.');
pair('mountain','lightning',20,'The Dirty Thunderstorm','The mountain makes its own weather, and the weather looks for the towers.');
pair('acid','wind',30,'Bone and Weather','The rain leaves the frames standing. The wind has a use for them.',3.1);
pair('contact','occupation',34,'What They Took Home','Nine came, and were careful. Then they told the others.');
pair('weight','dexter',50,'He Was Asleep','For forty seconds the ground lets go. Everything lands. It wakes Dexter.');

{const r={"name":["LeftHindToeBase","LeftHindFoot","LeftLeg","LeftUpLeg","RightHindToeBase","RightHindFoot","RightLeg","RightUpLeg","LeftFrontToeBase","LeftFrontFoot","LeftForeArm","LeftArm","LeftShoulder","Jaw","Head","Neck1","Neck","RightFrontToeBase","RightFrontFoot","RightForeArm","RightArm","RightShoulder","Spine3","glider_mount","Spine2","Spine1","Spine","Tail6","Tail5","Tail4","Tail3","Tail2","Tail1","Hips","Dexter_Body","Dexter_Rig"],"par":[1,2,3,33,5,6,7,33,9,10,11,12,22,14,15,16,22,18,19,20,21,22,24,24,25,26,33,28,29,30,31,32,33,35,35,-1],"L":[{"t":[0.0,0.120837,0.0],"r":[0.430975,-0.069555,-0.015406,0.899547]},{"t":[-0.0,0.131105,-0.0],"r":[0.524885,-0.020595,0.040798,0.849945]},{"t":[-0.0,0.147491,-0.0],"r":[-0.34626,0.036435,-0.113721,0.930507]},{"t":[0.097176,0.007863,0.052151],"r":[-0.106814,-0.745272,-0.648212,0.113935]},{"t":[-0.0,0.119881,-0.0],"r":[0.416171,0.058768,0.001527,0.907384]},{"t":[-0.0,0.127534,-0.0],"r":[0.519209,0.006838,-0.025804,0.85423]},{"t":[0.0,0.150072,0.0],"r":[-0.330998,-0.005775,0.077652,0.940413]},{"t":[-0.094143,-7.6e-05,0.051293],"r":[-0.06408,0.748034,0.655325,0.082991]},{"t":[-0.0,0.080244,0.0],"r":[0.226002,-0.004315,-0.042386,0.973195]},{"t":[0.0,0.114996,-0.0],"r":[0.302797,-0.01049,0.043878,0.951987]},{"t":[-0.0,0.124684,-0.0],"r":[0.166913,-0.018191,-0.016943,0.985658]},{"t":[0.0,0.089049,-0.0],"r":[-0.096315,0.017786,-0.11244,0.98882]},{"t":[0.087388,-0.013397,0.059382],"r":[-0.066903,-0.259946,-0.956732,0.112318]},{"t":[-0.0,0.079166,-0.0],"r":[-0.13198,-0.000769,-0.021357,0.991022]},{"t":[-0.0,0.055687,0.0],"r":[0.677508,0.077408,0.034367,0.730623]},{"t":[-0.0,0.040267,0.0],"r":[-0.22594,-0.023075,-0.009573,0.973821]},{"t":[0.0,0.092227,0.0],"r":[0.207944,0.011957,-0.127059,0.969779]},{"t":[-0.0,0.075098,-0.0],"r":[0.218569,0.001664,0.032126,0.975291]},{"t":[0.0,0.11283,0.0],"r":[0.311328,0.010831,-0.035015,0.949596]},{"t":[0.0,0.12531,-0.0],"r":[0.156305,0.004379,-0.024989,0.987383]},{"t":[0.0,0.091828,0.0],"r":[-0.088456,-0.010262,0.124592,0.988204]},{"t":[-0.074163,-0.009159,0.061774],"r":[-0.018813,0.274636,0.949986,0.147475]},{"t":[0.0,0.09274,0.0],"r":[-0.478504,0.007409,0.043272,0.876987]},{"t":[0.0010287370532751083,-0.08908175677061081,-0.6508641839027405],"r":[-0.007872202433645725,0.7135682702064514,-0.7005077600479126,0.00687449611723423]},{"t":[0.0,0.104171,0.0],"r":[-0.014341,-0.000841,-0.002245,0.999894]},{"t":[-0.0,0.107031,0.0],"r":[-0.022282,-0.000261,-0.006457,0.999731]},{"t":[-0.0,0.116156,0.0],"r":[-0.0392,-0.000948,0.008887,0.999191]},{"t":[-0.0,0.017303,-0.0],"r":[0.082519,-0.391907,0.409644,0.819629]},{"t":[-0.0,0.033138,0.0],"r":[-0.461923,0.094435,-0.647243,0.598987]},{"t":[0.0,0.043996,-0.0],"r":[0.164292,-0.029211,-0.086472,0.98218]},{"t":[-0.0,0.05982,0.0],"r":[0.107461,-0.066537,0.058876,0.990232]},{"t":[-0.0,0.038848,0.0],"r":[0.168932,-0.025751,-0.059493,0.983494]},{"t":[-0.007599,-0.062948,-0.009029],"r":[-0.998155,0.005291,0.009078,0.059802]},{"t":[0.004505,0.473291,0.225027],"r":[0.006649,-0.658521,0.752487,0.008311]},{"t":[0,0,0],"r":[0,0,0,1]},{"t":[0,0,0],"r":[0,0,0,1]}],"joints":[33,3,2,1,0,7,6,5,4,26,25,24,22,12,11,10,9,8,16,15,14,13,21,20,19,18,17,32,31,30,29,28,27],"ib":[-0.999774,-0.021264,-0.00094,0.0,0.003751,-0.132562,-0.991168,0.0,0.020952,-0.990947,0.132612,-0.0,-0.001986,0.285826,0.439274,1.0,0.950469,-0.310645,0.010405,-0.0,-0.310672,-0.950517,0.001075,0.0,0.009556,-0.004254,-0.999946,-0.0,0.216873,0.372208,0.226688,1.0,0.997058,-0.057739,-0.050421,-0.0,-0.076652,-0.756617,-0.64935,0.0,-0.000657,0.651304,-0.758817,-0.0,0.159941,0.05749,0.346458,1.0,0.986212,-0.16134,0.036814,-0.0,-0.162991,-0.908512,0.384761,0.0,-0.028632,-0.385456,-0.922282,0.0,0.182727,0.261186,0.22232,1.0,0.994464,-0.104499,0.011026,-0.0,-0.038649,-0.266179,0.963148,0.0,-0.097713,-0.958243,-0.268745,0.0,0.193436,0.25511,0.003768,1.0,0.977712,0.200858,-0.061118,-0.0,0.20093,-0.979593,-0.005026,0.0,-0.06088,-0.007367,-0.998118,-0.0,-0.167199,0.395388,0.237646,1.0,0.998437,0.053471,0.016262,-0.0,0.051882,-0.778576,-0.625403,0.0,-0.020779,0.62527,-0.780133,-0.0,-0.13804,0.064224,0.34847,1.0,0.994411,0.090096,-0.055047,-0.0,0.104668,-0.909651,0.40197,0.0,-0.013858,-0.405484,-0.913997,0.0,-0.14891,0.272829,0.218825,1.0,0.997995,0.063187,0.003689,-0.0,0.014569,-0.286056,0.958103,0.0,0.061595,-0.956128,-0.286403,-0.0,-0.163035,0.258404,0.009955,1.0,-0.999994,-0.00344,-1.2e-05,0.0,0.000199,-0.054539,-0.998511,0.0,0.003435,-0.998506,0.05454,-0.0,0.001566,0.134739,0.451217,1.0,-0.999866,-0.016358,7e-05,0.0,9.4e-05,-0.009996,-0.99995,0.0,0.016358,-0.999817,0.009996,-0.0,0.001574,0.007597,0.452003,1.0,-0.999782,-0.020866,0.001218,0.0,-0.001608,0.018682,-0.999824,0.0,0.02084,-0.999608,-0.018712,-0.0,0.002795,-0.109487,0.449044,1.0,-0.99743,0.070715,0.011545,-0.0,0.05408,0.848685,-0.526126,0.0,-0.047003,-0.524149,-0.850329,0.0,-0.035561,-0.485683,0.073428,1.0,0.952749,-0.302862,-0.023327,-0.0,-0.303183,-0.952861,-0.011659,0.0,-0.018696,0.018181,-0.99966,-0.0,0.206439,0.372618,-0.238549,1.0,0.996754,-0.076454,-0.025208,-0.0,-0.08002,-0.9752,-0.206354,0.0,-0.008807,0.207701,-0.978153,-0.0,0.140285,0.362728,-0.169361,1.0,0.997779,-0.053223,-0.040059,-0.0,-0.047661,-0.990514,0.12888,0.0,-0.046539,-0.126685,-0.990851,-0.0,0.1256,0.172646,-0.243815,1.0,0.987744,-0.156012,0.004613,-0.0,-0.117926,-0.7266,0.676865,0.0,-0.102247,-0.669114,-0.736093,0.0,0.11819,-0.104773,-0.231513,1.0,0.997284,-0.05792,0.045493,-0.0,-0.063419,-0.361271,0.930302,0.0,-0.037448,-0.930661,-0.363963,0.0,0.135877,-0.257856,-0.129792,1.0,-0.989553,-0.13758,0.043098,0.0,-0.112607,0.550885,-0.826949,0.0,0.090029,-0.823163,-0.560622,-0.0,0.086098,-0.491229,0.303178,1.0,-0.985064,-0.171222,0.01824,0.0,-0.157735,0.8548,-0.494405,0.0,0.069061,-0.489897,-0.869041,-0.0,0.105296,-0.607911,0.034285,1.0,-0.999249,0.03817,-0.006747,-0.0,-0.010478,-0.433594,-0.901048,0.0,-0.037318,-0.9003,0.433668,-0.0,-0.015513,-0.011499,0.672496,1.0,-0.999992,-0.003932,-0.000636,0.0,0.001344,-0.182863,-0.983137,0.0,0.003749,-0.983131,0.182867,-0.0,-0.006863,-0.26398,0.625283,1.0,0.971073,0.238773,0.001944,-0.0,0.238765,-0.97107,0.003613,0.0,0.00275,-0.003045,-0.999992,-0.0,-0.166853,0.378714,-0.23966,1.0,0.999947,-0.01008,0.001945,-0.0,-0.009589,-0.984728,-0.173835,0.0,0.003668,0.173807,-0.984773,-0.0,-0.090051,0.356785,-0.179376,1.0,0.999112,0.041739,0.005799,-0.0,0.040532,-0.989487,0.138825,0.0,0.011532,-0.138467,-0.9903,-0.0,-0.098088,0.15998,-0.242178,1.0,0.993687,0.110149,-0.021269,-0.0,0.093669,-0.710302,0.697636,0.0,0.061736,-0.695225,-0.716136,-0.0,-0.090381,-0.112299,-0.222968,1.0,0.998384,0.028781,-0.049005,-0.0,0.05598,-0.349269,0.935349,0.0,0.009804,-0.936581,-0.350315,-0.0,-0.104481,-0.258591,-0.123352,1.0,-0.997098,0.07597,0.004704,-0.0,0.023594,0.249796,0.968006,-0.0,0.072366,0.965314,-0.250863,-0.0,-0.018865,-0.399687,-0.403166,1.0,-0.999493,0.031446,0.004735,-0.0,0.021564,0.560947,0.827564,-0.0,0.023368,0.827253,-0.561343,-0.0,-0.001957,-0.548792,-0.232454,1.0,-0.972089,0.23076,0.042317,-0.0,0.198132,0.710921,0.674777,-0.0,0.125629,0.664333,-0.736803,-0.0,-0.13486,-0.631539,-0.086128,1.0,-0.992562,0.113328,-0.044432,-0.0,0.086796,0.914843,0.394357,-0.0,0.085342,0.387571,-0.917881,-0.0,-0.055156,-0.676101,0.147644,1.0,-0.326509,-0.631769,-0.703034,0.0,-0.585446,-0.448767,0.675167,0.0,-0.742054,0.632041,-0.22334,-0.0,0.667121,0.025173,-0.286662,1.0,-0.999943,0.010309,-0.002185,0.0,-0.00205,0.013502,0.999901,0.0,0.010338,0.999856,-0.013478,-0.0,0.018057,-0.434134,-0.581799,1.0]};rig({...r,ib:new Float32Array(r.ib)})}
const dexterAt=(F,T)=>{const c=F.parts.find(c=>c.E.him),t=c?T-c.t0:-1;return c&&t>=0&&t<=c.E.D?c.E.him(t,c):null};
export{dexterAt,buildCity,fates,ENDS,BY,FAMILIES,PAIRS,hill,seaY,PX,PZ,HERO,ROADX,INF};
