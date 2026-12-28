// ---- time, hands, and the order of the night ----
const $=s=>document.querySelector(s),calmQ=matchMedia('(prefers-reduced-motion: reduce)');
const st={mode:'alive',e:0,T:0,C:0,C0:0,F:null,ct:0,calmT:0,armed:0,want:0,order:[1,2,4,3,5,6,7,8,9],n:0,first:true,rw:0,rwLen:8,rwFrom:0,eye:[1640,120,2750],look:[250,110,500],started:false,frozen:false,rate:1};
let city,lastNow=0,awake=6;
const keys=new Set();
function strike(e,ep,S){
  const z0=coast(ep[0])-140;ep=[Math.max(-1900,Math.min(1900,ep[0])),Math.max(-1900,Math.min(z0,ep[1]))];
  st.F=fates(city,e,ep,S);upload(st.F);st.e=e;st.T=0;st.C0=st.C;st.mode='run';st.ct=0;st.frozen=false;st.armed=0;st.first=false;audio.last=0;const i=st.order.indexOf(e);if(i>=0)st.n=(i+1)%9;menu();say(ENDS[e].name)}
function rewind(){if(!st.e||st.mode=='rewind')return;st.mode='rewind';st.frozen=false;st.rw=0;st.rwFrom=st.T;st.rwLen=(st.e==9?12:8)*(calmQ.matches?1.4:1)*Math.min(1,.35+st.T/40);menu();if(st.e==9)say('')}
function calm(){st.e=0;st.T=0;st.C=st.C0;st.mode='alive';st.calmT=0;st.F=null;menu();if(st.want){arm(st.want);st.want=0}}
function arm(e){if(st.mode!='alive'){st.want=e;if(st.mode!='rewind')rewind();menu();return}st.armed=e;st.calmT=0;menu();say(ENDS[e].name,'Touch the city. Hold for something larger.')}
function advance(dt){
  if(st.mode=='alive'){st.C+=dt;st.calmT+=dt;st.ct+=dt;const wait=st.armed?9:st.first?26:15;if(st.calmT>wait&&!press&&!busy()){const e=st.armed||st.order[st.n];strike(e,[(Math.random()-.5)*900+60,(Math.random()-.5)*800+150],.8+Math.random()*.5)}}
  else if(st.mode=='run'){st.rate=mix(st.rate,st.frozen?0:1,1-Math.exp(-dt*9));if(st.frozen&&st.rate<.02)st.rate=0;const d=dt*st.rate;st.T+=d;st.ct+=d;if(!st.frozen){const E=ENDS[st.e];if(st.T>E.D+E.still)rewind()}}
  else{st.rw+=dt/st.rwLen;const k=sat(st.rw),f=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;st.T=st.rwFrom*(1-f);if(k>=1){st.rate=1;calm()}}
  if(st.e)st.C=st.C0+st.T}
// while someone is flying or choosing, nothing starts by itself
const busy=()=>cam.own&&(keys.size>0||performance.now()-cam.used<6000)||document.body.classList.contains('choosing');
// ---- the camera. it belongs to whoever touches it, and time has no say in where it goes ----
const cam={own:false,used:0,yaw:0,pitch:0,sYaw:0,sPitch:0,vel:[0,0,0],piv:null,dist:900,sDist:900,at:0,hold:0};
const facing=(y,p)=>[Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p)];
const angles=d=>[Math.atan2(d[0],-d[2]),Math.asin(Math.max(-1,Math.min(1,d[1])))];
function take(){cam.used=performance.now();if(cam.own)return;const d=V.norm(V.sub(st.look,st.eye));[cam.yaw,cam.pitch]=angles(d);cam.sYaw=cam.yaw;cam.sPitch=cam.pitch;cam.own=true;cam.vel=[0,0,0];cam.piv=null;menu()}
function guide(){cam.own=false;cam.piv=null;cam.vel=[0,0,0];cam.hold=0;menu()}
// what is in the middle of the view, to turn about
function hit(o,d,far=5000){let t=6;while(t<far){const p=V.add(o,V.mul(d,t));if(p[1]<=0)return t;const li=(!st.e||st.e==9||st.T<4)&&city.byBlock.get(Math.floor(p[0]/PX)+','+Math.floor(p[2]/PZ));if(li)for(const b of li)if(b.kind<2&&p[1]<b.H&&Math.abs(p[0]-b.x)<b.wx&&Math.abs(p[2]-b.z)<b.wz)return t;t+=Math.max(4,Math.min(24,t*.02))}return 0}
function pivot(){const d=facing(cam.yaw,cam.pitch),t=hit(st.eye,d)||1100;cam.dist=cam.sDist=Math.max(30,Math.min(2600,t));cam.piv=V.add(st.eye,V.mul(d,cam.dist))}
function turn(dx,dy){take();const flying=[...keys].some(k=>'wasdqe'.includes(k)||k.startsWith('Arrow'));if(flying)cam.piv=null;else if(!cam.piv)pivot();
  const k=.0042;cam.yaw+=dx*k*(cam.piv?1:-.75);cam.pitch+=dy*k*(cam.piv?-.8:.7);cam.pitch=Math.max(-1.5,Math.min(cam.piv?.35:1.45,cam.pitch))}
