// ---- time, hands, and the order of the night ----
const $=s=>document.querySelector(s),calmQ=matchMedia('(prefers-reduced-motion: reduce)'),Q0=location.search;
const st={mode:'alive',e:0,T:0,C:0,C0:0,F:null,ct:0,calmT:0,armed:null,want:null,pend:null,order:[],n:0,first:true,rw:0,rwLen:8,rwFrom:0,eye:[1640,120,2750],look:[250,110,500],started:false,frozen:false,rate:1,
  how:'endless',speed:1,force:1,way:0,gentle:calmQ.matches||/[?&]gentle/.test(Q0),cut:0};
const HOWS=[['endless','The Endless Night','Left alone, the night goes round by itself. Touch the city to begin the next ending there.'],['witness','Witness','Choose an ending. It is shown to you as it was composed.'],['touch','Intervene','Choose an ending, then where it falls and how hard.'],['study','Time Study','Stop, step and slow any moment. Nothing rewinds until you say so.'],['pair','Compound Night','Two endings share one city.']];
let city,lastNow=0,awake=6;
const keys=new Set();
// every ending once before any comes twice, and neighbours never of one family
function deal(){const R=rng(Date.now()&0xffffff),left=ENDS.slice(1),out=[];let fam='';while(left.length){const ok=left.filter(E=>E.family!=fam&&!E.waits),l=ok.length?ok:left,E=l[R()*l.length|0];left.splice(left.indexOf(E),1);out.push(E.id);fam=E.family}return out}
const E1=()=>st.e?st.F.parts[0].E:null,waits=()=>!!(st.e&&st.F.parts.some(c=>c.E.waits));
const pick=x=>typeof x=='string'?(BY[x]?{e:BY[x].id}:{pair:PAIRS.find(p=>p.id==x)}):typeof x=='number'?{e:x}:x;
function strike(x,ep,S,way=0){x=pick(x);if(!x||!(x.e||x.pair))return false;
  const z0=coast(ep[0])-140;ep=[Math.max(-1900,Math.min(1900,ep[0])),Math.max(-1900,Math.min(z0,ep[1]))];
  const e=x.pair?BY[x.pair.a].id:x.e,F=fates(city,e,ep,S,x.pair?{E:BY[x.pair.b],at:x.pair.at,name:x.pair.name,eye:x.pair.eye}:null,way);st.pend={x,F,e};st.armed=null;kit(kitKey(F));if(manual||kitReady(kitKey(F)))land();else menu();return true}
function land(){const p=st.pend;if(!p)return;st.pend=null;upload(p.F);st.F=p.F;st.e=p.e;st.x=p.x;st.T=0;st.C0=st.C;st.mode='run';st.ct=0;st.frozen=false;st.first=false;st.rate=1;audio.last=0;
  const i=st.order.indexOf(p.e);if(i==st.n)st.n++;if(st.n>=st.order.length){st.order=deal();st.n=0}menu();const E=ENDS[p.e];say(p.F.name,p.x.pair?p.x.pair.line:E.line)}
function rewind(){if(!st.e||st.mode=='rewind')return;st.mode='rewind';st.frozen=false;st.rw=0;st.rwFrom=st.T;st.rwLen=(waits()?12:8)*(st.gentle?1.4:1)*Math.min(1,.35+st.T/40);menu();if(waits())say('')}
function calm(){st.e=0;st.T=0;st.C=st.C0;st.mode='alive';st.calmT=0;st.F=null;menu();if(st.want){const w=st.want;st.want=null;arm(w)}}
const spot=()=>[(Math.random()-.5)*900+60,(Math.random()-.5)*800+150];
function arm(x){x=pick(x);if(!x||!(x.e||x.pair))return;if(st.mode!='alive'||st.pend){st.pend=null;if(st.mode=='alive'){st.armed=x}else{st.want=x;if(st.mode!='rewind')rewind();menu();return}}st.armed=x;st.calmT=0;menu();
  const E=x.pair?BY[x.pair.a]:ENDS[x.e];kit(x.pair?E.id+'+'+BY[x.pair.b].id:String(E.id));const n=x.pair?x.pair.name:E.name;
  say(n,st.how=='touch'?E.ask+'? Touch the city. Hold for something larger.':x.pair?x.pair.line:E.line)}
