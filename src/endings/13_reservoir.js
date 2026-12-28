// THE RESERVOIR. the river has carried a lake above the city for a hundred years
const RV=110,resAt=(x,z)=>{const L=Math.abs(x-riverX(z));return 9.5+(z-DAMZ)/RV+Math.max(0,L-46)/100+3*vnoise(x/300,z/300)},resDepth=(x,z)=>{const L=Math.abs(x-riverX(z));return(30*Math.exp(-L/360)+11*Math.exp(-L/1700))*(.72+.28*ss(1400,-2600,z))};
ending('reservoir',{icon:'M4 4h5l3 15H4zM12 9c3 0 3 3 8 3M13 14c3 0 3 3 7 3',name:'The Reservoir',family:'water',D:88,beats:[0,8,44,78],mech:[1,2,4],line:'For a hundred years the river has held a lake above the city.',ask:'Where the wall gives',eye:5.8,moon:.46,pad:500,gone:[.5,.2],
  place:ep=>[Math.max(840,Math.min(1440,ep[0]>840?ep[0]:1140)),ep[1]],
  defs:{DUSTK:.05,RUBK:.3,DEBRISK:.12,GDUST:0,FLAMES:.25,SMOKE:0,RUBTINT:'vec3(.46,.42,.36)',FARPOWK:.5,FARPOW:20},
  fate(f,b,r,c){const L=Math.abs(b.x-riverX(b.z)),a=resAt(b.x,b.z),D=resDepth(b.x,b.z)*(.7+.3*c.S);f.arr=a;f.d=V2((b.x-riverX(b.z)>0?1:-1)*(.25+.6*ss(60,500,L)),.9);
    if(b.kind==4){f.arr=7+Math.abs(b.x-c.ep[0])/46;f.tc=f.arr+r[0]*.6;f.m=4;f.d=V2((r[1]-.5)*.3,1);f.rate=1.4;f.tp=f.tc-3;return}
    if(b.g>30)return;f.tp=a+r[0]*3;if(b.mark=='bank'){f.m=0;return}if(b.kind==2&&b.z<1330&&L<30){f.m=4;f.tc=a+.4;return}if(b.kind>1){f.m=0;return}
    const push=D*(L<330?1:.6);if(b.H<push*1.35&&r[3]<.9){f.m=4;f.tc=a+.6+r[2]*5}else if(b.H<90&&L<430&&r[3]<.62*(.7+.3*c.S)){f.m=2;f.tc=a+4+r[2]*20;f.rate=.8}else if(L<900&&r[3]<.13){f.m=1;f.tc=a+10+r[2]*22}},
  block(o,x,z,c){o.ar=hill(x,z)>30?INF:resAt(x,z);o.tp=Math.min(o.tp,o.ar)},
  waterY(T,x,z,c){const a=T-resAt(x,z);if(a<0||hill(x,z)>30)return -3;return -3+ss(0,6,a)*(3+resDepth(x,z)*(.7+.3*c.S)*mix(1,.36,ss(8,46,a)))},
  light(s,T,o){s.cloud=[mix(.42,-.15,ss(30,64,T)),1,0,0];s.sun=[...V.norm([.38,.40,-.78]),.085+.40*ss(34,60,T)];s.top=420;s.haze=1.5e-5;s.adapt=ss(20,50,T)},
  nums(x,T,o){x.set([68-58*ss(8,66,T),ss(6,9,T)*(1-ss(50,74,T)),o.c.ep[0],0])},
  shake:(T,e)=>1.1*Math.exp(-Math.pow((T-9)/3,2))*Math.exp(-Math.hypot(e[0]-1140,e[2]+2690)/1200)+.3*ss(8,14,T)*(1-ss(40,60,T)),
  cues:()=>[[2.5,'groan',.7,.6],[5.2,'crack',.6,.5],[6.4,'groan',.9,.5],[7.2,'crack',1,.42],[7.8,'boom',1.3,.4],[9,'boom',1.2,.36],[24,'snap',.6,.7,.3],[31,'t2',.6,.6,-.3],[37,'boom',.6,.6],[60,'drip',.12,1,.3]],
  shots:[{t:0,f:(T,c,u)=>[[1385-u*4,66+u*2,-2280],[1120,62,DAMZ]]},{t:14,f:(T,c,u)=>{const z=DAMZ+RV*(u+3.2);return[[1140+260,155,z+560],[1120,8,z-60]]}},{t:28,f:(T,c,u)=>[[640,190,560+u*4],[1160,10,-420+u*18]]},{t:44,low:1,f:(T,c,u)=>[[-4,14+u*.25,760-u*2],[190,40,-200]]},{t:60,f:(T,c,u)=>[[260-u*4,130+u,1000],[120,150,-200]]},{t:75,f:(T,c,u)=>orbit(-.5+u*.01,1250,190,[180,130,-40])}],
  sound:{rumble:T=>1.5*ss(6,9,T)*(1-ss(38,64,T)),wash:(T,o,s)=>1.1*ss(0,5,T-resAt(s.eye[0],s.eye[2]))*(1-ss(40,70,T))+.5*ss(7,12,T)*(1-ss(50,72,T)),ocean:T=>.5*ss(12,26,T)*(1-.6*ss(60,80,T)),alarms:1}});
