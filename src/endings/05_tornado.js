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
