// ---- sound: the city's hum, the thing itself, and the same thing backwards.
// an ending names the voices it needs and how loud each is at any moment; a voice is made when it is first needed and
// taken apart once it has been silent for a while. single sounds are drawn as waveforms, so each can be turned round ----
const SND={};
const SHOTS={ // name: [seconds, f(t, u, r, m)] t seconds, u 0..1 along, r() noise in -1..1, m a small memory
  step:[1.5,(t,u,r,m)=>{m.a=(m.a||0)*.985+r()*.12;return(Math.sin(2*PI*(34*t+5*(1-Math.exp(-t*16))))*Math.exp(-t*4.2)*1.1+m.a*Math.exp(-t*5))*Math.min(1,t*160)}],
  boom:[3.4,(t,u,r,m)=>{m.a=(m.a||0)*.992+r()*.09;return(Math.sin(2*PI*(27*t+9*(1-Math.exp(-t*7))))*Math.exp(-t*1.5)+m.a*1.5*Math.exp(-t*1.7))*Math.min(1,t*90)}],
  crack:[1.1,(t,u,r,m)=>{const g=Math.exp(-t*9)+.5*Math.exp(-Math.abs(t-.13)*60)+.35*Math.exp(-Math.abs(t-.29)*45);m.a=(m.a||0)*.6+r()*.5;return m.a*g*.8}],
  snap:[2.6,(t,u,r)=>(Math.sin(2*PI*t*(170-40*t))+.6*Math.sin(2*PI*t*421)+.4*Math.sin(2*PI*t*903))*Math.exp(-t*2.6)*.3+r()*Math.exp(-t*60)*.7], // a cable letting go
  ping:[1.8,(t,u,r)=>(Math.sin(2*PI*2210*t)*Math.exp(-t*7)+.6*Math.sin(2*PI*3547*t)*Math.exp(-t*10)+.4*Math.sin(2*PI*5803*t)*Math.exp(-t*16))*.28+r()*Math.exp(-t*140)*.3],
  shatter:[2,(t,u,r,m)=>{m.n=m.n||Array.from({length:18},()=>[Math.abs(r())*1.1,1800+Math.abs(r())*5200]);let s=r()*Math.exp(-t*22)*.3;for(const[a,f]of m.n)if(t>a)s+=Math.sin(2*PI*f*(t-a))*Math.exp(-(t-a)*13)*.12;return s}],
  groan:[5,(t,u,r,m)=>{const f=52+16*Math.sin(u*5)+9*Math.sin(u*13);m.p=(m.p||0)+f/22050;const q=m.p%1;m.l=(m.l||0)+((q*2-1)*(.6+.4*Math.sin(u*31))-(m.l||0))*.13;return m.l*Math.sin(PI*u)*.9}],
  call:[7,(t,u,r,m)=>{const f=mix(38,74,Math.sin(PI*Math.pow(u,.6)))*(1+.02*Math.sin(t*19));m.p=(m.p||0)+f/22050;const a=2*PI*m.p,e=Math.pow(Math.sin(PI*Math.pow(u,.7)),1.2);m.n=(m.n||0)*.95+r()*.05;return e*(Math.sin(a)*.6+.35*Math.sin(a*2+2*Math.sin(a*.5))+.22*Math.sin(a*3.01)+.12*Math.sin(a*7.03)+m.n*1.2*(.5+.5*Math.sin(a)))}],
  chirp:[.7,(t,u,r,m)=>{const k=Math.floor(t*9),q=t*9-k;if(k>4)return 0;const f=3100+500*Math.sin(k*2.3)+900*q;m.p=(m.p||0)+f/22050;return Math.sin(2*PI*m.p)*Math.sin(PI*q)*.25}],
  drip:[.5,(t)=>Math.sin(2*PI*(820*t+520*t*t))*Math.exp(-t*17)*.4],
  steam:[2.6,(t,u,r,m)=>{m.a=(m.a||0)*.4+r()*.6;return(r()-m.a*.5)*Math.sin(PI*Math.pow(u,.35))*Math.exp(-t*.8)*.4}],
  relay:[.6,(t,u,r)=>(r()*Math.exp(-t*90)+Math.sin(2*PI*96*t)*Math.exp(-t*12)*.8)*.8],
  bell:[6,(t)=>[1,2.01,2.76,3.9,5.4].reduce((s,k,i)=>s+Math.sin(2*PI*131*k*t)*Math.exp(-t*(.55+i*.5))/(i+1.6),0)*.5],
  horn:[4,(t,u)=>(Math.sin(2*PI*87*t)+.6*Math.sin(2*PI*174.6*t)+.4*Math.sin(2*PI*262*t)+.2*Math.sin(2*PI*349*t))*Math.min(1,u*9,(1-u)*5)*.34],
  chord:[9,(t,u)=>[98,146.8,220,277.2,415.3].reduce((s,f,i)=>s+Math.sin(2*PI*f*t+1.6*Math.sin(2*PI*(.21+i*.07)*t))*Math.min(1,Math.max(0,u*9-i*.9)),0)*Math.sin(PI*Math.pow(u,.5))*.17],
  // a small old dog, made very large. drawn, not recorded: nothing here pretends to be his real voice
  sniff:[.34,(t,u,r,m)=>{m.a=(m.a||0)*.55+r()*.45;m.b=(m.b||0)*.93+m.a*.07;return(m.a-m.b*2.2)*Math.pow(Math.sin(PI*Math.pow(u,.7)),2)*.75}],
  sneeze:[1.25,(t,u,r,m)=>{m.a=(m.a||0)*.5+r()*.5;const i=t<.62?Math.pow(t/.62,2.4)*.28*(.6+.4*Math.sin(t*52)):0,x=t>.68?Math.exp(-(t-.68)*8.5):0;m.p=(m.p||0)+(540-430*sat((t-.68)*3))/22050;return m.a*i+x*(m.a*1.1+.55*Math.sin(2*PI*m.p))*Math.min(1,Math.max(0,t-.68)*70)}],
  huff:[1.7,(t,u,r,m)=>{m.a=(m.a||0)*.90+r()*.16;return m.a*Math.pow(Math.sin(PI*Math.pow(u,.45)),1.4)*1.1}],
  grumble:[1.5,(t,u,r,m)=>{const f=92+22*Math.sin(u*4)-26*u;m.p=(m.p||0)+f/22050;const q=m.p%1;m.l=(m.l||0)+((q<.35?1:-.5)*(.7+.3*r())-(m.l||0))*.16;return m.l*Math.sin(PI*u)*.6}],
  collar:[.9,(t,u,r,m)=>{let s=0;for(const[a,f]of[[0,3100],[.07,4300],[.19,3650],[.31,5100],[.47,3300]])if(t>a)s+=Math.sin(2*PI*f*(t-a))*Math.exp(-(t-a)*22)*.2;return s}],
  scratch:[.16,(t,u,r,m)=>{m.a=(m.a||0)*.7+r()*.3;return m.a*Math.sin(PI*u)*.8}]};
