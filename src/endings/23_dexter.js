// THE FURIOUS STINKWEASEL. Dexter, who is old, and has somewhere to sit. he means nothing by it.
// whatever he sits on gets up again when he does. that is the one rule of this ending
const DT={on:4,here:34,sit:39,sat:41.5,up:65,off:68,gone:98},dexSit=T=>ss(DT.sit,DT.sat,T)*(1-ss(DT.up,DT.up+2.6,T));
ending('dexter',{name:'The Furious Stinkweasel',family:'giants',D:100,still:16,beats:[0,DT.on,DT.sit,DT.gone-4],mech:[1,2,11],line:'Dexter is old, and would like to sit down.',ask:'Where he sits',actors:1,eye:5.6,moon:.42,pad:320,gone:[.3,.02],
  defs:{DUSTK:.55,RUBK:.8,SMOKE:.2,FLAMES:.2,HEATK:.35,GDUST:1,TREEFALL:0,CARDUST:0},
  // not on the tall one. somebody is still up, in there
  place:ep=>{let x=Math.max(-520,Math.min(760,ep[0]-90)),z=Math.max(-420,Math.min(760,ep[1]));const dx=x-HERO.x,dz=z-HERO.z,l=Math.hypot(dx,dz);if(l<235){const k=235/(l||1);x=HERO.x+(l?dx:1)*k;z=HERO.z+dz*k}return[x,z]},
  setup(c){const[ex,ez]=c.ep,S=DEX.S,end=[ex-10,ez+120],A=way_([[-3150,-1500],[-2300,-1290],[-1500,-900],[-720,-560],[ex-420,ez-330],[ex-60,ez-90],end],DT.on,DT.here,4),B=way_([end,[ex+40,ez+230],[ex-160,ez+480],[ex-640,ez+520],[-1300,420],[-2100,-120],[-3500,-700]],DT.off,DT.gone,4),yA=A(DT.here)[2],yB=B(DT.off)[2],yS=Math.atan2(.18,-1);
    const at=T=>{if(T<DT.off){const a=A(T);return[a[0],a[1],T<DT.here-5?a[2]:turnTo(a[2],yS,ss(DT.here-5,DT.here+1,T))]}const b=B(T);return[b[0],b[1],turnTo(yS,b[2],ss(DT.off,DT.off+5,T))]};
    const road=(p,k,t)=>k==1&&Math.abs(p[0]-ROADX)<115&&t<DT.here?[ROADX-6,p[1]]:p; // one paw, on the elevated road. of course
    const legs=DEX.legs.map((g,k)=>({ph:[.02,.27,.52,.77][k],o:t=>{const s=dexSit(t);return[g.o[0]*S*(1+(k%2?0:.35)*s),(g.o[1]-(k%2?0:.17)*s)*S]}}));
    const W=footfalls({at,legs,C:3.0,sw:.30,t0:DT.on,t1:DT.gone,eps:16,snap:road}),ev=[];
    for(const s of W.all){ev.push([s.b-.25,s.x,s.z,28,11]);const dx=s.x-s.x0,dz=s.z-s.z0;for(const u of[.3,.45,.6,.75,.9]){const e=ss(0,1,u);ev.push([mix(s.a,s.b,u),mix(s.x0,s.x,e),mix(s.z0,s.z,e),22,2,dx,dz,30+62*Math.sin(PI*Math.pow(u,.85))])}}
    for(let t=DT.on;t<DT.gone;t+=.3){const p=at(t),h=[-Math.sin(p[2]),-Math.cos(p[2])],m=t>DT.here-1&&t<DT.off+1;if(m)continue;ev.push([t,p[0]+h[0]*90,p[1]+h[1]*90,58,2,h[0],h[1],146])}
    const hit=trodden(c.city,ev.filter(e=>e[0]<DT.gone-1));return{at,W,hit,prints:W.all.filter(s=>s.z<coast(s.x)-10),seat:[ex,ez-2]}},
  fate(f,b,r,c){const h=c.d.hit.get(b.id),x=b.x-c.d.seat[0],z=b.z-c.d.seat[1],l=Math.hypot(x/1.02,z/1.12),R=118*(.85+.2*c.S)+b.W*.18;f.arr=l/200;
    if(b.kind==0&&l<R){f.m=11;f.tc=DT.sit+.2+1.1*sat(l/R)+.4*r[0];f.k=[1.3,DT.up+.4+1.5*r[1]+(b.H>125?6.5:0),2.6+r[2],0];if(b.H>125)f.tc=Math.min(f.tc,DT.here-4+r[0]*2);if(h&&h.t<f.tc&&h.t>DT.here-9)f.tc=h.t;return} // non-negotiable
    if(!h||b.kind==1)return;f.m=h.m;f.tc=h.t;f.d=h.d;f.k=[.35,0,0,0];f.rate=1.2;f.tp=h.t+r[0]*.3;if(b.kind>1&&b.kind!=5){f.m=0;f.tc=INF}},
  block(o,x,z,c){},
  // everything he is doing, at one moment
  him(T,c){const d=c.d,at=d.at(T),s=dexSit(T),S=DEX.S,k=ss(DT.on,DT.on+3,T)*(1-ss(DT.here-4,DT.here,T))+ss(DT.off,DT.off+3,T);let mx=0,mz=0,my=0,lift=0;const feet=[],toe=[];
    for(let i=0;i<4;i++){const f=d.W.foot(i,T),g=DEX.legs[i],h=(q=>q[1]<coast(q[0])-6?hill(q[0],q[1]):-6)([f[0],f[1]])+(Math.abs(f[0]-ROADX)<9&&T<DT.here+2?0:0);feet.push([f[0],h+f[2]*(i%2?.15:.11)*S,f[1]]);toe.push(f[3]?-.95*Math.sin(PI*f[3])*(1-f[3]*.7):0);const w=1-.9*Math.min(1,f[2]*1.6);mx+=f[0]*w/2.2;mz+=f[1]*w/2.2;my+=h/4;lift+=f[2]*(i==0||i==1?1:-1)}
    const ph=(T-DT.on)/3*2*PI,br=Math.sin(T*1.05)*(.6+.4*s),e=(a,b,c0,d0)=>ss(a,b,T)*(1-ss(c0,d0,T));
    // sniff at what is under him; look about; scratch; sneeze; look at whoever is watching
    const sniff=e(DT.here-1,DT.here+1,DT.here+3.2,DT.here+4.6),scr=e(46.4,47.6,52.4,53.6),pre=e(55.2,56.6,56.9,57.05),sn=Math.exp(-Math.pow((T-57.12)/.16,2)),look=e(58.5,60.5,64.2,66),peer=e(42,43.5,45,46.4),peep=e(0,.5,3.4,DT.on+1);
    const cam=[c.ep[0]+40,330,c.ep[1]+900],to=V.sub(cam,[at[0],330,at[1]]),want=turnTo(at[2],Math.atan2(-to[0],-to[2]),1)-at[2];
    const ny=.10*Math.sin(ph*.5)*k+.55*peer*Math.sin((T-42)*1.5)+look*Math.max(-1,Math.min(1,want))+.25*sniff*Math.sin(T*1.9)-.35*scr+.3*peep*Math.sin(T*1.2)+.22*s*(1-look)*Math.sin(T*.37+1),np=-.14*k+.05*Math.sin(ph*2)*k-1.0*sniff+.05*sniff*Math.sin(T*11)-.62*s*(1-.15*look)-.05+.34*pre-.36*sn+.10*scr-.10*look;
    const flick=(a,w=.09)=>Math.exp(-Math.pow((T-a)/w,2)),blink=Math.max(flick(41.9),flick(44.7),flick(54),sn*1.2,pre*.7,.95*scr*(.75+.25*Math.sin(T*3)),flick(61.2,.35),flick(63.4,.22),.32*look+.22*s,flick(DT.here+2),flick(12),flick(20),flick(28));
    if(scr>0){const q=Math.sin(T*2*PI*1.55),m=[.105+.012*q,.44+.045*q,.02-.05*q],g=DEX.legs[2],cy=Math.cos(at[2]),sy=Math.sin(at[2]),p=[at[0]+(m[0]*cy+m[2]*sy)*S,my+m[1]*S,at[1]+(-m[0]*sy+m[2]*cy)*S];feet[2]=V.mix(feet[2],p,scr);toe[2]=-1.2*scr}
    const mean=DEX.legs.reduce((q,g,i)=>{const o=typeof g.o=='function'?g.o(T):g.o;return[q[0]+o[0]/4,q[1]+o[1]/4]},[0,0]),cy=Math.cos(at[2]),sy=Math.sin(at[2]);
    let fx=0,fz=0;for(let i=0;i<4;i++){const f=d.W.foot(i,T);fx+=f[0]/4;fz+=f[1]/4}const ox=(fx-at[0])*cy-(fz-at[1])*sy;
    const o={at:[at[0],my,at[1],at[2]],drop:.012+.012*Math.cos(ph*2)*k+.292*s+.05*sniff-.004*br+.03*sn,slide:.135*s,sway:.18*ox/S+.012*Math.sin(ph)*k,pitch:.80*s-.05*sniff+.02*Math.sin(ph*2)*k,roll:.045*Math.sin(ph)*k-.10*scr,bend:[-.12*s+.03*br-.05*sn,.10*Math.sin(ph)*k,-.05*scr],neck:[ny,np,.30*look*Math.sin((T-59)*.6)+.55*scr+.05*Math.sin(ph)*k],jaw:.10*sniff*(.5+.5*Math.sin(T*9))+.5*sn+.12*pre+.06*s*(.5+.5*Math.sin(T*2.1)),tail:[.25*k-.5*s,.35*Math.sin(ph*.5)*k+.30*s*Math.sin(T*.8)*(.4+look)],feet,toe};
    const flap=.16*Math.sin(ph*2+.6)*k+.75*Math.sin((T-57.1)*17)*Math.exp(-Math.max(0,T-57.1)*2.4)*(T>57.1?1:0)+.14*Math.sin(T*2*PI*1.55)*scr+.10*Math.sin(T*.9),B=dexPose(o);B.how=[sat(blink),.05+flap,.05+flap*.85+.12*flick(43.5,.25)+.12*flick(60.7,.2),14];return B},
  light(s,T,o){const B=this.him(T,o.c);s.actors.push({mesh:'dexter',bones:B,skin:0,how:B.how});s.seat=o.c.d.at(T);s.cloud=[.30,1,0,0];s.sun=[...V.norm([.46,.50,.62]),.62];s.sunC=[.80,.86,1];s.haze=1.4e-5;s.adapt=.5;s.expK=1.12;s.top=420},
  nums(x,T,o){const l=o.c.d.prints.filter(p=>p.b<=T).slice(-46),pk=(v,y)=>Math.round(v)+.05+.9*(((y/(2*PI))%1+1)%1);l.forEach((p,i)=>{const y=o.c.d.at(p.b)[2];x[i*2]=pk(p.x,y);x[i*2+1]=Math.round(p.z)});for(let i=l.length*2;i<92;i++)x[i]=1e5},
  shake:(T,e,c)=>c.d.W.all.reduce((a,s)=>{const u=T-s.b;return u>0&&u<2?a+1.5*Math.exp(-u*4)*Math.exp(-Math.hypot(e[0]-s.x,e[2]-s.z)/620):a},0)+(T>DT.sit&&T<DT.sit+8?3*Math.exp(-3*(T-DT.sit-1.6)**2):0)+.8*Math.exp(-Math.pow((T-57.2)/.3,2)),
  cues(c){const l=c.d.W.all.filter(s=>s.b<DT.gone-1).map(s=>[s.b,'step',.35+.9*Math.exp(-Math.hypot(s.x-c.ep[0],s.z-c.ep[1])/1100),.8+.15*(s.k%2),Math.max(-.9,Math.min(.9,s.x/1500))]);
    return l.concat([[1,'sniff',.25,.8,-.5],[2.6,'sniff',.25,.85,-.5],[9,'collar',.3,1,-.5],[DT.here,'sniff',.8,.7],[DT.here+1.1,'sniff',.8,.75],[DT.here+2.2,'huff',.7,.8],[DT.sit+.3,'grumble',.6,.8],[DT.sat-1,'boom',1.4,.45],[DT.sat-.8,'t0',.8,.45],[57.1,'sneeze',1.3,.62],[57.5,'collar',.6,.8],[62.6,'huff',.9,.7],[DT.up,'grumble',.7,.75],[DT.up+.8,'groan',.3,1.6],[DT.off+2,'collar',.4,.9]],Array.from({length:8},(_,i)=>[47.6+i*.645,'scratch',.55,.7]))},
  shots:[{t:0,f:(T,c,u)=>[[-1520,150,-1010+u*2],[-2850,235,-1440]]},{t:7,f:(T,c,u)=>{const p=c.d.at(T);return[[-1010,150,-330],[p[0],200,p[1]]]}},{t:16.5,low:1,f:(T,c,u)=>{const p=c.d.at(T);return[[-745,34,mix(120,60,sat(u/9))],[p[0]+20,185,p[1]]]}},{t:24.5,f:(T,c,u)=>{const p=c.d.at(T);return[[c.ep[0]-60,350,c.ep[1]+900],[p[0],190,p[1]]]}},
    {t:36,f:(T,c,u)=>[[c.ep[0]+300-u*4,340,c.ep[1]+960],[c.ep[0]+20,mix(170,190,ss(3,6,u)),c.ep[1]+60]]},{t:46,f:(T,c,u)=>[[c.ep[0]-620+u*5,330,c.ep[1]+720],[c.ep[0],175,c.ep[1]+40]]},{t:54.5,f:(T,c,u)=>[[c.ep[0]+40,mix(322,330,ss(3,5,u)),c.ep[1]+mix(720,650,ss(3,9,u))],[c.ep[0]-4,mix(262,282,ss(3,7,u)),c.ep[1]+150]]},
    {t:64.6,f:(T,c,u)=>[[c.ep[0]-560,420,c.ep[1]-520],[c.ep[0]-10,90,c.ep[1]+20+u*6]]},{t:76.5,f:(T,c,u)=>{const p=c.d.at(T);return[[c.ep[0]+120,380,c.ep[1]+1100],[p[0]+80,150,p[1]]]}},{t:90,f:(T,c,u)=>[[c.ep[0]+320,330,c.ep[1]+980],[c.ep[0]-200-u*20,90,c.ep[1]-60]]}],
  sound:{rumble:T=>.5*ss(DT.sit,DT.sat,T)*(1-ss(DT.sat,DT.sat+4,T)),breath:T=>.45*ss(DT.here-4,DT.here,T)*(1-ss(DT.off+4,DT.off+12,T)),alarms:1}});
