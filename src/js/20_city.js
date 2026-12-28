// ---- the city: laid out once, the same every night ----
const PX=120,PZ=84,HERO={x:60,z:42,H:520,cell:[0,78],at:[2.3,306,22]};
const hw=k=>k==0?22:Math.abs(k)%6==0?15:10,hz=k=>Math.abs(k)%7==0?13:8;
const FACE={px:1,nx:2,pz:4,nz:8,py:16,ny:32};
function buildCity(){
  const R=rng(20261228),B=[],C=[],byBlock=new Map(),roof=new Float32Array(4096);
  const chunk=(b,x,y,z,hx,hy,hz_,style,mask)=>C.push(b.x,b.z,b.id,b.H,x,y,z,0,hx,hy,hz_,C.length*.013+R()*9,style,mask,b.hue,0);
  const add=(x,z,H,W,kind=0,wx=W/2,wz=W/2)=>{const b={x,z,H,W,wx,wz,id:B.length,hue:R(),kind,r:[R(),R(),R(),R(),R()]};B.push(b);const i=Math.floor(x/PX),j=Math.floor(z/PZ),k=i+','+j;b.i=i;b.j=j;
    if(!byBlock.has(k))byBlock.set(k,[]);byBlock.get(k).push(b);const q=(j+32)*64+i+32;if(q>=0&&q<4096&&kind!=2)roof[q]=Math.max(roof[q],H);return b};
  // a storey block, cut into the pieces it will one day come apart into
  const tier=(b,y0,y1,cx,cz,wx,wz,nx,nz,step,style,top=true)=>{const n=Math.max(1,Math.round((y1-y0)/step));
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)for(let k=0;k<n;k++){const hx=wx/nx,hz_=wz/nz,hy=(y1-y0)/n/2;let m=0;
      if(i==nx-1)m|=1;if(i==0)m|=2;if(j==nz-1)m|=4;if(j==0)m|=8;if(k==n-1&&top)m|=16;
      chunk(b,cx-wx+hx*(2*i+1),y0+hy*(2*k+1),cz-wz+hz_*(2*j+1),hx,hy,hz_,style,m)}};
  const clutter=(b,y,wx,wz)=>{const n=b.H>40?3:b.H>16?1:0;for(let i=0;i<n;i++){const hx=1.2+R()*wx*.26,hz_=1.2+R()*wz*.26,hy=1+R()*2.4;chunk(b,(R()-.5)*(wx*2-hx*2)*.8,y+hy,(R()-.5)*(wz*2-hz_*2)*.8,hx,hy,hz_,8,31)}};
  for(let j=-31;j<17;j++)for(let i=-25;i<25;i++){
    const x0=i*PX+hw(i),x1=(i+1)*PX-hw(i+1),z0=j*PZ+hz(j),z1=(j+1)*PZ-hz(j+1),cx=(x0+x1)/2,cz=(z0+z1)/2;
    if(z1>Math.min(coast(x0),coast(x1))-26)continue;
    if(i>=-5&&i<-1&&j>=-11&&j<-4)continue; // the park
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
      const X=x0+3+lx*(a+.5),Z=z0+3+lz*(c+.5);let wx=lx/2-1.5-R()*3,wz=lz/2-1.5-R()*3;
      let H=8+15*R()+Math.pow(d,1.25)*(36+285*Math.pow(R(),1.75));if(X>-70&&X<200&&Z>42)H=Math.min(H,150);H=Math.min(H,335);
      const s=R(),style=H>90?(s<.40?0:s<.54?3:s<.70?1:s<.90?5:6):H>30?(s<.24?1:s<.56?2:s<.68?0:s<.76?3:s<.88?5:6):(s<.68?2:1);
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
        if(R()<.35){const s=R()<.5?1:-1,m=H*(.45+.35*R());tier(b,0,H,s*wx*.32,0,wx*.68,wz,wx>wz?2:1,2,15,style);tier(b,0,m,-s*wx*.69,0,wx*.31,wz*.9,1,2,15,style);clutter(b,H,wx*.6,wz)}
        else{tier(b,0,H,0,0,wx,wz,2,2,17,style);if(style)chunk(b,0,H+.35,0,wx+.4,.55,wz+.4,12,63);clutter(b,H,wx,wz)}
        if(style==2||style==1){const tx=(R()-.5)*wx,tz_=(R()-.5)*wz;chunk(b,tx,H+3.4,tz_,1.5,1.9,1.5,11,63);chunk(b,tx,H+1,tz_,.9,1,.9,8,63)}}
      else{tier(b,0,H,0,0,wx,wz,wx>=wz?2:1,wx>=wz?1:2,H>17?H/2:30,style);chunk(b,0,H+.25,0,wx+.35,.42,wz+.35,12,63);clutter(b,H,wx,wz);if(style==2&&H>15&&R()<.3)chunk(b,(R()-.5)*wx,H+2.6,(R()-.5)*wz,1.3,1.7,1.3,11,63)}
    }}
  // the bridge, along the line of the seventh avenue
  const bx=720,bz0=1330,bz1=3930,dy=46,tz=[1930,3230],th=205,lampsB=[];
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
  let cars=0;while(cars<6200){const ax=R()<.55?0:1,near=R()<.6?.45:1;const k=ax?Math.round((R()*2-1)*22*near):Math.round((R()*2-1)*23*near);const w=ax?hz(k):hw(k),dir=R()<.5?1:-1,lane=R()<.5?.28:.66;
    const off=dir*(ax?1:-1)*(w-4)*lane,v=9+(Math.abs(k*7+(lane>.5?3:1)+dir)%5)*1.7;pt(0,0,0,3,v,R()*6000,k*(ax?PZ:PX)+off,ax?dir*2:dir);cars++}
  // parked, both sides, nose to tail
  const K=[];for(let k=-22;k<=22;k++)for(let z=-2500;z<1360;z+=6.6){const w=hw(k)-5.1;for(const s of[-1,1]){const x=k*PX+s*w,q=((z/PZ)%1+1)%1;if(R()<.66&&q>.17&&q<.83&&z<coast(x)-20)K.push(x,0,z,4,0,s,R()*997,0)}}
  // trees: the park's own, and the ones that are waiting
  const T=[];while(T.length<2600*4){const x=-600+R()*480,z=-924+R()*588;T.push(x,z,0,9+R()*11)}
  let n=0;while(n<26000){const c=R()<.62,x=c?(R()+R()-1)*1700:(R()*2-1)*2900,z=c?(R()+R()-1)*1500+60:mix(-2500,1380,R());if(z<coast(x)-8){T.push(x,z,1,11+R()*R()*24);n++}}
  // sorted into neighbourhoods, so whatever is out of sight can be passed over
  const n16=C.length/16,cs=600,key=i=>(Math.floor(C[i*16+1]/cs)+40)*100+Math.floor(C[i*16]/cs)+40,ord=Array.from({length:n16},(_,i)=>i).map(i=>[key(i),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),S=new Float32Array(C.length),cells=[];
  ord.forEach(([k,i],n)=>{for(let q=0;q<16;q++)S[n*16+q]=C[i*16+q];let c=cells[cells.length-1];if(!c||c.k!=k){c={k,o:n,n:0,x0:1e9,x1:-1e9,z0:1e9,z1:-1e9,h:0,t0:0,ids:new Set()};cells.push(c)}c.n++;c.ids.add(C[i*16+2]);const x=C[i*16]+C[i*16+4],z=C[i*16+1]+C[i*16+6];c.x0=Math.min(c.x0,x-30);c.x1=Math.max(c.x1,x+30);c.z0=Math.min(c.z0,z-30);c.z1=Math.max(c.z1,z+30);c.h=Math.max(c.h,C[i*16+5]+C[i*16+9])});
  return{B,C:S,cells,K:new Float32Array(K),P:new Float32Array(P),T:new Float32Array(T),byBlock,roof};
}
