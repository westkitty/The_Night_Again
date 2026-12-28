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
