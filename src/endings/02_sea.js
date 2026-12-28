// THE SEA. the harbour empties, and then it is returned
ending('sea',{icon:'M2 14c3 0 3-7 8-7 4 0 5 3 5 5-2-2-5-1-5 2 0 2 2 3 4 3h6M2 18h6',name:'The Sea',family:'water',D:68,beats:[0,9,30,56],mech:[2,4],line:'First the harbour empties. Then it is all given back.',ask:'Where it comes ashore',pad:650,gone:[.95,.35],moon:.42,eye:6.2,lone:0,
  defs:{DUSTK:.03,RUBK:.35,DEBRISK:.07,GDUST:0,CARDUST:0,RUBTINT:'vec3(.42,.38,.32)'},
  fate(f,b,r,c){const S=c.S,A=100+60*S,H=b.H+b.g;f.arr=9+(coast(b.x)+2400+(b.x-c.ep[0])**2*6e-5-b.z)/150;f.tp=f.arr-7+r[0]*5;f.d=V2((r[1]-.5)*.7,-1);
    if(b.g>95&&b.H<60){f.tp=f.arr+r[0]*2;return} // the heights keep their feet dry
    if(H<60){f.m=4;f.tc=f.arr+r[2]*3}else if(H<A){f.m=4;f.tc=f.arr+.4+r[2]*r[2]*4}else if(r[3]<.6){f.m=2;f.tc=f.arr+3+r[2]*17}
    if(b.kind==1){f.m=2;f.tc=62;f.d=V2(.35,-.94)}f.rate=.8+.3*r[4];if(b.kind>1){f.m=b.kind==3?2:4;f.tc=f.arr+(b.kind==3?1.5:.2)}},
  block(o,x,z,c){o.ar=9+(coast(x)+2400+(x-c.ep[0])**2*6e-5-z)/150;o.tp=Math.min(o.tp,o.ar)},
  waterY(T,x,z,c){const s=z-(coast(x)+2400-(T-9)*150+(x-c.ep[0])**2*6e-5);return -3+ss(-55,45,s)*(100+60*c.S)*mix(1,.42,ss(46,74,T))*ss(8,17,T)*(.4+.6*Math.exp(-Math.max(s,0)/620))},
  light(s,T){s.cloud=[mix(.40,.66,ss(0,12,T))-.75*ss(46,64,T),1,0,0];s.sun=[...V.norm([-.62,.40,-.48]),mix(.085,.42,ss(10,30,T))]},
  shots:[{t:0,low:1,f:(T,c,u)=>[[250+u*3,8,1452+u*2],[330,28,2600]]},{t:11,f:(T,c,u)=>[[-980+u*8,165,1040],[mix(420,560,ss(0,14,u)),75,2350-u*22]]},{t:25,f:(T,c,u)=>{const k=ss(0,9,u),q=ss(14,40,u);return[[mix(-900,-760,k)+q*260,mix(215,340,k)+45*(c.S-1),1130-q*120],[40,60,mix(900,-250,k)]]}},{t:45,f:(T,c,u)=>orbit(2.35-u*.008,1500,250,[60,110,-60])},{t:58,f:(T,c,u)=>[[-520+u*4,128+8*Math.sin(u*.3),820],[60,190,-60]]}],
  sound:{rumble:T=>ss(6,26,T)*(1-ss(50,70,T))*1.5,ocean:T=>.95*ss(14,30,T)*(1-.6*ss(56,72,T)),hush:T=>ss(2,8,T)*(1-ss(10,16,T)),wash:T=>.55*ss(16,24,T)*(1-ss(48,64,T))}});
