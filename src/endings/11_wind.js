// THE LONG WIND. one wall, then stars, then the other wall
const eyeX=t=>-10800+262*t; // where the middle of it is
ending('wind',{name:'The Long Wind',family:'air',D:86,still:12,beats:[0,10,41,78],mech:[1,2,12],line:'One wall. Then stars, and a silence. Then the other wall.',ask:'Which side gives way first',eye:6.2,moon:.9,pad:520,gone:[.45,.05],
  defs:{DUSTK:.05,RUBK:.45,DEBRISK:.5,GDUST:0,FLAMES:.2,SMOKE:0,SUNCLOUD:1,TREEFALL:0,RUBTINT:'vec3(.62,.60,.56)',FARPOWK:.6},
  fate(f,b,r,c){const first=r[3]<.52+.2*Math.sign((b.x-c.ep[0])*(r[1]-.4)),t0=first?11+18*Math.pow(r[2],.8):53+15*Math.pow(r[2],.9);f.arr=9+r[0]*8;f.d=first?V2(-1,.25*(r[1]-.5)):V2(1,.25*(r[1]-.5));f.tp=8+r[0]*22;
    const low=b.H<30;if(low&&r[4]<.50){f.m=r[1]<.6?12:1;f.tc=t0;f.k=[1,8,64,0];if(f.m==1)f.d=V2(f.d[0],.3)}else if(!low&&r[4]<.055&&b.H<150){f.m=2;f.tc=t0+4;f.rate=.8}else{f.m=12;f.tc=t0;f.k=[(low?.75:.34)*(.5+.8*r[1])*(.8+.2*c.S),16+r[0]*14,52+40*r[2],0]}
    if(b.kind>1){f.m=0;if(b.kind==2&&b.mark!='light'&&b.z>1300&&b.H<20){f.m=2;f.tc=t0}if(b.mark=='wheel'){f.m=2;f.tc=61;f.d=[1,.2]}}if(b.kind==1)f.k=[.22,40,60,0]},
  block(o){o.ar=12;o.tc=INF},
  shake:T=>.55*Math.exp(-Math.pow((T-24)/9,2))+.75*Math.exp(-Math.pow((T-61)/8,2)),
  nums(x,T,o){const g=T<41?Math.exp(-Math.pow((T-25)/10,2)):Math.exp(-Math.pow((T-59)/9,2)),k=Math.max(g,.35*ss(2,12,T)*(1-ss(28,34,T)),.45*ss(50,54,T)*(1-ss(66,80,T)));x.set([eyeX(T),0,k,T<41?-1:1, // the wind: how hard, which way, and how far it has blown
      T<41?-(T*70):(T-41)*70,ss(4,20,T)*(1-.7*ss(68,84,T)),ss(33,37,T)*(1-ss(46,50,T)),0])},
  light(s,T,o){const eye=ss(33,38,T)*(1-ss(46,50,T)),end=ss(70,82,T);s.cloud=[mix(.45,1.15,ss(0,9,T))-.95*end,1,520*ss(4,12,T)*(1-end),1];s.top=700;s.haze=1.1e-5+5.5e-5*ss(5,14,T)*(1-eye)*(1-end);s.sun=[...MOON,.085*(1-ss(4,10,T))+.55*eye+.85*end];s.adapt=ss(20,36,T)*(1-.72*ss(45.5,49,T)*(1-ss(70,78,T)));
    const C=o.C,i=Math.floor(C*.55),f=C*.55-i;if(hq(i,1)>.62&&T>6&&T<70&&!eye){const k=(o.calm?.25:1)*(Math.exp(-f*16)+.5*Math.exp(-Math.pow((f-.09)/.02,2)));s.flash=k*.8;s.fl=[(hq(i,2)-.5)*5000,1500,-1500+(hq(i,3)-.5)*4000,k*.8]}
    // lines come down, and spark where they touch
    s.streaks=st=>{for(let n=0;n<26;n++){const t=10+n*1.05+hq(n,7),u=T-t;if(u<0||u>1.4||eye)continue;const x=(Math.round((hq(n,8)-.5)*16))*PX+18,z=(hq(n,9)-.4)*1800,y=hill(x,z);if(z>coast(x)-40)continue;for(let q=0;q<7;q++){const a=hq(n*7+q,Math.floor(u*22))*6.28,l=3+9*hq(q,Math.floor(u*22)+3);st([x,y+7,z],[x+Math.cos(a)*l,y+7+Math.sin(a)*l*.6,z+Math.sin(a*2.3)*l],1.5,0,[2.5,4.5,9],.5)}}}},
  cues:()=>[[14,'groan',.5,1.1,-.4],[19,'snap',.5,.9,.5],[26,'groan',.6,.8,.2],[33,'horn',.18,.6,-.6],[41,'bell',.14,1,.1],[42.6,'drip',.2,1,.3],[52,'boom',.7,.7],[57,'snap',.6,.7,-.4],[61,'groan',.8,.6],[66,'t3',.7,.6]],
  shots:[{t:0,low:1,f:(T,c,u)=>[[0,8,1190-u*4],[0,70,0]]},{t:9,f:(T,c,u)=>[[820,190,980-u*5],[-200,60,150]]},{t:20,low:1,f:(T,c,u)=>[[2,7,650-u*3],[-8,45,0]]},{t:33,f:(T,c,u)=>[[-120+u*5,330,1500-u*6],[60,430+u*14,-300]]},{t:47,f:(T,c,u)=>[[-900,260,1120],[-2600+u*70,420,-500]]},{t:55,low:1,f:(T,c,u)=>[[-3,8,-300+u*4],[12,40,700]]},{t:67,f:(T,c,u)=>orbit(.5+u*.012,1050,240,[40,110,60])}],
  sound:{gale:T=>1.5*(T<41?Math.exp(-Math.pow((T-24)/11,2)):Math.exp(-Math.pow((T-60)/9,2))),howl:T=>.9*(T<41?Math.exp(-Math.pow((T-25)/8,2)):Math.exp(-Math.pow((T-60)/8,2))),rain:T=>.4*ss(4,12,T)*(1-ss(30,35,T))+.5*ss(49,53,T)*(1-ss(68,80,T)),rumble:T=>.7*Math.exp(-Math.pow((T-60)/9,2)),ocean:T=>.3*ss(8,20,T)*(1-ss(70,84,T)),hush:T=>.16*ss(35,39,T)*(1-ss(45,49,T))}});
