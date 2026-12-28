// ---- time, hands, and the order of the night ----
const $=s=>document.querySelector(s),calmQ=matchMedia('(prefers-reduced-motion: reduce)');
const st={mode:'alive',e:0,T:0,C:0,C0:0,F:null,ct:0,calmT:0,speed:1,armed:0,want:0,order:[1,2,4,3,5,6,7,8,9],n:0,first:true,rw:0,rwLen:8,rwFrom:0,eye:[1640,120,2750],look:[250,110,500],free:0,yaw:0,pitch:0,vel:[0,0,0],shake:0,started:false,frozen:false};
let city,res=1,ftime=16,lastNow=0,hud=0;
const keys=new Set();
function strike(e,ep,S){
  const z0=coast(ep[0])-140;ep=[Math.max(-1900,Math.min(1900,ep[0])),Math.max(-1900,Math.min(z0,ep[1]))];
  st.F=fates(city,e,ep,S);upload(st.F);st.e=e;st.T=0;st.C0=st.C;st.mode='run';st.ct=0;st.frozen=false;st.armed=0;st.first=false;audio.last=0;const i=st.order.indexOf(e);if(i>=0)st.n=(i+1)%9;menu();say(ENDS[e].name)}
function rewind(){if(!st.e||st.mode=='rewind')return;st.mode='rewind';st.frozen=false;st.rw=0;st.rwFrom=st.T;st.rwLen=(st.e==9?12:8)*(calmQ.matches?1.4:1)*Math.min(1,.35+st.T/40);menu();if(st.e==9)say('')}
function calm(){st.e=0;st.T=0;st.C=st.C0;st.mode='alive';st.calmT=0;st.F=null;menu();if(st.want){arm(st.want);st.want=0}}
function arm(e){if(st.mode!='alive'){st.want=e;if(st.mode!='rewind')rewind();menu();return}st.armed=e;st.calmT=0;menu();say(ENDS[e].name,'Touch the city. Hold for something larger.')}
function advance(dt){
  if(st.mode=='alive'){st.C+=dt;st.calmT+=dt;st.ct+=dt;const wait=st.armed?9:st.first?26:15;if(st.calmT>wait&&!press){const e=st.armed||st.order[st.n];strike(e,[(Math.random()-.5)*900+60,(Math.random()-.5)*800+150],.8+Math.random()*.5)}}
  else if(st.mode=='run'){st.ct+=dt;if(!st.frozen){st.T+=dt;const E=ENDS[st.e];if(st.T>E.D+E.still)rewind()}}
  else if(st.mode=='hold'){st.ct+=dt}
  else{st.rw+=dt/st.rwLen;const k=sat(st.rw),f=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;st.T=st.rwFrom*(1-f);if(k>=1)calm()}
  if(st.e)st.C=st.C0+st.T}
