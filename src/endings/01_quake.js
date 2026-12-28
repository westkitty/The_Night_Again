// EARTHQUAKE. three fronts cross the city: the great one, and two that come back for what it left
const QV=420,AFTER=[[23,.45,900,-700],[33,.30,-900,500]];
ending('quake',{icon:'M2 11h4l2-5 3 10 3-8 2 3h4',name:'Earthquake',family:'earth',D:46,beats:[0,2,18,36],mech:[1,2,6,15],line:'The street lifts like cloth, and the towers follow it.',ask:'Where it begins',
  defs:{GLASSBLOW:1,CARDUST:1,SMOKE:1},eye:5.6,shake:(T,eye)=>ss(1,3,T)*(1-ss(16,24,T))*.8+AFTER.reduce((a,[t,k,x,z])=>a+k*Math.exp(-Math.pow((T-t-Math.hypot(eye[0]-x,eye[2]-z)/QV-1)/1.6,2)),0),
  fate(f,b,r,c){const[l,dx,dz]=c.rad(b),S=c.S;f.arr=l/QV;f.tp=f.arr+1.5+r[0]*r[0]*15;const soft=c.nz(b.x/520+4,b.z/520); // soft ground gives way first
    if(r[1]>.10/S&&r[1]<.74+.2*soft){f.tc=f.arr+2.5+Math.pow(r[2],.9)*22/Math.sqrt(S);f.m=b.H>60&&r[3]<.5?2:1;for(const[t,k,x,z]of AFTER)if(r[4]>.62&&r[4]<.62+k*.6)f.tc=Math.max(f.tc,t+Math.hypot(b.x-x,b.z-z)/QV+.6+r[0]*2)}
    else if(b.kind==0&&r[1]>=.74){f.m=15;f.tc=f.arr+1+r[2]*3;f.k=[.05+.17*r[0],2.5+r[2]*4,1+soft*6,0]} // the ground under one side of it goes to water
    if(r[4]<.075)f.tb=f.arr+5+r[0]*18;if(b.kind==1){f.tc=36;f.m=2;f.d=V2(-.55,.83)}if(b.kind==3){f.m=2;f.tc=f.arr+9;f.d=[1,0]}if(b.kind==2){f.tc+=r[0]*6}f.rate=.9+.3*r[4]},
  block(o,x,z,c){o.ar=Math.hypot(x-c.ep[0],z-c.ep[1])/QV;o.tp=Math.min(o.tp,o.ar+4)},
  nums(x,T){AFTER.forEach(([t,k,a,b],i)=>x.set([a,b,t,k],i*4))},
  light(s,T){s.mote=[4,.3,0,0];s.top=700},
  shots:[{t:0,low:1,f:(T,c,u)=>[[4,5+u*.4,430-u*4],[-4,46,-300]]},{t:7.5,f:(T,c,u)=>orbit(-.55+u*.02,980-u*4,230,[c.ep[0],50,c.ep[1]])},{t:21,low:1,f:(T,c,u)=>[[1010-u*4,46,1395],[560-u*4,70,2300-u*60]]},{t:29.5,f:(T,c,u)=>orbit(.9+u*.012,760,300,[60,190,42])},{t:43,low:1,f:(T,c,u)=>[[-3,14+u*.4,520-u*3],[10,70,-300]]}],
  sound:{rumble:T=>1.5*ss(.5,3,T)*(1-ss(18,30,T))+AFTER.reduce((a,[t,k])=>a+1.6*k*Math.exp(-Math.pow((T-t-2.5)/2.4,2)),0),crush:T=>.2*ss(1,4,T)*(1-ss(24,40,T)),alarms:1,creak:T=>.5*ss(3,8,T)*(1-ss(38,46,T))}});
