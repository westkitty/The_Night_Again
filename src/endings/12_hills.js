// THE HILLS COME DOWN. it rains; then the heights remember that they are only leaning there
const LANES=[[60,430,7.5],[-760,520,15],[-1720,640,24]]; // middle, half width, when; the visitor's touch decides which goes first
ending('hills',{icon:'M2 4c7 0 6 6 10 8s8 2 8 7M2 10c5 0 4 6 9 9M14 5h4v4h-4z',name:'The Hills Come Down',family:'earth',D:62,beats:[0,7,32,52],mech:[1,2,4,9],line:'It rains. Then the heights remember they were only leaning.',ask:'Which slope goes first',eye:5.4,moon:.34,pad:900,
  place:ep=>[-1500,Math.max(-2100,Math.min(560,ep[1]))],
  defs:{DUSTK:.12,RUBK:.5,GDUST:0,CARDUST:0,FLAMES:.08,SMOKE:.3,RUBTINT:'vec3(.62,.50,.38)',DEBRISK:.6,CARCRUSH:1},
  setup(c){const l=LANES.map(a=>[...a]).sort((a,b)=>Math.abs(a[0]-c.ep[1])-Math.abs(b[0]-c.ep[1]));const t=[7.5,16,25.5];return{l:l.map((a,i)=>[a[0],a[1],t[i]])}},
  fate(f,b,r,c){f.tp=INF;for(const[z0,w,t]of c.d.l){const v=(b.z-z0)/w;if(Math.abs(v)>1.05||b.x>-640||b.kind==4)continue;const edge=1-v*v,run=-1300-(b.x),up=b.x<-1420; // riding down, or in the way
      if(up){f.m=9;f.tc=t+Math.max(0,(-1400-b.x)/160)*.55+r[0]*1.1+(1-edge)*1.6;f.d=V2(1,(r[1]-.5)*.24-v*.12);f.k=[(380+470*edge*(.5+.5*c.S))*(.75+.4*r[2])*(b.g>20?1:.55),.10+.05*r[3],(r[4]-.42)*1.1,0];f.arr=f.tc}
      else{const reach=-1420+720*edge*(.65+.35*c.S);if(b.x<reach){f.arr=t+3+(b.x+1420)/80;f.tc=f.arr+r[2]*1.2;f.d=[1,0];f.m=b.H>70&&r[3]<.6?2:9;f.k=[60+170*edge*r[1],.13,(r[4]-.4)*1.3,0];if(b.kind==5){f.m=0;f.tc=INF}}else if(b.x<reach+70&&r[3]<.5){f.arr=t+18;f.tc=f.arr+r[2]*6;f.m=2;f.d=[1,0]}}
      f.tp=Math.min(f.tp,f.arr+r[0]*2-1.5)}
    if(f.tp==INF&&b.x<-900)f.tp=22+r[0]*16;if(f.tp==INF&&r[0]<.25)f.tp=26+r[1]*20;},
  block(o,x,z,c){o.ar=o.tc=INF;for(const[z0,w,t]of c.d.l){const v=(z-z0)/w;if(Math.abs(v)<1&&x<-1420+720*(1-v*v)){o.ar=x<-1420?t+(-1400-x)/300:t+3+(x+1420)/80;o.tc=o.ar;o.tp=Math.min(o.tp,o.ar)}}},
  nums(x,T,o){o.d.l.forEach(([z,w,t],i)=>x.set([z,w,t,0],i*4));x.set([ss(0,5,T)*(1-ss(42,52,T)),0,0,0],12)},
  light(s,T){s.cloud=[mix(.55,.95,ss(0,6,T))-.85*ss(40,54,T),1,260*(1-ss(40,54,T)),0];s.haze=2.6e-5*(1-.6*ss(40,52,T));s.top=560;const d=ss(8,40,T);s.day=.20*d;s.ownSun=1;s.sun=[...V.norm([.80,.20,.42]),.085+1.05*ss(26,54,T)];s.sunC=[1,mix(.79,.72,d),mix(.9,.52,d)];s.expK=1.2},
  shake:(T,e,c)=>c.d.l.reduce((a,[z,w,t])=>a+.8*ss(0,2,T-t)*Math.exp(-Math.max(0,T-t-3)/7)*Math.exp(-Math.hypot(e[0]+1700,e[2]-z)/1500),0),
  cues:c=>c.d.l.flatMap(([z,w,t])=>[[t-2.4,'groan',.6,.7,-.5],[t-.4,'crack',.5,.5,-.4],[t+.4,'boom',1.1,.45,-.3],[t+5,'t0',.8,.42,-.3],[t+8,'t3',.8,.36,-.1]]),
  shots:[{t:0,f:(T,c,u)=>[[-1010+u*3,74,c.d.l[0][0]+470],[-2300,100,c.d.l[0][0]-240]]},{t:11,f:(T,c,u)=>[[-1150,mix(118,150,ss(0,8,u)),c.d.l[0][0]-560],[-1900,40,c.d.l[0][0]+40]]},{t:20,f:(T,c,u)=>[[-900,150,c.d.l[1][0]+640-u*6],[-1900,70,c.d.l[1][0]-60]]},{t:31,low:1,f:(T,c,u)=>[[-742+u*2,24,c.d.l[2][0]+230],[-1500,60,c.d.l[2][0]-60]]},{t:43,f:(T,c,u)=>[[-420,560+u*3,900-u*8],[-1800,20,-650]]}],
  sound:{rain:T=>.42*ss(0,4,T)*(1-ss(40,52,T)),rumble:(T,o)=>o.d.l.reduce((a,[z,w,t])=>a+1.6*ss(-1,2,T-t)*Math.exp(-Math.max(0,T-t-4)/5),0),wash:(T,o)=>o.d.l.reduce((a,[z,w,t])=>a+.5*ss(1,5,T-t)*Math.exp(-Math.max(0,T-t-8)/6),0),alarms:1}});