function next(d=1){if(d>0)arm(st.order[st.n%st.order.length]);else{st.n=(st.n+st.order.length-2)%st.order.length;arm(st.order[st.n])}}
function setHow(h){st.how=h;if(h!='study')st.speed=1;if(h!='touch'){st.force=1}st.calmT=0;menu();const H=HOWS.find(x=>x[0]==h);say(H[1],H[2])}
function advance(dt){
  if(st.pend&&kitReady(kitKey(st.pend.F)))land();
  if(st.mode=='alive'){st.C+=dt;st.calmT+=dt;st.ct+=dt;if(st.pend)return;
    const wait=st.armed?(st.how=='touch'?1e9:2.6):st.how=='endless'?(st.first?26:15):1e9;
    if(st.calmT>2&&!st.armed&&st.how=='endless'&&st.calmT-dt<=2)kit(String(st.order[st.n])); // made ready while nothing is happening
    if(st.calmT>wait&&!press&&!(busy()&&!st.armed)){const x=st.armed||{e:st.order[st.n]};strike(x,st.how=='endless'&&!st.armed?spot():HOME,st.how=='endless'&&!st.armed?.8+Math.random()*.5:1,st.how=='endless'?Math.random()*1000|0:0)}}
  else if(st.mode=='run'){st.rate=mix(st.rate,st.frozen?0:st.speed,1-Math.exp(-dt*9));if(st.frozen&&st.rate<.02)st.rate=0;const d=dt*st.rate;st.T+=d;st.ct+=d;if(!st.frozen&&st.T>st.F.D+st.F.still){if(st.how=='study'){st.T=st.F.D+st.F.still;st.frozen=true;menu()}else rewind()}}
  else{st.rw+=dt/st.rwLen;const k=sat(st.rw),f=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;st.T=st.rwFrom*(1-f);if(k>=1){st.rate=1;calm()}}
  if(st.e)st.C=st.C0+st.T}
const HOME=[60,150];
// while someone is flying or choosing, nothing starts by itself
const busy=()=>cam.own&&(keys.size>0||performance.now()-cam.used<6000)||document.body.classList.contains('choosing');
// ---- the camera. it belongs to whoever touches it, and time has no say in where it goes ----
const cam={own:false,used:0,yaw:0,pitch:0,sYaw:0,sPitch:0,vel:[0,0,0],piv:null,dist:900,sDist:900,at:0,hold:0};
const facing=(y,p)=>[Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p)];
const angles=d=>[Math.atan2(d[0],-d[2]),Math.asin(Math.max(-1,Math.min(1,d[1])))];
function take(){cam.used=performance.now();if(cam.own)return;const d=V.norm(V.sub(st.look,st.eye));[cam.yaw,cam.pitch]=angles(d);cam.sYaw=cam.yaw;cam.sPitch=cam.pitch;cam.own=true;cam.vel=[0,0,0];cam.piv=null;menu()}
function guide(){cam.own=false;cam.piv=null;cam.vel=[0,0,0];cam.hold=0;menu()}
// what is in the middle of the view, to turn about
function hit(o,d,far=5000){let t=6;while(t<far){const p=V.add(o,V.mul(d,t));const g0=hill(p[0],p[2]);if(p[1]<=g0)return t;const li=(!st.e||st.T<4)&&city.byBlock.get(Math.floor(p[0]/PX)+','+Math.floor(p[2]/PZ));if(li)for(const b of li)if(b.kind<2&&p[1]<b.H+g0&&Math.abs(p[0]-b.x)<b.wx&&Math.abs(p[2]-b.z)<b.wz)return t;t+=Math.max(4,Math.min(24,t*.02))}return 0}
function pivot(){const d=facing(cam.yaw,cam.pitch),t=hit(st.eye,d)||1100;cam.dist=cam.sDist=Math.max(30,Math.min(2600,t));cam.piv=V.add(st.eye,V.mul(d,cam.dist))}
function turn(dx,dy){take();const flying=[...keys].some(k=>'wasdqe'.includes(k)||k.startsWith('Arrow'));if(flying)cam.piv=null;else if(!cam.piv)pivot();
  const k=.0042;cam.yaw+=dx*k*(cam.piv?1:-.75);cam.pitch+=dy*k*(cam.piv?-.8:.7);cam.pitch=Math.max(-1.5,Math.min(cam.piv?.35:1.45,cam.pitch))}
