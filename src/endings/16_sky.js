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