function pan(dx,dy){take();if(!cam.piv)pivot();const d=facing(cam.sYaw,cam.sPitch),s=V.norm(V.cross(d,[0,1,0])),u=V.cross(s,d),k=cam.dist*.00135;cam.piv=V.add(cam.piv,V.add(V.mul(s,-dx*k),V.mul(u,dy*k)));cam.piv[1]=Math.max(0,Math.min(900,cam.piv[1]))}
function zoom(k){take();if(!cam.piv)pivot();cam.dist=Math.max(14,Math.min(4200,cam.dist*k));if(k<1&&cam.dist<26){cam.piv=V.add(cam.piv,V.mul(facing(cam.yaw,cam.pitch),12))}}
function keepOut(p){ // the ground is solid; so is a building while it is still a building
  p[0]=Math.max(-5200,Math.min(5200,p[0]));p[2]=Math.max(-5200,Math.min(5200,p[2]));p[1]=Math.max(p[2]>coast(p[0])?1.5:2.2,Math.min(1050,p[1]));
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const li=city.byBlock.get(Math.floor(p[0]/PX+i*.12)+','+Math.floor(p[2]/PZ+j*.12));if(li)for(const b of li){if(b.kind>1)continue;const f=st.F&&st.F.F[b.id];if(f&&f.m&&st.T>f.tc)continue;const ax=b.wx+2.5-Math.abs(p[0]-b.x),az=b.wz+2.5-Math.abs(p[2]-b.z),ay=b.H+3-p[1];if(ax>0&&az>0&&ay>0){if(ay<ax&&ay<az)p[1]+=ay;else if(ax<az)p[0]+=ax*Math.sign(p[0]-b.x||1);else p[2]+=az*Math.sign(p[2]-b.z||1)}}}
  if(st.e==2){const y=seaY(st.F,st.T,p[0],p[2])+3;if(p[1]<y)p[1]=y}return p}
