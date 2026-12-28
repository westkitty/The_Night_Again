// THE GROUND OPENS. one street, then the next
ending('sink',{icon:'M2 6h5l1 5 2 7M20 6h-5l-1 5-2 7M7 6l1-3M15 6l-1-3',name:'The Ground Opens',family:'earth',D:58,still:11,beats:[0,3,28,48],mech:[6],line:'One street is missing. Then the one beside it.',ask:'Which street goes first',gone:[.95,.35],moon:.24,eye:6,
  defs:{CARPET:0,DUSTK:.45,RUBK:0,CARCRUSH:0,GDUST:1},
  setup(c){const t=(i,j)=>{const x=(i+.5)*PX,z=(j+.5)*PZ,d=Math.hypot(x-c.ep[0],z-c.ep[1])*(.72+.56*vnoise(i*.45+9,j*.45+9))+vnoise(i*1.7,j*1.7)*130;return 2.5+50*Math.pow(d/(3500*(.75+.25*c.S)),.8)};return{t}},
  fate(f,b,r,c){const[l,dx,dz]=c.rad(b);f.tc=c.d.t(b.i,b.j);f.m=6;f.tp=f.tc-.4-r[0]*2.5;f.d=V2(-dx+(r[1]-.5)*1.4,-dz+(r[2]-.5)*1.4);f.arr=f.tc},
  block(o,x,z,c){const k=x>-3000&&x<3000&&z>-2604&&z+PZ/2<coast(x)-20;o.tc=k?c.d.t(o.i,o.j):INF;o.tp=k?o.tc-1:INF;o.ar=k?Math.max(0,o.tc-1):INF},
  light(s,T,o){const ep=o.c.ep,k=ss(10,34,T)*(1-.45*ss(50,68,T));s.top=520;s.key=[ep[0],-620,ep[1],820];s.keyC=[4.2*k,1.25*k,.26*k];s.mote=[4,.3,0,0]},
  shots:[{t:0,low:1,f:(T,c,u)=>orbit(-.2+u*.02,420+u*22,260+u*9,[c.ep[0],0,c.ep[1]])},{t:14,f:(T,c,u)=>orbit(-.4+u*.018,mix(760,1500,ss(0,26,u)),mix(360,760,ss(0,26,u)),[c.ep[0]*.7,-60,c.ep[1]*.7])},{t:33,f:(T,c,u)=>[[-1250+u*8,300,900],[260,-190,-120]]},{t:47,f:(T,c,u)=>orbit(1.9+u*.01,1500,760,[c.ep[0],-260,c.ep[1]])}],
  shake:T=>.35*ss(1,4,T)*(1-ss(46,58,T)),
  sound:{rumble:T=>1.15*ss(1,4,T)*(1-ss(46,58,T)),creak:T=>.4*ss(0,4,T)*(1-ss(40,54,T)),deep:T=>.6*ss(12,34,T)*(1-ss(60,72,T))}});