let at=0;
function camera(dt){
  if(st.mode=='alive')at+=dt;
  let up=[0,1,0];
  const fx=(keys.has('d')||keys.has('ArrowRight')?1:0)-(keys.has('a')||keys.has('ArrowLeft')?1:0),fz=(keys.has('w')||keys.has('ArrowUp')?1:0)-(keys.has('s')||keys.has('ArrowDown')?1:0)+pinch,fy=(keys.has('e')?1:0)-(keys.has('q')?1:0);
  if(fx||fz||fy)take(14);
  if(st.free>0){st.free-=press||fx||fz||fy?0:dt;
    const d=[Math.sin(st.yaw)*Math.cos(st.pitch),Math.sin(st.pitch),-Math.cos(st.yaw)*Math.cos(st.pitch)],s=V.norm(V.cross(d,[0,1,0])),v=keys.has('Shift')?420:150;
    const w=V.mul(V.add(V.add(V.mul(d,fz),V.mul(s,fx)),[0,fy,0]),v);st.vel=V.mix(st.vel,w,1-Math.exp(-dt*3));st.eye=V.add(st.eye,V.mul(st.vel,dt));st.look=V.add(st.eye,V.mul(d,800));
    st.eye[0]=Math.max(-5200,Math.min(5200,st.eye[0]));st.eye[2]=Math.max(-5200,Math.min(5200,st.eye[2]));st.eye[1]=Math.max(4,Math.min(2600,st.eye[1]))}
  else{let[p,l]=stand(st.F,st.e,st.T,st.ct,at);const near=st.e==9&&st.ct>66;
    if(st.e&&!near&&Math.abs(p[0])>18){const i=Math.floor(p[0]/PX)+32,j=Math.floor(p[2]/PZ)+32;let h=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)h=Math.max(h,city.roof[(j+b)*64+i+a]||0);p=[p[0],Math.max(p[1],h+28),p[2]]}
    const k=1-Math.exp(-dt*(st.settle||near?.9:st.mode=='alive'?.55:.75));st.eye=V.mix(st.eye,p,k);st.look=V.mix(st.look,l,k);const d=V.norm(V.sub(st.look,st.eye));st.yaw=Math.atan2(d[0],-d[2]);st.pitch=Math.asin(d[1]);st.vel=[0,0,0]}
  if(st.e==2){const y=seaY(st.F,st.T,st.eye[0],st.eye[2])+14;if(st.eye[1]<y)st.eye=[st.eye[0],y,st.eye[2]]}
  // the ground's own movement reaches whoever is watching
  let sh=0;if(st.e&&!st.frozen){sh=st.F.N(st.T)*.7;if(st.e==1)sh+=ss(1,3,st.T)*(1-ss(22,42,st.T))*.9;if(st.e==3&&st.T>9){const a=st.T-9-Math.hypot(st.eye[0]-st.F.ep[0],st.eye[2]-st.F.ep[1])/520;if(a>0)sh+=5*Math.exp(-a*1.1)}}
  if(calmQ.matches)sh*=.12;const c=st.C;const e=V.add(st.eye,[Math.sin(c*31)*sh*.6,Math.sin(c*37+1)*sh*.7,Math.sin(c*29+2)*sh*.6]);
  const d=V.norm(V.add(V.sub(st.look,st.eye),V.mul([Math.sin(c*23),Math.sin(c*27+2),Math.cos(c*21)],sh*1.2)));
  return{eye:e,dir:d,up}}
function take(t){if(st.free<=0){const d=V.norm(V.sub(st.look,st.eye));st.yaw=Math.atan2(d[0],-d[2]);st.pitch=Math.asin(d[1])}st.free=t}
function picture(cam,now,out){const s=moment(st.F,st.e,st.T,st.C,calmQ.matches);Object.assign(s,cam);s.rew=st.mode=='rewind'?Math.sin(PI*sat(st.rw))*(calmQ.matches?.2:1):0;near(s);s.now=now;s.fade=fade;s.zoom=out[0]<out[1]?.78:1;render(s,out);return s}
// close to the one window the eye closes down again
function near(s){if(s.e!=9)return;const d=Math.hypot(s.eye[0]-62,s.eye[1]-306,s.eye[2]-64);s.exp=mix(s.exp,.62,ss(150,16,d))}
let fade=0;
function frame(ms){
  requestAnimationFrame(frame);if(manual)return;const now=ms/1000,dt=Math.min(.05,Math.max(.001,now-lastNow));const raw=ms-lastNow*1000;lastNow=now;
  if(raw<400){ftime=mix(ftime,raw,.06);if(ms>4000){if(ftime>25&&res>.4){res*=.9;ftime=17}else if(ftime<13.5&&res<1){res=Math.min(1,res*1.05);ftime=16}}}
  const dpr=Math.min(devicePixelRatio||1,1.75),W=Math.round(innerWidth*dpr),H=Math.round(innerHeight*dpr);if(canvas.width!=W||canvas.height!=H){canvas.width=W;canvas.height=H}
  const cap=Math.min(1,Math.sqrt(2.6e6/(W*H)));sizeGL(Math.round(W*cap*res/8)*8,Math.round(H*cap*res/8)*8);
  if(st.started)advance(dt);else{at+=dt*.6;st.C+=dt}
  fade=Math.min(st.started?1:.62,fade+dt*.5);
  const s=picture(camera(dt),now%64,[W,H]);audio.hear(s,st.F,1,st.mode=='rewind'?'rewind':st.frozen||st.mode=='hold'?'stop':'run');chrome(dt)}