function camera(dt){
  const on=(a,b)=>keys.has(a)||keys.has(b)?1:0,fx=on('d','ArrowRight')-on('a','ArrowLeft'),fz=on('w','ArrowUp')-on('s','ArrowDown'),fy=on('e','PageUp')-on('q','PageDown');
  if(fx||fz||fy){take();cam.piv=null}
  if(cam.own&&performance.now()-cam.used>150000&&!busy())guide(); // left alone for a good while, it goes back to showing people round
  if(cam.own){
    const e=1-Math.exp(-dt*16);cam.sYaw+=(cam.yaw-cam.sYaw)*e;cam.sPitch+=(cam.pitch-cam.sPitch)*e;const d=facing(cam.sYaw,cam.sPitch);
    if(cam.piv){cam.sDist+=(cam.dist-cam.sDist)*(1-Math.exp(-dt*9));st.eye=V.sub(cam.piv,V.mul(d,cam.sDist));const y=st.eye[1];keepOut(st.eye);if(st.eye[1]>y+.5&&cam.pitch>-.02)cam.pitch-=dt*.3;cam.vel=[0,0,0]}
    else{const s=V.norm(V.cross(d,[0,1,0])),v=(keys.has('Shift')?520:130)*(.35+.65*sat(st.eye[1]/160)),w=V.mul(V.add(V.add(V.mul(d,fz),V.mul(s,fx)),[0,fy,0]),v);
      cam.vel=V.mix(cam.vel,w,1-Math.exp(-dt*(fx||fz||fy?4:5.5)));st.eye=keepOut(V.add(st.eye,V.mul(cam.vel,dt)))}
    st.look=V.add(st.eye,V.mul(d,800))}
  else{ // the guided flight, which waits whenever time is being handled
    const still=st.frozen||st.mode=='rewind'||scrub>0;if(st.mode=='alive')cam.at+=dt;cam.hold=still?1:Math.max(0,cam.hold-dt*.4);
    if(!still){let[p,l]=stand(st.F,st.e,st.T,st.ct,cam.at);const near=st.e==9&&st.ct>66;
      if(!near&&Math.abs(p[0])>18){const i=Math.floor(p[0]/PX)+32,j=Math.floor(p[2]/PZ)+32;let h=0;if(!st.e||st.T<12||st.e==9||st.e==7)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)h=Math.max(h,city.roof[(j+b)*64+i+a]||0);p=[p[0],Math.max(p[1],h+24),p[2]]}
      const k=1-Math.exp(-dt*(near?.9:st.mode=='alive'?.6:.8)*(1-.7*cam.hold));st.eye=V.mix(st.eye,p,k);st.look=V.mix(st.look,l,k);if(st.e==2){const y=seaY(st.F,st.T,st.eye[0],st.eye[2])+14;if(st.eye[1]<y)st.eye=[st.eye[0],y,st.eye[2]]}}}
  // the ground's own movement reaches whoever is watching
  let sh=0;if(st.e&&!st.frozen&&st.mode=='run'){sh=st.F.N(st.T)*.45;if(st.e==1)sh+=ss(1,3,st.T)*(1-ss(22,42,st.T))*.7;if(st.e==3&&st.T>9){const a=st.T-9-Math.hypot(st.eye[0]-st.F.ep[0],st.eye[2]-st.F.ep[1])/520;if(a>0)sh+=4*Math.exp(-a*1.1)}}
  sh*=(calmQ.matches?.1:1)*(cam.own?.45:1);const c=st.C,w=(a,p)=>Math.sin(c*a+p)*.6+Math.sin(c*a*1.73+p*2.1)*.4;const e=V.add(st.eye,[w(19,0)*sh*.5,w(23,1)*sh*.6,w(17,2)*sh*.5]);
  const d=V.norm(V.add(V.norm(V.sub(st.look,st.eye)),V.mul([w(13,3),w(15,4),w(12,5)],sh*.0022)));
  return{eye:e,dir:d,up:[0,1,0]}}
let fade=0,lastT=0,lastE=0;
function picture(c,now,out,dt){const s=moment(st.F,st.e,st.T,st.C,calmQ.matches);Object.assign(s,c);s.rew=st.mode=='rewind'?Math.sin(PI*sat(st.rw))*(calmQ.matches?.2:1):0;near(s);s.now=now;s.fade=fade;s.zoom=out[0]<out[1]?.78:1;
  const rush=Math.abs(st.T-lastT)/Math.max(dt,.004);s.keep=st.e!=lastE?0:mix(.90,.45,sat((rush-1.2)/7));if(s.fl[3]>.05)s.keep*=.4;lastT=st.T;lastE=st.e;render(s,out);return s}
// close to the one window the eye closes down again
function near(s){if(s.e!=9)return;const d=Math.hypot(s.eye[0]-62,s.eye[1]-306,s.eye[2]-64);s.exp=mix(s.exp,.62,ss(150,16,d))}
// ---- keeping pace: a few fixed sizes, quick to step down, slow to step up, and never twice into the same wall ----
const TIERS=[1,.86,.74,.62,.5,.4];let tier=0,ftime=12,slow=0,good=0,wall=-1,step=1/60;
function pace(raw){if(raw>250){slow=good=0;return}ftime+=(raw-ftime)*.08;
  if(ftime>21){good=0;if(++slow>40&&tier<TIERS.length-1){wall=tier;tier++;slow=0;ftime=14}}else{slow=Math.max(0,slow-2);if(ftime<12.5||(ftime<17.4&&ftime>15.8)){if(++good>1500&&tier>0&&tier-1!=wall){tier--;good=0}}else good=0}}
