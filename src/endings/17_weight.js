// THE WEIGHT OF NOTHING. for forty seconds the ground lets go
const UP=46.5;
ending('weight',{icon:'M4 14h5v5H4zM12 10h5v5h-5zM5 5h4v4H5zM14.5 7V2M12.500 4l2-2 2 2',name:'The Weight of Nothing',family:'space',D:66,beats:[0,5,38,UP],mech:[8,1],line:'For forty seconds, the ground lets go.',ask:'Where the ground lets go first',eye:6.4,moon:.75,pad:900,gone:[-1,-2],
  defs:{DUSTK:.6,RUBK:.9,GDUST:1,CARCRUSH:0,CARPET:1,KEEPS:0,FLAMES:.15,TREEFALL:0,KSPREAD:.75,SMOKE:.3},
  fate(f,b,r,c){const[l]=c.rad(b);const a=5+l/118;f.arr=a;f.tp=l<2300*c.S?UP+2.6+r[0]*3.5:INF;if(b.g>30&&l>1700)return;const p=(b.H<40?.80:.62)*(l<1500*c.S?1:ss(2600*c.S,1300*c.S,l));
    if(r[1]<p&&a<40){f.m=8;f.tc=a+r[2]*7;f.k=[(7+19*r[3])*(b.H>90?.55:1),(110+520*r[4]*r[4]+(b.H<40?130:0))*(1-.35*l/2600),UP+.9*r[0],(r[2]-.5)*90]}if(b.kind==1){f.m=8;f.tc=17;f.k=[4.2,150,UP+.4,0]}if(b.kind>1){f.m=b.kind==3||b.kind==4||b.mark=='bank'?0:8;if(b.kind==2&&b.z>1500)f.m=0}},
  block(o,x,z,c){const l=Math.hypot(x-c.ep[0],z-c.ep[1]);o.ar=5+l/118;o.tc=l<2200*c.S?UP+3:INF;o.tp=Math.min(o.tp,l<2300*c.S?UP+3:INF)},
  nums(x,T){const up=T<UP?ss(6,30,T):Math.max(0,1-Math.pow((T-UP)/2.6,2));x.set([up,T<UP?0:1,Math.max(0,T-UP),0])},
  shake:T=>.22*ss(4,8,T)*(1-ss(12,20,T))+2.4*Math.exp(-Math.pow((T-UP-4.2)/2.6,2)),
  light(s,T){s.cloud=[mix(.42,.10,ss(6,26,T)),1,0,.0];s.mote=[4,ss(6,16,T),0,0];s.moteV=T<UP?[-1,7+9*ss(8,26,T),0]:[-1,-14*ss(UP,UP+3,T)*(1-ss(58,70,T)),0];s.moteC=[.02,.02,.024];s.sun=[...V.norm([-.62,.46,.32]),.085+.75*ss(8,30,T)];s.top=900;s.expK=1.05;s.haze=1.2e-5+2e-5*ss(UP+3,UP+8,T)},
  cues:()=>[[4.6,'groan',.5,1.5],[7,'snap',.4,1.2,-.3],[9.5,'groan',.5,.9,.3],[14,'snap',.35,.8,.5],[17.2,'groan',.9,.55],[22,'bell',.14,.7,-.5],[29,'bell',.12,.84,.5],[UP,'chord',.12,1.4],[UP+3.6,'boom',1.4,.4],[UP+4.3,'t0',1.1,.35,-.3],[UP+5,'t3',1.1,.34,.3],[UP+6.2,'boom',1.1,.36],[UP+8,'t1',.7,.4]],
  shots:[{t:0,low:1,f:(T,c,u)=>[[-3,3.4+u*.25,470-u*2],[16,34+u*2,150]]},{t:12.5,f:(T,c,u)=>orbit(-.4+u*.014,880,mix(170,250,ss(0,14,u)),[c.ep[0]*.5,190,c.ep[1]*.5])},{t:26,low:1,f:(T,c,u)=>[[2,7,560-u*3],[30,260+u*3,150]]},{t:36,f:(T,c,u)=>orbit(.8+u*.02,1250,330,[60,230,40])},{t:51.8,f:(T,c,u)=>orbit(1.3+u*.012,1180,300,[60,70,40])}],
  sound:{quiet:0,deep:T=>.9*ss(3,9,T)*(1-ss(UP-1,UP,T)),hush:T=>.2*ss(8,20,T)*(1-ss(UP-.5,UP+.5,T)),singing:T=>.16*ss(14,30,T)*(1-ss(UP-.4,UP,T)),wind:T=>.6*Math.exp(-Math.pow((T-UP-2.4)/1.7,2)),rumble:T=>1.2*ss(UP+3,UP+4,T)*(1-ss(56,68,T))}});