const drawShot=(k,rate=22050)=>{const[len,f]=SHOTS[k],n=len*rate|0,d=new Float32Array(n),R=rng(k.length*977+k.charCodeAt(0)*31+k.charCodeAt(1)),m={},r=()=>R()*2-1;for(let i=0;i<n;i++)d[i]=f(i/rate,i/n,r,m)*Math.min(1,(n-i)/300);return d};
// long sounds. each is given somewhere to go, and gives back what has to be stopped, and what may be bent
const VOICE={
  noise:(a,type,f,q=.6,rate=1,buf='nb')=>{const A=a.c,s=A.createBufferSource();s.buffer=buf=='nb'?a.nb:a.b[buf]&&a.b[buf][0];if(!s.buffer)return null;s.loop=true;s.loopEnd=buf=='nb'?5.5:s.buffer.duration;s.playbackRate.value=rate;const l=A.createBiquadFilter();l.type=type;l.frequency.value=f;l.Q.value=q;s.connect(l);s.start(0,(a.vn=(a.vn||0)+.37)%2);return{out:l,stop:[s],rate:s.playbackRate,base:rate,f:l.frequency}},
  lfo:(a,p,f,d)=>{const A=a.c,o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.value=d;o.connect(g);g.connect(p);o.start();return o},
  tones:(a,l,type='sine')=>{const A=a.c,out=A.createGain(),stop=[];for(const[f,v,w=.1,d=0]of l){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(out);o.start();stop.push(o);if(d)stop.push(VOICE.lfo(a,o.frequency,w,f*d));else stop.push(VOICE.lfo(a,g.gain,w,v*.45))}return{out,stop}}};