function frame(ms){
  requestAnimationFrame(frame);if(manual)return;const now=ms/1000,raw=Math.max(.001,now-lastNow);lastNow=now;if(ms>3000)pace(raw*1000);
  // follow the screen's own beat, not the jitter in when we are told about it
  step+=(Math.min(raw,.05)-step)*.12;const dt=Math.abs(raw-step)<step*.45?step:Math.min(raw,.05);
  const dpr=Math.min(devicePixelRatio||1,2),W=Math.round(innerWidth*dpr),H=Math.round(innerHeight*dpr);if(canvas.width!=W||canvas.height!=H){canvas.width=W;canvas.height=H}
  const k=Math.min(1,Math.sqrt(1.5e6/(W*H)))*TIERS[tier];sizeGL(Math.round(W*k/8)*8,Math.round(H*k/8)*8);
  if(st.started)advance(dt);else{cam.at+=dt*-.4;st.C+=dt}
  scrub=Math.max(0,scrub-dt);fade=Math.min(st.started?1:.62,fade+dt*.5);
  const s=picture(camera(dt),now%64,[W,H],dt);audio.hear(s,st.F,1,st.mode=='rewind'?'rewind':st.frozen?'stop':'run');chrome(dt)}
// ---- hands ----
let press=null,scrub=0,two=null;const ring=$('#ring'),touches=new Map();
function ground(x,y){const c=camera(0),r=V.norm(V.cross(c.dir,[0,1,0])),u=V.cross(r,c.dir),f=FOV*(innerWidth<innerHeight?.78:1),nx=(x/innerWidth*2-1)*innerWidth/innerHeight/f,ny=(1-y/innerHeight*2)/f,d=V.norm(V.add(c.dir,V.add(V.mul(r,nx),V.mul(u,ny))));
  const t=hit(c.eye,d,7000)||1500;return[c.eye[0]+d[0]*t,c.eye[2]+d[2]*t]}
const spread=()=>{const[a,b]=[...touches.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1]),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}};
canvas.addEventListener('pointerdown',e=>{if(!st.started)return begin();wake();canvas.focus({preventScroll:true});try{canvas.setPointerCapture(e.pointerId)}catch(_){}touches.set(e.pointerId,[e.clientX,e.clientY]);
  if(touches.size==2){press=null;ring.style.opacity=0;two=spread();return}if(touches.size>2)return;press={x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,t:performance.now(),drag:false,pan:e.button==2||e.button==1||e.shiftKey,main:e.button==0}});
canvas.addEventListener('pointermove',e=>{wake();if(touches.has(e.pointerId))touches.set(e.pointerId,[e.clientX,e.clientY]);
  if(touches.size==2&&two){const n=spread();zoom(Math.pow(two.d/Math.max(n.d,1),1.15));pan(n.x-two.x,n.y-two.y);two=n;return}
  if(!press)return;const dx=e.clientX-press.px,dy=e.clientY-press.py;if(!press.drag&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>5){press.drag=true;ring.style.opacity=0;document.body.classList.add('hold');take();cam.piv=null}
  if(press.drag){press.pan?pan(dx,dy):turn(dx,dy)}press.px=e.clientX;press.py=e.clientY});
const lift=e=>{touches.delete(e.pointerId);if(touches.size<2)two=null;document.body.classList.remove('hold');const p=press;press=null;ring.style.opacity=0;if(!p||p.drag||p.pan||!p.main||e.type=='pointercancel')return;const held=performance.now()-p.t;
  if(st.mode=='alive')strike(st.armed||st.order[st.n],ground(p.x,p.y),.55+sat(held/2400));else if(st.mode=='run'&&held<350)freeze()};