function pan(dx,dy){take();if(!cam.piv)pivot();const d=facing(cam.sYaw,cam.sPitch),s=V.norm(V.cross(d,[0,1,0])),u=V.cross(s,d),k=cam.dist*.00135;cam.piv=V.add(cam.piv,V.add(V.mul(s,-dx*k),V.mul(u,dy*k)));cam.piv[1]=Math.max(0,Math.min(900,cam.piv[1]))}
function zoom(k){take();if(!cam.piv)pivot();cam.dist=Math.max(14,Math.min(4200,cam.dist*k));if(k<1&&cam.dist<26){cam.piv=V.add(cam.piv,V.mul(facing(cam.yaw,cam.pitch),12))}}
function keepOut(p){ // the ground is solid; so is a building while it is still a building
  p[0]=Math.max(-5200,Math.min(5200,p[0]));p[2]=Math.max(-5200,Math.min(5200,p[2]));const g=hill(p[0],p[2]);p[1]=Math.max(p[2]>coast(p[0])?1.5:g+2.2,Math.min(1250,p[1]));
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const li=city.byBlock.get(Math.floor(p[0]/PX+i*.12)+','+Math.floor(p[2]/PZ+j*.12));if(li)for(const b of li){if(b.kind>1||b.mark=='bowl')continue;const f=st.F&&st.F.F[b.id];if(f&&f.m&&st.T>f.tc)continue;const ax=b.wx+2.5-Math.abs(p[0]-b.x),az=b.wz+2.5-Math.abs(p[2]-b.z),ay=b.H+b.g+3-p[1];if(ax>0&&az>0&&ay>0){if(ay<ax&&ay<az)p[1]+=ay;else if(ax<az)p[0]+=ax*Math.sign(p[0]-b.x||1);else p[2]+=az*Math.sign(p[2]-b.z||1)}}}
  if(st.e){const y=seaY(st.F,st.T,p[0],p[2])+3;if(p[1]<y&&y>1)p[1]=y}return p}
function clearRoofs(p){const i=Math.floor(p[0]/PX)+32,j=Math.floor(p[2]/PZ)+32;let h=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)h=Math.max(h,city.roof[(j+b)*64+i+a]||0);return[p[0],Math.max(p[1],h+24),p[2]]}
function guided(first){let[p,l,id]=stand(st.F,st.e,st.T,st.ct,cam.at);const low=id%1>0;
  if(!low&&Math.abs(p[0])>18&&p[1]<360&&(!st.e||st.T<14||!st.F.parts.some(c=>c.E.mech.length)))p=clearRoofs(p);
  if(st.e){const y=seaY(st.F,st.T,p[0],p[2])+14;if(y>12&&p[1]<y)p=[p[0],y,p[2]]}return[p,l,id]}