const VOICES={
  rumble:a=>VOICE.noise(a,'lowpass',85,.9),crush:a=>VOICE.noise(a,'bandpass',620,.35),fire:a=>VOICE.noise(a,'bandpass',1500,.3),wash:a=>{const v=VOICE.noise(a,'lowpass',900);v.stop.push(VOICE.lfo(a,v.f,.13,420));return v},
  wind:a=>VOICE.noise(a,'lowpass',2600,.6,.9,'wind'),ocean:a=>VOICE.noise(a,'lowpass',4000,.6,1,'ocean'),rain:a=>VOICE.noise(a,'lowpass',5000,.6,1,'rain'),
  gale:a=>{const v=VOICE.noise(a,'bandpass',430,1.1,1.5,'wind');if(v){v.stop.push(VOICE.lfo(a,v.f,.09,160))}return v},
  howl:a=>{const v=VOICE.noise(a,'bandpass',310,9);v.stop.push(VOICE.lfo(a,v.f,.17,90),VOICE.lfo(a,v.f,.41,40));return v},
  hush:a=>VOICE.noise(a,'highpass',3800,.4,.7),roar:a=>VOICE.noise(a,'lowpass',240,1.4,1.7),hiss:a=>{const v=VOICE.noise(a,'highpass',2600,.8,1.6);v.stop.push(VOICE.lfo(a,v.f,.31,900));return v},leaves:a=>{const v=VOICE.noise(a,'bandpass',5200,.5,1.2);v.stop.push(VOICE.lfo(a,v.f,.11,1500));return v},
  deep:a=>VOICE.tones(a,[[32.7,.5,.05],[41.2,.4,.07],[65.4,.14,.11]]),magma:a=>{const v=VOICE.noise(a,'lowpass',150,3,.6);v.stop.push(VOICE.lfo(a,v.f,.7,60));return v},
  crickets:a=>{const v=VOICE.tones(a,[[4180,.05,13],[4420,.04,11.3],[3960,.03,15.1]]);return v},
  tension:a=>VOICE.tones(a,[[73.4,.2,.05],[77.8,.16,.07],[110,.08,.03],[466,.012,.21]]),
  singing:a=>VOICE.tones(a,[[196,.10,.11,.004],[293.7,.08,.07,.005],[440,.06,.13,.003],[554.4,.045,.09,.004],[831,.02,.17,.003]]), // the first ones who came
  engine:a=>VOICE.tones(a,[[27.5,.55,.13,.01],[36.7,.42,.09,.02],[55.2,.24,.21,.01],[82.1,.12,.31,.02],[123.9,.05,.4,.03]],'triangle'),
  weave:a=>VOICE.tones(a,[[61,.12,3.1],[92.5,.09,4.7],[187,.05,6.3],[739,.015,7.9]],'sawtooth'),
  pull:a=>VOICE.tones(a,[[24.5,.6,.05,.05],[49.3,.35,.08,.08],[98.7,.12,.06,.12],[1480,.012,.04,.3]]),
  arcs:a=>{const v=VOICE.noise(a,'bandpass',2400,4,2);v.stop.push(VOICE.lfo(a,v.f,31,1300));return v},
  breath:a=>{const v=VOICE.noise(a,'bandpass',360,.8,.8);v.stop.push(VOICE.lfo(a,v.f,.36,150));return v},
  sap:a=>{const v=VOICE.noise(a,'bandpass',190,6,.5);v.stop.push(VOICE.lfo(a,v.f,.23,90));return v},
  siren:a=>{const A=a.c,out=A.createGain(),stop=[];for(const[f,r,p]of[[620,.21,-.6],[540,.17,.5],[700,.27,.1]]){const o=A.createOscillator(),pn=A.createStereoPanner(),lp=A.createBiquadFilter();o.type='triangle';o.frequency.value=f;pn.pan.value=p;lp.frequency.value=900;o.connect(lp);lp.connect(pn);pn.connect(out);o.start();stop.push(o,VOICE.lfo(a,o.frequency,r,170))}return{out,stop,wet:1}},
  pad:a=>{const A=a.c,out=A.createGain(),stop=[];for(const[f,p]of[[55,0],[110,-.3],[164.81,.4],[220,-.6],[246.94,.6],[329.63,.1],[493.88,-.2]]){const o=A.createOscillator(),v=A.createGain(),k=.09*Math.pow(110/Math.max(f,80),.5);v.gain.value=k;o.frequency.value=f*(1+Math.sin(f)*.0015);o.connect(v);v.connect(out);o.start();stop.push(o,VOICE.lfo(a,v.gain,.03+(f%7)*.009,.045))}return{out,stop,wet:1}},
  creak:a=>{const v=VOICE.noise(a,'bandpass',145,14,.7);v.stop.push(VOICE.lfo(a,v.f,.19,55),VOICE.lfo(a,v.f,.53,22));return v},
  ice:a=>{const v=VOICE.tones(a,[[1174,.03,.31,.002],[1760,.022,.47,.003],[2637,.012,.71,.002],[3520,.007,1.1,.002]]);return v},
  crackle:a=>{const v=VOICE.noise(a,'bandpass',3400,2.2,2.4);v.stop.push(VOICE.lfo(a,v.f,17,1700),VOICE.lfo(a,v.f,5.3,900));return v},
  birds:a=>VOICE.tones(a,[[3120,.018,5.1,.07],[2790,.014,3.7,.05],[3680,.010,6.9,.09]]),
  hum:a=>VOICE.tones(a,[[60,.5,.01],[120,.4,.013],[180,.12,.017]]),city:a=>VOICE.noise(a,'lowpass',420)};