canvas.addEventListener('pointerup',lift);canvas.addEventListener('pointercancel',lift);canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{e.preventDefault();if(!st.started)return;wake();const u=e.deltaMode==1?16:e.deltaMode==2?300:1;zoom(Math.exp(Math.max(-120,Math.min(120,e.deltaY*u))*(e.ctrlKey?.010:.0018)))},{passive:false});
const span=()=>st.e==9?Math.max(92,st.T):st.e?ENDS[st.e].D+ENDS[st.e].still-.1:60;
function to(t){if(!st.e||st.mode!='run')return;st.frozen=true;st.rate=0;scrub=.6;st.T=Math.max(.01,Math.min(span(),t));menu()}
function freeze(){if(st.mode!='run')return;st.frozen=!st.frozen;menu()}
function begin(){if(st.started)return;st.started=true;st.calmT=0;document.body.classList.add('on');audio.start();canvas.focus();wake();say('','Drag to turn. Scroll to move closer. W A S D to fly.')}
function full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.length==1?e.key.toLowerCase():e.key,onb=e.target.closest&&e.target.closest('button,input');wake();
  if(!st.started){if(k=='Enter'||k==' '){e.preventDefault();begin()}return}
  if(k>='1'&&k<='9')arm(+k);else if(k==' '&&!onb){e.preventDefault();freeze()}else if(k=='r')rewind();else if(k=='f')full();else if(k=='m')mute();else if(k=='c')guide();else if(k=='Escape')unfold(false);
  else if(k=='['||k==']'){if(st.mode=='run')to(st.T+(k=='['?-.5:.5))}else if(k=='Enter'&&!onb&&st.mode=='alive')strike(st.armed||st.order[st.n],ground(innerWidth/2,innerHeight/2),1);
  else if(!(onb&&onb.type=='range')&&('wasdqe'.includes(k)||/^(Arrow|Page|Shift)/.test(k))){keys.add(k);if(k!='Shift')e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.key.length==1?e.key.toLowerCase():e.key));addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>keys.clear());
// ---- one button in the corner, and what unfolds from it ----
const dial=$('#dial'),fan=$('#fan'),hub=$('#hub'),line=$('#line'),tag=$('#name'),back0=$('#back0');let sayT=0;
const ICON={1:'M2 11h4l2-5 3 10 3-8 2 3h4',2:'M2 14c3 0 3-7 8-7 4 0 5 3 5 5-2-2-5-1-5 2 0 2 2 3 4 3h6M2 18h6',3:'M3 3l8 8M7 2l5 5M2 7l5 5M15.500 11a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9',4:'M11 2c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 3 4 1-2 2-5 1-9',5:'M3 4h16M5 8h12M8 12h8M10 16h4M11 19h1',6:'M2 6h5l1 5 2 7M20 6h-5l-1 5-2 7M7 6l1-3M15 6l-1-3',7:'M11 2v18M3.200 6.500l15.600 9M3.200 15.500l15.600-9M8.500 3.500L11 6l2.500-2.500M8.500 18.500L11 16l2.500 2.500',8:'M4 19C4 9 9 4 19 3c0 10-4 14-12 13M4 19c2-5 5-8 9-10',9:'M17.500 13.500A7.500 7.500 0 1 1 9 4a6 6 0 0 0 8.500 9.500z',
  stop:'M8 5v12M14 5v12',run:'M7 4l11 7-11 7z',back:'M11 5L4 11l7 6zM19 5l-7 6 7 6z',lamp:'M8 18h6M9 20.500h4M11 2a6 6 0 0 0-3.500 11c.5.500.5 1.500.5 2.500h6c0-1 0-2 .5-2.500A6 6 0 0 0 11 2z',cam:'M2 7h11v9H2zM13 10l6-3v9l-6-3',snd:'M3 8.500v5h3.500L11 17V5L6.500 8.500zM14.500 8.500a4 4 0 0 1 0 5M17 6a7.500 7.500 0 0 1 0 10',mute:'M3 8.500v5h3.500L11 17V5L6.500 8.500zM15 9l4 4M19 9l-4 4',full:'M3 8V3h5M14 3h5v5M19 14v5h-5M8 19H3v-5'};
const svg=k=>`<svg viewBox="0 0 22 22" aria-hidden="true"><path d="${ICON[k]}"/></svg>`,item=(k,name,fn)=>{const b=document.createElement('button');b.type='button';b.innerHTML=svg(k);b.k=k;b.onclick=()=>{fn();b.blur()};
  const show=()=>{tag.textContent=b.getAttribute('aria-label');tag.classList.add('on')};b.setAttribute('aria-label',name);b.addEventListener('pointerenter',show);b.addEventListener('focus',show);b.addEventListener('pointerleave',()=>tag.classList.remove('on'));b.addEventListener('blur',()=>tag.classList.remove('on'));fan.append(b);return b};
