// FIRST CONTACT. nine of them, and they are very careful
const CR=9;
ending('contact',{icon:'M8 6l1.500-3h3L14 6M4 6h14M8 9L5 19M14 9l3 10',name:'First Contact',family:'visitors',D:80,beats:[0,6,42,64],mech:[8],line:'They take one of everything, carefully, and go.',ask:'What they look at first',actors:1,eye:6.4,moon:.36,pad:520,gone:[-1,-2],
  defs:{DUSTK:.10,RUBK:0,GDUST:0,CARCRUSH:0,CARPET:0,KEEPS:0,FLAMES:0,HEATK:0,SMOKE:0,TREEFALL:0,HOLD:1,KSPREAD:0,BEAMS:1},
  setup(c){const R=c.R,q=[],used=new Set();const pickB=(x,z,f)=>{let best=null,k=1e9;for(const b of c.city.B){if(b.g>20||used.has(b.id)||!f(b))continue;const l=Math.hypot(b.x-x,b.z-z);if(l<k){k=l;best=b}}if(best)used.add(best.id);return best};
    // one of each: a tower, a house, a warehouse, a bridge, a clock ...
    const want=[b=>b.kind==0&&b.H>110&&b.H<220&&!b.mark,b=>b.kind==0&&b.H<16,b=>b.kind==0&&b.H>40&&b.H<70,b=>b.mark=='clock',b=>b.kind==0&&b.H>70&&b.H<110,b=>b.mark=='span'&&b.z>-900,b=>b.kind==0&&b.H>20&&b.H<30,b=>b.mark=='works'&&b.H>100,b=>b.kind==0&&b.H>150&&b.H<300&&!b.mark];
    for(let i=0;i<CR;i++){const a=i*2.4,r=i?170+i*105:0,b=pickB(c.ep[0]+Math.cos(a)*r,c.ep[1]+Math.sin(a)*r,want[i]);q.push({b,ph:R()*6.283,y:b.H+b.g+190+i%3*42+60*R(),t:6+i*.75,lift:42+i*.7,go:58+((i*4)%9)*.62,sx:(R()-.5)*2600,sz:-1800-R()*2600,w:26+R()*18,sp:R()})}return{q,ids:new Map(q.map((x,i)=>[x.b.id,x]))}},
  fate(f,b,r,c){const q=c.d.ids.get(b.id);f.arr=INF;if(q){f.m=8;f.tc=q.lift;f.k=[24,q.y-b.g-b.H*.4,1e6,0]}},
  // where one of them is
  one(q,i,T){const down=ss(q.t,q.t+11,T),up=Math.max(0,T-q.go),scan=ss(17,20,T)*(1-ss(38,q.lift-1,T)),hx=q.b.x,hz_=q.b.z,wander=scan*q.w*3;let x=mix(q.sx,hx,Math.pow(down,.7)),z=mix(q.sz,hz_,Math.pow(down,.7)),y=mix(2600,q.y,1-Math.pow(1-down,2.2));
    x+=wander*Math.sin(T*.42+q.ph)+5*Math.sin(T*.7+q.ph);z+=wander*Math.cos(T*.33+q.ph*2)*1.2;y+=6*Math.sin(T*.6+q.ph)+up*up*9+up*4;return[x,y,z,T*.11*(i%2?1:-1)+q.ph,ss(17.5,19.5,T-i*.25)*(1-ss(q.go-3.5,q.go-2,T))]},
  light(s,T,o){const q=o.d.q;q.forEach((c,i)=>{const p=this.one(c,i,T);if(p[1]>5200)return;const B=new Float32Array(480),big=2.1,yq=Qt.mul(Qt.ax([0,1,0],p[3]),Qt.ax([1,0,.5],.30+.12*Math.sin(T*.5+c.ph)));row3(B,0,yq,p.slice(0,3));row3(B,1,Qt.mul(yq,Qt.ax([0,1,0],-T*.5)),p.slice(0,3));
      // what hangs from them trails, and sways late
      for(let k=0;k<3;k++){const a=.07*(k+1)*Math.sin(T*.9+c.ph-k*.8),r=Qt.mul(yq,Qt.ax([1,0,.4],a)),pv=[0,-15*k*big,0],w=V.add(p.slice(0,3),V.sub(Qt.rot(yq,pv),Qt.rot(r,pv)));row3(B,2+k,r,w)}
      for(let q=0;q<60;q++)if(q%4<3)B[q]*=big;s.actors.push({mesh:'craft',bones:B,skin:1,tone:[.4+.8*ss(c.t+4,c.t+12,T),1,0,0]})});
    s.cloud=[.42,1,0,0];s.haze=1.4e-5;s.sun=[...V.norm([.5,.45,.7]),.30];s.adapt=ss(30,60,T);const k=ss(17,20,T)*(1-ss(56,60,T)),p=this.one(q[0],0,T);s.key=[p[0],p[1]-30,p[2],190];s.keyC=[1.0*k,1.35*k,1.7*k];s.top=560;
    // while they are only lights among the lights
    s.streaks=st=>{q.forEach((c,i)=>{const p=this.one(c,i,T),f=ss(1+i*.4,3+i*.4,T)*(1-ss(c.t+6,c.t+12,T))+ss(c.go+3,c.go+6,T)*(1-ss(c.go+14,c.go+17,T));if(f>0)st([p[0]-9,p[1],p[2]],[p[0]+9,p[1]+1,p[2]],f,f,[3,3.6,4.4],19)})}},
  nums(x,T,o){o.d.q.forEach((c,i)=>{const p=this.one(c,i,T);x.set([p[0],p[1]-20,p[2],p[4]*(1+.8*ss(c.lift-1.5,c.lift,T))],i*4);x.set([c.b.x,c.b.z,Math.max(c.b.wx,c.b.wz)+2,ss(c.lift,c.lift+1.5,T)],(i+9)*4)});x.set([ss(34.5,35.2,T)*(1-ss(40,41,T)),0,0,0],72)},
  cues(c){const l=[[3,'chord',.10,1.6]];c.d.q.forEach((q,i)=>{const p=Math.max(-.9,Math.min(.9,q.b.x/900));l.push([18+i*.7,'call',.30,.9+.12*i,p],[q.lift,'chord',.09,1+.12*i,p],[q.lift+.2,'groan',.3,1.2,p])});for(let k=0;k<3;k++)l.push([35.2+k*1.6,'relay',.6,.8],[36+k*1.6,'relay',.5,.7]);l.push([41,'call',.45,.7]);return l},
  shots:[{t:0,f:(T,c,u)=>[[420,150,1500],[-150,mix(700,560,ss(0,9,u)),-1500]]},{t:9.5,f:(T,c,u)=>[[c.d.q[0].b.x+180,260,c.d.q[0].b.z+820],[c.d.q[0].b.x,mix(760,300,ss(0,8,u)),c.d.q[0].b.z]]},{t:19,low:1,f:(T,c,u)=>[[-3,7,620-u*3],[24,130,60]]},{t:28,f:(T,c,u)=>orbit(-.5+u*.016,1050,430,[c.ep[0],140,c.ep[1]])},{t:34.4,f:(T,c,u)=>[[260-u*6,300,1450],[20,170,0]]},{t:41,f:(T,c,u)=>{const q=c.d.q[0];return[[q.b.x-150,q.y+30,q.b.z+760],[q.b.x,mix(q.b.H*.8,q.y-70,ss(1,8,u)),q.b.z]]}},{t:51,f:(T,c,u)=>orbit(.8+u*.014,1150,300,[c.ep[0],240+u*12,c.ep[1]])},{t:67,f:(T,c,u)=>{const q=c.d.q[0];return[[q.b.x-60,390,q.b.z+560],[q.b.x,10,q.b.z]]}}],
  sound:{hum:T=>.5*ss(8,18,T)*(1-ss(60,72,T)),singing:T=>.20*ss(16,24,T)*(1-ss(60,70,T)),deep:T=>.35*ss(10,20,T)*(1-ss(62,74,T)),quiet:1}});