const audio={on:false,muted:false,v:{},live:0,last:0,next:0,async start(){if(this.on)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const A=this.c=new C();this.on=true;const g=(v=0,to)=>{const n=A.createGain();n.gain.value=v;n.connect(to);return n};
    this.comp=A.createDynamicsCompressor();this.comp.threshold.value=-16;this.comp.ratio.value=5;this.comp.connect(A.destination);this.master=g(this.muted?0:.85,this.comp);
    const R=rng(9),ir=A.createBuffer(2,A.sampleRate*4,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*Math.pow(1-i/d.length,2.8)}const cv=A.createConvolver();cv.buffer=ir;cv.connect(this.master);this.wet=g(.5,cv);
    const nb=this.nb=A.createBuffer(1,A.sampleRate*6,A.sampleRate),d=nb.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=(b+.02*(R()*2-1))/1.02;d[i]=b*3.4}const N=A.sampleRate*.5|0;for(let i=0;i<N;i++){const k=i/N;d[i]=d[i]*Math.sqrt(k)+d[d.length-N+i]*Math.sqrt(1-k)}
    this.b={};await Promise.all(Object.keys(SND).map(async k=>{try{const r=atob(SND[k]),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);const f=await A.decodeAudioData(u.buffer);this.keep(k,f)}catch(e){}}))},
  keep(k,f){const A=this.c,v=A.createBuffer(f.numberOfChannels,f.length,f.sampleRate);for(let c=0;c<f.numberOfChannels;c++)v.copyToChannel(f.getChannelData(c).slice().reverse(),c);this.b[k]=[f,v]},
  mute(m){this.muted=m;if(this.on)this.master.gain.setTargetAtTime(m?0:.85,this.c.currentTime,.05)},
  sleep(x){if(this.on)x?this.c.suspend():this.c.resume()},
  // everything let go of, for whoever has only borrowed it
  end(){if(!this.on)return;for(const k in this.v)this.drop(k);this.on=false;const c=this.c;this.c=null;this.b=null;return c.close()},
  drop(k){const v=this.v[k];if(!v)return;for(const s of v.stop){try{s.stop()}catch(e){}s.disconnect()}v.out.disconnect();v.g.disconnect();delete this.v[k]},
  to(p,v,k=.15){p.setTargetAtTime(v,this.c.currentTime,k)},
  hit(k,v=1,rate=1,back=false,pan=0){if(!this.on||!this.b)return;const A=this.c;if(!this.b[k]&&SHOTS[k]){const d=drawShot(k),f=A.createBuffer(1,d.length,22050);f.copyToChannel(d,0);this.keep(k,f)}if(!this.b[k]||this.live>40)return;this.live++;
    const s=A.createBufferSource(),g=A.createGain(),p=A.createStereoPanner();s.buffer=this.b[k][back?1:0];s.playbackRate.value=rate;g.gain.value=v;p.pan.value=Math.max(-1,Math.min(1,pan));s.connect(g);g.connect(p);p.connect(this.master);p.connect(this.wet);s.onended=()=>{this.live--;s.disconnect();g.disconnect();p.disconnect()};s.start()},
  thud(v,f=46,len=1.6){this.hit('boom',v,f/27*(1.6/len)**.3)},
  // how loud every voice ought to be at this moment. the same moment always gives the same answer
  want(s,F,mode){const e=s.e,T=s.T,P=s.glow[0],N=e?F.N(T):0,Q=Math.min(1,s.glow[1]*3),mv=mode=='stop'?0:1,rw=mode=='rewind',w={city:.34*P,hum:.012*P,ocean:.07*ss(900,0,Math.abs(s.eye[2]-1600)),wind:.05+.05*ss(150,700,s.eye[1]),pad:e?0:.05,rumble:0,crush:0,fire:0};
    if(e){for(const c of F.parts){const t=T-c.t0;if(t<0)continue;const S=c.E.sound,o={P,c,d:c.d,F},q=S.quiet?0:1;w.rumble+=mv*1.5*N*q;w.crush+=mv*.75*N*q;
        for(const k in S)if(VOICES[k]&&typeof S[k]=='function')w[k]=(w[k]||0)+Math.max(0,S[k](t,o,s))*(k=='pad'||k=='hush'||k=='birds'?rw?0:1:mv);
        if(S.alarms&&!rw)w.siren=Math.max(w.siren||0,.028*ss(4,10,t)*(1-ss(c.E.D-8,c.E.D+4,t))*mv);if(!S.pad)w.pad=Math.max(w.pad,.5*ss(c.E.D-2,c.E.D+6,t)*(rw?0:1))}
      w.fire+=mv*.2*Q;if(T>F.D)w.wind+=.08}return w},
  hear(s,F,speed,mode){if(!this.on||!this.b)return;const t=this.c.currentTime,w=this.want(s,F,mode),rw=mode=='rewind',e=s.e,T=s.T;this.level=w;
    for(const k in w){let v=this.v[k];if(!v&&w[k]>.0015){const n=VOICES[k](this);if(!n)continue;const g=this.c.createGain();g.gain.value=0;n.out.connect(g);if(!n.wet)g.connect(this.master);g.connect(this.wet);v=this.v[k]=Object.assign(n,{g,t})}if(!v)continue;if(w[k]>.0015)v.t=t;this.to(v.g.gain,w[k],k=='pad'?1:.15);if(v.rate)this.to(v.rate,v.base*(rw?1.7:Math.max(.5,Math.min(1.5,.5+speed*.5))))}
    for(const k in this.v){if(!(k in w))this.to(this.v[k].g.gain,0,.3);if(t-this.v[k].t>5)this.drop(k)}
    const N=e?F.N(T):0,quiet=e&&F.parts.every(c=>c.E.sound.quiet),moving=mode!='stop'&&e;
    if(moving&&!quiet&&t>this.next&&N>.05){const R=hq(Math.floor(T*4),1),R2=hq(Math.floor(T*4),2);this.next=t+(rw?.3:.25+1.2*R/(N+.3));this.hit('t'+(R2*5|0),rw?.3+.3*N:.18+.5*N,rw?1.1+.5*R:.45+.35*R,rw,R*1.4-.7)}
    // things that happen at an instant, forward or back
    const a=this.last,d=T-a;if(moving&&Math.abs(d)>0&&Math.abs(d)<1.2){const lo=Math.min(a,T),hi=Math.max(a,T);
      for(const c of F.parts){const x=q=>lo-c.t0<q&&hi-c.t0>=q;if(c.cues===undefined)c.cues=c.E.cues?c.E.cues(c):[];let n=0;for(const[q,k,v=1,r=1,p=0]of c.cues)if(x(q)&&n++<5)this.hit(k,v,r*(rw?1.15:1),rw,p);if(!rw&&c.E.hit)c.E.hit(this,x,c,s)}
      if(!rw&&F.parts.some(c=>c.E.sound.thunder)&&s.flash>.6&&t>this.next){this.next=t+1.3;this.hit('crack',.35,.6);this.hit('t'+(hq(Math.floor(T),3)*5|0),.6,.7)}}
    this.last=T}
};
