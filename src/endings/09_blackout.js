// BLACKOUT. nothing falls. it waits to be asked to stop
ending('blackout',{icon:'M17.500 13.500A7.500 7.500 0 1 1 9 4a6 6 0 0 0 8.500 9.500z',name:'Blackout',family:'time',D:92,still:1e9,waits:1,beats:[0,7,50,92],mech:[],line:'Nothing falls. One district at a time, it stops being a city.',ask:'Which district goes first',pad:0,gone:[-1,-2],
  defs:{CARPET:0,HEATK:0,TREEFALL:0,CARDARK:1,MILKY:1,FARPOW:22,GDUST:0,CARCRUSH:0},
  setup(c){ // the grid is cut into districts, and they go in an order of their own
    const nz=vnoise,ep=c.ep,dist=[];for(let i=-5;i<5;i++)for(let j=-5;j<4;j++){const x=(i+.2+.6*nz(i*3.1,j*7.7))*620,z=(j+.2+.6*nz(i*9.1,j*2.3))*620;dist.push({x,z,k:Math.hypot(x-ep[0],z-ep[1])*.55+nz(i*5.3,j*5.9)*1700})}
    dist.sort((a,b)=>a.k-b.k);dist.forEach((d,n)=>d.t=7+Math.pow(n/(dist.length-1),.85)*43);return{dist,off:(x,z)=>{let m=1e18,t=0;for(const d of dist){const q=(d.x-x)**2+(d.z-z)**2;if(q<m){m=q;t=d.t}}return t}}},
  fate(f,b,r,c){f.tp=c.d.off(b.x,b.z)+r[0]*.7;f.arr=f.tp},
  block(o,x,z,c){o.tp=c.d.off(x,z);o.ar=o.tp},
  light(s,T,o){s.aur=.085*ss(3,16,T);s.cloud=[mix(.40,-.35,ss(4,40,T)),1,0,0];s.sun=[...MOON,.085*ss(36,6,T)];s.haze=mix(1.1e-5,5e-6,ss(20,60,T));s.eye0=mix(3.5,15,ss(44,68,T));s.adapt=0;
    // a substation goes: one blue flash, down among the streets, and then nothing there
    for(const d of o.d.dist){const a=T-d.t;if(a>-.35&&a<.5&&Math.abs(d.x)<2600&&d.z<1200){const k=(o.calm?.25:1)*.42*Math.exp(-Math.pow((a+.05)/.13,2));if(k>s.flash){s.flash=k;s.fl=[d.x,hill(d.x,d.z)+14,d.z,k]}}}},
  shots:[{t:0,f:(T,c,u)=>orbit(-.12+Math.sin(u*.012)*.22,1750,mix(215,170,ss(0,30,u)),[60,150,60])},{t:34,low:1,f:(T,c,u)=>[[3,5,-260+u*4],[0,120,900]]},{t:44,low:1,f:(T,c,u,v)=>{const q0=u+v,ct=44+q0,k=ss(0,14,q0),q=(ct-66)%62,w=ct>66?ss(0,20,q)*(1-ss(38,56,q)):0,a=-.12+Math.sin(ct*.012)*.22;
      const A=[[60+Math.sin(a)*1750,120,60+Math.cos(a)*1750],[60,mix(250,560,k),60]],B=[[61.9,306.3,73.6],[62.3,306.05,64]];return[V.mix(A[0],B[0],w),V.mix(A[1],[B[1][0],B[1][1],mix(A[1][2],64,w)],Math.pow(w,.6))]}}],
  sound:{wind:T=>.10*ss(30,60,T),pad:T=>.85*ss(26,58,T),quiet:1},hit(a,x,c){for(const d of c.d.dist)if(x(d.t)){a.thud(.42,52,1.3);a.hit('t2',.10,1.7)}}});
