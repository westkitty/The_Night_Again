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