function camera(dt){
  const on=(a,b)=>keys.has(a)||keys.has(b)?1:0,fx=on('d','ArrowRight')-on('a','ArrowLeft'),fz=on('w','ArrowUp')-on('s','ArrowDown'),fy=on('e','PageUp')-on('q','PageDown');
  if(fx||fz||fy){take();cam.piv=null}
  if(cam.own&&performance.now()-cam.used>150000&&!busy()&&st.how=='endless')guide(); // left alone for a good while, it goes back to showing people round
  if(cam.own){
    const e=1-Math.exp(-dt*16);cam.sYaw+=(cam.yaw-cam.sYaw)*e;cam.sPitch+=(cam.pitch-cam.sPitch)*e;const d=facing(cam.sYaw,cam.sPitch);
    if(cam.piv){cam.sDist+=(cam.dist-cam.sDist)*(1-Math.exp(-dt*9));st.eye=V.sub(cam.piv,V.mul(d,cam.sDist));const y=st.eye[1];if(dt>0)keepOut(st.eye);if(st.eye[1]>y+.5&&cam.pitch>-.02)cam.pitch-=dt*.3;cam.vel=[0,0,0]}
    else{const s=V.norm(V.cross(d,[0,1,0])),v=(keys.has('Shift')?520:130)*(.35+.65*sat(st.eye[1]/160)),w=V.mul(V.add(V.add(V.mul(d,fz),V.mul(s,fx)),[0,fy,0]),v);
      cam.vel=V.mix(cam.vel,w,1-Math.exp(-dt*(fx||fz||fy?4:5.5)));if(Math.hypot(...cam.vel)>.01)st.eye=keepOut(V.add(st.eye,V.mul(cam.vel,dt)))}
    st.look=V.add(st.eye,V.mul(d,800))}
  else{ // the guided camera, which waits whenever time is being handled. within a night it cuts from one stand to the next
    const still=st.frozen||st.mode=='rewind'||scrub>0||st.speed!=1&&st.e;if(st.mode=='alive')cam.at+=dt;cam.hold=still?1:Math.max(0,cam.hold-dt*.4);
    if(!still||st.recut){const[p,l,id]=guided();const cut=id&&id!=st.cut||st.recut;st.recut=false;if(cut){st.eye=[...p];st.look=[...l];G.prev=null;st.cut=id}
      else{st.cut=id;const k=1-Math.exp(-dt*(st.mode=='alive'?.6:id?2.2:.8)*(1-.7*cam.hold));st.eye=V.mix(st.eye,p,k);st.look=V.mix(st.look,l,k)}}}
  // the ground's own movement reaches whoever is watching
  let sh=0;if(st.e&&!st.frozen&&st.mode=='run'){sh=st.F.N(st.T)*.45;for(const c of st.F.parts)if(c.E.shake&&st.T>c.t0)sh+=c.E.shake(st.T-c.t0,st.eye,c)}
  sh*=(st.gentle?.06:1)*(cam.own?.45:1);const c=st.C,w=(a,p)=>Math.sin(c*a+p)*.6+Math.sin(c*a*1.73+p*2.1)*.4;const e=V.add(st.eye,[w(19,0)*sh*.5,w(23,1)*sh*.6,w(17,2)*sh*.5]);
  const d=V.norm(V.add(V.norm(V.sub(st.look,st.eye)),V.mul([w(13,3),w(15,4),w(12,5)],sh*.0022)));
  return{eye:e,dir:d,up:[0,1,0]}}
let fade=0,lastT=0,lastE=0;
function picture(c,now,out,dt){const s=moment(st.F,st.e,st.T,st.C,st.gentle);Object.assign(s,c);s.rew=st.mode=='rewind'?Math.sin(PI*sat(st.rw))*(st.gentle?.15:1):0;near(s);s.now=now;s.fade=fade;s.zoom=out[0]<out[1]?.78:1;
  const rush=Math.abs(st.T-lastT)/Math.max(dt,.004);s.keep=st.e!=lastE?0:mix(.90,.45,sat((rush-1.2)/7));if(s.fl[3]>.05)s.keep*=.4;lastT=st.T;lastE=st.e;render(s,out);return s}
// close to the one window the eye closes down again
function near(s){if(!s.F||!s.F.parts.some(c=>c.E.waits))return;const d=Math.hypot(s.eye[0]-62,s.eye[1]-306,s.eye[2]-64);s.exp=mix(s.exp,.62,ss(150,16,d))}
// ---- keeping pace: a few fixed sizes, quick to step down, slow to step up, and never twice into the same wall ----
const TIERS=[1,.86,.74,.62,.5,.4];let tier=0,ftime=12,slow=0,good=0,wall=-1,step=1/60;
function pace(raw){if(raw>250){slow=good=0;return}ftime+=(raw-ftime)*.08;
  if(ftime>21){good=0;if(++slow>40&&tier<TIERS.length-1){wall=tier;tier++;slow=0;ftime=14}}else{slow=Math.max(0,slow-2);if(ftime<12.5||(ftime<17.4&&ftime>15.8)){if(++good>1500&&tier>0&&tier-1!=wall){tier--;good=0}}else good=0}G.steps=tier>3?20:26;G.csteps=tier>3?13:18}