// ---- hands ----
let press=null,pinch=0;const ring=$('#ring'),touches=new Map();
function ground(x,y){const c=camera(0),r=V.norm(V.cross(c.dir,[0,1,0])),u=V.cross(r,c.dir),f=FOV*(innerWidth<innerHeight?.78:1),nx=(x/innerWidth*2-1)*innerWidth/innerHeight/f,ny=(1-y/innerHeight*2)/f,d=V.norm(V.add(c.dir,V.add(V.mul(r,nx),V.mul(u,ny))));
  for(let t=20;t<7000;t+=12){const p=V.add(c.eye,V.mul(d,t));if(p[1]<=0)return[p[0],p[2]];const i=Math.floor(p[0]/PX)+32,j=Math.floor(p[2]/PZ)+32;if(i>=0&&i<64&&j>=0&&j<64&&p[1]<city.roof[j*64+i]*.8)return[p[0],p[2]]}return[d[0]*1500+c.eye[0],d[2]*1500+c.eye[2]]}
canvas.addEventListener('pointerdown',e=>{if(!st.started)return begin();canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY]);wake();if(touches.size>1){press=null;ring.style.opacity=0;pinch=1;return}press={x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,t:performance.now(),drag:false}});
canvas.addEventListener('pointermove',e=>{wake();if(!press||touches.size>1)return;const dx=e.clientX-press.px,dy=e.clientY-press.py;if(!press.drag&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>8){press.drag=true;take(14)}if(press.drag){take(14);st.yaw-=dx*.0028;st.pitch=Math.max(-1.45,Math.min(1.45,st.pitch+dy*.0028))}press.px=e.clientX;press.py=e.clientY});
const lift=e=>{touches.delete(e.pointerId);pinch=0;const p=press;press=null;ring.style.opacity=0;if(!p||p.drag||e.type=='pointercancel')return;
  if(st.mode=='alive'){const S=.55+1*sat((performance.now()-p.t)/2400);strike(st.armed||st.order[st.n],ground(p.x,p.y),S)}else if(st.mode=='run')freeze()};
canvas.addEventListener('pointerup',lift);canvas.addEventListener('pointercancel',lift);
canvas.addEventListener('wheel',e=>{e.preventDefault();wake();if(!st.e||st.mode=='rewind')return;st.frozen=true;st.T=Math.max(.01,Math.min(span(),st.T-e.deltaY*.012));menu()},{passive:false});
const span=()=>st.e==9?Math.max(92,st.T):ENDS[st.e].D+ENDS[st.e].still-.1;
function freeze(){if(st.mode!='run')return;st.frozen=!st.frozen;menu()}
function begin(){if(st.started)return;st.started=true;st.calmT=0;document.body.classList.add('on');audio.start();canvas.focus();wake()}
function full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.length==1?e.key.toLowerCase():e.key,onb=e.target.closest&&e.target.closest('button,input');wake();
  if(!st.started){if(k=='Enter'||k==' '){e.preventDefault();begin()}return}
  if(k>='1'&&k<='9')arm(+k);else if(k==' '&&!onb){e.preventDefault();freeze()}else if(k=='r')rewind();else if(k=='f')full();else if(k=='m')audio.mute(!audio.muted);else if(k=='Enter'&&!onb&&st.mode=='alive')strike(st.armed||st.order[st.n],ground(innerWidth/2,innerHeight/2),1);
  else if(!(onb&&onb.type=='range')){keys.add(k);if(k.startsWith('Arrow'))e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.key.length==1?e.key.toLowerCase():e.key));addEventListener('blur',()=>keys.clear());
