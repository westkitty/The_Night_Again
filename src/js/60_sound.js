// ---- sound: the city's hum, the thing itself, and the same thing backwards ----
const SND={};
const audio={on:false,muted:false,async start(){if(this.on)return;const A=this.c=new(window.AudioContext||window.webkitAudioContext)();this.on=true;const g=(v=0,to)=>{const n=A.createGain();n.gain.value=v;n.connect(to);return n};
    this.comp=A.createDynamicsCompressor();this.comp.threshold.value=-16;this.comp.ratio.value=5;this.comp.connect(A.destination);this.master=g(this.muted?0:.85,this.comp);
    const ir=A.createBuffer(2,A.sampleRate*4,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.8)}const cv=A.createConvolver();cv.buffer=ir;cv.connect(this.master);this.wet=g(.5,cv);
    const nb=A.createBuffer(1,A.sampleRate*6,A.sampleRate),d=nb.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=(b+.02*(Math.random()*2-1))/1.02;d[i]=b*3.4}const N=A.sampleRate*.5|0;for(let i=0;i<N;i++){const k=i/N;d[i]=d[i]*Math.sqrt(k)+d[d.length-N+i]*Math.sqrt(1-k)}
    const loop=(buf,end,type,f,q=.6)=>{const s=A.createBufferSource();s.buffer=buf;s.loop=true;s.loopEnd=end;const fl=A.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;s.connect(fl);const v=g(0,this.master);fl.connect(v);v.connect(this.wet);s.start(0,Math.random()*2);return{g:v.gain,f:fl.frequency,r:s.playbackRate}};
    const e=5.5;this.city=loop(nb,e,'lowpass',420);this.rumble=loop(nb,e,'lowpass',85,.9);this.crush=loop(nb,e,'bandpass',620,.35);this.fire=loop(nb,e,'bandpass',1500,.3);
    const tone=(f,t,v)=>{const o=A.createOscillator();o.type=t;o.frequency.value=f;const k=g(v,this.humG);o.connect(k);o.start();return o};this.humG=g(0,this.master);tone(60,'sine',.5);tone(120,'sine',.4);tone(180,'triangle',.12);
    // sirens, far off and never together
    this.siren=g(0,this.wet);for(const[f,r,p]of[[620,.21,-.6],[540,.17,.5],[700,.27,.1]]){const o=A.createOscillator(),l=A.createOscillator(),lg=g(170,o.frequency),pn=A.createStereoPanner();o.type='triangle';o.frequency.value=f;l.frequency.value=r;l.connect(lg);pn.pan.value=p;const lp=A.createBiquadFilter();lp.frequency.value=900;o.connect(lp);lp.connect(pn);pn.connect(this.siren);o.start();l.start()}
    // what is left when everything else stops
    this.pad=g(0,this.wet);for(const[f,p]of[[55,0],[110,-.3],[164.81,.4],[220,-.6],[246.94,.6],[329.63,.1],[493.88,-.2]]){const o=A.createOscillator(),l=A.createOscillator(),v=g(.09*Math.pow(110/Math.max(f,80),.5),this.pad);o.frequency.value=f*(1+(Math.random()-.5)*.003);l.frequency.value=.03+Math.random()*.06;const lg=g(.045,v.gain);l.connect(lg);o.connect(v);o.start();l.start()}
    this.b={};await Promise.all(Object.keys(SND).map(async k=>{try{const r=atob(SND[k]),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);const f=await A.decodeAudioData(u.buffer);const v=A.createBuffer(f.numberOfChannels,f.length,f.sampleRate);for(let c=0;c<f.numberOfChannels;c++)v.copyToChannel(f.getChannelData(c).slice().reverse(),c);this.b[k]=[f,v]}catch(e){}}));
    const wl=(k,t,f)=>{if(this.b[k])this[k]=loop(this.b[k][0],this.b[k][0].duration,t,f)};wl('wind','lowpass',2600);wl('ocean','lowpass',4000);wl('rain','lowpass',5000)},
  mute(m){this.muted=m;if(this.on)this.master.gain.setTargetAtTime(m?0:.85,this.c.currentTime,.05)},
  hit(k,v=1,rate=1,back=false,pan=0){if(!this.on||!this.b||!this.b[k])return;const A=this.c,s=A.createBufferSource(),g=A.createGain(),p=A.createStereoPanner();s.buffer=this.b[k][back?1:0];s.playbackRate.value=rate;g.gain.value=v;p.pan.value=pan;s.connect(g);g.connect(p);p.connect(this.master);p.connect(this.wet);s.start()},
  thud(v,f=46,len=1.6){if(!this.on)return;const A=this.c,t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(f*2.4,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+len*.6);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g);g.connect(this.master);g.connect(this.wet);o.start();o.stop(t+len)},
  last:0,next:0,
  hear(s,F,speed,mode){if(!this.on)return;const t=this.c.currentTime,to=(p,v,k=.15)=>p.setTargetAtTime(v,t,k),e=s.e,T=s.T,P=s.glow[0],N=e?F.N(T):0,Q=Math.min(1,s.glow[1]*3),mv=mode=='stop'?0:1,rw=mode=='rewind';
    to(this.city.g,.34*P);to(this.humG.gain,e==9?.05*P:.012*P);to(this.siren.gain,e&&e!=9&&e!=8&&T>4&&!rw?.028*ss(4,10,T)*(1-ss(F.D-8,F.D+4,T))*mv:0,.6);
    const mt=e==3&&T<9?Math.pow(T/9,4):0,to2=e==5?s.tor[1]*.8:0,qk=e==1?ss(.5,3,T)*(1-ss(26,44,T)):0,sk=e==6?ss(1,4,T)*(1-ss(46,58,T)):0;
    to(this.rumble.g,mv*(1.5*N+1.4*qk+sk+1.6*mt+1.1*to2+(e==2?ss(6,26,T)*(1-ss(56,76,T))*1.5:0)+(e==3&&T>9?1.6*Math.exp(-(T-9)/9):0)));to(this.crush.g,mv*(.75*N+.3*to2+.15*qk+.25*mt));to(this.fire.g,mv*.2*Q);
    const r=rw?1.7:1;to(this.rumble.r,r);to(this.crush.r,r);if(this.wind){to(this.wind.g,.05+mv*(.6*to2+(e==7?.42*ss(2,14,T):0)+(e==3&&T>9?.4*Math.exp(-((T-10)**2)/8):0))+(e==9?.10*ss(30,60,T):0)+(e&&T>F.D?.08:0));to(this.wind.r,e==5?1.25:.9)}
    if(this.ocean)to(this.ocean.g,.07*ss(900,0,Math.abs(s.eye[2]-1600))+mv*(e==2?.9*ss(14,30,T)*(1-.6*ss(56,72,T)):0));if(this.rain)to(this.rain.g,mv*(e==5?.12*s.tor[1]:0));
    to(this.pad.gain,(e==9?.85*ss(26,58,T):e?.5*ss(F.D-2,F.D+6,T):0)*(rw?0:1)+(!e?.05:0),e?1.2:.8);
    if(mode=='run'&&e&&t>this.next&&N>.05){this.next=t+.25+1.2*Math.random()/(N+.3);this.hit('t'+(Math.random()*5|0),.18+.5*N,.45+.35*Math.random(),false,Math.random()*1.4-.7)}
    if(rw&&t>this.next&&N>.05){this.next=t+.3;this.hit('t'+(Math.random()*5|0),.3+.3*N,1.1+.5*Math.random(),true,Math.random()*1.4-.7)}
    // things that happen at an instant
    if(mode=='run'&&e&&T>this.last&&T-this.last<.5){const a=this.last,x=q=>a<q&&T>=q;if(e==3){if(x(9)){this.thud(1.2,30,5)}const d=Math.hypot(s.eye[0]-F.ep[0],s.eye[2]-F.ep[1])/520;if(x(9+d)){this.hit('t0',1.3,.4);this.hit('t3',1.2,.3);this.thud(1.3,26,6)}}
      if(e==9)for(const d of F.dist)if(x(d.t)){this.thud(.42,52,1.3);this.hit('t2',.10,1.7)}
      if(e==5&&s.flash>.8&&t>this.next){this.next=t+1.6;this.hit('t'+(Math.random()*5|0),.6,.8)}}
    this.last=T}
};
