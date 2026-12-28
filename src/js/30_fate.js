// ---- how each building ends: settled in full at the moment of the strike ----
const ENDS=[null,
 {name:'Earthquake',D:44,still:12},{name:'The Sea',D:66,still:12},{name:'Impact',D:44,still:14},{name:'Firestorm',D:64,still:12},
 {name:'Tornado',D:68,still:9},{name:'The Ground Opens',D:56,still:11},{name:'Deep Freeze',D:66,still:11},{name:'Abandonment',D:64,still:16},{name:'Blackout',D:92,still:1e9}];
const INF=1e6;
function fates(city,e,ep,S){
  const R=rng(e*7919+Math.round(ep[0])*31+Math.round(ep[1])),fa=new Float32Array(128*128*4),fb=new Float32Array(128*128*4),bl=new Float32Array(64*64*4).fill(INF);
  const F=city.B.map(()=>null),tor={w:0};
  const rad=b=>{const x=b.x-ep[0],z=b.z-ep[1],l=Math.hypot(x,z)||1;return[l,x/l,z/l]};
  const nz=(x,z)=>{const h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};const i=Math.floor(x),j=Math.floor(z),u=ss(0,1,x-i),v=ss(0,1,z-j);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
  if(e==5){const t=(2350-ep[1])/72;tor.w=ep[0]-1250*Math.sin(t*.105+ep[0]*.001)}
  const torAt=t=>[tor.w+1250*Math.sin(t*.105+ep[0]*.001),2350-72*t];
  const path=[];for(let t=0;t<72;t+=.2)path.push(torAt(t));
  const blockT=(i,j)=>{const x=(i+.5)*PX,z=(j+.5)*PZ,d=Math.hypot(x-ep[0],z-ep[1])*(.72+.56*nz(i*.45+9,j*.45+9))+nz(i*1.7,j*1.7)*130;return 2.5+50*Math.pow(d/(3500*(.75+.25*S)),.8)};
  const seaAt=(x,z)=>9+(coast(x)+2400+(x-ep[0])**2*6e-5-z)/150;
  // the grid is cut into districts, and they go in an order of their own
  const dist=[];for(let i=-5;i<5;i++)for(let j=-5;j<4;j++){const x=(i+.2+.6*nz(i*3.1,j*7.7))*620,z=(j+.2+.6*nz(i*9.1,j*2.3))*620;dist.push({x,z,k:Math.hypot(x-ep[0],z-ep[1])*.55+nz(i*5.3,j*5.9)*1700})}
  dist.sort((a,b)=>a.k-b.k);dist.forEach((d,n)=>d.t=7+Math.pow(n/(dist.length-1),.85)*43);
  const powerOff=(x,z)=>{let m=1e18,t=0;for(const d of dist){const q=(d.x-x)**2+(d.z-z)**2;if(q<m){m=q;t=d.t}}return t};
  for(const b of city.B){
    const[l,dx,dz]=rad(b),r=[R(),R(),R(),R(),R()],an=R()*6.283,H=b.H,hero=b.kind==1;
    let tc=INF,m=0,d=[Math.cos(an),Math.sin(an)],tp=INF,tb=INF,rate=1,arr=INF;
    if(e==1){arr=l/420;tp=arr+1.5+r[0]*r[0]*15;if(r[1]>.07/S){tc=arr+2.5+Math.pow(r[2],.9)*27/Math.sqrt(S);m=H>60&&r[3]<.5?2:1}if(r[4]<.085)tb=arr+5+r[0]*18;if(hero){tc=35;m=2;d=V2(-.55,.83)}rate=.9+.3*r[4]}
    if(e==2){arr=seaAt(b.x,b.z);const A=100+60*S;tp=arr-7+r[0]*5;d=V2((r[1]-.5)*.7,-1);
      if(H<60){m=4;tc=arr+r[2]*3}else if(H<A){m=4;tc=arr+.4+r[2]*r[2]*4}else if(r[3]<.6){m=2;tc=arr+3+r[2]*17}if(hero){m=2;tc=61;d=V2(.35,-.94)}rate=.8+.3*r[4];if(b.kind>1){m=b.kind==3?2:4;tc=arr+(b.kind==3?1.5:.2)}}
    if(e==3){arr=9+l/520;tp=Math.min(arr,9+r[0]*.5);tc=arr+r[2]*.5;d=[dx,dz];const c=Math.exp(-l/(950*S+150));if(l<1250*S||H<45||r[3]<.25){m=3;rate=.16+1.35*c}else{m=2;rate=1.5+.9*r[4]}if(r[1]<.2)tb=arr+1+r[0]*7}
    if(e==4){tb=1+Math.min(44,l/(78+30*S)*(.65+.7*nz(b.x/420,b.z/420)))+r[0]*4;tp=tb-2+r[1]*3;arr=tb;if(r[3]>.1){m=H>110&&r[4]<.35?2:1;tc=tb+11+r[2]*15}if(hero){tb=30;tc=55;m=1}rate=1}
    if(e==5){const Rk=330+110*S;let best=1e9,bt=0;for(let i=Math.max(0,Math.floor((2350-b.z-950)/14.4)),i1=Math.min(path.length,Math.ceil((2350-b.z+950)/14.4));i<i1;i++){const t=i*.2,p=path[i],u=p[0]-b.x,w=p[1]-b.z,q=Math.sqrt(u*u+w*w);if(q<best){best=q;bt=t}if(q<Rk&&tc==INF)tc=t+r[2]*1.2;if(q<680&&tp==INF)tp=t+r[0]*2;if(q<650&&arr==INF)arr=t}
      if(tc<INF)m=H>100&&r[3]<.5?2:r[1]<(H>60?.7:.4)?5:1;else if(best<900&&r[3]<.75){tc=bt+r[2]*3;m=H>60?2:1}
      if(m==2){const p=torAt(tc),q=[b.x-p[0],b.z-p[1]];d=V2(-q[1]-q[0]*.5,q[0]-q[1]*.5);rate=1.3}if(tc<INF&&tb==INF&&r[4]<.03)tb=tc-2}
    if(e==6){tc=blockT(b.i,b.j);m=6;tp=tc-.4-r[0]*2.5;d=V2(-dx+(r[1]-.5)*1.4,-dz+(r[2]-.5)*1.4);arr=tc}
    if(e==7){arr=l/110;tp=arr+1+r[0]*4;if(H>38?r[3]<.86:r[3]<.45){tc=arr+13+r[2]*(58-arr-14);m=H>38?7:1}if(hero){tc=52;m=7}}
    if(e==8){tp=1+r[0]*5;arr=0;if(r[3]>.2){tc=17+Math.pow(r[2],.75)*39;m=H>70&&r[4]<.4?2:1;rate=1.2}if(hero){tc=INF;m=0}if(b.kind>1){m=b.kind==3?0:6;if(r[2]>.6)m=0;tc=24+r[2]*30}}
    if(e==9){tp=powerOff(b.x,b.z)+r[0]*.7;arr=tp}
    if(b.kind==2&&m&&e!=2&&e!=3&&e!=5)m=6;
    F[b.id]={tc,m,d,tp,tb,rate,arr};
  }
  // what falls, falls on something
  for(const b of city.B){const f=F[b.id];if(f.m!=2||b.H<90||e==8)continue;const tl=3.95/(1.55*Math.sqrt(9.8/b.H)*f.rate);
    for(const k of[.4,.7,1]){const x=b.x+f.d[0]*b.H*k,z=b.z+f.d[1]*b.H*k,li=city.byBlock.get(Math.floor(x/PX)+','+Math.floor(z/PZ));if(li)for(const c of li){if(c===b||c.kind)continue;if(Math.hypot(c.x-x,c.z-z)<28){const g=F[c.id],t=f.tc+tl*(.96-.1*k);if(t<g.tc){g.tc=t;g.m=c.H>b.H*.7?2:1;g.d=f.d;g.tp=Math.min(g.tp,t)}}}}}
  for(let j=-32;j<32;j++)for(let i=-32;i<32;i++){const o=((j+32)*64+i+32)*4,x=(i+.5)*PX,z=(j+.5)*PZ,l=Math.hypot(x-ep[0],z-ep[1]),li=city.byBlock.get(i+','+j)||[];
    let tc=INF,tp=INF,tb=INF,ar=INF;for(const b of li){if(b.kind>1)continue;const f=F[b.id];tc=Math.min(tc,f.tc);tp=tp==INF?f.tp:Math.min(tp,f.tp);tb=Math.min(tb,f.tb);ar=Math.min(ar,f.arr)}
    if(e==6){const c=x>-3000&&x<3000&&z>-2604&&z+PZ/2<coast(x)-20;tc=c?blockT(i,j):INF;tp=c?tc-1:INF;ar=c?Math.max(0,tc-1):INF}
    if(e==9){tp=powerOff(x,z);ar=tp}if(e==1){ar=l/420;tp=Math.min(tp,ar+4)}if(e==2){ar=seaAt(x,z);tp=Math.min(tp,ar)}if(e==3){ar=9+l/520;tp=Math.min(tp,ar)}if(e==7)ar=l/110;if(e==8){ar=2;tp=3}if(e==4){ar=Math.min(ar,1+l/90);tp=Math.min(tp,ar+2)}
    bl.set([tc,tp,tb,ar],o)}
  // the whole city's light, heat and noise, moment by moment
  const n=480,dt=.25,P=new Float32Array(n),Q=new Float32Array(n),N=new Float32Array(n);let P0=0;
  for(const b of city.B){if(b.kind>1)continue;const f=F[b.id],w=(.25+Math.min(b.H,260)*.011)*b.W/30,off=Math.min(f.tp,f.tc),v=Math.min(3,b.H*b.W*b.W/6e4+.25);P0+=w;
    const io=Math.min(n,Math.max(0,Math.ceil(off/dt)));for(let i=0;i<io;i++)P[i]+=w;
    if(f.tb<INF&&e!=8)for(let i=Math.max(0,f.tb/dt|0);i<n;i++){const a=i*dt-f.tb;Q[i]+=ss(0,7,a)*(1-ss(24,60,a))*(.35+.5*Math.min(v,1.6))}
    if(f.m&&f.tc<110){const i=Math.max(0,f.tc/dt|0);for(let k=0;k<24&&i+k<n;k++)N[i+k]+=v*Math.exp(-k/9)}}
  const mN=Math.max(1e-3,...N);for(let i=0;i<n;i++){P[i]/=P0;Q[i]/=city.B.length*.55;N[i]/=mN}
  const at=(a,t)=>{t=Math.max(0,t/dt);const i=Math.min(n-2,t|0),f=Math.min(1,t-i);return mix(a[i],a[i+1],f)};
  F.forEach((f,i)=>{fa.set([f.tc,f.m,f.d[0],f.d[1]],i*4);fb.set([f.tp,f.tb,f.rate,f.arr],i*4)});
  return{e,ep,S,fa,fb,bl,F,tor,torAt,dist,P:t=>at(P,t),Q:t=>at(Q,t),N:t=>at(N,t),D:ENDS[e].D};
}
function V2(x,y){const l=Math.hypot(x,y)||1;return[x/l,y/l]}
