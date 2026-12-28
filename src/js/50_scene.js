// ---- light, weather and exposure at a moment ----
function rot3(a,t){const[x,y,z]=V.norm(a),c=Math.cos(t),s=Math.sin(t),k=1-c;return new Float32Array([x*x*k+c,x*y*k+z*s,x*z*k-y*s,x*y*k-z*s,y*y*k+c,y*z*k+x*s,x*z*k+y*s,y*z*k-x*s,z*z*k+c])}
const mul3=(a,b)=>{const o=new Float32Array(9);for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o};
// lay the Milky Way across the northern sky, its heart low over the towers
const STAR0=(()=>{const heart=V.norm([.26,.25,-.93]),n0=V.norm([.84,.44,.35]),up=V.norm(V.sub(n0,V.mul(heart,V.dot(n0,heart)))),sd=V.cross(heart,up);return new Float32Array([heart[0],up[0],sd[0],heart[1],up[1],sd[1],heart[2],up[2],sd[2]])})();
const meteor=(ep,T)=>{const k=9-T;return[ep[0]+k*430,k*520+10,ep[1]-k*760]};
const MOON=[...V.norm([-.80,.44,.24])],MOONC=[.66,.79,1.];
function moment(F,e,T,C,calm){
  const S=F?F.S:1,ep=F?F.ep:[0,0],P=e?F.P(T):1,Q=e?F.Q(T):0;let day=0,sun=[...MOON,.085],sunC=MOONC,fl=[0,1300,0,0],bolt=null,key=[0,0,0,1],keyC=[0,0,0],cloud=[.50,1,.35,0],aur=0,flash=0,tor=[0,0,0,0],met=[0,0,0,0],metA=[0,1,0,0],mote=[0,0,0,0],top=420,haze=1.1e-5,exA=0,turn=0;
  if(e==2)cloud=[mix(.40,.66,ss(0,12,T)),1,.35,0];
  if(e==3){
    if(T<9){const p=meteor(ep,T),k=Math.pow(sat((T-.2)/8.8),3.2);met=[...p,.25+2.2*k];metA=[...meteor(ep,T-7),0];sun=[...V.norm([430,520,-760]),.02+3.6*k];sunC=[1,.74,.5]}
    else{const t=T-9;const fl=(calm?7:26)*Math.exp(-t*1.5)+7*Math.exp(-t/4.5)+1.1*Math.exp(-t/18);key=[ep[0],160+420*(1-Math.exp(-t/3)),ep[1],620];keyC=[fl,fl*(.42+.4*Math.exp(-t*1.2)),fl*(.12+.55*Math.exp(-t*1.6))];mote=[1,.35*ss(3,10,t),.12,0]}
    top=T>9?2700:420;cloud=[.30,1,.35,0]}
  if(e==4){mote=[1,.9*ss(3,18,T),.03,0];top=1000;haze=9e-6;cloud=[.46,1,.35,0]}
  if(e==1)mote=[4,.3,0,0],top=700;
  if(e==5){const p=F.torAt(T),k=ss(0,5,T)*(1-ss(62,70,T));tor=[p[0],k,p[1],F.tor.w];cloud=[mix(.40,1.08,ss(0,6,T)),1,.35,1];top=1350;mote=[2,.8*k,0,0];
    const g=C*.9,i=Math.floor(g),f=g-i,h=Math.sin(i*91.7)*43758.5,q=h-Math.floor(h);const hh=n=>{const s=Math.sin(i*(12.9+n*7.3)+n*41.1)*9281.77;return s-Math.floor(s)};
    if(q>.40){const near=hh(1)>.45,a=hh(2)*6.283,r=near?260+hh(3)*900:900+hh(3)*3200,x=p[0]+Math.cos(a)*r,z=p[1]+Math.sin(a)*r,fk=f*1.11,pulse=Math.exp(-fk*9)+.75*Math.exp(-Math.pow((fk-.16)/.035,2))+.4*Math.exp(-Math.pow((fk-.29)/.04,2));
      flash=k*(calm?.22:1)*pulse;fl=[x,near?900:1500,z,flash*(near?1.15:.95)];if(near)bolt={seed:i*31+7,a:[x,1420,z],b:[x+(hh(4)-.5)*420,z>coast(x)?-3:4,z+(hh(5)-.5)*420]}}}
  if(e==6){top=520;const k=ss(10,34,T)*(1-.45*ss(50,68,T));key=[ep[0],-900,ep[1],900];keyC=[1.5*k,.42*k,.08*k]}
  if(e==7){cloud=[mix(.40,.70,ss(0,16,T)),1,.35,0];mote=[2,ss(2,16,T),0,0];haze=mix(1.1e-5,5e-5,ss(3,24,T));top=600}
  if(e==8){turn=T*T*.0016;const a=Math.min(T,64)/64+Math.max(0,T-64)*.0006,ph=a*19.62-.45,el=Math.sin(ph)*.78,az=Math.cos(ph);day=ss(-.06,.2,el);if(el>0){sun=[...V.norm([az*.9,Math.max(el,.02),.46]),2.6*ss(.0,.22,el)];sunC=[1,mix(.5,.93,ss(.02,.45,el)),mix(.22,.82,ss(.05,.55,el))]}else sun=[...MOON,.17*ss(0,-.12,el)];cloud=[.46,1,.35,0];haze=mix(1.1e-5,4.5e-5,day);mote=[4,.55,0,0]}
  if(e==9){aur=.085*ss(3,16,T);cloud=[mix(.40,-.35,ss(4,40,T)),1,.35,0];sun=[...MOON,.085*ss(36,6,T)];haze=mix(1.1e-5,5e-6,ss(20,60,T))}
  // when the lamps are gone the high stars and what is left of a moon do the lighting
  const gone=e&&e!=8&&e!=9&&!(e==3&&T<12)?(e==2||e==6?ss(.95,.35,P):ss(.40,.02,P))*(e==3?ss(12,26,T):1):0;if(e==3&&T>=9)sun=[...MOON,.085*ss(10,14,T)];if(e==2)sun=[...MOON,mix(.085,.32,ss(10,26,T))];if(gone>0)sun=[...MOON,mix(sun[3],e==2?.34:e==6||e==7?.20:.17,gone)];
  const keyL=(keyC[0]*.35+(e==3&&T<9?sun[3]*.6:0)+(e==6?keyC[0]*.42:0)),L=P+Math.min(1,Q*1.3)*(e==3?.9:.3)+keyL+day*1.5+flash*.10;
  // the eye takes a while to open in the dark
  const open=e==9?mix(3.5,15,ss(44,68,T)):e==8?9:e==4?3.6:e==7?3.2:e==2?6.5:6,dk=ss(.42,0,L),exp=Math.exp(mix(Math.log(2.0/(.55+.45*Math.max(L,.4))),Math.log(open),dk*dk));
  const dark=Math.pow(sat(1-L*1.6),2.5)*(1-day);
  const tl=C*.00004-turn;const star=mul3(STAR0,rot3([0,.62,-.78],tl));
  return{e,T,C,S,ep,glow:[P,Q,exp,day],sun,sunC,key,keyC,tor,cloud,aur,flash,met,metA,mote,fl,bolt,vol:[top,G.steps||26,haze,G.csteps||18],exp,dark,star,one:e?mix(1,.5,dk):1};
}
// ---- where to stand ----
const PATH=[[[1640,120,2750],[250,110,500]],[[560,78,2180],[40,125,250]],[[0,92,1250],[0,120,-200]],[[0,120,480],[0,140,-900]],[[-6,190,-420],[-260,120,-1500]],[[-420,330,-1300],[120,140,-150]],[[-1250,370,-700],[60,150,60]],[[-1500,330,500],[60,150,40]],[[-1100,230,1650],[60,170,60]]];
function spline(u){const n=PATH.length;u=((u%n)+n)%n;const i=u|0,f=u-i,g=(k,j)=>PATH[(i+j+n)%n][k],c=(a,b,d,e)=>a.map((_,q)=>.5*(2*b[q]+(d[q]-a[q])*f+(2*a[q]-5*b[q]+4*d[q]-e[q])*f*f+(3*b[q]-a[q]-3*d[q]+e[q])*f*f*f));return[0,1].map(k=>c(g(k,-1),g(k,0),g(k,1),g(k,2)))}
function seaY(F,T,x,z){const s=z-(coast(x)+2400-(T-9)*150+(x-F.ep[0])**2*6e-5);return -3+ss(-55,45,s)*(100+60*F.S)*mix(1,.42,ss(46,74,T))*ss(8,17,T)*(.4+.6*Math.exp(-Math.max(s,0)/620))}
function stand(F,e,T,ct,at){
  if(!e)return spline(at/13);
  const[x,z]=F.ep,o=(a,r,h,c)=>[[c[0]+Math.sin(a)*r,h,c[2]+Math.cos(a)*r],c];
  switch(e){
    case 1:return o(-.55+ct*.016,980-ct*3,250,[x,50,z]);
    case 2:{ // on the shore as it comes; lifted over it; then turning to see where it goes
      const k=ss(24,35,T),q=ss(40,66,T);return[[mix(-980,-760,k)+q*260,mix(165,330,k)+45*(F.S-1),mix(1040,1130,k)-q*120],[mix(mix(420,560,ss(8,24,T)),40,k),mix(75,60,k),mix(2350,-250,k)]]}
    case 3:{const k=ss(9,30,T);return o(-.35+ct*.007,mix(2150,2500,k),mix(330,520,k),[x,mix(270,330,ss(10,20,T)),z])}
    case 4:return o(.5+ct*.014,mix(900,1750,ss(5,45,T)),mix(270,460,ss(5,45,T)),[x*.8,50,z*.8]);
    case 5:{const p=F.torAt(Math.min(T,58)),a=.75+ct*.006;return[[p[0]*.72+Math.sin(a)*1650,260,p[1]*.8+Math.cos(a)*1500],[p[0],330,p[1]]]}
    case 6:return o(-.4+ct*.018,mix(620,1500,ss(3,45,T)),mix(330,760,ss(3,45,T)),[x*.7,-60,z*.7]);
    case 7:return o(-.5+ct*.015,1000,mix(210,300,ss(0,40,T)),[x*.6+20,110,z*.6]);
    case 8:return o(-.7+ct*.012,mix(1000,820,ss(10,60,T)),mix(270,170,ss(10,60,T)),[40,80,60]);
    default:{const u=ss(30,56,T),q=(ct-66)%62,w=ct>66?ss(0,20,q)*(1-ss(38,56,q)):0;const a=-.12+Math.sin(ct*.012)*.22;
      const A=[[60+Math.sin(a)*1750,mix(215,120,u),60+Math.cos(a)*1750],[60,mix(150,560,u),60]],B=[[61.9,306.3,73.6],[62.3,306.05,64]];return[V.mix(A[0],B[0],w),V.mix(A[1],[B[1][0],B[1][1],mix(A[1][2],64,w)],Math.pow(w,.6))]}
  }
}
