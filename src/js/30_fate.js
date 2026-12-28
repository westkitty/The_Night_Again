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
