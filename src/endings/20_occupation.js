// OCCUPATION. it comes over the mountains without hurrying, and does not leave
const SHZ=T=>mix(-9200,-260,1-Math.pow(1-sat(T/44),1.7)),SHY=T=>mix(1500,1080,ss(6,44,T)),lipT=z=>{let a=0,b=44;if(SHZ(44)+1250<z)return 44;while(b-a>.05){const m=(a+b)/2;if(SHZ(m)+1250>z)b=m;else a=m}return b};
ending('occupation',{icon:'M2 9c4-6 14-6 18 0M5 11.500c3-4 9-4 12 0M8 14c2-2 4-2 6 0M11 14v6',name:'Occupation',family:'visitors',D:88,still:18,beats:[0,14,50,76],mech:[8,1],line:'It comes over the mountains without hurrying, and it does not leave.',ask:'Where it opens',actors:1,eye:6.6,moon:.34,pad:900,gone:[-1,-2],
  place:ep=>[Math.max(-420,Math.min(420,ep[0])),Math.max(-520,Math.min(420,ep[1]))],
  defs:{DUSTK:.35,RUBK:.2,GDUST:0,CARCRUSH:0,CARPET:0,KEEPS:0,FLAMES:0,HEATK:0,SMOKE:0,TREEFALL:0,HOLD:2,KSPREAD:.55},
  fate(f,b,r,c){const[l]=c.rad(b),R=430*(.7+.35*c.S),t=lipT(b.z)+Math.abs(b.x)/900;f.arr=t;f.tp=t+r[0]*2.2+(r[1]<.05?14:0);if(b.kind==1){f.tp=66+r[0];return}
    if(b.kind<2&&l<R&&b.g<20){f.m=8;f.tc=50+l/R*15+r[2]*4;f.k=[34+22*r[3],1010-b.H*.5,1e6,0];f.d=V2(c.ep[0]-b.x,c.ep[1]-b.z);f.k[3]=l*.55}},
  block(o,x,z,c){o.ar=lipT(z);o.tp=Math.min(o.tp,o.ar+1)},
  nums(x,T,o){const k=ss(46,50,T);x.set([0,SHY(T),SHZ(T),k,o.c.ep[0],o.c.ep[1],430*(.7+.35*o.c.S),ss(10,40,T)])},
  shake:T=>.20*ss(12,30,T)*(1-ss(44,52,T))+.45*ss(49,52,T)*(1-ss(68,78,T)),
  light(s,T,o){const y=SHY(T),z=SHZ(T),B=new Float32Array(480),p=[0,y,z],t=.035*Math.sin(T*.11);row3(B,0,Qt.ax([1,0,0],t),p);row3(B,1,Qt.mul(Qt.ax([1,0,.3],t*1.6),Qt.ax([0,1,0],T*.021)),p);row3(B,2,Qt.mul(Qt.ax([.5,0,1],-t*2),Qt.ax([0,1,0],-T*.045)),p);
    const on=ss(4,30,T),op=ss(46,50,T);s.actors.push({mesh:'ship',bones:B,skin:1,tone:[.25+.75*on+.5*op,.12,0,0]});const cv=ss(14,40,T);s.cloud=[mix(.40,.16,ss(0,20,T)),1,0,0];s.sun=[...V.norm([-.55,.42,.72]),.30*(1-.8*cv)];s.haze=1.3e-5+1.2e-5*cv;s.top=1050;s.adapt=ss(30,60,T);s.expK=1.1;
    s.key=[o.c.ep[0],760,o.c.ep[1],620];const k=(.16*cv+.75*op);s.keyC=[.72*k,.95*k,1.15*k];s.mote=[4,.7*op*(1-ss(74,84,T)),0,0];s.moteV=[0,22,0];s.moteC=[.10,.16,.18]},
  cues:()=>[[8,'horn',.35,.42],[17,'horn',.6,.36],[27,'horn',.85,.30],[36,'groan',.7,.4],[44,'chord',.22,.4],[49.4,'boom',1.1,.4],[52,'groan',.8,.6,-.3],[58,'groan',.8,.5,.3],[66,'relay',.9,.6],[74,'chord',.16,.6],[82,'horn',.3,.3]],
  shots:[{t:0,f:(T,c,u)=>[[-420,210,1450-u*3],[-60,330,-1600]]},{t:12,low:1,f:(T,c,u)=>[[-2,7,760-u*3],[4,mix(140,330,ss(2,11,u)),-500]]},{t:24,f:(T,c,u)=>orbit(-.5+u*.012,2300,420,[0,560,0])},{t:36,low:1,f:(T,c,u)=>[[1.5,6,330+u*2],[16,320,60]]},{t:47,f:(T,c,u)=>orbit(.55+u*.012,1350,330,[c.ep[0],420,c.ep[1]])},{t:59,low:1,f:(T,c,u)=>[[c.ep[0]*.1-3,24+u,c.ep[1]+900],[c.ep[0]*.8,430,c.ep[1]]]},{t:71,f:(T,c,u)=>orbit(-.75+u*.008,2500,250,[0,430,0])}],
  sound:{hum:T=>1.0*ss(6,34,T),deep:T=>1.1*ss(8,40,T)*(1-.4*ss(70,86,T)),pull:T=>.5*ss(48,54,T)*(1-ss(68,78,T)),rumble:T=>.6*ss(49,54,T)*(1-ss(66,76,T)),quiet:0}});