// ---- what little there is to read ----
const list=$('#ends'),line=$('#line'),bPlay=$('#stop'),bBack=$('#back');let sayT=0;
function say(a,b=''){$('#say b').textContent=a;$('#say span').textContent=b;sayT=a?4.5:0}
function wake(){hud=4.5}
function menu(){[...list.children].forEach((b,i)=>b.setAttribute('aria-pressed',String((st.want||st.armed||st.e)==i+1)));bPlay.disabled=st.mode!='run';bPlay.textContent=st.frozen?'Let time run':'Stop time';bBack.disabled=!st.e||st.mode=='rewind';bBack.textContent=st.e==9?'Bring back the lights':'Rewind';line.disabled=!st.e||st.mode=='rewind'}
function chrome(dt){hud-=dt;sayT-=dt;if(document.activeElement&&document.activeElement.closest('#hud')&&document.activeElement.matches(':focus-visible'))hud=Math.max(hud,1);const b=document.body.classList;b.toggle('show',st.started&&hud>0);b.toggle('saying',st.started&&sayT>0);if(st.e){line.max=span();if(!line.matches(':active'))line.value=st.T}else line.value=0;
  if(press&&!press.drag&&st.mode=='alive'){const k=sat((performance.now()-press.t)/2400),r=24+70*k;ring.style.cssText=`opacity:.9;left:${press.x}px;top:${press.y}px;width:${r}px;height:${r}px`}}
ENDS.slice(1).forEach((E,i)=>{const b=document.createElement('button');b.type='button';b.textContent=E.name;b.onclick=()=>{arm(i+1);b.blur()};list.append(b)});
line.addEventListener('input',()=>{if(st.e&&st.mode=='run'){st.frozen=true;st.T=Math.max(.01,+line.value);menu()}});bPlay.onclick=()=>{freeze();bPlay.blur()};bBack.onclick=()=>{rewind();bBack.blur()};$('#go').onclick=begin;
let manual=false;
// for tests: put the night at an exact moment and draw it once
window.night={get state(){return st},strike,rewind,advance,arm,shot({e=0,T=0,ep=[60,150],S=1,C=40,eye,look,ct,a=0,w=640,h=400,rew=0}={}){manual=true;document.body.classList.add('on');canvas.width=w;canvas.height=h;sizeGL(w,h);
    const key=JSON.stringify([e,ep,S]);if(e&&this.key!=key){st.F=fates(city,e,ep,S);upload(st.F);this.key=key}if(!e)st.F=st.F||null;st.e=e;st.T=T;st.C=C+T;fade=1;st.mode='run';let p=stand(st.F,e,T,ct??T,a);if(eye)p=[eye,look];const s=moment(st.F,e,T,st.C,false);
    Object.assign(s,{eye:p[0],dir:V.norm(V.sub(p[1],p[0])),up:[0,1,0],rew,now:1,fade:1,zoom:1});near(s);render(s,[w,h]);const er=gl.getError();const q=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,q);let H=0,sum=0;for(let i=0;i<q.length;i++){H=Math.imul(H^q[i],16777619)>>>0;sum+=q[i]}return{er,hash:H,mean:sum/q.length,exp:s.exp,glow:s.glow,dark:s.dark}}};
(function(){
  if(!okGL){document.body.classList.add('sorry');return}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});
  try{city=buildCity();initGL(city);menu();requestAnimationFrame(t=>{lastNow=t/1000;document.body.classList.add('ready');frame(t)})}catch(e){console.error(e);document.body.classList.add('sorry')}
})();
