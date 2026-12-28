// THE MOUNTAIN WAKES. it has been on the skyline all along
const PF=300,PF0=26,pfAt=(x,z)=>PF0+Math.hypot(x-VENT[0],z-VENT[1])/PF; // when the grey wall gets here
ending('mountain',{icon:'M2 19l6-9h6l6 9M9 7c-1-2 1-3 0-5M13 7c1-2-1-3 0-5',name:'The Mountain Wakes',family:'earth',D:74,beats:[0,5,46,66],mech:[1,2,3],line:'It has been on the skyline all along.',ask:'Which side of the city it looks toward',eye:5.6,moon:.42,pad:450,
  defs:{RUBTINT:'vec3(.62,.60,.60)',DUSTK:.5,SMOKE:1,HEATK:.8,FLAMES:.35,CARDUST:1,CHAR:0,POSTBLOW:1,TREEFALL:1,GDUST:0},
  setup(c){const R=c.R,b=[];for(let i=0;i<110;i++)b.push([4.5+R()*44,R()*6.283,.25+R()*.75,150+R()*150,R()]);const l=[];for(let i=0;i<46;i++)l.push([7+i*1.12+R()*.9,R(),R(),R(),i*17+3]);return{b,l,a:Math.atan2(c.ep[0]-VENT[0],c.ep[1]-VENT[1])}},
  fate(f,b,r,c){f.arr=pfAt(b.x,b.z);f.tp=r[4]>.86?22+r[0]*14:f.arr-.8+r[0]*1.6;const n=ss(700,-2500,b.z),dx=b.x-VENT[0],dz=b.z-VENT[1];f.d=V2(dx,dz);
    if(b.H<46?r[1]<.45+.5*n:r[1]<.05+.62*n){f.tc=f.arr+r[2]*1.2;f.m=b.H>80||b.z>-600?2:3;f.rate=f.m==3?.22+.5*n:1.3}else if(b.H<20&&r[1]<.8){f.m=1;f.tc=f.arr+3+r[2]*9}
    if(b.kind==0&&b.H<70&&r[4]<.02+.05*n)f.tb=f.arr+1+r[0]*5;if(b.kind>1){f.m=b.kind==4||b.z>1380?0:1;f.tc=f.arr+1}},
  block(o,x,z){o.ar=pfAt(x,z);o.tp=Math.min(o.tp,o.ar)},
  shake:(T,e)=>.35*ss(1,5,T)*(1-ss(50,64,T))+1.2*Math.exp(-Math.pow((T-pfAt(e[0],e[2]))/3,2)),
  nums(x,T,o){const C=o.C;x.set([ss(4,7,T)*(1-.72*ss(54,72,T)),Math.min(4300,(T-4.5)*420),ss(9,30,T),ss(56,74,T)])},
  light(s,T,o){const on=ss(3,7,T)*(1-.65*ss(56,72,T)),fk=.86+.14*Math.sin(o.C*5.1)*Math.sin(o.C*3.3);s.key=[VENT[0],1720,VENT[1],1500];s.keyC=[2.1*on*fk,.60*on*fk,.11*on*fk];s.cloud=[mix(.36,.05,ss(4,20,T)),1,0,0];s.top=560;s.haze=1.1e-5+1.2e-5*ss(20,40,T)*(1-ss(60,72,T));
    s.sun=[...MOON,.085*(1-ss(10,22,T))+.66*ss(56,68,T)];s.adapt=ss(40,58,T);s.mote=[3,ss(14,26,T)*(1-.8*ss(60,74,T)),0,0];s.moteV=[5,-6,8];
    // the column makes its own weather
    for(const[t,a,b,q,seed]of o.d.l){const u=T-t;if(u>0&&u<.42){const k=(o.calm?.3:1)*(Math.exp(-u*9)+.6*Math.exp(-Math.pow((u-.2)/.05,2))),h=700+b*2300,an=a*6.283,r=240+h*.13,A=[VENT[0]+Math.cos(an)*r+h*.12,1500+h,VENT[1]+Math.sin(an)*r+h*.14],B=[A[0]+(q-.5)*1500,1500+h*.3+q*400,A[2]+(a-.5)*900];if(k>s.flash){s.flash=k*.8;s.fl=[A[0],A[1],A[2],0]}s.bolts.push({seed,a:A,b:B,k:k*2.6,forks:4})}}
    s.streaks=st=>{for(const[t,a,q,v,z]of o.d.b){const u=T-t;if(u<0||u>17)continue;const p=w=>{const vx=Math.cos(a)*v*q*.9,vz=Math.sin(a)*v*q*.9;return[VENT[0]+vx*w,1400+v*1.25*w-10.5*w*w,VENT[1]+vz*w]},A=p(u),B=p(Math.max(0,u-.55));if(A[1]<100)continue;const k=Math.exp(-u*.13);st(A,B,k,0,[9,2.6,.45],9+10*z)}}},
  cues(c){return[[3.2,'boom',1.1,.5],[5,'boom',1.4,.42],[8.4,'boom',.8,.55],[14,'boom',.9,.48],[21,'boom',.7,.5],[27,'boom',1.4,.36],[33,'horn',.35,.8,.4],[pfAt(0,200),'t0',1,.38],[pfAt(0,200)+1,'t3',.9,.34]].concat(c.d.l.filter((_,i)=>i%5==0).map(l=>[l[0]+.8,'crack',.22,.42,l[1]-.5]))},
  shots:[{t:0,f:(T,c,u)=>[[380-u*4,250+u*3,1720],[-1500,560+u*18,-3600]]},{t:10,f:(T,c,u)=>[[-160-u*5,260,-420-u*8],[-2700,1500+u*40,-5600]]},{t:23,f:(T,c,u)=>[[1500-u*9,520,640],[-900,330,-2500]]},{t:38.5,low:1,f:(T,c,u)=>[[2,11+u*.3,420],[0,64,-900]]},{t:46,f:(T,c,u)=>[[1050-u*5,430,1350],[-240,130,-500]]},{t:64,f:(T,c,u)=>orbit(.62-u*.01,1250,330,[-120,150,-250])}],
  sound:{rumble:T=>1.5*ss(1,6,T)*(1-ss(58,74,T)),magma:T=>.8*ss(4,9,T)*(1-.7*ss(56,72,T)),roar:(T,o,s)=>1.3*Math.exp(-Math.pow((T-pfAt(s.eye[0],s.eye[2]))/6,2)),hush:T=>.5*ss(16,40,T),deep:T=>.6*ss(2,10,T)*(1-ss(60,74,T))}});