const ends=ENDS.slice(1).map((E,i)=>item(i+1,E.name,()=>{arm(i+1);unfold(false)}));
const bStop=item('stop','Stop time',freeze),bBack=item('back','Rewind',rewind),bCam=item('cam','Guided camera',()=>cam.own?guide():take()),bSnd=item('snd','Sound',mute),bFull=item('full','Full screen',full);
function face(b,k,name,on){if(b.k!=k){b.k=k;b.innerHTML=svg(k)}b.setAttribute('aria-label',name);if(on!==undefined)b.setAttribute('aria-pressed',String(on))}
function mute(){audio.mute(!audio.muted);menu()}
let RT=0;
function lay(){const s=Math.min(1,(Math.min(innerWidth,innerHeight)-50)/330),r1=92,r2=Math.max(222,280*s);RT=(r1+r2)/2+4;const put=(l,r,a,b)=>l.forEach((q,i)=>{const t=a+(b-a)*i/(l.length-1);q.style.setProperty('--x',(Math.cos(t)*r).toFixed(1)+'px');q.style.setProperty('--y',(-Math.sin(t)*r).toFixed(1)+'px')});
  put([bFull,bSnd,bCam,bBack,bStop].reverse(),r1+14,PI/2+.05,-.05);put(ends,r2,PI/2+.03,-.03);const w=r2+60;dial.style.setProperty('--w',w+'px');dial.style.setProperty('--nx',(r2*.72+46)+'px');dial.style.setProperty('--ny',(r2*.72+46)+'px');
  const c=26,Y=w-26,A=(r,a)=>`${c+Math.cos(a)*r} ${Y-Math.sin(a)*r}`,arc=(r,a,b)=>`M${A(r,a)}A${r} ${r} 0 0 1 ${A(r,b)}`;back0.setAttribute('viewBox',`0 0 ${w} ${w}`);back0.style.width=back0.style.height=w+'px';
  back0.innerHTML=`<circle cx="${c}" cy="${Y}" r="${r2+30}" fill="#0b0d13" fill-opacity=".82"/><path id="arc" d="${arc(RT,PI/2-.04,.04)}" fill="none" stroke="#fff" stroke-opacity="0" stroke-width="30"/><path d="${arc(RT,PI/2-.04,.04)}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round" pointer-events="none"/><path id="gone" fill="none" stroke="#ffc27a" stroke-width="3" stroke-linecap="round" pointer-events="none"/><circle id="knob" r="7" fill="#ffc27a" pointer-events="none"/>`;
  back0.A=A;back0.arc=arc;const h=$('#arc'),mv=e=>{const b=hub.getBoundingClientRect(),a=Math.atan2(b.top+26-e.clientY,e.clientX-b.left-26);to(sat((PI/2-.04-a)/(PI/2-.08))*span())};
  h.onpointerdown=e=>{if(!st.e)return;h.setPointerCapture(e.pointerId);mv(e)};h.onpointermove=e=>{if(h.hasPointerCapture(e.pointerId))mv(e)};dialT=-1}
