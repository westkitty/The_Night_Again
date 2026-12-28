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
