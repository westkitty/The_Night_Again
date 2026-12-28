// DEEP FREEZE. every light in the city grows a tall ghost of itself; then the glass goes
ending('freeze',{icon:'M11 2v18M3.200 6.500l15.600 9M3.200 15.500l15.600-9M8.500 3.500L11 6l2.500-2.500M8.500 18.500L11 16l2.500 2.500',name:'Deep Freeze',family:'air',D:66,still:13,beats:[0,8,30,56],mech:[1,7],line:'Every light grows a tall ghost of itself. Then the glass begins to go.',ask:'Where the cold comes down',eye:5.2,moon:.44,
  defs:{DUSTK:.5,TREEFALL:0,GDUST:0,HEATK:0,RUBTINT:'vec3(2.5,3.0,3.6)'},
  setup(c){const p=[];for(let i=0;i<110;i++){const x=(c.R()+c.R()-1)*1900,z=(c.R()+c.R()-1)*1500-50,w=c.R();p.push([x,z,.35+c.R()*.8,w<.55?[1,.55,.22]:w<.8?[1,.84,.62]:w<.9?[.5,1,.72]:[1,.25,.2],6+c.R()*12])}return{p}},
  fate(f,b,r,c){const[l]=c.rad(b);f.arr=l/110;f.tp=f.arr+4+r[0]*9;if(b.H>38?r[3]<.62:r[3]<.30){f.tc=f.arr+16+r[2]*Math.max(3,60-f.arr-17);f.m=b.H>38?7:1}if(b.kind==1){f.tc=54;f.m=7}},
  block(o,x,z,c){o.ar=Math.hypot(x-c.ep[0],z-c.ep[1])/110;o.tp=Math.min(o.tp,o.ar+9)},
  light(s,T,o){s.cloud=[mix(.40,.78,ss(0,16,T))-1.25*ss(34,50,T),1,0,0];s.mote=[2,ss(2,16,T)*(1-.72*ss(36,50,T)),0,0];s.haze=mix(1.1e-5,4e-5,ss(3,24,T))-2.6e-5*ss(36,52,T);s.top=600;s.sun=[...V.norm([-.55,.42,-.42]),.085+.12*ss(34,50,T)];
    s.streaks=st=>{for(const[x,z,k,c,h]of o.d.p){const l=Math.hypot(x-o.c.ep[0],z-o.c.ep[1])/110,a=k*ss(l,l+7,T)*(1-ss(l+9,l+17,T));if(a>.01){const y=hill(x,z)+10,H=(180+260*k);for(let i=0;i<4;i++)st([x,y+H*i/4,z],[x,y+H*(i+1)/4,z],a*Math.pow(1-i/4,1.4),a*Math.pow(1-(i+1)/4,1.4),c.map(v=>v*.62),4.2)}}}},
  shots:[{t:0,f:(T,c,u)=>[[-900+u*10,130,1500],[120,170,-100]]},{t:12,f:(T,c,u)=>orbit(-.5+u*.015,1000,mix(190,280,ss(0,20,u)),[c.ep[0]*.6+20,120,c.ep[1]*.6])},{t:32,low:1,f:(T,c,u)=>[[3,6+u*.5,640-u*5],[30,95,-200]]},{t:46,f:(T,c,u)=>orbit(2.5+u*.01,1150,230,[60,190,40])},{t:60,f:(T,c,u)=>[[1560,60,820-u*3],[300,120,-60]]}],
  sound:{wind:T=>.42*ss(2,14,T)*(1-.6*ss(36,52,T)),ice:T=>ss(8,20,T)*(1-ss(56,70,T)),hush:T=>.7*ss(6,30,T)}});
