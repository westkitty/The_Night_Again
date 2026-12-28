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