function size(W,H){if(canvas.width!=W||canvas.height!=H){canvas.width=W;canvas.height=H}const k=Math.min(1,Math.sqrt(1.5e6/(W*H)))*TIERS[tier];sizeGL(Math.round(W*k/8)*8,Math.round(H*k/8)*8)}
// one turn of the night. a page calls it for itself; a museum, which has a clock of its own, calls it when it likes
function turnOf(dt,now,W,H){size(W,H);if(st.started)advance(dt);else{cam.at+=dt*-.4;st.C+=dt}
  scrub=Math.max(0,scrub-dt);fade=Math.min(st.started?1:.62,fade+dt*.5);
  const s=picture(camera(dt),now%64,[W,H],dt);audio.hear(s,st.F,st.rate,st.mode=='rewind'?'rewind':st.frozen||scrub>0?'stop':'run');chrome(dt);return s}
let raf=0;
function frame(ms){
  raf=requestAnimationFrame(frame);if(manual)return;const now=ms/1000,raw=Math.max(.001,now-lastNow);lastNow=now;if(ms>3000)pace(raw*1000);
  // follow the screen's own beat, not the jitter in when we are told about it
  step+=(Math.min(raw,.05)-step)*.12;const dt=Math.abs(raw-step)<step*.45?step:Math.min(raw,.05);
  const dpr=Math.min(devicePixelRatio||1,2);try{turnOf(dt,now,Math.round(innerWidth*dpr),Math.round(innerHeight*dpr))}catch(e){cancelAnimationFrame(raf);fail(e)}}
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
  if(st.mode=='alive'){if(!st.pend&&(st.armed||st.how=='endless'))strike(st.armed||st.order[st.n],ground(p.x,p.y),.55+sat(held/2400),st.way);else if(!st.armed)unfold(true)}else if(st.mode=='run'&&held<350)freeze()};
canvas.addEventListener('pointerup',lift);canvas.addEventListener('pointercancel',lift);canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{e.preventDefault();if(!st.started)return;wake();const u=e.deltaMode==1?16:e.deltaMode==2?300:1;zoom(Math.exp(Math.max(-120,Math.min(120,e.deltaY*u))*(e.ctrlKey?.010:.0018)))},{passive:false});
const span=()=>waits()?Math.max(92,st.T):st.e?st.F.D+st.F.still-.1:60;
function to(t){if(!st.e||st.mode!='run')return;st.frozen=true;st.rate=0;scrub=.6;st.T=Math.max(.01,Math.min(span(),t));st.C=st.C0+st.T;menu()}
function freeze(){if(st.mode!='run')return;st.frozen=!st.frozen;menu()}
function begin(){if(st.started)return;st.started=true;st.calmT=0;document.body.classList.add('on');audio.start();canvas.focus();wake();say('','Drag to turn. Scroll to move closer. W A S D to fly. Everything else is in the corner.')}
function full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}
const SPEEDS=[.125,.25,.5,1,2];
function pacing(d){const i=SPEEDS.indexOf(st.speed);st.speed=SPEEDS[Math.max(0,Math.min(SPEEDS.length-1,i+d))];menu();say('',st.speed==1?'Ordinary time':st.speed+' × time')}
let dig='',digT=0;
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.length==1?e.key.toLowerCase():e.key,onb=e.target.closest&&e.target.closest('button,input');wake();
  if(!st.started){if((k=='Enter'||k==' ')&&!onb){e.preventDefault();begin()}return}
  if(k>='0'&&k<='9'){const t=performance.now(),two=t-digT<900?+(dig+k):0;dig=k;digT=t;const n=two&&two<ENDS.length?two:+k;if(n)arm(n)} // two figures close together make one number
  else if(k==' '&&!onb){e.preventDefault();freeze()}else if(k=='r')rewind();else if(k=='n')next();else if(k=='p')next(-1);else if(k=='f')full();else if(k=='m')mute();else if(k=='g')gentle();else if(k=='c')guide();else if(k=='Escape')unfold(false);else if(k=='Tab'&&!open())awake=6;
  else if(k=='['||k==']'){if(st.mode=='run')to(st.T+(k=='['?-.5:.5))}else if(k==','||k=='.'){if(st.mode=='run')to(st.T+(k==','?-1/30:1/30))}else if(k=='-'||k=='=')pacing(k=='-'?-1:1);
  else if(k=='Enter'&&!onb&&st.mode=='alive'&&!st.pend)strike(st.armed||st.order[st.n],ground(innerWidth/2,innerHeight/2),1);
  else if(!(onb&&(onb.type=='range'||/^Arrow/.test(k)))&&('wasdqe'.includes(k)||/^(Arrow|Page|Shift)/.test(k))){keys.add(k);if(k!='Shift')e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.key.length==1?e.key.toLowerCase():e.key));addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>{keys.clear();audio.sleep(document.hidden)});
