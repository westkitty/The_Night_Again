// ---- light, weather and exposure at a moment ----
function rot3(a,t){const[x,y,z]=V.norm(a),c=Math.cos(t),s=Math.sin(t),k=1-c;return new Float32Array([x*x*k+c,x*y*k+z*s,x*z*k-y*s,x*y*k-z*s,y*y*k+c,y*z*k+x*s,x*z*k+y*s,y*z*k-x*s,z*z*k+c])}
const mul3=(a,b)=>{const o=new Float32Array(9);for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o};
// lay the Milky Way across the northern sky, its heart low over the towers
const STAR0=(()=>{const heart=V.norm([.26,.25,-.93]),n0=V.norm([.84,.44,.35]),up=V.norm(V.sub(n0,V.mul(heart,V.dot(n0,heart)))),sd=V.cross(heart,up);return new Float32Array([heart[0],up[0],sd[0],heart[1],up[1],sd[1],heart[2],up[2],sd[2]])})();
const MOON=[...V.norm([-.80,.44,.24])],MOONC=[.66,.79,1.];
const XA=new Float32Array(96),XB=new Float32Array(96);
// a forking discharge, as numbers a machine can repeat: q in 0..1 for the n-th of a run
const hq=(i,n)=>{const s=Math.sin(i*(12.9+n*7.3)+n*41.1)*9281.77;return s-Math.floor(s)};
function moment(F,e,T,C,calm){
  const P=e?F.P(T):1,Q=e?F.Q(T):0;
  const s={e,T,C,F:e?F:null,S:F&&e?F.S:1,ep:e?F.ep:[0,0],ep2:[0,0],off:0,key:[0,0,0,1],keyC:[0,0,0],sun:[...MOON,.085],sunC:MOONC,cloud:[.50,1,0,0],aur:0,flash:0,fl:[0,1300,0,0],bolts:[],mote:[0,0,0,0],moteV:[0,0,0],moteC:[0,0,0],top:420,haze:1.1e-5,day:0,turn:0,
    eye0:6,moon:.17,gone:[.40,.02],adapt:1,seen:0,actors:[],streaks:null,grow:[],xa:XA,xb:XB,pad:e?0:0,steps:0};
  if(e){XA.fill(0);XB.fill(0);F.parts.forEach((c,n)=>{const t=T-c.t0,E=c.E;if(n){s.ep2=c.ep;s.off=c.t0}s.pad=Math.max(s.pad,t>-1?E.pad:0);if(!n||t>0){s.eye0=n&&F.eye||E.eye;s.moon=E.moon;s.gone=E.gone}
      const o={P,Q,C,calm,F,c,d:c.d},was=s.streaks;s.streaks=null;if(!n||t>0)E.light&&E.light(s,Math.max(t,0),o);if(E.nums)E.nums(n?XB:XA,Math.max(t,0),o,s);const now=s.streaks;if(was)s.streaks=now?st=>{was(st);now(st)}:was})}
  const G0=s.gone,gone=e&&s.adapt?ss(G0[0],G0[1],P)*s.adapt:0;
  if(gone>0&&!s.ownSun)s.sun=[...s.sun.slice(0,3),mix(s.sun[3],s.moon,gone)];
  const K=s.keyC,keyL=K[0]*.35+K[2]*.12+s.seen,L=P+Math.min(1,Q*1.3)*.3+keyL+s.day*1.5+s.flash*.10;
  // the eye takes a while to open in the dark
  const dk=ss(.42,0,L),exp=Math.exp(mix(Math.log(2.0/(.55+.45*Math.max(L,.4))),Math.log(s.eye0),dk*dk))*(s.expK||1);
  s.dark=Math.pow(sat(1-L*1.6),2.5)*(1-s.day);s.star=mul3(STAR0,rot3([0,.62,-.78],C*.00004-s.turn));
  s.glow=[P,Q*(s.skyheat===undefined?1:s.skyheat),exp,s.day];s.fl[3]=s.flash;s.vol=[s.top,G.steps||26,s.haze,G.csteps||18];s.exp=exp;s.one=e?mix(1,.5,dk):1;return s}
// ---- where to stand ----
const PATH=[[[1840,150,2950],[420,110,500]],[[900,70,2150],[200,125,250]],[[290,60,1700],[100,120,200]],[[0,92,1250],[0,120,-200]],[[0,96,480],[0,140,-900]],[[-6,190,-420],[-400,60,-900]],[[-560,250,-1250],[-300,60,-300]],[[-1700,330,-900],[60,150,60]],[[-2150,300,300],[60,150,40]],[[-1500,150,1250],[-300,110,300]],[[-300,230,1500],[900,70,-600]],[[900,210,300],[1140,60,-2500]],[[1700,280,-900],[60,170,60]]];
function spline(u){const n=PATH.length;u=((u%n)+n)%n;const i=u|0,f=u-i,g=(k,j)=>PATH[(i+j+n)%n][k],c=(a,b,d,e)=>a.map((_,q)=>.5*(2*b[q]+(d[q]-a[q])*f+(2*a[q]-5*b[q]+4*d[q]-e[q])*f*f+(3*b[q]-a[q]-3*d[q]+e[q])*f*f*f));return[0,1].map(k=>c(g(k,-1),g(k,0),g(k,1),g(k,2)))}
const orbit=(a,r,h,c)=>[[c[0]+Math.sin(a)*r,h,c[2]+Math.cos(a)*r],c];
// the shot in hand: the last one whose time has come. shots are cut together, not flown between
function stand(F,e,T,ct,at){
  if(!e)return[...spline(at/13),0];
  let c=F.parts[0];if(F.parts[1]&&T>=F.parts[1].t0+2)c=F.parts[1];const t=Math.max(0,T-c.t0),S=c.E.shots;let i=0;while(i+1<S.length&&t>=S[i+1].t)i++;
  const u=t-S[i].t,r=S[i].f(t,c,u,Math.max(0,ct-T));r[2]=(c.t0?100:1)+i+(S[i].low?.5:0);return r}
// how high the water stands anywhere, for whoever is flying over it
function seaY(F,T,x,z){let y=-3;for(const c of F.parts)if(c.E.waterY)y=Math.max(y,c.E.waterY(T-c.t0,x,z,c));return y}