let dialT=-1;
function unfold(on){dial.classList.toggle('open',on);document.body.classList.toggle('choosing',on);hub.setAttribute('aria-expanded',String(on));if(!on){tag.classList.remove('on');if(fan.contains(document.activeElement))hub.focus()}else st.calmT=Math.min(st.calmT,8)}
hub.onclick=()=>unfold(!dial.classList.contains('open'));addEventListener('resize',lay);
function say(a,b=''){$('#say b').textContent=a;$('#say span').textContent=b;sayT=a||b?4.5:0}
function wake(){awake=4}
function menu(){ends.forEach((b,i)=>b.setAttribute('aria-pressed',String((st.want||st.armed||st.e)==i+1)));bStop.disabled=st.mode!='run';face(bStop,st.frozen?'run':'stop',st.frozen?'Let time run':'Stop time');bBack.disabled=!st.e||st.mode=='rewind';face(bBack,st.e==9?'lamp':'back',st.e==9?'Bring back the lights':'Rewind');face(bCam,'cam',cam.own?'Guided camera: off':'Guided camera: on',!cam.own);face(bSnd,audio.muted?'mute':'snd',audio.muted?'Sound: off':'Sound: on');line.disabled=!st.e||st.mode=='rewind'}
function chrome(dt){awake-=dt;sayT-=dt;const b=document.body.classList,op=dial.classList.contains('open');b.toggle('idle',st.started&&awake<0&&!op);b.toggle('saying',st.started&&sayT>0);
  if(op&&Math.abs(dialT-st.T)>.02||dialT<0){dialT=st.T;const k=st.e?sat(st.T/span()):0,a=PI/2-.04-k*(PI/2-.08);$('#knob').setAttribute('transform',`translate(${back0.A(RT,a)})`);$('#knob').style.opacity=st.e?1:.25;$('#gone').setAttribute('d',k>.004?back0.arc(RT,PI/2-.04,a):'');line.max=span();if(document.activeElement!=line||st.mode!='run'||!st.frozen)line.value=st.T}
  if(press&&!press.drag&&!press.pan&&st.mode=='alive'){const k=sat((performance.now()-press.t)/2400),r=24+70*k;ring.style.cssText=`opacity:${performance.now()-press.t>160?.9:0};left:${press.x}px;top:${press.y}px;width:${r}px;height:${r}px`}}
line.addEventListener('input',()=>to(+line.value));$('#go').onclick=begin;
let manual=false;
// for tests: put the night at an exact moment and draw it once
window.night={go(){fade=1;requestAnimationFrame(frame)},get state(){return st},get cam(){return cam},strike,rewind,advance,arm,camera,shot({e=0,T=0,ep=[60,150],S=1,C=40,eye,look,ct,a=0,w=640,h=400,rew=0}={}){manual=true;document.body.classList.add('on');canvas.width=w;canvas.height=h;sizeGL(w,h);
    const key=JSON.stringify([e,ep,S]);if(e&&this.key!=key){st.F=fates(city,e,ep,S);upload(st.F);this.key=key}if(!e)st.F=st.F||null;st.e=e;st.T=T;st.C=C+T;fade=1;st.mode='run';let p=stand(st.F,e,T,ct??T,a);if(eye)p=[eye,look];const s=moment(st.F,e,T,st.C,false);s.vol[1]=36;s.vol[3]=26;
    Object.assign(s,{eye:p[0],dir:V.norm(V.sub(p[1],p[0])),up:[0,1,0],rew,now:1,fade:1,zoom:1,keep:0});near(s);render(s,[w,h]);const er=gl.getError();const q=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,q);let H=0,sum=0;for(let i=0;i<q.length;i++){H=Math.imul(H^q[i],16777619)>>>0;sum+=q[i]}return{er,hash:H,mean:sum/q.length,exp:s.exp,glow:s.glow,dark:s.dark}}};
// draw a speck of every ending before the curtain goes up, so that nothing has to be prepared in the middle of one
function prime(k){if(k>9){st.F=null;G.prev=null;document.body.classList.add('ready');requestAnimationFrame(t=>{lastNow=t/1000;frame(t)});return}
  sizeGL(48,32);if(k)st.F=fates(city,k,[60,150],1),upload(st.F);const s=moment(st.F,k,k==3?14:24,60,false);const[p,l]=stand(st.F,k,24,24,0);Object.assign(s,{eye:p,dir:V.norm(V.sub(l,p)),up:[0,1,0],rew:0,now:0,fade:0,zoom:1,keep:0});render(s,[48,32]);setTimeout(()=>{try{prime(k+1)}catch(e){fail(e)}},0)}
function fail(e){console.error(e);document.body.classList.add('sorry')}
(function(){
  if(!okGL){document.body.classList.add('sorry');return}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});
  const go=()=>{try{city=buildCity();initGL(city);lay();menu();if(/[?&]still/.test(location.search))document.body.classList.add('ready');else prime(0)}catch(e){fail(e)}};
  // let the page show that it is working before the heavy part begins
  if(/[?&]still/.test(location.search))go();else setTimeout(go,60);
})();
