// THE HOLLOW. a place in the air where down is
const HY=470;
ending('hollow',{icon:'M11 7a4 4 0 1 0 .01 0M7 12c-3 2-5 3-5 4 1 2 9-1 13-4s6-6 5-7-3 0-6 2',name:'The Hollow',family:'space',D:66,beats:[0,4,40,53],mech:[10],line:'A place in the air where down is.',ask:'Where it opens',eye:5.4,moon:.36,pad:900,gone:[.75,.2],
  place:ep=>[Math.max(-1100,Math.min(1100,ep[0])),Math.max(-1300,Math.min(700,ep[1]))],
  defs:{DUSTK:.10,CARPET:0,RUBK:0,GDUST:0,CARCRUSH:0,FLAMES:0,HEATK:0,SMOKE:0,KEEPS:0},
  fate(f,b,r,c){const[l]=c.rad(b),reach=1150+650*c.S;f.arr=4+l/60;if(l>reach||b.g>30||b.kind==4)return;const t=6.5+Math.pow(l/reach,1.25)*34+r[0]*2.4;f.m=10;f.tc=t;f.k=[c.ep[0],HY,c.ep[1],8+l/210+r[1]*2.5];f.tp=t+1.5+r[2]*3;if(b.kind==1&&l<200)f.tc=Math.min(f.tc,12)},
  block(o,x,z,c){const l=Math.hypot(x-c.ep[0],z-c.ep[1]),reach=1150+650*c.S;o.tc=l<reach?6.5+Math.pow(l/reach,1.25)*34+1.4:INF;o.ar=o.tc;if(l<reach)o.tp=Math.min(o.tp,o.tc+1)},
  nums(x,T,o){const r=T<1?0:62*ss(3,16,T)+92*ss(12,46,T),end=1-ss(51.4,53,T);x.set([o.c.ep[0],HY,o.c.ep[1],r*end]);x.set([ss(2.5,10,T)*end,(1150+650*o.c.S),ss(8,46,T),Math.exp(-Math.pow((T-53.1)/.28,2))*(o.calm?.3:1)],4)},
  shake:(T,e,c)=>.45*ss(4,30,T)*(1-ss(51,53,T))+3*Math.exp(-Math.pow((T-53.6)/.9,2)),
  light(s,T,o){const k=ss(6,30,T)*(1-ss(51.4,52.6,T)),ep=o.c.ep,pop=Math.exp(-Math.pow((T-53.1)/.3,2))*(o.calm?.25:1);s.key=[ep[0],HY,ep[1],430];s.keyC=[1.5*k+9*pop,.95*k+10*pop,.62*k+13*pop];s.cloud=[mix(.42,.0,ss(4,26,T)),1,0,0];s.haze=1.1e-5;s.top=1000;s.mote=[4,.6*k,0,0];s.sun=[...V.norm([.55,.42,.70]),.085+.42*ss(53,58,T)];s.adapt=ss(20,44,T);
    // the last of the light, taken a long way round
    s.streaks=st=>{for(let i=0;i<150;i++){const a=hq(i,1),t0=9+hq(i,2)*38,u=T-t0,W=5+4*hq(i,3);if(u<0||u>W)continue;const f=w=>{const q=Math.min(1,Math.max(0,w/W)),r=mix(260+1000*a,96,Math.pow(q,1.5)),n=hq(i,4)*6.283+7.5*q*q*q+q,y=mix(20+hq(i,5)*160,HY+20*(hq(i,6)-.5),Math.pow(q,.8));return[ep[0]+Math.cos(n)*r,y,ep[1]+Math.sin(n)*r]};for(let j=0;j<5;j++){const w=u-j*.09;st(f(w),f(w-.09),(1-j/5)*Math.sin(PI*u/W),(1-(j+1)/5)*Math.sin(PI*u/W),hq(i,7)<.7?[3.4,1.9,.8]:[2,2.3,3],1.1)}}}},
  cues:()=>[[3.4,'chord',.2,.45],[7,'groan',.6,.6],[13,'snap',.5,.6,-.4],[20,'groan',.8,.45,.3],[28,'t2',.5,.5],[36,'groan',.9,.4],[51.4,'chord',.25,2.2],[53.2,'boom',1.6,.36],[56,'bell',.15,.5]],
  shots:[{t:0,low:1,f:(T,c,u)=>[[c.ep[0]*0-2,6,c.ep[1]+720],[c.ep[0]*.8,mix(60,300,ss(1,7,u)),c.ep[1]]]},{t:10.5,f:(T,c,u)=>orbit(-.55+u*.016,1350,250,[c.ep[0],HY*.72,c.ep[1]])},{t:25,f:(T,c,u)=>orbit(.75+u*.012,1500,700,[c.ep[0],260,c.ep[1]])},{t:38,low:1,f:(T,c,u)=>orbit(2.2+u*.012,1950,60,[c.ep[0],HY*.8,c.ep[1]])},{t:47,f:(T,c,u)=>orbit(-.2+u*.02,1250,430,[c.ep[0],HY*.6,c.ep[1]])},{t:57,f:(T,c,u)=>orbit(-.5+u*.014,1700,620,[c.ep[0],-60,c.ep[1]])}],
  sound:{pull:T=>1.15*ss(3,34,T)*(1-ss(51.2,52.2,T)),gale:T=>.7*ss(8,34,T)*(1-ss(51.2,52,T)),deep:T=>.8*ss(2,12,T)*(1-ss(51.4,52.4,T)),rumble:T=>.7*ss(8,24,T)*(1-ss(50,53,T))}});