// ---- one button in the corner, and what unfolds from it ----
const panel=$('#panel'),hub=$('#hub'),line=$('#line'),list=$('#list');let sayT=0,fam='earth',shown='';
const ICON={stop:'M8 5v12M14 5v12',run:'M7 4l11 7-11 7z',back:'M11 5L4 11l7 6zM19 5l-7 6 7 6z',lamp:'M8 18h6M9 20.500h4M11 2a6 6 0 0 0-3.500 11c.5.500.5 1.500.5 2.500h6c0-1 0-2 .5-2.500A6 6 0 0 0 11 2z',cam:'M2 7h11v9H2zM13 10l6-3v9l-6-3',snd:'M3 8.500v5h3.500L11 17V5L6.500 8.500zM14.500 8.500a4 4 0 0 1 0 5M17 6a7.500 7.500 0 0 1 0 10',mute:'M3 8.500v5h3.500L11 17V5L6.500 8.500zM15 9l4 4M19 9l-4 4',full:'M3 8V3h5M14 3h5v5M19 14v5h-5M8 19H3v-5',gentle:'M2 12c3-5 6-5 9 0s6 5 9 0',prev:'M7 5v12M17 5l-7 6 7 6z',nxt:'M15 5v12M5 5l7 6-7 6z',next:'M4 5l7 6-7 6zM11 5l7 6-7 6z'};
const svg=k=>`<svg viewBox="0 0 22 22" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const mk=(box,k,name,fn)=>{const b=document.createElement('button');b.type='button';b.k=k;b.innerHTML=svg(k);b.setAttribute('aria-label',name);b.title=name;b.onclick=fn;$(box).append(b);return b};
const open=()=>document.body.classList.contains('choosing');
const bBack=mk('#time','back','Rewind',rewind),bPrev=mk('#time','prev','Step back',()=>to(st.T-1/30)),bStop=mk('#time','stop','Stop time',freeze),bNxt=mk('#time','nxt','Step forward',()=>to(st.T+1/30)),bSlow=mk('#time','gentle','Speed',()=>{const i=SPEEDS.indexOf(st.speed);st.speed=SPEEDS[(i+SPEEDS.length-1)%SPEEDS.length];menu()});
const bNext=mk('#set','next','Next ending',()=>next()),bCam=mk('#set','cam','Guided camera',()=>cam.own?guide():take()),bSnd=mk('#set','snd','Sound',mute),bGen=mk('#set','gentle','Gentle',gentle),bFull=mk('#set','full','Full screen',full);
function face(b,k,name,on){if(b.k!=k){b.k=k;b.innerHTML=svg(k)}b.setAttribute('aria-label',name);b.title=name;if(on!==undefined)b.setAttribute('aria-pressed',String(on))}
function mute(){audio.mute(!audio.muted);menu()}
function gentle(){st.gentle=!st.gentle;menu();say(st.gentle?'Gentle':'As composed',st.gentle?'Flashes and shaking are held down.':'Flashes and shaking as they were made.')}
// tabs that arrows walk along, as a tablist should
function tabs(box,items,cur,fn,cls){const b=$(box);if(b.children.length!=items.length){b.innerHTML='';items.forEach(([id,name])=>{const t=document.createElement('button');t.type='button';t.dataset.id=id;t.textContent=name;t.setAttribute('role','tab');t.onclick=()=>fn(id);b.append(t)});
    b.onkeydown=e=>{const d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();e.stopPropagation();const l=[...b.children],i=(l.indexOf(document.activeElement)+d+l.length)%l.length;l[i].focus();l[i].click()}}
  for(const t of b.children){const on=t.dataset.id==cur();if(on&&t.getAttribute('aria-selected')!='true'&&b.scrollWidth>b.clientWidth)b.scrollLeft=t.offsetLeft-b.offsetLeft-(b.clientWidth-t.offsetWidth)/2;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1}}
function catalogue(){const cur=st.want||st.armed||st.pend&&st.pend.x||(st.e?st.x:null),is=x=>cur&&(cur.pair?cur.pair.id==x:String(cur.e)==x),pairs=st.how=='pair',sig=pairs?'pair':fam;
  $('#fams').hidden=pairs;tabs('#hows',HOWS,()=>st.how,setHow);tabs('#fams',FAMILIES,()=>fam,id=>{fam=id;catalogue()});
  if(shown!=sig){shown=sig;list.innerHTML='';const add=(id,name,text,x)=>{const b=document.createElement('button');b.type='button';b.dataset.id=id;b.innerHTML='<b></b><span></span>';b.children[0].textContent=name;b.children[1].textContent=text;b.onclick=()=>{arm(x);unfold(false)};list.append(b)};
    if(pairs)for(const p of PAIRS)add(p.id,p.name,p.line,p.id);else for(const E of ENDS)if(E&&E.family==fam)add(String(E.id),E.name,E.line,E.id);list.scrollTop=0}
  for(const b of list.children)b.setAttribute('aria-pressed',String(!!is(b.dataset.id)));$('#about').textContent=HOWS.find(h=>h[0]==st.how)[2]}
function unfold(on){if(on&&!open()){const E=E1()||st.armed&&st.armed.e&&ENDS[st.armed.e];if(E)fam=E.family}document.body.classList.toggle('choosing',on);panel.inert=!on;hub.setAttribute('aria-expanded',String(on));hub.setAttribute('aria-label',on?'Close':'Controls');catalogue();if(!on){if(panel.contains(document.activeElement))hub.focus()}else{st.calmT=Math.min(st.calmT,8);barT=-1}}
hub.onclick=()=>unfold(!open());
function say(a,b=''){$('#say b').textContent=a;$('#say span').textContent=b;sayT=a||b?5.5:0}
function wake(){awake=4}
const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function menu(){const run=st.mode=='run';for(const b of[bStop,bPrev,bNxt])b.disabled=!run;face(bStop,st.frozen?'run':'stop',st.frozen?'Let time run':'Stop time');bBack.disabled=!st.e||st.mode=='rewind';face(bBack,waits()?'lamp':'back',waits()?'Bring back the lights':'Rewind');bSlow.innerHTML=`<i>${{.125:'⅛',.25:'¼',.5:'½',1:'1',2:'2'}[st.speed]}×</i>`;bSlow.setAttribute('aria-label','Speed: '+st.speed+' times');bSlow.title='Speed';
  face(bCam,'cam',cam.own?'Guided camera: off':'Guided camera: on',!cam.own);face(bSnd,audio.muted?'mute':'snd',audio.muted?'Sound: off':'Sound: on',!audio.muted);face(bGen,'gentle',st.gentle?'Gentle: on. Flashes and shaking are held down':'Gentle: off',st.gentle);line.disabled=!st.e||st.mode=='rewind';
  $('#now').textContent=st.pend?st.pend.F.name+', one moment':st.want?'Undoing this one first':st.e?st.F.name:st.armed?(st.armed.pair?st.armed.pair.name:ENDS[st.armed.e].name):'The city, as it is';document.body.classList.toggle('waiting',!!st.pend);catalogue()}
let barT=-1;
function chrome(dt){awake-=dt;sayT-=dt;const b=document.body.classList,op=open();b.toggle('idle',st.started&&awake<0&&!op);b.toggle('saying',st.started&&sayT>0);
  if(op&&Math.abs(barT-st.T)>.02||barT<0){barT=st.T;line.max=span();if(document.activeElement!=line||!st.frozen||st.mode!='run')line.value=st.T;line.style.setProperty('--k',(st.e?sat(st.T/span())*100:0)+'%');line.setAttribute('aria-valuetext',clock(st.T)+' of '+clock(span()));$('#at').textContent=st.e?clock(st.T):''}
  if(press&&!press.drag&&!press.pan&&st.mode=='alive'&&!st.pend&&(st.armed||st.how=='endless')){const k=sat((performance.now()-press.t)/2400),r=24+70*k;ring.style.cssText=`opacity:${performance.now()-press.t>160?.9:0};left:${press.x}px;top:${press.y}px;width:${r}px;height:${r}px`}}
line.addEventListener('input',()=>to(+line.value));$('#go').onclick=begin;
let manual=false;
// for tests, and for whoever is keeping this in a building of their own: put the night at an exact moment and draw it once
window.night={go(){fade=1;requestAnimationFrame(frame)},get state(){return st},get cam(){return cam},get city(){return city},ENDS,BY,PAIRS,FAMILIES,G,KITS,audio,VOICES,SHOTS,RECORDED:Object.keys(SND),drawShot,fates:(e,ep=HOME,S=1,way=0)=>{const x=pick(e),p=x.pair;return fates(city,p?BY[p.a].id:x.e,ep,S,p?{E:BY[p.b],at:p.at,name:p.name,eye:p.eye}:null,way)},moment,stand,land,ghosts:()=>MESH,strike,rewind,advance,arm,camera,setHow,catalogue,
  // drive() hands the clock to somebody else; done() gives everything back
  drive(dt,now,W,H){manual=true;cancelAnimationFrame(raf);return turnOf(dt,now,W,H)},begin,done(){manual=true;cancelAnimationFrame(raf);audio.end();const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()},
  shot({e=0,T=0,ep=HOME,S=1,C=40,eye,look,ct,a=0,w=640,h=400,rew=0,way=0,gentle=false}={}){manual=true;document.body.classList.add('on');canvas.width=w;canvas.height=h;sizeGL(w,h);
    if(e){const key=JSON.stringify([e,ep,S,way]);if(this.key!=key||!this.F){this.F=this.fates(e,ep,S,way);this.key=key;kitReady(kitKey(this.F),true);upload(this.F)}st.F=this.F;st.e=this.F.e}else{st.F=null;st.e=0}
    st.T=e?T:0;st.C=C+st.T;fade=1;st.mode='run';st.ct=ct??T;cam.at=a;let p=guided();if(eye)p=[eye,look];const s=moment(st.F,st.e,st.T,st.C,gentle);s.vol[1]=36;s.vol[3]=26;
    Object.assign(s,{eye:p[0],dir:V.norm(V.sub(p[1],p[0])),up:[0,1,0],rew,now:1,fade:1,zoom:w<h?.78:1,keep:0});near(s);render(s,[w,h]);const er=gl.getError();const q=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,q);let H=0,sum=0;for(let i=0;i<q.length;i++){H=Math.imul(H^q[i],16777619)>>>0;sum+=q[i]}return{er,hash:H,mean:sum/q.length,exp:s.exp,glow:s.glow,dark:s.dark,eye:p[0]}}};
// draw a speck of the city before the curtain goes up. an ending's own programs are made while the city is still whole
function prime(){sizeGL(48,32);const s=moment(null,0,0,60,false);const[p,l]=stand(null,0,0,0,0);Object.assign(s,{eye:p,dir:V.norm(V.sub(l,p)),up:[0,1,0],rew:0,now:0,fade:0,zoom:1,keep:0});render(s,[48,32]);G.prev=null;document.body.classList.add('ready');if(!/[?&]hosted/.test(Q0))requestAnimationFrame(t=>{lastNow=t/1000;frame(t)})}
function fail(e){console.error(e);document.body.classList.add('sorry')}
(function(){
  st.order=deal();const q=/[?&]e=([\w]+)/.exec(Q0);
  if(!okGL){document.body.classList.add('sorry');return}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!manual)location.reload()});
  const go=async()=>{try{await wakeBeings();city=buildCity();initGL(city);panel.inert=true;menu();if(q&&BY[q[1]]){st.order.splice(st.order.indexOf(BY[q[1]].id),1);st.order.unshift(BY[q[1]].id)}if(/[?&]still/.test(Q0))document.body.classList.add('ready');else prime()}catch(e){fail(e)}};
  // let the page show that it is working before the heavy part begins
  if(/[?&]still/.test(Q0))go();else setTimeout(go,60);
})();
