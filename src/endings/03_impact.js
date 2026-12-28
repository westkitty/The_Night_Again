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
