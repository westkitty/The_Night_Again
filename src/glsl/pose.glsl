// where one piece of one building is, at this moment
mat3 rotAx(vec3 a,float t){a=normalize(a);float c=cos(t),s=sin(t),k=1.-c;return mat3(a.x*a.x*k+c,a.x*a.y*k+a.z*s,a.x*a.z*k-a.y*s,a.x*a.y*k-a.z*s,a.y*a.y*k+c,a.y*a.z*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,a.z*a.z*k+c);}
struct Pose{vec3 p;mat3 R;vec3 h;float brk;};
Pose pose(vec2 b,float id,float H,vec3 L,vec3 hs,float seed){
  Pose o;o.h=hs;o.R=mat3(1.);o.brk=0.;
  o.p=vec3(b.x+L.x,L.y,b.y+L.z);
  if(uE==0)return o;
  ivec2 tx=ivec2(int(id)&127,int(id)>>7);
  vec4 A=texelFetch(uFa,tx,0),B=texelFetch(uFb,tx,0);
  float tau=uT-A.x,rate=B.z,yn=L.y/max(H,1.);int m=int(A.y+.5);
  vec2 d=A.zw;vec3 r=h3(seed);
  if(uE==1){
    float a=uT-B.w;
    if(a>0.){float e=ss(0.,1.5,a)*exp(-a*.07);o.p.xz+=d*(e*pow(yn,1.4)*min(H*.03,7.)*sin(a*(5.2-H*.007)+id));}
    o.p.y+=quakeY(b);
  }
  if(m==0||tau<=0.)return o;
  float g=9.8*rate;
  vec3 ax=r-.5+vec3(.01,.02,0.);
  if(m==1){ // a floor gives way and everything above comes down through it
    float yb=H*(.12+.5*h1(id*3.7)),dl=L.y>yb?0.:sqrt(2.*(yb-L.y)/g),t=max(0.,tau-dl);
    float rest=2.+L.y*.055+r.x*3.,y=max(rest,L.y-.5*g*t*t),p=sat((L.y-y)/max(L.y-rest,1.));
    float q=ss(0.,1.6,t-.8*sqrt(2.*max(L.y-rest,0.)/g));
    vec2 od=normalize(L.xz+(r.xz-.5)*22.+.01);
    o.p.xz+=od*(4.+H*.11*r.y)*(p*.25+q*.75);
    if(L.y>yb)o.p.xz+=d*(L.y-yb)*.2*p*(1.-q*.4);
    o.p.y=y+(o.p.y-L.y)*(1.-p);
    o.R=rotAx(ax,(r.z-.5)*2.2*(.2*p+.8*q));o.h.y*=mix(1.,.38,q);o.brk=max(ss(0.,.12,p),.0);
  }else if(m==2){ // it goes over like a tree, and comes apart as it goes
    float k=1.55*sqrt(9.8/max(H,14.))*rate,th=min(.06*(cosh(min(k*tau,6.))-1.),1.52);
    float lag=th*(1.-.22*yn*ss(.25,1.1,th)),tl=3.95/k,q=ss(0.,1.8,tau-tl);
    vec3 a=vec3(d.y,0.,-d.x);vec2 pv=d*min(16.,H*.12);
    mat3 M=rotAx(a,lag);vec3 v=M*vec3(L.x-pv.x,L.y,L.z-pv.y);
    vec3 sp=(r-.5)*vec3(34.,0.,34.)*(q+.25*ss(.5,1.4,th));
    o.p=vec3(b.x+pv.x,0.,b.y+pv.y)+v+sp;
    o.p.y=max(o.p.y,2.+r.y*5.);
    o.R=M*rotAx(ax,(r.x-.5)*(1.8*q+.5*ss(.5,1.4,th)));o.h*=mix(vec3(1.),vec3(.9,.5,.9),q);o.brk=ss(.12,.75,th);
  }else if(m==3||m==7){ // thrown; or, frozen through, shed piece by piece
    vec3 v;float t=tau;
    if(m==3){v=vec3(d.x,0.,d.y)*(30.+rate*190.*(.35+r.x))*(.3+.7*yn);v.y=rate*95.*r.y;v+=(r.zxy-.5)*46.;g=16.;}
    else{t=max(0.,tau-(1.-yn)*8.-r.x*5.);vec2 od=normalize(L.xz+(r.xz-.5)*9.+.01);v=vec3(od.x,0.,od.y)*(2.+7.*r.y);g=11.;}
    float rest=1.5+r.z*4.,tl=(v.y+sqrt(v.y*v.y+2.*g*max(L.y-rest,.1)))/g,u=min(t,tl);
    o.p+=v*u;o.p.y-=.5*g*u*u;
    if(m==3)o.p.y+=max(craterY(o.p.xz),0.)*step(tl,t);
    o.R=rotAx(ax,(r.x-.5)*u*(m==3?3.2:1.5));float q=ss(0.,.5,t-tl);
    o.h*=mix(1.,m==3?.62:.5,q)*mix(1.,.8,ss(0.,.6,t));o.brk=t>0.?ss(0.,.5,t):0.;
  }else if(m==4){ // carried off by the water
    float t=max(0.,tau-r.z*2.2),s=ss(0.,2.6,t),run=(430.*(1.-exp(-t/13.)))*(.25+r.x)*rate;
    o.p.xz+=d*run+(r.xy-.5)*90.*(1.-exp(-t/9.));
    float y=waterH(o.p.xz)-hs.y*.5+(r.y-.72)*15.+1.2*sin(uT*1.1+seed);
    o.p.y=mix(L.y,min(y,L.y+30.),s);
    o.R=rotAx(ax,(r.y-.5)*2.6*(1.-exp(-t/5.))+.1*sin(uT*.8+seed)*s);o.h*=mix(1.,.72,s);o.brk=s;
  }else if(m==5){ // drawn up into the funnel, round it, and let go
    float t=max(0.,tau-r.x*3.),tr=5.+r.y*9.,u=min(t,tr);
    vec2 P=torPath(A.x+r.x*3.+u),r0=o.p.xz-torPath(A.x+r.x*3.);
    float an=atan(r0.y,r0.x)+u*(1.1+.5*r.z),y=L.y+u*(18.+34.*r.z),rd=mix(length(r0),90.+190.*r.y+y*.22,ss(0.,4.,u));
    vec2 q=P+vec2(cos(an),sin(an))*rd;
    float w=max(0.,t-tr);vec2 tv=vec2(-sin(an),cos(an))*62.;
    float tl=sqrt(2.*max(y-2.,.1)/12.),f=min(w,tl);
    o.p=vec3(q.x+tv.x*f,max(2.+r.x*4.,y-6.*f*f),q.y+tv.y*f);
    o.R=rotAx(ax,(r.x-.5)*3.*(u+f));o.h*=mix(1.,.3+.35*r.y,ss(0.,3.,t));o.brk=ss(0.,1.2,t);
  }else if(m==6){ // the street beneath it is no longer there
    float t=tau,f=6.*t*t,th=min(.02*t*t,1.1);
    mat3 M=rotAx(vec3(d.y,0.,-d.x),th*(.8+.4*yn));vec3 v=M*L;
    o.p=vec3(b.x,-f,b.y)+v+(r-.5)*22.*ss(1.5,6.,t);
    o.R=M*rotAx(ax,(r.x-.5)*.35*max(0.,t-1.5));o.brk=ss(.8,3.,t);
    if(f>1050.)o.p.y=-9000.;
  }
  return o;
}
