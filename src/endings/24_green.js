// THE GREEN SILENCE. not years. one night, and it does not need us gone first
ending('green',{name:'The Green Silence',family:'life',D:72,still:16,beats:[0,4,40,62],mech:[15,1,8],line:'Not centuries. One night. It does not wait for anyone to leave.',ask:'Where the first root breaks the street',trees:1,eye:7.6,moon:.62,pad:420,gone:[.62,.06],
  defs:{DUSTK:.16,HEATK:0,RUBK:.5,GDUST:0,TREEFALL:0,CARCRUSH:0,FLAMES:0,SMOKE:0,KSPREAD:.12,FARPOWK:.6,FARPOW:22,RUBTINT:'vec3(.52,.60,.42)'},
  setup(c){const R=c.R,g=[];const ok=(x,z,d)=>z<coast(x)-90&&g.every(q=>Math.hypot(q.x-x,q.z-z)>d)&&Math.abs(x-riverX(z))>90;let n=0;const add=(x,z,H,t)=>g.push({x,z,H,t,r:R(),a:R()*6.283,s:R()});add(...c.ep,430,5);
    while(g.length<17&&n++<900){const x=(R()+R()-1)*1750,z=(R()+R()-1)*1400-40;if(Math.abs(x)<34)continue;if(ok(x,z,290))add(x,z,210+R()*250,7+Math.hypot(x-c.ep[0],z-c.ep[1])/62+R()*3)}return{g}},
  fate(f,b,r,c){let best=1e9,q=null;for(const g of c.d.g){const l=Math.hypot(b.x-g.x,b.z-g.z);if(l<best){best=l;q=g}}const[l]=c.rad(b);f.arr=5+l/62;f.tp=f.arr+4+r[0]*12;f.d=V2(b.x-q.x,b.z-q.z);
    if(best<34+q.H*.07){f.m=b.H<120?8:15;f.tc=q.t+1+r[2]*2;f.k=f.m==8?[4+3*r[1],26+b.H*.5+60*r[3],1e6,0]:[.16+.1*r[1],12,0,0]}else if(best<150){f.tc=q.t+3+best/22+r[2]*5;if(b.H<44&&r[1]<.5){f.m=1}else if(r[1]<.75){f.m=15;f.k=[(.05+.20*r[3])*(1-best/190),10+r[2]*10,0,0]}}else if(r[1]<.10&&b.H<60){f.m=1;f.tc=f.arr+22+r[2]*18}
    if(b.kind==1)f.m=0;if(b.kind>1){f.m=b.kind==5&&r[1]<.5?1:0;f.tc=f.arr+14+r[2]*20}},
  block(o,x,z,c){o.ar=5+Math.hypot(x-c.ep[0],z-c.ep[1])/62;o.tp=Math.min(o.tp,o.ar+14)},
  // trunks, limbs, roots, crowns: every point of them knows when it was grown
  grow(c){const o=[],push=(p,birth,off,kind,n)=>o.push(p[0],p[1],p[2],birth,off[0],off[1],off[2],kind,n[0],n[1],n[2]);const R=rng(c.seed+5);
    const tube=(P,r,t0,t1,kind,sides=9)=>{const rings=[];for(let i=0;i<P.length;i++){const d=V.norm(V.sub(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)])),a=V.norm(V.cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),b=V.cross(d,a),u=i/(P.length-1);rings.push({p:P[i],t:mix(t0,t1,u),v:Array.from({length:sides+1},(_,k)=>{const an=k/sides*2*PI,q=r(u)*(1+.13*Math.sin(an*3+i*.9)+.06*Math.sin(an*7+i*2.1)),n=V.add(V.mul(a,Math.cos(an)),V.mul(b,Math.sin(an)));return[V.mul(n,q),n]})})}
      for(let i=0;i+1<rings.length;i++)for(let k=0;k<sides;k++){const A=rings[i],B=rings[i+1];for(const[Q,j]of[[A,k],[B,k],[A,k+1],[A,k+1],[B,k],[B,k+1]])push(Q.p,Q.t,Q.v[j][0],kind,Q.v[j][1])}};
    const leaf=(p,birth,s,kind)=>{const n=V.norm([R()-.5,.55+R()*.5,R()-.5]),a=V.norm(V.cross(n,[R(),.1,R()-.5])),b=V.cross(n,a);for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])push(p,birth,V.add(V.mul(a,x*s),V.mul(b,y*s)),kind+(x*.5+.5)*.2+(y*.5+.5)*.02,n)};
    for(const g of c.d.g){const y0=hill(g.x,g.z)-6,H=g.H*(.85+.2*c.S),rad=9+H*.036,P=[],bend=[Math.cos(g.a)*H*.13,Math.sin(g.a)*H*.13];for(let i=0;i<=15;i++){const u=i/15;P.push([g.x+bend[0]*u*u+6*Math.sin(u*7+g.a),y0+H*u,g.z+bend[1]*u*u+6*Math.cos(u*6+g.a)])}
      const t0=g.t,t1=g.t+17+H*.02;tube(P,u=>rad*(1.9*Math.exp(-u*9)+1-.72*u),t0,t1,0,11);
      for(let k=0;k<9;k++){const a=g.a+k*.71+R()*.4,L=80+R()*150,Q=[];for(let i=0;i<=11;i++){const u=i/11,w=a+Math.sin(u*5+k)*.35;Q.push([g.x+Math.cos(w)*(rad*.6+L*u),hill(g.x+Math.cos(w)*L*u,g.z+Math.sin(w)*L*u)+Math.sin(u*PI*2.2+k)*7*(1-u)+15*Math.exp(-u*5)-2,g.z+Math.sin(w)*(rad*.6+L*u)])}tube(Q,u=>rad*.34*(1-u*.86),t0-1.5+R(),t0+9+R()*5,0,7)}
      for(let k=0;k<11;k++){const h=.52+.46*k/11+R()*.03,a=g.a*2+k*2.4,L=H*(.40-.22*(h-.5))*(.7+.5*R()),s=[mix(g.x,g.x+bend[0],h*h),y0+H*h,mix(g.z,g.z+bend[1],h*h)],Q=[],tb=mix(t0,t1,h);for(let i=0;i<=8;i++){const u=i/8,w=a+.5*Math.sin(u*3+k);Q.push([s[0]+Math.cos(w)*L*u,s[1]+L*.42*Math.pow(u,.7)+3*Math.sin(u*8),s[2]+Math.sin(w)*L*u])}tube(Q,u=>rad*.30*(1-.8*u)*(1.2-h*.5),tb,tb+9,0,6);
        for(let i=3;i<=8;i++)for(let m=0;m<9;m++){const q=Q[i],sp=L*.17;leaf([q[0]+(R()-.5)*sp*2.2,q[1]+(R()-.25)*sp*1.15,q[2]+(R()-.5)*sp*2.2],tb+6+i*.8+R()*5,8+R()*13,1)}
        if(R()<.55){const q=Q[8],D=[],dl=40+R()*110;for(let i=0;i<=6;i++)D.push([q[0]+3*Math.sin(i),q[1]-dl*i/6,q[2]+3*Math.cos(i*1.3)]);tube(D,()=>.8,tb+15,tb+26,0,4);leaf(D[6],tb+31+R()*6,5+R()*6,2)}
        for(let m=0;m<4;m++){const q=Q[5+(R()*4|0)];leaf([q[0]+(R()-.5)*L*.3,q[1]+L*.14*R(),q[2]+(R()-.5)*L*.3],42+R()*16,4+R()*7,2)}}
      }
    // the tall one, wound about
    for(let s=0;s<3;s++){const Q=[];for(let i=0;i<=46;i++){const u=i/46,a=u*15+s*2.094,y=u*478,r=(y<250?41:y<370?33:y<430?23:7+(1-u)*20)+2.5*Math.sin(u*37+s);Q.push([HERO.x+Math.cos(a)*r,y,HERO.z+Math.sin(a)*r])}tube(Q,u=>5.4*(1-.75*u),12,50,0,7);for(let i=4;i<46;i++)for(let m=0;m<5;m++)leaf([Q[i][0]+(R()-.5)*18,Q[i][1]+(R()-.5)*14,Q[i][2]+(R()-.5)*18],14+36*i/46+R()*6,3.5+R()*5,1);for(let i=6;i<46;i+=5)leaf(Q[i],48+R()*12,6+R()*6,2)}
    return new Float32Array(o)},
  nums(x,T){x.set([ss(44,62,T),0,0,0])},
  light(s,T,o){const k=ss(42,62,T);s.cloud=[mix(.44,.06,ss(6,40,T)),1,0,0];s.haze=1.1e-5+2.8e-5*ss(16,44,T);s.sun=[...V.norm([-.52,.62,-.36]),.085+.50*ss(20,50,T)];s.sunC=[.66,.86,.94];s.mote=[4,.25+.75*ss(12,40,T),0,0];s.moteV=[-1,1.4,0];s.moteC=[.12*k+.01,.26*k+.02,.17*k+.01];s.top=520;s.adapt=ss(18,46,T)},
  shake:T=>.25*ss(3,6,T)*(1-ss(20,34,T)),
  cues(c){return[[4.4,'crack',.5,.6],[5,'groan',.6,.8]].concat(c.d.g.slice(1).flatMap((g,i)=>[[g.t-.4,i%2?'groan':'crack',.35,.6+.3*g.r,Math.max(-.9,Math.min(.9,g.x/1100))]]),[[47,'bell',.10,1.5,.4],[54,'bell',.08,1.9,-.4],[61,'chord',.07,1.6]])},
  shots:[{t:0,low:1,f:(T,c,u)=>[[c.ep[0]*0-3,8+u*.3,c.ep[1]+330-u*3],[c.ep[0]*.7,mix(14,90,ss(3,11,u)),c.ep[1]]]},{t:12,f:(T,c,u)=>orbit(-.5+u*.016,900,mix(180,310,ss(0,14,u)),[c.ep[0]*.6,140,c.ep[1]*.6])},{t:26,low:1,f:(T,c,u)=>[[-2,24+u*.8,1010-u*7],[14,190,60]]},{t:38,f:(T,c,u)=>orbit(.9+u*.014,560,330,[60,mix(190,330,ss(0,12,u)),42])},{t:50,f:(T,c,u)=>orbit(-.9+u*.010,1280,300,[20,150,60])},{t:63,low:1,f:(T,c,u)=>[[-2,6+u*.4,590-u*4],[10,100,90]]}],
  sound:{sap:T=>.7*ss(3,12,T)*(1-ss(46,60,T)),creak:0,leaves:T=>.34*ss(12,34,T),deep:T=>.4*ss(4,14,T)*(1-ss(44,60,T)),singing:T=>.10*ss(50,64,T),crickets:T=>.22*ss(54,68,T),quiet:1}});
